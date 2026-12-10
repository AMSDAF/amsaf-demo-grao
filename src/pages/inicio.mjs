import { foto, seta, dobra, reais } from '../lib/html.mjs';
import { categorias, itens, pares } from '../data/cardapio.mjs';
import { casa } from '../data/casa.mjs';

const p0 = pares[0];
const destaques = [
  ['rolinho-de-canela', 'd1', '50% 92%', 'Sai às 9h. Às 10h, já era.', '(max-width: 760px) 78vw, 40vw'],
  ['cafe-com-creme', 'd2', '50% 48%', 'Não misture. Confie.', '(max-width: 760px) 78vw, 26vw'],
  ['torrada-de-abacate', 'd3', '50% 62%', 'O brunch que virou costume.', '(max-width: 760px) 78vw, 28vw'],
];
const espia = [
  ['a-balcao', 'O balcão, às nove'],
  ['a-jardim', 'O pátio, com ou sem sol'],
  ['a-manha', 'A mesa que todo mundo quer'],
  ['a-recados', 'O mural de bilhetes'],
  ['a-janela', 'A bancada da janela'],
  ['a-gato', 'Caramelo, sócio majoritário'],
];
const menor = (c) => Math.min(...c.itens.map((i) => i.preco));

const corpo = `
<section class="abre" data-campo="${p0.campo}" aria-label="Apresentação">
  <svg class="defs" aria-hidden="true"><defs>
    <clipPath id="dobra-v" clipPathUnits="objectBoundingBox"><path d="M.17 0C.02 .24 .02 .36 .1 .52S.21 .8 .05 1H1V0Z"/></clipPath>
    <clipPath id="dobra-h" clipPathUnits="objectBoundingBox"><path d="M0 .02C.22 -.01 .36 .1 .56 .1S.84 .03 1 .05V1H0Z"/></clipPath>
    <clipPath id="dobra-anda" clipPathUnits="objectBoundingBox"><path d="M0 0H1V1H0Z"/></clipPath>
  </defs></svg>
  <div class="abre-texto">
    <h1>Seu momento merece um bom&nbsp;café.</h1>
    <p>Cafés especiais, sabores artesanais e encontros que fazem bem.</p>
    <div class="acoes"><a class="botao" href="/cardapio/">Ver o cardápio</a><a class="ligacao" href="/visite/">Planejar a visita ${seta}</a></div>
  </div>
  <div class="abre-foto">${pares.map((p, i) => `<div class="camada"${i ? ' hidden' : ''}>${foto(p.foto, { sizes: '(max-width: 820px) 100vw, 58vw', pos: p.pos, prioridade: i === 0, sob: i > 0 })}</div>`).join('')}</div>
  <div class="par">
    <p class="par-momento" data-par-momento>${p0.momento}</p>
    <button class="par-e" type="button" aria-label="Trocar o par: outro momento, outro pedido"><span aria-hidden="true">&amp;</span></button>
    <a class="par-item" href="/cardapio/#${p0.item}" data-par-item><span>${p0.rotulo}</span><b>${reais(itens[p0.item].preco)}</b></a>
    <span class="par-dica" aria-hidden="true">toque no &amp; para trocar</span>
    <p class="so-leitor" aria-live="polite" data-par-fala></p>
  </div>
  <script type="application/json" data-pares>${JSON.stringify(pares.map(({ momento, item, rotulo, campo }) => ({ momento, item, rotulo, campo, preco: itens[item].preco })))}</script>
</section>

<section class="chega">
  <div class="chega-fala">
    <h2>Chega mais. Acabou de sair do forno.</h2>
    <p>Três pedidos que a gente faria no seu lugar, se fosse a sua primeira vez aqui.</p>
  </div>
  <div class="chega-fila" tabindex="0" role="group" aria-label="Três sugestões da casa">
    ${destaques.map(([id, cl, pos, fala, sizes]) => `<a class="prato ${cl}" href="/cardapio/#${id}">${foto(itens[id].foto, { sizes, pos })}<span class="prato-txt"><strong>${itens[id].nome}</strong><b>${reais(itens[id].preco)}</b><span>${fala}</span></span></a>`).join('\n    ')}
  </div>
</section>

${dobra('creme')}
<section class="portas campo-trigo">
  <div class="portas-txt">
    <h2>O cardápio tem quatro portas. Entre por qualquer uma.</h2>
    <ul class="portas-lista">
      ${categorias.map((c, i) => `<li><a href="/cardapio/#${c.id}" data-porta="${i}">${foto(c.capa, { sizes: '(max-width: 820px) 96px, 1px', classe: 'porta-mini', alt: '', mini: true })}<span class="porta-nome">${c.nome}</span><span class="porta-info">${c.itens.length} opções, a partir de ${reais(menor(c))}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
  <div class="portas-palco" aria-hidden="true">${categorias.map((c, i) => `<div class="${i ? '' : 'ativo'}">${foto(c.capa, { sizes: '(max-width: 820px) 1px, 40vw', alt: '', pos: c.id === 'cafes' ? '76% 50%' : c.id === 'confeitaria' ? '50% 90%' : undefined })}</div>`).join('')}</div>
</section>
${dobra('trigo', true)}

<section class="dentro campo-mata">
  <div class="dentro-fala">
    <h2>Tem wi-fi. Mas repare: quase ninguém pede a senha.</h2>
    <div>
      <p>Um pátio com plantas, uma bancada na janela, um mural de bilhetes e um gato caramelo que escolhe com quem vai dormir. A casa é pequena de propósito.</p>
      <a class="ligacao" href="/cafeteria/">Conhecer a cafeteria ${seta}</a>
    </div>
  </div>
  <div class="espia" tabindex="0" role="group" aria-label="Fotos da cafeteria. Deslize para o lado.">
    ${espia.map(([k, l]) => `<figure class="${k === 'a-manha' ? 'larga' : ''}">${foto(k, { sizes: k === 'a-manha' ? '(max-width: 760px) 110vw, 50vw' : '(max-width: 760px) 70vw, 26vw' })}<figcaption>${l}</figcaption></figure>`).join('\n    ')}
  </div>
</section>
${dobra('mata')}

<section class="vem">
  <div class="vem-fala">
    <h2 data-estado-titulo>Vem tomar um café.</h2>
    <p>${casa.endereco}, ${casa.bairro}. Não precisa reservar, a não ser que a turma seja grande.</p>
    <div class="acoes"><a class="botao" href="/visite/">Planejar a visita</a><a class="ligacao" href="/visite/#conversa">Falar com a gente ${seta}</a></div>
  </div>
  ${foto('a-vitrine', { sizes: '(max-width: 820px) 100vw, 56vw', classe: 'vem-foto' })}
</section>
`;

export default {
  caminho: '/',
  titulo: 'Grão & Afeto | Cafés especiais, confeitaria e brunch',
  descricao: 'Cafés especiais, sabores artesanais e encontros que fazem bem. Conheça o cardápio e planeje sua visita à Grão & Afeto.',
  corpo,
  classe: 'p-inicio',
  scripts: ['inicio'],
};
