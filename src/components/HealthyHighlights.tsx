import { BadgePercent, Sparkles } from 'lucide-react';
import { healthyHighlights, type Lang } from '../data/menu';

export function HealthyHighlights({ lang }: { lang: Lang }) {
  const icons = [Sparkles, BadgePercent];
  return (
    <section className="space-y-3">
      <div className="rounded-2xl bg-brand px-5 py-5 text-white">
        <p dir="ltr" lang="en" className="font-display text-2xl font-extrabold text-center">
          {healthyHighlights.slogan.en}
        </p>
        {lang === 'ar' && (
          <p className="mt-1 text-center text-sm text-white/90">{healthyHighlights.slogan.ar}</p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {healthyHighlights.cards.map((card, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={card.id} className="rounded-2xl bg-paper p-4 border border-gold-deep/60">
              <span className="grid place-items-center size-9 rounded-xl bg-brand text-gold">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-2.5 font-semibold text-ink">{card.title[lang]}</h2>
              <p className="mt-0.5 text-sm text-muted leading-snug">{card.text[lang]}</p>
              <p className="mt-2 text-sm font-bold text-brand">{card.highlight[lang]}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
