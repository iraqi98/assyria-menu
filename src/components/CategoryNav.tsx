import { useEffect, useRef } from 'react';
import type { Lang, MenuCategory } from '../data/menu';
import { categoryIcons } from './icons';

interface Props {
  categories: MenuCategory[];
  active: string;
  lang: Lang;
  label: string;
  onSelect: (id: string) => void;
}

export function CategoryNav({ categories, active, lang, label, onSelect }: Props) {
  const barRef = useRef<HTMLDivElement>(null);

  // Keep the active chip centred inside the horizontal bar (works in LTR and RTL)
  useEffect(() => {
    const bar = barRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (!bar || !chip) return;
    const barRect = bar.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const delta = chipRect.left + chipRect.width / 2 - (barRect.left + barRect.width / 2);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bar.scrollBy({ left: delta, behavior: reduce ? 'auto' : 'smooth' });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className="sticky top-0 z-20 -mx-4 bg-surface/95 backdrop-blur-md border-b border-black/[0.06]"
    >
      <div
        ref={barRef}
        className="no-scrollbar flex gap-2 overflow-x-auto overscroll-x-contain px-4 py-2.5"
      >
        {categories.map((c) => {
          const Icon = categoryIcons[c.icon];
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              data-cat={c.id}
              type="button"
              onClick={() => onSelect(c.id)}
              aria-current={selected ? 'true' : undefined}
              className={`shrink-0 inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                selected
                  ? 'bg-brand text-white'
                  : 'bg-white text-ink border border-black/[0.07] hover:border-brand/40 active:bg-brand-50'
              }`}
            >
              <Icon className="size-4" aria-hidden />
              {c.name[lang]}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
