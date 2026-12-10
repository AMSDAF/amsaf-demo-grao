// Visite: dia da semana, rotas no mapa ilustrado e conversa simulada. Nada sai do navegador.
(() => {
  const { $, $$, hoje, calmo, grupo } = window.casa;

  // Quando você vem?
  const abas = $$('[data-dia-aba]');
  const escolherDia = grupo(abas, 'aria-selected', (b) => $$('.dia-ficha').forEach((f) => { f.hidden = f.id !== b.getAttribute('aria-controls'); }));
  const aba = (d) => abas.find((b) => Number(b.dataset.diaAba) === d);
  aba(hoje).classList.add('hoje');
  escolherDia(aba(hoje));
  $$('[data-vai-dia]').forEach((b) => b.addEventListener('click', () => escolherDia(aba(Number(b.dataset.vaiDia)), true)));

  // Como você vem?
  const mapa = $('.chegar-mapa');
  const textos = {
    pe: 'Do ponto de ônibus da Avenida do Riacho são seis minutos. Suba, vire na Rua do Capricho e siga o cheiro.',
    bike: 'A ciclovia acompanha a Avenida do Riacho até a Rua Inventada. Tem paraciclo na calçada, embaixo da árvore.',
    carro: 'A rua é estreita e enche cedo. Deixe o carro no estacionamento da Rua do Capricho e termine a pé.',
  };
  grupo($$('[data-rota-aba]'), 'aria-checked', (b) => {
    mapa.dataset.rota = b.dataset.rotaAba;
    $('[data-rota-txt]').textContent = textos[b.dataset.rotaAba];
  });

  // Conversa simulada
  const form = $('[data-recado]');
  const zap = $('[data-zap]');
  const rascunho = $('[data-rascunho]');
  const mensagem = () => {
    const d = new FormData(form);
    if (d.get('assunto') === 'mesa') return `Oi! Queria reservar uma mesa para ${d.get('pessoas')} pessoas, ${noDia(d.get('dia'))}. Tem lugar?`;
    if (d.get('assunto') === 'bolo') return `Oi! Queria encomendar um ${d.get('bolo')} inteiro para ${d.get('quando')}. Dá tempo?`;
    return `Oi! ${d.get('pergunta')}`;
  };
  const noDia = (d) => (d === 'sábado' || d === 'domingo' ? `no ${d}` : `na ${d}`);
  const resposta = () => {
    const d = new FormData(form);
    if (d.get('assunto') === 'mesa') return `Tem, sim! A mesa comprida fica guardada ${noDia(d.get('dia'))}, para ${d.get('pessoas')}. A que horas vocês chegam?`;
    if (d.get('assunto') === 'bolo') return 'Dá, sim! Com dois dias de antecedência a gente faz com calma. Quer um bilhetinho junto?';
    return {
      'Dá para levar o cachorro?': 'Claro! No pátio tem água fresca e sombra. O Caramelo só pede que seja na guia.',
      'Vocês têm opção vegana?': 'Temos! O bolo de banana, o matcha com leite de castanha e todos os cafés sem leite. Tem filtro no cardápio.',
      'O pão de queijo já saiu?': 'Sai às 8h, às 10h30 e às 15h. Se correr, pega o próximo quentinho.',
      'O Caramelo está aí hoje?': 'Está. Dormindo na sua cadeira, provavelmente.',
    }[d.get('pergunta')];
  };
  const atualizar = () => {
    const assunto = new FormData(form).get('assunto');
    $$('[data-para]').forEach((c) => { c.hidden = c.dataset.para !== assunto; });
    rascunho.textContent = mensagem();
  };
  form.addEventListener('change', atualizar);
  atualizar();

  const balao = (txt, classe) => { const p = document.createElement('p'); p.className = `balao ${classe}`; p.textContent = txt; zap.insertBefore(p, rascunho); zap.scrollTop = zap.scrollHeight; return p; };
  const enviar = $('button[type=submit]', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (enviar.disabled) return;
    enviar.disabled = true;
    const r = resposta();
    balao(mensagem(), 'seu');
    rascunho.hidden = true;
    if (matchMedia('(max-width: 820px)').matches) zap.scrollIntoView({ block: 'center', behavior: calmo.matches ? 'auto' : 'smooth' });
    setTimeout(() => {
      const p = balao('digitando…', 'deles digita');
      setTimeout(() => {
        p.remove();
        balao(r, 'deles');
        balao('Simulação: nenhuma mensagem foi enviada.', 'nota');
        enviar.disabled = false;
        rascunho.hidden = false;
        zap.scrollTop = zap.scrollHeight;
      }, 1300);
    }, 500);
  });
})();
