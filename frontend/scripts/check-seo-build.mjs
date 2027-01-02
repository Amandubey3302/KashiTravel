import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(projectDir, 'dist');
const origin = 'https://makeyoukashitrip.com';

function* walk(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}

const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const textContent = (node) => [...walk(node)].map((child) => child.value ?? '').join('').trim();

async function readPage(relativePath) {
  const html = await readFile(path.join(distDir, relativePath), 'utf8');
  const document = parse(html);
  const nodes = [...walk(document)];
  const one = (description, predicate) => {
    const matches = nodes.filter(predicate);
    assert.equal(matches.length, 1, `${relativePath}: expected one ${description}, found ${matches.length}.`);
    return matches[0];
  };

  const title = textContent(one('title', (node) => node.tagName === 'title'));
  const description = attr(one('meta description', (node) => node.tagName === 'meta' && attr(node, 'name') === 'description'), 'content');
  const canonical = attr(one('canonical', (node) => node.tagName === 'link' && attr(node, 'rel') === 'canonical'), 'href');
  const root = one('#root', (node) => attr(node, 'id') === 'root');
  const headings = [...walk(root)].filter((node) => node.tagName === 'h1');

  assert(title.length > 0, `${relativePath}: title must not be empty.`);
  assert(description?.length > 0, `${relativePath}: meta description must not be empty.`);
  assert(canonical?.startsWith(origin), `${relativePath}: canonical must use ${origin}.`);
  assert.equal(headings.length, 1, `${relativePath}: expected one prerendered H1, found ${headings.length}.`);
  assert(textContent(headings[0]).length > 0, `${relativePath}: prerendered H1 must have text.`);

  assert(!nodes.some((node) => attr(node, 'id') === 'page-bootstrap'),
    `${relativePath}: package data must be requested from the API.`);
  assert(![...walk(root)].some((node) => node.tagName === 'a' && textContent(node) === 'View Yatra'),
    `${relativePath}: package cards must come from the API.`);

  return { canonical, heading: textContent(headings[0]) };
}

for (const [relativePath, canonical] of [
  ['index.html', `${origin}/`],
  ['packages/index.html', `${origin}/packages`],
  ['blog/index.html', `${origin}/blog`],
  ['experiences/index.html', `${origin}/experiences`],
  ['guide/index.html', `${origin}/guide`],
  ['about/index.html', `${origin}/about`],
  ['contact/index.html', `${origin}/contact`],
  ['privacy/index.html', `${origin}/privacy`],
]) {
  const page = await readPage(relativePath);
  assert.equal(page.canonical, canonical, `${relativePath}: canonical mismatch.`);
  console.log(`SEO page passed: ${relativePath}`);
}

const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
const packageUrls = [...sitemap.matchAll(new RegExp(`<loc>${origin}/packages/([^<]+)</loc>`, 'g'))]
  .map((match) => decodeURIComponent(match[1]));
assert.equal(new Set(packageUrls).size, packageUrls.length, 'Sitemap must not repeat package detail URLs.');

for (const slug of packageUrls) {
  const relativePath = path.join('packages', slug, 'index.html');
  const page = await readPage(relativePath);
  assert.equal(page.canonical, `${origin}/packages/${encodeURIComponent(slug)}`, `${relativePath}: canonical mismatch.`);
  assert.equal(page.heading, 'Yatra Package Details', `${relativePath}: static page must wait for the API.`);
}

console.log(`SEO package routes passed: ${packageUrls.length}`);
