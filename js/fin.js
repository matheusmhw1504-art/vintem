/* Contas da trilha. Sem tela: só entra número e sai número. Taxas em %, dinheiro em reais. */
(function (raiz) {
  'use strict';
  const soma = (l) => l.reduce((a, b) => a + b, 0);
  const centavos = (x) => Math.round((x + Number.EPSILON) * 100) / 100;

  /* Tabela FICTÍCIA de desconto por faixa: cada pedaço do salário paga a taxa da sua faixa. */
  const FAIXAS = [[1500, 7], [3000, 10], [Infinity, 14]];
  function desconto(bruto) {
    let de = 0, total = 0;
    for (const [ate, taxa] of FAIXAS) {
      if (bruto > de) total += (Math.min(bruto, ate) - de) * taxa / 100;
      de = ate;
    }
    return centavos(total);
  }
  const simples = (c, i, n) => c * (1 + i / 100 * n);
  const composto = (c, i, n) => c * Math.pow(1 + i / 100, n);
  const parcelaPrice = (pv, i, n) => i === 0 ? pv / n : pv * (i / 100) / (1 - Math.pow(1 + i / 100, -n));

  /* Dívida com pagamento fixo no fim do mês. quita = false quando o pagamento não vence os juros. */
  function divida(valor, i, paga, limite = 600) {
    const saldos = [valor]; let s = valor, pago = 0;
    if (paga <= valor * i / 100 + 1e-9) return { quita: false, meses: null, pago: null, juros: null, saldos: Array.from({ length: 25 }, (_, k) => { const f = Math.pow(1 + i / 100, k); return i === 0 ? valor : valor * f - paga * (f - 1) / (i / 100); }) };
    while (s > 0.005 && saldos.length <= limite) {
      s = s * (1 + i / 100);
      const p = Math.min(paga, s);
      s -= p; pago += p; saldos.push(s < 0.005 ? 0 : s);
    }
    return { quita: true, meses: saldos.length - 1, pago, juros: pago - valor, saldos };
  }
  const real = (nominal, inflacao) => ((1 + nominal / 100) / (1 + inflacao / 100) - 1) * 100;
  const mesesParaMeta = (meta, tem, guarda) => meta <= tem ? 0 : guarda <= 0 ? null : Math.ceil((meta - tem) / guarda - 1e-9);

  /* Carteira com uma parte fixa e uma variável, em três cenários FICTÍCIOS de um ano. */
  const CENARIOS = [['Ano ruim', -30], ['Ano médio', 12], ['Ano bom', 45]];
  const FIXA = 10;
  const carteira = (valor, pctVariavel) => CENARIOS.map(([nome, r]) => {
    const ret = (FIXA * (100 - pctVariavel) + r * pctVariavel) / 100;
    return { nome, ret, final: valor * (1 + ret / 100) };
  });

  function financiamento(pv, i, n, tipo) {
    const t = i / 100, linhas = []; let saldo = pv;
    const pmt = parcelaPrice(pv, i, n);
    for (let k = 1; k <= n; k++) {
      const juros = saldo * t;
      const amort = tipo === 'sac' ? pv / n : pmt - juros;
      saldo = Math.max(0, saldo - amort);
      linhas.push({ parcela: juros + amort, juros, amort, saldo });
    }
    return linhas;
  }
  /* Comprar x alugar e investir. Os dois gastam o mesmo por mês: quem gasta menos investe a diferença. */
  const REAJUSTE = 4;
  function comprarOuInvestir(p) {
    const entrada = p.preco * p.entrada / 100, n = p.anos * 12;
    const fin = financiamento(p.preco - entrada, p.taxa, n, p.tipo || 'price');
    const g = 1 + p.rende / 100;
    let invAluga = entrada, invCompra = 0;
    const compra = [entrada], aluga = [entrada];
    for (let m = 1; m <= n; m++) {
      const casa = p.preco * Math.pow(1 + p.valoriza / 100, m / 12);
      const gastoCompra = fin[m - 1].parcela + casa * p.custo / 100 / 12;
      const gastoAluga = p.aluguel * Math.pow(1 + REAJUSTE / 100, Math.floor((m - 1) / 12));
      const dif = gastoCompra - gastoAluga;
      invAluga = invAluga * g + Math.max(0, dif);
      invCompra = invCompra * g + Math.max(0, -dif);
      if (m % 12 === 0) { compra.push(casa - fin[m - 1].saldo + invCompra); aluga.push(invAluga); }
    }
    return { entrada, primeira: fin[0], ultima: fin[n - 1], totalPago: entrada + soma(fin.map((l) => l.parcela)), compra, aluga, vence: compra[p.anos] >= aluga[p.anos] ? 'compra' : 'aluga' };
  }
  const aposta = (valor, volta, rodadas) => valor * Math.pow(volta / 100, rodadas);

  /* Código do resultado: tema (0 a 37), 1ª resposta de 4 questões (0 a 3) e decisão (0 a 2). Sem dado pessoal. */
  const L = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // 31 símbolos, sem 0 O 1 I L
  const PESO = [3, 5, 7];
  const digito = (c) => (soma(c.map((v, k) => v * PESO[k])) + 11) % 31;
  function gerarCodigo(tema, respostas, decisao) {
    if (!(tema >= 0 && tema < 38) || respostas.length !== 4 || respostas.some((r) => !(r >= 0 && r < 4)) || !(decisao >= 0 && decisao < 3)) throw new Error('Resultado incompleto.');
    let n = tema; respostas.forEach((r) => { n = n * 4 + r; }); n = n * 3 + decisao;
    const c = [Math.floor(n / 961), Math.floor(n / 31) % 31, n % 31];
    return [...c, digito(c)].map((v) => L[v]).join('');
  }
  function lerCodigo(texto) {
    const c = [...String(texto).toUpperCase()].map((x) => L.indexOf(x));
    if (c.length !== 4 || c.includes(-1) || digito(c.slice(0, 3)) !== c[3]) return null;
    let n = c[0] * 961 + c[1] * 31 + c[2];
    const decisao = n % 3; n = Math.floor(n / 3);
    const r = [0, 0, 0, 0]; for (let k = 3; k >= 0; k--) { r[k] = n % 4; n = Math.floor(n / 4); }
    return n < 38 ? { tema: n, respostas: r, decisao } : null;
  }
  const api = { FAIXAS, CENARIOS, FIXA, REAJUSTE, centavos, desconto, simples, composto, parcelaPrice, divida, real, mesesParaMeta, carteira, financiamento, comprarOuInvestir, aposta, gerarCodigo, lerCodigo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.Fin = api;
})(typeof window !== 'undefined' ? window : globalThis);

window.Fmt = (() => { const R = (x, c = 2) => 'R$\u00a0' + Number(x).toLocaleString('pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c }); return { R, R0: (x) => R(Math.round(x), 0), P: (x, c = 1) => Number(x).toLocaleString('pt-BR', { maximumFractionDigits: c }).replace('-', '\u2212') + '%', meses: (n) => n === 1 ? '1 mês' : n.toLocaleString('pt-BR') + ' meses' }; })();
