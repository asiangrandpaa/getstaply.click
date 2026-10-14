# Staply brand files

- **Staply blue** `#3D6EF0` · **Ink** `#111A2B` · Wordmark: Manrope ExtraBold (800), lowercase `staply` + blue dot.
- `svg/` — vectors (scale to any size). Wordmark letters are converted to outlines, so no font install is needed.
  - `staply-icon.svg` glass folder (full colour) · `staply-icon-mono-{blue,black,white}.svg` flat one-colour versions
  - `staply-logo.svg` folder + wordmark for light backgrounds · `staply-logo-white.svg` for dark backgrounds · `staply-logo-mono-*.svg` one colour
  - `staply-wordmark.svg` / `staply-wordmark-white.svg` text only
  - `make_svgs.py` regenerates all of the above
- `png/` — transparent PNGs exported from the SVGs (icon 32–2048 px, logos 2400 px wide). `staply-icon-on-white-1024.png` has a white background for product listings and avatars.
- `original/` — the original 1254 px glass artwork the app uses (transparent Dock icon, and the version with its pale background).
- Use the mono versions when the glass effect would be lost: favicons under 32 px, single-colour printing, embossing, or over photos.
