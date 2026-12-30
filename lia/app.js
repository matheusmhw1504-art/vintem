/* Telas de "4 meses da Lia". Regras e contas ficam em motor.js; aqui só se mostra e se guarda o que o grupo fez.
 * S.tela: inicio | codigo | jogo | fechado. Em "jogo", S.passo é um item de PASSOS[mês].
 * Texto digitado entra sempre por textContent/value. innerHTML só recebe desenhos fixos deste arquivo. */
(function () {
  'use strict';
  const M = window.Motor;
  const CHAVE = 'lia-4-meses';
  const CHEIO = 200000; // cofre cheio no desenho
  const PASSOS = {
    1: ['cardapio', 'aprender', 'conta1', 'porque'],
    2: ['cardapio', 'carta', 'aprender', 'conta2', 'formas', 'porque'],
    3: ['cardapio', 'aprender', 'meta', 'palpite', 'comparar', 'guardar', 'porque'],
    4: ['cardapio', 'msg0', 'msg1', 'msg2', 'aprender', 'aposta', 'porque'],
  };
  const ITENS = {
    celular: ['Celular', ['Básico', 'Completo']],
    lazer: ['Lazer', ['Pouco', 'Médio', 'Muito']],
    roupas: ['Roupas', ['Nada', 'Uma peça', 'Duas']],
    curso: ['Curso', ['Agora não', 'Fazer']],
  };
  const INVEST = M.investimentos();
  const CURTO = { casa: 'Saque livre', azul: 'Saque livre', verde: 'Saque livre', laranja: 'Preso 12 meses', roxo: 'Oscila' };
  const MENSAGENS = [
    { de: 'Número desconhecido', texto: 'Empréstimo aprovado! Pague R$ 80 para liberar.', golpe: true,
      motivo: 'É golpe: cobra antes de entregar o dinheiro.' },
    { de: 'Número desconhecido', texto: 'Rendimento garantido de 10% ao mês. Últimas vagas.', golpe: true,
      motivo: 'É golpe: promete ganho garantido e apressa a decisão.' },
    { de: 'Banco da Lia', texto: 'Sua fatura fechou. Consulte no aplicativo oficial.', golpe: false,
      motivo: 'Não há sinal claro de golpe. Mesmo assim, a Lia deve abrir o aplicativo por conta própria.' },
  ];

  // Valores do enunciado. O que o motor expõe é derivado dele.
  const MAIS_BARATO = Object.fromEntries(Object.keys(ITENS).map((i) => [i, M.CARDAPIO[i][0]]));
  const SOBRA = Object.values(MAIS_BARATO).reduce((a, b) => a + b, M.calcularR(MAIS_BARATO));
  const IMPREVISTO = M.CARTAS[0].valor;
  const ROTATIVO = M.FORMAS.find((f) => f.id === 'rotativo');
  // O motor não expõe os números abaixo. Se as regras mudarem lá, mudem aqui também.
  const SALARIO = 200000;
  const FIXOS = 150000;
  const RESERVA = { meses: 3, jaTem: 30000, guarda: 15000, falta: 420000 };
  const PASSOS_ROTATIVO = { falta1: 48000, comJuros1: 53760, falta2: 41760 };

  // ---------- Desenhos (fixos) ----------
  const svg = (caixa, dentro, extra = '') => `<svg viewBox="${caixa}" aria-hidden="true" ${extra}>${dentro}</svg>`;
  const SINAL = {
    certo: svg('0 0 24 24', '<path d="M4 12l5.5 6L20 6"/>'),
    errado: svg('0 0 24 24', '<path d="M6 6l12 12M18 6L6 18"/>'),
    nota: svg('0 0 24 24', '<path d="M12 11v7M12 5.5v.5"/>'),
  };
  const X = '#FF8A6B', A = '#2F66DE', E = '#12347F', C = '#7FB4F5';
  const DESENHOS = [
    `<rect x="17" y="6" width="44" height="84" rx="8" fill="${E}"/><rect x="22" y="15" width="34" height="62" rx="2" fill="${C}"/><path d="M44 15l-9 20 11 9-12 33" fill="none" stroke="${X}" stroke-width="5" stroke-linejoin="round"/><circle cx="39" cy="83" r="3" fill="#fff"/>`,
    `<path d="M39 24c-9-9-29-7-29 14 0 13 7 18 9 31 1 9 3 17 8 17 7 0 4-22 12-22s5 22 12 22c5 0 7-8 8-17 2-13 9-18 9-31 0-21-20-23-29-14z" fill="${C}" stroke="${E}" stroke-width="4"/><path d="M52 32l-8 9 8 6-7 9" fill="none" stroke="${X}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<path fill="${E}" d="M16 86h10v8H16zM52 86h10v8H52z"/><rect x="8" y="4" width="62" height="85" rx="9" fill="${A}"/><path d="M8 36h62" stroke="${E}" stroke-width="4"/><path d="M18 16v11M18 46v18" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M36 52l22 22M58 52L36 74" stroke="${X}" stroke-width="7" stroke-linecap="round"/><path d="M4 94c7-5 17-5 24 0z" fill="${C}"/>`,
    `<g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="62" r="14" stroke="${E}"/><circle cx="60" cy="62" r="14" stroke="${E}" stroke-dasharray="14 8"/><path d="M18 62l12-24h22l8 24M30 38l10 24h-22M40 62l12-24-3-9h9M25 33h11" stroke="${A}"/><path d="M58 84l8-6M66 88l8-3" stroke="${X}"/></g>`,
    `<path d="M4 26h36c14 0 20 8 20 22v4H44v-4c0-5-2-6-6-6H4z" fill="${A}"/><path d="M22 26V14M10 12h24" stroke="${E}" stroke-width="6" stroke-linecap="round"/><path d="M52 58c-6 8-8 11-8 15a8 8 0 0 0 16 0c0-4-2-7-8-15z" fill="${C}"/><path d="M24 92c10-6 44-6 50 0z" fill="${C}"/><path d="M60 26l8-8M66 36l9-2" stroke="${X}" stroke-width="5" stroke-linecap="round"/>`,
    `<g fill="${C}" stroke="${E}" stroke-width="5"><circle cx="20" cy="52" r="15"/><circle cx="58" cy="52" r="15"/><path d="M35 50q4-5 8 0" fill="none"/><path d="M5 48l4-18M73 48l-4-18" fill="none" stroke-linecap="round"/></g><path d="M52 40l8 10-7 5 8 11" fill="none" stroke="${X}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`,
    `<path d="M28 30V18a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v12" fill="none" stroke="${E}" stroke-width="5"/><rect x="8" y="30" width="62" height="52" rx="8" fill="${A}"/><path d="M22 30v52M56 30v52" stroke="${E}" stroke-width="5"/><path d="M39 46v14M39 69v1" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M16 88h8M54 88h8" stroke="${E}" stroke-width="6" stroke-linecap="round"/>`,
    `<g fill="${A}"><ellipse cx="13" cy="44" rx="8" ry="11"/><ellipse cx="29" cy="28" rx="8" ry="12"/><ellipse cx="49" cy="28" rx="8" ry="12"/><ellipse cx="65" cy="44" rx="8" ry="11"/><path d="M39 46c-12 0-24 16-22 27 2 9 12 9 22 6 10 3 20 3 22-6 2-11-10-27-22-27z"/></g><path d="M39 56v16M31 64h16" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    `<circle cx="39" cy="48" r="33" fill="${C}" stroke="${E}" stroke-width="6"/><path d="M39 28v20l13 9" fill="none" stroke="${E}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 72l16 16M72 72L56 88" stroke="${X}" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M12 8h38l16 16v64H12z" fill="#fff" stroke="${E}" stroke-width="5" stroke-linejoin="round"/><path d="M50 8v16h16" fill="none" stroke="${E}" stroke-width="5" stroke-linejoin="round"/><path d="M22 36h34M22 47h34M22 58h20" stroke="${C}" stroke-width="5" stroke-linecap="round"/><path d="M40 78l5-7 5 7 5-7" fill="none" stroke="${X}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  ];

  // ---------- Montagem de elementos ----------
  function h(tag, props, ...filhos) {
    const [nome, ...classes] = tag.split('.');
    const el = document.createElement(nome || 'div');
    if (classes.length) el.className = classes.join(' ');
    for (const [k, v] of Object.entries(props || {})) {
      if (k === 'on') for (const [ev, fn] of Object.entries(v)) el.addEventListener(ev, fn);
      else if (k === 'desenho') el.innerHTML = v; // só constantes deste arquivo
      else if (k in el && typeof v !== 'string') el[k] = v;
      else if (v !== null && v !== undefined && v !== false) el.setAttribute(k, v);
    }
    el.append(...filhos.flat().filter((f) => f !== null && f !== undefined && f !== false)
      .map((f) => (typeof f === 'string' ? f.replace(/R\$ /g, 'R$\u00a0') : f))); // "R$ 90" não quebra de linha
    return el;
  }
  const $ = (id) => document.getElementById(id);
  const real = M.formatar;
  const curto = (c) => real(c).replace(/,00$/, '');
  const seco = (c) => curto(c).slice(3); // sem o R$
  const nota = (...t) => h('p.nota', null, ...t);
  const botao = (id, texto, classe, fn) => h('button.botao' + classe, { type: 'button', id, on: { click: fn } }, texto);
  const abre = (titulo, ...linhas) => h('.painel__abre', null,
    h('h2', { id: 'titulo', tabindex: '-1' }, titulo), linhas.map((l) => h('p', null, l)));

  function desenharCofre(centavos, rotulo, classe) {
    const el = h('div', { desenho: '<svg class="cofre" viewBox="0 0 240 212"><use href="#cofre"/></svg>' }).firstChild;
    if (rotulo) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', rotulo); } else el.setAttribute('aria-hidden', 'true');
    nivel(el, centavos);
    return el;
  }
  const nivel = (el, centavos) => el.style.setProperty('--nivel', Math.max(0, Math.min(1, centavos / CHEIO)));

  function aviso(tipo, ...conteudo) {
    const el = h('div.aviso' + (tipo === 'nota' ? '' : '.aviso--' + tipo), { desenho: SINAL[tipo] });
    el.append(h('div', null, ...conteudo));
    return el;
  }
  // Região anunciada pelo leitor de tela: nasce vazia e recebe o aviso depois.
  const regiao = (id, urgente) => h('div', { id, role: urgente ? 'alert' : 'status' });
  const dizer = (el, ...nos) => el.replaceChildren(...nos);

  function palco(centavos, rotulo, valor, detalhe) {
    const cofre = desenharCofre(centavos, 'Cofre da Lia');
    const r = h('p.saldo__rotulo', null, rotulo);
    const v = h('p.saldo__valor', { id: 'saldo' }, valor);
    const n = h('p.saldo__nota', null, detalhe || '');
    const normal = h('div', { 'aria-live': 'polite' }, r, v, n);
    const alerta = h('p.saldo__alerta', { id: 'saldo-alerta', role: 'alert' });
    const el = h('.palco.palco--faixa', null, cofre, h('.saldo', null, normal, alerta));
    el.mudar = (c, a, b, d) => { nivel(cofre, c); r.textContent = a; v.textContent = b; n.textContent = d || ''; normal.hidden = false; alerta.textContent = ''; };
    el.alertar = (c, texto) => { nivel(cofre, c); normal.hidden = true; if (alerta.textContent !== texto) alerta.textContent = texto; };
    return el;
  }

  function topo(mes) {
    return h('header.topo', null, h('span.topo__mes', null, `Mês ${mes} de 4`),
      h('span.passos', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map((i) => h('i' + (i < mes ? '.feito' : i === mes ? '.agora' : '')))),
      botao('recomecar', 'Recomeçar', '.botao--texto', confirmarRecomeco));
  }
  const tela = (id, ...partes) => h('section.tela', { id: 'tela-' + id, 'aria-labelledby': 'titulo' }, ...partes);
  const barra = (...b) => h('.barra', null, ...b);

  // ---------- Estado ----------
  const contaVazia = () => ({ v: {}, erros: 0, fim: '' });
  function rascunho(jogo) {
    const antes = jogo.meses[jogo.meses.length - 1];
    return {
      cardapio: antes ? { ...antes.cardapio } : { celular: 3000, lazer: 12000, roupas: 8000, curso: 9000 },
      forma: null, contas: {}, palpite: null, emergencia: null, ano: null, msgs: {},
    };
  }
  const estadoNovo = () => ({ tela: 'inicio', passo: 'cardapio', jogo: M.novoJogo(), r: rascunho(M.novoJogo()), textos: {} });
  let S = estadoNovo();

  // Aceita só o que reconhece. Qualquer jogo impossível volta null, e a página começa do início.
  function sanear(x) {
    try {
      const jogo = M.lerCodigo(M.gerarCodigo(x.jogo));
      const s = { tela: 'inicio', passo: 'cardapio', jogo, r: rascunho(jogo), textos: {} };
      const o = x.r && typeof x.r === 'object' ? x.r : {};
      const ids = INVEST.map((i) => i.id);
      for (const item of Object.keys(ITENS)) {
        if (o.cardapio && M.CARDAPIO[item].includes(o.cardapio[item])) s.r.cardapio[item] = o.cardapio[item];
      }
      if (M.FORMAS.some((f) => f.id === o.forma)) s.r.forma = o.forma;
      for (const k of ['palpite', 'emergencia', 'ano']) if (ids.includes(o[k])) s.r[k] = o[k];
      for (const k of ['conta1', 'conta2', 'meta', 'aposta']) {
        const c = o.contas && o.contas[k];
        if (!c || typeof c !== 'object') continue;
        const nova = contaVazia();
        for (const campo of ['a', 'b']) if (c.v && typeof c.v[campo] === 'string') nova.v[campo] = c.v[campo].slice(0, 40);
        nova.erros = c.erros === 1 ? 1 : 0;
        if (c.fim === 'certo' || c.fim === 'explicado') nova.fim = c.fim;
        s.r.contas[k] = nova;
      }
      for (const i of [0, 1, 2]) {
        const m = o.msgs && o.msgs[i];
        if (m && ['golpe', 'sem'].includes(m.resp)) s.r.msgs[i] = { resp: m.resp, visto: m.visto === true };
      }
      for (const i of [1, 2, 3, 4]) if (x.textos && typeof x.textos[i] === 'string') s.textos[i] = x.textos[i].slice(0, 600);
      if (['inicio', 'codigo', 'jogo', 'fechado'].includes(x.tela)) s.tela = x.tela;
      if (s.tela === 'fechado' && jogo.meses.length === 0) s.tela = 'inicio';
      if (jogo.mes <= 4) {
        const passos = PASSOS[jogo.mes];
        const alvo = Math.max(0, passos.indexOf(x.passo));
        let i = 0;
        while (i < alvo && feito(passos[i], s)) i++;
        s.passo = passos[i];
      }
      return s;
    } catch (erro) { return null; }
  }

  // O passo já permite seguir?
  function feito(passo, s) {
    const { jogo, r } = s;
    if (passo === 'cardapio') return jogo.mes === 2 ? M.calcularR(r.cardapio) >= 0 : M.previa(jogo, r.cardapio).valido;
    if (passo === 'carta') return jogo.carta !== null;
    if (['conta1', 'conta2', 'meta', 'aposta'].includes(passo)) return Boolean(r.contas[passo] && r.contas[passo].fim);
    if (passo === 'formas') return M.previa(jogo, r.cardapio, r.forma).valido;
    if (passo === 'palpite') return r.palpite !== null;
    if (passo === 'guardar') return r.emergencia !== null && r.ano !== null;
    if (passo.startsWith('msg')) return Boolean(r.msgs[passo[3]] && r.msgs[passo[3]].visto);
    return true;
  }

  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* segue sem guardar */ } };
  function lerSalvo() { try { return sanear(JSON.parse(localStorage.getItem(CHAVE))); } catch (e) { return null; } }

  function ir(telaNova, passo) {
    S.tela = telaNova;
    if (passo) S.passo = passo;
    salvar();
    desenhar(true);
  }
  const passoVizinho = (d) => PASSOS[S.jogo.mes][PASSOS[S.jogo.mes].indexOf(S.passo) + d];
  const avancar = () => { if (feito(S.passo, S)) ir('jogo', passoVizinho(1)); };
  const voltar = () => { const p = passoVizinho(-1); if (p) ir('jogo', p); };
  const botaoVoltar = () => botao('voltar', 'Voltar', '', voltar);

  // ---------- Modal ----------
  function modal(titulo, texto, acoes) {
    const d = $('modal');
    $('modal-titulo').textContent = titulo;
    $('modal-texto').textContent = texto;
    $('modal-acoes').replaceChildren(...acoes.map(([id, rotulo, classe, fn]) =>
      botao(id, rotulo, classe, () => { d.close(); if (fn) fn(); })));
    d.showModal();
  }
  function confirmarRecomeco() {
    const acoes = [['modal-ficar', 'Continuar a simulação', '']];
    if (S.tela === 'jogo') {
      acoes.push(['modal-refazer', 'Refazer só este mês', '', () => {
        S.r = rascunho(S.jogo); delete S.textos[S.jogo.mes]; ir('jogo', 'cardapio');
      }]);
    }
    acoes.push(['modal-apagar', 'Apagar e recomeçar', '.botao--perigo', () => { S = estadoNovo(); ir('inicio'); }]);
    modal('Recomeçar?', 'Se apagarem tudo, as escolhas e os textos dos 4 meses somem deste aparelho.', acoes);
  }

  // ---------- Início e código ----------
  const planta = () => h('div', { desenho: '<svg class="planta" viewBox="0 0 80 84" aria-hidden="true"><use href="#planta"/></svg>' }).firstChild;

  function telaInicio() {
    const jogo = M.novoJogo();
    const t = tela('inicio',
      h('.palco.palco--alto', null, planta(), desenharCofre(jogo.cofre, 'Cofre da Lia')),
      h('.painel', null,
        h('.painel__abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, '4 meses da Lia'),
          h('p', null, 'Lia tem 20 anos e divide um apartamento. Vocês decidem o que ela faz com o dinheiro que sobra.')),
        h('.salario', null, h('h3', null, `Salário de ${curto(SALARIO)} por mês`),
          h('.salario__faixa', { 'aria-hidden': 'true' }, h('span'), h('span')),
          h('.salario__pares', null, h('div', null, h('strong.num', null, curto(FIXOS)), 'contas fixas'),
            h('div', null, h('strong.num', null, curto(SOBRA)), 'vocês decidem'))),
        nota('Contas fixas: aluguel 700, alimentação 450, transporte 180, luz, água e internet 170.'),
        h('p', null, `No cofre já tem ${curto(jogo.cofre)} guardados.`),
        h('div', null,
          h('.inicio__links', null, botao('abrir-codigo', 'Continuar com código', '.botao--texto', () => ir('codigo')),
            // Dentro da trilha, a página da escola já existe fora daqui.
            h('a.botao.botao--texto', { href: '#professor', id: 'link-professor' }, 'Para o professor'),
            window.name === 'sistema' ? null : h('a.botao.botao--texto', { href: '#escola', id: 'link-escola' }, 'Para a escola')),
          nota('Pessoa e valores fictícios.'))),
      barra(botao('comecar', 'Começar', '.botao--principal', () => { S = estadoNovo(); ir('jogo', 'cardapio'); })));
    t.classList.add('tela--inicio');
    return t;
  }

  // Aceita o código colado com "Código do grupo:", aspas ou ponto final.
  const limparCodigo = (texto) => texto.normalize('NFC').replace(/c[oó]digo(\s+do\s+grupo)?/i, '').replace(/[^a-z0-9]/gi, '');

  function telaCodigo() {
    const erro = regiao('codigo-erro', true);
    const campo = h('input', { id: 'codigo', type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false',
      maxlength: '80', 'aria-describedby': 'codigo-erro', on: { keydown: (e) => { if (e.key === 'Enter') entrar(); } } });
    function entrar() {
      try {
        const jogo = M.lerCodigo(limparCodigo(campo.value));
        S = { ...estadoNovo(), jogo, r: rascunho(jogo) };
        ir('jogo', 'cardapio');
      } catch (e) {
        campo.setAttribute('aria-invalid', 'true');
        dizer(erro, aviso('errado', 'Não reconhecemos este código. Confiram os 7 caracteres e tentem de novo.'));
        campo.focus();
      }
    }
    return tela('codigo', h('.palco.palco--alto', null, planta(), desenharCofre(0, 'Cofre da Lia')),
      h('.painel', null, abre('Continuar com código', 'Digitem o código que o grupo copiou no fim da última aula.'),
        h('.conta', null, h('label', { for: 'codigo' }, 'Código do grupo'), h('.conta__campo.conta__campo--texto', null, campo), erro),
        nota('Tanto faz usar letra maiúscula ou minúscula, com ou sem hífen.')),
      barra(botao('voltar', 'Voltar', '', () => ir('inicio')), botao('entrar-codigo', 'Continuar', '.botao--principal', entrar)));
  }

  // ---------- Cardápio ----------
  function telaCardapio(mes) {
    const { jogo, r } = S;
    // Repete o alerta do cofre só quando o cofre não está fixo na tela.
    const repetido = h('.so-solta', { 'aria-hidden': 'true' });
    const p = palco(jogo.cofre, '', '', '');
    const ok = botao('fechar-escolhas', 'Fechar escolhas', '.botao--principal', avancar);
    function atualizar() {
      const c = M.previa(jogo, r.cardapio); // no mês 2 ainda não há pagamento escolhido
      ok.disabled = !feito('cardapio', S);
      // Mês 1: o nível do desenho reage, mas o número fica escondido, porque é a conta que o grupo vai fazer.
      if (mes === 1) p.mudar(c.cofreFinal, 'Cofre no fim do mês', 'R$ ?', `Começou com ${curto(jogo.cofre)}`);
      else if (mes === 2) p.mudar(c.cofreFinal, 'Cofre com a sobra do mês', real(c.cofreFinal), 'Sobram ' + real(c.R));
      else p.mudar(c.cofreFinal, 'Cofre no fim do mês', real(c.cofreFinal), `Sobram ${curto(c.R)}` + (c.pagamento ? ` e a parcela leva ${curto(c.pagamento)}` : ''));
      const texto = c.R < 0 ? `Passou ${curto(-c.R)} do que sobra. Troquem uma escolha.`
        : mes > 2 && c.cofreFinal < 0 ? `Faltam ${curto(-c.cofreFinal)} para a parcela. Cortem gastos deste mês: sempre há uma saída.` : '';
      if (texto) p.alertar(c.R < 0 ? jogo.cofre : 0, texto);
      dizer(repetido, ...(texto ? [aviso('errado', texto)] : []));
    }
    const grupos = Object.entries(ITENS).map(([item, [nome, rotulos]]) =>
      h('fieldset.grupo', null, h('legend', null, nome), h('.grupo__linha', null, M.CARDAPIO[item].map((valor, i) =>
        h('label.opcao', null,
          h('input', { type: 'radio', name: item, value: String(valor), checked: r.cardapio[item] === valor,
            on: { change: () => {
              r.cardapio[item] = valor;
              delete r.contas.conta1; // a conta do mês 1 depende destas escolhas
              atualizar(); salvar();
            } } }),
          h('span.opcao__corpo', null, h('b', null, curto(valor)), h('span', null, rotulos[i])))))));
    atualizar();
    const parcelas = jogo.forma && M.FORMAS.find((f) => f.id === jogo.forma).parcelas;
    return tela('cardapio', topo(mes), p,
      h('.painel', null, abre(`Como usar os ${curto(SOBRA)}?`, 'Escolham uma opção em cada linha. O que sobrar vai para o cofre.'),
        parcelas && parcelas[mes - 2] > 0 && aviso('nota', `Este mês tem ${real(parcelas[mes - 2])} do imprevisto para pagar.` +
          (mes === 3 ? ` No mês 4 serão ${real(parcelas[2])}.` : '')),
        h('.cardapio', null, grupos), repetido, nota('Valores fictícios. O cofre do desenho enche com R$ 2.000.')),
      barra(ok));
  }

  // ---------- Aprender ----------
  // Exemplos resolvidos: texto fixo, de propósito com números diferentes dos da atividade.
  // barras: [rótulo, valor escrito, [[largura em %, cor], ...]]; 100% é o maior valor do exemplo.
  const LICOES = {
    1: { titulo: 'O que é orçamento?', frases: 'Orçamento é decidir antes para onde o dinheiro vai. Primeiro saem as contas que não mudam; o que sobra é escolha.',
      exemplo: 'Uma pessoa ganha R$ 1.200 e tem R$ 900 de contas fixas. Sobram R$ 300. Se gastar R$ 180, guarda R$ 120.',
      barras: [['Ganha', 'R$ 1.200', [[100, 'azul']]], ['Contas fixas', 'R$ 900', [[75, 'fixo']]], ['Gasta', 'R$ 180', [[75, 'vazio'], [15, 'extra']]], ['Guarda', 'R$ 120', [[90, 'vazio'], [10, 'moeda']]]] },
    2: { titulo: 'O que são juros sobre juros?', frases: 'Quem não paga tudo deve o resto mais juros. No mês seguinte, os juros são cobrados sobre o valor que já cresceu.',
      exemplo: 'Uma dívida de R$ 200 a 10% ao mês, sem pagar nada, vira R$ 220 depois de 1 mês e R$ 242 depois de 2. Não são R$ 240, porque os 10% do segundo mês são sobre 220.',
      barras: [['Começo', 'R$ 200', [[82.64, 'azul']]], ['1 mês', 'R$ 220', [[82.64, 'azul'], [8.27, 'extra']]], ['2 meses', 'R$ 242', [[82.64, 'azul'], [17.36, 'extra']]]] },
    3: { titulo: 'Para que serve a reserva?', frases: 'Reserva é dinheiro para imprevisto, então precisa estar fácil de sacar. Uma meta comum é juntar alguns meses das contas essenciais.',
      exemplo: 'Com contas de R$ 800 por mês, a meta de 3 meses é R$ 2.400. Guardando R$ 200 por mês, do zero, leva 12 meses.',
      barras: [['1 mês', 'R$ 200', [[8.33, 'moeda']]], ['6 meses', 'R$ 1.200', [[50, 'moeda']]], ['12 meses', 'R$ 2.400', [[100, 'moeda']]]] },
    4: { titulo: 'O que é perda esperada?', frases: 'Em média, a aposta devolve menos do que recebe. Quem aposta de novo o que voltou perde um pouco mais a cada rodada.',
      exemplo: 'Neste exemplo fictício, voltam R$ 80 de cada R$ 100. Restam R$ 80 depois de 1 rodada e R$ 64 depois de 2, porque 80% de 80 são 64.',
      barras: [['Começo', 'R$ 100', [[100, 'azul']]], ['1 rodada', 'R$ 80', [[80, 'azul']]], ['2 rodadas', 'R$ 64', [[64, 'azul']]]] },
  };
  const APRENDERAM = {
    1: 'separar o que é fixo do que é escolha.',
    2: 'comparar o custo total, não só a parcela.',
    3: 'calcular uma reserva e escolher pelo objetivo.',
    4: 'reconhecer golpe e calcular a perda esperada.',
  };
  const hojeAprenderam = (mes) => h('p.aprenderam', null, h('b', null, 'Hoje vocês aprenderam: '), APRENDERAM[mes]);

  function telaAprender(mes) {
    const l = LICOES[mes];
    const c = M.previa(S.jogo, S.r.cardapio);
    // No mês 1 o cofre final ainda é a conta que o grupo vai fazer.
    const p = mes === 1 ? palco(S.jogo.cofre, 'Cofre no começo', real(S.jogo.cofre))
      : palco(c.cofreFinal, mes === 2 ? 'Dá para usar' : 'Cofre no fim do mês', real(c.cofreFinal));
    return tela('aprender', topo(mes), p,
      h('.painel', null, abre(l.titulo, l.frases),
        h('.exemplo', null, h('h3', null, 'Um exemplo'), h('p', null, l.exemplo),
          h('.exemplo__barras', { 'aria-hidden': 'true' }, l.barras.map(([rotulo, valor, partes]) =>
            h('.exemplo__linha', null, h('span', null, rotulo), h('b.num', null, valor),
              h('.exemplo__barra', null, partes.map(([w, cor]) => h('i.cor-' + cor, { style: `width:${w}%` }))))))),
        nota('Exemplo com valores fictícios, diferentes dos da Lia.')),
      barra(botaoVoltar(), botao('praticar', 'Entendi, vamos praticar', '.botao--principal', avancar)));
  }

  // ---------- Conta digitada ----------
  // campos: [{id, rotulo, prefixo, esperado(centavos)}]; passos: nós mostrados depois de dois erros.
  function telaConta(id, mes, o) {
    const c = S.r.contas[id] || (S.r.contas[id] = contaVazia());
    const saida = regiao('conta-resultado');
    const principal = botao('conferir', 'Conferir conta', '.botao--principal', () => (c.fim ? avancar() : conferir()));
    const linhas = o.campos.map((f) => {
      const input = h('input', { id: 'conta-' + f.id, type: 'text', inputmode: 'decimal', autocomplete: 'off', maxlength: '40',
        'aria-describedby': 'conta-resultado', value: c.v[f.id] || '',
        on: {
          input: () => { c.v[f.id] = input.value; marcar(caixa, ''); salvar(); },
          keydown: (e) => { if (e.key === 'Enter' && !c.fim) conferir(); },
        } });
      input.value = c.v[f.id] || '';
      const caixa = h('.conta', null, h('label', { for: input.id }, f.rotulo),
        h('.conta__campo', null, f.prefixo && h('span', null, f.prefixo), input, f.sufixo && h('span', null, f.sufixo),
          h('span', { desenho: svg('0 0 24 24', '<path d="M4 12l5.5 6L20 6"/>', 'class="conta__sinal conta__sinal--certo"') +
            svg('0 0 24 24', '<path d="M6 6l12 12M18 6L6 18"/>', 'class="conta__sinal conta__sinal--errado"') })));
      return { f, input, caixa };
    });
    function marcar(caixa, tipo) {
      caixa.classList.toggle('conta--certo', tipo === 'certo');
      caixa.classList.toggle('conta--errado', tipo === 'errado');
      const i = caixa.querySelector('input');
      if (tipo === 'errado') i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    }
    const passoAPasso = () => [h('h3', null, 'A conta passo a passo'), h('ol.passo-a-passo', null, o.passos().map((p) => h('li', null, p)))];
    function encerrar() {
      principal.textContent = 'Continuar';
      linhas.forEach(({ f, input, caixa }) => {
        input.readOnly = true;
        marcar(caixa, M.conferir(input.value, f.esperado) ? 'certo' : 'errado');
      });
      const depois = o.depois ? o.depois() : [];
      if (c.fim === 'certo') dizer(saida, h('.pilha', null, aviso('certo', h('b', null, 'Conta certa. '), o.certo), depois));
      else dizer(saida, h('.pilha', null, aviso('nota', 'Vejam onde a conta de vocês ficou diferente e sigam em frente.'), passoAPasso(), depois));
    }
    function conferir() {
      const respostas = linhas.map((l) => M.conferir(l.input.value, l.f.esperado));
      const vazio = respostas.indexOf(null);
      if (vazio >= 0) {
        dizer(saida, aviso('nota', 'Digitem só o número, com no máximo duas casas depois da vírgula. Isto não conta como erro.'));
        linhas[vazio].input.focus();
        return;
      }
      linhas.forEach((l, i) => marcar(l.caixa, respostas[i] ? 'certo' : 'errado'));
      if (respostas.every(Boolean)) c.fim = 'certo';
      else if (++c.erros >= 2) c.fim = 'explicado';
      if (c.fim) encerrar();
      else {
        dizer(saida, aviso('errado', h('b', null, 'Ainda não. '), o.dica, ' Se errarem de novo, a conta aparece passo a passo.'));
        linhas[respostas.indexOf(false)].input.focus();
      }
      salvar();
      saida.scrollIntoView({ block: 'nearest' });
    }
    if (c.fim) encerrar();
    return tela(id, topo(mes), o.palco,
      h('.painel', null, abre(o.titulo, o.texto), o.corpo, linhas.map((l) => l.caixa), saida,
        h('div', null, botao('rever', 'Rever a explicação', '.botao--texto', () => ir('jogo', 'aprender'))), nota(o.nota || 'Valores fictícios.')),
      barra(botaoVoltar(), principal));
  }

  const linhaExtrato = (nome, valor) => h('div', null, h('dt', null, nome), h('dd.num', null, valor));

  function telaConta1() {
    const { jogo, r } = S;
    const c = M.previa(jogo, r.cardapio);
    const gastos = Object.keys(ITENS).map((i) => r.cardapio[i]);
    return telaConta('conta1', 1, {
      palco: palco(jogo.cofre, 'Cofre no começo', real(jogo.cofre)),
      titulo: 'Quanto fica no cofre?', texto: 'Façam a conta no caderno e digitem o resultado.',
      corpo: h('dl.extrato', null, linhaExtrato('Tinha no cofre', real(jogo.cofre)), linhaExtrato('Sobra depois das contas fixas', real(SOBRA)),
        Object.keys(ITENS).map((i) => linhaExtrato(ITENS[i][0], real(r.cardapio[i]))), h('div', null, h('dt', null, 'Cofre no fim do mês 1'), h('dd', null, '?'))),
      campos: [{ id: 'a', rotulo: 'Cofre no fim do mês 1', prefixo: 'R$', esperado: c.cofreFinal }],
      dica: `Tirem os quatro gastos dos ${curto(SOBRA)} e depois somem o que já estava no cofre.`,
      certo: `O cofre termina o mês com ${real(c.cofreFinal)}.`,
      passos: () => [`Tirar os gastos: ${seco(SOBRA)} − ${gastos.map(seco).join(' − ')} = ${seco(c.R)}`,
        `Somar ao cofre: ${seco(c.antes)} + ${seco(c.R)} = ${seco(c.cofreFinal)}`],
    });
  }

  function telaConta2() {
    const f = ROTATIVO;
    const [p1, p2, p3] = f.parcelas.map(seco);
    const j = PASSOS_ROTATIVO;
    const c = M.previa(S.jogo, S.r.cardapio);
    return telaConta('conta2', 2, {
      palco: palco(c.cofreFinal, 'Dá para usar', real(c.cofreFinal), 'Imprevisto de ' + curto(IMPREVISTO)),
      titulo: 'Quanto custa o rotativo?', texto: 'No rotativo do cartão, a Lia paga uma parte e o resto cresce com juros.',
      corpo: h('ol.passo-a-passo.pilha', null,
        h('li', null, `Mês 2: paga R$ ${p1} dos ${curto(IMPREVISTO)}. O que falta cresce 12%.`),
        h('li', null, `Mês 3: paga mais R$ ${p2}. O que falta cresce 12% de novo.`),
        h('li', null, 'Mês 4: paga tudo o que falta.')),
      campos: [{ id: 'a', rotulo: 'Somando os três pagamentos, quanto ela paga?', prefixo: 'R$', esperado: f.total }],
      dica: 'Para somar 12%, multipliquem por 1,12. Os juros entram duas vezes, sempre sobre o que falta.',
      certo: `São ${real(f.total)} no total, ${real(f.extra)} a mais que o preço.`,
      passos: () => [`${seco(IMPREVISTO)} − ${p1} = ${seco(j.falta1)}`, `${seco(j.falta1)} × 1,12 = ${seco(j.comJuros1)}`,
        `${seco(j.comJuros1)} − ${p2} = ${seco(j.falta2)}`, `${seco(j.falta2)} × 1,12 = ${p3}`, `${p1} + ${p2} + ${p3} = ${seco(f.total)}`],
      nota: 'Modelo simplificado, com valores fictícios. O cartão real tem regras e taxas próprias.',
    });
  }

  function telaMeta() {
    const m = M.metaReserva(RESERVA.guarda, RESERVA.jaTem);
    const c = M.previa(S.jogo, S.r.cardapio);
    return telaConta('meta', 3, {
      palco: palco(c.cofreFinal, 'Cofre no fim do mês', real(c.cofreFinal)),
      titulo: 'Qual é a meta da reserva?', texto: `A reserva de emergência deve pagar ${RESERVA.meses} meses das contas fixas, que são ${curto(FIXOS)} por mês.`,
      corpo: h('p', null, `Neste exercício, a Lia já tem ${curto(RESERVA.jaTem)} (não é o cofre de vocês) e guarda ${curto(RESERVA.guarda)} por mês.`),
      campos: [{ id: 'a', rotulo: 'Meta da reserva', prefixo: 'R$', esperado: m.meta },
        { id: 'b', rotulo: 'Meses para chegar lá', sufixo: 'meses', esperado: m.meses * 100 }],
      dica: 'A meta são 3 vezes as contas fixas. Para os meses, descontem o que ela já tem antes de dividir.',
      certo: `A meta é ${real(m.meta)}, e ela chega lá em ${m.meses} meses.`,
      passos: () => [`Meta: ${RESERVA.meses} × ${seco(FIXOS)} = ${seco(m.meta)}`, `Falta guardar: ${seco(m.meta)} − ${seco(RESERVA.jaTem)} = ${seco(RESERVA.falta)}`,
        `Meses: ${seco(RESERVA.falta)} ÷ ${seco(RESERVA.guarda)} = ${m.meses}`],
    });
  }

  function telaAposta() {
    const q = (n) => M.aposta(10000, n);
    const s = (n) => real(q(n)).slice(3);
    const c = M.previa(S.jogo, S.r.cardapio);
    return telaConta('aposta', 4, {
      palco: palco(c.cofreFinal, 'Cofre no fim do mês', real(c.cofreFinal)),
      titulo: 'Quanto resta da aposta?', texto: 'Aqui ninguém aposta, só calcula. De cada R$ 100 apostados, voltam em média R$ 90.',
      corpo: h('p', null, 'Uma pessoa começa com R$ 100 e aposta de novo tudo o que volta, por 3 rodadas.'),
      campos: [{ id: 'a', rotulo: 'Quanto resta, em média, depois de 3 rodadas?', prefixo: 'R$', esperado: q(3) }],
      dica: 'Em cada rodada voltam 90% do que foi apostado naquela rodada, e não dos R$ 100 do começo.',
      certo: `Restam ${real(q(3))} em média.`,
      passos: () => [`1ª rodada: 100 × 0,90 = ${s(1)}`, `2ª rodada: ${s(1)} × 0,90 = ${s(2)}`, `3ª rodada: ${s(2)} × 0,90 = ${s(3)}`],
      depois: () => [h('h3', null, 'Se continuar apostando'), h('dl.extrato', null, [0, 1, 2, 3, 5, 10].map((n) =>
        linhaExtrato(n === 0 ? 'Começo' : n === 1 ? '1 rodada' : n + ' rodadas', real(q(n))))),
      h('p', null, 'É uma média: numa rodada alguém pode ganhar, mas quanto mais se aposta, mais a média pesa. Aposta não é investimento nem renda.')],
    });
  }

  // ---------- Mês 2: carta e formas ----------
  function cartao(id) {
    const carta = id && M.CARTAS.find((x) => x.id === id);
    if (!carta) return h('.carta', null, h('span.carta__verso', { 'aria-hidden': 'true' }, '?'), h('p.carta__fato', null, 'O que vem este mês?'));
    return h('.carta', { id: 'carta', 'data-carta': String(id), desenho: svg('0 0 78 96', DESENHOS[id - 1]) },
      h('div', null, h('p.carta__fato', null, carta.texto), h('p.carta__valor.num', null, real(carta.valor))));
  }
  function palcoCarta(centavos, rotulo) {
    const cofre = desenharCofre(centavos, 'Cofre da Lia');
    const r = h('p.saldo__rotulo', null, rotulo), v = h('p.saldo__valor', { id: 'saldo' }, real(centavos));
    const el = h('.palco.palco--alto.palco--carta', null, cartao(S.jogo.carta),
      h('.palco__linha', null, cofre, h('.saldo', { 'aria-live': 'polite' }, r, v)));
    el.mudar = (c, t) => { nivel(cofre, c); r.textContent = t; v.textContent = real(c); };
    return el;
  }

  function telaCarta() {
    const c = M.previa(S.jogo, S.r.cardapio);
    const saiu = S.jogo.carta !== null;
    return tela('carta', topo(2), palcoCarta(c.cofreFinal, 'Dá para usar'),
      h('.painel', null, saiu
        ? abre('Veio um imprevisto', `A Lia precisa resolver isso agora e gastar ${curto(IMPREVISTO)}.`, 'Antes de escolher como pagar, vocês vão descobrir quanto custa deixar para depois.')
        : abre('Hora do imprevisto', 'Sorteiem uma carta. Ela mostra algo que a Lia não tinha planejado.', 'A carta sorteada vale até o fim da simulação.'),
      nota('Situação e valores fictícios.')),
      barra(botaoVoltar(), saiu ? botao('seguir', 'Calcular o rotativo', '.botao--principal', avancar)
        : botao('sortear', 'Sortear carta', '.botao--principal', () => { S.jogo = M.sortearCarta(S.jogo); ir('jogo', 'carta'); })));
  }

  function telaFormas() {
    const { jogo, r } = S;
    const opcoes = M.opcoesPagamento(jogo, r.cardapio);
    if (r.forma && !opcoes.find((o) => o.id === r.forma).disponivel) r.forma = null;
    const antes = M.previa(jogo, r.cardapio).cofreFinal;
    const p = palcoCarta(antes, 'Dá para usar');
    const saida = regiao('formas-aviso', true);
    const maior = Math.max(...opcoes.map((o) => o.total));
    const pct = (x) => ((x / maior) * 100).toFixed(2) + '%';
    const textoParcelas = {
      avista: `${curto(IMPREVISTO)} agora`, parcelado: `3 vezes de ${curto(opcoes[1].parcelas[0])}`,
      rotativo: opcoes[2].parcelas.map(seco).join(', depois '),
    };
    const atualizar = () => { if (r.forma) p.mudar(M.previa(jogo, r.cardapio, r.forma).cofreFinal, 'Fica no cofre'); };
    const itens = opcoes.map((o) => h('label.forma', null,
      h('input', { type: 'radio', name: 'forma', value: o.id, checked: r.forma === o.id, disabled: !o.disponivel,
        on: { change: () => { r.forma = o.id; dizer(saida); atualizar(); salvar(); } } }),
      h('span.forma__corpo', null,
        h('span.forma__topo', null, h('b', null, o.nome), h('b.num', null, real(o.total))),
        h('span.forma__barra', { 'aria-hidden': 'true', style: `--base:${pct(o.total - o.extra)};--extra-p:${pct(o.extra)}` }, h('i'), o.extra > 0 && h('i')),
        h('span.forma__pe', null, h('span', null, textoParcelas[o.id]), o.extra > 0 ? h('strong', null, '+ ' + real(o.extra)) : h('span', null, 'Nada a mais')),
        !o.disponivel && h('span', null, 'Não dá agora. ' + o.motivo))));
    atualizar();
    function pagar() {
      if (!r.forma) { dizer(saida, aviso('nota', 'Escolham uma das formas de pagar.')); saida.scrollIntoView({ block: 'nearest' }); return; }
      if (r.forma !== 'rotativo') { avancar(); return; }
      modal('Pagar no rotativo?', `O mês 4 vai cobrar ${real(opcoes[2].parcelas[2])} de uma vez. Se a Lia guardar pouco no mês 3, o mês 4 fica apertado e vocês terão de cortar gastos.`,
        [['modal-outra', 'Escolher outra forma', ''], ['modal-rotativo', 'Pagar no rotativo', '.botao--principal', avancar]]);
    }
    return tela('formas', topo(2), p,
      h('.painel', null, abre('Como a Lia paga?', 'Comparem o total de cada forma e escolham uma.'),
        h('p.legenda', null, h('span', null, 'Imprevisto'), h('span.legenda--extra', null, 'Custo a mais')),
        h('.formas', { role: 'radiogroup', 'aria-label': 'Formas de pagar' }, itens), saida,
        h('div', null, botao('mudar-gastos', 'Mudar os gastos deste mês', '.botao--texto', () => ir('jogo', 'cardapio'))),
        nota('Modelo simplificado, com valores fictícios. O cartão real tem regras e taxas próprias.')),
      barra(botaoVoltar(), botao('pagar', 'Pagar assim', '.botao--principal', pagar)));
  }

  // ---------- Mês 3: onde guardar ----------
  const palcoMes = () => {
    const c = M.previa(S.jogo, S.r.cardapio, S.r.forma);
    return palco(c.cofreFinal, 'Cofre no fim do mês', real(c.cofreFinal));
  };
  const nomeInvest = (id) => INVEST.find((i) => i.id === id).nome;

  function telaPalpite() {
    const r = S.r;
    const saida = regiao('palpite-aviso', true);
    return tela('palpite', topo(3), palcoMes(),
      h('.painel', null, abre('Onde guardar a reserva?', 'Deem um palpite: qual destas opções serve melhor para uma emergência?'),
        h('.formas', { role: 'radiogroup', 'aria-label': 'Palpite do grupo' }, INVEST.map((i) => h('label.forma', null,
          h('input', { type: 'radio', name: 'palpite', value: i.id, checked: r.palpite === i.id, on: { change: () => { r.palpite = i.id; dizer(saida); salvar(); } } }),
          h('span.forma__corpo', null, h('span.forma__topo', null, h('b', null, i.nome)),
            h('span', null, i.final === null ? `Oscila, sem garantia. Exemplo: de ${curto(i.min)} a ${curto(i.max)}.` : i.regra))))),
        saida, nota('Opções inventadas para esta aula. Não são produtos reais.')),
      barra(botaoVoltar(), botao('ver-comparacao', 'Ver a comparação', '.botao--principal', () => {
        if (r.palpite) avancar();
        else { dizer(saida, aviso('nota', 'Escolham um palpite antes. Não vale nota.')); saida.scrollIntoView({ block: 'nearest' }); }
      })));
  }

  function telaComparar() {
    const topoEscala = Math.max(...INVEST.map((i) => i.max));
    const inicial = INVEST[0].final; // "Em casa" não rende: é o valor que entrou
    const pct = (x) => ((x / topoEscala) * 100).toFixed(2) + '%';
    return tela('comparar', topo(3), palcoMes(),
      h('.painel', null, abre('R$ 1.000 depois de 12 meses', 'Cada opção começa com R$ 1.000. Vejam com quanto termina e quais são as regras.'),
        h('p.legenda', null, h('span', null, 'Dinheiro guardado'), h('span.legenda--ganho', null, 'Rendeu'), h('span.legenda--varia', null, 'Pode variar')),
        h('ul.formas', { id: 'comparacao' }, INVEST.map((i) => {
          const oscila = i.final === null;
          return h('li.forma.opcao--fixa', null, h('.forma__corpo', null,
            h('.forma__topo', null, h('b', null, i.nome), h('b.num', null, oscila ? `${curto(i.min)} a ${curto(i.max).slice(3)}` : real(i.final))),
            h('.forma__barra', { 'aria-hidden': 'true', style: `--base:${pct(oscila ? i.min : inicial)};--extra-p:${pct(oscila ? i.max - i.min : i.final - inicial)}` },
              h('i'), i.max > inicial && h('i' + (oscila ? '.varia' : '.ganho'))),
            oscila && h('.forma__pe', null, h('span', null, 'Valor mínimo do exemplo'), h('span', null, 'Pode variar')),
            h('span', null, i.regra)));
        })),
        h('p', null, 'Não existe uma opção melhor para tudo. Depende de quando a Lia vai precisar do dinheiro.'),
        nota('Taxas, imposto e nomes inventados para esta aula. Não são produtos reais.')),
      barra(botaoVoltar(), botao('escolher-onde', 'Escolher', '.botao--principal', avancar)));
  }

  const PENSE_EMERGENCIA = {
    casa: 'Dá para usar na hora, mas não rende nada. E se alguém pegar o dinheiro?',
    azul: 'Dá para sacar quando precisar, e o valor não cai.',
    verde: 'Dá para sacar quando precisar, e o valor não cai.',
    laranja: 'O dinheiro fica preso por 12 meses. E se o imprevisto vier antes?',
    roxo: 'No dia da emergência, o valor pode estar menor que o guardado.',
  };
  const PENSE_ANO = {
    casa: 'Continua com o mesmo valor. Será que os preços também?',
    azul: 'Rende menos que outras, mas o dinheiro fica livre se os planos mudarem.',
    verde: 'Rende e deixa sacar antes, se os planos mudarem.',
    laranja: 'Rende mais entre as que não oscilam, mas não dá para mudar de ideia no meio.',
    roxo: 'Pode terminar acima ou abaixo do que entrou. O grupo aceita esse risco?',
  };
  function telaGuardar() {
    const r = S.r;
    const saida = regiao('guardar-aviso', true);
    const grupo = (chave, titulo, pense) => {
      const comentario = regiao(chave + '-comentario');
      const mostrar = () => { if (r[chave]) dizer(comentario, aviso('nota', pense[r[chave]])); };
      mostrar();
      return h('.pilha', null, h('fieldset.grupo', null, h('legend', null, titulo), h('.grupo__linha', null, INVEST.map((i) =>
        h('label.opcao', null, h('input', { type: 'radio', name: chave, value: i.id, checked: r[chave] === i.id,
          on: { change: () => { r[chave] = i.id; dizer(saida); mostrar(); salvar(); } } }),
        h('span.opcao__corpo', null, h('b', null, i.nome), h('span', null, CURTO[i.id])))))), comentario);
    };
    return tela('guardar', topo(3), palcoMes(),
      h('.painel', null, abre('Onde a Lia guarda?', `O palpite de vocês para emergência foi: ${nomeInvest(r.palpite)}. Podem manter ou mudar.`),
        grupo('emergencia', 'Para uma emergência', PENSE_EMERGENCIA), grupo('ano', 'Para usar daqui a 1 ano', PENSE_ANO),
        saida, nota('Opções inventadas para esta aula. Não são produtos reais.')),
      barra(botaoVoltar(), botao('guardar-ok', 'Continuar', '.botao--principal', () => {
        if (feito('guardar', S)) avancar();
        else { dizer(saida, aviso('nota', 'Falta escolher uma opção em cada grupo.')); saida.scrollIntoView({ block: 'nearest' }); }
      })));
  }

  // ---------- Mês 4: mensagens ----------
  function telaMensagem(i) {
    const m = MENSAGENS[i];
    const guardado = S.r.msgs[i] || {};
    let resp = guardado.resp || null;
    const saida = regiao('msg-resultado');
    const principal = botao('msg-conferir', 'Conferir resposta', '.botao--principal', () => {
      if (feito('msg' + i, S)) { avancar(); return; }
      if (!resp) { dizer(saida, aviso('nota', 'Escolham uma das duas respostas.')); return; }
      S.r.msgs[i] = { resp, visto: true };
      mostrar(); salvar(); saida.scrollIntoView({ block: 'nearest' });
    });
    const radios = [['golpe', 'É golpe'], ['sem', 'Sem sinal claro']].map(([v, texto]) =>
      h('label.opcao.opcao--msg', null, h('input', { type: 'radio', name: 'msg', value: v, checked: resp === v, on: { change: () => {
        resp = v; S.r.msgs[i] = { resp, visto: false }; dizer(saida); salvar();
      } } }), h('span.opcao__corpo', null, h('b', null, texto))));
    function mostrar() {
      const acertou = (resp === 'golpe') === m.golpe;
      radios.forEach((l) => { l.firstChild.disabled = true; });
      principal.textContent = i < 2 ? 'Próxima mensagem' : 'Continuar';
      dizer(saida, h('.pilha', null, aviso(acertou ? 'certo' : 'errado', h('b', null, acertou ? 'Certo. ' : 'Não foi dessa vez. '), m.motivo),
        i === 2 && h('p', null, h('b', null, 'Na dúvida: '), 'pare, confira no canal oficial e fale com alguém de confiança.')));
    }
    if (guardado.visto) mostrar();
    return tela('msg' + i, topo(4), palcoMes(),
      h('.painel', null, abre('Isso parece golpe?', `Mensagem ${i + 1} de 3 que a Lia recebeu.`),
        h('figure.celular', null, h('figcaption.celular__de', null, h('span', null, m.de), h('span', null, 'Fictícia')), h('p.celular__balao', null, m.texto)),
        h('fieldset.grupo', null, h('legend', null, 'O grupo acha que:'), h('.grupo__linha', null, radios)), saida),
      barra(botaoVoltar(), principal));
  }

  // ---------- Justificativa e fechamento ----------
  const JUSTIFICAR = {
    1: ['Por que essas escolhas?', 'Expliquem com um número da conta e um motivo.', 'Escolhemos assim porque…'],
    2: ['Por que pagar assim?', 'Expliquem com um número da conta e um motivo.', 'Escolhemos essa forma porque…'],
    3: ['Por que guardar aí?', 'Expliquem a opção de emergência com um número e um motivo.', 'Para emergência, escolhemos…'],
    4: ['O que vocês mudariam?', 'Olhem para o mês 1. Sabendo de tudo o que veio depois, o que fariam diferente?', 'No mês 1, nós…'],
  };
  const resumoCardapio = (c) => Object.keys(ITENS).map((i) => `${ITENS[i][0].toLowerCase()} ${curto(c[i])}`).join(', ');

  function telaPorque(mes) {
    const [titulo, texto, exemplo] = JUSTIFICAR[mes];
    const saida = regiao('porque-aviso', true);
    const campo = h('textarea.escrita', { id: 'porque', maxlength: '600', rows: '4', placeholder: exemplo, 'aria-describedby': 'porque-ajuda porque-aviso',
      on: { input: () => { S.textos[mes] = campo.value; dizer(saida); salvar(); } } });
    campo.value = S.textos[mes] || '';
    const obrigatorio = mes <= 3;
    function fechar() {
      const escrito = campo.value;
      const temNumero = /\d/.test(escrito);
      const temLetras = (escrito.match(/\p{L}/gu) || []).length >= 15;
      if (obrigatorio && !(temNumero && temLetras)) {
        dizer(saida, aviso('nota', h('b', null, 'Falta pouco. '), !temNumero && !temLetras ? 'Escrevam uma frase com um número da conta e o motivo do grupo.'
          : !temNumero ? 'Coloquem um número da conta para apoiar o motivo.' : 'Contem um pouco mais do motivo, com pelo menos 15 letras.'));
        campo.focus();
        saida.scrollIntoView({ block: 'nearest' });
        return;
      }
      try {
        S.jogo = M.fecharMes(S.jogo, { cardapio: S.r.cardapio, forma: S.r.forma });
      } catch (e) { dizer(saida, aviso('errado', e.message)); return; }
      S.r = rascunho(S.jogo);
      S.passo = 'cardapio';
      ir('fechado');
    }
    const escolhas = mes === 4 ? S.jogo.meses[0].cardapio : S.r.cardapio;
    return tela('porque', topo(mes), palcoMes(),
      h('.painel', null, abre(titulo, texto),
        h('p', null, h('b', null, mes === 1 || mes === 4 ? 'Mês 1: ' : mes === 2 ? 'Forma escolhida: ' : 'Para emergência: '),
          mes === 2 ? M.FORMAS.find((f) => f.id === S.r.forma).nome : mes === 3 ? nomeInvest(S.r.emergencia) : resumoCardapio(escolhas)),
        h('.conta', null, h('label', { for: 'porque' }, 'Resposta do grupo'), campo,
          h('p.nota', { id: 'porque-ajuda' }, 'Não escrevam o nome de ninguém.' + (obrigatorio ? '' : ' Se preferirem, respondam no caderno.'))), saida),
      barra(botaoVoltar(), botao('fechar-mes', `Fechar o mês ${mes}`, '.botao--principal', fechar)));
  }

  // ---------- Mês fechado e resumo final ----------
  function linhaDosMeses(meses) {
    return h('ol.meses', null, [0, 1, 2, 3].map((i) => {
      const m = meses[i];
      return h('li' + (m ? '' : '.falta'), null, desenharCofre(m ? m.cofreFinal : 0), h('span.meses__chao'), h('b', null, `Mês ${i + 1}`),
        h('span.num', null, m ? curto(m.cofreFinal).replace(/,\d+$/, '') : 'Falta'));
    }));
  }
  function caixaCodigo(rotulo) {
    const texto = h('strong.codigo__texto', { id: 'codigo-grupo', tabindex: '0' }, M.gerarCodigo(S.jogo));
    const saida = regiao('copiar-resultado');
    async function copiar() {
      try {
        await navigator.clipboard.writeText(texto.textContent);
        dizer(saida, aviso('certo', 'Código copiado. Anotem também no caderno.'));
      } catch (e) {
        try { getSelection().selectAllChildren(texto); } catch (e2) { /* a cópia manual continua possível */ }
        dizer(saida, aviso('nota', 'Este aparelho não deixou copiar. O código está selecionado: copiem à mão ou anotem no caderno.'));
      }
      saida.scrollIntoView({ block: 'nearest' });
    }
    return { copiar, el: h('.pilha', null, h('.codigo', null, h('span', null, rotulo), texto), saida) };
  }
  const escrito = (mes) => S.textos[mes] && S.textos[mes].trim() && h('.pilha', null, h('h3', null, `O que vocês escreveram no mês ${mes}`), h('p.escrito', null, S.textos[mes]));

  function telaFechado() {
    const { jogo } = S;
    const n = jogo.meses.length;
    const m = jogo.meses[n - 1];
    const cod = caixaCodigo('Código do grupo');
    const tinha = n > 1 ? jogo.meses[n - 2].cofreFinal : M.novoJogo().cofre;
    return tela('fechado', topo(n), palco(m.cofreFinal, 'Ficou no cofre', real(m.cofreFinal)),
      h('.painel', null, abre(`Mês ${n} fechado`, 'Copiem o código. Com ele, o grupo continua daqui na próxima aula, em qualquer aparelho.'),
        hojeAprenderam(n), cod.el, aviso('nota', 'O texto que vocês escreveram fica só neste aparelho; copiem no caderno.'), escrito(n),
        linhaDosMeses(jogo.meses),
        h('dl.extrato', null, linhaExtrato('Tinha no cofre', real(tinha)), linhaExtrato('Sobrou no mês', '+ ' + real(m.R)),
          m.pagamento > 0 && linhaExtrato('Pagamento do imprevisto', '− ' + real(m.pagamento)), linhaExtrato('Ficou no cofre', real(m.cofreFinal))),
        nota('Valores fictícios.')),
      barra(botao('proximo-mes', `Ir para o mês ${n + 1}`, '', () => ir('jogo', 'cardapio')), botao('copiar', 'Copiar código', '.botao--principal', cod.copiar)));
  }

  function telaFinal() {
    const { jogo } = S;
    const cod = caixaCodigo('Código para rever este resumo');
    const forma = M.FORMAS.find((f) => f.id === jogo.forma);
    const ultimo = jogo.meses[3];
    return tela('final', topo(4), palco(ultimo.cofreFinal, 'Cofre no fim', real(ultimo.cofreFinal)),
      h('.painel', null, abre('Os 4 meses do grupo', 'Aqui não há grupo vencedor. Fazer o curso e ter lazer são escolhas tão válidas quanto guardar mais.'),
        hojeAprenderam(4), linhaDosMeses(jogo.meses),
        h('.pilha', null, h('h3', null, 'O imprevisto'),
          h('p', null, `${M.CARTAS[jogo.carta - 1].texto} Vocês pagaram ${real(forma.total)} (${forma.nome.toLowerCase()})` + (forma.extra ? `, ${real(forma.extra)} a mais que o preço.` : ', sem nada a mais.'))),
        jogo.meses.map((m, i) => h('div', null, h('h3', null, `Mês ${i + 1}`), h('dl.extrato', null,
          Object.keys(ITENS).map((k) => linhaExtrato(ITENS[k][0], real(m.cardapio[k]))),
          m.pagamento > 0 && linhaExtrato('Pagamento do imprevisto', real(m.pagamento)), linhaExtrato('Ficou no cofre', real(m.cofreFinal))))),
        [1, 2, 3, 4].map(escrito),
        aviso('nota', 'O texto que vocês escreveram fica só neste aparelho; copiem no caderno.'),
        h('.pilha', null, h('h3', null, 'Para conversar com a turma'), h('p', null, 'Qual escolha do mês 1 mais pesou nos meses seguintes?')),
        cod.el, nota('Pessoa e valores fictícios.')),
      barra(botao('jogar-de-novo', 'Fazer de novo', '', confirmarRecomeco), botao('copiar', 'Copiar código', '.botao--principal', cod.copiar)));
  }

  // ---------- Professor ----------
  const AULAS = [
    ['Aula 1: o salário e as escolhas', [['0 a 15', 'Prova inicial, no papel'], ['15 a 20', 'Formar os grupos e apresentar a situação da Lia'], ['20 a 27', 'Cardápio do mês 1'], ['27 a 30', 'Aprender: o que é orçamento'], ['30 a 34', 'Conta do cofre'],
      ['34 a 40', 'Três grupos explicam suas escolhas: o que foi necessidade e o que foi desejo?'], ['40 a 45', 'Escrever a justificativa e copiar o código']]],
    ['Aula 2: o imprevisto', [['0 a 5', 'Cardápio do mês 2'], ['5 a 8', 'Sortear a carta'], ['8 a 12', 'Aprender: juros sobre juros'], ['12 a 28', 'Calcular e estudar as formas de pagar'],
      ['28 a 40', 'Comparar os resultados no quadro'], ['40 a 45', 'Escrever a justificativa e copiar o código']]],
    ['Aula 3: a reserva', [['0 a 7', 'Cofre do mês 3'], ['7 a 10', 'Aprender: para que serve a reserva'], ['10 a 17', 'Calcular a meta da reserva'], ['17 a 32', 'Dar o palpite e comparar onde guardar'],
      ['32 a 41', 'Debate entre os grupos'], ['41 a 45', 'Escrever a justificativa e copiar o código']]],
    ['Aula 4: golpes, apostas e fechamento', [['0 a 5', 'Cofre final'], ['5 a 13', 'Classificar as três mensagens'], ['13 a 16', 'Aprender: perda esperada'], ['16 a 23', 'Conta da aposta'],
      ['23 a 30', 'O que o grupo mudaria no mês 1'], ['30 a 45', 'Prova final, no papel']]],
  ];
  function telaProfessor() {
    return h('section.professor', { id: 'tela-professor', 'aria-labelledby': 'titulo' },
      h('.painel__abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Para o professor'),
        h('p', null, 'São 4 aulas de 45 minutos, uma por semana, em grupos de 4 alunos com um celular por grupo ou com o projetor.')),
      aviso('nota', h('b', null, 'Material ainda não testado com alunos. '), 'Os tempos são uma estimativa. Todos os valores são fictícios.'),
      h('.pilha', null, h('h2', null, 'Antes de começar'), h('ul', null,
        ['Faça a simulação uma vez antes da aula 1.', 'Cada grupo precisa de caderno e calculadora.', 'No fim das aulas 1, 2 e 3, confira se o grupo anotou o código. Ele é a forma segura de continuar na semana seguinte.',
          'Os textos dos alunos não entram no código e não são enviados a ninguém. Peça que copiem no caderno.',
          'O grupo digita cada conta antes de ver o resultado. Depois de dois erros, a página mostra o passo a passo.',
          'Não premie quem terminar com mais dinheiro. Curso e lazer são escolhas válidas.'].map((t) => h('li', null, t)))),
      AULAS.map(([titulo, partes]) => h('.pilha', null, h('h2', null, titulo),
        h('dl.minutos', null, partes.map(([min, t]) => h('div', null, h('dt', null, min + ' min'), h('dd', null, t)))))),
      h('.pilha', null, h('h2', null, 'Cuidado na aula 4'),
        h('p', null, 'Se algum aluno relatar problema com apostas, converse em particular e acione a orientação da escola. Não peça relatos pessoais diante da turma.')),
      h('div', null, botao('sair-professor', 'Ir para a simulação', '.botao--principal', () => { location.hash = ''; })));
  }

  // ---------- Escola (para a direção) ----------
  const IDADES = [
    ['Educação infantil', 'Brincar de feirinha com fichas, escolher entre duas coisas e esperar para trocar pela maior.', 'EI03ET07 (números e quantidades)'],
    ['1º ao 5º ano', 'Planejar o lanche da turma com valor fixo, comparar preços e conferir o troco.', 'EF01MA19 (moedas e cédulas), EF04MA25 (compra, troco e consumo consciente), EF05MA06 (porcentagem)'],
    ['6º ao 9º ano', 'Organizar uma festa fictícia com orçamento, desconto e à vista contra parcelado.', 'EF06MA13 e EF07MA02 (porcentagem, acréscimos e descontos), EF09MA05 (percentuais sucessivos)'],
    ['Ensino médio', 'Esta simulação: 4 meses decidindo o dinheiro da Lia.', 'EM13MAT203 e EM13MAT106', true],
  ];
  function telaEscola() {
    const irSimular = (id) => botao(id, 'Ver a simulação', '.botao--principal', () => { location.hash = ''; });
    const bloco = (titulo, ...resto) => h('section.escola__bloco', null, h('h2', null, titulo), ...resto);
    const lista = (classe, itens) => h('ol.' + classe, null, itens.map(([a, b]) => h('li', null, h('h3', null, a), h('p', null, b))));
    return h('.escola', { id: 'tela-escola' },
      h('header.escola__capa', null, h('.escola__dentro', null,
        h('.escola__fala', null, h('h1', { id: 'titulo', tabindex: '-1' }, 'Educação financeira na prática'),
          h('p', null, 'Quatro aulas em que o aluno aprende um conceito, decide em grupo e vê a consequência no mês seguinte.'), irSimular('ver-simulacao')),
        h('.escola__cena', null, planta(), desenharCofre(96000)))),
      h('.escola__corpo', null,
        bloco('Como cada aula funciona', lista('etapas', [['Aprender', 'Uma explicação curta, com exemplo resolvido.'], ['Praticar', 'O grupo decide o que fazer com o dinheiro.'],
          ['Conferir', 'A conta é do aluno. A resposta só aparece depois.'], ['Justificar', 'Um número e um motivo, com as palavras do grupo.']])),
        h('.escola__par', null,
          bloco('O que cada aula ensina', lista('aulas', [['Aula 1', 'Orçamento'], ['Aula 2', 'Crédito e juros compostos'], ['Aula 3', 'Reserva e comparação de investimentos'], ['Aula 4', 'Golpes e apostas']])),
          bloco('Ligação com a BNCC (ensino médio)', h('dl.codigos', null,
            h('div', null, h('dt', null, 'EM13MAT203'), h('dd', null, 'Matemática para planejar e decidir, com orçamento familiar e simulação de juros. Aulas 1 a 3.')),
            h('div', null, h('dt', null, 'EM13MAT106'), h('dd', null, 'Escolhas que envolvem risco e probabilidade. Aula 4.'))),
          nota('Conferir no documento oficial do MEC com a coordenação.'))),
        bloco('Um método para cada idade', h('ul.idades', null, IDADES.map(([nome, texto, bncc, pronto]) =>
          h('li' + (pronto ? '.idades__pronto' : ''), null, h('div', null, h('h3', null, nome), h('span.etiqueta', null, pronto ? 'Pronto para teste' : 'Planejado')),
            h('p', null, texto), h('p.idades__bncc', null, 'BNCC: ' + bncc))))),
        h('.escola__par', null,
          bloco('Como saber se funcionou', h('p', null, 'Uma prova de 10 questões no papel, antes e depois, com código no lugar do nome.'),
            h('p', null, h('b', null, 'Ainda não foi testada com alunos.'), ' O teste serve para descobrir se funciona.')),
          bloco('O que a escola precisa', h('ul.precisa', null, ['Uma turma', '4 aulas', 'Um celular por grupo ou o projetor', 'Um professor que aprove o conteúdo antes'].map((t) => h('li', null, t))),
            h('p', null, h('b', null, 'Sem login e sem dados de aluno.')))),
        h('section.escola__lei', null, h('h2', null, 'A lei'),
          h('p', null, 'A Lei 15.607/2026 tornou a educação financeira tema obrigatório no fundamental e no médio, dentro das matérias que já existem. Ela não cria disciplina nova nem carga horária mínima.'),
          h('p', null, h('a.botao.botao--texto', { href: 'https://www12.senado.leg.br/noticias/materias/2026/12/29/educacao-financeira-passa-a-ser-tema-obrigatorio-nas-escolas' }, 'Ler a notícia no site do Senado'))),
        h('.escola__fim', null, irSimular('ver-simulacao-fim'), nota('Na simulação, pessoa e valores são fictícios.'))));
  }

  // ---------- Toque duplo ----------
  // Depois de um botão agir ou de a tela mudar, botões e Enter ficam parados por um instante.
  // Assim o segundo toque não cai na tela seguinte nem no mesmo botão já com outra função.
  const PAUSA = 600;
  const PAUSA_OPCAO = 400;
  let livreEm = 0;
  let telaEm = -PAUSA_OPCAO; // quando a tela atual apareceu
  const pausar = () => { livreEm = performance.now() + PAUSA; };
  function barrar(e) { e.preventDefault(); e.stopImmediatePropagation(); }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('button, a')) { // opções e campos: só o toque que sobrou da tela anterior
      if (e.timeStamp < telaEm + PAUSA_OPCAO) barrar(e);
      return;
    }
    if (e.timeStamp < livreEm) barrar(e); else pausar();
  }, true);
  // O toque barrado também não pode tirar o foco do título.
  document.addEventListener('mousedown', (e) => {
    if (e.timeStamp < (e.target.closest('button, a') ? livreEm : telaEm + PAUSA_OPCAO)) e.preventDefault();
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.target.tagName === 'TEXTAREA') return;
    if (e.repeat || e.timeStamp < livreEm) barrar(e);
    else if (e.target.tagName === 'INPUT') pausar(); // nos botões, quem pausa é o clique
  }, true);

  // Solta o cofre e a barra quando, fixos, eles tomariam quase metade da tela.
  const larga = window.matchMedia('(min-width:900px) and (min-height:480px)');
  function ajustarFixos() {
    const t = $('app').firstElementChild;
    const faixa = t.querySelector('.palco--faixa'), pe = t.querySelector('.barra');
    const alto = (faixa ? faixa.offsetHeight : 0) + (pe ? pe.offsetHeight : 0);
    t.classList.toggle('tela--solta', !larga.matches && (window.innerHeight < 480 || alto > window.innerHeight * 0.45));
  }

  // ---------- Desenhar ----------
  function telaAtual() {
    if (location.hash === '#professor') return telaProfessor();
    if (location.hash === '#escola') return telaEscola();
    if (S.tela === 'inicio') return telaInicio();
    if (S.tela === 'codigo') return telaCodigo();
    const mes = S.jogo.mes;
    if (mes === 5) return telaFinal();
    if (S.tela === 'fechado') return telaFechado();
    const p = S.passo;
    if (p === 'cardapio') return telaCardapio(mes);
    if (p === 'aprender') return telaAprender(mes);
    if (p === 'porque') return telaPorque(mes);
    if (p.startsWith('msg')) return telaMensagem(Number(p[3]));
    return { conta1: telaConta1, carta: telaCarta, conta2: telaConta2, formas: telaFormas, meta: telaMeta,
      palpite: telaPalpite, comparar: telaComparar, guardar: telaGuardar, aposta: telaAposta }[p]();
  }
  function desenhar(focar) {
    if ($('modal').open) $('modal').close();
    let t;
    try { t = telaAtual(); } catch (e) { console.error(e); S = estadoNovo(); t = telaInicio(); }
    $('app').replaceChildren(t);
    ajustarFixos();
    telaEm = performance.now();
    pausar();
    window.scrollTo(0, 0);
    if (focar) $('titulo').focus({ preventScroll: true });
  }

  function iniciar(dados) {
    S = (dados && dados.jogo && sanear(dados)) || lerSalvo() || estadoNovo();
    desenhar(false);
    window.addEventListener('resize', ajustarFixos);
    window.addEventListener('hashchange', () => desenhar(true));
  }
  // Dentro da trilha, a página de fora é que conversa com o visualizador; aqui basta iniciar.
  const quente = window.name === 'sistema' ? null : window.claude && window.claude.hot;
  if (quente && quente.snapshot) quente.snapshot(() => JSON.parse(JSON.stringify(S)));
  if (quente && quente.ready) quente.ready(iniciar); else iniciar(quente && quente.data);
})();
