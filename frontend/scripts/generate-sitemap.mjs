#!/usr/bin/env node
/**
 * Generate frontend/public/sitemap.xml from public routes and package slugs.
 *
 * Usage (PowerShell):
 *   $env:SITE_URL = "https://www.example.com"
 *   $env:API_URL = "https://api.example.com/api" # optional; defaults to local API
 *   node scripts/generate-sitemap.mjs
 *
 * SITE_URL must be replaced with the site's real canonical origin. The sitemap
 * is not written if the package API cannot be read successfully.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import './compile-blog.mjs';

const { blogPosts } = await import('../src/data/blogPosts.js');

const siteInput = process.env.SITE_URL;
if (!siteInput) {
  console.error('Missing SITE_URL. Set it to the real public website origin, e.g. https://www.example.com');
  process.exit(1);
}

let siteUrl;
try {
  siteUrl = new URL(siteInput);
} catch {
  console.error(`Invalid SITE_URL: ${siteInput}`);
  process.exit(1);
}
if (!['http:', 'https:'].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash || siteUrl.pathname !== '/') {
  console.error('SITE_URL must be an http(s) origin only, with no path, credentials, query, or fragment.');
  process.exit(1);
}
const origin = siteUrl.origin;
const apiBase = (process.env.API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
const routes = ['/', '/packages', '/experiences', '/guide', '/blog', '/about', '/contact', '/privacy'];
for (const post of blogPosts) routes.push(`/blog/${encodeURIComponent(post.slug)}`);
const slugs = new Set();
const pageLimit = 100;
let page = 1;
let totalPages = 1;

try {
  do {
    const endpoint = new URL(`${apiBase}/packages`);
    endpoint.searchParams.set('page', String(page));
    endpoint.searchParams.set('limit', String(pageLimit));
    const response = await fetch(endpoint, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`Package API returned HTTP ${response.status} (${endpoint})`);
    const payload = await response.json();
    if (!Array.isArray(payload.packages)) throw new Error('Package API response did not contain a packages array.');

    for (const item of payload.packages) {
      if (typeof item.slug === 'string' && item.slug.trim()) slugs.add(item.slug.trim());
    }
    totalPages = Number.isInteger(payload.totalPages) && payload.totalPages >= page ? payload.totalPages : page;
    page += 1;
  } while (page <= totalPages);
} catch (error) {
  console.error(`Could not build sitemap from the public package API: ${error.message}`);
  console.error('No sitemap was written. Check API_URL and ensure the API/database are available.');
  process.exit(1);
}

for (const slug of slugs) routes.push(`/packages/${encodeURIComponent(slug)}`);
const uniqueUrls = [...new Set(routes)].map((route) => new URL(route, `${origin}/`).href);
const xmlEscape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueUrls.map((url) => `  <url><loc>${xmlEscape(url)}</loc></url>`),
  '</urlset>',
  ''
].join('\n');

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(scriptDir, '..', 'public');
await mkdir(publicDir, { recursive: true });
await writeFile(path.join(publicDir, 'sitemap.xml'), xml, 'utf8');
console.log(`Wrote ${uniqueUrls.length} URLs to ${path.join(publicDir, 'sitemap.xml')}`);
