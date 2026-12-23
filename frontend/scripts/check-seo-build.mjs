import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const checks = [
  ['index.html', 'https://makeyoukashitrip.com/'],
  ['guide/index.html', 'https://makeyoukashitrip.com/guide'],
  ['packages/index.html', 'https://makeyoukashitrip.com/packages'],
  ['blog/index.html', 'https://makeyoukashitrip.com/blog'],
];

for (const [relativePath, canonical] of checks) {
  const html = await readFile(path.join(projectDir, 'dist', relativePath), 'utf8');
  const titles = html.match(/<title\b[^>]*>[^<]+<\/title>/g) ?? [];
  const descriptions = html.match(/<meta\b(?=[^>]*\bname="description")(?=[^>]*\bcontent="[^"]+")[^>]*>/g) ?? [];
  const canonicals = html.match(/<link\b(?=[^>]*\brel="canonical")(?=[^>]*\bhref="[^"]+")[^>]*>/g) ?? [];
  if (titles.length !== 1 || descriptions.length !== 1 || canonicals.length !== 1 || !canonicals[0].includes(`href="${canonical}"`)) {
    throw new Error(`${relativePath}: expected one title, description, and canonical URL (${canonical}).`);
  }
  console.log(`SEO metadata passed: ${relativePath}`);
}
