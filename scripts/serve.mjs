// Servidor local com as regras de rota do Cloudflare Pages. Com --watch, refaz o build ao salvar.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const raiz = path.resolve(import.meta.dirname, '..');
const dist = path.join(raiz, 'dist');
const porta = Number(process.env.PORT || 4176);
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
// Mesmos cabeçalhos de segurança da produção (primeiro bloco de public/_headers).
const seguranca = Object.fromEntries(fs.readFileSync(path.join(raiz, 'public/_headers'), 'utf8').split(/\n(?=\/)/)[0].split('\n').slice(1).filter((l) => l.includes(':')).map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
const montar = () => spawnSync(process.execPath, [path.join(raiz, 'scripts/build.mjs')], { stdio: 'inherit' });

if (process.argv.includes('--watch')) {
  montar();
  let t;
  for (const pasta of ['src', 'public']) fs.watch(path.join(raiz, pasta), { recursive: true }, () => { clearTimeout(t); t = setTimeout(montar, 150); });
}
http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let alvo = path.join(dist, path.normalize(url));
  if (!alvo.startsWith(dist)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(alvo) && fs.statSync(alvo).isDirectory()) {
    if (!url.endsWith('/')) { res.writeHead(308, { Location: url + '/' }).end(); return; }
    alvo = path.join(alvo, 'index.html');
  }
  const ok = fs.existsSync(alvo);
  if (!ok) alvo = path.join(dist, '404.html');
  res.writeHead(ok ? 200 : 404, { ...seguranca, 'Content-Type': tipos[path.extname(alvo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(alvo).on('error', () => res.end()).pipe(res);
}).listen(porta, () => console.log(`http://localhost:${porta}`));
