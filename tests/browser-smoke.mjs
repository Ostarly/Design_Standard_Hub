import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';

// Uses an existing local Chrome debugging session; never installs or launches a browser.
const debug = process.env.CHROME_DEBUG_ORIGIN || 'http://127.0.0.1:9222';
const site = process.env.HUB_TEST_ORIGIN || 'http://127.0.0.1:4173';
const discovery = await fetch(`${debug}/json/version`);
const endpoint = process.env.CHROME_DEBUG_WS || (discovery.ok ? (await discovery.json()).webSocketDebuggerUrl : debug.replace('http', 'ws') + '/devtools/browser');
const socket = new WebSocket(endpoint);
await new Promise((ok, fail) => { socket.onopen = ok; socket.onerror = fail; });
let sequence = 0, sessionId;
const pending = new Map(), errors = [], results = [];
socket.onmessage = event => {
  const msg = JSON.parse(event.data);
  if (msg.id) { const waiter = pending.get(msg.id); pending.delete(msg.id); msg.error ? waiter?.reject(Error(msg.error.message)) : waiter?.resolve(msg.result); }
  if (msg.method === 'Runtime.exceptionThrown') {
    const detail = msg.params.exceptionDetails;
    const message = detail.exception?.description || detail.text;
    errors.push(message); console.error(message);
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
async function navigate(path) { await call('Page.navigate', { url: new URL(path, site).href }); await wait('document.readyState === "complete"'); }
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
    await wait('document.querySelectorAll(".variant-card").length === 6');
    // Background tabs can defer lazy images indefinitely; explicit decode tests the actual image bytes.
    await evaluate(`Promise.all([...document.querySelectorAll('.variant-card img')].map(async image=>{image.loading='eager';await image.decode()}))`);
    await wait('[...document.querySelectorAll(".variant-card img")].every(i=>i.complete&&i.naturalWidth>0)');
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Overflow at ${width}`);
    await evaluate('window.scrollTo(0,0)');
    if (width === 375 || width === 1440) await screenshot(`work/qa/dashboard-${width}.png`);
    results.push({ width, overflow: false, cards: 6, imagesDecoded: true });
  }
  await evaluate('[...document.querySelectorAll(".filter-tabs button")].find(b=>b.textContent==="Chat").click()');
  await wait('document.querySelectorAll(".variant-card").length === 3');
  await input('.gallery-search input', 'compact');
  await wait('document.querySelectorAll(".variant-card").length === 1');
  assert.ok(await evaluate('document.querySelector(".variant-card").textContent.includes("Chat B")'));
  await input('.gallery-search input', '不存在的规范'); await wait('!!document.querySelector(".empty-state")');
  await evaluate('document.querySelector(".empty-state button").click()'); await wait('document.querySelectorAll(".variant-card").length === 6');
  await input('.search-controls select', 'published'); await wait('!!document.querySelector(".empty-state")');
  results.push({ filters: 'module + tag + no-results + clear + published-empty passed' });
  await navigate('/modules/chat/variant-a/');
  await wait('!!document.querySelector(".reference-open")');
  await evaluate('document.querySelector(".reference-open").click()'); await wait('!!document.querySelector("dialog[open]")');
  assert.ok(await evaluate('document.querySelector("dialog[open]").contains(document.activeElement)'));
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await wait('!document.querySelector("dialog[open]")');
  assert.equal(await evaluate('!!document.querySelector(".edit-link-button")'), false);
  assert.ok(await evaluate('document.querySelector(".vp-doc").textContent.includes("Business Preservation")'));
  results.push({ detail: 'Markdown, image modal, focus and Escape passed' });
  await navigate('/');
  await wait('document.querySelector(".dashboard-heading")?.textContent.includes("PoC")');
  assert.equal(await evaluate('[...document.links].some(link => /(^|\\.)github\\.com$/.test(link.hostname))'), false);
  await call('Emulation.setDeviceMetricsOverride', { width: 375, height: 850, deviceScaleFactor: 1, mobile: true });
  for (const letter of ['a', 'b', 'c']) {
    const parent = `/modules/onboarding/variant-${letter}/`;
    await navigate(parent);
    await wait('document.querySelectorAll(".variant-family a").length === 3');
    const children = ['login', 'name', 'photo'].map(step => `/modules/onboarding/${step}/variant-${letter}/`);
    assert.deepEqual(await evaluate('[...document.querySelectorAll(".variant-family a")].map(a => a.pathname)'), children);
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
    if (letter === 'a') await screenshot('work/qa/onboarding-variant-a-375.png');
    for (const child of children) {
      await navigate(child);
      await wait('!!document.querySelector(".variant-meta")');
      assert.ok(await evaluate(`[...document.querySelectorAll(".vp-doc a")].some(a=>a.pathname===${JSON.stringify(parent)})`));
      assert.ok(await evaluate(`(async()=>{const img=document.querySelector(".reference-open img");await img.decode();return img.naturalWidth>0})()`));
    }
  }
  results.push({ onboarding: 'A/B/C each resolve login, name and photo with same letter, images load, and child links return to matching parent' });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await navigate('/guides/extractor');
  await wait('document.querySelector(".vp-doc")?.textContent.includes("提取与入库")');
  await evaluate('document.querySelector(".VPNavBarSearch button").click()');
  await wait('!!document.querySelector(".VPLocalSearchBox input")');
  await input('.VPLocalSearchBox input', 'Business Preservation');
  await wait('document.querySelectorAll(".VPLocalSearchBox .result").length > 0');
  results.push({ search: 'full-text local search returned Markdown results', skill: 'canonical Skill rendered' });
  assert.equal(await evaluate(`(async()=>{const image=new Image();image.src='/references/access-canary.png';await image.decode();return image.naturalWidth===64&&image.naturalHeight===64})()`), true);
  results.push({ canary: 'private-image transfer canary decodes as a 64x64 PNG' });
  const release = await (await fetch(`${site}/release.json`)).json();
  const catalog = await (await fetch(`${site}/catalog.json`)).json();
  assert.equal(release.contentRevision, catalog.contentRevision);
  assert.deepEqual(errors, []);
  writeFileSync('work/qa/browser-results.json', JSON.stringify({ results, runtimeErrors: errors, release }, null, 2));
  console.log(JSON.stringify({ results, runtimeErrors: errors }, null, 2));
} finally { await call('Target.closeTarget', { targetId }); socket.close(); }
