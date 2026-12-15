# KashiTravel frontend and backend performance audit

The local optimization is complete and the production build, route, asset, backend-mock, and viewport checks pass. The user-provided Lighthouse performance score is 55; a valid post-change Lighthouse run was not available, so no new score is claimed. The site was not deployed.

## Findings and fixes

| Finding and cause | Change |
|---|---|
| The initial JavaScript entry included public and admin pages that most visits did not need. | Non-home public and admin pages now load as separate chunks. Suspense boundaries retain loading feedback while those chunks load. |
| Large original images added substantial transfer weight. The homepage hero was about 2.8 MiB, the Ayodhya image about 2.4 MiB, and the navbar logo about 4.9 MiB. | Added visually checked optimized derivatives and switched the relevant references. Originals remain in place. The new assets are about 550 KiB, 448 KiB, and 516 KiB respectively. |
| The hero is the main above-the-fold image, while several homepage images sit below the fold. | The hero image is preloaded at high priority only when the requested path is `/`. Below-the-fold homepage images use lazy loading and asynchronous decoding. |
| The homepage requested public reviews even though it did not render them. The public reviews API returned no rows. | Removed the unused homepage request and its unused state. The featured-packages request remains. The public API currently returns six featured packages and zero reviews. [1] [2] |
| The package-list endpoint awaited the total count before starting the page-data query. | The independent count and page-data queries now run concurrently. The existing response keys and values remain unchanged. |

The design, page routes, page titles, descriptions, favicon links, and existing analytics were preserved. The existing Google Search Console verification tag was retained. That tag was already present in the working tree before this optimization and is not a new performance change.

## Measured build and image changes

The local Vite build before these edits reported a main JavaScript entry of 458.32 kB, or 131.16 kB gzip. The final build reports 320.28 kB, or 104.30 kB gzip. That is a 30.1% reduction in the uncompressed entry and a 20.5% reduction after gzip. Vite emits the non-home routes as separate chunks.

| Asset | Original size | Optimized derivative | Approximate reduction |
|---|---:|---:|---:|
| Homepage hero | 2.8 MiB | 550 KiB | 80.8% |
| Ayodhya package image | 2.4 MiB | 448 KiB | 81.8% |
| Navbar logo | 4.9 MiB | 516 KiB | 89.7% |

The percentages compare the supplied rounded original sizes with the measured derivative sizes. They are asset-size reductions, not Lighthouse improvements.

## Lighthouse baseline and post-change status

The following baseline values came from the optimization brief. The brief did not include Lighthouse screenshots, and these values were not independently re-measured.

| Lighthouse metric | Baseline supplied in brief | Post-change measurement |
|---|---:|---:|
| Performance | 55 | Not measured |
| First Contentful Paint | 13.6 s | Not measured |
| Largest Contentful Paint | 14.3 s | Not measured |
| Speed Index | 13.6 s | Not measured |
| Total Blocking Time | 0 ms | Not measured |
| Cumulative Layout Shift | 0.016 | Not measured |
| Main-thread work | About 7.4 s | Not measured |
| JavaScript bundle | About 117.69 KiB, as stated in the brief | Not measured by Lighthouse |
| API critical-path latency | About 21.879 s, as stated in the brief | Not measured |

No Lighthouse CLI or local Lighthouse package was installed. A PageSpeed Insights API request did not return a report or score. [3] The stated goals—Performance 90+, FCP below 1.8 s, LCP below 2.5 s, TBT below 200 ms, CLS below 0.1, and Speed Index below 3.4 s—remain unverified.

## Verification performed

- Rebuilt the frontend using the project's local Vite CLI. The production build passed.
- Confirmed the Google verification tag remains in the build output and the hero preload is gated to the homepage.
- Checked nine SPA entry URLs through the production preview: `/`, `/packages`, `/packages/sample-yatra`, `/experiences`, `/guide`, `/about`, `/contact`, `/admin/login`, and `/admin/dashboard`. The unauthenticated admin dashboard route redirects to the login page in the browser.
- Confirmed generated JavaScript and CSS files and all three optimized images load from the preview without 404 responses.
- Used Chrome viewport emulation at 390 CSS pixels on all nine route entries. The document width matched the viewport and no horizontal overflow was detected. The About page also passed at 768-pixel tablet and 1365-pixel desktop widths.
- Confirmed the optimized hero is requested with high priority on `/` and is not preloaded on `/about`.
- Ran `node --check` on the changed backend controller. A mocked controller test confirmed that the concurrent queries preserve the existing response envelope: `success`, `count`, `totalPackages`, `currentPage`, `totalPages`, and `packages`.

An earlier mobile screenshot appeared clipped because its 390-pixel raster represented a 504 CSS-pixel viewport. Exact 390-pixel CSS emulation showed no overflow, so no responsive layout change was needed. No frontend test script is defined in the package configuration.

## Files changed

The project code and asset changes are:

- `frontend/src/App.jsx` — lazy route imports and route-level suspense.
- `frontend/src/components/admin/AdminLayout.jsx` — suspense boundary around the admin route outlet.
- `frontend/src/pages/public/HomePage.jsx` — removed the unused reviews request, used optimized hero and Ayodhya images, and deferred below-the-fold images.
- `frontend/src/components/common/Navbar.jsx` — switched to the optimized logo.
- `frontend/src/utils/imageHelper.js` — maps the Ayodhya source image to its optimized derivative.
- `frontend/index.html` — adds a homepage-only high-priority hero preload. The pre-existing Search Console verification tag remains.
- `backend/controllers/packageController.js` — runs independent count and page-data queries concurrently.
- `frontend/public/images/homebg-optimized.jpg` — optimized hero derivative.
- `frontend/public/images/ayodhya-ram-mandir-optimized.jpg` — optimized Ayodhya derivative.
- `frontend/public/images/kashilogo4-optimized.png` — optimized navbar logo derivative.

The detailed report is new documentation. Supporting public-endpoint notes are saved at `.audit-backups/2026-12-15-before-optimization/external-evidence.md`. No production deployment or database migration was made.

## Remaining limits

The local project had no `.env` file or MongoDB connection for an end-to-end backend test. The controller change passed syntax and mock tests, but its production latency effect was not measured. The brief's 21.879-second API figure was not re-tested.

The Google Fonts stylesheet remains an external render-blocking stylesheet. The existing Google Tag Manager script is asynchronous but can still add network and main-thread work. Both were left unchanged to preserve the current integrations.

The responsive browser checks used the public pages and admin login without authentication. Protected admin screens were not tested in an authenticated session. Changes remain local and need a production Lighthouse run after deployment to establish actual before-and-after scores.

## References

[1]: https://makeyoukashitrip.com/api/packages?featured=true "Featured packages API"
[2]: https://makeyoukashitrip.com/api/reviews?limit=3 "Public reviews API"
[3]: https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https%3A%2F%2Fmakeyoukashitrip.com%2F&strategy=mobile&category=performance "PageSpeed Insights API request"
