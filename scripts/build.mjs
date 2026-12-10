// Monta dist/ e confere se todos os links e arquivos internos existem.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const raiz = path.resolve(import.meta.dirname, '..');
const dist = path.join(raiz, 'dist');
const site = (process.env.SITE_URL || 'https://grao.amsaf.com.br').replace(/\/$/, '');

await fs.rm(dist, { recursive: true, force: true });
await fs.cp(path.join(raiz, 'public'), dist, { recursive: true });

const ler = (f) => fs.readFile(path.join(raiz, f));
const resumo = crypto.createHash('sha1').update(await ler('public/estilo.css'));
for (const f of (await fs.readdir(path.join(raiz, 'public/js'))).sort()) resumo.update(await ler(`public/js/${f}`));
const versao = resumo.digest('hex').slice(0, 8);
const { documento } = await import('../src/lib/html.mjs');

const paginas = [];
for (const f of (await fs.readdir(path.join(raiz, 'src/pages'))).filter((f) => f.endsWith('.mjs')).sort()) {
  const exportado = (await import(`../src/pages/${f}`)).default;
  paginas.push(...[exportado].flat());
}
for (const p of paginas) {
  const saida = path.join(dist, p.arquivo ?? path.join(p.caminho, 'index.html'));
  await fs.mkdir(path.dirname(saida), { recursive: true });
  await fs.writeFile(saida, documento({ ...p, site, versao }));
}

// Conferência de links internos.
const faltando = new Set();
for (const p of paginas) {
  const html = await fs.readFile(path.join(dist, p.arquivo ?? path.join(p.caminho, 'index.html')), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const s of html.matchAll(/srcset="([^"]+)"/g)) refs.push(...s[1].split(',').map((x) => x.trim().split(' ')[0]));
  for (const r of refs) {
    const alvo = path.join(dist, r.endsWith('/') ? r + 'index.html' : r);
    await fs.access(alvo).catch(() => faltando.add(`${p.caminho} -> ${r}`));
  }
}
if (faltando.size) { console.error('Referências quebradas:\n' + [...faltando].join('\n')); process.exit(1); }
console.log(`${paginas.length} páginas em dist/ (${site})`);
