import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { CategoryNav } from './components/CategoryNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HealthyHighlights } from './components/HealthyHighlights';
import { MainTabs, tabButtonId, tabPanelId } from './components/MainTabs';
import { MenuItemCard } from './components/MenuItemCard';
import { ItemDialog } from './components/ItemDialog';
import { SearchBar } from './components/SearchBar';
import { categoryIcons } from './components/icons';
import { menu, type MenuItem, type MenuTab } from './data/menu';
import { normalize, ui, useLang } from './i18n';
import { forTab } from './utils/forTab';

const NAV_OFFSET = 64; // sticky category bar height
const EAGER_PHOTOS = 4; // the first photos on the page load eagerly; the rest are lazy

/** ?tab=healthy deep-links straight to the Healthy tab (handy for a Sky Gym QR code). */
function initialTab(): MenuTab['id'] {
  const t = new URLSearchParams(window.location.search).get('tab');
  return t === 'healthy' ? 'healthy' : 'restaurant';
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const { lang, toggle, t } = useLang();
  const [tabId, setTabId] = useState<MenuTab['id']>(initialTab);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const tab = menu.find((m) => m.id === tabId)!;
  const [activeCat, setActiveCat] = useState(tab.categories[0].id);
  const lockSpy = useRef(false);
  const lockTimer = useRef<number | undefined>(undefined);

  /* ---------- photo dialog ---------- */
  const [selected, setSelected] = useState<{ item: MenuItem; healthy: boolean } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const openItem = useCallback((item: MenuItem, healthy: boolean, opener: HTMLElement) => {
    openerRef.current = opener;
    setSelected({ item, healthy });
  }, []);
  const closeItem = useCallback(() => {
    setSelected(null);
    // give focus back to the card that opened the dialog
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }, []);

  const changeTab = (id: MenuTab['id']) => {
    setTabId(id);
    setQuery('');
    setActiveCat(menu.find((m) => m.id === id)!.categories[0].id);
    const url = new URL(window.location.href);
    if (id === 'healthy') url.searchParams.set('tab', 'healthy');
    else url.searchParams.delete('tab');
    window.history.replaceState(null, '', url);
  };

  /* ---------- search across both tabs ---------- */
  const results = useMemo(() => {
    const q = normalize(deferredQuery);
    if (!q) return null;
    const seen = new Set<string>();
    const out: { item: MenuItem; tab: MenuTab; category: string }[] = [];
    for (const m of menu) {
      for (const c of m.categories) {
        for (const item of c.items) {
          if (seen.has(item.id)) continue;
          const hay = [
            item.name.en,
            item.name.ar,
            item.description?.en,
            item.description?.ar,
            item.healthyDescription?.en,
            item.healthyDescription?.ar,
          ]
            .filter(Boolean)
            .join(' ');
          if (normalize(hay).includes(q)) {
            seen.add(item.id);
            out.push({ item, tab: m, category: c.name[lang] });
          }
        }
      }
    }
    return out;
  }, [deferredQuery, lang]);

  /* ---------- scroll spy ----------
   * An IntersectionObserver on a 1px line just under the sticky bar fires when a section
   * crosses it; we then pick the last section whose top has passed the line.
   * The last section is often too short to ever reach that line, so a cheap, rAF-throttled
   * scroll listener (not just `scrollend`, which Safari lacks) activates it whenever the page
   * is scrolled to the bottom. */
  useEffect(() => {
    if (results) return;
    const ids = tab.categories.map((c) => c.id);
    const els = ids
      .map((id) => document.getElementById(`cat-${id}`))
      .filter((el): el is HTMLElement => !!el);
    const line = NAV_OFFSET + 16;
    const atBottom = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

    const update = () => {
      if (lockSpy.current) return;
      let current = ids[0];
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id.replace('cat-', '');
      }
      if (atBottom()) current = ids[ids.length - 1];
      setActiveCat(current);
    };

    const observer = new IntersectionObserver(update, {
      rootMargin: `-${line}px 0px -${Math.max(0, window.innerHeight - line - 1)}px 0px`,
    });
    els.forEach((el) => observer.observe(el));

    // Bottom edge: checked on every scroll event (one rAF per frame at most)
    let raf = 0;
    let wasAtBottom = false;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const bottom = atBottom();
        if (bottom) {
          if (!lockSpy.current) setActiveCat(ids[ids.length - 1]);
        } else if (wasAtBottom) {
          update(); // just left the bottom: recompute from section positions
        }
        wasAtBottom = bottom;
      });
    };
    // scrollend (where supported) also settles the top edge after a fling
    const onScrollEnd = () => update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
    };
  }, [tab, results]);

  const scrollToCategory = useCallback((id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (!el) return;
    setActiveCat(id);
    lockSpy.current = true;
    window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => (lockSpy.current = false), 900);
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET - 8;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, []);

  // Counts the photos in display order on each render: the 1st gets fetchpriority high,
  // the first EAGER_PHOTOS load eagerly, the rest lazily
  let photoCount = 0;
  const photoPriority = (item: MenuItem, healthy: boolean) => {
    if (!forTab(item, healthy).image) return undefined;
    const n = photoCount++;
    return n === 0 ? 'high' : n < EAGER_PHOTOS ? 'eager' : undefined;
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <a
        href="#menu"
        className="skip-link rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white"
      >
        {t(ui.skip)}
      </a>
      <Header lang={lang} onToggle={toggle} />

      <main id="menu" className="mx-auto w-full max-w-3xl flex-1 px-safe pt-4 space-y-4">
        <MainTabs tabs={menu} active={tabId} lang={lang} onChange={changeTab} />

        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={t(ui.searchPlaceholder)}
          clearLabel={t(ui.clear)}
        />

        <div id={tabPanelId} role="tabpanel" aria-labelledby={tabButtonId(tabId)} className="space-y-4">
          {results ? (
            <section aria-live="polite" className="space-y-3 pb-4">
              <h2 className="text-sm font-semibold text-muted">
                {t(ui.results)} ({results.length})
              </h2>
              {results.length === 0 ? (
                <p className="rounded-2xl bg-paper border border-black/[0.06] p-6 text-center text-muted">
                  {t(ui.noResults).replace('{q}', deferredQuery.trim())}
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {results.map(({ item, tab: m, category }) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      lang={lang}
                      healthy={m.id === 'healthy'}
                      priority={photoPriority(item, m.id === 'healthy')}
                      onOpen={(el) => openItem(item, m.id === 'healthy', el)}
                      tag={m.id === 'healthy' ? `${m.name[lang]} / ${category}` : category}
                    />
                  ))}
                </div>
              )}
            </section>
          ) : (
            <>
              {tab.id === 'healthy' && <HealthyHighlights lang={lang} />}

              <CategoryNav
                categories={tab.categories}
                active={activeCat}
                lang={lang}
                label={t(ui.categories)}
                onSelect={scrollToCategory}
              />

              <div className="space-y-8 pb-4">
                {tab.categories.map((c) => {
                  const Icon = categoryIcons[c.icon];
                  return (
                    <section
                      key={c.id}
                      id={`cat-${c.id}`}
                      aria-labelledby={`h-${c.id}`}
                      className="menu-section"
                    >
                      <h2
                        id={`h-${c.id}`}
                        className="mb-3 flex items-center gap-2 border-b-2 border-gold pb-2 text-xl font-display-i18n text-ink"
                      >
                        <span className="grid place-items-center size-8 rounded-lg bg-brand text-gold">
                          <Icon className="size-[18px]" aria-hidden />
                        </span>
                        {c.name[lang]}
                        <span className="text-sm font-sans font-normal text-muted tabular-nums">
                          {c.items.length}
                        </span>
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {c.items.map((item) => (
                          <MenuItemCard
                            key={item.id}
                            item={item}
                            lang={lang}
                            healthy={tab.id === 'healthy'}
                            priority={photoPriority(item, tab.id === 'healthy')}
                            onOpen={(el) => openItem(item, tab.id === 'healthy', el)}
                            live={c.id === 'live-station'}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      {selected && (
        <ItemDialog
          item={selected.item}
          healthy={selected.healthy}
          lang={lang}
          onClose={closeItem}
        />
      )}

      <Footer lang={lang} showSkyGym={tab.id === 'healthy'} />
    </div>
  );
}
