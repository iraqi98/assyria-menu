# Assyria Restaurant — Digital Menu

A view-only digital menu (no cart, no ordering) for Assyria Restaurant (مطعم آشور) at Baghdad Airport. Most guests open it from a QR code on a phone.

Stack: React + Vite + TypeScript + Tailwind CSS v4. Deploys to Vercel (or Firebase Hosting via `firebase.json`).

```bash
npm run dev      # http://localhost:5173
npm run build    # tsc --noEmit && vite build → dist/
```

## Hard rules

- **Never change prices, items, or Arabic/English translations** in `src/data/menu.ts` unless the user asks for that exact change. Design, refactor, and performance work must leave menu content alone. Don't add items or prices that aren't in the user's list.
- UI strings in `src/i18n.ts` (search placeholder, empty states, etc.) are interface copy, not menu translations. They can be edited, but say so.
- The translations "تمن" (Iraqi dish of the day) and "شوندر" (beetroot juice) were confirmed on purpose. Keep them.

## Where things live

| What | File |
|---|---|
| All menu data: tabs, categories, items, prices, kcal, schedules, the Healthy highlight cards | `src/data/menu.ts` |
| Contact info (Assyria fields stay hidden while empty; Sky Gym shows on the Healthy tab only) | `src/config.ts` |
| UI strings, price format, language hook (localStorage key `assyria-menu-lang`), Arabic search normalization | `src/i18n.ts` |
| Components; icons in `src/components/icons/` (category map, inline Instagram/WhatsApp SVGs) | `src/components/` |
| Item photos: `public/images/<item-id>.webp`, then set `image: '/images/<id>.webp'` on the item | `public/images/README.md` |
| Share tags; `__SITE_URL__` is replaced at build time | `index.html`, `vite.config.ts` |

- Shared items: "Grilled Chicken Breast" and "Grilled Fish" are each defined once (`grilledChickenBreast`, `grilledFish`) and used in both the Restaurant and Healthy tabs. Edit them in one place.
- Site URL for og tags: `VITE_SITE_URL` if set, else `https://$VERCEL_PROJECT_PRODUCTION_URL` (set by Vercel), else relative paths.
- `?tab=healthy` deep-links to the Healthy tab (for a Sky Gym QR code).

## Brand identity

- Background: white / very light (`--color-surface` #f6f8fb). Primary blue **#2B63A9** (`brand`), darker blue #1F4C85 (`brand-dark`). Ink #1F2328. Muted text #5F6672 (keeps ≥4.5:1 contrast).
- Wordmark: "Assyria Restaurant" in bold Playfair Display (one colour), "BAGHDAD AIRPORT" small and tracked below it, with a fork-and-knife icon (lucide `UtensilsCrossed`). The wordmark stays English/LTR in both languages and carries `translate="no"`.
- Fonts: Playfair Display for headings (English), Inter for English body text, IBM Plex Sans Arabic for Arabic (also for Arabic headings, since Playfair has no Arabic glyphs; see `.font-display-i18n`).
- Signature element: the glazed-brick **rosette band** under the header (`.rosette-band` in `src/index.css`). It's the one decorative flourish; keep everything else quiet.
- Clean, flat cards: rounded corners, hairline borders, no gradient washes, no stacked shadows. Prices are bold blue with tabular numerals, formatted as `12,000 IQD` / `12,000 د.ع`.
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
- **Deploy:** `engineering:deploy-checklist`; for Firebase, the firebase plugin.

Check UI changes in the browser (both languages, both tabs) before calling them done, and finish with `npm run build`.
