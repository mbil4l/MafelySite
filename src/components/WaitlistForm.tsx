'use client';

import Script from 'next/script';
import { useId, useRef, useState } from 'react';
import { HEADLINES } from '@/lib/headlines';

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  execute: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SITE_KEY = process.env.PUBLIC_TURNSTILE_SITE_KEY;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FAILED = 'That didn’t go through. Try again in a moment, or email hello@mafely.com and we’ll add you.';

// One token per submit, so it can't expire while someone reads the page. The widget only appears if Cloudflare
// wants a click.
function getToken(box: HTMLElement): Promise<string> {
  const { turnstile } = window;
  if (!turnstile || !SITE_KEY) return Promise.reject(new Error('Turnstile is not available'));
  return new Promise<string>((resolve, reject) => {
    const fail = () => {
      turnstile.remove(id);
      reject(new Error('Turnstile failed'));
    };
    const id = turnstile.render(box, {
      sitekey: SITE_KEY,
      execution: 'execute',
      appearance: 'interaction-only',
      callback: (token: string) => {
        turnstile.remove(id);
        resolve(token);
      },
      'error-callback': fail,
      'timeout-callback': fail,
      'unsupported-callback': fail,
    });
    turnstile.execute(id);
  });
}

export function WaitlistForm() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'duplicate'>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === 'sending') return;
    const email = input.current!.value.trim();
    if (!EMAIL_RE.test(email)) {
      setError('Enter an email address, like name@example.com.');
      input.current!.focus();
      return;
    }
    setError('');
    setState('sending');
    try {
      const turnstileToken = await getToken(box.current!);
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, turnstileToken, headline: HEADLINES[window.firstHeadline ?? -1] }),
      });
      const { status } = (await res.json()) as { status: string };
      if (status !== 'ok' && status !== 'duplicate') throw new Error(status);
      setState(status);
    } catch (err) {
      console.error('Waitlist signup failed', err);
      setError(FAILED);
      setState('idle');
    }
  }

  const done = state === 'ok' || state === 'duplicate';

  return (
    <div className="max-w-xl">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" />
      {!done && (
        <form onSubmit={submit} noValidate>
          <label htmlFor={id} className="mb-2 block font-medium">
            Your email
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              ref={input}
              id={id}
              type="email"
              autoComplete="email"
              required
              aria-invalid={!!error}
              aria-describedby={`${id}-note`}
              className="min-h-14 min-w-0 flex-1 rounded-full border-2 border-ink bg-paper px-6 text-base text-ink"
            />
            <button
              type="submit"
              aria-disabled={state === 'sending'}
              className="min-h-14 rounded-full bg-ink px-8 font-semibold text-paper transition-colors hover:bg-plum-light aria-disabled:opacity-70"
            >
              {state === 'sending' ? 'Joining…' : 'Join the waitlist'}
            </button>
          </div>
          <div ref={box} className="mt-3 empty:hidden" />
        </form>
      )}
      <p id={`${id}-note`} role="status" className={done ? 'text-xl font-semibold' : 'mt-3 text-sm font-medium'}>
        {state === 'ok' && 'You’re on the list. We’ll email you when early access opens.'}
        {state === 'duplicate' && 'You’re already on the list. We’ll email you when early access opens.'}
        {!done && (error || 'One email when early access opens. Nothing else.')}
      </p>
      {!done && (
        <p className="mt-1 text-sm">
          See how we handle it in the{' '}
          <a href="/privacy" className="font-medium underline underline-offset-4">
            Privacy Policy
          </a>
          .
        </p>
      )}
    </div>
  );
}
