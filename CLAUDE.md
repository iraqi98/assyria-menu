# Assyria Restaurant — Digital Menu

A view-only digital menu (no cart, no ordering) for Assyria Restaurant (مطعم آشور) at Baghdad Airport. Most guests open it from a QR code on a phone.

Stack: React + Vite + TypeScript + Tailwind CSS v4. Hosted on **GitHub Pages only** (repo `iraqi98/assyria-menu`, public; there are no Vercel or Firebase configs). Every push to `main` runs `.github/workflows/deploy.yml` (`npm ci && npm run build`, then publishes `dist/`).

```bash
npm run dev      # http://localhost:5173/assyria-menu/  (base follows VITE_SITE_URL, see below)
npm run build    # tsc --noEmit && vite build → dist/
```

## Hard rules

- **Never change prices, items, or Arabic/English translations** in `src/data/menu.ts` unless the user asks for that exact change. Design, refactor, and performance work must leave menu content alone. Don't add items or prices that aren't in the user's list.
- UI strings in `src/i18n.ts` (search placeholder, empty states, etc.) are interface copy, not menu translations. They can be edited, but say so.
- The translations "تمن" (Iraqi dish of the day) and "شوندر" (beetroot juice) were confirmed on purpose. Keep them.
- **Short names, sides in `description`.** When a dish's name included its sides or choices, it was split into a short `name` and a `description` built from the same words, with nothing added. For example, "Lamb Kebab" + "With grilled vegetables & spring onions", or "Fried Rice" + "Choose: chicken, tuna or vegetable". Search covers both name and description.

## Where things live

| What | File |
|---|---|
| All menu data: tabs, categories, items, prices, kcal, schedules, the Healthy highlight cards | `src/data/menu.ts` |
| Contact info: Assyria fields stay hidden while empty. `skyGym` (Healthy tab only) holds phone, Instagram, Facebook, WhatsApp and website, shown as a row of 44px icons (Facebook, Instagram and WhatsApp are inline SVGs in `src/components/icons/`). Also the restaurant location `assyria` (`coords`, `mapUrl`, `address`). The footer's "View on map" button (both tabs) and Sky Gym's address link both use `assyria.mapUrl`. | `src/config.ts` |
| UI strings, price format, language hook (localStorage key `assyria-menu-lang`), Arabic search normalization | `src/i18n.ts` |
| Components; icons in `src/components/icons/` (category map, inline Instagram/WhatsApp SVGs) | `src/components/` |
| Item photos: `public/images/items/NN.webp` (1200×800, 3:2; numbered 01–73, 63 unused), set `image: '/images/items/NN.webp'` on the item and run `python scripts/make-thumbs.py` (makes the `NN-thumb.webp` card thumbnail, also in subfolders). The only photo outside `items/` is `grilled-fish-healthy.webp` (Healthy-tab grilled fish) | `public/images/README.md` |
| Share tags; `__SITE_URL__` is replaced at build time | `index.html`, `vite.config.ts` |

- Shared items: "Grilled Chicken Breast" and "Grilled Fish" are each defined once (`grilledChickenBreast`, `grilledFish`) and used in both the Restaurant and Healthy tabs. Edit them in one place. In the Healthy tab, `healthyImage` replaces the photo, and `healthyDescription` ("With brown rice + vegetables") replaces the description and the side options. `src/utils/forTab.ts` picks the right ones for the card and the dialog.
- **`VITE_SITE_URL` controls the base path** (`vite.config.ts`). In CI it comes from the repo variable `SITE_URL`:
  - empty → `base: '/assyria-menu/'`, and the site runs at https://iraqi98.github.io/assyria-menu/ (current setup)
  - set (custom domain) → `base: '/'`
  - Share tags (`og:url`, `og:image`) are always absolute: the custom domain if one is set, otherwise the github.io URL.
- **Never hard-code root paths (`"/..."`) to public files.**
  - In code, use `asset()` from `src/utils/asset.ts` (it prefixes `import.meta.env.BASE_URL`). Item images already go through it in `MenuItemCard`.
  - In `index.html`, write plain root paths (`/favicon-32.png`). Vite adds the base itself in dev and in build. Don't use `%BASE_URL%` there: the dev server prefixes the base a second time.
- Commits use the GitHub noreply email (`217209951+iraqi98@users.noreply.github.com`). Keep it that way, because the repo is public.
- `?tab=healthy` deep-links to the Healthy tab (for a Sky Gym QR code).
- **Photo dialog** (`src/components/ItemDialog.tsx`): tapping a card that has a photo opens a native `<dialog>` (`showModal()`) with the 1200×800 (3:2) photo, name, price, description, options and kcal.
  - Closes via the X, Esc, a backdrop click, or a downward swipe on the photo.
  - Focus moves to the X, then returns to the card on close. Page scroll is locked while it's open. The open animation is turned off under `prefers-reduced-motion`.
  - Cards without a photo aren't clickable, since the dialog would only repeat the card.
  - Card thumbnails are 88px (`size-22`). Cards load `<name>-thumb.webp` (176×176 center crop, ≤10KB, from `scripts/make-thumbs.py`; `thumb()` in `src/utils/asset.ts`), and the full photo only loads when the dialog opens. If a photo fails to load, the card and the dialog fall back to the `UtensilsCrossed` placeholder (a card whose thumbnail fails is no longer clickable). The first 4 photos on the page are `loading="eager"` (the 1st also `fetchpriority="high"`), the rest lazy (`EAGER_PHOTOS` in `App.tsx`).
- **Background music** (`src/components/MusicToggle.tsx`, file `public/audio/bg-music.mp3`, 128 kbps, 0.3s fade in/out so the loop is seamless).
  - Always starts stopped. `preload="none"`, so nothing downloads until the first tap. Loops at volume 0.4.
  - Pauses when the tab is hidden and resumes on return only if it was playing.
  - The choice is saved in localStorage (`assyria-menu-music`) but never autoplays.
  - The equalizer bars animation is turned off under `prefers-reduced-motion`.
- **Footer** (centered in both languages, with no repeated info): the white logo, then a row of round 44px icons. Today that's only the map pin (its aria-label includes `assyria.address`; the address isn't shown as text). Assyria's own accounts join the same row once filled in `config.ts`. On the Healthy tab the pin moves inside the Sky Gym card (as its 6th icon) so it isn't shown twice, and the compact Sky Gym card follows the logo (max-width 420px, centered, in their colors: pure black `#000000`, a thin red `#e53935` top border, red icons on hover). Its heading is Sky Gym's real logo (`src/assets/sky-gym-logo.webp`, 480×360, from their print PDF, which isn't kept in `public/`), shown at 200×150 with alt "Sky Gym – Fitness and Wellness". The logo has its own black background, and the card's pure black keeps it seamless. Don't remove that black from the logo: it would break the red glow. There's no opening-hours badge. Under the logo are six icons (Instagram, Facebook, WhatsApp, phone, website, map), which wrap onto two centered rows on very narrow phones. The phone and address aren't shown as text; the icons cover them.
- **Images:** the menu photos are in `public/images/items/` (supplied by the owner); sources are in `public/images/CREDITS.md`.
- **Assyrian heritage touches** (all original SVG/CSS written in code, no images; no Ishtar Gate (Babylonian) motifs):
  - **Every menu card is a clay tablet** (`.clay-card` in `index.css`): terracotta `#e8d3b9`, one shared irregular border-radius. The grain is faint (at most 8% opacity), so text sits on a near-smooth surface. It's a single 64×64 PNG (`src/assets/clay-grain.png`, about 1KB, inlined), not an SVG filter, so 71 cards stay smooth on phones. Card text for phone legibility: name 16px/600 in ink; description and side choices 14px/500 with line-height 1.6 in `#483625` (7:1 on the darkest grain); badges 13px. Three cuneiform corner patterns alternate via `:nth-child(3n…)`, at opacity 0.4. Live Station cards (`live` prop) get a darker edge and a flame "Live Station" badge.
  - The Assyrian tree of life (`src/components/heritage/TreeOfLife.tsx`) sits faintly (7% opacity) behind the footer.
  - "𒀸𒋩" (aš-šur) appears under the footer logo in Noto Sans Cuneiform, self-hosted as a 2-glyph file (`src/assets/fonts/noto-cuneiform-ashur.woff2`, ~3KB, the file Google Fonts serves for `&text=𒀸𒋩`). If you change the characters, download a new file for them and update `unicode-range` in `src/fonts.css`.
  - There's no opening/splash screen; the menu opens directly.

## Brand identity

- **Colors: "Nimrud Palace"** (Assyrian palace: alabaster, lapis, gold). All tokens are in `@theme` in `src/index.css`. Use the tokens, never raw hex, in components.
  - Page: warm alabaster `#f5efe6` (`surface`). Raised surfaces (header, tabs, chips, search, Healthy offer cards, dialog): warm paper `#fffcf7` (`paper`), never plain white.
  - Primary: deep lapis **#1F3F7A** (`brand`), darker #162F5C (`brand-dark`). Ink #2A2420, muted #6B5F52. Footer: deep lapis night #172A4F (`footer`).
  - **Gold is ornament only, never text** (even darkened, it turns brown). Gold `#d4a94a` (`gold`) is for icons on lapis and for rules; `#b8892e` (`gold-deep`) is for hairlines. It's used on: the 1px rule under the header, the 2px rule under the section bar, the rule under each section heading, the active tab border, section and Healthy-offer icons (gold on a lapis square), the Healthy offer cards' thin border, and the schedule badge fill (`badge` #d9b25a with dark ink on it).
  - Prices are lapis everywhere, including on clay.
  - Contrast: every text pair is ≥4.5:1. Text on clay is checked against the darkest grain pixel (#d1ba9e), not the base clay. The numbers are in comments next to each token.
  - `theme-color` is #1f3f7a. The favicons, apple-touch-icon and og-image use the same lapis.
  - The Sky Gym card keeps its own black and red.
- **Logo (real Assyria logo):** crossed spoon & fork above "Assyria Restaurant" (bold serif) and "BAGHDAD AIRPORT", black on transparent.
  - Master file: `src/assets/assyria-logo.png` (1518×437, trimmed, stray speck removed).
  - Header uses `src/assets/assyria-logo.webp` (333×96, i.e. 2× of the 48px display height), rendered at a fixed 167×48 so nothing shifts while it loads. The image sits inside the `h1`, with alt "Assyria Restaurant – Baghdad Airport" (no hidden duplicate text).
  - The footer uses the same WebP turned white with CSS (`brightness-0 invert`) on the dark background.
  - Icons are cut from the logo's spoon & fork, white on lapis #1f3f7a: `public/favicon-32.png`, `public/favicon-48.png` (rounded), `public/apple-touch-icon.png` (180×180, square; iOS rounds it).
  - `public/og-image.png` (1200×630) has the logo, "مطعم آشور · المنيو الرقمي", and a thin gold rule near the bottom (no rosette band).
  - Don't redraw the logo as text or an icon font; always use the image files.
- Fonts: Playfair Display for English headings (the logo itself is an image), Inter for English body text, IBM Plex Sans Arabic for Arabic (also for Arabic headings, since Playfair has no Arabic glyphs; see `.font-display-i18n`).
  - Self-hosted via @fontsource in `src/fonts.css`: only the weights used (Inter 400–700, Playfair 700/800, Plex Arabic 400–700), latin + arabic subsets, woff2, `font-display: swap`. Using a new weight means adding its `@font-face` there.
  - The `preload` plugin in `vite.config.ts` fills the `<!-- font-preload -->` marker in `index.html` at build: a preload for the header logo (the LCP element), plus one font for the saved language (Playfair 700 in English, Plex Arabic 400 in Arabic).
  - Nothing loads from Google Fonts. Fonts are never inlined as base64 (`assetsInlineLimit` in `vite.config.ts`), so they stay out of the render-blocking CSS.
- Under the header there's only a thin 1px gold rule (`border-gold-deep`) separating it from the content. The glazed-brick rosette band was removed, from the site and from `og-image.png`. Keep the decoration quiet.
- Clean, flat cards: rounded corners, hairline borders, no gradient washes, no stacked shadows. Prices are bold lapis with tabular numerals, formatted as `12,000 IQD` / `12,000 د.ع`.
- Arabic switches the page to RTL (`dir="rtl"`). An inline script in `index.html` applies the saved language before first paint, so there's no flash.
- Quality floor: every tap target is ≥44px, focus rings are visible (`:focus-visible`), reduced motion is respected, safe-area insets are handled, and nothing scrolls sideways at 375px.

## Skills for this project

Use the relevant skills automatically on every request. No need to ask first.

- **UI / design:** `frontend-design`, `web-design-guidelines` (fetch the Vercel rules through the web-fetch agent), `ui-ux-pro-max` (`scripts/search.py` with `--domain ux`, `--stack react`, and `--rtl` for Arabic work).
  - Ignore `ui-ux-pro-max --design-system` palette and layout suggestions. The brand above is fixed.
- **taste-skill:** only its tap-size, focus, and press-feedback rules. Its marketing-site rules (one section per screen, stock photos, no real phone numbers) conflict with this brief. Don't run its gate.
- **Accessibility:** `design:accessibility-review`.
- **Code quality:** `simplify`, `code-review`.
- **Verification:** `webapp-testing` / Playwright at a 390×844 viewport, checked in both English and Arabic.
- **Deploy:** `engineering:deploy-checklist`.

Check UI changes in the browser (both languages, both tabs) before calling them done, and finish with `npm run build`.

## Adding the custom domain (إضافة الدومين)

Do these steps once a domain is bought. The examples use `menu.example.com`; replace it with the real domain.

1. **DNS** (at the domain registrar):
   - Subdomain (recommended, e.g. `menu.example.com`): add a `CNAME` record pointing to `iraqi98.github.io`.
   - Apex domain (`example.com`): add `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Optionally add `AAAA` records `2606:50c0:8000::153` through `2606:50c0:8003::153`, plus a `www` CNAME to `iraqi98.github.io`.
2. **Verify the domain** in GitHub (Settings → Pages → Verified domains, at the account level). This stops anyone else from claiming it on Pages.
3. **Attach it to the repo.** With an Actions deploy, no `CNAME` file is needed:
   ```bash
   gh api -X PUT repos/iraqi98/assyria-menu/pages -f cname=menu.example.com
   ```
4. **HTTPS.** After DNS resolves and GitHub issues the certificate (minutes to about an hour), turn on HTTPS enforcement:
   ```bash
   gh api -X PUT repos/iraqi98/assyria-menu/pages -F https_enforced=true
   ```
5. **Switch the build to the domain.** Setting `SITE_URL` changes `base` from `/assyria-menu/` to `/` automatically and points the share tags at the domain. No code change is needed:
   ```bash
   gh variable set SITE_URL --body "https://menu.example.com" -R iraqi98/assyria-menu
   gh workflow run deploy.yml -R iraqi98/assyria-menu
   ```
6. **Verify.**
   - The site loads at the domain root, with styles and assets. The Network tab shows no 404s; paths are `/assets/...`, no longer `/assyria-menu/assets/...`.
   - View the page source: `og:image` should be `https://menu.example.com/og-image.png`.
   - Test a share preview in WhatsApp, or with the Facebook Sharing Debugger.
   - `/?tab=healthy` opens the Healthy tab.
   - https://iraqi98.github.io/assyria-menu/ now redirects to the domain (GitHub handles this once the custom domain is set).
7. **QR codes.** Generate them for the final domain: the main menu link, and `/?tab=healthy` for Sky Gym.

**Rollback:** re-run the last good "Deploy to GitHub Pages" run (Actions tab → run → Re-run jobs), or `git revert` the bad commit and push.
