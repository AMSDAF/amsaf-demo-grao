import { foto, seta, dobra } from '../lib/html.mjs';

const cenas = [
  ['7h30', 'creme', 'a-massa', 'O forno acorda antes da rua', 'A primeira fornada sai com a porta ainda fechada. Quem chega cedo ganha o pão de queijo que queima os dedos.', '50% 60%'],
  ['9h', 'creme', 'a-janela', 'A bancada da janela já tem dono', 'Três banquinhos, seis vasos e a melhor luz da casa. Não dá para reservar. Dá para chegar cedo.', '50% 62%'],
  ['11h', 'trigo', 'a-jardim', 'O brunch vai para o pátio', 'A mesa comprida fica embaixo das plantas. Cabe a família, cabe o carrinho e cabe quem chegou sem avisar.', '50% 70%'],
  ['15h', 'barro', 'a-balcao', 'A hora do bolo', 'O abajur do balcão acende, o gelo tilinta e alguém sempre pergunta se o de banana já saiu. Já.', '50% 66%'],
  ['18h30', 'mata', 'a-salao', 'As últimas xícaras', 'O salão fica escuro e bonito. A gente avisa que vai fechar, mas começa a arrumar pelas mesas vazias.', '62% 60%'],
];
const graos = [
  ['Sítio Boa Espera', 'Serra da Mantiqueira', 'caramelo, laranja e flor', 'coado'],
  ['Sítio Três Porteiras', 'Cerrado Mineiro', 'chocolate, castanha e melaço', 'espresso'],
  ['Sítio Pedra Clara', 'Caparaó', 'jabuticaba, mel e cacau', 'cold brew'],
];
const bilhetes = [
  'Esqueci o guarda-chuva aqui e voltei para buscar. Já é a terceira vez que esqueço de propósito.',
  'Vim estudar para o concurso. Não estudei. Comi dois rolinhos.',
  'Pedi o bolo inteiro para ela numa mesa redonda. Ela disse sim (e quis o do meio).',
  'Mesa 4: o livro que deixei na prateleira termina bem. Pode ler.',
  'Minha filha aprendeu a palavra “croissant” antes de “obrigada”. Obrigada por ela.',
  'Caramelo, devolva a minha cadeira.',
  'Saí do trabalho chorando e entrei aqui. Saí daqui com um pedaço de bolo embrulhado.',
];

const corpo = `
<section class="metades" aria-labelledby="t-metades">
  <h1 id="t-metades"><span>Metade grão,</span> <span>metade afeto.</span></h1>
  <div class="metades-palco" data-metades>
    <div class="metades-b">${foto('a-brinde', { sizes: '(max-width: 820px) 100vw, 64vw', pos: '50% 37%', prioridade: true })}</div>
    <div class="metades-a">${foto('a-colheita', { sizes: '(max-width: 820px) 130vw, 64vw', prioridade: true })}</div>
    <svg class="metades-risco" aria-hidden="true"><path/></svg>
    <label class="metades-alca"><span class="so-leitor">Mover a divisa entre o grão e o afeto</span><input type="range" min="22" max="78" value="50" step="1"><span class="metades-e" aria-hidden="true">&amp;</span></label>
    <p class="metades-nota" aria-hidden="true">arraste o &amp;</p>
  </div>
</section>

<section class="carta">
  <p class="carta-abre">Abrimos a Grão &amp; Afeto com uma ideia simples: café bom não precisa de cerimônia, e lugar bom não precisa de motivo.</p>
  <div class="carta-corpo">
    <p>De um lado está o grão: produtor com nome, torra da semana, balança e termômetro. É a metade que a gente estuda.</p>
    <p>Do outro está o afeto: lembrar como você toma, guardar o seu canto, servir a fatia maior quando o dia foi difícil. Essa a gente não estudou, mas leva tão a sério quanto.</p>
  </div>
</section>

${dobra('creme')}
<section class="grao campo-mata">
  ${foto('a-coado', { sizes: '(max-width: 820px) 100vw, 44vw', classe: 'grao-foto', pos: '50% 62%' })}
  <div class="grao-txt">
    <h2>O grão</h2>
    <p>Compramos de três famílias que colhem à mão, só a cereja madura. Torramos às terças, em pouca quantidade, e deixamos o café descansar antes de ir para o moinho.</p>
    <p>No balcão, é sem mistério. Diga se prefere algo mais doce, mais frutado ou mais encorpado. O resto é com a gente.</p>
    <table class="moinho">
      <caption>No moinho esta semana</caption>
      <thead class="so-leitor"><tr><th>Origem</th><th>Sabores</th><th>Preparo</th></tr></thead>
      <tbody>${graos.map(([s, r, n, p]) => `<tr><th scope="row">${s}<span>${r}</span></th><td>${n}</td><td>${p}</td></tr>`).join('')}</tbody>
    </table>
    <p class="miudo">Sítios e lotes fictícios.</p>
  </div>
</section>
${dobra('mata', true)}

<section class="afeto">
  <div class="afeto-txt">
    <h2>O afeto</h2>
    <p>Começou com um guardanapo. Alguém escreveu um bilhete, prendeu na parede e foi embora. No dia seguinte eram quatro. Hoje o mural ocupa a parede inteira, e a gente ainda não teve coragem de tirar nenhum.</p>
    <div class="bilhete-area">
      <blockquote class="bilhete" aria-live="polite"><p data-bilhete>${bilhetes[0]}</p></blockquote>
      <button class="botao" type="button" data-puxa>Puxar outro bilhete</button>
    </div>
    <p class="miudo">Bilhetes fictícios, como tudo por aqui.</p>
  </div>
  <div class="afeto-fotos">${foto('a-mural', { sizes: '(max-width: 820px) 70vw, 36vw', classe: 'f1', pos: '60% 50%' })}${foto('a-recados', { sizes: '(max-width: 820px) 46vw, 20vw', classe: 'f2' })}</div>
  <script type="application/json" data-bilhetes>${JSON.stringify(bilhetes)}</script>
</section>

<section class="dia" data-campo="creme" aria-labelledby="t-dia">
  <h2 id="t-dia" data-luz="creme">Um dia aqui dentro</h2>
  ${cenas
    .map(
      ([h, campo, k, t, x, pos]) => `<article class="cena${k === 'a-salao' ? ' deitada' : ''}" data-luz="${campo}">
    ${foto(k, { sizes: k === 'a-salao' ? '(max-width: 820px) 100vw, 60vw' : '(max-width: 820px) 100vw, 40vw', pos })}
    <div class="cena-txt"><p class="cena-hora">${h}</p><h3>${t}</h3><p>${x}</p></div>
  </article>`,
    )
    .join('\n  ')}
</section>

<section class="caramelo campo-mata">
  ${foto('a-gato', { sizes: '(max-width: 820px) 100vw, 46vw', pos: '50% 44%' })}
  <div class="caramelo-txt">
    <h2>E este é o Caramelo.</h2>
    <p>Chegou numa segunda de chuva e nunca pediu licença. Cuida das almofadas, inspeciona mochilas e não responde mensagens.</p>
    <div class="acoes"><a class="botao" href="/visite/">Vir conhecer</a><a class="ligacao" href="/cardapio/">Ver o cardápio ${seta}</a></div>
  </div>
</section>
`;

export default {
  caminho: '/cafeteria/',
  titulo: 'Nossa cafeteria',
  descricao: 'Metade grão, metade afeto. Conheça a casa, o café e o dia a dia da Grão & Afeto.',
  corpo,
  classe: 'p-cafeteria',
  scripts: ['cafeteria'],
};
