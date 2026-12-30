# Blog implementation and SEO validation

**Review build verified 27 December 2026.** The repository contains the complete blog and all 15 new guides for editorial review. Production deployment and external publication have not been performed.

| Deliverable | Verified result |
| --- | ---: |
| New articles | 15 |
| Existing blog articles at their original paths | 5 |
| Words in new articles, including headings, tables and FAQs | 26,078 |
| FAQs in new articles | 90 |
| Internal link destinations across new articles | 150 |
| Editorial reference destinations across new articles | 74 |
| Featured image subjects used by new articles | 9 |
| Additional contextual photographs | 2 |
| Article resources | 7 |
| Interactive resources | 2 |
| Live catalogue records checked and rendered through local package routes | 7 |

The resource set includes the family budget calculator, searchable 84-ghat reference, three print layouts, the Panchkoshi route table and the month-by-month travel planner. Link counts use distinct destinations per article and are summed across articles. Photo credits and sharing links are excluded from the editorial reference count.

The sources include the Shri Kashi Vishwanath Temple Trust, the official Kashi portal, Subah-e-Banaras, Varanasi and Prayagraj district administrations, Uttar Pradesh tourism material, Incredible India, India Meteorological Department, Indian Railways, Banaras Hindu University, the Press Information Bureau, Cultural Heritage of Varanasi, scholarship from Rana P. B. Singh and colleagues, the UNESCO Tentative List record, and the Varanasi-specific Drik Panchang. [Source register](content-sources.md)

## Verified locally

- Ran `npm run build` with the public catalogue API for detail metadata and current package verification.
- Ran `npm run check:seo` on the final build. It checked all 20 published article files, unique metadata, heading hierarchy, canonical URLs, article and breadcrumb JSON-LD, image paths and dimensions, links and sitemap inclusion. It also compared all 27 examples in the family budget table with the calculator.
- Verified a temporary draft fixture was excluded by the compiler. It was removed before the final build.
- Checked all 20 articles in Chrome, as well as mobile, tablet and desktop widths. Verified listing search and the category filter, native FAQ expansion, the ghat search, calculator re-computation, print media with a single-page checklist, contextual enquiry URLs and live prices on related package cards.
- Verified the seven linked package routes load the expected catalogue record and render the booking call to action. The browser checks used read-only requests and did not submit a booking, message or contact form.
- Checked the homepage’s Latest Travel Guides section, the blog index with JavaScript disabled, all 84 ghat rows in initial article HTML, the local unknown-slug response (404), a trailing slash redirect (308), and the unauthenticated admin redirect to a noindex login page.
- Ran `git diff --check`. The project defines no separate lint, TypeScript check or test scripts. The dedicated SEO validation is the automated repository check for this work.

## Technical changes

The Vite build emits initial HTML and per-route metadata for the listing and articles, a combined sitemap, a blog error page and a noindex admin HTML shell. Article bodies load in per-article chunks during React navigation. The current header and footer supply desktop, mobile and footer navigation. The package panel uses the public API while the articles retain their contextual links and enquiry paths in HTML. The site’s existing data layer receives contextual blog events.

New files are under `frontend/content/blog/`, `frontend/src/components/blog/`, `frontend/src/lib/`, `frontend/public/images/blog/` and `docs/seo/`. New build/runtime files are `frontend/scripts/compile-blog.mjs`, `frontend/scripts/validate-blog.mjs`, `frontend/src/blog.css`, `frontend/src/blogPrerender.jsx`, `frontend/src/data/blogDetails.js` and `frontend/src/data/blogImages.js`.

Existing files updated include `.gitignore`, `frontend/package.json`, `frontend/package-lock.json`, `frontend/vite.config.js`, `frontend/scripts/generate-sitemap.mjs`, `frontend/src/main.jsx`, `frontend/src/seo.js`, `frontend/src/data/blogPosts.js`, `frontend/src/pages/public/BlogPage.jsx`, `frontend/src/pages/public/BlogPostPage.jsx`, `frontend/src/pages/public/HomePage.jsx`, `frontend/src/components/common/SmoothScroll.jsx` and `frontend/src/components/common/WhatsAppButton.jsx`. The existing staged backend changes were preserved. Package catalogue records were read without changes.

## Review items before production

- Semrush India volume and difficulty could not be verified because API units were insufficient. Seasonal observations in the keyword research are planning judgements rather than measured trends. [Keyword research](keyword-research.md)
- Verify the provenance and credit obligations for the five inherited image families. Six added image families have documented Creative Commons licences and on-page attribution. [Image credits](image-credits.md)
- Review the expected 13 November 2027 Dev Deepawali date against the eventual local programme. The current article labels it as a Panchang expectation. Verify current Temple Trust reporting instructions and river access near the travel date.
- The existing Axios dependency still has one moderate production advisory in `npm audit`. No dependency upgrade outside the blog change was made.
- Verify the production host’s nginx location rules after an approved deploy. The local preview returned 404 for unknown blog URLs. Existing GTM tags and triggers must be configured to forward the new events for reporting. [Publishing and hosting instructions](blog-publishing-guide.md)

## Screenshots

- [Desktop blog listing](screenshots/blog-index-desktop.png)
- [Desktop article](screenshots/article-desktop.png)
- [Mobile article and contents](screenshots/article-mobile.png)
- [Expanded FAQs](screenshots/faq-expanded.png)
- [Budget calculator](screenshots/budget-calculator.png)
- [Related packages and catalogue prices](screenshots/related-packages.png)

Review at `http://127.0.0.1:4173/blog` or run the development site at `http://127.0.0.1:5173/blog`. The deployment sequence and nginx settings are in the [publishing guide](blog-publishing-guide.md).
