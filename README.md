# getstaply.click — Staply launch website

A custom white and Staply-blue (#3D6EF0) marketing website. Buildless HTML, CSS, and JavaScript. No framework, package install, database, tracking, or API keys needed.

## Run locally

From this folder:

```sh
python3 -m http.server 4317 --directory dist --bind 127.0.0.1
```

Open http://127.0.0.1:4317. For production, serve the `dist` folder as static files over HTTPS.

## Included

- Two original high-quality generated glass illustrations, optimized WebP versions and high-resolution originals in `artwork/`.
- Existing Staply logo and an actual native development screenshot.
- Responsive desktop, tablet, and mobile layouts; original typography and editorial composition.
- Staply-styled sidebar with Home, Recents, Favorites, Collections, all six library types, Large Files, Screenshots, Duplicates, Clean Up, Downloaded From, and seven sample locations.
- CHAI is the home location and a folder card in the library, with Desktop, Documents, Downloads, Pictures, Movies, and Music beneath it.
- Working sample views for every sidebar item; duplicates and cleanup are review-only and never delete visitor files.
- Native-inspired toolbar, folder cards, and Downloaded From shelves with working View all filters.
- Four automatically cycling natural-English searches (no query selection required): PDFs from last week over 5 MB, videos in August, screenshots with studio notes, and PDFs from Gmail.
- Real sample filtering by name/type/date/size/source/extracted text; editable queries, parsed chips, skeleton-to-result transitions, play/pause, and cancellation on manual input.
- Grid/list toggle, preview dialogs, favorites, collections, and demo Back/Forward history.
- Pointer-following liquid-glass highlights, spring hover feedback, blue selection indicators, and circular appearance animation. Autoplay starts when the demo enters view, cycles through all four searches, and repeats. The four query cards are noninteractive progress indicators. Offscreen playback suspends and resumes on return; an explicit pause stays paused. Reduced-motion uses immediate result changes without typing or transition animations.
- Light/dark demo with circular icon animation, hover surfaces, scroll progress and reduced-motion support.
- Copy-text example, source shortcuts, checkbox cleanup calculator and review dialog.
- Feature directory, privacy explanation, keyboard shortcuts, FAQs, release notes, pricing and release-status dialogs.
- ₹999 one-time price and the user's requested launch benefits.
- Self-hosted DM Sans and Manrope fonts with OFL licenses in `dist/assets`.

## Release status — important

This is a complete website preview, not an active store. Purchasing and downloading intentionally show release-status dialogs. The native app is currently a local development build and does not yet implement paid licensing. The site does not offer that unlicensed development build for public download.

No price comparison, customer count, discount, testimonial, performance claim, or Apple notarization claim has been invented. The site covers the reference's relevant product topics with original composition and copy. Reviews and social promotions are omitted because Staply has no supplied customer reviews or approved promotion terms.

Before opening sales:

1. Complete the license service and native activation/deactivation flow. Validate key ownership against the Staply product. Keep merchant credentials server-side.
2. Sign and notarize the app, test supported machines, and finish OCR and release checks.
3. Configure the product and payment checkout for the agreed ₹999 offer. Confirm device limits, refund/purchase terms and support contact details.
4. Host the signed installer and configure verified HTTPS checkout/download URLs in `dist/config.js`.
5. Update the launch-status copy in `index.html` and `app.js`, including badges, FAQs, release notes, download labels and purchase information. Set `ready: true` only when everything above is ready.
6. Test live end-to-end purchase, emailed key, activation, transfer, refund, and installer delivery before changing the site's audience to public.

The app’s free-update offer is included as requested. Automatic updates and license features are explicitly described as planned. Website demos use sample data only; nothing scans or changes the visitor’s files. Demo favorites/collections reset on reload. Clipboard writes occur only when Copy text is clicked.

## Edit

- `dist/index.html`: content, sections, FAQs, SEO, pricing copy.
- `dist/style.css`: overall responsive website design.
- `dist/demo.css`: native app demo layout, glass materials, motion, and responsive rules.
- `dist/search-engine.js`: deterministic sample natural-English search parser.
- `dist/app.js`: sample data and interactive behaviors.
- `dist/config.js`: release URL configuration (no secrets).
- `dist/assets`: optimized production assets.
- `artwork`: original generated PNGs and source app images.

## Validation

```sh
node --check dist/app.js
node --check dist/config.js
node --check dist/search-engine.js
node scripts/test-search.cjs
node scripts/test-tour.cjs
python3 scripts/check-site.py
```

Browser QA (October 14 demo update): verified all four query results (4 PDFs, 3 videos, 1 screenshot, 4 Gmail PDFs), manual query interruption, source shelf View all, Back navigation, file preview, favorite changes, grid/list, light/dark switch, and 320px/390px/768px/1280px layouts without horizontal document overflow. No browser console errors in checked flows. Twelve parser checks cover strict size comparisons, last-week start/end, month boundaries, year rollover, text, source, empty queries, and no results. Reduced-motion and reduced-transparency fallbacks are implemented but not separately emulated.

The demo recreates the native app’s visual components in HTML/CSS; it does not run the SwiftUI app in the browser. File thumbnails follow the native studio sample designs. The four queries operate on this page’s sample metadata and sample extracted text; they do not invoke OCR or scan visitor files. Last-week sample dates are relative to the current week; August samples use the most recent August.

## Hosting

Domain: **getstaply.click**. The site is static: serve the `dist` folder over HTTPS (Cloudflare Pages, Vercel, Netlify or GitHub Pages all work with no build step). Point the domain's DNS at the host and set `https://getstaply.click/` as the primary URL. Canonical and Open Graph tags already use it.

## Automatic tour update

The four query chips now indicate progress instead of selecting examples. A timer-driven tour starts automatically in view, shows each query and its matching results, and loops. Pause/resume remains available for accessibility. Exploring a folder or entering a query pauses the tour so it does not overwrite visitor interaction. The Natural search tab restarts the full automatic tour. Timer tests verify 1→2→3→4→1, explicit pause, offscreen suspension and return, and reduced-motion sequencing.

## Native-parity demo update (October 14)

The interactive window was rebuilt to mirror the SwiftUI app feature for feature (ContentView, WorkspaceViews, PreviewViews):

- Sidebar: Home, Recents, Favorites, Collections · LIBRARY with counts · SMART TOOLS (Screenshots, Large Files, Downloaded From, Duplicates, Clean Up, Activity) · SAVED SEARCHES · LOCATIONS with + (CHAI is HOME) · "Your library" footer.
- Toolbar: Back, Forward, sidebar toggle, search, appearance, command palette (⌘K), + Add folder, inspector toggle (⌘I). Path bar with Up and breadcrumbs inside locations.
- Duplicates: Find duplicates, Include similar images, "you could get back" banner with Trash reviewed extras…, per-group Trash extras…, Keep this copy / Keeping this copy, and the "Move N files to the Trash?" confirmation. Undo puts samples back.
- Clean Up: Old installers, Forgotten downloads, Old screenshots, Big old videos; review sheet with checkboxes, Show in Finder, Trash All… and Trash Selected….
- Files: single-click select (⌘/Shift multi-select), double-click open, Space Quick Look (Select Text, Copy Text, Open, prev/next), right-click menu (Quick Look, Open, Show in Finder, Favorites, Add to Collection ▸, Rename…, Copy, Copy Path, Copy Text, Move to Trash…), hover Copy text, selection menu, sources menu, sort menu, grid/list (⌘1/⌘2), thumbnail size slider, inspector, music player bar.
- Collections (New collection, remove), Activity log, Save search, keyboard shortcuts from the app's menu commands.
- ChatGPT added as a download source (image, PDF and CSV samples) in the demo, search ("pdfs from chatgpt"), and the "Find it by where you found it" card.
- The "A few words. Your file, found." tour panel is removed; automatic searches still play, with a small Pause in the status bar.
- Header navigation restyled as glass with a crisp gradient edge, darker text and an active-section pill.

Files: `dist/app.js` (demo engine + page), `dist/tour.js` (tour timing), `dist/demo.css` (window styles).
