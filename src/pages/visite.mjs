import { foto, dobra, marca, seta } from '../lib/html.mjs';
import { casa, semana, hora } from '../data/casa.mjs';

const ordem = [1, 2, 3, 4, 5, 6, 0];
const pratico = [
  ['Mesas e reservas', 'Até cinco pessoas, é só chegar. De seis para cima, reserve a mesa comprida.'],
  ['Acessibilidade', 'Entrada sem degrau, banheiro adaptado e mesas com altura para cadeira de rodas. Cardápio em letra grande no balcão.'],
  ['Com crianças', 'Cadeirão, trocador e giz de cera. Bebidas sem cafeína e meia porção em todo o brunch.'],
  ['Com cachorro', 'Bem-vindo no pátio, com água fresca. O Caramelo pede que seja na guia.'],
  ['Para trabalhar', 'Wi-fi e tomadas nas mesas do fundo. Só pedimos que as chamadas fiquem no pátio.'],
  ['Pagamento', 'Cartão, Pix e dinheiro. O serviço não é cobrado.'],
];

const arvores = [[470, 250], [510, 240, 14], [556, 246], [584, 280, 13], [466, 300, 13], [592, 340], [462, 350], [586, 396, 13], [532, 288, 9]];
const pino = marca.replace('<svg ', '<svg x="-25" y="-25" width="50" height="50" ');
const mapa = `<svg class="mapa" viewBox="0 0 900 640" role="img" aria-labelledby="mapa-t"><title id="mapa-t">Mapa ilustrado e fictício: a Grão &amp; Afeto fica na esquina da Rua Inventada com a Praça do Faz de Conta.</title>
  <rect class="m-chao" width="900" height="640"/>
  <path class="m-rio" d="M-20 590C180 560 360 634 560 596 720 566 820 614 920 580V660H-20Z"/>
  <g class="m-ruas"><path d="M-20 178C220 150 420 206 920 150"/><path d="M-20 470C260 452 520 498 920 452"/><path d="M196-20C210 180 170 420 214 660"/><path d="M640-20C612 200 668 400 630 660"/><path class="fina" d="M400 182C392 280 404 380 396 470"/><path class="fina" d="M636 320C730 312 820 330 920 318"/></g>
  <path class="m-praca" d="M436 216C500 210 570 208 604 204 618 280 624 360 618 436 556 448 490 452 432 448 440 370 438 290 436 216Z"/>
  <g class="m-verde">${arvores.map(([x, y, r = 11]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <ellipse class="m-coreto" cx="524" cy="352" rx="30" ry="24"/>
  <g class="m-casas"><path d="M236 214h60v46h-60zM236 274h44v60h-44zM312 214h56v60h-56zM236 356h66v70h-66zM680 190h90v60h-90zM790 188h74v72h-74zM680 360h70v60h-70zM770 356h90v66h-90zM40 214h110v60H40zM40 300h80v90H40zM236 44h90v76h-90zM350 52h110v76H350zM490 60h96v70h-96z"/></g>
  <g class="m-rotas">
    <path data-rota="pe" pathLength="1" d="M92 467C150 462 190 463 203 465 198 390 188 280 196 178 262 168 332 176 398 188 394 230 398 260 398 300"/>
    <path data-rota="bike" pathLength="1" d="M846 457C790 463 720 472 640 476 560 484 470 480 398 473 402 440 401 400 399 372"/>
    <path data-rota="carro" pathLength="1" d="M720 40C700 40 660 38 636 36 632 80 628 130 632 176 560 190 470 190 400 188 394 230 398 260 398 300"/>
  </g>
  <g class="m-nomes"><text x="226" y="150" transform="rotate(3 226 150)">Rua do Capricho</text><text x="430" y="516" transform="rotate(1 430 516)">Avenida do Riacho</text><text class="m-fina" transform="translate(415 190) rotate(90)">Rua Inventada</text><text class="m-praca-nome" x="524" y="412" text-anchor="middle">Praça do</text><text class="m-praca-nome" x="524" y="434" text-anchor="middle">Faz de Conta</text><text class="m-rio-nome" x="250" y="616">Riacho Sem Pressa</text></g>
  <g class="m-pontos"><g data-ponto="pe"><circle cx="92" cy="467" r="11"/><text x="92" y="506" text-anchor="middle">ponto de ônibus</text></g><g data-ponto="bike"><circle cx="846" cy="457" r="11"/><text x="846" y="506" text-anchor="middle">ciclovia</text></g><g data-ponto="carro"><circle cx="720" cy="40" r="11"/><text x="742" y="46">estacionamento</text></g></g>
  <g class="m-pino" transform="translate(398 336)"><circle r="40"/>${pino}</g>
</svg>`;

const opcoes = (l) => l.map((o) => `<option>${o}</option>`).join('');

const corpo = `
<section class="visita campo-barro">
  <div class="visita-titulo">
    <h1>Vem tomar um&nbsp;café.</h1>
    <p class="visita-estado" data-estado-longo>Terça a domingo, a partir das 7h30.</p>
    <div class="acoes"><a class="botao" href="#mapa">Como chegar</a><a class="ligacao" href="#conversa">Mandar um oi ${seta}</a></div>
  </div>
  <div class="planeja">
    <h2 id="t-planeja">Quando você vem?</h2>
    <div class="dias" role="tablist" aria-labelledby="t-planeja">${ordem.map((d, i) => `<button type="button" role="tab" id="aba-${d}" aria-controls="dia-${d}" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}" aria-label="${semana[d].dia}" data-dia-aba="${d}">${semana[d].curto}</button>`).join('')}</div>
    ${ordem
      .map((d, i) => {
        const s = semana[d];
        return `<div class="dia-ficha" role="tabpanel" id="dia-${d}" aria-labelledby="aba-${d}" tabindex="0"${i === 1 ? '' : ' hidden'}>
      <p class="dia-horas">${s.abre === null ? 'Fechado' : `${hora(s.abre)} às ${hora(s.fecha)}`}</p>
      <p class="dia-dica">${s.dica}</p>
      ${s.abre === null ? `<p>Que tal <button type="button" class="em-linha" data-vai-dia="2">terça</button>? É dia de torra.</p>` : `<dl><div><dt>Mais tranquilo</dt><dd>${s.calma}</dd></div><div><dt>Mais cheio</dt><dd>${s.cheio}</dd></div><div><dt>Sai do forno</dt><dd>${s.forno.join(', ')}</dd></div></dl>`}
    </div>`;
      })
      .join('\n    ')}
  </div>
</section>
${dobra('barro')}

<section class="chegar" id="mapa">
  <div class="chegar-txt">
    <h2>Na esquina, de frente para a praça</h2>
    <address>${casa.endereco},<br>${casa.bairro}</address>
    <div class="rotas" role="radiogroup" aria-label="Como você vem?">
      <button type="button" role="radio" aria-checked="true" tabindex="0" data-rota-aba="pe">A pé</button>
      <button type="button" role="radio" aria-checked="false" tabindex="-1" data-rota-aba="bike">De bicicleta</button>
      <button type="button" role="radio" aria-checked="false" tabindex="-1" data-rota-aba="carro">De carro</button>
    </div>
    <p class="rota-txt" data-rota-txt aria-live="polite">Do ponto de ônibus da Avenida do Riacho são seis minutos. Suba, vire na Rua do Capricho e siga o cheiro.</p>
    <p class="miudo">Endereço, ruas e mapa são inventados. A Grão &amp; Afeto não existe, e o passeio é só para demonstração.</p>
  </div>
  <div class="chegar-mapa" data-rota="pe">${mapa}</div>
</section>

${dobra('creme', true)}
<section class="pratico campo-trigo">
  <div>
    <h2>Antes de sair de casa</h2>
    <dl>${pratico.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>
  </div>
  ${foto('a-manha', { sizes: '(max-width: 820px) 100vw, 44vw', pos: '46% 60%' })}
</section>
${dobra('trigo')}

<section class="conversa campo-mata" id="conversa">
  <div class="conversa-txt">
    <h2>Manda um oi</h2>
    <p>Reserva de mesa grande, encomenda de bolo ou uma pergunta boba. Monte a mensagem e veja como seria a conversa.</p>
    <form class="recado" data-recado>
      <fieldset class="assuntos"><legend>Sobre o que é?</legend>
        <label><input type="radio" name="assunto" value="mesa" checked><span>Reservar mesa</span></label>
        <label><input type="radio" name="assunto" value="bolo"><span>Encomendar bolo</span></label>
        <label><input type="radio" name="assunto" value="oi"><span>Só perguntar</span></label>
      </fieldset>
      <div class="campos" data-para="mesa"><label>Quantas pessoas<select name="pessoas">${opcoes([6, 8, 10, 12])}</select></label><label>Que dia<select name="dia">${opcoes(['sábado', 'domingo', 'sexta', 'quinta', 'quarta', 'terça'])}</select></label></div>
      <div class="campos" data-para="bolo" hidden><label>Qual bolo<select name="bolo">${opcoes(['bolo de chocolate com cereja', 'bolo de banana', 'cheesecake de frutas vermelhas'])}</select></label><label>Para quando<select name="quando">${opcoes(['sábado', 'domingo', 'sexta', 'quinta'])}</select></label></div>
      <div class="campos" data-para="oi" hidden><label>Sua pergunta<select name="pergunta">${opcoes(['Dá para levar o cachorro?', 'Vocês têm opção vegana?', 'O pão de queijo já saiu?', 'O Caramelo está aí hoje?'])}</select></label></div>
      <button class="botao" type="submit">Simular envio</button>
      <p class="miudo">Demonstração: nada é enviado, guardado ou transmitido.</p>
    </form>
  </div>
  <div class="conversa-lado">
    <div class="zap">
      <div class="zap-topo">${marca}<p><strong>Grão &amp; Afeto</strong><span>conversa simulada</span></p></div>
      <div class="zap-corpo" aria-live="polite" aria-label="Conversa simulada" data-zap><p class="balao deles">Oi! Aqui é da Grão &amp; Afeto. Como a gente pode ajudar?</p><p class="balao seu rascunho" data-rascunho></p></div>
    </div>
    <p class="contatos">Telefone e WhatsApp: ${casa.telefone}<br>E-mail: ${casa.email}<br><span class="miudo">Contatos ilustrativos, sem atendimento real.</span></p>
  </div>
</section>
`;

export default {
  caminho: '/visite/',
  titulo: 'Visite: horários, localização e contato',
  descricao: 'Horários, como chegar, informações práticas e contato da Grão & Afeto.',
  corpo,
  classe: 'p-visite',
  scripts: ['visite'],
};
