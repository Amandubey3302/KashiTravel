# KashiTravel mobile-first performance audit

**Status:** Local changes and verification complete. Nothing was deployed. The user asked to preserve the existing site; changes were limited to safe loading and asset optimizations. Source originals remain untouched.

## Executive summary

The hero background was confirmed as the page's Largest Contentful Paint (LCP) element in a controlled local Chrome probe. It has been resized from 6000×4000 to 1600×1067 and converted from a 2.91 MB JPEG to a 94.5 KB WebP. The Ayodhya image and repeated logo were similarly resized and converted. On the latest mobile-emulated run, the homepage LCP was 1.596–2.084 seconds across three samples (median 1.632 seconds), with the hero image as LCP. This is a custom browser measurement, **not** Lighthouse or a production result.

The final Vite production build passes. Nine SPA paths, `robots.txt`, `sitemap.xml`, and the three new WebP assets returned HTTP 200 from the local production preview. Nine route entries had no horizontal overflow at 390 CSS pixels. No production deployment, dependency changes, or UI redesign occurred.

## Supplied baseline and targets

The latest user-provided brief reports these Lighthouse mobile baseline values. They were supplied by the user and were not independently reproduced in this audit.

| Metric | Supplied baseline | Target from brief |
|---|---:|---:|
| First Contentful Paint (FCP) | 10.9 s | Under 1 s |
| Largest Contentful Paint (LCP) | 27.0 s | Under 2.5 s |
| Total Blocking Time (TBT) | 230 ms | Under 100 ms |
| Cumulative Layout Shift (CLS) | 0.002 | Under 0.1; preserve current value if possible |
| Speed Index | 10.9 s | About 1 s |
| Lighthouse mobile Performance | Not included in latest brief | 95–100 goal |
| Main-thread work | 7.3 s | Reduce |
| Total network payload | 9,722 KiB | Reduce |

The brief also lists 1.5 s JavaScript execution, estimated savings of 1,249 KiB from minification and 1,032 KiB from unused JavaScript, 3 KiB CSS savings, and three back/forward-cache (BFCache) failure reasons. Those are reported diagnostics, not independently measured here. An earlier brief in the project supplied a different baseline (Performance 55, FCP 13.6 s, LCP 14.3 s, TBT 0 ms, CLS 0.016, Speed Index 13.6 s). These two supplied baselines conflict; this report treats the latest figures above as the active brief and does not combine or reconcile them.

## Changes retained from earlier audit phases

- Split public and admin route components into separate chunks and added loading boundaries; preserved route behavior.
- Removed a homepage reviews request whose data was not rendered; retained the featured-packages request.
- Started independent package-list and total-count database queries concurrently without changing the response shape.
- Preloaded the hero at high priority only for the homepage; kept below-the-fold homepage images lazy-loaded and asynchronously decoded.
- Retained existing metadata, favicon links, verification and analytics integrations.

The earlier report recorded the JavaScript entry decreasing from 458.32 kB (131.16 kB gzip) before route splitting to about 320.28 kB (104.30 kB gzip) afterward. The current image-focused edits do not materially change JavaScript size. The latest build reports a 320.30 kB entry and 104.31 kB gzip. No dependencies were added or removed.

## Latest image optimization

All three WebP outputs were inspected visually before use. The original image files remain in the project. The sizes below are exact file sizes; reductions compare the original source bytes with the new WebP bytes.

| Asset | Original | New WebP | Approx. reduction |
|---|---:|---:|---:|
| Homepage hero, 1600×1067 | 2,910,420 bytes | 94,472 bytes (92.3 KiB) | 96.8% |
| Ayodhya temple, 1600×1209 | 2,566,487 bytes | 275,362 bytes (268.9 KiB) | 89.3% |
| Logo, 256×256 | 5,120,395 bytes | 23,762 bytes (23.2 KiB) | 99.5% |

The homepage now references the WebP hero and Ayodhya image; package-image mapping uses the WebP Ayodhya copy. Navbar and footer use the compact WebP logo. The footer logo remains lazy-loaded and asynchronously decoded. These changes retain the existing displayed images and layout. Original source images remain in place.

## Duplicate-file cleanup

Removed five byte-identical alternate-name copies while keeping the filenames used by source, seed data, or the live package API: `assi ghat.jpg`, `manikarnika-ghat.jpg`, `ram-mandir.jpg`, `Shri_Ram_Janambhoomi_Mandir,_Ayodhya_Dham.jpg`, and `vishwanath temple.jpg`. Also removed three older, larger optimization derivatives no longer referenced by application code or live package records: `homebg-optimized.jpg`, `ayodhya-ram-mandir-optimized.jpg`, and `kashilogo4-optimized.png`. The smaller current WebP assets and original source files remain.

The duplicate checks used SHA-256 equality; source/seed references were checked, and the live API's 15 package records contained none of the removed paths. The public asset directory decreased from 25,641,130 bytes to 18,474,246 bytes, a reduction of 7,166,884 bytes (about 6.84 MiB). This reduces the public/build artifact size; these files were not loaded by the current page, so removing them does not by itself reduce the page's initial browser transfer.

## Local performance observations (not Lighthouse)

A headless Chrome probe against the Vite production preview used a 390×844 CSS-pixel mobile viewport, four-times CPU slowdown, 150 ms network latency, about 1.6 Mbps download throughput, and a disabled browser cache. The results are browser observations on this local machine, not field data or a Lighthouse run.

| Sample | LCP | Reported LCP element |
|---|---:|---|
| 1 | 2.084 s | Hero background image (`homebg-1600.webp`) |
| 2 | 1.596 s | Hero background image (`homebg-1600.webp`) |
| 3 | 1.632 s | Hero background image (`homebg-1600.webp`) |
| Median | **1.632 s** | Hero background image |

At the six-second capture point, Chrome's homepage resource entries reported 280,100 transferred bytes. The hero accounted for 94,772 transferred bytes (including transfer overhead); the logo accounted for 24,062 bytes. The Ayodhya card image was not requested in the initial viewport, consistent with deferring below-the-fold imagery.

An earlier exploratory run, before image resizing, recorded a single 6.008-second LCP and 1,266,368 transferred bytes. A later JPEG-resized stage recorded LCP samples of 2.300, 1.628, and 1.160 seconds and one 382,016-byte transfer observation. These runs were custom browser observations with limited samples; their viewport and resource variability make them unsuitable as a precise before/after Lighthouse comparison. The latest WebP samples show a faster hero transfer, but **no Speed Index, Lighthouse score, or production Core Web Vitals improvement is claimed**.

## Build and functional checks

- `npm run build` was blocked because this Windows PowerShell environment denied the `npm.ps1` script. Invoking the project's local Vite CLI directly with Node succeeded after cleanup: 1,680 modules transformed, production build completed in 11.79 seconds.
- Final build output: JavaScript entry 320,297 bytes (104.31 kB gzip); CSS 53,215 bytes (8.95 kB gzip).
- Local production-preview HTTP checks returned 200 for `/`, `/packages`, `/packages/sample-yatra`, `/experiences`, `/guide`, `/about`, `/contact`, `/admin/login`, and `/admin/dashboard`. The unauthenticated admin dashboard route navigated to the login route in the browser.
- `robots.txt`, `sitemap.xml`, and each new WebP asset returned 200 with expected content types. Both SEO files and all WebP assets were present in the final build output. The homepage preload points to the WebP hero.
- Queried the live public packages API (15 package records, one page), then checked all eight unique image paths against the rebuilt local preview; all returned HTTP 200.
- Chrome mobile viewport checks at 390 CSS pixels found no horizontal overflow on all nine route entries. Earlier checks at 768-pixel tablet and 1365-pixel desktop widths also passed on the About page.
- `node --check` passed for the previously optimized backend package controller. A mocked controller response-envelope check passed in the earlier audit phase; no backend logic was changed in this image pass.
- No frontend test script is defined in `package.json`. No dependency changes were made.

## Files changed in the broader audit

**Changed in this final image pass:**

- `frontend/index.html` — homepage-only preload targets the WebP hero.
- `frontend/src/pages/public/HomePage.jsx` — hero and Ayodhya image use WebP.
- `frontend/src/utils/imageHelper.js` — Ayodhya package-image resolution uses WebP.
- `frontend/src/components/common/Navbar.jsx` — navbar uses the compact WebP logo.
- `frontend/src/components/common/Footer.jsx` — footer uses the compact WebP logo and deferred image loading.
- `frontend/public/images/homebg-1600.webp` — resized WebP hero.
- `frontend/public/images/ayodhya-ram-mandir-1600.webp` — resized WebP Ayodhya image.
- `frontend/public/images/kashilogo4-256.webp` — compact WebP logo.

**Earlier performance changes retained from prior audit phases:**

- `frontend/src/App.jsx` — route-level code splitting and suspense boundaries.
- `frontend/src/components/admin/AdminLayout.jsx` — suspense boundary for the admin outlet.
- `backend/controllers/packageController.js` — concurrent independent count and page-data queries.

**Deleted in this cleanup:** the five duplicate aliases and three superseded derivatives listed above. `frontend/public/sitemap.xml` and `frontend/public/robots.txt` were confirmed present in the source and build output; they were not changed in this performance pass. The project retains its original image assets. No deployment was made.

## Remaining limits and follow-up

- No valid post-change Lighthouse report or score was obtained. The supplied FCP, LCP, TBT, CLS and Speed Index baselines have not been independently reproduced; there is no measured post-change FCP, Speed Index, TBT or CLS.
- The local probe cannot prove a production hosting/CDN benefit. Server caching headers, Brotli/Gzip configuration, server response time, production image delivery and field Core Web Vitals remain to be checked after deployment.
- BFCache diagnostics were supplied, but the three failure reasons were not available for inspection and were not changed. Safely identifying them requires a repeatable Lighthouse report or browser trace; blindly changing unload or integration behavior could break existing features.
- The external Google Fonts stylesheet and Google Tag Manager integration remain in place to preserve functionality. They may contribute to rendering/network or main-thread cost.
- Local `.env`/MongoDB credentials were unavailable. Authenticated admin flows, database-backed behavior, forms, and production APIs were not end-to-end tested. The backend syntax/mock checks do not replace those tests.
- WebP is used for the updated assets; the project still retains original formats. No responsive `srcset` or AVIF variant was added because the existing hero uses a CSS background and resizing to the measured display scale gave a substantial reduction without changing layout.
- A production Lighthouse mobile run on the deployed site, under conditions matching the supplied baseline, is still required to verify Speed Index, FCP, LCP, TBT, CLS, BFCache reasons, and the 95–100 score goal.

## References

[1]: https://makeyoukashitrip.com/api/packages?featured=true "Featured packages API"
[2]: https://makeyoukashitrip.com/api/reviews?limit=3 "Public reviews API"
