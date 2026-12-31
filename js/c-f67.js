{
const { R, R0, P } = window.Fmt;
window.TEMAS.push(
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
    tipo: 'escolhas', quem: 'tina', rotulo: 'Total da festa', titulo: 'Montem a festa', texto: 'Escolham uma opção em cada linha. A Tina avisa se passar do limite.', limiteGasto: 360, pessoas: 20,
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
}

/* 6º e 7º ano: a Tina, capivara tesoureira. */
{
const { R, R0, P } = window.Fmt;
window.TEMAS.push(
{
  id: 'querer', n: 14, etapa: 'f67', titulo: 'Quero ou preciso?', resumo: 'A mala do acampamento e uma lista maior que o dinheiro', min: 45,
  bncc: ['EF06MA03', 'EF06MA13'], objetivo: 'Separar o que é necessário do que é vontade e escolher dentro de um limite.',
  conversa: [['tina', 'Vou acampar com a escola! Tenho R$ 100 e uma lista enorme.'], ['tina', 'Se eu comprar o fone com luz, fico sem repelente. E mosquito adora capivara.'], ['tina', 'Me ajudem a separar o que eu preciso do que eu só quero?']],
  teoria: [
    { t: 'Precisar é diferente de querer', p: ['Preciso é aquilo que faz falta de verdade. Quero é aquilo que deixa a vida mais gostosa. Os dois são importantes, mas o preciso vem primeiro.'] },
    { t: 'Depende da situação', p: ['Uma capa de chuva é um preciso no acampamento e pode ficar no armário em casa. Antes de decidir, pergunte: o que acontece se eu não tiver isto?'] },
    { t: 'Primeiro o preciso, depois a sobra', p: ['Some tudo o que é preciso e tire do dinheiro que você tem. O que sobrar é para o que você quer, e aí dá para escolher sem culpa.'], formula: 'sobra = dinheiro − soma do que é preciso' }],
  termos: [['Necessidade', 'O que faz falta de verdade.'], ['Desejo', 'O que seria bom ter.'], ['Prioridade', 'O que vem primeiro.']],
  exemplo: { t: 'A lista da escola', linhas: [['Lanterna', 'R$ 25'], ['Repelente', 'R$ 18'], ['Garrafa de água', 'R$ 15'], ['Capa de chuva', 'R$ 22'], ['Total do preciso', 'R$ 80']], nota: 'Dos R$ 100, sobram R$ 20 para o que a Tina quiser.' },
  figura: { t: 'Os R$ 100 da Tina', barras: [['Preciso', 80, 'R$ 80', 'azul'], ['Sobra para o quero', 20, 'R$ 20', 'amarelo']] },
  pratica: {
    tipo: 'cesta', titulo: 'Arrume a mala da Tina', texto: 'Toque no que vai para a mala. A Tina avisa se faltar algo da lista ou se o dinheiro acabar.', limiteGasto: 100, quem: 'tina', rotulo: 'Total da mala',
    itens: [['Lanterna', 25, true], ['Fone com luz', 45], ['Repelente', 18, true], ['Doces', 10], ['Garrafa de água', 15, true], ['Boné da moda', 40], ['Capa de chuva', 22, true], ['Figurinhas', 12]],
    diz: (tot, m, falta) => tot > 100 ? `Epa! Passou R$ ${tot - 100}. O que fica em casa?` : falta === 0 ? (tot > 80 ? 'Mala pronta, e ainda coube uma coisa que eu queria!' : 'A lista da escola está completa. Sobraram R$ 20!') : tot === 0 ? 'A mala está vazia. Por onde a gente começa?' : `Ainda ${falta === 1 ? 'falta 1 item' : 'faltam ' + falta + ' itens'} da lista da escola.`,
    lista: 'A lista da escola pede lanterna, repelente, garrafa de água e capa de chuva.',
    desafio: 'Leve os 4 itens da lista e mais uma coisa que a Tina quer, sem passar de R$ 100.', ok: (tot, m) => [0, 2, 4, 6].every((k) => m[k]) && m.filter(Boolean).length > 4 && tot <= 100, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'Lanterna R$ 25, repelente R$ 18 e garrafa R$ 15. Quanto dá tudo?', o: ['R$ 48', 'R$ 58', 'R$ 68', 'R$ 43'], c: 1, e: ['Faltou o "vai um". 5 + 8 + 5 = 18.', '', 'Passou 10. Some de novo: 25 + 18 = 43, e mais 15.', 'Faltou somar a garrafa.'], r: '25 + 18 = 43. E 43 + 15 = 58.' },
    { p: 'A Tina tinha R$ 100 e gastou R$ 80. Que porcentagem sobrou?', o: ['80%', '25%', '20%', '2%'], c: 2, e: ['80% é a parte que ela gastou.', 'Você comparou 20 com 80. Compare com os 100 do começo.', '', 'Sobraram 20 de cada 100, não 2.'], r: '100 − 80 = 20. São 20 de cada 100, ou 20%.' },
    { p: 'A previsão é de chuva no acampamento. O que é mais necessário?', o: ['Capa de chuva', 'Boné da moda', 'Figurinhas', 'Fone com luz'], c: 0, e: ['', 'O boné é bonito, mas molha.', 'Papel e chuva não combinam.', 'Seria legal, mas ele não protege da chuva.'], r: 'O que é preciso depende da situação. Com chuva, a capa faz falta de verdade.' },
    { p: 'O boné custa R$ 40. A Tina já tem R$ 20 e guarda R$ 5 por semana. Em quantas semanas ela compra?', o: ['8 semanas', '5 semanas', '20 semanas', '4 semanas'], c: 3, e: ['Você esqueceu os R$ 20 que ela já tem.', 'Quase. Em 5 semanas ela teria R$ 45.', '20 é quanto falta, em reais.', ''], r: '40 − 20 = 20. E 20 ÷ 5 = 4.' }],
  decisao: { caso: 'No último dia, uma amiga da Tina percebe que esqueceu o repelente. A Tina tem R$ 20 e queria comprar uma lembrança.', p: 'O que a Tina faz?', o: [
    { t: 'Divide o repelente dela', bom: 'Resolve sem gastar nada, e ainda sobra para a lembrança.', olho: 'Vejam se o frasco dá para as duas até o fim do dia.' },
    { t: 'Compra um repelente para a amiga', bom: 'A amiga fica com um só dela.', olho: 'Custa R$ 18. Combinem se é presente ou se ela devolve depois.' },
    { t: 'Compra a lembrança', bom: 'Era o plano, e o dinheiro é dela.', olho: 'A amiga vai se coçar. Dá para ajudar de outro jeito?' }] },
},
{
  id: 'pacote', n: 15, etapa: 'f67', titulo: 'Qual pacote rende mais?', resumo: 'O pacote grande nem sempre é o mais barato', min: 45,
  bncc: ['EF07MA17', 'EF06MA13'], objetivo: 'Calcular o preço por unidade ou por litro para comparar embalagens.',
  conversa: [['tina', 'Fui comprar leite e travei na prateleira.'], ['tina', 'A caixa grande custa R$ 6. A pequena, R$ 1,50. A pequena é mais barata, né?'], ['tina', 'Aí eu vi que ela tem só 200 ml. Hum…']],
  teoria: [
    { t: 'Compare a mesma quantidade', p: ['Não dá para comparar o preço de uma caixa grande com o de uma pequena direto. Primeiro descubra quanto cada uma cobra pela mesma quantidade, como 1 litro.'], formula: 'preço por litro = preço ÷ litros' },
    { t: 'A pequena vezes cinco', p: ['Em 1 litro cabem cinco caixinhas de 200 ml. Cinco vezes R$ 1,50 dá R$ 7,50. A caixa de 1 litro custa R$ 6. Então a grande sai mais em conta.'] },
    { t: 'Barato que estraga sai caro', p: ['O pacote maior só compensa se você usar tudo. Leite aberto dura poucos dias. Se metade vai para a pia, o preço de verdade dobra.'] }],
  termos: [['Preço por litro', 'Quanto custa 1 litro, em qualquer embalagem.'], ['Unidade', 'Cada pedaço, caixa ou item.'], ['Desperdício', 'O que foi comprado e não foi usado.']],
  exemplo: { t: 'O leite da Tina', linhas: [['Caixa de 1 litro', 'R$ 6,00'], ['Caixinha de 200 ml', 'R$ 1,50'], ['5 caixinhas fazem 1 litro', '5 × 1,50'], ['1 litro em caixinhas', 'R$ 7,50']], nota: 'A caixa grande custa R$ 1,50 a menos por litro.' },
  figura: { t: 'Preço de 1 litro', barras: [['Na caixa grande', 6, 'R$ 6,00', 'azul'], ['Em caixinhas', 7.5, 'R$ 7,50', 'amarelo']] },
  pratica: {
    titulo: 'A prateleira da Tina', texto: 'Mude os preços e os tamanhos. A barra menor é a que rende mais.',
    controles: [
      { id: 'pg', rot: 'Preço da caixa grande', min: 2, max: 15, step: 0.5, v: 6, f: R },
      { id: 'qg', rot: 'Tamanho da grande', min: 600, max: 2000, step: 100, v: 1000, f: (x) => x.toLocaleString('pt-BR') + ' ml' },
      { id: 'pp', rot: 'Preço da caixinha', min: 0.5, max: 5, step: 0.1, v: 1.5, f: R },
      { id: 'qp', rot: 'Tamanho da caixinha', min: 100, max: 500, step: 50, v: 200, f: (x) => x + ' ml' }],
    calc(v) {
      const g = v.pg / v.qg * 1000, p = v.pp / v.qp * 1000, d = Math.round((p - g) * 100) / 100;
      return { nums: [['1 litro na grande', R(g)], ['1 litro na caixinha', R(p)], ['Diferença por litro', R(Math.abs(d))]], graf: { tipo: 'barras', itens: [['Grande', g, R(g), d > 0 ? 'azul' : 'cinza'], ['Caixinha', p, R(p), d < 0 ? 'azul' : 'cinza']] }, frase: d > 0 ? 'A grande rende mais.' : d < 0 ? 'Desta vez, a caixinha rende mais!' : 'Empate! As duas cobram o mesmo por litro.' };
    },
    desafio: 'A grande custa R$ 6 e tem 1 litro. A caixinha tem 200 ml. Que preço da caixinha dá empate?',
    ok: (v) => v.pg === 6 && v.qg === 1000 && v.qp === 200 && Math.abs(v.pp - 1.2) < 0.001, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'Uma caixa de 2 litros custa R$ 9. Quanto custa cada litro?', o: ['R$ 18,00', 'R$ 7,00', 'R$ 4,50', 'R$ 11,00'], c: 2, e: ['Você multiplicou. É para dividir.', 'Você tirou 2 de 9. É para dividir.', '', 'Você somou. É para dividir.'], r: '9 ÷ 2 = 4,50.' },
    { p: 'Pacote A: 12 biscoitos por R$ 6. Pacote B: 5 biscoitos por R$ 3. Em qual cada biscoito sai mais barato?', o: ['No B, porque custa só R$ 3', 'No A, por R$ 0,10 a menos', 'Os dois custam igual', 'No B, por R$ 0,10 a menos'], c: 1, e: ['O pacote custa menos, mas vem com menos biscoitos.', '', 'Divida os dois: 6 ÷ 12 e 3 ÷ 5.', 'A diferença está certa, mas é o A que ganha.'], r: 'A: 6 ÷ 12 = 0,50. B: 3 ÷ 5 = 0,60. No A cada biscoito custa 10 centavos a menos.' },
    { p: 'Uma caixinha de 200 ml custa R$ 1,50. Quanto custa 1 litro em caixinhas?', o: ['R$ 7,50', 'R$ 3,00', 'R$ 6,50', 'R$ 1,70'], c: 0, e: ['', 'Isso são duas caixinhas, 400 ml.', 'Você somou 5 em vez de multiplicar por 5.', 'Um litro tem 1.000 ml, ou 5 caixinhas.'], r: '1.000 ÷ 200 = 5 caixinhas. E 5 × 1,50 = 7,50.' },
    { p: '"Leve 3, pague 2." Cada suco custa R$ 6. Quanto sai cada um na promoção?', o: ['R$ 6', 'R$ 2', 'R$ 3', 'R$ 4'], c: 3, e: ['Esse é o preço sem a promoção.', 'Você paga 2 sucos, e não R$ 2.', 'Seria isso se você pagasse só R$ 9 pelos três.', ''], r: 'Você paga 2 × 6 = 12 e leva 3. E 12 ÷ 3 = 4.' }],
  decisao: { caso: 'A Tina mora só com a avó. O iogurte de 1 litro sai mais barato que os potinhos, mas vence 3 dias depois de aberto.', p: 'Qual ela leva?', o: [
    { t: 'O de 1 litro', bom: 'Cada copo sai mais barato.', olho: 'As duas precisam tomar tudo em 3 dias. O que for para o lixo também foi pago.' },
    { t: 'Os potinhos', bom: 'Abre um de cada vez e nada estraga.', olho: 'Custa mais por litro e gera mais embalagem.' },
    { t: 'O de 1 litro, dividido com a vizinha', bom: 'Paga o preço baixo e não desperdiça.', olho: 'Combinem antes quem paga quanto.' }] },
},
{
  id: 'mesada', n: 16, etapa: 'f67', titulo: 'Minha mesada', resumo: 'Fazer o dinheiro do mês durar até o fim do mês', min: 45,
  bncc: ['EF06MA13', 'EF07MA02'], objetivo: 'Dividir um valor mensal entre gastar e guardar, usando porcentagem.',
  conversa: [['tina', 'Ganhei R$ 60 de mesada no dia 1. No dia 9 já não tinha nada!'], ['tina', 'Agora eu faço diferente: guardo um pedaço antes de gastar.'], ['tina', 'E você, com ou sem mesada, sabe para onde vai o seu dinheiro?']],
  teoria: [
    { t: 'Guarde antes de gastar', p: ['Quem espera sobrar quase nunca guarda. Separe uma parte assim que o dinheiro chegar. Pode ser pouco: 10% ou 20% já fazem diferença.'], formula: '20% de um valor = valor ÷ 10 × 2' },
    { t: 'O gasto pequeno se repete', p: ['Um lanche de R$ 8 por semana parece pouco. Em 4 semanas são R$ 32, mais da metade de uma mesada de R$ 60.'] },
    { t: 'Nem todo mundo tem mesada', p: ['O plano vale para qualquer dinheiro: o presente de aniversário, a venda de um brinquedo usado ou uma ajuda que alguém pagou.'] }],
  termos: [['Mesada', 'Um valor combinado que se recebe todo mês.'], ['Gasto fixo', 'O que se repete toda semana ou todo mês.'], ['Livre', 'O que sobra para escolher na hora.']],
  exemplo: { t: 'A mesada da Tina', linhas: [['Recebe', 'R$ 60'], ['Guarda 20%', 'R$ 12'], ['Lanches: 4 × R$ 8', 'R$ 32'], ['Livre', 'R$ 16']], nota: 'Em 6 meses ela guarda R$ 72.' },
  figura: { t: 'Os R$ 60 da Tina', barras: [['Lanches', 32, 'R$ 32', 'cinza'], ['Guardado', 12, 'R$ 12', 'amarelo'], ['Livre', 16, 'R$ 16', 'azul']] },
  pratica: {
    titulo: 'Divida a mesada', texto: 'Escolha quanto guardar e quanto gastar por semana. O pedaço livre é o que sobra.',
    controles: [
      { id: 'm', rot: 'Mesada', min: 20, max: 200, step: 5, v: 60, f: R0 },
      { id: 'g', rot: 'Guardar', min: 0, max: 50, step: 5, v: 20, f: (x) => P(x, 0) },
      { id: 'l', rot: 'Lanches por semana', min: 0, max: 30, step: 1, v: 8, f: R0 }],
    calc(v) {
      const g = v.m * v.g / 100, l = v.l * 4, s = Math.round((v.m - g - l) * 100) / 100;
      return { nums: [['Guardado no mês', R(g)], [s < 0 ? 'Vai faltar' : 'Livre', R(Math.abs(s)), '', s < 0 ? 'ruim' : ''], ['Guardado em 6 meses', R0(g * 6)]],
        graf: s < 0 ? { tipo: 'barras', base: v.m, rotBase: 'Mesada', itens: [['Guardar mais lanches', g + l, R0(g + l), 'ruim']] } : { tipo: 'pilha', total: v.m, partes: [['Lanches', l, R(l), 'cinza'], ['Guardado', g, R(g), 'amarelo'], ['Livre', s, R(s), 'azul']] },
        frase: s < 0 ? 'A conta não fecha. Alguma coisa precisa diminuir.' : s === 0 ? 'Fechou no zero. Qualquer imprevisto vai apertar.' : '' };
    },
    desafio: 'Com mesada de R$ 60, que porcentagem a Tina precisa guardar para juntar R$ 90 em 6 meses, sem faltar para os lanches?',
    ok: (v) => v.m === 60 && v.g === 25 && v.l * 4 <= 45, limite: 'Contamos 4 semanas por mês.',
  },
  questoes: [
    { p: 'A Tina recebe R$ 60 e guarda 20%. Quanto ela guarda?', o: ['R$ 20', 'R$ 12', 'R$ 6', 'R$ 40'], c: 1, e: ['20 é a porcentagem, não o valor.', '', 'Isso é 10%. Dobre.', 'Você tirou 20 de 60.'], r: '10% de 60 = 6. O dobro é 12.' },
    { p: 'Guardando R$ 15 por mês, quanto ela terá em 6 meses?', o: ['R$ 21', 'R$ 75', 'R$ 96', 'R$ 90'], c: 3, e: ['Você somou 15 com 6. É para multiplicar.', 'Isso são 5 meses.', 'Refaça: 6 × 15.', ''], r: '15 × 6 = 90.' },
    { p: 'Com R$ 60, ela gasta R$ 8 por semana em lanches, durante 4 semanas. Quanto sobra?', o: ['R$ 28', 'R$ 52', 'R$ 32', 'R$ 38'], c: 0, e: ['', 'Você tirou só uma semana.', 'R$ 32 é o que ela gasta, não o que sobra.', 'Refaça: 60 − 32.'], r: '4 × 8 = 32. E 60 − 32 = 28.' },
    { p: 'De R$ 60, a Tina guardou R$ 15. Que parte ela guardou?', o: ['1/15', '1/3', '1/4', '1/2'], c: 2, e: ['Veja quantas vezes o 15 cabe em 60.', '1/3 de 60 são 20.', '', 'Metade de 60 são 30.'], r: '15 cabe 4 vezes em 60. É 1/4, ou 25%.' }],
  decisao: { caso: 'É dia 20. A Tina tem R$ 10 livres e R$ 48 guardados. O aniversário do melhor amigo é no sábado.', p: 'O que ela faz com o presente?', o: [
    { t: 'Compra algo de até R$ 10', bom: 'Cabe no que está livre e não mexe no guardado.', olho: 'Até o dia 1 ela fica sem dinheiro nenhum.' },
    { t: 'Usa R$ 25 do dinheiro guardado', bom: 'Dá um presente melhor para alguém importante.', olho: 'O plano atrasa cerca de dois meses. Aniversário tem data: dá para planejar o próximo.' },
    { t: 'Faz um presente à mão', bom: 'Custa quase nada e só ela poderia dar.', olho: 'Leva tempo. Comece antes de sábado!' }] },
},
{
  id: 'troca', n: 17, etapa: 'f67', titulo: 'Troca justa', resumo: 'Bolinhas, figurinhas e o motivo de o dinheiro existir', min: 45,
  bncc: ['EF07MA17', 'EF06MA03'], objetivo: 'Usar proporção para avaliar trocas e entender para que serve o dinheiro.',
  conversa: [['tina', 'No recreio, uma bolinha de gude vale três figurinhas. Foi a turma que combinou.'], ['tina', 'Ofereci 4 bolinhas e me deram 10 figurinhas. Achei bom!'], ['tina', 'Só depois fiz a conta. Será que foi justo?']],
  teoria: [
    { t: 'Troca justa tem uma regra igual para todos', p: ['Se 1 bolinha vale 3 figurinhas, 2 bolinhas valem 6 e 4 valem 12. O número muda, mas a regra é a mesma. Isso se chama proporção.'], formula: 'figurinhas = bolinhas × 3' },
    { t: 'O problema de trocar coisa por coisa', p: ['Para trocar, você precisa achar alguém que queira o que você tem e que tenha o que você quer. Às vezes essa pessoa não existe.'] },
    { t: 'Para isso existe o dinheiro', p: ['Com dinheiro, você vende a bolinha para um colega e compra a figurinha de outro. Ele serve para trocar, para comparar preços e para guardar valor.'] }],
  termos: [['Escambo', 'Trocar uma coisa por outra, sem dinheiro.'], ['Proporção', 'Quando uma quantidade dobra, a outra também dobra.'], ['Valor', 'Quanto uma coisa vale para quem troca.']],
  exemplo: { t: 'A troca da Tina', linhas: [['1 bolinha vale', '3 figurinhas'], ['4 bolinhas valem: 4 × 3', '12 figurinhas'], ['Ela recebeu', '10 figurinhas'], ['Faltaram', '2 figurinhas']], nota: 'A troca foi quase justa. Faltaram 2.' },
  figura: { t: 'O que valia e o que veio, em figurinhas', barras: [['4 bolinhas valem', 12, '12', 'azul'], ['A Tina recebeu', 10, '10', 'amarelo']] },
  pratica: {
    titulo: 'A mesa de trocas', texto: 'Combine quanto vale cada bolinha e veja se a troca ficou justa.',
    controles: [
      { id: 'x', rot: '1 bolinha vale', min: 1, max: 6, step: 1, v: 3, f: (n) => n + (n === 1 ? ' figurinha' : ' figurinhas') },
      { id: 'b', rot: 'Você dá', min: 1, max: 12, step: 1, v: 4, f: (n) => n + (n === 1 ? ' bolinha' : ' bolinhas') },
      { id: 'f', rot: 'Você recebe', min: 1, max: 72, step: 1, v: 10, f: (n) => n + (n === 1 ? ' figurinha' : ' figurinhas') }],
    calc(v) {
      const j = v.x * v.b, d = v.f - j, fig = (n) => n + (n === 1 ? ' figurinha' : ' figurinhas');
      return { nums: [['Suas bolinhas valem', fig(j)], ['Você recebe', fig(v.f)], [d < 0 ? 'Falta receber' : d > 0 ? 'Recebeu a mais' : 'Diferença', fig(Math.abs(d)), '', d < 0 ? 'ruim' : '']], graf: { tipo: 'barras', itens: [['O justo', j, String(j), 'azul'], ['Você recebe', v.f, String(v.f), d === 0 ? 'azul' : 'amarelo']] }, frase: d === 0 ? 'Troca justa para os dois.' : d < 0 ? 'Você está perdendo. Peça a diferença.' : 'O colega está perdendo. Você avisa?' };
    },
    desafio: 'Cada bolinha vale 3 figurinhas. Se você der 7 bolinhas, quantas figurinhas deve receber?',
    ok: (v) => v.x === 3 && v.b === 7 && v.f === 21, limite: 'O valor de cada coisa é combinado entre quem troca.',
  },
  questoes: [
    { p: 'Se 1 bolinha vale 3 figurinhas, quanto valem 5 bolinhas?', o: ['8 figurinhas', '53 figurinhas', '15 figurinhas', '12 figurinhas'], c: 2, e: ['Você somou 5 com 3. É para multiplicar.', 'Você juntou os números. Multiplique.', '', 'Isso são 4 bolinhas.'], r: '5 × 3 = 15.' },
    { p: 'Com a mesma regra, 24 figurinhas valem quantas bolinhas?', o: ['8 bolinhas', '72 bolinhas', '21 bolinhas', '6 bolinhas'], c: 0, e: ['', 'Você multiplicou. Agora é o caminho contrário.', 'Você tirou 3. É para dividir por 3.', 'Confira: 6 × 3 = 18.'], r: '24 ÷ 3 = 8.' },
    { p: '2 gibis valem 10 figurinhas. Quanto valem 5 gibis?', o: ['13 figurinhas', '25 figurinhas', '50 figurinhas', '20 figurinhas'], c: 1, e: ['Você somou 3. Descubra primeiro quanto vale 1 gibi.', '', '10 é o valor de 2 gibis, não de 1.', 'Isso são 4 gibis.'], r: '10 ÷ 2 = 5 por gibi. E 5 × 5 = 25.' },
    { p: 'Qual é a maior dificuldade de trocar coisa por coisa?', o: ['É proibido', 'Toda troca é injusta', 'Só funciona com brinquedos', 'Achar quem tenha o que você quer e queira o que você tem'], c: 3, e: ['Trocar é permitido. As pessoas fazem isso até hoje.', 'Uma troca pode ser justa, se os dois concordarem.', 'Já se trocou sal, gado, tecido e muita coisa.', ''], r: 'Com dinheiro, as duas trocas não precisam acontecer com a mesma pessoa.' }],
  decisao: { caso: 'Um colega mais novo oferece uma figurinha rara por 2 bolinhas da Tina. Ela sabe que a turma daria 6 bolinhas. Ele não sabe.', p: 'O que a Tina faz?', o: [
    { t: 'Conta para ele quanto vale', bom: 'Ele decide sabendo de tudo, e a confiança fica.', olho: 'Ele pode querer as 6 bolinhas, ou trocar com outra pessoa.' },
    { t: 'Aceita as 2 bolinhas', bom: 'Ele ofereceu, e ela fica com a figurinha.', olho: 'Quando ele descobrir, vai se sentir enganado. Você gostaria?' },
    { t: 'Oferece 4 bolinhas', bom: 'Fica melhor para ele do que o pedido, e ainda bom para ela.', olho: 'Continua abaixo do valor. Vale explicar o motivo.' }] },
});
}

/* 6º e 7º ano, temas novos: promoção, passeio e conserto. Todos os preços são inventados. */
{
const { R, R0 } = window.Fmt;
const tempo = (x) => x < 1 ? '6 meses' : x === 1 ? '1 ano' : x === 1.5 ? '1 ano e meio' : x % 1 ? `${Math.floor(x)} anos e meio` : `${x} anos`;
window.TEMAS.push(
{
  id: 'promocao', n: 31, etapa: 'f67', titulo: 'A promoção vale a pena?', resumo: 'Desconto, leve 3 pague 2 e a vontade de comprar só porque baixou', min: 45,
  bncc: ['EF06MA13', 'EF07MA02'], objetivo: 'Calcular descontos em porcentagem e avaliar se uma promoção combina com o que se precisa.',
  conversa: [['tina', 'Vi uma placa enorme: caderno de R$ 20 com 30% de desconto!'], ['tina', 'Saí da loja com três. Eu precisava de um.'], ['tina', 'Fiquei com dois cadernos sobrando e a carteira vazia. Economizei ou gastei mais?']],
  teoria: [
    { t: 'O que a porcentagem tira do preço', p: ['Um desconto de 30% tira 30 de cada 100 reais. Em um caderno de R$ 20, 10% são R$ 2, e 30% são R$ 6. O caderno sai por R$ 14.'], formula: 'preço final = preço cheio − desconto' },
    { t: 'Leve 3, pague 2', p: ['Se cada caneta custa R$ 6, você paga R$ 12 e leva três. Cada uma sai por R$ 4. A promoção ajuda quem ia usar as três. Quem precisava de uma gastou R$ 6 a mais.'] },
    { t: 'Baixou, mas eu ia comprar?', p: ['O desconto só economiza dinheiro que você já ia gastar. Antes de pegar o produto, pergunte: eu compraria isto se não houvesse placa? Confira também o preço de antes, em outra loja.'] }],
  termos: [['Desconto', 'A parte que sai do preço.'], ['Preço cheio', 'O preço sem nenhum desconto.'], ['Compra por impulso', 'Comprar na hora, sem ter planejado.']],
  exemplo: { t: 'Os cadernos da Tina', linhas: [['Preço cheio', 'R$ 20'], ['Desconto de 30%', 'R$ 6'], ['Um caderno na promoção', 'R$ 14'], ['Três cadernos: 3 × R$ 14', 'R$ 42']], nota: 'Ela precisava de um. Gastou R$ 28 além do necessário.' },
  figura: { t: 'Quanto sai da carteira', barras: [['1 caderno na promoção', 14, 'R$ 14', 'azul'], ['1 caderno sem promoção', 20, 'R$ 20', 'cinza'], ['3 cadernos na promoção', 42, 'R$ 42', 'amarelo']] },
  pratica: {
    tipo: 'cesta', titulo: 'A Tina na papelaria', texto: 'Tem promoção por todo lado. Toque no que vai para a cesta e compare com a lista.', limiteGasto: 50, quem: 'tina', rotulo: 'Total da cesta',
    itens: [['2 cadernos, sem promoção', 24], ['3 cadernos: leve 3, pague 2', 24], ['1 cola', 6], ['3 colas: leve 3, pague 2', 12], ['Estojo liso', 18], ['Estojo da moda, metade de R$ 60', 30], ['Chaveiro, de R$ 20 por R$ 10', 10], ['Caneta com luz, 30% a menos', 14]],
    diz: (tot, m) => {
      if (tot === 0) return 'A cesta está vazia. O que a lista pede?';
      if (tot > 50) return `Epa! Passou R$ ${tot - 50}. Qual promoção pode ficar na loja?`;
      const falta = [[m[0] || m[1], 'os cadernos'], [m[2] || m[3], 'a cola'], [m[4] || m[5], 'o estojo']].filter((x) => !x[0]).map((x) => x[1]);
      if (falta.length) return `Da minha lista ainda ${falta.length === 1 ? 'falta' : 'faltam'}: ${falta.join(', ')}.`;
      return m[1] ? 'Lista completa, e ainda ganhei um caderno de reserva!' : 'Lista completa! Agora comparem o preço de 2 e de 3 cadernos.';
    },
    lista: 'A lista da Tina pede 2 cadernos, 1 cola e 1 estojo.',
    desafio: 'Complete a lista com até R$ 50 e saia da loja com um caderno de reserva.', ok: (tot, m) => tot <= 50 && m[1] && (m[2] || m[3]) && (m[4] || m[5]), limite: 'Loja e preços inventados.',
  },
  questoes: [
    { p: 'Um tênis de R$ 120 está com 25% de desconto. Quanto ele custa agora?', o: ['R$ 95', 'R$ 90', 'R$ 30', 'R$ 150'], c: 1, e: ['Você tirou R$ 25. O desconto é de 25% de 120.', '', 'R$ 30 é o desconto. Falta tirar do preço.', 'Você somou o desconto em vez de tirar.'], r: '25% é a quarta parte. 120 ÷ 4 = 30. E 120 − 30 = 90.' },
    { p: '"Leve 4, pague 3." Cada sabonete custa R$ 4. Quanto sai cada um na promoção?', o: ['R$ 12', 'R$ 4', 'R$ 1', 'R$ 3'], c: 3, e: ['R$ 12 é o total dos quatro.', 'Esse é o preço sem a promoção.', 'R$ 1 é quanto você economiza em cada um.', ''], r: 'Você paga 3 × 4 = 12 e leva 4. E 12 ÷ 4 = 3.' },
    { p: 'A Tina precisa de 1 cola de R$ 6. Ela entra no "leve 3, pague 2". Quanto gasta além do que precisava?', o: ['R$ 6', 'R$ 12', 'Nada, porque é promoção', 'R$ 18'], c: 0, e: ['', 'R$ 12 é o total. Tire os R$ 6 que ela já ia gastar.', 'Cada cola sai por menos, mas o total passa de R$ 6 para R$ 12.', 'Esse é o preço de três colas sem a promoção.'], r: 'Ela paga 2 × 6 = 12. Precisava gastar 6. São 12 − 6 = 6 a mais.' },
    { p: 'Um jogo custava R$ 80 e agora custa R$ 60. Qual foi o desconto, em porcentagem?', o: ['20%', '75%', '25%', '60%'], c: 2, e: ['20 é o desconto em reais. Compare com os 80.', '75% é a parte que ainda se paga.', '', '60 é o preço novo, em reais.'], r: 'Baixou 80 − 60 = 20. Vinte é a quarta parte de 80, ou 25%.' }],
  decisao: { caso: 'A Tina junta dinheiro para um livro de R$ 45 e já tem R$ 30. No caminho, vê uma camiseta de R$ 50 pela metade do preço, só hoje.', p: 'O que a Tina faz?', o: [
    { t: 'Compra a camiseta', bom: 'Paga R$ 25 em vez de R$ 50, e pode usar bastante.', olho: 'Sobram R$ 5. Para o livro, passam a faltar R$ 40.' },
    { t: 'Vai para casa pensar', bom: 'Dá tempo de ver se ela quer mesmo ou se foi a pressa da placa.', olho: 'A promoção acaba hoje. Se ela quiser amanhã, paga o preço cheio.' },
    { t: 'Continua juntando para o livro', bom: 'Faltam só R$ 15, e o plano segue.', olho: 'Se ela estiver precisando de camiseta, esta era uma boa hora.' }] },
},
{
  id: 'passeio', n: 32, etapa: 'f67', titulo: 'O passeio da turma', resumo: 'O ônibus custa o mesmo, cheio ou vazio. Quem divide a conta?', min: 45,
  bncc: ['EF07MA17', 'EF06MA03'], objetivo: 'Montar o orçamento de um passeio e entender como o custo fixo se divide entre as pessoas.',
  conversa: [['tina', 'A turma vai ao museu! O ônibus custa R$ 600, cheio ou vazio.'], ['tina', 'Com 20 pessoas, são R$ 30 de ônibus para cada. Com 30 pessoas, só R$ 20!'], ['tina', 'E quem não puder pagar? Passeio da turma leva a turma toda. Vamos pensar juntos.']],
  teoria: [
    { t: 'O que é fixo e o que muda', p: ['O ônibus é um custo fixo: o preço é o mesmo com 10 ou com 40 pessoas. O ingresso muda: cada pessoa a mais é um ingresso a mais.'], formula: 'cada um paga = ônibus ÷ pessoas + ingresso' },
    { t: 'Mais gente, parte menor', p: ['Se o número de pessoas dobra, a parte do ônibus cai pela metade. Isso é proporção inversa. O ingresso de cada um continua igual.'] },
    { t: 'Um passeio em que todos cabem', p: ['A turma pode fazer uma vaquinha, vender bolo ou pedir apoio da escola. O dinheiro do caixa baixa o valor para todos. Quem precisa de ajuda fala em particular com um adulto, sem se explicar para a turma.'] }],
  termos: [['Custo fixo', 'O que custa o mesmo com pouca ou muita gente.'], ['Vaquinha', 'Várias pessoas juntam dinheiro para um fim combinado.'], ['Proporção inversa', 'Quando uma quantidade dobra, a outra cai pela metade.']],
  exemplo: { t: 'A conta do museu', linhas: [['Ônibus', 'R$ 600'], ['Ingressos: 30 × R$ 15', 'R$ 450'], ['Total', 'R$ 1.050'], ['Cada um: 1.050 ÷ 30', 'R$ 35']], nota: 'Com R$ 300 de uma venda de bolos, faltam R$ 750. Cada um paga R$ 25.' },
  figura: { t: 'A parte do ônibus para cada um', barras: [['10 pessoas', 60, 'R$ 60', 'cinza'], ['20 pessoas', 30, 'R$ 30', 'amarelo'], ['30 pessoas', 20, 'R$ 20', 'azul']] },
  pratica: {
    titulo: 'O caixa do passeio', texto: 'Mude o número de pessoas e veja a parte de cada um. Depois, use a vaquinha para baixar o valor.',
    controles: [
      { id: 'n', rot: 'Pessoas no passeio', min: 10, max: 40, step: 1, v: 20, f: (x) => x + ' pessoas' },
      { id: 'b', rot: 'Ônibus', min: 500, max: 1200, step: 50, v: 600, f: R0 },
      { id: 'i', rot: 'Ingresso de cada um', min: 0, max: 40, step: 5, v: 15, f: R0 },
      { id: 'q', rot: 'Dinheiro da vaquinha', min: 0, max: 400, step: 50, v: 0, f: R0 }],
    calc(v) {
      const cada = (n) => (v.b + v.i * n - v.q) / n, c = cada(v.n);
      return { nums: [['Total do passeio', R0(v.b + v.i * v.n)], ['Cada um paga', R(c)], ['Só de ônibus, por pessoa', R(v.b / v.n)]],
        graf: { tipo: 'barras', itens: [...[10, 20, 40].map((n) => [`Com ${n}`, cada(n), R(cada(n)), 'cinza']), [`Vocês: ${v.n}`, c, R(c), 'azul']] },
        frase: v.q > 0 ? `A vaquinha tirou ${R(v.q / v.n)} da parte de cada um.` : 'Sem vaquinha, cada um paga a parte inteira.' };
    },
    desafio: 'O ônibus custa R$ 600 e o ingresso, R$ 20. Vão 25 pessoas. Quanto a vaquinha precisa juntar para cada um pagar R$ 30?',
    ok: (v) => v.n === 25 && v.b === 600 && v.i === 20 && v.q === 350, limite: 'Preços inventados. Um passeio de verdade também precisa de autorização e de adultos junto.',
  },
  questoes: [
    { p: 'O ônibus custa R$ 480 e vão 24 pessoas. Quanto é a parte do ônibus para cada uma?', o: ['R$ 20', 'R$ 24', 'R$ 456', 'R$ 48'], c: 0, e: ['', '24 é o número de pessoas.', 'Você tirou 24 de 480. É para dividir.', 'Você dividiu por 10. São 24 pessoas.'], r: '480 ÷ 24 = 20.' },
    { p: 'Com 15 pessoas, cada uma paga R$ 40 de ônibus. E se forem 30 pessoas?', o: ['R$ 80', 'R$ 40', 'R$ 20', 'R$ 25'], c: 2, e: ['Você dobrou. Com mais gente, a parte diminui.', 'O preço do ônibus é o mesmo, mas agora mais gente divide.', '', 'Você tirou 15 de 40. Ache o preço do ônibus e divida por 30.'], r: 'O ônibus custa 15 × 40 = 600. E 600 ÷ 30 = 20.' },
    { p: 'Ônibus de R$ 500 e ingresso de R$ 12 por pessoa. Vão 25 pessoas. Quanto cada uma paga?', o: ['R$ 20,00', 'R$ 32,00', 'R$ 20,48', 'R$ 12,00'], c: 1, e: ['Faltou somar o ingresso.', '', 'Você contou um ingresso só para a turma toda.', 'Faltou a parte do ônibus.'], r: '500 ÷ 25 = 20 de ônibus. E 20 + 12 = 32.' },
    { p: 'O passeio custa R$ 900 para 30 pessoas. A vaquinha juntou R$ 240. Quanto cada uma paga?', o: ['R$ 30', 'R$ 8', 'R$ 38', 'R$ 22'], c: 3, e: ['Faltou tirar o dinheiro da vaquinha.', 'R$ 8 é quanto a vaquinha tira da parte de cada um.', 'Você somou a vaquinha. Ela diminui a conta.', ''], r: '900 − 240 = 660. E 660 ÷ 30 = 22.' }],
  decisao: { caso: 'O passeio custa R$ 35 por pessoa, para 30 pessoas. A professora conta que três colegas não vão conseguir pagar. Ela não diz os nomes.', p: 'O que a turma faz?', o: [
    { t: 'Vende bolo para cobrir as três partes', bom: 'São R$ 105, e ninguém fica de fora.', olho: 'Dá trabalho e leva tempo. Comecem bem antes do dia do passeio.' },
    { t: 'Divide as três partes entre os outros 27', bom: 'Resolve na hora. São uns R$ 3,90 a mais para cada um.', olho: 'Para alguns, esse valor também pesa. Perguntem em particular.' },
    { t: 'Troca por um passeio a pé', bom: 'Sem ônibus, a maior despesa some.', olho: 'O museu fica para outra vez. Vejam se a turma concorda.' }] },
},
{
  id: 'conserto', n: 33, etapa: 'f67', titulo: 'Consertar ou comprar outro?', resumo: 'O zíper quebrou. Dá para contar quanto custa cada ano de uso', min: 45,
  bncc: ['EF06MA03', 'EF07MA17'], objetivo: 'Comparar conserto, usado e novo pelo custo por ano de uso e pelo lixo que cada escolha gera.',
  conversa: [['tina', 'O zíper da minha mochila quebrou. Já ia escolher uma nova de R$ 120!'], ['tina', 'Aí a costureira disse que arruma por R$ 40, e que dura mais uns 2 anos.'], ['tina', 'A nova deve durar 4 anos. Qual delas custa menos por ano?']],
  teoria: [
    { t: 'Divida o preço pelos anos', p: ['Para comparar coisas que duram tempos diferentes, veja quanto cada uma custa por ano. A mochila nova custa R$ 120 e dura 4 anos: são R$ 30 por ano. O conserto custa R$ 40 e dura 2: são R$ 20 por ano.'], formula: 'custo por ano = preço ÷ anos de uso' },
    { t: 'O usado também entra na conta', p: ['Uma mochila usada de R$ 50 que dura 2 anos custa R$ 25 por ano. Antes de comprar, teste o zíper, olhe as costuras e pergunte de quem era.'] },
    { t: 'O lixo faz parte da escolha', p: ['Quem conserta joga menos coisa fora. Só que nem todo conserto compensa: se ele custa caro e dura pouco, o novo pode sair melhor. Aparelho quebrado e pilha vão para um ponto de coleta.'] }],
  termos: [['Custo por ano', 'O preço dividido pelos anos de uso.'], ['Vida útil', 'O tempo em que o objeto ainda serve.'], ['Descarte', 'O destino do que não se usa mais.']],
  exemplo: { t: 'A mochila da Tina', linhas: [['Nova: R$ 120 ÷ 4 anos', 'R$ 30 por ano'], ['Usada: R$ 50 ÷ 2 anos', 'R$ 25 por ano'], ['Conserto: R$ 40 ÷ 2 anos', 'R$ 20 por ano']], nota: 'O conserto custa menos por ano. Os anos de uso são uma estimativa.' },
  figura: { t: 'Custo de cada ano de uso', barras: [['Nova', 30, 'R$ 30', 'cinza'], ['Usada', 25, 'R$ 25', 'amarelo'], ['Consertada', 20, 'R$ 20', 'azul']] },
  pratica: {
    titulo: 'A balança do conserto', texto: 'Mude os preços e a duração. A barra menor é a que custa menos por ano.',
    controles: [
      { id: 'c', rot: 'Preço do conserto', min: 10, max: 150, step: 5, v: 40, f: R0 },
      { id: 'ac', rot: 'O conserto dura', min: 0.5, max: 5, step: 0.5, v: 2, f: tempo },
      { id: 'p', rot: 'Preço da nova', min: 40, max: 400, step: 10, v: 120, f: R0 },
      { id: 'an', rot: 'A nova dura', min: 1, max: 8, step: 1, v: 4, f: tempo }],
    calc(v) {
      const a = v.c / v.ac, b = v.p / v.an, d = Math.round((b - a) * 100) / 100;
      return { nums: [['Conserto, por ano', R(a)], ['Nova, por ano', R(b)], ['Diferença por ano', R(Math.abs(d))]],
        graf: { tipo: 'barras', itens: [['Consertar', a, R(a), d > 0 ? 'azul' : 'cinza'], ['Comprar nova', b, R(b), d < 0 ? 'azul' : 'cinza']] },
        frase: d > 0 ? 'Consertar custa menos por ano, e a mochila não vira lixo agora.' : d < 0 ? 'Desta vez, a nova custa menos por ano. E a antiga, para onde vai?' : 'Empate no preço por ano. O lixo pode ajudar a decidir.' };
    },
    desafio: 'A nova custa R$ 120 e dura 4 anos. O conserto dura 2 anos. Ache o conserto mais caro que ainda custa menos por ano que a nova.',
    ok: (v) => v.p === 120 && v.an === 4 && v.ac === 2 && v.c === 55, limite: 'Preços inventados. Aqui o conserto anda de R$ 5 em R$ 5.',
  },
  questoes: [
    { p: 'Um tênis de R$ 150 dura 3 anos. Quanto ele custa por ano de uso?', o: ['R$ 450', 'R$ 50', 'R$ 147', 'R$ 30'], c: 1, e: ['Você multiplicou. É para dividir.', '', 'Você tirou 3 de 150. É para dividir.', 'Você dividiu por 5. São 3 anos.'], r: '150 ÷ 3 = 50.' },
    { p: 'Consertar o guarda-chuva custa R$ 12 e dura 1 ano. Um novo custa R$ 45 e dura 3 anos. Qual custa menos por ano?', o: ['O novo, por R$ 3 a menos', 'Os dois custam igual', 'O conserto, por R$ 3 a menos', 'O conserto, por R$ 33 a menos'], c: 2, e: ['A diferença está certa, mas quem ganha é o conserto.', 'Divida cada preço pelos anos: 12 ÷ 1 e 45 ÷ 3.', '', 'R$ 33 é a diferença entre os preços, sem dividir pelos anos.'], r: 'Conserto: 12 ÷ 1 = 12. Novo: 45 ÷ 3 = 15. São R$ 3 a menos por ano.' },
    { p: 'Consertar o ventilador custa R$ 80 e dura 1 ano. Um novo custa R$ 200 e dura 5 anos. Qual custa menos por ano?', o: ['O conserto, porque R$ 80 é menos', 'O conserto, por R$ 40 a menos', 'Os dois custam igual', 'O novo, por R$ 40 a menos'], c: 3, e: ['Você comparou só os preços. Falta contar quantos anos cada um dura.', 'A diferença está certa, mas quem ganha é o novo.', 'Divida cada preço pelos anos: 80 ÷ 1 e 200 ÷ 5.', ''], r: 'Conserto: 80 ÷ 1 = 80. Novo: 200 ÷ 5 = 40. O novo custa R$ 40 a menos por ano.' },
    { p: 'Uma turma de 30 pessoas troca de mochila a cada 2 anos. Trocando a cada 4 anos, quantas mochilas a menos ela compra em 4 anos?', o: ['30 mochilas', '60 mochilas', '15 mochilas', '120 mochilas'], c: 0, e: ['', '60 é o que ela compra hoje em 4 anos.', 'Essa é a economia em 2 anos. A pergunta fala de 4.', 'Você multiplicou 30 por 4. Cada pessoa não troca todo ano.'], r: 'Hoje são 2 × 30 = 60. Trocando a cada 4 anos, são 30. E 60 − 30 = 30.' }],
  decisao: { caso: 'O fone da Tina parou de funcionar de um lado. O conserto custa R$ 30, um novo custa R$ 60 e um colega vende um usado por R$ 25.', p: 'O que a Tina faz?', o: [
    { t: 'Manda consertar', bom: 'Paga metade do novo e joga menos coisa fora.', olho: 'Pergunte antes se o conserto tem garantia e por quanto tempo.' },
    { t: 'Compra o novo', bom: 'Vem sem uso e deve durar mais.', olho: 'É o mais caro hoje. O fone antigo vai para um ponto de coleta.' },
    { t: 'Compra o usado do colega', bom: 'É o mais barato, e o fone ganha outra vida.', olho: 'Teste os dois lados antes de pagar e combinem o que fazer se ele parar.' }] },
});
}

/* 6º e 7º ano: treino de todos os temas da etapa. Preços inventados. */
Object.assign(window.BANCO = window.BANCO || {}, {
festa: [
  { nv: 1, p: 'Quanto é 20% de R$ 150?', o: ['R$ 15', 'R$ 30', 'R$ 20', 'R$ 130'], c: 1, e: ['Isso é 10%. Falta dobrar.', '', '20 é a porcentagem. Falta achar o valor em reais.', 'Você tirou 20 de 150. Ache 10% e dobre.'], r: '10% de 150 = 15. O dobro é 30.' },
  { nv: 1, p: 'A comida custou R$ 110, a bebida R$ 40 e o bolo R$ 60. Quanto foi ao todo?', o: ['R$ 100', 'R$ 150', 'R$ 170', 'R$ 210'], c: 3, e: ['Faltou somar a comida.', 'Faltou somar o bolo.', 'Faltou somar a bebida.', ''], r: '110 + 40 = 150. E 150 + 60 = 210.' },
  { nv: 1, p: 'Uma festa de R$ 240 vai ser dividida por 16 pessoas. Quanto cada uma paga?', o: ['R$ 15', 'R$ 24', 'R$ 224', 'R$ 12'], c: 0, e: ['', 'Você dividiu por 10. São 16 pessoas.', 'Você tirou 16 de 240. É para dividir.', 'Você dividiu por 20. São 16 pessoas.'], r: '240 ÷ 16 = 15.' },
  { nv: 2, p: 'A turma tem R$ 500 e guarda 10% para imprevistos. O resto dá quanto para cada uma das 25 pessoas?', o: ['R$ 20,00', 'R$ 2,00', 'R$ 18,00', 'R$ 19,60'], c: 2, e: ['Faltou separar os 10% antes de dividir.', 'Você dividiu só o dinheiro do imprevisto.', '', 'Você tirou R$ 10. O certo é tirar 10% de 500.'], r: '10% de 500 = 50. Sobram 450. E 450 ÷ 25 = 18.' },
  { nv: 2, p: 'O DJ cobra R$ 120 e deu 15% de desconto. Quanto a turma paga?', o: ['R$ 105', 'R$ 102', 'R$ 18', 'R$ 138'], c: 1, e: ['Você tirou R$ 15. O desconto é de 15% de 120.', '', 'R$ 18 é o desconto. Falta tirar do preço.', 'Você somou o desconto em vez de tirar.'], r: '10% de 120 = 12 e 5% = 6. O desconto é 18. E 120 − 18 = 102.' },
  { nv: 2, p: 'A comida custa R$ 300. Eram 20 pessoas e vieram 25. O que acontece com a parte de cada uma?', o: ['Sobe de R$ 12 para R$ 15', 'Fica em R$ 15', 'Cai de R$ 15 para R$ 10', 'Cai de R$ 15 para R$ 12'], c: 3, e: ['A ordem está trocada. Com mais gente, a parte diminui.', 'O total é o mesmo, mas agora são 25 para dividir.', 'Vieram 5 pessoas a mais. Isso não tira R$ 5 de cada parte.', ''], r: '300 ÷ 20 = 15. E 300 ÷ 25 = 12.' },
  { nv: 3, p: 'De R$ 600, a turma gasta 45% com comida e 20% com música. Depois guarda 10% do total. Quanto sobra?', o: ['R$ 210', 'R$ 25', 'R$ 150', 'R$ 450'], c: 2, e: ['Faltou tirar os 10% guardados.', '25 é a porcentagem que sobra. Falta achar o valor.', '', 'Isso é o que já tem destino: 75% do total.'], r: '45 + 20 + 10 = 75. Sobram 25% de 600, que são 150.' },
  { nv: 3, p: 'O bufê A cobra R$ 14 por pessoa. O bufê B cobra R$ 150 fixos mais R$ 8 por pessoa. Com quantas pessoas o B começa a sair mais barato?', o: ['26 pessoas', '25 pessoas', '19 pessoas', '11 pessoas'], c: 0, e: ['', 'Com 25 dá empate: os dois cobram R$ 350.', 'Você dividiu 150 por 8. Divida pela diferença entre 14 e 8.', 'Você dividiu 150 por 14 e esqueceu os R$ 8 por pessoa do B.'], r: 'O A cobra R$ 6 a mais por pessoa. 150 ÷ 6 = 25 dá empate. Com 26, A cobra 364 e B, 358.' }],
querer: [
  { nv: 1, p: 'A Tina tem R$ 70. O que é preciso soma R$ 52. Quanto sobra para o que ela quer?', o: ['R$ 28', 'R$ 22', 'R$ 18', 'R$ 122'], c: 2, e: ['Você pegou 1 dezena emprestada e esqueceu de descontar.', 'Nas unidades, você fez 2 − 0. O certo é 10 − 2.', '', 'Você somou. Para saber a sobra, é preciso tirar.'], r: '70 − 52 = 18.' },
  { nv: 1, p: 'Qual pergunta ajuda a descobrir se algo é necessário?', o: ['Meus amigos têm?', 'O que acontece se eu não tiver isto?', 'Está em promoção?', 'A cor é bonita?'], c: 1, e: ['O que os amigos têm não mostra o que faz falta para você.', '', 'Um preço menor não muda a falta que a coisa faz.', 'A cor mostra se você gosta. Isso é querer.'], r: 'Se não ter aquilo causa um problema de verdade, é uma necessidade.' },
  { nv: 1, p: 'Um casaco usado custa R$ 64 e um gorro, R$ 19. Quanto dá tudo?', o: ['R$ 83', 'R$ 73', 'R$ 45', 'R$ 713'], c: 0, e: ['', 'Faltou o "vai um". 4 + 9 = 13.', 'Você tirou 19 de 64. É para somar.', 'Você escreveu o 13 inteiro. O 1 vai para as dezenas.'], r: '64 + 19 = 83.' },
  { nv: 2, p: 'A Tina tem R$ 90 e precisa de 3 itens de R$ 17. Com o resto, quantos pacotes de figurinhas de R$ 12 ela leva?', o: ['7 pacotes', '6 pacotes', '4 pacotes', '3 pacotes'], c: 3, e: ['Você usou os R$ 90 inteiros e esqueceu o que é preciso.', 'Você tirou só um item de R$ 17. São três.', 'Quatro pacotes custam R$ 48, e sobraram R$ 39.', ''], r: '3 × 17 = 51. Sobram 39. Três pacotes custam 36, e restam R$ 3.' },
  { nv: 2, p: 'Dos R$ 80 da Tina, 3/4 vão para o que é preciso. Quanto fica para o que ela quer?', o: ['R$ 60', 'R$ 20', 'R$ 40', 'R$ 77'], c: 1, e: ['R$ 60 é a parte do preciso.', '', 'R$ 40 é a metade. Sobra 1/4.', 'Você tirou 3 de 80. Divida 80 por 4 primeiro.'], r: 'Sobra 1/4. E 80 ÷ 4 = 20.' },
  { nv: 2, p: 'Em qual situação a lanterna é necessária?', o: ['Passeio no parque ao meio-dia', 'Cinema com a família', 'Trilha que termina à noite', 'Aula na quadra de manhã'], c: 2, e: ['Ao meio-dia, o sol já ilumina o caminho.', 'No cinema, a luz atrapalha quem assiste.', '', 'De manhã, a quadra já tem luz.'], r: 'A mesma coisa pode ser necessária em um lugar e sobrar em outro. No escuro da trilha, a lanterna faz falta.' },
  { nv: 3, p: 'A Tina tem R$ 100. Os itens necessários custavam R$ 80 e subiram 10%. Quanto sobra agora?', o: ['R$ 12', 'R$ 10', 'R$ 8', 'R$ 20'], c: 0, e: ['', 'Você somou R$ 10. O aumento é de 10% de 80.', 'R$ 8 é o aumento. Falta tirar o novo total de 100.', 'Essa era a sobra antes do aumento.'], r: '10% de 80 = 8. O novo total é 88. E 100 − 88 = 12.' },
  { nv: 3, p: 'A Tina tem R$ 60. Ela compra o preciso, de R$ 48, e quer um jogo de R$ 36. Guardando R$ 8 por semana, em quantas semanas compra o jogo?', o: ['5 semanas', '2 semanas', '11 semanas', '3 semanas'], c: 3, e: ['Você esqueceu os R$ 12 que sobraram.', 'Em 2 semanas ela teria R$ 28.', 'Você somou as duas compras e esqueceu os R$ 60.', ''], r: '60 − 48 = 12. Faltam 36 − 12 = 24. E 24 ÷ 8 = 3.' }],
pacote: [
  { nv: 1, p: 'Seis sabonetes custam R$ 15. Quanto custa cada um?', o: ['R$ 9,00', 'R$ 2,50', 'R$ 90,00', 'R$ 0,40'], c: 1, e: ['Você tirou 6 de 15. É para dividir.', '', 'Você multiplicou. É para dividir.', 'Você dividiu 6 por 15. A ordem é preço ÷ quantidade.'], r: '15 ÷ 6 = 2,50.' },
  { nv: 1, p: 'Quantas caixinhas de 250 ml fazem 1 litro?', o: ['4 caixinhas', '5 caixinhas', '2 caixinhas', '40 caixinhas'], c: 0, e: ['', 'Cinco é para caixinhas de 200 ml.', 'Duas caixinhas dão 500 ml, meio litro.', 'Sobrou um zero. 40 × 250 dá 10 litros.'], r: '1 litro = 1.000 ml. E 1.000 ÷ 250 = 4.' },
  { nv: 1, p: 'Um saco de 5 kg de arroz custa R$ 30. Quanto custa cada quilo?', o: ['R$ 25', 'R$ 150', 'R$ 35', 'R$ 6'], c: 3, e: ['Você tirou 5 de 30. É para dividir.', 'Você multiplicou. É para dividir.', 'Você somou. É para dividir.', ''], r: '30 ÷ 5 = 6.' },
  { nv: 2, p: 'O pacote de 500 g custa R$ 8 e o de 2 kg custa R$ 28. Quanto se economiza por quilo no maior?', o: ['R$ 20', 'R$ 6', 'R$ 2', 'R$ 14'], c: 2, e: ['Você comparou os pacotes inteiros. Eles têm pesos diferentes.', 'Você comparou 1 kg de um com 500 g do outro.', '', 'R$ 14 é o preço do quilo no maior. Falta comparar.'], r: 'No menor, 1 kg custa 2 × 8 = 16. No maior, 28 ÷ 2 = 14. E 16 − 14 = 2.' },
  { nv: 2, p: 'Um rolo de fita de 30 metros custa R$ 4,50. Quanto custam 10 metros dessa fita?', o: ['R$ 0,15', 'R$ 1,50', 'R$ 0,45', 'R$ 45,00'], c: 1, e: ['Esse é o preço de 1 metro.', '', 'Você dividiu por 10. Em 30 metros cabem 3 pedaços de 10.', 'Você multiplicou por 10. O pedaço custa menos que o rolo.'], r: '30 ÷ 10 = 3 pedaços. E 4,50 ÷ 3 = 1,50.' },
  { nv: 2, p: 'Um suco concentrado de R$ 9 rende 3 litros. O suco pronto custa R$ 4 o litro. Quanto se economiza em 3 litros?', o: ['R$ 3', 'R$ 5', 'R$ 1', 'R$ 12'], c: 0, e: ['', 'Você comparou 3 litros de um com 1 litro do outro.', 'Essa é a economia em 1 litro. A pergunta fala de 3.', 'R$ 12 é o preço de 3 litros do suco pronto.'], r: 'Suco pronto: 3 × 4 = 12. E 12 − 9 = 3.' },
  { nv: 3, p: 'Um pote de 1 litro de iogurte custa R$ 12, mas 1/4 estraga antes de ser usado. Quanto custou cada litro aproveitado?', o: ['R$ 9', 'R$ 12', 'R$ 15', 'R$ 16'], c: 3, e: ['Você tirou 1/4 do preço. O preço pago continua R$ 12.', 'Isso seria sem desperdício nenhum.', 'Você somou 1/4 do preço. Divida 12 pelo que foi usado.', ''], r: 'Foram usados 3/4 de litro por R$ 12. Cada 1/4 custou 4. E 4 × 4 = 16.' },
  { nv: 3, p: 'Detergente: 300 ml por R$ 2,40, 500 ml por R$ 3,50 ou 900 ml por R$ 7,20. Qual cobra menos por litro?', o: ['O de 300 ml, a R$ 2,40', 'O de 900 ml, por ser o maior', 'O de 500 ml, a R$ 7,00 o litro', 'O de 300 ml e o de 900 ml, empatados'], c: 2, e: ['R$ 2,40 é o preço do frasco. O litro sai por R$ 8,00.', 'O litro no maior sai por R$ 8,00. Tamanho não garante preço menor.', '', 'Os dois empatam em R$ 8,00 o litro, mas o de 500 ml cobra menos.'], r: '2,40 ÷ 0,3 = 8. 3,50 ÷ 0,5 = 7. 7,20 ÷ 0,9 = 8. O de 500 ml ganha.' }],
mesada: [
  { nv: 1, p: 'Quanto é 10% de R$ 45?', o: ['R$ 0,45', 'R$ 10,00', 'R$ 4,50', 'R$ 35,00'], c: 2, e: ['Isso é 1%. Para 10%, divida por 10.', '10 é a porcentagem. Falta achar o valor em reais.', '', 'Você tirou 10 de 45. Divida por 10.'], r: '45 ÷ 10 = 4,50.' },
  { nv: 1, p: 'A Tina gasta R$ 7 por semana em lanche. Quanto dá em 4 semanas?', o: ['R$ 28', 'R$ 11', 'R$ 21', 'R$ 74'], c: 0, e: ['', 'Você somou 7 com 4. É para multiplicar.', 'Isso são 3 semanas.', 'Você juntou os números. É para multiplicar.'], r: '4 × 7 = 28.' },
  { nv: 1, p: 'Qual é o melhor momento para separar o dinheiro que vai guardar?', o: ['No último dia do mês', 'Quando sobrar', 'Depois do primeiro lanche', 'Assim que o dinheiro chega'], c: 3, e: ['No fim do mês, o dinheiro costuma ter acabado.', 'Quem espera sobrar quase nunca guarda.', 'O lanche sai do que é livre. Separe antes dele.', ''], r: 'Separando primeiro, os gastos se ajustam ao que ficou.' },
  { nv: 2, p: 'A Tina recebe R$ 80, guarda 25% e gasta R$ 36 em lanches. Quanto fica livre?', o: ['R$ 44', 'R$ 24', 'R$ 19', 'R$ 60'], c: 1, e: ['Faltou tirar o que ela guardou.', '', 'Você tirou R$ 25. O certo é 25% de 80, que são R$ 20.', 'Faltou tirar os lanches.'], r: '25% de 80 = 20. E 80 − 20 − 36 = 24.' },
  { nv: 2, p: 'A Tina quer juntar R$ 96 em 8 meses. A mesada é de R$ 60. Que porcentagem ela guarda por mês?', o: ['12%', '8%', '5%', '20%'], c: 3, e: ['12 é o valor em reais. Compare com os 60.', '8 é o número de meses.', '12 cabe 5 vezes em 60. Isso é 1/5, ou 20%.', ''], r: '96 ÷ 8 = 12 por mês. 12 é 1/5 de 60, ou 20%.' },
  { nv: 2, p: 'Em um mês, a Tina ganhou R$ 50 de mesada e R$ 30 por um brinquedo usado. Guardou 20% de tudo. Quanto guardou?', o: ['R$ 10', 'R$ 6', 'R$ 16', 'R$ 20'], c: 2, e: ['Você contou só a mesada.', 'Você contou só a venda do brinquedo.', '', '20 é a porcentagem. Falta achar o valor em reais.'], r: '50 + 30 = 80. 10% são 8. O dobro é 16.' },
  { nv: 3, p: 'A mesada subiu de R$ 50 para R$ 60. Antes a Tina guardava 20% e agora guarda 25%. Quanto ela guarda a mais por mês?', o: ['R$ 5', 'R$ 10', 'R$ 2', 'R$ 3'], c: 0, e: ['', 'R$ 10 é o aumento da mesada.', 'Você manteve os 20%. Agora são 25% de 60.', 'Você calculou os 20% sobre 60. Antes a mesada era de R$ 50.'], r: 'Antes: 20% de 50 = 10. Agora: 25% de 60 = 15. E 15 − 10 = 5.' },
  { nv: 3, p: 'A meta é R$ 108. A Tina guarda R$ 12 por mês durante 4 meses. Depois passa a guardar R$ 15. Em quantos meses, ao todo, ela chega lá?', o: ['4 meses', '8 meses', '9 meses', '12 meses'], c: 1, e: ['Você contou só os meses de R$ 15. Some os 4 primeiros.', '', 'Isso seria guardando R$ 12 o tempo todo.', 'Nos meses de R$ 15, você recomeçou do zero. Ela já tinha R$ 48.'], r: '4 × 12 = 48. Faltam 60. 60 ÷ 15 = 4. Ao todo, 4 + 4 = 8.' }],
troca: [
  { nv: 1, p: 'Um adesivo vale 4 figurinhas. Quanto valem 6 adesivos?', o: ['10 figurinhas', '24 figurinhas', '64 figurinhas', '20 figurinhas'], c: 1, e: ['Você somou 6 com 4. É para multiplicar.', '', 'Você juntou os números. É para multiplicar.', 'Isso são 5 adesivos.'], r: '6 × 4 = 24.' },
  { nv: 1, p: 'O que é escambo?', o: ['Comprar com dinheiro', 'Guardar dinheiro', 'Pedir algo emprestado', 'Trocar uma coisa por outra'], c: 3, e: ['No escambo, o dinheiro não aparece.', 'Guardar é poupar. No escambo há uma troca.', 'O emprestado volta para o dono. Na troca, cada um fica com o que recebeu.', ''], r: 'No escambo, as pessoas trocam coisas sem usar dinheiro.' },
  { nv: 1, p: 'Três pulseiras valem 12 botões. Quanto vale 1 pulseira?', o: ['4 botões', '9 botões', '36 botões', '15 botões'], c: 0, e: ['', 'Você tirou 3 de 12. É para dividir.', 'Você multiplicou. É para dividir.', 'Você somou. É para dividir.'], r: '12 ÷ 3 = 4.' },
  { nv: 2, p: 'Três canetas valem 2 cadernetas. Quantas cadernetas valem 12 canetas?', o: ['11 cadernetas', '18 cadernetas', '8 cadernetas', '24 cadernetas'], c: 2, e: ['Você tirou 1, como em 3 − 2. Conte os grupos de 3 canetas.', 'Você inverteu a regra: contou 3 cadernetas por 2 canetas.', '', 'Você deu 2 cadernetas por caneta. São 2 a cada 3 canetas.'], r: '12 ÷ 3 = 4 grupos. E 4 × 2 = 8.' },
  { nv: 2, p: 'Cada bolinha vale 3 figurinhas. A Tina deu 8 bolinhas e recebeu 20 figurinhas. Quantas faltaram?', o: ['12 figurinhas', '24 figurinhas', '9 figurinhas', '4 figurinhas'], c: 3, e: ['Você comparou 20 com 8. Passe as bolinhas para figurinhas.', '24 é o total justo. Falta tirar o que ela recebeu.', 'Você somou 8 com 3. É para multiplicar.', ''], r: '8 × 3 = 24. E 24 − 20 = 4.' },
  { nv: 2, p: 'Um gibi vale 2 carrinhos. Um carrinho vale 5 figurinhas. Quanto valem 3 gibis?', o: ['10 figurinhas', '30 figurinhas', '15 figurinhas', '11 figurinhas'], c: 1, e: ['Isso é o valor de 1 gibi.', '', 'Você contou 1 carrinho por gibi. São 2.', 'Você somou o 5. Cada carrinho vale 5: é para multiplicar.'], r: '3 × 2 = 6 carrinhos. E 6 × 5 = 30.' },
  { nv: 3, p: 'Duas bolinhas valem 5 figurinhas. Quantas bolinhas a Tina dá para receber 30 figurinhas?', o: ['12 bolinhas', '15 bolinhas', '75 bolinhas', '6 bolinhas'], c: 0, e: ['', 'Você dividiu 30 por 2. O grupo é de 5 figurinhas.', 'Você inverteu a regra e trocou 2 figurinhas por 5 bolinhas.', 'São 6 grupos, e cada um tem 2 bolinhas.'], r: '30 ÷ 5 = 6 grupos. E 6 × 2 = 12.' },
  { nv: 3, p: 'Uma bolinha vale 3 figurinhas, e cada figurinha é vendida por R$ 0,50. A Tina vende 6 bolinhas por esse valor e compra um pião de R$ 7. Quanto sobra?', o: ['R$ 9', 'R$ 11', 'R$ 2', 'Nada, faltam R$ 4'], c: 2, e: ['R$ 9 é o que ela recebeu. Falta pagar o pião.', 'Você tirou 7 de 18 figurinhas. Passe para reais antes.', '', 'Você contou 6 figurinhas. São 6 bolinhas, ou 18 figurinhas.'], r: '6 × 3 = 18 figurinhas. 18 × 0,50 = 9. E 9 − 7 = 2.' }],
promocao: [
  { nv: 1, p: 'Uma blusa de R$ 70 está com 10% de desconto. Quanto ela custa agora?', o: ['R$ 60', 'R$ 7', 'R$ 63', 'R$ 77'], c: 2, e: ['Você tirou R$ 10. O desconto é de 10% de 70.', 'R$ 7 é o desconto. Falta tirar do preço.', '', 'Você somou o desconto em vez de tirar.'], r: '10% de 70 = 7. E 70 − 7 = 63.' },
  { nv: 1, p: 'Uma bola de R$ 36 está com 50% de desconto. Quanto ela custa agora?', o: ['R$ 18', 'R$ 72', 'R$ 31', 'R$ 54'], c: 0, e: ['', 'Você dobrou o preço. 50% é a metade.', 'Você tirou R$ 5. O desconto é a metade de 36.', 'Você somou a metade em vez de tirar.'], r: '50% é a metade. 36 ÷ 2 = 18.' },
  { nv: 1, p: '"Leve 3, pague 2." Cada pacote de biscoito custa R$ 4. Quanto você paga pelos três?', o: ['R$ 12', 'R$ 4', 'R$ 6', 'R$ 8'], c: 3, e: ['Esse é o preço dos três sem a promoção.', 'Esse é o preço de um. Você paga dois.', 'Você multiplicou 3 por 2. São 2 pacotes de R$ 4.', ''], r: 'Você paga 2 pacotes: 2 × 4 = 8.' },
  { nv: 2, p: 'Na loja A, a mochila é R$ 90 com 20% de desconto. Na loja B, é R$ 85 com 10%. Onde sai mais barata?', o: ['Na B, porque R$ 85 é menos que R$ 90', 'Na A, por R$ 4,50 a menos', 'Na A, por R$ 10 a menos', 'Na B, por R$ 4,50 a menos'], c: 1, e: ['Você comparou os preços cheios. Falta aplicar os descontos.', '', 'Você subtraiu as porcentagens: 20 − 10. Ache os preços finais.', 'A diferença está certa, mas é na A que se paga menos.'], r: 'A: 90 − 18 = 72. B: 85 − 8,50 = 76,50. E 76,50 − 72 = 4,50.' },
  { nv: 2, p: 'Uma calça custava R$ 40. A loja subiu para R$ 50 e pôs uma placa de 20% de desconto. Quanto ela custa agora?', o: ['R$ 30', 'R$ 32', 'R$ 40', 'R$ 10'], c: 2, e: ['Você tirou R$ 20. O desconto é de 20% de 50.', 'Você usou o preço antigo. O desconto é sobre os R$ 50.', '', 'R$ 10 é o desconto. Falta tirar do preço.'], r: '20% de 50 = 10. E 50 − 10 = 40, o mesmo preço de antes.' },
  { nv: 2, p: 'A Tina ia gastar R$ 15. A loja dá R$ 10 de desconto em compras de R$ 50, e ela enche a cesta até dar R$ 50. Quanto gasta além do plano?', o: ['R$ 35', 'R$ 25', 'R$ 40', 'R$ 10'], c: 1, e: ['Você esqueceu o desconto de R$ 10.', '', 'R$ 40 é o total pago. Tire os R$ 15 do plano.', 'R$ 10 é o desconto que a loja deu.'], r: '50 − 10 = 40. E 40 − 15 = 25.' },
  { nv: 3, p: '"Na compra de duas camisetas de R$ 30, a segunda sai pela metade." Qual é o desconto no total da compra?', o: ['50%', '15%', '75%', '25%'], c: 3, e: ['Os 50% valem só para a segunda camiseta.', 'R$ 15 é o desconto em reais. Compare com os R$ 60.', '75% é a parte que se paga.', ''], r: 'Sem promoção: 60. O desconto é 15. E 15 é a quarta parte de 60, ou 25%.' },
  { nv: 3, p: 'Um jogo de R$ 100 tem 20% de desconto. No caixa, saem mais 10% do novo preço. Quanto se paga?', o: ['R$ 72', 'R$ 70', 'R$ 80', 'R$ 28'], c: 0, e: ['', 'Você somou 20% com 10%. O segundo desconto é sobre R$ 80.', 'Faltou o desconto do caixa.', 'R$ 28 é o desconto total.'], r: '100 − 20 = 80. 10% de 80 = 8. E 80 − 8 = 72.' }],
passeio: [
  { nv: 1, p: 'Qual destes é um custo fixo do passeio?', o: ['O ingresso de cada pessoa', 'O lanche de cada pessoa', 'O aluguel do ônibus', 'A lembrança que cada um compra'], c: 2, e: ['Cada pessoa a mais é um ingresso a mais.', 'Cada pessoa a mais é um lanche a mais.', '', 'Esse gasto depende de quantos compram.'], r: 'O ônibus custa o mesmo com pouca ou muita gente.' },
  { nv: 1, p: 'São 28 ingressos de R$ 15. Quanto custam todos?', o: ['R$ 43', 'R$ 420', 'R$ 280', 'R$ 140'], c: 1, e: ['Você somou 28 com 15. É para multiplicar.', '', 'Você fez 28 × 10. Faltou 28 × 5.', 'Você fez 28 × 5. Faltou 28 × 10.'], r: '28 × 10 = 280 e 28 × 5 = 140. E 280 + 140 = 420.' },
  { nv: 1, p: 'Faltam R$ 360 para o passeio, e 30 pessoas dividem. Quanto cada uma paga?', o: ['R$ 12', 'R$ 330', 'R$ 120', 'R$ 36'], c: 0, e: ['', 'Você tirou 30 de 360. É para dividir.', 'Sobrou um zero. 120 × 30 dá 3.600.', 'Você dividiu por 10. São 30 pessoas.'], r: '360 ÷ 30 = 12.' },
  { nv: 2, p: 'O ônibus custa R$ 720. Eram 24 pessoas, mas 6 desistiram. Quanto cada uma paga a mais?', o: ['R$ 40', 'R$ 30', 'R$ 120', 'R$ 10'], c: 3, e: ['R$ 40 é a nova parte. Falta comparar com a antiga.', 'R$ 30 é a parte de antes das desistências.', 'Você dividiu pelos 6 que desistiram.', ''], r: 'Antes: 720 ÷ 24 = 30. Agora: 720 ÷ 18 = 40. São 10 a mais.' },
  { nv: 2, p: 'O ônibus custa R$ 600 e o ingresso, R$ 10. Com 20 pessoas, cada uma paga R$ 40. E com 40 pessoas?', o: ['R$ 20', 'R$ 25', 'R$ 40', 'R$ 80'], c: 1, e: ['Você cortou tudo pela metade. O ingresso continua R$ 10.', '', 'A parte do ônibus diminui quando vai mais gente.', 'Você dobrou. Com mais gente, a parte do ônibus diminui.'], r: '600 ÷ 40 = 15 de ônibus. E 15 + 10 = 25.' },
  { nv: 2, p: 'A turma vendeu 60 fatias de bolo a R$ 4. Os ingredientes custaram R$ 90. Quanto vai para o caixa?', o: ['R$ 240', 'R$ 330', 'R$ 150', 'R$ 30'], c: 2, e: ['Faltou tirar os ingredientes.', 'Você somou os ingredientes. Eles são um gasto.', '', 'Você fez 90 − 60. Multiplique as fatias pelo preço antes.'], r: '60 × 4 = 240. E 240 − 90 = 150.' },
  { nv: 3, p: 'Um ônibus de 20 lugares custa R$ 500. Um de 40 lugares custa R$ 800. Vão 32 pessoas. Qual é a melhor escolha?', o: ['O de 40 lugares, a R$ 25 por pessoa', 'Um de 20 lugares, a R$ 25 por pessoa', 'O de 40 lugares, a R$ 20 por pessoa', 'Dois de 20 lugares, a R$ 15 por pessoa'], c: 0, e: ['', 'Em um ônibus de 20 lugares, 12 pessoas ficam de fora.', 'Você dividiu pelos 40 lugares. Quem paga são as 32 pessoas.', 'Dois ônibus custam R$ 1.000. Isso dá R$ 31,25 por pessoa.'], r: '800 ÷ 32 = 25. Com dois de 20 lugares, seriam 1.000 ÷ 32 = 31,25.' },
  { nv: 3, p: 'O ônibus custa R$ 600 e o ingresso, R$ 15. Quantas pessoas precisam ir, no mínimo, para cada uma pagar até R$ 35?', o: ['18 pessoas', '40 pessoas', '12 pessoas', '30 pessoas'], c: 3, e: ['Você dividiu 600 por 35. Tire antes os R$ 15 do ingresso.', 'Você dividiu 600 por 15, que é o ingresso.', 'Você somou 35 com 15. O ingresso já está dentro dos R$ 35.', ''], r: 'Para o ônibus, sobram 35 − 15 = 20 por pessoa. E 600 ÷ 20 = 30.' }],
conserto: [
  { nv: 1, p: 'Uma caixa de som de R$ 180 durou 6 anos. Quanto custou por ano de uso?', o: ['R$ 174', 'R$ 36', 'R$ 1.080', 'R$ 30'], c: 3, e: ['Você tirou 6 de 180. É para dividir.', 'Você dividiu por 5. São 6 anos.', 'Você multiplicou. É para dividir.', ''], r: '180 ÷ 6 = 30.' },
  { nv: 1, p: 'O que é a vida útil de um objeto?', o: ['O tempo em que ele ainda serve', 'O tempo de garantia da loja', 'O dia em que foi comprado', 'O tempo em que está na moda'], c: 0, e: ['', 'Muita coisa continua funcionando depois da garantia.', 'A data da compra é só o começo da contagem.', 'Uma coisa fora de moda ainda pode servir bem.'], r: 'Vida útil é o tempo em que o objeto cumpre a sua função.' },
  { nv: 1, p: 'Uma calça nova custa R$ 90. Ajustar a antiga custa R$ 25. Quanto se gasta a menos hoje com o ajuste?', o: ['R$ 75', 'R$ 115', 'R$ 65', 'R$ 25'], c: 2, e: ['Você pegou 1 dezena emprestada e esqueceu de descontar.', 'Você somou. Para comparar, é preciso tirar.', '', 'R$ 25 é o preço do ajuste. Compare com os R$ 90.'], r: '90 − 25 = 65.' },
  { nv: 2, p: 'Uma bicicleta usada custa R$ 200 e precisa de R$ 60 em consertos. Ela deve durar 4 anos. Qual é o custo por ano?', o: ['R$ 50', 'R$ 65', 'R$ 260', 'R$ 15'], c: 1, e: ['Faltou somar os consertos.', '', 'R$ 260 é o total. Falta dividir pelos 4 anos.', 'Você dividiu só os consertos.'], r: '200 + 60 = 260. E 260 ÷ 4 = 65.' },
  { nv: 2, p: 'Uma cadeira nova custa R$ 160 e dura 8 anos. Consertar a antiga custa R$ 45 e dura 3 anos. Qual custa menos por ano?', o: ['O conserto, por R$ 5 a menos', 'A nova, por R$ 5 a menos', 'O conserto, por R$ 115 a menos', 'A nova, só porque dura mais'], c: 0, e: ['', 'A diferença está certa, mas quem ganha é o conserto.', 'R$ 115 é a diferença entre os preços, sem dividir pelos anos.', 'Durar mais ajuda, mas o preço também conta. Divida os dois.'], r: 'Conserto: 45 ÷ 3 = 15. Nova: 160 ÷ 8 = 20. São R$ 5 a menos por ano.' },
  { nv: 2, p: 'Uma escola joga fora 40 cadeiras quebradas por ano. Se consertar 60% delas, quantas ainda vão para o lixo?', o: ['24 cadeiras', '20 cadeiras', '60 cadeiras', '16 cadeiras'], c: 3, e: ['24 são as cadeiras consertadas.', 'Você fez 60 − 40. Calcule 60% de 40.', '60 é a porcentagem. São só 40 cadeiras.', ''], r: '10% de 40 = 4, e 60% = 24. E 40 − 24 = 16.' },
  { nv: 3, p: 'Um ventilador novo custa R$ 240 e dura 6 anos. O conserto do antigo dura 2 anos. Que preço de conserto dá empate no custo por ano?', o: ['R$ 120', 'R$ 80', 'R$ 40', 'R$ 480'], c: 1, e: ['Você dividiu 240 por 2. Ache antes o custo por ano do novo.', '', 'R$ 40 é o custo de 1 ano. O conserto dura 2.', 'Você multiplicou o preço do novo por 2.'], r: '240 ÷ 6 = 40 por ano. Em 2 anos, 2 × 40 = 80.' },
  { nv: 3, p: 'O fone A custa R$ 40 e dura 1 ano. O fone B custa R$ 90 e dura 3 anos. Em 6 anos, quanto gasta a menos quem compra sempre o B?', o: ['R$ 50', 'R$ 10', 'R$ 60', 'R$ 180'], c: 2, e: ['R$ 50 é a diferença entre um fone B e um A.', 'Essa é a diferença em 1 ano. A pergunta fala de 6.', '', 'R$ 180 é o total gasto com o B. Falta comparar com o A.'], r: 'A: 6 × 40 = 240. B: 2 × 90 = 180. E 240 − 180 = 60.' }],
});

/* 6º e 7º ano: apoio ao professor. */
Object.assign(window.APOIO = window.APOIO || {}, {
festa: {
  erros: [['Tira 10 reais quando o problema pede 10%.', 'Peça 10% de R$ 50, de R$ 200 e de R$ 400. O aluno vê que o desconto muda com o preço.'], ['Escolhe tudo o que quer e só soma no fim.', 'Escreva o limite de R$ 360 no quadro e peça o total depois de cada escolha.'], ['Acha que mais gente sempre encarece a parte de cada um.', 'Divida R$ 300 por 20 e por 25. Depois pergunte quais gastos cresceriam com mais convidados.']],
  facil: 'Trabalhe só com 10% e 50% e com totais terminados em zero. Uma tabela com três colunas (item, preço, total até aqui) ajuda a não se perder.',
  mais: 'Peça uma segunda festa com 20% menos dinheiro. O aluno justifica o que cortou primeiro.',
  casa: { t: 'A festa no papel', p: 'Planeje uma festa inventada para 10 pessoas com R$ 200. Invente os preços, guarde 10% e calcule quanto dá por pessoa.' },
  conversa: 'Se a turma tivesse R$ 400 para uma festa, qual seria a primeira decisão?' },
querer: {
  erros: [['Diz que tudo de que gosta é necessário.', 'Pergunte o que acontece no acampamento sem aquele item. A resposta separa falta de vontade.'], ['Trata o que é querer como coisa errada.', 'Mostre que a sobra existe para isso. O combinado é só a ordem: primeiro o preciso.'], ['Esquece o "vai um" ao somar a lista.', 'Peça uma estimativa antes da conta. Se 25 + 18 + 15 der menos de 50, algo saiu do lugar.']],
  facil: 'Entregue os 8 itens em cartões. O aluno separa em dois montes antes de fazer qualquer conta.',
  mais: 'Mude o lugar da viagem: praia, serra ou casa da avó. O aluno refaz a lista e explica o que trocou de monte.',
  casa: { t: 'A mala imaginária', p: 'Escolha um lugar para um passeio imaginário e escreva 4 coisas necessárias e 2 que você só gostaria de levar. Explique uma das escolhas.' },
  conversa: 'O que é necessário na praia e sobra em um dia de frio?' },
pacote: {
  erros: [['Compara o preço de embalagens de tamanhos diferentes.', 'Peça que escreva a quantidade ao lado de cada preço e iguale tudo a 1 litro ou 1 quilo antes de comparar.'], ['Divide a quantidade pelo preço.', 'Leia a pergunta junto: queremos reais por litro, então os reais ficam em cima.'], ['Acha que o pacote maior sempre compensa.', 'Mostre um caso em que o maior perde. Depois conte uma parte que estragou.']],
  facil: 'Use embalagens de 1 litro, 500 ml e 250 ml. Desenhe quantas pequenas cabem na grande antes de falar em divisão.',
  mais: 'Peça que invente três embalagens em que a do meio é a mais vantajosa e troque o problema com um colega.',
  casa: { t: 'Detetive da prateleira', p: 'Anote o preço e o tamanho de duas embalagens do mesmo produto, em um folheto ou inventadas por você. Calcule qual rende mais.' },
  conversa: 'O pacote maior é sempre o mais barato? Como dá para ter certeza?' },
mesada: {
  erros: [['Confunde 20% com R$ 20.', 'Peça 20% de R$ 60 e de R$ 200. O aluno percebe que a mesma porcentagem dá valores diferentes.'], ['Conta o lanche de uma semana só.', 'Desenhe as 4 semanas do mês e escreva o gasto em cada uma antes de somar.'], ['Pensa que o tema só serve para quem tem mesada.', 'Use sempre a Tina como exemplo e fale em "qualquer dinheiro que aparece". Não pergunte quem recebe mesada.']],
  facil: 'Monte uma barra de 10 quadrinhos. Cada quadrinho vale 10% da mesada. O aluno pinta o guardado e conta o que sobrou.',
  mais: 'Peça dois planos para juntar R$ 120: um mais rápido e um mais folgado. Qual a turma conseguiria manter?',
  casa: { t: 'O plano da Tina', p: 'A Tina ganhou R$ 40 em um mês. Faça um plano para ela, com uma parte para guardar e uma para gastar, e mostre as porcentagens.' },
  conversa: 'Por que o dinheiro pequeno some sem a gente perceber?' },
troca: {
  erros: [['Soma em vez de multiplicar: 5 bolinhas e regra 3 viram 8.', 'Faça a troca de verdade com papéis, uma bolinha por vez, e conte as figurinhas.'], ['Inverte a regra quando a pergunta vem ao contrário.', 'Peça que decida antes se a resposta deve ser maior ou menor que o número dado.'], ['Acha que troca justa é trocar um por um.', 'Lembre que a turma combinou um valor. Justo é respeitar a mesma regra para todos.']],
  facil: 'Use uma tabela de duas linhas (bolinhas e figurinhas) e complete de 1 em 1 até chegar ao número pedido.',
  mais: 'Peça uma cadeia com três objetos e duas regras. O aluno descobre quanto o primeiro vale no terceiro.',
  casa: { t: 'Tabela de trocas', p: 'Invente três objetos e o valor de troca entre eles. Escreva duas perguntas para um colega resolver na próxima aula.' },
  conversa: 'Se não existisse dinheiro, como você conseguiria um lanche na escola?' },
promocao: {
  erros: [['Tira a porcentagem como se fosse reais: 25% de desconto vira R$ 25.', 'Compare 25% de R$ 40 com 25% de R$ 120. Peça sempre a frase "por cento de quanto?".'], ['Para no valor do desconto e responde que esse é o preço.', 'Peça uma conferência: o preço final com 25% de desconto pode ser menor que a metade?'], ['Conclui que toda promoção economiza.', 'Volte aos três cadernos. Pergunte quanto a Tina gastaria se não houvesse placa.']],
  facil: 'Comece por 50%, 25% e 10%, com preços que dividem certo. Uma barra partida em 4 ou em 10 pedaços ajuda a ver o desconto.',
  mais: 'Peça que compare "leve 3, pague 2" com 30% de desconto em três unidades. Qual tira mais do preço, e por que a diferença é pequena?',
  casa: { t: 'Promoção no papel', p: 'Invente uma placa de promoção que parece ótima e não compensa para quem precisa de uma unidade só. Mostre a conta no verso.' },
  conversa: 'Uma coisa pela metade do preço é sempre um bom negócio?' },
passeio: {
  erros: [['Divide o ingresso junto com o ônibus, ou conta um ingresso só para a turma.', 'Separe duas colunas no quadro: o que se paga uma vez e o que cada pessoa paga.'], ['Pensa que, com o dobro de pessoas, cada um paga o dobro.', 'Refaça com 10, 20 e 40 pessoas e observe a parte do ônibus. O total do ônibus fica parado.'], ['Quer saber quem não pode pagar.', 'Diga que os nomes não entram na conversa. Trabalhe com uma quantidade e volte para a solução da turma.']],
  facil: 'Tire o ingresso e use só o ônibus, com 10, 20 e 30 pessoas. Quando a divisão estiver firme, traga o ingresso de volta.',
  mais: 'Peça o orçamento com um imprevisto: 5 pessoas desistem na véspera. O aluno propõe uma regra justa para esse caso.',
  casa: { t: 'Um passeio inventado', p: 'Escolha um lugar e invente os preços do transporte e da entrada para 30 pessoas. Calcule a parte de cada uma e uma ideia para baixar o valor.' },
  conversa: 'O que deve acontecer no passeio da turma quando alguém não pode pagar?' },
conserto: {
  erros: [['Compara só os preços e esquece quanto tempo cada opção dura.', 'Peça que escreva "por ano" ao lado de cada resposta. Sem a duração, a comparação fica incompleta.'], ['Multiplica o preço pelos anos.', 'Pergunte se um ano pode custar mais que o objeto inteiro. A resposta mostra que é para dividir.'], ['Conclui que consertar sempre ganha.', 'Use o ventilador da questão 3: o conserto barato durou pouco, e o novo ganhou.']],
  facil: 'Desenhe uma linha do tempo com um quadrinho por ano e reparta o preço entre os quadrinhos, com valores redondos.',
  mais: 'Peça que calcule por quanto tempo um conserto de R$ 60 precisa durar para empatar com um novo de R$ 30 por ano.',
  casa: { t: 'Segunda vida', p: 'Desenhe um objeto quebrado e escreva dois destinos para ele que não sejam o lixo comum. Pode ser um objeto inventado.' },
  conversa: 'O que faz a gente trocar uma coisa que ainda daria para consertar?' },
});

/* 6º e 7º: perguntas da prática e palavras que abrem ao toque. */
(() => {
  const { R, R0 } = window.Fmt, T = (id) => window.TEMAS.find((t) => t.id === id), anos = (n) => n === 1 ? '1 ano' : String(n).replace('.', ',') + ' anos', ml = (n) => n.toLocaleString('pt-BR') + ' ml';
  T('pacote').pratica.passos = [
    { t: 'Quanto custa 1 litro na caixa grande?', ids: ['pg', 'qg'], diz: (v) => [`Ela tem ${ml(v.qg)} e custa ${R(v.pg)}.`, `Cada litro sai por ${R(v.pg / v.qg * 1000)}.`] },
    { t: 'E na caixinha?', ids: ['pp', 'qp'], diz: (v) => [1000 % v.qp ? `Ela tem ${ml(v.qp)} e custa ${R(v.pp)}.` : `Em 1 litro cabem ${1000 / v.qp} caixinhas de ${R(v.pp)}.`, `Cada litro sai por ${R(v.pp / v.qp * 1000)}.`] }];
  T('passeio').pratica.passos = [
    { t: 'Quanto é o ônibus para cada um?', ids: ['b', 'n'], diz: (v) => [`${R0(v.b)} ÷ ${v.n} pessoas.`, `Cada um paga ${R(v.b / v.n)}.`] },
    { t: 'E com o ingresso?', ids: ['i'], diz: (v) => [`${R(v.b / v.n)} de ônibus mais ${R0(v.i)} de ingresso.`, `Cada um paga ${R(v.b / v.n + v.i)}.`] },
    { t: 'Quanto a vaquinha ajuda?', ids: ['q'], diz: (v) => v.q ? [`${R0(v.q)} ÷ ${v.n} pessoas.`, `Cada um paga ${R(v.q / v.n)} a menos.`] : ['Ainda não tem dinheiro na vaquinha.', 'Ninguém paga menos.'] }];
  T('conserto').pratica.passos = [
    { t: 'Quanto custa consertar, por ano?', ids: ['c', 'ac'], diz: (v) => [`${R0(v.c)} ÷ ${anos(v.ac)}.`, `Dá ${R(v.c / v.ac)} por ano.`] },
    { t: 'E comprar uma nova?', ids: ['p', 'an'], diz: (v) => [`${R0(v.p)} ÷ ${anos(v.an)}.`, `Dá ${R(v.p / v.an)} por ano.`] }];
  Object.assign(window.TOQUE = window.TOQUE || {}, {
    festa: { 'por cento': 'De cada 100.' },
    pacote: { 'ml': 'Mililitro. Um litro tem 1.000 ml.', 'compensa': 'Vale a pena.' },
    promocao: { 'economiza': 'Gasta menos.' },
    passeio: { 'vaquinha': 'Quando várias pessoas juntam dinheiro para a mesma coisa.', 'caixa': 'O dinheiro que a turma já juntou.' },
    conserto: { 'compensa': 'Vale a pena.', 'ponto de coleta': 'Um lugar que recebe o lixo que não pode ir para a lixeira comum.' }
  });
})();
