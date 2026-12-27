import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const skillsRoot = path.resolve(process.argv[2] ?? path.join(root, 'skills'));
const expected = [
  'ask', 'backend-notes', 'code-review', 'codebase-design', 'diagnosing-bugs',
  'domain-modeling', 'figma-mcp', 'git-commits', 'grilling', 'handoff',
  'implement', 'package-updates', 'ponytail', 'prototype', 'research', 'retro',
  'to-spec', 'wayfinder', 'writing-for-agents', 'writing-plans',
].map(name => `dk-${name}`).sort();
const actual = (await readdir(skillsRoot)).filter(name => name.startsWith('dk-')).sort();
assert.deepEqual(actual, expected, 'Expected the complete set of 20 DK skills');

async function filesIn(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await filesIn(file));
    else if (entry.isFile()) files.push(file);
  }
  return files;
}

function headingId(heading) {
  return heading.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');
}

let links = 0;
const markdown = [];
for (const name of expected) {
  const file = path.join(skillsRoot, name, 'SKILL.md');
  const text = await readFile(file, 'utf8');
  assert(text.startsWith('---\n'), `Missing frontmatter: ${name}`);
  const frontmatter = text.split('---\n')[1];
  assert(frontmatter.includes(`name: ${name}\n`), `Name mismatch: ${name}`);
  assert(/^description: .+/m.test(frontmatter), `Missing description: ${name}`);
  markdown.push(...(await filesIn(path.dirname(file))).filter(file => file.endsWith('.md')));
}
if (!process.argv[2]) markdown.push(path.join(root, 'README.md'));

for (const file of markdown) {
  const text = await readFile(file, 'utf8');
  assert(!/\/Users\/[^/\s]+|\/home\/[^/\s]+/.test(text), `Personal path: ${file}`);
  assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text), `Private key: ${file}`);
  assert(!/\b(?:github_pat_|ghp_)[A-Za-z0-9_]{20,}/.test(text), `GitHub token: ${file}`);
  for (const match of text.matchAll(/\[[^\]]+\]\(([^\s)]+)\)/g)) {
    const link = match[1];
    if (/^[a-z][a-z0-9+.-]*:/i.test(link) || link.startsWith('//')) continue;
    const [location, anchor] = decodeURIComponent(link).split('#');
    const target = location ? path.resolve(path.dirname(file), location) : file;
    const allowedRoot = process.argv[2] ? skillsRoot : root;
    const relative = path.relative(allowedRoot, target);
    assert(!relative.startsWith('..') && !path.isAbsolute(relative), `Link escapes pack: ${file}: ${link}`);
    assert((await stat(target)).isFile(), `Missing target: ${file}: ${link}`);
    if (anchor && target.endsWith('.md')) {
      const headings = [...(await readFile(target, 'utf8')).matchAll(/^#{1,6}\s+(.+)$/gm)];
      assert(headings.some(heading => headingId(heading[1]) === anchor), `Missing anchor: ${file}: ${link}`);
    }
    links++;
  }
}

for (const relative of [
  'dk-ask/shared/workflow.md', 'dk-ask/SOURCES.md',
  'dk-ask/licenses/dk-skills.txt',
  'dk-ask/licenses/matt-pocock.txt', 'dk-ask/licenses/superpowers.txt',
  'dk-backend-notes/agents/openai.yaml',
  'dk-package-updates/references/javascript-compatibility.md',
]) {
  assert((await stat(path.join(skillsRoot, relative))).isFile(), `Missing resource: ${relative}`);
}
assert.equal(
  await readFile(path.join(skillsRoot, 'dk-ask/licenses/dk-skills.txt'), 'utf8'),
  await readFile(path.join(root, 'LICENSE'), 'utf8'),
  'The installed pack must include its own MIT notice',
);
console.log(`OK: 20 skills, metadata, ${links} local links/anchors, shared resources and privacy checks`);
