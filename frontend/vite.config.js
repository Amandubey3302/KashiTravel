import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getBlogPostSeo, getPackageDetailSeo, getPageSeo, getSeoTags } from './src/seo.js';
import { getPackageImage, getPackageImageAlt } from './src/utils/imageHelper.js';
import { blogPosts } from './src/data/blogPosts.js';

const seoBlock = /<!-- page-seo -->[\s\S]*?<!-- \/page-seo -->/;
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

async function getBuildPackages(apiBase) {
  const packages = new Map();
  let totalPages;
  let totalPackages;
  for (let page = 1; page <= (totalPages ?? 1); page += 1) {
    const url = new URL(apiBase.replace(/\/+$/, '') + '/packages');
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', '100');
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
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

function pageSeoPlugin() {
  return {
    name: 'kashitravel-page-seo',
    transformIndexHtml(html, context) {
      return setPageSeo(html, context.originalUrl ?? '/');
    },
    async writeBundle({ dir }) {
      const html = await readFile(join(dir, 'index.html'), 'utf8');
      const packagesDir = join(dir, 'packages');
      const blogDir = join(dir, 'blog');
      await mkdir(packagesDir, { recursive: true });
      await mkdir(blogDir, { recursive: true });
      const packagesHtml = setPageSeo(html, '/packages');
      const blogHtml = setPageSeo(html, '/blog', getPageSeo('/blog'));
      await Promise.all([
        writeFile(join(dir, 'packages.html'), packagesHtml),
        writeFile(join(packagesDir, 'index.html'), packagesHtml),
        writeFile(join(dir, 'blog.html'), blogHtml),
        writeFile(join(blogDir, 'index.html'), blogHtml),
      ]);

      const publicRoutes = ['/experiences', '/guide', '/about', '/contact'];
      await Promise.all(publicRoutes.map(async (route) => {
        const pageHtml = setPageSeo(html, route);
        const pagePath = route.slice(1);
        const pageDir = join(dir, pagePath);
        await mkdir(pageDir, { recursive: true });
        await Promise.all([
          writeFile(join(pageDir, 'index.html'), pageHtml),
          writeFile(join(dir, pagePath + '.html'), pageHtml),
        ]);
      }));

      await Promise.all(blogPosts.map(async (post) => {
        const detailHtml = setPageSeo(html, '/blog/' + post.slug, getBlogPostSeo(post));
        const detailDir = join(blogDir, post.slug);
        await mkdir(detailDir, { recursive: true });
        await writeFile(join(detailDir, 'index.html'), detailHtml);
      }));

      const apiBase = process.env.PACKAGE_SEO_API_URL;
      if (!apiBase) return;
      for (const pkg of await getBuildPackages(apiBase)) {
        const image = getPackageImage(pkg);
        const seo = getPackageDetailSeo(pkg, image, getPackageImageAlt(image, pkg.name));
        const detailHtml = setPageSeo(html, '/packages/' + pkg.slug, seo);
        const detailDir = join(packagesDir, pkg.slug);
        await mkdir(detailDir, { recursive: true });
        await writeFile(join(detailDir, 'index.html'), detailHtml);
        if (pkg.slug !== 'index') {
          await writeFile(join(packagesDir, pkg.slug + '.html'), detailHtml);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), pageSeoPlugin()],
  server: {
    port: 5173,
    host: true
  }
});

