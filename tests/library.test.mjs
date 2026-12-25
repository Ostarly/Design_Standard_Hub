import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { buildCatalog, serialize, root, designSections, hash } from '../scripts/catalog.mjs';
import { isAccessChallenge, fetchAuthorized, probe } from '../scripts/probe-access.mjs';

function fixture(t) {
  const dir = mkdtempSync(resolve(tmpdir(), 'design-hub-test-'));
  t.after(() => rmSync(dir, { recursive: true }));
  for (const path of ['docs/designs', 'docs/modules', 'docs/templates', 'docs/guides', 'docs/public/references', 'skills', 'hub.config.json']) {
    mkdirSync(resolve(dir, path, '..'), { recursive: true });
    cpSync(resolve(root, path), resolve(dir, path), { recursive: true });
  }
  return dir;
}
const variant = 'docs/modules/onboarding/login/variant-a/index.md';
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
test('share origin rejects local, non-HTTPS and non-origin addresses', t => {
  for (const value of ['http://example.com', 'https://localhost', 'https://127.0.0.1', 'https://example.com/path', 'https://example.com/']) {
    const dir = fixture(t);
    const path = resolve(dir, 'hub.config.json');
    const config = JSON.parse(readFileSync(path, 'utf8'));
    config.publicOrigin = value;
    writeFileSync(path, JSON.stringify(config));
    assert.throws(() => buildCatalog(dir), /publicOrigin/);
  }
});
test('source edits change content revision and generated index', t => {
  const dir = fixture(t), before = buildCatalog(dir);
  edit(dir, variant, '欢迎与认证', '欢迎与认证候选');
  const after = buildCatalog(dir);
  assert.notEqual(before.contentRevision, after.contentRevision);
  assert.notEqual(serialize(before), serialize(after));
});
test('Agent workflow discovery pins routing and instructions to content hashes', t => {
  const dir = fixture(t), before = buildCatalog(dir);
  assert.deepEqual(before.agentWorkflow.routes.map(r => r.id), ['import', 'apply', 'lookup']);
  for (const resource of [before.agentWorkflow, ...before.agentWorkflow.routes]) {
    assert.equal(resource.sha256, hash(readFileSync(resolve(dir, resource.path))));
  }
  const path = resolve(dir, before.agentWorkflow.path);
  writeFileSync(path, readFileSync(path, 'utf8') + '\n补充路由说明。\n');
  const after = buildCatalog(dir);
  assert.notEqual(before.agentWorkflow.sha256, after.agentWorkflow.sha256);
  assert.notEqual(before.contentRevision, after.contentRevision);
  const apply = after.agentWorkflow.routes.find(r => r.id === 'apply');
  writeFileSync(resolve(dir, apply.path), '');
  assert.throws(() => buildCatalog(dir), /Empty Agent workflow/);
});
test('MCP import Skill discovery resolves complete resources and tracks Skill and shared-rule revisions', t => {
  const dir = fixture(t), before = buildCatalog(dir);
  assert.deepEqual(before.importSkills.map(skill => skill.id), ['import-design-standard', 'import-module-variant']);
  for (const skill of before.importSkills) {
    for (const path of [skill.path, skill.sharedRules, skill.template]) assert.ok(readFileSync(resolve(dir, path)).length > 0);
    assert.equal(hash(readFileSync(resolve(dir, skill.path))), skill.sha256);
    assert.equal(skill.download, `/${skill.id}.md`);
    assert.ok(readFileSync(resolve(dir, `docs${skill.url}.md`), 'utf8').includes(skill.path));
  }
  const skill = before.importSkills[0];
  writeFileSync(resolve(dir, skill.path), readFileSync(resolve(dir, skill.path), 'utf8') + '\n修订证据说明。\n');
  const after = buildCatalog(dir);
  assert.notEqual(before.contentRevision, after.contentRevision);
  assert.notEqual(skill.sha256, after.importSkills[0].sha256);
  writeFileSync(resolve(dir, skill.sharedRules), readFileSync(resolve(dir, skill.sharedRules), 'utf8') + '\n修订共同规则。\n');
  assert.notEqual(after.contentRevision, buildCatalog(dir).contentRevision);
});
test('import Skill discovery rejects broken Skill identity and missing descriptions', t => {
  for (const [from, to] of [
    ['name: import-design-standard', 'name: another-skill'],
    [/description: .+/, 'description:']
  ]) {
    const dir = fixture(t);
    edit(dir, 'skills/import-design-standard/SKILL.md', from, to);
    assert.throws(() => buildCatalog(dir), /Invalid import Skill/);
  }
});
test('missing images, external paths and active SVG are rejected', t => {
  const dir = fixture(t);
  edit(dir, variant, 'preview: /references/onboarding-login-variant-a/reference.png', 'preview: /references/missing.png');
  assert.throws(() => buildCatalog(dir), /Missing\/unsafe preview/);
  edit(dir, variant, 'preview: /references/missing.png', 'preview: https://public.example/private.png');
  assert.throws(() => buildCatalog(dir), /local reference/);
  edit(dir, variant, 'preview: https://public.example/private.png', 'preview: /references/test.svg');
  writeFileSync(resolve(dir, 'docs/public/references/test.svg'), '<svg><script>alert(1)</script></svg>');
  assert.throws(() => buildCatalog(dir), /Active or remote SVG/);
});
test('draft cannot become published without real review fields and non-example status', t => {
  const dir = fixture(t);
  edit(dir, variant, 'status: draft', 'status: published');
  assert.throws(() => buildCatalog(dir), /real designer approval/);
  edit(dir, variant, 'example: false', 'example: true');
  assert.throws(() => buildCatalog(dir), /real designer approval/);
});
test('directory, mode and required-section drift fails validation', t => {
  const dir = fixture(t);
  edit(dir, variant, 'module: onboarding-login', 'module: other');
  assert.throws(() => buildCatalog(dir), /path mismatch/);
  edit(dir, variant, 'module: other', 'module: onboarding-login');
  edit(dir, variant, '[Enforce, Inherit, Adaptive]', '[Enforce, Inherit]');
  assert.throws(() => buildCatalog(dir), /Enforce\/Inherit\/Adaptive/);
  edit(dir, variant, '[Enforce, Inherit]', '[Enforce, Inherit, Adaptive]');
  edit(dir, variant, '## Business Preservation', '## Missing section');
  assert.throws(() => buildCatalog(dir), /Missing section/);
});
test('Chinese section names and existing English section names are both supported', t => {
  const dir = fixture(t);
  assert.doesNotThrow(() => buildCatalog(dir));
  for (const [chinese, english] of [['固定规则', 'Enforce'], ['视觉与业务来源', 'Inherit'], ['随屏幕调整', 'Adaptive']]) {
    edit(dir, variant, `## ${chinese}\n`, `## ${english}\n`);
  }
  assert.doesNotThrow(() => buildCatalog(dir));
  edit(dir, variant, '## Enforce\n', '## Missing rules\n');
  assert.throws(() => buildCatalog(dir), /Missing section Enforce/);
});
test('design standards index all nine parameter sections independently of variants', t => {
  const dir = fixture(t);
  assert.deepEqual(buildCatalog(dir).designStandards.map(standard => standard.id), ['buzzme', 'dora', 'flicker', 'leno', 'romi']);
  const flicker = readFileSync(resolve(root, 'docs/designs/flicker/index.md'), 'utf8');
  assert.match(flicker, /status: draft/);
  assert.match(flicker, /#FF7039/);
  assert.match(flicker, /Pontano Sans/);
  assert.match(flicker, /水平边距存在两组数据/);
  assert.match(flicker, /断点表/);
  assert.equal(buildCatalog(dir).designStandards.find(standard => standard.id === 'flicker').preview.sha256, 'b2cb49bf1afa99d95531fb12bdb7b3ad3b463a491a6e3a95904f72e01556e328');
  const dora = readFileSync(resolve(root, 'docs/designs/dora/index.md'), 'utf8');
  assert.match(dora, /status: draft/);
  assert.match(dora, /#8B5AFF/);
  assert.match(dora, /Poppins/);
  assert.match(dora, /没有提供应用层的栅格/);
  assert.equal(buildCatalog(dir).designStandards.find(standard => standard.id === 'dora').preview.sha256, '248c88d161d1d7603c0dd27831525318a59aae942c968144be4af0996b0dd04f');
  const buzzme = readFileSync(resolve(root, 'docs/designs/buzzme/index.md'), 'utf8');
  assert.match(buzzme, /status: draft/);
  assert.match(buzzme, /#007AFF/);
  assert.match(buzzme, /SF Pro/);
  assert.match(buzzme, /Warm faces\. Blue talk\./);
  assert.match(buzzme, /19 screens/);
  assert.equal(buildCatalog(dir).designStandards.find(standard => standard.id === 'buzzme').preview.sha256, '2d7976ec38cface83b7f8920044b709de7911e07e077ec93f47391c09d181b83');
  const leno = readFileSync(resolve(root, 'docs/designs/leno/index.md'), 'utf8');
  assert.match(leno, /status: draft/);
  assert.match(leno, /#C3FE2A/);
  assert.match(leno, /Poppins/);
  assert.match(leno, /Dark social discovery/);
  assert.match(leno, /该 Section 没有应用画面/);
  assert.equal(buildCatalog(dir).designStandards.find(standard => standard.id === 'leno').preview.sha256, 'c182b8d3edc6d91fbf0984202e33fa6eaf994945cb2b4933b9609b8a338301ee');
  const path = 'docs/designs/test-language/index.md';
  mkdirSync(resolve(dir, 'docs/designs/test-language'), { recursive: true });
  writeFileSync(resolve(dir, path), `---\nkind: design-standard\nid: test-language\nname: Test language\nsummary: Fixture only\nsource: Test fixture\nversion: 0.1.0\nstatus: draft\npreview: /references/access-canary.png\n---\n# Test language\n\n${[...designSections, '来源与待确认'].map(section => `## ${section}\n待确认\n`).join('\n')}`);
  const a = buildCatalog(dir);
  assert.equal(a.schemaVersion, 2);
  const added = a.designStandards.find(standard => standard.id === 'test-language');
  assert.equal(added.url, '/designs/test-language/');
  assert.equal(added.path, path);
  assert.equal(added.preview.path, 'docs/public/references/access-canary.png');
  assert.equal(added.preview.sha256.length, 64);
  assert.equal(a.designStandards.find(standard => standard.id === 'flicker').name, 'Flicker');
  assert.deepEqual(a.variants.map(v => v.code), ['CP1-A', 'CP1-B', 'CP2-A', 'F1-A', 'F2-A', 'F3-A', 'F4-A', 'F5-A', 'F6-A', 'F7-A', 'M2-A', 'M2-B', 'M3-A', 'M4-A', 'M5-A', 'M5-B', 'M1-A', 'M1-B', 'O1-A', 'O1-B', 'O2-A', 'O3-A', 'L3-A', 'L3-B', 'L3-C', 'P1-A', 'P2-A', 'P3-A', 'P4-A', 'P5-A', 'P6-A']);
  edit(dir, path, 'preview: /references/access-canary.png', 'preview: /references/missing.png');
  assert.throws(() => buildCatalog(dir), /Missing\/unsafe design preview/);
  edit(dir, path, 'preview: /references/missing.png', 'preview: /references/access-canary.png');
  edit(dir, path, '## 色彩调色板与角色', '## Unknown');
  assert.throws(() => buildCatalog(dir), /Missing design section 色彩/);
  edit(dir, path, '## Unknown', '## 色彩调色板与角色');
  edit(dir, path, 'status: draft', 'status: published');
  assert.throws(() => buildCatalog(dir), /real designer approval/);
});
test('ROMI imports the v2.0 evidence board as a draft with its source caveats', () => {
  const { designStandards } = buildCatalog();
  const romi = designStandards.find(standard => standard.id === 'romi');
  assert.deepEqual({ name: romi.name, version: romi.version, status: romi.status }, { name: 'ROMI', version: '2.0.0', status: 'draft' });
  assert.match(romi.source, /13251:15/);
  const content = readFileSync(resolve(root, 'docs/designs/romi/index.md'), 'utf8');
  for (const marker of ['无独立设计审核记录', '#8CE7FF', 'Neue Reman Gt', 'Euclid Circular A', 'Color/Basic/Accent Color', '#DBFC3B', '没有响应式规范']) assert.ok(content.includes(marker), marker);
});
test('imported onboarding references are catalogued without a fabricated parent flow', () => {
  const { variants } = buildCatalog();
  const onboarding = variants.filter(item => item.module.startsWith('onboarding-'));
  assert.deepEqual(onboarding.map(item => item.id), ['onboarding-login-variant-a', 'onboarding-login-variant-b', 'onboarding-name-variant-a', 'onboarding-photo-variant-a']);
  assert.ok(onboarding.every(item => !item.example && item.status === 'draft' && item.parentVariant === null));
});
test('Feed页面 exposes seven numbered second-level pages with one labelled variant each', () => {
  const { modules, variants } = buildCatalog();
  const top = modules.find(m => m.id === 'feed');
  assert.deepEqual({ code: top.code, name: top.name, parent: top.parent }, { code: 'F', name: 'Feed页面', parent: null });
  const children = modules.filter(m => m.parent === 'feed').sort((a, b) => a.code.localeCompare(b.code));
  assert.deepEqual(children.map(m => [m.code, m.name, m.id, m.url]), [
    ['F1', 'Feed-1', 'feed-feed-1', '/modules/feed/feed-1/'],
    ['F2', 'Feed-2', 'feed-feed-2', '/modules/feed/feed-2/'],
    ['F3', 'Feed-3', 'feed-feed-3', '/modules/feed/feed-3/'],
    ['F4', 'Feed-4', 'feed-feed-4', '/modules/feed/feed-4/'],
    ['F5', 'Feed-5', 'feed-feed-5', '/modules/feed/feed-5/'],
    ['F6', 'Feed-6', 'feed-feed-6', '/modules/feed/feed-6/'],
    ['F7', 'Feed-7', 'feed-feed-7', '/modules/feed/feed-7/']
  ]);
  const feedVariants = variants.filter(v => children.some(m => m.id === v.module)).sort((a, b) => a.code.localeCompare(b.code));
  assert.deepEqual(feedVariants.map(v => [v.code, v.name, v.id]), [
    ['F1-A', 'Feed-1 · Notes', 'feed-feed-1-variant-a'],
    ['F2-A', 'Feed-2 · Perspectives', 'feed-feed-2-variant-a'],
    ['F3-A', 'Feed-3 · Feed 动态', 'feed-feed-3-variant-a'],
    ['F4-A', 'Feed-4 · Me', 'feed-feed-4-variant-a'],
    ['F5-A', 'Feed-5 · feeds', 'feed-feed-5-variant-a'],
    ['F6-A', 'Feed-6 · Feed result', 'feed-feed-6-variant-a'],
    ['F7-A', 'Feed-7 · Feed · Done', 'feed-feed-7-variant-a']
  ]);
  assert.ok(children.every(m => variants.filter(v => v.module === m.id).length === 1));
  assert.ok(feedVariants.every(v => v.variant === 'A' && v.status === 'draft' && !v.example && v.parentVariant === null && v.childVariants.length === 0));
  assert.ok(feedVariants.every(v => v.preview.path.endsWith('/reference.webp')));
});
test('Profile页面 exposes six numbered second-level pages with one labelled variant each', () => {
  const { modules, variants } = buildCatalog();
  const top = modules.find(m => m.id === 'profile');
  assert.deepEqual({ code: top.code, name: top.name, parent: top.parent }, { code: 'P', name: 'Profile页面', parent: null });
  const children = modules.filter(m => m.parent === 'profile').sort((a, b) => a.code.localeCompare(b.code));
  assert.deepEqual(children.map(m => [m.code, m.name, m.id, m.url]), [
    ['P1', 'profile-1', 'profile-profile-1', '/modules/profile/profile-1/'],
    ['P2', 'profile-2', 'profile-profile-2', '/modules/profile/profile-2/'],
    ['P3', 'profile-3', 'profile-profile-3', '/modules/profile/profile-3/'],
    ['P4', 'profile-4', 'profile-profile-4', '/modules/profile/profile-4/'],
    ['P5', 'profile-5', 'profile-profile-5', '/modules/profile/profile-5/'],
    ['P6', 'profile-6', 'profile-profile-6', '/modules/profile/profile-6/']
  ]);
  const profileVariants = variants.filter(v => children.some(m => m.id === v.module)).sort((a, b) => a.code.localeCompare(b.code));
  assert.deepEqual(profileVariants.map(v => [v.code, v.name, v.id]), [
    ['P1-A', 'profile-1 · xuanyu/Me', 'profile-profile-1-variant-a'],
    ['P2-A', 'profile-2 · Me · 个人中心', 'profile-profile-2-variant-a'],
    ['P3-A', 'profile-3 · 我的', 'profile-profile-3-variant-a'],
    ['P4-A', 'profile-4 · 我的-未签到', 'profile-profile-4-variant-a'],
    ['P5-A', 'profile-5 · Me', 'profile-profile-5-variant-a'],
    ['P6-A', 'profile-6 · 34 · Me 个人中心', 'profile-profile-6-variant-a']
  ]);
  assert.ok(children.every(m => variants.filter(v => v.module === m.id).length === 1));
  assert.ok(profileVariants.every(v => v.variant === 'A' && v.status === 'draft' && !v.example && v.parentVariant === null && v.childVariants.length === 0));
  assert.ok(profileVariants.every(v => v.preview.path.endsWith('/reference.webp')));
});
test('L3 setting states are one new top-level module and one submodule, ordered after onboarding', () => {
  const { modules, variants } = buildCatalog();
  const top = modules.find(m => m.id === 'open-red-l3');
  assert.deepEqual({ code: top.code, name: top.name, parent: top.parent }, { code: 'L', name: 'L3开红界面', parent: null });
  const sub = modules.find(m => m.id === 'open-red-l3-settings');
  assert.deepEqual({ code: sub.code, name: sub.name, parent: sub.parent }, { code: 'L3', name: '设置', parent: 'open-red-l3' });
  assert.deepEqual(modules.filter(m => m.parent === null).map(m => m.code), ['CP', 'F', 'M', 'O', 'L', 'P']);
  const states = variants.filter(v => v.module === 'open-red-l3-settings');
  assert.deepEqual(states.map(v => [v.code, v.variant, v.name]), [
    ['L3-A', 'A', 'People · 性别与可见项'],
    ['L3-B', 'B', 'Perspectives · L3 卡片预览'],
    ['L3-C', 'C', 'Discovery · L3 动态预览']
  ]);
  assert.ok(states.every(v => v.status === 'draft' && !v.example && v.parentVariant === null && v.childVariants.length === 0));
});
test('standard codes resolve uniquely and stay stable across names, versions and new variants', t => {
  const { variants } = buildCatalog();
  assert.deepEqual(variants.map(v => [v.code, v.id]), [
    ['CP1-A', 'coin-purchase-recharge-variant-a'],
    ['CP1-B', 'coin-purchase-recharge-variant-b'],
    ['CP2-A', 'coin-purchase-retention-variant-a'],
    ['F1-A', 'feed-feed-1-variant-a'], ['F2-A', 'feed-feed-2-variant-a'], ['F3-A', 'feed-feed-3-variant-a'],
    ['F4-A', 'feed-feed-4-variant-a'], ['F5-A', 'feed-feed-5-variant-a'], ['F6-A', 'feed-feed-6-variant-a'], ['F7-A', 'feed-feed-7-variant-a'],
    ['M2-A', 'membership-active-variant-a'], ['M2-B', 'membership-active-variant-b'],
    ['M3-A', 'membership-benefits-variant-a'],
    ['M4-A', 'membership-daily-variant-a'],
    ['M5-A', 'membership-price-details-variant-a'], ['M5-B', 'membership-price-details-variant-b'],
    ['M1-A', 'membership-subscription-variant-a'], ['M1-B', 'membership-subscription-variant-b'],
    ['O1-A', 'onboarding-login-variant-a'], ['O1-B', 'onboarding-login-variant-b'], ['O2-A', 'onboarding-name-variant-a'], ['O3-A', 'onboarding-photo-variant-a'],
    ['L3-A', 'open-red-l3-settings-variant-a'], ['L3-B', 'open-red-l3-settings-variant-b'], ['L3-C', 'open-red-l3-settings-variant-c'],
    ['P1-A', 'profile-profile-1-variant-a'], ['P2-A', 'profile-profile-2-variant-a'], ['P3-A', 'profile-profile-3-variant-a'],
    ['P4-A', 'profile-profile-4-variant-a'], ['P5-A', 'profile-profile-5-variant-a'], ['P6-A', 'profile-profile-6-variant-a']
  ]);
  const dir = fixture(t);
  edit(dir, variant, '欢迎与认证', '新版欢迎');
  edit(dir, variant, 'version: 0.4.0', 'version: 0.4.1');
  const b = resolve(dir, 'docs/modules/onboarding/login/variant-b/index.md');
  mkdirSync(resolve(b, '..'), { recursive: true });
  writeFileSync(b, readFileSync(resolve(dir, variant), 'utf8').replace('id: onboarding-login-variant-a', 'id: onboarding-login-variant-b').replace('variant: A', 'variant: B'));
  const updated = buildCatalog(dir).variants;
  assert.equal(updated.find(v => v.id === 'onboarding-login-variant-a').code, 'O1-A');
  assert.equal(updated.find(v => v.id === 'onboarding-login-variant-b').code, 'O1-B');
});
test('missing, malformed, duplicate and wrong-parent module codes are rejected', t => {
  for (const [replacement, error] of [
    ['', /Invalid module code/], ['code: O01\n', /Invalid module code/],
    ['code: O2\n', /Duplicate module code/], ['code: C1\n', /parent prefix/]
  ]) {
    const dir = fixture(t);
    edit(dir, 'docs/modules/onboarding/login/index.md', 'code: O1\n', replacement);
    assert.throws(() => buildCatalog(dir), error);
  }
});
test('JPEG photo reference keeps original bytes and other preview paths remain restricted', t => {
  const { variants } = buildCatalog();
  const photo = variants.find(item => item.id === 'onboarding-photo-variant-a');
  const bytes = readFileSync(resolve(root, photo.preview.path));
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  assert.equal(bytes.length, 92067);
  const dir = fixture(t);
  edit(dir, 'docs/modules/onboarding/photo/variant-a/index.md', 'reference.jpg', 'reference.html');
  assert.throws(() => buildCatalog(dir), /Preview must be a local reference/);
});
function addParent(dir, letter) {
  const path = resolve(dir, `docs/modules/onboarding/variant-${letter.toLowerCase()}/index.md`);
  mkdirSync(resolve(path, '..'), { recursive: true });
  const content = readFileSync(resolve(dir, variant), 'utf8')
    .replace('id: onboarding-login-variant-a', `id: onboarding-variant-${letter.toLowerCase()}`)
    .replace('module: onboarding-login', 'module: onboarding')
    .replace('variant: A', `variant: ${letter}`);
  writeFileSync(path, content);
  return path;
}
test('a parent flow only resolves same-letter children and rejects missing matches', t => {
  const dir = fixture(t);
  addParent(dir, 'A');
  const { variants } = buildCatalog(dir);
  assert.deepEqual(variants.find(item => item.id === 'onboarding-variant-a').childVariants, ['onboarding-login-variant-a', 'onboarding-name-variant-a', 'onboarding-photo-variant-a']);
  for (const id of ['onboarding-login-variant-a', 'onboarding-name-variant-a', 'onboarding-photo-variant-a']) assert.equal(variants.find(item => item.id === id).parentVariant, 'onboarding-variant-a');
  addParent(dir, 'B');
  assert.throws(() => buildCatalog(dir), /Missing child variant onboarding-name-variant-b/);
});
test('a flow cannot be published while a linked submodule is still draft', t => {
  const dir = fixture(t);
  const path = addParent(dir, 'A');
  edit(dir, path, 'status: draft\nexample: false', 'status: published\nexample: false\nreview:\n  by: Test reviewer\n  date: "2026-12-04"\n  evidence: Test fixture');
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
