import { readFile, readdir } from 'node:fs/promises';

// Run against an already-built local Next server. GET/HEAD only; never submits forms.
const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:3000');
const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname);
if (!isLoopback) throw new Error('Use this production audit against a local staging build.');
const originals = new Set(['arlotechnologies.in', 'www.arlotechnologies.in', 'arlotechnologies.com', 'www.arlotechnologies.com', origin.hostname]);
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)=(?:"([^"]*)"|'([^']*)')/g)].map(([, name, double, single]) => [name, double ?? single]));
const unescapeHtml = (s) => s.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const splitUrls = (html) => [...html.matchAll(/<loc>(.*?)<\/loc>/gs)].map(([, url]) => new URL(unescapeHtml(url)).pathname);
const sitemap = await fetch(new URL('/sitemap.xml', origin), { signal: AbortSignal.timeout(30000) });
if (!sitemap.ok) throw new Error(`Sitemap returned HTTP ${sitemap.status}`);
const sitemapPaths = new Set(splitUrls(await sitemap.text()));
const poolSize = 8;
const routes = new Set(sitemapPaths);
const queue = [];
const pages = new Map();
const requestedAssets = new Map();

function localPath(input, parent) {
  if (!input || input.startsWith('#')) return;
  try {
    const href = new URL(unescapeHtml(input), new URL(parent, origin));
    if (!['http:', 'https:'].includes(href.protocol) || !originals.has(href.hostname)) return;
    return href.pathname;
  } catch { return; }
}

function addAsset(input, parent) {
  if (!input) return;
  let source = input;
  if (source.startsWith('/_next/image?')) {
    source = new URL(unescapeHtml(input), origin).searchParams.get('url');
  }
  const asset = localPath(source, parent);
  if (!asset || !asset.startsWith('/')) return;
  if (!requestedAssets.has(asset)) requestedAssets.set(asset, new Set());
  requestedAssets.get(asset).add(parent);
}

async function filePages(dir, prefix = '') {
  const children = await readdir(dir, { withFileTypes: true });
  if (children.some((file) => file.name === 'page.tsx') && !prefix.includes('[')) routes.add(prefix || '/');
  await Promise.all(children.filter((file) => file.isDirectory() && !file.name.startsWith('_')).map((file) => filePages(`${dir}/${file.name}`, `${prefix}/${file.name}`)));
}

const checkRoute = async (path) => {
  try {
    const reply = await fetch(new URL(path, origin), { redirect: 'manual', signal: AbortSignal.timeout(20000) });
    const info = { status: reply.status, where: reply.headers.get('location'), canonical: null, h1: 0, linkedFrom: [] };
    pages.set(path, info);
    if (!(reply.ok && (reply.headers.get('content-type') ?? '').includes('text/html'))) return;
    const html = (await reply.text()).replace(/<script\b[\s\S]*?<\/script>/gi, '');
    info.h1 = (html.match(/<h1\b/gi) ?? []).length;
    const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => attributes(tag)).find((a) => a.rel === 'canonical');
    if (canonical?.href) info.canonical = unescapeHtml(canonical.href);
    for (const [tag] of html.matchAll(/<(?:a|img|source|video)\b[^>]*>/gi)) {
      const a = attributes(tag);
      if (tag.startsWith('<a')) {
        const link = localPath(a.href, path);
        if (!link || link.startsWith('/api/') || link.startsWith('/auth/') || link === '/sitemap.xml') continue;
        if (/\.(?:pdf|svg|png|webp|mp4)$/i.test(link)) addAsset(link, path);
        else if (!routes.has(link)) {
          routes.add(link);
          queue.push(link);
        }
      } else {
        addAsset(a.src, path);
        addAsset(a.poster, path);
        for (const entry of (a.srcset ?? a.srcSet ?? '').split(',')) addAsset(entry.trim().split(/\s/)[0], path);
      }
    }
  } catch (error) { pages.set(path, { status: 0, error: error.message }); }
};

await filePages('src/app');
try {
  const previous = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'));
  for (const path of Object.keys(previous.routes ?? {})) if (!path.startsWith('/_') && path !== '/robots.txt' && path !== '/sitemap.xml') routes.add(path);
} catch { /* Static directory and sitemap still provide known public pages. */ }
queue.push(...routes);
while (queue.length) await Promise.all(queue.splice(0, poolSize).map(checkRoute));
const unreachable = [...pages].filter(([, page]) => !page.status || page.status >= 400);
const sitemapIssues = [...sitemapPaths].filter((path) => pages.get(path)?.status !== 200);
const canonicalIssues = [...sitemapPaths].flatMap((path) => {
  const canonical = pages.get(path)?.canonical;
  if (!canonical) return [{ path, value: null }];
  try {
    const url = new URL(canonical, 'https://arlotechnologies.in/');
    if (url.hostname !== 'arlotechnologies.in' || url.pathname !== path) return [{ path, value: canonical }];
  } catch { return [{ path, value: canonical }]; }
  return [];
});
const assets = [...requestedAssets];
const failedAssets = [];
for (let offset = 0; offset < assets.length; offset += poolSize) {
  await Promise.all(assets.slice(offset, offset + poolSize).map(async ([path, from]) => {
    try {
      const result = await fetch(new URL(path, origin), { method: 'HEAD', signal: AbortSignal.timeout(15000), redirect: 'follow' });
      if (!result.ok) failedAssets.push({ path, status: result.status, from: [...from].slice(0, 4) });
    } catch (error) { failedAssets.push({ path, error: error.message, from: [...from].slice(0, 4) }); }
  }));
}
console.log(JSON.stringify({
  routes: pages.size,
  statuses: Object.fromEntries([...pages.values()].reduce((counts, { status }) => counts.set(status, (counts.get(status) ?? 0) + 1), new Map())),
  sitemapPages: sitemapPaths.size,
  sitemapIssues,
  unreachable,
  canonicalIssues,
  pagesWithNoOrMultipleH1: [...pages].filter(([, p]) => p.status === 200 && p.h1 !== 1).map(([path, page]) => [path, page.h1]),
  redirects: [...pages].filter(([, p]) => p.status >= 300 && p.status < 400).map(([path, page]) => [path, page.where]),
  assets: assets.length,
  failedAssets,
}, null, 2));
if (sitemapIssues.length || [...pages.values()].some(({ status }) => !status || status >= 500)) process.exitCode = 1;
