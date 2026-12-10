import { foto, dobra, reais } from '../lib/html.mjs';
import { categorias, itens, momentos, rotulos } from '../data/cardapio.mjs';

const m0 = momentos[0];
const metade = (id, lado) =>
  `<a class="dupla-${lado}" href="#${id}" data-item="${id}">${foto(itens[id].foto, { sizes: '(max-width: 820px) 50vw, 26vw' })}<span><strong>${itens[id].nome}</strong> <b>${reais(itens[id].preco)}</b></span></a>`;

// Vegano já inclui "sem leite": não repete na linha.
const frase = (tags) => {
  const t = (tags.includes('v') ? tags.filter((x) => x !== 'sl') : tags).map((x) => rotulos[x].toLowerCase()).join(', ');
  return t && t[0].toUpperCase() + t.slice(1);
};

const linha = (i) => `<li data-tags="${i.tags.join(' ')}"><a class="linha" href="#${i.id}" id="${i.id}" data-item="${i.id}">
      ${foto(i.foto, { sizes: '130px', classe: 'linha-mini', alt: '', mini: true })}
      <span class="linha-nome">${i.nome}</span><span class="linha-preco">${reais(i.preco)}</span>
      <span class="linha-desc">${i.desc}</span>${i.tags.length ? `<span class="linha-tags">${frase(i.tags)}</span>` : ''}
    </a></li>`;

const dados = {
  itens: Object.fromEntries(Object.entries(itens).map(([k, i]) => [k, { ...i, frase: frase(i.tags), html: foto(i.foto, { sizes: '(max-width: 820px) 100vw, 460px' }) }])),
  ordem: categorias.map((c) => c.itens.map((i) => i.id)),
  nomes: categorias.map((c) => c.nome),
  momentos,
};

const corpo = `
<section class="cardapio-abre campo-barro">
  <div class="cardapio-titulo">
    <h1>Cardápio</h1>
    <p>Não sabe o que pedir? Conte qual é o seu momento, e a gente monta o par.</p>
    <div class="momentos" role="radiogroup" aria-label="Qual é o seu momento?">${momentos.map((m, i) => `<button type="button" role="radio" aria-checked="${i === 0}" tabindex="${i ? -1 : 0}" data-momento="${i}">${m.nome}</button>`).join('')}</div>
  </div>
  <div class="dupla">
    ${metade(m0.a, 'a')}
    <span class="dupla-e" aria-hidden="true">&amp;</span>
    ${metade(m0.b, 'b')}
    <p class="dupla-por" aria-live="polite"><span data-por>${m0.por}</span> <b data-soma>Os dois: ${reais(itens[m0.a].preco + itens[m0.b].preco)}</b></p>
  </div>
</section>
${dobra('barro')}

<div class="barra">
  <nav class="cats" aria-label="Categorias do cardápio">${categorias.map((c) => `<a href="#${c.id}" data-cat="${c.id}" aria-label="${c.nome}"><span class="cats-longo">${c.nome}</span><span class="cats-curto">${c.curto}</span></a>`).join('')}</nav>
</div>

<div class="filtros" role="group" aria-label="Filtrar o cardápio"><span>Mostrar só:</span>${Object.entries(rotulos).map(([k, t]) => `<button type="button" aria-pressed="false" data-filtro="${k}">${t.toLowerCase()}</button>`).join('')}<span class="filtros-conta" role="status" data-conta></span><span class="filtros-dica">Toque num item para ver a foto e o par que combina.</span></div>

${categorias
  .map(
    (c, i) => `<section class="cat campo-${c.campo}" id="${c.id}" aria-labelledby="t-${c.id}">
  <div class="cat-palco"><div class="cat-foto">${foto(c.capa, { sizes: '(max-width: 820px) 100vw, 42vw' })}</div></div>
  <div class="cat-lista">
    <h2 id="t-${c.id}">${c.nome}</h2>
    <p class="cat-frase">${c.frase}</p>
    <ul>
    ${c.itens.map(linha).join('\n    ')}
    </ul>
    <p class="cat-vazia" hidden>Nada por aqui com esse filtro.</p>
  </div>
</section>${categorias[i + 1] ? `\n${dobra(c.campo, i % 2 === 1)}` : ''}`,
  )
  .join('\n')}

<section class="cardapio-fim">
  <p>Tem alergia ou alguma restrição? Avise no balcão. A cozinha é uma só e trabalha com trigo, leite, ovos e castanhas.</p>
  <p>Produtos e preços são fictícios, para demonstração. <a href="/visite/#conversa">Falar com a gente</a></p>
</section>

<dialog class="ficha" aria-labelledby="ficha-nome">
  <button class="ficha-fecha" type="button" data-fecha>Fechar</button>
  <div class="ficha-foto"></div>
  <div class="ficha-txt">
    <div class="ficha-topo"><h2 id="ficha-nome" tabindex="-1"></h2><b class="ficha-preco"></b></div>
    <p class="ficha-desc"></p>
    <p class="ficha-mais"></p>
    <p class="ficha-tags"></p>
    <a class="ficha-par" href="#"><span class="ficha-e" aria-hidden="true">&amp;</span><span class="ficha-par-foto"></span><span class="ficha-par-txt">fica ainda melhor com <strong></strong></span></a>
    <div class="ficha-anda"><button type="button" data-anda="-1">Anterior</button><span data-pos></span><button type="button" data-anda="1">Próximo</button></div>
  </div>
</dialog>
<script type="application/json" data-cardapio>${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>
`;

export default {
  caminho: '/cardapio/',
  titulo: 'Cardápio',
  descricao: 'Cafés especiais, bebidas geladas, confeitaria artesanal e brunch da Grão & Afeto, com descrições e preços.',
  corpo,
  classe: 'p-cardapio',
  scripts: ['cardapio'],
};
