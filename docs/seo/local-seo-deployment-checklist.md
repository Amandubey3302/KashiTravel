# Local SEO release checklist

## Before the release

- Use `makeyoukashitrip.com` as the primary domain and configure `PACKAGE_SEO_API_URL` to the current package catalogue API.
- Run `npm run build` and `npm run check:seo` from `frontend/`.
- Confirm the build has prerendered `/`, `/packages`, every package URL in `dist/sitemap.xml`, `/blog`, and all 20 published article pages.
- Keep the Varanasi mailing location out of public website copy and structured data. The Contact page and footer describe the Varanasi service area without claiming a customer-facing storefront.
- Keep the verified Google Business Profile set up as a service-area business. Hide the mailing address and confirm the service area, phone and primary website are current.

## Host and domain release

- Upload the whole `dist/` folder as one release and serve `/`, `/packages`, `/packages/<slug>` and `/blog/<slug>` from their generated HTML.
- Place package and blog static-route rules before the generic SPA fallback. Keep `/api` proxying to the backend and use `package-shell.html` for package detail URLs without generated HTML. Return 404 for unknown blog articles.
- Confirm `/sitemap.xml` returns XML and `/robots.txt` returns plain text; both must point to `https://makeyoukashitrip.com`.
- Configure `kashitravel.in` and `www.kashitravel.in` to 301 redirect to the same path and query on `makeyoukashitrip.com`. Do not leave a separate sitemap or indexable duplicate pages on the secondary domain.

## After the release

- Open the home, packages, a package detail, the blog, and one article with JavaScript disabled. Confirm each page has its own heading and canonical.
- Check that an unknown package slug returns 404 from the API and displays the not found page. Check that an unknown article returns HTTP 404.
- In Search Console, inspect the canonical selected by Google and request indexing for the five priority pages: packages, family trip cost, Kashi-Ayodhya-Prayagraj cost, senior-citizen tour, and station-to-temple guide.
- Track impressions, clicks, queries and enquiry actions weekly. Treat early indexing and impressions as progress; do not set a promised one-month ranking position.
