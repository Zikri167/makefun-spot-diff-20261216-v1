// Local preview server for The Clockwork Observatory.
// Serves game/ as plain static files so the entry plays exactly as handed
// in: node serve.ts, then open the printed address in desktop Chrome.

import { readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), 'game');
const port = Number(process.env.PORT ?? 8080);

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const server = createServer((request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  const wanted = url.pathname === '/' ? '/index.html' : url.pathname;
  const path = normalize(join(root, wanted));
  if (!path.startsWith(root)) {
    response.writeHead(403).end('outside the observatory');
    return;
  }
  try {
    if (!statSync(path).isFile()) throw new Error('not a file');
    response.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' });
    response.end(readFileSync(path));
  } catch {
    response.writeHead(404, { 'content-type': 'text/plain' });
    response.end('no such star chart');
  }
});

server.listen(port, () => {
  console.log(`The Clockwork Observatory is open at http://localhost:${port}/`);
});
