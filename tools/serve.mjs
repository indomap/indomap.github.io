import { createReadStream, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';

import { aviationHandler } from './aviation.mjs';
import { flightHistory } from './cgk-history.mjs';
const aviation=aviationHandler(process.env.AERODATABOX_KEY,fetch,flightHistory(new URL('../raw/cgk-history.json',import.meta.url)));
const root = new URL('../', import.meta.url);
// index.html, sw.js dan app.js dibuat oleh build, tidak disimpan di Git.
for (const made of ['index.html', 'sw.js', 'app.js']) {
  if (!existsSync(new URL(made, root))) {
    console.error(made + ' belum ada. Jalankan dulu: npm ci && npm run build');
    process.exit(1);
  }
}
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json',
  '.gz': 'application/gzip'
};

// Hanya berkas publik diorama. Jangan sajikan raw, kode sumber, atau metadata Git.
const pages = new Set(['index.html', 'app.js', 'assets/transport.js', 'v1-canvas.html', '404.html', 'visits.js', 'embed.js', 'sw.js', 'robots.txt', 'sitemap.xml', 'THIRD_PARTY_NOTICES.txt']);
const asset = /^assets\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|webp|png|jpg|json|webmanifest|txt|bin\.gz)$|^assets\/(?:model|modules)\/[\w-]+\.js$/;
const cityMap = /^regions\/[a-z0-9-]+\/[a-z0-9-]+\/map\/(?:(?:tiles|small-houses)\/[-\d_]+|overview|infra|city|village)\.bin\.gz$/;
const dataset = /^data\/[\w-]+\.bin\.gz$/;

const port=Number(process.env.PORT??8080);
createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  }
  const path = req.url.split('?')[0];
  if(path==='/api/cgk/live'||path==='/api/cgk/schedule'){
    if(req.method!=='GET'||req.headers['sec-fetch-site']==='cross-site')return res.writeHead(403).end();
    return aviation(path.split('/').pop(),res);
  }
  const file = path === '/' ? 'index.html' : path.slice(1);
  if (!pages.has(file) && !asset.test(file) && !dataset.test(file) && !cityMap.test(file)) {
    return res.writeHead(404).end();
  }
  const stream = createReadStream(new URL(file, root));
  stream.on('error', () => {
    if (res.headersSent) res.destroy();
    else res.writeHead(404).end();
  });
  res.on('close', () => stream.destroy());
  stream.on('open', () => {
    // Aplikasi mendekompresi berkas .bin.gz sendiri.
    res.writeHead(200, { 'Content-Type': types[extname(file)], 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') res.end();
    else stream.pipe(res);
  });
}).listen(port, '127.0.0.1', () => console.log('INDOMAP http://127.0.0.1:'+port+'/'));
