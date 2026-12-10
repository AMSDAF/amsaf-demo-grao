// Página inicial: o par (um momento & um café) e as quatro portas do cardápio.
(() => {
  const { $, $$, calmo } = window.casa;

  const abre = $('.abre');
  const pares = JSON.parse($('[data-pares]').textContent);
  const camadas = $$('.camada', abre);
  const passo = $('#dobra-anda path');
  const estreito = matchMedia('(max-width: 820px)');
  const E = $('.par-e');
  const momento = $('[data-par-momento]');
  const item = $('[data-par-item]');
  const fala = $('[data-par-fala]');
  let atual = 0;
  let quadro = 0;

  // Mesma curva da dobra parada, deslocada por `o`.
  const curva = (o) => estreito.matches
    ? `M0 ${0.02 + o}C.22 ${-0.01 + o} .36 ${0.1 + o} .56 ${0.1 + o}S.84 ${0.03 + o} 1 ${0.05 + o}V3H0Z`
    : `M${0.17 + o} 0C${0.02 + o} .24 ${0.02 + o} .36 ${0.1 + o} .52S${0.21 + o} .8 ${0.05 + o} 1H3V0Z`;

  function carregar(i) {
    const img = $('img', camadas[i]);
    if (img.dataset.src) {
      const s = $('source', camadas[i]);
      img.loading = 'eager';
      s.srcset = s.dataset.srcset;
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
    return img;
  }

  function encerrar(velha, nova) {
    cancelAnimationFrame(quadro);
    nova.style.clipPath = '';
    nova.style.zIndex = '';
    camadas.forEach((c) => { c.hidden = c !== nova; });
  }

  async function trocar() {
    const i = (atual + 1) % pares.length;
    const velha = camadas[atual];
    const nova = camadas[i];
    const p = pares[i];
    encerrar(null, velha);
    atual = i;

    abre.dataset.campo = p.campo;
    E.style.setProperty('--volta', `${(Number(E.style.getPropertyValue('--volta').replace('turn', '')) || 0) + 1}turn`);
    [momento, item].forEach((el) => el.classList.remove('entra'));
    momento.textContent = p.momento;
    item.href = `/cardapio/#${p.item}`;
    item.firstElementChild.textContent = p.rotulo;
    item.lastElementChild.textContent = `R$ ${p.preco}`;
    fala.textContent = `${p.momento} e ${p.rotulo}, ${p.preco} reais.`;
    void momento.offsetWidth;
    [momento, item].forEach((el) => el.classList.add('entra'));
    abre.classList.add('descoberto');

    const img = carregar(i);
    await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
    if (atual !== i) return;
    carregar((i + 1) % pares.length);
    if (calmo.matches) return encerrar(velha, nova);

    nova.hidden = false;
    nova.style.zIndex = 2;
    nova.style.clipPath = 'url(#dobra-anda)';
    const de = 1.05, ate = -0.25, dura = 1100, t0 = performance.now();
    const anda = (t) => {
      const k = Math.min(1, (t - t0) / dura);
      passo.setAttribute('d', curva(de + (ate - de) * (1 - (1 - k) ** 4)));
      if (k < 1 && atual === i) quadro = requestAnimationFrame(anda);
      else if (atual === i) encerrar(velha, nova);
    };
    passo.setAttribute('d', curva(de));
    quadro = requestAnimationFrame(anda);
  }
  E.addEventListener('click', trocar);
  E.addEventListener('pointerenter', () => carregar((atual + 1) % pares.length), { once: true });
  (window.requestIdleCallback || ((f) => setTimeout(f, 2500)))(() => carregar(1));

  // Portas: passar o mouse ou o foco troca a foto ao lado.
  const palco = $$('.portas-palco > div');
  $$('[data-porta]').forEach((a) => {
    const mostra = () => palco.forEach((d, i) => d.classList.toggle('ativo', i === Number(a.dataset.porta)));
    a.addEventListener('pointerenter', mostra);
    a.addEventListener('focus', mostra);
  });

  // Fotos da casa: arrastar com o mouse (no toque, a rolagem já é nativa).
  const fita = $('.espia');
  let x0 = null, s0 = 0;
  fita.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { x0 = e.clientX; s0 = fita.scrollLeft; fita.classList.add('puxando'); } });
  addEventListener('pointermove', (e) => { if (x0 !== null) fita.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener('pointerup', () => { x0 = null; fita.classList.remove('puxando'); });
  fita.addEventListener('dragstart', (e) => e.preventDefault());
})();
