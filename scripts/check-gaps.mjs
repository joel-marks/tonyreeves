/**
 * Launch gate: lists everything Tony still has to supply, and fails if there is
 * any. A gap is text in [square brackets] that is not a link, or an empty
 * contact form key. It runs in the workflow, not in `npm run build`, so an
 * unfinished site can be previewed but not deployed.
 */
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const gaps = globSync('src/content/**/*.mdx', { cwd: root })
  .sort()
  .flatMap((file) =>
    readFileSync(root + file, 'utf8')
      .split('\n')
      .flatMap((line, i) => [...line.matchAll(/\[[^\]]+\](?!\()/g)].map(([text]) => `${file}:${i + 1}  ${text}`)),
  );
if (/key: ''/.test(readFileSync(`${root}src/data/site.ts`, 'utf8'))) gaps.push('src/data/site.ts  contact form key');

if (gaps.length) {
  console.error(`${gaps.length} gap(s) to fill before launch:\n${gaps.join('\n')}`);
  process.exit(1);
}
console.log('No gaps.');
