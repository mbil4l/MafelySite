import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain static files in dist/, which Cloudflare Pages serves next to the function in functions/.
  output: 'export',
  distDir: 'dist',
  images: { unoptimized: true },
  // Keeps the variable name already documented for Cloudflare Pages.
  env: { PUBLIC_TURNSTILE_SITE_KEY: process.env.PUBLIC_TURNSTILE_SITE_KEY ?? '' },
};

export default nextConfig;
