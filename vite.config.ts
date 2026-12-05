import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Where the site lives until a custom domain is added (GitHub Pages project site). */
const PAGES_ORIGIN = 'https://iraqi98.github.io';
const PAGES_BASE = '/assyria-menu/';

/**
 * VITE_SITE_URL (from the repo variable SITE_URL in CI) decides everything:
 * - empty → GitHub Pages project URL: base '/assyria-menu/'
 * - set   → custom domain:            base '/'
 */
export default defineConfig(({ mode }) => {
  // '' prefix = read all variables (process env + .env files), not only VITE_*
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env } as Record<string, string>;
  const siteUrl = (env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');

  const base = siteUrl ? '/' : PAGES_BASE;
  // Absolute URL of the site root (no trailing slash), used by the share tags
  const publicUrl = siteUrl || `${PAGES_ORIGIN}${PAGES_BASE}`.replace(/\/+$/, '');

  const publicUrlPlugin: Plugin = {
    name: 'public-url',
    transformIndexHtml: (html) => html.replaceAll('__PUBLIC_URL__', publicUrl),
  };

  return {
    base,
    plugins: [react(), tailwindcss(), publicUrlPlugin],
  };
});
