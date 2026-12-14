import { readFileSync, readdirSync, lstatSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, relative, posix } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

export const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
export const hash = bytes => createHash('sha256').update(bytes).digest('hex');
export function files(dir) {
  return readdirSync(dir).sort().flatMap(name => {
    const path = resolve(dir, name);
    if (lstatSync(path).isSymbolicLink()) throw Error(`Symlinks are not library assets: ${path}`);
    return lstatSync(path).isDirectory() ? files(path) : [path];
  });
}
function requireThat(value, message) { if (!value) throw Error(message); }
export const designSections = ['视觉主题与氛围', '色彩调色板与角色', '排版规则', '组件样式', '布局原则', '深度与层次', '设计守则', '响应式行为', 'AI 助手提示指南'];
export function buildCatalog(base = root) {
  const config = JSON.parse(readFileSync(resolve(base, 'hub.config.json'), 'utf8'));
  requireThat(/^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(config.repository), 'Invalid GitHub repository');
  const publicOrigin = new URL(config.publicOrigin);
  requireThat(publicOrigin.protocol === 'https:' && publicOrigin.origin === config.publicOrigin && !['localhost', '::1', '[::1]'].includes(publicOrigin.hostname) && !/^(?:\d{1,3}\.){3}\d{1,3}$/.test(publicOrigin.hostname) && !publicOrigin.hostname.endsWith('.localhost'), 'publicOrigin must be a public HTTPS origin');
  const paths = [
    ...files(resolve(base, 'docs/designs')),
    ...files(resolve(base, 'docs/modules')),
    ...files(resolve(base, 'docs/templates')),
    ...files(resolve(base, 'docs/guides')),
    ...files(resolve(base, 'docs/public/references')),
    ...files(resolve(base, 'skills')), resolve(base, 'hub.config.json')
  ].sort();
  const importSkills = [
    { id: 'import-design-standard', name: '设计规范导入', template: 'docs/templates/design-standard-template.md' },
    { id: 'import-module-variant', name: '模块与模块变体导入', template: 'docs/templates/variant-template.md' }
  ].map(skill => {
    const path = `skills/${skill.id}/SKILL.md`;
    const bytes = readFileSync(resolve(base, path));
    const { data, content } = matter(bytes.toString('utf8'));
    requireThat(data.name === skill.id && typeof data.description === 'string' && data.description.trim() && content.trim(), `Invalid import Skill: ${path}`);
    return { ...skill, path, sharedRules: 'skills/design-system-extractor/SKILL.md', url: `/guides/${skill.id}`, download: `/${skill.id}.md`, sha256: hash(bytes) };
  });
  const workflowFile = path => {
    const bytes = readFileSync(resolve(base, path));
    requireThat(bytes.toString('utf8').trim(), `Empty Agent workflow: ${path}`);
    return { path, sha256: hash(bytes) };
  };
  const agentWorkflow = {
    ...workflowFile('docs/guides/agent-router.md'),
    routes: [
      { id: 'import', ...workflowFile('skills/design-system-extractor/SKILL.md') },
      { id: 'apply', ...workflowFile('docs/guides/ui-agent.md') },
      { id: 'lookup', ...workflowFile('docs/guides/agent-router.md') }
    ]
  };
  const modules = [], variants = [], designStandards = [], ids = new Set(), codes = new Set();
  for (const path of paths.filter(p => p.includes('/docs/designs/') && p.endsWith('.md') && p !== resolve(base, 'docs/designs/index.md'))) {
    const { data: d, content } = matter(readFileSync(path, 'utf8'));
    const repoPath = relative(base, path).split('\\').join('/');
    requireThat(d.kind === 'design-standard' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id) && repoPath === `docs/designs/${d.id}/index.md`, `Invalid design standard: ${repoPath}`);
    requireThat(!ids.has(d.id), `Duplicate id: ${d.id}`); ids.add(d.id);
    for (const key of ['name', 'summary', 'source']) requireThat(typeof d[key] === 'string' && d[key].trim(), `Missing ${key}: ${repoPath}`);
    requireThat(/^\d+\.\d+\.\d+$/.test(d.version) && ['draft', 'published', 'deprecated'].includes(d.status), `Invalid design version/status: ${repoPath}`);
    if (d.status === 'published') requireThat(d.review?.by && /^\d{4}-\d{2}-\d{2}$/.test(d.review?.date) && d.review?.evidence, `Published requires real designer approval: ${repoPath}`);
    for (const section of [...designSections, '来源与待确认']) requireThat(new RegExp(`^## ${section}\\r?$`, 'm').test(content), `Missing design section ${section}: ${repoPath}`);
    requireThat(typeof d.preview === 'string' && /^\/references\/[a-z0-9/-]+\.(png|webp|jpe?g|svg)$/.test(d.preview), `Design preview must be a local reference: ${repoPath}`);
    const imagePath = 'docs/public' + d.preview, absoluteImage = resolve(base, imagePath);
    requireThat(existsSync(absoluteImage) && !lstatSync(absoluteImage).isSymbolicLink(), `Missing/unsafe design preview: ${imagePath}`);
    const bytes = readFileSync(absoluteImage);
    requireThat(bytes.length <= 1024 * 1024, `Design preview must not exceed 1 MiB: ${imagePath}`);
    if (d.preview.endsWith('.svg')) requireThat(!/<(?:script|foreignObject)|\bon\w+\s*=|(?:href|src)\s*=|url\s*\(/i.test(bytes.toString()), `Active or remote SVG rejected: ${imagePath}`);
    designStandards.push({ id: d.id, name: d.name, summary: d.summary, source: d.source, version: d.version, status: d.status, path: repoPath, url: `/designs/${d.id}/`, preview: { path: imagePath, url: d.preview, sha256: hash(bytes) } });
  }
  for (const path of paths.filter(p => p.includes('/docs/modules/') && p.endsWith('.md') && p !== resolve(base, 'docs/modules/index.md'))) {
    const { data: d, content } = matter(readFileSync(path, 'utf8'));
    const repoPath = relative(base, path).split('\\').join('/');
    requireThat(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id), `Invalid id: ${repoPath}`);
    requireThat(!ids.has(d.id), `Duplicate id: ${d.id}`); ids.add(d.id);
    for (const key of ['name', 'summary']) requireThat(typeof d[key] === 'string' && d[key].trim(), `Missing ${key}: ${repoPath}`);
    const url = '/' + repoPath.replace(/^docs\//, '').replace(/index\.md$/, '');
    if (d.kind === 'module') {
      const parent = d.parent ?? null;
      const directory = posix.dirname(repoPath);
      const leaf = posix.basename(directory);
      const expectedId = parent === null ? leaf : `${parent}-${leaf}`;
      const expectedDirectory = parent === null ? `docs/modules/${leaf}` : `docs/modules/${parent}/${leaf}`;
      requireThat(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(leaf) && d.id === expectedId && repoPath === `${expectedDirectory}/index.md`, `Module path mismatch: ${repoPath}`);
      requireThat(typeof d.code === 'string' && /^[A-Z]{1,4}(?:[1-9]\d*)?$/.test(d.code), `Invalid module code: ${repoPath}`);
      requireThat(!codes.has(d.code), `Duplicate module code: ${d.code}`); codes.add(d.code);
      modules.push({ id: d.id, code: d.code, parent, name: d.name, summary: d.summary, path: repoPath, url });
      continue;
    }
    requireThat(d.kind === 'variant', `Unknown kind: ${repoPath}`);
    requireThat(['A', 'B', 'C'].includes(d.variant), `Invalid variant: ${repoPath}`);
    requireThat(d.id === `${d.module}-variant-${d.variant.toLowerCase()}`, `Variant path mismatch: ${repoPath}`);
    requireThat(/^\d+\.\d+\.\d+$/.test(d.version), `Invalid version: ${repoPath}`);
    requireThat(['draft', 'published', 'deprecated'].includes(d.status), `Invalid status: ${repoPath}`);
    requireThat(typeof d.example === 'boolean', `example must be boolean: ${repoPath}`);
    requireThat(Array.isArray(d.tags) && d.tags.length && d.tags.every(t => typeof t === 'string' && t.trim()), `Invalid tags: ${repoPath}`);
    requireThat(JSON.stringify([...(d.modes || [])].sort()) === JSON.stringify(['Adaptive', 'Enforce', 'Inherit']), `Require Enforce/Inherit/Adaptive: ${repoPath}`);
    if (d.status === 'published') {
      requireThat(!d.example && d.review?.by && /^\d{4}-\d{2}-\d{2}$/.test(d.review?.date) && d.review?.evidence, `Published requires real designer approval: ${repoPath}`);
    }
    for (const section of ['Applicable Scenarios', 'Page Structure', 'Enforce', 'Inherit', 'Adaptive', 'Business Preservation', 'Exceptions', 'References', 'Open Questions']) {
      const translated = { Enforce: '固定规则', Inherit: '视觉与业务来源', Adaptive: '随屏幕调整' }[section];
      requireThat(content.includes(`## ${section}\n`) || (translated && content.includes(`## ${translated}\n`)), `Missing section ${section}: ${repoPath}`);
    }
    requireThat(typeof d.preview === 'string' && /^\/references\/[a-z0-9/-]+\.(png|webp|jpe?g|svg)$/.test(d.preview), `Preview must be a local reference: ${repoPath}`);
    const imagePath = 'docs/public' + d.preview, absoluteImage = resolve(base, imagePath);
    requireThat(existsSync(absoluteImage) && !lstatSync(absoluteImage).isSymbolicLink(), `Missing/unsafe preview: ${imagePath}`);
    const bytes = readFileSync(absoluteImage);
    requireThat(bytes.length < 1024 * 1024, `Preview must be <1 MiB for MCP inline transport: ${imagePath}`);
    if (d.preview.endsWith('.svg')) requireThat(!/<(?:script|foreignObject)|\bon\w+\s*=|(?:href|src)\s*=|url\s*\(/i.test(bytes.toString()), `Active or remote SVG rejected: ${imagePath}`);
    variants.push({ id: d.id, module: d.module, variant: d.variant, name: d.name, summary: d.summary, version: d.version, status: d.status, example: d.example, tags: d.tags, modes: d.modes, path: repoPath, url, preview: { path: imagePath, url: d.preview, sha256: hash(bytes) } });
  }
  const moduleById = new Map(modules.map(m => [m.id, m]));
  for (const m of modules) {
    if (m.parent === null) {
      requireThat(/^[A-Z]{1,4}$/.test(m.code), `Top-level code must be letters: ${m.id}`);
      continue;
    }
    requireThat(moduleById.get(m.parent)?.parent === null, `Submodule requires a top-level parent: ${m.id}`);
    const prefix = moduleById.get(m.parent).code;
    requireThat(m.code.startsWith(prefix) && /^[1-9]\d*$/.test(m.code.slice(prefix.length)), `Submodule code must use parent prefix: ${m.id}`);
  }
  const variantById = new Map(variants.map(v => [v.id, v]));
  for (const v of variants) {
    const module = moduleById.get(v.module);
    requireThat(module, `Unknown module: ${v.id}`);
    v.code = `${module.code}-${v.variant}`;
    const suffix = `variant-${v.variant.toLowerCase()}`;
    requireThat(v.path === `${posix.dirname(module.path)}/${suffix}/index.md`, `Variant path mismatch: ${v.path}`);
    const parentId = `${module.parent}-${suffix}`;
    v.parentVariant = variantById.has(parentId) ? parentId : null;
    v.childVariants = modules.filter(m => m.parent === v.module).map(m => {
      const child = variantById.get(`${m.id}-${suffix}`);
      requireThat(child, `Missing child variant ${m.id}-${suffix} for ${v.id}`);
      if (v.status === 'published') requireThat(child.status === 'published', `Published parent ${v.id} requires published child ${child.id}`);
      return child.id;
    });
  }
  const digest = createHash('sha256');
  for (const path of paths) digest.update(relative(base, path)).update('\0').update(readFileSync(path)).update('\0');
  return { schemaVersion: 2, libraryVersion: config.libraryVersion, repository: config.repository, contentRevision: digest.digest('hex'), agentWorkflow, importSkills, designStandards, modules, variants };
}
export const serialize = catalog => JSON.stringify(catalog, null, 2) + '\n';
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const output = serialize(buildCatalog());
  const path = resolve(root, 'docs/catalog.json');
  if (process.argv.includes('--check')) requireThat(existsSync(path) && readFileSync(path, 'utf8') === output, 'catalog.json is stale. Run npm run catalog and commit the result.');
  else writeFileSync(path, output);
  console.log(`Library structure valid; catalog ${process.argv.includes('--check') ? 'matches' : 'generated'}.`);
}
