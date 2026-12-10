// Nossa cafeteria: as duas metades, o mural de bilhetes e a luz do dia.
(() => {
  const { $, $$, calmo } = window.casa;

  // Metade grão, metade afeto: a divisa é a dobra do grão, e o & é a alça.
  const palco = $('[data-metades]');
  const a = $('.metades-a', palco);
  const risco = $('.metades-risco path', palco);
  const alca = $('.metades-alca', palco);
  const campo = $('input', alca);
  const MIN = Number(campo.min), MAX = Number(campo.max);
  let mexeu = false;

  function desenhar(v) {
    const W = palco.clientWidth, H = palco.clientHeight, x = (W * v) / 100, k = Math.min(90, W * 0.09);
    const s = `C${x - k * 1.3} ${H * 0.24} ${x - k * 1.3} ${H * 0.36} ${x} ${H * 0.52}S${x + k * 1.3} ${H * 0.8} ${x - k * 0.6} ${H}`;
    a.style.clipPath = `path("M0 0H${x + k * 0.7}${s}H0Z")`;
    risco.setAttribute('d', `M${x + k * 0.7} 0${s}`);
    alca.style.left = `${x}px`;
  }
  const por = (v) => {
    campo.value = v;
    campo.setAttribute('aria-valuetext', v > 55 ? 'Mais grão' : v < 45 ? 'Mais afeto' : 'Meio a meio');
    desenhar(v);
  };
  campo.addEventListener('input', () => { mexeu = true; por(Number(campo.value)); });

  const doPonteiro = (e) => { const r = palco.getBoundingClientRect(); por(Math.max(MIN, Math.min(MAX, ((e.clientX - r.left) / r.width) * 100))); };
  let puxando = false;
  palco.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    puxando = true; mexeu = true;
    palco.setPointerCapture(e.pointerId);
    palco.classList.add('puxando');
    if (e.pointerType === 'mouse') doPonteiro(e);
  });
  palco.addEventListener('pointermove', (e) => { if (puxando) doPonteiro(e); });
  ['pointerup', 'pointercancel'].forEach((t) => palco.addEventListener(t, () => { puxando = false; palco.classList.remove('puxando'); }));
  palco.addEventListener('dragstart', (e) => e.preventDefault());
  new ResizeObserver(() => desenhar(Number(campo.value))).observe(palco);

  // Um balanço curto mostra que a divisa se mexe.
  if (!calmo.matches) {
    const t0 = performance.now() + 700;
    const balanca = (t) => {
      if (mexeu) return;
      const k = (t - t0) / 1600;
      if (k >= 1) return por(50);
      if (k > 0) desenhar(50 + Math.sin(k * Math.PI * 2) * 5 * (1 - k));
      requestAnimationFrame(balanca);
    };
    requestAnimationFrame(balanca);
  }

  // Mural: puxa um bilhete de cada vez, sem repetir até acabar.
  const bilhetes = JSON.parse($('[data-bilhetes]').textContent);
  const papel = $('.bilhete');
  let n = 0;
  $('[data-puxa]').addEventListener('click', () => {
    n = (n + 1) % bilhetes.length;
    $('[data-bilhete]').textContent = bilhetes[n];
    papel.style.setProperty('--giro', `${[-2, 1.4, -0.8, 2, -1.6, 0.8, 1.8][n]}deg`);
    papel.classList.remove('puxa');
    void papel.offsetWidth;
    papel.classList.add('puxa');
  });

  // A cor do dia muda conforme a hora em vista.
  const dia = $('.dia');
  const luz = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) dia.dataset.campo = e.target.dataset.luz; }), { rootMargin: '-50% 0px -49%' });
  $$('[data-luz]').forEach((c) => luz.observe(c));
})();
