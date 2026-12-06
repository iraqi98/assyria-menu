import { Languages } from 'lucide-react';
import type { Lang } from '../data/menu';
import logoUrl from '../assets/assyria-logo.webp';
import { MusicToggle } from './MusicToggle';

/** Logo is 333×96 (2× for crisp phones), shown at 48px tall. */
export const LOGO_ALT = 'Assyria Restaurant – Baghdad Airport';
const LOGO_H = 48;
const LOGO_W = Math.round((333 / 96) * LOGO_H); // 167

export function Header({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-3xl px-safe py-3 flex items-center justify-between gap-3">
        {/* The logo image is the page heading; its alt text is the heading's accessible name */}
        <h1 className="shrink-0">
          <img
            src={logoUrl}
            alt={LOGO_ALT}
            width={LOGO_W}
            height={LOGO_H}
            decoding="async"
            fetchPriority="high"
            className="block"
            style={{ width: LOGO_W, height: LOGO_H }}
          />
        </h1>

        <div className="flex shrink-0 items-center gap-2">
          <MusicToggle lang={lang} />
          <button
            type="button"
            onClick={onToggle}
            lang={lang === 'ar' ? 'en' : 'ar'}
            className="shrink-0 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-brand/30 bg-brand-50 px-3.5 text-sm font-semibold text-brand transition-colors hover:bg-brand-100 active:bg-brand-100 active:scale-[0.97]"
          >
            <Languages className="size-4" aria-hidden />
            <span className={lang === 'ar' ? 'font-sans' : 'font-arabic'}>
              {lang === 'ar' ? 'English' : 'العربية'}
            </span>
          </button>
        </div>
      </div>
      <div className="rosette-band" aria-hidden />
    </header>
  );
}
