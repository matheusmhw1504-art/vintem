/* Um tema: Entender, Praticar, Conferir, Decidir e o código para o professor. */
(() => {
  'use strict';
  const V = window.V, { h, $, botao, F, inteiro, rosto, zero, doTema, completo, acertos, guardar } = V, { R0, P } = window.Fmt, desenhar = (x) => V.desenhar(x);
  const PASSOS = [['entender', 'Entender'], ['praticar', 'Praticar'], ['conferir', 'Conferir'], ['decidir', 'Decidir']];
  function barras(fig) {
    const max = Math.max(...fig.barras.map((b) => b[1]));
    return h('figure.fig', null, h('figcaption', null, fig.t), h('dl.barras', null, fig.barras.map(([r, v, txt, cor]) =>
      h('div', null, h('dt', null, r), h('dd', null, h('span.barras__b.c-' + cor, { style: { '--w': Math.max(1.5, v / max * 100) + '%' } }), h('b', null, txt))))));
  }
  function numeros(caixa, nums) {
    caixa.replaceChildren(...nums.map(([r, v, obs, tom]) => h('div' + (tom ? '.num--' + tom : ''), null, h('dt', null, r), h('dd', null, v), obs ? h('dd.num__obs', null, obs) : null)));
  }
  function grafico() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.classList.add('gr'); svg.setAttribute('role', 'img');
    const leg = h('div.leg'), dica = h('p.dica', { 'aria-hidden': 'true' }), outro = h('div.gr-html'), caixa = h('div.gr-caixa', null, leg, svg, dica, outro);
    let g = null, ctl = null;
    const desenha = () => { if (g && g.tipo === 'linhas' && svg.clientWidth) ctl = window.Graficos.linhas(svg, g); };
    const ro = new ResizeObserver(desenha); ro.observe(caixa);
    const val = (x) => g.eixo === 'meses' && x < 1e5 ? window.Fmt.R(x) : R0(x);
    const mostra = (k) => { dica.textContent = (g.rotulo ? g.rotulo(k) + ': ' : `${k} ${k === 1 ? { meses: 'mês', anos: 'ano' }[g.eixo] || g.eixo : g.eixo}: `) + g.series.map(([n, p]) => `${n} ${val(p[k])}`).join(' · '); };
    svg.addEventListener('pointermove', (ev) => { if (ctl) mostra(ctl.em(ev.clientX - svg.getBoundingClientRect().left)); });
    svg.addEventListener('pointerleave', () => { if (ctl) { ctl.sair(); mostra(g.x.length - 1); } });
    return { caixa, pinta(novoG) {
      g = novoG; const lin = g.tipo === 'linhas'; svg.toggleAttribute('hidden', !lin); svg.style.display = lin ? '' : 'none'; dica.hidden = !lin; leg.hidden = !lin; outro.hidden = lin;
      if (lin) {
        leg.replaceChildren(...g.series.map(([n, , c]) => h('span.leg__i.c-' + c, null, n)));
        svg.setAttribute('aria-label', 'Gráfico de linhas. ' + g.series.map(([n, p]) => `${n}: começa em ${R0(p[0])} e termina em ${R0(p[p.length - 1])}`).join('. ')); desenha(); mostra(g.x.length - 1);
      } else if (g.tipo === 'moedas') {
        outro.replaceChildren(h('div.pote', { role: 'img', 'aria-label': `${g.total} moedas: ${g.tem} já guardadas e ${g.porSemana} a mais por semana` }, Array.from({ length: g.total }, (_, k) => { const s = k < g.tem ? 0 : Math.floor((k - g.tem) / g.porSemana) + 1; return h('i' + (s === 0 ? '.tem' : s % 2 ? '.a' : '.b'), null, s && (k - g.tem) % g.porSemana === 0 ? String(s) : ''); })), h('p.dica', null, 'As verdes escuras você já tem. O número marca o começo de cada semana.'));
      } else if (g.tipo === 'pilha') {
        outro.replaceChildren(h('div.pilha', null, g.partes.filter((x) => x[1] > 0).map(([n, v, txt, c]) => h('div.pilha__p.c-' + c, { style: { '--h': v / g.total * 100 + '%' } }))),
          h('dl.pilha__l', null, g.partes.map(([n, v, txt, c]) => h('div', null, h('dt.leg__i.c-' + c, null, n), h('dd', null, h('b', null, txt), ' ', P(v, 0))))));
      } else {
        const max = Math.max(g.base || 0, ...g.itens.map((x) => x[1]));
        outro.replaceChildren(h('div.col', { style: { '--n': g.itens.length } }, g.base ? h('span.col__base', { style: { '--b': g.base / max * 100 + '%' } }, h('i', null, `${g.rotBase}: ${R0(g.base)}`)) : null,
          g.itens.map(([n, v, txt, c]) => h('div.col__c', null, h('div.col__a', null, h('b' + (v / max < .2 ? '.fora' : ''), { style: { '--b': v / max * 100 + '%' } }, txt), h('span.c-' + c, { style: { '--b': v / max * 100 + '%' } })), h('p', null, n)))));
      }
    } };
  }

  const VOLTA = { aluno: ['trilha', 'Trilha'], professor: ['aulas', 'Aulas'], escola: ['conteudo', 'Conteúdo'] };
  // Cada parte tem endereço próprio (juros/praticar): o voltar do celular volta uma parte.
  const SLUG = [...PASSOS.map((x) => x[0]), 'concluido'];
  V.telas.tema = (t, parte) => {
    const d = doTema(t), qual = SLUG.indexOf(parte); if (qual >= 0) d.passo = qual; else V.troca(t.id + '/' + SLUG[d.passo]);
    const ir = (p) => { d.passo = p; d.max = Math.max(d.max, p); guardar(); V.ir(t.id + '/' + SLUG[p]); }, [vai, rot] = VOLTA[V.S.papel];
    const cab = h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: '#' + (vai === 'aulas' ? 'aulas/' + t.id : vai), id: 'voltar-trilha' }, rot), h('p.tcab__n', null, t.titulo)),
      h('nav.passos', { 'aria-label': 'Partes do tema' }, PASSOS.map(([id, nome], k) => h('button', { type: 'button', id: 'passo-' + id, 'aria-current': d.passo === k ? 'step' : null, 'data-feito': (k === 0 ? d.max > 0 : k === 1 ? d.mexeu : k === 2 ? d.fim.every(Boolean) : d.dec !== null) ? '' : null, onclick: () => ir(k) }, nome))));
    return h('article.tema.tema--' + t.etapa, null, cab, [entender, praticar, conferir, decidir, resultado][d.passo](t, d, ir));
  };
  const rodape = V.rodape = (...b) => h('div.rodape', null, b);

  // Palavra difícil: o botão abre a explicação logo abaixo do parágrafo. Uma aberta por vez.
  function teoria(t) {
    const lista = Object.entries(V.toque(t.id)).sort((a, b) => b[0].length - a[0].length), falta = new Map(lista), dica = lista.length && !V.S.tocou ? h('p.toque-dica', null, 'Não conhece uma palavra ', h('span.toque', null, 'pontilhada'), '? Toque nela.') : null;
    let aberta = null, n = 0; const fecha = () => { if (!aberta) return; aberta.b.setAttribute('aria-expanded', 'false'); aberta.x.remove(); aberta = null; };
    const abre = (b, w, expl) => { const era = aberta && aberta.b === b; fecha(); if (era) return; const x = h('p.toque-nota', { id: 'nota-' + b.id, role: 'status' }); b.closest('p').after(x); x.append(h('b', null, w[0].toUpperCase() + w.slice(1) + ': '), expl); b.setAttribute('aria-expanded', 'true'); aberta = { b, x }; if (!V.S.tocou) { V.S.tocou = true; guardar(); } };
    const parte = (txt) => {
      let melhor = null; for (const [w, expl] of falta) { const m = new RegExp('(?<![\\p{L}\\d])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\d])', 'u').exec(txt); if (m && (!melhor || m.index < melhor.i)) melhor = { i: m.index, w, expl }; }
      if (!melhor) return [txt]; const { i, w, expl } = melhor; falta.delete(w);
      const b = h('span.toque', { role: 'button', tabindex: '0', id: 'palavra-' + (++n), 'aria-expanded': 'false', onclick: () => abre(b, w, expl), onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(b, w, expl); } } }, w);
      return [txt.slice(0, i), b, ...parte(txt.slice(i + w.length))]; };
    const cx = h('div.teoria', null, dica, t.teoria.map((s) => h('section', null, h('h2', null, s.t), s.p.map((x) => h('p', null, parte(x))), s.formula ? h('p.formula', null, s.formula) : null)));
    cx.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aberta) { const b = aberta.b; fecha(); b.focus(); } }); return cx;
  }
  const conversa = (t) => h('div.conversa', null, t.conversa.map(([q, txt], k) => h('div.fala' + (k && t.conversa[k - 1][0] === q ? '.fala--segue' : '') + (k % 2 && t.conversa.some((c) => c[0] !== q) ? '.fala--d' : ''), null, rosto(q), h('p', null, h('b', null, V.ROSTOS[q]), txt))));
  // Médio: um palpite antes de estudar, e a mesma pergunta de volta depois da leitura.
  function palpite(t, d) {
    const p = t.palpite, st = h('p.palpite__s', { role: 'status' }), seu = h('p.palpite__v'), res = h('div', { 'aria-live': 'polite' });
    const bs = p.o.map((o, k) => h('button.palpite__o', { type: 'button', id: 'palpite-' + k, onclick: () => { d.palpite = k; guardar(); pinta(); } }, o));
    const pinta = () => { bs.forEach((b, k) => b.setAttribute('aria-pressed', String(d.palpite === k))); st.textContent = d.palpite === null ? 'Ainda não precisa saber. É só um palpite.' : 'Palpite guardado. A resposta está depois do texto.'; seu.textContent = d.palpite === null ? '' : `Seu palpite: ${p.o[d.palpite]}.`; seu.hidden = d.palpite === null; if (res.firstChild && res.firstChild.id !== 'ver-palpite') mostra(); };
    const mostra = () => res.replaceChildren(h('div.palpite__r', { id: 'resposta-palpite', tabindex: '-1' }, h('b', null, d.palpite === p.c ? `Você acertou: ${p.o[p.c]}.` : `Resposta: ${p.o[p.c]}.`), h('p', null, p.r)));
    res.append(botao('ver-palpite', 'Ver a resposta', '', () => { mostra(); $('resposta-palpite').focus({ preventScroll: true }); })); pinta();
    return { antes: h('section.palpite', { 'aria-label': 'Seu palpite' }, h('h2', null, p.p), h('div.palpite__l', null, bs), st), depois: h('section.palpite.palpite--fim', null, h('h2', null, 'Lembra da pergunta do começo?'), h('p', null, p.p), seu, res) };
  }
  const exemplo = (t) => h('section.exemplo', null, h('h2', null, t.exemplo.t), h('dl', null, t.exemplo.linhas.map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b)))), h('p', null, t.exemplo.nota));
  function entender(t, d, ir) {
    const pal = t.palpite ? palpite(t, d) : null;
    return h('div', null, h('div.capa', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, t.titulo), h('p', null, t.resumo + '.'), h('p.capa__m', null, t.etapa === 'f15' ? `${t.min} minutos, junto com a professora` : `${t.min} minutos, com teoria, prática, 4 questões e um caso`)),
        V.foto(t.id, '.foto--tema')), h('div.corpo', null,
      pal ? h('div.comeco', null, conversa(t), pal.antes) : t.conversa ? conversa(t) : null,
      h('div.duas', null, teoria(t),
        h('aside.lado', null, exemplo(t), barras(t.figura),
          h('section.termos', null, h('h2', null, 'Termos deste tema'), h('dl', null, t.termos.map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b))))))),
      pal ? pal.depois : null,
      rodape(botao('seguir', 'Praticar', '.botao--forte', () => ir(1)))));
  }

  function praticar(t, d, ir) {
    const p = t.pratica, topo = h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, p.titulo), h('p', null, p.texto));
    const fim = rodape(botao('voltar', 'Voltar', '', () => ir(0)), botao('seguir', 'Ir para as questões', '.botao--forte', () => ir(2)));
    const meio = meioPratica(p, d), marca = () => { if (!d.mexeu) { d.mexeu = true; guardar(); } }; meio.addEventListener('input', marca); meio.addEventListener('click', (e) => { if (e.target.closest('button,label')) marca(); });
    return h('div.corpo.corpo--pratica', null, topo, meio, h('p.nota', null, p.limite), t.id === 'investimentos' ? h('p.acoes', null, V.link('#investir/simular', 'Testar com os anos que aconteceram', '', 'ver-investir')) : null, fim);
  }
  function caixaDesafio(p, d) {
    const st = h('p.desafio__s', { role: 'status' });
    const cx = h('section.desafio', null, h('h2', null, 'Desafio'), h('p', null, p.desafio), st);
    return { cx, ver(ok) { if (ok && !d.desafio) { d.desafio = true; guardar(); } cx.classList.toggle('desafio--ok', d.desafio); const m = ok ? 'Isso. Desafio resolvido.' : d.desafio ? 'Já resolvido. Pode continuar testando.' : p.tipo ? 'Ainda não. Continue tentando.' : 'Ainda não. Mexa nos controles.'; if (st.textContent !== m) st.textContent = m; } };
  }
  // Telas com muitos controles: uma pergunta aberta por vez, com a conta escrita embaixo.
  function emPassos(p, controle) {
    const l = p.passos.map((x, k) => {
      const r = h('p.passo__r', { role: 'status' }), corpo = h('div.passo__c', { id: 'passo-c' + (k + 1) }, x.ids.map(controle)), b = h('button', { type: 'button', id: 'passo-' + (k + 1), 'aria-controls': 'passo-c' + (k + 1), onclick: () => abre(k) }, h('i', { 'aria-hidden': 'true' }, String(k + 1)), h('span', null, x.t));
      const seg = k < p.passos.length - 1 ? h('button.botao.passo__p', { type: 'button', id: 'passo-seg-' + (k + 1), onclick: () => { abre(k + 1); const f = $('passo-' + (k + 2)); f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' }); } }, 'Próxima pergunta') : null;
      return { r, corpo, b, seg, li: h('li.passo', null, h('h2.passo__q', null, b), corpo, r, seg) }; });
    const abre = (k) => l.forEach((x, j) => { const a = j === k; x.li.classList.toggle('passo--aberto', a); x.corpo.hidden = !a; if (a) x.viu = true; x.r.hidden = !x.viu; if (x.seg) x.seg.hidden = !a; x.b.setAttribute('aria-expanded', String(a)); }); abre(0);
    return { cx: h('ol.umporvez', null, l.map((x) => x.li)), conta: (v) => l.forEach((x, k) => { const [a, b] = p.passos[k].diz(v), y = a + ' ' + b; if (x.r.textContent !== y) x.r.replaceChildren(a + ' ', h('b', null, b)); }) };
  }
  function simulador(p, d) {
    const v = {}, g = grafico(), nums = h('dl.nums'), frase = h('p.frase', { 'aria-live': 'polite' }), des = caixaDesafio(p, d);
    const saidas = {}, entradas = {};
    for (const c of p.controles) { const x = d.prat && Number(d.prat[c.id]); v[c.id] = Number.isFinite(x) && x >= c.min && x <= c.max ? x : c.v; }
    if (p.escolha) v[p.escolha.id] = d.prat && p.escolha.o.some((o) => o[0] === d.prat[p.escolha.id]) ? d.prat[p.escolha.id] : p.escolha.v;
    const roda = () => { const r = p.calc(v); numeros(nums, r.nums); g.pinta(r.graf); frase.textContent = r.frase || ''; frase.hidden = !r.frase; des.ver(p.ok(v)); d.prat = { ...v }; if (p.passos) passos.conta(v); };
    const poe = (c, x) => { v[c.id] = Math.min(c.max, Math.max(c.min, Math.round(x / c.step) * c.step)); v[c.id] = Number(v[c.id].toFixed(4)); const e = entradas[c.id]; e.value = v[c.id]; e.style.setProperty('--p', (v[c.id] - c.min) / (c.max - c.min) * 100 + '%'); saidas[c.id].textContent = c.f(v[c.id]); e.setAttribute('aria-valuetext', c.f(v[c.id])); };
    const controles = p.controles.map((c) => {
      const id = 'c-' + c.id; saidas[c.id] = h('output', { for: id });
      entradas[c.id] = h('input', { type: 'range', id, min: c.min, max: c.max, step: c.step, oninput: (e) => { poe(c, Number(e.target.value)); roda(); }, onchange: guardar });
      const mexe = (s) => () => { poe(c, v[c.id] + s * c.step); roda(); guardar(); };
      const linha = h('div.ctl', null, h('div.ctl__r', null, h('label', { for: id }, c.rot), saidas[c.id]), h('div.ctl__l', null, h('button', { type: 'button', 'aria-label': 'Diminuir ' + c.rot, id: id + '-menos', onclick: mexe(-1) }, '−'), entradas[c.id], h('button', { type: 'button', 'aria-label': 'Aumentar ' + c.rot, id: id + '-mais', onclick: mexe(1) }, '+')));
      return linha;
    });
    p.controles.forEach((c) => poe(c, v[c.id]));
    const seg = p.escolha ? h('fieldset.seg', null, h('legend', null, p.escolha.rot), p.escolha.o.map(([val, nome]) => h('label', null, h('input', { type: 'radio', name: p.escolha.id, id: 'c-' + p.escolha.id + '-' + val, value: val, checked: v[p.escolha.id] === val, onchange: () => { v[p.escolha.id] = val; roda(); guardar(); } }), h('span', null, nome)))) : null;
    const inicial = botao('valores-iniciais', 'Valores iniciais', '.botao--texto', () => { p.controles.forEach((c) => poe(c, c.v)); if (p.escolha) { v[p.escolha.id] = p.escolha.v; $('c-' + p.escolha.id + '-' + p.escolha.v).checked = true; } roda(); guardar(); });
    const passos = p.passos ? emPassos(p, (id) => p.escolha && p.escolha.id === id ? seg : controles[p.controles.findIndex((c) => c.id === id)]) : null;
    roda();
    return h('div.sim' + (passos ? '.sim--umporvez' : ''), null, h('div.sim__c', null, passos ? passos.cx : [seg, controles], inicial, des.cx), h('div.sim__r', null, nums, frase, g.caixa));
  }
  function mensagens(p, d) {
    const r = d.prat && Array.isArray(d.prat.m) ? p.mensagens.map((_, k) => typeof d.prat.m[k] === 'boolean' ? d.prat.m[k] : null) : p.mensagens.map(() => null);
    const placar = h('p.frase', { role: 'status' });
    const conta = () => { const n = r.filter((x) => x !== null).length, c = r.filter((x, k) => x === p.mensagens[k].golpe).length; placar.textContent = n === 0 ? `${p.mensagens.length} ${p.itens || 'mensagens'} para avaliar.` : `Você avaliou ${n} de ${p.mensagens.length} e acertou ${c}.`; };
    const lista = p.mensagens.map((m, k) => {
      const res = h('div.msg__r', { 'aria-live': 'polite' }), bs = [true, false].map((val) => h('button.botao', { type: 'button', id: `msg-${k}-${val ? 'golpe' : 'ok'}`, onclick: () => { r[k] = val; d.prat = { m: r }; guardar(); mostra(); conta(); } }, (p.rotulos || ['É golpe', 'Sem sinal claro'])[val ? 0 : 1]));
      const mostra = () => { if (r[k] === null) return; bs.forEach((b, j) => { b.disabled = true; b.setAttribute('aria-pressed', String((j === 0) === r[k])); }); const ok = r[k] === m.golpe; res.replaceChildren(h('p.volta-' + (ok ? 'ok' : 'erro'), null, h('b', null, ok ? 'Certo. ' : 'Não foi dessa vez. '), m.m)); };
      mostra(); return h('li.msg', null, h('div.msg__b', null, h('b', null, m.de), h('p', null, m.t)), h('div.msg__a', null, bs), res);
    });
    conta(); return h('div', null, placar, h('ol.msgs', null, lista));
  }
  function escolhas(p, d) {
    const v = d.prat && Array.isArray(d.prat.e) ? p.grupos.map((g, k) => inteiro(d.prat.e[k], 0, g[1].length - 1) ? d.prat.e[k] : 0) : p.grupos.map((_, k) => k === 0 || k === 3 ? 1 : 0);
    const des = caixaDesafio(p, d), nums = h('dl.nums'), diz = h('p', { role: 'status' }), nivel = h('div.medidor', null, h('span'));
    const roda = () => { const tot = p.grupos.reduce((s, g, k) => s + g[1][v[k]][1], 0), falta = p.limiteGasto - tot;
      numeros(nums, [[p.rotulo, R0(tot), '', falta < 0 ? 'ruim' : ''], [falta < 0 ? 'Passou do limite' : 'Ainda dá para gastar', R0(Math.abs(falta)), `limite de ${R0(p.limiteGasto)}`, falta < 0 ? 'ruim' : ''], ['Por pessoa', window.Fmt.R(tot / p.pessoas)]]);
      nivel.firstChild.style.setProperty('--w', Math.min(100, tot / p.limiteGasto * 100) + '%'); nivel.classList.toggle('medidor--ruim', falta < 0);
      const m = falta < 0 ? `Epa! Passou R$ ${-falta} do limite. O que dá para trocar?` : falta >= 60 ? 'Cabe com folga. Querem melhorar alguma coisa?' : 'Coube! E o dinheiro do imprevisto está salvo.'; if (diz.textContent !== m) diz.textContent = m;
      des.ver(p.ok(tot, v)); d.prat = { e: v }; };
    const gs = p.grupos.map(([nome, ops], k) => h('fieldset.escolha', null, h('legend', null, nome), ops.map(([n, val], j) => h('label', null, h('input', { type: 'radio', name: 'g' + k, id: `g${k}-${j}`, checked: v[k] === j, onchange: () => { v[k] = j; roda(); guardar(); } }), h('span', null, h('b', null, n), val ? R0(val) : 'Grátis')))));
    roda(); return h('div.sim', null, h('div.sim__c', null, gs), h('div.sim__r', null, h('div.fala', null, rosto(p.quem), diz), nivel, nums, des.cx));
  }

  // Lista de compras com limite: toca para levar, toca de novo para tirar.
  function cesta(p, d) {
    const v = p.itens.map((_, k) => !!(d.prat && Array.isArray(d.prat.c) && d.prat.c[k] === true)), des = caixaDesafio(p, d), nums = h('dl.nums'), diz = h('p', { role: 'status' }), nivel = h('div.medidor', null, h('span'));
    const roda = () => { const tot = p.itens.reduce((s, x, k) => s + (v[k] ? x[1] : 0), 0), falta = p.limiteGasto - tot, oblig = p.itens.filter((x, k) => x[2] && !v[k]).length;
      numeros(nums, [[p.rotulo, R0(tot), '', falta < 0 ? 'ruim' : ''], [falta < 0 ? 'Passou do limite' : 'Ainda dá para gastar', R0(Math.abs(falta)), `limite de ${R0(p.limiteGasto)}`, falta < 0 ? 'ruim' : '']]);
      nivel.firstChild.style.setProperty('--w', Math.min(100, tot / p.limiteGasto * 100) + '%'); nivel.classList.toggle('medidor--ruim', falta < 0); const m = p.diz(tot, v, oblig); if (diz.textContent !== m) diz.textContent = m; des.ver(p.ok(tot, v)); d.prat = { c: [...v] }; };
    const caixas = h('fieldset.escolha.escolha--cesta', null, h('legend', null, p.lista), p.itens.map(([n, val], k) => h('label', null, h('input', { type: 'checkbox', id: 'item-' + k, checked: v[k], onchange: (e) => { v[k] = e.target.checked; roda(); guardar(); } }), h('span', null, h('b', null, n), R0(val)))));
    roda(); return h('div.sim', null, h('div.sim__c', null, caixas), h('div.sim__r', null, h('div.fala', null, rosto(p.quem), diz), nivel, nums, des.cx));
  }
  // Caixa da lojinha: monta o troco com notas de brinquedo.
  function troco(p, d) {
    const N = p.rodadas.length, VAL = [20, 10, 5, 2, 1]; let r = d.prat && inteiro(d.prat.r, 0, N) ? d.prat.r : 0, mao = [];
    const des = caixaDesafio(p, d), palco = h('div.caixa'), diz = h('p.frase', { role: 'status' }), ajuda = h('div', { 'aria-live': 'polite' });
    const dica = (humor, txt) => ajuda.replaceChildren(V.fala('quinho', humor, [h('p', null, txt)], '.guia--lado')); dica('', 'Dica: comece pelo preço e conte até chegar no valor que a pessoa pagou.');
    const nota = (x, id, rot, fn) => h('button.nota-d.nota-d--' + x, { type: 'button', id, 'aria-label': rot, onclick: fn }, h('b', null, String(x)), h('span', null, x === 1 ? 'real' : 'reais'));
    const monta = (msg) => {
      des.ver(r >= N); d.prat = { r };
      if (r >= N) { diz.textContent = 'Você atendeu todo mundo!'; palco.replaceChildren(botao('troco-de-novo', 'Atender de novo', '', () => { r = 0; mao = []; monta(); guardar(); })); return; }
      const [que, preco, pagou] = p.rodadas[r], certo = pagou - preco, soma = mao.reduce((a, b) => a + b, 0); diz.textContent = msg || `Cliente ${r + 1} de ${N}: comprou ${que}.`;
      palco.replaceChildren(h('dl.nums', null, [['Preço', R0(preco)], ['Pagou com', R0(pagou)], ['Na sua mão', R0(soma)]].map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b)))),
        h('div.caixa__g', { role: 'group', 'aria-label': 'Gaveta do caixa' }, VAL.map((x) => nota(x, 'nota-' + x, `Pegar ${x === 1 ? 'moeda' : 'nota'} de ${x} ${x === 1 ? 'real' : 'reais'}`, () => { if (mao.length < 12) mao.push(x); monta(); $('nota-' + x).focus({ preventScroll: true }); }))),
        h('div.caixa__m', { role: 'group', 'aria-label': 'Troco na mão' }, mao.length ? mao.map((x, k) => nota(x, 'mao-' + k, `Devolver ${x} à gaveta`, () => { mao.splice(k, 1); monta(); const f = $('mao-0') || $('nota-20'); f.focus({ preventScroll: true }); })) : h('p.nota', null, 'O troco aparece aqui. Toque para devolver à gaveta.')),
        botao('entregar', 'Entregar o troco', '.botao--forte', () => { if (soma === certo) { dica('f', `Isso! De ${R0(preco)} até ${R0(pagou)} são ${R0(certo)}.`); r++; mao = []; monta(r < N ? `Troco certo: ${R0(certo)}. Próximo! Cliente ${r + 1} de ${N}: comprou ${p.rodadas[r][0]}.` : ''); } else dica('p', `Conte comigo: começa em ${R0(preco)} e vai até ${R0(pagou)}. Você já tem ${R0(soma)} na mão.`), monta(soma < certo ? `Ainda falta ${R0(certo - soma)}.` : `Passou ${R0(soma - certo)}. Tire um pouco.`); guardar(); const f = $('entregar') || $('troco-de-novo'); if (f) f.focus({ preventScroll: true }); }));
    }; monta();
    return h('div.sim', null, h('div.sim__c', null, diz, palco), h('div.sim__r', null, ajuda, des.cx));
  }

  function conferir(t, d, ir) {
    if (d.q > 3 || (d.fim.every(Boolean) && d.q === 4)) {
      const c = acertos(t);
      return h('div.corpo.corpo--estreito', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, `${c} de 4 na primeira tentativa`), h('p', null, c === 4 ? t.etapa === 'f15' ? 'Muito bem! Agora venha ajudar o Quinho a decidir.' : 'Você domina a conta. Agora vem a parte difícil: decidir.' : 'Reveja abaixo o raciocínio das que escaparam.')),
        h('ol.revisao', null, t.questoes.map((q, k) => h('li' + (d.resp[k] === q.c ? '.ok' : ''), null, h('p', null, q.p), h('p.revisao__r', null, h('b', null, q.o[q.c] + '. '), q.r)))),
        rodape(V.confirma('refazer-questoes', 'Refazer as questões', 'Apagar as respostas?', '', () => { V.esqueceErros(t.id, true); d.resp = [null, null, null, null]; d.fim = [false, false, false, false]; d.q = 0; guardar(); desenhar(true); }), botao('seguir', 'Ir para o caso', '.botao--forte', () => ir(3))));
    }
    const k = d.q, q = t.questoes[k], quem = V.guia(t.etapa, t.n), volta = h('div.volta', { 'aria-live': 'polite' }), prox = botao('proxima', k < 3 ? 'Próxima questão' : 'Ver resultado', '.botao--forte', () => { d.q = k + 1; guardar(); desenhar(true); }, { hidden: !d.fim[k] });
    V.chama(quem);
    let tent = d.resp[k] !== null && !d.fim[k] ? 1 : 0;
    const ops = q.o.map((o, j) => h('button.op', { type: 'button', id: 'op-' + j, onclick: () => {
      if (d.fim[k]) return; if (d.resp[k] === null) d.resp[k] = j; tent++;
      if (j === q.c || tent >= 2) d.fim[k] = true;
      guardar(); mostra(j); const livre = d.fim[k] ? prox : ops.find((b) => !b.disabled); if (livre) livre.focus({ preventScroll: true }); volta.scrollIntoView({ block: 'nearest' });
    } }, h('i', { 'aria-hidden': 'true' }, 'ABCD'[j]), h('span', null, o)));
    const mostra = (j) => {
      if (j !== null && j !== q.c) { ops[j].classList.add('op--erro'); ops[j].disabled = true; }
      if (d.fim[k]) { ops.forEach((b, n) => { b.disabled = true; if (n === q.c) b.classList.add('op--certa'); }); prox.hidden = false; }
      volta.replaceChildren(V.fala(quem, j === q.c ? 'f' : 'p', [j !== null && j !== q.c ? h('p.volta-erro', null, h('b', null, d.fim[k] ? 'Ainda não. ' : 'Não é essa. '), q.e[j], d.fim[k] ? '' : ' Tente mais uma vez.') : null,
        d.fim[k] ? h('p.volta-ok', null, h('b', null, j === q.c ? 'Certo. ' : `Resposta: ${q.o[q.c]}. `), q.r) : null].filter(Boolean)));
    };
    if (d.fim[k]) mostra(d.resp[k]); else if (d.resp[k] !== null) mostra(d.resp[k]);
    return h('div.corpo.corpo--estreito.corpo--guia', null, h('p.conta-q', null, `Questão ${k + 1} de 4`, h('span.pontos', { 'aria-hidden': 'true' }, [0, 1, 2, 3].map((n) => h('i' + (d.fim[n] ? (d.resp[n] === t.questoes[n].c ? '.ok' : '.erro') : n === k ? '.agora' : ''))))),
      h('h1.pergunta', { id: 'titulo', tabindex: '-1' }, q.p), h('div.ops', null, ops), volta, rodape(k > 0 ? botao('voltar', 'Voltar', '', () => { d.q = k - 1; guardar(); desenhar(true); }) : botao('voltar', 'Rever a prática', '', () => ir(1)), prox));
  }

  function decidir(t, d, ir) {
    const c = t.decisao, painel = h('div.pros', { 'aria-live': 'polite' }), fim = botao('seguir', 'Concluir o tema', '.botao--forte', () => ir(4), { disabled: d.dec === null });
    const mostra = () => { if (d.dec === null) return; const o = c.o[d.dec]; fim.disabled = false; painel.replaceChildren(h('div', null, h('h2', null, 'A favor'), h('p', null, o.bom)), h('div', null, h('h2', null, 'Fique de olho'), h('p', null, o.olho))); outras.hidden = false; };
    const outras = h('details.outras', { hidden: true }, h('summary', null, 'Comparar com as outras saídas'), h('dl', null, c.o.map((o) => h('div', null, h('dt', null, o.t), h('dd', null, h('b', null, 'A favor: '), o.bom), h('dd', null, h('b', null, 'Fique de olho: '), o.olho)))));
    const ops = h('fieldset.casos', null, h('legend', null, c.p), c.o.map((o, k) => h('label', null, h('input', { type: 'radio', name: 'dec', id: 'dec-' + k, checked: d.dec === k, onchange: () => { d.dec = k; guardar(); mostra(); } }), h('span', null, o.t))));
    const txt = h('textarea', { id: 'justifica', rows: 3, maxlength: 1200, placeholder: t.etapa === 'f15' ? 'Escolhi porque…' : 'Exemplo: escolhi porque economiza dinheiro e…', valor: d.txt, oninput: (e) => { d.txt = e.target.value; guardar(); } });
    mostra();
    return h('div.corpo.corpo--estreito', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Um caso para decidir'), h('p', null, c.caso)), ops, painel, outras,
      h('div.just', null, h('label', { for: 'justifica' }, t.etapa === 'f15' ? 'Conte por que você escolheu' : 'Defenda a sua escolha com um número e um motivo'), txt, h('p.nota', null, 'O texto fica só neste aparelho. Não há resposta única: o que conta é o argumento.')),
      rodape(botao('voltar', 'Voltar', '', () => ir(2)), fim));
  }

  function resultado(t, d, ir) {
    const ok = completo(t), lista = V.trilha(t.etapa), prox = lista[lista.findIndex((x) => x.id === t.id) + 1], aluno = V.S.papel === 'aluno', cod = ok ? F.gerarCodigo(t.n, d.resp, d.dec) : null, av = h('p.nota', { role: 'status' });
    const falta = d.fim.findIndex((x) => !x);
    return h('div.corpo.corpo--estreito', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, ok ? 'Tema concluído' : 'Falta pouco'), h('p', null, ok ? `${t.titulo}: você acertou ${acertos(t)} de 4 na primeira tentativa${d.desafio ? ' e resolveu o desafio' : ''}.` : 'Responda as quatro questões e escolha uma saída no caso para gerar o código.')),
      ok ? h('div.galera', { 'aria-hidden': 'true' }, V.rostoDe(V.guia(t.etapa, t.n), 'f')) : null,
      ok ? h('section.codigo', null, h('h2', null, 'Código para o professor'), h('p.codigo__v', { id: 'codigo-valor' }, cod), h('p', null, 'Ele leva só o tema, as respostas e a decisão. Não leva nome nem o que você escreveu.'),
        botao('copiar', 'Copiar código', '', async () => { try { await navigator.clipboard.writeText(cod); av.textContent = 'Código copiado.'; } catch (e) { av.textContent = 'Não deu para copiar. Selecione o código e copie.'; } }), av) : botao('completar', falta >= 0 ? 'Voltar às questões' : 'Ir para o caso', '.botao--forte', () => { if (falta >= 0) { d.q = falta; ir(2); } else ir(3); }),
      ok && aluno ? h('section.segue', null, h('h2', null, 'E agora?'), h('div.segue__l', null,
        h('a.segue__c', { href: '#treino/' + t.id, id: 'ir-treino' }, h('b', null, 'Treinar este tema'), h('span', null, `${V.meta(t.id).treino} exercícios, do mais fácil ao desafio`)),
        (window.APOIO[t.id] || {}).casa ? h('div.segue__c', null, h('b', null, 'Para fazer em casa: ' + window.APOIO[t.id].casa.t), h('span', null, window.APOIO[t.id].casa.p)) : null)) : null,
      ok ? rodape(V.confirma('refazer', 'Refazer o tema', 'Apagar e refazer?', '', () => { V.apagaTema(t); guardar(); V.ir(t.id + '/entender'); }), !aluno ? V.link('#aulas/' + t.id, 'Voltar para a aula', '.botao--forte') : prox ? h('a.botao.botao--forte', { href: '#' + prox.id, id: 'proximo-tema' }, 'Próximo: ' + prox.titulo) : t.etapa === 'medio' ? h('a.botao.botao--forte', { href: '#projeto' }, 'Ir para o projeto final') : h('a.botao.botao--forte', { href: '#trilha' }, 'Voltar para a trilha')) : null);
  }


  const meioPratica = (p, d) => ({ mensagens, escolhas, cesta, troco })[p.tipo] ? { mensagens, escolhas, cesta, troco }[p.tipo](p, d) : simulador(p, d);
  V.pratica = meioPratica; V.figura = barras; V.exemplo = exemplo;
  // Prática solta, aberta a partir de Treinar. Usa o mesmo progresso do tema.
  V.telas.simular = (id) => { const t = V.tema(id), d = zero();  return h('article.tema', null, h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: '#treinar' }, 'Treinar'), h('p.tcab__n', null, t.titulo))), h('div.corpo.corpo--pratica', null, V.abre(t.pratica.titulo, t.pratica.texto), meioPratica(t.pratica, d), h('p.nota', null, t.pratica.limite), rodape(V.link('#treinar', 'Voltar'), V.link('#' + t.id, 'Abrir o tema completo', '.botao--forte')))); };
})();
