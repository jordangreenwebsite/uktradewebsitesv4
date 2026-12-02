# All Seasons | Premium Townhouse-inspired concept

Created: 2 December 2026. Owner: Mikie.
Repository: jordangreenwebsite/uktradewebsitesv4
Permitted scope: astro/public/concept-websites/all-seasons-tree-surgery/** only.
Intended concept: https://uktradewebsites.co.uk/concept-websites/all-seasons-tree-surgery/
Checkout route: https://prunusmedia.com/buy-now/?concept=all-seasons-tree-surgery
Site status: independent, noindexed concept. Not the business's official website and not commissioned.

## Brand and business truth
Actual supplied sage-and-forest tree logo used as-is, embedded in assets/logo.svg from the original uploaded 200 × 200 WebP. The logo is not rebuilt or represented as a vector master.
Source: https://www.allseasonstreesurgery.com/ ; https://www.facebook.com/profile.php?id=61576952275427 .
Base: Filkins, Lechlade, Gloucestershire GL7. Service areas from user brief: Oxfordshire and Wiltshire.
Services verified from business homepage: crown lifting, reduction, thinning, pollarding, dead wooding, target pruning and tree removal; hedge trimming, pruning, stump grinding, garden clearance and maintenance; woodland coppicing, forestry and survey work. Homepage describes highly trained, fully insured team and free no-obligation quotes. Do not use the separate /services page's unrelated health/wellness filler.
Business phone/email exist but are not clickable in the sales concept, where all prospect-facing links must lead only to the registered purchase destination.

## Design language
Reference inspiration: Townhouse Clinic (https://townhouseclinic.com/), not a copied layout. Original editorial Cotswold direction: natural woodland portrait imagery, asymmetrical 51/49 full-height split hero, generous paper-coloured typography panels, matte sage/forest palette (#829b87, #233d30, #f6f5ef), Cormorant Garamond headlines and DM Sans body. Clear H1 "Tree Surgery & Hedge Care in Lechlade"; H2s cover tree and hedge services, woodland, professional care and areas.
No differently coloured, mixed-font or italic words inside headings; no generic repeated eyebrow badges. One purposeful hero location label.
Photography is illustrative Unsplash imagery and is labelled on the page; it does not imply photographs of All Seasons work. No fabricated jobs, testimonials, awards or third-party imagery of competitors.

## Functional release plan
Static single-page HTML, CSS and vanilla JS with no runtime framework. Responsive header and keyboard-operable mobile hamburger menu: closes on link click, outside click and Escape, resets on desktop breakpoint. Reduced-motion CSS disables animations. All 15 anchors, including brand logos and menu entries, point to exact checkout slug. Accessibility: labelled menu control, one H1, alt text, focus ring, semantic navigation, image dimensions. No breadcrumbs, emojis or decorative numbers.
SEO: meta robots noindex/nofollow/noarchive plus existing repository X-Robots-Tag scope; concept excluded from sitemap. Canonical and OG URLs absolute. Generated image /share-preview.jpg uses the production concept preview generator, expected 1200 × 630 JPEG; verify after deployment.
Auto portfolio: existing maintainer discovers new index.html concept folders on main. Named gallery and personalised checkout registration are separately managed, and should not be reported as complete merely because the source exists.

## QA notes
Code source inspected for one H1, relevant service/location H2s, noindex, 15 consistent purchase links, accessible labelled burger, image alt text and reduced-motion. Cloudflare deployment, generated share JPEG, live quote activation, remote Unsplash image loading and mobile visual checks must be verified separately. Do not claim these before independent checks. No changes outside this folder.