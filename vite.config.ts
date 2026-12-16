import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** The site's custom domain (also in public/CNAME). Served from the root, so base is '/'. */
const DEFAULT_SITE_URL = 'https://assyriabgw.com';

/** VITE_SITE_URL (repo variable SITE_URL in CI) can override the domain used by the share tags. */
export default defineConfig(({ mode }) => {
  // '' prefix = read all variables (process env + .env files), not only VITE_*
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env } as Record<string, string>;
  // Absolute URL of the site root (no trailing slash), used by the share tags
  const publicUrl = (env.VITE_SITE_URL?.trim() || DEFAULT_SITE_URL).replace(/\/+$/, '');
  const base = '/';

  const publicUrlPlugin: Plugin = {
    name: 'public-url',
    transformIndexHtml: (html) => html.replaceAll('__PUBLIC_URL__', publicUrl),
  };

  /**
   * Preloads, build only (files get their final hashed names in the bundle):
   * - the header logo, the page's LCP element: imported from JS, so without this the browser
   *   only finds it once the script has run
   * - the one font the first screen needs in the saved language (set on <html lang> by the
   *   inline script just above): Playfair 700 for English headings, Plex Arabic 400 for Arabic.
   *   Preloading both would make every guest download a font they never see.
   */
  const preloadPlugin: Plugin = {
    name: 'preload',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const marker = /[ 	]*<!-- font-preload:[^>]*-->/;
        if (!ctx.bundle) return html.replace(marker, '');
        const find = (name: string, ext: string) => {
          const file = Object.keys(ctx.bundle!).find((f) => f.includes(name) && f.endsWith(ext));
          if (!file) throw new Error(`preload: ${name}*${ext} is not in the bundle`);
          return base + file;
        };
        const logo = find('assyria-logo', '.webp');
        const en = find('playfair-display-latin-700-normal', '.woff2');
        const ar = find('ibm-plex-sans-arabic-arabic-400-normal', '.woff2');
        const tags =
          `    <link rel="preload" as="image" href="${logo}" type="image/webp" fetchpriority="high" />
` +
          `    <script>(function(){var d=document,l=d.createElement('link');l.rel='preload';l.as='font';` +
          `l.type='font/woff2';l.crossOrigin='anonymous';` +
          `l.href=d.documentElement.lang==='ar'?${JSON.stringify(ar)}:${JSON.stringify(en)};` +
          `d.head.appendChild(l)})()</script>`;
        return html.replace(marker, tags);
      },
    },
  };

  return {
    base,
    plugins: [react(), tailwindcss(), publicUrlPlugin, preloadPlugin],
    build: {
      // Never inline fonts as base64 into the CSS (the small cuneiform file would be):
      // that CSS blocks first paint, while a separate font file loads with font-display: swap
      assetsInlineLimit: (file: string) => (file.endsWith('.woff2') ? false : undefined),
    },
  };
});
