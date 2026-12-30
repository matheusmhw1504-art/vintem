/* Telas da Vintém. Conteúdo em temas-*.js, contas em fin.js, 3D em cenas.js e modelos.js.
   Rotas: # (login) | #apresentacao | #trilha | #<id do tema> | #projeto | #resultados | #professor | #planos */
(() => {
  'use strict';
  const { R0, P } = window.Fmt, F = window.Fin, T = window.TEMAS, E = window.ETAPAS;
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const PASSOS = [['entender', 'Entender'], ['praticar', 'Praticar'], ['conferir', 'Conferir'], ['decidir', 'Decidir']];
  const CHAVE = 'vintem-v1';

  function h(sel, at, ...filhos) {
    const [tag, ...cls] = sel.split('.'), e = document.createElement(tag || 'div');
    if (cls.length) e.className = cls.join(' ');
    for (const k in at || {}) {
      const v = at[k];
      if (v === false || v === null || v === undefined) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') for (const p in v) e.style.setProperty(p, v[p]);
      else if (k === 'valor') e.value = v; else if (v === true) e.setAttribute(k, ''); else e.setAttribute(k, v);
    }
    e.append(...filhos.flat(9).filter((x) => x !== null && x !== undefined && x !== false).map((x) => typeof x === 'string' ? x.replace(/R\$ /g, 'R$\u00a0') : x)); return e;
  }
  const rosto = (quem) => h('img.rosto', { src: `img/p-${quem}.webp`, alt: '', width: 300, height: 300 });
  const botao = (id, txt, cls, fn, at) => h('button.botao' + cls, { type: 'button', id, onclick: fn, ...at }, txt);

  /* ---------- Estado: só neste aparelho ---------- */
  const novo = () => ({ papel: null, etapa: 'medio', temas: {}, plano: 'salario', codigos: '' });
  let S = novo();
  const inteiro = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
  function sanear(x) {
    const s = novo(); if (!x || typeof x !== 'object') return s;
    if (x.papel === 'aluno' || x.papel === 'professor') s.papel = x.papel;
    if (E.some((e) => e.id === x.etapa)) s.etapa = x.etapa;
    if (T.some((t) => t.id === x.plano)) s.plano = x.plano;
    if (typeof x.codigos === 'string') s.codigos = x.codigos.slice(0, 5000);
    for (const t of T) {
      const v = x.temas && x.temas[t.id]; if (!v || typeof v !== 'object') continue;
      const d = zero();
      if (inteiro(v.passo, 0, 4)) d.passo = v.passo;
      d.max = inteiro(v.max, 0, 4) ? Math.max(v.max, d.passo) : d.passo;
      if (inteiro(v.q, 0, 4)) d.q = v.q;
      if (Array.isArray(v.resp)) d.resp = [0, 1, 2, 3].map((k) => inteiro(v.resp[k], 0, 3) ? v.resp[k] : null);
      if (Array.isArray(v.fim)) d.fim = [0, 1, 2, 3].map((k) => v.fim[k] === true && d.resp[k] !== null);
      if (inteiro(v.dec, 0, 2)) d.dec = v.dec;
      if (typeof v.txt === 'string') d.txt = v.txt.slice(0, 1200);
      d.desafio = v.desafio === true;
      if (v.prat && typeof v.prat === 'object') d.prat = v.prat;
      s.temas[t.id] = d;
    }
    return s;
  }
  function zero() { return { passo: 0, max: 0, q: 0, resp: [null, null, null, null], fim: [false, false, false, false], dec: null, txt: '', desafio: false, prat: null }; }
  const doTema = (t) => S.temas[t.id] || (S.temas[t.id] = zero());
  const completo = (t) => { const d = S.temas[t.id]; return !!d && d.fim.every(Boolean) && d.dec !== null; };
  const comecou = (t) => { const d = S.temas[t.id]; return !!d && (d.passo > 0 || d.resp.some((r) => r !== null)); };
  const acertos = (t) => doTema(t).resp.filter((r, k) => r === t.questoes[k].c).length;
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* sem armazenamento: segue só nesta visita */ } };

  /* ---------- Peças ---------- */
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
    const mostra = (k) => { dica.textContent = `${k} ${k === 1 ? { meses: 'mês', anos: 'ano' }[g.eixo] || g.eixo : g.eixo}: ` + g.series.map(([n, p]) => `${n} ${val(p[k])}`).join(' · '); };
    svg.addEventListener('pointermove', (ev) => { if (ctl) mostra(ctl.em(ev.clientX - svg.getBoundingClientRect().left)); });
    svg.addEventListener('pointerleave', () => { if (ctl) { ctl.sair(); mostra(g.x.length - 1); } });
    return { caixa, pinta(novoG) {
      g = novoG; const lin = g.tipo === 'linhas'; svg.toggleAttribute('hidden', !lin); svg.style.display = lin ? '' : 'none'; dica.hidden = !lin; leg.hidden = !lin; outro.hidden = lin;
      if (lin) {
        leg.replaceChildren(...g.series.map(([n, , c]) => h('span.leg__i.c-' + c, null, n)));
        svg.setAttribute('aria-label', 'Gráfico de linhas. ' + g.series.map(([n, p]) => `${n}: começa em ${R0(p[0])} e termina em ${R0(p[p.length - 1])}`).join('. ')); desenha(); mostra(g.x.length - 1);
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

  /* ---------- 3D: carrega só quando a tela pede; sem WebGL, fica a imagem ---------- */
  let vivas = [];
  const semRede = () => { try { const c = document.createElement('canvas'); return !(c.getContext('webgl2')); } catch (e) { return true; } };
  let tem3d = null;
  function cena(cls, img, alt, monta) {
    const cv = h('canvas', { 'aria-hidden': 'true' }), cx = h('div.cena' + cls, { role: 'img', 'aria-label': alt }, img ? h('img', { src: 'img/' + img, alt: '', width: 700, height: 700 }) : null, cv);
    if (tem3d === null) tem3d = !semRede();
    if (!tem3d) { cx.classList.add('cena--parada'); return cx; }
    cv.addEventListener('sem3d', () => { cx.classList.add('cena--parada'); cx.classList.remove('cena--viva'); });
    import('./cenas.js').then((m) => { if (!cx.isConnected) return; const v = monta(m, cv); vivas.push(v); cx.classList.add('cena--viva'); }).catch((e) => { console.warn('3D indisponível', e); cx.classList.add('cena--parada'); });
    return cx;
  }
  const mini = (id) => h('img.mini', { src: `img/p-${id}.webp`, alt: '', width: 300, height: 300, loading: 'lazy', decoding: 'async' });
  const arte = (id, t = 700) => h('img.arte', { src: `img/${id}.webp`, alt: '', width: t, height: t, loading: 'lazy', decoding: 'async' });
  const LOGO = '<svg viewBox="0 0 200 64" aria-hidden="true"><path d="M7.2 29.1Q5.2 25.6 9.2 25.6L14.4 25.6Q17.6 25.6 19.3 28.3L29.7 44.7Q30.8 46.4 31.6 44.6L47.6 7.7Q49.2 4.0 53.2 4.0L58.0 4.0Q62.0 4.0 60.4 7.7L38.5 56.5Q36.4 61.2 31.2 61.2L30.4 61.2Q25.2 61.2 22.7 56.7Z"/><circle cx="11.6" cy="12.8" r="9.2"/><path transform="translate(59 0)" d="M2.2 61.2L2.2 37.6L10.4 37.6L10.4 61.2ZM6.3 35.3Q4.1 35.3 3.0 34.4Q1.9 33.5 1.9 32.0Q1.9 30.3 3.1 29.5Q4.3 28.7 6.3 28.7Q8.4 28.7 9.6 29.6Q10.7 30.5 10.7 32.0Q10.7 33.7 9.5 34.5Q8.3 35.3 6.3 35.3ZM15.0 61.2L15.0 37.6L22.9 37.6L23.2 41.5L23.6 41.5Q24.7 39.4 26.9 38.3Q29.1 37.2 31.6 37.2Q33.8 37.2 35.5 37.7Q37.3 38.3 38.6 39.5Q39.9 40.8 40.6 42.8Q41.3 44.9 41.3 47.9L41.3 61.2L33.1 61.2L33.1 49.4Q33.1 47.5 32.7 46.2Q32.3 44.9 31.3 44.2Q30.3 43.5 28.6 43.5Q26.9 43.5 25.7 44.2Q24.5 45.0 23.9 46.2Q23.2 47.5 23.2 49.0L23.2 61.2ZM54.2 61.2Q51.0 61.2 49.4 59.6Q47.9 58.0 47.9 54.8L47.9 43.9L43.7 43.9L43.7 37.6L47.9 37.6L47.9 31.8L55.9 30.4L55.9 37.6L61.3 37.6L61.3 43.9L55.9 43.9L55.9 52.6Q55.9 53.6 56.4 54.0Q57.0 54.4 57.8 54.4L61.3 54.4L61.3 61.2ZM77.4 61.6Q73.1 61.6 70.0 60.1Q67.0 58.6 65.4 55.9Q63.8 53.2 63.8 49.6Q63.8 45.7 65.4 42.9Q67.1 40.2 70.2 38.7Q73.3 37.2 77.4 37.2Q82.1 37.2 85.2 39.0Q88.3 40.8 89.7 43.9Q91.1 47.1 90.7 51.3L72.2 51.3Q72.3 52.8 72.9 53.8Q73.6 54.8 74.9 55.3Q76.1 55.8 77.7 55.8Q79.5 55.8 80.8 55.2Q82.1 54.6 82.5 53.6L90.5 53.6Q90.0 56.1 88.3 57.9Q86.5 59.7 83.7 60.7Q80.9 61.6 77.4 61.6ZM72.1 47.3L71.7 46.8L82.9 46.8L82.5 47.3Q82.5 45.8 81.9 44.8Q81.3 43.8 80.2 43.3Q79.0 42.8 77.4 42.8Q75.8 42.8 74.6 43.3Q73.4 43.9 72.8 44.9Q72.1 45.9 72.1 47.3ZM74.3 35.0L77.0 28.6L84.8 28.6L80.1 35.0ZM94.2 61.2L94.2 37.6L102.0 37.6L102.4 41.4L102.7 41.4Q103.8 39.4 105.8 38.3Q107.9 37.2 110.5 37.2Q113.3 37.2 115.4 38.4Q117.5 39.6 118.5 42.2L118.9 42.2Q120.2 39.6 122.4 38.4Q124.6 37.2 127.5 37.2Q130.3 37.2 132.4 38.3Q134.5 39.4 135.6 41.8Q136.8 44.1 136.8 47.9L136.8 61.2L128.6 61.2L128.6 49.1Q128.6 47.4 128.2 46.1Q127.8 44.8 126.9 44.1Q126.0 43.5 124.4 43.5Q122.9 43.5 121.8 44.2Q120.7 44.9 120.1 46.0Q119.5 47.2 119.5 48.7L119.5 61.2L111.4 61.2L111.4 49.1Q111.4 47.4 111.0 46.1Q110.6 44.8 109.7 44.1Q108.8 43.5 107.2 43.5Q105.7 43.5 104.6 44.2Q103.5 44.9 102.9 46.1Q102.4 47.2 102.4 48.7L102.4 61.2Z"/></svg>';
  const marcaEl = (href) => { const a = h('a.marca', { href, id: 'marca', 'aria-label': 'Vintém, página inicial' }); a.innerHTML = LOGO; return a; };

  /* ---------- Apresentação ---------- */
  const fala = [
    ['f67', 'tina', '6º e 7º ano', 'Se eu te empresto 10 moedas e você me devolve 11, essa moeda a mais é o juro.'],
    ['f89', 'bia', '8º e 9º ano', 'O tênis de R$ 270 virou 6 vezes de R$ 52. Os R$ 42 a mais são o preço de não esperar.'],
    ['medio', null, 'Ensino médio', 'A 2% ao mês, uma dívida de R$ 1.000 dobra em 36 meses se ninguém pagar nada.'],
  ];
  function telaInicio() {
    const nums = h('dl.conta', { 'aria-live': 'polite' }), rot = Array.from({ length: 10 }, (_, k) => h('span', null, String(k + 1))), eixo = h('div.eixo', { 'aria-hidden': 'true' }, rot);
    let ctl = null, anos = 10; const saida = h('output', { for: 'anos' });
    const conta = () => { const n = anos * 12, tot = 100 * ((Math.pow(1.01, n) - 1) / .01), g = 100 * n; saida.textContent = anos === 1 ? '1 ano' : anos + ' anos';
      nums.replaceChildren(...[['c', 'Guardado', g], ['o', 'Rendeu', tot - g], ['', 'Total', tot]].map(([c, r, v]) => h('div' + (c ? '.conta--' + c : ''), null, h('dt', null, r), h('dd', null, R0(v))))); rot.forEach((e, k) => e.classList.toggle('fora', k >= anos)); };
    const faixa = h('input', { type: 'range', id: 'anos', min: 1, max: 10, step: 1, valor: 10, style: { '--p': '100%' }, oninput: (e) => { anos = Number(e.target.value); e.target.style.setProperty('--p', (anos - 1) / 9 * 100 + '%'); conta(); if (ctl) ctl.mudar(anos); } }); conta();
    const topo3d = cena('.cena--moedas', null, 'Dez pilhas de moedas, uma por ano. As de cobre são o dinheiro guardado e as de ouro, o que rendeu.', (m, cv) => ctl = m.moedas(cv, { anos, rotulos: rot })); topo3d.append(eixo);
    
    return h('div.site', null,
      h('section.hero', null, h('h1', { id: 'titulo', tabindex: '-1' }, C.slogan),
        h('div.hero__t', null, h('p', null, 'Educação financeira para a escola, do 6º ano ao ensino médio. Cada tema tem teoria, simulador, questões e um caso para o aluno decidir.'), h('a.botao.botao--forte', { href: '#', id: 'cta-entrar' }, 'Entrar na demonstração')),
        topo3d,
        h('div.livro', null, h('div.livro__c', null, h('div.ctl__r', null, h('label', { for: 'anos' }, 'Guardando R$ 100 por mês durante'), saida), faixa), nums), h('p.nota', null, 'Cada moeda vale R$ 500. Taxa fictícia de 1% ao mês, sem imposto nem inflação.')),
      dentro(),
      h('section.indice', { id: 'temas' }, h('h2', null, 'Temas do ensino médio'), h('ol', null, T.filter((t) => t.etapa === 'medio').map((t, k) => h('li', null, h('a', { href: '#' + t.id, id: 'prato-' + t.id }, mini(t.id), h('span.indice__n', null, String(k + 1)), h('span', null, h('b', null, t.titulo), h('i', null, t.resumo)), h('span.indice__m', null, t.min + ' min')))))),
      h('section.vozes-s', { id: 'idades' }, h('h2', null, 'Como cada etapa fala de juros'), h('div.vozes', null, fala.map(([id, q, n, x]) => h('figure.voz.voz--' + id, null, arte(q || 'juros'), h('figcaption', null, n), h('blockquote', null, x)))),
        h('p.nota', null, 'O ensino médio está completo. Do 6º ao 9º há um tema pronto por etapa. Do 1º ao 5º ano e a educação infantil ainda são plano.')),
      h('section.prof', { id: 'prof' }, h('div.prof__t', null, h('h2', null, 'Painel do professor'), h('p', null, 'Cada aluno termina o tema com um código de quatro caracteres. O professor junta os códigos e vê em qual questão a turma travou.'), h('p', null, 'Também há plano de aula minuto a minuto e gabarito com resolução.'), h('a.botao.botao--forte', { href: '#', id: 'cta-prof', onclick: () => { quer = 'professor'; } }, 'Entrar como professor')),
        h('div.prof__r', null, relatorio(T.find((t) => t.id === 'credito'), turma('credito')), h('p.nota', null, 'Turma inventada, só para mostrar a tela.'))),
      h('section.escola', { id: 'escola' }, h('div.escola__t', null, h('h2', null, 'Para a escola'), h('p', null, 'A Lei 15.607/2026 tornou o tema obrigatório no ensino fundamental e no médio. Ele entra nas matérias que já existem, sem disciplina nova nem carga horária mínima.'), h('a', { href: 'https://www12.senado.leg.br/noticias/materias/2026/12/29/educacao-financeira-passa-a-ser-tema-obrigatorio-nas-escolas', target: '_blank', rel: 'noopener' }, 'Notícia no site do Senado'),
          h('h3', null, 'O que é preciso ter'), h('ul', null, ['Projetor, ou um celular por dupla', 'Um professor que revise e aprove o conteúdo', 'Uma aula por tema'].map((x) => h('li', null, x))), h('h3', null, 'Ainda não foi testado'), h('p', null, 'Nenhum aluno usou este material. O próximo passo é uma turma de teste, com a mesma prova antes e depois.')),
        h('div', null, h('h3', null, 'Habilidades da BNCC no ensino médio'), h('dl.bncc', null, BN.map(([c, x]) => h('div', null, h('dt', null, c), h('dd', null, x)))))),
      h('footer.contracapa', null, cena('.cena--marca', 'marca-branca.webp', 'Logo da Vintém em 3D. Arraste para girar.', (m, cv) => m.peca(cv, 'marca', { fundo: 'capa' })), h('p', null, 'Vintém era a moeda de 20 réis.'), h('p', null, 'Demonstração. Pessoas, taxas e preços são fictícios. O conteúdo é educativo e não recomenda produtos financeiros.')));
  }
  // Um pedaço real do tema Crédito, funcionando dentro da apresentação. Nada daqui é guardado.
  function dentro() {
    const t = T.find((x) => x.id === 'credito'), d = zero(), corpo = h('div.dentro__c', { id: 'dentro-painel', role: 'tabpanel', tabindex: '-1' }); let qual = 1;
    const vistas = [
      () => h('div.duas', null, h('div.teoria', null, t.teoria.slice(0, 2).map((s) => h('section', null, h('h3', null, s.t), s.p.map((x) => h('p', null, x)), s.formula ? h('p.formula', null, s.formula) : null))), h('section.exemplo', null, h('h3', null, t.exemplo.t), h('dl', null, t.exemplo.linhas.map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b)))), h('p', null, t.exemplo.nota))),
      () => simulador(t.pratica, d),
      () => { const q = t.questoes[0], volta = h('div.volta', { 'aria-live': 'polite' }), ops = q.o.map((o, j) => h('button.op', { type: 'button', id: 'demo-op-' + j, onclick: () => { const ok = j === q.c; ops[j].classList.add(ok ? 'op--certa' : 'op--erro'); ops[j].disabled = true; if (ok) ops.forEach((b) => b.disabled = true); volta.replaceChildren(h('p.volta-' + (ok ? 'ok' : 'erro'), null, h('b', null, ok ? 'Certo. ' : 'Não é essa. '), ok ? q.r : q.e[j])); } }, h('i', { 'aria-hidden': 'true' }, 'ABCD'[j]), h('span', null, o))); return h('div.dentro__q', null, h('h3.pergunta', null, q.p), h('div.ops', null, ops), volta); },
      () => h('div.dentro__q', null, h('h3.pergunta', null, t.decisao.caso), h('div.saidas', null, t.decisao.o.map((o) => h('details', { name: 'saida' }, h('summary', null, o.t), h('p', null, h('b', null, 'A favor: '), o.bom), h('p', null, h('b', null, 'Fique de olho: '), o.olho))))),
    ];
    const sub = ['Teoria curta, com fórmula e exemplo resolvido.', 'Mude os números e veja a dívida cair, ou crescer.', 'Quem erra recebe a explicação do engano e tenta de novo.', 'Um caso realista, sem resposta única.'];
    const leg = h('p.lead'), bs = PASSOS.map(([id, n], k) => h('button', { type: 'button', role: 'tab', id: 'aba-' + id, 'aria-controls': 'dentro-painel', onclick: () => abre(k) }, n));
    const abre = (k) => { qual = k; bs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === k)); b.tabIndex = j === k ? 0 : -1; }); leg.textContent = sub[k]; corpo.setAttribute('aria-labelledby', bs[k].id); corpo.replaceChildren(vistas[k]()); };
    const lista = h('div.abas', { role: 'tablist', 'aria-label': 'Partes de um tema', onkeydown: (e) => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); const k = (qual + p + 4) % 4; abre(k); bs[k].focus(); } } }, bs); abre(1);
    return h('section.dentro', { id: 'dentro' }, h('h2', null, 'Experimente o tema Crédito e dívida'), leg, lista, corpo);
  }

  const BN = [['EM13MAT104', 'Interpretar índices, como a inflação, e o jeito como são calculados.'], ['EM13MAT106', 'Fazer escolhas do dia a dia que envolvem risco e probabilidade.'], ['EM13MAT203', 'Usar matemática para planejar e decidir, com orçamento e simulação de juros.'], ['EM13MAT303', 'Comparar juros simples e compostos por gráficos e planilhas.']];

  /* ---------- Entrar: login de demonstração, sem servidor ---------- */
  let quer = 'aluno', destino = null;
  function telaEntrar() {
    const limpa = (x) => x.toLowerCase().replace(/\s+/g, ''), u = h('input', { id: 'usuario', type: 'text', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'next' }), s = h('input', { id: 'senha', type: 'password', autocomplete: 'off', enterkeyhint: 'go' });
    const erro = h('p.erro', { id: 'erro', role: 'alert' }), dica = h('div.acesso'), ver = botao('ver-senha', 'Mostrar', '.botao--texto', () => { const a = s.type === 'password'; s.type = a ? 'text' : 'password'; ver.textContent = a ? 'Esconder' : 'Mostrar'; });
    const papeis = h('fieldset.papel', null, h('legend', null, 'Quem está entrando?'), [['aluno', 'Aluno'], ['professor', 'Professor']].map(([id, n]) => h('label', null, h('input', { type: 'radio', name: 'papel', id: 'papel-' + id, checked: quer === id, onchange: () => { quer = id; u.value = s.value = ''; erro.textContent = ''; mostra(); } }), h('span', null, n))));
    const mostra = () => { const a = C.acessos[quer]; dica.replaceChildren(h('p', null, 'Acesso de demonstração'), h('dl', null, h('div', null, h('dt', null, 'Usuário'), h('dd', null, a.usuario)), h('div', null, h('dt', null, 'Senha'), h('dd', null, a.senha))), botao('preencher', 'Preencher', '.botao--texto', () => { u.value = a.usuario; s.value = a.senha; erro.textContent = ''; $('entrar-agora').focus(); })); }; mostra();
    const form = h('form', { novalidate: true, onsubmit: (e) => { e.preventDefault(); const a = C.acessos[quer], falta = !u.value.trim() ? u : !s.value ? s : null;
      if (falta) { erro.textContent = falta === u ? 'Faltou o usuário.' : 'Faltou a senha.'; falta.focus(); return; }
      if (limpa(u.value) !== a.usuario || limpa(s.value) !== a.senha) { erro.textContent = 'Usuário ou senha não conferem. Use o acesso de demonstração que aparece abaixo.'; s.select(); return; }
      S.papel = quer; const vai = destino || casa(); destino = null; guardar(); if (location.hash.slice(1) === vai) desenhar(true); else location.hash = vai; } },
      papeis, h('div.campo', null, h('label', { for: 'usuario' }, 'Usuário'), u), h('div.campo', null, h('label', { for: 'senha' }, 'Senha'), h('div.campo__s', null, s, ver)), erro, h('button.botao.botao--forte', { type: 'submit', id: 'entrar-agora' }, 'Entrar'), dica, h('p.nota', null, 'Não use uma senha sua. Este login é só para mostrar como funcionaria: nada é enviado, e o progresso fica neste aparelho.'));
    return h('div.entrar', null, h('div.capa-l', null, h('div.capa-l__m', null, marcaEl('#')), cena('.cena--logo', 'logo-branca.webp', 'Logo da Vintém em 3D: um V que também é o visto do professor, com uma moeda. Arraste para girar.', (m, cv) => m.peca(cv, 'logo', { fundo: 'capa' })), h('p', null, C.slogan)),
      h('div.pagina', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Entrar'), form, h('a.pagina__s', { href: '#apresentacao', id: 'conhecer' }, 'É da escola? Conheça a Vintém')));
  }

  /* ---------- Trilha do aluno ---------- */
  function telaTrilha() {
    const et = E.find((e) => e.id === S.etapa), temas = T.filter((t) => t.etapa === et.id), medio = et.id === 'medio';
    const abas = h('div.etapas', { role: 'group', 'aria-label': 'Etapa de ensino' }, E.map((e) => h('button.etapa', { type: 'button', id: 'etapa-' + e.id, 'aria-pressed': String(e.id === et.id), onclick: () => { S.etapa = e.id; guardar(); desenhar(false); $('etapa-' + e.id).focus({ preventScroll: true }); } }, e.nome)));
    const prox = temas.find((t) => comecou(t) && !completo(t)) || temas.find((t) => !completo(t)), feitos = temas.filter(completo).length;
    const abre = h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, medio && prox ? (feitos || comecou(prox) ? 'Continue de onde parou' : 'Comece pelo primeiro salário') : medio ? 'Trilha completa' : et.titulo), h('p', null, medio && prox ? `${feitos ? `Você concluiu ${feitos} de ${temas.length}. ` : 'São oito temas e um projeto final. '}O próximo é ${prox.titulo}.` : medio ? 'Você concluiu os oito temas. Falta o projeto final, em grupo.' : et.texto),
      temas.length ? h('div.abre__acao', null, prox ? h('a.botao.botao--forte', { href: '#' + prox.id, id: 'continuar' }, (comecou(prox) ? 'Continuar: ' : 'Começar: ') + prox.titulo) : h('a.botao.botao--forte', { href: medio ? '#projeto' : '#resultados' }, medio ? 'Abrir o projeto final' : 'Ver meus resultados')) : null);
    if (medio) {
      let ctl = null; const ok = temas.map((t) => ({ id: t.id, feito: completo(t), agora: t === prox }));
      const degraus = h('ol.degraus', null, temas.map((t, k) => h('li' + (ok[k].feito ? '.feito' : ok[k].agora ? '.agora' : ''), null, h('a', { href: '#' + t.id, id: 'tema-' + t.id, onpointerenter: () => ctl && ctl.foco(k), onpointerleave: () => ctl && ctl.foco(-1), onfocus: () => ctl && ctl.foco(k), onblur: () => ctl && ctl.foco(-1) }, mini(t.id), h('span', null, h('b', null, t.titulo), h('i', null, ok[k].feito ? `Concluído, ${acertos(t)} de 4` : comecou(t) ? 'Em andamento' : `${t.min} min`))))));
      const larga = matchMedia('(min-width:900px)').matches;
      return h('div.medio', null, h('section.mapa', null, abas, abre, larga ? cena('.cena--trilha', null, 'Trilha em oito degraus, um objeto por tema.', (m, cv) => ctl = m.trilha(cv, ok, (id) => { location.hash = id; })) : null, degraus, h('p.nota', null, 'Cada degrau é 17% mais alto que o anterior. É assim que crescem os juros compostos.')),
        h('section.proj', null, arte('projeto'), h('div', null, h('h2', null, 'Projeto final: 4 meses da Lia'), h('p', null, 'Em grupo, a turma administra o dinheiro de uma jovem de 20 anos. Cada aula é um mês, e as decisões de um mês pesam no seguinte.'), h('a.botao.botao--forte', { href: '#projeto', id: 'abrir-projeto' }, 'Abrir o projeto')), h('dl.proj__n', null, [['4', 'aulas de 45 minutos'], ['4', 'alunos por grupo'], ['1', 'celular por grupo']].map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b))))),
        h('section.demo', null, h('p', null, 'Vai apresentar? Mostre a trilha como ela fica no meio do caminho.'), botao('demo-meio', 'Simular 3 temas concluídos', '', () => { temas.slice(0, 3).forEach((t, k) => { S.temas[t.id] = { ...zero(), passo: 4, max: 4, q: 4, resp: t.questoes.map((q, j) => j === k ? (q.c + 1) % 4 : q.c), fim: [true, true, true, true], dec: k, desafio: true }; }); guardar(); desenhar(true); }), botao('demo-zerar', 'Zerar a trilha', '.botao--texto', () => { S.temas = {}; guardar(); desenhar(true); })));
    }
    const elenco = et.id === 'f89' ? ['bia', 'caio'] : et.id === 'f67' ? ['tina'] : [];
    return h('div', null, h('section.mapa.mapa--' + et.id, null, abas, h('div.mapa__c', null, abre, elenco.length ? h('div.elenco', null, elenco.map((q) => h('div', null, cena('.cena--gente', q + '.webp', window.ROSTOS[q].nome + ' em 3D. Arraste para girar.', (m, cv) => m.peca(cv, q)), h('p', null, window.ROSTOS[q].nome)))) : null)),
      h('section.faixa', null, h('h2', null, temas.length ? 'Os temas desta trilha' : 'O que está planejado'), h('p.lead', null, et.tom), h('ol.cartoes', null, temas.map((t) => h('li', null, h('a.cartao', { href: '#' + t.id, id: 'tema-' + t.id }, arte(t.id), h('b', null, t.titulo), h('span', null, t.resumo), h('em', null, completo(t) ? `Concluído, ${acertos(t)} de 4` : `Pronto para usar, ${t.min} min`)))), h('li.planos-l', null, h('h3', null, 'Planejados'), h('ul', null, et.planejados.map((n) => h('li', null, n)))))));
  }
  function telaResultados() {
    const feitos = T.filter(completo);
    return h('div.faixa', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Meus resultados'), h('p', null, feitos.length ? 'Entregue o código de cada tema ao professor. Ele não leva o seu nome.' : 'Os códigos aparecem aqui quando você conclui um tema.')),
      feitos.length ? h('ol.notas', null, feitos.map((t) => h('li', null, mini(t.id), h('div', null, h('b', null, t.titulo), h('p', null, `${acertos(t)} de 4 na primeira tentativa${doTema(t).desafio ? ', desafio resolvido' : ''}`)), h('span.notas__c', null, F.gerarCodigo(t.n, doTema(t).resp, doTema(t).dec)), h('a.botao', { href: '#' + t.id }, 'Rever')))) : h('a.botao.botao--forte', { href: '#trilha' }, 'Ir para a trilha'));
  }

  /* ---------- Projeto final ---------- */
  function telaProjeto() {
    const fr = h('iframe', { src: 'lia/index.html', name: 'sistema', title: 'Projeto final: 4 meses da Lia', id: 'quadro-lia', allow: 'clipboard-write' });
    fr.addEventListener('load', () => { try { const tm = document.documentElement.dataset.theme; if (tm) fr.contentDocument.documentElement.dataset.theme = tm; } catch (e) { /* quadro isolado: usa o tema do aparelho */ } });
    return h('div.quadro', null, h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: '#trilha', id: 'voltar-trilha' }, 'Trilha do ensino médio'), h('h1.tcab__n', { id: 'titulo', tabindex: '-1' }, 'Projeto final'))), fr);
  }

  /* ---------- Professor ---------- */
  const QTD = { salario: 28, juros: 28, credito: 28, inflacao: 26, reserva: 25, investimentos: 17, imovel: 0, golpes: 0 };
  function turma(id) { // turma inventada, sempre igual, só para mostrar a tela
    const t = T.find((x) => x.id === id); let s = 7 + t.n * 31; const al = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 65536) % n; };
    const peso = [[88, 72, 81, 60], [70, 78, 52, 74], [80, 45, 70, 85], [76, 58, 41, 69], [90, 82, 77, 86], [55, 67, 73, 38]][t.n] || [70, 60, 75, 65];
    return Array.from({ length: QTD[id] || 0 }, () => ({ respostas: t.questoes.map((q, k) => al(100) < peso[k] ? q.c : (q.c + 1 + (al(10) < 7 ? (t.n + k) % 3 : al(3))) % 4), decisao: al(3), t }));
  }
  function telaProfessor() {
    const area = h('textarea', { id: 'codigos', rows: 4, spellcheck: 'false', autocapitalize: 'characters', placeholder: 'Cole ou digite os códigos, separados por espaço ou linha', valor: S.codigos, oninput: (e) => { S.codigos = e.target.value; guardar(); } });
    const saida = h('div', { id: 'relatorio', 'aria-live': 'polite' }), foco = h('div', { id: 'foco', tabindex: '-1' }), temas = T.filter((t) => t.etapa === 'medio');
    const ler = () => {
      const bons = [], ruins = [], partes = area.value.toUpperCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).flatMap((c) => {
        const q = c.length > 4 && c.length % 4 === 0 ? c.match(/.{4}/g) : null; // códigos colados sem espaço
        return q && q.every((x) => F.lerCodigo(x)) ? q : c;
      }).filter((c) => c.length === 4 || /\d/.test(c)); // palavra de outro tamanho e sem número é nome de aluno: ignora
      partes.forEach((c) => { const x = F.lerCodigo(c), t = x && T.find((y) => y.n === x.tema); if (t) bons.push({ ...x, t }); else ruins.push(c); });
      if (!partes.length) return saida.replaceChildren(h('p.vazio', null, 'Peça o código que aparece no fim de cada tema. Cole todos aqui para ver o que a turma mais errou.'));
      saida.replaceChildren(ruins.length ? h('p.volta-erro', null, h('b', null, `${ruins.length} código${ruins.length > 1 ? 's' : ''} não reconhecido${ruins.length > 1 ? 's' : ''}: `), ruins.slice(0, 8).join(', ') + (ruins.length > 8 ? '…' : '') + '. Confira se foi digitado certo.') : '',
        ...T.filter((t) => bons.some((b) => b.t === t)).map((t) => relatorio(t, bons.filter((b) => b.t === t))));
    };
    const pct = (t, l) => l.length ? l.reduce((s, x) => s + x.respostas.filter((r, k) => r === t.questoes[k].c).length, 0) / (l.length * 4) * 100 : null;
    const linhas = temas.map((t) => { const l = turma(t.id), p = pct(t, l); return h('li' + (l.length ? '' : '.vaga'), null, h('button', { type: 'button', id: 'ver-' + t.id, disabled: !l.length, 'aria-pressed': 'false', onclick: () => abre(t.id, true) }, mini(t.id), h('b', null, t.titulo), h('span.turma__q', null, l.length ? `${l.length} de 28 concluíram` : 'Ainda não começou'), h('span.turma__p', null, p === null ? '' : h('i', { style: { '--w': p + '%' } }), h('strong', null, p === null ? '' : P(p, 0))))); });
    const abre = (id, rola) => { const t = temas.find((x) => x.id === id); foco.replaceChildren(relatorio(t, turma(id))); linhas.forEach((li, k) => li.firstChild.setAttribute('aria-pressed', String(temas[k].id === id))); if (rola && matchMedia('(max-width:1099px)').matches) foco.scrollIntoView({ block: 'start' }); }; abre('credito');
    if (S.codigos.trim()) ler();
    return h('div', null, h('section.faixa', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Turma do 2º ano'), h('p', null, 'Turma inventada, com 28 alunos, para mostrar como o painel funciona. Escolha um tema para ver as questões.')),
      h('div.turma', null, h('div', null, h('p.turma__l', null, 'Acertos na primeira tentativa'), h('ol', null, linhas)), foco)),
      h('section.faixa.faixa--cor', null, h('div', null, h('h2', null, 'Ler os códigos da sua turma'), h('p.lead', null, 'Cada aluno termina o tema com um código de quatro letras e números. Junte os códigos e veja onde a turma errou, sem nome de ninguém.'),
        h('div.cola', null, h('label', { for: 'codigos' }, 'Códigos da turma'), area, h('div.cola__b', null, botao('ler-codigos', 'Ver resultado', '.botao--forte', ler), botao('limpar', 'Limpar', '.botao--texto', () => { area.value = ''; S.codigos = ''; guardar(); ler(); area.focus(); }))), saida)));
  }
  function telaPlanos() {
    const plano = h('div', { id: 'plano' }), sel = h('select', { id: 'escolhe-plano', onchange: (e) => { S.plano = e.target.value; guardar(); mostra(); } }, E.filter((e) => T.some((t) => t.etapa === e.id)).map((e) => h('optgroup', { label: e.nome }, T.filter((t) => t.etapa === e.id).map((t) => h('option', { value: t.id, selected: t.id === S.plano }, t.titulo)))));
    const mostra = () => plano.replaceChildren(planoDe(T.find((t) => t.id === S.plano))); mostra();
    return h('section.faixa', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Planos de aula'), h('p', null, 'Uma aula por tema, minuto a minuto, com gabarito.')), h('div.escolhe', null, h('label', { for: 'escolhe-plano' }, 'Tema'), sel), plano);
  }
  function relatorio(t, l) {
    const n = l.length, qs = t.questoes.map((q, k) => { const c = l.filter((x) => x.respostas[k] === q.c).length, er = [0, 1, 2, 3].filter((j) => j !== q.c).map((j) => [j, l.filter((x) => x.respostas[k] === j).length]).sort((a, b) => b[1] - a[1])[0]; return { q, k, pc: c / n * 100, er }; });
    const pior = [...qs].sort((a, b) => a.pc - b.pc)[0];
    return h('article.rel', null, h('h2', null, t.titulo), h('p.rel__f', null, `${n} resultado${n > 1 ? 's' : ''}. ` + (pior.pc === 100 ? 'Todos acertaram tudo na primeira tentativa.' : `Comece a próxima aula pela questão ${pior.k + 1}: ${P(pior.pc, 0)} acertou na primeira tentativa.`)),
      h('ol.rel__q', null, qs.map((x) => h('li' + (x === pior && x.pc < 100 ? '.pior' : ''), null, h('p', null, x.q.p), h('div.rel__b', null, h('span', { style: { '--w': x.pc + '%' } }), h('b', null, P(x.pc, 0))), x.er[1] ? h('p.rel__e', null, `Engano mais comum: "${x.q.o[x.er[0]]}". ${x.q.e[x.er[0]]}`) : null))),
      h('h3', null, 'Decisão no caso'), h('dl.barras', null, t.decisao.o.map((o, k) => { const c = l.filter((x) => x.decisao === k).length; return h('div', null, h('dt', null, o.t), h('dd', null, h('span.barras__b.c-azul', { style: { '--w': Math.max(1, c / n * 100) + '%' } }), h('b', null, String(c)))); })));
  }
  function planoDe(t) {
    const min = t.min === 50 ? [12, 15, 13, 10] : [10, 13, 12, 10]; let a = 0;
    const faz = ['Leitura da teoria e do exemplo no projetor. Peça que um aluno explique a fórmula com as próprias palavras.', `Em duplas, no simulador. Desafio: ${t.pratica.desafio || 'avaliar as seis mensagens e listar os sinais de golpe que se repetem.'}`, 'Individual, com calculadora. Cada um anota o código que aparece no fim.', `Debate: "${t.decisao.p}" Cada lado defende com um número e um motivo.`];
    return h('div.plano', null, h('div', null, h('h3', null, t.titulo), h('p', null, t.objetivo), h('dl.plano__d', null, h('div', null, h('dt', null, 'BNCC'), h('dd', null, t.bncc.join(', '))), h('div', null, h('dt', null, 'Tempo'), h('dd', null, t.min + ' minutos')), h('div', null, h('dt', null, 'Material'), h('dd', null, 'Projetor ou celular por dupla, e calculadora'))), h('a.botao', { href: '#' + t.id }, 'Abrir o tema')),
      h('ol.minutos', null, PASSOS.map(([, nome], k) => { const de = a; a += min[k]; return h('li', { style: { '--m': min[k] } }, h('b', null, `${de} a ${a} min`), h('div', null, h('h4', null, nome), h('p', null, faz[k]))); })),
      h('details.gab', null, h('summary', null, 'Gabarito com resolução'), h('ol', null, t.questoes.map((q) => h('li', null, h('p', null, q.p), h('p', null, h('b', null, `${'ABCD'[q.c]}) ${q.o[q.c]}. `), q.r))))));
  }

  /* ---------- Tema ---------- */
  function telaTema(t) {
    const d = doTema(t), et = E.find((e) => e.id === t.etapa);
    const ir = (p) => { d.passo = p; d.max = Math.max(d.max, p); guardar(); desenhar(true); };
    const cab = h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: '#trilha', id: 'voltar-trilha' }, et.titulo), h('p.tcab__n', null, t.titulo)),
      h('nav.passos', { 'aria-label': 'Partes do tema' }, PASSOS.map(([id, nome], k) => h('button', { type: 'button', id: 'passo-' + id, 'aria-current': d.passo === k ? 'step' : null, 'data-feito': (k < 2 ? d.max > k : k === 2 ? d.fim.every(Boolean) : d.dec !== null) ? '' : null, onclick: () => ir(k) }, nome))));
    const corpo = [entender, praticar, conferir, decidir, resultado][d.passo](t, d, ir);
    return h('article.tema.tema--' + t.etapa, null, cab, corpo);
  }
  const rodape = (...b) => h('div.rodape', null, b);

  function entender(t, d, ir) {
    return h('div', null, h('div.capa', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, t.titulo), h('p', null, t.resumo + '.'), h('p.capa__m', null, `${t.min} minutos, com teoria, simulador, 4 questões e um caso`)),
        cena('.cena--tema', t.id + '.webp', 'Objeto 3D do tema. Arraste para girar.', (m, cv) => m.peca(cv, t.id))), h('div.corpo', null,
      t.conversa ? h('div.conversa', null, t.conversa.map(([q, txt], k) => h('div.fala' + (k % 2 && t.conversa.some((c) => c[0] !== q) ? '.fala--d' : ''), null, rosto(q), h('p', null, h('b', null, window.ROSTOS[q].nome), txt)))) : null,
      h('div.duas', null, h('div.teoria', null, t.teoria.map((s) => h('section', null, h('h2', null, s.t), s.p.map((x) => h('p', null, x)), s.formula ? h('p.formula', null, s.formula) : null))),
        h('aside.lado', null, h('section.exemplo', null, h('h2', null, t.exemplo.t), h('dl', null, t.exemplo.linhas.map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b)))), h('p', null, t.exemplo.nota)), barras(t.figura),
          h('section.termos', null, h('h2', null, 'Termos deste tema'), h('dl', null, t.termos.map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b))))))),
      rodape(botao('seguir', 'Praticar', '.botao--forte', () => ir(1)))));
  }

  function praticar(t, d, ir) {
    const p = t.pratica, topo = h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, p.titulo), h('p', null, p.texto));
    const fim = rodape(botao('voltar', 'Voltar', '', () => ir(0)), botao('seguir', 'Ir para as questões', '.botao--forte', () => ir(2)));
    const meio = p.tipo === 'mensagens' ? mensagens(p, d) : p.tipo === 'escolhas' ? escolhas(p, d) : simulador(p, d);
    return h('div.corpo.corpo--pratica', null, topo, meio, h('p.nota', null, p.limite), fim);
  }
  function caixaDesafio(p, d) {
    const st = h('p.desafio__s', { role: 'status' });
    const cx = h('section.desafio', null, h('h2', null, 'Desafio'), h('p', null, p.desafio), st);
    return { cx, ver(ok) { if (ok && !d.desafio) { d.desafio = true; guardar(); } cx.classList.toggle('desafio--ok', d.desafio); const m = ok ? 'Isso. Desafio resolvido.' : d.desafio ? 'Já resolvido. Pode continuar testando.' : 'Ainda não. Mexa nos controles.'; if (st.textContent !== m) st.textContent = m; } };
  }
  function simulador(p, d) {
    const v = {}, g = grafico(), nums = h('dl.nums'), frase = h('p.frase', { 'aria-live': 'polite' }), des = caixaDesafio(p, d);
    const saidas = {}, entradas = {};
    for (const c of p.controles) { const x = d.prat && Number(d.prat[c.id]); v[c.id] = Number.isFinite(x) && x >= c.min && x <= c.max ? x : c.v; }
    if (p.escolha) v[p.escolha.id] = d.prat && p.escolha.o.some((o) => o[0] === d.prat[p.escolha.id]) ? d.prat[p.escolha.id] : p.escolha.v;
    const roda = () => { const r = p.calc(v); numeros(nums, r.nums); g.pinta(r.graf); frase.textContent = r.frase || ''; frase.hidden = !r.frase; des.ver(p.ok(v)); d.prat = { ...v }; };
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
    roda();
    return h('div.sim', null, h('div.sim__c', null, seg, controles, inicial, des.cx), h('div.sim__r', null, nums, frase, g.caixa));
  }
  function mensagens(p, d) {
    const r = d.prat && Array.isArray(d.prat.m) ? p.mensagens.map((_, k) => typeof d.prat.m[k] === 'boolean' ? d.prat.m[k] : null) : p.mensagens.map(() => null);
    const placar = h('p.frase', { role: 'status' });
    const conta = () => { const n = r.filter((x) => x !== null).length, c = r.filter((x, k) => x === p.mensagens[k].golpe).length; placar.textContent = n === 0 ? `${p.mensagens.length} mensagens para avaliar.` : `Você avaliou ${n} de ${p.mensagens.length} e acertou ${c}.`; };
    const lista = p.mensagens.map((m, k) => {
      const res = h('div.msg__r', { 'aria-live': 'polite' }), bs = [true, false].map((val) => h('button.botao', { type: 'button', id: `msg-${k}-${val ? 'golpe' : 'ok'}`, onclick: () => { r[k] = val; d.prat = { m: r }; guardar(); mostra(); conta(); } }, val ? 'É golpe' : 'Sem sinal claro'));
      const mostra = () => { if (r[k] === null) return; bs.forEach((b, j) => { b.disabled = true; b.setAttribute('aria-pressed', String((j === 0) === r[k])); }); const ok = r[k] === m.golpe; res.replaceChildren(h('p.volta-' + (ok ? 'ok' : 'erro'), null, h('b', null, ok ? 'Certo. ' : 'Não foi dessa vez. '), m.m)); };
      mostra(); return h('li.msg', null, h('div.msg__b', null, h('b', null, m.de), h('p', null, m.t)), h('div.msg__a', null, bs), res);
    });
    conta(); return h('div', null, placar, h('ol.msgs', null, lista));
  }
  function escolhas(p, d) {
    const v = d.prat && Array.isArray(d.prat.e) ? p.grupos.map((g, k) => inteiro(d.prat.e[k], 0, g[1].length - 1) ? d.prat.e[k] : 0) : p.grupos.map((_, k) => k === 0 || k === 3 ? 1 : 0);
    const des = caixaDesafio(p, d), nums = h('dl.nums'), diz = h('p', { role: 'status' }), nivel = h('div.medidor', null, h('span'));
    const roda = () => { const tot = p.grupos.reduce((s, g, k) => s + g[1][v[k]][1], 0), falta = p.limiteGasto - tot;
      numeros(nums, [['Total da festa', R0(tot), '', falta < 0 ? 'ruim' : ''], [falta < 0 ? 'Passou do limite' : 'Ainda dá para gastar', R0(Math.abs(falta)), `limite de ${R0(p.limiteGasto)}`, falta < 0 ? 'ruim' : ''], ['Por pessoa', window.Fmt.R(tot / p.pessoas)]]);
      nivel.firstChild.style.setProperty('--w', Math.min(100, tot / p.limiteGasto * 100) + '%'); nivel.classList.toggle('medidor--ruim', falta < 0);
      const m = falta < 0 ? `Epa! Passou R$ ${-falta} do limite. O que dá para trocar?` : falta >= 60 ? 'Cabe com folga. Querem melhorar alguma coisa?' : 'Coube! E o dinheiro do imprevisto está salvo.'; if (diz.textContent !== m) diz.textContent = m;
      des.ver(p.ok(tot, v)); d.prat = { e: v }; };
    const gs = p.grupos.map(([nome, ops], k) => h('fieldset.escolha', null, h('legend', null, nome), ops.map(([n, val], j) => h('label', null, h('input', { type: 'radio', name: 'g' + k, id: `g${k}-${j}`, checked: v[k] === j, onchange: () => { v[k] = j; roda(); guardar(); } }), h('span', null, h('b', null, n), val ? R0(val) : 'Grátis')))));
    roda(); return h('div.sim', null, h('div.sim__c', null, gs), h('div.sim__r', null, h('div.fala', null, rosto('tina'), diz), nivel, nums, des.cx));
  }

  function conferir(t, d, ir) {
    if (d.q > 3 || (d.fim.every(Boolean) && d.q === 4)) {
      const c = acertos(t);
      return h('div.corpo.corpo--estreito', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, `${c} de 4 na primeira tentativa`), h('p', null, c === 4 ? 'Você domina a conta. Agora vem a parte difícil: decidir.' : 'Reveja abaixo o raciocínio das que escaparam.')),
        h('ol.revisao', null, t.questoes.map((q, k) => h('li' + (d.resp[k] === q.c ? '.ok' : ''), null, h('p', null, q.p), h('p.revisao__r', null, h('b', null, q.o[q.c] + '. '), q.r)))),
        rodape(botao('refazer-questoes', 'Refazer as questões', '', () => { d.resp = [null, null, null, null]; d.fim = [false, false, false, false]; d.q = 0; guardar(); desenhar(true); }), botao('seguir', 'Ir para o caso', '.botao--forte', () => ir(3))));
    }
    const k = d.q, q = t.questoes[k], volta = h('div.volta', { 'aria-live': 'polite' }), prox = botao('proxima', k < 3 ? 'Próxima questão' : 'Ver resultado', '.botao--forte', () => { d.q = k + 1; guardar(); desenhar(true); }, { hidden: !d.fim[k] });
    let tent = d.resp[k] !== null && !d.fim[k] ? 1 : 0;
    const ops = q.o.map((o, j) => h('button.op', { type: 'button', id: 'op-' + j, onclick: () => {
      if (d.fim[k]) return; if (d.resp[k] === null) d.resp[k] = j; tent++;
      if (j === q.c || tent >= 2) d.fim[k] = true;
      guardar(); mostra(j); if (d.fim[k]) prox.focus({ preventScroll: true }); volta.scrollIntoView({ block: 'nearest' });
    } }, h('i', { 'aria-hidden': 'true' }, 'ABCD'[j]), h('span', null, o)));
    const mostra = (j) => {
      if (j !== null && j !== q.c) { ops[j].classList.add('op--erro'); ops[j].disabled = true; }
      if (d.fim[k]) { ops.forEach((b, n) => { b.disabled = true; if (n === q.c) b.classList.add('op--certa'); }); prox.hidden = false; }
      volta.replaceChildren(...[j !== null && j !== q.c ? h('p.volta-erro', null, h('b', null, d.fim[k] ? 'Ainda não. ' : 'Não é essa. '), q.e[j], d.fim[k] ? '' : ' Tente mais uma vez.') : null,
        d.fim[k] ? h('p.volta-ok', null, h('b', null, j === q.c ? 'Certo. ' : `Resposta: ${q.o[q.c]}. `), q.r) : null].filter(Boolean));
    };
    if (d.fim[k]) mostra(d.resp[k]); else if (d.resp[k] !== null) mostra(d.resp[k]);
    return h('div.corpo.corpo--estreito', null, h('p.conta-q', null, `Questão ${k + 1} de 4`, h('span.pontos', { 'aria-hidden': 'true' }, [0, 1, 2, 3].map((n) => h('i' + (d.fim[n] ? (d.resp[n] === t.questoes[n].c ? '.ok' : '.erro') : n === k ? '.agora' : ''))))),
      h('h1.pergunta', { id: 'titulo', tabindex: '-1' }, q.p), h('div.ops', null, ops), volta, rodape(k > 0 ? botao('voltar', 'Voltar', '', () => { d.q = k - 1; guardar(); desenhar(true); }) : botao('voltar', 'Rever a prática', '', () => ir(1)), prox));
  }

  function decidir(t, d, ir) {
    const c = t.decisao, painel = h('div.pros', { 'aria-live': 'polite' }), fim = botao('seguir', 'Concluir o tema', '.botao--forte', () => ir(4), { disabled: d.dec === null });
    const mostra = () => { if (d.dec === null) return; const o = c.o[d.dec]; fim.disabled = false; painel.replaceChildren(h('div', null, h('h2', null, 'A favor'), h('p', null, o.bom)), h('div', null, h('h2', null, 'Fique de olho'), h('p', null, o.olho))); outras.hidden = false; };
    const outras = h('details.outras', { hidden: true }, h('summary', null, 'Comparar com as outras saídas'), h('dl', null, c.o.map((o) => h('div', null, h('dt', null, o.t), h('dd', null, h('b', null, 'A favor: '), o.bom), h('dd', null, h('b', null, 'Fique de olho: '), o.olho)))));
    const ops = h('fieldset.casos', null, h('legend', null, c.p), c.o.map((o, k) => h('label', null, h('input', { type: 'radio', name: 'dec', id: 'dec-' + k, checked: d.dec === k, onchange: () => { d.dec = k; guardar(); mostra(); } }), h('span', null, o.t))));
    const txt = h('textarea', { id: 'justifica', rows: 3, maxlength: 1200, placeholder: 'Exemplo: escolhi porque economiza R$ 150 e…', valor: d.txt, oninput: (e) => { d.txt = e.target.value; guardar(); } });
    mostra();
    return h('div.corpo.corpo--estreito', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Um caso para decidir'), h('p', null, c.caso)), ops, painel, outras,
      h('div.just', null, h('label', { for: 'justifica' }, 'Defenda a sua escolha com um número e um motivo'), txt, h('p.nota', null, 'O texto fica só neste aparelho. Não há resposta única: o que conta é o argumento.')),
      rodape(botao('voltar', 'Voltar', '', () => ir(2)), fim));
  }

  function resultado(t, d, ir) {
    const ok = completo(t), lista = T.filter((x) => x.etapa === t.etapa), prox = lista[lista.indexOf(t) + 1], cod = ok ? F.gerarCodigo(t.n, d.resp, d.dec) : null, av = h('p.nota', { role: 'status' });
    const falta = d.fim.findIndex((x) => !x);
    return h('div.corpo.corpo--estreito', null, h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, ok ? 'Tema concluído' : 'Falta pouco'), h('p', null, ok ? `${t.titulo}: você acertou ${acertos(t)} de 4 na primeira tentativa${d.desafio ? ' e resolveu o desafio' : ''}.` : 'Responda as quatro questões e escolha uma saída no caso para gerar o código.')),
      ok ? h('section.codigo', null, h('h2', null, 'Código para o professor'), h('p.codigo__v', { id: 'codigo-valor' }, cod), h('p', null, 'Ele leva só o tema, as respostas e a decisão. Não leva nome nem o que você escreveu.'),
        botao('copiar', 'Copiar código', '', async () => { try { await navigator.clipboard.writeText(cod); av.textContent = 'Código copiado.'; } catch (e) { av.textContent = 'Não deu para copiar. Selecione o código e copie.'; } }), av) : botao('completar', falta >= 0 ? 'Voltar às questões' : 'Ir para o caso', '.botao--forte', () => { if (falta >= 0) { d.q = falta; ir(2); } else ir(3); }),
      ok ? rodape(botao('refazer', 'Refazer o tema', '', () => { S.temas[t.id] = zero(); guardar(); desenhar(true); }), prox ? h('a.botao.botao--forte', { href: '#' + prox.id, id: 'proximo-tema' }, 'Próximo: ' + prox.titulo) : t.etapa === 'medio' ? h('a.botao.botao--forte', { href: '#projeto' }, 'Ir para o projeto final') : h('a.botao.botao--forte', { href: '#trilha' }, 'Voltar para a trilha')) : null);
  }


  /* ---------- Topo e rotas ---------- */
  const MENU = { aluno: [['trilha', 'Trilha'], ['projeto', 'Projeto final'], ['resultados', 'Resultados']], professor: [['professor', 'Turma'], ['planos', 'Planos de aula'], ['trilha', 'Trilha']] };
  const ICONE = { trilha: 'M3 20v-5h6v-5h6V5h6v15z', projeto: 'M4 4h16v14H4zM7 18v2M17 18v2M12 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', resultados: 'M4 12l5 6L20 5', professor: 'M8 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-4 3-6 6-6s6 2 6 6M16 11a3 3 0 1 0 0-6M17 14c3 0 5 2 5 5', planos: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3' };
  const casa = () => S.papel === 'professor' ? 'professor' : 'trilha';
  function topo(rota, tema) {
    const el = $('topo'), p = S.papel, area = p && rota !== 'apresentacao' && rota !== 'entrar'; el.className = 'topo' + (area ? ' topo--area' : rota === 'apresentacao' ? ' topo--site' : ' topo--entrar');
    const atual = tema ? 'trilha' : rota;
    const nav = area ? h('nav.menu', { 'aria-label': 'Principal' }, MENU[p].map(([id, n]) => { const a = h('a', { href: '#' + id, id: 'nav-' + id, 'aria-current': atual === id ? 'page' : null }); a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONE[id]}"/></svg>`; a.append(h('span', null, n)); return a; }))
      : rota === 'apresentacao' ? h('nav.menu', { 'aria-label': 'Principal' }, [['dentro', 'Experimentar'], ['temas', 'Temas'], ['prof', 'Professor'], ['escola', 'Escola']].map(([id, n]) => botao('ir-' + id, n, '', () => $(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })))) : null;
    el.replaceChildren(marcaEl(area ? '#' + casa() : '#'), nav || '', area ? h('div.conta-u', null, h('span', null, h('b', null, C.acessos[p].nome), ' de demonstração'), botao('sair', 'Sair', '.botao--texto', () => { S.papel = null; guardar(); location.hash = ''; if (!location.hash) desenhar(true); })) : rota === 'entrar' ? '' : h('a.botao.botao--entra', { href: p ? '#' + casa() : '#', id: 'topo-entrar' }, p ? 'Abrir minha área' : 'Entrar'));
  }
  let trocou = 0;
  function desenhar(focar) {
    vivas.forEach((v) => v && v.parar()); vivas = [];
    let r = location.hash.slice(1), t = T.find((x) => x.id === r); const livres = ['entrar', 'apresentacao'], doProf = ['professor', 'planos'], todas = [...livres, ...doProf, 'trilha', 'projeto', 'resultados'];
    if (!t && !todas.includes(r)) r = 'entrar'; // a porta do site é o login
    if (r === 'entrar' && S.papel) r = casa(); // quem já entrou cai na própria área
    if ((!livres.includes(r) || t) && (!S.papel || (doProf.includes(r) && S.papel !== 'professor'))) { destino = r; quer = doProf.includes(r) ? 'professor' : quer; r = 'entrar'; t = null; }
    if (t) S.etapa = t.etapa;
    const tela = t ? telaTema(t) : { apresentacao: telaInicio, entrar: telaEntrar, trilha: telaTrilha, projeto: telaProjeto, resultados: telaResultados, professor: telaProfessor, planos: telaPlanos }[r]();
    document.body.dataset.etapa = t || r === 'trilha' ? S.etapa : 'medio'; document.body.dataset.tela = t ? 'tema' : r;
    topo(r, t); $('conteudo').replaceChildren(tela); document.title = t ? `${t.titulo} | Vintém` : 'Vintém';
    if (focar) { window.scrollTo(0, 0); const a = $('titulo'); if (a) a.focus({ preventScroll: true }); }
    trocou = performance.now(); guardar();
  }
  // Toque duplo: o segundo toque não pode agir na tela que acabou de abrir.
  document.addEventListener('click', (e) => { if (e.isTrusted && performance.now() - trocou < 350 && e.target.closest('#conteudo')) { e.preventDefault(); e.stopPropagation(); } }, true);
  // Links internos para o início: "#" sozinho nem sempre dispara hashchange.
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return; if (a.id === 'pular') { e.preventDefault(); $('conteudo').focus(); return; } e.preventDefault(); const alvo = a.getAttribute('href').slice(1); if (!alvo) { destino = null; if (a.id !== 'cta-prof') quer = 'aluno'; } if (location.hash.slice(1) === alvo) desenhar(true); else location.hash = alvo; });
  window.addEventListener('hashchange', () => desenhar(true));
  function iniciar(dados) {
    let base = dados && dados.temas ? dados : null;
    if (!base) try { base = JSON.parse(localStorage.getItem(CHAVE)); if (base) base.papel = null; } catch (e) { base = null; } // o progresso fica; o login é pedido a cada visita
    S = sanear(base); desenhar(false);
  }
  const quente = window.claude && window.claude.hot;
  if (quente && quente.snapshot) quente.snapshot(() => JSON.parse(JSON.stringify(S)));
  if (quente && quente.ready) quente.ready(iniciar); else iniciar(quente && quente.data);
})();
