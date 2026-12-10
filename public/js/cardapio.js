// Cardápio: momentos, navegação por categoria, filtros e ficha do produto.
(() => {
  const { $, $$, calmo, grupo } = window.casa;
  const { itens, ordem, nomes, momentos } = JSON.parse($('[data-cardapio]').textContent);
  const reais = (n) => `R$ ${n}`;

  // Qual é o seu momento?
  const dupla = $('.dupla');
  const porta = (lado, id) => {
    const a = $(`.dupla-${lado}`);
    a.href = `#${id}`;
    a.dataset.item = id;
    a.innerHTML = `${itens[id].html}<span><strong>${itens[id].nome}</strong> <b>${reais(itens[id].preco)}</b></span>`;
    $('img', a).loading = 'eager';
  };
  grupo($$('[data-momento]'), 'aria-checked', (b) => {
    const m = momentos[b.dataset.momento];
    porta('a', m.a);
    porta('b', m.b);
    $('[data-por]').textContent = m.por;
    $('[data-soma]').textContent = `Os dois: ${reais(itens[m.a].preco + itens[m.b].preco)}`;
    dupla.classList.remove('entra');
    void dupla.offsetWidth;
    dupla.classList.add('entra');
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calmo.matches ? 'auto' : 'smooth' });
  });

  // Categoria em vista
  const cats = $$('[data-cat]');
  const vista = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cats.forEach((a) => { if (a.dataset.cat === e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }), { rootMargin: '-45% 0px -50%' });
  $$('.cat').forEach((c) => vista.observe(c));

  // Foto grande acompanha a linha apontada: enche de baixo para cima, como a xícara.
  const podeApontar = matchMedia('(hover: hover) and (min-width: 821px)');
  $$('.cat').forEach((cat) => {
    const palco = $('.cat-foto', cat);
    let mostrando = null, espera;
    const mostra = (id) => {
      if (!podeApontar.matches || mostrando === id) return;
      mostrando = id;
      palco.insertAdjacentHTML('beforeend', itens[id].html);
      const nova = palco.lastElementChild;
      nova.classList.add('enche');
      const img = $('img', nova);
      img.loading = 'eager';
      img.alt = '';
      nova.addEventListener('animationend', () => { while (palco.firstElementChild !== nova && palco.firstElementChild) palco.firstElementChild.remove(); }, { once: true });
    };
    $$('.linha', cat).forEach((l) => {
      l.addEventListener('pointerenter', () => { clearTimeout(espera); espera = setTimeout(() => mostra(l.dataset.item), 90); });
      l.addEventListener('focus', () => mostra(l.dataset.item));
    });
  });

  // Filtros
  const ativos = new Set();
  const conta = $('[data-conta]');
  function filtrar() {
    let n = 0;
    $$('.cat').forEach((cat) => {
      let k = 0;
      $$('li[data-tags]', cat).forEach((li) => {
        const tags = li.dataset.tags.split(' ');
        li.hidden = ![...ativos].every((f) => tags.includes(f));
        if (!li.hidden) k += 1;
      });
      $('.cat-vazia', cat).hidden = k > 0;
      n += k;
    });
    conta.textContent = ativos.size ? (n === 1 ? '1 opção' : `${n} opções`) : '';
  }
  $$('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filtro;
    if (ativos.has(f)) ativos.delete(f); else ativos.add(f);
    b.setAttribute('aria-pressed', ativos.has(f));
    filtrar();
  }));

  // Ficha do produto
  const ficha = $('.ficha');
  const corpo = $('.ficha-txt');
  let aberto = null;
  function preencher(id) {
    const i = itens[id];
    const c = ordem.findIndex((l) => l.includes(id));
    aberto = id;
    $('.ficha-foto').innerHTML = i.html;
    $('.ficha-foto img').loading = 'eager';
    $('#ficha-nome').textContent = i.nome;
    $('.ficha-preco').textContent = reais(i.preco);
    $('.ficha-desc').textContent = i.desc;
    $('.ficha-mais').textContent = i.mais;
    $('.ficha-tags').textContent = i.frase;
    $('.ficha-tags').hidden = !i.frase;
    const par = itens[i.par];
    $('.ficha-par').href = `#${par.id}`;
    $('.ficha-par').dataset.item = par.id;
    $('.ficha-par-foto').innerHTML = par.html.replace(/sizes="[^"]+"/, 'sizes="72px"').replace(/alt="[^"]*"/, 'alt=""');
    $('.ficha-par strong').textContent = par.nome;
    $('[data-pos]').textContent = `${nomes[c]}, ${ordem[c].indexOf(id) + 1} de ${ordem[c].length}`;
    history.replaceState(null, '', `#${id}`);
  }
  function abrir(id) {
    preencher(id);
    ficha.classList.remove('entra');
    void ficha.offsetWidth;
    ficha.classList.add('entra');
    if (!ficha.open) ficha.showModal();
    corpo.scrollTop = 0;
    ficha.scrollTop = 0;
    $('#ficha-nome').focus({ preventScroll: true });
  }
  const andar = (n) => { const l = ordem.find((x) => x.includes(aberto)); abrir(l[(l.indexOf(aberto) + n + l.length) % l.length]); };

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-item]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    abrir(a.dataset.item);
  });
  $$('[data-anda]').forEach((b) => b.addEventListener('click', () => { andar(Number(b.dataset.anda)); b.focus(); }));
  $('[data-fecha]', ficha).addEventListener('click', () => ficha.close());
  ficha.addEventListener('click', (e) => { if (e.target === ficha) ficha.close(); });
  document.addEventListener('keydown', (e) => { if (!ficha.open) return; if (e.key === 'ArrowRight') andar(1); if (e.key === 'ArrowLeft') andar(-1); });
  ficha.addEventListener('close', () => {
    const linha = document.getElementById(aberto);
    history.replaceState(null, '', location.pathname);
    if (linha) linha.focus({ preventScroll: true });
  });
  let t0 = null;
  ficha.addEventListener('touchstart', (e) => { t0 = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  ficha.addEventListener('touchend', (e) => {
    if (!t0) return;
    const dx = e.changedTouches[0].clientX - t0[0], dy = e.changedTouches[0].clientY - t0[1];
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) andar(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Endereço direto: /cardapio/#cappuccino abre a ficha.
  const doEndereco = () => { const id = decodeURIComponent(location.hash.slice(1)); if (itens[id]) { document.getElementById(id).scrollIntoView({ block: 'center' }); abrir(id); } };
  addEventListener('hashchange', doEndereco);
  doEndereco();
  // O navegador leva o foco para a âncora depois de carregar; com a ficha aberta, ele volta para ela.
  addEventListener('load', () => setTimeout(() => { if (ficha.open && !ficha.contains(document.activeElement)) $('#ficha-nome').focus({ preventScroll: true }); }, 60));
})();
