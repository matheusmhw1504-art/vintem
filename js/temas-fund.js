/* Um tema completo para 8º e 9º ano e um para 6º e 7º, no mesmo motor do médio, com outro tom. */
{
const F = window.Fin, { R, R0, P } = window.Fmt;
window.TEMAS.push(
{
  id: 'parcelas', n: 8, etapa: 'f89', titulo: 'À vista ou parcelado?', resumo: 'Bia e Caio descobrem quanto custa a parcelinha', min: 45,
  bncc: ['EF08MA04', 'EF09MA05'], objetivo: 'Calcular descontos e acréscimos sucessivos e comparar formas de pagamento.',
  conversa: [['caio', 'Achei o tênis! R$ 300, ou 6 vezes de R$ 52. Dá pra pagar com a mesada.'], ['bia', 'E à vista, quanto fica?'], ['caio', 'Tem 10% de desconto. Mas aí eu preciso ter o dinheiro agora.'], ['bia', 'Então faz a conta antes. Pode ser que a parcelinha custe mais do que parece.']],
  teoria: [
    { t: 'Desconto se tira, acréscimo se soma', p: ['Dez por cento de R$ 300 são R$ 30. Com desconto de 10%, o preço cai para R$ 270. É o mesmo que multiplicar por 0,90, porque você paga 90% do preço.'], formula: 'preço com desconto = preço × (1 − taxa)' },
    { t: 'Compare o total, não a parcela', p: ['Seis parcelas de R$ 52 somam R$ 312. A parcela parece pequena, mas o total é maior que o preço à vista. A comparação certa é com o que você pagaria hoje.'] },
    { t: 'Porcentagens seguidas não se somam', p: ['Um desconto de 20% e depois outro de 10% não dão 30%. O segundo incide sobre um preço que já diminuiu: 0,80 × 0,90 = 0,72. O desconto total é de 28%.'] }],
  termos: [['À vista', 'Pagar tudo de uma vez, agora.'], ['Acréscimo', 'O que se paga a mais por parcelar.'], ['Taxa sucessiva', 'Uma porcentagem aplicada depois da outra.']],
  exemplo: { t: 'O tênis do Caio', linhas: [['À vista: 300 × 0,90', 'R$ 270,00'], ['Parcelado: 6 × 52', 'R$ 312,00'], ['Diferença', 'R$ 42,00'], ['Quanto isso é do preço à vista', '15,6%']], nota: 'Parcelar custa R$ 42 a mais.' },
  figura: { t: 'Quanto o tênis custa de verdade', barras: [['À vista', 270, 'R$ 270', 'azul'], ['Em 6 vezes', 312, 'R$ 312', 'ruim']] },
  pratica: {
    titulo: 'Monte a oferta', texto: 'Mude o desconto e a parcela para ver quando parcelar fica igual, melhor ou pior.',
    controles: [
      { id: 'p', rot: 'Preço na etiqueta', min: 50, max: 2000, step: 10, v: 300, f: R0 },
      { id: 'd', rot: 'Desconto à vista', min: 0, max: 30, step: 1, v: 10, f: P },
      { id: 'n', rot: 'Número de parcelas', min: 2, max: 12, step: 1, v: 6, f: (n) => n + ' vezes' },
      { id: 'q', rot: 'Valor da parcela', min: 5, max: 500, step: 1, v: 52, f: R0 }],
    calc(v) {
      const a = v.p * (1 - v.d / 100), t = v.n * v.q, dif = Math.round((t - a) * 100) / 100;
      return { nums: [['À vista', R(a)], ['Total parcelado', R(t)], [dif > 0 ? 'Parcelar custa a mais' : dif < 0 ? 'Parcelar custa a menos' : 'Diferença', R(Math.abs(dif)), P(Math.abs(dif) / a * 100) + ' do preço à vista', dif > 0 ? 'ruim' : '']],
        graf: { tipo: 'barras', itens: [['À vista', a, R0(a), 'azul'], ['Parcelado', t, R0(t), dif > 0 ? 'ruim' : 'azul']] } };
    },
    desafio: 'Com preço de R$ 300, desconto de 10% e 6 parcelas, ache a parcela que deixa os dois jeitos com o mesmo total.',
    ok: (v) => v.p === 300 && v.d === 10 && v.n === 6 && v.q === 45, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'Um fone de R$ 300 tem 10% de desconto à vista. Quanto ele custa?', o: ['R$ 290', 'R$ 270', 'R$ 30', 'R$ 330'], c: 1, e: ['Você tirou R$ 10, não 10%.', '', 'Esse é o valor do desconto.', 'Você somou em vez de tirar.'], r: '10% de 300 = 30. E 300 − 30 = 270.' },
    { p: 'O tênis custa R$ 270 à vista ou 6 vezes de R$ 52. Quanto se paga a mais no parcelado, em relação ao preço à vista?', o: ['4%', '42%', '13,5%', 'cerca de 15,6%'], c: 3, e: ['Você comparou 312 com 300. O preço à vista é 270.', 'R$ 42 é a diferença em reais.', 'Você dividiu por 312. A base é o preço à vista.', ''], r: '312 − 270 = 42. E 42 ÷ 270 = 0,156.' },
    { p: 'Um jogo de R$ 200 aumentou 10% e depois teve desconto de 10%. Quanto custa agora?', o: ['R$ 198', 'R$ 200', 'R$ 202', 'R$ 180'], c: 0, e: ['', 'Parece que volta, mas os 10% do desconto são sobre um preço maior.', 'O desconto é maior que o aumento, então o preço fica abaixo de 200.', 'Você esqueceu o aumento.'], r: '200 × 1,10 = 220. E 220 × 0,90 = 198.' },
    { p: 'Uma loja dá 20% de desconto e mais 10% no caixa, sobre o preço já reduzido. O desconto total é de:', o: ['30%', '32%', '28%', '2%'], c: 2, e: ['As porcentagens não se somam. A segunda é sobre um preço menor.', 'O total fica menor que 30%, não maior.', '', 'Você multiplicou 20% por 10%. Multiplique o que sobra: 0,80 × 0,90.'], r: '0,80 × 0,90 = 0,72. Você paga 72%, então o desconto é de 28%.' }],
  decisao: { caso: 'O celular do Caio quebrou. Um novo custa R$ 900 à vista ou 10 vezes de R$ 105. Ele tem R$ 950 guardados há dois anos.', p: 'O que ele deveria fazer?', o: [
    { t: 'Pagar à vista com o que guardou', bom: 'Economiza R$ 150 e não fica devendo.', olho: 'Sobram só R$ 50. Se algo mais acontecer, ele não tem de onde tirar.' },
    { t: 'Parcelar e manter o dinheiro guardado', bom: 'Continua com a reserva.', olho: 'Paga R$ 1.050 no total e fica 10 meses com a mesada comprometida.' },
    { t: 'Consertar ou comprar usado', bom: 'Pode resolver gastando bem menos.', olho: 'Peça garantia e confira a origem do aparelho.' }] },
},
{
  id: 'festa', n: 9, etapa: 'f67', titulo: 'A festa da turma', resumo: 'A Tina cuida do caixa. Vocês cuidam das escolhas', min: 45,
  bncc: ['EF06MA13', 'EF07MA02'], objetivo: 'Usar porcentagem, soma e divisão para planejar um gasto com limite.',
  conversa: [['tina', 'Oi! Eu sou a Tina, a tesoureira. Juntamos R$ 400 para a festa de 20 pessoas.'], ['tina', 'Regra número um: festa boa não termina com dívida.'], ['tina', 'Regra número dois: guardem 10% para algum imprevisto. Sempre aparece um!']],
  teoria: [
    { t: 'Dez por cento é fácil', p: ['Para achar 10%, divida por 10. Dez por cento de R$ 400 são R$ 40. Para achar 20%, faça 10% e dobre. Para 5%, faça 10% e corte pela metade.'], formula: '10% de um valor = valor ÷ 10' },
    { t: 'Primeiro o limite, depois a escolha', p: ['Se vocês têm R$ 400 e guardam R$ 40, podem gastar até R$ 360. Escolher antes de saber o limite é o jeito mais rápido de faltar dinheiro.'] },
    { t: 'Quanto dá para cada um', p: ['Dividir o total pelo número de pessoas mostra o custo por pessoa. Assim dá para comparar festas de tamanhos diferentes.'] }],
  termos: [['Orçamento', 'O plano de quanto entra e quanto pode sair.'], ['Imprevisto', 'Um gasto que ninguém esperava.'], ['Custo por pessoa', 'O total dividido por quem participa.']],
  exemplo: { t: 'A conta da Tina', linhas: [['Dinheiro da turma', 'R$ 400'], ['Guardar 10%', 'R$ 40'], ['Dá para gastar', 'R$ 360'], ['Por pessoa: 360 ÷ 20', 'R$ 18']], nota: 'Até R$ 18 por pessoa.' },
  figura: { t: 'Os R$ 400 da turma', barras: [['Dá para gastar', 360, 'R$ 360', 'azul'], ['Imprevisto', 40, 'R$ 40', 'amarelo']] },
  pratica: {
    tipo: 'escolhas', titulo: 'Montem a festa', texto: 'Escolham uma opção em cada linha. A Tina avisa se passar do limite.', limiteGasto: 360, pessoas: 20,
    grupos: [['Comida', [['Salgados', 110], ['Salgados e pizza', 170]]], ['Bebida', [['Suco', 40], ['Suco e refrigerante', 65]]], ['Doce', [['Bolo', 60], ['Bolo e brigadeiro', 95]]], ['Música', [['Caixa de som emprestada', 0], ['DJ', 120]]], ['Enfeites', [['Feitos pela turma', 15], ['Comprados prontos', 70]]]],
    desafio: 'Montem uma festa com pizza sem passar de R$ 360.', ok: (total, v) => v[0] === 1 && total <= 360, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'Quanto é 10% de R$ 400?', o: ['R$ 4', 'R$ 10', 'R$ 40', 'R$ 140'], c: 2, e: ['Isso é 1%.', '10 é a porcentagem, não o valor.', '', 'Divida 400 por 10.'], r: '400 ÷ 10 = 40.' },
    { p: 'Uma pizza de R$ 80 está com 25% de desconto. Quanto ela custa?', o: ['R$ 60', 'R$ 55', 'R$ 20', 'R$ 75'], c: 0, e: ['', 'Você tirou R$ 25. São 25% de 80.', 'Esse é o valor do desconto.', 'Calcule a quarta parte de 80.'], r: '25% é a quarta parte. 80 ÷ 4 = 20. E 80 − 20 = 60.' },
    { p: 'A festa custou R$ 285 para 20 pessoas. Quanto foi por pessoa?', o: ['R$ 15,00', 'R$ 12,50', 'R$ 28,50', 'R$ 14,25'], c: 3, e: ['Quase! 15 × 20 dá 300.', '12,50 × 20 dá 250.', 'Você dividiu por 10. São 20 pessoas.', ''], r: '285 ÷ 20 = 14,25.' },
    { p: 'A turma tinha R$ 400, gastou R$ 285 e separou R$ 40 para imprevistos. Quanto sobrou livre?', o: ['R$ 115', 'R$ 75', 'R$ 155', 'R$ 35'], c: 1, e: ['Faltou tirar os R$ 40 do imprevisto.', '', 'Você somou os R$ 40 em vez de tirar.', 'Refaça a conta: 400 − 285 − 40.'], r: '400 − 285 − 40 = 75.' }],
  decisao: { caso: 'A festa acabou e sobraram R$ 75 no caixa da Tina.', p: 'O que a turma faz com o dinheiro?', o: [
    { t: 'Dividir entre os 20', bom: 'É justo: todos ajudaram.', olho: 'Dá R$ 3,75 para cada um. Será que faz diferença?' },
    { t: 'Guardar para a próxima festa', bom: 'A próxima já começa com dinheiro.', olho: 'Combinem quem guarda e anotem o valor.' },
    { t: 'Comprar algo para a sala', bom: 'Todo mundo usa por mais tempo.', olho: 'Façam uma votação antes de gastar.' }] },
});
window.ETAPAS = [
  { id: 'medio', nome: 'Ensino médio', titulo: 'Trilha do ensino médio', texto: 'Oito temas e um projeto final. A ordem sugerida vai do primeiro salário às grandes decisões, mas você pode começar por qualquer um.', tom: 'Linguagem adulta, teoria, simuladores e situações do dia a dia.', planejados: [] },
  { id: 'f89', nome: '8º e 9º ano', titulo: 'Trilha do 8º e 9º ano', texto: 'Bia e Caio têm a sua idade e as mesmas dúvidas. Você ajuda os dois a decidir.', tom: 'Personagens adolescentes, situações de consumo e porcentagem aplicada.', planejados: ['Juros sem mistério', 'O anúncio que engana', 'Jogos online e dinheiro', 'Meu primeiro plano'] },
  { id: 'f67', nome: '6º e 7º ano', titulo: 'Trilha do 6º e 7º ano', texto: 'A Tina é a capivara tesoureira. Ela cuida do caixa e ajuda a turma nas contas.', tom: 'Mais lúdico, com mascote, escolhas visuais e contas curtas.', planejados: ['Quero ou preciso?', 'Qual pacote rende mais?', 'Minha mesada', 'Troca justa'] },
  { id: 'f15', nome: '1º ao 5º ano', titulo: 'Trilha do 1º ao 5º ano', texto: 'Esta etapa está planejada e ainda não foi construída.', tom: 'Atividades com cédulas de brinquedo, troco e compras simuladas.', planejados: ['O lanche da turma', 'Troco certo', 'Pedir ou esperar', 'De onde vem o dinheiro'] },
  { id: 'inf', nome: 'Educação infantil', titulo: 'Trilha da educação infantil', texto: 'Esta etapa está planejada e ainda não foi construída.', tom: 'Brincadeiras fora da tela, conduzidas pela professora.', planejados: ['Feirinha de fichas', 'Escolher e esperar', 'Guardar e cuidar'] }];
}
