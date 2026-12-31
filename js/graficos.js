/* Gráficos em SVG, desenhados na largura real. Texto sempre por textContent. */
window.Graficos = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const s = (tag, at, txt) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt !== undefined) e.textContent = txt; return e; };
  const curto = (v) => { const a = Math.abs(v), n = (x, c) => x.toLocaleString('pt-BR', { maximumFractionDigits: c });
    return a >= 1e6 ? n(v / 1e6, 1) + ' mi' : a >= 1e4 ? n(v / 1e3, 0) + ' mil' : n(v, 0); };
  const passo = (max, q) => { const b = max / q, p = Math.pow(10, Math.floor(Math.log10(b))), f = b / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
  function linhas(svg, g) {
    const W = svg.clientWidth || 600, H = svg.clientHeight || 300, m = { t: 18, r: 16, b: 34, l: 58 };
    const todos = g.series.flatMap((x) => x[1]), max = Math.max(1, ...todos), p = passo(max, 4), teto = Math.ceil(max / p - 1e-9) * p;
    const n = g.x.length - 1, X = (k) => m.l + (W - m.l - m.r) * (n ? k / n : 0), Y = (v) => H - m.b - (H - m.t - m.b) * v / teto;
    svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    for (let v = 0; v <= teto + p / 2; v += p) svg.append(s('line', { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), class: v ? 'gr-grade' : 'gr-base' }), s('text', { x: m.l - 8, y: Y(v) + 4, 'text-anchor': 'end', class: 'gr-txt' }, curto(v)));
    const px = Math.max(1, Math.ceil(n / Math.min(6, Math.max(2, Math.floor((W - 80) / 70)))));
    for (let k = 0; k <= n; k += px) svg.append(s('text', { x: X(k), y: H - 12, 'text-anchor': k === 0 ? 'start' : k === n ? 'end' : 'middle', class: 'gr-txt' }, g.rot ? g.rot[k] : k + (k + px > n ? ' ' + g.eixo : '')));
    g.series.forEach(([nome, pts, cor], i) => {
      const d = pts.map((v, k) => (k ? 'L' : 'M') + X(k).toFixed(1) + ' ' + Y(v).toFixed(1)).join('');
      if (i === 0) svg.append(s('path', { d: d + `L${X(pts.length - 1)} ${Y(0)}L${X(0)} ${Y(0)}Z`, class: 'gr-area c-' + cor }));
      svg.append(s('path', { d, class: 'gr-linha c-' + cor }), s('circle', { cx: X(pts.length - 1), cy: Y(pts[pts.length - 1]), r: 4.5, class: 'gr-ponto c-' + cor }));
    });
    const guia = s('line', { y1: m.t, y2: H - m.b, class: 'gr-guia', visibility: 'hidden' }); svg.append(guia);
    return { em(x) { const k = Math.max(0, Math.min(n, Math.round((x - m.l) / (W - m.l - m.r) * n))); guia.setAttribute('x1', X(k)); guia.setAttribute('x2', X(k)); guia.setAttribute('visibility', 'visible'); return k; }, sair() { guia.setAttribute('visibility', 'hidden'); } };
  }
  return { linhas, curto };
})();
