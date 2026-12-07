import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Same security headers as vercel.json / public/_headers, so `npm run preview` behaves like production.
const securityHeaders = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '');
  return {
    plugins: [
      react(),
      {
        // Link previews (WhatsApp, iMessage) need an absolute image URL.
        name: 'inject-site-url',
        transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
      },
    ],
    preview: { headers: securityHeaders },
    build: { assetsInlineLimit: 0, target: 'es2019' },
  };
});
