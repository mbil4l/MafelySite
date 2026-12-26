import { HEADLINES } from '../../src/lib/headlines';

interface Env {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  TURNSTILE_SECRET_KEY: string;
}

interface RequestBody {
  email?: unknown;
  turnstileToken?: unknown;
  headline?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // CORS pre-flight is handled at the platform level; only POST is wired here.
  let body: RequestBody;
  try {
    body = await request.json();
  } catch {
    return json({ status: 'error', message: 'Invalid JSON' }, 400);
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';

  // Only a headline we wrote goes into the database.
  const headline = HEADLINES.find((h) => h === body.headline);

  // 1. Validate email
  if (!EMAIL_RE.test(email)) {
    return json({ status: 'error', message: 'Invalid email' }, 400);
  }

  // 2. Verify Turnstile token
  const tsForm = new FormData();
  tsForm.append('secret', env.TURNSTILE_SECRET_KEY);
  tsForm.append('response', turnstileToken);
  tsForm.append('remoteip', request.headers.get('CF-Connecting-IP') ?? '');

  let tsRes: Response;
  try {
    tsRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: tsForm,
    });
  } catch (err) {
    console.error('Turnstile fetch failed', err);
    return json({ status: 'error' }, 500);
  }

  const tsData = await tsRes.json() as { success: boolean };
  if (!tsData.success) {
    return json({ status: 'error', message: 'Turnstile verification failed' }, 400);
  }

  // 3. Insert into Supabase via REST API
  let sbRes: Response;
  try {
    sbRes = await fetch(`${env.SUPABASE_URL}/rest/v1/waitlist_signups`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ email, source: headline ? `headline: ${headline}` : 'landing_page' }),
    });
  } catch (err) {
    console.error('Supabase insert failed', err);
    return json({ status: 'error' }, 500);
  }

  // 4. Handle unique constraint violation (duplicate email)
  if (sbRes.status === 409 || sbRes.status === 422) {
    const body = await sbRes.text();
    if (body.includes('23505') || body.includes('duplicate')) {
      return json({ status: 'duplicate' }, 200);
    }
  }

  if (!sbRes.ok) {
    const errorBody = await sbRes.text();
    console.error('Supabase error', sbRes.status, errorBody);
    return json({ status: 'error' }, 500);
  }

  return json({ status: 'ok' }, 200);
};

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
