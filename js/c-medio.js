/* Conteúdo do ensino médio. Um tema novo é só mais um objeto nesta lista.
   n: número do tema dentro do código de resultado (nunca reaproveitar).
   questoes: o = opções, c = índice da certa, e = o que explica cada erro (vazio na certa). */
window.TEMAS = window.TEMAS || [];
{
const F = window.Fin;
const R = (x, casas = 2) => 'R$\u00a0' + Number(x).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
const R0 = (x) => R(Math.round(x), 0);
const P = (x, casas = 1) => Number(x).toLocaleString('pt-BR', { maximumFractionDigits: casas }).replace('-', '−') + '%';
const meses = (n) => n === 1 ? '1 mês' : `${n.toLocaleString('pt-BR')} meses`;
// Valores grandes sem centavos, e em milhões acima de 1 milhão, para caber no celular
const M = (x) => x >= 1e7 ? R(x / 1e6) + ' mi' : R0(x);
const G = (x) => Math.abs(x) >= 1e6 ? R(x / 1e6) + ' mi' : Math.abs(x) >= 1e5 ? R0(x) : R(x);
const faixa = (n) => Array.from({ length: n + 1 }, (_, k) => k);
window.Fmt = { R, R0, P, meses };

window.TEMAS.push(
{
  id: 'salario', n: 0, etapa: 'medio', titulo: 'Salário e orçamento', resumo: 'Do valor do contrato ao que sobra de verdade', min: 45,
  bncc: ['EM13MAT203'], objetivo: 'Calcular salário líquido com desconto por faixas e montar um orçamento com percentuais.',
  teoria: [
    { t: 'Bruto não é o que cai na conta', p: ['O salário do contrato é o bruto. Dele saem descontos obrigatórios, como a contribuição para a previdência e, a partir de certa renda, o imposto. O que sobra é o salário líquido, e é com ele que o orçamento começa.'] },
    { t: 'Desconto por faixas', p: ['Em um desconto progressivo, cada pedaço do salário paga a taxa da sua própria faixa. Passar para a faixa seguinte não aumenta a taxa sobre o salário inteiro, só sobre o que passou do limite.', 'Por isso existem duas taxas: a da última faixa, chamada marginal, e a efetiva, que é o desconto total dividido pelo salário bruto.'], formula: 'taxa efetiva = desconto total ÷ salário bruto' },
    { t: 'Orçamento é decisão, não anotação', p: ['Anotar gastos mostra o passado. O orçamento decide antes: quanto vai para o essencial, quanto para o que você quer e quanto para o futuro. Também entram as despesas que só aparecem uma vez por ano, divididas por 12.'] },
  ],
  termos: [['Salário líquido', 'O que sobra do bruto depois dos descontos.'], ['Taxa marginal', 'A taxa que incide sobre o próximo real ganho.'], ['Despesa sazonal', 'A que não vem todo mês, como matrícula e material.']],
  exemplo: { t: 'Um salário bruto de R$ 2.400 em uma tabela fictícia', linhas: [['Até R$ 1.500, taxa de 7%', 'R$ 105,00'], ['De R$ 1.500 a R$ 2.400, taxa de 10%', 'R$ 90,00'], ['Desconto total', 'R$ 195,00'], ['Salário líquido', 'R$ 2.205,00']], nota: 'A última faixa é de 10%, mas a taxa efetiva é 195 ÷ 2.400 = 8,1%.' },
  figura: { t: 'Taxa da faixa e taxa efetiva em R$ 2.400', barras: [['Taxa da última faixa', 10, '10%', 'cinza'], ['Taxa efetiva', 8.125, '8,1%', 'azul']] },
  pratica: {
    titulo: 'Monte um orçamento', texto: 'Escolha o salário bruto e divida o líquido. O que você não gastar vai para o futuro.',
    controles: [
      { id: 'bruto', rot: 'Salário bruto', min: 1000, max: 6000, step: 100, v: 2400, f: R0 },
      { id: 'ess', rot: 'Essencial (casa, comida, transporte)', min: 30, max: 100, step: 1, v: 70, f: P },
      { id: 'des', rot: 'O que eu quero (lazer, roupas, assinaturas)', min: 0, max: 60, step: 1, v: 25, f: P }],
    calc(v) {
      const d = F.desconto(v.bruto), liq = v.bruto - d, fut = 100 - v.ess - v.des;
      return { nums: [['Salário líquido', R(liq)], ['Desconto', R(d), 'taxa efetiva de ' + P(d / v.bruto * 100)], fut >= 0 ? ['Para o futuro', R(liq * fut / 100), P(fut) + ' do líquido'] : ['Falta', R(-liq * fut / 100), 'o plano passou do líquido', 'ruim']],
        graf: { tipo: 'pilha', total: Math.max(100, v.ess + v.des), partes: [['Essencial', v.ess, R0(liq * v.ess / 100), 'azul'], ['O que eu quero', v.des, R0(liq * v.des / 100), 'cinza'], ...(fut > 0 ? [['Futuro', fut, R0(liq * fut / 100), 'amarelo']] : [])] } };
    },
    desafio: 'Com bruto de R$ 2.400, feche um plano com pelo menos 55% para o essencial e 15% ou mais para o futuro.',
    ok: (v) => v.bruto === 2400 && v.ess >= 55 && 100 - v.ess - v.des >= 15,
    limite: 'Tabela de desconto fictícia. As taxas reais mudam todo ano e devem ser vistas na fonte oficial.',
  },
  questoes: [
    { p: 'Na tabela fictícia (7% até R$ 1.500 e 10% do que passar, até R$ 3.000), qual é o líquido de um salário bruto de R$ 2.000?', o: ['R$ 1.800', 'R$ 1.845', 'R$ 1.860', 'R$ 1.660'], c: 1, e: ['Você cobrou 10% do salário inteiro. Só os R$ 500 que passam de R$ 1.500 pagam 10%.', '', 'Você usou 7% em tudo. A parte acima de R$ 1.500 paga 10%.', 'Você somou 7% e 10% sobre o salário inteiro. Cada taxa vale só na sua faixa.'], r: '1.500 × 7% = 105 e 500 × 10% = 50. Líquido: 2.000 − 155 = 1.845.' },
    { p: 'O bruto de Rafael subiu de R$ 1.500 para R$ 1.600, e ele entrou na faixa de 10%. O que acontece com o líquido?', o: ['Diminui, porque a taxa ficou maior', 'Fica igual, porque o desconto come o aumento', 'Sobe R$ 100', 'Sobe R$ 90'], c: 3, e: ['Este é um engano comum. A taxa maior só vale para os R$ 100 que passaram da faixa.', 'O desconto extra é só de R$ 10, bem menor que o aumento.', 'Quase. Sobre os R$ 100 novos há desconto de 10%.', ''], r: 'Líquido antes: 1.500 − 105 = 1.395. Depois: 1.600 − 115 = 1.485. Aumento: 90.' },
    { p: 'Uma pessoa recebe R$ 1.845 líquidos e gasta R$ 1.107 com o essencial. Que parte do líquido isso representa?', o: ['60%', '40%', '65%', '55%'], c: 0, e: ['', '40% é o que sobra, não o que ela gasta com o essencial.', '65% de 1.845 dariam R$ 1.199,25.', '55% de 1.845 dariam R$ 1.014,75.'], r: '1.107 ÷ 1.845 = 0,60.' },
    { p: 'As despesas que só aparecem uma vez por ano somam R$ 1.080. Quanto separar por mês para não ser pego de surpresa?', o: ['R$ 108', 'R$ 120', 'R$ 90', 'R$ 1.080 em janeiro'], c: 2, e: ['Você dividiu por 10. O ano tem 12 meses.', 'Você dividiu por 9. O ano tem 12 meses.', '', 'Assim o aperto continua. A ideia é diluir o gasto no ano.'], r: '1.080 ÷ 12 = 90 por mês.' }],
  decisao: { caso: 'Bruna, 18 anos, mora com os pais e vai receber R$ 1.395 líquidos no primeiro emprego. A família está com o orçamento apertado, mas não pediu ajuda.', p: 'O que você faria no lugar dela?', o: [
    { t: 'Guardar metade e usar o resto', bom: 'Forma uma reserva rápido, em cerca de R$ 700 por mês.', olho: 'Se a casa está apertada, vale conversar antes. Dinheiro parado de um lado e conta atrasada do outro custa caro para todos.' },
    { t: 'Combinar um valor fixo para a casa e guardar 20%', bom: 'Divide a responsabilidade e mantém o hábito de guardar.', olho: 'Um valor combinado precisa caber também nos meses ruins. Comece menor e reveja.' },
    { t: 'Parcelar um celular novo em 12 vezes de R$ 350', bom: 'Resolve uma vontade ou necessidade agora.', olho: 'São 25% da renda presos por um ano, logo no período de experiência no emprego.' }] },
},
{
  id: 'juros', n: 1, etapa: 'medio', titulo: 'Juros simples e compostos', resumo: 'Por que o tempo faz tanta diferença', min: 45,
  bncc: ['EM13MAT303', 'EM13MAT203'], objetivo: 'Comparar crescimento linear e exponencial e calcular montantes.',
  teoria: [
    { t: 'Juro é o preço do tempo', p: ['Quem empresta abre mão de usar o dinheiro hoje e cobra por isso. Quem toma emprestado paga para antecipar. A taxa diz quanto custa cada período, e taxa e tempo precisam estar na mesma unidade.', 'Além do tempo, a taxa reflete o risco de calote, os custos de quem empresta e a inflação. Por isso o cartão cobra muito mais do que uma aplicação rende.'] },
    { t: 'Juros simples: crescimento em linha reta', p: ['Nos juros simples, a taxa incide sempre sobre o valor inicial. O acréscimo é igual em todos os períodos.'], formula: 'M = C × (1 + i × n)' },
    { t: 'Juros compostos: crescimento que acelera', p: ['Nos juros compostos, a taxa incide sobre o saldo, que já inclui os juros anteriores. No começo a diferença é pequena. Depois de muitos períodos, ela domina o resultado.', 'É assim que funciona a maior parte das aplicações e das dívidas.'], formula: 'M = C × (1 + i)ⁿ' },
  ],
  termos: [['Capital (C)', 'O valor inicial.'], ['Montante (M)', 'O valor final, com os juros.'], ['Taxa equivalente', 'Taxas de períodos diferentes que levam ao mesmo montante.']],
  exemplo: { t: 'R$ 1.000 a 2% ao mês por 12 meses', linhas: [['Simples: 1.000 × (1 + 0,02 × 12)', 'R$ 1.240,00'], ['Compostos: 1.000 × 1,02¹²', 'R$ 1.268,24'], ['Diferença', 'R$ 28,24']], nota: 'Em 12 meses a diferença é pequena. Em 60 meses, seria de R$ 1.081,03.' },
  figura: { t: 'R$ 1.000 a 2% ao mês, depois de 60 meses', barras: [['Juros simples', 2200, 'R$ 2.200', 'cinza'], ['Juros compostos', 3281.03, 'R$ 3.281', 'azul']] },
  pratica: {
    titulo: 'Veja as duas curvas', texto: 'Mude um controle por vez e observe quando as linhas se separam.',
    controles: [
      { id: 'c', rot: 'Valor inicial', min: 100, max: 10000, step: 100, v: 1000, f: R0 },
      { id: 'i', rot: 'Taxa ao mês', min: 0.5, max: 5, step: 0.5, v: 2, f: P },
      { id: 'n', rot: 'Tempo', min: 1, max: 120, step: 1, v: 12, f: meses }],
    calc(v) {
      const s = F.simples(v.c, v.i, v.n), k = F.composto(v.c, v.i, v.n);
      return { nums: [['Compostos', G(k)], ['Simples', G(s)], ['Diferença', G(k - s)]],
        graf: { tipo: 'linhas', eixo: 'meses', x: faixa(v.n), series: [['Compostos', faixa(v.n).map((m) => F.composto(v.c, v.i, m)), 'azul'], ['Simples', faixa(v.n).map((m) => F.simples(v.c, v.i, m)), 'cinza']] } };
    },
    desafio: 'Com R$ 1.000 a 2% ao mês, descubra em quantos meses os juros compostos fazem o valor dobrar. Procure o primeiro mês em que ele chega a R$ 2.000.',
    ok: (v) => v.c === 1000 && v.i === 2 && F.composto(1000, 2, v.n) >= 2000 && F.composto(1000, 2, v.n - 1) < 2000,
    limite: 'Taxas fictícias, sem imposto nem tarifa.',
  },
  questoes: [
    { p: 'R$ 2.000 rendem 10% ao mês em juros compostos. Qual é o montante após 3 meses?', o: ['R$ 2.600', 'R$ 2.420', 'R$ 2.662', 'R$ 2.060'], c: 2, e: ['Isso são juros simples: 200 por mês. Nos compostos, a taxa incide sobre o saldo.', 'Você parou no segundo mês.', '', 'Você somou 3% no total. São 10% em cada mês.'], r: '2.000 × 1,1³ = 2.000 × 1,331 = 2.662.' },
    { p: 'Um empréstimo de R$ 2.000 cobra juros simples de 1% ao mês. Quanto se paga no total após 8 meses?', o: ['R$ 2.160', 'R$ 2.165,71', 'R$ 2.016', 'R$ 2.080'], c: 0, e: ['', 'Esse é o valor com juros compostos. O enunciado diz juros simples.', 'Você usou 0,1% ao mês. 1% de 2.000 são R$ 20.', 'Você cobrou só 4 meses de juros.'], r: '1% de 2.000 = 20 por mês. 20 × 8 = 160.' },
    { p: 'Uma aplicação rende 1% ao mês, em juros compostos. A taxa equivalente ao ano é:', o: ['12%', 'cerca de 12,68%', 'cerca de 11,2%', 'cerca de 13,5%'], c: 1, e: ['Multiplicar por 12 só vale para juros simples.', '', 'A taxa anual composta é maior que 12%, não menor.', 'Refaça a conta: 1,01 elevado a 12.'], r: '1,01¹² = 1,1268, ou seja, 12,68% ao ano.' },
    { p: 'No gráfico, juros simples e compostos partem do mesmo valor, com a mesma taxa mensal. Depois do primeiro mês:', o: ['os simples ficam sempre acima', 'as linhas se cruzam de novo mais adiante', 'as duas continuam iguais', 'os compostos ficam acima e a distância aumenta'], c: 3, e: ['Os compostos ganham juros sobre juros, então passam na frente.', 'Com a mesma taxa, elas só coincidem no início e no fim do primeiro mês.', 'Só coincidem no primeiro mês.', ''], r: 'Uma cresce em linha reta, a outra em curva exponencial. A distância aumenta a cada mês.' }],
  decisao: { caso: 'Davi precisa de uma bicicleta de R$ 1.000 para trabalhar e só consegue pagar daqui a 6 meses, de uma vez. Ele tem três caminhos.', p: 'Qual você escolheria?', o: [
    { t: 'Um tio empresta sem juros', bom: 'É o mais barato: devolve R$ 1.000.', olho: 'O custo pode ser a relação. Combine a data por escrito, mesmo em família.' },
    { t: 'Empréstimo a 2% ao mês, juros compostos', bom: 'Regra clara. Devolve R$ 1.126,16.', olho: 'Atraso traz multa e mais juros. Peça o custo total, com tarifas, antes de assinar.' },
    { t: 'Comprar na loja e pagar em 6 meses "sem juros", com preço 15% maior', bom: 'Aprovação fácil e valor conhecido desde o começo.', olho: 'O juro está escondido no preço: custa R$ 1.150, mais que o empréstimo.' }] },
},
{
  id: 'credito', n: 2, etapa: 'medio', titulo: 'Crédito e dívida', resumo: 'O custo que a parcela pequena esconde', min: 45,
  bncc: ['EM13MAT203', 'EM13MAT303'], objetivo: 'Separar juros e amortização, prever a quitação de uma dívida e comparar custo total.',
  teoria: [
    { t: 'Uma parcela tem duas partes', p: ['Uma parte paga os juros do período. A outra, chamada amortização, reduz a dívida. Se o pagamento só cobre os juros, a dívida não anda. Se não cobre nem os juros, ela cresce.'], formula: 'amortização = parcela − juros do mês' },
    { t: 'Custo total, não valor da parcela', p: ['Aumentar o prazo diminui a parcela e aumenta o total pago. O Custo Efetivo Total, o CET, junta juros, tarifas, seguros e tributos em uma taxa só. É ele que permite comparar duas propostas.'] },
    { t: 'Crédito ruim e crédito útil', p: ['Crédito pode antecipar algo que gera valor, como uma ferramenta de trabalho. Fica perigoso quando cobre o gasto do mês, porque o mês seguinte já começa menor. O rotativo do cartão costuma estar entre as opções mais caras.'] },
  ],
  termos: [['Amortização', 'A parte do pagamento que reduz a dívida.'], ['CET', 'Custo Efetivo Total: a taxa com tudo incluído.'], ['Renda comprometida', 'A parte da renda que já tem parcela marcada.']],
  exemplo: { t: 'Dívida de R$ 1.000 a 10% ao mês, pagando R$ 150', linhas: [['Juros do mês', 'R$ 100,00'], ['Amortização: 150 − 100', 'R$ 50,00'], ['Dívida depois do pagamento', 'R$ 950,00']], nota: 'Dos R$ 150 pagos, só um terço reduziu a dívida.' },
  figura: { t: 'Para onde foram os R$ 150', barras: [['Juros', 100, 'R$ 100', 'ruim'], ['Reduziu a dívida', 50, 'R$ 50', 'azul']] },
  pratica: {
    titulo: 'Quite a dívida', texto: 'Não há novas compras. O pagamento acontece no fim de cada mês, depois dos juros.',
    controles: [
      { id: 'd', rot: 'Dívida', min: 200, max: 5000, step: 100, v: 1200, f: R0 },
      { id: 'i', rot: 'Juros ao mês', min: 1, max: 15, step: 0.5, v: 8, f: P },
      { id: 'p', rot: 'Pagamento por mês', min: 20, max: 1000, step: 10, v: 110, f: R0 }],
    calc(v) {
      const x = F.divida(v.d, v.i, v.p), s = x.saldos;
      return { nums: x.quita ? [['Tempo para quitar', meses(x.meses)], ['Total pago', R(x.pago)], ['Só de juros', R(x.juros), P(x.juros / v.d * 100, 0) + ' da dívida']] : [['Tempo para quitar', 'Nunca', 'o pagamento não vence os juros', 'ruim'], ['Juros do 1º mês', R(v.d * v.i / 100)], ['Dívida em 24 meses', R(s[24]), '', 'ruim']],
        graf: { tipo: 'linhas', eixo: 'meses', x: faixa(s.length - 1), series: [['Dívida', s, x.quita ? 'azul' : 'ruim']] } };
    },
    desafio: 'Com dívida de R$ 1.200 a 8% ao mês, ache o menor pagamento que quita tudo em até 12 meses.',
    ok: (v) => v.d === 1200 && v.i === 8 && (F.divida(1200, 8, v.p).meses || 999) <= 12 && (F.divida(1200, 8, v.p - 10).meses || 999) > 12,
    limite: 'Modelo simplificado, com taxas fictícias. Contratos reais têm multa, tarifas e tributos. No cartão, a Lei 14.690/2023 limita juros e encargos a 100% da dívida original, e este simulador não aplica esse teto.',
  },
  questoes: [
    { p: 'Uma dívida de R$ 1.000 cobra 10% ao mês. No fim do mês, depois dos juros, a pessoa paga R$ 150. Quanto ela ainda deve?', o: ['R$ 850', 'R$ 935', 'R$ 1.100', 'R$ 950'], c: 3, e: ['Faltaram os juros do mês, de R$ 100.', 'Você descontou o pagamento antes dos juros. Aqui eles vêm primeiro.', 'Faltou descontar o pagamento de R$ 150.', ''], r: '1.000 + 100 − 150 = 950.' },
    { p: 'Na mesma dívida, o que acontece se ela pagar exatamente R$ 100 todo mês?', o: ['Quita em 10 meses', 'A dívida nunca diminui', 'Quita em cerca de 11 meses', 'A dívida cai pela metade em 5 meses'], c: 1, e: ['Isso valeria sem juros.', '', 'Os R$ 100 vão inteiros para os juros. Nada amortiza.', 'Não há amortização, então o saldo não cai.'], r: 'Juros de 10% sobre 1.000 são 100. O pagamento cobre só os juros.' },
    { p: 'Uma TV custa R$ 1.500 à vista ou 10 parcelas de R$ 180. Quanto o parcelado acrescenta sobre o preço à vista?', o: ['20%', '12%', '30%', '18%'], c: 0, e: ['', 'Compare o acréscimo de R$ 300 com 1.500.', 'R$ 300 é o acréscimo em reais, não em porcentagem.', '18% não sai desta conta. Total parcelado: 1.800.'], r: '10 × 180 = 1.800. Acréscimo de 300, e 300 ÷ 1.500 = 20%. É o acréscimo do plano inteiro, e não a taxa por mês.' },
    { p: 'Renda de R$ 2.000 e parcelas de R$ 380 por mês. Se assumir mais uma de R$ 260, quanto da renda fica comprometido?', o: ['13%', '19%', '32%', '64%'], c: 2, e: ['Essa é só a parcela nova.', 'Essas são só as parcelas antigas.', '', 'R$ 640 é o total em reais. Divida pela renda.'], r: '(380 + 260) ÷ 2.000 = 0,32.' }],
  decisao: { caso: 'Você deve R$ 1.000 no cartão, a 12% ao mês, e tem R$ 600 guardados que rendem 0,8% ao mês.', p: 'O que você faria?', o: [
    { t: 'Usar R$ 500 da reserva e atacar o resto', bom: 'Deixa de pagar cerca de R$ 60 no próximo mês. Nenhuma aplicação comum rende isso.', olho: 'Sobra uma reserva de R$ 100. Refaça a reserva assim que a dívida acabar.' },
    { t: 'Trocar por um empréstimo a 4% ao mês', bom: 'A mesma dívida passa a custar um terço em juros.', olho: 'Só funciona se o cartão parar de ser usado. Senão viram duas dívidas. Compare pelo CET.' },
    { t: 'Pagar o mínimo e manter a reserva', bom: 'Mantém dinheiro à mão para emergência.', olho: 'Os R$ 600 rendem cerca de R$ 5, enquanto o cartão cobra cerca de R$ 120 de juros no mês.' }] },
},
{
  id: 'inflacao', n: 3, etapa: 'medio', titulo: 'Inflação e poder de compra', resumo: 'O mesmo dinheiro compra menos', min: 45,
  bncc: ['EM13MAT104'], objetivo: 'Interpretar um índice de preços e calcular ganho real.',
  teoria: [
    { t: 'O que a inflação mede', p: ['Inflação é o aumento geral dos preços. No Brasil, o índice oficial é o IPCA, calculado pelo IBGE a partir de uma cesta de produtos e serviços. Cada item tem um peso, de acordo com o quanto as famílias gastam com ele.'] },
    { t: 'A sua inflação pode ser outra', p: ['O índice é uma média. Quem gasta grande parte da renda com comida sente mais quando a comida sobe. Por isso duas famílias vivem inflações diferentes no mesmo mês.'] },
    { t: 'Ganho nominal e ganho real', p: ['Se um dinheiro rendeu 10% e os preços subiram 6%, o ganho real não é 4%. É preciso dividir, porque o dinheiro maior será gasto com preços também maiores.'], formula: '1 + ganho real = (1 + rendimento) ÷ (1 + inflação)' },
  ],
  termos: [['IPCA', 'Índice de preços oficial, calculado pelo IBGE.'], ['Nominal', 'O número sem descontar a inflação.'], ['Real', 'O número já descontada a inflação.']],
  exemplo: { t: 'Salário subiu 4% e a inflação foi de 6%', linhas: [['Dinheiro na mão', '× 1,04'], ['Preços', '× 1,06'], ['Poder de compra: 1,04 ÷ 1,06', '0,981'], ['Resultado real', '−1,9%']], nota: 'O salário aumentou no papel e diminuiu no mercado.' },
  figura: { t: 'Com inflação de 6% ao ano, quanto compram R$ 100', barras: [['Hoje', 100, 'R$ 100', 'azul'], ['Em 5 anos', 74.73, 'R$ 75', 'azul'], ['Em 10 anos', 55.84, 'R$ 56', 'azul']] },
  pratica: {
    titulo: 'Compare rendimento e preços', texto: 'Uma linha é o seu dinheiro. A cinza é quanto passa a custar o que hoje custa o mesmo valor.',
    controles: [
      { id: 'c', rot: 'Dinheiro hoje', min: 500, max: 20000, step: 500, v: 1000, f: R0 },
      { id: 'inf', rot: 'Inflação ao ano', min: 0, max: 15, step: 0.5, v: 6, f: P },
      { id: 'r', rot: 'Rendimento ao ano', min: 0, max: 20, step: 0.5, v: 5, f: P },
      { id: 'n', rot: 'Tempo', min: 1, max: 30, step: 1, v: 10, f: (n) => n === 1 ? '1 ano' : n + ' anos' }],
    calc(v) {
      const g = F.real(v.r, v.inf), fim = F.composto(v.c, v.r, v.n), preco = F.composto(v.c, v.inf, v.n);
      return { nums: [['Ganho real ao ano', P(g, 2), '', g < 0 ? 'ruim' : ''], ['Dinheiro no fim', G(fim)], ['Vale, em preços de hoje', G(fim / Math.pow(1 + v.inf / 100, v.n))]],
        graf: { tipo: 'linhas', eixo: 'anos', x: faixa(v.n), series: [['Dinheiro', faixa(v.n).map((m) => F.composto(v.c, v.r, m)), g < 0 ? 'ruim' : 'azul'], ['Preços', faixa(v.n).map((m) => F.composto(v.c, v.inf, m)), 'cinza']] } };
    },
    desafio: 'Com inflação de 6% ao ano, ache o menor rendimento que garante ganho real de pelo menos 3% ao ano.',
    ok: (v) => v.inf === 6 && F.real(v.r, 6) >= 3 && F.real(v.r - 0.5, 6) < 3,
    limite: 'Números fictícios. A inflação real varia todo ano e é publicada pelo IBGE.',
  },
  questoes: [
    { p: 'Um produto custa R$ 100 e a inflação é de 5% ao ano por dois anos. Se ele acompanhar a inflação, quanto custará?', o: ['R$ 110,00', 'R$ 110,25', 'R$ 105,00', 'R$ 125,00'], c: 1, e: ['Faltou o aumento do segundo ano sobre o preço que já subiu.', '', 'Esse é o preço depois de um ano.', 'Você multiplicou 5 por 5. Os aumentos são sucessivos: 1,05 × 1,05.'], r: '100 × 1,05² = 110,25.' },
    { p: 'O salário subiu 4% em um ano com inflação de 6%. O poder de compra:', o: ['subiu 4%', 'subiu 10%', 'caiu cerca de 1,9%', 'ficou igual'], c: 2, e: ['Esse é o aumento nominal, sem olhar os preços.', 'Somar não faz sentido: a alta dos preços reduz o ganho do salário.', '', 'Para ficar igual, o salário teria de subir 6%.'], r: '1,04 ÷ 1,06 = 0,981, uma queda de cerca de 1,9%.' },
    { p: 'Uma aplicação rendeu 10% em um ano com inflação de 6%. O ganho real foi de:', o: ['cerca de 3,8%', '4%', '16%', '6%'], c: 0, e: ['', 'Subtrair dá uma aproximação. O valor exato vem da divisão.', 'Você somou. A inflação reduz o ganho.', 'Essa é a inflação.'], r: '1,10 ÷ 1,06 = 1,0377, ou 3,77%.' },
    { p: 'Uma família gasta 40% da renda com comida, que subiu 10%, e 60% com o resto, que subiu 3%. Qual foi a inflação dela?', o: ['6,5%', '13%', '3%', '5,8%'], c: 3, e: ['Essa é a média simples. Os pesos são diferentes.', 'Você somou os aumentos.', 'Faltou o peso da comida.', ''], r: '0,40 × 10% + 0,60 × 3% = 4% + 1,8% = 5,8%.' }],
  decisao: { caso: 'Você tem R$ 3.000 para uma viagem daqui a dois anos. A inflação está em 6% ao ano.', p: 'O que fazer com o dinheiro até lá?', o: [
    { t: 'Deixar em casa', bom: 'Fica sempre à mão e sem burocracia.', olho: 'Em dois anos, compra o equivalente a cerca de R$ 2.670 de hoje. E há risco de perda ou roubo.' },
    { t: 'Aplicar em algo de baixo risco que renda perto da inflação', bom: 'Tende a manter o poder de compra e continua disponível.', olho: 'Confira imposto, prazo de resgate e quem garante o dinheiro.' },
    { t: 'Comprar passagem e hospedagem já', bom: 'Trava o preço de hoje.', olho: 'Dois anos é muito tempo: veja regras de cancelamento e o risco de a empresa fechar.' }] },
},
{
  id: 'reserva', n: 4, etapa: 'medio', titulo: 'Reserva de emergência', resumo: 'O dinheiro que evita a dívida', min: 45,
  bncc: ['EM13MAT203'], objetivo: 'Dimensionar uma reserva pelo gasto essencial e pelo risco da renda, e planejar o prazo.',
  teoria: [
    { t: 'Para que ela serve', p: ['A reserva cobre o que não dá para prever: perda de renda, saúde, conserto urgente. Ela não existe para render muito. Existe para que um imprevisto não vire uma dívida cara.'] },
    { t: 'Quanto guardar', p: ['O tamanho depende do gasto essencial, não do salário. Uma referência comum é de 3 a 6 meses desse gasto. Quem tem renda variável, como autônomos, costuma precisar de mais.'], formula: 'meta = gasto essencial × meses de proteção' },
    { t: 'Onde deixar', p: ['Dois critérios vêm antes do rendimento: liquidez, que é a rapidez para virar dinheiro na mão, e baixo risco, para não estar em queda no dia em que você precisar.'] },
  ],
  termos: [['Liquidez', 'A facilidade de transformar em dinheiro sem perder valor.'], ['Gasto essencial', 'O que não dá para cortar em um mês ruim.'], ['Renda variável do trabalho', 'Ganho que muda todo mês, como comissão e bico.']],
  exemplo: { t: 'Meta para gasto essencial de R$ 1.600', linhas: [['4 meses de proteção', '1.600 × 4'], ['Meta', 'R$ 6.400'], ['Já guardado', 'R$ 1.000'], ['Guardando R$ 300 por mês', '18 meses']], nota: 'Falta 5.400, e 5.400 ÷ 300 = 18.' },
  figura: { t: 'Tempo para juntar os R$ 5.400 que faltam', barras: [['R$ 200 por mês', 27, '27 meses', 'cinza'], ['R$ 300 por mês', 18, '18 meses', 'azul'], ['R$ 450 por mês', 12, '12 meses', 'amarelo']] },
  pratica: {
    titulo: 'Planeje a sua reserva', texto: 'O rendimento ficou de fora para a conta ser conservadora.',
    controles: [
      { id: 'e', rot: 'Gasto essencial por mês', min: 400, max: 5000, step: 100, v: 1600, f: R0 },
      { id: 'm', rot: 'Meses de proteção', min: 1, max: 12, step: 1, v: 4, f: meses },
      { id: 't', rot: 'Já guardado', min: 0, max: 10000, step: 100, v: 1000, f: R0 },
      { id: 'g', rot: 'Guardar por mês', min: 10, max: 2000, step: 10, v: 300, f: R0 }],
    calc(v) {
      const meta = v.e * v.m, n = F.mesesParaMeta(meta, v.t, v.g), t = Math.max(1, Math.min(n, 240));
      return { nums: [['Meta', R0(meta)], ['Tempo até a meta', n === 0 ? 'Meta cumprida' : meses(n)], ['Proteção de hoje', P(v.t / v.e, 1).replace('%', '') + (Math.round(v.t / v.e * 10) >= 20 || Math.round(v.t / v.e * 10) === 0 ? ' meses' : ' mês'), 'o que o guardado cobre']], frase: n > 240 ? 'O gráfico mostra só os primeiros 20 anos.' : '',
        graf: { tipo: 'linhas', eixo: 'meses', x: faixa(t), series: [['Guardado', faixa(t).map((k) => Math.min(Math.max(meta, v.t), v.t + v.g * k)), 'azul'], ['Meta', faixa(t).map(() => meta), 'cinza']] } };
    },
    desafio: 'Mantendo gasto de R$ 1.600, 4 meses de proteção e R$ 1.000 guardados, ache o menor valor mensal que cumpre a meta em até 12 meses.',
    ok: (v) => v.e === 1600 && v.m === 4 && v.t === 1000 && v.g === 450,
    limite: 'Conta sem rendimento e sem inflação.',
  },
  questoes: [
    { p: 'Uma pessoa gasta R$ 2.300 por mês, dos quais R$ 700 dá para cortar em uma emergência. Qual é a meta para 4 meses de proteção?', o: ['R$ 9.200', 'R$ 2.800', 'R$ 6.400', 'R$ 6.900'], c: 2, e: ['Você incluiu os R$ 700 que podem ser cortados.', 'Essa é a parte que pode ser cortada, vezes 4.', '', 'Você contou 3 meses do gasto total. São 4 meses do essencial.'], r: '(2.300 − 700) × 4 = 6.400.' },
    { p: 'Meta de R$ 6.400, com R$ 1.000 já guardados. Guardando R$ 300 por mês, em quantos meses ela chega lá?', o: ['18', '22', '25', '12'], c: 0, e: ['', 'Você esqueceu de descontar os R$ 1.000 já guardados: 6.400 ÷ 300.', 'Você somou os R$ 1.000 em vez de descontar.', 'Esse seria o prazo guardando R$ 450 por mês.'], r: '(6.400 − 1.000) ÷ 300 = 18.' },
    { p: 'Qual lugar combina mais com uma reserva de emergência?', o: ['Ações de uma empresa que vem subindo', 'Uma aplicação que rende mais e só libera em 3 anos', 'Um terreno', 'Uma aplicação de baixo risco com resgate no mesmo dia'], c: 3, e: ['Pode estar em queda no dia em que você precisar.', 'O rendimento é maior, mas o dinheiro fica preso.', 'Vender um terreno pode levar meses.', ''], r: 'Liquidez e baixo risco vêm antes do rendimento.' },
    { p: 'Duas pessoas têm o mesmo gasto essencial. Uma é servidora pública. A outra é fotógrafa autônoma. Quem precisa de uma reserva maior?', o: ['A servidora, porque ganha todo mês', 'A fotógrafa, porque a renda dela varia mais', 'As duas precisam da mesma', 'Nenhuma, se tiverem cartão de crédito'], c: 1, e: ['Renda estável diminui o risco, não aumenta.', '', 'O gasto é igual, mas o risco de ficar sem renda é diferente.', 'Cartão é dívida, não reserva.'], r: 'O gasto define o valor de cada mês. O risco da renda define quantos meses.' }],
  decisao: { caso: 'Sua reserva tem R$ 2.000, metade da meta. Um amigo vende por R$ 1.500 um notebook que você usaria para estudar e fazer trabalhos pagos.', p: 'O que você faria?', o: [
    { t: 'Comprar com a reserva', bom: 'Preço bom, e o notebook pode gerar renda.', olho: 'Oportunidade não é emergência. Se comprar, defina em quantos meses repõe os R$ 1.500.' },
    { t: 'Propor pagar em 3 vezes, com a renda do mês', bom: 'Preserva a reserva e testa se cabe no orçamento.', olho: 'São R$ 500 por mês. Combine por escrito, mesmo entre amigos.' },
    { t: 'Recusar e seguir até completar a meta', bom: 'Mantém o plano e a proteção.', olho: 'Pode sair caro se a falta do notebook atrapalhar estudo ou renda. Reserva é meio, não fim.' }] },
},
{
  id: 'investimentos', n: 5, etapa: 'medio', titulo: 'Investimentos e risco', resumo: 'Renda fixa, ações, ETFs e BDRs sem mistério', min: 50,
  bncc: ['EM13MAT106', 'EM13MAT203'], objetivo: 'Relacionar risco, retorno e liquidez e avaliar uma carteira em cenários diferentes.',
  teoria: [
    { t: 'Emprestar ou ser sócio', p: ['Na renda fixa, você empresta dinheiro a um banco, a uma empresa ou ao governo, com uma regra de rendimento combinada. Na renda variável, você compra uma parte de algo, como uma empresa, e o resultado depende de como ela vai.'] },
    { t: 'Ação, ETF e BDR', p: ['Ação é uma fração de uma empresa. ETF é um fundo negociado em bolsa que costuma acompanhar um índice, então uma cota já reúne vários ativos. BDR é um recibo negociado no Brasil que representa um ativo do exterior, por isso também sofre com a variação do câmbio.'] },
    { t: 'Risco, retorno e diversificação', p: ['Quem promete retorno alto sem risco está escondendo o risco. Diversificar é não depender de um só resultado: diminui o estrago de uma escolha ruim, mas não elimina perdas.', 'Do rendimento ainda saem impostos e taxas. O ganho real é o que sobra depois de descontar a inflação do período. Alguns produtos de renda fixa têm garantia do FGC, até um limite. Ações, ETFs e BDRs não têm.', 'Renda fixa também tem risco: quem deve pode não pagar, e vender antes do prazo pode dar perda.'], formula: 'retorno da carteira = soma de (peso × retorno) de cada parte' },
  ],
  termos: [['Volatilidade', 'O quanto o valor sobe e desce no caminho.'], ['ETF', 'Fundo negociado em bolsa que costuma seguir um índice.'], ['BDR', 'Recibo, no Brasil, de um ativo do exterior.']],
  exemplo: { t: 'Carteira de R$ 1.000 em um ano ruim', linhas: [['70% em renda fixa, rendendo 10%', '+ R$ 70'], ['30% em ações, caindo 20%', '− R$ 60'], ['Resultado', '+ R$ 10, ou 1%']], nota: 'Só com ações, a perda seria de R$ 200.' },
  figura: { t: 'Depois de cair, quanto precisa subir para voltar', barras: [['Caiu 10%', 11.1, '+11,1%', 'azul'], ['Caiu 30%', 42.9, '+42,9%', 'azul'], ['Caiu 50%', 100, '+100%', 'ruim']] },
  pratica: {
    titulo: 'Teste uma carteira em três cenários', texto: 'A parte fixa rende 10% no ano. A variável pode cair 30%, subir 12% ou subir 45%. Ninguém sabe antes qual ano virá.',
    controles: [
      { id: 'c', rot: 'Valor investido', min: 500, max: 20000, step: 500, v: 5000, f: R0 },
      { id: 'x', rot: 'Parte em renda variável', min: 0, max: 100, step: 5, v: 60, f: P }],
    calc(v) {
      const k = F.carteira(v.c, v.x);
      return { nums: k.map((z) => [z.nome, R0(z.final), (z.ret >= 0 ? '+' : '−') + P(Math.abs(z.ret)), z.ret < 0 ? 'ruim' : '']),
        graf: { tipo: 'barras', base: v.c, rotBase: 'Investido', itens: k.map((z) => [z.nome, z.final, R0(z.final), z.ret < 0 ? 'ruim' : 'azul']) } };
    },
    desafio: 'Ache a maior parte em renda variável em que o ano ruim não tira mais que 5% do total.',
    ok: (v) => v.x === 35,
    limite: 'Três cenários inventados, para comparar, com a renda fixa paga em dia. Não são previsão nem recomendação de investimento.',
  },
  questoes: [
    { p: 'Uma ação caiu 50%. Quanto precisa subir para voltar ao preço inicial?', o: ['50%', '100%', '75%', '150%'], c: 1, e: ['50% do preço menor não recuperam a perda. De 100 para 50, depois 75.', '', 'De 50, subir 75% leva a 87,50.', 'Passaria do preço inicial.'], r: 'De 100 para 50. Para voltar a 100, o preço precisa dobrar.' },
    { p: 'R$ 5.000 renderam 10% em um ano. Sobre o ganho incide imposto fictício de 20%. Qual é o valor final?', o: ['R$ 5.500', 'R$ 4.400', 'R$ 5.300', 'R$ 5.400'], c: 3, e: ['Faltou o imposto sobre o ganho.', 'Você cobrou o imposto sobre tudo. Ele incide só sobre o ganho.', 'O imposto é 20% de 500, que são R$ 100.', ''], r: 'Ganho: 500. Imposto: 100. Final: 5.000 + 400 = 5.400.' },
    { p: 'Qual frase descreve melhor um ETF?', o: ['Fundo negociado em bolsa que costuma acompanhar um índice', 'Empréstimo ao governo com taxa combinada', 'Recibo de um ativo do exterior', 'Conta com garantia do FGC'], c: 0, e: ['', 'Isso descreve um título público.', 'Isso descreve um BDR.', 'ETFs não têm essa garantia.'], r: 'Uma cota de ETF reúne vários ativos de um índice.' },
    { p: 'Carteira com 70% em renda fixa, que rendeu 10%, e 30% em ações, que caíram 20%. O resultado do ano foi:', o: ['queda de 10%', 'ganho de 7%', 'ganho de 1%', 'queda de 5%'], c: 2, e: ['Você somou os retornos sem usar os pesos.', 'Essa é só a parte da renda fixa.', '', 'Essa é a média simples. Os pesos são 70% e 30%.'], r: '0,70 × 10% − 0,30 × 20% = 7% − 6% = 1%.' }],
  decisao: { caso: 'Você juntou R$ 2.000 e já tem uma pequena reserva. Pretende usar o dinheiro para se mudar e começar a faculdade.', p: 'A mudança é daqui a um ano. Onde deixar?', o: [
    { t: 'Tudo em renda variável', bom: 'Tem a maior chance de um ganho alto.', olho: 'Um ano é pouco para se recuperar de uma queda. Um ano ruim pode adiar a mudança.' },
    { t: 'Tudo em baixo risco, com resgate até a data', bom: 'O valor estará lá quando for preciso.', olho: 'O ganho é menor, e o prazo tem de terminar antes da mudança. Confira o imposto.' },
    { t: 'Maior parte em baixo risco e uma parte pequena em um ETF', bom: 'Permite aprender com risco limitado.', olho: 'Só coloque na parte variável o que não faria falta na mudança.' }] },
},
{
  id: 'imovel', n: 6, etapa: 'medio', titulo: 'Comprar ou alugar e investir', resumo: 'Financiamento, aluguel e o custo de cada escolha', min: 50,
  bncc: ['EM13MAT203', 'EM13MAT303'], objetivo: 'Comparar sistemas de financiamento e avaliar uma decisão longa com as mesmas condições dos dois lados.',
  teoria: [
    { t: 'Dois jeitos de financiar', p: ['No sistema PRICE sem correção, a parcela é fixa: começa com muito juro e pouca amortização. No SAC, a amortização é fixa, então a parcela começa maior e diminui. Com a mesma taxa e o mesmo prazo, o SAC paga menos juros no total.', 'Nos contratos reais, a dívida costuma ser corrigida por um índice, como a TR, e a parcela inclui seguros. Por isso ela pode mudar. Aqui usamos o modelo sem correção.'], formula: 'PRICE: parcela = V × i ÷ (1 − (1 + i)⁻ⁿ)' },
    { t: 'Alugar não é jogar dinheiro fora', p: ['Aluguel paga o uso de um imóvel. Juros pagam o uso do dinheiro do banco. Os dois são custos. Quem compra também arca com imposto, manutenção e o dinheiro parado na entrada.'] },
    { t: 'Como comparar com justiça', p: ['As duas pessoas precisam gastar o mesmo por mês. Quem aluga investe a entrada e a diferença entre os gastos, todo mês. Sem essa disciplina, a conta do aluguel não se cumpre.', 'No fim, compara-se o patrimônio: de um lado, o imóvel menos a dívida; do outro, o dinheiro investido. Há ainda o que a conta não mede, como estabilidade e liberdade para mudar.'] },
  ],
  termos: [['Entrada', 'A parte paga na hora, que diminui o financiamento.'], ['SAC', 'Sistema de amortização constante.'], ['Custo de oportunidade', 'O que o dinheiro renderia se fosse usado de outro jeito.']],
  exemplo: { t: 'R$ 12.000 em 12 meses, a 1% ao mês', linhas: [['PRICE: parcela fixa', 'R$ 1.066,19'], ['PRICE: total pago', 'R$ 12.794,23'], ['SAC: primeira e última parcela', 'R$ 1.120 e R$ 1.010'], ['SAC: total pago', 'R$ 12.780,00']], nota: 'Em um ano a diferença é pequena. Em 30 anos, ela pesa.' },
  figura: { t: 'R$ 240.000 em 30 anos a 0,9% ao mês: total de juros', barras: [['PRICE', 569776, 'R$ 570 mil', 'cinza'], ['SAC', 389880, 'R$ 390 mil', 'azul']] },
  pratica: {
    titulo: 'Compare os dois caminhos', texto: 'O gráfico mostra o patrimônio de cada pessoa ao longo dos anos.',
    controles: [
      { id: 'preco', rot: 'Preço do imóvel', min: 100000, max: 1000000, step: 10000, v: 300000, f: R0 },
      { id: 'entrada', rot: 'Entrada', min: 10, max: 80, step: 5, v: 20, f: P },
      { id: 'taxa', rot: 'Juros do financiamento ao mês', min: 0.3, max: 1.5, step: 0.05, v: 0.9, f: (x) => P(x, 2) },
      { id: 'anos', rot: 'Prazo', min: 5, max: 35, step: 1, v: 30, f: (n) => n + ' anos' },
      { id: 'aluguel', rot: 'Aluguel no primeiro ano', min: 500, max: 6000, step: 100, v: 1500, f: R0 },
      { id: 'valoriza', rot: 'Valorização do imóvel ao ano', min: 0, max: 12, step: 0.5, v: 4, f: P },
      { id: 'rende', rot: 'Rendimento de quem investe, ao mês', min: 0.2, max: 1.2, step: 0.05, v: 0.8, f: (x) => P(x, 2) }],
    escolha: { id: 'tipo', rot: 'Sistema', o: [['price', 'PRICE'], ['sac', 'SAC']], v: 'price' },
    calc(v) {
      const x = F.comprarOuInvestir({ ...v, custo: 1 }), c = x.compra[v.anos], a = x.aluga[v.anos];
      return { nums: [['Quem compra termina com', M(c), 'imóvel e o que investiu'], ['Quem aluga termina com', M(a), 'dinheiro investido'], [v.tipo === 'sac' ? 'Primeira parcela' : 'Parcela', R(x.primeira.parcela), v.tipo === 'sac' ? 'a última é ' + R(x.ultima.parcela) : 'fixa']],
        graf: { tipo: 'linhas', eixo: 'anos', x: faixa(v.anos), series: [['Compra', x.compra, 'azul'], ['Aluga', x.aluga, 'amarelo']] },
        frase: (c >= a ? 'Nestas condições, comprar termina na frente por ' : 'Nestas condições, alugar e investir termina na frente por ') + R0(Math.abs(c - a)) + '.' };
    },
    desafio: 'Volte aos valores iniciais e mude um único controle até o resultado se inverter. Qual deles pesa mais?',
    ok(v) { const ini = { preco: 300000, entrada: 20, taxa: 0.9, anos: 30, aluguel: 1500, valoriza: 4, rende: 0.8, tipo: 'price' }; return Object.keys(ini).filter((k) => ini[k] !== v[k]).length === 1 && F.comprarOuInvestir({ ...v, custo: 1 }).vence === 'compra'; },
    limite: 'Taxas fictícias. Inclui custo de dono de 1% do imóvel ao ano e aluguel reajustado em 4% ao ano. Os valores são do futuro, sem descontar a inflação. Não inclui correção da dívida, imposto de compra, cartório, seguro, condomínio nem imposto sobre o investimento.',
  },
  questoes: [
    { p: 'No SAC, R$ 120.000 são financiados em 100 meses a 1% ao mês. Qual é a primeira parcela?', o: ['R$ 1.200', 'R$ 1.212', 'R$ 2.400', 'R$ 1.320'], c: 2, e: ['Essa é só a amortização: 120.000 ÷ 100.', 'Os juros incidem sobre toda a dívida, não sobre a amortização.', '', 'Refaça os juros: 1% de 120.000.'], r: 'Amortização 1.200 + juros de 1% sobre 120.000, que são 1.200.' },
    { p: 'No PRICE, R$ 100.000 em 360 meses a 1% ao mês dão parcela de R$ 1.028,61. Quanto a primeira parcela reduz a dívida?', o: ['R$ 28,61', 'R$ 1.028,61', 'R$ 277,78', 'R$ 1.000,00'], c: 0, e: ['', 'Essa é a parcela inteira. A maior parte dela é juro.', 'Essa seria a amortização no SAC: 100.000 ÷ 360.', 'Esses são os juros do primeiro mês.'], r: 'Juros: 1% de 100.000 = 1.000. Sobram 28,61 para amortizar.' },
    { p: 'Um imóvel de R$ 300.000 é alugado por R$ 1.500 ao mês. O aluguel representa quanto do valor do imóvel por mês?', o: ['5%', '0,5%', '2%', '0,05%'], c: 1, e: ['5% seriam R$ 15.000.', '', '2% seriam R$ 6.000.', '0,05% seriam R$ 150.'], r: '1.500 ÷ 300.000 = 0,005 = 0,5%.' },
    { p: 'Para a comparação ser justa, quem aluga precisa:', o: ['gastar no lazer o que sobra do aluguel', 'morar em um imóvel pior', 'comparar só a parcela com o aluguel', 'investir a entrada e a diferença mensal entre os gastos'], c: 3, e: ['Assim sobra menos patrimônio, e a comparação perde o sentido.', 'O imóvel deve ser equivalente nos dois casos.', 'Faltam a entrada, o custo de dono e a valorização.', ''], r: 'Os dois precisam gastar o mesmo por mês. A diferença vira investimento.' }],
  decisao: { caso: 'Um casal tem R$ 60.000 para a entrada. Os dois estão empregados, mas um deles pode ser transferido de cidade em até três anos.', p: 'O que você aconselharia?', o: [
    { t: 'Comprar agora', bom: 'Traz estabilidade e trava o preço de hoje.', olho: 'Vender cedo sai caro: custos de compra e venda e quase nenhuma amortização no início.' },
    { t: 'Alugar por três anos e investir a entrada', bom: 'Mantém a liberdade enquanto a transferência não se define.', olho: 'Só funciona se a entrada ficar mesmo investida e a diferença for guardada todo mês.' },
    { t: 'Comprar e alugar para outra pessoa se precisarem mudar', bom: 'Mantém o imóvel como patrimônio.', olho: 'O aluguel pode não cobrir a parcela, e há meses sem inquilino. Faça a conta com folga.' }] },
},
{
  id: 'golpes', n: 7, etapa: 'medio', titulo: 'Golpes e apostas', resumo: 'Como a pressa e a sorte viram negócio', min: 45,
  bncc: ['EM13MAT106'], objetivo: 'Reconhecer sinais de fraude e calcular o valor esperado de uma aposta.',
  teoria: [
    { t: 'O golpe ataca a pressa', p: ['A maioria dos golpes não invade sistemas. Ela convence pessoas. Os sinais se repetem: urgência, ganho garantido, pagamento adiantado, pedido de segredo e contato fora do canal oficial.'] },
    { t: 'Pirâmide não fecha a conta', p: ['Em uma pirâmide, o dinheiro de quem entra paga quem entrou antes. Se cada pessoa precisa trazer cinco, o décimo nível exige quase 10 milhões de participantes. Quando faltam novatos, o esquema quebra, e a maioria perde.'] },
    { t: 'Valor esperado', p: ['O valor esperado é a média do resultado se a aposta se repetisse muitas vezes. Em apostas comerciais ele é negativo para quem joga, porque a empresa precisa ficar com uma parte. Rodadas anteriores não mudam a chance da próxima.'], formula: 'valor esperado = soma de (chance × resultado)' },
  ],
  termos: [['Engenharia social', 'Manipular uma pessoa para conseguir dinheiro ou dados.'], ['Margem da casa', 'A parte que a empresa retém, em média, de cada aposta.'], ['Falácia do jogador', 'Achar que o azar passado aumenta a chance de sorte.']],
  exemplo: { t: 'Aposta de R$ 100 que paga 1,8 vez, com 50% de chance', linhas: [['Se ganhar: recebe R$ 180', '50% × 180 = 90'], ['Se perder: recebe zero', '50% × 0 = 0'], ['Volta em média', 'R$ 90'], ['Perda média por aposta', 'R$ 10']], nota: 'Uma pessoa pode ganhar hoje. A média, com o tempo, joga contra ela.' },
  figura: { t: 'R$ 100 reapostados, com volta média de 90%', barras: [['Depois de 1 rodada', 90, 'R$ 90', 'azul'], ['Depois de 5', 59.05, 'R$ 59', 'azul'], ['Depois de 10', 34.87, 'R$ 35', 'ruim'], ['Depois de 20', 12.16, 'R$ 12', 'ruim']] },
  pratica: {
    tipo: 'mensagens', titulo: 'Golpe ou não?', texto: 'Leia cada mensagem e decida. O motivo aparece depois da sua resposta.',
    mensagens: [
      { de: 'Número desconhecido', t: 'Oi, mãe, troquei de número. Preciso pagar uma conta hoje e meu banco travou. Faz um Pix de R$ 850 pra mim?', golpe: true, m: 'Número novo, urgência e pedido de dinheiro. Ligue para o número antigo antes de qualquer coisa.' },
      { de: 'Operadora', t: 'Sua fatura de R$ 62,00 vence dia 10. Consulte pelo aplicativo oficial.', golpe: false, m: 'Sem sinal claro de golpe: não traz link nem pede pagamento ali. Mesmo assim, abra o aplicativo por conta própria.' },
      { de: 'Entregas Express', t: 'Seu pacote foi retido. Pague a taxa de R$ 19,90 neste link em até 2 horas.', golpe: true, m: 'Prazo curto, link e valor baixo para você não pensar. Consulte o pedido no site da loja.' },
      { de: 'Grupo VIP', t: '3% ao dia, sem risco. Para sacar, você só precisa indicar dois amigos.', golpe: true, m: 'Ganho garantido e indicação obrigatória são sinais de pirâmide. A 3% ao dia, o dinheiro mais que dobraria em um mês.' },
      { de: 'RH Contrata', t: 'Parabéns, vaga aprovada! Envie R$ 45 para reservar seu exame admissional.', golpe: true, m: 'Emprego não cobra para contratar. O exame admissional é pago pela empresa.' },
      { de: 'Banco', t: 'Compra de R$ 214,90 no seu cartão. Se não reconhece, ligue para o número impresso no verso do cartão.', golpe: false, m: 'Sem sinal claro de golpe: manda você ao canal oficial, sem link. Use só o número do cartão, nunca um que venha na mensagem.' }],
    limite: 'Mensagens inventadas. Se apostar deixou de ser diversão para você ou alguém próximo, procure alguém de confiança ou a orientação da escola.',
  },
  questoes: [
    { p: 'Uma aposta de R$ 100 paga R$ 180 com 50% de chance e nada nos outros casos. Em média, cada aposta:', o: ['dá ganho de R$ 80', 'fica no zero a zero', 'dá perda de R$ 50', 'dá perda de R$ 10'], c: 3, e: ['Esse é o ganho quando dá certo. Falta contar a metade em que se perde.', 'Só ficaria no zero se pagasse R$ 200.', 'Falta contar o que volta quando se ganha.', ''], r: '0,5 × 180 = 90. Volta 90 de cada 100.' },
    { p: 'Uma moeda honesta deu cara cinco vezes seguidas. A chance de coroa na próxima é:', o: ['50%', 'maior que 50%, porque está atrasada', 'menor que 50%', 'quase 100%'], c: 0, e: ['', 'Esta é a falácia do jogador. A moeda não tem memória.', 'A moeda não tem memória para nenhum lado.', 'As jogadas anteriores não mudam a próxima.'], r: 'Os lançamentos são independentes.' },
    { p: 'Em uma pirâmide, cada pessoa traz 5. O primeiro nível tem 5 pessoas. Quantas o décimo nível precisa ter?', o: ['50', 'cerca de 9,8 milhões', 'cerca de 50 mil', 'cerca de 2 milhões'], c: 1, e: ['Você multiplicou 5 por 10. Cada nível multiplica o anterior.', '', 'O sétimo nível já passa de 78 mil.', 'Esse é o nono nível.'], r: '5¹⁰ = 9.765.625.' },
    { p: 'Você percebeu que acabou de fazer um Pix para um golpista. O que fazer primeiro?', o: ['Mandar mensagem pedindo o dinheiro de volta', 'Esperar para ver se a pessoa responde', 'Avisar o seu banco pelo canal oficial e contestar a transação', 'Apagar a conversa para não cair de novo'], c: 2, e: ['O golpista não vai devolver, e você perde tempo.', 'Cada minuto diminui a chance de bloquear o valor.', '', 'A conversa é prova. Guarde tudo.'], r: 'O banco pode acionar a devolução do Pix por fraude. Depois, registre boletim de ocorrência e guarde as provas.' }],
  decisao: { caso: 'Um amigo colocou R$ 500 em um "robô de investimento" que garante 10% ao mês. Ele já recebeu R$ 50 e quer que você entre.', p: 'Como você reage?', o: [
    { t: 'Entrar com pouco, só para testar', bom: 'Limita o valor que você pode perder.', olho: 'Receber no início é parte do golpe: serve para ganhar confiança e atrair mais gente.' },
    { t: 'Recusar e mostrar os sinais para ele', bom: 'Protege você e pode salvar o dinheiro dele.', olho: 'Ele pode ficar na defensiva. Pergunte quem é o responsável e se há registro na CVM.' },
    { t: 'Recusar e não comentar', bom: 'Evita uma discussão.', olho: 'Seu amigo continua em risco, e talvez leve outras pessoas junto.' }] },
});
}

/* Ensino médio: três temas novos. Fatos conferidos em 30/12/2026 (fontes no relatório da entrega).
   O que muda por lei ou por ano está com a data no texto, para a revisão anual ficar fácil. */
window.TEMAS = window.TEMAS || [];
{
const F = window.Fin, { R, R0, P } = window.Fmt;
const sinal = (x) => (x < 0 ? '−' : '') + R0(Math.abs(x));

// Um ano com carteira e um ano por conta própria. Contribuição de R$ 80 por mês é fictícia.
const CONTRIB = 80;
function anoDeTrabalho(v) {
  const liq = v.bruto - F.desconto(v.bruto), pagas = 13 + 1 / 3;
  return { mao: liq * pagas, fgts: v.bruto * 0.08 * pagas, conta: (12 - v.parado) * (v.fat - v.custo) - 12 * CONTRIB };
}
// Tabela FICTÍCIA de imposto sobre a renda: isento até 2.000, 10% até 4.000, 20% acima.
const impostoRenda = (x) => Math.max(0, Math.min(x, 4000) - 2000) * 0.10 + Math.max(0, x - 4000) * 0.20;
function impostos(v) {
  const renda = impostoRenda(v.renda), consumo = (v.renda - renda) * v.gasta / 100 * v.preco / 100;
  return { renda, consumo, total: renda + consumo };
}

window.TEMAS.push(
{
  id: 'contrato', n: 25, etapa: 'medio', titulo: 'Formas de trabalho', resumo: 'Estágio, carteira assinada e conta própria', min: 50,
  bncc: ['EM13MAT203'], objetivo: 'Comparar formas de trabalho pelo ano inteiro, somando o que entra, o que sai e o que protege.',
  teoria: [
    { t: 'Estágio: aprender no trabalho', p: ['O estágio faz parte da formação do estudante e não cria vínculo de emprego. A escola participa: ela assina o termo de compromisso junto com o estudante e a empresa. No ensino médio, o limite é de 6 horas por dia e 30 por semana.', 'No estágio não obrigatório, a empresa paga bolsa e auxílio-transporte. O estagiário tem seguro contra acidentes e, a partir de um ano, 30 dias de recesso. Em estágios mais curtos, o recesso é proporcional. Não há FGTS nem 13º por lei.'] },
    { t: 'Carteira assinada: renda e proteção', p: ['Quem trabalha pela CLT recebe salário, 13º e férias com um terço a mais. A empresa ainda deposita 8% do salário no FGTS, sem descontar do empregado. Do salário saem a contribuição para a previdência e, conforme a renda, o imposto.', 'Quem é demitido sem justa causa pode, em regra, sacar o FGTS, recebe multa de 40% sobre os depósitos e, se cumprir as regras, o seguro-desemprego.', 'Desde 16 de dezembro de 2026, o limite geral da jornada é de 42 horas por semana, com duas folgas. Em 16 de dezembro de 2027, ele cai para 40.'] },
    { t: 'Conta própria: autônomo e MEI', p: ['O autônomo combina o preço e organiza a própria proteção. O MEI é uma empresa de uma pessoa, com CNPJ, nota fiscal e uma contribuição mensal fixa, que inclui a previdência. Só vale para as atividades da lista oficial e até um limite de faturamento: R$ 81 mil em 2026 e R$ 110 mil em 2027.', 'Férias, 13º e meses sem cliente não vêm prontos. É preciso guardar uma reserva para eles, e essa reserva entra no preço.'], formula: 'preço por dia = (renda desejada + custos + contribuição + reserva) ÷ dias de trabalho' },
  ],
  termos: [['FGTS', 'Depósito mensal que a empresa faz em uma conta no nome do empregado.'], ['MEI', 'Microempreendedor individual, um tipo de empresa com contribuição fixa.'], ['Vínculo de emprego', 'A relação que garante os direitos da CLT ao trabalhador.']],
  exemplo: { t: 'Um ano com carteira, bruto de R$ 2.400 e tabela fictícia', linhas: [['12 salários líquidos de R$ 2.205', 'R$ 26.460'], ['13º salário', 'R$ 2.205'], ['Um terço de férias', 'R$ 735'], ['Total na mão', 'R$ 29.400'], ['FGTS, depositado à parte', 'R$ 2.560']], nota: 'Conta simplificada: usa o mesmo desconto no salário, no 13º e nas férias.' },
  figura: { t: 'De R$ 3.000 cobrados em um mês por conta própria', barras: [['Custos do trabalho', 500, 'R$ 500', 'cinza'], ['Contribuição', 80, 'R$ 80', 'cinza'], ['Férias e meses fracos', 420, 'R$ 420', 'amarelo'], ['Fica para o mês', 2000, 'R$ 2.000', 'azul']] },
  pratica: {
    titulo: 'Compare um ano inteiro', texto: 'De um lado, o emprego com carteira. Do outro, a conta própria, com custos e meses sem cliente.',
    controles: [
      { id: 'bruto', rot: 'Salário bruto com carteira', min: 1800, max: 6000, step: 100, v: 2400, f: R0 },
      { id: 'fat', rot: 'Quanto cobra por mês na conta própria', min: 1000, max: 9000, step: 100, v: 2900, f: R0 },
      { id: 'custo', rot: 'Custos do trabalho por mês', min: 0, max: 2000, step: 50, v: 500, f: R0 },
      { id: 'parado', rot: 'Meses sem trabalho no ano', min: 0, max: 4, step: 1, v: 1, f: (n) => n === 0 ? 'nenhum' : window.Fmt.meses(n) }],
    calc(v) {
      const x = anoDeTrabalho(v), dif = x.conta - x.mao - x.fgts;
      return { nums: [['Carteira, no ano', R0(x.mao), 'mais ' + R0(x.fgts) + ' de FGTS'], ['Conta própria, no ano', sinal(x.conta), 'já sem custos e contribuição', x.conta < 0 ? 'ruim' : '']],
        graf: { tipo: 'barras', itens: [['Carteira', x.mao, R0(x.mao), 'azul'], ['Carteira e FGTS', x.mao + x.fgts, R0(x.mao + x.fgts), 'azul'], ['Conta própria', Math.max(0, x.conta), sinal(x.conta), 'amarelo']] },
        frase: Math.round(dif) === 0 ? 'As duas empatam.' : (dif > 0 ? 'A conta própria' : 'A carteira, com o FGTS,') + ' termina o ano na frente por ' + R0(Math.abs(dif)) + '.' };
    },
    desafio: 'Mantendo bruto de R$ 2.400, custos de R$ 500 e 1 mês sem trabalho, ache o menor valor cobrado por mês que alcança a carteira somada ao FGTS.',
    ok(v) { const passa = (fat) => { const x = anoDeTrabalho({ ...v, fat }); return x.conta >= x.mao + x.fgts; }; return v.bruto === 2400 && v.custo === 500 && v.parado === 1 && passa(v.fat) && !passa(v.fat - 100); },
    limite: 'Tabela de desconto e contribuição de R$ 80 fictícias. A conta não mede seguro-desemprego, afastamento por doença, horário livre nem chance de crescer.',
  },
  questoes: [
    { p: 'Uma empresa paga salário bruto de R$ 2.000 e deposita 8% por mês no FGTS. Quanto ela deposita em 12 salários?', o: ['R$ 160', 'R$ 1.600', 'R$ 1.920', 'R$ 24.000'], c: 2, e: ['Esse é o depósito de um mês.', 'Você contou 10 meses. São 12.', '', 'Essa é a soma dos salários. O FGTS é 8% dela.'], r: '2.000 × 8% = 160 por mês. 160 × 12 = 1.920.' },
    { p: 'Júlia faz 20 bolos por mês e cobra R$ 180 em cada um. Gasta R$ 35 por bolo e paga R$ 80 de contribuição mensal. Quanto fica para ela?', o: ['R$ 2.820', 'R$ 2.900', 'R$ 3.520', 'R$ 3.600'], c: 0, e: ['', 'Faltou descontar a contribuição de R$ 80.', 'Faltou descontar os ingredientes: 20 × 35.', 'Isso é tudo o que ela cobrou, antes de pagar os custos.'], r: '20 × (180 − 35) = 2.900. Menos 80 de contribuição, ficam 2.820.' },
    { p: 'Sobre o estágio não obrigatório de um aluno do ensino médio, a lei diz que ele:', o: ['gera FGTS e 13º, como na CLT', 'pode ter 8 horas por dia no período de aulas', 'dispensa a assinatura da escola', 'deve ter bolsa e auxílio-transporte'], c: 3, e: ['Esses direitos são do contrato de emprego. O estágio segue outra lei.', 'O limite para o ensino médio é de 6 horas por dia e 30 por semana.', 'A escola assina o termo de compromisso com o aluno e a empresa.', ''], r: 'A Lei 11.788/2008 torna a bolsa e o auxílio-transporte obrigatórios nesse tipo de estágio.' },
    { p: 'O salário bruto de Igor é R$ 2.400. Quanto ele recebe pelos 30 dias de férias, antes dos descontos?', o: ['R$ 2.400', 'R$ 3.200', 'R$ 800', 'R$ 4.800'], c: 1, e: ['Faltou o terço a mais que a lei garante.', '', 'Esse é só o terço. Ele se soma ao salário.', 'Você dobrou o salário. O adicional é de um terço.'], r: '2.400 ÷ 3 = 800. Férias: 2.400 + 800 = 3.200.' }],
  decisao: { caso: 'Marina, 19 anos, estuda à noite e recebeu três propostas com valores inventados: estágio de 30 horas por R$ 1.200, emprego com carteira de 42 horas por R$ 2.000 e trabalhos por conta própria que rendem entre R$ 1.000 e R$ 3.200 por mês.', p: 'Qual proposta combina mais com ela?', o: [
    { t: 'O estágio, para ter tempo de estudar', bom: 'São 12 horas livres a mais por semana, com experiência na área do curso.', olho: 'A bolsa é menor, e não há FGTS nem seguro-desemprego. Veja se as tarefas têm relação com o estudo.' },
    { t: 'O emprego com carteira', bom: 'Renda conhecida, 13º, férias, FGTS e previdência.', olho: 'São 42 horas mais o trajeto. Confira se sobra energia para as aulas da noite.' },
    { t: 'A conta própria', bom: 'Horário flexível e chance de ganhar mais em meses bons.', olho: 'Em um mês fraco entram R$ 1.000. É preciso ter reserva e pagar a previdência por conta própria.' }] },
},
{
  id: 'imposto', n: 26, etapa: 'medio', titulo: 'Para onde vai o imposto', resumo: 'Quanto você paga, onde ele aparece e o que financia', min: 50,
  bncc: ['EM13MAT404', 'EM13MAT203'], objetivo: 'Calcular imposto por faixas e imposto embutido no preço, e medir o peso de cada um na renda.',
  teoria: [
    { t: 'O imposto aparece em três lugares', p: ['Na renda, ele incide sobre o que a pessoa ganha. No consumo, vem dentro do preço de produtos e serviços. Na propriedade, incide sobre bens como imóveis e carros.', 'Mesmo quem não paga imposto de renda paga imposto quando compra. A nota fiscal deve informar o valor aproximado dos tributos daquela compra.'] },
    { t: 'Imposto de renda: por faixas', p: ['Cada pedaço da renda paga a taxa da sua faixa, e o primeiro pedaço não paga nada. Quem muda de faixa só paga a taxa maior sobre o que passou do limite.', 'Na regra de 2026, uma redução zera o imposto de quem tem rendimento tributável de até R$ 5.000 por mês e diminui aos poucos até R$ 7.350. Aqui usamos uma tabela inventada, mais simples.'], formula: 'imposto = soma de (parte da renda em cada faixa × taxa da faixa)' },
    { t: 'O que ele financia', p: ['Os impostos formam um caixa comum, que paga escolas, postos de saúde, segurança, estradas, salários de servidores e juros da dívida pública. A Constituição fixa gastos mínimos em saúde e educação. O restante é dividido em um orçamento, votado todo ano.', 'Tributo é o nome geral, e imposto, taxa e contribuição são tipos. A taxa paga um serviço específico, como a coleta de lixo. A contribuição tem destino definido, como a previdência. O imposto não fica preso a um serviço.', 'Os tributos do consumo estão mudando. A cobrança da CBS, no lugar do PIS e da Cofins, está marcada para 1º de março de 2027. A troca do ICMS e do ISS pelo IBS termina em 2033.'] },
  ],
  termos: [['Taxa efetiva', 'O imposto total dividido pela renda total.'], ['Imposto embutido', 'O que já está dentro do preço pago.'], ['Orçamento público', 'O plano que diz de onde vem e para onde vai o dinheiro do governo.']],
  exemplo: { t: 'Renda de R$ 5.000 em uma tabela fictícia', linhas: [['Até R$ 2.000: isento', 'R$ 0'], ['De R$ 2.000 a R$ 4.000: 10%', 'R$ 200'], ['De R$ 4.000 a R$ 5.000: 20%', 'R$ 200'], ['Imposto total', 'R$ 400'], ['Taxa efetiva: 400 ÷ 5.000', '8%']], nota: 'A pessoa está na faixa de 20%, mas paga 8% da renda.' },
  figura: { t: 'Quanto R$ 100 de imposto no preço pesam na renda do mês', barras: [['Renda de R$ 1.000', 10, '10%', 'azul'], ['Renda de R$ 2.000', 5, '5%', 'azul'], ['Renda de R$ 5.000', 2, '2%', 'azul']] },
  pratica: {
    titulo: 'Some os dois impostos', texto: 'Escolha a renda e quanto dela vira compra. O imposto da renda sai primeiro, por faixas. O do consumo está dentro do preço.',
    controles: [
      { id: 'renda', rot: 'Renda por mês', min: 1000, max: 12000, step: 100, v: 2500, f: R0 },
      { id: 'gasta', rot: 'Parte do que sobra gasta em compras', min: 10, max: 100, step: 5, v: 90, f: P },
      { id: 'preco', rot: 'Imposto dentro do preço', min: 0, max: 40, step: 1, v: 20, f: P }],
    calc(v) {
      const x = impostos(v), pr = x.renda / v.renda * 100, pc = x.consumo / v.renda * 100;
      return { nums: [['Imposto na renda', R(x.renda), P(pr) + ' da renda'], ['Imposto no consumo', R(x.consumo), P(pc) + ' da renda'], ['Soma dos dois', R(x.total), P(pr + pc) + ' da renda']],
        graf: { tipo: 'pilha', total: 100, partes: [['Imposto na renda', pr, R0(x.renda), 'azul'], ['Imposto no consumo', pc, R0(x.consumo), 'amarelo'], ['O restante', 100 - pr - pc, R0(v.renda - x.total), 'cinza']] } };
    },
    desafio: 'Com 60% gastos em compras e 20% de imposto no preço, ache a menor renda em que o imposto na renda passa o imposto no consumo.',
    ok(v) { const passa = (renda) => { const x = impostos({ ...v, renda }); return x.renda > x.consumo; }; return v.gasta === 60 && v.preco === 20 && passa(v.renda) && !passa(v.renda - 100); },
    limite: 'Alíquotas fictícias: isento até R$ 2.000, 10% até R$ 4.000 e 20% acima. Na vida real, cada produto tem a sua carga, e as regras mudam. Consulte a Receita Federal.',
  },
  questoes: [
    { p: 'Na tabela fictícia (isento até R$ 2.000, 10% até R$ 4.000 e 20% acima), qual é o imposto sobre uma renda de R$ 7.000?', o: ['R$ 1.400', 'R$ 800', 'R$ 1.000', 'R$ 700'], c: 1, e: ['Você cobrou 20% da renda inteira. Só o que passa de R$ 4.000 paga 20%.', '', 'Você cobrou 20% de tudo o que passa de R$ 2.000. Falta separar a faixa de 10%.', 'Você cobrou 10% da renda inteira, sem olhar as faixas.'], r: '2.000 × 10% = 200 e 3.000 × 20% = 600. Total: 800.' },
    { p: 'Uma nota fiscal de R$ 50 informa R$ 9 de tributos aproximados. Que parte do preço é tributo?', o: ['9%', '22%', '5,6%', '18%'], c: 3, e: ['R$ 9 é o valor em reais. Falta dividir pelo preço.', 'Você dividiu pelos R$ 41 sem tributo. A pergunta é sobre o preço pago.', 'Você dividiu 50 por 9. É o contrário.', ''], r: '9 ÷ 50 = 0,18.' },
    { p: 'Duas pessoas compram o mesmo produto, com R$ 20 de imposto no preço. Uma ganha R$ 1.000 por mês, e a outra, R$ 5.000. Esse imposto representa:', o: ['2% da renda da primeira e 0,4% da renda da segunda', '2% da renda das duas', '0,4% da renda da primeira e 2% da renda da segunda', '20% da renda das duas'], c: 0, e: ['', 'O valor é igual, mas as rendas são diferentes. A divisão muda.', 'Você trocou as pessoas. Dividir por uma renda menor dá um resultado maior.', 'R$ 20 é o valor em reais. Falta dividir pela renda.'], r: '20 ÷ 1.000 = 2% e 20 ÷ 5.000 = 0,4%.' },
    { p: 'Qual frase descreve um imposto?', o: ['Paga um serviço específico que a pessoa usou', 'Só é pago por quem tem salário', 'Vai para um caixa comum, sem ligação com um serviço', 'É uma poupança que volta para quem pagou'], c: 2, e: ['Isso descreve uma taxa.', 'Quem compra também paga, porque há imposto dentro do preço.', '', 'O imposto financia despesas públicas. Ele não fica guardado no nome de quem pagou.'], r: 'O imposto entra no orçamento público, que define os gastos. A taxa é que paga um serviço específico.' }],
  decisao: { caso: 'Em uma cidade fictícia, o orçamento tem R$ 600 mil para um único projeto, e a prefeitura vai ouvir os moradores em uma audiência pública. As três propostas custam o mesmo.', p: 'Qual você defenderia na audiência?', o: [
    { t: 'Reformar o posto de saúde', bom: 'Atende gente de todas as idades e pode reduzir a espera.', olho: 'Uma reforma sem equipe suficiente muda pouco. Pergunte quanto custa manter o serviço por ano.' },
    { t: 'Ampliar o horário do ônibus para as escolas', bom: 'Ajuda quem mora longe a chegar às aulas e a voltar em segurança.', olho: 'É um gasto que se repete. Depois do primeiro ano, de onde sai o dinheiro?' },
    { t: 'Trocar a iluminação das ruas', bom: 'Beneficia vários bairros e pode baixar a conta de luz da cidade.', olho: 'O resultado depende de quais ruas entram primeiro. Peça o critério de escolha.' }] },
},
{
  id: 'consumidor', n: 27, etapa: 'medio', titulo: 'Direitos de quem compra', resumo: 'Garantia, arrependimento, nota fiscal e preço', min: 45,
  bncc: ['EM13MAT203'], objetivo: 'Reconhecer o que a lei garante ao consumidor, contar prazos e calcular valores a receber.',
  teoria: [
    { t: 'Produto com defeito', p: ['A garantia legal existe sem estar escrita, em loja física ou online. O prazo para reclamar de um defeito visível é de 30 dias para o que se consome logo, como alimento, e de 90 dias para o que dura, como um celular. Se o defeito estava escondido, o prazo começa quando ele aparece.', 'O fornecedor tem, em regra, 30 dias para resolver. Se não resolver, quem comprou escolhe: outro produto igual, o dinheiro de volta ou um abatimento no preço. Se o produto é essencial, a lei permite escolher sem esperar os 30 dias.'] },
    { t: 'Arrependimento em compra a distância', p: ['Quem compra pela internet ou por telefone pode desistir em até 7 dias depois de receber o produto. Não precisa explicar o motivo e recebe de volta tudo o que pagou, inclusive o frete.', 'Na loja física, essa regra não vale. Trocar cor ou tamanho de um produto sem defeito depende da loja. Se ela promete a troca, tem de cumprir.'] },
    { t: 'Preço, oferta e nota fiscal', p: ['Se a prateleira mostra um preço e o caixa mostra outro, vale o menor. O anúncio com informação clara obriga a loja a cumprir o que ofereceu.', 'A nota fiscal prova a compra, a data e o valor. Guarde também o anúncio e as conversas. Se a loja não resolver, há dois caminhos gratuitos: o Procon e o site público consumidor.gov.br.'] },
  ],
  termos: [['Vício', 'Na lei, o defeito que atrapalha o uso ou diminui o valor do produto.'], ['Garantia contratual', 'A que a loja ou o fabricante dá por escrito, além da legal.'], ['Direito de arrependimento', 'Desistir de uma compra feita a distância, em até 7 dias.']],
  exemplo: { t: 'Desistência de um fone comprado pela internet', linhas: [['Preço do fone', 'R$ 210'], ['Frete pago', 'R$ 30'], ['Chegou em', '5 de março'], ['Último dia para desistir', '12 de março'], ['Valor a receber de volta', 'R$ 240']], nota: 'Avise por escrito, dentro do prazo, e guarde a confirmação.' },
  figura: { t: 'Prazos do Código de Defesa do Consumidor, em dias', barras: [['Desistir de compra online', 7, '7 dias', 'azul'], ['Defeito em produto não durável', 30, '30 dias', 'cinza'], ['Defeito em produto durável', 90, '90 dias', 'azul']] },
  pratica: {
    tipo: 'mensagens', titulo: 'A lei garante ou depende da loja?', texto: 'Leia cada situação e decida. A explicação aparece depois da sua resposta.', rotulos: ['A lei garante', 'Depende da loja'], itens: 'situações',
    mensagens: [
      { de: 'Compra online', t: 'O tênis chegou há 5 dias. Serviu, mas não gostei dele no pé. Quero devolver.', golpe: true, m: 'Compra a distância tem 7 dias para desistir, contados do recebimento, sem explicar o motivo.' },
      { de: 'Loja do shopping', t: 'A camiseta não tem defeito. Só prefiro a azul. Quero trocar.', golpe: false, m: 'Na loja física, a troca por gosto é cortesia. Pergunte a regra antes de pagar e peça que ela venha na nota.' },
      { de: 'Assistência', t: 'Comprei um ventilador há 60 dias e ele parou. A loja diz que a garantia dela era de 30.', golpe: true, m: 'Ventilador é produto durável. A garantia legal dá 90 dias para reclamar, mesmo que a da loja seja menor.' },
      { de: 'Caixa do mercado', t: 'Na prateleira, o café está por R$ 18,90. No caixa, passou por R$ 21,90.', golpe: true, m: 'Com dois preços para o mesmo produto, vale o menor. Uma foto da etiqueta ajuda.' },
      { de: 'Compra online', t: 'A mochila chegou há 20 dias, sem defeito. Mudei de ideia e quero devolver.', golpe: false, m: 'O prazo de 7 dias já passou. Agora depende da política de troca da loja.' },
      { de: 'Papelaria', t: 'Quero 10% de desconto para pagar no Pix. A loja cobra o mesmo preço em qualquer forma de pagamento.', golpe: false, m: 'A lei permite preço menor conforme a forma de pagamento, mas não obriga. Se houver desconto, ele deve estar visível.' }],
    tarefa: 'decidir, em cada situação, se a lei garante o pedido ou se depende da loja, e dizer que prova guardar.',
    limite: 'Situações inventadas, com regras conferidas em dezembro de 2026. Isto é uma aula, e um caso real pode ter detalhes que mudam a resposta. O Procon orienta de graça.',
  },
  questoes: [
    { p: 'A etiqueta de um caderno marca R$ 12,90, mas ele passa no caixa por R$ 15,40. Quanto Rui deve pagar por 3 cadernos?', o: ['R$ 46,20', 'R$ 42,45', 'R$ 38,70', 'R$ 43,70'], c: 2, e: ['Você usou o preço do caixa. Vale o menor dos dois.', 'Você usou a média dos preços. A lei manda cobrar o menor.', '', 'O menor preço vale para as três unidades, e não só para uma.'], r: 'Vale o menor preço: 3 × 12,90 = 38,70.' },
    { p: 'Lara comprou uma jaqueta pela internet por R$ 180, mais R$ 25 de frete. Ela chegou em 10 de março, e Lara desistiu no dia 15. Quanto deve receber de volta?', o: ['R$ 205', 'R$ 180', 'R$ 155', 'Nada, porque a jaqueta não tem defeito'], c: 0, e: ['', 'A devolução inclui o frete pago.', 'Você descontou o frete. Ele também volta para quem comprou.', 'Em compra a distância, a desistência em até 7 dias não exige defeito.'], r: 'Passaram 5 dias, dentro do prazo de 7. Volta tudo: 180 + 25 = 205.' },
    { p: 'Téo comprou um boné em uma loja física e, no dia seguinte, quis trocar por outra cor. O boné não tem defeito. A troca:', o: ['é garantida por 7 dias', 'é garantida por 90 dias', 'só é possível com nota fiscal, por lei', 'depende da política da loja'], c: 3, e: ['Os 7 dias valem para compra a distância, como pela internet.', 'Os 90 dias são para reclamar de defeito em produto durável.', 'A nota prova a compra, mas não cria direito de troca por gosto.', ''], r: 'Sem defeito e em loja física, a troca é uma escolha da loja. Se ela prometeu, tem de cumprir.' },
    { p: 'Uma cafeteira nova veio com defeito. A loja ficou 30 dias com ela e não consertou. O que a lei permite à cliente?', o: ['Esperar mais 30 dias, obrigatoriamente', 'Escolher entre troca, dinheiro de volta ou abatimento', 'Receber só um vale-compra', 'Pagar metade do conserto'], c: 1, e: ['O prazo em regra é um só. Depois dele, a escolha é da cliente.', '', 'O vale prende a cliente à loja. Ela pode exigir o dinheiro.', 'O conserto de defeito dentro da garantia não é cobrado.'], r: 'Passados os 30 dias, o Código de Defesa do Consumidor deixa a escolha com quem comprou.' }],
  decisao: { caso: 'O celular que Nina usa para estudar parou 20 dias depois da compra em uma loja física. A loja reconhece o defeito e oferece três saídas.', p: 'O que você faria no lugar dela?', o: [
    { t: 'Deixar para conserto, com prazo de 30 dias', bom: 'Mantém o aparelho escolhido, sem gasto extra.', olho: 'Ela pode ficar até um mês sem celular. Peça um comprovante com a data de entrega.' },
    { t: 'Levar na hora outro modelo, de preço igual', bom: 'Resolve no mesmo dia.', olho: 'Compare as características antes de aceitar. Um modelo mais simples pelo mesmo preço é perda.' },
    { t: 'Aceitar um vale-compra 10% maior', bom: 'Rende um pouco mais, se ela já queria outros produtos da loja.', olho: 'O dinheiro fica preso à loja. Veja a validade do vale e se sobra o suficiente para outro celular.' }] },
});
}

/* Ensino médio: banco de treino, 8 exercícios por tema (3 de nível 1, 3 de nível 2, 2 de nível 3).
   Todos os números são inventados, salvo quando o enunciado cita a regra real. */
Object.assign(window.BANCO = window.BANCO || {}, {
  salario: [
    { nv: 1, p: 'Um salário bruto de R$ 3.000 tem desconto total de R$ 255. Qual é o salário líquido?', o: ['R$ 3.255', 'R$ 2.745', 'R$ 2.700', 'R$ 2.955'], c: 1, e: ['Você somou. O desconto sai do bruto.', '', 'Você tirou 10% do bruto. O desconto já foi informado: R$ 255.', 'Você tirou R$ 45. Confira a subtração: 3.000 − 255.'], r: '3.000 − 255 = 2.745.' },
    { nv: 1, p: 'Pedro recebe R$ 1.800 líquidos e reserva 25% para lazer e roupas. Quanto é isso?', o: ['R$ 450', 'R$ 1.350', 'R$ 72', 'R$ 25'], c: 0, e: ['', 'Isso é o que sobra depois do lazer, ou 75%.', 'Você dividiu por 25. Para achar 25%, divida por 4.', '25 é a porcentagem, não o valor em reais.'], r: '1.800 × 0,25 = 450.' },
    { nv: 1, p: 'Um salário bruto de R$ 2.500 teve R$ 205 de desconto. Qual foi a taxa efetiva?', o: ['10%', '20,5%', '8,9%', '8,2%'], c: 3, e: ['Essa é a taxa da última faixa da tabela fictícia. A efetiva divide o desconto total pelo bruto.', 'Você dividiu por 1.000. A base é o salário bruto.', 'Você dividiu pelo líquido, R$ 2.295. A base é o bruto.', ''], r: '205 ÷ 2.500 = 0,082.' },
    { nv: 2, p: 'Tabela fictícia: 7% até R$ 1.500, 10% de R$ 1.500 a R$ 3.000 e 14% acima. Qual é o líquido de um bruto de R$ 3.500?', o: ['R$ 3.010', 'R$ 3.255', 'R$ 3.175', 'R$ 3.150'], c: 2, e: ['Você cobrou 14% do salário inteiro. Essa taxa vale só acima de R$ 3.000.', 'Você cobrou 7% do salário inteiro. Faltam as outras faixas.', '', 'Você cobrou 10% do salário inteiro. Separe as três faixas.'], r: '105 + 150 + 70 = 325 de desconto. 3.500 − 325 = 3.175.' },
    { nv: 2, p: 'Carla recebe R$ 2.200 líquidos e separa 15% para o futuro. Desse valor, saem R$ 1.200 por ano para matrícula e material. Quanto sobra por mês para o futuro?', o: ['R$ 330', 'R$ 230', 'R$ 210', 'R$ 450'], c: 1, e: ['Faltou descontar a parte mensal da matrícula e do material.', '', 'Você dividiu os R$ 1.200 por 10. O ano tem 12 meses.', 'Você usou 25% em vez de 15%.'], r: '2.200 × 15% = 330. 1.200 ÷ 12 = 100. Sobram 230.' },
    { nv: 2, p: 'Na mesma tabela fictícia (14% só acima de R$ 3.000), o bruto sobe de R$ 3.000 para R$ 3.200. Quanto sobe o líquido?', o: ['R$ 172', 'R$ 200', 'R$ 180', 'Nada: a taxa maior consome o aumento'], c: 0, e: ['', 'Os R$ 200 novos também têm desconto.', 'Você usou 10%. A parte acima de R$ 3.000 paga 14%.', 'A taxa de 14% vale só para os R$ 200 novos. O que vinha antes não muda.'], r: '200 × 14% = 28. O líquido sobe 200 − 28 = 172.' },
    { nv: 3, p: 'Lia mora em um quarto alugado e recebe R$ 1.900 líquidos. Por mês, paga R$ 620 de aluguel, R$ 540 de comida, R$ 180 de transporte e R$ 60 de celular. Ela quer fazer um curso de R$ 240 mensais e ainda guardar 10% do líquido. Se fizer as duas coisas, quanto sobra para todo o resto?', o: ['R$ 260', 'R$ 130', 'R$ 310', 'R$ 70'], c: 3, e: ['Faltou separar os R$ 190 que ela quer guardar.', 'Faltou descontar o celular.', 'Faltou descontar o curso.', ''], r: 'Gastos: 620 + 540 + 180 + 60 = 1.400. Curso: 240. Guardar: 190. 1.900 − 1.830 = 70.' },
    { nv: 3, p: 'Duas vagas têm a mesma jornada. A vaga A paga bruto de R$ 2.600, e o empregado vai com a própria moto, com R$ 180 de combustível por mês. A vaga B paga R$ 2.400 e tem ônibus gratuito da empresa. Os dois salários estão na faixa de 10% da tabela fictícia, que vale para o que passa de R$ 1.500. No fim do mês, qual vaga deixa mais dinheiro?', o: ['A, por R$ 20', 'A, por R$ 180', 'As duas deixam o mesmo valor', 'B, por R$ 180'], c: 2, e: ['Você comparou os brutos. Os R$ 200 a mais têm desconto de 10%.', 'Essa é a diferença entre os líquidos. Faltou descontar o transporte da vaga A.', '', 'Você olhou só o transporte. O líquido de A é R$ 180 maior.'], r: 'Líquido de A: 2.385. Líquido de B: 2.205. Tirando o transporte, A fica com 2.385 − 180 = 2.205.' },
  ],
  juros: [
    { nv: 1, p: 'R$ 800 são emprestados a juros simples de 3% ao mês. Quanto se paga só de juros em 5 meses?', o: ['R$ 24', 'R$ 920', 'R$ 120', 'R$ 127,42'], c: 2, e: ['Esses são os juros de um mês.', 'Esse é o total devolvido. A pergunta é só sobre os juros.', '', 'Esse valor usa juros compostos. O enunciado diz simples.'], r: '800 × 3% = 24 por mês. 24 × 5 = 120.' },
    { nv: 1, p: 'Uma taxa é de 1,5% ao mês, e o prazo é de 2 anos. Que valor de n entra na fórmula?', o: ['2', '24', '12', '3'], c: 1, e: ['A taxa é mensal, então o tempo também precisa estar em meses.', '', '12 meses são só um ano.', 'Você multiplicou a taxa pelo prazo. O n é só o número de períodos.'], r: '2 anos = 24 meses, a mesma unidade da taxa.' },
    { nv: 1, p: 'R$ 1.000 rendem 5% ao mês em juros compostos. Qual é o montante depois de 2 meses?', o: ['R$ 1.102,50', 'R$ 1.100,00', 'R$ 1.050,00', 'R$ 1.250,00'], c: 0, e: ['', 'Isso são juros simples. No segundo mês, a taxa incide sobre R$ 1.050.', 'Você parou no primeiro mês.', 'Você multiplicou 5 por 5. São dois aumentos seguidos de 5%.'], r: '1.000 × 1,05² = 1.102,50.' },
    { nv: 2, p: 'Um empréstimo de R$ 600, a juros simples, foi pago com R$ 690 depois de 5 meses. Qual era a taxa mensal?', o: ['15%', '18%', '2,6%', '3%'], c: 3, e: ['15% é o total dos 5 meses. Falta dividir por 5.', 'R$ 18 é o juro de cada mês em reais, não em porcentagem.', 'Você dividiu os juros por R$ 690. A base é o valor emprestado.', ''], r: 'Juros: 90. 90 ÷ 600 = 15% em 5 meses, ou 3% ao mês.' },
    { nv: 2, p: 'Uma dívida cresce 3% ao mês, em juros compostos, sem pagamento. Quanto ela cresce em 6 meses?', o: ['18%', 'cerca de 19,4%', 'cerca de 15,9%', '9%'], c: 1, e: ['Multiplicar por 6 só vale para juros simples.', '', 'Você contou só 5 meses.', 'Você elevou 3 ao quadrado. A conta é 1,03 elevado a 6.'], r: '1,03⁶ = 1,194, um aumento de 19,4%.' },
    { nv: 2, p: 'Um valor aplicado a 10% ao mês, em juros compostos, virou R$ 1.331 em 3 meses. Quanto foi aplicado?', o: ['R$ 931,70', 'R$ 1.023,85', 'R$ 1.000,00', 'R$ 1.210,00'], c: 2, e: ['Você tirou 30% do montante. Para voltar, é preciso dividir por 1,1 três vezes.', 'Você dividiu por 1,3, como em juros simples.', '', 'Você voltou só um mês.'], r: '1.331 ÷ 1,1³ = 1.331 ÷ 1,331 = 1.000.' },
    { nv: 3, p: 'Um clube de investimento fictício apresenta dois planos para R$ 5.000. O plano A rende 2% ao mês em juros simples. O plano B rende 1,7% ao mês em juros compostos. Use 1,017¹² = 1,224 e 1,017²⁴ = 1,499. Qual plano termina maior em cada prazo?', o: ['A em 12 meses e B em 24 meses', 'A nos dois prazos', 'B nos dois prazos', 'B em 12 meses e A em 24 meses'], c: 0, e: ['', 'A taxa de A é maior, mas incide sempre sobre R$ 5.000. Em 24 meses, B já passou.', 'Os compostos precisam de tempo. Em 12 meses, A chega a R$ 6.200, e B, a R$ 6.120.', 'É o contrário: os juros compostos ganham força no prazo maior.'], r: '12 meses: A = 6.200 e B = 6.120. 24 meses: A = 7.400 e B = 7.495.' },
    { nv: 3, p: 'Uma aplicação fictícia dobra de valor a cada 3 anos. No nascimento de uma criança, a avó aplica R$ 500 e não mexe mais. Quanto haverá quando a criança completar 12 anos?', o: ['R$ 4.000', 'R$ 2.500', 'R$ 16.000', 'R$ 8.000'], c: 3, e: ['Você multiplicou por 8, que são 3 dobras. Em 12 anos cabem 4.', 'Você somou R$ 500 a cada 3 anos. O valor dobra, então o aumento cresce.', 'Você contou 5 dobras. 12 ÷ 3 = 4.', ''], r: '12 ÷ 3 = 4 dobras. 500 × 2⁴ = 8.000.' },
  ],
  credito: [
    { nv: 1, p: 'Uma geladeira custa R$ 2.200 à vista ou 10 parcelas de R$ 260. Quanto se paga a mais no parcelado?', o: ['R$ 260', 'R$ 400', 'R$ 2.600', 'R$ 40'], c: 1, e: ['Esse é o valor de uma parcela.', '', 'Esse é o total parcelado. Falta comparar com o preço à vista.', 'Você dividiu o acréscimo por 10. Esse é o valor a mais em cada parcela.'], r: '10 × 260 = 2.600. 2.600 − 2.200 = 400.' },
    { nv: 1, p: 'Em uma parcela de R$ 300, R$ 180 são juros. Quanto a dívida diminuiu com esse pagamento?', o: ['R$ 480', 'R$ 180', 'R$ 300', 'R$ 120'], c: 3, e: ['Você somou. Os juros já estão dentro da parcela.', 'Essa é a parte que paga juros e não reduz a dívida.', 'Só reduz a dívida o que sobra depois dos juros.', ''], r: 'Amortização: 300 − 180 = 120.' },
    { nv: 1, p: 'Para comparar dois empréstimos de mesmo valor e mesmo prazo, qual informação mostra o custo completo?', o: ['O CET', 'A data da primeira parcela', 'A taxa de juros sozinha', 'O limite de crédito aprovado'], c: 0, e: ['', 'A data ajuda no planejamento, mas não mostra o custo.', 'A taxa deixa de fora tarifas, seguros e tributos.', 'O limite diz quanto se pode pegar, e não quanto custa.'], r: 'O Custo Efetivo Total reúne juros, tarifas, seguros e tributos.' },
    { nv: 2, p: 'Uma dívida de R$ 2.000 cobra 5% ao mês. No fim de cada mês, depois dos juros, a pessoa paga R$ 300. Quanto deve depois de 2 pagamentos?', o: ['R$ 1.400', 'R$ 1.600', 'R$ 1.590', 'R$ 1.800'], c: 2, e: ['Você descontou os pagamentos e esqueceu os juros.', 'No segundo mês, os juros incidem sobre R$ 1.800, e não sobre R$ 2.000.', '', 'Você parou no primeiro mês.'], r: '1º mês: 2.100 − 300 = 1.800. 2º mês: 1.890 − 300 = 1.590.' },
    { nv: 2, p: 'Uma pessoa ganha R$ 2.500 e decidiu comprometer no máximo 30% com parcelas. Ela já paga R$ 420 por mês. Qual é a maior parcela nova que cabe no plano?', o: ['R$ 750', 'R$ 330', 'R$ 126', 'R$ 1.330'], c: 1, e: ['Esse é o limite total. Falta descontar as parcelas que já existem.', '', 'Você calculou 30% de R$ 420. Os 30% são da renda.', 'Você partiu de 70% da renda, que é a parte livre de parcelas.'], r: '2.500 × 30% = 750. 750 − 420 = 330.' },
    { nv: 2, p: 'Um empréstimo de R$ 1.000 pode ser pago em 12 parcelas de R$ 100 ou em 24 de R$ 60. Comparado ao plano de 12, o de 24 custa:', o: ['R$ 240 a mais', 'R$ 40 a menos', 'R$ 440 a mais', 'R$ 40 a mais'], c: 0, e: ['', 'Você comparou as parcelas. O total é que mostra o custo.', 'Você comparou com o valor emprestado. A pergunta é sobre os dois planos.', 'R$ 40 é a diferença entre as parcelas, e a de 24 vezes é a menor.'], r: '12 × 100 = 1.200 e 24 × 60 = 1.440. Diferença: 240.' },
    { nv: 3, p: 'Uma loja fictícia cobra 12% ao mês sobre o saldo não pago do crediário. Bento deve R$ 1.500, paga R$ 300 hoje e deixa o restante para o mês seguinte. No mês seguinte, com os juros somados, ele paga mais R$ 300 e adia o que falta de novo. Sem novas compras, qual será o valor da cobrança no terceiro mês?', o: ['R$ 900,00', 'R$ 1.044,00', 'R$ 1.505,28', 'R$ 1.169,28'], c: 3, e: ['Você tirou os dois pagamentos e esqueceu os juros.', 'Faltaram os juros do segundo mês, sobre o saldo de R$ 1.044.', 'Você aplicou os juros duas vezes e esqueceu o segundo pagamento.', ''], r: '(1.500 − 300) × 1,12 = 1.344. (1.344 − 300) × 1,12 = 1.169,28.' },
    { nv: 3, p: 'Célia deve R$ 3.000 a 10% ao mês. Um empréstimo de 3% ao mês quita essa dívida, com tarifa de R$ 120 somada ao valor emprestado. Compare a troca com deixar a dívida como está. Contando os juros do primeiro mês e a tarifa, quanto ela economiza nesse mês?', o: ['R$ 210,00', 'R$ 206,40', 'R$ 86,40', 'R$ 90,00'], c: 2, e: ['Você esqueceu a tarifa e os juros sobre ela.', 'Você contou os juros sobre a tarifa, mas não a própria tarifa.', '', 'Os 3% incidem sobre R$ 3.120, porque a tarifa entrou no empréstimo.'], r: 'Juros antigos: 300. Juros novos: 3.120 × 3% = 93,60. 300 − 93,60 − 120 = 86,40.' },
  ],
  inflacao: [
    { nv: 1, p: 'Uma passagem de ônibus fictícia subiu de R$ 4,00 para R$ 4,40. Qual foi o aumento em porcentagem?', o: ['40%', '4,4%', '10%', '9,1%'], c: 2, e: ['São 40 centavos, e não 40%. Falta dividir pelo preço antigo.', '4,40 é o preço novo, não a taxa.', '', 'Você dividiu pelo preço novo. A base é o preço antigo.'], r: '0,40 ÷ 4,00 = 0,10.' },
    { nv: 1, p: 'O que é o IPCA?', o: ['O índice oficial de inflação do Brasil', 'A taxa de juros cobrada pelos bancos', 'O reajuste anual do salário mínimo', 'O preço médio do dólar'], c: 0, e: ['', 'Juro é o preço do dinheiro emprestado. O IPCA mede preços ao consumidor.', 'O reajuste do salário mínimo é outra decisão, que considera a inflação.', 'O dólar pode afetar os preços, mas o índice acompanha uma cesta de produtos e serviços.'], r: 'O IBGE calcula o IPCA a partir de uma cesta de produtos e serviços.' },
    { nv: 1, p: 'Um produto de R$ 50 subiu 8%. Qual é o novo preço?', o: ['R$ 58', 'R$ 54', 'R$ 50,80', 'R$ 4'], c: 1, e: ['Você somou R$ 8. O aumento é de 8% de 50.', '', 'Você somou 80 centavos. 8% de 50 são R$ 4.', 'Esse é só o aumento. Falta somar ao preço.'], r: '50 × 1,08 = 54.' },
    { nv: 2, p: 'Um produto de R$ 200 sobe 10% e, no mês seguinte, cai 10%. Quanto passa a custar?', o: ['R$ 200', 'R$ 202', 'R$ 180', 'R$ 198'], c: 3, e: ['A queda de 10% incide sobre R$ 220, então é maior que o aumento.', 'A queda em reais é maior que a alta. O preço final fica abaixo de R$ 200.', 'Você aplicou só a queda.', ''], r: '200 × 1,10 = 220. 220 × 0,90 = 198.' },
    { nv: 2, p: 'Com inflação de 5% no ano, um salário de R$ 2.000 foi para R$ 2.060. Quanto faltou por mês para manter o poder de compra?', o: ['R$ 40', 'R$ 60', 'R$ 100', 'R$ 160'], c: 0, e: ['', 'Esse foi o aumento recebido.', 'Esse era o aumento necessário. Uma parte já foi paga.', 'Você somou o aumento recebido ao necessário. É preciso subtrair.'], r: 'Necessário: 2.000 × 1,05 = 2.100. 2.100 − 2.060 = 40.' },
    { nv: 2, p: 'A inflação foi de 1% em um mês e de 2% no seguinte. Qual foi a inflação acumulada nos dois meses?', o: ['3%', '1,5%', '3,02%', '2%'], c: 2, e: ['Somar dá um valor próximo. O segundo aumento incide sobre preços que já subiram.', 'Essa é a média por mês, não o acumulado.', '', 'Você contou só o segundo mês.'], r: '1,01 × 1,02 = 1,0302.' },
    { nv: 3, p: 'Em um ano fictício, o aluguel subiu 5%, a comida subiu 12% e os outros itens subiram 2%. A família A gasta 40% da renda com aluguel, 20% com comida e 40% com o resto. A família B gasta 20% com aluguel, 50% com comida e 30% com o resto. Comparando a inflação das duas:', o: ['as duas tiveram cerca de 6,3%', 'a de B foi 2,4 pontos maior', 'a de A foi 2,4 pontos maior', 'a de B foi 7 pontos maior'], c: 1, e: ['Você fez a média simples dos três aumentos. Cada família tem os seus pesos.', '', 'Você trocou as famílias. Quem gasta mais com comida sentiu mais a alta.', 'Você comparou comida com aluguel. Faltou usar os pesos de cada família.'], r: 'A: 2 + 2,4 + 0,8 = 5,2%. B: 1 + 6 + 0,6 = 7,6%. Diferença: 2,4 pontos.' },
    { nv: 3, p: 'Um índice de preços fictício valia 100 no fim do ano 1, 106 no fim do ano 2 e 111,3 no fim do ano 3. Uma manchete diz: "Preços sobem 11,3% no ano 3". Qual foi a inflação do ano 3?', o: ['5%', '5,3%', '4,8%', '11,3%, como diz a manchete'], c: 0, e: ['', 'Você subtraiu os pontos do índice. A base do ano 3 é 106, não 100.', 'Você dividiu por 111,3. A base é o valor do fim do ano 2.', '11,3% é o aumento acumulado em dois anos, desde o índice 100.'], r: '111,3 ÷ 106 = 1,05. Os 11,3% são o acumulado dos anos 2 e 3.' },
  ],
  reserva: [
    { nv: 1, p: 'O gasto essencial de uma pessoa é R$ 900 por mês. Qual é a meta para 6 meses de proteção?', o: ['R$ 5.400', 'R$ 2.700', 'R$ 906', 'R$ 10.800'], c: 0, e: ['', 'Essa é a meta para 3 meses.', 'Você somou. A meta é o gasto multiplicado pelos meses.', 'Essa é a meta para 12 meses.'], r: '900 × 6 = 5.400.' },
    { nv: 1, p: 'Jonas tem R$ 3.600 guardados e gasto essencial de R$ 1.200. Quantos meses a reserva cobre?', o: ['2 meses', '4 meses', '12 meses', '3 meses'], c: 3, e: ['Dois meses usam R$ 2.400. Ainda sobra dinheiro para mais um.', 'Para 4 meses, ele precisaria de R$ 4.800.', 'Você dividiu R$ 3.600 por 300. O gasto essencial é R$ 1.200.', ''], r: '3.600 ÷ 1.200 = 3.' },
    { nv: 1, p: 'Qual destes gastos entra no cálculo do gasto essencial?', o: ['Assinatura de filmes', 'Conta de luz', 'Viagem de férias', 'Presente de aniversário'], c: 1, e: ['Dá para suspender em um mês ruim.', '', 'Dá para adiar.', 'Dá para reduzir ou adiar.'], r: 'Essencial é o que não dá para cortar em um mês ruim.' },
    { nv: 2, p: 'A meta de reserva é R$ 4.800, e já há R$ 1.200. Quanto guardar por mês para completar em 9 meses?', o: ['R$ 533,33', 'R$ 666,67', 'R$ 400,00', 'R$ 300,00'], c: 2, e: ['Você esqueceu de descontar os R$ 1.200 já guardados.', 'Você somou os R$ 1.200 à meta. Eles já fazem parte dela.', '', 'Você dividiu por 12 meses. O prazo é de 9.'], r: '(4.800 − 1.200) ÷ 9 = 400.' },
    { nv: 2, p: 'Rosa tinha R$ 5.000 de reserva e usou R$ 1.500 em um conserto. Guardando R$ 125 por mês, em quantos meses ela repõe o que usou?', o: ['12', '28', '40', '15'], c: 0, e: ['', 'Você calculou para os R$ 3.500 que ficaram. Só falta repor o que saiu.', 'Você calculou para a reserva inteira.', 'Você dividiu por R$ 100. Ela guarda R$ 125.'], r: '1.500 ÷ 125 = 12.' },
    { nv: 2, p: 'Uma reserva de R$ 6.000 cobria 5 meses. O gasto essencial subiu R$ 300 por mês. Quantos meses ela cobre agora?', o: ['5 meses', '20 meses', '6 meses', '4 meses'], c: 3, e: ['O gasto mudou, então a proteção muda, mesmo com a reserva igual.', 'Você dividiu R$ 6.000 pelo aumento. Divida pelo novo gasto total.', 'Com gasto maior, a reserva dura menos.', ''], r: 'Gasto antigo: 6.000 ÷ 5 = 1.200. Novo: 1.500. 6.000 ÷ 1.500 = 4.' },
    { nv: 3, p: 'Um fotógrafo autônomo tem gasto essencial de R$ 1.600. Em seis meses, recebeu R$ 2.800, R$ 1.100, R$ 3.200, R$ 900, R$ 2.500 e R$ 1.500. Nos meses em que a renda não cobre o essencial, ele tira a diferença da reserva. Quanto ele tirou no total?', o: ['Nada, porque a média é de R$ 2.000', 'R$ 1.300', 'R$ 1.200', 'R$ 3.500'], c: 1, e: ['A média esconde os meses ruins. A conta de cada mês vence naquele mês.', '', 'Você deixou de fora o mês de R$ 1.500, em que faltaram R$ 100.', 'Você somou as rendas dos meses fracos. É preciso somar o que faltou em cada um.'], r: 'Faltaram 500, 700 e 100 nos três meses fracos. Total: 1.300.' },
    { nv: 3, p: 'Uma pessoa colocou os R$ 4.000 da reserva em uma aplicação que só libera depois de um ano. Ela rende R$ 192 a mais no ano que a opção com resgate diário. No quinto mês, surgiu uma despesa urgente de R$ 1.500, paga com um empréstimo a 6% ao mês, juros compostos, quitado de uma vez após 3 meses. Use 1,06³ = 1,191. O ganho extra paga os juros?', o: ['Sim, e sobram R$ 102', 'Não, faltam R$ 78', 'Não, faltam R$ 94,50', 'Sim, e sobram R$ 192'], c: 2, e: ['Você contou os juros de um mês só. Foram três.', 'Você usou juros simples: 1.500 × 18% = 270. O empréstimo é composto.', '', 'Você esqueceu os juros do empréstimo.'], r: 'Juros: 1.500 × 0,191 = 286,50. 286,50 − 192 = 94,50 de prejuízo.' },
  ],
  investimentos: [
    { nv: 1, p: 'Uma ação foi comprada por R$ 20 e vendida por R$ 23. Qual foi o ganho em porcentagem?', o: ['3%', '15%', '13%', '23%'], c: 1, e: ['R$ 3 é o ganho em reais. Falta dividir pelo preço de compra.', '', 'Você dividiu pelo preço de venda. A base é o preço de compra.', 'R$ 23 é o preço de venda, não a taxa.'], r: '3 ÷ 20 = 0,15.' },
    { nv: 1, p: 'O que é um BDR?', o: ['Um empréstimo feito ao governo', 'Um fundo que acompanha um índice brasileiro', 'Um recibo, no Brasil, de um ativo do exterior', 'Uma conta que rende todo dia'], c: 2, e: ['Isso descreve um título público.', 'Isso descreve um ETF de índice.', '', 'BDR é renda variável e pode cair.'], r: 'O BDR é negociado no Brasil e representa um ativo de fora. O câmbio também mexe no preço dele.' },
    { nv: 1, p: 'Qual atitude mais diversifica uma carteira?', o: ['Comprar ações de cinco bancos', 'Pôr tudo no que mais rendeu no ano passado', 'Comprar mais da mesma ação quando ela cai', 'Dividir o dinheiro entre tipos diferentes de ativo'], c: 3, e: ['São cinco empresas do mesmo setor. Uma crise nele atinge todas.', 'Isso concentra o risco. O passado não garante o próximo ano.', 'Isso aumenta a dependência de uma empresa só.', ''], r: 'Ativos diferentes tendem a não cair todos juntos nem na mesma medida.' },
    { nv: 2, p: 'Uma carteira de R$ 4.000 tem 80% em renda fixa, que rendeu 10%, e 20% em ações, que subiram 25%. Qual é o valor final?', o: ['R$ 4.520', 'R$ 5.400', 'R$ 4.700', 'R$ 4.320'], c: 0, e: ['', 'Você somou 10% e 25%. Cada retorno vale só para a sua parte.', 'Você usou a média simples, 17,5%. Os pesos são 80% e 20%.', 'Faltou somar o ganho das ações.'], r: '3.200 × 10% = 320 e 800 × 25% = 200. 4.000 + 520 = 4.520.' },
    { nv: 2, p: 'R$ 5.000 renderam 12% em um ano. Sobre o ganho incide imposto fictício de 15%. Qual foi o rendimento já sem o imposto?', o: ['12%', '3%', '1,8%', '10,2%'], c: 3, e: ['Esse é o rendimento antes do imposto.', 'Você subtraiu as taxas. O imposto incide sobre o ganho, e não sobre o total.', 'Essa é a parte que vira imposto: 15% de 12%.', ''], r: 'Ganho: 600. Imposto: 90. 510 ÷ 5.000 = 10,2%.' },
    { nv: 2, p: 'Um fundo rendeu 10% no ano e, no fim, cobrou taxa de 2% sobre todo o valor da conta. Quanto quem aplicou R$ 1.000 ganhou?', o: ['R$ 80', 'R$ 78', 'R$ 98', 'R$ 100'], c: 1, e: ['Você subtraiu as taxas. Os 2% incidem sobre R$ 1.100.', '', 'Você cobrou 2% só sobre o ganho. A taxa é sobre todo o valor.', 'Faltou descontar a taxa.'], r: '1.000 × 1,10 = 1.100. 1.100 × 0,98 = 1.078.' },
    { nv: 3, p: 'Vera tem R$ 5.000 e precisa de pelo menos R$ 4.800 daqui a um ano, para uma matrícula. Ela pensa em pôr 60% em renda fixa, que paga 10%, e 40% em ações. Em um cenário ruim, inventado para o teste, as ações caem 30%. Nesse cenário, a carteira:', o: ['termina com R$ 5.300 e atende', 'termina com R$ 3.500 e não atende', 'termina com R$ 4.700 e não atende', 'termina com R$ 4.000 e não atende'], c: 2, e: ['Você contou só o ganho da renda fixa e esqueceu a queda das ações.', 'Você aplicou a queda de 30% em todo o dinheiro.', '', 'Você fez 10% − 30% = −20%. Faltaram os pesos de cada parte.'], r: 'Renda fixa: 3.000 + 300 = 3.300. Ações: 2.000 − 600 = 1.400. Total: 4.700, menos que 4.800.' },
    { nv: 3, p: 'Um BDR fictício acompanha uma empresa do exterior. Em um ano, a ação dela subiu 10% em dólar. No mesmo período, o dólar caiu 10% em relação ao real. Sem contar taxas nem impostos, quem tinha esse BDR:', o: ['perdeu 1%', 'ficou no zero a zero', 'ganhou 10%', 'ganhou 20%'], c: 0, e: ['', 'As variações não se anulam, porque uma incide sobre o resultado da outra.', 'Faltou o câmbio. O valor em reais depende também do dólar.', 'Você somou. A queda do dólar reduz o valor em reais.'], r: '1,10 × 0,90 = 0,99, uma perda de 1%.' },
  ],
  imovel: [
    { nv: 1, p: 'Um imóvel de R$ 250.000 é comprado com 20% de entrada. Quanto será financiado?', o: ['R$ 50.000', 'R$ 225.000', 'R$ 230.000', 'R$ 200.000'], c: 3, e: ['Essa é a entrada.', 'Você usou 10% de entrada.', 'Você tirou R$ 20 mil. São 20% de R$ 250.000.', ''], r: 'Entrada: 50.000. 250.000 − 50.000 = 200.000.' },
    { nv: 1, p: 'No SAC, R$ 180.000 são financiados em 360 meses. Qual é a amortização de cada mês?', o: ['R$ 500', 'R$ 6.000', 'R$ 5.000', 'R$ 2.000'], c: 0, e: ['', 'Você dividiu por 30 anos. A parcela é mensal, e são 360 meses.', 'Confira os zeros: 180.000 ÷ 360.', 'Você dividiu 360 por 180 e acrescentou zeros. A conta é o inverso.'], r: '180.000 ÷ 360 = 500, igual em todos os meses.' },
    { nv: 1, p: 'No sistema PRICE sem correção, o que acontece ao longo do financiamento?', o: ['A parcela diminui todo mês', 'A parcela é fixa, e a parte de juros aumenta', 'A parcela é fixa, e a parte de juros diminui', 'A amortização é igual em todos os meses'], c: 2, e: ['Isso acontece no SAC.', 'A dívida cai, então os juros caem com ela.', '', 'Amortização igual é a regra do SAC.'], r: 'A dívida diminui, então cada parcela tem menos juros e mais amortização.' },
    { nv: 2, p: 'No SAC, R$ 60.000 são financiados em 100 meses a 1% ao mês. Qual é a segunda parcela?', o: ['R$ 1.200', 'R$ 1.194', 'R$ 1.188', 'R$ 600'], c: 1, e: ['Essa é a primeira. No segundo mês, a dívida já é de R$ 59.400.', '', 'Essa é a terceira.', 'Essa é só a amortização. Faltam os juros.'], r: 'Dívida: 59.400. Juros: 594. Parcela: 600 + 594 = 1.194.' },
    { nv: 2, p: 'Um apartamento de R$ 240.000 tem IPTU de R$ 1.200 por ano, e o dono gasta 1% do valor dele por ano em manutenção. Quanto isso custa por mês, além da parcela?', o: ['R$ 300', 'R$ 100', 'R$ 200', 'R$ 3.600'], c: 0, e: ['', 'Você contou só o IPTU.', 'Você contou só a manutenção.', 'Esse é o custo do ano. Falta dividir por 12.'], r: '1.200 + 2.400 = 3.600 por ano. 3.600 ÷ 12 = 300.' },
    { nv: 2, p: 'Um aluguel de R$ 1.200 por mês sobe 5% depois de um ano. Quanto se paga nos dois primeiros anos?', o: ['R$ 28.800', 'R$ 30.240', 'R$ 28.860', 'R$ 29.520'], c: 3, e: ['Faltou o reajuste do segundo ano.', 'Você aplicou o reajuste nos dois anos. O primeiro não tem.', 'Você somou o reajuste uma vez só. Ele vale para os 12 meses do segundo ano.', ''], r: '12 × 1.200 = 14.400 e 12 × 1.260 = 15.120. Total: 29.520.' },
    { nv: 3, p: 'Um casal compara dois caminhos no primeiro mês. Comprando, pagaria R$ 1.920 de juros e R$ 250 de custos de dono. A entrada de R$ 80.000 deixaria de render 0,6% ao mês. Alugando um imóvel igual, pagaria R$ 1.700. A amortização fica fora, porque vira patrimônio. Sem contar valorização, qual caminho tem o menor custo nesse mês?', o: ['Alugar, por R$ 470', 'Alugar, por R$ 950', 'Alugar, por R$ 700', 'Comprar, por R$ 480'], c: 1, e: ['Faltou o que a entrada deixou de render: R$ 480.', '', 'Faltaram os custos de dono, de R$ 250.', 'R$ 480 é o rendimento perdido da entrada. Ele é um custo de quem compra.'], r: 'Comprar: 1.920 + 250 + 480 = 2.650. Alugar: 1.700. Diferença: 950.' },
    { nv: 3, p: 'Um financiamento no SAC tem R$ 120.000, 100 parcelas e amortização fixa de R$ 1.200. Depois de pagar 20 parcelas, a família usa R$ 12.000 de uma herança para abater a dívida e mantém a amortização mensal. Quantas parcelas ainda faltam?', o: ['80', '75', '70', '90'], c: 2, e: ['Faltou contar o pagamento extra.', 'Você dividiu R$ 12.000 pela primeira parcela, R$ 2.400. O extra abate a dívida, sem juros.', '', 'Você descontou o extra, mas esqueceu as 20 parcelas já pagas.'], r: 'Dívida: 120.000 − 24.000 − 12.000 = 84.000. 84.000 ÷ 1.200 = 70.' },
  ],
  golpes: [
    { nv: 1, p: 'Alguém liga dizendo ser do seu banco. Qual pedido mostra que é golpe?', o: ['Que você confira o extrato no aplicativo', 'O código que acabou de chegar no seu celular', 'Que você ligue para o número do cartão', 'Que você vá à agência'], c: 1, e: ['Conferir por conta própria no aplicativo oficial é seguro.', '', 'Ligar para o canal oficial é a atitude certa.', 'Ir à agência leva você a um canal oficial.'], r: 'O código libera acesso à conta. Quem pede esse número quer entrar nela.' },
    { nv: 1, p: 'Uma aposta de R$ 10 tem 10% de chance de pagar R$ 80. Nos outros casos, paga zero. Quanto volta em média por aposta?', o: ['R$ 80', 'R$ 2', 'R$ 10', 'R$ 8'], c: 3, e: ['Esse é o prêmio, que sai só em 10% dos casos.', 'Essa é a perda média. A pergunta é quanto volta.', 'Esse é o valor apostado.', ''], r: '10% × 80 = 8. Em média, perdem-se R$ 2 por aposta.' },
    { nv: 1, p: 'Um site desconhecido vende um celular pela metade do preço e só aceita Pix. Qual é o primeiro passo?', o: ['Pesquisar o CNPJ e as reclamações da loja', 'Pagar logo, antes que acabe', 'Pedir desconto maior pelo chat', 'Mandar foto do documento para reservar'], c: 0, e: ['', 'A pressa é a ferramenta do golpe.', 'Isso não mostra se a loja existe.', 'Seus dados podem ser usados em outro golpe.'], r: 'Preço muito baixo e um único meio de pagamento são sinais de alerta. Pesquise antes de pagar.' },
    { nv: 2, p: 'Uma rifa tem 500 bilhetes de R$ 5 e um prêmio de R$ 1.500. Qual é o resultado médio de quem compra um bilhete?', o: ['Ganho de R$ 3', 'Perda de R$ 5', 'Perda de R$ 2', 'Zero a zero'], c: 2, e: ['R$ 3 é o que volta em média. Falta descontar o preço do bilhete.', 'Falta contar a chance de ganhar o prêmio.', '', 'Para empatar, o prêmio teria de ser R$ 2.500.'], r: '1.500 ÷ 500 = 3 voltam em média. 3 − 5 = −2.' },
    { nv: 2, p: 'Um perfil promete "5% por semana, garantidos", com juros compostos. Para cumprir, quanto ele teria de devolver por R$ 1.000 depois de 10 semanas?', o: ['cerca de R$ 1.629', 'R$ 1.500', 'R$ 1.050', 'cerca de R$ 1.551'], c: 0, e: ['', 'Isso são juros simples. A promessa fala em compostos.', 'Você contou só uma semana.', 'Você contou 9 semanas.'], r: '1.000 × 1,05¹⁰ = 1.629. Ganho garantido desse tamanho é sinal de fraude.' },
    { nv: 2, p: 'Em um jogo, voltam em média 90% do valor apostado. Uma pessoa começa com R$ 200 e reaposta tudo o que volta, por 3 rodadas. Quanto resta em média?', o: ['R$ 140,00', 'R$ 162,00', 'R$ 180,00', 'R$ 145,80'], c: 3, e: ['Você tirou 30% de uma vez. Cada perda incide sobre o que restou.', 'Você contou 2 rodadas.', 'Você contou 1 rodada.', ''], r: '200 × 0,9³ = 200 × 0,729 = 145,80.' },
    { nv: 3, p: 'Em um esquema, cada participante paga R$ 100 a quem o convidou e precisa trazer 3 pessoas. O primeiro nível tem 1 pessoa, e os seguintes têm 3, 9, 27 e 81. Depois disso, ninguém mais entra. Que parte dos participantes não recebe nada?', o: ['cerca de 33%', 'cerca de 67%', '75%', '81%'], c: 1, e: ['Essa é a parte que recebeu: 40 de 121.', '', 'Você olhou um grupo só, de 1 pessoa e 3 convidados. É preciso somar todos os níveis.', '81 é o número de pessoas do último nível. Falta dividir pelo total.'], r: 'Total: 1 + 3 + 9 + 27 + 81 = 121. O último nível não recebe: 81 ÷ 121 = 0,67.' },
    { nv: 3, p: 'Ivo caiu em um golpe e fez um Pix de R$ 600. No mesmo dia, contestou a transação no aplicativo do banco. O banco de quem recebeu encontrou só R$ 240 e bloqueou esse valor. Nenhum outro dinheiro foi localizado. Pelas regras de devolução do Pix, o que Ivo pode esperar?', o: ['Os R$ 600, porque o banco completa', 'Nada, porque Pix não pode ser contestado', 'Até R$ 240, se a fraude for confirmada', 'R$ 360, a parte que não foi achada'], c: 2, e: ['A devolução depende do dinheiro encontrado. Nas regras do Pix, o banco não precisa completar.', 'Há um mecanismo de devolução para fraude. O pedido pode ser feito em até 80 dias.', '', 'R$ 360 é o que não foi localizado, então não há o que devolver dessa parte.'], r: 'O mecanismo devolve o que foi bloqueado, depois da análise. Quanto antes a pessoa contesta, maior a chance.' },
  ],
  contrato: [
    { nv: 1, p: 'Nara foi contratada com carteira em 1º de julho e trabalhou até dezembro, com salário de R$ 2.100. Qual é o 13º proporcional, antes dos descontos?', o: ['R$ 2.100', 'R$ 1.050', 'R$ 175', 'R$ 350'], c: 1, e: ['Esse é o valor para quem trabalhou o ano inteiro.', '', 'Essa é a parte de um mês. Ela trabalhou 6.', 'Você dividiu por 6. São 6 partes de 12.'], r: '2.100 ÷ 12 × 6 = 1.050.' },
    { nv: 1, p: 'Qual destes valores a empresa paga sem descontar do salário de quem tem carteira assinada?', o: ['O FGTS', 'A contribuição do empregado à previdência', 'O imposto de renda retido', 'O dia de falta sem justificativa'], c: 0, e: ['', 'Essa contribuição sai do salário bruto.', 'Quando existe, ele é descontado do salário.', 'A falta sem justificativa pode ser descontada.'], r: 'O FGTS é um depósito da empresa, de 8% do salário.' },
    { nv: 1, p: 'Quantas horas por semana, no máximo, um aluno do ensino médio pode estagiar no período de aulas?', o: ['20', '42', '44', '30'], c: 3, e: ['Esse limite vale para a educação especial e para os anos finais do fundamental na EJA.', 'Esse é o limite geral da carteira assinada desde 16 de dezembro de 2026.', 'Esse era o limite geral da carteira assinada até 15 de dezembro de 2026.', ''], r: 'A Lei 11.788/2008 limita a 6 horas por dia e 30 por semana.' },
    { nv: 2, p: 'Davi foi demitido sem justa causa. A empresa depositou R$ 3.200 no FGTS durante o contrato. Sem contar rendimentos, quanto ele recebe somando o saque e a multa de 40%?', o: ['R$ 1.280', 'R$ 3.200', 'R$ 4.480', 'R$ 3.240'], c: 2, e: ['Essa é só a multa. Falta o saldo depositado.', 'Esse é só o saldo. Falta a multa.', '', 'Você somou R$ 40. A multa é de 40% dos depósitos.'], r: '3.200 × 40% = 1.280. 3.200 + 1.280 = 4.480.' },
    { nv: 2, p: 'Em 2026, o limite de faturamento do MEI é de R$ 81 mil no ano. Quem faturou R$ 68 mil até outubro pode faturar quanto, em média, em novembro e dezembro?', o: ['R$ 6.500', 'R$ 13.000', 'R$ 6.750', 'R$ 21.000'], c: 0, e: ['', 'Esse é o total que falta. São dois meses.', 'Você dividiu R$ 81 mil por 12. Parte do limite já foi usada.', 'Você usou o limite de 2027, de R$ 110 mil.'], r: '81.000 − 68.000 = 13.000. 13.000 ÷ 2 = 6.500.' },
    { nv: 2, p: 'Um eletricista autônomo quer ficar com R$ 2.400 por mês. Ele tem R$ 600 de custos, paga R$ 120 de contribuição e guarda R$ 480 para férias e meses fracos. Trabalha 20 dias. Quanto precisa cobrar por dia?', o: ['R$ 120', 'R$ 150', 'R$ 156', 'R$ 180'], c: 3, e: ['Você dividiu só a renda desejada. Custos, contribuição e reserva também saem do preço.', 'Faltaram a contribuição e a reserva.', 'Faltou a reserva para férias e meses fracos.', ''], r: '(2.400 + 600 + 120 + 480) ÷ 20 = 3.600 ÷ 20 = 180.' },
    { nv: 3, p: 'Ana compara duas propostas pelo ano inteiro. Nas duas, ainda falta tirar a contribuição e o imposto, e o FGTS fica fora da conta. Com carteira, receberia R$ 2.100 por mês, mais 13º e um terço de férias. Por conta própria, ficaria com R$ 2.700 por mês, já sem custos, mas espera passar 2 meses do ano sem clientes. Qual proposta soma mais?', o: ['Conta própria, por R$ 7.200', 'Carteira, por R$ 1.000', 'Conta própria, por R$ 4.400', 'Carteira, por R$ 300'], c: 1, e: ['Você comparou só os 12 meses. Faltaram 13º, férias e os meses sem clientes.', '', 'Você contou 12 meses de conta própria. Ela espera trabalhar 10.', 'Faltou o terço de férias, de R$ 700.'], r: 'Carteira: 13 × 2.100 + 700 = 28.000. Conta própria: 10 × 2.700 = 27.000.' },
    { nv: 3, p: 'Desde 16 de dezembro de 2026, o limite geral da jornada no Brasil é de 42 horas por semana, com duas folgas. Uma loja vai dividir essas horas igualmente em cinco dias. Um funcionário fez a conta e achou 8,4. Quanto tempo ele trabalha por dia?', o: ['8 horas e 40 minutos', '7 horas', '8 horas e 24 minutos', '8 horas e 48 minutos'], c: 2, e: ['O 0,4 é parte de uma hora, que tem 60 minutos: 0,4 × 60.', 'Você dividiu por 6 dias. Com duas folgas, são 5.', '', 'Você usou 44 horas, o limite anterior.'], r: '42 ÷ 5 = 8,4 horas. 0,4 × 60 = 24 minutos.' },
  ],
  imposto: [
    { nv: 1, p: 'Tabela fictícia: isento até R$ 2.000 e 10% do que passar, até R$ 4.000. Qual é o imposto sobre uma renda de R$ 3.000?', o: ['R$ 300', 'R$ 200', 'R$ 100', 'R$ 0'], c: 2, e: ['Você cobrou 10% da renda inteira. Os primeiros R$ 2.000 são isentos.', 'Você cobrou 10% da parte isenta. A taxa vale para o que passa dela.', '', 'A isenção vale para os primeiros R$ 2.000. O que passa paga.'], r: '(3.000 − 2.000) × 10% = 100.' },
    { nv: 1, p: 'Uma compra de R$ 80 tem R$ 12 de tributos na nota. Que parte do preço é tributo?', o: ['12%', '15%', '17,6%', '6,7%'], c: 1, e: ['R$ 12 é o valor em reais. Falta dividir por 80.', '', 'Você dividiu pelos R$ 68 sem tributo. A base é o preço pago.', 'Você dividiu 80 por 12. É o contrário.'], r: '12 ÷ 80 = 0,15.' },
    { nv: 1, p: 'Qual destes é um imposto sobre o consumo?', o: ['O que está dentro do preço de um tênis', 'O que é retido no salário', 'O IPVA pago pelo dono de um carro', 'A taxa para emitir um documento'], c: 0, e: ['', 'Esse incide sobre a renda.', 'O IPVA incide sobre a propriedade do veículo.', 'Isso é uma taxa, cobrada por um serviço específico.'], r: 'O imposto sobre o consumo vem dentro do preço e é pago por quem compra.' },
    { nv: 2, p: 'Tabela fictícia: isento até R$ 2.000, 10% de R$ 2.000 a R$ 4.000 e 20% acima. Qual é a taxa efetiva de uma renda de R$ 6.000?', o: ['20%', '15%', '30%', '10%'], c: 3, e: ['Essa é a taxa da última faixa. Só R$ 2.000 pagam 20%.', 'Você fez a média entre 10% e 20%. Falta calcular o imposto e dividir pela renda.', 'Você somou as taxas. Cada uma vale só na sua faixa.', ''], r: 'Imposto: 200 + 400 = 600. 600 ÷ 6.000 = 10%.' },
    { nv: 2, p: 'Um produto custa R$ 120 sem imposto. Sobre esse valor são somados 25% de imposto fictício. No preço final, o imposto representa:', o: ['20%', '25%', '30%', '80%'], c: 0, e: ['', '25% é a taxa sobre os R$ 120. A pergunta é sobre o preço final.', 'R$ 30 é o imposto em reais, não em porcentagem.', '80% é a parte do preço que não é imposto.'], r: '120 × 25% = 30. Preço final: 150. 30 ÷ 150 = 20%.' },
    { nv: 2, p: 'Uma pessoa ganha R$ 2.000 e gasta R$ 1.500 em produtos em que 20% do preço é imposto. Quanto da renda ela paga em imposto sobre o consumo?', o: ['20%', '75%', '15%', '26,7%'], c: 2, e: ['20% é a parte do preço. Ela não gastou a renda inteira.', '75% é a parte da renda que virou compra.', '', 'Você dividiu 20% por 75%. É para multiplicar.'], r: '1.500 × 20% = 300. 300 ÷ 2.000 = 15%.' },
    { nv: 3, p: 'Em um país fictício, o imposto mensal I depende da renda x. Até 2.000, I = 0. De 2.000 a 4.000, I = 0,10 · (x − 2.000). Acima de 4.000, I = 200 + 0,20 · (x − 4.000). Uma pessoa pagou R$ 700 de imposto no mês. Qual foi a renda dela?', o: ['R$ 3.500', 'R$ 6.500', 'R$ 9.000', 'R$ 7.500'], c: 1, e: ['Você dividiu 700 por 0,20, sem olhar as outras faixas.', '', 'Você usou a segunda faixa, que só vai até R$ 4.000 e tem imposto máximo de R$ 200.', 'Você esqueceu de tirar os R$ 200 que vêm da faixa anterior.'], r: '700 = 200 + 0,20 · (x − 4.000). 500 ÷ 0,20 = 2.500. x = 6.500.' },
    { nv: 3, p: 'O orçamento de uma cidade fictícia é de R$ 40 milhões: 25% para saúde, 30% para educação e 45% para as demais áreas. No ano seguinte, a arrecadação cai 5%. A prefeitura decide manter os valores em reais da saúde e da educação. De quanto será o corte nas demais áreas?', o: ['5%', '12,5%', '9,1%', 'cerca de 11,1%'], c: 3, e: ['5% é a queda do total. Como duas áreas não mudam, as outras perdem mais.', 'Você dividiu o corte por R$ 16 milhões, o valor já reduzido. A base é R$ 18 milhões.', 'Você dividiu o corte pelos R$ 22 milhões da saúde e da educação.', ''], r: 'Demais áreas: 18 milhões. Queda: 2 milhões. 2 ÷ 18 = 11,1%.' },
  ],
  consumidor: [
    { nv: 1, p: 'Um ventilador novo mostrou um defeito visível. Qual é o prazo legal para reclamar?', o: ['7 dias', '30 dias', '365 dias', '90 dias'], c: 3, e: ['Os 7 dias são para desistir de compra a distância.', 'Os 30 dias valem para produto não durável, como alimento.', 'Um ano pode ser a garantia do fabricante. A legal é outra.', ''], r: 'Ventilador é um produto durável: 90 dias.' },
    { nv: 1, p: 'O sabão está com etiqueta de R$ 7,50, mas passa no caixa por R$ 8,20. Quanto o cliente deve pagar?', o: ['R$ 7,50', 'R$ 8,20', 'R$ 7,85', 'Nada, por causa do erro'], c: 0, e: ['', 'Entre dois preços para o mesmo produto, vale o menor.', 'Essa é a média. A lei manda cobrar o menor.', 'O erro garante o menor preço, e não um produto de graça.'], r: 'A Lei 10.962/2004 manda cobrar o menor preço.' },
    { nv: 1, p: 'Uma compra feita pela internet chegou no dia 3 de maio. Qual é o último dia para desistir, pela lei?', o: ['8 de maio', '2 de junho', '10 de maio', '12 de maio'], c: 2, e: ['Você contou 5 dias. O prazo é de 7.', 'Você contou 30 dias. Esse prazo é o de defeito em produto não durável.', '', 'Você pulou o fim de semana. São 7 dias corridos.'], r: '3 de maio + 7 dias = 10 de maio.' },
    { nv: 2, p: 'Yuri comprou pela internet 2 camisetas de R$ 45, com frete de R$ 18, e desistiu de tudo dentro do prazo. Quanto deve receber de volta?', o: ['R$ 90', 'R$ 108', 'R$ 72', 'R$ 63'], c: 1, e: ['Faltou o frete, que também é devolvido.', '', 'Você descontou o frete. Ele volta para quem comprou.', 'Você contou só uma camiseta.'], r: '2 × 45 + 18 = 108.' },
    { nv: 2, p: 'Um liquidificador vem com garantia do fabricante de 12 meses, por escrito. O que acontece com a garantia legal?', o: ['Deixa de valer', 'Só vale se estiver escrita na nota', 'Só vale para quem compra garantia estendida', 'Continua valendo, e a do fabricante a complementa'], c: 3, e: ['A garantia do fabricante não pode tirar a que está na lei.', 'A garantia legal não depende de documento escrito.', 'A estendida é um serviço opcional, pago à parte.', ''], r: 'O Código de Defesa do Consumidor diz que a garantia contratual é complementar à legal.' },
    { nv: 2, p: 'O pacote de arroz de 500 g custa R$ 6,50, e o de 800 g custa R$ 9,60. Qual tem o menor preço por quilo?', o: ['O de 800 g, com R$ 1,00 a menos por quilo', 'O de 500 g, porque custa R$ 3,10 a menos', 'O de 500 g, com R$ 1,00 a menos por quilo', 'Os dois têm o mesmo preço por quilo'], c: 0, e: ['', 'Você comparou os pacotes. Eles têm tamanhos diferentes.', 'Você trocou os pacotes. Refaça: 6,50 ÷ 0,5 e 9,60 ÷ 0,8.', 'Divida cada preço pelo peso em quilos antes de comparar.'], r: '6,50 ÷ 0,5 = 13,00 por quilo. 9,60 ÷ 0,8 = 12,00 por quilo.' },
    { nv: 3, p: 'Um notebook de R$ 2.400 apresentou defeito, e a loja passou dos 30 dias sem consertar. Ela então ofereceu a Elisa um abatimento de 15%, para que ficasse com o aparelho. Outra oficina cobra R$ 290 pelo conserto. Se Elisa aceitar e consertar por conta própria, qual é a situação dela?', o: ['Sobram R$ 70, e a lei só permitia essa saída', 'Sobram R$ 70, e ela podia ter exigido o dinheiro', 'Faltam R$ 275, e ela podia ter exigido o dinheiro', 'Sobram R$ 360, e a lei só permitia essa saída'], c: 1, e: ['A conta está certa, mas depois dos 30 dias a escolha entre troca, dinheiro e abatimento é dela.', '', 'Você tratou 15% como R$ 15. O abatimento é 15% de R$ 2.400.', 'Faltou descontar o conserto. E a lei dá três opções a quem comprou.'], r: '2.400 × 15% = 360. 360 − 290 = 70. A escolha entre troca, dinheiro de volta e abatimento era dela.' },
    { nv: 3, p: 'Um cartaz anuncia: "Xampu a R$ 14,00. Leve 3 e pague 2". Uma cliente leva 3 frascos. No caixa, cada um passa por R$ 14,50, sem a promoção. Ela só percebe depois de pagar e volta com a nota e uma foto do cartaz. Quanto a loja deve devolver?', o: ['R$ 1,50', 'R$ 14,50', 'R$ 15,50', 'R$ 28,00'], c: 2, e: ['Você corrigiu o preço de cada frasco, mas esqueceu a promoção.', 'Você aplicou a promoção com o preço errado. O cartaz diz R$ 14,00.', '', 'Esse é o valor certo da compra, e não a devolução.'], r: 'Pago: 3 × 14,50 = 43,50. Devido: 2 × 14,00 = 28,00. Devolução: 15,50.' },
  ],
});

/* Ensino médio: apoio ao professor, um bloco por tema. */
Object.assign(window.APOIO = window.APOIO || {}, {
  salario: {
    erros: [
      ['Aplica a taxa da última faixa ao salário inteiro.', 'Desenhe o salário como uma barra cortada nos limites das faixas. Calcule cada pedaço em uma linha e só depois some.'],
      ['Acha que um aumento pode diminuir o líquido por causa da faixa nova.', 'Compare R$ 1.500 e R$ 1.600 no quadro. Só os R$ 100 novos pagam a taxa maior.'],
      ['Divide a despesa anual por 10 ou esquece que ela existe.', 'Liste com a turma as despesas de janeiro e divida cada uma por 12.']],
    facil: 'Comece com um salário dentro da primeira faixa, com uma taxa só. Depois, passe para um caso com duas faixas e entregue a tabela já montada, com espaço para cada parcela.',
    mais: 'Peça a função do salário líquido por partes, com a sentença de cada faixa, e um esboço do gráfico. O que acontece com a inclinação em R$ 1.500 e em R$ 3.000?',
    casa: { t: 'O orçamento de uma pessoa inventada', p: 'Crie uma pessoa com salário líquido de R$ 2.000 e monte um orçamento com pelo menos seis gastos. Explique em duas linhas o corte que você faria primeiro.' },
    conversa: 'Duas pessoas têm o mesmo salário no contrato. Por que uma pode receber menos que a outra na conta?',
  },
  juros: {
    erros: [
      ['Multiplica a taxa mensal por 12 para achar a taxa anual composta.', 'Calcule mês a mês com R$ 100 a 10% por três meses. A turma vê R$ 133,10, e não R$ 130.'],
      ['Usa a taxa ao mês com o tempo em anos.', 'Peça que escreva a unidade ao lado de cada número antes de montar a conta.'],
      ['Arredonda no meio do caminho e chega a outro valor.', 'Combine que o arredondamento só acontece no fim, com duas casas.']],
    facil: 'Troque a fórmula por uma tabela com mês, juros e saldo. Use taxa de 10% e três meses, para a conta caber de cabeça.',
    mais: 'Investigue em quantos meses o valor dobra com 1%, 2%, 3% e 6% ao mês. Compare com a conta 72 ÷ taxa e diga quando a aproximação falha.',
    casa: { t: 'Duas curvas no papel', p: 'Faça uma tabela de R$ 100 a 10% ao mês, por 6 meses, nos juros simples e nos compostos. Desenhe os dois gráficos no mesmo eixo.' },
    conversa: 'Você prefere receber R$ 100 por dia durante um mês ou 1 centavo que dobra a cada dia?',
  },
  credito: {
    erros: [
      ['Compara propostas só pelo valor da parcela.', 'Coloque os dois totais lado a lado. Pergunte o que a pessoa faria com a diferença.'],
      ['Desconta o pagamento antes de somar os juros.', 'Monte sempre três linhas: dívida, mais juros, menos pagamento.'],
      ['Acha que pagar sempre reduz a dívida.', 'Mostre no simulador um pagamento igual aos juros do mês. O gráfico vira uma linha reta.']],
    facil: 'Dê uma tabela pronta de três meses, com só um espaço vazio por linha. Trabalhe com dívida de R$ 1.000 e juros de 10%.',
    mais: 'Monte em uma planilha a dívida de R$ 1.200 a 8% ao mês e compare pagamentos de R$ 100, R$ 160 e R$ 220. Faça o gráfico do total de juros em função do pagamento.',
    casa: { t: 'O preço do parcelado', p: 'Escolha um anúncio público com preço à vista e parcelado. Calcule o total e o acréscimo em porcentagem. Não é preciso comprar nada.' },
    conversa: 'Uma parcela de R$ 60 é mais barata que uma de R$ 100?',
  },
  inflacao: {
    erros: [
      ['Subtrai a inflação do rendimento e considera o resultado exato.', 'Refaça com números grandes: rendimento de 100% e inflação de 100%. A conta 2 ÷ 2 mostra ganho zero. Depois, teste 100% e 50%.'],
      ['Diz que os preços caíram quando a inflação diminuiu.', 'Compare 10% em um ano e 4% no outro com um produto de R$ 100. O preço continua subindo, só que mais devagar.'],
      ['Soma aumentos sucessivos.', 'Peça que calcule o preço depois de cada aumento, sem pular etapas.']],
    facil: 'Use um único produto e pergunte quantas unidades R$ 100 compram antes e depois do aumento. Deixe a fórmula do ganho real para a segunda parte.',
    mais: 'Monte uma cesta fictícia de cinco itens com pesos diferentes. Calcule a inflação da cesta e descubra que peso faria o índice subir um ponto.',
    casa: { t: 'A cesta inventada', p: 'Invente cinco produtos, com preço antigo, preço novo e peso. Calcule a inflação da sua cesta e diga qual item pesou mais.' },
    conversa: 'Se a inflação do país foi de 5%, por que uma família pode sentir 8%?',
  },
  reserva: {
    erros: [
      ['Calcula a meta pelo salário.', 'Entregue uma lista de gastos e peça que risquem o que dá para cortar. A meta usa só o que ficou.'],
      ['Esquece de descontar o que já está guardado.', 'Desenhe a meta como uma barra e pinte a parte que já existe antes de fazer a divisão.'],
      ['Escolhe a aplicação só pelo rendimento.', 'Pergunte: se o imprevisto for amanhã, o dinheiro sai? Quanto custaria um empréstimo nesse meio tempo?']],
    facil: 'Use gasto de R$ 1.000 e meta de 3 meses. Faça a divisão contando quantas parcelas cabem na meta, em uma régua desenhada.',
    mais: 'Compare a proteção de quem tem renda fixa e de quem tem renda variável. Invente seis meses de renda para cada pessoa e simule a reserva mês a mês.',
    casa: { t: 'Imprevisto ou esquecimento?', p: 'Liste dez gastos inesperados de uma pessoa inventada. Separe os que ninguém poderia prever dos que têm data marcada no ano.' },
    conversa: 'Matrícula em janeiro é uma emergência?',
  },
  investimentos: {
    erros: [
      ['Pensa que uma queda de 50% se recupera com alta de 50%.', 'Faça a conta com R$ 100 no quadro, em duas etapas. Depois, use a figura do tema para as outras quedas.'],
      ['Tira a média dos retornos sem usar os pesos.', 'Divida a carteira em reais, calcule cada parte e some no fim.'],
      ['Trata renda fixa como sem risco.', 'Lembre os dois casos do texto: quem deve pode não pagar, e vender antes do prazo pode dar perda.']],
    facil: 'Trabalhe com uma carteira de R$ 1.000, metade em cada tipo, e só dois cenários. Calcule em reais e passe para porcentagem no fim.',
    mais: 'Escreva o retorno da carteira como função da parte em renda variável, em cada cenário. Ache onde as três retas se cruzam e explique o que esse ponto significa.',
    casa: { t: 'Carteira de papel', p: 'Monte uma carteira fictícia de R$ 1.000 com duas partes e calcule o resultado em um ano bom e em um ano ruim inventados. Não use nomes de produtos reais.' },
    conversa: 'Alguém oferece ganho alto e sem risco. O que falta nessa frase?',
  },
  imovel: {
    erros: [
      ['Compara só a parcela com o aluguel.', 'Faça duas colunas com tudo o que cada pessoa paga, inclusive a entrada e a manutenção.'],
      ['Calcula os juros do SAC sobre a amortização.', 'Repita a ordem: juros sobre a dívida que resta, depois soma da amortização.'],
      ['Conclui que um dos caminhos é sempre melhor.', 'Peça que mude um controle do simulador até o resultado se inverter e que escreva a condição.']],
    facil: 'Use um financiamento de R$ 12.000 em 12 meses e preencha só as três primeiras linhas do SAC. O simulador completo fica para o fim, em dupla.',
    mais: 'Em uma planilha, monte SAC e PRICE para R$ 120.000 em 100 meses a 1% ao mês. Descubra em que mês a parcela do SAC fica menor que a do PRICE.',
    casa: { t: 'Três linhas do SAC', p: 'Monte as três primeiras parcelas de R$ 24.000 em 24 meses, a 1% ao mês, no SAC. Mostre juros, amortização e dívida em cada linha.' },
    conversa: 'Quem paga aluguel está jogando dinheiro fora?',
  },
  golpes: {
    erros: [
      ['Confia porque a pessoa já recebeu um pagamento.', 'Explique que os primeiros pagamentos servem de isca. Faça as contas de quantas pessoas novas o esquema precisa.'],
      ['Acha que o azar passado aumenta a chance na próxima.', 'Lance uma moeda 20 vezes com a turma e anote o que veio depois de três caras seguidas.'],
      ['Confunde o prêmio com o valor esperado.', 'Imagine 100 apostas iguais. Some tudo o que entrou e tudo o que saiu.']],
    facil: 'Entregue a lista dos cinco sinais (urgência, ganho garantido, pagamento adiantado, segredo e contato fora do canal oficial) e peça que marquem quais aparecem em cada mensagem.',
    mais: 'Crie um jogo de dados com prêmio e preço da rodada. Calcule o valor esperado, simule 100 rodadas em uma planilha e compare.',
    casa: { t: 'O cartaz dos sinais', p: 'Escreva uma mensagem de golpe inventada e marque os sinais que a denunciam. Use nomes fictícios e nenhum dado real.' },
    conversa: 'Por que pessoas cuidadosas também caem em golpes?',
  },
  contrato: {
    erros: [
      ['Compara o salário bruto com o valor cobrado por conta própria.', 'Leve os dois para a mesma base: um ano inteiro, já sem custos e descontos.'],
      ['Acha que o FGTS é descontado do salário.', 'Mostre o depósito em uma linha separada, paga pela empresa. O que sai do salário é a contribuição para a previdência e, conforme a renda, o imposto.'],
      ['Trata estágio como emprego com salário menor.', 'Volte ao termo de compromisso: a escola assina, há limite de horas e as tarefas precisam ter relação com o curso.']],
    facil: 'Compare só um mês de cada proposta, com três linhas: o que entra, o que sai e o que fica. Depois, acrescente o 13º e as férias.',
    mais: 'Escreva o ganho anual da conta própria como função do valor cobrado por mês. Ache o ponto de empate com a carteira para 0, 1, 2 e 3 meses sem trabalho.',
    casa: { t: 'O preço de um serviço', p: 'Escolha um serviço que uma pessoa inventada poderia prestar. Liste os custos, separe uma reserva para férias, defina os dias de trabalho e calcule quanto ela cobraria por dia para ficar com R$ 2.000 no mês.' },
    conversa: 'R$ 2.900 por conta própria valem mais que R$ 2.400 com carteira?',
  },
  imposto: {
    erros: [
      ['Aplica a taxa da faixa mais alta a toda a renda.', 'Preencha a tabela por linhas, uma por faixa. A soma só vem no fim.'],
      ['Diz que só paga imposto quem declara renda.', 'Use uma nota fiscal fictícia com o valor dos tributos. Quem compra também paga.'],
      ['Acha que cada imposto só pode ser gasto no assunto dele, como o IPVA em estradas.', 'Separe no quadro imposto e taxa. O imposto entra no caixa comum, e o orçamento define os gastos.']],
    facil: 'Trabalhe com duas faixas: isento até R$ 2.000 e 10% acima. Use rendas de R$ 1.500, R$ 2.500 e R$ 3.000 antes de incluir a terceira faixa.',
    mais: 'Desenhe o gráfico do imposto e o da taxa efetiva em função da renda, na tabela fictícia. Por que a taxa efetiva se aproxima de 20%, mas não chega lá?',
    casa: { t: 'O orçamento da cidade inventada', p: 'Divida R$ 100 milhões de uma cidade fictícia entre seis áreas, em porcentagem e em reais. Justifique a maior e a menor parte com um argumento cada.' },
    conversa: 'Quem não tem salário paga imposto?',
  },
  consumidor: {
    erros: [
      ['Aplica os 7 dias de arrependimento à compra em loja física.', 'Pergunte primeiro onde a compra foi feita. O prazo existe para quem comprou a distância.'],
      ['Confunde o prazo para reclamar com o prazo que a loja tem para consertar.', 'Faça uma linha do tempo com dois trechos: até 90 dias para reclamar de produto durável e, a partir da reclamação, 30 dias para resolver.'],
      ['Pensa que sem nota fiscal não há direito nenhum.', 'Explique que a nota facilita a prova. Comprovante de pagamento, fatura e mensagens também ajudam.']],
    facil: 'Entregue três cartões com os prazos (7, 30 e 90 dias) e peça que coloquem cada situação no cartão certo antes de fazer qualquer conta.',
    mais: 'Em dupla, escreva uma reclamação formal de um caso inventado, com data, pedido, prazo e lista de provas. Outra dupla responde como loja.',
    casa: { t: 'A regra de troca', p: 'Encontre a política de troca de uma loja na internet, sem comprar nem se cadastrar. Anote o que é promessa da loja e o que a lei já garante.' },
    conversa: 'Presente repetido e sem defeito: a loja é obrigada a trocar?',
  },
});

/* Médio: história de abertura, perguntas da prática e palavras que abrem ao toque. */
(() => {
  const F = window.Fin, { R, R0, P, meses } = window.Fmt, T = (id) => window.TEMAS.find((t) => t.id === id), anos = (n) => n === 1 ? '1 ano' : n + ' anos';
  const historia = (id, conversa, p, o, c, r) => { const t = T(id); t.conversa = conversa; t.palpite = { p, o, c, r }; };
  historia('salario', [['rosa', 'Assinei meu primeiro contrato: R$ 2.400 por mês. Já fiz a lista do que vou comprar!'], ['lia', 'Espera o dinheiro cair na conta antes de comprar.']],
    'Quanto você acha que vai cair na conta da Rosa?', ['Os R$ 2.400 inteiros', 'Perto de R$ 2.200', 'Perto de R$ 1.200'], 1, 'Na nossa tabela inventada, saem R$ 195 de desconto e caem R$ 2.205. É com esse valor que ela deve fazer a lista.');
  historia('juros', [['davi', 'Guardei R$ 1.000 a 2% ao mês. São R$ 20 por mês, então em um ano ganho R$ 240. Certo?'], ['lia', 'Quase. E os juros que os R$ 20 também ganham?']],
    'Quanto o Davi vai ganhar em um ano?', ['Os mesmos R$ 240', 'Um pouco mais que R$ 240', 'O dobro de R$ 240'], 1, 'Com juros compostos, ele ganha R$ 268,24. Em um ano a diferença é pequena. Em muitos anos, ela fica enorme.');
  historia('credito', [['nina', 'Eu devia R$ 1.000 no cartão e paguei R$ 150. Agora só devo R$ 850!'], ['lia', 'Você olhou os juros? São de 10% ao mês.']],
    'Quanto a Nina ainda deve?', ['R$ 850', 'R$ 950', 'R$ 1.100'], 1, 'Ela deve R$ 950. Dos R$ 150, R$ 100 pagaram os juros do mês. Só R$ 50 diminuíram a dívida.');
  historia('inflacao', [['otto', 'Meu salário subiu 4% este ano. Vou poder comprar mais!'], ['lia', 'No mercado, os preços subiram 6%.']],
    'Com o salário novo, o Otto compra mais ou menos coisas?', ['Mais coisas', 'A mesma quantidade', 'Menos coisas'], 2, 'Menos. O salário subiu 4%, mas os preços subiram 6%. Ele consegue comprar 1,9% menos do que antes.');
  historia('reserva', [['mei', 'Gasto R$ 1.600 por mês com o essencial. Se eu ficar sem trabalho, o que tenho guardado dura quanto?'], ['lia', 'Eu faço essa conta ao contrário: quantos meses eu quero aguentar?']],
    'Quanto a Mei deveria ter guardado?', ['R$ 1.600, um mês', 'De R$ 4.800 a R$ 9.600', 'R$ 50.000, por garantia'], 1, 'Uma referência comum é guardar de 3 a 6 meses do gasto essencial. Para ela, são de R$ 4.800 a R$ 9.600.');
  historia('investimentos', [['gil', 'Vou colocar meus R$ 1.000 em ações. Ação sempre sobe, né?'], ['lia', 'E se vier um ano ruim, em que elas caem 20%?']],
    'Quem deixa 70% em renda fixa e 30% em ações, nesse ano ruim:', ['Perde 20%', 'Perde um pouco', 'Ainda ganha um pouco'], 2, 'Se a renda fixa rende 10% no ano, ela ganha R$ 70 e as ações perdem R$ 60. Sobram R$ 10. O Gil, só com ações, perderia R$ 200.');
  historia('imovel', [['davi', 'Meu tio diz que pagar aluguel é jogar dinheiro fora.'], ['lia', 'Eu pago R$ 700 de aluguel e já pensei nisso. Mas comprar também tem custo.']],
    'Quem compra financiado sempre termina com mais dinheiro?', ['Sim, sempre', 'Não, nunca', 'Depende dos números'], 2, 'Depende. Juros, valor do aluguel e rendimento do dinheiro investido mudam o resultado. Na próxima tela, você mexe em cada um.');
  historia('golpes', [['lia', 'Um colega do trabalho perdeu cinco apostas seguidas. Ele diz que agora é a vez dele de ganhar.'], ['gil', 'E a aposta sabe que ele perdeu?']],
    'Depois de cinco derrotas, a chance de ganhar a próxima:', ['Aumenta', 'Diminui', 'Continua igual'], 2, 'Continua igual. A aposta não lembra do passado. E, na média, quem joga recebe de volta menos do que colocou.');
  historia('contrato', [['rosa', 'Posso ganhar R$ 2.400 com carteira ou cobrar R$ 2.900 por conta própria. Fico com os R$ 2.900!'], ['lia', 'Faça a conta do ano inteiro. Você teria R$ 500 de custos por mês e um mês sem trabalho.']],
    'No fim do ano, com qual das duas sobra mais?', ['Conta própria', 'Carteira assinada', 'Dá na mesma'], 1, 'Nesse exemplo, a carteira. São R$ 29.400 no ano, contra R$ 25.440 por conta própria. Com outros números, o resultado pode virar.');
  historia('imposto', [['otto', 'Vou ganhar R$ 5.000 e cair na faixa de 20%. Vou perder R$ 1.000 de imposto!'], ['lia', 'Será que os 20% são sobre tudo?']],
    'Quanto o Otto paga de imposto?', ['R$ 1.000', 'R$ 400', 'R$ 200'], 1, 'Na nossa tabela inventada, ele paga R$ 400. Os 20% valem só para o que passa de R$ 4.000. No total, são 8% da renda.');
  historia('consumidor', [['mei', 'Comprei um fone pela internet. Chegou ontem e não gostei. Mas ele não tem defeito.'], ['lia', 'Você comprou a distância. Isso muda tudo.']],
    'A Mei pode devolver e receber o dinheiro?', ['Não, só se tivesse defeito', 'Sim, sem explicar o motivo', 'Sim, mas perde o frete'], 1, 'Ela tem 7 dias depois de receber o produto. Recebe tudo de volta, inclusive o frete, e não precisa explicar.');

  T('imovel').pratica.passos = [
    { t: 'Quanto custa comprar?', ids: ['preco', 'entrada'], diz: (v) => { const e = v.preco * v.entrada / 100; return [`A entrada é de ${R0(e)}.`, `O banco empresta ${R0(v.preco - e)}.`]; } },
    { t: 'Como fica o empréstimo?', ids: ['taxa', 'anos', 'tipo'], diz: (v) => { const x = F.comprarOuInvestir({ ...v, custo: 1 }); return [`Você paga por ${anos(v.anos)}.`, v.tipo === 'sac' ? `A parcela começa em ${R0(x.primeira.parcela)} e termina em ${R0(x.ultima.parcela)}.` : `A parcela é de ${R0(x.primeira.parcela)} por mês.`]; } },
    { t: 'E se alugar?', ids: ['aluguel'], diz: (v) => { const x = F.comprarOuInvestir({ ...v, custo: 1 }), g = x.primeira.parcela + v.preco * .01 / 12, d = Math.round(g) - v.aluguel; return [`Comprar gasta perto de ${R0(g)} no primeiro mês, com imposto e consertos.`, d === 0 ? 'Os dois gastam o mesmo.' : `Quem ${d > 0 ? 'aluga' : 'compra'} investe a diferença: ${R0(Math.abs(d))}.`]; } },
    { t: 'O que cresce mais com os anos?', ids: ['valoriza', 'rende'], diz: (v) => [`Em ${anos(v.anos)}, o imóvel passa a valer ${R0(F.composto(v.preco, v.valoriza, v.anos))}.`, `Só a entrada, investida, vira ${R0(F.composto(v.preco * v.entrada / 100, v.rende, v.anos * 12))}.`] }];
  T('inflacao').pratica.passos = [
    { t: 'Quanto você guarda, e por quanto tempo?', ids: ['c', 'n'], diz: (v) => [`São ${R0(v.c)} por ${anos(v.n)}.`, `Sem render, continuam ${R0(v.c)}.`] },
    { t: 'Quanto os preços sobem?', ids: ['inf'], diz: (v) => [`O que hoje custa ${R0(v.c)}`, `vai custar ${R0(F.composto(v.c, v.inf, v.n))}.`] },
    { t: 'Quanto o dinheiro rende?', ids: ['r'], diz: (v) => [`Os ${R0(v.c)} viram ${R0(F.composto(v.c, v.r, v.n))}.`, v.r === v.inf ? 'Compra o mesmo que hoje.' : v.r > v.inf ? 'Compra mais do que hoje.' : 'Compra menos do que hoje.'] }];
  T('reserva').pratica.passos = [
    { t: 'Quanto você precisa guardar?', ids: ['e', 'm'], diz: (v) => [`${R0(v.e)} × ${meses(v.m)}.`, `A meta é ${R0(v.e * v.m)}.`] },
    { t: 'Quanto falta?', ids: ['t'], diz: (v) => { const m = v.e * v.m; return v.t >= m ? [`Você já tem ${R0(v.t)}.`, 'A meta está cumprida.'] : [`${R0(m)} menos ${R0(v.t)}.`, `Faltam ${R0(m - v.t)}.`]; } },
    { t: 'Quanto dá para guardar por mês?', ids: ['g'], diz: (v) => { const m = v.e * v.m, f = m - v.t; return f <= 0 ? ['Não falta nada.', 'Dá para começar outra meta.'] : [`${R0(f)} ÷ ${R0(v.g)}.`, `Leva ${meses(F.mesesParaMeta(m, v.t, v.g))}.`]; } }];
  T('contrato').pratica.passos = [
    { t: 'Quanto rende um ano com carteira?', ids: ['bruto'], diz: (v) => { const l = v.bruto - F.desconto(v.bruto); return [`Caem ${R0(l)} por mês, mais 13º e férias.`, `São ${R0(l * (13 + 1 / 3))} no ano, fora o FGTS.`]; } },
    { t: 'Quanto entra por conta própria?', ids: ['fat', 'parado'], diz: (v) => [`${12 - v.parado} meses × ${R0(v.fat)}.`, `Entram ${R0((12 - v.parado) * v.fat)} no ano.`] },
    { t: 'Quanto disso vai para os custos?', ids: ['custo'], diz: (v) => { const c = (12 - v.parado) * v.custo + 960, s = (12 - v.parado) * v.fat - c; return [`${R0(c)} no ano, já com a contribuição.`, s >= 0 ? `Sobram ${R0(s)}.` : `Faltam ${R0(-s)}.`]; } }];

  const prev = 'O sistema que paga aposentadoria e ajuda quem fica sem poder trabalhar.', nf = 'O documento que prova a compra, com data e valor.', trib = 'O nome geral do que se paga ao governo: imposto, taxa e contribuição.', infl = 'O aumento geral dos preços.', auto = 'Quem trabalha por conta própria, sem patrão.';
  Object.assign(window.TOQUE = window.TOQUE || {}, {
    salario: { 'previdência': prev },
    juros: { 'calote': 'Quando alguém não paga o que deve.', 'inflação': infl, 'incide': 'A taxa é calculada em cima desse valor.', 'saldo': 'O valor que está acumulado agora.' },
    credito: { 'tarifas': 'Valores que o banco cobra por um serviço.', 'tributos': trib, 'rotativo do cartão': 'A dívida que nasce quando a pessoa não paga a fatura inteira.' },
    inflacao: { 'índice': 'Um número que resume a mudança de muitos preços.', 'IBGE': 'O instituto público que pesquisa a população, os preços e a economia do Brasil.' },
    reserva: { 'renda variável': 'Aqui, um ganho que muda todo mês, como comissão e bico.', 'autônomos': auto },
    investimentos: { 'fundo': 'Dinheiro de muitas pessoas, investido junto.', 'bolsa': 'O mercado onde se compram e vendem ações.', 'índice': 'Uma média que mostra como anda um grupo de ações.', 'cota': 'Um pedacinho de um fundo.', 'ativos': 'Coisas que valem dinheiro, como ações e títulos.', 'câmbio': 'O preço de uma moeda em outra, como o dólar em reais.', 'FGC': 'O fundo que devolve o dinheiro se o banco quebrar, até um limite.', 'inflação': infl },
    imovel: { 'amortização': 'A parte da parcela que diminui a dívida.', 'índice': 'Um número oficial usado para reajustar valores.', 'TR': 'Taxa Referencial, usada para corrigir financiamentos.', 'patrimônio': 'Tudo o que a pessoa tem, menos o que ela deve.' },
    golpes: { 'canal oficial': 'O telefone, o site ou o aplicativo da própria empresa.' },
    contrato: { 'vínculo de emprego': 'A relação que garante os direitos da CLT ao trabalhador.', 'termo de compromisso': 'O contrato do estágio.', 'recesso': 'O descanso do estagiário, parecido com férias.', 'FGTS': 'Um depósito que a empresa faz todo mês em uma conta no nome do empregado.', '13º': 'Um salário a mais no fim do ano.', 'CLT': 'A lei que reúne os direitos de quem tem carteira assinada.', 'previdência': prev, 'sem justa causa': 'Quando a empresa demite e a pessoa não cometeu falta grave.', 'seguro-desemprego': 'Um valor pago por alguns meses a quem perdeu o emprego.', 'CNPJ': 'O número de registro da empresa, como um CPF.', 'faturamento': 'Tudo o que entrou com as vendas, antes de tirar os custos.' },
    imposto: { 'incide': 'O imposto é calculado em cima desse valor.', 'tributos': trib, 'rendimento tributável': 'A parte da renda que entra na conta do imposto.', 'dívida pública': 'O que o governo deve a quem emprestou dinheiro a ele.', 'CBS': 'O novo tributo do governo federal sobre o que se compra.', 'PIS': 'Junto com a Cofins, é um tributo federal embutido nos preços.', 'ICMS': 'O imposto dos estados, embutido no preço dos produtos.', 'ISS': 'O imposto das cidades sobre os serviços.', 'IBS': 'O novo tributo de estados e cidades sobre o que se compra.' },
    consumidor: { 'fornecedor': 'Quem fabrica ou vende o produto.', 'abatimento': 'Um desconto no preço.', 'nota fiscal': nf, 'Procon': 'O órgão público que ajuda quem teve problema com uma compra.' }
  });
})();
