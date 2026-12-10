import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { root } from './catalog.mjs';

const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
let commit = '', dirty = true;
try { commit = git(['rev-parse', 'HEAD']); dirty = git(['status', '--porcelain']).length > 0; } catch { /* An uncommitted scaffold is a local preview. */ }
const catalog = JSON.parse(readFileSync(`${root}/docs/catalog.json`, 'utf8'));
const release = { commit, dirty, contentRevision: catalog.contentRevision, libraryVersion: catalog.libraryVersion, repository: catalog.repository };
for (const target of ['docs/.vitepress/release.json', 'docs/public/release.json']) writeFileSync(`${root}/${target}`, JSON.stringify(release, null, 2) + '\n');
copyFileSync(`${root}/docs/catalog.json`, `${root}/docs/public/catalog.json`);
copyFileSync(`${root}/skills/design-system-extractor/SKILL.md`, `${root}/docs/public/extractor.md`);
for (const skill of catalog.importSkills) copyFileSync(`${root}/${skill.path}`, `${root}/docs/public${skill.download}`);
copyFileSync(`${root}/docs/guides/agent-setup.md`, `${root}/docs/public/agent-setup.md`);
console.log(`Prepared ${dirty ? 'local, uncommitted preview' : commit}.`);
