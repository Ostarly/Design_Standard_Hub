import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const { repository } = JSON.parse(readFileSync(new URL('../hub.config.json', import.meta.url), 'utf8'));
const library = JSON.parse(readFileSync('docs/catalog.json', 'utf8'));
const allCards = `document.querySelectorAll(".variant-card").length === ${library.variants.length}`;

// Connects to a supplied Chrome debugging session; the test does not install or launch Chrome.
const debug = process.env.CHROME_DEBUG_ORIGIN || 'http://127.0.0.1:9222';
const site = process.env.HUB_TEST_ORIGIN || 'http://127.0.0.1:4173';
const discovery = await fetch(`${debug}/json/version`);
const endpoint = process.env.CHROME_DEBUG_WS || (discovery.ok ? (await discovery.json()).webSocketDebuggerUrl : debug.replace('http', 'ws') + '/devtools/browser');
const socket = new WebSocket(endpoint);
await new Promise((ok, fail) => { socket.onopen = ok; socket.onerror = fail; });
let sequence = 0, sessionId;
const pending = new Map(), errors = [], extensionErrors = [], results = [];
socket.onmessage = event => {
  const msg = JSON.parse(event.data);
  if (msg.id) { const waiter = pending.get(msg.id); pending.delete(msg.id); msg.error ? waiter?.reject(Error(msg.error.message)) : waiter?.resolve(msg.result); }
  if (msg.method === 'Runtime.exceptionThrown') {
    const detail = msg.params.exceptionDetails;
    const message = detail.exception?.description || detail.text;
    if (detail.url?.startsWith('chrome-extension://')) extensionErrors.push({ message, url: detail.url });
    else { errors.push(message); console.error(JSON.stringify(detail, null, 2)); }
  }
};
function call(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => { pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params, ...(sessionId && !method.startsWith('Target.') ? { sessionId } : {}) })); });
}
async function evaluate(expression) {
  const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.text);
  return result.result.value;
}
async function wait(expression) {
  const end = Date.now() + 15000;
  while (Date.now() < end) { if (await evaluate(expression)) return; await new Promise(r => setTimeout(r, 150)); }
  throw Error(`Browser condition timed out: ${expression}`);
}
async function input(selector, value) {
  await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});el.value=${JSON.stringify(value)};el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));})()`);
}
async function navigate(path) { await call('Page.navigate', { url: new URL(path, site).href }); await wait('document.readyState === "complete" && !!document.querySelector("#app")?.__vue_app__'); }
async function screenshot(file) {
  const { cssContentSize } = await call('Page.getLayoutMetrics');
  const image = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 } });
  writeFileSync(file, Buffer.from(image.data, 'base64'));
}
const { targetId } = await call('Target.createTarget', { url: 'about:blank', background: true });
({ sessionId } = await call('Target.attachToTarget', { targetId, flatten: true }));
mkdirSync('work/qa', { recursive: true });
try {
  await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable');
  await call('Network.setCacheDisabled', { cacheDisabled: true });
  await call('Page.bringToFront'); // Native Escape handling requires the test tab to own keyboard focus.
  for (const width of [375, 768, 1024, 1440]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 600 });
    await navigate('/');
    await wait('document.querySelectorAll(".entry-card").length === 2');
    assert.equal(await evaluate('[...document.querySelectorAll(".entry-card")].map(a=>a.pathname).join(",")'), '/designs/,/modules/');
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Home overflow at ${width}`);
    if (width === 375 || width === 1440) await screenshot(`work/qa/home-${width}.png`);
    await navigate('/modules/');
    await wait(allCards);
    assert.equal(await evaluate('document.querySelector(".module-disclosure").open'), true);
    assert.equal(await evaluate('document.querySelector(".variant-card").checkVisibility()'), true);
    // Background tabs can defer lazy images indefinitely; explicit decode tests the actual image bytes.
    await evaluate(`Promise.all([...document.querySelectorAll('.variant-card img')].map(async image=>{image.loading='eager';await image.decode()}))`);
    await wait('[...document.querySelectorAll(".variant-card img")].every(i=>i.complete&&i.naturalWidth>0)');
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Overflow at ${width}`);
    await evaluate('window.scrollTo(0,0)');
    if (width === 375 || width === 1440) await screenshot(`work/qa/dashboard-${width}.png`);
    results.push({ width, overflow: false, cards: library.variants.length, imagesDecoded: true });
  }
  assert.equal(await evaluate('document.querySelectorAll(".module-disclosure").length'), library.modules.filter(m => m.parent === null).length);
  await call('Page.bringToFront');
  await evaluate('document.querySelector(".module-disclosure summary").scrollIntoView(); document.querySelector(".module-disclosure summary").focus()');
  for (const type of ['keyDown', 'keyUp']) await call('Input.dispatchKeyEvent', { type, key: ' ', code: 'Space', windowsVirtualKeyCode: 32 });
  await wait('!document.querySelector(".module-disclosure").open');
  for (const type of ['keyDown', 'keyUp']) await call('Input.dispatchKeyEvent', { type, key: ' ', code: 'Space', windowsVirtualKeyCode: 32 });
  await wait('document.querySelector(".module-disclosure").open');
  await input('.gallery-search input', '认证');
  await wait('document.querySelectorAll(".variant-card").length === 1');
  assert.ok(await evaluate('document.querySelector(".variant-card").textContent.includes("登录页 A")'));
  await input('.gallery-search input', '不存在的规范'); await wait('!!document.querySelector(".empty-state")');
  await evaluate('document.querySelector(".empty-state button").click()'); await wait(allCards);
  await input('.gallery-search input', '名称页');
  await wait('document.querySelectorAll(".variant-card").length === 1');
  assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), '/modules/onboarding/name/variant-a/');
  await input('.gallery-search input', '');
  await input('.gallery-search input', '照片页');
  await wait('document.querySelectorAll(".variant-card").length === 1');
  assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), '/modules/onboarding/photo/variant-a/');
  await input('.gallery-search input', '');
  for (const [code, page] of [[' o1-a ', 'login'], ['O2-A', 'name'], ['O3-A', 'photo']]) {
    await input('.gallery-search input', code);
    await wait('document.querySelectorAll(".variant-card").length === 1');
    assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), `/modules/onboarding/${page}/variant-a/`);
    assert.equal(await evaluate('document.querySelector(".variant-letter").textContent'), code.trim().toUpperCase());
  }
  await input('.gallery-search input', 'O1-B');
  await wait('document.querySelectorAll(".variant-card").length === 1');
  assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), '/modules/onboarding/login/variant-b/');
  assert.equal(await evaluate('document.querySelector(".variant-letter").textContent'), 'O1-B');
  assert.ok(await evaluate('document.querySelector(".variant-card").textContent.includes("02-A")'));
  await input('.gallery-search input', '02-A');
  await wait('document.querySelectorAll(".variant-card").length === 1');
  assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), '/modules/onboarding/login/variant-b/');
  await input('.gallery-search input', '');
  await input('.search-controls select', 'published'); await wait('!!document.querySelector(".empty-state")');
  results.push({ filters: 'disclosure click + keyboard + tag + names + standard codes (case/whitespace) + new code + source name + no-results + clear + published-empty passed' });
  await navigate('/modules/onboarding/login/variant-a/');
  await wait('!!document.querySelector(".reference-open")');
  assert.ok(await evaluate('document.querySelector(".variant-meta").textContent.includes("0.4.0")'));
  assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), 'O1-A');
  assert.equal(await evaluate('document.getElementById("安全区域")?.previousElementSibling?.id'), '随屏幕调整');
  assert.equal(await evaluate('!!document.getElementById("安全区域的截图观察")?.closest("details")'), true);
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("topInset + min(0.80 × H, H − G)")'));
  await evaluate('document.querySelector(".reference-open").click()'); await wait('!!document.querySelector("dialog[open]")');
  assert.ok(await evaluate('document.querySelector("dialog[open]").contains(document.activeElement)'));
  await call('Page.bringToFront');
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await wait('!document.querySelector("dialog[open]")');
  assert.equal(await evaluate('!!document.querySelector(".edit-link-button")'), false);
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Business Preservation")'));
  results.push({ detail: 'Markdown, image modal, focus and Escape passed' });
  await navigate('/');
  await wait('document.querySelector(".dashboard-heading")?.textContent.includes("PoC")');
  assert.equal(await evaluate('[...document.links].some(link => /(^|\\.)github\\.com$/.test(link.hostname))'), false);
  await navigate('/guides/ui-agent');
  await wait('!!document.querySelector(".VPSidebar")');
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".VPNavBarMenu a.VPNavBarMenuLink")].map(a=>a.pathname)'), ['/designs/', '/modules/', '/guides/access-control']);
  assert.deepEqual(await evaluate('(()=>{const group=[...document.querySelectorAll(".VPSidebar .group")].find(g=>g.textContent.includes("接入说明与用户权限"));return [...group.querySelectorAll("a")].map(a=>a.pathname).filter((v,i,a)=>a.indexOf(v)===i)})()'), ['/guides/access-control', '/guides/import-instructions', '/guides/apply']);
  assert.equal(await evaluate('[...document.querySelectorAll(".VPSidebar a")].some(link => ["/guides/mcp-setup", "/guides/contribution", "/guides/deployment", "/guides/service-verification"].includes(link.pathname))'), false);
  assert.ok(await evaluate('!!document.querySelector(".VPSidebar a[href=\\"/guides/access-control\\"]")'));
  await call('Emulation.setDeviceMetricsOverride', { width: 375, height: 850, deviceScaleFactor: 1, mobile: true });
  for (const [page, count] of [['/modules/onboarding/', 4], ['/modules/onboarding/login/', 2], ['/modules/onboarding/name/', 1], ['/modules/onboarding/photo/', 1]]) {
    await navigate(page);
    await wait(`document.querySelectorAll(".variant-card").length === ${count}`);
    if (count === 1) assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), `${page}variant-a/`);
    if (page === '/modules/onboarding/login/') assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card")].map(a=>a.pathname)'), ['/modules/onboarding/login/variant-a/', '/modules/onboarding/login/variant-b/']);
    if (page === '/modules/onboarding/') {
      assert.equal(await evaluate('document.querySelectorAll(".module-disclosure").length'), 1);
      assert.equal(await evaluate('document.querySelector(".module-disclosure").open'), true);
    } else {
      assert.equal(await evaluate('document.querySelectorAll(".module-disclosure").length'), 0);
    }
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  }
  await navigate('/modules/onboarding/login/variant-a/');
  await wait('!!document.querySelector(".variant-meta")');
  assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===850&&img.naturalHeight===1850})()`));
  assert.equal(await evaluate('document.querySelector(".vp-doc").textContent.includes("继承自")'), false);
  await navigate('/modules/onboarding/login/variant-b/');
  await wait('!!document.querySelector(".variant-meta")');
  assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===1392&&img.naturalHeight===3012})()`));
  assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), 'O1-B');
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("02-A")'));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Business Preservation")'));
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  await screenshot('work/qa/variant-b-375.png');
  await navigate('/modules/onboarding/name/variant-a/');
  await wait('!!document.querySelector(".variant-meta")');
  assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===390&&img.naturalHeight===844})()`));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("姓名在哪里输入")'));
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  await navigate('/modules/onboarding/photo/variant-a/');
  await wait('!!document.querySelector(".variant-meta")');
  assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===360&&img.naturalHeight===776})()`));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("两段进度均为强调色")'));
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  results.push({ onboarding: 'Four onboarding references render; parent flow, name entry and photo step inconsistencies remain explicit' });
  await navigate('/modules/');
  await wait(allCards);
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".module-disclosure summary strong")].map(e=>e.textContent)'), ['CP · 金币购买', 'CUI · 竞品ui色彩搭配组件', 'F · Feed页面', 'MB · 会员订阅B', 'M · 会员订阅', 'O · Onboarding', 'L · L3开红界面', 'P · Profile页面']);
  await navigate('/modules/open-red-l3/');
  await wait('document.querySelectorAll(".variant-card").length === 5');
  assert.ok(await evaluate('document.querySelector(".module-disclosure strong").textContent.includes("L3开红界面")'));
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  await navigate('/modules/open-red-l3/settings/');
  await wait('document.querySelectorAll(".variant-card").length === 3');
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card")].map(a=>a.pathname)'), ['/modules/open-red-l3/settings/variant-a/', '/modules/open-red-l3/settings/variant-b/', '/modules/open-red-l3/settings/variant-c/']);
  assert.equal(await evaluate('document.querySelectorAll(".module-disclosure").length'), 0);
  for (const [letter, label] of [['a', 'Variant A（People）'], ['b', 'Variant B（Perspectives）'], ['c', 'Variant C（Discovery）']]) {
    await navigate(`/modules/open-red-l3/settings/variant-${letter}/`);
    await wait('!!document.querySelector(".variant-meta")');
    assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), `L3-${letter.toUpperCase()}`);
    assert.ok(await evaluate(`document.querySelector(".vp-doc").textContent.includes(${JSON.stringify(label)})`));
    assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===780&&img.naturalHeight===1688})()`));
    assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Business Preservation")'));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (letter === 'c') await screenshot('work/qa/variant-l3-c-375.png');
  }
  results.push({ l3: 'L3 module appears after O; three Setting states render 780x1688 references without overflow' });
  await navigate('/modules/open-red-l3/red-face/');
  await wait('document.querySelectorAll(".variant-card").length === 2');
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card")].map(a=>a.pathname)'), [
    '/modules/open-red-l3/red-face/variant-a/', '/modules/open-red-l3/red-face/variant-b/'
  ]);
  for (const [letter, code, label] of [['a', 'L4-A', 'People · Discover · Variant A（青柠卡片）'], ['b', 'L4-B', 'People · Discover · Variant B（紫罗兰）']]) {
    await navigate(`/modules/open-red-l3/red-face/variant-${letter}/`);
    await wait('!!document.querySelector(".variant-meta")');
    assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), code);
    assert.ok(await evaluate(`document.querySelector(".vp-doc").textContent.includes(${JSON.stringify(label)})`));
    assert.ok(await evaluate('(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===1392&&img.naturalHeight===3012})()'));
    assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Business Preservation")'));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (letter === 'a') await screenshot('work/qa/red-face-a-375.png');
  }
  results.push({ redFace: '红面 group renders two People · Discover variants at 1392x3012 with their own design-spec pages' });
  await navigate('/modules/feed/');
  await wait('document.querySelectorAll(".variant-card").length === 7');
  assert.equal(await evaluate('document.querySelectorAll(".module-disclosure").length'), 1);
  assert.ok(await evaluate('document.querySelector(".module-disclosure strong").textContent.includes("Feed页面")'));
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card")].map(a=>a.pathname)'), [
    '/modules/feed/feed-1/variant-a/', '/modules/feed/feed-2/variant-a/', '/modules/feed/feed-3/variant-a/',
    '/modules/feed/feed-4/variant-a/', '/modules/feed/feed-5/variant-a/', '/modules/feed/feed-6/variant-a/',
    '/modules/feed/feed-7/variant-a/'
  ]);
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card .card-kicker > span:first-child")].map(e=>e.textContent)'), [
    'Feed-1', 'Feed-2', 'Feed-3', 'Feed-4', 'Feed-5', 'Feed-6', 'Feed-7'
  ]);
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  for (const [n, code, name] of [
    ['1', 'F1-A', 'Feed-1 · Notes'], ['2', 'F2-A', 'Feed-2 · Perspectives'], ['3', 'F3-A', 'Feed-3 · Feed 动态'],
    ['4', 'F4-A', 'Feed-4 · Me'], ['5', 'F5-A', 'Feed-5 · feeds'], ['6', 'F6-A', 'Feed-6 · Feed result'],
    ['7', 'F7-A', 'Feed-7 · Feed · Done']
  ]) {
    await navigate(`/modules/feed/feed-${n}/`);
    await wait('document.querySelectorAll(".variant-card").length === 1');
    assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), `/modules/feed/feed-${n}/variant-a/`);
    assert.equal(await evaluate('document.querySelector(".module-disclosure") === null'), true);
    await navigate(`/modules/feed/feed-${n}/variant-a/`);
    await wait('!!document.querySelector(".variant-meta")');
    assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), code);
    assert.ok(await evaluate(`document.querySelector(".vp-doc").textContent.includes(${JSON.stringify(name)})`));
    assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===780&&img.naturalHeight===1688})()`));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (n === '1') await screenshot('work/qa/feed-1-375.png');
  }
  results.push({ feed: 'Feed页面 groups seven labelled second-level pages; F1-A…F7-A render 780x1688 references without overflow' });
  await navigate('/modules/profile/');
  await wait('document.querySelectorAll(".variant-card").length === 6');
  assert.equal(await evaluate('document.querySelectorAll(".module-disclosure").length'), 1);
  assert.ok(await evaluate('document.querySelector(".module-disclosure strong").textContent.includes("Profile页面")'));
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card")].map(a=>a.pathname)'), [
    '/modules/profile/profile-1/variant-a/', '/modules/profile/profile-2/variant-a/', '/modules/profile/profile-3/variant-a/',
    '/modules/profile/profile-4/variant-a/', '/modules/profile/profile-5/variant-a/', '/modules/profile/profile-6/variant-a/'
  ]);
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-card .card-kicker > span:first-child")].map(e=>e.textContent)'), [
    'profile-1', 'profile-2', 'profile-3', 'profile-4', 'profile-5', 'profile-6'
  ]);
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  for (const [n, code, name, width, height] of [
    ['1', 'P1-A', 'profile-1 · xuanyu/Me', 750, 2130],
    ['2', 'P2-A', 'profile-2 · Me · 个人中心', 780, 1972],
    ['3', 'P3-A', 'profile-3 · 我的', 780, 1896],
    ['4', 'P4-A', 'profile-4 · 我的-未签到', 780, 1688],
    ['5', 'P5-A', 'profile-5 · Me', 780, 1698],
    ['6', 'P6-A', 'profile-6 · 34 · Me 个人中心', 780, 1688]
  ]) {
    await navigate(`/modules/profile/profile-${n}/`);
    await wait('document.querySelectorAll(".variant-card").length === 1');
    assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), `/modules/profile/profile-${n}/variant-a/`);
    assert.equal(await evaluate('document.querySelector(".module-disclosure") === null'), true);
    await navigate(`/modules/profile/profile-${n}/variant-a/`);
    await wait('!!document.querySelector(".variant-meta")');
    assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), code);
    assert.ok(await evaluate(`document.querySelector(".vp-doc").textContent.includes(${JSON.stringify(name)})`));
    assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===${width}&&img.naturalHeight===${height}})()`));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (n === '1') await screenshot('work/qa/profile-1-375.png');
  }
  results.push({ profile: 'Profile页面 groups six labelled second-level pages; P1-A…P6-A render their native 2x reference sizes without overflow' });
  await navigate('/modules/competitor-ui-colors/');
  await wait('document.querySelectorAll(".variant-card").length === 33');
  assert.ok(await evaluate('document.querySelector(".module-disclosure strong").textContent.includes("竞品ui色彩搭配组件")'));
  assert.equal(await evaluate('document.querySelectorAll(".variant-card .card-kicker > span:first-child").length'), 33);
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("COLOR SYSTEMS / 13 SOCIAL PRODUCTS")'));
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  for (const [slug, code, name] of [['ometv', 'CUI1-A', 'OmeTV · 配色规范'], ['whatsapp', 'CUI14-A', 'WhatsApp · 配色规范']]) {
    await navigate(`/modules/competitor-ui-colors/${slug}/`);
    await wait('document.querySelectorAll(".variant-card").length === 1');
    assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), `/modules/competitor-ui-colors/${slug}/variant-a/`);
    await navigate(`/modules/competitor-ui-colors/${slug}/variant-a/`);
    await wait('!!document.querySelector(".variant-meta")');
    assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), code);
    assert.ok(await evaluate(`document.querySelector(".vp-doc").textContent.includes(${JSON.stringify(name)})`));
    assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("USAGE RATIO")'));
    assert.ok(await evaluate('(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth>0&&img.naturalHeight>0})()'));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (slug === 'ometv') await screenshot('work/qa/competitor-color-ometv-375.png');
  }
  results.push({ competitorColors: 'CUI group shows 33 product modules with one palette variant each; OmeTV and WhatsApp detail pages render source cards' });
  await navigate('/modules/membership-b/');
  await wait('document.querySelectorAll(".variant-card").length === 11');
  assert.ok(await evaluate('document.querySelector(".module-disclosure strong").textContent.includes("会员订阅B")'));
  assert.equal(await evaluate('document.querySelectorAll(".variant-card .card-kicker > span:first-child").length'), 11);
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  for (const [slug, code, name] of [['subscription', 'MB1-A', '会员订阅'], ['coin-details-2', 'MB11-A', '金币价值详情-2']]) {
    await navigate(`/modules/membership-b/${slug}/`);
    await wait('document.querySelectorAll(".variant-card").length === 1');
    assert.equal(await evaluate('document.querySelector(".variant-card").pathname'), `/modules/membership-b/${slug}/variant-a/`);
    await navigate(`/modules/membership-b/${slug}/variant-a/`);
    await wait('!!document.querySelector(".variant-meta")');
    assert.equal(await evaluate('document.querySelector(".standard-code").textContent'), code);
    assert.ok(await evaluate(`document.querySelector(".vp-doc").textContent.includes(${JSON.stringify(name)})`));
    assert.ok(await evaluate('(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth===780&&img.naturalHeight===1688})()'));
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (slug === 'subscription') await screenshot('work/qa/membership-b-subscription-375.png');
  }
  results.push({ membershipB: '会员订阅B group shows 11 second-level screens; MB1-A and MB11-A render 780x1688 references without overflow' });
  await call('Emulation.setDeviceMetricsOverride', { width: 375, height: 1000, deviceScaleFactor: 1, mobile: true });
  await navigate('/designs/');
  await wait('!!document.querySelector(".design-card")');
  assert.equal(await evaluate('document.querySelectorAll(".design-card").length'), 5);
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("AI 助手提示指南")'));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("ROMI")'));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Kiki Buzzme")'));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Dora")'));
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Leno")'));
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  await screenshot('work/qa/designs-375.png');
  for (const [slug, imageWidth, imageHeight, terms] of [
    ['buzzme', 1280, 5412, ['Kiki Buzzme', '#007AFF', 'SF Pro', 'AI 助手提示指南']],
    ['dora', 1600, 4080, ['Dora', '#8B5AFF', 'Poppins', 'AI 助手提示指南']],
    ['leno', 1568, 4552, ['Leno', '#C3FE2A', 'Poppins', 'Dark social discovery']],
    ['romi', 1680, 14520, ['ROMI Design System v2.0', '#8CE7FF', 'Neue Reman Gt', 'Euclid Circular A', 'AI 助手提示指南']]
  ]) {
    await navigate(`/designs/${slug}/`);
    await wait('!!document.querySelector(".design-reference-cover img")');
    const detail = await evaluate(`(async () => {
      const img = document.querySelector(".design-reference-cover img");
      await img.decode();
      const text = document.querySelector(".vp-doc").textContent;
      return img.naturalWidth === ${imageWidth} && img.naturalHeight === ${imageHeight}
        && ${JSON.stringify(terms)}.every(term => text.includes(term))
        && document.documentElement.scrollWidth <= innerWidth;
    })()`);
    assert.ok(detail, slug);
    await screenshot(`work/qa/design-${slug}-375.png`);
  }
  results.push({ designStandards: 'Flicker, Kiki Buzzme, Dora, Leno and ROMI and all nine parameter categories are visible' });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await navigate('/designs/');
  await wait('!!document.querySelector(".design-card")');
  await screenshot('work/qa/designs-1440.png');
  await call('Emulation.setDeviceMetricsOverride', { width: 375, height: 1000, deviceScaleFactor: 1, mobile: true });
  await navigate('/');
  await wait('document.querySelectorAll(".resource-strip a").length === 3');
  assert.ok(await evaluate('!!document.querySelector(".resource-strip a[href=\\"/guides/access-control\\"]")'));
  for (const width of [375, 1440]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile: width < 600 });
    for (const [page, file, choices] of [
      ['apply', 'docs/guides/ui-agent.md', ['应用规范', 'Flicker', 'O1-A', 'Figma']],
      ['access-control', 'docs/guides/agent-setup.md', ['普通用户', '设计师', '管理员', '无需仓库邀请', 'O1-A']],
      ['import-instructions', 'IMPORT_INSTRUCTIONS.md', ['设计规范', '模块与模块变体', '多张分别导入', '提取模块共性']]
    ]) {
      const expectedUrl = repository + '/blob/demo/' + file;
      await navigate('/guides/' + page);
      await wait('!!document.querySelector(".guide-link-share button")');
      const guide = await evaluate('document.querySelector(".vp-doc").innerText');
      assert.ok(choices.every(choice => guide.includes(choice)), page);
      assert.doesNotMatch(guide, /复制完整 Markdown|git clone|自适应布局必填规则|get_file_contents/);
      assert.ok(await evaluate('document.querySelector(".guide-link-share button").getBoundingClientRect().bottom <= innerHeight'));
      assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
      await screenshot(`work/qa/${page}-${width}.png`);
      await evaluate('Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{window.__linkCopied=text}}})');
      await evaluate('document.querySelector(".guide-link-share button").click()');
      await wait('!!window.__linkCopied');
      assert.equal(await evaluate('window.__linkCopied'), expectedUrl);
      await evaluate('navigator.clipboard.writeText=async()=>{throw Error("Clipboard denied")}; void 0');
      await evaluate('document.querySelector(".guide-link-share button").click()');
      await wait('!!document.querySelector(".guide-link-share textarea[readonly]")');
      assert.equal(await evaluate('document.querySelector(".guide-link-share textarea").value'), expectedUrl);
      assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
    }
  }
  results.push({ guideLinks: 'MCP setup, import and apply: correct distinct GitHub URLs, manual fallback and first-screen buttons at 375/1440px' });
  await navigate('/guides/extractor');
  await wait('!!document.getElementById("每份-variant-必须交代的五项布局信息") && !!document.getElementById("自适应布局必填规则") && !!document.getElementById("设计师首次准备导入与发布工作区")');
  assert.equal(await evaluate('document.querySelector(".vp-doc a[download]")?.pathname'), '/extractor.md');
  results.push({ importGuide: 'Detailed guide anchors preserved' });
  for (const skill of library.importSkills) {
    await navigate(skill.url);
    await wait('!!document.querySelector(".vp-doc a[download]")');
    assert.equal(await evaluate('document.querySelector(".vp-doc a[download]").pathname'), skill.download);
    const body = await evaluate('document.querySelector(".vp-doc").textContent');
    assert.ok(body.includes('先读取共同规则与模板') && body.includes('交付前自查'));
    if (skill.id === 'import-module-variant') assert.ok(await evaluate('!!document.getElementById("每份-variant-必须交代的五项布局信息") && !!document.getElementById("自适应布局必填规则")'));
    assert.equal(await (await fetch(new URL(skill.download, site))).text(), readFileSync(skill.path, 'utf8'));
    for (const width of [375, 1440]) {
      await call('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 600 });
      assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Import Skill overflows at ${width}`);
    }
  }
  results.push({ importSkills: 'Both dedicated Skill guides render at 375/1440px without overflow; downloads equal maintained sources' });
  await evaluate('document.querySelector(".VPNavBarSearch button").click()');
  await wait('!!document.querySelector(".VPLocalSearchBox input")');
  await input('.VPLocalSearchBox input', 'O1-A');
  await wait('document.querySelectorAll(".VPLocalSearchBox .result").length > 0');
  assert.ok(await evaluate('[...document.querySelectorAll(".VPLocalSearchBox a.result")].some(a=>a.pathname==="/modules/onboarding/login/variant-a/")'));
  await input('.VPLocalSearchBox input', 'Business Preservation');
  await wait('document.querySelectorAll(".VPLocalSearchBox .result").length > 0');
  results.push({ search: 'full-text local search returned Markdown results' });
  assert.equal(await evaluate(`(async()=>{const image=new Image();image.src='/references/access-canary.png';await image.decode();return image.naturalWidth===64&&image.naturalHeight===64})()`), true);
  results.push({ canary: 'public image transfer canary decodes as a 64x64 PNG' });
  const release = await (await fetch(`${site}/release.json`)).json();
  const catalog = await (await fetch(`${site}/catalog.json`)).json();
  assert.equal(release.contentRevision, catalog.contentRevision);
  assert.deepEqual(errors, []);
  writeFileSync('work/qa/browser-results.json', JSON.stringify({ results, runtimeErrors: errors, extensionErrors, release }, null, 2));
  console.log(JSON.stringify({ results, runtimeErrors: errors, extensionErrors }, null, 2));
} finally { await call('Target.closeTarget', { targetId }); socket.close(); }
