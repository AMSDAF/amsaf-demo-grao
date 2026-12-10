// Comum a todas as páginas: menu, situação da casa (aberta ou fechada) e grupos de opções por teclado.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');

  // Menu do celular
  const menu = $('#menu');
  const abre = $('.abre-menu');
  abre.addEventListener('click', () => { menu.showModal(); abre.setAttribute('aria-expanded', 'true'); });
  menu.addEventListener('close', () => abre.setAttribute('aria-expanded', 'false'));
  $('[data-fecha]', menu).addEventListener('click', () => menu.close());
  $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.close()));

  // Situação da casa, sempre no horário de Brasília
  const semana = JSON.parse(document.body.dataset.semana);
  const hora = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`;
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const hoje = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  const agora = Number(p.hour) * 60 + Number(p.minute);
  const [abreHoje, fechaHoje] = semana[hoje];
  const aberta = abreHoje !== null && agora >= abreHoje && agora < fechaHoje;
  let curto, longo, titulo;
  if (aberta) {
    curto = `Aberto até ${hora(fechaHoje)}`;
    longo = `Aberto agora, até as ${hora(fechaHoje)}.`;
    titulo = `A casa está aberta até as ${hora(fechaHoje)}. Vem?`;
  } else {
    let d = hoje, n = 0;
    while (semana[d][0] === null || (n === 0 && agora >= semana[d][0])) { d = (d + 1) % 7; n += 1; }
    const quando = n === 0 ? 'hoje' : n === 1 ? 'amanhã' : semana[d][2].toLowerCase();
    curto = `Abre ${quando} às ${hora(semana[d][0])}`;
    longo = `Fechado agora. Abre ${quando}, às ${hora(semana[d][0])}.`;
    titulo = `O café volta ${quando}, às ${hora(semana[d][0])}. Vem?`;
  }
  $$('[data-estado]').forEach((e) => { e.textContent = curto; e.dataset.aberta = aberta; e.hidden = false; });
  $$('[data-estado-longo]').forEach((e) => { e.textContent = longo; });
  $$('[data-estado-titulo]').forEach((e) => { e.textContent = titulo; });

  // Setas do teclado em grupos de rádio ou abas. `marca` é o atributo ARIA de seleção.
  function grupo(botoes, marca, aoEscolher) {
    const escolher = (b, foco) => {
      botoes.forEach((x) => { const sim = x === b; x.setAttribute(marca, sim); x.tabIndex = sim ? 0 : -1; });
      if (foco) b.focus();
      aoEscolher(b);
    };
    botoes.forEach((b, i) => {
      b.addEventListener('click', () => escolher(b));
      b.addEventListener('keydown', (e) => {
        const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        const alvo = e.key === 'Home' ? 0 : e.key === 'End' ? botoes.length - 1 : passo ? (i + passo + botoes.length) % botoes.length : -1;
        if (alvo < 0) return;
        e.preventDefault();
        escolher(botoes[alvo], true);
      });
    });
    return escolher;
  }

  window.casa = { $, $$, calmo, hoje, grupo };
})();
