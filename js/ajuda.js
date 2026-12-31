/* Dúvidas: um painel que abre por cima de qualquer tela, sem tirar a pessoa de onde está.
   Junta perguntas comuns, explicações e palavras dos temas, contas prontas e o recado para o professor.
   Também tem as telas Calcular, Brincar e Histórias, que ficam no menu. */
(() => {
  'use strict';
  const V = window.V, { h, $, botao, abre, meta, guardar } = V, { R, P, meses } = window.Fmt, F = window.Fin;
  const S = () => V.S, limpa = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  /* ---------- Perguntas comuns: [pergunta, resposta, destino, nome do destino] ---------- */
  const PERGUNTAS = {
    medio: [
      ['Por que eu ganho um valor e recebo outro?', 'O salário do contrato é o bruto. Dele saem descontos, como o INSS, antes de o dinheiro cair na conta. O que cai é o líquido, e é com ele que se faz o orçamento.', 'salario'],
      ['Um aumento pode fazer eu receber menos?', 'Pelo imposto por faixas, não. A taxa maior vale só para o pedaço que passou do limite, e o resto continua pagando a taxa de antes.', 'salario'],
      ['Qual é a diferença entre juro simples e composto?', 'No simples, o juro sai sempre do valor inicial. No composto, sai do valor já com juro. No começo os dois são parecidos. Com o tempo, a distância cresce cada vez mais.', 'juros'],
      ['Como sei se o parcelado está caro?', 'Some todas as parcelas e compare com o preço à vista. A diferença é o que você paga pelo prazo. Em empréstimo, olhe o CET, que junta juro e tarifas.', 'credito'],
      ['O que acontece se eu pagar só uma parte da fatura?', 'O que faltou vira dívida e passa a ter juro, que costuma ser alto. Se o pagamento não cobre nem o juro do mês, a dívida cresce mesmo com você pagando.', 'credito'],
      ['Quanto guardar para emergência?', 'Some os gastos que não dá para cortar em um mês e multiplique por alguns meses. Quanto mais incerta a renda, mais meses.', 'reserva'],
      ['Meu dinheiro rendeu e compra menos. Como?', 'Se os preços subiram mais que o rendimento, o ganho real foi negativo. O saldo aumentou, mas o poder de compra caiu.', 'inflacao'],
      ['Se uma ação cai 50%, basta subir 50% para voltar?', 'Não. De R$ 100, ela vai a R$ 50. Subir 50% leva só a R$ 75. Para voltar, precisa subir 100%, porque a base ficou menor.', 'investimentos'],
      ['Como descubro que tipo de investidor eu sou?', 'Faça o teste em Investir. Ele compara quanto você pode arriscar com quanto você aguenta ver cair. Só você vê o resultado.', 'investir/perfil', 'Abrir o teste'],
      ['Pediram um Pix urgente. O que faço?', 'Pare e ligue para a pessoa pelo número que você já tinha. Pressa e segredo são sinais de golpe. Se já pagou, avise o banco na hora e peça a devolução do Pix.', 'golpes'],
      ['Comprei pela internet e me arrependi. Posso devolver?', 'Em compra feita fora da loja, há 7 dias para desistir, contados da entrega, sem precisar explicar. Na loja física, a troca por gosto depende da regra da loja.', 'consumidor'],
      ['Vale mais a pena comprar ou alugar um imóvel?', 'Depende do preço, do juro, do tempo e do que se faz com a diferença. Só dá para comparar quando as duas opções gastam o mesmo por mês.', 'imovel']],
    f89: [
      ['Parcelar sem juro é sempre bom?', 'Só se o preço à vista for igual. Se há desconto para pagar de uma vez, o parcelado custa mais. E a parcela ocupa o dinheiro dos próximos meses.', 'parcelas'],
      ['O que é juro?', 'É o preço de usar o dinheiro de outra pessoa por um tempo. Quem empresta recebe, quem pega emprestado paga.', 'tempo'],
      ['Por que uma dívida cresce tão rápido?', 'Porque o juro de um mês entra na conta do mês seguinte. Você passa a pagar juro sobre juro.', 'tempo'],
      ['Como sei se um anúncio está me enganando?', 'Procure o que ele esconde: letra pequena, contagem de tempo, "a partir de" e preço sem frete. Compare com outra loja antes de decidir.', 'anuncio'],
      ['Mandei um Pix errado. E agora?', 'Fale com quem recebeu e com o seu banco o quanto antes. Por isso vale conferir o nome na tela antes de confirmar.', 'pix'],
      ['Débito ou crédito: qual é a diferença?', 'No débito, o dinheiro sai na hora. No crédito, você paga depois, na fatura. O crédito não é dinheiro a mais, é uma conta que vai chegar.', 'pix'],
      ['Vendi tudo. Então tive lucro?', 'Só se o que entrou for maior que tudo o que você gastou para vender. Vendas não são lucro: tire os custos primeiro.', 'negocio'],
      ['Dá para ganhar dinheiro com jogo online?', 'O jogo é feito para que, na média, a casa ganhe. Alguém pode ganhar uma vez, mas quem joga muito tende a perder. Para menores de 18, aposta é proibida.', 'jogos'],
      ['O que mais gasta luz em casa?', 'O que é potente e fica muito tempo ligado. Chuveiro elétrico e ar-condicionado costumam pesar mais que uma lâmpada.', 'energia'],
      ['Como começo um plano para comprar algo?', 'Escreva quanto custa, quanto você já tem e quanto dá para guardar por mês. O que falta dividido pelo que guarda diz quantos meses.', 'plano']],
    f67: [
      ['Como calculo 10% de cabeça?', 'Divida por 10. De R$ 80, são R$ 8. Para 20%, faça o dobro. Para 5%, a metade.', 'festa'],
      ['Leve 3, pague 2 é bom mesmo?', 'É, se você ia usar os três. Se só precisava de um, gastou mais do que queria.', 'promocao'],
      ['Como sei qual pacote é mais barato?', 'Divida o preço pela quantidade. Assim você compara o preço de um só, e não o do pacote.', 'pacote'],
      ['Como sei se eu quero ou se eu preciso?', 'Pergunte o que acontece se você ficar sem. Se algo importante para de funcionar, é preciso. A resposta muda de pessoa para pessoa.', 'querer'],
      ['Minha mesada acaba antes do fim do mês. O que faço?', 'Separe a parte de guardar assim que receber. Depois, anote os gastos pequenos: eles se repetem e somam muito.', 'mesada'],
      ['Se mais gente for ao passeio, fica mais barato?', 'A parte fixa, como o ônibus, é dividida por mais pessoas e diminui. O que é por pessoa, como o lanche, continua igual.', 'passeio'],
      ['É melhor consertar ou comprar novo?', 'Divida cada preço pelos anos que a coisa ainda deve durar. O menor custo por ano é um bom começo de conversa.', 'conserto'],
      ['Por que existe dinheiro, se dá para trocar coisas?', 'Porque é difícil achar alguém que queira exatamente o que você tem. O dinheiro serve de medida para todo mundo.', 'troca']],
    f15: [
      ['Como sei se o troco está certo?', 'Comece pelo preço e vá contando até chegar no que você pagou. O que contou é o troco.', 'troco'],
      ['Mais notas é mais dinheiro?', 'Não. Uma nota de R$ 10 vale mais que quatro notas de R$ 2. Olhe o número da nota.', 'notas'],
      ['Quanto tempo falta para eu comprar?', 'Veja quanto falta e tire um pouco por semana. Conte as semanas até chegar em zero.', 'esperar'],
      ['Para que servem os três potes?', 'Um é para gastar, um para guardar e um para ajudar. Assim você já sabe o que fazer com cada parte.', 'potes'],
      ['De onde vem o dinheiro dos adultos?', 'Quase sempre vem do trabalho. A pessoa faz algo de que os outros precisam e recebe por isso.', 'trabalho'],
      ['Por que fazer lista antes do mercado?', 'Para comprar o que falta e não esquecer nada. E para somar antes de chegar ao caixa.', 'mercado'],
      ['O dinheiro não deu. E agora?', 'Tire uma coisa da cesta ou troque por outra mais barata. Escolher também é aprender.', 'lanche']],
    inf: [
      ['A criança precisa saber contar?', 'Não. Conte junto, apontando um de cada vez. Os encontros ajudam a começar.', 'feirinha'],
      ['Ela não quer esperar a vez. O que faço?', 'Diga o que está sentindo e mostre quanto falta, com os dedos ou com a plantinha. Esperar se aprende aos poucos.', 'esperinha'],
      ['Quanto tempo dura um encontro?', 'Cerca de 30 minutos, com pausas. Se a turma cansar, pare e volte outro dia na mesma parte.', 'trilha', 'Ver os encontros'],
      ['Precisa de tela para todas as crianças?', 'Não. Uma tela para a turma basta, uma criança por vez. A maior parte acontece fora da tela.', 'brincar', 'Ver as brincadeiras'],
      ['O que a família pode fazer em casa?', 'Guardar os brinquedos juntos, contar as frutas, apagar a luz ao sair e deixar a criança escolher entre duas coisas.', 'cuidar'],
      ['Como sei se a criança aprendeu?', 'Não há nota. No fim de cada encontro há uma lista do que reparar, como contar apontando ou dividir com um amigo.', 'dividir']],
    professor: [
      ['Como crio a minha turma?', 'Em Turmas, toque em criar turma, dê um nome e escolha a etapa. Depois ponha os alunos, só com o primeiro nome ou o número da chamada.', 'turmas', 'Abrir Turmas'],
      ['Como passo uma tarefa?', 'Em Tarefas, escolha a turma, o tema e o prazo. Ou abra um tema em Aulas e toque em "Passar como tarefa".', 'tarefas', 'Abrir Tarefas'],
      ['Onde vejo o porquê de cada conta?', 'Em Aulas, abra o tema. Cada tópico traz o porquê, um exemplo com os números da atividade, o que dizer e o que perguntar.', 'aulas', 'Abrir Aulas'],
      ['Como projeto uma aula?', 'Abra o tema em Aulas e toque em "Projetar a aula". A tela fica grande, passo a passo, e a resolução só aparece quando você pede.', 'aulas', 'Escolher um tema'],
      ['O aluno terminou sem internet. Como registro?', 'Ele mostra o código do fim do tema. Em Turmas, abra a turma e lance o código dele.', 'turmas', 'Abrir Turmas'],
      ['Onde vejo o que a turma mais errou?', 'No Painel, abra a turma. Os tópicos com mais erros aparecem com um atalho para a explicação.', 'prof', 'Abrir o Painel'],
      ['Vejo o perfil de investidor do aluno?', 'Não. As respostas falam do dinheiro dele, então só ele vê.', 'investir/aula', 'Ver a aula de Investir'],
      ['Mudei de computador e a turma sumiu. E agora?', 'Os dados ficam só no aparelho. No computador antigo, vá em Turmas e toque em "Copiar meus dados". No novo, cole em "Trazer dados".', 'turmas', 'Abrir Turmas']],
    escola: [
      ['O que cada etapa estuda?', 'Em Conteúdo estão os temas das cinco etapas. Abra qualquer um para ver como o aluno vê.', 'conteudo', 'Abrir Conteúdo'],
      ['Como isso se liga à BNCC?', 'Cada tema aponta as habilidades que trabalha. A aba BNCC mostra a lista inteira, com os temas de cada uma.', 'bncc', 'Abrir BNCC'],
      ['Que dados dos alunos ficam guardados?', 'Nesta versão, nada sai do aparelho. O sistema pede só o primeiro nome ou o número da chamada.', 'escola', 'Voltar à visão geral'],
      ['A plataforma indica investimentos?', 'Não. Ela mostra números públicos, com fonte e data, e ensina a ler. Não diz o que comprar.', 'investir/mercado', 'Ver o Mercado'],
      ['O professor precisa saber finanças?', 'Ajuda, mas cada tópico traz o porquê, um exemplo e perguntas prontas. O plano da aula vem minuto a minuto.', 'conteudo', 'Ver os temas']],
  };
  const USO = {
    aluno: [
      ['Como mudo de ano?', 'Toque no nome da sua etapa, no alto da tela ou no início, e escolha outra. O que você fez continua guardado.', 'ano', 'Trocar de ano'],
      ['O que é o código no fim do tema?', 'Ele guarda as suas respostas sem o seu nome. Mostre ao professor para ele registrar.', 'caderno', 'Ver meus códigos'],
      ['Errei. Posso refazer?', 'Pode. Vale a primeira tentativa para o registro, mas os seus erros ficam em Treinar para você rever.', 'treinar', 'Abrir Treinar'],
      ['Meu progresso fica salvo?', 'Fica neste aparelho e neste navegador. Em outro celular, começa do zero.', 'inicio', 'Voltar ao início']] };
  const chave = () => S().papel === 'aluno' ? S().etapa || 'medio' : S().papel;

  /* ---------- Contas prontas ---------- */
  const num = (s) => { const t = String(s).trim().replace(/\s|R\$/g, ''); if (!t) return NaN; return Number(/,/.test(t) ? t.replace(/\./g, '').replace(',', '.') : /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, '') : t); };
  const n0 = (x, c = 2) => x.toLocaleString('pt-BR', { maximumFractionDigits: c }), vezes = (n, a, b) => `${n0(n, 0)} ${n === 1 ? a : b}`;
  // Cada conta: campos [id, rótulo, valor inicial, mínimo, máximo, inteiro?] e faz(v) => [resultado, explicação, passos]
  const CONTAS = {
    porcento: { t: 'Porcentagem', s: 'Quanto é uma parte de um valor', tema: { medio: 'inflacao', f89: 'parcelas', f67: 'festa' }, c: [['p', 'Porcentagem (%)', '15', 0, 1000], ['v', 'De quanto (R$)', '240', 0, 1e9]],
      faz: (v) => { const x = v.v * v.p / 100; return [`${P(v.p, 2)} de ${R(v.v)} são ${R(x)}`, `Com desconto fica ${R(Math.max(0, v.v - x))}. Com aumento fica ${R(v.v + x)}.`, [`Divida por 100 para achar 1%: ${R(v.v)} ÷ 100 = ${R(v.v / 100)}`, `Multiplique por ${n0(v.p)}: ${R(x)}`]]; } },
    parcelas: { t: 'À vista ou parcelado', s: 'Quanto o prazo custa', tema: { medio: 'credito', f89: 'parcelas' }, c: [['a', 'Preço à vista (R$)', '900', .01, 1e9], ['q', 'Quantas parcelas', '10', 1, 420, 1], ['p', 'Valor de cada parcela (R$)', '105', .01, 1e9]],
      faz: (v) => { const t = v.q * v.p, d = t - v.a, tx = d > .005 && v.q > 1 ? taxa(v.a, v.p, v.q) : null; return [Math.abs(d) < .005 ? 'O total é igual ao preço à vista' : d > 0 ? `Parcelado custa ${R(d)} a mais` : `Parcelado custa ${R(-d)} a menos`, d > .005 ? `É ${P(d / v.a * 100)} acima do preço à vista.${tx ? ` Equivale a um juro de ${P(tx, 2)} ao mês, com a primeira parcela daqui a um mês.` : ''}` : 'Confira se há taxa de entrega ou de cadastro.', [`Some as parcelas: ${n0(v.q, 0)} × ${R(v.p)} = ${R(t)}`, `Compare com o preço à vista: ${R(t)} ${d < 0 ? 'e' : '−'} ${R(v.a)}${d < 0 ? '' : ` = ${R(d)}`}`]]; } },
    juros: { t: 'Juro composto', s: 'Dinheiro guardado ou dívida, mês a mês', tema: { medio: 'juros', f89: 'tempo' }, c: [['c', 'Valor de hoje (R$)', '1000', 0, 1e9], ['g', 'Entra todo mês (R$)', '0', 0, 1e7], ['i', 'Juro ao mês (%)', '1', 0, 100], ['n', 'Quantos meses', '12', 1, 600, 1]],
      faz: (v) => { const f = Math.pow(1 + v.i / 100, v.n), m = v.c * f + (v.i ? v.g * (f - 1) / (v.i / 100) : v.g * v.n), pos = v.c + v.g * v.n; return [`Depois de ${meses(v.n)}: ${R(m)}`, `Desse total, ${R(m - pos)} são juros. O resto, ${R(pos)}, foi o que entrou.`, [`Um mês multiplica por 1 + ${n0(v.i, 4)} ÷ 100 = ${n0(1 + v.i / 100, 6)}`, `${meses(v.n)[0].toUpperCase() + meses(v.n).slice(1)}: ${n0(1 + v.i / 100, 6)} elevado a ${n0(v.n, 0)} = ${n0(f, 4)}`, `${R(v.c)} × ${n0(f, 4)} = ${R(v.c * f)}`, ...(v.g ? [`Mais o que entrou todo mês, com juro: ${R(m - v.c * f)}`] : [])]]; } },
    meta: { t: 'Quanto falta para a meta', s: 'Meses até juntar o que você quer', tema: { medio: 'reserva', f89: 'plano', f67: 'mesada' }, c: [['m', 'Quanto custa (R$)', '600', 0, 1e9], ['t', 'Quanto já tem (R$)', '120', 0, 1e9], ['g', 'Guarda por mês (R$)', '60', .01, 1e9]],
      faz: (v) => { const x = F.mesesParaMeta(v.m, v.t, v.g), fa = Math.max(0, v.m - v.t); return [x === 0 ? 'Você já tem o suficiente' : `Faltam ${meses(x)}`, x === 0 ? `Sobram ${R(v.t - v.m)}.` : `Guardando ${R(v.g)} por mês, sem contar rendimento.`, [`Quanto falta: ${R(v.m)} − ${R(v.t)} = ${R(fa)}`, ...(fa ? [`Divida pelo que guarda: ${R(fa)} ÷ ${R(v.g)} = ${n0(fa / v.g)}`, 'Se não der exato, conte o mês seguinte inteiro.'] : [])]]; } },
    real: { t: 'Ganho de verdade', s: 'O aumento venceu a inflação?', tema: { medio: 'inflacao' }, c: [['a', 'Aumento ou rendimento (%)', '6', -99, 1000], ['i', 'Inflação do período (%)', '4,5', -50, 1000]],
      faz: (v) => { const r = F.real(v.a, v.i); return [Math.abs(r) < .005 ? 'Empatou com a inflação' : `${r > 0 ? 'Ganho' : 'Perda'} real de ${P(Math.abs(r), 2)}`, r > .005 ? 'Dá para comprar mais do que antes.' : r < -.005 ? 'O valor subiu menos que os preços, e compra menos do que antes.' : 'Compra o mesmo de antes.', [`Aumento vira fator: ${n0(1 + v.a / 100, 4)}`, `Inflação vira fator: ${n0(1 + v.i / 100, 4)}`, `Divida um pelo outro: ${n0((1 + v.a / 100) / (1 + v.i / 100), 4)}`, 'Só subtrair as porcentagens dá um valor aproximado.']]; } },
    horas: { t: 'Preço em horas de trabalho', s: 'Quanto tempo de trabalho uma compra custa', tema: { medio: 'salario' }, c: [['s', 'Salário líquido no mês (R$)', '1800', .01, 1e8], ['h', 'Horas trabalhadas no mês', '176', 1, 744], ['p', 'Preço da compra (R$)', '350', 0, 1e9]],
      faz: (v) => { const u = v.s / v.h, x = v.p / u; return [`Custa ${n0(x, 1)} horas de trabalho`, `Em dias de 8 horas, são ${n0(x / 8, 1)}.`, [`Quanto vale uma hora: ${R(v.s)} ÷ ${n0(v.h)} = ${R(u)}`, `Divida o preço por isso: ${R(v.p)} ÷ ${R(u)} = ${n0(x, 1)}`]]; } },
    luz: { t: 'Gasto de luz', s: 'Quanto um aparelho custa por mês', tema: { f89: 'energia' }, c: [['w', 'Potência (watts)', '5500', 0, 1e6], ['h', 'Minutos por dia', '30', 0, 1440], ['d', 'Dias no mês', '30', 1, 31, 1], ['k', 'Preço do kWh (R$)', '0,90', 0, 100]],
      faz: (v) => { const k = v.w / 1000 * v.h / 60 * v.d; return [`Cerca de ${R(k * v.k)} por mês`, `São ${n0(k)} kWh. O preço do kWh está na conta de luz da sua casa.`, [`Watts em quilowatts: ${n0(v.w, 0)} ÷ 1.000 = ${n0(v.w / 1000, 3)}`, `Horas no mês: ${n0(v.h, 0)} min × ${n0(v.d, 0)} dias ÷ 60 = ${n0(v.h * v.d / 60)}`, `Energia: ${n0(v.w / 1000, 3)} × ${n0(v.h * v.d / 60)} = ${n0(k)} kWh`, `Custo: ${n0(k)} × ${R(v.k)} = ${R(k * v.k)}`]]; } },
    unidade: { t: 'Qual rende mais?', s: 'Compare dois pacotes de tamanhos diferentes', tema: { f67: 'pacote', f89: 'anuncio' }, c: [['a', 'Preço do pacote A (R$)', '12', .01, 1e7], ['x', 'Quantidade no A', '6', .001, 1e7], ['b', 'Preço do pacote B (R$)', '18', .01, 1e7], ['y', 'Quantidade no B', '10', .001, 1e7]],
      faz: (v) => { const a = v.a / v.x, b = v.b / v.y, ig = Math.abs(a - b) < 1e-9; return [ig ? 'Os dois custam o mesmo por unidade' : `O pacote ${a < b ? 'A' : 'B'} sai mais barato por unidade`, 'Só vale se você for usar tudo.', [`A: ${R(v.a)} ÷ ${n0(v.x, 3)} = ${R(a)} cada`, `B: ${R(v.b)} ÷ ${n0(v.y, 3)} = ${R(b)} cada`]]; } },
    divide: { t: 'Dividir a conta', s: 'Quanto cada um paga', tema: { f67: 'passeio' }, c: [['f', 'Gasto da turma toda (R$)', '300', 0, 1e8], ['u', 'Gasto por pessoa (R$)', '12', 0, 1e7], ['n', 'Quantas pessoas', '25', 1, 1e5, 1]],
      faz: (v) => { const x = v.f / v.n + v.u; return [`Cada um paga ${R(x)}`, `No total, são ${R(x * v.n)}.`, [`Divida o que é de todos: ${R(v.f)} ÷ ${n0(v.n, 0)} = ${R(v.f / v.n)}`, `Some o que é de cada um: ${R(v.f / v.n)} + ${R(v.u)} = ${R(x)}`]]; } },
    troco: { t: 'Troco', s: 'Quanto volta para você', tema: { f15: 'troco' }, c: [['c', 'Quanto custa (R$)', '7', 0, 10000], ['p', 'Quanto você deu (R$)', '10', 0, 10000]],
      faz: (v) => { const x = v.p - v.c; return [x < 0 ? `Faltam ${R(-x)}` : x === 0 ? 'Não tem troco' : `O troco é ${R(x)}`, x < 0 ? 'O dinheiro ainda não dá.' : x === 0 ? 'Você deu o valor certinho.' : 'Confira contando a partir do preço.', [x < 0 ? `${R(v.c)} − ${R(v.p)} = ${R(-x)}` : `${R(v.p)} − ${R(v.c)} = ${R(x)}`, ...(x >= 0 ? [`Para conferir: ${R(v.c)} + ${R(x)} = ${R(v.p)}`] : [])]]; } },
    semanas: { t: 'Quantas semanas faltam', s: 'Para comprar o que você quer', tema: { f15: 'esperar', f67: 'mesada' }, c: [['m', 'Quanto custa (R$)', '20', 0, 100000], ['t', 'Quanto você já tem (R$)', '5', 0, 100000], ['g', 'Guarda por semana (R$)', '3', .01, 100000]],
      faz: (v) => { const x = F.mesesParaMeta(v.m, v.t, v.g), fa = Math.max(0, v.m - v.t); return [x === 0 ? 'Você já tem o dinheiro!' : `${x === 1 ? 'Falta' : 'Faltam'} ${vezes(x, 'semana', 'semanas')}`, x === 0 ? 'Agora é escolher se ainda quer comprar.' : 'Conte uma semana de cada vez.', [`Falta juntar: ${R(v.m)} − ${R(v.t)} = ${R(fa)}`, ...(fa ? [`Tire ${R(v.g)} por semana até acabar.`] : [])]]; } },
    repartir: { t: 'Repartir igual', s: 'A mesma parte para todo mundo', tema: { f15: 'potes' }, c: [['v', 'Quanto dinheiro (R$)', '12', 0, 100000], ['n', 'Em quantas partes', '3', 1, 100, 1]],
      faz: (v) => { const c = Math.round(v.v * 100), q = Math.floor(c / v.n) / 100, s = c % v.n; return [`Cada parte tem ${R(q)}`, s ? `Sobram ${s === 1 ? '1 centavo' : s + ' centavos'}, que não dá para repartir.` : 'Não sobra nada.', [`${R(v.v)} ÷ ${n0(v.n, 0)} = ${R(q)}`]]; } },
  };
  function taxa(pv, p, n) { let a = 0, b = 100; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (F.parcelaPrice(pv, m, n) < p) a = m; else b = m; } return a > 99.9 ? null : a; }
  const DA_ETAPA = { medio: ['juros', 'parcelas', 'real', 'horas', 'meta', 'porcento'], f89: ['parcelas', 'juros', 'meta', 'luz', 'unidade', 'porcento'], f67: ['porcento', 'unidade', 'divide', 'semanas'], f15: ['troco', 'semanas', 'repartir'] };
  V.CONTAS = CONTAS; V.contasDe = (e) => DA_ETAPA[e] || [];

  const rascunho = {}; // o que a pessoa digitou, só enquanto a página está aberta
  function conta(id, e) {
    const c = CONTAS[id], val = rascunho[id] || (rascunho[id] = Object.fromEntries(c.c.map(([k, , v]) => [k, v]))), res = h('div.ct__r', { 'aria-live': 'polite' }), erro = {}; for (const [k, , v] of c.c) if (!String(val[k]).trim()) val[k] = v;
    const roda = () => {
      const v = {}; let ok = true;
      for (const [k, rot, , min, max, int] of c.c) { const x = num(val[k]); let m = ''; if (!Number.isFinite(x)) m = 'Digite um número.'; else if (x < min) m = min < .1 && min > 0 ? 'Precisa ser maior que zero.' : `O menor valor é ${n0(min)}.`; else if (x > max) m = `O maior valor é ${n0(max, 0)}.`; else if (int && !Number.isInteger(x)) m = 'Use um número inteiro.'; erro[k].textContent = m; $('ct-' + k).setAttribute('aria-invalid', String(!!m)); if (m) ok = false; v[k] = x; }
      if (!ok) { res.replaceChildren(h('p.nota', null, 'Preencha os campos para ver o resultado.')); return; }
      const [a, b, ps] = c.faz(v), t = c.tema[e]; res.replaceChildren(h('p.ct__a', null, a), h('p', null, b), h('h3', null, 'Como se chega lá'), h('ol', null, ps.map((x) => h('li', null, x))), t ? h('p', null, h('a', { href: '#' + t }, 'Entender no tema ' + meta(t).titulo)) : null);
    };
    const campos = c.c.map(([k, rot]) => h('div.ct__c', null, h('label', { for: 'ct-' + k }, rot), h('input', { id: 'ct-' + k, inputmode: 'decimal', autocomplete: 'off', valor: val[k], 'aria-describedby': 'ce-' + k, oninput: (ev) => { val[k] = ev.target.value; roda(); } }), erro[k] = h('p.erro', { id: 'ce-' + k })));
    requestAnimationFrame(roda); return h('div.ct', null, h('div.ct__f', null, campos), res);
  }
  V.telas.calcular = (qual) => {
    const e = S().etapa, ids = DA_ETAPA[e], id = ids.includes(qual) ? qual : ids[0], c = CONTAS[id];
    return h('section.faixa.calcular', null, abre('Calcular', 'Troque os números e veja como a conta é feita. Nada do que você digita é guardado.'),
      h('div.calc', null, h('nav.calc__l', { 'aria-label': 'Contas' }, ids.map((x) => h('a', { href: '#calcular/' + x, id: 'conta-' + x, 'aria-current': x === id ? 'page' : null }, h('b', null, CONTAS[x].t), h('span', null, CONTAS[x].s)))), h('section', null, h('h2', null, c.t), h('p.lead', null, c.s + '.'), conta(id, e))));
  };

  /* ---------- Infantil: brincadeiras e histórias direto ---------- */
  const cartoes = (parte, sub) => h('ul.cartoes', null, V.trilha('inf').map((t) => h('li', null, h('a', { href: `#${t.id}/${parte}`, id: parte + '-' + t.id }, V.foto(t.id), h('b', null, t.titulo), h('span', null, sub(t))))));
  V.telas.brincar = () => h('section.faixa', null, abre('Brincar', 'Toque em uma brincadeira para abrir na hora.'), cartoes('brincar', (t) => V.tema(t.id).brinca.texto));
  V.telas.historias = () => h('section.faixa', null, abre('Histórias', 'Para ler em voz alta, com as crianças em roda.'), cartoes('historia', (t) => V.tema(t.id).historia[0]));

  /* ---------- O painel ---------- */
  const ETAPAS = () => S().papel === 'aluno' ? [S().etapa || 'medio'] : V.etapas.map((e) => e.id);
  const temaAberto = () => { const [r, a] = location.hash.slice(1).split('/'), t = meta(r) || (['aulas', 'treino', 'simular'].includes(r) && meta(a)); return t || null; };
  const linkP = (href, txt) => h('a', { href: '#' + href }, txt);
  const item = ([p, r, d, nome], tipo) => h('details.dv', null, h('summary', null, tipo ? h('i', null, tipo) : null, h('b', null, p)), h('div', null, h('p', null, r), d ? h('p', null, linkP(d, nome || `Abrir o tema ${meta(d).titulo}`)) : null));
  const destino = (id, k) => S().papel === 'professor' ? `aulas/${id}/aprende/${k + 1}` : id;
  const porques = (t) => (window.APRENDE[t.id] || []).map((x, k) => [x.t, x.porque, destino(t.id, k), S().papel === 'professor' ? 'Ver na preparação da aula' : null]);
  const palavras = (t) => { const c = V.tema(t.id); return (c && c.termos ? V.palavras(c) : []).map(([a, b]) => [a, b, t.id]); };

  // Perguntas que o aluno manda e o professor responde. Nesta demonstração, os dois usam o mesmo aparelho.
  function recado(t) {
    const caixa = h('textarea', { id: 'dv-txt', rows: 3, maxlength: 400, placeholder: 'Ex.: por que o juro aumenta todo mês?' }), diz = h('p.nota', { role: 'status' }), lista = h('div');
    const minhas = () => { const l = S().duvidas.filter((d) => !d.ex && d.etapa === S().etapa).slice().reverse(); lista.replaceChildren(...(l.length ? [h('h3', null, 'O que você já perguntou'), h('ul.dv-l', null, l.map((d) => { const r = S().respostas[d.k]; return h('li', null, h('p', null, h('b', null, d.txt)), h('p' + (r ? '.dv-r' : '.nota'), null, r ? `Professor: ${r}` : 'Ainda sem resposta.')); }))] : [])); }; minhas();
    return h('section.dv-s', null, h('h3', null, 'Não achou? Pergunte ao professor'), h('label.oculto', { for: 'dv-txt' }, 'Sua dúvida'), caixa, h('div.acoes', null, botao('dv-manda', 'Enviar pergunta', '.botao--forte', () => {
      const x = caixa.value.trim(); if (x.length < 5) { diz.textContent = 'Escreva a sua dúvida primeiro.'; caixa.focus(); return; }
      const v = S().vinculo, tm = V.turmaDe(S().etapa), al = v && (V.propria(v.turma) || { alunos: [] }).alunos.find((a) => a.k === v.aluno);
      S().duvidas.push({ k: 'd' + Date.now().toString(36), txt: x, etapa: S().etapa, turma: tm.id, nome: al ? al.nome : '', tema: t ? t.id : '', em: V.hoje() }); if (S().duvidas.length > 60) S().duvidas.splice(0, S().duvidas.length - 60); guardar(); caixa.value = ''; diz.textContent = 'Enviada. A resposta aparece aqui.'; minhas();
    })), diz, h('p.nota', null, 'Não escreva dados pessoais, como telefone, senha ou quanto a sua família ganha.'), lista);
  }
  function recebidas() {
    const cx = h('section.dv-s'), pinta = () => {
      const l = S().duvidas.filter((d) => V.TURMAS.some((t) => t.id === d.turma) && (!d.ex || S().exemplo)), falta = l.filter((d) => !S().respostas[d.k]), pronta = l.filter((d) => S().respostas[d.k]);
      const um = (d) => { const tm = V.TURMAS.find((t) => t.id === d.turma), r = S().respostas[d.k], ta = h('textarea', { id: 'rp-' + d.k, rows: 2, maxlength: 400, valor: r || '' }); return h('li', null, h('p', null, h('b', null, d.txt)), h('p.nota', null, [d.nome || 'Um aluno', tm.nome, d.tema && meta(d.tema) ? meta(d.tema).titulo : null].filter(Boolean).join(', '), d.ex ? ' (exemplo)' : ''), h('label.oculto', { for: 'rp-' + d.k }, 'Resposta'), ta, h('div.acoes', null, botao('ok-' + d.k, r ? 'Trocar resposta' : 'Responder', '', () => { const x = ta.value.trim(); if (!x) { ta.focus(); return; } S().respostas[d.k] = x; guardar(); pinta(); V.avisoDuvidas(); }), d.tema ? linkP('aulas/' + d.tema, 'Ver a explicação') : null)); };
      cx.replaceChildren(h('h3', null, falta.length ? `${V.plural(falta.length, 'pergunta', 'perguntas')} da turma sem resposta` : 'Perguntas da turma'), falta.length ? h('ul.dv-l', null, falta.map(um)) : h('p.nota', null, l.length ? 'Todas respondidas.' : 'Quando um aluno perguntar, aparece aqui.'), pronta.length ? h('details.dv', null, h('summary', null, h('b', null, `Respondidas (${pronta.length})`)), h('ul.dv-l', null, pronta.map(um))) : '');
    }; pinta(); return cx;
  }

  let dlg = null, base = null, altura = 0;
  function fecha(volta) { if (!dlg || !dlg.open) return; const d = dlg; if (volta && history.state && history.state.duvidas) { try { history.back(); return; } catch (e) { /* fecha direto */ } } d.close(); }
  async function monta() {
    const t = temaAberto(), p = S().papel, al = p === 'aluno', inf = al && S().etapa === 'inf', corpo = h('div.dv__c'), busca = h('input', { id: 'dv-busca', type: 'search', autocomplete: 'off', placeholder: p === 'professor' ? 'Ex.: juros, tarefa, troco' : inf ? 'Ex.: esperar, contar' : { medio: 'Ex.: juros, Pix, imposto', f89: 'Ex.: juros, Pix, lucro', f67: 'Ex.: desconto, mesada', f15: 'Ex.: troco, notas' }[S().etapa] || 'Ex.: BNCC, dados' }), n = h('p.nota', { role: 'status' });
    const faq = PERGUNTAS[chave()] || [], uso = al && !inf ? USO.aluno : [], carregou = await Promise.all([V.precisa(ETAPAS()), V.porques(ETAPAS())]).then(() => true, () => false);
    const todos = carregou ? ETAPAS().flatMap((e) => V.trilha(e)) : [], indice = [...faq.map((x) => [x, 'Pergunta']), ...uso.map((x) => [x, 'Como usar']), ...todos.flatMap((m) => porques(m).map((x) => [x, 'Explicação', m])), ...todos.flatMap((m) => palavras(m).map((x) => [x, 'Palavra', m])), ...(al && !inf ? DA_ETAPA[S().etapa].map((id) => [[CONTAS[id].t, CONTAS[id].s + '.', 'calcular/' + id, 'Abrir a conta'], 'Conta']) : [])]
      .map(([x, tipo, m]) => ({ x, tipo: m && !al ? `${tipo}, ${V.et(m.etapa).nome}` : tipo, a: limpa(x[0]), b: limpa(x[0] + ' ' + x[1] + ' ' + (m ? m.titulo : '')) }));
    const inicio = () => corpo.replaceChildren(...[
      p === 'professor' ? recebidas() : null,
      t && (porques(t).length || palavras(t).length) ? h('section.dv-s', null, h('h3', null, `Neste tema: ${t.titulo}`), porques(t).map((x) => item([x[0], x[1], p === 'professor' ? x[2] : null, x[3]])), palavras(t).length ? h('dl.dv-p', null, palavras(t).map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b)))) : null) : null,
      faq.length ? h('section.dv-s', null, h('h3', null, inf ? 'Para quem conduz' : 'Perguntas comuns'), faq.map((x) => item(x))) : null,
      al && !inf ? h('section.dv-s', null, h('h3', null, 'Fazer uma conta'), h('ul.dv-b', null, DA_ETAPA[S().etapa].map((id) => h('li', null, linkP('calcular/' + id, CONTAS[id].t))))) : null,
      al && !inf ? recado(t) : null, uso.length ? h('section.dv-s', null, h('h3', null, 'Usar a Vintém'), uso.map((x) => item(x))) : null].filter(Boolean));
    const acha = () => {
      const ps = limpa(busca.value).split(/\s+/).filter((x) => x.length > 1); if (!ps.length) { n.textContent = ''; return inicio(); }
      const raiz = (x) => x.length > 4 ? x.replace(/(oes|aes)$/, 'ao').replace(/ais$/, 'al').replace(/eis$/, 'el').replace(/s$/, '') : x, qs = ps.map(raiz), r = indice.filter((z) => qs.every((q) => z.b.includes(q))).map((z) => [qs.filter((q) => z.a.includes(q)).length * 10 + (z.tipo === 'Pergunta' ? 3 : 0), z]).sort((a, b) => b[0] - a[0]).slice(0, 14).map((z) => z[1]);
      n.textContent = r.length ? V.plural(r.length, 'resultado', 'resultados') : 'Nada com essa palavra. Tente outra, ou uma parte dela.'; corpo.replaceChildren(...(r.length ? [h('section.dv-s', null, r.map((z) => item(z.x, z.tipo)))] : al && !inf ? [recado(t)] : []));
    };
    busca.addEventListener('input', acha); inicio();
    return [h('header.dv__h', null, h('h2', { id: 'dv-t' }, 'Dúvidas'), h('button.dv__x', { type: 'button', id: 'dv-fecha', 'aria-label': 'Fechar', onclick: () => fecha(true) }, '×')), h('div.dv__q', null, h('label', { for: 'dv-busca' }, inf || p !== 'aluno' ? 'O que você procura?' : 'O que você quer entender?'), busca, n), carregou ? null : h('p.nota', null, 'Parte do conteúdo não carregou. Confira a internet.'), corpo].filter(Boolean);
  }
  V.painelDuvidas = async (de) => {
    if (dlg && dlg.open) return; base = de || document.activeElement; altura = scrollY;
    dlg = h('dialog.duvidas', { 'aria-labelledby': 'dv-t', onclose: () => { const x = dlg; dlg = null; if (x) x.remove(); if (base && base.isConnected) { base.focus({ preventScroll: true }); const y = altura, volta = () => { if (base) window.scrollTo(0, y); }; volta(); requestAnimationFrame(() => requestAnimationFrame(volta)); } }, oncancel: (e) => { e.preventDefault(); fecha(true); }, onclick: (e) => { if (e.target === dlg) return fecha(true); const a = e.target.closest('a[href^="#"]'); if (a) { base = null; dlg.close(); } } });
    dlg.append(...await monta()); document.body.append(dlg); dlg.showModal(); const b = $('dv-fecha'); if (b) b.focus({ preventScroll: true });
    try { history.pushState({ duvidas: 1 }, ''); } catch (e) { /* o voltar do celular fecha a página, como antes */ }
  };
  addEventListener('popstate', () => { if (dlg && dlg.open) dlg.close(); });
})();
