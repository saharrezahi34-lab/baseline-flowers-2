# Baseline Flowers — audit and hand-in notes

## Completed source corrections / checks

- Delivery ZIP validation list now contains candidate ZIP codes mapped to the stated service areas and includes the shop ZIP `85042`. The required `// Confirm with client` comment is present. The list is explicitly marked as provisional pending florist confirmation.
- Existing delivery checker and order-step validation both call the shared ZIP validator; the order flow blocks progression when the ZIP is invalid.
- No custom cursor implementation was found in HTML, CSS, or JavaScript. The only CSS cursor declaration is the standard `cursor: pointer` for buttons.
- No external Unsplash image URLs or Unsplash dependencies were found in HTML, CSS, or JavaScript.
- All current `og:image` references resolve to the project's local `assets/images/meadow-light.webp` file via the deployed project URL. Page-level `og:url` metadata and canonical links were added (canonical omitted on the 404 page).
- Footer note is the exact requested wording on all 11 HTML pages.
- `robots.txt` and `sitemap.xml` already used the supplied GitHub Pages domain; the sitemap excludes `404.html`.
- `assets/favicon.svg` is the only SVG file and is referenced by all pages, so it was retained.

## Important asset limitation discovered in the supplied ZIP

The supplied archive does **not** contain the actual flower photographs described in the brief. It contains 16 WebP files, each 720×880 and 15,900 bytes, but all 16 files are byte-for-byte identical vector artwork containing the visible words “FLOWER PHOTO PLACEHOLDER”. There are no Unsplash image URLs left in the source and no original photographic files in the archive to download/convert.

These placeholder assets have been preserved rather than silently replacing them with unrelated or fabricated photographs. Consequently, the photographic-asset requirement remains incomplete and must be resolved by supplying the original photographs or authorizing the use of specific, licensed source photographs. Do not submit this archive as proof that the product photography requirement is complete.

## Automated checks actually performed

- `node --check` passed for `js/main.js` and `js/products.js`.
- An isolated Node test of the shared ZIP validator accepted `85042`, `85339`, and `85282`; it rejected `99999`, a four-digit value, and alphabetic input.
- Local HTML references for images, scripts, stylesheets, and links were checked; no missing local targets were found.
- CSS `url(...)` references were checked; no missing local targets were found.
- `sitemap.xml` was parsed as XML successfully.
- Source scans found no Unsplash URL, old footer wording, custom cursor identifiers, or placeholder-domain text.
- A real browser run could not be completed: Chromium navigation was blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`). Therefore cross-page browser interaction, visual overflow, and console-error checks remain unverified.
- Real before-site screenshots and Lighthouse desktop/mobile reports were not captured. No screenshots or scores have been fabricated.

## Delivery coverage caution

ZIP code matching is only a coarse candidate filter, not a guarantee of service to every address in a ZIP. The official Baseline Flowers Tempe delivery page excludes Arizona State University (ASU); ZIP 85281 includes the ASU area. Address-level confirmation is therefore needed before treating every address in a candidate ZIP as deliverable.
