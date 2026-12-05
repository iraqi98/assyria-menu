import { Languages, UtensilsCrossed } from 'lucide-react';
import type { Lang } from '../data/menu';

export function Header({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-3xl px-safe py-4 flex items-center justify-between gap-3">
        {/* The wordmark stays English and LTR in both languages */}
        <div dir="ltr" translate="no" className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center size-10 shrink-0 rounded-xl bg-brand text-white">
            <UtensilsCrossed className="size-6" strokeWidth={2.2} aria-hidden />
          </span>
          <div className="leading-tight min-w-0">
            <h1 className="font-display text-[1.15rem] min-[400px]:text-[1.3rem] sm:text-2xl font-extrabold text-ink whitespace-nowrap">
              Assyria Restaurant
            </h1>
            <p className="font-sans text-[0.65rem] font-semibold tracking-[0.28em] text-muted">
              BAGHDAD AIRPORT
            </p>
          </div>
        </div>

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
      <div className="rosette-band" aria-hidden />
    </header>
  );
}
