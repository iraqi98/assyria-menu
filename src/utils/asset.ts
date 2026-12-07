/**
 * Resolves a file from the public folder against Vite's base path,
 * so it works both on https://iraqi98.github.io/assyria-menu/ and on a custom domain.
 *   asset('/images/lamb-kebab.webp') or asset('images/lamb-kebab.webp')
 * Full URLs (https://…) are returned unchanged.
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

/**
 * The 176×176 card thumbnail of an item photo (made by scripts/make-thumbs.py):
 *   '/images/lamb-kebab.webp' → '/images/lamb-kebab-thumb.webp'
 */
export function thumb(path: string): string {
  return path.replace(/\.webp$/, '-thumb.webp');
}
