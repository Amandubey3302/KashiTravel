import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import { blogImages } from '../src/data/blogImages.js';

const source = new URL('../content/blog/', import.meta.url);
const output = new URL('../src/data/generated/blog.json', import.meta.url);
const detailOutput = new URL('./articles/', output);
const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
md.renderer.rules.table_open = () => '<div class="blog-table" role="region" aria-label="Scrollable reference table" tabindex="0"><table>\n';
md.renderer.rules.table_close = () => '</table></div>\n';
const words = (str) => [...new Intl.Segmenter('en-IN', { granularity: 'word' }).segment(str)]
  .filter(({ isWordLike }) => isWordLike).length;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dateIsValid = (date) => /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
const external = (value) => /^https:\/\/[^\s]+$/.test(value);
const strings = (value, min = 1) => Array.isArray(value) && value.length >= min &&
  value.every((item) => typeof item === 'string' && item.trim());
const fields = ['title', 'seoTitle', 'description', 'excerpt', 'primaryKeyword', 'category', 'imageKey', 'enquiry'];
const listFields = ['secondaryKeywords', 'relatedSlugs', 'packages'];
const headingId = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function compileBlog() {
  await mkdir(detailOutput, { recursive: true });
  const names = (await readdir(source)).filter((name) => name.endsWith('.md')).sort();
  const posts = [];
  const slugs = new Set();
  const primaryKeywords = new Set();
  for (const name of names) {
    const fail = (message) => { throw new Error(name + ' – ' + message); };
    const input = (await readFile(new URL(name, source), 'utf8')).replaceAll('\r\n', '\n');
    const match = input.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/);
    if (!match) fail('Expected JSON frontmatter between --- lines and a Markdown body.');
    const post = JSON.parse(match[1]);
    const body = match[2].trim();
    if (!slugPattern.test(post.slug) || slugs.has(post.slug) || name !== post.slug + '.md') fail('Invalid, duplicate, or mismatched slug.');
    slugs.add(post.slug);
    if (!['draft', 'published'].includes(post.status)) fail('Status must be draft or published.');
    if (post.status === 'draft') continue;
    for (const key of fields) if (typeof post[key] !== 'string' || !post[key].trim()) fail('Missing ' + key);
    if (!Object.hasOwn(blogImages, post.imageKey)) fail('Unrecognised featured image key.');
    if (post.contextImageKey && !Object.hasOwn(blogImages, post.contextImageKey)) fail('Unrecognised contextual image key.');
    if (post.image && (!/^\/images\//.test(post.image) || !strings([post.imageAlt]) ||
        !Number.isInteger(post.imageWidth) || post.imageWidth < 1 ||
        !Number.isInteger(post.imageHeight) || post.imageHeight < 1)) fail('Custom images need a local path, alt text and dimensions.');
    for (const key of listFields) if (!strings(post[key], post.legacy ? 0 : 1)) fail('Invalid ' + key);
    if (![...post.relatedSlugs, ...post.packages].every((slug) => slugPattern.test(slug))) fail('Invalid related slug.');
    if (primaryKeywords.has(post.primaryKeyword.toLowerCase())) fail('Duplicate primary keyword.');
    primaryKeywords.add(post.primaryKeyword.toLowerCase());
    if (!dateIsValid(post.datePublished) || !dateIsValid(post.dateModified) || post.dateModified < post.datePublished) fail('Invalid dates.');
    if (post.canonical && post.canonical !== 'https://makeyoukashitrip.com/blog/' + post.slug) fail('Canonical must match the public route.');
    if (post.author !== 'Make You Kashi Trip Editorial Team') fail('Use the verified organisational byline.');
    if (!Array.isArray(post.faqs) || (!post.legacy && post.faqs.length < 5) || post.faqs.length > 10 ||
        post.faqs.some((item) => !strings([item.question, item.answer]))) fail('Provide 5–10 complete FAQs.');
    if (!Array.isArray(post.sources) || !post.sources.length ||
        post.sources.some(({ label, href }) => !strings([label]) || !external(href))) fail('Provide labelled HTTPS references.');

    const tokens = md.parse(body, {});
    const headings = [];
    const seen = new Set(['article-top', 'faqs', 'related-guides', 'references', 'package-options']);
    const text = [];
    let previousLevel = 1;
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      if (token.type === 'inline') {
        for (const child of token.children) {
          if (child.type === 'text' || child.type === 'code_inline') text.push(child.content);
          if (child.type === 'image') fail('Use the managed image fields for image dimensions and alt text.');
          if (child.type === 'link_open' && !/^(https:\/\/|\/(?!\/)|#)/.test(child.attrGet('href'))) fail('Use HTTPS or a site-relative URL.');
        }
      }
      if (token.type !== 'heading_open') continue;
      const level = Number(token.tag.slice(1));
      if (level < 2 || level > 3 || level > previousLevel + 1) fail('Use H2 followed by optional H3 headings.');
      previousLevel = level;
      const label = tokens[i + 1].content;
      const id = headingId(label);
      if (!id || seen.has(id)) fail('Duplicate or empty heading ID: ' + label);
      seen.add(id);
      token.attrSet('id', id);
      if (level === 2) headings.push({ id, label });
    }
    if (!headings.length || tokens[0]?.type !== 'paragraph_open') fail('Open with an answer paragraph and add H2 sections.');
    const html = md.renderer.render(tokens, md.options, {});
    const wordCount = words([...text, ...post.faqs.flatMap(({ question, answer }) => [question, answer])].join(' '));
    const { faqs, sources, ...summary } = post;
    posts.push({ ...summary, wordCount });
    const details = { html, headings, faqs, sources };
    await writeFile(new URL(post.slug + '.json', detailOutput), JSON.stringify(details) + '\n', 'utf8');
    await writeFile(new URL(post.slug + '.js', detailOutput), 'export default ' + JSON.stringify(details) + ';\n', 'utf8');
  }
  await writeFile(output, JSON.stringify(posts) + '\n', 'utf8');
  const loaders = posts.map(({ slug }) =>
    `  '${slug}': () => import('./articles/${slug}.js'),`);
  await writeFile(new URL('./details.js', output), ['export default {', ...loaders, '};', ''].join('\n'), 'utf8');
  console.log('Compiled ' + posts.length + ' published travel guides.');
  return fileURLToPath(output);
}

await compileBlog();
