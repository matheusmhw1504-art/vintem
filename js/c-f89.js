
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
    { p: 'O tênis custa R$ 270 à vista ou 6 vezes de R$ 52. Quanto se paga a mais no parcelado, em relação ao preço à vista?', o: ['4%', '42%', '13,5%', 'cerca de 15,6%'], c: 3, e: ['Você comparou 312 com 300. O preço à vista é 270.', 'R$ 42 é a diferença em reais.', 'Você dividiu por 312. A base é o preço à vista.', ''], r: '312 − 270 = 42. E 42 ÷ 270 = 0,156. É o acréscimo do plano inteiro, e não uma taxa por mês.' },
    { p: 'Um jogo de R$ 200 aumentou 10% e depois teve desconto de 10%. Quanto custa agora?', o: ['R$ 198', 'R$ 200', 'R$ 202', 'R$ 180'], c: 0, e: ['', 'Parece que volta, mas os 10% do desconto são sobre um preço maior.', 'O desconto é maior que o aumento, então o preço fica abaixo de 200.', 'Você esqueceu o aumento.'], r: '200 × 1,10 = 220. E 220 × 0,90 = 198.' },
    { p: 'Uma loja dá 20% de desconto e mais 10% no caixa, sobre o preço já reduzido. O desconto total é de:', o: ['30%', '32%', '28%', '2%'], c: 2, e: ['As porcentagens não se somam. A segunda é sobre um preço menor.', 'O total fica menor que 30%, não maior.', '', 'Você multiplicou 20% por 10%. Multiplique o que sobra: 0,80 × 0,90.'], r: '0,80 × 0,90 = 0,72. Você paga 72%, então o desconto é de 28%.' }],
  decisao: { caso: 'O celular do Caio quebrou. Um novo custa R$ 900 à vista ou 10 vezes de R$ 105. Ele tem R$ 950 guardados há dois anos.', p: 'O que ele deveria fazer?', o: [
    { t: 'Pagar à vista com o que guardou', bom: 'Economiza R$ 150 e não fica devendo.', olho: 'Sobram só R$ 50. Se algo mais acontecer, ele não tem de onde tirar.' },
    { t: 'Parcelar e manter o dinheiro guardado', bom: 'Continua com a reserva.', olho: 'Paga R$ 1.050 no total e fica 10 meses com a mesada comprometida.' },
    { t: 'Consertar ou comprar usado', bom: 'Pode resolver gastando bem menos.', olho: 'Peça garantia e confira a origem do aparelho.' }] },
});
}

/* 8º e 9º ano: Bia e Caio. Mesma estrutura dos temas do médio. */
{
const F = window.Fin, { R, R0, P, meses } = window.Fmt;
window.TEMAS.push(
{
  id: 'tempo', n: 10, etapa: 'f89', titulo: 'Juros sem mistério', resumo: 'O que é juro e por que ele cresce com o tempo', min: 45,
  bncc: ['EF08MA04', 'EF09MA05'], objetivo: 'Entender juro como o preço do tempo e comparar juros simples e compostos.',
  conversa: [['bia', 'Me empresta R$ 50? Mês que vem eu devolvo R$ 55.'], ['caio', 'Por que R$ 55?'], ['bia', 'Porque você vai ficar um mês sem o seu dinheiro. Os R$ 5 pagam essa espera.'], ['caio', 'Então isso é o juro. E se você demorar dois meses?']],
  teoria: [
    { t: 'Juro é o preço do tempo', p: ['Quem usa o dinheiro de outra pessoa paga por isso. Quem empresta recebe. O juro costuma aparecer como uma porcentagem por mês, que se chama taxa.', 'O tempo não explica tudo. A taxa sobe quando há mais risco de não receber, e também cobre custos e inflação. Por isso uma dívida costuma cobrar mais do que uma aplicação rende.'], formula: 'taxa = juro ÷ valor emprestado' },
    { t: 'Juro simples: igual todo mês', p: ['A taxa é calculada sempre sobre o valor do começo. R$ 500 a 2% ao mês rendem R$ 10 em cada mês, sem mudar.'], formula: 'total = valor × (1 + taxa × meses)' },
    { t: 'Juro composto: juro sobre juro', p: ['A cada mês a taxa é calculada sobre o que já acumulou. No começo quase não se nota. Com o tempo, a diferença abre. É assim que funcionam a maior parte das dívidas e dos investimentos.'], formula: 'total = valor × (1 + taxa)ᵐᵉˢᵉˢ' }],
  termos: [['Taxa', 'A porcentagem cobrada em cada período.'], ['Capital', 'O valor do começo.'], ['Montante', 'O capital mais os juros.']],
  exemplo: { t: 'R$ 500 a 2% ao mês, com juro composto', linhas: [['Começo', 'R$ 500,00'], ['1 mês: 500 × 1,02', 'R$ 510,00'], ['2 meses: 510 × 1,02', 'R$ 520,20'], ['3 meses: 520,20 × 1,02', 'R$ 530,60']], nota: 'No segundo mês o juro foi de R$ 10,20, e não de R$ 10,00. Os 20 centavos são juro sobre juro.' },
  figura: { t: 'R$ 500 a 2% ao mês, depois de um ano', barras: [['Juro simples', 620, 'R$ 620', 'cinza'], ['Juro composto', 634.12, 'R$ 634', 'azul']] },
  pratica: {
    titulo: 'Coloque o tempo para andar', texto: 'Mude o valor, a taxa e os meses. Veja em que ponto as duas linhas se separam.',
    controles: [
      { id: 'c', rot: 'Valor no começo', min: 100, max: 2000, step: 50, v: 500, f: R0 },
      { id: 'i', rot: 'Taxa por mês', min: 1, max: 10, step: 0.5, v: 2, f: P },
      { id: 'n', rot: 'Tempo', min: 1, max: 36, step: 1, v: 24, f: meses }],
    calc(v) {
      const s = [], c = []; for (let k = 0; k <= v.n; k++) { s.push(F.simples(v.c, v.i, k)); c.push(F.composto(v.c, v.i, k)); }
      const a = s[v.n], b = c[v.n];
      return { nums: [['Juro simples', R0(a)], ['Juro composto', R0(b)], ['Diferença', R(b - a), 'só de juro sobre juro']], graf: { tipo: 'linhas', eixo: 'meses', x: c.map((_, k) => k), series: [['Composto', c, 'azul'], ['Simples', s, 'amarelo']] } };
    },
    desafio: 'Com R$ 500 a 2% ao mês, qual é o primeiro mês em que o juro composto passa de R$ 600?',
    ok: (v) => v.c === 500 && v.i === 2 && v.n === 10, limite: 'Taxas inventadas, sem imposto nem tarifa.',
  },
  questoes: [
    { p: 'Você empresta R$ 200 a 5% ao mês, com juro simples, por 3 meses. Quanto recebe só de juros?', o: ['R$ 30', 'R$ 10', 'R$ 15', 'R$ 230'], c: 0, e: ['', 'Esse é o juro de um mês só.', '15% é a taxa dos três meses. Falta aplicar sobre os R$ 200.', 'Esse é o total, com o que você emprestou. A pergunta é só o juro.'], r: '5% de 200 = 10 por mês. Em 3 meses, 3 × 10 = 30.' },
    { p: 'R$ 100 rendem 10% ao mês, com juro composto. Quanto há depois de 2 meses?', o: ['R$ 120', 'R$ 110', 'R$ 121', 'R$ 102'], c: 2, e: ['Isso seria juro simples. No segundo mês, os 10% são sobre 110.', 'Esse é o valor depois de um mês.', '', 'Você somou o número de meses em vez de aplicar a taxa.'], r: '100 × 1,10 = 110. E 110 × 1,10 = 121.' },
    { p: 'No juro composto, o juro do segundo mês é calculado sobre:', o: ['o valor do começo', 'o valor do começo mais o juro do primeiro mês', 'só o juro do primeiro mês', 'o valor que falta pagar no fim'], c: 1, e: ['Isso é o juro simples.', '', 'O valor do começo continua valendo na conta.', 'O fim ainda não aconteceu. A conta usa o que existe hoje.'], r: 'O juro entra na conta e passa a render também. Por isso se chama juro sobre juro.' },
    { p: 'O Caio emprestou R$ 50 e recebeu R$ 55 um mês depois. Qual foi a taxa?', o: ['5%', '55%', '1,1%', '10%'], c: 3, e: ['R$ 5 é o juro em reais. Compare com os R$ 50.', 'R$ 55 é o total que voltou.', '1,1 é o número que multiplica 50 para dar 55. A taxa é o que passa de 1.', ''], r: '5 ÷ 50 = 0,10, que é 10%.' }],
  decisao: { caso: 'A Bia guardou R$ 300. O irmão mais velho pede emprestado para consertar o celular e promete devolver R$ 330 em dois meses.', p: 'O que a Bia faz?', o: [
    { t: 'Empresta e combina por escrito', bom: 'Ajuda o irmão e recebe R$ 30 a mais, 10% em dois meses.', olho: 'Se ele atrasar, ela fica sem o dinheiro e com uma briga em casa.' },
    { t: 'Empresta sem cobrar juro', bom: 'Em família, a ajuda pode valer mais que R$ 30.', olho: 'Combine a data de devolução do mesmo jeito.' },
    { t: 'Diz que não pode', bom: 'O dinheiro continua disponível para os planos dela.', olho: 'Explique o motivo. Dá para ajudar de outro jeito, como pesquisar um conserto mais barato.' }] },
},
{
  id: 'anuncio', n: 11, etapa: 'f89', titulo: 'O anúncio que engana', resumo: 'O que a propaganda mostra e o que ela deixa de fora', min: 45,
  bncc: ['EF08MA04', 'EF09MA05'], objetivo: 'Conferir descontos anunciados e reconhecer o que um anúncio não conta.',
  conversa: [['bia', 'Olha: só 12 vezes de R$ 39,90!'], ['caio', 'Só? Faz a conta.'], ['bia', 'R$ 478,80. O anúncio não falou esse número.'], ['caio', 'Quando ele não fala, é aí que eu desconfio.']],
  teoria: [
    { t: 'O que fica em letra pequena', p: ['Um anúncio existe para vender. Ele destaca o que chama atenção e encolhe o resto. Procure sempre quatro coisas: o preço total, o frete, o prazo e o que acontece depois do período grátis.'] },
    { t: 'Desconto de verdade se compara com o preço de antes', p: ['"De R$ 250 por R$ 200" é um desconto de 20%, porque 50 ÷ 250 = 0,20. Só que isso vale se a loja cobrava mesmo R$ 250. Olhe o preço em outras lojas e em outros dias.'], formula: 'desconto = (preço antigo − preço novo) ÷ preço antigo' },
    { t: 'Publicidade precisa se apresentar', p: ['Quem é pago para falar bem de um produto precisa deixar claro que é propaganda. O Código de Defesa do Consumidor diz que a pessoa tem que perceber isso na hora, com facilidade.'] }],
  termos: [['Publi', 'Conteúdo pago por uma marca.'], ['Gatilho de urgência', 'Frase ou relógio que apressa a compra.'], ['Preço total', 'Tudo o que você vai pagar, com frete e parcelas.']],
  exemplo: { t: 'A mochila da "super oferta"', linhas: [['Preço no mês passado', 'R$ 120'], ['Preço "de" no anúncio', 'R$ 150'], ['Desconto anunciado', '20%'], ['Preço com desconto: 150 × 0,80', 'R$ 120']], nota: 'O desconto é de 20% no papel. Para quem compra, é zero.' },
  figura: { t: 'A mochila antes e depois da oferta', barras: [['Mês passado', 120, 'R$ 120', 'azul'], ['Preço "de"', 150, 'R$ 150', 'cinza'], ['Na oferta', 120, 'R$ 120', 'amarelo']] },
  pratica: {
    tipo: 'mensagens', titulo: 'O anúncio conta tudo?', texto: 'Leia os seis anúncios e decida se falta alguma informação importante.', rotulos: ['Esconde algo', 'Está claro'], itens: 'anúncios',
    mensagens: [
      { de: 'Loja de tênis', t: 'De R$ 400 por R$ 280 à vista. Frete de R$ 15 para a sua cidade. Troca em até 7 dias.', golpe: false, m: 'O preço, o frete e a troca aparecem antes da compra. O total é R$ 295.' },
      { de: 'Loja de celulares', t: 'Leve agora! SÓ 12x de R$ 39,90!!!', golpe: true, m: 'Falta o total: 12 × 39,90 = R$ 478,80. Também não diz quanto custa à vista.' },
      { de: 'Influenciadora', t: 'Gente, esse é o meu creme preferido da vida. Mudou tudo! O link está no perfil.', golpe: true, m: 'Pode ser opinião, pode ser propaganda paga. Se for paga, ela precisa avisar.' },
      { de: 'Aplicativo de música', t: 'Teste grátis por 7 dias. Depois, R$ 19,90 por mês. Cancele quando quiser no próprio aplicativo.', golpe: false, m: 'Diz quanto custa depois do teste e como cancelar. Mesmo assim, anote a data.' },
      { de: 'Site de roupas', t: 'ATÉ 70% DE DESCONTO em todo o site', golpe: true, m: 'A palavra "até" muda tudo. Talvez uma única peça tenha 70%, e as outras, 5%.' },
      { de: 'Loja de jogos', t: 'Últimas 2 unidades! Esta oferta acaba em 09:59, 09:58, 09:57…', golpe: true, m: 'O relógio serve para apressar você. Recarregue a página: muitas vezes ele começa de novo.' }],
    tarefa: 'avaliar os seis anúncios e dizer que informação falta em cada um.', limite: 'Anúncios inventados.',
  },
  questoes: [
    { p: 'Um anúncio diz "só 12 vezes de R$ 39,90". Qual é o preço total?', o: ['R$ 478,80', 'R$ 399,00', 'R$ 468,80', 'R$ 51,90'], c: 0, e: ['', 'Você multiplicou por 10. São 12 parcelas.', 'Quase. Confira: 12 × 40 = 480, menos 12 × 0,10.', 'Você somou 12 com 39,90. É para multiplicar.'], r: '12 × 40 = 480. Tirando 12 × 0,10 = 1,20, fica 478,80.' },
    { p: 'Um fone passou de R$ 250 para R$ 200. O desconto é de:', o: ['50%', '25%', '20%', '80%'], c: 2, e: ['R$ 50 é o desconto em reais.', 'Você dividiu por 200. A base é o preço antigo.', '', '80% é a parte que ainda se paga.'], r: '50 ÷ 250 = 0,20, que é 20%.' },
    { p: 'Uma mochila custava R$ 120. A loja subiu o preço para R$ 150 e anunciou 20% de desconto. Quanto você economiza em relação ao preço antigo?', o: ['R$ 30', 'Nada', 'R$ 24', 'R$ 20'], c: 1, e: ['R$ 30 é o desconto sobre o preço que subiu.', '', 'Você calculou 20% de 120, mas a loja calcula sobre 150.', '20 é a porcentagem, não o valor.'], r: '150 × 0,80 = 120. É o mesmo preço de antes.' },
    { p: 'Na loja A o jogo custa R$ 90, mais R$ 18 de frete. Na loja B, R$ 100 com frete grátis. Qual sai mais barata?', o: ['A loja A, por R$ 10', 'As duas empatam', 'A loja B, por R$ 18', 'A loja B, por R$ 8'], c: 3, e: ['Faltou somar o frete da loja A.', 'Some o frete: 90 + 18 = 108.', 'R$ 18 é o frete. A diferença é entre os totais.', ''], r: 'Loja A: 90 + 18 = 108. Loja B: 100. A diferença é de 8.' }],
  decisao: { caso: 'Um influenciador que a Bia segue mostrou um fone de R$ 180 com cupom de 15% que só vale hoje. Em outra loja, o mesmo fone custa R$ 160.', p: 'O que a Bia faz?', o: [
    { t: 'Usa o cupom hoje', bom: 'Com o cupom o fone sai por R$ 153, R$ 7 a menos que na outra loja.', olho: 'Confira o frete antes de pagar. Ele pode comer esses R$ 7.' },
    { t: 'Espera e pesquisa com calma', bom: 'Descobre se o preço cai e se o fone é bom de verdade.', olho: 'Pode perder o cupom. Nesse caso, a perda é de R$ 7.' },
    { t: 'Não compra', bom: 'Ontem ela não estava procurando um fone. Fica com o dinheiro todo.', olho: 'Se o fone dela quebrou, adiar só empurra o problema.' }] },
},
{
  id: 'jogos', n: 12, etapa: 'f89', titulo: 'Jogos online e dinheiro', resumo: 'Moeda do jogo, caixa surpresa e a conta da sorte', min: 45,
  bncc: ['EF08MA22', 'EF08MA04'], objetivo: 'Usar probabilidade para calcular quanto custa tentar a sorte em um jogo.',
  conversa: [['caio', 'A caixa custa R$ 5 e tem 10% de chance de vir a armadura rara.'], ['bia', 'E se você abrir dez caixas?'], ['caio', 'Aí vem com certeza! Dez vezes dez dá cem por cento.'], ['bia', 'Não dá, não. Cada caixa começa do zero.']],
  teoria: [
    { t: 'Cada tentativa começa do zero', p: ['Se a chance é de 10%, ela é de 10% na primeira caixa e na centésima. O jogo não lembra que você perdeu antes. Dez caixas não garantem nada.'] },
    { t: 'Conte a chance de não vir', p: ['Fica mais fácil calcular ao contrário. A chance de não vir em uma caixa é 90%. Em duas, 0,90 × 0,90 = 81%. Em dez, 0,90 multiplicado dez vezes, cerca de 35%. O resto, 65%, é a chance de ter vindo pelo menos uma vez.'], formula: 'chance de vir = 1 − (chance de não vir)ᵛᵉᶻᵉˢ' },
    { t: 'A moeda do jogo esconde o preço', p: ['Quando o preço está em gemas, fica difícil sentir quanto se gastou. Os pacotes quase nunca batem com o preço do item, e sobra um resto que convida a comprar mais. Passe tudo para reais antes de decidir.'] },
    { t: 'O que diz a lei', p: ['Desde março de 2026, a Lei 15.211/2025 proíbe caixa surpresa paga em jogos feitos para crianças e adolescentes, ou que eles costumam acessar. Ela ainda pode aparecer em jogos para adultos. A conta da sorte também vale para pacote de figurinhas e brinquedo surpresa.'] }],
  termos: [['Caixa surpresa', 'Item pago em que o prêmio é sorteado. Também se chama loot box.'], ['Microtransação', 'Compra pequena dentro do jogo.'], ['Probabilidade', 'A chance de algo acontecer, de 0% a 100%.']],
  exemplo: { t: 'Caixa de R$ 5, com 10% de chance', linhas: [['5 caixas, R$ 25', '41% de chance'], ['10 caixas, R$ 50', '65% de chance'], ['22 caixas, R$ 110', '90% de chance']], nota: 'Nem gastando R$ 110 a armadura está garantida.' },
  figura: { t: 'Depois de abrir dez caixas', barras: [['Veio pelo menos uma vez', 65.1, '65%', 'azul'], ['Não veio nenhuma', 34.9, '35%', 'ruim']] },
  pratica: {
    titulo: 'Quanto custa a sorte?', texto: 'Mude o preço, a chance e o número de caixas. Veja quanto se gasta e o que se garante.',
    controles: [
      { id: 'p', rot: 'Preço da caixa', min: 1, max: 20, step: 1, v: 5, f: R0 },
      { id: 'c', rot: 'Chance do item raro', min: 1, max: 50, step: 1, v: 10, f: (x) => P(x, 0) },
      { id: 'n', rot: 'Caixas abertas', min: 1, max: 100, step: 1, v: 10, f: (n) => n + (n === 1 ? ' caixa' : ' caixas') }],
    calc(v) {
      const nao = Math.pow(1 - v.c / 100, v.n) * 100, sim = 100 - nao;
      return { nums: [['Gasto', R0(v.p * v.n)], ['Chance de ter vindo', P(sim, 0)], ['Gasto médio até vir', R0(v.p / v.c * 100), 'uns gastam menos, outros bem mais']],
        graf: { tipo: 'barras', itens: [['Veio pelo menos uma vez', sim, P(sim, 0), 'azul'], ['Gastou e não veio', nao, P(nao, 0), 'ruim']] }, frase: `De cada 100 jogadores que abrem ${v.n} ${v.n === 1 ? 'caixa' : 'caixas'}, uns ${Math.round(nao)} ficam sem o item.` };
    },
    desafio: 'Com 10% de chance por caixa, qual é o menor número de caixas para a chance passar de 90%?',
    ok: (v) => v.c === 10 && v.n === 22, limite: 'Preços e chances inventados.',
  },
  questoes: [
    { p: 'Cada caixa tem 10% de chance de trazer a armadura. O Caio vai abrir 10. Ela vem com certeza?', o: ['Sim, porque 10 × 10% = 100%', 'Não, cada caixa continua com 10%', 'Sim, se as nove primeiras falharem', 'Não, a chance diminui a cada caixa'], c: 1, e: ['As chances não se somam assim. Dá uns 65%.', '', 'A décima caixa não sabe o que veio antes.', 'A chance não diminui. Ela é sempre a mesma.'], r: 'Cada sorteio é independente. A chance de vir em dez caixas é 1 − 0,90¹⁰, cerca de 65%.' },
    { p: 'Qual é a chance de a armadura não vir em nenhuma de 2 caixas, com 10% cada uma?', o: ['80%', '90%', '81%', '19%'], c: 2, e: ['Você tirou 10% duas vezes. É para multiplicar.', 'Isso é para uma caixa só.', '', '19% é a chance de vir pelo menos uma vez.'], r: '0,90 × 0,90 = 0,81, que é 81%.' },
    { p: 'O jogo vende gemas em pacotes de 500 por R$ 10. A roupa custa 800 gemas. Quanto você precisa gastar?', o: ['R$ 16', 'R$ 20', 'R$ 10', 'R$ 30'], c: 1, e: ['Seria isso se desse para comprar 800 gemas. Só há pacotes de 500.', '', 'Um pacote só tem 500 gemas.', 'Dois pacotes já bastam.'], r: 'Dois pacotes têm 1.000 gemas e custam R$ 20. Sobram 200 gemas, que sozinhas não compram a roupa.' },
    { p: 'O passe do jogo custa R$ 12 por mês. Quanto se paga em um ano?', o: ['R$ 120', 'R$ 124', 'R$ 132', 'R$ 144'], c: 3, e: ['Você contou 10 meses.', 'Refaça: 12 × 12.', 'Você contou 11 meses.', ''], r: '12 × 12 = 144. É o preço de um jogo inteiro.' }],
  decisao: { caso: 'O Caio tem R$ 60. O evento com a armadura rara acaba no domingo. Cada caixa custa R$ 5, com 10% de chance.', p: 'O que ele faz com os R$ 60?', o: [
    { t: 'Abre 12 caixas', bom: 'A chance de vir é de 72%, e ele se diverte tentando.', olho: 'Em 28% dos casos ele gasta tudo e fica sem nada. E a vontade de abrir só mais uma aumenta.' },
    { t: 'Compra algo que sabe que vai receber', bom: 'Com R$ 60 dá para levar um jogo usado ou uma roupa com preço certo.', olho: 'A armadura do evento pode não voltar.' },
    { t: 'Guarda e espera o evento passar', bom: 'Muita coisa que parecia urgente no domingo perde a graça na segunda.', olho: 'Decida antes para que é esse dinheiro. Assim fica mais fácil não gastar.' }] },
},
{
  id: 'plano', n: 13, etapa: 'f89', titulo: 'Meu primeiro plano', resumo: 'Transformar uma vontade em um valor por mês', min: 45,
  bncc: ['EF08MA04', 'EF09MA05'], objetivo: 'Montar um plano com meta, prazo e valor mensal, e ajustar quando algo muda.',
  conversa: [['caio', 'Quero uma bicicleta de R$ 900.'], ['bia', 'Até quando?'], ['caio', 'Sei lá. Um dia.'], ['bia', '"Um dia" não é data. Me diz quanto você já tem e quanto consegue guardar.']],
  teoria: [
    { t: 'Meta tem valor e tem data', p: ['"Quero uma bicicleta" é vontade. "Quero juntar R$ 900 até outubro" é meta. Com um valor e uma data dá para fazer conta e saber se o plano fecha.'] },
    { t: 'A conta do plano', p: ['Tire do preço o que você já tem. O que falta, divida pelos meses ou pelo valor que consegue guardar.'], formula: 'meses = (meta − o que já tem) ÷ quanto guarda por mês' },
    { t: 'Plano bom aceita mudança', p: ['O preço pode subir e pode aparecer um gasto no caminho. Quando isso acontecer, há três saídas: guardar mais, esperar mais ou escolher uma meta menor.'] }],
  termos: [['Meta', 'O que você quer, com valor e data.'], ['Prazo', 'Quanto tempo o plano leva.'], ['Ajuste', 'Mudar o valor, a data ou a meta.']],
  exemplo: { t: 'A bicicleta do Caio', linhas: [['Preço', 'R$ 900'], ['Já tem', 'R$ 150'], ['Falta', 'R$ 750'], ['Guardando R$ 50 por mês: 750 ÷ 50', '15 meses']], nota: 'Se conseguir guardar R$ 75, o prazo cai para 10 meses.' },
  figura: { t: 'Quanto tempo leva para juntar os R$ 750', barras: [['R$ 50 por mês', 15, '15 meses', 'cinza'], ['R$ 75 por mês', 10, '10 meses', 'azul'], ['R$ 125 por mês', 6, '6 meses', 'azul']] },
  pratica: {
    titulo: 'Monte o plano', texto: 'Escolha a meta, diga quanto já tem e veja quando ela chega.',
    controles: [
      { id: 'm', rot: 'Preço da meta', min: 100, max: 3000, step: 50, v: 900, f: R0 },
      { id: 't', rot: 'Já tenho', min: 0, max: 1000, step: 10, v: 150, f: R0 },
      { id: 'g', rot: 'Guardo por mês', min: 10, max: 300, step: 5, v: 50, f: R0 }],
    calc(v) {
      const n = F.mesesParaMeta(v.m, v.t, v.g), fim = Math.max(n, 1), s = Array.from({ length: fim + 1 }, (_, k) => Math.min(v.m, v.t + v.g * k));
      return { nums: [['Falta', R0(Math.max(0, v.m - v.t))], ['Prazo', n ? meses(n) : 'Já deu'], ['Guardado em 6 meses', R0(v.t + v.g * 6)]], graf: { tipo: 'linhas', eixo: 'meses', x: s.map((_, k) => k), series: [['Guardado', s, 'azul'], ['Meta', s.map(() => v.m), 'amarelo']] } };
    },
    desafio: 'A bicicleta custa R$ 900 e o Caio já tem R$ 150. Quanto ele precisa guardar por mês para comprar em 10 meses?',
    ok: (v) => v.m === 900 && v.t === 150 && v.g === 75, limite: 'Sem juros, para a conta ficar limpa. Guardado em um lugar que rende, o prazo pode ser um pouco menor.',
  },
  questoes: [
    { p: 'A meta é R$ 600. A Bia já tem R$ 120 e guarda R$ 40 por mês. Em quantos meses ela chega lá?', o: ['15 meses', '12 meses', '18 meses', '10 meses'], c: 1, e: ['Você esqueceu os R$ 120 que ela já tem.', '', 'Você somou os R$ 120 em vez de tirar.', 'Refaça: 480 ÷ 40.'], r: '600 − 120 = 480. E 480 ÷ 40 = 12.' },
    { p: 'O Caio quer juntar R$ 900 em 6 meses, começando do zero. Quanto precisa guardar por mês?', o: ['R$ 150', 'R$ 90', 'R$ 540', 'R$ 15'], c: 0, e: ['', 'Com R$ 90 por mês ele teria R$ 540.', 'Você calculou outra coisa: 900 × 0,6. É para dividir.', 'Faltou um zero.'], r: '900 ÷ 6 = 150.' },
    { p: 'A Bia recebe R$ 80 por mês e guarda 25%. Quanto ela tem depois de 5 meses?', o: ['R$ 20', 'R$ 125', 'R$ 400', 'R$ 100'], c: 3, e: ['Esse é o valor de um mês.', 'Você multiplicou 25 por 5. Primeiro ache 25% de 80.', 'Esse é o total que ela recebeu.', ''], r: '25% de 80 = 20. E 20 × 5 = 100.' },
    { p: 'O fone que custava R$ 200 subiu 10%. Qual é a nova meta?', o: ['R$ 210', 'R$ 202', 'R$ 220', 'R$ 180'], c: 2, e: ['Você somou R$ 10, não 10%.', 'Isso é 1%.', '', 'Você tirou em vez de somar.'], r: '10% de 200 = 20. E 200 + 20 = 220.' }],
  decisao: { caso: 'O Caio já juntou R$ 500 dos R$ 900 da bicicleta nova. Um primo oferece uma usada, em bom estado, por R$ 550.', p: 'O que ele faz?', o: [
    { t: 'Pega R$ 50 emprestados e compra a usada', bom: 'Sai pedalando agora e economiza R$ 350.', olho: 'Teste freio, corrente e pneus antes. E combine quando devolve os R$ 50.' },
    { t: 'Continua guardando para a nova', bom: 'Ganha garantia e o modelo que queria.', olho: 'Faltam R$ 400. Guardando R$ 50 por mês, são mais 8 meses.' },
    { t: 'Espera um mês e compra a usada sem dever', bom: 'Junta os R$ 50 que faltam e não pede nada a ninguém.', olho: 'O primo pode vender antes. Vale pedir para ele segurar.' }] },
});
}

/* 8º e 9º ano: conta, cartão e Pix; meu primeiro negócio; a conta de luz de casa. */
{
const { R, R0, P } = window.Fmt;
const num = (x, casas = 1) => Number(x).toLocaleString('pt-BR', { maximumFractionDigits: casas });
const tempo = (m) => { const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
window.TEMAS.push(
{
  id: 'pix', n: 28, etapa: 'f89', titulo: 'Conta, cartão e Pix', resumo: 'De onde sai o dinheiro e o que conferir antes de pagar', min: 45,
  bncc: ['EF08MA04', 'EF09MA05'], objetivo: 'Diferenciar débito, crédito e Pix, calcular o juro de uma fatura e saber o que conferir antes de pagar.',
  conversa: [['caio', 'Passei R$ 60 no crédito e o saldo da conta nem mexeu. Saiu de graça?'], ['bia', 'Não. Esse valor vai aparecer na fatura.'], ['caio', 'E no Pix?'], ['bia', 'No Pix o dinheiro sai na hora. Por isso eu leio o nome de quem recebe antes de confirmar.']],
  teoria: [
    { t: 'Três jeitos de pagar', p: ['No débito e no Pix, o dinheiro sai da conta na hora. No crédito, a compra entra na fatura e você paga depois, numa data marcada.', 'Quem paga a fatura inteira até o vencimento não paga juro por ela. Se faltar uma parte, o juro é cobrado sobre o que faltou.'], formula: 'dívida no mês seguinte = o que faltou × (1 + taxa)' },
    { t: 'Leia antes de confirmar', p: ['O aplicativo mostra o nome de quem vai receber o Pix. Confira o nome e o valor. Se um dos dois estiver estranho, pare e fale com a pessoa ou a loja por outro canal.', 'A senha é só sua. Quem liga dizendo que é do banco e pede senha ou código está tentando um golpe.'] },
    { t: 'Tarifas e contestação', p: ['Pelo aplicativo, o banco não pode cobrar tarifa de pessoa física para enviar Pix. Pode haver cobrança em alguns casos, como receber por uma venda ou pedir o Pix no atendimento da agência.', 'Em caso de golpe, avise um adulto e conteste logo no aplicativo do banco. O prazo é de até 80 dias, mas a devolução depende do dinheiro que os bancos conseguirem localizar e bloquear. Chave digitada errada e arrependimento ficam de fora.', 'Essas regras mudam. Confira a versão atual no site do Banco Central, bcb.gov.br.'] }],
  termos: [['Saldo', 'O dinheiro que está na conta agora.'], ['Fatura', 'A conta do mês do cartão de crédito.'], ['Contestar', 'Avisar o banco de que houve golpe ou fraude e pedir análise.']],
  exemplo: { t: 'Uma fatura de R$ 400 que não foi paga inteira', linhas: [['Pagou no vencimento', 'R$ 250,00'], ['Faltou: 400 − 250', 'R$ 150,00'], ['Juro de 12%: 150 × 0,12', 'R$ 18,00'], ['Entra na próxima fatura', 'R$ 168,00']], nota: 'A taxa de 12% ao mês é inventada. Se houver compras novas, elas se somam aos R$ 168.' },
  figura: { t: 'Os R$ 150 que ficaram para depois, a 12% ao mês', barras: [['No vencimento', 150, 'R$ 150', 'azul'], ['1 mês depois', 168, 'R$ 168', 'amarelo'], ['2 meses depois', 188.16, 'R$ 188', 'ruim']] },
  pratica: {
    tipo: 'mensagens', titulo: 'Confirmar ou parar?', texto: 'Leia as seis situações. Decida se já dá para confirmar o pagamento ou se é melhor parar e conferir.', rotulos: ['Parar e conferir', 'Pode confirmar'], itens: 'pagamentos',
    mensagens: [
      { de: 'Cantina da escola', t: 'O lanche custa R$ 14. A tela do Pix mostra o nome da cantina e o valor de R$ 14,00.', golpe: false, m: 'O nome e o valor batem com a compra. É isso que você precisa ler antes de confirmar.' },
      { de: 'Loja de camisetas', t: 'Você leu o QR code do site. A tela mostra o nome de uma pessoa que você não conhece.', golpe: true, m: 'O nome não é o da loja. Pode ter explicação, mas pergunte à loja por um canal que você já conhecia.' },
      { de: 'Ligação do "banco"', t: 'Há uma compra suspeita. Para cancelar, digite agora a sua senha e o código que enviamos.', golpe: true, m: 'Senha e código não se passam a ninguém. Desligue e ligue para o número que está no cartão ou no aplicativo.' },
      { de: 'Papelaria do bairro', t: 'A compra deu R$ 23,50. A maquininha mostra R$ 23,50 no débito e você mesmo digita a senha.', golpe: false, m: 'O valor está certo e a senha ficou com você. No débito, os R$ 23,50 saem da conta na hora.' },
      { de: 'Sorveteria', t: 'O sorvete custa R$ 9. A maquininha mostra R$ 90,00 e o vendedor pede pressa.', golpe: true, m: 'Um zero a mais muda tudo. Peça para cancelar e digitar o valor de novo.' },
      { de: 'Vaquinha da turma', t: 'A Bia passou a chave dela na sala. A tela mostra o nome completo da Bia e R$ 12,00, como vocês combinaram.', golpe: false, m: 'Você recebeu a chave da própria Bia, e o nome e o valor conferem.' }],
    tarefa: 'avaliar os seis pagamentos e dizer o que cada pessoa deve conferir.', limite: 'Situações e valores inventados.',
  },
  questoes: [
    { p: 'A conta do Caio tem R$ 200. Hoje ele paga R$ 35 no débito, R$ 48 no Pix e R$ 60 no crédito. Qual é o saldo no fim do dia?', o: ['R$ 57', 'R$ 165', 'R$ 117', 'R$ 152'], c: 2, e: ['Você tirou também o crédito. Ele só sai quando a fatura for paga.', 'Faltou tirar o Pix, que também sai na hora.', '', 'Faltou tirar o débito.'], r: '200 − 35 − 48 = 117. Os R$ 60 do crédito vão para a fatura.' },
    { p: 'Uma fatura de R$ 300 recebeu um pagamento de R$ 220. Sobre o que faltou há juro de 10% ao mês, taxa inventada. Quanto disso entra na próxima fatura?', o: ['R$ 88', 'R$ 80', 'R$ 110', 'R$ 8'], c: 0, e: ['', 'Esse é o valor que faltou, ainda sem o juro.', 'Você calculou 10% sobre os R$ 300. O juro é sobre o que faltou.', 'R$ 8 é só o juro. Some com o que faltou.'], r: '300 − 220 = 80. E 80 × 1,10 = 88.' },
    { p: 'Você vai pagar uma loja, mas a tela do Pix mostra o nome de um desconhecido. O que fazer?', o: ['Confirmar, porque o QR code funcionou', 'Confirmar e contestar depois', 'Mandar um valor pequeno para testar', 'Parar e falar com a loja por outro canal'], c: 3, e: ['O código funcionar só mostra que a conta existe, e não de quem ela é.', 'A devolução não é garantida. Conferir antes é mais seguro.', 'O valor pequeno também iria para o desconhecido.', ''], r: 'O nome na tela é a sua última chance de conferir antes de o dinheiro sair.' },
    { p: 'A Bia digitou a chave errada e mandou R$ 20 a um desconhecido. A contestação por golpe serve para esse caso?', o: ['Sim, todo Pix pode ser cancelado', 'Não, ela não cobre erro de quem pagou', 'Sim, desde que ela peça em até 80 dias', 'Não, porque nenhum Pix pode ser devolvido'], c: 1, e: ['Depois de confirmado, o Pix não tem botão de cancelar.', '', 'O prazo de 80 dias é para golpe e fraude. Aqui houve engano.', 'Quem recebeu pode devolver. E, em caso de golpe, o banco pode devolver.'], r: 'A contestação atende golpe e fraude. Em um engano, a Bia pode pedir ajuda ao banco e contar com quem recebeu.' }],
  decisao: { caso: 'O Caio está vendendo o videogame antigo por R$ 250, com a ajuda da tia. O comprador mostra na tela um comprovante de Pix, mas o dinheiro não apareceu na conta. Ele diz que está com pressa.', p: 'O que o Caio faz?', o: [
    { t: 'Espera o dinheiro aparecer na conta', bom: 'Só entrega o videogame quando os R$ 250 estiverem no extrato.', olho: 'O comprador pode desistir. Se o pagamento for verdadeiro, a espera costuma ser curta.' },
    { t: 'Entrega e confia no comprovante', bom: 'Fecha a venda na hora e não discute com ninguém.', olho: 'Um comprovante pode ser falso. O Caio pode ficar sem o videogame e sem os R$ 250.' },
    { t: 'Marca a entrega para outro dia', bom: 'Dá tempo de conferir o extrato com a tia, sem pressão.', olho: 'Se o dinheiro cair, ele precisa cumprir o combinado e entregar.' }] },
},
{
  id: 'negocio', n: 29, etapa: 'f89', titulo: 'Meu primeiro negócio', resumo: 'Custo, preço e lucro na barraca de brigadeiro', min: 45,
  bncc: ['EF08MA04', 'EF09MA05'], objetivo: 'Calcular custo, receita e lucro de uma venda e descobrir quanto é preciso vender para pagar os gastos.',
  conversa: [['bia', 'A feira da escola é sábado. Vamos vender brigadeiro a R$ 2,50?'], ['caio', 'Se vendermos 60, são R$ 150 de lucro!'], ['bia', 'Isso é o que entra. E o leite condensado, as forminhas e a barraca?'], ['caio', 'Então preciso fazer outra conta.']],
  teoria: [
    { t: 'Custo é tudo o que se gasta para vender', p: ['Conte os ingredientes, as forminhas e o aluguel da barraca. Alguns gastos crescem com a produção, como o chocolate. Outros são iguais para 10 ou 100 brigadeiros, como a barraca.'], formula: 'custo de cada um = custo total ÷ quantidade' },
    { t: 'Receita e lucro são coisas diferentes', p: ['Receita é todo o dinheiro que entrou com as vendas. Lucro é o que sobra depois de pagar os custos. Se os custos forem maiores, a diferença se chama prejuízo. O lucro ainda precisa pagar o tempo de quem trabalhou.'], formula: 'lucro = receita − custo total' },
    { t: 'Quantos preciso vender?', p: ['Tire do preço o que cada brigadeiro custou em ingredientes. O que resta ajuda a pagar a barraca. Divida o valor da barraca por esse resto e você descobre quantos precisa vender para não perder dinheiro.'], formula: 'mínimo = barraca ÷ (preço − ingredientes de cada um)' }],
  termos: [['Custo', 'Tudo o que se gasta para produzir e vender.'], ['Receita', 'Todo o dinheiro que entra com as vendas.'], ['Lucro', 'O que sobra da receita depois dos custos.']],
  exemplo: { t: 'Sessenta brigadeiros a R$ 2,50', linhas: [['Ingredientes e forminhas: 60 × 1,00', 'R$ 60,00'], ['Aluguel da barraca', 'R$ 30,00'], ['Custo total', 'R$ 90,00'], ['Receita: 60 × 2,50', 'R$ 150,00'], ['Lucro: 150 − 90', 'R$ 60,00']], nota: 'O lucro é 40% da receita. Se sobrarem brigadeiros, o custo deles continua na conta.' },
  figura: { t: 'Para onde vão os R$ 2,50 de cada brigadeiro, vendendo 60', barras: [['Ingredientes', 1, 'R$ 1,00', 'cinza'], ['Barraca', 0.5, 'R$ 0,50', 'amarelo'], ['Lucro', 1, 'R$ 1,00', 'azul']] },
  pratica: {
    titulo: 'Abra a barraca', texto: 'Mude os custos, o preço e a quantidade. Veja quando a barraca começa a dar lucro.',
    controles: [
      { id: 'c', rot: 'Ingredientes de cada um', min: 0.5, max: 3, step: 0.25, v: 1, f: R },
      { id: 'b', rot: 'Aluguel da barraca', min: 0, max: 100, step: 5, v: 30, f: R0 },
      { id: 'p', rot: 'Preço de venda', min: 0.5, max: 6, step: 0.25, v: 2.5, f: R },
      { id: 'n', rot: 'Brigadeiros vendidos', min: 1, max: 150, step: 1, v: 60, f: (n) => n + (n === 1 ? ' brigadeiro' : ' brigadeiros') }],
    calc(v) {
      const rec = v.p * v.n, custo = v.c * v.n + v.b, l = rec - custo, resto = v.p - v.c;
      const frase = resto < 0 ? 'O preço é menor que o custo dos ingredientes. Quanto mais vende, maior o prejuízo.' : resto === 0 ? 'O preço só paga os ingredientes. Não sobra nada.' : v.b === 0 ? `Sem barraca para pagar, cada brigadeiro deixa ${R(resto)} de lucro.` : `Depois dos ingredientes, cada brigadeiro deixa ${R(resto)} para pagar a barraca.`;
      return { nums: [['Receita', R(rec)], ['Custo total', R(custo)], [l < 0 ? 'Prejuízo' : 'Lucro', R(Math.abs(l)), l > 0 ? P(l / rec * 100, 0) + ' da receita' : l === 0 ? 'as contas empataram' : 'faltou dinheiro para os custos', l < 0 ? 'ruim' : '']],
        graf: { tipo: 'barras', itens: [['Entrou', rec, R(rec), 'azul'], ['Custou', custo, R(custo), l < 0 ? 'ruim' : 'cinza']] }, frase };
    },
    desafio: 'Com ingredientes a R$ 1,00, barraca de R$ 30 e preço de R$ 2,50, qual é a menor quantidade vendida que não dá prejuízo?',
    ok: (v) => v.c === 1 && v.b === 30 && v.p === 2.5 && v.n === 20, limite: 'Preços inventados. A conta supõe que tudo o que foi feito foi vendido.',
  },
  questoes: [
    { p: 'A Bia gastou R$ 40 ao todo para fazer 50 brigadeiros. Quanto custou cada um?', o: ['R$ 1,25', 'R$ 0,80', 'R$ 10,00', 'R$ 8,00'], c: 1, e: ['Você dividiu 50 por 40. O dinheiro é que se divide pela quantidade.', '', 'Você subtraiu 40 de 50. É para dividir.', 'A vírgula saiu do lugar. Confira: 50 × 8 dá 400.'], r: '40 ÷ 50 = 0,80.' },
    { p: 'O Caio vendeu 40 brigadeiros a R$ 3 e gastou R$ 70 para produzir e vender. Qual foi o lucro?', o: ['R$ 120', 'R$ 190', 'R$ 70', 'R$ 50'], c: 3, e: ['Essa é a receita. Falta tirar o custo.', 'Você somou o custo. É para tirar.', 'Esse é o custo.', ''], r: '40 × 3 = 120. E 120 − 70 = 50.' },
    { p: 'Um doce custa R$ 2,00 para fazer e é vendido a R$ 2,50. O acréscimo sobre o custo é de:', o: ['25%', '20%', '50%', '125%'], c: 0, e: ['', 'Você dividiu por 2,50. A base é o custo.', 'São 50 centavos, não 50%.', '125% é o preço comparado com o custo. O acréscimo é o que passa de 100%.'], r: '0,50 ÷ 2,00 = 0,25, que é 25%.' },
    { p: 'A barraca custa R$ 36. Cada brigadeiro é vendido a R$ 2,50 e leva R$ 1,00 de ingredientes. Quantos é preciso vender para pagar tudo?', o: ['15 brigadeiros', '36 brigadeiros', '24 brigadeiros', '54 brigadeiros'], c: 2, e: ['Você dividiu por 2,50 e arredondou. Tire antes os ingredientes.', 'Você dividiu só pelos R$ 1,00 dos ingredientes.', '', 'Você multiplicou 36 por 1,50. É para dividir.'], r: '2,50 − 1,00 = 1,50. E 36 ÷ 1,50 = 24.' }],
  decisao: { caso: 'Faltam 20 minutos para a feira acabar e sobraram 20 brigadeiros. O preço é R$ 2,50 e quase ninguém está comprando. Os ingredientes já foram pagos.', p: 'O que a Bia e o Caio fazem?', o: [
    { t: 'Baixam o preço para R$ 1,50', bom: 'Se venderem todos, entram mais R$ 30.', olho: 'Quem comprou a R$ 2,50 pode reclamar. Avisem que é o preço do fim da feira.' },
    { t: 'Mantêm o preço de R$ 2,50', bom: 'Bastam 12 vendas para entrar os mesmos R$ 30.', olho: 'Se venderem só 4, entram R$ 10 e sobram 16 brigadeiros.' },
    { t: 'Dividem com quem ajudou na barraca', bom: 'É um jeito de agradecer, e nada vai para o lixo.', olho: 'Não entra mais dinheiro. Confiram antes se o que já venderam pagou os custos.' }] },
},
{
  id: 'energia', n: 30, etapa: 'f89', titulo: 'A conta de luz de casa', resumo: 'O que é kWh e quais aparelhos pesam mais', min: 45,
  bncc: ['EF08MA13', 'EF09MA08'], objetivo: 'Calcular o consumo de um aparelho em kWh, transformar em reais e comparar formas de economizar.',
  conversa: [['caio', 'Desliguei o carregador da tomada. Agora a conta de luz despenca.'], ['bia', 'E o seu banho de meia hora?'], ['caio', 'Banho é água, não é luz.'], ['bia', 'O chuveiro elétrico usa os dois. Vamos fazer a conta dele.']],
  teoria: [
    { t: 'Potência vezes tempo', p: ['A potência diz quanto o aparelho puxa de energia enquanto funciona. Ela vem em watts (W). Divida por 1.000 para achar os quilowatts (kW) e multiplique pelas horas de uso.'], formula: 'kWh = potência em W ÷ 1.000 × horas' },
    { t: 'Os dois números importam', p: ['Um chuveiro de 5.000 W ligado por 15 minutos gasta 1,25 kWh. Um computador de 200 W ligado por 8 horas gasta 1,6 kWh. O aparelho mais fraco gastou mais, porque ficou ligado muito mais tempo.'] },
    { t: 'De kWh para reais', p: ['A conta multiplica os kWh do mês pela tarifa, que é o preço de cada kWh. A tarifa muda de uma cidade para outra. Aqui usamos R$ 1,00, um valor inventado. Se o tempo de uso cai pela metade, o gasto daquele aparelho também cai pela metade.'], formula: 'gasto = kWh do mês × tarifa' }],
  termos: [['Potência', 'O ritmo em que o aparelho usa energia, em watts.'], ['kWh', 'A energia que um aparelho de 1.000 W usa em uma hora.'], ['Tarifa', 'O preço de cada kWh.']],
  exemplo: { t: 'Chuveiro de 5.000 W, 30 minutos por dia', linhas: [['Potência em kW: 5.000 ÷ 1.000', '5 kW'], ['Por dia: 5 × 0,5 hora', '2,5 kWh'], ['Em 30 dias: 2,5 × 30', '75 kWh'], ['Gasto: 75 × 1,00', 'R$ 75,00']], nota: 'Trinta minutos são 0,5 hora. Passe sempre os minutos para horas, dividindo por 60.' },
  figura: { t: 'Consumo em 30 dias, com aparelhos inventados', barras: [['Chuveiro, 30 min por dia', 75, '75 kWh', 'ruim'], ['Ventilador, 8 h por dia', 24, '24 kWh', 'amarelo'], ['Lâmpada, 5 h por dia', 1.5, '1,5 kWh', 'azul']] },
  pratica: {
    titulo: 'Quanto gasta este aparelho?', texto: 'Escolha a potência, o tempo de uso por dia e a tarifa. Compare com metade do tempo.',
    controles: [
      { id: 'w', rot: 'Potência', min: 10, max: 6000, step: 10, v: 5000, f: (x) => num(x) + ' W' },
      { id: 'm', rot: 'Tempo de uso por dia', min: 5, max: 600, step: 5, v: 60, f: tempo },
      { id: 't', rot: 'Tarifa por kWh', min: 0.5, max: 1.5, step: 0.05, v: 1, f: R }],
    calc(v) {
      const dia = v.w / 1000 * v.m / 60, mes = dia * 30, reais = mes * v.t;
      return { nums: [['Por dia', num(dia, dia < 0.1 ? 3 : 2) + ' kWh'], ['Em 30 dias', num(mes) + ' kWh'], ['Gasto no mês', R(reais)]],
        graf: { tipo: 'barras', itens: [['Como está', reais, R(reais), 'amarelo'], ['Com metade do tempo', reais / 2, R(reais / 2), 'azul']] } };
    },
    desafio: 'Com um chuveiro de 5.000 W e tarifa de R$ 1,00, quantos minutos por dia deixam o gasto do mês em R$ 100?',
    ok: (v) => v.w === 5000 && v.m === 40 && Math.abs(v.t - 1) < 1e-6, limite: 'Tarifa inventada, sem outras cobranças da conta. A geladeira liga e desliga sozinha: para ela, use o consumo informado na etiqueta.',
  },
  questoes: [
    { p: 'Um ventilador de 100 W fica ligado por 10 horas. Quanto ele consome?', o: ['1.000 kWh', '10 kWh', '0,1 kWh', '1 kWh'], c: 3, e: ['1.000 é o valor em Wh. Falta dividir por 1.000.', 'Você dividiu 100 por 10. É para multiplicar pelas horas e dividir por 1.000.', 'Faltou multiplicar pelas 10 horas.', ''], r: '100 ÷ 1.000 = 0,1 kW. E 0,1 × 10 = 1 kWh.' },
    { p: 'Qual destes usos consome mais energia?', o: ['Chuveiro de 5.000 W por 15 minutos', 'Computador de 200 W por 9 horas', 'Ventilador de 100 W por 10 horas', 'Lâmpada de 10 W por 24 horas'], c: 1, e: ['Ele tem a maior potência, mas usa 1,25 kWh em 15 minutos.', '', 'Dá 1 kWh. A potência é baixa, mesmo com 10 horas.', 'Tem o maior tempo, mas consome só 0,24 kWh.'], r: 'Computador: 0,2 × 9 = 1,8 kWh. É mais que 1,25, 1 e 0,24.' },
    { p: 'O banho do Caio passou de 20 para 15 minutos. O consumo do chuveiro nesse banho caiu:', o: ['5%', '33%', '25%', '75%'], c: 2, e: ['São 5 minutos, não 5%. Compare com os 20 minutos.', 'Você dividiu por 15. A base é o tempo de antes.', '', '75% é o que continuou sendo gasto.'], r: '5 ÷ 20 = 0,25. O consumo cai na mesma proporção do tempo.' },
    { p: 'Uma casa usou 120 kWh no mês. Com tarifa inventada de R$ 0,90, quanto deu?', o: ['R$ 108,00', 'R$ 133,33', 'R$ 120,90', 'R$ 10,80'], c: 0, e: ['', 'Você dividiu pela tarifa. É para multiplicar.', 'Você somou a tarifa. É para multiplicar.', 'A vírgula saiu do lugar. Confira: 120 × 1 já daria 120.'], r: '120 × 0,90 = 108.' }],
  decisao: { caso: 'Uma família quer gastar menos luz. O chuveiro é de 5.000 W e fica ligado 36 minutos por dia, somando três banhos. São 90 kWh por mês. A tarifa inventada é de R$ 1,00.', p: 'Por onde começar?', o: [
    { t: 'Encurtar cada banho em 3 minutos', bom: 'O chuveiro cai para 67,5 kWh. São R$ 22,50 a menos por mês, sem comprar nada.', olho: 'Depende de todos ajudarem. Um relógio no banheiro pode lembrar.' },
    { t: 'Usar a posição morna, de 3.000 W', bom: 'O consumo cai para 54 kWh. São R$ 36 a menos por mês com o mesmo tempo de banho.', olho: 'A água fica menos quente. No inverno talvez ninguém aguente.' },
    { t: 'Trocar 4 lâmpadas por outras mais econômicas', bom: 'De 15 W para 9 W, usadas 5 horas por dia, são R$ 3,60 a menos por mês.', olho: 'Se as quatro custarem R$ 36, a troca leva 10 meses para se pagar.' }] },
});
}

/* Banco de treino do 8º e 9º ano: 8 temas, 8 questões cada. */
Object.assign(window.BANCO = window.BANCO || {}, {
parcelas: [
  { nv: 1, p: 'Uma mochila de R$ 160 tem 15% de desconto à vista. Quanto se paga?', o: ['R$ 145', 'R$ 24', 'R$ 136', 'R$ 184'], c: 2, e: ['Você tirou R$ 15. São 15% de 160.', 'Esse é o valor do desconto.', '', 'Você somou o desconto em vez de tirar.'], r: '15% de 160 = 24. E 160 − 24 = 136.' },
  { nv: 1, p: 'Um tablet é vendido em 8 parcelas de R$ 65. Qual é o total?', o: ['R$ 520', 'R$ 73', 'R$ 480', 'R$ 585'], c: 0, e: ['', 'Você somou 8 com 65. É para multiplicar.', 'Você multiplicou só o 60. Faltam 8 × 5.', 'Isso são 9 parcelas.'], r: '8 × 65 = 520.' },
  { nv: 1, p: 'Quem paga 85% do preço recebeu um desconto de:', o: ['85%', '0,85%', '25%', '15%'], c: 3, e: ['85% é o que se paga. O desconto é o que falta para 100%.', '0,85 é o número que multiplica o preço, e não o desconto.', 'Refaça: 100 − 85.', ''], r: '100% − 85% = 15%.' },
  { nv: 2, p: 'Um patinete custa R$ 240 à vista. Parcelado, o total é R$ 276. Quanto por cento se paga a mais?', o: ['36%', '15%', 'cerca de 13%', '115%'], c: 1, e: ['R$ 36 é a diferença em reais.', '', 'Você dividiu por 276. A base é o preço à vista.', '115% é o total comparado com o preço à vista. O acréscimo é o que passa de 100%.'], r: '276 − 240 = 36. E 36 ÷ 240 = 0,15.' },
  { nv: 2, p: 'A loja A vende uma cadeira de R$ 500 com 12% de desconto à vista. A loja B vende em 10 parcelas de R$ 45. Onde o total é menor?', o: ['Loja B, com R$ 50 a menos', 'Loja B, porque a parcela é de R$ 45', 'Loja A, com R$ 10 a menos', 'Loja A, com R$ 60 a menos'], c: 2, e: ['Você comparou R$ 450 com a etiqueta de R$ 500. Aplique o desconto antes.', 'A parcela sozinha não diz o total.', '', 'R$ 60 é o desconto. Compare os dois totais.'], r: 'Loja A: 500 × 0,88 = 440. Loja B: 10 × 45 = 450.' },
  { nv: 2, p: 'Uma bota de R$ 250 subiu 20% e depois teve 20% de desconto. Quanto custa agora?', o: ['R$ 250', 'R$ 240', 'R$ 200', 'R$ 300'], c: 1, e: ['Os 20% do desconto são sobre um preço maior. Não volta ao mesmo valor.', '', 'Você aplicou só o desconto e esqueceu o aumento.', 'Esse é o preço depois do aumento. Falta o desconto.'], r: '250 × 1,20 = 300. E 300 × 0,80 = 240.' },
  { nv: 3, p: 'Uma bicicleta de R$ 800 pode ser paga à vista com 10% de desconto, ou com entrada de R$ 200 e mais 6 parcelas de R$ 110. Quanto o segundo jeito custa a mais que o primeiro?', o: ['R$ 60', 'R$ 140', 'R$ 200', 'Nada, ele sai R$ 60 mais barato'], c: 1, e: ['Você comparou com R$ 800. À vista, o preço tem desconto.', '', 'R$ 200 é a entrada.', 'Você esqueceu de somar a entrada às parcelas.'], r: 'À vista: 800 × 0,90 = 720. Parcelado: 200 + 6 × 110 = 860. A diferença é 140.' },
  { nv: 3, p: 'Uma loja deu dois descontos iguais, um depois do outro. No fim, o preço ficou 36% menor. De quanto foi cada desconto?', o: ['18%', '6%', '64%', '20%'], c: 3, e: ['Dois de 18% dariam 0,82 × 0,82 = 0,6724, um desconto de cerca de 33%.', '6 × 6 dá 36, mas o que se multiplica é a parte paga.', '64% é a parte do preço que se paga no fim.', ''], r: 'Paga-se 64% do preço. Como 0,80 × 0,80 = 0,64, cada desconto foi de 20%.' },
],
tempo: [
  { nv: 1, p: 'Quanto é o juro de um mês sobre R$ 400, com taxa de 3% ao mês?', o: ['R$ 3', 'R$ 12', 'R$ 412', 'R$ 120'], c: 1, e: ['3 é a porcentagem. Calcule 3% de 400.', '', 'Esse é o total, com o valor emprestado.', 'Isso seria 30%.'], r: '400 × 0,03 = 12.' },
  { nv: 1, p: 'A Bia emprestou R$ 250 e recebeu R$ 270 de volta. Qual foi o capital?', o: ['R$ 270', 'R$ 20', 'R$ 520', 'R$ 250'], c: 3, e: ['R$ 270 é o montante, com o juro junto.', 'R$ 20 é o juro.', 'Você somou o que saiu com o que voltou.', ''], r: 'Capital é o valor do começo: R$ 250.' },
  { nv: 1, p: 'Para somar 4% a um valor em uma conta só, multiplique por:', o: ['1,04', '0,04', '1,4', '4'], c: 0, e: ['', 'Isso dá só os 4%, sem o valor do começo.', '1,4 soma 40%.', 'Multiplicar por 4 quadruplica o valor.'], r: '100% + 4% = 104%, que é 1,04.' },
  { nv: 2, p: 'R$ 600 são emprestados a 2% ao mês, com juro simples. Em quantos meses o juro chega a R$ 60?', o: ['30 meses', '10 meses', '5 meses', '12 meses'], c: 2, e: ['Você dividiu 60 por 2. Os 2% são sobre R$ 600.', 'Você dividiu 600 por 60. Ache primeiro o juro de um mês.', '', 'R$ 12 é o juro de um mês, e não o número de meses.'], r: '2% de 600 = 12 por mês. E 60 ÷ 12 = 5.' },
  { nv: 2, p: 'R$ 1.000 ficam 2 meses a 10% ao mês. Quanto o juro composto dá a mais que o simples?', o: ['R$ 10', 'Nada, o total é igual', 'R$ 100', 'R$ 210'], c: 0, e: ['', 'Só é igual no primeiro mês.', 'R$ 100 é o juro do primeiro mês.', 'R$ 210 é todo o juro composto. Compare com os R$ 200 do simples.'], r: 'Composto: 1.000 × 1,10 × 1,10 = 1.210. Simples: 1.200. A diferença é 10.' },
  { nv: 2, p: 'Com juro simples, R$ 300 viraram R$ 336 em 4 meses. Qual foi a taxa por mês?', o: ['12%', '9%', '36%', '3%'], c: 3, e: ['12% é a taxa dos 4 meses juntos.', 'R$ 9 é o juro de um mês, em reais.', 'R$ 36 é o juro total, em reais.', ''], r: '36 ÷ 300 = 12% em 4 meses. E 12 ÷ 4 = 3% ao mês.' },
  { nv: 3, p: 'Uma dívida de R$ 200 cresce 10% ao mês, com juro composto. Ninguém paga nada por 3 meses. De quanto ela fica?', o: ['R$ 260,00', 'R$ 242,00', 'R$ 266,20', 'R$ 230,00'], c: 2, e: ['Isso é juro simples. A dívida cresce sobre o que já acumulou.', 'Esse é o valor depois de 2 meses.', '', 'Você somou R$ 10 por mês. São 10% da dívida.'], r: '200 × 1,10 = 220. 220 × 1,10 = 242. 242 × 1,10 = 266,20.' },
  { nv: 3, p: 'O Caio precisa de R$ 800 por 2 meses. A proposta A cobra 5% ao mês, com juro composto. A proposta B cobra 10,5% pelos 2 meses. Qual cobra menos?', o: ['A, com R$ 4 a menos', 'A, com R$ 2 a menos', 'B, porque cobra uma vez só', 'As duas cobram o mesmo'], c: 1, e: ['Você usou juro simples na proposta A e achou R$ 880.', '', 'Cobrar uma vez não torna mais barato. Compare os totais.', 'Os totais ficam perto, mas são diferentes. Calcule os dois.'], r: 'A: 800 × 1,05 × 1,05 = 882. B: 800 × 1,105 = 884.' },
],
anuncio: [
  { nv: 1, p: 'O anúncio mostra "camiseta por R$ 75". No fim da compra aparece um frete de R$ 12,50. Quanto se paga?', o: ['R$ 87,50', 'R$ 75,00', 'R$ 62,50', 'R$ 200,00'], c: 0, e: ['', 'Esse é o preço do anúncio, sem o frete.', 'Você tirou o frete. É para somar.', 'Você somou 125 no lugar de 12,50. Alinhe as vírgulas.'], r: '75 + 12,50 = 87,50.' },
  { nv: 1, p: 'Um aplicativo é grátis por 7 dias e depois custa R$ 14,90 por mês. O Caio esqueceu de cancelar e foi cobrado por 3 meses. Quanto ele pagou?', o: ['R$ 14,90', 'Nada, o teste era grátis', 'R$ 104,30', 'R$ 44,70'], c: 3, e: ['Esse é o valor de um mês.', 'Só os 7 primeiros dias eram grátis.', 'Você multiplicou pelos 7 dias. A cobrança é por mês.', ''], r: '3 × 14,90 = 44,70.' },
  { nv: 1, p: '"Até 60% de desconto em toda a loja." O que essa frase garante?', o: ['Todo produto tem 60% de desconto', 'Metade da loja tem 60% de desconto', 'Nenhum desconto passa de 60%', 'O menor desconto é de 60%'], c: 2, e: ['A palavra "até" indica o máximo, e não o desconto de todos.', 'A frase não diz quantos produtos chegam a 60%.', '', 'É o contrário: 60% é o maior.'], r: '"Até" marca o limite de cima. Um produto pode ter só 5%.' },
  { nv: 2, p: 'Um caderno custa R$ 30. Na promoção "leve 3 e pague 2", o desconto em cada caderno é de:', o: ['50%', 'cerca de 33%', '30%', 'cerca de 67%'], c: 1, e: ['Você comparou 1 com 2. Um dos três cadernos sai de graça.', '', '30 é o preço em reais.', '67% é a parte que se paga.'], r: 'Três cadernos valem 90 e custam 60. O desconto é 30 ÷ 90, cerca de 33%.' },
  { nv: 2, p: 'O anúncio diz "de R$ 320 por R$ 240". No mês passado, o produto custava R$ 250. Qual é o desconto em relação ao mês passado?', o: ['25%', '10%', 'cerca de 33%', '4%'], c: 3, e: ['25% é o desconto anunciado, sobre R$ 320.', 'R$ 10 é a diferença em reais.', 'Você dividiu 80 por 240. Use o preço do mês passado.', ''], r: '250 − 240 = 10. E 10 ÷ 250 = 0,04, que é 4%.' },
  { nv: 2, p: 'Um livro custa R$ 92. O cupom de 10% só vale a partir de R$ 100. A Bia põe uma caneta de R$ 10 e usa o cupom. Em relação a levar só o livro, ela paga:', o: ['R$ 10,20 a menos', 'R$ 0,20 a menos', 'R$ 10,00 a mais', 'R$ 0,20 a mais'], c: 1, e: ['R$ 10,20 é o desconto. Falta contar o preço da caneta.', '', 'Você esqueceu de usar o cupom.', 'Confira: 91,80 é menos que 92.'], r: '92 + 10 = 102. E 102 × 0,90 = 91,80. São R$ 0,20 a menos, com a caneta.' },
  { nv: 3, p: 'Um cereal vem em pacote de 400 g por R$ 10. A embalagem nova diz "25% a mais de cereal" e custa R$ 13. Qual tem o menor preço por 100 g?', o: ['O de 400 g, por R$ 0,10', 'O novo, porque traz 25% a mais', 'Os dois custam o mesmo', 'O novo, por R$ 0,10'], c: 0, e: ['', 'A quantidade subiu 25%, mas o preço subiu 30%.', 'Seriam iguais se o novo custasse R$ 12,50.', 'Você trocou os dois. Calcule cada preço por 100 g.'], r: '400 g: 10 ÷ 4 = 2,50. O novo tem 500 g: 13 ÷ 5 = 2,60.' },
  { nv: 3, p: 'Um anúncio diz: "8 em cada 10 clientes recomendam". A letra pequena conta que só 40 clientes responderam, de 2.000 que compraram. Que parte de todos os compradores disse que recomenda?', o: ['80%', '2%', '1,6%', '32%'], c: 2, e: ['80% vale só para quem respondeu.', '2% é a parte que respondeu, e não a que recomendou.', '', '32 é o número de pessoas, não a porcentagem.'], r: '80% de 40 = 32 pessoas. E 32 ÷ 2.000 = 0,016, que é 1,6%.' },
],
jogos: [
  { nv: 1, p: 'Você ganha um prêmio se tirar 5 ou 6 em um dado comum. Qual é a chance?', o: ['1/2', '1/6', '2/3', '1/3'], c: 3, e: ['Ganhar e perder não têm a mesma chance aqui. Conte as faces.', 'Essa é a chance de um número só. Aqui dois servem.', 'Essa é a chance de não ganhar.', ''], r: 'São 2 faces boas em 6. E 2/6 = 1/3.' },
  { nv: 1, p: 'Uma caixa tem 4% de chance de trazer a espada. Qual é a chance de ela não vir em uma caixa?', o: ['4%', '96%', '94%', '0,96%'], c: 1, e: ['Essa é a chance de vir.', '', 'Refaça: 100 − 4.', '0,96 é o número decimal. Em porcentagem, é 96%.'], r: '100% − 4% = 96%.' },
  { nv: 1, p: 'Em um jogo, 100 gemas custam R$ 5 e dá para comprar qualquer quantidade nesse preço. Quanto custam 360 gemas?', o: ['R$ 18,00', 'R$ 72,00', 'R$ 3,60', 'R$ 15,00'], c: 0, e: ['', 'Você dividiu 360 por 5. São R$ 5 a cada 100 gemas.', 'Você contou 1 centavo por gema. São 5 centavos.', 'Você contou 300 gemas. Faltam 60.'], r: '360 ÷ 100 = 3,6. E 3,6 × 5 = 18.' },
  { nv: 2, p: 'Cada caixa tem 20% de chance de trazer o item. Qual é a chance de ele não vir em nenhuma de 3 caixas?', o: ['40%', '48,8%', '51,2%', '60%'], c: 2, e: ['Você tirou 20% três vezes. É para multiplicar.', 'Essa é a chance de vir pelo menos uma vez.', '', 'Você somou 20% três vezes. As chances não se somam.'], r: '0,80 × 0,80 × 0,80 = 0,512, que é 51,2%.' },
  { nv: 2, p: 'Uma caixa custa R$ 4 e tem 5% de chance de trazer o item. Qual é o gasto médio até ele aparecer?', o: ['R$ 20', 'R$ 80', 'R$ 40', 'R$ 400'], c: 1, e: ['20 é o número médio de caixas. Falta o preço de cada uma.', '', 'Isso paga 10 caixas. Em média são 20.', 'Isso paga 100 caixas. Em 100, o item viria umas 5 vezes.'], r: 'Em média são 100 ÷ 5 = 20 caixas. E 20 × 4 = 80.' },
  { nv: 2, p: 'Jogadores anotaram 200 caixas abertas, e o item raro veio em 14. O jogo anuncia 10% de chance. Em que parte das caixas ele veio?', o: ['14%', '10%', '28%', '7%'], c: 3, e: ['14 é o número de caixas. Compare com 200.', '10% é o que o jogo anuncia, e não o que foi anotado.', 'Você dobrou 14. Para passar de 200 para 100, divida por 2.', ''], r: '14 ÷ 200 = 0,07, que é 7%.' },
  { nv: 3, p: 'Uma roleta cobra 40 moedas do jogo por giro. Em média, 1 em cada 4 giros paga 100 moedas, e os outros não pagam nada. O que se espera depois de 100 giros?', o: ['Perder cerca de 1.500 moedas', 'Ganhar cerca de 6.000 moedas', 'Perder cerca de 4.000 moedas', 'Ficar no zero a zero'], c: 0, e: ['', 'Você contou prêmio em todos os giros. Só 1 em 4 paga.', '4.000 é o que se gasta. Falta contar os prêmios.', 'Os prêmios somam 2.500, menos que o gasto.'], r: 'Gasto: 100 × 40 = 4.000. Prêmios: 25 × 100 = 2.500. A diferença é 1.500.' },
  { nv: 3, p: 'A caixa azul tem 10% de chance de trazer o escudo. A caixa verde tem 20%. Abrindo uma de cada, qual é a chance de o escudo vir pelo menos uma vez?', o: ['30%', '2%', '28%', '72%'], c: 2, e: ['Você somou as chances e contou duas vezes o caso em que ele vem nas duas.', '2% é a chance de vir nas duas.', '', '72% é a chance de não vir em nenhuma.'], r: 'Não vir: 0,90 × 0,80 = 0,72. Vir pelo menos uma vez: 1 − 0,72 = 0,28.' },
],
plano: [
  { nv: 1, p: 'Guardando R$ 35 por mês, quanto se junta em 8 meses?', o: ['R$ 43', 'R$ 280', 'R$ 245', 'R$ 315'], c: 1, e: ['Você somou 35 com 8. É para multiplicar.', '', 'Isso são 7 meses.', 'Isso são 9 meses.'], r: '35 × 8 = 280.' },
  { nv: 1, p: 'A meta é R$ 450 e a Bia já tem R$ 180. Quanto falta?', o: ['R$ 270', 'R$ 630', 'R$ 330', 'R$ 370'], c: 0, e: ['', 'Você somou. É para tirar o que ela já tem.', 'Você fez 80 − 50 nas dezenas. É preciso emprestar da centena.', 'Faltou descontar a centena emprestada.'], r: '450 − 180 = 270.' },
  { nv: 1, p: 'Faltam R$ 320 para a meta, e o prazo é de 8 meses. Quanto guardar por mês?', o: ['R$ 312', 'R$ 45', 'R$ 2.560', 'R$ 40'], c: 3, e: ['Você tirou 8 de 320. É para dividir.', 'Confira: 45 × 8 dá 360.', 'Você multiplicou. É para dividir.', ''], r: '320 ÷ 8 = 40.' },
  { nv: 2, p: 'A meta é R$ 500. O Caio já tem R$ 140 e guarda R$ 50 por mês. Depois de quantos meses ele pode comprar?', o: ['7 meses', '10 meses', '8 meses', '13 meses'], c: 2, e: ['Em 7 meses ele tem R$ 490. Ainda faltam R$ 10.', 'Você esqueceu os R$ 140 que ele já tem.', '', 'Você somou os R$ 140 à meta em vez de tirar.'], r: '500 − 140 = 360. E 360 ÷ 50 = 7,2. Ele precisa do oitavo mês.' },
  { nv: 2, p: 'A Bia já guardou R$ 210 de uma meta de R$ 600. Que parte da meta ela completou?', o: ['21%', '65%', '39%', '35%'], c: 3, e: ['Você trocou R$ 210 por 21%. Divida por 600.', '65% é o que falta.', 'R$ 390 é o que falta, em reais. A pergunta é outra.', ''], r: '210 ÷ 600 = 0,35, que é 35%.' },
  { nv: 2, p: 'O plano era guardar R$ 60 por mês durante 10 meses. O Caio guardou por 4 meses e depois ficou 2 sem guardar. Quanto precisa guardar em cada mês que resta?', o: ['R$ 60', 'R$ 90', 'R$ 72', 'R$ 120'], c: 1, e: ['Assim ele chegaria a R$ 480, e a meta é R$ 600.', '', 'Você contou 5 meses. Restam 10 − 4 − 2 = 4.', 'R$ 120 é só o que ele deixou de guardar.'], r: 'Meta: 600. Já tem 240 e faltam 360. Restam 4 meses: 360 ÷ 4 = 90.' },
  { nv: 3, p: 'Um violão custa R$ 800 e vai subir 5% antes da compra. A Bia já tem R$ 240 e quer comprar em 6 meses. Quanto guardar por mês?', o: ['R$ 100,00', 'R$ 93,33', 'R$ 140,00', 'R$ 40,00'], c: 0, e: ['', 'Você usou o preço antigo e esqueceu o aumento.', 'Você esqueceu os R$ 240 que ela já tem.', 'R$ 40 é o valor do aumento.'], r: '800 × 1,05 = 840. 840 − 240 = 600. E 600 ÷ 6 = 100.' },
  { nv: 3, p: 'A Bia guarda R$ 50 todo mês. O Caio guarda R$ 20 no primeiro mês e aumenta R$ 10 a cada mês. Depois de quantos meses os dois têm o mesmo total?', o: ['3 meses', '4 meses', '7 meses', '8 meses'], c: 2, e: ['Você dividiu a diferença de R$ 30 por 10. Some o que cada um já guardou.', 'No quarto mês os dois guardam R$ 50, mas a Bia já tinha mais.', '', 'No oitavo mês o Caio já passou: R$ 440 contra R$ 400.'], r: 'Em 7 meses a Bia tem 350. O Caio tem 20 + 30 + 40 + 50 + 60 + 70 + 80 = 350.' },
],
pix: [
  { nv: 1, p: 'Em qual forma de pagamento o dinheiro só sai da conta depois, com a fatura?', o: ['Débito', 'Pix feito na hora', 'Dinheiro vivo', 'Crédito'], c: 3, e: ['No débito, o valor sai da conta na hora da compra.', 'No Pix feito na hora, o valor já sai da conta.', 'O dinheiro vivo troca de mão na hora.', ''], r: 'No crédito, a compra entra na fatura, que vence em uma data marcada.' },
  { nv: 1, p: 'A conta da Bia tem R$ 90. Ela recebe um Pix de R$ 45 e paga R$ 28 no débito. Qual é o saldo?', o: ['R$ 107', 'R$ 163', 'R$ 17', 'R$ 62'], c: 0, e: ['', 'Você somou o débito. Ele sai da conta.', 'Você tirou o Pix que ela recebeu. Ele entra na conta.', 'Você esqueceu o Pix que ela recebeu.'], r: '90 + 45 = 135. E 135 − 28 = 107.' },
  { nv: 1, p: 'Alguém liga, diz que é do banco e pede a senha para "cancelar uma compra". O que fazer?', o: ['Passar a senha e trocar depois', 'Desligar e ligar para o número oficial', 'Passar só metade da senha', 'Pedir que mandem o pedido por mensagem'], c: 1, e: ['Alguns minutos bastam para usarem a sua conta.', '', 'Nenhuma parte da senha deve ser contada.', 'A mensagem pode ser do mesmo golpista.'], r: 'A senha é só sua. O número oficial está no cartão e no aplicativo.' },
  { nv: 2, p: 'Um jogo custa R$ 150 em 3 parcelas de R$ 50 no crédito. No Pix há 8% de desconto. Quanto se economiza no Pix?', o: ['R$ 8', 'R$ 138', 'R$ 12', 'Nada, 3 × 50 já dá R$ 150'], c: 2, e: ['8 é a porcentagem. Calcule 8% de 150.', 'Esse é o preço no Pix.', '', 'O parcelado dá R$ 150, mas no Pix o preço é menor.'], r: '150 × 0,08 = 12.' },
  { nv: 2, p: 'Uma fatura de R$ 500 recebeu R$ 380. O que faltou tem juro inventado de 15% ao mês. Há R$ 90 de compras novas. De quanto é a próxima fatura?', o: ['R$ 210', 'R$ 228', 'R$ 138', 'R$ 285'], c: 1, e: ['Você esqueceu o juro sobre o que faltou.', '', 'Faltou somar as compras novas.', 'Você calculou o juro sobre os R$ 500. Ele é só sobre o que faltou.'], r: '500 − 380 = 120. 120 × 1,15 = 138. E 138 + 90 = 228.' },
  { nv: 2, p: 'Uma loja vendeu R$ 200 no crédito e R$ 300 no débito. As taxas inventadas da maquininha são 3% no crédito e 1% no débito. Quanto a loja recebe?', o: ['R$ 480', 'R$ 485', 'R$ 9', 'R$ 491'], c: 3, e: ['Você somou as taxas e tirou 4% de tudo.', 'Você tirou 3% de tudo. O débito tem outra taxa.', 'R$ 9 é o total das taxas.', ''], r: '200 × 0,97 = 194. 300 × 0,99 = 297. A soma é 491.' },
  { nv: 3, p: 'O Caio recebe um Pix de R$ 80 de um desconhecido. Depois chega a mensagem: "Foi engano, devolva para esta outra chave". Qual é o caminho mais seguro?', o: ['Usar a opção de devolver no Pix recebido', 'Fazer um Pix novo para a outra chave', 'Gastar, porque o dinheiro caiu na conta dele', 'Devolver R$ 40 e esperar a resposta'], c: 0, e: ['', 'O golpista pode contestar o primeiro Pix e ficar com os dois valores.', 'O dinheiro não é dele. Se foi engano, precisa voltar.', 'Metade ainda iria para a chave errada, e o resto ficaria pendente.'], r: 'A opção de devolver manda o valor de volta para a conta de onde ele saiu.' },
  { nv: 3, p: 'Uma dívida de R$ 1.000 em uma loja inventada recebe um pagamento de 15%. O resto cresce 12% em um mês. No mês seguinte, paga-se 15% do novo valor. Quanto ainda se deve?', o: ['R$ 722,50', 'R$ 700,00', 'R$ 809,20', 'R$ 952,00'], c: 2, e: ['Você esqueceu o juro de 12%.', 'Você tirou 30% de R$ 1.000. Os 15% são sobre valores diferentes, e há juro.', '', 'Essa é a dívida antes do segundo pagamento.'], r: '1.000 × 0,85 = 850. 850 × 1,12 = 952. E 952 × 0,85 = 809,20.' },
],
negocio: [
  { nv: 1, p: 'A Bia vendeu 30 brigadeiros a R$ 2 cada. Qual foi a receita?', o: ['R$ 32', 'R$ 60', 'R$ 15', 'R$ 28'], c: 1, e: ['Você somou 30 com 2. É para multiplicar.', '', 'Você dividiu 30 por 2. É para multiplicar.', 'Você tirou 2 de 30. É para multiplicar.'], r: '30 × 2 = 60.' },
  { nv: 1, p: 'Uma barraca teve receita de R$ 95 e custo de R$ 58. Qual foi o lucro?', o: ['R$ 153', 'R$ 43', 'R$ 58', 'R$ 37'], c: 3, e: ['Você somou. O custo sai da receita.', 'Você fez 8 − 5 nas unidades. É preciso emprestar da dezena.', 'Esse é o custo.', ''], r: '95 − 58 = 37.' },
  { nv: 1, p: 'Ingredientes por R$ 24 e forminhas por R$ 6 renderam 40 brigadeiros. Qual é o custo de cada um?', o: ['R$ 0,75', 'R$ 0,60', 'R$ 1,33', 'R$ 10,00'], c: 0, e: ['', 'Você esqueceu as forminhas.', 'Você dividiu 40 por 30. Divida o dinheiro pela quantidade.', 'Você tirou 30 de 40. É para dividir.'], r: '24 + 6 = 30. E 30 ÷ 40 = 0,75.' },
  { nv: 2, p: 'O Caio gastou R$ 64 para fazer 80 brigadeiros. Vendeu 70 a R$ 2 e os outros estragaram. Qual foi o lucro?', o: ['R$ 96', 'R$ 84', 'R$ 76', 'R$ 140'], c: 2, e: ['Isso seria o lucro se ele vendesse os 80.', 'Você descontou só o custo dos 70. Os que estragaram também custaram.', '', 'Essa é a receita. Falta tirar o custo.'], r: '70 × 2 = 140. E 140 − 64 = 76.' },
  { nv: 2, p: 'Um bolo no pote custa R$ 1,20 para fazer. A Bia quer ganhar 50% sobre o custo. Por quanto deve vender?', o: ['R$ 1,70', 'R$ 1,80', 'R$ 0,60', 'R$ 2,40'], c: 1, e: ['Você somou 50 centavos. São 50% de 1,20.', '', 'R$ 0,60 é só o ganho. Some com o custo.', 'Isso é o dobro, um ganho de 100%.'], r: '50% de 1,20 = 0,60. E 1,20 + 0,60 = 1,80.' },
  { nv: 2, p: 'Uma barraca vendeu R$ 150 e teve lucro de R$ 60. O lucro é que parte da receita?', o: ['60%', 'cerca de 67%', '25%', '40%'], c: 3, e: ['R$ 60 é o lucro em reais. Compare com 150.', 'Você comparou o lucro com o custo, que foi R$ 90.', 'Você fez a divisão ao contrário: 150 ÷ 60.', ''], r: '60 ÷ 150 = 0,40, que é 40%.' },
  { nv: 3, p: 'Uma turma gastou R$ 90 ao todo para vender 60 brigadeiros. Vendeu metade a R$ 2,50. No fim da feira, vendeu o resto com 20% de desconto. Qual foi o lucro?', o: ['R$ 45', 'R$ 60', 'R$ 30', 'R$ 135'], c: 0, e: ['', 'Você contou os 60 pelo preço cheio.', 'Você deu desconto nos 60. Só a segunda metade teve.', 'Essa é a receita. Falta tirar o custo.'], r: '30 × 2,50 = 75. 30 × 2,00 = 60. A receita é 135, e 135 − 90 = 45.' },
  { nv: 3, p: 'Cada brigadeiro custa R$ 0,80. A R$ 2,00, a turma acha que vende 100. A R$ 2,50, acha que vende 70. Qual preço dá mais lucro?', o: ['R$ 2,50, porque o preço é maior', 'R$ 2,00, com R$ 25 a mais', 'R$ 2,00, com R$ 1 a mais', 'R$ 2,50, com R$ 0,50 a mais'], c: 2, e: ['O preço é maior, mas a quantidade vendida é menor. Calcule os dois lucros.', 'R$ 25 é a diferença entre as receitas. Falta tirar os custos.', '', 'R$ 0,50 é a diferença entre os preços.'], r: 'A R$ 2,00: 100 × 1,20 = 120. A R$ 2,50: 70 × 1,70 = 119.' },
],
energia: [
  { nv: 1, p: 'Um ferro de passar tem 1.500 W. Quanto é isso em kW?', o: ['15 kW', '0,15 kW', '1,5 kW', '150 kW'], c: 2, e: ['Você dividiu por 100. É para dividir por 1.000.', 'Você dividiu por 10.000. É para dividir por 1.000.', '', 'Você dividiu por 10. É para dividir por 1.000.'], r: '1.500 ÷ 1.000 = 1,5.' },
  { nv: 1, p: 'Uma televisão de 100 W fica ligada por 5 horas. Quanto ela consome?', o: ['0,5 kWh', '500 kWh', '20 kWh', '5 kWh'], c: 0, e: ['', '500 é o valor em Wh. Falta dividir por 1.000.', 'Você dividiu 100 por 5. É para multiplicar pelas horas.', 'Você dividiu por 100. É para dividir por 1.000.'], r: '0,1 kW × 5 h = 0,5 kWh.' },
  { nv: 1, p: 'Um aparelho usou 80 kWh no mês. Com tarifa inventada de R$ 0,75, quanto ele custou?', o: ['R$ 80,75', 'R$ 60,00', 'R$ 106,67', 'R$ 6,00'], c: 1, e: ['Você somou a tarifa. É para multiplicar.', '', 'Você dividiu pela tarifa. É para multiplicar.', 'A vírgula saiu do lugar. 0,75 é três quartos, e três quartos de 80 são 60.'], r: '80 × 0,75 = 60.' },
  { nv: 2, p: 'Um ferro de 1.200 W é usado por 30 minutos, 8 vezes no mês. Qual é o consumo do mês?', o: ['9,6 kWh', '0,6 kWh', '288 kWh', '4,8 kWh'], c: 3, e: ['Você contou 1 hora por vez. São 30 minutos, ou 0,5 hora.', 'Esse é o consumo de uma vez só.', 'Você usou 30 horas no lugar de 30 minutos.', ''], r: '1,2 × 0,5 = 0,6 kWh por vez. E 0,6 × 8 = 4,8.' },
  { nv: 2, p: 'O consumo de uma casa caiu de 160 para 136 kWh. Qual foi a redução?', o: ['24%', '15%', 'cerca de 18%', '85%'], c: 1, e: ['24 é a diferença em kWh. Compare com 160.', '', 'Você dividiu por 136. A base é o consumo de antes.', '85% é o que a casa continuou usando.'], r: '160 − 136 = 24. E 24 ÷ 160 = 0,15.' },
  { nv: 2, p: 'Uma lâmpada de 60 W foi trocada por outra de 9 W. Ela fica acesa 5 horas por dia, por 30 dias, com tarifa inventada de R$ 1,00. Quanto se economiza no mês?', o: ['R$ 7,65', 'R$ 9,00', 'R$ 1,35', 'R$ 0,26'], c: 0, e: ['', 'Esse é o gasto da lâmpada antiga.', 'Esse é o gasto da lâmpada nova.', 'Essa é a economia de um dia só.'], r: '60 − 9 = 51 W. 0,051 × 5 × 30 = 7,65 kWh, que custam R$ 7,65.' },
  { nv: 3, p: 'Uma geladeira usa 60 kWh por mês. Uma nova, de R$ 1.200, usa 35 kWh. Com tarifa inventada de R$ 0,80, em quantos meses a economia paga a nova?', o: ['48 meses', '25 meses', '60 meses', 'cerca de 43 meses'], c: 2, e: ['Você dividiu por 25 kWh. Falta passar a economia para reais.', 'Você dividiu pelo gasto da antiga. Use só a diferença.', '', 'Você dividiu pelo gasto da nova. Use a diferença entre as duas.'], r: '60 − 35 = 25 kWh. 25 × 0,80 = 20 por mês. E 1.200 ÷ 20 = 60.' },
  { nv: 3, p: 'Quatro pessoas tomam banhos de 12 minutos por dia em um chuveiro de 5.500 W. Se passarem para a posição de 3.300 W, quantos kWh economizam em 30 dias?', o: ['79,2 kWh', '13,2 kWh', '1,76 kWh', '52,8 kWh'], c: 3, e: ['Esse é o consumo na posição de 3.300 W.', 'Essa é a economia de uma pessoa só.', 'Essa é a economia de um dia só.', ''], r: 'São 4 × 12 = 48 min, ou 0,8 h por dia. 5,5 − 3,3 = 2,2 kW. E 2,2 × 0,8 × 30 = 52,8.' },
],
});

/* Apoio ao professor: 8º e 9º ano. */
Object.assign(window.APOIO = window.APOIO || {}, {
parcelas: {
  erros: [
    ['Soma descontos seguidos e diz que 20% e depois 10% dão 30%.', 'Peça a conta com um preço de R$ 100, passo a passo. O segundo desconto sai de R$ 80, e o total fica em 28%.'],
    ['Olha a parcela e esquece o total.', 'Peça que escreva número de parcelas × valor antes de comparar qualquer oferta.'],
    ['Divide a diferença pelo total parcelado.', 'Pergunte: "a mais que o quê?". A resposta mostra a base da conta, que é o preço à vista.']],
  facil: 'Use só preços de R$ 100 e R$ 200 e descontos de 10%, 20% e 50%. Deixe a calculadora livre e peça uma frase explicando cada passo.',
  mais: 'Peça dois descontos seguidos que juntos deem exatamente 28% e que não sejam 20% e 10%. Uma saída é 4% e 25%. Desafie a turma a achar outra.',
  casa: { t: 'Detetive de ofertas', p: 'Ache um anúncio que mostre preço à vista e parcelado. Calcule o total e quanto por cento se paga a mais.' },
  conversa: 'Uma parcela pequena pode esconder uma compra cara? Como descobrir?' },
tempo: {
  erros: [
    ['Aplica a taxa sempre sobre o valor do começo no juro composto.', 'Monte uma tabela mês a mês. Cada linha começa com o valor em que a anterior terminou.'],
    ['Responde o montante quando a pergunta é o juro.', 'Peça que sublinhe na pergunta a palavra "juro" ou "total" antes de calcular.'],
    ['Multiplica por 1,5 para somar 5%.', 'Compare 1,5 com 1,05 sobre R$ 100. Um dá R$ 150 e o outro, R$ 105.']],
  facil: 'Trabalhe com R$ 100 e taxa de 10%, em até 3 meses, com a tabela já desenhada. O aluno preenche só o juro e o novo total.',
  mais: 'Peça para descobrir, com a calculadora, em quantos meses R$ 100 dobram a 10% ao mês com juro composto. Eles passam de R$ 200 no oitavo mês.',
  casa: { t: 'Tabela de seis meses', p: 'Monte uma tabela com R$ 200 a 5% ao mês, com juro simples e composto, por 6 meses. Marque em que mês a diferença passa de R$ 5.' },
  conversa: 'Se você empresta R$ 50 e só recebe daqui a um ano, os mesmos R$ 50 são justos?' },
anuncio: {
  erros: [
    ['Calcula o desconto dividindo pelo preço novo.', 'Lembre que o desconto parte do preço de antes. Peça que escreva "antes" e "depois" em cima dos números.'],
    ['Acredita que "até 70%" vale para todos os produtos.', 'Peça que a turma invente uma loja com 10 produtos em que só um tenha 70%. O anúncio continua verdadeiro?'],
    ['Esquece o frete na comparação.', 'Use uma tabela com três colunas: preço, frete e total. Só a última serve para decidir.']],
  facil: 'Entregue um anúncio por vez e uma lista para marcar: preço total, frete, prazo, o que acontece depois do teste grátis.',
  mais: 'Peça dois anúncios do mesmo produto inventado: um que esconda uma informação e outro honesto. Os colegas procuram o que falta.',
  casa: { t: 'O que o anúncio não contou', p: 'Escolha uma propaganda e anote uma informação que faltou. Escreva a pergunta que você faria à loja.' },
  conversa: 'Qual foi o último anúncio que fez você querer algo de que nem lembrava?' },
jogos: {
  erros: [
    ['Soma as chances: dez caixas de 10% dariam 100%.', 'Sorteie papéis com reposição: 1 premiado em 10. Faça dez sorteios por grupo e veja quantos grupos ficam sem o prêmio.'],
    ['Acha que o prêmio está perto porque já perdeu muito.', 'Pergunte como a caixa saberia dos sorteios anteriores. Cada tentativa começa do zero.'],
    ['Lê o gasto médio como garantia.', 'Mostre no simulador que, mesmo no gasto médio, uma parte dos jogadores ainda fica sem o item.']],
  facil: 'Troque porcentagem por contagem: "de cada 10 caixas, 1 tem o item". Use moeda e dado antes do simulador.',
  mais: 'Peça para achar quantas caixas de 20% são necessárias para a chance de vir passar de 80%. São 8, com cerca de 83%.',
  casa: { t: 'Cinquenta lançamentos', p: 'Lance uma moeda 50 vezes e anote os resultados. Compare a parte de caras com 50% e traga o número para juntar com o da turma.' },
  conversa: 'Por que um jogo cobra em gemas, e não direto em reais?' },
plano: {
  erros: [
    ['Esquece de tirar o que já tem guardado.', 'Desenhe uma barra com o tamanho da meta e pinte a parte pronta. A conta é só sobre o que ficou em branco.'],
    ['Arredonda o número de meses para baixo.', 'Volte à situação: em 7 meses já dá para comprar? Se faltar R$ 1, é preciso mais um mês.'],
    ['Diz que o plano falhou quando muda alguma coisa.', 'Refaça a conta com o novo valor. Trabalhe as três saídas: guardar mais, esperar mais ou mudar a meta.']],
  facil: 'Use metas de R$ 100 a R$ 300 e valores mensais que dividam certo. Deixe o aluno somar mês a mês em uma tabela.',
  mais: 'Peça um plano com valor mensal que muda: R$ 30 nos três primeiros meses e R$ 50 depois. Em quantos meses chega a R$ 340? São 8.',
  casa: { t: 'Plano de um personagem', p: 'Invente um personagem com uma meta, um prazo e um valor por mês. Mostre a conta e crie um imprevisto que obrigue a mudar o plano.' },
  conversa: 'Qual é a diferença entre "um dia eu compro" e "compro em outubro"?' },
pix: {
  erros: [
    ['Tira a compra no crédito do saldo da conta na mesma hora.', 'Faça duas colunas no quadro: "sai agora" e "vai para a fatura". Peça que cada compra vá para uma delas.'],
    ['Acha que todo Pix pode ser cancelado ou devolvido.', 'Separe golpe de engano. A contestação cobre golpe e fraude, e mesmo assim a devolução depende do dinheiro que os bancos conseguirem localizar e bloquear.'],
    ['Calcula o juro sobre a fatura inteira.', 'Peça primeiro o valor que faltou pagar. O juro do exercício incide só sobre ele.']],
  facil: 'Comece com cartões de situação e peça só para dizer quando o dinheiro sai da conta. Deixe a conta da fatura para depois, com juro de 10%.',
  mais: 'Peça uma tabela de 3 meses com uma dívida de R$ 200, juro inventado de 10% ao mês e pagamento de R$ 50 no fim de cada mês. Sobram R$ 100,70.',
  casa: { t: 'Regra conferida', p: 'Procure no site do Banco Central uma regra atual do Pix e escreva com as suas palavras. Anote a página e a data da consulta.' },
  conversa: 'Se você passa o cartão e o saldo não muda, o dinheiro saiu de onde?' },
negocio: {
  erros: [
    ['Chama de lucro todo o dinheiro que entrou.', 'Use dinheiro de papel: separe na mesa primeiro o que paga os ingredientes e a barraca. O lucro é o que restar.'],
    ['Esquece os produtos que não foram vendidos.', 'Pergunte se a loja devolve o dinheiro do chocolate usado neles. O custo é de tudo o que foi feito.'],
    ['Mistura porcentagem sobre o custo com porcentagem sobre a receita.', 'Peça que escreva a frase completa: "o lucro é tantos por cento de quê?".']],
  facil: 'Dê uma tabela pronta com as linhas custo, receita e lucro, e use valores inteiros. Trabalhe sem o aluguel da barraca no começo.',
  mais: 'Peça para comparar dois preços, com uma previsão de vendas para cada um, e defender qual escolheria. O preço maior nem sempre dá mais lucro.',
  casa: { t: 'Uma ideia no papel', p: 'Escolha um produto simples para vender em uma feira da escola. Invente os custos e o preço e calcule quantos precisa vender para não perder dinheiro.' },
  conversa: 'Uma barraca vendeu R$ 200 e mesmo assim perdeu dinheiro. Como isso pode acontecer?' },
energia: {
  erros: [
    ['Multiplica watts por horas e esquece de dividir por 1.000.', 'Peça que escreva a unidade em cada passo: W, kW, h, kWh. Um ventilador de 1.000 kWh por dia deve soar estranho.'],
    ['Usa minutos como se fossem horas, ou escreve 30 minutos como 0,3 hora.', 'Divida sempre por 60. Faça uma tabela rápida: 15 min = 0,25 h, 30 min = 0,5 h, 45 min = 0,75 h.'],
    ['Olha só a potência e ignora o tempo de uso.', 'Compare o chuveiro de 15 minutos com o computador de 8 horas. Os dois números entram na conta.']],
  facil: 'Use aparelhos de 1.000 W ou 2.000 W e tempos em horas inteiras. Deixe a tarifa em R$ 1,00, para kWh e reais terem o mesmo número.',
  mais: 'Peça para escrever o gasto mensal como uma fórmula com potência, horas e tarifa. Depois, descubra o que acontece se a potência dobra e o tempo cai pela metade.',
  casa: { t: 'Leitor de etiquetas', p: 'Ache a potência em watts de um aparelho, na etiqueta, na embalagem ou na internet. Calcule quanto ele consome em 2 horas.' },
  conversa: 'O que gasta mais: um aparelho forte por pouco tempo ou um fraco o dia inteiro?' },
});

/* 8º e 9º: perguntas da prática e palavras que abrem ao toque. */
(() => {
  const { R, R0, P } = window.Fmt, T = (id) => window.TEMAS.find((t) => t.id === id);
  T('parcelas').pratica.passos = [
    { t: 'Quanto custa à vista?', ids: ['p', 'd'], diz: (v) => { const x = v.p * v.d / 100; return [`${P(v.d, 0)} de ${R0(v.p)} são ${R(x)} de desconto.`, `À vista: ${R(v.p - x)}.`]; } },
    { t: 'Quanto custa parcelado?', ids: ['n', 'q'], diz: (v) => [`${v.n} × ${R0(v.q)}.`, `Parcelado: ${R0(v.n * v.q)}.`] }];
  T('negocio').pratica.passos = [
    { t: 'Quanto sobra em cada brigadeiro?', ids: ['p', 'c'], diz: (v) => { const x = v.p - v.c; return [`${R(v.p)} do preço menos ${R(v.c)} de ingredientes.`, x > 0 ? `Cada um deixa ${R(x)}.` : x === 0 ? 'Não sobra nada.' : `Cada um dá ${R(-x)} de prejuízo.`]; } },
    { t: 'Quanto custa a barraca?', ids: ['b'], diz: (v) => v.b ? [`${R0(v.b)}, vendendo muito ou pouco.`, 'As vendas precisam pagar esse valor.'] : ['Nada.', 'O que sobra em cada um já é lucro.'] },
    { t: 'Quantos vocês venderam?', ids: ['n'], diz: (v) => { const x = (v.p - v.c) * v.n, l = x - v.b; return [`${v.n} × ${R(v.p - v.c).replace('-', '−')} dão ${R(x).replace('-', '−')}.`, l > 0 ? `Tirando a barraca, sobram ${R(l)}.` : l === 0 ? 'Dá certinho para pagar a barraca.' : `Faltam ${R(-l)} para pagar os custos.`]; } }];
  Object.assign(window.TOQUE = window.TOQUE || {}, {
    parcelas: { 'incide': 'O desconto é calculado em cima desse preço.' },
    tempo: { 'inflação': 'O aumento geral dos preços.', 'aplicação': 'Dinheiro deixado para render.' },
    anuncio: { 'frete': 'O preço da entrega.', 'Código de Defesa do Consumidor': 'A lei que protege quem compra.' },
    jogos: { 'centésima': 'A de número 100.' },
    pix: { 'fatura': 'A conta do mês do cartão de crédito.', 'vencimento': 'O último dia para pagar sem atraso.', 'tarifa': 'Um valor que o banco cobra por um serviço.', 'pessoa física': 'Uma pessoa comum, e não uma empresa.', 'conteste': 'Avise o banco de que houve golpe e peça análise.', 'Chave': 'O apelido da conta no Pix, como e-mail, celular ou CPF.', 'Banco Central': 'O órgão que cuida do dinheiro do país e fiscaliza os bancos.' },
    energia: { 'quilowatts': 'Mil watts.', 'kWh': 'A energia que um aparelho de 1.000 W usa em uma hora.' }
  });
})();
