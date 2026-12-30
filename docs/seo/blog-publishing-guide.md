# Publishing and previewing the travel blog

Each post is a separate Markdown file in `frontend/content/blog/`. The JSON object between the two `---` lines is its frontmatter. The Markdown body begins with the main answer, followed by H2 sections and optional H3 subsections. The page supplies the only H1. Markdown allows links and tables and renders quotations as callouts. Raw HTML is escaped. Link destinations must be HTTPS, site-relative or a local fragment.

Copy an existing file when adding a guide. Match the filename to the slug. Set the title, SEO title, description, excerpt, unique primary keyword, secondary keywords, category, featured image key, dates, author, FAQs, references, related guides, package slugs and prefilled enquiry. The canonical is derived from the slug. An optional explicit canonical must equal the published route. Image keys resolve to the shared responsive asset manifest. Use an optional contextual image key for a second photo. An image override needs accurate alt text, width and height and a matching image credit record.

Use `draft` for work that should stay out of the compiled listing, static routes and sitemap. Switch to `published` when it should appear in the local build. A build itself does not change the live site. The 15 new articles use `published` so the review build displays them. Record the actual publication date when production publication is approved, and use the last substantive revision date for `dateModified`. Existing posts retain their historical publication dates. The five migrated guides keep the legacy content exception for articles without FAQs.

The Markdown files are the editorial source. The compile script validates them and creates the ignored build inputs in `frontend/src/data/generated`. Restart the dev process after editing Markdown to recompile and refresh page metadata. The admin retains its existing package and enquiry controls. Blog changes are reviewed in Git with the rest of the site.

The build prerenders the homepage, catalogue layout, blog index and published guides. Package cards and itineraries load from the backend API in the browser. Set `PACKAGE_SEO_API_URL` to generate package metadata pages and sitemap entries for a release. When that URL is configured, the build stops if it cannot read the catalogue.

## Local review

Use Node.js 22 or later. From the `frontend` directory run:

```powershell
npm ci
npm run dev -- --host 127.0.0.1
```

Open `http://127.0.0.1:5173/`, `/packages` and `/blog`. With the local backend enabled, use its API endpoint as configured by `VITE_API_URL`. If MongoDB is unavailable, the API health endpoint returns `503` and database-backed requests return promptly with a database status instead of waiting for the Mongoose selection timeout. For package verification against the public catalogue you can point both the frontend and build at the existing public API. Local browser checks should avoid submitting forms when using that API.

```powershell
$env:VITE_API_URL = 'https://makeyoukashitrip.com/api'
$env:PACKAGE_SEO_API_URL = $env:VITE_API_URL
npm run build
npm run check:seo
npm run preview -- --host 127.0.0.1
```

The production preview defaults to `http://127.0.0.1:4173/blog`. To regenerate the checked article inventory, link map and source list from that build, run `node scripts/validate-blog.mjs --write-docs`. Consult the validation report before deployment.

## Deploying after approval

1. Configure the frontend and package SEO build with the intended catalogue API. For a same-origin production API, `VITE_API_URL=/api` is appropriate and `PACKAGE_SEO_API_URL` must be an absolute API URL for Node to fetch during the build.
2. Build and validate the frontend. Upload the complete `dist/` directory as a single release. Serve `/`, `/packages`, `/packages/<slug>` and `/blog/<slug>` from generated HTML files. Preserve the existing API proxy and use SPA fallback for remaining React routes.
3. On an nginx deployment with the existing SPA fallback, place the equivalent blog locations in the server block. They must run before the generic SPA fallback. Preserve the existing API proxy. Confirm the site’s ordinary static-root permissions and deployment procedure outside this repository.

```nginx
location = / {
    try_files /index.html =404;
}

location = /packages {
    try_files /packages/index.html =404;
}

location ~ ^(/packages/[a-z0-9_-]+)/$ {
    return 308 $1$is_args$args;
}

location ~ ^/packages/[a-z0-9_-]+$ {
    try_files $uri/index.html /package-shell.html;
}

location /packages/ {
    return 404;
}

location = /blog {
    try_files /blog/index.html =404;
}

location ~ ^(/blog(?:/[a-z0-9-]+)?)/$ {
    return 308 $1$is_args$args;
}

location ~ ^/blog/[a-z0-9-]+$ {
    error_page 404 /blog-404.html;
    try_files $uri/index.html =404;
}

location /blog/ {
    error_page 404 /blog-404.html;
    return 404;
}

location = /blog-404.html {
    internal;
}

location ~ ^/admin(?:/|$) {
    add_header X-Robots-Tag "noindex, nofollow" always;
    try_files /admin-shell.html =404;
}
```

Check the existing host’s location precedence before adding these rules. The trailing slash variant redirects to the canonical route. The package shell lets newly published packages open before the next SEO build. The package API returns 404 for a missing package and the browser shows the package not found page. Unknown blog slugs return 404 with the generated blog error HTML. The admin location applies to frontend HTML. Keep any immutable cache policy scoped to fingerprinted files under `/assets/`. Refresh HTML, the sitemap and robots according to the host’s normal release policy.

After an authorised deploy, check the public paths with JavaScript disabled and verify the sitemap and the unknown article response. GTM uses the existing `dataLayer`. The blog pushes `blog_whatsapp_click`, `blog_package_click`, `blog_contact_click`, `blog_share` and `blog_calculator_use` with the article slug and limited action labels. Report collection requires matching tags/triggers in the existing GTM container.

## Local SEO and domain hand-off

- Keep `makeyoukashitrip.com` as the canonical site. Configure `kashitravel.in` and `www.kashitravel.in` to 301 redirect to the matching path and query on `https://makeyoukashitrip.com`, and stop serving a separate self-domain sitemap on the secondary domain.
- The verified Google Business Profile is a service-area business. Hide the mailing location from customers and keep the profile's service area and website aligned with the public site.
- Check `/` and `/packages` with JavaScript disabled. Confirm every sitemap package URL has its own metadata, `/sitemap.xml` is XML and `/robots.txt` is plain text. With JavaScript enabled, verify a valid package loads and an unknown package displays the not found page.
- Inspect canonical selection and request indexing for priority pages in Search Console after release. Crawl and ranking dates are not guaranteed.
