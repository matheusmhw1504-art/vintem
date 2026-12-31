/* Área do aluno: escolha do ano, início, trilha, treino, caderno e projeto final. */
(() => {
  'use strict';
  const V = window.V, { h, $, botao, link, meta, F, abre, plural, NUM, completo, comecou, acertos, doTema, guardar, ROSTOS } = V, { P } = window.Fmt;
  const S = () => V.S, temas = () => V.trilha(S().etapa), inf = () => S().etapa === 'inf';
  const seguinte = () => { const l = temas(); return l.find((t) => comecou(t) && !completo(t)) || l.find((t) => !completo(t)); };
  const PARTE = ['Entender', 'Praticar', 'Conferir', 'Decidir'];
  const unidadeDe = (id) => V.et(S().etapa).unidades.find((u) => u[1].includes(id));
  const treinoDe = (id) => { const r = S().treino[id] || [], c = V.banco(id); return { feitos: r.filter((x) => x !== null && x !== undefined).length, total: meta(id).treino, certos: c ? r.filter((x, k) => x !== null && c[k] && x === c[k].c).length : null }; };
  V.banco = (id) => window.BANCO[id];

  /* ---------- Em que ano você está? ---------- */
  V.telas.ano = () => h('section.faixa.ano', null, abre('Em que ano você está?', 'A Vintém mostra só o que é da sua turma. Dá para trocar depois.'),
    h('div.anos', null, V.etapas.slice().reverse().map((e) => h('button.anos__b', { type: 'button', id: 'ano-' + e.id, 'aria-pressed': String(S().etapa === e.id), onclick: () => { S().etapa = e.id; guardar(); V.ir('inicio'); } }, V.mini(e.capa), h('b', null, e.nome), h('span', null, `${V.trilha(e.id).length} ${e.id === 'inf' ? 'encontros' : 'temas'}`)))), entrarNaTurma(), S().etapa ? demo() : null);

  // Liga o acesso de aluno a uma turma criada pelo professor: o que ele fizer aparece no diário dela.
  function entrarNaTurma() {
    const l = S().minhas.filter((t) => t.alunos.length); if (!l.length) return null; const v = S().vinculo, na = v && l.find((t) => t.id === v.turma);
    if (na) return h('section.bloco.vinculo', null, h('h2', null, 'Sua turma'), h('p', null, `Você está em ${na.nome} como ${na.alunos.find((a) => a.k === v.aluno).nome}. O professor vê o que você conclui.`), h('div.acoes', null, link('#inicio', 'Abrir minha turma', '.botao--forte', 'abrir-turma'), botao('sair-turma', 'Sair da turma', '.botao--texto', () => { S().vinculo = null; guardar(); V.desenhar(false); })));
    const t = h('select', { id: 'v-turma', onchange: () => muda() }, l.map((x) => h('option', { value: x.id }, x.nome))), a = h('select', { id: 'v-aluno' }), muda = () => a.replaceChildren(...l.find((x) => x.id === t.value).alunos.map((x) => h('option', { value: x.k }, x.nome))); muda();
    return h('section.bloco.vinculo', null, h('h2', null, 'Seu professor criou a turma?'), h('p.lead', null, 'Escolha a turma e o seu nome. As tarefas dela aparecem no início.'), h('div.nova.nova--3', null, h('div', null, h('label', { for: 'v-turma' }, 'Turma'), t), h('div', null, h('label', { for: 'v-aluno' }, 'Seu nome'), a), botao('entrar-turma', 'Entrar na turma', '.botao--forte', () => { const x = l.find((y) => y.id === t.value); S().vinculo = { turma: x.id, aluno: a.value }; S().etapa = x.etapa; guardar(); V.ir('inicio'); })));
  }

  // Só para quem apresenta: fica fechado, longe das telas de estudo.
  function demo() {
    const et = V.et(S().etapa), l = temas(), faz = (ate) => () => { l.slice(0, ate).forEach((t, j) => { S().temas[t.id] = inf() ? { ...V.zero(), passo: 3, max: 4 } : { ...V.zero(), passo: 4, max: 4, q: 4, resp: t.c.map((c, n) => n === j % 5 ? (c + 1) % t.no : c), fim: [true, true, true, true], dec: j % 3, desafio: true, mexeu: true }; }); if (!inf() && ate === l.length) { const d = S().diag[et.id] = S().diag[et.id] || {}; d.ini = d.ini || l.map((_, k) => k % 3 === 0 ? 1 : 0); } guardar(); V.ir('inicio'); };
    return h('details.demo', null, h('summary', null, 'Vai apresentar para a escola?'), h('p', null, `Preencha a trilha de ${et.nome} para mostrar como ela fica. Isso muda só este aparelho.`), h('div', null, botao('demo-meio', 'Simular 3 temas concluídos', '', faz(3)), botao('demo-tudo', 'Simular a trilha completa', '', faz(l.length)), V.confirma('demo-zerar', 'Zerar esta trilha', 'Apagar tudo desta trilha?', '.botao--texto', () => { l.forEach((t) => { delete S().temas[t.id]; delete S().treino[t.id]; V.esqueceErros(t.id); }); delete S().diag[et.id]; delete S().rasc[et.id + '-ini']; delete S().rasc[et.id + '-fim']; guardar(); V.ir('inicio'); })));
  }

  /* ---------- Início: uma coisa principal, as tarefas e o resto em uma linha ---------- */
  function situacao(x) { const t = meta(x.tema); if (x.tipo === 'treino') { const n = treinoDe(x.tema); return n.feitos >= n.total ? 'feita' : n.feitos ? 'andamento' : 'nova'; } return completo(t) ? 'feita' : comecou(t) ? 'andamento' : 'nova'; }
  V.telas.inicio = () => {
    const prox = seguinte(), l = temas(), feitos = l.filter(completo).length, et = V.et(S().etapa), turma = V.turmaDe(et.id), d = prox && doTema(prox), em = prox && comecou(prox);
    const minhas = S().tarefas.filter((x) => x.turma === turma.id).sort((a, b) => a.prazo < b.prazo ? -1 : 1), dg = S().diag[et.id] || {};
    const agora = prox ? h('section.destaque', null, h('div.destaque__t', null, h('p', null, em ? 'Você parou aqui' : feitos ? 'Próximo tema' : 'Comece por aqui'), h('h1', { id: 'titulo', tabindex: '-1' }, prox.titulo), h('p.destaque__r', null, prox.resumo + '.'), link('#' + prox.id, inf() ? (em ? 'Continuar o encontro' : 'Abrir o encontro') : em ? `Continuar em ${PARTE[Math.min(d.passo, 3)]}` : 'Começar', '.botao--forte', 'continuar'), h('p.nota', null, inf() ? `${prox.min} minutos, com a professora` : `Cerca de ${prox.min} minutos. Dá para parar e voltar depois.`)), V.foto(prox.id, '.destaque__f'))
      : h('section.destaque', null, h('div.destaque__t', null, h('p', null, 'Trilha completa'), h('h1', { id: 'titulo', tabindex: '-1' }, inf() ? `Vocês fizeram os ${NUM[l.length]} encontros` : `Você concluiu os ${NUM[l.length]} temas`), et.id === 'medio' ? link('#projeto', 'Abrir o projeto final', '.botao--forte') : link(inf() ? '#trilha' : '#treinar', inf() ? 'Ver a trilha' : 'Continuar treinando', '.botao--forte')), V.foto(et.capa, '.destaque__f'));
    return h('div.inicio', null, inf() ? h('div.ceu', { 'aria-hidden': 'true' }, V.bicho('sol'), V.bicho('quinho'), V.bicho('flor')) : null, h('p.meu-ano', null, h('a', { href: '#ano', id: 'trocar-ano-m' }, turma.minha ? turma.nome : et.nome, h('span', null, 'Trocar'))), agora, h('div.inicio__b', null,
      h('section', null, h('h2', null, 'Tarefas da turma'), minhas.length ? h('ul.tarefas', null, minhas.map((x) => { const s = situacao(x); return h('li.tarefa--' + s, null, h('a', { href: '#' + (x.tipo === 'treino' ? 'treino/' : '') + x.tema, id: 'tarefa-' + x.k }, V.mini(x.tema), h('span', null, h('b', null, meta(x.tema).titulo), h('i', null, x.tipo === 'treino' ? `${meta(x.tema).treino} exercícios` : inf() ? 'Encontro' : 'Tema completo')), h('em', null, s === 'feita' ? 'Feita' : V.prazo(x.prazo)))); })) : h('p.vazio', null, 'Nenhuma tarefa por enquanto. Siga pela trilha.')),
      h('section', null, h('h2', null, 'Seu caminho'), h('a.caminho', { href: '#trilha', id: 'ver-trilha' }, V.barra(feitos / l.length * 100, `${feitos} de ${l.length} concluídos`), h('span', null, `${feitos} de ${l.length} ${inf() ? 'encontros' : 'temas'}`)),
        inf() ? null : h('ul.atalhos', null, [!dg.ini ? ['treino/inicio', 'Faça a prova de entrada', `${l.length} questões. No fim da trilha você faz outra e compara.`] : feitos === l.length && !dg.fim ? ['treino/fim', 'Faça a prova de saída', 'Compare com o que você sabia no começo.'] : null, et.id === 'medio' ? ['investir', S().invest.r.filter((x) => x !== null).length >= 8 ? 'Investir com o seu perfil' : 'Que tipo de investidor você é?', 'Teste de perfil, números do mercado e um simulador com anos reais.'] : null, ['treino/revisao', 'Revisão rápida', '5 questões misturadas, para não esquecer.'], ['caderno', 'Seu caderno', 'Resultados, palavras e fórmulas.']].filter(Boolean).map(([r, a, b]) => h('li', null, h('a', { href: '#' + r }, h('b', null, a), h('span', null, b))))))));
  };

  /* ---------- Trilha em unidades ---------- */
  V.telas.trilha = () => {
    const et = V.et(S().etapa), l = temas(), prox = seguinte(), feitos = l.filter(completo).length, medio = et.id === 'medio'; let k = 0;
    const passo = (t, j) => { k++; const f = completo(t); return h('li' + (f ? '.feito' : t === prox ? '.agora' : ''), { style: { '--k': j } }, h('a', { href: '#' + t.id, id: 'tema-' + t.id }, V.mini(t.id), h('span', null, h('b', null, t.titulo), h('i', null, f ? (inf() ? 'Feito' : `Concluído, ${acertos(t)} de 4`) : comecou(t) ? 'Em andamento' : `${t.min} min`)))); };
    return h('div.trilha.trilha--' + et.id, null, h('section.faixa', null, h('div.trilha__c', null, abre(et.titulo, feitos ? `${inf() ? 'Vocês fizeram' : 'Você concluiu'} ${feitos} de ${l.length}. ${prox ? `O próximo é ${prox.titulo}.` : ''}` : et.texto), et.elenco.length ? h('div.elenco', null, et.elenco.map((q) => h('figure', null, V.mini(q), h('figcaption', null, ROSTOS[q])))) : null),
      et.unidades.map(([nome, ids]) => { const ts = ids.map(meta).filter(Boolean), n = ts.filter(completo).length; return h('section.unidade', null, h('div.unidade__t', null, h('h2', null, nome), h('p', null, n ? `${n} de ${ts.length}` : plural(ts.length, inf() ? 'encontro' : 'tema', inf() ? 'encontros' : 'temas'))), h('ol.degraus', { style: { '--n': ts.length } }, ts.map(passo))); })),
      medio ? h('section.proj', null, V.mini('projeto'), h('div', null, h('h2', null, 'Projeto final: 4 meses da Lia'), h('p', null, 'Em grupo, a turma administra o dinheiro de uma jovem de 20 anos. Cada aula é um mês, e as decisões de um mês pesam no seguinte.'), link('#projeto', 'Abrir o projeto', '.botao--forte', 'abrir-projeto')), h('dl.proj__n', null, [['4', 'aulas de 45 minutos'], ['4', 'alunos por grupo'], ['1', 'celular por grupo']].map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b))))) : null,
      null);
  };
  V.telas.projeto = () => h('div.quadro', null, h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: S().papel === 'professor' ? '#aulas' : '#trilha', id: 'voltar-trilha' }, S().papel === 'professor' ? 'Aulas' : 'Trilha'), h('h1.tcab__n', { id: 'titulo', tabindex: '-1' }, 'Projeto final'))), h('iframe', { src: 'lia/index.html', name: 'sistema', title: 'Projeto final: 4 meses da Lia', id: 'quadro-lia', allow: 'clipboard-write' }));

  /* ---------- Treinar ---------- */
  const erros = () => temas().flatMap((t) => { const b = V.banco(t.id) || [], tm = V.tema(t.id), r = S().treino[t.id] || [], d = S().temas[t.id]; return [...b.map((q, k) => r[k] !== null && r[k] !== undefined && r[k] !== q.c ? { t, q, k, chave: `${t.id}:${k}` } : null), ...(d && tm ? tm.questoes.map((q, k) => d.fim[k] && d.resp[k] !== q.c ? { t, q, k: null, chave: `${t.id}:q${k}` } : null) : [])].filter((x) => x && !S().revistos[x.chave]); });
  V.telas.treinar = () => {
    const et = V.et(S().etapa), l = temas(), dg = S().diag[et.id] || {}, feitos = l.filter(completo).length;
    const provas = h('section.provas', null, h('h2', null, 'Prova de entrada e de saída'), h('p.lead', null, 'As duas têm o mesmo nível e perguntas diferentes. A comparação mostra o que você aprendeu.'), h('div.provas__d', null, [['ini', 'Entrada', 'inicio', 'Antes de começar'], ['fim', 'Saída', 'fim', 'Depois da trilha']].map(([q, n, r, quando]) => h('div', null, h('h3', null, n), dg[q] ? h('p.provas__n', null, h('b', null, String(dg[q].filter((x) => x === 1).length)), ` de ${dg[q].length}`) : h('p', null, q === 'ini' || feitos === l.length ? quando : 'Abre quando você concluir a trilha.'), dg[q] ? h('p.nota', null, 'Nota guardada') : q === 'ini' || feitos === l.length ? link('#treino/' + r, S().rasc[`${et.id}-${q}`] ? 'Continuar' : 'Começar', '.botao--forte', 'prova-' + r) : null))));
    return h('section.faixa', null, abre('Treinar', 'Exercícios curtos, com a explicação de cada engano.'),
      h('div.treinar', null, h('div', null, h('h2', null, 'Exercícios por tema'), h('ul.lista-t', null, l.map((t) => { const x = treinoDe(t.id); return h('li', null, h('a', { href: '#treino/' + t.id, id: 'treino-' + t.id }, V.mini(t.id), h('b', null, t.titulo), h('span', null, x.feitos ? `${x.feitos} de ${x.total} feitos` : `${x.total} exercícios`), V.barra(x.feitos / x.total * 100, `${x.feitos} de ${x.total}`))); }))),
        h('div.treinar__l', null, h('section', null, h('h2', null, 'Agora'), h('ul.atalhos', null, h('li', null, h('a', { href: '#treino/revisao', id: 'treino-revisao' }, h('b', null, 'Revisão rápida'), h('span', null, '5 questões misturadas de temas que você já viu.'))), h('li', null, h('a', { href: '#treino/erros', id: 'treino-erros' }, h('b', null, 'Rever meus erros'), h('span', null, 'Só o que você errou na primeira tentativa.'))))), provas,
          h('section', null, h('h2', null, 'Simuladores livres'), h('ul.soltos', null, l.filter((t) => t.sim).map((t) => h('li', null, h('a', { href: '#simular/' + t.id }, t.sim))))))));
  };
  // Uma questão de nível 2 por tema. A entrada usa a primeira do banco nesse nível; a saída, a segunda.
  function prova(qual, l) { return l.map((t) => { const n = V.banco(t.id).map((q, k) => [q, k]).filter(([q]) => q.nv === 2); const [q, k] = n[qual === 'fim' ? 1 : 0]; return { t, q, k }; }); }
  const embaralha = (l) => { const x = [...l]; for (let k = x.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [x[k], x[j]] = [x[j], x[k]]; } return x; };
  V.telas.treino = (o) => {
    const et = S().etapa, l = temas();
    if (o === 'inicio' || o === 'fim') { const q = o === 'fim' ? 'fim' : 'ini', ja = (S().diag[et] || {})[q], nome = q === 'ini' ? 'Prova de entrada' : 'Prova de saída'; if (ja) return vazia(`${nome}: ${ja.filter((x) => x === 1).length} de ${ja.length}`, 'A prova é feita uma vez só, para a comparação valer. Para praticar, use os exercícios por tema.'); if (q === 'fim' && !l.every(completo)) return vazia('A prova de saída ainda não abriu', 'Ela abre quando você concluir todos os temas da trilha.'); return quiz({ rasc: `${et}-${q}`, titulo: q === 'ini' ? 'Prova de entrada' : 'Prova de saída', texto: 'Responda sem ajuda. As respostas aparecem no fim.', itens: prova(q, l), prova: true, fim: (r) => { (S().diag[et] = S().diag[et] || {})[q] = r.map((x) => x.r === x.q.c ? 1 : 0); guardar(); }, extra: () => { const d = S().diag[et]; return d.ini && d.fim ? `Na entrada você acertou ${d.ini.filter((x) => x === 1).length}. Na saída, ${d.fim.filter((x) => x === 1).length}.` : q === 'ini' ? 'Guarde esse número. No fim da trilha você faz a prova de saída e compara.' : ''; } }); }
    if (o === 'erros') { const e = erros(); return e.length ? quiz({ titulo: 'Rever meus erros', itens: embaralha(e).slice(0, 10), texto: 'Quando você acerta aqui, a questão sai da lista.', marca: (x) => { if (x.r === x.q.c) { S().revistos[x.chave] = 1; guardar(); } } }) : vazia('Nenhum erro para rever', 'Quando você errar uma questão na primeira tentativa, ela aparece aqui.'); }
    if (o === 'revisao') { const vistos = l.filter((t) => comecou(t) || (S().treino[t.id] || []).some((x) => x !== null)), base = vistos.length >= 2 ? vistos : l.slice(0, 3); return quiz({ titulo: 'Revisão rápida', itens: embaralha(base.flatMap((t) => V.banco(t.id).map((q, k) => ({ t, q, k })).filter((x) => x.q.nv < 3))).slice(0, 5) }); }
    const t = meta(o); if (!t || t.etapa !== et || !V.banco(o)) return vazia('Este treino não existe', 'Escolha um tema da sua trilha.');
    const r = S().treino[o] = S().treino[o] || Array(t.treino).fill(null), itens = V.banco(o).map((q, k) => ({ t, q, k })), falta = r.findIndex((x) => x === null);
    return quiz({ titulo: t.titulo, itens, comeca: falta < 0 ? 0 : falta, nivel: true, refaz: falta < 0, marca: (x, primeira) => { if (primeira && r[x.k] === null) { r[x.k] = x.r; guardar(); } }, depois: { href: '#' + t.id + '/entender', txt: `Rever a explicação de ${t.titulo}` } });
  };
  const vazia = (a, b) => h('section.faixa', null, abre(a, b), h('p', { style: { 'margin-top': '20px' } }, link('#treinar', 'Voltar para Treinar', '.botao--forte')));
  const NIVEL = { 1: 'Direto', 2: 'Duas etapas', 3: 'Desafio' };
  function quiz(o) {
    let k = o.comeca || 0; const total = o.itens.length, res = o.itens.map((x, n) => { const v = o.nivel ? S().treino[x.t.id][n] : o.rasc && S().rasc[o.rasc] ? S().rasc[o.rasc][n] : null; return v === undefined ? null : v; }), palco = h('div.corpo.corpo--estreito');
    o.itens.forEach((x, n) => { if (res[n] !== null) x.r = res[n]; }); if (o.rasc) { const p = res.indexOf(null); k = p < 0 ? 0 : p; }
    const foca = () => { const x = $('titulo'); window.scrollTo(0, 0); if (x) x.focus({ preventScroll: true }); };
    const passo = () => {
      if (k >= total) return fim(); const x = o.itens[k], q = x.q, volta = h('div.volta', { 'aria-live': 'polite' }); let tent = 0, sel = null;
      const prox = botao('proxima', k < total - 1 ? 'Próxima' : 'Ver resultado', '.botao--forte', () => { if (o.prova) { x.r = sel; res[k] = sel; S().rasc[o.rasc] = [...res]; guardar(); } k++; passo(); foca(); }, { hidden: true });
      const ops = q.o.map((txt, j) => h('button.op', { type: 'button', id: 'op-' + j, 'aria-pressed': o.prova ? 'false' : null, onclick: () => {
        if (o.prova) { sel = j; ops.forEach((b, n) => { b.classList.toggle('op--sel', n === j); b.setAttribute('aria-pressed', String(n === j)); }); prox.hidden = false; return; }
        if (tent === 0 && res[k] === null) { x.r = j; res[k] = j; if (o.marca) o.marca(x, true); } tent++; const ok = j === q.c, acabou = ok || tent >= 2;
        if (!ok) { ops[j].classList.add('op--erro'); ops[j].disabled = true; } if (acabou) { ops.forEach((b, n) => { b.disabled = true; if (n === q.c) b.classList.add('op--certa'); }); prox.hidden = false; }
        volta.replaceChildren(...[ok ? null : h('p.volta-erro', null, h('b', null, acabou ? 'Ainda não. ' : 'Não é essa. '), q.e[j], acabou ? '' : ' Tente mais uma vez.'), acabou ? h('p.volta-ok', null, h('b', null, ok ? 'Certo. ' : `Resposta: ${q.o[q.c]}. `), q.r) : null].filter(Boolean)); const livre = acabou ? prox : ops.find((b) => !b.disabled); if (livre) livre.focus({ preventScroll: true }); volta.scrollIntoView({ block: 'nearest' });
      } }, h('i', { 'aria-hidden': 'true' }, 'ABCD'[j]), h('span', null, txt)));
      palco.replaceChildren(h('p.conta-q', null, `${k + 1} de ${total}`, h('span.trilho', { 'aria-hidden': 'true' }, h('i', { style: { '--w': (k / total * 100) + '%' } })), h('span.nivel', null, o.nivel ? NIVEL[q.nv] : x.t.titulo)), h('h1.pergunta', { id: 'titulo', tabindex: '-1' }, q.p), h('div.ops', null, ops), volta, h('div.rodape', null, k > 0 && !o.prova ? botao('voltar', 'Voltar', '', () => { k--; passo(); foca(); }) : null, prox));
    };
    const fim = () => {
      const vistos = o.itens.filter((_, n) => res[n] !== null), c = vistos.filter((x) => x.r === x.q.c).length; if (o.fim) o.fim(vistos); if (o.rasc) { delete S().rasc[o.rasc]; guardar(); }
      const fracos = [...new Set(vistos.filter((x) => x.r !== x.q.c).map((x) => x.t))];
      palco.replaceChildren(...[abre(`${c} de ${vistos.length} na primeira tentativa`, o.extra ? o.extra() : c === vistos.length ? 'Tudo certo de primeira.' : 'Veja abaixo o raciocínio das que escaparam.'), o.depois ? h('p.depois', null, h('a', { href: o.depois.href }, o.depois.txt)) : null,
        o.prova && fracos.length ? h('section.fracos', null, h('h2', null, 'Comece por estes temas'), h('ul.atalhos', null, fracos.slice(0, 3).map((t) => h('li', null, h('a', { href: '#' + t.id }, h('b', null, t.titulo), h('span', null, t.resumo)))))) : null,
        h('ol.revisao', null, vistos.map((x) => h('li' + (x.r === x.q.c ? '.ok' : ''), null, h('p', null, x.q.p), h('p.revisao__r', null, h('b', null, x.q.o[x.q.c] + '. '), x.q.r)))),
        h('div.rodape', null, o.prova ? null : botao('refazer', 'Fazer de novo', '', () => { if (!o.nivel) return V.desenhar(true); res.fill(null); o.itens.forEach((x) => { delete x.r; }); k = 0; passo(); foca(); }), link('#treinar', 'Voltar para Treinar', '.botao--forte'))].filter(Boolean));
    };
    if (o.refaz) k = total; passo();
    return h('article.tema', null, h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: '#treinar', id: 'voltar-treinar' }, 'Treinar'), h('p.tcab__n', null, o.titulo))), o.texto ? h('div.corpo.corpo--estreito.corpo--aviso', null, h('p.nota', null, o.texto)) : null, palco);
  }

  /* ---------- Caderno ---------- */
  V.telas.caderno = (aba = 'resultados') => {
    const l = temas(), ABAS = [['resultados', 'Resultados'], ['palavras', 'Palavras'], ['formulas', 'Fórmulas'], ['escolhas', 'Escolhas']]; if (!ABAS.some((x) => x[0] === aba)) aba = 'resultados';
    const corpo = {
      resultados: () => { const f = l.filter(completo); return f.length ? h('div', null, h('p.lead', null, 'O código leva as suas respostas para o professor, sem o seu nome.'), h('ol.notas', null, f.map((t) => { const x = treinoDe(t.id); return h('li', null, V.mini(t.id), h('div', null, h('b', null, t.titulo), h('p', null, `${acertos(t)} de 4 na primeira tentativa. Treino: ${x.feitos} de ${x.total}.`)), h('span.notas__c', null, F.gerarCodigo(t.n, doTema(t).resp, doTema(t).dec)), link('#' + t.id + '/entender', 'Rever')); }))) : h('div', null, h('p.vazio', null, 'Quando você concluir um tema, o resultado aparece aqui.'), h('p', { style: { 'margin-top': '18px' } }, link('#trilha', 'Ir para a trilha', '.botao--forte'))); },
      palavras: () => {
        const todas = l.flatMap((m) => V.tema(m.id).termos.map(([a, b]) => ({ a, b, m }))).sort((x, y) => x.a.localeCompare(y.a, 'pt-BR')), dl = h('dl.glossario'), n = h('p.nota', { role: 'status' }), limpa = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        const mostra = (q) => { V.busca = q; const ps = limpa(q).split(/\s+/).filter(Boolean), v = todas.filter((x) => { const y = limpa(x.a + ' ' + x.b + ' ' + x.m.titulo); return ps.every((p) => y.includes(p)); }); dl.replaceChildren(...v.map((x) => h('div', null, h('dt', null, x.a), h('dd', null, x.b, ' ', h('a', { href: '#' + x.m.id }, x.m.titulo))))); n.textContent = v.length ? plural(v.length, 'palavra', 'palavras') : 'Nenhuma palavra encontrada. Tente uma parte dela.'; }; mostra(V.busca || '');
        return h('div', null, h('div.busca', null, h('label', { for: 'busca' }, 'Procurar uma palavra'), h('input', { id: 'busca', type: 'search', autocomplete: 'off', valor: V.busca || '', oninput: (e) => mostra(e.target.value) })), n, dl); },
      formulas: () => h('ul.formulas', null, l.map((m) => [m, V.tema(m.id).teoria.filter((s) => s.formula)]).filter((x) => x[1].length).map(([m, s]) => h('li', null, h('a', { href: '#' + m.id }, m.titulo), s.map((x) => h('div', null, h('p.formula', null, x.formula), h('p.nota', null, x.t)))))),
      escolhas: () => { const f = l.filter((t) => S().temas[t.id] && S().temas[t.id].dec !== null); return f.length ? h('ol.escolhidas', null, f.map((t) => { const c = V.tema(t.id), d = S().temas[t.id], o = c.decisao.o[d.dec]; return h('li', null, h('h2', null, t.titulo), h('p', null, c.decisao.caso), h('p', null, h('b', null, 'Você escolheu: '), o.t + '.'), d.txt ? h('blockquote', null, d.txt) : h('p.nota', null, 'Você não escreveu o motivo.')); })) : h('p.vazio', null, 'As suas decisões nos casos ficam guardadas aqui, com o motivo que você escreveu.'); },
    }[aba]();
    return h('section.faixa', null, abre('Caderno'), h('nav.sub', { 'aria-label': 'Partes do caderno' }, ABAS.map(([id, n]) => h('a', { href: '#caderno/' + id, id: 'cad-' + id, 'aria-current': id === aba ? 'page' : null }, n))), corpo);
  };
})();
