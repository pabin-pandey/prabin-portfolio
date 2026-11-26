import type { NextConfig } from 'next';

/**
 * Fully static export: every page is pre-rendered to HTML in /out.
 * Works on Vercel (current host), Cloudflare Pages, GitHub Pages or Netlify.
 * Redirects and security headers live in vercel.json (Vercel) and
 * public/_redirects + public/_headers (Cloudflare Pages / Netlify).
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
