# Hair by Tracey | Premium noindexed homepage concept
Updated: 2 December 2026
Owner: Mikie
Repository: jordangreenwebsite/uktradewebsitesv4
Allowed edit scope: astro/public/concept-websites/hair-by-tracey/** only
Intended URL: https://uktradewebsites.co.uk/concept-websites/hair-by-tracey/
Checkout: https://prunusmedia.com/buy-now/?concept=hair-by-tracey

## Authentic brand and business content
- Hair by Tracey; professional hairstylist working primarily across Carmarthenshire and Swansea, Wales.
- More than 30 years of experience, including salons in Carmarthenshire and Surrey and cruise ship hairdressing. From prospect-supplied business introduction.
- Actual services from prospect brief: ladies' and men's cuts, restyles, short/long cuts, fringe trims, all-over colour, highlights, lowlights, roots, grey coverage, blow-dry, curling, straightening and perms.
- Hours supplied: Monday–Saturday 09:30–20:00; Sunday closed.
- No phone number, exact salon location, price list, customer work photography, reviews or Facebook URL were supplied. None are fabricated.
- Original logo from prospect-uploaded image; removed black sidebars and encoded as compact 260x256 WebP data URI. The image is used intact as a recognisable brand image, not redrawn or replaced.

## Art direction: playful Townhouse
Townhouse-inspired editorial rhythm, asymmetrical split photographic hero, enormous restrained serif headings and generous whitespace, with a brighter interpretation of the original rainbow hair logo. Warm ivory #fcf9f4, deep plum #361a42, pink #e84d89, teal #087b8c and pale blush #f6dbe5. Two coherent typefaces: Playfair Display headings, DM Sans body. Each H1/H2/H3 uses a single consistent family, weight and colour. No decorative text spans in headings. No repetitive eyebrows; a single useful hero label.
Full-height photographic hero, ribbon of actual services, generous split introduction, editorial service rows with simple inline SVG line icons, dramatic plum photo/colour feature, original-logo story section, meaningful two-area coverage and opening-hours table. No fabricated gallery, claims or awards.

## Images and licence
- Original business logo: uploaded directly by prospective seller in chat. Displayed inline (not fetched from third-party server), resized/optimised to 4.9 KB asset content.
- Illustrative hero portrait: https://www.pexels.com/photo/portrait-of-a-woman-13771127/ (Pexels free-use stock photo). Image URL: https://images.pexels.com/photos/13771127/pexels-photo-13771127.jpeg
- Illustrative colour service: https://www.pexels.com/photo/woman-at-the-salon-3993312/ (Pexels free-use stock photo). Image URL: https://images.pexels.com/photos/3993312/pexels-photo-3993312.jpeg
- Both photographs explicitly disclosed as illustrative and not Hair by Tracey's own work. Hosted on Pexels and may depend on remote image availability.
- Existing production build script scripts/concept-share-previews.mjs automatically generates a unique 1200x630 /share-preview.jpg from original logo and illustrative hero if reachable, with a fully branded fallback if remote images are inaccessible. Includes OG/Twitter metadata; verify actual deployed image and public dimensions.

## Search, mobile, performance and accessible interaction
- H1: Mobile Hairdresser in Carmarthenshire & Swansea.
- H2s: Hair that feels like you, only better; Haircuts, colour & styling services; Professional hair colouring with a personal touch; Meet Tracey, your experienced hairstylist; Mobile hairdressing in Carmarthenshire & Swansea; Hair by Tracey opening hours; A website as full of personality as Hair by Tracey.
- One H1, dedicated descriptive title/description, lang en-GB, exact canonical URL; HTML meta noindex,nofollow,noarchive plus repository's already-existing scoped X-Robots-Tag; excluded from sitemap by site routing.
- Every prospect-facing anchor and button that navigates, including both logos and mobile/desktop menu links, uses exact personalised checkout URL; no fictitious contact or booking link.
- Accessible hamburger button with aria-controls and aria-expanded, opens/closes on tap, menu links, outside click, Escape and desktop resize. No dependency on animation libraries.
- Responsive layouts at desktop/tablet/320px, all substantive text rendered directly in HTML, lazy-load non-hero stock photo, restrained opacity/transform reveals with progressive enhancement and prefers-reduced-motion fallback.
- Header concept disclosure explicitly says independent website design concept and NOT official Hair by Tracey website. Footer repeats disclosure.

## Release QA status
- Source-level checks completed in creation call: exactly one H1; 17 anchor destinations, all personalised checkout; meta noindex; image alt text and valid URL forms.
- GitHub source commit 4fa972086cf24c72a3dcd5bf67d8364c1fbf5dc8.
- Static build, live site HTTP, Cloudflare deployment, share image HTTP/dimensions and checkout quote require separate verification. Do not label these passed without real evidence.
- Automatic portfolio eligibility: authoritative Business OS portfolio workflow discovers new concept index.html paths on main. The authorised maintainer controls eventual catalogue registration, live named gallery inclusion and checkout quote; creating this folder alone is not evidence of these operations.
- Strict scope: this folder only. No changes to UK Trades production pages, shared configuration, checkout, other businesses or public gallery.
