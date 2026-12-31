/* 1º ao 5º ano: o Quinho, joão-de-barro. Frases curtas, três alternativas, contas pequenas. */
{
const { R0 } = window.Fmt;
const n = (q, um, mais) => q + ' ' + (q === 1 ? um : mais);
window.TEMAS.push(
{
  id: 'lanche', n: 18, etapa: 'f15', titulo: 'O lanche da turma', resumo: 'Escolher o que cabe no dinheiro', min: 30,
  bncc: ['EF03MA24', 'EF03MA06'], objetivo: 'Somar preços pequenos e escolher sem passar do limite.',
  conversa: [['quinho', 'Oi! Eu sou o Quinho, um joão-de-barro. Faço casa e adoro lanche.'], ['quinho', 'A turma tem R$ 30 para o piquenique. Vamos ver o que cabe?']],
  teoria: [
    { t: 'Todo preço conta', p: ['Quando a gente escolhe duas coisas, soma os dois preços. Pão de queijo por R$ 12 e suco por R$ 8 dão R$ 20.'], formula: '12 + 8 = 20' },
    { t: 'O dinheiro tem fim', p: ['A turma tem R$ 30. Se já gastou R$ 20, sobram R$ 10. Só dá para escolher coisas de até R$ 10.'], formula: '30 − 20 = 10' }],
  termos: [['Preço', 'Quanto uma coisa custa.'], ['Sobra', 'O dinheiro que fica depois da compra.']],
  exemplo: { t: 'A conta do Quinho', linhas: [['Pão de queijo', 'R$ 12'], ['Suco', 'R$ 8'], ['Copos', 'R$ 4'], ['Total', 'R$ 24']], nota: 'Dos R$ 30, sobram R$ 6.' },
  figura: { t: 'Para onde foram os R$ 30', barras: [['Pão de queijo', 12, 'R$ 12', 'azul'], ['Suco', 8, 'R$ 8', 'azul'], ['Copos', 4, 'R$ 4', 'azul'], ['Sobra', 6, 'R$ 6', 'amarelo']] },
  pratica: {
    tipo: 'cesta', titulo: 'Monte o piquenique', texto: 'Toque no que a turma vai levar. O Quinho faz a conta com você.', limiteGasto: 30, quem: 'quinho', rotulo: 'Total do lanche',
    itens: [['Pão de queijo', 12], ['Suco', 8], ['Bolo de chocolate', 16], ['Água', 5], ['Maçãs', 9], ['Copos', 4], ['Pipoca', 6], ['Balões', 7]],
    diz: (tot) => tot === 0 ? 'A cesta está vazia. O que vai primeiro?' : tot > 30 ? `Opa! Passou R$ ${tot - 30}. O que a gente tira?` : tot === 30 ? 'Gastamos tudinho, sem passar!' : `Ainda temos R$ ${30 - tot}.`,
    lista: 'Um bom piquenique tem algo para comer, algo para beber e copos.',
    desafio: 'Leve algo para comer, algo para beber e os copos, sem passar de R$ 30.', ok: (tot, m) => (m[0] || m[2] || m[4] || m[6]) && (m[1] || m[3]) && m[5] && tot <= 30, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'O pão de queijo custa R$ 12 e o suco, R$ 8. Quanto dá tudo?', o: ['R$ 18', 'R$ 20', 'R$ 22'], c: 1, e: ['Conte de novo: 12, e mais 8.', '', 'Passou um pouquinho. 2 + 8 dá 10.'], r: '12 + 8 = 20.' },
    { p: 'A turma tinha R$ 30 e gastou R$ 24. Quanto sobrou?', o: ['R$ 6', 'R$ 14', 'R$ 54'], c: 0, e: ['', 'Quase! Conte do 24 até o 30.', 'Você somou. Quando gasta, a gente tira.'], r: '30 − 24 = 6.' },
    { p: 'Cada saco de maçãs custa R$ 9. Quanto custam 2 sacos?', o: ['R$ 11', 'R$ 16', 'R$ 18'], c: 2, e: ['Você somou 9 com 2. São dois sacos de 9.', 'Quase! 9 + 9.', ''], r: '9 + 9 = 18.' },
    { p: 'São 10 crianças e 20 pães de queijo. Quantos cada uma ganha?', o: ['1', '2', '10'], c: 1, e: ['Ainda sobram 10 pães. Dá mais um para cada.', '', 'Com 10 para cada, só duas crianças comem.'], r: '20 dividido por 10 é 2.' }],
  decisao: { caso: 'Sobraram R$ 6 depois do piquenique.', p: 'O que a turma faz?', o: [
    { t: 'Guarda para o próximo', bom: 'O próximo piquenique já começa com dinheiro.', olho: 'Alguém precisa anotar e guardar num lugar seguro.' },
    { t: 'Compra pipoca', bom: 'Mais lanche para todo mundo hoje.', olho: 'Depois não sobra nada.' },
    { t: 'Dá para a biblioteca da sala', bom: 'Ajuda a comprar um livro que todos vão ler.', olho: 'R$ 6 é pouco para um livro. Vai precisar juntar mais.' }] },
},
{
  id: 'troco', n: 19, etapa: 'f15', titulo: 'Troco certo', resumo: 'Brincar de caixa com notas e moedas', min: 30,
  bncc: ['EF01MA19', 'EF02MA20', 'EF04MA25'], objetivo: 'Reconhecer notas e moedas e montar o troco.',
  conversa: [['quinho', 'Comprei uma maçã de R$ 7 e paguei com uma nota de R$ 10.'], ['quinho', 'A moça me devolveu dinheiro. Isso é o troco!'], ['quinho', 'Hoje quem cuida do caixa é você.']],
  teoria: [
    { t: 'O que é troco', p: ['Quando a gente paga com mais dinheiro do que precisa, recebe a diferença de volta. Isso é o troco.'], formula: 'troco = o que pagou − o preço' },
    { t: 'Vários jeitos de formar o mesmo valor', p: ['Uma nota de R$ 10 vale o mesmo que duas de R$ 5, ou cinco de R$ 2. O que muda é a quantidade de papel.'] }],
  termos: [['Troco', 'O dinheiro que volta para quem pagou.'], ['Nota', 'Dinheiro de papel. Também se chama cédula.']],
  exemplo: { t: 'O troco do Quinho', linhas: [['Pagou com', 'R$ 10'], ['A maçã custa', 'R$ 7'], ['Troco: 10 − 7', 'R$ 3']], nota: 'Pode ser uma nota de R$ 2 e uma moeda de R$ 1.' },
  figura: { t: 'A nota de R$ 10 se divide em', barras: [['Preço da maçã', 7, 'R$ 7', 'azul'], ['Troco', 3, 'R$ 3', 'amarelo']] },
  pratica: {
    tipo: 'troco', titulo: 'Você é o caixa', texto: 'Toque nas notas e nas moedas para montar o troco. Depois, entregue ao cliente.',
    rodadas: [['uma maçã', 7, 10], ['um suco', 8, 20], ['um caderno', 13, 20], ['uma bola', 31, 50], ['um livro', 26, 50]],
    desafio: 'Atenda os cinco clientes.', limite: 'Dinheiro de brinquedo.',
  },
  questoes: [
    { p: 'Um pão custa R$ 7. O Quinho pagou com R$ 10. Qual é o troco?', o: ['R$ 3', 'R$ 17', 'R$ 4'], c: 0, e: ['', 'Você somou. O troco é o que sobra.', 'Quase! Conte do 7 até o 10.'], r: '10 − 7 = 3.' },
    { p: 'Como formar R$ 7?', o: ['Duas notas de R$ 5', 'Uma nota de R$ 5 e uma de R$ 2', 'Uma nota de R$ 5 e uma moeda de R$ 1'], c: 1, e: ['Isso dá R$ 10.', '', 'Isso dá R$ 6.'], r: '5 + 2 = 7.' },
    { p: 'O caderno custa R$ 13. Você paga com R$ 20. Qual é o troco?', o: ['R$ 13', 'R$ 6', 'R$ 7'], c: 2, e: ['Esse é o preço.', 'Quase! Conte do 13 até o 20.', ''], r: '20 − 13 = 7.' },
    { p: 'Quantas notas de R$ 2 fazem R$ 10?', o: ['5', '2', '10'], c: 0, e: ['', 'Duas notas de R$ 2 fazem R$ 4.', 'Dez notas de R$ 2 fazem R$ 20.'], r: '2 + 2 + 2 + 2 + 2 = 10. São 5 notas.' }],
  decisao: { caso: 'O Quinho comprou um suco. Quando contou o troco, viu que a moça deu R$ 2 a mais.', p: 'O que ele faz?', o: [
    { t: 'Volta e devolve', bom: 'A moça não precisa pagar do bolso dela, e todos confiam nele.', olho: 'Peça para um adulto ir junto, se a loja estiver cheia.' },
    { t: 'Conta para um adulto', bom: 'O adulto ajuda a resolver do jeito certo.', olho: 'Não demore. Quanto antes, mais fácil devolver.' },
    { t: 'Fica com o dinheiro', bom: 'Ele teria R$ 2 a mais.', olho: 'Esse dinheiro não é dele, e vai faltar para alguém.' }] },
},
{
  id: 'esperar', n: 20, etapa: 'f15', titulo: 'Pedir ou esperar', resumo: 'Juntar um pouquinho toda semana', min: 30,
  bncc: ['EF03MA06', 'EF05MA07'], objetivo: 'Entender que guardar aos poucos faz chegar a um valor maior.',
  conversa: [['quinho', 'Eu queria uma pipa de R$ 20. Só tenho R$ 5.'], ['quinho', 'Posso pedir para alguém. Ou posso juntar um pouco por semana.'], ['quinho', 'Quantas semanas será que demora?']],
  teoria: [
    { t: 'Quanto falta?', p: ['A pipa custa R$ 20 e o Quinho tem R$ 5. Faltam R$ 15.'], formula: '20 − 5 = 15' },
    { t: 'Um pouquinho por semana', p: ['Guardando R$ 5 por semana, ele junta 5, 10, 15. Em 3 semanas, a pipa é dele. Esperar é difícil, mas dá certo.'], formula: '5 + 5 + 5 = 15' }],
  termos: [['Guardar', 'Deixar o dinheiro separado para depois.'], ['Meta', 'A coisa que a gente quer alcançar.']],
  exemplo: { t: 'O plano da pipa', linhas: [['Agora', 'R$ 5'], ['Semana 1', 'R$ 10'], ['Semana 2', 'R$ 15'], ['Semana 3', 'R$ 20']], nota: 'Na semana 3, o Quinho compra a pipa.' },
  figura: { t: 'O dinheiro do Quinho crescendo', barras: [['Agora', 5, 'R$ 5', 'cinza'], ['Semana 1', 10, 'R$ 10', 'amarelo'], ['Semana 2', 15, 'R$ 15', 'amarelo'], ['Semana 3', 20, 'R$ 20', 'azul']] },
  pratica: {
    titulo: 'Encha o pote', texto: 'Cada bolinha é R$ 1. Mude quanto guardar por semana e veja quando o pote enche.',
    controles: [
      { id: 'm', rot: 'O que eu quero custa', min: 10, max: 40, step: 5, v: 20, f: R0 },
      { id: 't', rot: 'Já tenho', min: 0, max: 10, step: 1, v: 5, f: R0 },
      { id: 'g', rot: 'Guardo por semana', min: 1, max: 10, step: 1, v: 3, f: R0 }],
    calc(v) {
      const falta = Math.max(0, v.m - v.t), s = Math.ceil(falta / v.g);
      return { nums: [['Falta', R0(falta)], ['Demora', falta ? n(s, 'semana', 'semanas') : 'Já deu!']], graf: { tipo: 'moedas', total: v.m, tem: v.t, porSemana: v.g }, frase: falta ? `Em ${n(s, 'semana', 'semanas')} você chega lá.` : 'Você já tem o dinheiro!' };
    },
    desafio: 'A pipa custa R$ 20 e o Quinho tem R$ 5. Quanto ele guarda por semana para comprar em 3 semanas?',
    ok: (v) => v.m === 20 && v.t === 5 && v.g === 5, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'O carrinho custa R$ 20. Você guarda R$ 5 por semana. Quantas semanas demora?', o: ['4', '5', '15'], c: 0, e: ['', 'Em 5 semanas você teria R$ 25.', 'Conte de 5 em 5 até chegar no 20.'], r: '5, 10, 15, 20. São 4 semanas.' },
    { p: 'Você tem R$ 6 e quer um livro de R$ 15. Quanto falta?', o: ['R$ 21', 'R$ 9', 'R$ 6'], c: 1, e: ['Você somou. Para saber o que falta, a gente tira.', '', 'R$ 6 é o que você já tem.'], r: '15 − 6 = 9.' },
    { p: 'Guardando R$ 2 por semana, quanto você tem em 5 semanas?', o: ['R$ 7', 'R$ 25', 'R$ 10'], c: 2, e: ['Você somou 2 com 5. É 2 em cada semana.', 'Conte de 2 em 2, cinco vezes.', ''], r: '2 + 2 + 2 + 2 + 2 = 10.' },
    { p: 'O Quinho tinha R$ 12 guardados e gastou R$ 4 em figurinhas. Quanto ficou?', o: ['R$ 8', 'R$ 16', 'R$ 6'], c: 0, e: ['', 'Quando gasta, o dinheiro diminui.', 'Quase! Conte 4 para trás a partir do 12.'], r: '12 − 4 = 8.' }],
  decisao: { caso: 'O Quinho já juntou R$ 15 para a pipa de R$ 20. Hoje viu um pião por R$ 10.', p: 'O que ele faz?', o: [
    { t: 'Compra o pião agora', bom: 'Vai brincar hoje mesmo.', olho: 'Sobram R$ 5. A pipa volta para o começo.' },
    { t: 'Espera mais uma semana', bom: 'Faltam só R$ 5 para a pipa.', olho: 'O pião pode não estar mais lá. Tudo bem?' },
    { t: 'Pede o pião emprestado', bom: 'Brinca sem gastar nada.', olho: 'Cuide bem dele e devolva no dia combinado.' }] },
},
{
  id: 'trabalho', n: 21, etapa: 'f15', titulo: 'De onde vem o dinheiro', resumo: 'O pão do Quinho e as pessoas que trabalham', min: 30,
  bncc: ['EF02HI10', 'EF04MA25'], objetivo: 'Relacionar trabalho, custo e dinheiro, com respeito por todas as profissões.',
  conversa: [['quinho', 'O dinheiro não nasce no caixa eletrônico!'], ['quinho', 'Quase sempre ele vem do trabalho, de hoje ou de antes. Hoje eu sou padeiro.'], ['quinho', 'Vendi pão, comprei farinha… e quanto sobrou?']],
  teoria: [
    { t: 'Muita gente trabalha por um pão', p: ['O agricultor planta o trigo. O motorista leva a farinha. O padeiro acorda cedo e assa. Quem compra o pão paga um pouquinho do trabalho de todos.'] },
    { t: 'Nem tudo o que entra sobra', p: ['O Quinho vendeu R$ 40 em pães. Mas gastou R$ 30 em farinha e gás. Sobraram R$ 10 para ele.'], formula: '40 − 30 = 10' }],
  termos: [['Trabalho', 'O que as pessoas fazem para ajudar os outros e ganhar a vida.'], ['Custo', 'O que se gasta para fazer alguma coisa.']],
  exemplo: { t: 'O dia do padeiro', linhas: [['20 pães a R$ 2', 'R$ 40'], ['Farinha e gás', 'R$ 30'], ['Sobrou: 40 − 30', 'R$ 10']], nota: 'É com essa sobra que ele paga as contas de casa.' },
  figura: { t: 'Os R$ 40 da padaria', barras: [['Farinha e gás', 30, 'R$ 30', 'cinza'], ['Sobrou', 10, 'R$ 10', 'azul']] },
  pratica: {
    titulo: 'A padaria do Quinho', texto: 'Mude o preço, os pães vendidos e o gasto. Veja se sobra dinheiro.',
    controles: [
      { id: 'q', rot: 'Pães vendidos', min: 0, max: 50, step: 5, v: 20, f: (x) => x + ' pães' },
      { id: 'p', rot: 'Preço de cada pão', min: 1, max: 5, step: 1, v: 2, f: R0 },
      { id: 'g', rot: 'Farinha e gás', min: 10, max: 60, step: 5, v: 30, f: R0 }],
    calc(v) {
      const e = v.q * v.p, s = e - v.g;
      return { nums: [['Entrou', R0(e)], ['Gastou', R0(v.g)], [s < 0 ? 'Faltou' : 'Sobrou', R0(Math.abs(s)), '', s < 0 ? 'ruim' : '']], graf: { tipo: 'barras', itens: [['Entrou', e, R0(e), 'azul'], ['Gastou', v.g, R0(v.g), s < 0 ? 'ruim' : 'cinza']] }, frase: s > 0 ? 'Deu certo! Sobrou para o Quinho.' : s === 0 ? 'Empatou. Trabalhou o dia todo e não sobrou nada.' : 'Faltou dinheiro. O que dá para mudar?' };
    },
    desafio: 'O pão custa R$ 2 e o gasto é de R$ 30. Quantos pães o Quinho precisa vender para sobrar R$ 20?',
    ok: (v) => v.p === 2 && v.g === 30 && v.q === 25, limite: 'Uma padaria de verdade tem outros gastos, como luz e aluguel.',
  },
  questoes: [
    { p: 'O Quinho vendeu 10 pães por R$ 2 cada um. Quanto entrou?', o: ['R$ 12', 'R$ 20', 'R$ 10'], c: 1, e: ['Você somou 10 com 2. São 10 pães de R$ 2.', '', 'Seria isso se cada pão custasse R$ 1.'], r: '10 × 2 = 20.' },
    { p: 'Entraram R$ 50 e ele gastou R$ 30. Quanto sobrou?', o: ['R$ 80', 'R$ 30', 'R$ 20'], c: 2, e: ['Você somou. O gasto diminui o dinheiro.', 'R$ 30 é o que ele gastou.', ''], r: '50 − 30 = 20.' },
    { p: 'Quem trabalha para o pão chegar à mesa?', o: ['O agricultor, o motorista e o padeiro', 'Só o padeiro', 'Ninguém, o pão já vem pronto'], c: 0, e: ['', 'O padeiro precisa da farinha. Quem plantou o trigo?', 'Alguém plantou, levou e assou.'], r: 'Várias pessoas trabalham, uma depois da outra.' },
    { p: '5 pães custam R$ 10. Quanto custa cada um?', o: ['R$ 5', 'R$ 2', 'R$ 15'], c: 1, e: ['5 é o número de pães.', '', 'Você somou. É para dividir.'], r: '10 dividido por 5 é 2.' }],
  decisao: { caso: 'No fim do dia sobraram 6 pães na padaria do Quinho.', p: 'O que ele faz com os pães?', o: [
    { t: 'Vende mais barato', bom: 'Entra um pouco de dinheiro e nada vai para o lixo.', olho: 'Se fizer todo dia, as pessoas podem esperar o fim da tarde para comprar.' },
    { t: 'Doa para quem precisa', bom: 'Alguém janta pão fresquinho.', olho: 'Não entra dinheiro. Amanhã ele pode assar menos.' },
    { t: 'Faz torradas para vender amanhã', bom: 'Transforma o que sobrou em outra coisa.', olho: 'Dá mais trabalho e gasta mais gás.' }] },
});
}

/* 1º ao 5º ano, temas novos: conhecendo o dinheiro, três potes e a lista do mercado. */
{
const { R0 } = window.Fmt;
const pecas = (q, um, mais) => q + ' ' + (q === 1 ? um : mais);
window.TEMAS.push(
{
  id: 'notas', n: 34, etapa: 'f15', titulo: 'Conhecendo o dinheiro', resumo: 'Ler, comparar e trocar notas e moedas', min: 30,
  bncc: ['EF01MA19', 'EF02MA20', 'EF03MA24'], objetivo: 'Reconhecer as notas e moedas do real, comparar valores e trocar uma nota por outras de mesmo valor.',
  conversa: [['quinho', 'Esvaziei o caixa da feira na mesa. Quanta nota e quanta moeda!'], ['quinho', 'Eu tenho cinco moedas. A Tina tem uma nota só.'], ['quinho', 'Será que eu tenho mais dinheiro que ela?']],
  teoria: [
    { t: 'As notas e as moedas de hoje', p: ['As notas de hoje são de R$ 2, R$ 5, R$ 10, R$ 20, R$ 50, R$ 100 e R$ 200. Cada uma tem uma cor e um bicho. A tartaruga-marinha está na de R$ 2.', 'As moedas mais comuns são de 5, 10, 25 e 50 centavos e a de R$ 1. A nota de R$ 1 e a moeda de 1 centavo são antigas e quase não aparecem mais.'] },
    { t: 'O número diz quanto vale', p: ['Cinco moedas de R$ 1 valem o mesmo que uma nota de R$ 5. Para saber quem tem mais, some os valores.'], formula: '1 + 1 + 1 + 1 + 1 = 5' },
    { t: 'Trocar e continuar igual', p: ['Uma nota de R$ 20 pode virar duas de R$ 10. Também pode virar quatro de R$ 5. O valor é o mesmo.'], formula: '10 + 10 = 20' }],
  termos: [['Valor', 'Quanto a nota ou a moeda vale. É o número escrito nela.'], ['Centavo', 'Um pedacinho do real. 100 centavos formam R$ 1.'], ['Trocar dinheiro', 'Dar uma nota e receber outras que somam o mesmo valor.']],
  exemplo: { t: 'O Quinho troca R$ 50', linhas: [['Duas notas de R$ 20', 'R$ 40'], ['Uma nota de R$ 10', 'R$ 10'], ['Total', 'R$ 50']], nota: 'Uma nota virou três. O valor ficou igual.' },
  figura: { t: 'Quantas peças formam R$ 10', barras: [['Moedas de R$ 1', 10, '10 moedas', 'amarelo'], ['Notas de R$ 2', 5, '5 notas', 'azul'], ['Notas de R$ 5', 2, '2 notas', 'azul'], ['Nota de R$ 10', 1, '1 nota', 'azul']] },
  pratica: {
    titulo: 'Troque a nota de R$ 20', texto: 'Escolha quantas peças de cada valor. A soma precisa dar R$ 20.',
    controles: [
      { id: 'a', rot: 'Notas de R$ 10', min: 0, max: 3, step: 1, v: 1, f: (x) => pecas(x, 'nota', 'notas') },
      { id: 'b', rot: 'Notas de R$ 5', min: 0, max: 5, step: 1, v: 0, f: (x) => pecas(x, 'nota', 'notas') },
      { id: 'c', rot: 'Notas de R$ 2', min: 0, max: 10, step: 1, v: 0, f: (x) => pecas(x, 'nota', 'notas') },
      { id: 'd', rot: 'Moedas de R$ 1', min: 0, max: 10, step: 1, v: 0, f: (x) => pecas(x, 'moeda', 'moedas') }],
    calc(v) {
      const s = v.a * 10 + v.b * 5 + v.c * 2 + v.d, q = v.a + v.b + v.c + v.d, falta = 20 - s;
      return { nums: [['Sua soma', R0(s), '', falta < 0 ? 'ruim' : ''], [falta < 0 ? 'Passou' : 'Falta', R0(Math.abs(falta)), '', falta < 0 ? 'ruim' : ''], ['Na mão', pecas(q, 'peça', 'peças')]],
        graf: { tipo: 'barras', itens: [['Nota para trocar', 20, 'R$ 20', 'cinza'], ['Sua soma', s, R0(s), falta < 0 ? 'ruim' : falta === 0 ? 'azul' : 'amarelo']] },
        frase: falta === 0 ? 'Troca certa! Deu R$ 20.' : falta > 0 ? `Ainda ${falta === 1 ? 'falta' : 'faltam'} R$ ${falta}.` : `Passou R$ ${-falta}. Tire uma peça.` };
    },
    desafio: 'Forme R$ 20 usando pelo menos uma nota de R$ 10, uma de R$ 5, uma de R$ 2 e uma moeda de R$ 1.',
    ok: (v) => v.a >= 1 && v.b >= 1 && v.c >= 1 && v.d >= 1 && v.a * 10 + v.b * 5 + v.c * 2 + v.d === 20, limite: 'Dinheiro de brinquedo.',
  },
  questoes: [
    { p: 'Qual destas notas vale mais?', o: ['R$ 20', 'R$ 5', 'R$ 50'], c: 2, e: ['R$ 20 vale menos que R$ 50. Compare 2 dezenas com 5 dezenas.', 'O 5 sozinho vale cinco. Com o zero ao lado, vira cinquenta.', ''], r: '50 é maior que 20 e que 5.' },
    { p: 'Quantas moedas de R$ 1 valem uma nota de R$ 5?', o: ['1', '5', '6'], c: 1, e: ['Uma moeda de R$ 1 vale só R$ 1.', '', 'Passou um. Seis moedas dão R$ 6.'], r: '1 + 1 + 1 + 1 + 1 = 5.' },
    { p: 'O Quinho tem duas notas de R$ 10. A Tina tem uma de R$ 50. Quem tem mais dinheiro?', o: ['A Tina', 'O Quinho', 'Os dois têm igual'], c: 0, e: ['', 'Ele tem mais notas, mas elas somam R$ 20.', 'Some as notas dele: 10 + 10. Agora compare com 50.'], r: '10 + 10 = 20. E 50 é maior que 20.' },
    { p: 'Duas moedas de 50 centavos valem quanto?', o: ['R$ 100', '50 centavos', 'R$ 1'], c: 2, e: ['São 100 centavos. Quantos reais isso forma?', 'Isso é o valor de uma moeda só.', ''], r: '50 + 50 = 100 centavos, que é R$ 1.' }],
  decisao: { caso: 'O Quinho tem uma nota de R$ 5. Um amigo quer trocar por seis moedas de 50 centavos.', p: 'O que o Quinho faz?', o: [
    { t: 'Conta as moedas antes', bom: 'Ele descobre que as seis somam R$ 3.', olho: 'Se não der o mesmo valor, precisa dizer isso com gentileza.' },
    { t: 'Troca logo, seis é mais que um', bom: 'Agrada o amigo na hora.', olho: 'Ele entrega R$ 5 e recebe R$ 3. Fica com R$ 2 a menos.' },
    { t: 'Chama um adulto para ajudar', bom: 'Os dois aprendem a conferir juntos.', olho: 'O amigo pode ter errado sem querer. Explique o que você quer conferir.' }] },
},
{
  id: 'potes', n: 35, etapa: 'f15', titulo: 'Três potes', resumo: 'Gastar, guardar e dividir', min: 30,
  bncc: ['EF03MA06', 'EF05MA07'], objetivo: 'Repartir uma quantia em partes, conferir a soma e dar um motivo para cada parte.',
  conversa: [['quinho', 'Fiz casinhas de barro e ganhei R$ 20. Já quero gastar tudo!'], ['quinho', 'A Tina me mostrou três potes: gastar, guardar e dividir.'], ['quinho', 'Quanto eu coloco em cada um?']],
  teoria: [
    { t: 'Um pote para cada coisa', p: ['Gastar é para agora. Guardar é para um plano. Dividir é para ajudar alguém ou a turma.', 'Também dá para dividir sem dinheiro. Vale emprestar um livro ou ajudar um colega.'] },
    { t: 'As partes podem ser diferentes', p: ['R$ 12 em três partes iguais dão R$ 4 em cada pote. Se quiser, coloque mais em um e menos em outro. No fim, a soma precisa dar R$ 12.'], formula: '4 + 4 + 4 = 12' }],
  termos: [['Repartir', 'Separar uma quantia em partes.'], ['Plano', 'O que a gente quer fazer com o dinheiro guardado.'], ['Doar', 'Dar alguma coisa sem pedir nada de volta.']],
  exemplo: { t: 'Os potes do Quinho', linhas: [['Gastar', 'R$ 10'], ['Guardar', 'R$ 6'], ['Dividir', 'R$ 4'], ['Total', 'R$ 20']], nota: 'Ele somou os três potes. Os R$ 20 estão todos lá.' },
  figura: { t: 'Para onde foram os R$ 20', barras: [['Gastar', 10, 'R$ 10', 'azul'], ['Guardar', 6, 'R$ 6', 'amarelo'], ['Dividir', 4, 'R$ 4', 'cinza']] },
  pratica: {
    titulo: 'Encha os três potes', texto: 'O Quinho tem R$ 20. Escolha quanto vai para cada pote.',
    controles: [
      { id: 'g', rot: 'Gastar', min: 0, max: 20, step: 1, v: 12, f: R0 },
      { id: 'p', rot: 'Guardar', min: 0, max: 20, step: 1, v: 4, f: R0 },
      { id: 'd', rot: 'Dividir', min: 0, max: 20, step: 1, v: 0, f: R0 }],
    calc(v) {
      const s = v.g + v.p + v.d, falta = 20 - s;
      return { nums: [['Nos potes', R0(s), '', falta < 0 ? 'ruim' : ''], [falta < 0 ? 'Passou' : 'Fora dos potes', R0(Math.abs(falta)), '', falta < 0 ? 'ruim' : '']],
        graf: { tipo: 'barras', itens: [['Gastar', v.g, R0(v.g), 'azul'], ['Guardar', v.p, R0(v.p), 'amarelo'], ['Dividir', v.d, R0(v.d), 'cinza']] },
        frase: falta === 0 ? 'A soma deu certo: R$ 20.' : falta > 0 ? `Ainda ${falta === 1 ? 'falta' : 'faltam'} R$ ${falta} para guardar em algum pote.` : `O Quinho só tem R$ 20. Tire R$ ${-falta}.` };
    },
    desafio: 'Reparta os R$ 20. Coloque R$ 5 em dividir. Em guardar, coloque o dobro do que está em gastar.',
    ok: (v) => v.g + v.p + v.d === 20 && v.d === 5 && v.p === 2 * v.g, limite: 'Valores inventados. Cada pessoa escolhe as suas partes.',
  },
  questoes: [
    { p: 'O Quinho repartiu R$ 15 em três potes iguais. Quanto ficou em cada um?', o: ['R$ 12', 'R$ 5', 'R$ 3'], c: 1, e: ['Você tirou 3 do 15. Aqui é para repartir em 3 partes.', '', '3 é o número de potes.'], r: '5 + 5 + 5 = 15.' },
    { p: 'De R$ 20, R$ 10 vão para gastar e R$ 6 para guardar. Quanto sobra para dividir?', o: ['R$ 4', 'R$ 16', 'R$ 14'], c: 0, e: ['', 'R$ 16 é o que já está nos dois potes.', 'Você só tirou o pote de guardar. Tire o de gastar também.'], r: '10 + 6 = 16. E 20 − 16 = 4.' },
    { p: 'Um pote tem R$ 3, outro tem R$ 5 e o último tem R$ 2. Quanto há ao todo?', o: ['R$ 3', 'R$ 8', 'R$ 10'], c: 2, e: ['São 3 potes. Agora some o que há dentro deles.', 'Faltou somar o último pote.', ''], r: '3 + 5 + 2 = 10.' },
    { p: 'O Quinho quer comprar uma bola no mês que vem. Qual pote ajuda nesse plano?', o: ['Gastar', 'Guardar', 'Dividir'], c: 1, e: ['Esse pote é para agora. A bola é para o mês que vem.', '', 'Esse pote é para ajudar alguém.'], r: 'Guardar é o pote dos planos.' }],
  decisao: { caso: 'O pote de dividir do Quinho já tem R$ 8.', p: 'O que ele faz com esse dinheiro?', o: [
    { t: 'Compra giz para o recreio', bom: 'A turma toda desenha no pátio.', olho: 'O giz acaba. Combinem de usar com cuidado.' },
    { t: 'Ajuda o abrigo de animais', bom: 'Os bichos ganham um pouco de ração.', olho: 'Pergunte antes o que o abrigo precisa.' },
    { t: 'Espera juntar mais', bom: 'Com mais dinheiro, dá para ajudar mais.', olho: 'Marque um dia para doar. Senão, o pote pode ficar esquecido.' }] },
},
{
  id: 'mercado', n: 36, etapa: 'f15', titulo: 'A lista do mercado', resumo: 'Olhar em casa, fazer a lista e somar os preços', min: 30,
  bncc: ['EF03MA24', 'EF04MA25'], objetivo: 'Planejar uma compra a partir do que falta, somando e comparando preços.',
  conversa: [['quinho', 'Vou ao mercado com a Tina. Queria levar tudo!'], ['quinho', 'Ela pediu para eu olhar o armário primeiro. Já temos arroz e ovos.'], ['quinho', 'Agora vamos fazer a lista. Temos R$ 30.']],
  teoria: [
    { t: 'Olhe em casa primeiro', p: ['Veja o armário e a geladeira antes de sair. O que já tem fica fora da lista. Assim, menos comida estraga.'] },
    { t: 'Some antes do caixa', p: ['Feijão por R$ 8, leite por R$ 6, banana por R$ 5 e sabonete por R$ 3. Tudo dá R$ 22. De R$ 30, sobram R$ 8.'], formula: '8 + 6 + 5 + 3 = 22' },
    { t: 'Compare os preços', p: ['Um sabonete custa R$ 3. O pacote com dois custa R$ 5. Dois separados dariam R$ 6. O pacote ajuda se a casa vai usar os dois.'], formula: '3 + 3 = 6' }],
  termos: [['Lista', 'O que falta em casa, escrito antes de sair.'], ['Etiqueta', 'O papel que mostra o preço na prateleira.'], ['Comparar', 'Olhar duas coisas para ver qual serve melhor.']],
  exemplo: { t: 'A lista do Quinho', linhas: [['Feijão', 'R$ 8'], ['Leite', 'R$ 6'], ['Banana', 'R$ 5'], ['Sabonete', 'R$ 3'], ['Total', 'R$ 22']], nota: 'Dos R$ 30, sobram R$ 8.' },
  figura: { t: 'Para onde vão os R$ 30', barras: [['Feijão', 8, 'R$ 8', 'azul'], ['Leite', 6, 'R$ 6', 'azul'], ['Banana', 5, 'R$ 5', 'azul'], ['Sabonete', 3, 'R$ 3', 'azul'], ['Sobra', 8, 'R$ 8', 'amarelo']] },
  pratica: {
    tipo: 'cesta', titulo: 'Encha o carrinho', texto: 'Toque no que vai para o carrinho. O Quinho confere a lista e soma os preços.', limiteGasto: 30, quem: 'quinho', rotulo: 'Total da compra',
    itens: [['Arroz', 12], ['Feijão', 8, true], ['Suco', 9], ['Leite', 6, true], ['Ovos', 11], ['Banana', 5, true], ['Bolacha', 7], ['Sabonete', 3, true]],
    diz: (tot, m, falta) => tot === 0 ? 'O carrinho está vazio. O que falta em casa?' : m[0] || m[4] ? `${m[0] && m[4] ? 'Arroz e ovos já temos' : m[0] ? 'Arroz já temos' : 'Ovos já temos'} em casa. Vamos tirar?` : tot > 30 ? `Opa! Passou R$ ${tot - 30}. O que a gente tira?` : falta ? `Ainda ${falta === 1 ? 'falta 1 item' : 'faltam ' + falta + ' itens'} da lista.` : tot === 22 ? 'A lista está completa. Sobram R$ 8!' : `Lista completa, com um extra. ${30 - tot === 1 ? 'Sobra' : 'Sobram'} R$ ${30 - tot}.`,
    lista: 'Falta em casa: feijão, leite, banana e sabonete. Já tem: arroz e ovos.',
    desafio: 'Leve tudo o que falta e mais uma coisa que o Quinho quer. Deixe na loja o que já tem em casa. O limite é R$ 30.',
    ok: (tot, m) => [1, 3, 5, 7].every((k) => m[k]) && !m[0] && !m[4] && tot > 22 && tot <= 30, limite: 'Preços inventados.',
  },
  questoes: [
    { p: 'A receita leva ovos, arroz e leite. Em casa já tem ovos e arroz. O que entra na lista?', o: ['Só o leite', 'Leite, ovos e arroz', 'Só ovos e arroz'], c: 0, e: ['', 'Ovos e arroz já estão em casa.', 'Esses são os que já tem. A lista é do que falta.'], r: 'A lista mostra o que falta. Falta o leite.' },
    { p: 'Uma caixa de leite custa R$ 6. Quanto custam 2 caixas?', o: ['R$ 8', 'R$ 6', 'R$ 12'], c: 2, e: ['Você somou 6 com 2. São duas caixas de R$ 6.', 'Esse é o preço de uma caixa só.', ''], r: '6 + 6 = 12.' },
    { p: 'O Quinho tem R$ 30 e a lista deu R$ 22. Dá para levar uma bolacha de R$ 7?', o: ['Não dá, falta R$ 1', 'Dá, e sobra R$ 1', 'Dá, e sobram R$ 8'], c: 1, e: ['Compare de novo: sobram R$ 8, e a bolacha custa R$ 7.', '', 'R$ 8 é a sobra antes da bolacha.'], r: '30 − 22 = 8. E 8 − 7 = 1.' },
    { p: 'A banana custa R$ 5 e o feijão, R$ 8. A Tina paga com R$ 20. Qual é o troco?', o: ['R$ 7', 'R$ 13', 'R$ 15'], c: 0, e: ['', 'R$ 13 é o total da compra.', 'Você só tirou a banana. Tire o feijão também.'], r: '5 + 8 = 13. E 20 − 13 = 7.' }],
  decisao: { caso: 'A lista está completa e sobram R$ 8. A Tina viu um suco de R$ 9.', p: 'O que os dois fazem?', o: [
    { t: 'Deixam o suco para outro dia', bom: 'A lista fica completa e ainda sobram R$ 8.', olho: 'A Tina pode ficar chateada. Combinem quando comprar.' },
    { t: 'Tiram a banana da lista', bom: 'O suco cabe, e ainda sobram R$ 4.', olho: 'Vai faltar fruta em casa.' },
    { t: 'Procuram um suco menor', bom: 'Talvez exista um que caiba nos R$ 8.', olho: 'Compare o tamanho. A caixa pequena pode render menos.' }] },
});
}

/* Banco de treino do 1º ao 5º ano: 7 temas, 8 questões cada, 3 alternativas. Preços inventados. */
Object.assign(window.BANCO = window.BANCO || {}, {
  lanche: [
    { nv: 1, p: 'A pipoca custa R$ 6 e a água, R$ 5. Quanto dá tudo?', o: ['R$ 1', 'R$ 11', 'R$ 65'], c: 1, e: ['Você tirou. Para saber o total, a gente soma.', '', 'Você só encostou o 6 no 5. É preciso somar.'], r: '6 + 5 = 11.' },
    { nv: 1, p: 'A turma tem R$ 10. Qual lanche ela consegue comprar?', o: ['Maçãs por R$ 9', 'Pão de queijo por R$ 12', 'Bolo por R$ 16'], c: 0, e: ['', '12 é mais que 10. Faltam R$ 2.', '16 é mais que 10. Faltam R$ 6.'], r: '9 é menor que 10. Ainda sobra R$ 1.' },
    { nv: 1, p: 'A turma tinha R$ 20 e comprou maçãs por R$ 9. Quanto sobrou?', o: ['R$ 29', 'R$ 12', 'R$ 11'], c: 2, e: ['Você somou. Quando gasta, o dinheiro diminui.', 'Você contou o 20 como primeiro passo. Comece no 19.', ''], r: '20 − 9 = 11.' },
    { nv: 2, p: 'Cada suco custa R$ 8. Os copos custam R$ 4. Quanto dão 2 sucos e os copos?', o: ['R$ 12', 'R$ 20', 'R$ 14'], c: 1, e: ['Você contou um suco só. São dois.', '', 'Você somou 8, 2 e 4. O 2 é o número de sucos.'], r: '8 + 8 = 16. E 16 + 4 = 20.' },
    { nv: 2, p: 'A turma tem R$ 30. Já escolheu bolo de R$ 16 e água de R$ 5. Quanto ainda pode gastar?', o: ['R$ 21', 'R$ 14', 'R$ 9'], c: 2, e: ['R$ 21 é o que ela já escolheu gastar.', 'Você esqueceu a água.', ''], r: '16 + 5 = 21. E 30 − 21 = 9.' },
    { nv: 2, p: 'Quatro amigos repartiram por igual um lanche de R$ 24. Quanto cada um pagou?', o: ['R$ 6', 'R$ 20', 'R$ 8'], c: 0, e: ['', 'Você tirou 4 do 24. Aqui é para repartir em 4 partes.', 'R$ 8 seria a conta para 3 amigos. São 4.'], r: '6 + 6 + 6 + 6 = 24.' },
    { nv: 3, p: 'A turma tem R$ 30 e escolheu bolo de R$ 16, suco de R$ 8 e maçãs de R$ 9. Passou! Qual troca resolve?', o: ['Maçãs por balões de R$ 7', 'Suco por água de R$ 5', 'Bolo por outro de R$ 14'], c: 1, e: ['Fica 16 + 8 + 7 = 31. Ainda passa R$ 1.', '', 'Fica 14 + 8 + 9 = 31. Ainda passa R$ 1.'], r: '16 + 5 + 9 = 30. Cabe certinho.' },
    { nv: 3, p: 'Um pacote de pão de queijo serve 5 crianças e custa R$ 12. São 10 crianças e R$ 30. Quanto sobra?', o: ['R$ 24', 'R$ 18', 'R$ 6'], c: 2, e: ['R$ 24 é o que a turma gasta.', 'Você comprou um pacote só. Ele serve 5 crianças.', ''], r: 'São 2 pacotes: 12 + 12 = 24. E 30 − 24 = 6.' }],
  troco: [
    { nv: 1, p: 'O suco custa R$ 8. A Tina pagou com R$ 10. Qual é o troco?', o: ['R$ 2', 'R$ 18', 'R$ 8'], c: 0, e: ['', 'Você somou. O troco é a diferença.', 'R$ 8 é o preço do suco.'], r: '10 − 8 = 2.' },
    { nv: 1, p: 'Quantas notas de R$ 5 fazem R$ 20?', o: ['5', '15', '4'], c: 2, e: ['5 é o valor da nota. Cinco notas dão R$ 25.', 'Você tirou 5 do 20. Conte de 5 em 5 até 20.', ''], r: '5, 10, 15, 20. São 4 notas.' },
    { nv: 1, p: 'Uma nota de R$ 10, uma de R$ 5 e uma moeda de R$ 1. Quanto dá?', o: ['R$ 3', 'R$ 16', 'R$ 15'], c: 1, e: ['Você contou as peças. Some os valores.', '', 'Faltou a moeda de R$ 1.'], r: '10 + 5 + 1 = 16.' },
    { nv: 2, p: 'O Quinho comprou um pão de R$ 4 e uma maçã de R$ 7. Pagou com R$ 20. Qual é o troco?', o: ['R$ 9', 'R$ 11', 'R$ 13'], c: 0, e: ['', 'R$ 11 é o total da compra.', 'Você esqueceu o pão.'], r: '4 + 7 = 11. E 20 − 11 = 9.' },
    { nv: 2, p: 'O troco é de R$ 8. Qual jeito está certo?', o: ['Uma nota de R$ 5 e uma de R$ 2', 'Quatro notas de R$ 2', 'Uma nota de R$ 5 e duas de R$ 2'], c: 1, e: ['Isso dá R$ 7. Falta R$ 1.', '', 'Isso dá R$ 9. Passa R$ 1.'], r: '2 + 2 + 2 + 2 = 8.' },
    { nv: 2, p: 'Um boné custa R$ 15. A Tina recebeu R$ 5 de troco. Com quanto ela pagou?', o: ['R$ 10', 'R$ 15', 'R$ 20'], c: 2, e: ['Você tirou o troco do preço. Aqui é para juntar os dois.', 'Se pagasse R$ 15, não teria troco.', ''], r: '15 + 5 = 20.' },
    { nv: 3, p: 'O livro custa R$ 26. O Quinho pagou com R$ 50. Qual troco está certo e usa menos notas?', o: ['20, 2 e 2', '10, 10, 2 e 2', '20 e 5'], c: 0, e: ['', 'O valor está certo, mas são 4 notas. Dá para usar 3.', 'São só 2 notas, mas elas somam R$ 25. Passa R$ 1.'], r: '50 − 26 = 24. E 20 + 2 + 2 = 24, com 3 notas.' },
    { nv: 3, p: 'O jogo custa R$ 12. O Quinho entregou uma nota de R$ 20 e uma de R$ 2. Qual é o troco?', o: ['R$ 8', 'R$ 10', 'R$ 12'], c: 1, e: ['Você esqueceu a nota de R$ 2 que ele também entregou.', '', 'R$ 12 é o preço do jogo.'], r: '20 + 2 = 22. E 22 − 12 = 10. O troco pode ser uma nota só.' }],
  esperar: [
    { nv: 1, p: 'O livro custa R$ 18. A Tina já tem R$ 10. Quanto falta?', o: ['R$ 28', 'R$ 8', 'R$ 10'], c: 1, e: ['Você somou. O que falta é a diferença.', '', 'R$ 10 é o que ela já tem.'], r: '18 − 10 = 8.' },
    { nv: 1, p: 'O Quinho guarda R$ 3 por semana. Quanto ele junta em 4 semanas?', o: ['R$ 12', 'R$ 7', 'R$ 9'], c: 0, e: ['', 'Você somou 3 com 4. São R$ 3 em cada semana.', 'R$ 9 é o que ele junta em 3 semanas.'], r: '3 + 3 + 3 + 3 = 12.' },
    { nv: 1, p: 'O pote tinha R$ 8. O Quinho guardou mais R$ 5. Quanto tem agora?', o: ['R$ 3', 'R$ 12', 'R$ 13'], c: 2, e: ['Você tirou. Quem guarda mais coloca dinheiro no pote.', 'Você contou o 8 como primeiro passo. Comece no 9.', ''], r: '8 + 5 = 13.' },
    { nv: 2, p: 'A bola custa R$ 24. A Tina tem R$ 4 e guarda R$ 5 por semana. Quantas semanas demora?', o: ['4', '5', '20'], c: 0, e: ['', 'Você esqueceu os R$ 4 que ela já tem.', '20 é quanto falta, em reais.'], r: '24 − 4 = 20. E 5 + 5 + 5 + 5 = 20. São 4 semanas.' },
    { nv: 2, p: 'Faltam R$ 12 para o jogo. O Quinho quer comprar daqui a 3 semanas. Quanto guarda por semana?', o: ['R$ 9', 'R$ 3', 'R$ 4'], c: 2, e: ['Você tirou 3 do 12. Aqui é para repartir em 3 semanas.', '3 é o número de semanas. Com R$ 3, ele junta só R$ 9.', ''], r: '4 + 4 + 4 = 12.' },
    { nv: 2, p: 'A Tina guardou R$ 5 por semana durante 4 semanas. Depois gastou R$ 6. Quanto ficou?', o: ['R$ 20', 'R$ 14', 'R$ 26'], c: 1, e: ['R$ 20 é o que ela tinha antes de gastar.', '', 'Você somou os R$ 6. Quando gasta, a gente tira.'], r: '5 + 5 + 5 + 5 = 20. E 20 − 6 = 14.' },
    { nv: 3, p: 'A Nina tem R$ 8 e guarda R$ 4 por semana. O Beto começa do zero e guarda R$ 5. Quem chega primeiro a R$ 20?', o: ['A Nina', 'O Beto', 'Os dois juntos'], c: 0, e: ['', 'Ele guarda mais por semana, mas começou do zero.', 'Conte as semanas de cada um: são 3 e 4.'], r: 'Nina: 12, 16, 20. São 3 semanas. Beto: 5, 10, 15, 20. São 4 semanas.' },
    { nv: 3, p: 'A pipa custa R$ 20. O Quinho começa do zero e guarda R$ 5 por semana. Na semana 2, também tirou R$ 5 do pote. Em que semana ele compra?', o: ['Semana 4', 'Semana 5', 'Semana 6'], c: 1, e: ['Seria a semana 4 se ele não tirasse nada.', '', 'R$ 5 atrasam só uma semana.'], r: 'Fim de cada semana: 5, 5, 10, 15, 20. Ele compra na semana 5.' }],
  trabalho: [
    { nv: 1, p: 'A Tina vendeu 4 bolos por R$ 5 cada um. Quanto entrou?', o: ['R$ 9', 'R$ 15', 'R$ 20'], c: 2, e: ['Você somou 4 com 5. São 4 bolos de R$ 5.', 'R$ 15 são 3 bolos. Conte mais um.', ''], r: '5 + 5 + 5 + 5 = 20.' },
    { nv: 1, p: 'Entraram R$ 25 na barraca. O gasto foi de R$ 10. Quanto sobrou?', o: ['R$ 15', 'R$ 35', 'R$ 10'], c: 0, e: ['', 'Você somou. O gasto diminui o dinheiro.', 'R$ 10 é o que foi gasto.'], r: '25 − 10 = 15.' },
    { nv: 1, p: 'Quem leva a farinha até a padaria?', o: ['O agricultor', 'O motorista', 'O padeiro'], c: 1, e: ['O agricultor planta o trigo.', '', 'O padeiro recebe a farinha e faz o pão.'], r: 'O motorista leva a farinha no caminhão.' },
    { nv: 2, p: 'A costureira vendeu 3 bolsas por R$ 10 cada. Gastou R$ 12 em tecido. Quanto sobrou?', o: ['R$ 18', 'R$ 30', 'R$ 42'], c: 0, e: ['', 'R$ 30 é tudo o que entrou. Tire o tecido.', 'Você somou o gasto. Ele sai do dinheiro.'], r: '10 + 10 + 10 = 30. E 30 − 12 = 18.' },
    { nv: 2, p: 'Um jardineiro ganha R$ 20 por jardim. Cuidou de 2 de manhã e de 1 à tarde. Quanto ganhou?', o: ['R$ 40', 'R$ 60', 'R$ 23'], c: 1, e: ['Você esqueceu o jardim da tarde.', '', 'Você somou 20, 2 e 1. São 3 jardins de R$ 20.'], r: '2 + 1 = 3 jardins. E 20 + 20 + 20 = 60.' },
    { nv: 2, p: 'O Quinho gastou R$ 30 para fazer pães e vendeu R$ 24. O que aconteceu?', o: ['Sobraram R$ 6', 'Sobraram R$ 54', 'Faltaram R$ 6'], c: 2, e: ['A diferença é 6, mas ele gastou mais do que vendeu.', 'Você somou o gasto com a venda.', ''], r: '30 é maior que 24. E 30 − 24 = 6. Faltaram R$ 6.' },
    { nv: 3, p: 'Cada pão custa R$ 2. O gasto do dia foi de R$ 14. Quantos pães o Quinho vende só para pagar o gasto?', o: ['7', '12', '14'], c: 0, e: ['', 'Você tirou 2 do 14. Conte de 2 em 2 até 14.', '14 pães dão R$ 28. É o dobro do gasto.'], r: '7 × 2 = 14.' },
    { nv: 3, p: 'Ontem o Quinho vendeu 10 pães de R$ 3 e gastou R$ 20. Hoje vendeu 20 pães de R$ 2 e gastou R$ 30. Quando sobrou mais?', o: ['Ontem', 'Hoje', 'Sobrou igual'], c: 2, e: ['O pão era mais caro, mas ele vendeu menos. Faça as duas contas.', 'Ele vendeu mais, mas também gastou mais. Faça as duas contas.', ''], r: 'Ontem: 30 − 20 = 10. Hoje: 40 − 30 = 10.' }],
  notas: [
    { nv: 1, p: 'Qual destas notas é usada no Brasil?', o: ['R$ 3', 'R$ 20', 'R$ 15'], c: 1, e: ['Não existe nota de R$ 3. Dá para juntar R$ 2 e R$ 1.', '', 'Não existe nota de R$ 15. Dá para juntar R$ 10 e R$ 5.'], r: 'As notas de hoje são de 2, 5, 10, 20, 50, 100 e 200 reais.' },
    { nv: 1, p: 'Qual destas moedas vale menos?', o: ['R$ 1', '25 centavos', '10 centavos'], c: 2, e: ['O número 1 é pequeno, mas R$ 1 vale 100 centavos.', '25 centavos é mais que 10 centavos.', ''], r: '10 é menor que 25 e que 100 centavos.' },
    { nv: 1, p: 'Quantas notas de R$ 10 valem uma de R$ 50?', o: ['5', '40', '10'], c: 0, e: ['', 'Você tirou 10 do 50. Conte de 10 em 10 até 50.', '10 é o valor da nota. Dez notas dão R$ 100.'], r: '10, 20, 30, 40, 50. São 5 notas.' },
    { nv: 2, p: 'Uma nota de R$ 10, duas de R$ 5 e uma de R$ 2. Quanto dá?', o: ['R$ 17', 'R$ 22', 'R$ 4'], c: 1, e: ['Você contou só uma nota de R$ 5. São duas.', '', '4 é o número de notas. Some os valores.'], r: '10 + 5 + 5 + 2 = 22.' },
    { nv: 2, p: 'Qual troca vale o mesmo que uma nota de R$ 20?', o: ['Uma de R$ 10 e uma de R$ 5', 'Duas de R$ 10 e uma de R$ 5', 'Uma de R$ 10 e duas de R$ 5'], c: 2, e: ['Isso dá R$ 15. Faltam R$ 5.', 'Isso dá R$ 25. Passam R$ 5.', ''], r: '10 + 5 + 5 = 20.' },
    { nv: 2, p: 'A Tina tem 4 moedas de 25 centavos. Quanto ela tem?', o: ['R$ 1', 'R$ 4', '25 centavos'], c: 0, e: ['', 'São 4 moedas, mas cada uma vale menos que R$ 1.', 'Isso é o valor de uma moeda só.'], r: '25 + 25 + 25 + 25 = 100 centavos, que é R$ 1.' },
    { nv: 3, p: 'O Quinho tem três notas. Elas somam R$ 17. Quais são?', o: ['5, 5 e 5', '10, 5 e 2', '10, 2 e 2'], c: 1, e: ['5 + 5 + 5 = 15. Faltam R$ 2.', '', '10 + 2 + 2 = 14. Faltam R$ 3.'], r: '10 + 5 + 2 = 17.' },
    { nv: 3, p: 'Todas estas trocas valem R$ 50. Qual usa menos notas?', o: ['Cinco de R$ 10', 'Uma de R$ 20 e três de R$ 10', 'Duas de R$ 20 e uma de R$ 10'], c: 2, e: ['São 5 notas. Dá para usar notas maiores.', 'São 4 notas. Troque duas de R$ 10 por uma de R$ 20.', ''], r: '20 + 20 + 10 = 50, com 3 notas.' }],
  potes: [
    { nv: 1, p: 'A Tina repartiu R$ 9 em três potes iguais. Quanto ficou em cada um?', o: ['R$ 3', 'R$ 6', 'R$ 9'], c: 0, e: ['', 'Você tirou 3 do 9. Aqui é para repartir em 3 partes.', 'Se cada pote tivesse R$ 9, ela teria R$ 27.'], r: '3 + 3 + 3 = 9.' },
    { nv: 1, p: 'O pote de gastar tinha R$ 8. O Quinho comprou adesivos de R$ 3. Quanto ficou no pote?', o: ['R$ 11', 'R$ 3', 'R$ 5'], c: 2, e: ['Você somou. Quando gasta, a gente tira.', 'R$ 3 é o preço dos adesivos.', ''], r: '8 − 3 = 5.' },
    { nv: 1, p: 'O pote de guardar tem R$ 7. O de dividir tem R$ 2. Quanto há nos dois?', o: ['R$ 5', 'R$ 9', 'R$ 72'], c: 1, e: ['Você tirou. Para juntar os dois, a gente soma.', '', 'Você só encostou o 7 no 2. É preciso somar.'], r: '7 + 2 = 9.' },
    { nv: 2, p: 'De R$ 20, a metade vai para guardar. O resto fica igual em gastar e dividir. Quanto vai para gastar?', o: ['R$ 10', 'R$ 5', 'R$ 15'], c: 1, e: ['R$ 10 é a parte de guardar.', '', 'R$ 15 é a soma de guardar com gastar.'], r: 'A metade de 20 é 10. E a metade de 10 é 5.' },
    { nv: 2, p: 'O pote de gastar tem R$ 6. O de guardar tem o dobro. Quanto há nos dois juntos?', o: ['R$ 12', 'R$ 8', 'R$ 18'], c: 2, e: ['R$ 12 é só o pote de guardar. Some o de gastar.', 'Você somou 6 com 2. O dobro de 6 é 12.', ''], r: '6 + 6 = 12. E 12 + 6 = 18.' },
    { nv: 2, p: 'O Quinho pôs R$ 2 por semana no pote de dividir, por 6 semanas. Depois doou R$ 5. Quanto ficou?', o: ['R$ 7', 'R$ 12', 'R$ 3'], c: 0, e: ['', 'R$ 12 é o que havia antes de doar.', 'Você somou 6 com 2. São R$ 2 em cada semana.'], r: '6 × 2 = 12. E 12 − 5 = 7.' },
    { nv: 3, p: 'O Quinho repartiu R$ 14. Gastar e dividir têm partes iguais. Guardar tem R$ 2 a mais que cada um. Quanto há em guardar?', o: ['R$ 4', 'R$ 6', 'R$ 8'], c: 1, e: ['R$ 4 é a parte de gastar e a de dividir. Guardar tem mais 2.', '', 'R$ 8 é a soma de gastar com dividir.'], r: 'Separe os R$ 2 a mais: 14 − 2 = 12. São três partes de 4. Guardar tem 4 + 2 = 6.' },
    { nv: 3, p: 'Gastar tem R$ 5, guardar tem R$ 9 e dividir tem R$ 1. Como deixar os três potes iguais?', o: ['Passar R$ 4 de guardar para dividir', 'Passar R$ 4 de gastar para dividir', 'Passar R$ 5 de guardar para dividir'], c: 0, e: ['', 'Fica 1, 9 e 5. O pote de guardar continua maior.', 'Fica 5, 4 e 6. Passou um pouquinho.'], r: 'Fica 5, 5 e 5. A soma continua R$ 15.' }],
  mercado: [
    { nv: 1, p: 'O sabonete custa R$ 3 e a banana, R$ 5. Quanto dá tudo?', o: ['R$ 2', 'R$ 8', 'R$ 35'], c: 1, e: ['Você tirou. Para saber o total, a gente soma.', '', 'Você só encostou o 3 no 5. É preciso somar.'], r: '3 + 5 = 8.' },
    { nv: 1, p: 'Um feijão custa R$ 8. Outro, do mesmo tamanho, custa R$ 6. Qual é a diferença de preço?', o: ['R$ 2', 'R$ 14', 'R$ 6'], c: 0, e: ['', 'Você somou os dois preços. A diferença se acha tirando.', 'R$ 6 é o preço do mais barato.'], r: '8 − 6 = 2.' },
    { nv: 1, p: 'O que fazer antes de escrever a lista do mercado?', o: ['Ir direto para o caixa', 'Pegar o que está na promoção', 'Ver o que já tem em casa'], c: 2, e: ['O caixa é o último passo da compra.', 'A promoção pode ser de algo que já tem em casa.', ''], r: 'Quem olha o armário primeiro descobre o que falta.' },
    { nv: 2, p: 'A casa precisa de 4 caixas de leite e já tem 1. Cada caixa custa R$ 6. Quanto vai gastar?', o: ['R$ 24', 'R$ 18', 'R$ 3'], c: 1, e: ['Você comprou 4 caixas. Uma já está em casa.', '', '3 é o número de caixas que faltam.'], r: '4 − 1 = 3 caixas. E 6 + 6 + 6 = 18.' },
    { nv: 2, p: 'Um sabonete custa R$ 3. O pacote com 3 custa R$ 8. Quanto economiza quem leva o pacote?', o: ['R$ 5', 'R$ 9', 'R$ 1'], c: 2, e: ['Você comparou o pacote com um sabonete só. Compare com três.', 'R$ 9 é o preço dos três separados.', ''], r: '3 + 3 + 3 = 9. E 9 − 8 = 1.' },
    { nv: 2, p: 'A Tina tem R$ 25. Pegou feijão de R$ 8, arroz de R$ 12 e banana de R$ 5. O que acontece?', o: ['Dá certinho, não sobra nada', 'Sobram R$ 5', 'Faltam R$ 5'], c: 0, e: ['', 'Você esqueceu a banana na soma.', 'Some de novo. O total é igual ao que ela tem.'], r: '8 + 12 + 5 = 25.' },
    { nv: 3, p: 'Um iogurte custa R$ 4. O pacote com 3 custa R$ 10. A casa só come 2 antes de vencer. Qual compra gasta menos?', o: ['O pacote com 3', 'Dois separados', 'As duas gastam igual'], c: 1, e: ['No pacote, cada um sai mais barato. Mas um vai estragar, e você paga R$ 10.', '', 'Dois separados dão 4 + 4 = 8. O pacote custa 10.'], r: '4 + 4 = 8. É menos que 10, e nada estraga.' },
    { nv: 3, p: 'O Quinho tem R$ 30. Vai levar feijão de R$ 8, leite de R$ 6 e banana de R$ 5. Com a sobra, quantos sabonetes de R$ 3 ele compra?', o: ['10', '11', '3'], c: 2, e: ['Você usou os R$ 30 só em sabonete. Tire a lista primeiro.', 'R$ 11 é o dinheiro que sobra. Quantos sabonetes cabem nele?', ''], r: '8 + 6 + 5 = 19. Sobram R$ 11. Três sabonetes dão R$ 9, e quatro dariam R$ 12.' }],
});

/* Apoio ao professor, 1º ao 5º ano: 7 temas. */
Object.assign(window.APOIO = window.APOIO || {}, {
  lanche: {
    erros: [['Escolhe tudo de que gosta e só soma no fim.', 'Peça a soma a cada item. Pergunte "quanto ainda temos?" antes da próxima escolha.'], ['Encosta os algarismos em vez de somar: 6 e 5 viram 65.', 'Monte 6 tampinhas e mais 5. Conte tudo junto antes de escrever o número.'], ['Compra um pacote só para a turma toda.', 'Desenhe as crianças e circule quantas um pacote atende. Depois conte os grupos.']],
    facil: 'Use só três itens com preços até R$ 5 e limite de R$ 10. Deixe a criança pagar com moedas de papel de R$ 1.',
    mais: 'Peça duas cestas diferentes que custem exatamente R$ 30. Depois, a dupla explica qual serve melhor à turma.',
    casa: { t: 'Meu piquenique de papel', p: 'Desenhe um piquenique com quatro itens e invente os preços. Some tudo e escreva o total.' },
    conversa: 'Se a turma só pudesse levar três coisas para um piquenique, quais seriam?' },
  troco: {
    erros: [['Soma o preço com o valor pago.', 'Encene a compra. Quem paga recebe de volta só o que passou do preço.'], ['Conta o número de partida e erra por um.', 'Use a reta numérica. Conte os pulos do preço até o valor pago.'], ['Acha que só existe um jeito de dar o troco.', 'Peça dois jeitos de montar R$ 8 e compare as peças lado a lado.']],
    facil: 'Trabalhe com pagamentos de R$ 10 e preços inteiros. Deixe a criança completar o preço com moedas de R$ 1 até chegar a 10.',
    mais: 'Desafie a dupla a dar cada troco com o menor número de notas e moedas. Peça que registrem duas tentativas.',
    casa: { t: 'Loja de faz de conta', p: 'Faça notas de papel e monte uma loja com três objetos. Brinque de comprar e dar o troco.' },
    conversa: 'Por que a pessoa do caixa às vezes devolve dinheiro para quem comprou?' },
  esperar: {
    erros: [['Esquece o dinheiro que já estava guardado.', 'Comece pela pergunta "quanto falta?". Pinte primeiro o que o Quinho já tem.'], ['Confunde quanto falta com o número de semanas.', 'Monte uma tabela com duas linhas: semana e total no pote.'], ['Pensa que esperar é sempre a escolha certa.', 'Pergunte o que se perde ao esperar. Às vezes a necessidade é para hoje.']],
    facil: 'Use um pote de verdade e 10 tampinhas. A cada "semana", a criança coloca duas e fala o total.',
    mais: 'Peça o plano com um imprevisto: na semana 2 sai dinheiro do pote. Em que semana a meta chega?',
    casa: { t: 'Contagem da espera', p: 'Escolha algo que vai acontecer, como um passeio ou um feriado. Faça um quadradinho por dia e pinte até chegar.' },
    conversa: 'O que você já esperou bastante para conseguir ou para fazer?' },
  trabalho: {
    erros: [['Diz que tudo o que entrou é do Quinho.', 'Separe as notas de papel: primeiro paga a farinha e o gás, depois olha a sobra.'], ['Trata uma profissão como melhor que outra.', 'Pergunte o que aconteceria na escola sem aquele trabalho por uma semana.'], ['Acha que só é trabalho o que recebe dinheiro.', 'Liste quem cozinha, limpa e cuida em casa. É trabalho, mesmo sem pagamento.']],
    facil: 'Use 5 pães a R$ 2 e gasto de R$ 4. Faça a venda com objetos, uma nota por vez.',
    mais: 'Peça para achar dois preços e duas quantidades que façam sobrar R$ 20 com gasto de R$ 30.',
    casa: { t: 'Quem fez isso?', p: 'Escolha um objeto da casa, como uma cadeira ou uma camiseta. Desenhe três trabalhos que ajudaram a fazer esse objeto.' },
    conversa: 'Quantas pessoas trabalharam para o lanche de hoje chegar até aqui?' },
  notas: {
    erros: [['Acha que ter mais peças é ter mais dinheiro.', 'Coloque cinco moedas de R$ 1 ao lado de uma nota de R$ 5. Some e compare.'], ['Compara centavos com reais pelo número: 50 centavos parece mais que R$ 1.', 'Junte duas moedas de 50 centavos e troque por uma de R$ 1. Repita com quatro de 25.'], ['Escolhe a nota pelo tamanho do papel.', 'Mostre que as notas de R$ 20 e de R$ 200 da família atual têm a mesma medida. O número é a pista certa.']],
    facil: 'Use só notas de R$ 10 e R$ 5 e moedas de R$ 1, feitas de papel. Troque uma peça por vez e conte em voz alta.',
    mais: 'Peça todos os jeitos de formar R$ 10 com notas de R$ 5 e R$ 2 e moedas de R$ 1. São dez. Uma tabela ajuda a não repetir.',
    casa: { t: 'Meu álbum de notas', p: 'Desenhe três notas: a de R$ 2 é azul e tem tartaruga, a de R$ 10 é vermelha e tem arara, a de R$ 50 é bege e tem onça. Embaixo, escreva um jeito de trocar cada uma por valores menores.' },
    conversa: 'Como você descobre quanto vale uma nota sem perguntar para ninguém?' },
  potes: {
    erros: [['Reparte e a soma muda.', 'Faça a conferência com 20 tampinhas. Nenhuma pode sobrar na mesa nem aparecer de fora.'], ['Acha que as três partes têm de ser iguais.', 'Mostre 10, 6 e 4. Pergunte por que alguém escolheria assim.'], ['Julga o colega que pôs pouco em dividir.', 'Diga que cada escolha tem um motivo. Lembre que tempo e ajuda também se dividem.']],
    facil: 'Use 6 ou 9 tampinhas e três copos. Primeiro em partes iguais, depois a criança muda uma tampinha de copo.',
    mais: 'Proponha R$ 24 com esta regra: guardar tem o dobro de gastar, e dividir tem o mesmo que gastar. A resposta é 6, 12 e 6.',
    casa: { t: 'Dividir sem dinheiro', p: 'Escolha uma coisa para dividir nesta semana, como um jogo, uma história ou uma ajuda. Desenhe como foi.' },
    conversa: 'O que a gente pode dividir com alguém sem usar dinheiro?' },
  mercado: {
    erros: [['Coloca na lista o que já tem em casa.', 'Faça duas colunas: "já tem" e "falta". Só a segunda vira lista.'], ['Escolhe o pacote maior sem fazer a conta.', 'Compare o mesmo número de unidades: três separadas contra um pacote com três.'], ['Soma os preços e esquece um item.', 'Risque cada item depois de somar. Confira quantos riscos há na lista.']],
    facil: 'Reduza a lista para três itens com preços até R$ 5 e limite de R$ 15. Use etiquetas com bolinhas para contar.',
    mais: 'Peça uma segunda lista para o mesmo limite de R$ 30, agora com um café da manhã para quatro pessoas. Os preços são inventados pela dupla.',
    casa: { t: 'Detetive da cozinha', p: 'Com um adulto, escolha uma receita simples. Desenhe os ingredientes e marque um que ainda dá para trocar por outro.' },
    conversa: 'O que pode acontecer quando a gente vai ao mercado sem lista?' },
});

/* 1º ao 5º: palavras que abrem ao toque. */
Object.assign(window.TOQUE = window.TOQUE || {}, {
  troco: { 'diferença': 'O que sobra quando a gente tira um valor do outro.' },
  trabalho: { 'agricultor': 'Quem planta e colhe a comida.', 'trigo': 'A planta que vira farinha.' },
  notas: { 'centavos': 'Pedacinhos do real. 100 centavos formam R$ 1.' }
});
