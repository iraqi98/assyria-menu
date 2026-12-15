import { useState } from 'react';
import { CalendarDays, Flame, UtensilsCrossed } from 'lucide-react';
import type { Lang, MenuItem } from '../data/menu';
import { formatPrice, ui } from '../i18n';
import { asset, thumb } from '../utils/asset';
import { forTab } from '../utils/forTab';

interface Props {
  item: MenuItem;
  lang: Lang;
  tag?: string;
  /** Show the Healthy-tab photo when the item has one */
  healthy?: boolean;
  /** Opens the photo dialog; only offered for items that have a photo */
  onOpen?: (opener: HTMLElement) => void;
  /** Live Station item: darker clay edge + flame badge */
  live?: boolean;
  /**
   * For the first photos on the page: 'high' = the very first (eager + fetchpriority high),
   * 'eager' = the next few. Every other photo is lazy-loaded.
   */
  priority?: 'high' | 'eager';
}

export function MenuItemCard({
  item,
  lang,
  tag,
  healthy = false,
  onOpen,
  live = false,
  priority,
}: Props) {
  const tabView = forTab(item, healthy);
  const { description, options } = tabView;
  // A photo that fails to load falls back to the placeholder (stored by src, so a new photo retries)
  const [failedSrc, setFailedSrc] = useState<string>();
  const image = tabView.image !== failedSrc ? tabView.image : undefined;
  const clickable = Boolean(image && onOpen);
  // Cards load the 176px thumbnail; the full 1200×800 photo only loads when the dialog opens
  const photo = image && (
    <img
      src={asset(thumb(image))}
      alt={clickable ? '' : item.name[lang]}
      width={88}
      height={88}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority === 'high' ? 'high' : undefined}
      decoding="async"
      onError={() => setFailedSrc(image)}
      className="size-full object-cover"
    />
  );
  return (
    <article
      className={`clay-card relative flex gap-3.5 p-3 ${live ? 'clay-live' : ''} ${
        clickable
          ? 'cursor-pointer transition-[border-color,box-shadow] hover:border-brand/30 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-brand has-[button:focus-visible]:ring-offset-2'
          : ''
      }`}
    >
      <div className="size-22 shrink-0 overflow-hidden rounded-xl bg-brand-50 grid place-items-center border border-brand/10">
        {image && clickable ? (
          // The button sits on the photo; its ::before covers the whole card, so the card is one tap target
          <button
            type="button"
            onClick={(e) => onOpen!(e.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`${ui.viewPhoto[lang]}: ${item.name[lang]}`}
            className="size-full focus-visible:outline-none before:absolute before:inset-0 before:rounded-2xl before:content-['']"
          >
            {photo}
          </button>
        ) : image ? (
          photo
        ) : (
          // Same Assyria placeholder for every item without a photo
          <UtensilsCrossed className="size-8 text-brand/45" strokeWidth={1.6} aria-hidden />
        )}
      </div>

      <div className="min-w-0 flex-1 flex flex-col">
        {live && (
          <span className="mb-0.5 inline-flex items-center gap-1 text-xs font-semibold text-live">
            <Flame className="size-3.5" aria-hidden />
            {ui.liveStation[lang]}
          </span>
        )}
        {tag && <span className="mb-0.5 text-xs font-medium text-brand">{tag}</span>}
        <h3 className="text-base font-semibold leading-snug text-ink">{item.name[lang]}</h3>

        {description && (
          <p className="mt-0.5 text-sm leading-[1.6] font-medium text-muted">{description[lang]}</p>
        )}

        {options && (
          <p className="mt-1 text-sm leading-[1.6] font-medium text-muted">
            <span className="font-semibold text-ink/80">{ui.sideChoice[lang]}: </span>
            {options.map((o) => o[lang]).join(` ${ui.or[lang]} `)}
          </p>
        )}

        <div className="mt-auto pt-2 flex flex-wrap items-center gap-1.5">
          {item.schedule && (
            <span className="inline-flex items-center gap-1 rounded-full bg-badge px-2 py-0.5 text-[13px] font-medium text-badge-ink">
              <CalendarDays className="size-3.5" aria-hidden />
              {item.schedule[lang]}
            </span>
          )}
          {item.kcal && (
            <span className="inline-flex items-center gap-1 rounded-full bg-kcal px-2 py-0.5 text-[13px] font-semibold text-kcal-ink">
              <Flame className="size-3.5" aria-hidden />
              <span dir="ltr">{item.kcal} kcal</span>
              {item.kcalNote && <span className="font-normal">({item.kcalNote[lang]})</span>}
            </span>
          )}
          <span className="ms-auto whitespace-nowrap text-[0.95rem] font-bold tabular-nums text-price">
            {formatPrice(item.price, lang)}
          </span>
        </div>
      </div>
    </article>
  );
}
