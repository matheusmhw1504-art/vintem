/*
 * Código de continuação, escolha registrada:
 * 1) Um campo por letra: fácil de ler, porém 36 cardápios não cabem em 31 símbolos e o código cresce a cada mês.
 * 2) ESCOLHIDA: numerar todos os estados num só inteiro (base 31) e refazer o jogo ao ler. Sempre 7 símbolos.
 * O 7º é dígito verificador módulo 31 (primo): pega toda troca de 1 símbolo e toda inversão de dois diferentes.
 *
 * Motor do jogo "4 meses da Lia". Sem DOM e sem dependências. Dinheiro sempre em CENTAVOS inteiros.
 *
 * Arredondamento (Math.round, meio centavo para cima):
 * - Rotativo: arredonda a cada mês, porque cada fatura é um valor de verdade.
 *   60000-12000=48000; x1,12=53760; -12000=41760; x1,12=46771,2 -> 46771.
 * - Investimentos e aposta: a conta segue com todas as casas e só o resultado final é arredondado.
 *   Arredondar mês a mês daria 1061,69 no Azul, em vez dos 1061,68 do projeto.
 */
(function (raiz) {
  'use strict';

  const SALARIO = 200000;
  const FIXOS = 150000;
  const SOBRA = SALARIO - FIXOS;
  const COFRE_INICIAL = 30000;
  const IMPREVISTO = 60000;
  const META = 450000; // 3 meses de custos fixos
  const ULTIMO_MES = 4;

  // ---------- Dados ----------

  function congelar(valor) {
    if (valor && typeof valor === 'object' && !Object.isFrozen(valor)) {
      Object.values(valor).forEach(congelar);
      Object.freeze(valor);
    }
    return valor;
  }

  const CARDAPIO = congelar({
    celular: [3000, 6000],
    lazer: [5000, 12000, 22000],
    roupas: [0, 8000, 16000],
    curso: [0, 9000],
  });
  const ITENS = Object.keys(CARDAPIO);

  const CARTAS = congelar([
    'O celular de trabalho quebrou.',
    'Tratamento urgente de dente.',
    'A geladeira parou.',
    'Conserto da bicicleta de trabalho.',
    'Vazamento no banheiro.',
    'Óculos quebrados.',
    'Viagem urgente por doença na família.',
    'O animal de estimação adoeceu.',
    'Uma hora extra não veio, e a conta já estava assumida.',
    'Multa por cancelar um contrato que ela não leu.',
  ].map((texto, i) => ({ id: i + 1, texto, valor: IMPREVISTO })));

  // Paga 120 em dois meses; o que falta cresce 12% ao mês e é quitado no terceiro.
  function parcelasRotativo() {
    const entrada = 12000;
    const comJuros = (saldo) => Math.round((saldo * 112) / 100);
    const depoisDoPrimeiro = comJuros(IMPREVISTO - entrada);
    return [entrada, entrada, comJuros(depoisDoPrimeiro - entrada)];
  }

  // parcelas[0] cai no mês 2, parcelas[1] no mês 3 e parcelas[2] no mês 4.
  function criarForma(id, nome, parcelas) {
    const total = parcelas.reduce((a, b) => a + b, 0);
    return { id, nome, parcelas, total, extra: total - IMPREVISTO };
  }
  const FORMAS = congelar([
    criarForma('avista', 'À vista', [IMPREVISTO, 0, 0]),
    criarForma('parcelado', 'Parcelado em 3 vezes', [22000, 22000, 22000]),
    criarForma('rotativo', 'Rotativo do cartão', parcelasRotativo()),
  ]);

  // ---------- Regras do jogo ----------

  function novoJogo() {
    return congelar({ v: 1, mes: 1, cofre: COFRE_INICIAL, carta: null, forma: null, meses: [] });
  }

  function exigirEstado(estado) {
    const ok = estado && estado.v === 1 && Number.isInteger(estado.mes) &&
      estado.mes >= 1 && estado.mes <= ULTIMO_MES + 1 &&
      Number.isInteger(estado.cofre) && Array.isArray(estado.meses);
    if (!ok) throw new Error('O estado do jogo está inválido. Recomece ou use o código.');
  }

  // Confere cada item e devolve uma cópia só com os quatro campos.
  function lerCardapio(cardapio) {
    const copia = {};
    for (const item of ITENS) {
      const valor = cardapio ? cardapio[item] : undefined;
      if (!CARDAPIO[item].includes(valor)) {
        throw new Error('Cardápio inválido: escolha uma das opções de ' + item + '.');
      }
      copia[item] = valor;
    }
    return copia;
  }

  function acharForma(id) {
    const forma = FORMAS.find((f) => f.id === id);
    if (!forma) throw new Error('Forma de pagamento desconhecida: ' + id + '.');
    return forma;
  }

  function calcularR(cardapio) {
    const escolhas = lerCardapio(cardapio);
    return ITENS.reduce((resto, item) => resto - escolhas[item], SOBRA);
  }

  function sortearCarta(estado, aleatorio = Math.random) {
    exigirEstado(estado);
    if (estado.mes !== 2) throw new Error('A carta de imprevisto só é sorteada no mês 2.');
    if (estado.carta !== null) throw new Error('A carta deste jogo já foi sorteada.');
    const posicao = Math.floor(aleatorio() * CARTAS.length);
    if (!CARTAS[posicao]) throw new Error('O sorteio precisa de um número de 0 até menos de 1.');
    return copiarEstado(estado, { carta: CARTAS[posicao].id });
  }

  function copiarEstado(estado, mudancas) {
    return congelar(JSON.parse(JSON.stringify({ ...estado, ...mudancas })));
  }

  const avisoGastoAlto = (R) =>
    'As escolhas passam ' + formatar(-R) + ' do que sobra do salário. Troque algum item.';

  function opcoesPagamento(estado, cardapio) {
    exigirEstado(estado);
    if (estado.mes !== 2) throw new Error('As formas de pagamento só são escolhidas no mês 2.');
    const R = calcularR(cardapio);
    const saldo = estado.cofre + R;
    return FORMAS.map((f) => {
      let motivo = '';
      if (R < 0) motivo = avisoGastoAlto(R);
      else if (saldo < f.parcelas[0]) motivo = avisoCofre(saldo, f.parcelas[0]);
      return { ...f, parcelas: [...f.parcelas], disponivel: motivo === '', motivo };
    });
  }

  const avisoCofre = (saldo, pagamento) =>
    'O cofre com a sobra do mês dá ' + formatar(saldo) + ', e o pagamento é de ' + formatar(pagamento) + '.';

  function previa(estado, cardapio, forma) {
    exigirEstado(estado);
    const R = calcularR(cardapio);
    const antes = estado.cofre;
    // No mês 2 vale a forma escolhida agora; nos meses 3 e 4, a que ficou guardada.
    const idForma = estado.mes === 2 ? forma : estado.forma;
    const semForma = idForma === null || idForma === undefined;
    const temParcela = estado.mes >= 2 && estado.mes <= ULTIMO_MES && !semForma;
    const pagamento = temParcela ? acharForma(idForma).parcelas[estado.mes - 2] : 0;
    const cofreFinal = antes + R - pagamento;

    let motivo = '';
    if (estado.mes > ULTIMO_MES) motivo = 'O jogo já terminou.';
    else if (R < 0) motivo = avisoGastoAlto(R);
    else if (estado.mes === 2 && estado.carta === null) motivo = 'Falta sortear a carta de imprevisto.';
    else if (estado.mes >= 2 && semForma) motivo = 'Falta escolher a forma de pagamento.';
    else if (cofreFinal < 0) motivo = avisoCofre(antes + R, pagamento);
    return { R, antes, pagamento, cofreFinal, valido: motivo === '', motivo };
  }

  function fecharMes(estado, escolha) {
    const { cardapio, forma } = escolha || {};
    const conta = previa(estado, cardapio, forma);
    if (!conta.valido) throw new Error(conta.motivo);
    const registro = {
      cardapio: lerCardapio(cardapio),
      R: conta.R,
      pagamento: conta.pagamento,
      cofreFinal: conta.cofreFinal,
    };
    return copiarEstado(estado, {
      mes: estado.mes + 1,
      cofre: conta.cofreFinal,
      forma: estado.mes === 2 ? forma : estado.forma,
      meses: [...estado.meses, registro],
    });
  }

  // ---------- Contas das atividades ----------

  // meses = null quando não guarda nada (nunca chega na meta).
  function metaReserva(guardaPorMes, jaTem) {
    const falta = Math.max(0, META - jaTem);
    if (falta === 0) return { meta: META, meses: 0 };
    return { meta: META, meses: guardaPorMes > 0 ? Math.ceil(falta / guardaPorMes) : null };
  }

  // R$ 1.000 por 12 meses. bruto = antes do imposto; final = depois.
  function investimentos() {
    const inicial = 100000;
    const render = (id, nome, regra, taxaMensal, imposto) => {
      const bruto = inicial * Math.pow(1 + taxaMensal, 12);
      const final = Math.round(inicial + (bruto - inicial) * (1 - imposto));
      return { id, nome, regra, bruto: Math.round(bruto), final, min: final, max: final };
    };
    return [
      render('casa', 'Em casa', 'Não rende. Saque livre.', 0, 0),
      render('azul', 'Azul', '0,5% ao mês, sem imposto. Saque livre.', 0.005, 0),
      render('verde', 'Verde', '0,8% ao mês, imposto de 20% só sobre o ganho. Saque livre.', 0.008, 0.2),
      render('laranja', 'Laranja', '1% ao mês, imposto de 20% só sobre o ganho. Preso por 12 meses.', 0.01, 0.2),
      {
        id: 'roxo', nome: 'Roxo', regra: 'Oscila, sem garantia. Os valores são só um exemplo.',
        bruto: null, final: null, min: 85000, max: 125000,
      },
    ];
  }

  // Média do que resta reapostando tudo, voltando 90 de cada 100.
  function aposta(valor, rodadas) {
    if (!Number.isInteger(rodadas) || rodadas < 0) {
      throw new Error('O número de rodadas precisa ser inteiro, de zero para cima.');
    }
    return Math.round((valor * Math.pow(9, rodadas)) / Math.pow(10, rodadas));
  }

  // ---------- Texto e dinheiro ----------

  // Lê um valor em reais e devolve centavos, ou null se não der para entender.
  // Ponto com 3 casas é milhar (4.500 = quatro mil e quinhentos); com 1 ou 2 casas é decimal.
  function lerValor(texto) {
    if (typeof texto !== 'string' && typeof texto !== 'number') return null;
    const limpo = String(texto).trim()
      .replace(/^([-\u2212]?)\s*R\$\s*/i, '$1')
      .replace(/\s*reais$/i, '')
      .replace(/^\u2212/, '-');
    const partes =
      /^(-?)([1-9]\d{0,2}(?:\.\d{3})+)(?:,(\d{1,2}))?$/.exec(limpo) || // 4.500 e 4.500,00
      /^(-?)(\d+)(?:[.,](\d{1,2}))?$/.exec(limpo); // 4500, 467,71 e 467.71
    if (!partes) return null;
    const reais = Number(partes[2].replace(/\./g, ''));
    const centavos = Number((partes[3] || '').padEnd(2, '0'));
    const total = reais * 100 + centavos;
    return partes[1] && total ? -total : total;
  }

  function conferir(texto, esperadoCentavos) {
    const valor = lerValor(texto);
    return valor === null ? null : valor === esperadoCentavos;
  }

  function formatar(centavos) {
    const total = Math.abs(Math.round(centavos));
    const reais = String(Math.floor(total / 100)).replace(/\B(?=(\d{3})+$)/g, '.');
    const resto = String(total % 100).padStart(2, '0');
    return (centavos < 0 && total ? '-' : '') + 'R$ ' + reais + ',' + resto;
  }

  // ---------- Código de continuação ----------

  const ALFABETO = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // 31 símbolos, sem 0, O, 1, I e L
  const BASE = ALFABETO.length;
  const TAMANHO = 7; // 6 de dados + 1 verificador
  const VERSAO_CODIGO = 1;
  const POR_VERSAO = 100000000; // cabe todo o jogo (51,8 milhões) e sobra para versões futuras
  const N_CARDAPIOS = ITENS.reduce((n, item) => n * CARDAPIO[item].length, 1); // 36

  // Quantos números cada mês ocupa. No mês 2 a carta pode ainda não ter saído (0 a 10).
  const CARTA_E_FORMA = CARTAS.length * FORMAS.length;
  const FAIXAS = [
    1,
    N_CARDAPIOS * (CARTAS.length + 1),
    N_CARDAPIOS ** 2 * CARTA_E_FORMA,
    N_CARDAPIOS ** 3 * CARTA_E_FORMA,
    N_CARDAPIOS ** 4 * CARTA_E_FORMA,
  ];

  const numeroDoCardapio = (cardapio) =>
    ITENS.reduce((n, item) => n * CARDAPIO[item].length + CARDAPIO[item].indexOf(cardapio[item]), 0);

  function cardapioDoNumero(numero) {
    const cardapio = {};
    for (const item of [...ITENS].reverse()) {
      const opcoes = CARDAPIO[item];
      cardapio[item] = opcoes[numero % opcoes.length];
      numero = Math.floor(numero / opcoes.length);
    }
    return cardapio;
  }

  // Refaz o jogo a partir das escolhas; as próprias regras recusam o que for impossível.
  function refazer(mes, cardapios, carta, forma) {
    let estado = novoJogo();
    for (let m = 1; m <= mes; m++) {
      if (m === 2 && carta) estado = sortearCarta(estado, () => (carta - 0.5) / CARTAS.length);
      if (m < mes) estado = fecharMes(estado, { cardapio: cardapios[m - 1], forma });
    }
    return estado;
  }

  function mesmoJogo(a, b) {
    const resumo = (e) => JSON.stringify([e.mes, e.cofre, e.carta, e.forma,
      e.meses.map((m) => [m.R, m.pagamento, m.cofreFinal])]);
    return resumo(a) === resumo(b);
  }

  // Pesos 1 a 6, todos diferentes; o verificador tem peso -1 (30 módulo 31).
  function verificador(digitos) {
    return digitos.reduce((soma, d, i) => soma + d * (i + 1), 0) % BASE;
  }

  function gerarCodigo(estado) {
    exigirEstado(estado);
    const { mes, carta, forma, meses } = estado;
    let confere = false;
    try {
      confere = mesmoJogo(estado, refazer(mes, meses.map((m) => m.cardapio), carta, forma));
    } catch (erro) { /* jogada impossível: cai no erro abaixo */ }
    if (!confere) throw new Error('O estado do jogo está inconsistente; não dá para gerar o código.');

    let numero = meses.reduce((n, m) => n * N_CARDAPIOS + numeroDoCardapio(m.cardapio), 0);
    if (mes === 2) numero = numero * (CARTAS.length + 1) + (carta || 0);
    if (mes > 2) {
      const f = FORMAS.findIndex((x) => x.id === forma);
      numero = numero * CARTA_E_FORMA + (carta - 1) * FORMAS.length + f;
    }
    for (let m = 1; m < mes; m++) numero += FAIXAS[m - 1];
    numero += VERSAO_CODIGO * POR_VERSAO;

    const digitos = [];
    for (let i = 1; i < TAMANHO; i++) {
      digitos.unshift(numero % BASE);
      numero = Math.floor(numero / BASE);
    }
    digitos.push(verificador(digitos));
    const texto = digitos.map((d) => ALFABETO[d]).join('');
    return texto.slice(0, 3) + '-' + texto.slice(3);
  }

  function lerCodigo(texto) {
    const limpo = String(texto === null || texto === undefined ? '' : texto)
      .toUpperCase().replace(/[\s\u2010-\u2015-]/g, '');
    if (!limpo) throw new Error('Digite o código da última aula.');
    const digitos = [...limpo].map((c) => ALFABETO.indexOf(c));
    if (digitos.includes(-1)) {
      throw new Error('O código só usa letras e números, sem 0, O, 1, I e L. Confira o que foi digitado.');
    }
    if (digitos.length !== TAMANHO) {
      throw new Error('O código tem ' + TAMANHO + ' caracteres, e foram digitados ' + digitos.length + '.');
    }
    const invalido = 'Este código não confere. Veja se algum caractere foi trocado.';
    const dados = digitos.slice(0, -1);
    if (verificador(dados) !== digitos[TAMANHO - 1]) throw new Error(invalido);

    const completo = dados.reduce((n, d) => n * BASE + d, 0);
    if (Math.floor(completo / POR_VERSAO) !== VERSAO_CODIGO) throw new Error(invalido);
    let numero = completo % POR_VERSAO;
    let mes = 1;
    while (mes <= FAIXAS.length && numero >= FAIXAS[mes - 1]) {
      numero -= FAIXAS[mes - 1];
      mes++;
    }
    if (mes > FAIXAS.length) throw new Error(invalido);

    // Desfaz a conta de gerarCodigo, do fim para o começo.
    const tirar = (base) => {
      const resto = numero % base;
      numero = Math.floor(numero / base);
      return resto;
    };
    let carta = null;
    let forma = null;
    if (mes === 2) carta = tirar(CARTAS.length + 1) || null;
    if (mes > 2) {
      forma = FORMAS[tirar(FORMAS.length)].id;
      carta = tirar(CARTAS.length) + 1;
    }
    const cardapios = [];
    for (let m = 1; m < mes; m++) cardapios.unshift(cardapioDoNumero(tirar(N_CARDAPIOS)));
    try {
      return refazer(mes, cardapios, carta, forma);
    } catch (erro) {
      throw new Error(invalido);
    }
  }

  const Motor = Object.freeze({
    CARDAPIO, CARTAS, FORMAS,
    novoJogo, calcularR, sortearCarta, opcoesPagamento, previa, fecharMes,
    metaReserva, investimentos, aposta, conferir, formatar, gerarCodigo, lerCodigo,
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = Motor;
  if (raiz) raiz.Motor = Motor;
})(typeof window !== 'undefined' ? window : null);
