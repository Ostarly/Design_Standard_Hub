import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { buildCatalog, serialize, root } from '../scripts/catalog.mjs';
import { isAccessChallenge, fetchAuthorized, probe } from '../scripts/probe-access.mjs';

function fixture(t) {
  const dir = mkdtempSync(resolve(tmpdir(), 'design-hub-test-'));
  t.after(() => rmSync(dir, { recursive: true }));
  for (const path of ['docs/standard', 'docs/modules', 'docs/templates', 'docs/guides', 'docs/public/references', 'skills', 'hub.config.json']) {
    mkdirSync(resolve(dir, path, '..'), { recursive: true });
    cpSync(resolve(root, path), resolve(dir, path), { recursive: true });
  }
  return dir;
}
const variant = 'docs/modules/chat/variant-a/index.md';
function edit(dir, path, from, to) {
  const target = resolve(dir, path); writeFileSync(target, readFileSync(target, 'utf8').replace(from, to));
}

test('catalog is deterministic, committed representation matches, images have hashes', () => {
  const a = buildCatalog();
  assert.equal(serialize(a), serialize(buildCatalog()));
  assert.equal(serialize(a), readFileSync(resolve(root, 'docs/catalog.json'), 'utf8'));
  assert.ok(a.modules.length > 0 && a.variants.length > 0);
  assert.ok(a.variants.every(v => v.preview.sha256.length === 64 && a.modules.some(m => m.id === v.module)));
});
test('source edits change content revision and generated index', t => {
  const dir = fixture(t), before = buildCatalog(dir);
  edit(dir, variant, '经典气泡', '气泡结构候选');
  const after = buildCatalog(dir);
  assert.notEqual(before.contentRevision, after.contentRevision);
  assert.notEqual(serialize(before), serialize(after));
});
test('missing images, external paths and active SVG are rejected', t => {
  const dir = fixture(t);
  edit(dir, variant, 'preview: /references/chat-variant-a/preview.svg', 'preview: /references/chat-variant-a/missing.png');
  assert.throws(() => buildCatalog(dir), /Missing\/unsafe preview/);
  edit(dir, variant, 'preview: /references/chat-variant-a/missing.png', 'preview: https://public.example/private.png');
  assert.throws(() => buildCatalog(dir), /local reference/);
  edit(dir, variant, 'preview: https://public.example/private.png', 'preview: /references/chat-variant-a/preview.svg');
  edit(dir, 'docs/public/references/chat-variant-a/preview.svg', '</svg>', '<script>alert(1)</script></svg>');
  assert.throws(() => buildCatalog(dir), /Active or remote SVG/);
});
test('draft cannot become published without real review fields and non-example status', t => {
  const dir = fixture(t);
  edit(dir, variant, 'status: draft', 'status: published');
  assert.throws(() => buildCatalog(dir), /real designer approval/);
  edit(dir, variant, 'example: true', 'example: false');
  assert.throws(() => buildCatalog(dir), /real designer approval/);
});
test('directory, mode and required-section drift fails validation', t => {
  const dir = fixture(t);
  edit(dir, variant, 'module: chat', 'module: other');
  assert.throws(() => buildCatalog(dir), /path mismatch/);
  edit(dir, variant, 'module: other', 'module: chat');
  edit(dir, variant, '[Enforce, Inherit, Adaptive]', '[Enforce, Inherit]');
  assert.throws(() => buildCatalog(dir), /Enforce\/Inherit\/Adaptive/);
  edit(dir, variant, '[Enforce, Inherit]', '[Enforce, Inherit, Adaptive]');
  edit(dir, variant, '## Business Preservation', '## Missing section');
  assert.throws(() => buildCatalog(dir), /Missing section/);
});
test('Onboarding A/B/C only resolve same-letter login, name and photo variants', () => {
  const { variants } = buildCatalog();
  for (const letter of ['a', 'b', 'c']) {
    const parent = variants.find(v => v.id === `onboarding-variant-${letter}`);
    assert.deepEqual(parent.childVariants, ['login', 'name', 'photo'].map(step => `onboarding-${step}-variant-${letter}`));
    for (const id of parent.childVariants) {
      assert.equal(variants.find(v => v.id === id).parentVariant, parent.id);
    }
  }
});
test('a missing same-letter submodule fails validation instead of substituting another variant', t => {
  const dir = fixture(t);
  rmSync(resolve(dir, 'docs/modules/onboarding/photo/variant-b/index.md'));
  assert.throws(() => buildCatalog(dir), /Missing child variant onboarding-photo-variant-b/);
});
test('a flow cannot be published while a linked submodule is still draft', t => {
  const dir = fixture(t);
  const path = 'docs/modules/onboarding/variant-a/index.md';
  edit(dir, path, 'status: draft\nexample: true', 'status: published\nexample: false\nreview:\n  by: Test reviewer\n  date: "2026-12-04"\n  evidence: Test fixture');
  assert.throws(() => buildCatalog(dir), /Published parent onboarding-variant-a requires published child/);
});
test('only a real Access-team login redirect counts as protection', () => {
  const response = (status, location) => new Response(null, { status, headers: location ? { location } : {} });
  assert.equal(isAccessChallenge(response(302, 'https://team.cloudflareaccess.com/cdn-cgi/access/login/site'), 'team'), true);
  for (const r of [response(200), response(403), response(404), response(302, 'https://evil.example/login'), response(302, 'https://team.cloudflareaccess.com.evil.example/cdn-cgi/access/login/site'), response(302, 'https://other.cloudflareaccess.com/cdn-cgi/access/login/site')]) assert.equal(isAccessChallenge(r, 'team'), false);
});
test('access gate cannot pass without an authorized session', async () => {
  await assert.rejects(() => probe(['https://example.workers.dev'], 'team', ''), /anonymous-only test cannot pass/);
});
test('authorized canonical redirects work without forwarding cookies to other origins', async t => {
  const original = globalThis.fetch, visited = [];
  t.after(() => { globalThis.fetch = original; });
  globalThis.fetch = async url => {
    visited.push(String(url));
    return String(url).endsWith('.html') ? new Response(null, { status: 308, headers: { location: '/guide' } }) : new Response('expected content');
  };
  assert.equal(await (await fetchAuthorized('https://example.workers.dev/guide.html', 'canary')).text(), 'expected content');
  assert.equal(visited.length, 2);
  globalThis.fetch = async () => new Response(null, { status: 302, headers: { location: 'https://other.example/' } });
  await assert.rejects(() => fetchAuthorized('https://example.workers.dev/guide', 'canary'), /different origin/);
});
