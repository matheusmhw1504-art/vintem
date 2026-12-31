/* Carregamento. É o primeiro script da página e não depende de nenhum outro.
   1) Abertura: o visto é riscado na proporção dos arquivos que já chegaram, a moeda cai e a capa vira.
   2) window.Carga = { abre(rotulo), fecha() }: aviso para troca de tela demorada. Só aparece depois de 180 ms.
   Carga.aberta é uma promessa: resolve com true quando a abertura completa foi mostrada, com false quando não foi. */
(() => {
  'use strict';
  const D = document, H = D.documentElement, $ = (id) => D.getElementById(id), ab = $('abertura');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, ja = H.classList.contains('ja'), inicio = performance.now();
  const VOA = 'cubic-bezier(.77,0,.175,1)', VIRA = 'cubic-bezier(.5,0,.3,1)', marcaT = (n) => { if (performance.mark) performance.mark('vintem-' + n); };
  let fim, abrindo = !!ab; const aberta = new Promise((ok) => { fim = ok; });

  /* ---------- O traço: duas máscaras da cor do fundo saem da frente do V, uma por perna ---------- */
  const TRACO = 560, PERNA = .38;
  const risca = (el, p) => {
    const a = Math.min(1, p / PERNA), b = Math.max(0, (p - PERNA) / (1 - PERNA));
    el.children[1].style.transform = `rotate(57.8deg) translateX(${a * 100}%)`; el.children[2].style.transform = `rotate(-64.3deg) translateX(${b * 100}%)`;
  };

  /* ---------- Abertura ---------- */
  const tira = (mostrou) => { if (!abrindo) return; abrindo = false; marcaT('aberta'); try { sessionStorage.setItem('vintem-abertura', '1'); } catch (e) { /* sem armazenamento: a abertura volta na próxima */ } H.classList.remove('abrindo', 'ja'); ab.remove(); fim(mostrou); };
  const temTela = () => { const m = $('conteudo'); return !!m && [...m.children].some((x) => x.tagName !== 'NOSCRIPT'); };
  let pronto = () => {}, falhou = () => {};

  if (ab) {
    const [, capa, meio] = ab.children, marca = meio.children[0], linha = meio.children[1], [rot, pct, barra, dupla] = linha.children, moeda = marca.lastElementChild;
    const faltam = new Set(); let total = 1, mostrado = 0, chegou = false, antes = inicio, saindo = false, visto = -1;
    // O que conta são os arquivos sem os quais a tela não abre: a lista é a dos preloads do index.html.
    D.querySelectorAll('link[rel=preload]:not([data-depois])').forEach((l) => { faltam.add(l.href); total++; });
    const veio = (url) => { faltam.delete(url); }, real = () => chegou ? 1 : 1 - (faltam.size + 1) / total;
    try { new PerformanceObserver((l) => l.getEntries().forEach((e) => veio(e.name))).observe({ type: 'resource', buffered: true }); } catch (e) { /* os eventos de load bastam */ }
    D.addEventListener('load', (e) => { const x = e.target; if (x && (x.src || x.href)) veio(x.src || x.href); }, true);

    const vira = () => { // a marca voa para o lugar do logo e a capa da caderneta vira
      if (saindo || !abrindo) return; saindo = true; marcaT('vira'); ab.style.pointerEvents = 'none';
      const pag = D.querySelector('.porta__p'), logo = D.querySelector('.porta .marca svg');
      if (ja || calmo || !pag || !logo || !ab.animate) { if (ja && performance.now() - inicio < 400) return tira(false); if (!calmo) H.classList.remove('abrindo'); ab.animate ? ab.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease', fill: 'forwards' }).finished.then(() => tira(false), () => tira(false)) : tira(false); return; }
      const p = pag.getBoundingClientRect(), a = marca.getBoundingClientRect(), b = logo.getBoundingClientRect(), lado = p.left > 1, esc = b.height / a.height;
      Object.assign(capa.style, { left: p.left + 'px', top: p.top + 'px', width: p.width + 'px', height: innerHeight - p.top + 'px', right: 'auto', bottom: 'auto' });
      const gira = lado ? ['rotateY(0deg)', 'rotateY(-180deg)'] : ['rotateX(0deg)', 'rotateX(180deg)'];
      linha.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'ease', fill: 'forwards' });
      marca.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${esc})` }], { duration: 490, easing: VOA, fill: 'forwards' });
      capa.children[0].style.borderWidth = lado ? '0 7px 0 0' : '0 0 7px'; capa.children[0].animate([{ opacity: 0 }, { opacity: .55, offset: .5 }, { opacity: 0 }], { duration: 640, easing: VIRA, fill: 'both' });
      capa.animate(gira.map((t) => ({ transform: t })), { duration: 640, easing: VIRA, fill: 'both' });
      setTimeout(() => tira(true), 530);
    };
    const cai = () => { // 100%: a moeda cai no lugar e o total ganha o traço duplo
      if (saindo || moeda.dataset.caiu) return; moeda.dataset.caiu = 1; for (const i of [marca.children[1], marca.children[2]]) i.style.opacity = 0; marca.style.overflow = 'visible'; dupla.style.opacity = 1;
      if (calmo || !moeda.animate) { moeda.style.opacity = 1; return vira(); }
      moeda.animate([{ opacity: 0, transform: 'translateY(-420%)', easing: 'cubic-bezier(.33,0,.67,.33)' }, { opacity: 1, offset: .2 }, { opacity: 1, transform: 'none', offset: .62, easing: 'cubic-bezier(.33,.67,.67,1)' }, { opacity: 1, transform: 'translateY(-22%)', offset: .8, easing: 'cubic-bezier(.33,0,.67,.33)' }, { opacity: 1, transform: 'none' }], { duration: 300, fill: 'forwards' });
      setTimeout(vira, 200); // ela ainda quica enquanto a marca levanta voo
    };
    const quadro = (t) => {
      if (!abrindo || saindo || moeda.dataset.caiu) return;
      const alvo = real(); mostrado = Math.min(alvo, mostrado + Math.min(50, Math.max(0, t - antes)) / (chegou && t - inicio > 700 ? TRACO / 2 : TRACO)); antes = t; // quem já esperou não espera o traço
      if (calmo) { marca.style.opacity = .3 + .7 * mostrado; risca(marca, 1); } else risca(marca, mostrado);
      barra.style.transform = `scaleX(${mostrado})`; const n = Math.floor(mostrado * 100); if (n !== visto) pct.textContent = (visto = n) + '%';
      if (mostrado >= 1) cai(); else requestAnimationFrame(quadro);
    };
    if (!ja) requestAnimationFrame(quadro);
    const lento = setTimeout(() => { if (abrindo && !chegou) rot.textContent = 'A internet está lenta'; }, 6000);
    pronto = () => {
      if (chegou || !abrindo) return; chegou = true; marcaT('tela'); clearTimeout(lento);
      const letras = D.fonts && D.fonts.status !== 'loaded' ? Promise.race([D.fonts.ready, new Promise((ok) => setTimeout(ok, 300))]) : Promise.resolve();
      if (ja) return void letras.then(vira);
      setTimeout(vira, 1100); // garantia: aba em segundo plano não desenha quadros, e a tela não pode ficar presa
    };
    falhou = () => {
      if (!abrindo || chegou) return; chegou = true; clearTimeout(lento); tira(false); const m = $('conteudo'); if (!m || temTela()) return;
      const t = D.createElement('h1'), p = D.createElement('p'), b = D.createElement('button'), s = D.createElement('section'); s.className = 'falhou'; t.textContent = 'A Vintém não abriu'; p.textContent = 'Pode ter sido a internet. Confira a conexão e tente de novo.';
      b.type = 'button'; b.className = 'botao botao--forte'; b.textContent = 'Tentar de novo'; b.onclick = () => location.reload(); s.append(t, p, b); m.append(s);
    };
    // Arquivo da página que não veio, ou erro antes da primeira tela: a abertura sai e o aviso aparece.
    addEventListener('error', (e) => { if (!abrindo) return; const x = e.target; if (x && x.tagName === 'SCRIPT') { if (x.parentNode === D.body) setTimeout(falhou); } else if (!x || !x.tagName) setTimeout(falhou, 1500); }, true);
    setTimeout(falhou, 24000);
    D.addEventListener('DOMContentLoaded', () => { if (temTela()) return pronto(); const m = $('conteudo'); if (!m) return falhou(); const o = new MutationObserver(() => { if (temTela()) { o.disconnect(); pronto(); } }); o.observe(m, { childList: true }); });
  } else fim(false);

  /* ---------- Troca de tela ---------- */
  const ESPERA = 180, MINIMO = 350; let caixa, aviso, relogio = 0, saida = 0, desde = 0, texto = '';
  const monta = () => {
    caixa = D.createElement('div'); caixa.className = 'carga'; caixa.hidden = true; caixa.setAttribute('aria-hidden', 'true');
    caixa.innerHTML = '<div class="risca"><svg viewBox="0 0 64 64"><path d="M7.200 29.100Q5.200 25.600 9.200 25.600L14.400 25.600Q17.600 25.600 19.300 28.300L29.700 44.700Q30.800 46.400 31.600 44.600L47.600 7.700Q49.200 4 53.200 4L58 4Q62 4 60.400 7.700L38.500 56.500Q36.400 61.200 31.200 61.200L30.400 61.200Q25.200 61.200 22.700 56.700Z"/></svg><i class="r1"></i><i class="r2"></i><b></b></div><p></p>';
    aviso = D.createElement('p'); aviso.className = 'so-leitor'; aviso.setAttribute('role', 'status'); D.body.append(caixa, aviso);
  };
  const mostra = () => {
    relogio = 0; if (!caixa) monta(); const topo = $('topo'), y = topo && !topo.hidden ? Math.max(0, topo.getBoundingClientRect().bottom) : 0;
    caixa.style.top = y + 'px'; caixa.lastChild.textContent = texto; caixa.hidden = false; desde = performance.now(); void caixa.offsetWidth; caixa.classList.add('carga--on'); aviso.textContent = texto;
  };
  const some = () => { saida = 0; caixa.classList.remove('carga--on'); aviso.textContent = ''; desde = 0; setTimeout(() => { if (!desde) caixa.hidden = true; }, 180); };
  window.Carga = {
    aberta,
    abre(rotulo) { texto = rotulo || 'Abrindo a tela'; if (abrindo) return; clearTimeout(saida); saida = 0; if (desde) { caixa.lastChild.textContent = aviso.textContent = texto; return; } if (!relogio) relogio = setTimeout(mostra, ESPERA); },
    fecha() { if (abrindo) { if (temTela()) pronto(); return; } clearTimeout(relogio); relogio = 0; if (desde && !saida) saida = setTimeout(some, Math.max(0, MINIMO - (performance.now() - desde))); },
  };
})();
