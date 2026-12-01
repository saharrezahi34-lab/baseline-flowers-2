# Baseline Flowers — website concept

## Project overview
A multi-page, responsive, browser-only concept website for Baseline Flowers in south Phoenix. The project uses plain HTML5, CSS3 and Vanilla JavaScript. The source brief is the authority for business facts; unconfirmed information remains visibly marked for confirmation.

## Features
- Ten HTML pages: Home, Shop, Product, Order Request, Sympathy, Weddings & Events, Our Story, Delivery & FAQ, Contact / Visit and 404. A Favorites page is also included as the required saved-items panel.
- Product catalogue stored centrally in `js/products.js`.
- Shop occasion/colour/price filters, sorting, shareable query strings, live count and reset/no-results states.
- Product detail route using `product.html?id=...`, size selection, favourites saved to localStorage and related products.
- Four-step order request, ZIP check, date validation, Saturday notice, 200-character card message, summary and local success state.
- Shared ZIP-checking function used by delivery and order pages.
- Phoenix-local open/closed status, seasonal banner, keyboard-accessible mobile menu, FAQ accordion and wedding gallery lightbox.
- Google Maps embed and directions link.
- Scroll-triggered reveal motion, page entrance transitions, refined hover states, and a compact sticky-header treatment.
- Reduced-motion support and native pointer behavior; the custom cursor is intentionally omitted because the original client brief prohibits it.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript (ES6)
- Google Fonts (Cormorant Garamond and Inter)
- Google Maps embed

No framework, backend, API, database, AI feature, payment service or server-side form submission is used.

## Project structure
```text
baseline-flowers/
├── 404.html
├── contact.html
├── delivery.html
├── favorites.html
├── index.html
├── order.html
├── product.html
├── shop.html
├── story.html
├── sympathy.html
├── weddings.html
├── robots.txt
├── sitemap.xml
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── products.js
├── assets/
│   ├── favicon.svg
│   └── images/ (local optimized WebP floral artwork (converted from the supplied SVG illustrations))
└── screenshots/
    └── README.md
```

## Installation and local run
1. Extract the project folder.
2. Open a terminal in `baseline-flowers/`.
3. Start a static server, for example `python -m http.server 8000`.
4. Visit `http://localhost:8000/`.

A static server is recommended because the site is designed as a multi-page static project. No package installation is needed.

## Catalogue, filters and sorting
All product records live in `js/products.js`. Each product has an ID, name, occasion, colour, description, price placeholder, local image path and featured flag. The shop reads that array and filters it in the browser. Current prices are deliberately not numeric; price-range and price-sort controls are present but cannot meaningfully sort until client-approved prices are added. When prices are confirmed, add a numeric `priceValue` to each record and update the visible price text. Filter state is reflected in the URL query string for sharing.

## Favourites and localStorage
The heart action stores product IDs in `localStorage` under `baseline-favorites`. The header count updates across pages and `favorites.html` renders saved products. Storage is local to the current browser/device and is not synchronised between devices.

## ZIP checker
The shared `checkDeliveryZip()` function in `js/main.js` validates five-digit input and compares it with a JavaScript ZIP array. The same function is called by the Delivery page and the Order Request. The array contains candidate ZIP codes for Phoenix, Laveen and Tempe/Ahwatukee-area service, including the shop ZIP 85042. The list and every positive result are explicitly marked `[Confirm with client]`; the florist must verify the exact delivery coverage before launch.

## Order request
The four-step form validates required fields, checks the delivery ZIP for delivery requests, prevents past dates, blocks Sundays and shows a Saturday short-hours note. It counts the card message to 200 characters and displays a summary before a local success screen. It does not send data anywhere and does not take payment. The message says: “We will call you to confirm the price and payment.”

## Responsive breakpoints
- Up to 1100px: condensed navigation and three-column product grid.
- Up to 850px: mobile navigation, single-column editorial heroes and stacked content.
- Up to 560px: compact mobile typography, two-column catalogue and form refinements.

## Accessibility
Semantic page landmarks, one H1 per page, skip link, visible keyboard focus, associated form labels, native validation, aria-live result/counter messages, keyboard-operated navigation, Escape-to-close menu/lightbox, button-based FAQ accordion and reduced-motion support are included. A full WCAG audit is still required before production.

## SEO
Each page has a unique title and description, Open Graph tags, a local favicon, semantic headings and descriptive image alternatives. Florist JSON-LD is included on Home and Contact. `sitemap.xml` and `robots.txt` use the supplied GitHub Pages project URL. The meta descriptions should be reviewed for the required 140–160 character target before launch.

## Visual interaction upgrade
The shared stylesheet adds refined button sheen, understated navigation underlines, image zoom, card lift, animated FAQ expansion, a lightbox transition, and page entrance motion. `initMotion()` in `js/main.js` applies IntersectionObserver reveals to sections and cards, adds a scrolled-header state, and marks the current navigation link. Motion is disabled or reduced when the visitor requests reduced motion. The custom cursor code and styles have been removed completely to comply with the brief.

## Deployment
Upload the folder to a static host such as Netlify, Vercel static hosting, GitHub Pages or Cloudflare Pages. The project metadata currently points to `https://saharrezahi34-lab.github.io/baseline-flowers-2/`. The repository was not pushed as part of this file edit; commit and push the updated files from your Git environment after reviewing the hand-in items.

## The 15 original website problems and how this concept addresses them
1. **Three phone numbers:** the build uses only the confirmed main number, `(602) 437-1230`.
2. **Phone not tappable:** displayed phone links use `tel:+16024371230`.
3. **Unconfirmed Facebook / Instagram:** no social URLs are published.
4. **Broken Google+ link:** no Google+ link is included.
5. **Public Admin / Customer logins:** no login links or account controls are included.
6. **Stray Search, @ and JavaScript notice text:** none of those fragments are included in the new page content.
7. **Misspelled product URL:** the product uses the correctly named `product.html` route and stable product IDs.
8. **Missing prices:** every catalogue item visibly displays `[Price – confirm with client]` rather than an invented price.
9. **Hidden Japanese-American flower-farm history:** a dedicated Our Story page covers the post-war beginnings, seven families, Baseline Road fields, changes to the land, the Nakagawa family and community support. Founding year remains `[Confirm with client]`.
10. **Missing trust elements:** the Best of Phoenix 2022 award is shown, and three clearly marked review placeholders are provided without fabricated testimonials.
11. **Unclear delivery details:** a Delivery & FAQ page and shared ZIP checker are included; fees and cut-off times remain `[Confirm with client]`.
12. **Insufficient wedding information:** a Weddings & Events page includes general service information, a six-image gallery/lightbox and consultation form.
13. **No map:** Google Maps embeds and directions links are included on Home and Contact.
14. **Keyword-stuffed homepage H1:** the homepage uses the short human headline “Flowers that bring moments to life.”
15. **Sympathy mixed into general shopping:** a separate quiet Sympathy page offers gentle guidance and the four specified categories.

## Asset and verification status — read before presenting as production-ready
The supplied SVG floral illustrations were converted to local WebP files under 200 KB and the unused SVG illustration files were removed. These WebP files are local floral artwork, **not downloaded flower photographs**. Download and replace them with client-approved/licensed real flower photographs before production; outbound image downloads were unavailable during this edit. The historic image blocks are labelled placeholders as requested.

The original website desktop/mobile “before” captures, redesigned live-site “after” captures and Lighthouse desktop/mobile screenshots are not included: they could not be truthfully captured in this environment. See `screenshots/HAND-IN-STATUS.md`. No Lighthouse scores, device tests, production deployment, GitHub repository or live website URL are claimed. Run real browser tests at 375px, 768px and 1280px+, complete a WCAG contrast/accessibility audit, confirm the ZIP list and prices with the client, then capture the required screenshots and Lighthouse reports.

The current price filters and price sorting intentionally have no effect until actual numeric prices are confirmed; this avoids inventing prices. The delivery ZIP array contains candidate ZIPs for the named areas and is explicitly marked `[Confirm with client]`; the florist must verify the exact service coverage before launch. The contact and wedding forms are local demonstrations and do not send or store submissions.


## Visual refinement update

- The visual system includes restrained page-arrival transitions, viewport-triggered reveals, layered hover feedback, image zoom and header scroll treatment. The custom cursor has been removed completely to comply with the brief.
- The current local WebP floral illustrations are optimized below 200 KB each. They are not real flower photographs; replace them with approved local WebP photography before production.
- Pinterest was treated as visual inspiration rather than an image-hosting source. Pinterest images should not be copied or hotlinked without permission from their copyright holders.
- Historical photographs remain clearly marked placeholders and have not been replaced with invented historical imagery.
