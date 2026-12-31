/* Educação infantil (4 e 5 anos): quem conduz é a professora. Sem nota, sem questão e sem código. */
window.TEMAS.push(
{
  id: 'feirinha', n: 22, etapa: 'inf', titulo: 'Feirinha de fichas', resumo: 'Trocar fichas por frutas e contar até cinco', min: 30,
  bncc: ['EI03ET07', 'EI03EO03'], objetivo: 'Relacionar número e quantidade em uma brincadeira de troca.',
  historia: ['O Quinho acordou com fome. Voou, voou e achou uma feirinha.', 'Tinha maçã vermelha, banana amarela e uma melancia enorme.', 'A dona da feira disse: "Aqui a gente troca. Você me dá fichas e eu te dou frutas."', 'O Quinho olhou no bolso. Uma, duas, três, quatro, cinco fichas!', 'A maçã custava uma. A melancia custava três. E agora, o que ele leva?'],
  pausas: ['Quantas fichas o Quinho tem? Vamos contar juntos?', 'Por que será que a melancia custa mais?'],
  brinca: { tipo: 'feira', texto: 'Toque em uma fruta para trocar pelas fichas.', fichas: 5, itens: [['maca', 'Maçã', 1], ['banana', 'Banana', 1], ['laranjas', 'Laranja', 2], ['uva', 'Uva', 2], ['melancia', 'Melancia', 3]] },
  fora: { material: ['Tampinhas de garrafa, 5 por criança', 'Frutas de verdade, de brinquedo ou desenhadas', 'Cartões com 1, 2 ou 3 bolinhas'], passos: ['Monte a feirinha em uma mesa, com um cartão ao lado de cada fruta.', 'Entregue 5 tampinhas para cada criança e conte junto.', 'Metade da turma vende e metade compra. Quem vende confere as tampinhas.', 'Troque os papéis.', 'No fim, cada um desenha o que levou.'], cuidado: 'Tampinha é peça pequena. Use só com crianças de 4 anos ou mais e recolha tudo no fim. Antes de servir frutas, confira as alergias da turma.' },
  roda: ['O que você levou? Quantas fichas gastou?', 'Alguém quis uma coisa e não tinha ficha? Como se sentiu?', 'Dá para juntar as fichas com um amigo e levar a melancia?'], repara: ['Conta apontando uma ficha de cada vez.', 'Percebe que três fichas é mais que uma.', 'Espera a vez de comprar.'],
},
{
  id: 'esperinha', n: 23, etapa: 'inf', titulo: 'Escolher e esperar', resumo: 'Uma plantinha que só cresce com cuidado e tempo', min: 30,
  bncc: ['EI03ET04', 'EI03EO02'], objetivo: 'Viver a espera como parte de conseguir algo, observando uma planta crescer.',
  historia: ['O Quinho ganhou uma sementinha.', 'Colocou na terra, regou e ficou olhando. Nada aconteceu.', '"Cadê o meu morango?", ele perguntou.', 'A minhoca respondeu: "Calma! Hoje ela está dormindo. Amanhã você rega de novo."', 'O Quinho regou no outro dia. E no outro. Um dia apareceu uma folhinha!', 'Ele esperou mais um pouco. E ganhou uma porção de morangos.'],
  pausas: ['O que vocês acham que tem dentro da terra?', 'Você já esperou muito por alguma coisa? O que era?'],
  brinca: { tipo: 'planta', texto: 'Cada toque em "Regar e dormir" é um dia. O que será que acontece?' },
  fora: { material: ['Um copo por criança', 'Algodão molhado ou terra', 'Grãos de feijão', 'Uma folha com 7 quadradinhos'], passos: ['Cada criança planta o seu feijão e escreve o nome do jeito que souber.', 'Coloque os copos perto da janela.', 'Todo dia, na mesma hora, a turma olha e molha um pouquinho.', 'Cada criança desenha em um quadradinho o que viu.', 'Depois de uma semana, comparem os desenhos.'], cuidado: 'Feijão cru é peça pequena e faz mal se for engolido. Fique por perto na hora de plantar.' },
  roda: ['Foi difícil esperar? O que ajudou?', 'O que acontece se a gente esquecer de regar?', 'Que coisas demoram, mas valem a pena?'], repara: ['Lembra de regar sem ninguém pedir.', 'Nota que a planta de hoje está diferente da de ontem.', 'Fala do que sentiu enquanto esperava.'],
},
{
  id: 'cuidar', n: 24, etapa: 'inf', titulo: 'Guardar e cuidar', resumo: 'O brinquedo cuidado dura mais', min: 30,
  bncc: ['EI03ET05', 'EI03EO03'], objetivo: 'Cuidar do que é seu e do que é de todos, separando e guardando.',
  historia: ['O quarto do Quinho estava uma bagunça.', 'O carrinho estava embaixo da cama. A bola, atrás da porta.', 'Ele foi brincar com o ursinho e… pisou em um bloco. Ai!', '"Se cada coisa tiver um lugar, ninguém se machuca", disse a Tina.', 'Os dois guardaram tudo. O carrinho estava com a roda solta, e eles consertaram.', 'No outro dia, o Quinho achou todos os brinquedos bem rapidinho.'],
  pausas: ['O que está fora do lugar na nossa sala?', 'O carrinho quebrou. Joga fora ou conserta?'],
  brinca: { tipo: 'guarda', texto: 'Toque em cada brinquedo para guardar na caixa.', itens: [['carrinho', 'Carrinho'], ['bola', 'Bola'], ['urso', 'Ursinho'], ['livro', 'Livro'], ['blocos', 'Blocos']] },
  fora: { material: ['Três caixas de papelão', 'Papel e giz de cera para as etiquetas', 'Fita adesiva'], passos: ['A turma decide três grupos, como "de montar", "de ler" e "de empurrar".', 'Cada grupo de crianças desenha a etiqueta de uma caixa.', 'Coloque uma música e guardem tudo até ela acabar.', 'Separem o que está quebrado e escolham um brinquedo para consertar.', 'Repitam a música todos os dias, no fim da aula.'], cuidado: 'O conserto com tesoura ou cola quente é feito pela professora.' },
  roda: ['Por que a gente guarda os brinquedos?', 'De quem são os brinquedos da sala?', 'O que você tem em casa que já foi de outra pessoa?'], repara: ['Separa os brinquedos por algum critério e explica qual.', 'Ajuda um colega a guardar.', 'Avisa quando algo está quebrado.'],
});

/* Educação infantil, encontros novos: profissões, dividir e água. Sem nota e sem questão. */
window.TEMAS.push(
{
  id: 'profissoes', n: 40, etapa: 'inf', titulo: 'Quem faz o quê?', resumo: 'As pessoas que trabalham e as coisas que elas usam', min: 30,
  bncc: ['EI03ET05', 'EI03EO03'], objetivo: 'Conhecer trabalhos do dia a dia e separar os objetos que cada pessoa usa.',
  historia: ['O Quinho acordou com um cheirinho bom. Era pão quente!', 'O padeiro estava com as mãos cheias de farinha. "Acordei quando ainda estava escuro", ele contou.', 'Na praça, a jardineira regava uma planta. "Eu cuido para ela ficar bem verde."', 'De repente, veio um vento forte. Vuuuush! As coisas dos dois se misturaram.', 'O regador caiu perto do pão. O rolo de massa foi parar na terra.', '"Calma! Eu ajudo a separar", disse o Quinho. E agora, o que é de quem?'],
  pausas: ['O que o padeiro faz com o rolo de massa?', 'Quem trabalha enquanto a gente ainda está dormindo?'],
  brinca: { tipo: 'separa', texto: 'O vento misturou tudo. Toque em quem usa cada coisa.', grupos: ['Padeiro', 'Jardineira'], itens: [['regador', 'Regador', 1], ['pao', 'Pão', 0], ['planta2', 'Planta', 1], ['farinha', 'Farinha', 0], ['pa', 'Pá', 1], ['rolo', 'Rolo', 0]], fim: 'Tudo separado! Agora os dois podem trabalhar.' },
  fora: { material: ['Massinha e rolinhos de plástico', 'Um vaso com terra, uma pá de plástico e um regador pequeno', 'Panos ou aventais', 'Papel e giz de cera'], passos: ['Monte dois cantos: a padaria e o jardim.', 'Divida a turma. Metade faz pães de massinha, metade cuida do vaso.', 'Depois de 5 minutos, troque os grupos.', 'Leve a turma para visitar alguém que trabalha na escola. Combine antes com a pessoa.', 'Cada criança pergunta ou mostra uma coisa: o que você usa para trabalhar?', 'Na volta, desenhem a pessoa e o objeto que ela usa.'], cuidado: 'Massinha caseira leva farinha de trigo. Confira alergias e doença celíaca antes de usar. Fique por perto para ninguém levar massinha ou terra à boca. Seque a água que cair no chão e lave as mãos da turma no fim.' },
  roda: ['O que a pessoa que visitamos faz? O que ela usa?', 'O que aconteceria se ninguém fizesse esse trabalho?', 'Quem cuida da casa também trabalha?'],
  repara: ['Explica por que colocou um objeto em um grupo.', 'Faz uma pergunta para a pessoa visitada, com palavras ou gestos.', 'Fala com respeito de trabalhos diferentes.'],
},
{
  id: 'dividir', n: 41, etapa: 'inf', titulo: 'Um para mim, um para você', resumo: 'Repartir morangos até os dois pratos ficarem iguais', min: 30,
  bncc: ['EI03ET07', 'EI03EO03'], objetivo: 'Repartir uma pequena quantidade, contar cada parte e conversar sobre o que é justo.',
  historia: ['O Quinho colheu seis morangos bem vermelhos.', 'A Tina chegou. "Hum, que cheiro gostoso!"', 'O Quinho colocou cinco no prato dele e um no prato da Tina.', 'A Tina olhou para o prato dela. Olhou para o dele. E ficou quietinha.', '"Já sei!", disse o Quinho. "Um para mim, um para você. Um para mim, um para você…"', 'Quando os morangos acabaram, os dois contaram. Quantos cada um ganhou?'],
  pausas: ['Por que a Tina ficou quietinha?', 'Como o Quinho pode repartir para os dois ficarem contentes?'],
  brinca: { tipo: 'reparte', texto: 'Toque em um prato para colocar um morango. Deixe os dois pratos iguais.', item: 'morango', nome: ['morango', 'morangos'], quantos: 6, pratos: ['Quinho', 'Tina'], fim: 'Três para o Quinho e três para a Tina. Os dois têm igual!' },
  fora: { material: ['Blocos grandes de montar, 6 por dupla', 'Dois pratos de plástico por dupla', 'Um bloco a mais para cada dupla'], passos: ['Forme duplas. Entregue 6 blocos e dois pratos.', 'A dupla reparte falando: "Um para mim, um para você".', 'Contem juntos os blocos de cada prato.', 'Entregue o bloco a mais. Pergunte: e agora, o que fazemos com este?', 'Ouça as ideias. Pode ficar no meio, virar um brinquedo dos dois ou ir para outra dupla.', 'Cada criança desenha os dois pratos.'], cuidado: 'Use blocos grandes, que não cabem na boca. Se trocar por frutas, confira as alergias, corte uvas e morangos em quatro partes, no comprido, e sirva com todos sentados.' },
  roda: ['Como vocês sabem que ficou igual?', 'O que fizeram com o bloco que sobrou?', 'Tem coisa que a gente não quer dividir? Como dizer isso com carinho?'],
  repara: ['Entrega um de cada vez, alternando os pratos.', 'Conta os dois pratos para conferir.', 'Escuta a ideia do colega sobre o bloco que sobrou.'],
},
{
  id: 'agua', n: 42, etapa: 'inf', titulo: 'Fechar a torneira', resumo: 'Usar só o que precisa e desligar o resto', min: 30,
  bncc: ['EI03ET04', 'EI03EO02'], objetivo: 'Perceber quando algo ficou ligado à toa, agir para desligar e registrar o que viu.',
  historia: ['Plim, plim, plim. O Quinho ouviu um barulhinho.', 'Era a torneira do banheiro, aberta e sem ninguém!', 'Ele fechou bem fechadinha. O barulho parou.', 'Na sala, a televisão falava sozinha. A lâmpada brilhava, e era dia claro.', '"Se ninguém está usando, pode descansar", disse a Tina.', 'Os dois desligaram tudo. Depois foram brincar lá fora, no sol.'],
  pausas: ['Que barulho faz a água pingando? Vamos imitar?', 'O que está ligado na nossa sala agora? Alguém está usando?'],
  brinca: { tipo: 'apaga', texto: 'Ninguém está usando. Toque para fechar ou desligar.', itens: [['torneira', 'Torneira', 'Torneira fechada. A água parou de cair.'], ['lampada', 'Lâmpada', 'Lâmpada apagada. O sol já clareia a sala.'], ['televisao', 'Televisão', 'Televisão desligada. Que silêncio gostoso!']], fim: 'Tudo descansando! O que você quer fazer agora?' },
  fora: { material: ['Um balde ou uma bacia', 'Fita adesiva colorida', 'Copos de plástico', 'Pano para o chão', 'Papel e giz de cera'], passos: ['Coloque o balde embaixo da torneira.', 'Uma criança faz de conta que escova os dentes, com a torneira aberta. A turma conta até 10.', 'Marque com a fita a altura da água.', 'Tire a água com os copos e regue as plantas. Repita a brincadeira com a torneira fechada na hora de escovar.', 'Marque de novo e compare as duas fitas.', 'Cada criança desenha os dois baldes. Depois, a turma escolhe o ajudante da torneira do dia.'], cuidado: 'Água no chão escorrega. Seque na hora. Nunca deixe uma criança sozinha perto do balde com água e esvazie o balde no fim. Tomada e fio são só com adulto. Ninguém mexe em interruptor com a mão molhada.' },
  roda: ['Em qual balde ficou mais água? Por quê?', 'Para que a gente precisa de água todos os dias?', 'O que você consegue fechar ou apagar sem ajuda? E o que precisa de um adulto?'],
  repara: ['Fecha a torneira depois de usar, sem ninguém pedir.', 'Mostra no desenho qual balde tem mais água.', 'Pede ajuda quando não alcança ou quando há tomada por perto.'],
});

/* Educação infantil: sem questões. A professora observa e conversa. */

/* Apoio ao professor, educação infantil: 6 encontros. São pistas de observação, sem nota. */
Object.assign(window.APOIO = window.APOIO || {}, {
  feirinha: {
    erros: [['Conta rápido e pula fichas.', 'Peça para mover cada tampinha enquanto fala o número.'], ['Entrega uma ficha por qualquer fruta.', 'Coloque uma tampinha em cima de cada bolinha do cartão. A troca acontece quando todas estão cobertas.'], ['Fica triste porque não conseguiu a melancia.', 'Dê nome ao que ela sente. Depois pergunte se um amigo quer juntar fichas.']],
    facil: 'Use só 3 fichas e frutas que custam uma. A criança troca uma de cada vez.',
    mais: 'Peça para gastar as 5 fichas de dois jeitos diferentes e desenhar cada jeito.',
    casa: { t: 'Vamos contar juntos', p: 'Escolham cinco objetos grandes, como almofadas ou sapatos. Contem apontando um por um.' },
    conversa: 'Se você tivesse uma feirinha, o que teria nela?' },
  esperinha: {
    erros: [['Mexe na terra para ver se o feijão nasceu.', 'Deixe um copo transparente só para olhar. Os outros ficam descansando.'], ['Rega demais para crescer mais rápido.', 'Combine uma colher de água por dia. Mostre um algodão úmido e um encharcado.'], ['Fica chateada porque o seu feijão não brotou.', 'Diga que algumas sementes não nascem. Plante outra com ela e deixe alguns copos de reserva.']],
    facil: 'Cuide de uma planta só, da turma toda. Cada dia uma criança rega com a sua ajuda.',
    mais: 'Meça a planta com uma tira de papel a cada dois dias. Cole as tiras lado a lado e compare.',
    casa: { t: 'Olhar o tempo passar', p: 'Escolham algo que muda aos poucos, como a sombra na janela. Olhem de manhã e à tarde e contem o que mudou.' },
    conversa: 'O que cresce devagarinho?' },
  cuidar: {
    erros: [['Joga tudo na primeira caixa que vê.', 'Mostre a etiqueta e pergunte: este combina com qual desenho?'], ['Diz "não fui eu que baguncei" e não guarda.', 'Conte que os brinquedos são da turma. Convide para guardar um só, junto com você.'], ['Quer jogar fora o brinquedo quebrado.', 'Olhem juntos o que quebrou. Decidam se dá para consertar ou usar de outro jeito.']],
    facil: 'Use duas caixas e poucos brinquedos. Guarde o primeiro de cada grupo como exemplo.',
    mais: 'Peça para inventar outra forma de separar os mesmos brinquedos, como por cor ou tamanho.',
    casa: { t: 'Um lugar para cada coisa', p: 'Escolha um objeto seu e dê um lugar para ele. Guarde ali depois de usar, por três dias.' },
    conversa: 'Onde moram os brinquedos da nossa sala?' },
  profissoes: {
    erros: [['Diz que um trabalho é só de homem ou só de mulher.', 'Mostre exemplos variados. Diga que padeira e jardineiro também existem.'], ['Coloca o objeto no grupo de que mais gosta.', 'Pergunte: quem usa isto para trabalhar? Se a explicação fizer sentido, aceite.'], ['Acha que quem cuida da casa não trabalha.', 'Liste o que precisa ser feito em uma casa. Pergunte quem faz e quanto tempo leva.']],
    facil: 'Use objetos de verdade, um de cada vez. A criança pega, imita o uso e só depois escolhe o grupo.',
    mais: 'Crie um terceiro canto, como o correio ou a cozinha. A turma decide quais objetos ele precisa.',
    casa: { t: 'Imite e adivinhe', p: 'Faça de conta que está trabalhando, sem falar. Quem estiver com você tenta adivinhar o trabalho.' },
    conversa: 'Quem já trabalhou hoje para a nossa escola funcionar?' },
  dividir: {
    erros: [['Fica com mais e diz que está igual.', 'Coloque os blocos dos dois pratos em filas, lado a lado. Pergunte o que ela vê.'], ['Olha o espaço ocupado e não a quantidade.', 'Espalhe três blocos em um prato e junte três no outro. Contem os dois.'], ['Não quer dividir.', 'Aceite o sentimento e ofereça outra saída, como usar um de cada vez. Dividir à força não ensina.']],
    facil: 'Comece com 4 blocos. Segure os dois pratos perto da criança e fale junto: "Um para mim, um para você".',
    mais: 'Traga um terceiro prato. Os mesmos 6 blocos agora são para três. Quantos ficam em cada um?',
    casa: { t: 'Um para cada', p: 'Ajude a colocar uma colher ou um guardanapo para cada pessoa. Conte as pessoas primeiro.' },
    conversa: 'Como a gente reparte uma coisa para todo mundo ficar contente?' },
  agua: {
    erros: [['Quer apagar tudo, até o que alguém está usando.', 'Ensine a pergunta: tem alguém usando? Só depois desliga.'], ['Fecha a torneira pela metade e ela continua pingando.', 'Parem para escutar. Se ainda faz "plim", falta fechar mais um pouquinho.'], ['Evita beber água ou lavar as mãos para economizar.', 'Diga que beber e se lavar são importantes. A gente só fecha a água que cai sem uso.']],
    facil: 'Use só a torneira. Faça com a criança o gesto de abrir e fechar, primeiro no ar e depois na pia.',
    mais: 'Conte com copos a água que ficou em cada balde. Registre com um risquinho por copo.',
    casa: { t: 'Patrulha do desliga', p: 'Com um adulto, dê uma volta pela casa. Se achar uma luz acesa sem uso, avise ou apague.' },
    conversa: 'De onde vem a água que sai da torneira?' },
});

