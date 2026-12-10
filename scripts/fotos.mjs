// Processa as fotografias: originais/ (baixadas do Unsplash quando faltam) -> public/img + src/data/medidas.json
// Só é preciso rodar ao trocar fotografias. O build do site não depende deste script.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { fotos } from '../src/data/fotos.mjs';

const raiz = path.resolve(import.meta.dirname, '..');
const existe = (f) => fs.access(f).then(() => true, () => false);
// Um leve aquecimento comum a todas, para as fotos parecerem da mesma casa.
const TOM = [[1.03, 0, 0], [0.005, 1, 0], [0, 0.01, 0.93]];
const GRANDES = ['p-cappuccino', 'p-pessego', 'p-canela', 'p-coldbrew'];
const medidas = {};
await fs.mkdir(path.join(raiz, 'public/img'), { recursive: true });
await fs.mkdir(path.join(raiz, 'originais'), { recursive: true });

for (const [chave, { origem }] of Object.entries(fotos)) {
  const bruto = path.join(raiz, 'originais', `${origem}.jpg`);
  if (!(await existe(bruto))) {
    const r = await fetch(`https://images.unsplash.com/photo-${origem}?w=2400&q=86&fm=jpg`);
    if (!r.ok) throw new Error(`${chave}: ${r.status}`);
    await fs.writeFile(bruto, Buffer.from(await r.arrayBuffer()));
  }
  const { width, height } = await sharp(bruto).metadata();
  const base = sharp(bruto).rotate().modulate({ saturation: 0.96 }).recomb(TOM);
  const larguras = chave.startsWith('a-') || GRANDES.includes(chave) ? [160, 400, 800, 1280, 2000] : [160, 400, 800, 1280];
  for (const w of larguras) {
    const saida = path.join(raiz, 'public/img', `${chave}-${w}.avif`);
    if (!(await existe(saida))) await base.clone().resize(w).avif({ quality: w > 1300 ? 48 : 54, effort: 5 }).toFile(saida);
  }
  const jpg = path.join(raiz, 'public/img', `${chave}-800.jpg`);
  if (!(await existe(jpg))) await base.clone().resize(800).jpeg({ quality: 74, mozjpeg: true }).toFile(jpg);
  const { data } = await base.clone().resize(1, 1, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  medidas[chave] = { w: width, h: height, larguras, cor: '#' + [...data.subarray(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join('') };
}
await fs.writeFile(path.join(raiz, 'src/data/medidas.json'), JSON.stringify(medidas, null, 1) + '\n');
console.log(Object.keys(medidas).length, 'fotos');
