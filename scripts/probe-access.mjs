import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, files, hash } from './catalog.mjs';

export function isAccessChallenge(response, team) {
  if (![302, 303, 307].includes(response.status)) return false;
  try {
    const location = new URL(response.headers.get('location'));
    return location.protocol === 'https:' && location.hostname === `${team}.cloudflareaccess.com` && location.pathname.startsWith('/cdn-cgi/access/login/');
  } catch { return false; }
}

export async function fetchAuthorized(url, cookie) {
  const origin = new URL(url).origin;
  for (let redirects = 0; redirects < 4; redirects++) {
    const response = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'design-standard-hub-access-probe/0.1', cookie: `CF_Authorization=${cookie}` }, signal: AbortSignal.timeout(15000) });
    if (![301, 302, 303, 307, 308].includes(response.status)) return response;
    const location = response.headers.get('location');
    await response.body?.cancel();
    if (!location) throw Error('Authorized redirect has no location.');
    url = new URL(location, url);
    if (url.origin !== origin || url.username || url.password) throw Error('Refusing to forward the Access cookie to a different origin.');
  }
  throw Error('Too many authorized redirects.');
}

export async function probe(origins, team, cookie) {
  if (!/^[a-z0-9-]+$/.test(team || '') || !cookie || !origins.length) throw Error('Provide origin(s), ACCESS_TEAM and CF_ACCESS_COOKIE. An anonymous-only test cannot pass this gate.');
  const dist = `${root}/docs/.vitepress/dist`;
  const assets = files(dist).filter(p => !p.endsWith('/_headers'));
  const targets = assets.map(file => ({ path: '/' + relative(dist, file).split('/').map(encodeURIComponent).join('/'), file }));
  for (const item of [...targets]) if (item.path.endsWith('/index.html')) targets.push({ ...item, path: item.path.replace(/index\.html$/, '') });
  for (const origin of origins) {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) throw Error('Use an HTTPS origin without credentials or path.');
    for (const target of targets) {
      const url = new URL(target.path, parsed);
      // Warm the authorized cache first, then prove anonymous and invalid sessions cannot read it.
      const authenticated = await fetchAuthorized(url, cookie);
      const validStatus = authenticated.status === 200 || (target.path === '/404.html' && authenticated.status === 404);
      if (!validStatus || hash(Buffer.from(await authenticated.arrayBuffer())) !== hash(readFileSync(target.file))) throw Error(`Authorized content/version mismatch: ${parsed.host}${target.path}`);
      for (const session of ['', 'CF_Authorization=invalid-canary']) {
        const response = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'design-standard-hub-access-probe/0.1', ...(session ? { cookie: session } : {}) }, signal: AbortSignal.timeout(15000) });
        if (!isAccessChallenge(response, team)) throw Error(`Not an Access login challenge (${response.status}): ${parsed.host}${target.path}`);
        await response.body?.cancel();
      }
    }
    console.log(`PASS ${parsed.host}: ${targets.length} routes, authorized hashes + anonymous + invalid cookie. Includes HTML, images, catalog, release, JS and search chunks.`);
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await probe(process.argv.slice(2), process.env.ACCESS_TEAM, process.env.CF_ACCESS_COOKIE);
}
