# Final QA report

**Project** Meri Kitab Meri Kahani — The Magic of Writing, Adhyyan Books  
**Review date** 7 December 2026  
**Status** Ready for a frontend management demonstration. Live registration and payment are pending company authorization and integration.

## Completed sections and visual polish

| Area | Final treatment |
| --- | --- |
| Navbar and Hero | The existing composition and original logo are retained. The navigation follows page order, the Host link reaches the existing host feature, and the active state follows scroll position. The keyboard skip link bypasses the sticky header. The Hero retains the original poster, an open frame, and the existing CTA. Its largest display type is capped so the headline stays on two editorial lines on wide screens. |
| Benefits and Host | Seven open editorial layouts retain the original copy and values. The interview triptych and social-promotion set now use their own three original images each. The Host link lands on the award-photo feature. The mobile-only Season 11 source label is retained alongside the host content. |
| Invitation and How to Apply | Original invitation and all three instructions remain in order. The horizontal process stacks on narrow displays. |
| Previous Seasons | Six original 16:9 trailers remain in order, with consistent play controls and a frame from the original Season 11 trailer. |
| Benefits Summary, Pricing and Enrollment Countdown | Responsive source artwork and GST variants remain. All seven summary values and the strikethrough total are present. The total opens the original artwork in a lightbox. |
| Registration | The four original required fields, original poster, 214 country options, India (+91) default, and submit wording are retained. The separate original registration countdown is represented. The form validates in the browser and preserves entered values. |

## Original source verification

Reviewed the live desktop and mobile page, the lazy-loaded gallery, and the original registration popup and its public frontend configuration. Desktop and mobile offer variants were checked separately. The redesigned registration uses an in-page anchor and a native country selector. The live source uses a popup with a flag picker. Both render the same country names and calling codes. Duplicate urgency strips remain consolidated as previously approved. The original green Hero scroll asset is available on hover or keyboard focus when motion is allowed; the default cue is static in reduced-motion mode. No standalone host biography or footer appeared in the original source. The seven benefits, summary copy, exact prices and CTA labels remain in their original sequence. [Live source](https://author.adhyyanbooks.com/merikitaabmerikahani) · [Source details and CDN inventory](WEBSITE_REFERENCE.md)

### Original media inventory

| Placement | Verified media |
| --- | --- |
| Shared and Hero | Original logo, original green scroll arrow, 1500×1000 Season 11 promotional poster, and original 640×1138 Hero MP4 |
| Benefit 1 and Benefit 3 | Three original interview collages and three distinct original social-promotion posters |
| Benefits 2, 4, 5, 6 and 7 | Views graphic, three award photos, book promotion collage, certificate, and trophy collage |
| Previous Seasons | Original Seasons 1, 2, 3, 4, 5 and 11 MP4s. Seasons 1–5 are 1280×720 and Season 11 is 4096×2304. The site uses frames from these videos as previews. |
| Summary and registration | Desktop summary and registration reuse the original Season 11 poster. Mobile summary uses the original square Season 10 artwork. The original crossed-out total graphic remains available from the displayed total. |

All 13 benefit image URLs matched the original order and intrinsic dimensions on desktop and mobile. No original media files were recompressed.

## Functional tests

- Verified Navbar and brand navigation, scroll highlighting, sticky header clearance, mobile Escape dismissal and focus return, the skip link, the Hero benefits links, and all participation CTAs.
- Verified all 13 benefit lightbox sources and both summary lightboxes. Keyboard activation, Escape, and restoration to the original trigger passed.
- Verified the Hero and all six gallery trailers start in Edge, reveal and focus native controls, and retain their proportions. Starting a gallery trailer pauses the previous one. Firefox also played the original Hero trailer.
- Verified required-field focus, accessible error associations, invalid email and phone handling, country-code mismatch, country selection, and value retention. Valid input displays the pending-integration status. Local browser testing observed zero outbound POST requests and no console errors.
- Verified both timers with test-only clocks. They used independent offset-aware deadlines, ticked down, and stayed at zero. The production build keeps both timers inactive with dashes.

## Responsive and accessibility checks

| Browser | Viewport widths | Result |
| --- | --- | --- |
| Edge, Chromium | 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920px | No horizontal overflow in the rendered layout. Full-page and section captures were inspected at 390 and 1440px. First-screen and registration views were checked across the breakpoint range. |
| Firefox 161, Gecko | 390, 768 and 1440px | Layout and form smoke checks passed, including the default country and no horizontal overflow. The Hero played with native controls. |

One Firefox pass reported a transient image warning. The diagnostic rerun decoded the original artwork, including the scroll GIF, confirmed that deferred images kept their reserved height, and produced no console errors.

Verified one page H1, section and form labels, descriptive media alternatives, meaningful play names, visible keyboard focus and reduced-motion behavior. Form and CTA controls provide at least 44px touch targets in the tested layouts. Sampled palette contrast was 17.98:1 for ivory on obsidian, 10.83:1 for muted text on obsidian, 11.05:1 for gold on obsidian, and 10.21:1 for registration error text on its dark field surface. These are measured color pairs and targeted interaction checks. Safari, physical mobile devices, and a screen-reader certification audit were outside the available test environment.

## Performance measurements

Measured on the local production build with Edge DevTools, using the median of three navigations at each width. HTTP cache was cleared before each navigation and first-screen measurements were read 2.3 seconds after navigation began, before scrolling. The local server did not gzip responses. These are lab readings with the original live CDN and font sources. Lighthouse was unavailable, so no Lighthouse score is reported.

| Metric | Desktop 1440px before → after | Mobile 390px before → after |
| --- | ---: | ---: |
| First-screen transfer | 2,742,217 → 864,445 bytes | 2,287,982 → 865,773 bytes |
| Requests | 20 → 13 | 17 → 13 |
| MP4 requests before playback | 1 → 0 | 1 → 0 |
| First Contentful Paint | 472 → 180 ms | 228 → 100 ms |
| Largest Contentful Paint | 648 → 304 ms | 444 → 1,188 ms |
| Cumulative Layout Shift | 0.00010 → 0.00078 | 0.00708 → 0.01714 |

Desktop transfer dropped by about 68% and mobile transfer by about 62%. Desktop LCP improved in this sample. Mobile LCP varied from 348 to 1,540 ms across the final runs, with a slower median than the baseline. These figures do not establish field performance. CLS remained below 0.02 in these samples. Vite reported a 294.71 → 252.38 kB JavaScript bundle (95.70 → 83.24 kB gzip) and 41.91 → 40.66 kB CSS (9.02 → 8.78 kB gzip).

Playback remains user-initiated. The Hero poster is prioritized while the Hero MP4 waits for playback. Gallery video metadata and full-resolution Benefit artwork load near the viewport. Lazy artwork reserves its verified proportions. The site uses Framer Motion’s smaller DOM animation feature set, a non-blocking font stylesheet and fewer font weights, and one shared play-button style. External media and font latency still varies by connection.

## Build and code changes

`npm run build` and `npm run lint` passed using Node.js 24.19.0. No dependencies were added.

- App and startup: `index.html`, `src/App.jsx`, `src/main.jsx`, `src/index.css`, `vite.config.js`.
- Navigation and sections: `src/components/layout/Navbar.jsx`, `src/components/layout/index.js`, `Hero.jsx`, `Benefits.jsx`, `Benefits.css`, `BenefitsSummary.jsx`, `AuthorInvitation.jsx`, `HowToApply.jsx`, `PreviousSeasons.jsx`, `PreviousSeasons.css`, and `RegistrationForm.jsx` under `src/components/sections`.
- Copy and documentation: `src/constants/content.js`, `README.md`, `WEBSITE_REFERENCE.md`, and this report.
- Retired scaffolding: unused `Container.jsx`, the empty UI barrel, the unused scroll and media-query hooks and barrel, unused Vite aliases, and unused CSS utility recipes.

## Company confirmations and production integration

| Confirmation | Frontend status |
| --- | --- |
| Correct event season and artwork | Season 12 page and registration copy, Season 11 desktop artwork and mobile host label, and the Season 10 mobile summary artwork are retained as observed. |
| GST wording | The desktop and mobile source variants are retained. Confirm the final tax wording for both. |
| Individual and summary benefit values | Benefits 1, 2, 4, 5, 6 and 7 differ between sections. The summary values total Rs 30,000. See the [source discrepancy list](WEBSITE_REFERENCE.md#final-live-source-differences-requiring-confirmation). |
| Current slot availability | The original stated 11 slots are preserved. Confirm current inventory before publication. |
| Actual enrollment deadline | Provide the approved absolute timestamp and timezone for `VITE_ENROLLMENT_DEADLINE`. |
| Actual registration deadline | Confirm it separately and set `VITE_REGISTRATION_DEADLINE`. |
| Systeme.io or CRM integration | Confirm the authorized account, endpoint, routing, data handling, and staging test access. The observed same-origin opt-in contract is documented in the reference. |
| Authentication, CAPTCHA and CORS | Confirm which platform cookies or credentials, CAPTCHA flow, and approved cross-origin policy are required. Any secrets belong server-side. |
| Razorpay destination | Confirm the approved payment destination and authorized staging flow. The preview triggers no redirect or payment. |

The original CDN media and Google-hosted fonts require network access. The demonstration is a static frontend and does not send registrations, announce registration success, or initiate payment.

