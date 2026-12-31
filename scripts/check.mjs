import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';

function markdown(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
    if (['node_modules', '.git', 'dist', 'coverage'].includes(entry.name)) return [];
    const path = resolve(folder, entry.name);
    if (entry.isDirectory()) return markdown(path);
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

const root = process.cwd();
const files = markdown(root);
let count = 0;
for (const file of files) {
  const source = readFileSync(file, 'utf8');
  for (const [, link] of source.matchAll(/\]\(([^\s)]+)\)/g)) {
    if (link.startsWith('https://')) continue;
    const [path, anchor] = link.split('#');
    const target = path ? resolve(dirname(file), path) : file;
    assert.ok(!relative(root, target).split(sep).includes('..'), link);
    const isFile = statSync(target).isFile();
    if (anchor) {
      assert.ok(isFile, link);
      const headings = readFileSync(target, 'utf8').split('\n')
        .filter(line => /^#+ /.test(line))
        .map(line => line.replace(/^#+ /, '').toLowerCase().replaceAll(' ', '-'));
      assert.ok(headings.includes(anchor), 'Missing heading at ' + link);
    }
    count++;
  }
}
const requirements = readFileSync('docs/requirements.md', 'utf8');
const ids = [...requirements.matchAll(/^\| (R\d\d) /gm)].map(match => match[1]);
assert.deepEqual(ids, Array.from({length: 22}, (_, i) => 'R' + String(i + 1).padStart(2, '0')));
console.log(`Verified ${count} relative links across ${files.length} documents and ${ids.length} requirement IDs.`);
