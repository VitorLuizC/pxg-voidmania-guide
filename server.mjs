import { createServer } from 'node:http';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { extname, join, sep } from 'node:path';

/** @typedef {[status: number, type: string, headers: Record<string, string>, body: string | Buffer]} Reply */

const TEXT = 'text/plain; charset=utf-8';

/** @type {Record<string, string>} */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': TEXT,
};

/** @type {Record<number, string>} */
const REASONS = { 200: 'OK', 400: 'Bad Request', 404: 'Not Found', 405: 'Method Not Allowed' };

const port = Number.parseInt(process.argv[2] ?? process.env.PORT ?? '', 10) || 8082;
const root = realpathSync(process.env.PUBLIC_DIR || 'public');

/**
 * @param {string} pathname
 * @returns {string | null}
 */
function resolve(pathname) {
  if (!/^\/[A-Za-z0-9/._-]*$/.test(pathname)) return null;
  const segments = pathname.slice(1).split('/').filter(Boolean);
  if (segments.some((s) => s.startsWith('.'))) return null;
  try {
    let file = join(root, ...segments);
    if (statSync(file).isDirectory()) file = join(file, 'index.html');
    file = realpathSync(file);
    return file.startsWith(root + sep) && statSync(file).isFile() ? file : null;
  } catch {
    return null;
  }
}

/**
 * @param {string} method
 * @param {string} target
 * @returns {Reply}
 */
function route(method, target) {
  if (method !== 'GET' && method !== 'HEAD') return [405, TEXT, { Allow: 'GET, HEAD' }, 'Method Not Allowed'];
  const file = resolve(target.split(/[?#]/)[0]);
  if (file) {
    try {
      return [200, MIME[extname(file).toLowerCase()] ?? 'application/octet-stream', {}, readFileSync(file)];
    } catch {}
  }
  return [404, TEXT, {}, 'Not Found'];
}

createServer((req, res) => {
  const method = req.method ?? 'GET';
  /** @type {Reply} */
  const [status, type, extra, body] = req.url?.startsWith('/')
    ? route(method, req.url)
    : [400, TEXT, {}, 'Bad Request'];
  const data = Buffer.from(body);
  console.log(`${method} ${req.url} -> ${status} ${REASONS[status]}`);
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': data.length,
    ...extra,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    Connection: 'close',
  });
  res.end(method === 'HEAD' ? undefined : data);
}).listen(port, '127.0.0.1', () => console.log(`Servindo ${root} em http://127.0.0.1:${port}/`));
