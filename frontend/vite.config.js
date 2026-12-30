import { createServer, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getBlogPostSeo, getPackageDetailSeo, getPageSeo, getSeoTags } from './src/seo.js';
import { getPackageImage, getPackageImageAlt } from './src/utils/imageHelper.js';
import { blogPosts, getBlogPost } from './src/data/blogPosts.js';

const seoBlock = /<!-- page-seo -->[\s\S]*?<!-- \/page-seo -->/;
const ssr = {
  noExternal: ['react-router-dom', 'react-router'],
  resolve: { conditions: ['module', 'node', 'module-sync', 'development|production'] },
};
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function setPageSeo(html, requestUrl, detailSeo) {
  const { pathname, search } = new URL(requestUrl, 'http://localhost');
  const tags = getSeoTags(detailSeo ?? getPageSeo(pathname, search), true);
  const lines = tags.map(([tag, attributes, content]) => {
    const attrs = Object.entries(attributes).map(([name, value]) => ' ' + name + '="' + escapeHtml(value) + '"').join('');
    const opening = '<' + tag + ' data-page-seo' + attrs + '>';
    return content === undefined ? opening : opening + (tag === 'script' ? content : escapeHtml(content)) + '</' + tag + '>';
  });
  return html.replace(seoBlock, ['<!-- page-seo -->', ...lines, '<!-- /page-seo -->'].join('\n    '));
}

function setPageBootstrap(html, data = {}) {
  const json = JSON.stringify(data)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029');
  return html.replace('<!-- page-bootstrap -->', `<script id="page-bootstrap" type="application/json">${json}</script>`);
}

function renderPageHtml(html, path, pageData, renderPage, detailSeo) {
  const withSeo = setPageSeo(html, path, detailSeo);
  const withData = setPageBootstrap(withSeo, pageData);
  const body = renderPage(path, pageData);
  return withData.replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
}

function resolveSeoRoute(requestUrl) {
  const { pathname } = new URL(requestUrl, 'http://localhost');
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/packages') {
    return { path, kind: path === '/' ? 'home' : 'packages', redirect: path !== pathname && path !== '/' };
  }
  const match = path.match(/^\/packages\/([a-z0-9_-]+)$/i);
  if (!match) return null;
  return { path, kind: 'package', slug: match[1], redirect: path !== pathname };
}

function resolveBlogRoute(requestUrl) {
  const { pathname } = new URL(requestUrl, 'http://localhost');
  const path = pathname.replace(/\/+$/, '');
  if (path !== '/blog' && !path.startsWith('/blog/')) return null;
  const post = getBlogPost(path.slice('/blog/'.length));
  const valid = path === '/blog' || Boolean(post);
  return { path, post, valid, redirect: valid && path !== pathname };
}

async function renderBlogPage(html, path, renderBlog) {
  const body = await renderBlog(path);
  return html.replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
}

function addBlogSitemap(sitemap) {
  const blogUrls = blogPosts.map((post) =>
    `  <url><loc>https://makeyoukashitrip.com/blog/${post.slug}</loc><lastmod>${post.dateModified}</lastmod></url>`);
  const nonBlogUrls = sitemap.replace(/^\s*<url><loc>https:\/\/makeyoukashitrip\.com\/blog(?:\/[^<]*)?<\/loc>[^\n]*<\/url>\s*$/gm, '');
  return nonBlogUrls.replace('</urlset>', ['  <url><loc>https://makeyoukashitrip.com/blog</loc></url>', ...blogUrls, '</urlset>'].join('\n'));
}

function blogMiddleware(getPage) {
  return async (req, res, next) => {
    if (!['GET', 'HEAD'].includes(req.method)) return next();
    const route = resolveBlogRoute(req.url);
    if (!route) return next();
    if (route.redirect) {
      res.writeHead(308, { Location: route.path + new URL(req.url, 'http://localhost').search });
      return res.end();
    }
    try {
      const html = await getPage(route, req.url);
      res.writeHead(route.valid ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(req.method === 'HEAD' ? undefined : html);
    } catch (error) {
      next(error);
    }
  };
}

async function getBuildPackages(apiBase, timeoutMs = 15000) {
  const packages = new Map();
  let totalPages;
  let totalPackages;
  for (let page = 1; page <= (totalPages ?? 1); page += 1) {
    const url = new URL(apiBase.replace(/\/+$/, '') + '/packages');
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', '100');
    const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) throw new Error('Package SEO build API returned HTTP ' + response.status);
    const data = await response.json();
    totalPages ??= data.totalPages;
    totalPackages ??= data.totalPackages;
    if (!Array.isArray(data.packages) || !Number.isSafeInteger(totalPages) || totalPages < 0
        || !Number.isSafeInteger(totalPackages) || totalPackages < 0
        || data.totalPages !== totalPages || data.totalPackages !== totalPackages) {
      throw new Error('Invalid or changing package catalog during the SEO build');
    }
    for (const pkg of data.packages) {
      if (typeof pkg.slug !== 'string' || !/^[a-z0-9_-]+$/.test(pkg.slug)
          || typeof pkg.name !== 'string' || !pkg.name.trim() || packages.has(pkg.slug)) {
        throw new Error('Invalid or duplicate package entry during the SEO build');
      }
      packages.set(pkg.slug, pkg);
    }
  }
  if (packages.size !== totalPackages) throw new Error('Incomplete package catalog during the SEO build');
  return packages.values();
}

function publicPackage(pkg) {
  const fields = [
    '_id', 'name', 'slug', 'tagline', 'duration', 'destinations', 'price', 'itinerary',
    'included', 'excluded', 'images', 'featured', 'category', 'type', 'overview',
    'highlights', 'pickupDrop', 'bestTimeToVisit', 'updatedAt',
  ];
  return Object.fromEntries(fields.filter((field) => pkg[field] !== undefined).map((field) => [field, pkg[field]]));
}

function publicPackageCard(pkg) {
  const fields = [
    '_id', 'name', 'slug', 'tagline', 'duration', 'destinations', 'price', 'images',
    'featured', 'category', 'type', 'overview', 'highlights',
  ];
  return Object.fromEntries(fields.filter((field) => pkg[field] !== undefined).map((field) => [field, pkg[field]]));
}

function pageDataForRoute(route, packages) {
  if (route.kind === 'home') {
    return { featuredPackages: packages.filter((pkg) => pkg.featured).slice(0, 6).map(publicPackageCard) };
  }
  if (route.kind === 'packages') {
    const pageSize = 9;
    return {
      packages: packages.slice(0, pageSize).map(publicPackageCard),
      totalPages: Math.max(1, Math.ceil(packages.length / pageSize)),
    };
  }
  const pkg = packages.find((item) => item.slug === route.slug);
  return { package: pkg ? publicPackage(pkg) : null };
}

async function getDevPageData(route, apiBase) {
  if (!apiBase) return {};
  try {
    if (route.kind === 'package') {
      const response = await fetch(
        apiBase.replace(/\/+$/, '') + '/packages/' + encodeURIComponent(route.slug),
        { signal: AbortSignal.timeout(4000) },
      );
      if (!response.ok) return {};
      const payload = await response.json();
      return payload.package ? { package: publicPackage(payload.package) } : {};
    }
    return pageDataForRoute(route, [...await getBuildPackages(apiBase, 4000)]);
  } catch (error) {
    console.warn(`[SEO prerender] Package data unavailable for ${route.path}: ${error.message}`);
    return {};
  }
}

function seoPageMiddleware(getPage) {
  return async (req, res, next) => {
    if (!['GET', 'HEAD'].includes(req.method)) return next();
    const route = resolveSeoRoute(req.url);
    if (!route) return next();
    if (route.redirect) {
      res.writeHead(308, { Location: route.path + new URL(req.url, 'http://localhost').search });
      return res.end();
    }
    try {
      const html = await getPage(route, req.url);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(req.method === 'HEAD' ? undefined : html);
    } catch (error) {
      next(error);
    }
  };
}

function addSeoSitemap(sitemap, packages) {
  const preserved = sitemap.replace(
    /^\s*<url><loc>https:\/\/makeyoukashitrip\.com\/(?:blog(?:\/[^<]*)?|packages\/[^<]*)<\/loc>.*?<\/url>\s*$/gm,
    '',
  );
  const seoUrls = [
    'https://makeyoukashitrip.com/blog',
    ...blogPosts.map((post) => `https://makeyoukashitrip.com/blog/${encodeURIComponent(post.slug)}`),
    ...packages.map((pkg) => `https://makeyoukashitrip.com/packages/${encodeURIComponent(pkg.slug)}`),
  ];
  const entries = [...new Set(seoUrls)].map((url) => {
    const pkg = packages.find((item) => url.endsWith('/' + encodeURIComponent(item.slug)));
    const modified = pkg?.updatedAt ? new Date(pkg.updatedAt) : null;
    const lastmod = modified && !Number.isNaN(modified.valueOf())
      ? `<lastmod>${modified.toISOString().slice(0, 10)}</lastmod>`
      : '';
    return `  <url><loc>${url}</loc>${lastmod}</url>`;
  });
  return preserved.replace('</urlset>', [...entries, '</urlset>'].join('\n'));
}

function pageSeoPlugin() {
  let config;
  return {
    name: 'kashitravel-page-seo',
    configResolved(resolved) { config = resolved; },
    configureServer(server) {
      server.middlewares.use(seoPageMiddleware(async (route, url) => {
        const { renderSeoPage } = await server.ssrLoadModule('/src/seoPrerender.jsx');
        const template = await readFile(join(config.root, 'index.html'), 'utf8');
        const transformed = await server.transformIndexHtml(url, template);
        const configuredApiBase = process.env.PACKAGE_SEO_API_URL || server.config.env.VITE_API_URL || '/api';
        const apiBase = new URL(configuredApiBase, 'http://localhost:5000').toString();
        const pageData = await getDevPageData(route, apiBase);
        const pkg = pageData.package;
        const detailSeo = pkg
          ? getPackageDetailSeo(pkg, getPackageImage(pkg), getPackageImageAlt(getPackageImage(pkg), pkg.name))
          : undefined;
        return renderPageHtml(transformed, route.path, pageData, renderSeoPage, detailSeo);
      }));
      server.middlewares.use('/sitemap.xml', async (req, res, next) => {
        if (!['GET', 'HEAD'].includes(req.method)) return next();
        try {
          const xml = addBlogSitemap(await readFile(join(config.root, 'public', 'sitemap.xml'), 'utf8'));
          res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
          res.end(req.method === 'HEAD' ? undefined : xml);
        } catch (error) {
          next(error);
        }
      });
      server.middlewares.use(blogMiddleware(async (route, url) => {
        const { renderBlog } = await server.ssrLoadModule('/src/blogPrerender.jsx');
        const template = await readFile(join(config.root, 'index.html'), 'utf8');
        const html = await server.transformIndexHtml(url, template);
        const seo = route.post ? getBlogPostSeo(route.post) : getPageSeo(route.path);
        return renderBlogPage(setPageSeo(html, route.path, seo), route.path, renderBlog);
      }));
    },
    configurePreviewServer(server) {
      const output = join(config.root, config.build.outDir);
      server.middlewares.use(blogMiddleware(({ valid, path }) => readFile(
        valid ? join(output, path.slice(1), 'index.html') : join(output, 'blog-404.html'), 'utf8')));
    },
    transformIndexHtml(html, context) {
      return setPageSeo(html, context.originalUrl ?? '/');
    },
    async writeBundle({ dir }) {
      const apiBase = process.env.PACKAGE_SEO_API_URL || config.env.VITE_API_URL;
      if (!apiBase) {
        throw new Error('Set PACKAGE_SEO_API_URL to the public package catalogue API before building SEO routes.');
      }
      try {
        new URL(apiBase);
      } catch {
        throw new Error('Set PACKAGE_SEO_API_URL to an absolute public package catalogue URL before building SEO routes.');
      }
      const packages = [...await getBuildPackages(apiBase)];
      const html = await readFile(join(dir, 'index.html'), 'utf8');
      const packagesDir = join(dir, 'packages');
      const blogDir = join(dir, 'blog');
      await mkdir(packagesDir, { recursive: true });
      await mkdir(blogDir, { recursive: true });
      const renderServer = await createServer({ root: config.root, configFile: false, appType: 'custom', ssr,
        server: { middlewareMode: true, hmr: false, watch: null }, plugins: [react()] });
      try {
        const { renderBlog } = await renderServer.ssrLoadModule('/src/blogPrerender.jsx');
        const { renderSeoPage } = await renderServer.ssrLoadModule('/src/seoPrerender.jsx');
        const homeData = pageDataForRoute({ kind: 'home', path: '/' }, packages);
        const packagesData = pageDataForRoute({ kind: 'packages', path: '/packages' }, packages);
        const homeHtml = renderPageHtml(html, '/', homeData, renderSeoPage);
        const packagesHtml = renderPageHtml(html, '/packages', packagesData, renderSeoPage);
        const publicRoutes = ['/experiences', '/guide', '/about', '/contact'];
        const sitemap = await readFile(join(config.root, 'public', 'sitemap.xml'), 'utf8');
        const blogHtml = setPageBootstrap(
          await renderBlogPage(setPageSeo(html, '/blog'), '/blog', renderBlog),
          {},
        );
        const missingPath = '/blog/article-not-found';
        const missingHtml = setPageBootstrap(
          await renderBlogPage(setPageSeo(html, missingPath), missingPath, renderBlog),
          {},
        );

        await Promise.all([
          writeFile(join(dir, 'index.html'), homeHtml),
          writeFile(join(dir, 'packages.html'), packagesHtml),
          writeFile(join(packagesDir, 'index.html'), packagesHtml),
          writeFile(join(dir, 'admin-shell.html'), setPageBootstrap(setPageSeo(html, '/admin'), {})),
          writeFile(join(dir, 'blog.html'), blogHtml),
          writeFile(join(blogDir, 'index.html'), blogHtml),
          writeFile(join(dir, 'blog-404.html'), missingHtml),
          writeFile(join(dir, 'sitemap.xml'), addSeoSitemap(sitemap, packages)),
          ...publicRoutes.map(async (route) => {
            const pageHtml = setPageBootstrap(setPageSeo(html, route), {});
            const pagePath = route.slice(1);
            const pageDir = join(dir, pagePath);
            await mkdir(pageDir, { recursive: true });
            await Promise.all([
              writeFile(join(pageDir, 'index.html'), pageHtml),
              writeFile(join(dir, pagePath + '.html'), pageHtml),
            ]);
          }),
          ...blogPosts.map(async (post) => {
            const path = '/blog/' + post.slug;
            const detailDir = join(blogDir, post.slug);
            await mkdir(detailDir, { recursive: true });
            const detailHtml = setPageBootstrap(
              await renderBlogPage(setPageSeo(html, path, getBlogPostSeo(post)), path, renderBlog),
              {},
            );
            await writeFile(join(detailDir, 'index.html'), detailHtml);
          }),
          ...packages.map(async (pkg) => {
            const path = '/packages/' + encodeURIComponent(pkg.slug);
            const pageData = pageDataForRoute({ kind: 'package', path, slug: pkg.slug }, packages);
            const image = getPackageImage(pkg);
            const seo = getPackageDetailSeo(pkg, image, getPackageImageAlt(image, pkg.name));
            const detailHtml = renderPageHtml(html, path, pageData, renderSeoPage, seo);
            const detailDir = join(packagesDir, pkg.slug);
            await mkdir(detailDir, { recursive: true });
            await Promise.all([
              writeFile(join(detailDir, 'index.html'), detailHtml),
              writeFile(join(packagesDir, pkg.slug + '.html'), detailHtml),
            ]);
          }),
        ]);
      } finally {
        await renderServer.close();
      }

    },
  };
}

export default defineConfig({
  plugins: [react(), pageSeoPlugin()],
  ssr,
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  }
});

