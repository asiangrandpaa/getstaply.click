# getstaply.click

Launch website for **Staply**, Chaitanya's native Mac file organizer (one-time: ₹999 in India, $19 elsewhere, both + tax). Domain: getstaply.click. Buildless static site: plain HTML, CSS and JavaScript in `dist/`. No framework, no package install, no build step.

## Run
- `python3 -m http.server 4317 --directory dist --bind 127.0.0.1` → http://127.0.0.1:4317 (also in `.claude/launch.json`).

## Where things live
- `dist/index.html` — all page sections, copy, FAQs, SEO/OG tags (canonical https://getstaply.click/).
- `dist/style.css` — marketing page styles. The glass header/nav overrides are at the end of the file.
- `dist/demo.css` — the interactive app window. Everything is prefixed `sx-`; light and dark (`#app-demo.dark`) tokens at the top.
- `dist/app.js` — the demo engine (top half) and page behaviors (bottom half, after "Marketing page").
- `dist/tour.js` — timing for the automatic natural-search walkthrough. `dist/search-engine.js` — the sample natural-English search parser.
- `dist/config.js` — prices and the Dodo checkout links (`checkoutUrl` live, `testCheckoutUrl` test mode, `ready`). Keep `ready: false` until the live product and a live-mode app build exist. The app ships ad-hoc signed and is **not notarized** (no paid Apple Developer account, by choice): buyers confirm it once via System Settings › Privacy & Security › Open Anyway, and the FAQ and /thanks explain this. `?checkout=test` on the page URL uses the test checkout without changing what visitors see.
- `dist/terms.html`, `privacy.html`, `refunds.html` (+ `legal.css`) — policies Dodo's verification requires, linked from the footer. Refunds: all sales final, except duplicate charges and where law requires. Keep them in sync with what the app actually sends (license checks with the Mac's computer name to Dodo; daily update check to getstaply.click).
- Hosting: **Cloudflare** (Workers static assets, project `getstaply-click`), auto-deploys every push to `main`; DNS is on Cloudflare (nameservers moved from Spaceship 2026-10-15; Spacemail MX/SPF/DKIM/DMARC/SRV records live there). `www` → apex is a Cloudflare Redirect Rule. `dist/_headers` sets cache headers (assets immutable, `/updates/*` no-cache); clean URLs (`/terms`) are automatic.
- `dist/thanks.html` — Dodo's post-payment redirect (`/thanks`); shows the license key from the redirect query and the next steps.
- Selling: Dodo product `pdt_0Npjc5Su6yCCG3kLABupp` (test mode) with a License Key entitlement (2 Macs, no expiry) and a Digital Files entitlement (the .dmg). The download link is only emailed with the key; the site never offers a public download. Prices are tax-exclusive; JS shows ₹ to visitors in the India time zone, $ to everyone else.
- `dist/updates/` — Sparkle update feeds: `appcast.xml` (live) and `test/appcast.xml` (test-mode builds), plus each release's signed zip and notes. Written by `make-update.sh` in the Staply app folder; never hand-edit a published item (signatures). Keep these files served with no long cache.
- `dist/assets/` — fonts (DM Sans, Manrope, OFL), app mark and artwork. `artwork/` holds the high-res originals.

## Rules
- **The demo window must match the native Mac app exactly** (the SwiftUI source is in `~/Documents/Codex/2026-10-13/i-want-x20/outputs/Staply/Sources/Staply/`: ContentView, WorkspaceViews, PreviewViews, AppStore, FinderViews, FinderFeatures, and StaplyApp for menu shortcuts). Same sidebar sections and order, same labels, buttons, menus, sheets and shortcuts. Don't invent features the app doesn't have.
- The demo only uses sample files; it never reads or changes a visitor's files. Trash in the demo is reversible (Undo).
- Staply blue is `#3D6EF0`. Glassmorphism: translucent white, gradient light edges, soft blue-tinted shadows. Keep text high-contrast.
- Don't invent prices, reviews, customer counts or notarization claims. Staply is not notarized; never imply it is.

## Checks (run after changes)
- `node --check dist/app.js && node scripts/test-search.cjs && node scripts/test-tour.cjs && python3 scripts/check-site.py`
