import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { root, files, hash } from './catalog.mjs';

const dist = `${root}/docs/.vitepress/dist`;
const catalog = JSON.parse(readFileSync(`${dist}/catalog.json`, 'utf8'));
assert.equal(readFileSync(`${dist}/catalog.json`, 'utf8'), readFileSync(`${root}/docs/catalog.json`, 'utf8'));
assert.equal(JSON.parse(readFileSync(`${dist}/release.json`)).contentRevision, catalog.contentRevision);
for (const resource of [catalog.agentWorkflow, ...catalog.agentWorkflow.routes]) {
  assert.equal(hash(readFileSync(`${root}/${resource.path}`)), resource.sha256, `Agent workflow hash differs: ${resource.path}`);
}
assert.equal(readFileSync(`${dist}/extractor.md`, 'utf8'), readFileSync(`${root}/skills/design-system-extractor/SKILL.md`, 'utf8'), 'Downloaded Skill differs from the maintained source');
for (const skill of catalog.importSkills) {
  const bytes = readFileSync(`${dist}${skill.download}`);
  assert.equal(bytes.toString('utf8'), readFileSync(`${root}/${skill.path}`, 'utf8'), `Downloaded Skill differs: ${skill.id}`);
  assert.equal(hash(bytes), skill.sha256, `Skill hash differs: ${skill.id}`);
  assert.ok(readFileSync(`${dist}${skill.url}.html`, 'utf8').includes(skill.name), `Missing import Skill page: ${skill.id}`);
}
assert.equal(readFileSync(`${dist}/agent-setup.md`, 'utf8'), readFileSync(`${root}/docs/guides/agent-setup.md`, 'utf8'), 'Agent setup link differs from maintained instructions');
assert.match(readFileSync(`${dist}/_headers`, 'utf8'), /^\/\*\.md\n[ \t]+Content-Type: text\/plain; charset=utf-8$/m, 'Raw Markdown needs explicit UTF-8 for browser display');
for (const standard of catalog.designStandards) assert.ok(readFileSync(`${dist}${standard.url}index.html`, 'utf8').includes(standard.name), `Missing design standard: ${standard.id}`);
for (const v of catalog.variants) {
  assert.equal(hash(readFileSync(`${dist}${v.preview.url}`)), v.preview.sha256);
  const html = readFileSync(`${dist}${v.url}index.html`, 'utf8');
  assert.ok(html.includes(v.id) && html.includes(`Variant ${v.variant}`), `Missing rendered variant: ${v.id}`);
  assert.ok(html.includes(v.code), `Missing rendered standard code: ${v.id}`);
}
const assets = files(dist);
assert.ok(assets.length <= 20000, 'Workers Free asset count exceeded');
for (const asset of assets) {
  const bytes = readFileSync(asset);
  assert.ok(bytes.length <= 25 * 1024 * 1024, `Workers file limit: ${asset}`);
  assert.ok(!asset.endsWith('.map'), 'Do not publish source maps');
  if (asset.endsWith('.html')) {
    assert.doesNotMatch(bytes.toString(), /<a\b[^>]*\bhref\s*=\s*["'](?:https?:)?\/\/(?:[\w-]+\.)*(?:github\.com|githubusercontent\.com)(?=[/:?#"'])/i, `GitHub navigation on ${asset}`);
  }
}
console.log(`Built ${catalog.variants.length} variants / ${assets.length} assets; catalog, pages, image hashes and release agree.`);
