import type { ReactNode } from 'react';
import { Globe, MapPin, Phone } from 'lucide-react';
import logoUrl from '../assets/assyria-logo.webp';
import { LOGO_ALT } from './Header';
import { assyria, assyriaContact, skyGym } from '../config';
import type { Lang } from '../data/menu';
import { ui } from '../i18n';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './icons';
import { TreeOfLife } from './heritage/TreeOfLife';

interface IconLink {
  href: string;
  label: string;
  icon: ReactNode;
  /** web links open in a new tab; tel: links open the dialer */
  external: boolean;
}

/** A centered row of round 44px icon links. */
function IconRow({ links, lang, variant }: { links: IconLink[]; lang: Lang; variant: 'assyria' | 'skygym' }) {
  const tone =
    variant === 'skygym'
      ? 'bg-white/[0.08] text-white hover:bg-white/[0.14] hover:text-[#e53935] focus-visible:text-[#e53935]'
      : 'bg-white/10 text-white hover:bg-white/20 active:bg-white/25';
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {links.map(({ href, label, icon, external }) => (
        <li key={href}>
          <a
            href={href}
            aria-label={external ? `${label} ${ui.opensNewTab[lang]}` : label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`grid size-11 place-items-center rounded-full transition-colors ${tone}`}
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ lang, showSkyGym }: { lang: Lang; showSkyGym: boolean }) {
  const { phone, whatsapp, instagram } = assyriaContact;

  const mapLink: IconLink = {
    href: assyria.mapUrl,
    label: `${ui.viewOnMap[lang]}: ${assyria.address[lang]}`,
    icon: <MapPin className="size-5" aria-hidden />,
    external: true,
  };

  // Assyria row: the map pin now; the restaurant's own accounts join it once filled in config.ts
  const assyriaLinks: IconLink[] = [
    mapLink,
    ...(instagram
      ? [{ href: `https://instagram.com/${instagram}`, label: `Assyria ${ui.onInstagram[lang]}`, icon: <InstagramIcon className="size-5" />, external: true }]
      : []),
    ...(whatsapp
      ? [{ href: `https://wa.me/${whatsapp}`, label: `Assyria ${ui.onWhatsApp[lang]}`, icon: <WhatsAppIcon className="size-5" />, external: true }]
      : []),
    ...(phone
      ? [{ href: `tel:${phone}`, label: `${ui.callPhone[lang]} Assyria`, icon: <Phone className="size-5" aria-hidden />, external: false }]
      : []),
  ];

  const assyriaRow = showSkyGym ? assyriaLinks.filter((l) => l !== mapLink) : assyriaLinks;

  const skyGymLinks: IconLink[] = [
    { href: skyGym.instagram, label: `${skyGym.name} ${ui.onInstagram[lang]}`, icon: <InstagramIcon className="size-5" />, external: true },
    { href: skyGym.facebook, label: `${skyGym.name} ${ui.onFacebook[lang]}`, icon: <FacebookIcon className="size-5" />, external: true },
    { href: skyGym.whatsapp, label: `${skyGym.name} ${ui.onWhatsApp[lang]}`, icon: <WhatsAppIcon className="size-5" />, external: true },
    { href: `tel:${skyGym.phoneIntl}`, label: `${ui.callPhone[lang]} ${skyGym.name} ${skyGym.phone}`, icon: <Phone className="size-5" aria-hidden />, external: false },
    {
      href: skyGym.website,
      label: lang === 'ar' ? `${ui.website[lang]} ${skyGym.name}` : `${skyGym.name} ${ui.website[lang]}`,
      icon: <Globe className="size-5" aria-hidden />,
      external: true,
    },
    mapLink, // same place, so on the Healthy tab the pin lives inside the card
  ];

  return (
    <footer className="relative mt-10 overflow-hidden bg-footer text-white">
      {/* Assyrian sacred tree, very faint, behind the middle of the footer */}
      <TreeOfLife className="pointer-events-none absolute left-1/2 top-1/2 h-[92%] max-h-[280px] -translate-x-1/2 -translate-y-1/2 text-white opacity-[0.07]" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5 px-safe pt-8 pb-safe text-center">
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
        {/* "Aššur" in cuneiform (aš-šur), set in Noto Sans Cuneiform (only these 2 glyphs are loaded) */}
        <p
          lang="akk"
          role="img"
          aria-label={ui.cuneiform[lang]}
          title={ui.cuneiform[lang]}
          className="-mt-3 font-cuneiform text-xl leading-none tracking-[0.3em] text-white/75"
        >
          𒀸𒋩
        </p>

        {/* On the Healthy tab the map pin moves into the Sky Gym card, so it isn't shown twice;
            Assyria's own accounts (once set) still show here on both tabs */}
        {assyriaRow.length > 0 && <IconRow links={assyriaRow} lang={lang} variant="assyria" />}

        {/* Sky Gym partner card (Healthy tab): their own look, black with a red accent */}
        {showSkyGym && (
          <section
            aria-labelledby="skygym-title"
            className="w-full max-w-[420px] rounded-2xl border-t-2 border-[#e53935] bg-[#0d0d0d] px-4 pt-4 pb-5 shadow-lg shadow-black/30"
          >
            <div className="flex items-center justify-center gap-2">
              <div dir="ltr" translate="no" className="leading-none">
                <h2 id="skygym-title" className="text-2xl font-black tracking-wide">
                  SKY GYM
                </h2>
                <p className="mt-1 text-[0.7rem] font-medium tracking-[0.18em] text-white/60 uppercase">
                  Fitness &amp; Wellness
                </p>
              </div>
              <span className="self-start whitespace-nowrap rounded-full bg-[#e53935] px-2 py-0.5 text-[0.7rem] font-bold text-white">
                {skyGym.hours[lang]}
              </span>
            </div>
            <div className="mt-4">
              <IconRow links={skyGymLinks} lang={lang} variant="skygym" />
            </div>
          </section>
        )}
      </div>
    </footer>
  );
}
