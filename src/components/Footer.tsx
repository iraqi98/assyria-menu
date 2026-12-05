import { Dumbbell, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { assyriaContact, skyGymContact } from '../config';
import type { Lang } from '../data/menu';
import { ui } from '../i18n';
import { InstagramIcon, WhatsAppIcon } from './icons';

export function Footer({ lang, showSkyGym }: { lang: Lang; showSkyGym: boolean }) {
  const { phone, whatsapp, instagram } = assyriaContact;
  const hasAssyria = Boolean(phone || whatsapp || instagram);

  const link =
    'inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm transition-colors hover:bg-white/20 active:bg-white/25';

  return (
    <footer className="mt-10 bg-ink text-white">
      <div className="mx-auto max-w-3xl px-safe pt-8 pb-safe space-y-6">
        <div dir="ltr" translate="no" className="flex items-center gap-3">
          <UtensilsCrossed className="size-6 text-brand-100" aria-hidden />
          <div className="leading-tight">
            <p className="font-display text-xl font-extrabold">Assyria Restaurant</p>
            <p className="text-[0.65rem] tracking-[0.28em] text-white/70">BAGHDAD AIRPORT</p>
          </div>
        </div>

        {hasAssyria && (
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-white/80">{ui.contact[lang]}</h2>
            <div className="flex flex-wrap gap-2">
              {phone && (
                <a href={`tel:${phone}`} className={link}>
                  <Phone className="size-4" aria-hidden />
                  <span dir="ltr">{phone}</span>
                </a>
              )}
              {whatsapp && (
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className={link}>
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              )}
              {instagram && (
                <a
                  href={`https://instagram.com/${instagram}`}
                  target="_blank"
                  rel="noreferrer"
                  className={link}
                >
                  <InstagramIcon className="size-4" />
                  <span dir="ltr">@{instagram}</span>
                </a>
              )}
            </div>
          </div>
        )}

        {showSkyGym && (
          <div className="rounded-2xl bg-white/[0.06] p-4 space-y-1">
            <h2 translate="no" className="flex items-center gap-2 font-semibold">
              <Dumbbell className="size-5 text-brand-100" aria-hidden />
              {skyGymContact.name}
            </h2>
            <a
              href={`tel:${skyGymContact.phone}`}
              className="flex min-h-11 items-center gap-2 text-sm text-white/90 hover:text-white"
            >
              <Phone className="size-4" aria-hidden />
              <span>{ui.phone[lang]}:</span>
              <span dir="ltr" className="tabular-nums underline decoration-white/30 underline-offset-4">
                {skyGymContact.phone}
              </span>
            </a>
            <p className="flex items-center gap-2 text-sm text-white/90">
              <MapPin className="size-4 shrink-0" aria-hidden />
              {skyGymContact.address[lang]}
            </p>
          </div>
        )}

        <p className="text-xs text-white/70">{ui.rights[lang]}</p>
      </div>
    </footer>
  );
}
