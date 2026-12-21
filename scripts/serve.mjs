/** Serves dist on this computer with the rules of vercel.json, so routes, headers and missing files can be checked before hosting. */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
const root = new URL('../dist/', import.meta.url).pathname; const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.png': 'image/png', '.ttf': 'font/ttf', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };
const rx = (s) => new RegExp(`^${s.replace(/:(\w+)\*/g, '.*')}$`);
const file = async (p) => { const f = normalize(join(root, p)); if (!f.startsWith(root)) return null; try { return (await stat(f)).isFile() ? f : null; } catch { return null; } };
export const server = () => createServer(async (q, r) => {
  const path = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (!['GET', 'HEAD'].includes(q.method)) { r.writeHead(405).end(); return; }
  let f = await file(path === '/' ? '/index.html' : path), code = 200; if (!f) { const w = cfg.rewrites.find((x) => rx(x.source).test(path)); if (w) f = await file(w.destination); } if (!f) { f = await file('/404.html'); code = 404; }
  const h = { 'Content-Type': TYPE[extname(f)] ?? 'application/octet-stream' }; for (const b of cfg.headers) if (rx(b.source).test(path)) for (const x of b.headers) h[x.key] = x.value; r.writeHead(code, h); r.end(q.method === 'HEAD' ? undefined : await readFile(f));
});
if (process.argv[1] === new URL(import.meta.url).pathname) { const port = Number(process.env.PORT ?? 4173); server().listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`)); }
