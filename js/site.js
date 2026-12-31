/* Apresentação para a escola. */
(() => {
  'use strict';
  const V = window.V, { h, $, link, C } = V, { R0 } = window.Fmt;
  V.telas.apresentacao = () => {
    const TOT = V.metas.length, EX = V.metas.reduce((s, t) => s + (t.treino || 0) + (t.etapa === 'inf' ? 0 : 4), 0);
    let anos = 10; const foto = h('img', { src: 'img/moedas-10.webp', alt: '', width: 1100, height: 660, fetchpriority: 'high' }), nums = h('dl.conta', { 'aria-live': 'polite' }), saida = h('output', { for: 'anos' });
    const conta = () => { const n = anos * 12, tot = 100 * ((Math.pow(1.01, n) - 1) / .01), g = 100 * n; saida.textContent = anos === 1 ? '1 ano' : anos + ' anos'; nums.replaceChildren(...[['c', 'Guardado', g], ['o', 'Rendeu', tot - g], ['', 'Total', tot]].map(([c, r, v]) => h('div' + (c ? '.conta--' + c : ''), null, h('dt', null, r), h('dd', null, R0(v))))); };
    let pronto = false; const adianta = () => { if (pronto) return; pronto = true; for (let k = 1; k < 10; k++) new Image().src = `img/moedas-${k}.webp`; };
    const faixa = h('input', { type: 'range', id: 'anos', min: 1, max: 10, step: 1, valor: 10, style: { '--p': '100%' }, onpointerenter: adianta, onpointerdown: adianta, onfocus: adianta, oninput: (e) => { anos = Number(e.target.value); e.target.style.setProperty('--p', (anos - 1) / 9 * 100 + '%'); conta(); const src = `img/moedas-${anos}.webp`, i = new Image(), eu = anos; i.src = src; i.decode().then(() => { if (eu === anos) foto.src = src; }, () => {}); } }); conta();
    const area = (t, p, l) => h('section', null, h('h3', null, t), h('p', null, p), h('ul', null, l.map((x) => h('li', null, x))));
    return h('div.site', null,
      h('section.hero', null, h('h1', { id: 'titulo', tabindex: '-1' }, C.slogan), h('div.hero__t', null, h('p', null, `Educação financeira para a escola inteira, da educação infantil ao ensino médio. São ${TOT} temas em cinco trilhas, cada uma na linguagem da idade.`), link('#', 'Entrar na demonstração', '.botao--forte', 'cta-entrar')),
        h('div.cena--moedas', { role: 'img', 'aria-label': 'Pilhas de moedas, uma por ano. As de cobre são o dinheiro guardado e as de ouro, o que rendeu.' }, foto),
        h('div.livro', null, h('div.livro__c', null, h('div.ctl__r', null, h('label', { for: 'anos' }, 'Guardando R$ 100 por mês durante'), saida), faixa), nums), h('p.nota', null, 'Cada moeda vale R$ 500. Taxa fictícia de 1% ao mês, sem imposto nem inflação.')),
      dentro(),
      h('section.indice', { id: 'temas' }, h('h2', null, `Cinco trilhas, ${TOT} temas`), h('p.lead', null, `Com ${EX} exercícios, cada um com a explicação do engano.`), V.etapas.slice().reverse().map((e) => h('div.linha-e', null, h('div', null, h('h3', null, e.nome), h('p', null, e.resumo)), h('ul.linha-e__l', null, V.trilha(e.id).map((t) => h('li', null, t.titulo)))))),
      h('section.areas', { id: 'prof' }, h('h2', null, 'Uma área para cada pessoa'), h('div.areas__l', null, area('Aluno', 'Diz o ano uma vez e vê só o que é da turma dele.', ['Tarefas com prazo', 'Prova de entrada e de saída', 'Caderno com palavras, fórmulas e resultados']), area('Professor', 'Prepara a aula, projeta e descobre onde a turma travou.', ['Plano minuto a minuto e gabarito', 'Modo aula para o projetor', 'Erro mais comum de cada questão']), area('Coordenação', 'Acompanha as turmas sem pedir planilha.', ['Avanço e acerto por turma', 'Mapa da BNCC', 'Todo o conteúdo aberto para revisão']))),
      h('section.escola', { id: 'escola' }, h('div.escola__t', null, h('h2', null, 'Para a escola'), h('p', null, 'A Lei 15.607/2026 tornou o tema obrigatório no ensino fundamental e no médio. Ele entra nas matérias que já existem, sem disciplina nova nem carga horária mínima.'), h('a', { href: 'https://www12.senado.leg.br/noticias/materias/2026/12/29/educacao-financeira-passa-a-ser-tema-obrigatorio-nas-escolas', target: '_blank', rel: 'noopener' }, 'Notícia no site do Senado')),
        h('div.escola__t', null, h('h3', null, 'O que é preciso ter'), h('ul', null, ['Projetor, ou um celular por dupla', 'Um professor que revise e aprove o conteúdo', 'Uma aula por tema'].map((x) => h('li', null, x))), h('h3', null, 'O que ainda falta'), h('p', null, 'Nenhum aluno usou este material. O próximo passo é uma turma de teste, com a prova de entrada e a de saída. Esta versão é uma demonstração: o login real e os dados guardados pela escola vêm depois.'))),
      h('footer.contracapa', null, h('img', { src: 'img/logo-3d.webp', alt: 'Logo da Vintém', width: 640, height: 640, loading: 'lazy' }), h('p', null, 'Vintém era a moeda de 20 réis.'), h('p', null, 'Demonstração. Pessoas, taxas e preços são fictícios. O conteúdo é educativo e não recomenda produtos financeiros.')));
  };
  // Um pedaço real do tema Crédito, funcionando dentro da apresentação. Nada daqui é guardado.
  function dentro() {
    const t = V.tema('credito'), d = V.zero(), corpo = h('div.dentro__c', { id: 'dentro-painel', role: 'tabpanel', tabindex: '-1' }), NOMES = ['Entender', 'Praticar', 'Conferir', 'Decidir']; let qual = 1;
    const vistas = [
      () => h('div.duas', null, h('div.teoria', null, t.teoria.slice(0, 2).map((s) => h('section', null, h('h3', null, s.t), s.p.map((x) => h('p', null, x)), s.formula ? h('p.formula', null, s.formula) : null))), V.exemplo(t)),
      () => V.pratica(t.pratica, d),
      () => { const q = t.questoes[0], volta = h('div.volta', { 'aria-live': 'polite' }), ops = q.o.map((o, j) => h('button.op', { type: 'button', id: 'demo-op-' + j, onclick: () => { const ok = j === q.c; ops[j].classList.add(ok ? 'op--certa' : 'op--erro'); ops[j].disabled = true; if (ok) ops.forEach((b) => b.disabled = true); volta.replaceChildren(h('p.volta-' + (ok ? 'ok' : 'erro'), null, h('b', null, ok ? 'Certo. ' : 'Não é essa. '), ok ? q.r : q.e[j])); } }, h('i', { 'aria-hidden': 'true' }, 'ABCD'[j]), h('span', null, o))); return h('div.dentro__q', null, h('h3.pergunta', null, q.p), h('div.ops', null, ops), volta); },
      () => h('div.dentro__q', null, h('h3.pergunta', null, t.decisao.caso), h('div.saidas', null, t.decisao.o.map((o) => h('details', { name: 'saida' }, h('summary', null, o.t), h('p', null, h('b', null, 'A favor: '), o.bom), h('p', null, h('b', null, 'Fique de olho: '), o.olho))))),
    ];
    const sub = ['Teoria curta, com fórmula e exemplo resolvido.', 'Mude os números e veja a dívida cair, ou crescer.', 'Quem erra recebe a explicação do engano e tenta de novo.', 'Um caso realista, sem resposta única.'];
    const leg = h('p.lead'), bs = NOMES.map((n, k) => h('button', { type: 'button', role: 'tab', id: 'aba-d' + k, 'aria-controls': 'dentro-painel', onclick: () => abre(k) }, n));
    const abre = (k) => { qual = k; bs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === k)); b.tabIndex = j === k ? 0 : -1; }); leg.textContent = sub[k]; corpo.setAttribute('aria-labelledby', bs[k].id); corpo.replaceChildren(vistas[k]()); };
    const lista = h('div.abas', { role: 'tablist', 'aria-label': 'Partes de um tema', onkeydown: (e) => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); const k = (qual + p + 4) % 4; abre(k); bs[k].focus(); } } }, bs); abre(1);
    return h('section.dentro', { id: 'dentro' }, h('h2', null, 'Experimente o tema Crédito e dívida'), leg, lista, corpo);
  }
})();
