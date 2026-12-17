// Runs after `ng build`. In the static output folder it:
//  - writes 404.html (a copy of the client-rendered shell) so static hosts show the branded 404 page
//  - writes robots.txt, and sitemap.xml when a production domain is configured in src/environments/site.json
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { siteUrl } = JSON.parse(readFileSync(join(root, 'src', 'environments', 'site.json'), 'utf8'));
const baseUrl = String(siteUrl ?? '').replace(/\/+$/, '');

const out = join(root, 'dist/care-n-cure/browser');
if (!existsSync(out)) {
  console.error('postbuild: no build output found. Run `ng build` first.');
  process.exit(1);
}

function prerenderedRoutes(dir) {
  const routes = [];
  const walk = (current) => {
    for (const entry of readdirSync(current)) {
      const full = join(current, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
      } else if (entry === 'index.html') {
        const rel = relative(dir, current).split(sep).join('/');
        routes.push(rel === '' ? '/' : `/${rel}`);
      }
    }
  };
  walk(dir);
  return routes.sort();
}

const shell = join(out, 'index.csr.html');
if (existsSync(shell)) {
  copyFileSync(shell, join(out, '404.html'));
}

const routes = prerenderedRoutes(out);
const robots = ['User-agent: *', 'Allow: /'];

if (baseUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((r) => `  <url><loc>${baseUrl}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  writeFileSync(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots.push(`Sitemap: ${baseUrl}/sitemap.xml`);
}

writeFileSync(join(out, 'robots.txt'), robots.join('\n') + '\n');
console.log(
  `postbuild: ${relative(root, out)} — ${routes.length} prerendered routes, 404.html, robots.txt` +
    (baseUrl ? ', sitemap.xml' : ' (no sitemap: siteUrl not set)'),
);
