// Small static file server for checking the built site locally, the way a static host serves it
// (compression, long caching for hashed assets, real 404 status).
// Usage: node scripts/serve-static.mjs [dist-folder] [port]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { brotliCompressSync, gzipSync, constants } from 'node:zlib';

const dir = resolve(process.argv[2] ?? 'dist/care-n-cure/browser');
const port = Number(process.argv[3] ?? 4400);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
};
const compressible = new Set(['.html', '.js', '.css', '.svg', '.json', '.txt', '.xml', '.webmanifest']);
const cache = new Map();

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(/^([/\\])+/, '');
  let file = join(dir, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  let status = 200;
  if (!file.startsWith(dir) || !existsSync(file)) {
    file = join(dir, '404.html');
    status = 404;
  }
  const ext = extname(file);
  const headers = { 'Content-Type': types[ext] ?? 'application/octet-stream', Vary: 'Accept-Encoding' };
  // Hashed bundles never change; HTML must always be revalidated.
  headers['Cache-Control'] = /-[A-Z0-9]{8}\.(js|css)$/.test(file) || file.includes(`${join('media', '')}`)
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  let body = readFileSync(file);
  const accept = String(req.headers['accept-encoding'] ?? '');
  if (compressible.has(ext)) {
    const encoding = accept.includes('br') ? 'br' : accept.includes('gzip') ? 'gzip' : null;
    if (encoding) {
      const key = `${file}:${encoding}`;
      if (!cache.has(key)) {
        cache.set(
          key,
          encoding === 'br'
            ? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } })
            : gzipSync(body, { level: 9 }),
        );
      }
      body = cache.get(key);
      headers['Content-Encoding'] = encoding;
    }
  }
  res.writeHead(status, headers);
  res.end(body);
}).listen(port, () => console.log(`Serving ${dir} at http://localhost:${port}`));
