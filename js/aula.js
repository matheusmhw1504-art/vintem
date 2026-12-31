/* Modo aula: o tema em telas grandes, para projetar. Setas do teclado ou toque. */
(() => {
  'use strict';
  const V = window.V, { h, $, botao } = V;
  V.aulaEm = V.aulaEm || {};
  V.telas.aula = (id, tela) => {
    const t = V.tema(id), ap = window.APOIO[id] || {}, inf = t.etapa === 'inf'; let k = 0, abriu = 0;
    const figura = (q) => q ? V.mini(q) : null, titulo = (x) => h('h1', { id: 'titulo', tabindex: '-1' }, x);
    // Cada tela: { n: quantos passos ela revela, f(aberto) desenha }
    const capa = { f: () => h('div.tl.tl--capa', null, h('div', null, titulo(t.titulo), h('p', null, inf ? t.resumo + '.' : ap.conversa || t.resumo + '.')), V.foto(t.id)) };
    const lista = (tt, l, tag = 'ul') => ({ n: l.length, f: (a) => h('div.tl', null, titulo(tt), h(tag + '.tl__l', null, l.slice(0, a).map((x) => h('li', null, x)))) });
    const telas = inf ? [capa, ...t.historia.map((x, n) => ({ f: () => h('div.tl.tl--conto', null, h('p.tl__h', { id: 'titulo', tabindex: '-1' }, x), figura('quinho')) })), lista('Vamos conversar', t.pausas), { f: () => h('div.tl.tl--viva', null, titulo('Brincar'), V.brincar(t.brinca)) }, lista('Agora, fora da tela', t.fora.passos, 'ol'), lista('Roda de conversa', t.roda)]
      : [capa, ...(t.conversa ? [{ n: t.conversa.length, f: (a) => h('div.tl', null, h('div.tl__falas', null, t.conversa.slice(0, a).map(([q, x]) => h('div.fala', null, V.rosto(q), h('p', null, h('b', null, V.ROSTOS[q]), x)))), h('h1.so-leitor', { id: 'titulo', tabindex: '-1' }, 'Conversa')) }] : []), ...(t.palpite ? [{ f: () => h('div.tl', null, h('p.tl__m', null, 'Palpite, de mão levantada'), titulo(t.palpite.p), h('ol.tl__o', null, t.palpite.o.map((o, j) => h('li', null, h('i', null, 'ABC'[j]), o)))) }] : []),
        ...t.teoria.map((s) => ({ f: () => h('div.tl', null, titulo(s.t), s.p.map((x) => h('p.tl__p', null, x)), s.formula ? h('p.formula', null, s.formula) : null) })),
        { n: t.exemplo.linhas.length + 1, f: (a) => h('div.tl', null, titulo(t.exemplo.t), h('dl.tl__conta', null, t.exemplo.linhas.slice(0, a).map(([x, y]) => h('div', null, h('dt', null, x), h('dd', null, y)))), a > t.exemplo.linhas.length ? h('p.tl__p', null, t.exemplo.nota) : null) },
        ...(t.palpite ? [{ n: 2, f: (a) => h('div.tl', null, h('p.tl__m', null, 'De volta ao palpite'), titulo(t.palpite.p), h('ol.tl__o', null, t.palpite.o.map((o, j) => h('li' + (a > 1 && j === t.palpite.c ? '.certa' : ''), null, h('i', null, 'ABC'[j]), o))), a > 1 ? h('p.tl__p', null, t.palpite.r) : null) }] : []),
        { f: () => h('div.tl.tl--viva', null, titulo(t.pratica.titulo), h('p.tl__p', null, t.pratica.texto), V.pratica(t.pratica, V.zero())) },
        ...t.questoes.map((q, n) => ({ n: 2, f: (a) => h('div.tl', null, h('p.tl__m', null, `Questão ${n + 1} de 4`), titulo(q.p), h('ol.tl__o', null, q.o.map((o, j) => h('li' + (a > 1 && j === q.c ? '.certa' : ''), null, h('i', null, 'ABCD'[j]), o))), a > 1 ? h('p.tl__p', null, h('b', null, 'Resolução: '), q.r) : null) })),
        { f: () => { const v = [0, 0, 0], cx = h('div.votos'); const pinta = () => cx.replaceChildren(...t.decisao.o.map((o, j) => h('button.voto', { type: 'button', id: 'voto-' + j, onclick: () => { v[j]++; pinta(); $('voto-' + j).focus({ preventScroll: true }); } }, h('b', null, o.t), h('strong', null, String(v[j])), h('span', { style: { '--w': (v[j] / Math.max(1, ...v) * 100) + '%' } })))); pinta(); return h('div.tl', null, titulo(t.decisao.p), h('p.tl__p', null, t.decisao.caso), cx, h('p.nota', null, 'Toque uma vez para cada mão levantada.')); } },
        { n: 3, f: (a) => h('div.tl', null, titulo('Cada saída tem um preço'), h('div.tl__s', null, t.decisao.o.slice(0, a).map((o) => h('section', null, h('h2', null, o.t), h('p', null, h('b', null, 'A favor: '), o.bom), h('p', null, h('b', null, 'Fique de olho: '), o.olho))))) },
        ...(ap.casa ? [{ f: () => h('div.tl', null, titulo('Para casa: ' + ap.casa.t), h('p.tl__p', null, ap.casa.p)) }] : [])];
    const palco = h('div.projetor__p'), conta = h('p', { role: 'status' });
    const mostra = () => { const x = telas[k]; palco.replaceChildren(x.n ? x.f(abriu) : x.no || (x.no = x.f())); palco.scrollTop = x.n && abriu > 1 ? palco.scrollHeight : 0; V.aulaEm[id] = k; V.troca(`aula/${id}/${k + 1}`); conta.textContent = `${k + 1} de ${telas.length}`; ant.disabled = k === 0 && abriu <= 1; seg.textContent = x.n && abriu < x.n ? 'Mostrar mais' : k === telas.length - 1 ? 'Encerrar' : 'Avançar'; };
    const avanca = () => { const x = telas[k]; if (x.n && abriu < x.n) abriu++; else if (k < telas.length - 1) { k++; abriu = 1; } else { V.aulaEm[id] = 0; return V.ir('aulas/' + id); } mostra(); };
    const volta = () => { if (telas[k].n && abriu > 1) abriu--; else if (k > 0) { k--; abriu = telas[k].n || 1; } mostra(); };
    const ant = botao('tela-volta', 'Voltar', '', volta), seg = botao('tela-avanca', 'Avançar', '.botao--forte', avanca); abriu = 1; k = V.inteiro(Number(tela), 1, telas.length) ? Number(tela) - 1 : 0; mostra();
    const raiz = h('div.projetor', { 'data-etapa': t.etapa }, palco, h('div.projetor__b', null, V.link('#aulas/' + id, 'Sair', '.botao--texto', 'tela-sair'), conta, ant, seg));
    const tecla = (e) => { if (!raiz.isConnected) return document.removeEventListener('keydown', tecla); if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && !/^Page/.test(e.key)) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); palco.scrollBy(0, e.key === 'ArrowDown' ? 160 : -160); return; } if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); avanca(); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); volta(); } else if (e.key === 'Escape') V.ir('aulas/' + id); };
    document.addEventListener('keydown', tecla); return raiz;
  };
})();
