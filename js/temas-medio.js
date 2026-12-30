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
    { t: 'Juro é o preço do tempo', p: ['Quem empresta abre mão de usar o dinheiro hoje e cobra por isso. Quem toma emprestado paga para antecipar. A taxa diz quanto custa cada período, e taxa e tempo precisam estar na mesma unidade.'] },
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
    { p: 'Uma TV custa R$ 1.500 à vista ou 10 parcelas de R$ 180. Quanto o parcelado acrescenta sobre o preço à vista?', o: ['20%', '12%', '30%', '18%'], c: 0, e: ['', 'Compare o acréscimo de R$ 300 com 1.500.', 'R$ 300 é o acréscimo em reais, não em porcentagem.', '18% não sai desta conta. Total parcelado: 1.800.'], r: '10 × 180 = 1.800. Acréscimo de 300, e 300 ÷ 1.500 = 20%.' },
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
    { t: 'Risco, retorno e diversificação', p: ['Quem promete retorno alto sem risco está escondendo o risco. Diversificar é não depender de um só resultado: diminui o estrago de uma escolha ruim, mas não elimina perdas.', 'Do rendimento ainda saem impostos e taxas. Alguns produtos de renda fixa têm garantia do FGC, até um limite. Ações, ETFs e BDRs não têm.', 'Renda fixa também tem risco: quem deve pode não pagar, e vender antes do prazo pode dar perda.'], formula: 'retorno da carteira = soma de (peso × retorno) de cada parte' },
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
    { t: 'Dois jeitos de financiar', p: ['No sistema PRICE, a parcela é fixa: começa com muito juro e pouca amortização. No SAC, a amortização é fixa, então a parcela começa maior e diminui. Com a mesma taxa e o mesmo prazo, o SAC paga menos juros no total.'], formula: 'PRICE: parcela = V × i ÷ (1 − (1 + i)⁻ⁿ)' },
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
    limite: 'Taxas fictícias. Inclui custo de dono de 1% do imóvel ao ano e aluguel reajustado em 4% ao ano. Os valores são do futuro, sem descontar a inflação. Não inclui imposto de compra, cartório, seguro, condomínio nem imposto sobre o investimento.',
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
