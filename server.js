import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import communityHandler from './api/community.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4'
};

async function bodyOf(req) {
  if (!['POST', 'PUT', 'PATCH'].includes(req.method)) return undefined;
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 5 * 1024 * 1024) {
      const error = new Error('Request body too large');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  if (!size) return {};
  const raw = Buffer.concat(chunks).toString('utf8');
  const type = String(req.headers['content-type'] || '');
  if (type.includes('application/json')) return JSON.parse(raw);
  return raw;
}

function responseAdapter(res) {
  return {
    setHeader: (...args) => res.setHeader(...args),
    status(code) { res.statusCode = code; return this; },
    json(value) {
      if (!res.headersSent) res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify(value));
      return this;
    },
    send(value) {
      res.end(value);
      return this;
    },
    end(value) {
      res.end(value);
      return this;
    }
  };
}

async function serveStatic(req, res, pathname) {
  let requested;
  try {
    requested = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Bad request');
    return;
  }
  let file = path.resolve(dist, '.' + requested);
  if (!file.startsWith(dist + path.sep) && file !== path.join(dist, 'index.html')) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const info = await stat(file);
    if (info.isDirectory()) file = path.join(file, 'index.html');
    const bytes = await readFile(file);
    res.writeHead(200, {
      'Content-Type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': path.basename(file) === 'index.html'
        ? 'no-cache'
        : (/^\/assets\/.*[.-][A-Za-z0-9_-]{8,}\.[^/]+$/.test(requested)
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=0, must-revalidate')
    });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch {
    if (path.extname(pathname)) {
      res.writeHead(404).end('Not found');
      return;
    }
    const html = await readFile(path.join(dist, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : html);
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  if (url.pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'the-circle-community' }));
    return;
  }
  if (url.pathname === '/api/community') {
    try {
      req.query = Object.fromEntries(url.searchParams.entries());
      req.body = await bodyOf(req);
      await communityHandler(req, responseAdapter(res));
      if (!res.writableEnded) res.end();
    } catch (error) {
      const status = error.statusCode || 400;
      if (!res.headersSent) res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: status === 413 ? 'La solicitud supera el tamaño permitido.' : 'No se pudo procesar la solicitud.' }));
    }
    return;
  }
  if (url.pathname.startsWith('/api/')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'API route not found' }));
    return;
  }
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405).end('Method not allowed');
    return;
  }
  await serveStatic(req, res, url.pathname);
});

const port = Number(process.env.PORT || 10000);
server.listen(port, '0.0.0.0', () => {
  console.log('THE CIRCLE server listening on port ' + port);
});
