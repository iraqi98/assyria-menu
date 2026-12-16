/**
 * Resolves a file from the public folder against Vite's base path,
 * so paths stay correct if the base path ever changes (today it is '/', on assyriabgw.com).
 *   asset('/images/items/09.webp') or asset('images/items/09.webp')
 * Full URLs (https://…) are returned unchanged.
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

/**
 * The 176×176 card thumbnail of an item photo (made by scripts/make-thumbs.py):
 *   '/images/items/09.webp' → '/images/items/09-thumb.webp'
 */
export function thumb(path: string): string {
  return path.replace(/\.webp$/, '-thumb.webp');
}
