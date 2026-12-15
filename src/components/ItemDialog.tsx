import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { CalendarDays, Flame, UtensilsCrossed, X } from 'lucide-react';
import type { Lang, MenuItem } from '../data/menu';
import { formatPrice, ui } from '../i18n';
import { asset } from '../utils/asset';
import { forTab } from '../utils/forTab';

interface Props {
  item: MenuItem;
  /** Use the Healthy-tab photo when the item has one */
  healthy: boolean;
  lang: Lang;
  onClose: () => void;
}

const SWIPE_CLOSE_PX = 90;

/**
 * Large photo + details for one menu item.
 * Native <dialog> + showModal(): focus stays inside, Esc closes, the page behind is inert.
 * Closes on: X button, Esc, a click on the backdrop, or a downward swipe on the photo (touch).
 */
export function ItemDialog({ item, healthy, lang, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; startY: number; dy: number } | null>(null);
  const { image, description, options } = forTab(item, healthy);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    closeRef.current?.focus();
    // Stop the page behind from scrolling while the dialog is open
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prevOverflow;
    };
  }, []);

  /* ---------- swipe down to close (touch only, started on the photo) ---------- */
  const setOffset = (dy: number, animate: boolean) => {
    const panel = panelRef.current;
    if (!panel) return;
    panel.style.transition = animate ? 'transform 200ms ease-out, opacity 200ms ease-out' : 'none';
    panel.style.transform = dy ? `translateY(${dy}px)` : '';
    panel.style.opacity = dy ? String(Math.max(0.4, 1 - dy / 400)) : '';
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') return;
    drag.current = { id: e.pointerId, startY: e.clientY, dy: 0 };
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* capture is a nice-to-have */
    }
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dy = Math.max(0, e.clientY - d.startY);
    setOffset(d.dy, false);
  };
  const onPointerEnd = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.dy > SWIPE_CLOSE_PX) onClose();
    else setOffset(0, true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="item-dialog"
      aria-modal="true"
      aria-labelledby="item-dialog-title"
      onCancel={(e) => {
        e.preventDefault(); // let React unmount it, so focus can go back to the card
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose(); // click on the backdrop
      }}
    >
      <div
        ref={panelRef}
        className="item-dialog-panel relative max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl bg-paper shadow-2xl"
      >
        <div
          className="relative touch-none select-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        >
          {image && !photoFailed ? (
            <img
              src={asset(image)}
              alt={item.name[lang]}
              width={1200}
              height={800}
              decoding="async"
              draggable={false}
              onError={() => setPhotoFailed(true)}
              className="block aspect-[3/2] w-full bg-brand-50 object-cover"
            />
          ) : (
            // Same placeholder as cards without a photo, in the photo's 3:2 box
            <div className="grid aspect-[3/2] w-full place-items-center bg-brand-50">
              <UtensilsCrossed className="size-12 text-brand/45" strokeWidth={1.6} aria-hidden />
            </div>
          )}
          {/* grab handle hint for the swipe-down gesture */}
          <span
            aria-hidden
            className="absolute top-2 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/80 shadow"
          />
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={ui.close[lang]}
          className="absolute top-3 end-3 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-white active:bg-brand-50"
        >
          <X className="size-5" aria-hidden />
        </button>

        <div className="space-y-2 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 id="item-dialog-title" className="text-lg font-semibold leading-snug text-ink">
              {item.name[lang]}
            </h2>
            <span className="shrink-0 whitespace-nowrap text-lg font-bold tabular-nums text-price">
              {formatPrice(item.price, lang)}
            </span>
          </div>

          {description && <p className="text-muted">{description[lang]}</p>}

          {options && (
            <p className="text-sm text-muted">
              <span className="font-medium text-ink/80">{ui.sideChoice[lang]}: </span>
              {options.map((o) => o[lang]).join(` ${ui.or[lang]} `)}
            </p>
          )}

          {(item.schedule || item.kcal) && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.schedule && (
                <span className="inline-flex items-center gap-1 rounded-full bg-badge px-2.5 py-1 text-sm font-medium text-badge-ink">
                  <CalendarDays className="size-4" aria-hidden />
                  {item.schedule[lang]}
                </span>
              )}
              {item.kcal && (
                <span className="inline-flex items-center gap-1 rounded-full bg-kcal px-2.5 py-1 text-sm font-semibold text-kcal-ink">
                  <Flame className="size-4" aria-hidden />
                  <span dir="ltr">{item.kcal} kcal</span>
                  {item.kcalNote && <span className="font-normal">({item.kcalNote[lang]})</span>}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
