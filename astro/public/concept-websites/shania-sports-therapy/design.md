# Shania Sports Therapy — Website Concept Design
Date: 30 November 2026
Owner: Mikie
Target: `https://uktradewebsites.co.uk/concept-websites/shania-sports-therapy/`
Mode: Noindexed, uncommissioned sales concept, not the official business website.

## Source and evidence
- The prospect flyer supplied in chat is the authoritative source for the business name, North London coverage, original SHANIA / SPORTS THERAPY wordmark, grey and hot-pink palette, and services.
- Services shown: sports massage, personal training, cupping therapy, injury rehabilitation, mobility and movement appointments, and match cover.
- Benefits are paraphrased conservatively. No qualifications, results, reviews, medical credentials, street address, telephone number, appointment prices or availability are asserted.
- Original lettering asset in `logo.webp` is a faithful crop of the user-supplied promo image, not a clean master vector logo. Replace only if a higher-resolution, authorised brand file is provided.
- Townhouse Clinic, https://townhouseclinic.com/, supplied as a style reference for spacious luxury editorial hierarchy, not copied code or proprietary visual assets.

## Original design direction
Sporting confidence meets luxury-clinic editorial restraint. Charcoal #28282d / #303036, electric pink #eb006f, warm-white #f8f6f4, grey #65656b. Strong Barlow Condensed uppercase display typography, DM Sans body. Full-screen split hero, vivid brand strip, elegant large section typography and fine-rule service rows. Pink match-cover feature, minimal icons made with inline SVG. No emojis or decorative section numbers.

## Interaction, responsiveness and reduced motion
- Sticky-free desktop masthead with purchase-only links, mobile menu toggle, close on selection/outside tap/Escape.
- 1110px mobile menu; 780px and 510px page grid fallbacks. 320px minimum viewport.
- Restrained hero entrance translates only opacity and transforms. Reduced-motion preference disables motion; text is present in HTML without JavaScript.
- No third-party scripts beyond Google Fonts; pure HTML, CSS and tiny menu script.

## Images and licence notes
- `logo.webp`: cropped from user-provided screenshot, user-supplied brand reference; not a claimed official original source file.
- Hero: https://www.pexels.com/photo/professional-sports-massage-therapy-session-29807420/ . Source file via images.pexels.com. Illustrative Pexels image, not Shania's work.
- Feature: https://www.pexels.com/photo/woman-lying-on-massage-table-having-chiropractic-therapy-5794021/ . Illustrative Pexels image, not Shania's work.
- Stock visuals subject to final licensing/appropriateness verification before prospect reuse; no real business/team photographs supplied.

## Sales, SEO and social
- Exactly one descriptive H1; unique title, description, canonical, OG and Twitter metadata, 1200x630 generated JPEG social preview URL.
- HTML robots noindex,nofollow,noarchive, plus site-wide scoped X-Robots-Tag from the existing production static headers. Excluded from Astro sitemap by directory structure.
- Every clickable logo, link, menu item, CTA and footer item targets `https://prunusmedia.com/buy-now/?concept=shania-sports-therapy`. The hamburger button only toggles its own navigation.
- Registration/production quote must be verified by the authorised portfolio/checkout maintainer before outreach. The automatic portfolio sync discovers new concept `index.html` files under main; this concept does not modify agency gallery code.

## QA checklist
Review on 320/390/768/1440px, test image loading, mobile button state, focus and Escape, outbound CTA, OG 1200x630 image, status 200, HTML and X-Robots-Tag noindex. Confirm Cloudflare deployment is of the exact committed SHA. Do not confuse source commit with deployed verification.
