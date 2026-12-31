/* Página inicial: o login na primeira dobra e, abaixo, a Vintém em cinco minutos.
   Login de demonstração: não há servidor, nada é enviado. */
{
  const { h, $, C, botao } = window.V, V = window.V, F = window.Fin, { R, R0 } = window.Fmt;
  const TOPICOS = 136; // tópicos com o porquê, em aprende-*.js. Eles só chegam na área do professor, por isso o número está aqui.
  // Onde a moeda toca em cada pilha, em % da imagem. Sai de oficina/abertura.py.
  const PULOS = { larga: [[19.15, 94.3], [37.34, 81.1], [55.47, 67.9], [73.57, 54.7], [79.54, 43.8]], alta: [[16.57, 97.9], [35.54, 77.9], [54.71, 57.6], [74.09, 37.2], [80.58, 24.1]] };
  let jaPulou = false;

  /* ---------- A cena: cinco pilhas de cadernetas, uma por etapa, e a moeda que sobe ---------- */
  function cena() {
    const foto = h('img', { src: 'img/abre-larga.webp', alt: 'Cinco pilhas de livros, cada uma maior que a outra. Em cima delas, na ordem: uma barraca de feira, uma maçã com suco, um cofre de porquinho, um fliperama e uma casa com a chave.', width: 900, height: 291, decoding: 'async' });
    const tira = h('img', { src: 'img/abre-moeda.webp', alt: '', width: 1152, height: 96, decoding: 'async' }), y = h('div.pulo__y', null, h('div.pulo__q', null, tira)), x = h('div.pulo', { 'aria-hidden': 'true' }, y);
    const caixa = h('div.porta__cena', null, h('picture', null, h('source', { media: '(min-width:900px)', srcset: 'img/abre-alta.webp', width: 1300, height: 808 }), foto), x);
    const pousa = () => { const p = PULOS[matchMedia('(min-width:900px)').matches ? 'alta' : 'larga']; x.style.transform = `translateX(${p[4][0]}%)`; y.style.transform = `translateY(${p[4][1]}%)`; return p; };
    pousa(); matchMedia('(min-width:900px)').addEventListener('change', pousa);
    const pula = () => {
      const p = pousa(), QUEDA = 260, PULO = 250, tudo = QUEDA + 4 * PULO, sobe = 'cubic-bezier(.33,.67,.67,1)', desce = 'cubic-bezier(.33,0,.67,.33)';
      const qx = [{ transform: `translateX(${p[0][0] - 7}%)`, offset: 0 }], qy = [{ transform: `translateY(${p[0][1] - 96}%)`, offset: 0, easing: desce }];
      p.forEach(([a, b], k) => { const o = (QUEDA + k * PULO) / tudo; qx.push({ transform: `translateX(${a}%)`, offset: o }); qy.push({ transform: `translateY(${b}%)`, offset: o, easing: sobe }); if (p[k + 1]) qy.push({ transform: `translateY(${Math.min(b, p[k + 1][1]) - 24}%)`, offset: o + .55 * PULO / tudo, easing: desce }); });
      x.classList.add('pulo--vai'); const passo = { duration: PULO, easing: 'steps(12)' };
      x.animate(qx, { duration: tudo, easing: 'linear' }); x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110 }); y.animate(qy, { duration: tudo });
      tira.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }], { ...passo, delay: QUEDA - PULO, iterations: 5, fill: 'none' }).finished.then(() => x.classList.remove('pulo--vai'), () => {});
    };
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, abriu = window.Carga && window.Carga.aberta || Promise.resolve(false), de = (i) => i.decode ? i.decode().catch(() => {}) : Promise.resolve();
    Promise.all([abriu, new Promise((ok) => requestAnimationFrame(ok)).then(() => de(foto))]).then(([festa]) => {
      const vai = festa && !jaPulou && !calmo && x.animate; jaPulou = true; if (vai) x.style.visibility = 'hidden'; caixa.classList.add('porta__cena--tem');
      if (vai) de(tira).then(() => setTimeout(() => { x.style.visibility = ''; pula(); }, 260));
    });
    return caixa;
  }

  /* ---------- O tema Juros, em miniatura: tudo aqui saiu de temas-medio.js ---------- */
  function curvas() {
    let n = 108; const W = 560, H = 190, eu = (t) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t[0]); for (const k in t[1]) e.setAttribute(k, t[1][k]); return e; };
    const s = eu(['polyline', { class: 'curva curva--s' }]), c = eu(['polyline', { class: 'curva' }]), svg = eu(['svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' }]); svg.append(s, c);
    const vs = h('dd'), vc = h('dd'), dif = h('dd'), sai = h('output', { for: 'inicio-meses' }), topo = F.composto(1000, 2, 120) * 1.04;
    const pts = (f) => Array.from({ length: 41 }, (_, k) => { const m = 120 * k / 40; return m > n && 120 * (k - 1) / 40 >= n ? null : `${(Math.min(m, n) / 120 * W).toFixed(1)},${(H - 2 - (f(1000, 2, Math.min(m, n)) - 700) / (topo - 700) * (H - 6)).toFixed(1)}`; }).filter(Boolean).join(' ');
    const faixa = h('input', { type: 'range', id: 'inicio-meses', min: 1, max: 120, step: 1, valor: n, oninput: (e) => { n = Number(e.target.value); conta(); } });
    const conta = () => { const a = F.simples(1000, 2, n), b = F.composto(1000, 2, n); faixa.style.setProperty('--p', (n - 1) / 119 * 100 + '%'); sai.textContent = n === 1 ? '1 mês' : n + ' meses'; faixa.setAttribute('aria-valuetext', sai.textContent); s.setAttribute('points', pts(F.simples)); c.setAttribute('points', pts(F.composto)); vs.textContent = R0(a); vc.textContent = R0(b); dif.textContent = R0(b - a); }; conta();
    return h('div.curvas', null, h('div.ctl__r', null, h('label', { for: 'inicio-meses' }, 'R$ 1.000 a 2% ao mês, durante'), sai), faixa, svg, h('dl.curvas__n', null, h('div.cn--s', null, h('dt', null, 'Juros simples'), vs), h('div.cn--c', null, h('dt', null, 'Juros compostos'), vc), h('div', null, h('dt', null, 'Diferença'), dif)));
  }
  const parte = (nome, texto, ...o) => h('li.parte', null, h('div.parte__t', null, h('h3', null, nome), h('p', null, texto)), h('div.parte__o', null, o));

  function embaixo() {
    const TOT = V.metas.length, EX = V.metas.reduce((s, t) => s + (t.treino || 0) + (t.etapa === 'inf' ? 0 : 4), 0);
    const linha = (r, v) => h('div', null, h('dt', null, r), h('dd', null, String(v)));
    const OBJ = { inf: ['b-quinho', 'Um passarinho laranja de massinha'], f15: ['potes', 'Três potes de vidro com moedas'], f67: ['passeio', 'Um ônibus escolar amarelo'], f89: ['tempo', 'Uma ampulheta de madeira e cobre'], medio: ['investimentos', 'Um gráfico de pizza com fatias de alturas diferentes'] };
    const lista = (t, l) => h('section.lados__l', null, h('h3', null, t), h('ul', null, l.map((x) => h('li', null, x))));
    return [
      h('section.oque', { id: 'oque' }, h('div', null, h('h2', { id: 'oque-t', tabindex: '-1' }, 'Dinheiro se aprende na escola, um pouco por ano'), h('p', null, 'A Vintém é uma plataforma de educação financeira para a escola inteira. O aluno mexe nos números, erra, entende o motivo e decide. O professor vê o que a turma aprendeu e onde ela travou.')),
        h('dl.extrato', null, linha('Etapas, da educação infantil ao ensino médio', V.etapas.length), linha('Temas prontos para a aula', TOT), linha('Questões com a explicação do engano', EX), linha('Tópicos que dizem o porquê de cada conta', TOPICOS))),
      h('section.partes', null, h('h2', null, 'Todo tema tem quatro partes'), h('p.partes__s', null, 'Do 1º ano ao ensino médio é sempre assim. Na educação infantil, a professora conta a história e a turma brinca. Abaixo, um tema de verdade: Juros simples e compostos.'),
        h('ol', null,
          parte('Entender', 'Teoria curta, com a fórmula e uma conta resolvida.', h('p.conta-g', null, 'M = C × (1 + i)', h('sup', null, 'n')), h('p', null, 'A taxa incide sobre o saldo, que já inclui os juros anteriores. No começo a diferença é pequena. Depois de muitos meses, ela domina o resultado.')),
          parte('Praticar', 'O aluno muda os números e vê o que acontece. Pode arrastar.', curvas()),
          parte('Conferir', 'Quem erra lê o motivo e tenta de novo.', h('p.caso', null, 'R$ 2.000 rendem 10% ao mês em juros compostos. Qual é o montante após 3 meses?'), h('dl.gabarito', null, h('div.g--erro', null, h('dt', null, 'R$ 2.600'), h('dd', null, 'Isso são juros simples: 200 por mês. Nos compostos, a taxa incide sobre o saldo.')), h('div.g--ok', null, h('dt', null, 'R$ 2.662'), h('dd', null, '2.000 × 1,1³ = 2.000 × 1,331 = 2.662.')))),
          parte('Decidir', 'Um caso da vida, sem resposta única.', h('p.caso', null, 'Davi precisa de uma bicicleta de R$ 1.000 para trabalhar e só consegue pagar daqui a 6 meses, de uma vez.'), h('dl.extrato.extrato--p', null, linha('Um tio empresta sem juros', R0(1000)), linha('Empréstimo a 2% ao mês', R(F.composto(1000, 2, 6))), linha('Loja “sem juros”, com preço 15% maior', R0(1150)))))),
      h('section.estante', null, h('h2', null, 'Cinco etapas, cada uma na linguagem da idade'), h('ol', null, V.etapas.slice().reverse().map((e) => { const l = V.trilha(e.id), [id, alt] = OBJ[e.id]; return h('li', null, h('img', { src: `img/${/^b-/.test(id) ? id : 'p-' + id}.webp`, alt, width: 300, height: 300, loading: 'lazy', decoding: 'async' }), h('div', null, h('h3', null, e.nome), h('p', null, e.resumo + '.'), h('p.estante__n', null, `${l.length} temas`))); }))),
      h('section.lados', null, h('div.lados__t', null, h('h2', null, 'Para quem ensina e para quem coordena'), lista('O professor', ['Vê o que a turma aprendeu em cada tópico, e por quê', 'Descobre o erro mais comum de cada questão', 'Recebe a aula minuto a minuto, com gabarito', 'Cria a turma, lança resultados e tira o relatório', 'Marca as aulas na agenda e projeta o tema']), lista('A coordenação', ['Acompanha o avanço e o acerto de cada turma', 'Compara a prova de entrada com a de saída', 'Consulta o mapa da BNCC', 'Abre todo o conteúdo para revisar'])),
        h('figure.trecho', null, h('figcaption', null, 'O que o professor lê no tema “À vista ou parcelado?”'), h('h3', null, 'Por que multiplicar por 0,90'), h('p', null, 'O preço inteiro é 100%. Se 10% saem, ficam 90%, e 90% é o mesmo que 0,90. Multiplicar por 0,90 já entrega a parte que você paga.'), h('p.conta-g', null, '300 × 0,90 = 270'), h('p', null, h('b', null, 'Para dizer na aula: '), 'O preço é uma barra de dez pedaços. A loja tirou um. Vocês pagam os nove que ficaram.'))),
      h('section.fecho', null, h('h2', null, 'Isto ainda é um protótipo'), h('p', null, 'As turmas de exemplo são inventadas, e nenhum aluno usou este material ainda. O que você criar fica só no seu aparelho. O conteúdo já está aberto para a escola ler, testar e criticar.'), h('div.fecho__b', null, h('a.botao', { href: '#apresentacao', id: 'ver-apresentacao' }, 'Ver a apresentação'), botao('voltar-login', 'Voltar ao login', '.botao--texto', () => { window.scrollTo(0, 0); $('usuario').focus({ preventScroll: true }); })), h('p.fecho__n', null, 'Vintém era a moeda de 20 réis. O conteúdo é educativo e não recomenda produtos financeiros.')),
    ];
  }

  V.telas.entrar = () => {
    const limpa = (x) => x.toLowerCase().replace(/\s+/g, ''), u = h('input', { id: 'usuario', type: 'text', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'next', 'aria-describedby': 'erro' }), s = h('input', { id: 'senha', type: 'password', autocomplete: 'off', enterkeyhint: 'go', 'aria-describedby': 'erro' });
    const erro = h('p.erro', { id: 'erro', role: 'alert' }), dica = h('div.acesso'), ver = botao('ver-senha', 'Mostrar', '.botao--texto', () => { const a = s.type === 'password'; s.type = a ? 'text' : 'password'; ver.textContent = a ? 'Esconder' : 'Mostrar'; }, { 'aria-controls': 'senha' });
    const papeis = h('fieldset.quem', null, h('legend', null, 'Quem está entrando?'), h('div.quem__l', null, Object.keys(C.acessos).map((id) => h('label', null, h('input', { type: 'radio', name: 'papel', id: 'papel-' + id, checked: V.quer === id, onchange: () => { V.quer = id; V.destino = null; u.value = s.value = ''; erro.textContent = ''; mostra(); } }), h('span', null, C.acessos[id].nome)))));
    const mostra = () => { const a = C.acessos[V.quer]; dica.replaceChildren(h('p', null, a.descricao), h('dl', null, h('div', null, h('dt', null, 'Usuário'), h('dd', null, a.usuario)), h('div', null, h('dt', null, 'Senha'), h('dd', null, a.senha))), botao('preencher', 'Preencher', '.botao--texto', () => { u.value = a.usuario; s.value = a.senha; erro.textContent = ''; $('entrar-agora').focus(); })); }; mostra();
    const form = h('form', { novalidate: true, onsubmit: (e) => { e.preventDefault(); const a = C.acessos[V.quer], falta = !u.value.trim() ? u : !s.value ? s : null;
      if (falta) { erro.textContent = falta === u ? 'Faltou o usuário.' : 'Faltou a senha.'; falta.focus(); return; }
      if (limpa(u.value) !== a.usuario || limpa(s.value) !== a.senha) { erro.textContent = 'Usuário ou senha não conferem. Use o acesso de demonstração que aparece abaixo.'; s.select(); return; }
      V.S.papel = V.S.ult = V.quer; const vai = V.destino || V.casa(); V.destino = null; V.ir(vai); } },
      papeis, h('div.campo', null, h('label', { for: 'usuario' }, 'Usuário'), u), h('div.campo', null, h('label', { for: 'senha' }, 'Senha'), h('div.campo__s', null, s, ver)), erro, h('button.botao.botao--forte', { type: 'submit', id: 'entrar-agora' }, 'Entrar'), dica, h('p.nota', null, 'Login de demonstração. Não use uma senha sua: nada é enviado, e o progresso fica neste aparelho.'));
    // O que fica abaixo da dobra só é montado depois que a abertura saiu, para o login chegar antes.
    const casa = h('div.casa', null,
      h('div.porta', null, h('div.porta__v', null, V.marca('#'), h('p.porta__s', null, C.slogan), cena()),
        h('div.porta__p', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Entrar'), form, h('div.porta__c', null, h('a', { href: '#apresentacao', id: 'conhecer' }, 'É da escola? Conheça a Vintém'), botao('ver-como', 'Como funciona', '.botao--texto', () => { baixo(); $('oque').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); $('oque-t').focus({ preventScroll: true }); })))));
    let tem = false; const baixo = () => { if (tem) return; tem = true; casa.append(...embaixo()); };
    Promise.resolve(window.Carga && window.Carga.aberta).then(() => (window.requestIdleCallback || setTimeout)(baixo, { timeout: 600 }));
    return casa;
  };
}
