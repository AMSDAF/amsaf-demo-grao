import fs from 'node:fs';
import { fotos } from '../data/fotos.mjs';
import { casa, semana } from '../data/casa.mjs';
const medidas = JSON.parse(fs.readFileSync(new URL('../data/medidas.json', import.meta.url)));

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const reais = (n) => `R$&nbsp;${n}`;

// <picture> com AVIF e JPEG. `sizes` segue o layout; `pos` ajusta o foco do recorte.
export function foto(chave, { sizes = '100vw', classe = '', pos, alt, prioridade = false, sob = false, mini = false } = {}) {
  const m = medidas[chave];
  if (!m) throw new Error(`Foto sem medidas: ${chave}`);
  const url = (w, ext) => `/img/${chave}-${w}.${ext}`;
  const src = sob ? 'data-srcset' : 'srcset';
  return `<picture${classe ? ` class="${classe}"` : ''}><source type="image/avif" ${src}="${m.larguras.map((w) => `${url(w, 'avif')} ${w}w`).join(', ')}" sizes="${sizes}"><img ${sob ? 'data-src' : 'src'}="${url(800, 'jpg')}" width="${m.w}" height="${m.h}" alt="${esc(alt ?? fotos[chave].alt)}" style="background:${m.cor};object-position:${pos ?? fotos[chave].pos}${mini && fotos[chave].perto > 1 ? `;scale:${fotos[chave].perto};transform-origin:${fotos[chave].pos}` : ''}"${prioridade ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
}

export const marca = `<svg class="marca" viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(32 20 20)"><path class="g1" d="M18.6 2.6C10.8 3.4 6 11 6 20s4.8 16.6 12.4 17.4C24 28 13.4 14 18.6 2.600Z"/><path class="g2" d="M21.6 2.600C29.2 3.4 34 11 34 20s-4.8 16.6-12.6 17.400C27 28 16.4 14 21.6 2.600Z"/></g></svg>`;
export const seta = `<svg class="seta" viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6h20M16 1.2 21.5 6 16 10.8"/></svg>`;

// Divisa entre dois campos de cor: a dobra do grão, deitada.
export const dobra = (de, inv = false) => `<svg class="dobra campo-${de}${inv ? ' inv' : ''}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V22C1120-14 930 112 520 112 270 112 120 88 0 56Z"/></svg>`;

const menu = [['/cardapio/', 'Cardápio'], ['/cafeteria/', 'Nossa cafeteria'], ['/visite/', 'Visite']];
const horarios = JSON.stringify(semana.map((d) => [d.abre, d.fecha, d.dia]));

export function documento({ caminho, titulo, descricao, corpo, classe = '', scripts = [], site, versao }) {
  const links = menu.map(([h, t]) => `<a href="${h}"${caminho === h ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const t = caminho === '/' ? titulo : `${titulo} | Grão & Afeto`;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(descricao)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#f4e7d0">
<link rel="canonical" href="${site}${caminho}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:image" content="${site}/img/compartilhar.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fontes/calistoga.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fontes/alegreya-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/estilo.css?v=${versao}">
<script src="/js/site.js?v=${versao}" defer></script>${scripts.map((s) => `\n<script src="/js/${s}.js?v=${versao}" defer></script>`).join('')}
</head>
<body class="${classe}" data-semana='${horarios}'>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <a class="logo" href="/" aria-label="Grão &amp; Afeto, página inicial">${marca}<span>Grão <i>&amp;</i> Afeto</span></a>
  <nav class="nav" aria-label="Principal">${links}</nav>
  <a class="estado" href="/visite/" data-estado hidden></a>
  <button class="abre-menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
</header>
<dialog class="menu" id="menu" aria-label="Menu">
  <div class="menu-topo"><span class="logo">${marca}<span>Grão <i>&amp;</i> Afeto</span></span><button type="button" data-fecha>Fechar</button></div>
  <nav aria-label="Menu"><a href="/"${caminho === '/' ? ' aria-current="page"' : ''}>Início</a>${links}</nav>
  <p class="menu-pe"><span data-estado-longo></span>${casa.endereco}, ${casa.bairro}</p>
</dialog>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="rodape-linha">
    <a class="logo" href="/" aria-label="Grão &amp; Afeto, página inicial">${marca}<span>Grão <i>&amp;</i> Afeto</span></a>
    <nav aria-label="Rodapé">${links}<a href="/creditos/"${caminho === '/creditos/' ? ' aria-current="page"' : ''}>Créditos</a></nav>
  </div>
  <div class="rodape-linha">
    <p>${casa.endereco}, ${casa.bairro}<br>Terça a sexta, 7h30 às 19h. Sábado, 8h às 19h. Domingo, 8h às 16h.</p>
    <p class="aviso">A Grão &amp; Afeto é uma cafeteria fictícia. Este site é um projeto demonstrativo da <a href="https://amsaf.com.br" rel="noopener">AMSAF</a>: produtos, preços, endereço e contatos são ilustrativos.</p>
  </div>
</footer>
</body>
</html>
`;
}
