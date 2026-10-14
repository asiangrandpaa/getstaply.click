# getstaply.click

Launch website for **Staply**, Chaitanya's native Mac file organizer (₹999 one-time). Domain: getstaply.click. Buildless static site: plain HTML, CSS and JavaScript in `dist/`. No framework, no package install, no build step.

## Run
- `python3 -m http.server 4317 --directory dist --bind 127.0.0.1` → http://127.0.0.1:4317 (also in `.claude/launch.json`).

## Where things live
- `dist/index.html` — all page sections, copy, FAQs, SEO/OG tags (canonical https://getstaply.click/).
- `dist/style.css` — marketing page styles. The glass header/nav overrides are at the end of the file.
- `dist/demo.css` — the interactive app window. Everything is prefixed `sx-`; light and dark (`#app-demo.dark`) tokens at the top.
- `dist/app.js` — the demo engine (top half) and page behaviors (bottom half, after "Marketing page").
- `dist/tour.js` — timing for the automatic natural-search walkthrough. `dist/search-engine.js` — the sample natural-English search parser.
- `dist/config.js` — release URLs (`checkoutUrl`, `downloadUrl`, `ready`). Keep `ready: false` until checkout, licensing and a signed/notarized installer exist.
- `dist/assets/` — fonts (DM Sans, Manrope, OFL), app mark and artwork. `artwork/` holds the high-res originals.

## Rules
- **The demo window must match the native Mac app exactly** (the SwiftUI source is in `~/Documents/Codex/2026-10-13/i-want-x20/outputs/Staply/Sources/Staply/`: ContentView, WorkspaceViews, PreviewViews, AppStore). Same sidebar sections and order, same labels, buttons, menus, sheets and shortcuts. Don't invent features the app doesn't have.
- The demo only uses sample files; it never reads or changes a visitor's files. Trash in the demo is reversible (Undo).
- Staply blue is `#3D6EF0`. Glassmorphism: translucent white, gradient light edges, soft blue-tinted shadows. Keep text high-contrast.
- Don't invent prices, reviews, customer counts or notarization claims.

## Checks (run after changes)
- `node --check dist/app.js && node scripts/test-search.cjs && node scripts/test-tour.cjs && python3 scripts/check-site.py`
