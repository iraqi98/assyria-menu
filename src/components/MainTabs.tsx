import { useRef, type KeyboardEvent } from 'react';
import { Dumbbell, UtensilsCrossed } from 'lucide-react';
import type { Lang, MenuTab } from '../data/menu';

interface Props {
  tabs: MenuTab[];
  active: MenuTab['id'];
  lang: Lang;
  onChange: (id: MenuTab['id']) => void;
}

export const tabPanelId = 'menu-panel';
export const tabButtonId = (id: string) => `tab-${id}`;

export function MainTabs({ tabs, active, lang, onChange }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const other: Lang = lang === 'ar' ? 'en' : 'ar';

  // WAI-ARIA tabs: arrow keys move between tabs (mirrored in RTL), Home/End jump
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const forward = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    let next = -1;
    if (e.key === forward) next = (index + 1) % tabs.length;
    else if (e.key === back) next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" className="grid grid-cols-2 gap-3">
      {tabs.map((tab, i) => {
        const selected = tab.id === active;
        const Icon = tab.id === 'healthy' ? Dumbbell : UtensilsCrossed;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={tabButtonId(tab.id)}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={tabPanelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`rounded-2xl px-3 py-3 text-center border transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
              selected
                ? 'bg-brand text-white border-gold shadow-[inset_0_-3px_0_var(--color-gold)]'
                : 'bg-paper text-ink border-black/[0.07] hover:border-brand/40'
            }`}
          >
            <Icon className="mx-auto mb-1 size-5" aria-hidden />
            <span className="flex items-baseline justify-center gap-1.5 whitespace-nowrap">
              <span className="font-display-i18n text-[1.05rem] sm:text-lg">{tab.name[lang]}</span>
              <span
                lang={other}
                className={`text-[0.8rem] ${selected ? 'text-white/90' : 'text-muted'}`}
              >
                <span aria-hidden>| </span>
                {tab.name[other]}
              </span>
            </span>
            {tab.subtitle && (
              <span
                className={`mt-1 block text-xs leading-snug ${selected ? 'text-white/90' : 'text-muted'}`}
              >
                {tab.subtitle[lang]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
