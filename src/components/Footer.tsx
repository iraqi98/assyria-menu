import { Dumbbell, Globe, MapPin, Phone } from 'lucide-react';
import logoUrl from '../assets/assyria-logo.webp';
import { LOGO_ALT } from './Header';
import { assyria, assyriaContact, skyGym } from '../config';
import type { Lang } from '../data/menu';
import { ui } from '../i18n';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './icons';

export function Footer({ lang, showSkyGym }: { lang: Lang; showSkyGym: boolean }) {
  const { phone, whatsapp, instagram } = assyriaContact;
  const hasAssyria = Boolean(phone || whatsapp || instagram);

  const link =
    'inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm transition-colors hover:bg-white/20 active:bg-white/25';

  return (
    <footer className="mt-10 bg-ink text-white">
      <div className="mx-auto max-w-3xl px-safe pt-8 pb-safe space-y-6">
        {/* Same logo as the header, turned white for the dark footer */}
        <img
          src={logoUrl}
          alt={LOGO_ALT}
          width={139}
          height={40}
          loading="lazy"
          decoding="async"
          className="block brightness-0 invert"
          style={{ width: 139, height: 40 }}
        />

        {/* Location: shown on both tabs */}
        <div className="space-y-2">
          <a
            href={assyria.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark active:bg-brand-dark"
          >
            <MapPin className="size-4" aria-hidden />
            {ui.viewOnMap[lang]}
            <span className="sr-only"> {ui.opensNewTab[lang]}</span>
          </a>
          <p className="text-sm text-white/90">{assyria.address[lang]}</p>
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
          <div className="rounded-2xl bg-white/[0.06] p-4 space-y-2">
            <h2 translate="no" className="flex items-center gap-2 font-semibold">
              <Dumbbell className="size-5 text-brand-100" aria-hidden />
              {skyGym.name}
            </h2>

            {/* Social / contact icons, 44px each */}
            <ul className="flex flex-wrap gap-2">
              {[
                { href: skyGym.instagram, label: `${skyGym.name} ${ui.onInstagram[lang]}`, icon: <InstagramIcon className="size-5" />, external: true },
                { href: skyGym.facebook, label: `${skyGym.name} ${ui.onFacebook[lang]}`, icon: <FacebookIcon className="size-5" />, external: true },
                { href: skyGym.whatsapp, label: `${skyGym.name} ${ui.onWhatsApp[lang]}`, icon: <WhatsAppIcon className="size-5" />, external: true },
                { href: `tel:${skyGym.phoneIntl}`, label: `${ui.callPhone[lang]} ${skyGym.name}`, icon: <Phone className="size-5" aria-hidden />, external: false },
                { href: skyGym.website, label: lang === 'ar' ? `${ui.website[lang]} ${skyGym.name}` : `${skyGym.name} ${ui.website[lang]}`, icon: <Globe className="size-5" aria-hidden />, external: true },
              ].map(({ href, label, icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-label={external ? `${label} ${ui.opensNewTab[lang]}` : label}
                    title={label}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:bg-white/25"
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/70">{skyGym.hours[lang]}</p>

            <a
              href={`tel:${skyGym.phoneIntl}`}
              className="flex min-h-11 items-center gap-2 text-sm text-white/90 hover:text-white"
            >
              <Phone className="size-4" aria-hidden />
              <span>{ui.phone[lang]}:</span>
              <span dir="ltr" className="tabular-nums underline decoration-white/30 underline-offset-4">
                {skyGym.phone}
              </span>
            </a>
            <a
              href={assyria.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 text-sm text-white/90 hover:text-white"
            >
              <MapPin className="size-4 shrink-0" aria-hidden />
              <span className="underline decoration-white/30 underline-offset-4">
                {skyGym.address[lang]}
              </span>
              <span className="sr-only"> {ui.opensNewTab[lang]}</span>
            </a>
          </div>
        )}

        <div className="space-y-1 text-xs text-white/70">
          <p>{ui.rights[lang]}</p>
          <p>{ui.imagesNote[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
