import assert from 'node:assert/strict';
import { access, readFile, writeFile } from 'node:fs/promises';
import { parse } from 'parse5';
import { blogPosts } from '../src/data/blogPosts.js';
import { calculateTripBudget, defaultBudget } from '../src/lib/tripBudget.js';

const origin = 'https://makeyoukashitrip.com';
const dist = new URL('../dist/', import.meta.url);
const seoDocs = new URL('../../docs/seo/', import.meta.url);
const seen = { titles: new Set(), descriptions: new Set(), keywords: new Set(), slugs: new Set(), firstParagraphs: new Set() };
const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
const packageSitemap = sitemap.includes('<loc>' + origin + '/packages/')
  ? sitemap
  : await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const html404 = await readFile(new URL('blog-404.html', dist), 'utf8');
const sitePages = new Set(['/', '/blog', '/packages', '/experiences', '/guide', '/contact', '/about']);
const knownPosts = new Set(blogPosts.map(({ slug }) => slug));
const checkedPackages = new Set();
const listing = await readFile(new URL('blog/index.html', dist), 'utf8');
const articles = [];

function* walk(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}

const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const value = (node) => [...walk(node)].map((entry) => entry.value ?? '').join('').trim();

function unique(group, key) {
  assert(key && !group.has(key), 'Missing or duplicate value: ' + key);
  group.add(key);
}

async function checkPackage(slug) {
  if (checkedPackages.has(slug)) return;
  assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert(packageSitemap.includes('<loc>' + origin + '/packages/' + slug + '</loc>'), 'Package missing from the site sitemap: ' + slug);
  if (process.env.PACKAGE_SEO_API_URL) {
    const response = await fetch(process.env.PACKAGE_SEO_API_URL.replace(/\/$/, '') + '/packages/' + slug,
      { signal: AbortSignal.timeout(10000) });
    assert(response.ok, 'Package API HTTP ' + response.status + ' for ' + slug);
    const { package: pkg } = await response.json();
    assert(pkg?.slug === slug && pkg.name && pkg.duration && pkg.itinerary?.length, 'Package record incomplete: ' + slug);
  }
  checkedPackages.add(slug);
}

for (const post of blogPosts) {
  const { slug } = post;
  const path = '/blog/' + slug;
  const url = origin + path;
  unique(seen.slugs, slug);
  unique(seen.keywords, post.primaryKeyword.toLowerCase());
  assert(listing.includes('href="' + path + '"'), 'Orphaned listing URL: ' + path);
  assert(sitemap.includes('<loc>' + url + '</loc>'), 'Missing sitemap URL: ' + url);
  const document = parse(await readFile(new URL(path.slice(1) + '/index.html', dist), 'utf8'));
  const nodes = [...walk(document)];
  const one = (description, predicate) => {
    const matches = nodes.filter(predicate);
    assert.equal(matches.length, 1, path + ' must have one ' + description);
    return matches[0];
  };
  const title = value(one('title', (node) => node.tagName === 'title'));
  const description = attr(one('description', (node) => attr(node, 'name') === 'description'), 'content');
  unique(seen.titles, title);
  unique(seen.descriptions, description);
  assert.equal(title, post.seoTitle, path + ' incorrect title');
  assert.equal(description, post.description, path + ' incorrect description');
  assert.equal(attr(one('canonical', (node) => attr(node, 'rel') === 'canonical'), 'href'), url);
  assert.equal(attr(one('Open Graph URL', (node) => attr(node, 'property') === 'og:url'), 'content'), url);
  assert(attr(one('Open Graph image', (node) => attr(node, 'property') === 'og:image'), 'content')?.startsWith(origin + '/'));
  assert(attr(one('Twitter card', (node) => attr(node, 'name') === 'twitter:card'), 'content'));
  assert(!nodes.some((node) => attr(node, 'name') === 'keywords'), path + ' contains an obsolete keywords meta tag');
  assert.equal(value(one('H1', (node) => node.tagName === 'h1')), post.title);
  const articleRoot = one('main article content', (node) => attr(node, 'class') === 'blog-prose');
  const content = [...walk(articleRoot)];
  if (post.resource === 'budget') {
    const rupees = (text) => [...text.matchAll(/₹([\d,]+)/g)].map((entry) => Number(entry[1].replaceAll(',', '')));
    const budgetTable = content.filter((node) => node.tagName === 'table')[1];
    const rows = [...walk(budgetTable)].find((node) => node.tagName === 'tbody').childNodes.filter((node) => node.tagName === 'tr');
    const rates = [[1600, 350, 450, 0, 600], [3000, 600, 750, 1600, 1200], [5500, 1000, 1500, 3000, 2000]];
    assert.equal(rows.length, 9);
    for (const row of rows) {
      const [label, ...costs] = row.childNodes.filter((node) => node.tagName === 'td');
      const [days, travellers] = value(label).match(/\d+/g).map(Number);
      costs.forEach((cell, index) => {
        const [roomRate, food, transport, boat, extras] = rates[index];
        const model = calculateTripBudget({ days, travellers, rooms: travellers / 2, roomRate, food, transport, boat, extras });
        assert.deepEqual(rupees(value(cell)), [model.total, Math.round(model.perPerson)], 'Sample budget for ' + value(label));
      });
    }
  }
  unique(seen.firstParagraphs, value(content.find((node) => node.tagName === 'p')));
  const headings = content.filter((node) => /^h[1-6]$/.test(node.tagName ?? ''));
  assert(headings.length > 2, path + ' is missing article sections');
  let previous = 1;
  const headingIds = new Set();
  for (const node of headings) {
    const level = Number(node.tagName[1]);
    assert(level >= 2 && level <= previous + 1, path + ' skips heading levels');
    previous = level;
    unique(headingIds, attr(node, 'id'));
    if (level === 2) assert(nodes.some((link) => attr(link, 'href') === '#' + attr(node, 'id')), path + ' heading missing from contents');
  }
  const schema = JSON.parse(value(one('JSON-LD script', (node) => attr(node, 'type') === 'application/ld+json')));
  const posting = schema['@graph'].find((item) => item['@type'] === 'BlogPosting');
  const trail = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
  assert.equal(schema['@graph'].filter((item) => ['Article', 'BlogPosting'].includes(item['@type'])).length, 1);
  assert.equal(posting.mainEntityOfPage['@id'], url);
  assert.equal(posting.wordCount, post.wordCount);
  assert.equal(posting.author.name, post.author);
  assert.equal(posting.datePublished, post.datePublished);
  assert.equal(posting.dateModified, post.dateModified);
  assert.equal(trail.itemListElement.at(-1).item, url);

  const article = nodes.find((node) => attr(node, 'id') === 'article-top');
  for (const image of [...walk(article)].filter((node) => node.tagName === 'img')) {
    assert(attr(image, 'alt') && Number(attr(image, 'width')) && Number(attr(image, 'height')), path + ' image is missing accessibility or dimensions');
    await access(new URL(attr(image, 'src').slice(1), dist));
    for (const variant of (attr(image, 'srcset') ?? '').split(',').filter(Boolean)) {
      await access(new URL(variant.trim().split(' ')[0].slice(1), dist));
    }
  }
  assert(nodes.some((node) => node.tagName === 'img' && attr(node, 'class') === 'blog-hero-image'), path + ' lacks a hero');
  const ids = new Set(nodes.map((node) => attr(node, 'id')).filter(Boolean));
  const articleLinks = [...walk(article)].filter((node) => node.tagName === 'a').map((node) => attr(node, 'href'));
  for (const href of articleLinks) {
    if (href.startsWith('#')) {
      assert(ids.has(href.slice(1)), path + ' broken section link: ' + href);
      continue;
    }
    if (!href.startsWith('/') && !href.startsWith(origin + '/')) continue;
    const target = new URL(href, origin).pathname;
    if (sitePages.has(target)) continue;
    if (target.startsWith('/blog/')) assert(knownPosts.has(target.slice(6)), path + ' broken blog link: ' + href);
    else if (target.startsWith('/packages/')) await checkPackage(target.slice(10));
    else assert.fail(path + ' unknown internal path: ' + href);
  }
  const editorialLinks = content.filter((node) => node.tagName === 'a').map((node) => attr(node, 'href'));
  const faqs = nodes.filter((node) => node.tagName === 'details' && attr(node, 'name') === 'article-faq');
  const whatsapp = articleLinks.find((href) => href.startsWith('https://wa.me/916391123302?'));
  assert(whatsapp && new URL(whatsapp).searchParams.get('text').includes(post.enquiry), path + ' incorrect enquiry CTA');
  if (!post.legacy) {
    assert(faqs.length >= 5 && faqs.length <= 10 && faqs.every((node) => value(node)), path + ' incomplete FAQs');
    assert(post.wordCount >= 900, path + ' appears incomplete');
    assert(editorialLinks.filter((href) => href.startsWith('/blog/')).length >= 4, path + ' too few contextual article links');
  }
  const referencePanel = nodes.find((node) => attr(node, 'aria-labelledby') === 'references');
  const references = [...editorialLinks, ...[...walk(referencePanel)].filter((node) => node.tagName === 'a').map((node) => attr(node, 'href'))]
    .filter((href) => href.startsWith('https://') && !href.startsWith(origin));
  articles.push({ ...post, path, faqCount: faqs.length,
    internal: new Set(articleLinks.filter((href) => href.startsWith('/'))).size,
    external: new Set(references).size,
    contextual: [...new Set(editorialLinks.filter((href) => href.startsWith('/')))],
    references: [...new Set(references)],
  });
}

assert(html404.includes('Travel guide not found') && html404.includes('noindex, follow'));
assert(!sitemap.includes('/admin') && !sitemap.includes('article-not-found'));
assert.equal(calculateTripBudget(defaultBudget).total, 24250);
assert.equal(calculateTripBudget(defaultBudget).perPerson, 6062.5);
assert.equal(calculateTripBudget({ ...defaultBudget, days: 1, travellers: 2, rooms: 0, food: 500, transport: 0, extras: 0, boat: 0 }).perPerson, 500);

const newArticles = articles.filter(({ legacy }) => !legacy).sort((a, b) => a.number - b.number);
const totals = Object.fromEntries(['wordCount', 'faqCount', 'internal', 'external'].map((name) => [name, newArticles.reduce((sum, post) => sum + post[name], 0)]));
console.log(JSON.stringify({ articles: newArticles.length, allArticles: articles.length, packageRecords: checkedPackages.size,
  featureAssets: new Set(newArticles.map(({ imageKey }) => imageKey)).size,
  contextAssets: new Set(newArticles.map(({ contextImageKey }) => contextImageKey).filter(Boolean)).size, ...totals }));
console.log('Blog validation passed for ' + articles.length + ' route files.');

if (process.argv.includes('--write-docs')) {
  const inventory = ['# Travel blog article inventory', '', 'Counts include body, tables and FAQs. Link counts use distinct destinations per article. New guides are included in local builds for editorial review.', '',
    '| # | Guide | Primary keyword | Secondary keywords | Search intent | Words | SEO title | Meta description | FAQs | Internal | External | Packages | Verification and status |',
    '| --- | --- | --- | --- | --- | ---: | --- | --- | ---: | ---: | ---: | --- | --- |'];
  const linkMap = ['# Internal linking map', '', 'Editorial links in the article body appear below. Related guide cards, the blog index, homepage, CTA and package panels add crawl paths.', ''];
  const sourceMap = ['# Article sources and review notes', '', 'The articles link to the relevant source where the information is discussed. Date-dependent items are climate normals, estimates or announced conditions as specified.', ''];
  for (const p of newArticles) {
    const intent = [4,5,6,7].includes(p.number) ? 'Commercial investigation' : [1,2,15].includes(p.number) ? 'Visit planning and information' : 'Information';
    inventory.push('| ' + [p.number, '[' + p.title + '](' + origin + p.path + ')', p.primaryKeyword, p.secondaryKeywords.join(', '), intent,
      p.wordCount, p.seoTitle, p.description, p.faqCount, p.internal, p.external,
      p.packages.join(', '), 'Sources linked. Local build for editorial review.'].map((cell) => String(cell).replaceAll('|', '\\|')).join(' | ') + ' |');
    linkMap.push('## ' + p.title, '', ...p.contextual.map((href) => '- [' + href + '](' + origin + href + ')'), '', 'Related guides ' + p.relatedSlugs.join(', '), '');
    sourceMap.push('## ' + p.title, '', ...p.references.map((href) => '- [' + new URL(href).hostname + new URL(href).pathname + '](' + href + ')'), '');
  }
  await writeFile(new URL('article-inventory.md', seoDocs), inventory.join('\n') + '\n', 'utf8');
  await writeFile(new URL('internal-linking-map.md', seoDocs), linkMap.join('\n') + '\n', 'utf8');
  await writeFile(new URL('content-sources.md', seoDocs), sourceMap.join('\n') + '\n', 'utf8');
}
