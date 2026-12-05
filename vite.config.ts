import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Site URL for share tags (og:image needs an absolute URL).
 * 1. VITE_SITE_URL — GitHub Actions passes it from the repo variable SITE_URL, e.g. https://menu.example.com
 * 2. VERCEL_PROJECT_PRODUCTION_URL — set automatically if ever deployed on Vercel (domain only)
 * 3. otherwise empty → relative paths (fine locally, previews won't show images)
 */
function resolveSiteUrl(env: Record<string, string>) {
  const explicit = env.VITE_SITE_URL?.trim();
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const url = explicit || (vercel ? `https://${vercel}` : '');
  return url.replace(/\/+$/, '');
}

function siteUrlPlugin(siteUrl: string): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
  };
}

export default defineConfig(({ mode }) => {
  // '' prefix = read all variables (process env + .env files), not only VITE_*
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env } as Record<string, string>;
  return {
    // "/" because the site will be served from a custom domain root.
    // (On the temporary https://iraqi98.github.io/assyria-menu/ URL, root paths like /assets break — expected.)
    base: '/',
    plugins: [react(), tailwindcss(), siteUrlPlugin(resolveSiteUrl(env))],
  };
});
