/* Educação infantil: história, brincadeira na tela, atividade fora da tela e roda de conversa. Sem nota e sem código. */
(() => {
  'use strict';
  const V = window.V, { h, botao, doTema, guardar } = V;
  const PARTES = [['historia', 'História'], ['brincar', 'Brincar'], ['fora', 'Fora da tela'], ['conversar', 'Conversar']];
  const fig = (id, alt) => h('img', { src: `img/im-${id}.webp`, alt: alt || '', width: 320, height: 320, decoding: 'async' });
  const parado = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pula(el) { if (!parado() && el.animate) el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' }); }
  const diz = () => h('p.inf__diz', { role: 'status' });

  function feira(b) {
    let tem = b.fichas; const levou = [], fala = diz(), fichas = h('div.inf__fichas', { role: 'img' }), cesta = h('div.inf__cesta');
    const bs = b.itens.map(([id, nome, custa]) => h('button.inf__item', { type: 'button', id: 'fruta-' + id, 'aria-label': `${nome}, custa ${custa} ${custa === 1 ? 'ficha' : 'fichas'}`, onclick: (e) => { if (custa > tem) { fala.textContent = `${nome} custa ${custa === 1 ? '1 ficha' : custa + ' fichas'}. Conte as suas.`; return; } tem -= custa; levou.push([id, nome]); pula(e.currentTarget); mostra(); fala.textContent = tem ? `Você trocou ${custa} ${custa === 1 ? 'ficha' : 'fichas'}. ${tem === 1 ? 'Ficou 1.' : 'Ficaram ' + tem + '.'}` : 'Acabaram as fichas! Vamos contar o que tem na cesta?'; } },
      fig(id), h('b', null, nome), h('span.inf__custo', { 'aria-hidden': 'true' }, Array.from({ length: custa }, () => h('i')))));
    const mostra = () => { fichas.setAttribute('aria-label', `${tem} fichas`); fichas.replaceChildren(...Array.from({ length: b.fichas }, (_, k) => h('span' + (k < tem ? '' : '.foi'), null, fig('ficha')))); cesta.replaceChildren(...levou.map(([id, n]) => fig(id, n))); bs.forEach((x, k) => x.classList.toggle('caro', b.itens[k][2] > tem)); };
    mostra(); fala.textContent = 'O Quinho tem 5 fichas. O que ele leva?';
    return h('div.inf__jogo.inf__jogo--feira', null, fala, h('div.inf__linha', null, bs), h('div.inf__baixo', null, h('div', null, h('h2', null, 'Fichas'), fichas), h('div', null, h('h2', null, 'Cesta'), cesta)), botao('inf-de-novo', 'Começar de novo', '', () => { tem = b.fichas; levou.length = 0; mostra(); fala.textContent = 'O Quinho tem 5 fichas. O que ele leva?'; }));
  }
  function planta() {
    let dia = 0; const nomes = ['Uma semente na terra', 'Um broto com duas folhinhas', 'Uma planta com muitas folhas', 'A planta com cinco morangos'];
    const fala = diz(), quadro = h('div.inf__planta'), dias = h('ol.inf__dias', { 'aria-hidden': 'true' }), txt = ['A semente está na terra. Vamos regar?', 'Dia 1. Regamos, e nada apareceu. Normal!', 'Dia 2. Olha, um brotinho!', 'Dia 3. Continua pequeno. Vamos esperar mais.', 'Dia 4. Quantas folhas! Mas ainda não tem morango.', 'Dia 5. Falta pouco…', 'Dia 6. Morangos! Vamos contar quantos?'];
    const fase = () => dia < 2 ? 0 : dia < 4 ? 1 : dia < 6 ? 2 : 3;
    const colher = botao('inf-colher', 'Colher agora', '', () => { const f = fase(); fala.textContent = f < 3 ? 'Ainda não tem morango para colher. O que a gente faz: espera ou desiste?' : 'Cinco morangos! Valeu a pena esperar.'; pula(quadro); });
    const regar = botao('inf-regar', 'Regar e dormir', '.botao--forte', () => { if (dia === 6) { dia = 0; } else dia++; mostra(); });
    const mostra = () => { const f = fase(), velho = quadro.firstChild; if (!velho || velho.dataset.f !== String(f)) { const n = fig('planta' + f, nomes[f]); n.dataset.f = f; quadro.replaceChildren(n); pula(quadro); } fala.textContent = txt[dia]; dias.replaceChildren(...Array.from({ length: 6 }, (_, k) => h('li' + (k < dia ? '.foi' : ''), null, String(k + 1)))); regar.textContent = dia === 6 ? 'Plantar outra' : 'Regar e dormir'; };
    mostra(); return h('div.inf__jogo', null, fala, quadro, dias, h('div.inf__bs', null, regar, colher));
  }
  function guarda(b) {
    let foi = new Set(); const fala = diz(), chao = h('div.inf__linha'), dentro = h('div.inf__dentro'), total = b.itens.length;
    const mostra = () => {
      chao.replaceChildren(...b.itens.filter(([id]) => !foi.has(id)).map(([id, nome]) => h('button.inf__item', { type: 'button', id: 'guarda-' + id, onclick: () => { foi.add(id); mostra(); const p = chao.querySelector('button'); if (p) p.focus({ preventScroll: true }); else denovo.focus({ preventScroll: true }); } }, fig(id), h('b', null, nome))));
      dentro.replaceChildren(...b.itens.filter(([id]) => foi.has(id)).map(([id, n]) => fig(id, n))); const f = total - foi.size;
      fala.textContent = f === total ? 'Que bagunça! Cinco brinquedos no chão.' : f === 0 ? 'Tudo guardado! Agora ninguém tropeça.' : f === 1 ? 'Falta 1 brinquedo.' : `Faltam ${f} brinquedos.`; chao.hidden = f === 0;
    };
    const denovo = botao('inf-de-novo', 'Bagunçar de novo', '', () => { foi = new Set(); mostra(); }); mostra();
    return h('div.inf__jogo', null, fala, chao, h('div.inf__caixa', null, dentro, fig('caixote', 'Caixa de madeira')), denovo);
  }
  // Separar em dois grupos: escolhe a figura e depois a caixa.
  function separa(b) {
    let k = 0, ok = [[], []]; const fala = diz(), alvo = h('div.inf__alvo'), caixas = h('div.inf__grupos');
    const mostra = () => {
      const x = b.itens[k]; alvo.replaceChildren(x ? h('div', null, fig(x[0], x[1]), h('b', null, x[1])) : '');
      caixas.replaceChildren(...b.grupos.map((g, n) => h('button.inf__grupo', { type: 'button', id: 'grupo-' + n, disabled: !x, onclick: () => { if (x[2] === n) { ok[n].push(x); k++; fala.textContent = k === b.itens.length ? b.fim : 'Isso! E este aqui?'; } else fala.textContent = `Será? Pense em quem usa: ${x[1].toLowerCase()}.`; mostra(); const f = V.$(k === b.itens.length ? 'inf-de-novo' : 'grupo-' + n); if (f) f.focus({ preventScroll: true }); } }, h('b', null, g), h('div', null, ok[n].map((y) => fig(y[0], y[1]))))));
    };
    fala.textContent = 'De quem é?'; mostra();
    return h('div.inf__jogo', null, fala, alvo, caixas, botao('inf-de-novo', 'Começar de novo', '', () => { k = 0; ok = [[], []]; fala.textContent = 'De quem é?'; mostra(); }));
  }
  // Repartir: cada toque no prato põe um; toque na figura devolve.
  function reparte(b) {
    let p = [0, 0]; const fala = diz(), monte = h('div.inf__monte'), pratos = h('div.inf__pratos'), qt = (n) => `${n} ${b.nome[n === 1 ? 0 : 1]}`;
    const mostra = () => {
      const resta = b.quantos - p[0] - p[1]; monte.replaceChildren(...Array.from({ length: resta }, () => fig(b.item)));
      pratos.replaceChildren(...b.pratos.map((n, k) => h('div', null, h('button.inf__prato', { type: 'button', id: 'prato-' + k, 'aria-label': `Dar um para ${n}. Já tem ${qt(p[k])}`, onclick: () => { if (resta) { p[k]++; mostra(); V.$('prato-' + k).focus({ preventScroll: true }); } } }, Array.from({ length: p[k] }, () => fig(b.item))), h('b', null, n), p[k] ? botao('tira-' + k, 'Tirar um', '.botao--texto', () => { p[k]--; mostra(); V.$('prato-' + k).focus({ preventScroll: true }); }) : null)));
      fala.textContent = resta === b.quantos ? `São ${qt(b.quantos)} para dois amigos. Toque nos pratos para repartir.` : resta ? `${resta === 1 ? 'Falta' : 'Faltam'} ${resta}.` : p[0] === p[1] ? b.fim : `${b.pratos[0]} ficou com ${p[0]} e ${b.pratos[1]}, com ${p[1]}. Os dois acham bom assim?`;
    }; mostra();
    return h('div.inf__jogo', null, fala, monte, pratos, botao('inf-de-novo', 'Juntar tudo de novo', '', () => { p = [0, 0]; mostra(); }));
  }
  // Desligar o que ficou ligado.
  function apaga(b) {
    let off = new Set(); const fala = diz(), linha = h('div.inf__linha'), abre = `${V.NUM[b.itens.length][0].toUpperCase() + V.NUM[b.itens.length].slice(1)} coisas ficaram ligadas. O que a gente desliga?`;
    const mostra = () => linha.replaceChildren(...b.itens.map(([id, n, m]) => h('button.inf__item', { type: 'button', id: 'apaga-' + id, 'aria-pressed': String(off.has(id)), onclick: () => { if (off.has(id)) off.delete(id); else off.add(id); fala.textContent = off.size === b.itens.length ? b.fim : off.has(id) ? m : 'Ligou de novo. Alguém está usando?'; mostra(); V.$('apaga-' + id).focus({ preventScroll: true }); } }, fig(id + (off.has(id) ? '_off' : '_on')), h('b', null, n), h('span', null, id === 'torneira' ? off.has(id) ? 'Fechada' : 'Aberta' : off.has(id) ? 'Desligada' : 'Ligada'))));
    fala.textContent = abre; mostra(); return h('div.inf__jogo', null, fala, linha, botao('inf-de-novo', 'Começar de novo', '', () => { off = new Set(); fala.textContent = abre; mostra(); }));
  }
  const lista = (t, l, tag = 'ul') => h('section', null, h('h2', null, t), h(tag, null, l.map((x) => h('li', null, x))));
  function tela(t, d, ir) {
    const k = Math.min(d.passo, 3), pe = h('div.rodape', null, k ? botao('voltar', 'Voltar', '', () => ir(k - 1)) : null, k < 3 ? botao('seguir', ['Brincar', 'Atividade fora da tela', 'Roda de conversa'][k], '.botao--forte', () => ir(k + 1)) : d.max >= 4 ? h('a.botao.botao--forte', { href: '#trilha' }, 'Voltar para a trilha') : botao('seguir', 'Marcar como feito', '.botao--forte', () => ir(4)));
    const topo = (a, b) => h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, a), b ? h('p', null, b) : null);
    const corpo = [
      () => h('div.inf__hist', null, h('div', null, topo(t.titulo, 'Leia em voz alta e pare para ouvir as crianças.'), h('div.inf__conto', null, t.historia.map((x) => h('p', null, x))), lista('Pausas para perguntar', t.pausas)), V.foto(t.id, '.foto--conto')),
      () => h('div', null, topo('Brincar', t.brinca.texto), V.brincar(t.brinca)),
      () => h('div', null, topo('Fora da tela', `Cerca de ${t.min} minutos, com a turma toda.`), h('div.inf__duas', null, lista('Como fazer', t.fora.passos, 'ol'), h('div', null, lista('Separe antes', t.fora.material), h('section.inf__cuidado', null, h('h2', null, 'Cuidado'), h('p', null, t.fora.cuidado))))),
      () => h('div', null, topo(d.max >= 4 ? 'Encontro concluído' : 'Roda de conversa', 'Não há resposta certa. O que vale é a criança falar e ouvir.'), h('div.inf__duas', null, lista('Pergunte', t.roda), h('div', null, lista('Repare se a criança', t.repara), h('p.nota', null, 'São pistas para a professora, não uma nota.')))),
    ][k]();
    return h('div.corpo.inf', null, corpo, pe);
  }
  V.brincar = (b) => ({ feira, planta, guarda, separa, reparte, apaga })[b.tipo](b); V.PARTES_INF = PARTES;
  V.telas.encontro = (t, parte) => {
    const d = doTema(t), qual = PARTES.findIndex((x) => x[0] === parte); if (qual >= 0) d.passo = qual; else V.troca(t.id + '/' + PARTES[Math.min(d.passo, 3)][0]);
    const ir = (p) => { d.passo = Math.min(p, 3); d.max = Math.max(d.max, p); guardar(); V.ir(t.id + '/' + PARTES[d.passo][0]); }, vai = { aluno: ['trilha', 'Trilha'], professor: ['aulas/' + t.id, 'Aulas'], escola: ['conteudo', 'Conteúdo'] }[V.S.papel];
    return h('article.tema.tema--inf', null, h('header.tcab', null, h('div.tcab__t', null, h('a.volta', { href: '#' + vai[0], id: 'voltar-trilha' }, vai[1]), h('p.tcab__n', null, t.titulo)),
      h('nav.passos', { 'aria-label': 'Partes do encontro' }, PARTES.map(([id, nome], k) => h('button', { type: 'button', id: 'passo-' + id, 'aria-current': d.passo === k ? 'step' : null, 'data-feito': d.max > k ? '' : null, onclick: () => ir(k) }, nome)))), tela(t, d, ir));
  };
})();
