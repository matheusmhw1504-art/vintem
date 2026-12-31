/* Investimentos: dados de mercado, leitura, perfil e regras de bolso. Educação, e não recomendação.
   preco, ano e taxas são o retrato de partida (30/12/2026) para quando a busca diária falhar.
   Os textos não citam cotação nem taxa do dia. null = não achei em fontes que concordassem. */
window.INVESTIR = {
  data: '2026-12-30',
  taxas: [
    { id: 'selic', nome: 'Selic', valor: '13,75% ao ano', em: 'decisão de 09/12/2026',
      oque: 'É a taxa básica de juros do Brasil, definida pelo Banco Central.',
      usa: 'Serve de régua: mostra quanto rende, mais ou menos, o dinheiro emprestado ao governo com pouco risco.',
      fonte: 'Banco Central, ata da 283ª reunião do Copom', url: 'https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf' },
    { id: 'cdi', nome: 'CDI', valor: '13,65% ao ano', em: 'dezembro de 2026',
      oque: 'É a taxa dos empréstimos de um dia entre bancos, e anda colada na Selic.',
      usa: 'Muita renda fixa paga uma porcentagem do CDI, então ele ajuda a comparar uma aplicação com outra.',
      fonte: 'Dados de Mercado', url: 'https://www.dadosdemercado.com.br/indices/cdi' },
    { id: 'ipca', nome: 'IPCA', valor: '4,82% em 12 meses', em: 'novembro de 2026',
      oque: 'É o índice oficial de inflação, calculado pelo IBGE com uma cesta de produtos e serviços.',
      usa: 'Mostra quanto o dinheiro precisa render só para continuar comprando as mesmas coisas.',
      fonte: 'IBGE', url: 'https://ftp.ibge.gov.br/Precos_Indices_de_Precos_ao_Consumidor/IPCA/Fasciculo_Indicadores_IBGE/ipca-inpc_202611caderno.pdf' },
    { id: 'dolar', nome: 'Dólar', valor: 'R$ 5,68', em: 'PTAX de 30/12/2026',
      oque: 'É quanto custa um dólar em reais. Aqui aparece a PTAX, a média oficial do dia.',
      usa: 'Ajuda a entender investimentos ligados ao exterior: eles mudam com o ativo e também com o câmbio.',
      fonte: 'Banco Central, série 1', url: 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados/ultimos/10?formato=json' },
    { id: 'ibov', nome: 'Ibovespa', valor: '168.104 pontos', em: '30/12/2026',
      oque: 'É o índice que resume o desempenho das ações mais negociadas da bolsa brasileira.',
      usa: 'Serve para saber se uma ação andou junto com a bolsa ou na direção contrária.',
      fonte: 'InfoMoney, fechamento do dia', url: 'https://infomoney.com.br/mercados/ibovespa-abertura-fechamento-30122026' },
  ],
  anos: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  parcial: 'O ano de 2026 ainda não está fechado em todas as linhas: a inflação vai até novembro, a bolsa dos Estados Unidos até 29/12, o CDI até o fim de dezembro e o Ibovespa até o último pregão, em 30/12.',
  series: {
    cdi: { nome: 'CDI (renda fixa)', cor: 'fixa', v: [13.26, 13.99, 9.93, 6.41, 5.95, 2.75, 4.44, 12.38, 13.03, 10.89, 14.33, 13.86],
      fonte: 'Numerando, com a série 4391 do Banco Central', url: 'https://numerando.com.br/indices/cdi/tabela-completa' },
    ibov: { nome: 'Ibovespa (bolsa brasileira)', cor: 'ibov', v: [-13.31, 38.93, 26.86, 15.03, 31.58, 2.92, -11.93, 4.69, 22.28, -10.36, 33.95, 4.33],
      fonte: 'Mais Retorno; 2026 pelo fechamento de 30/12 na InfoMoney', url: 'https://maisretorno.com/indice/ibov' },
    sp500: { nome: 'Bolsa dos Estados Unidos, em reais', cor: 'sp500', v: [49.04, -6.55, 23.66, 12.00, 36.78, 52.65, 38.22, -23.43, 17.18, 59.91, 4.75, 12.77],
      fonte: 'Conta da Vintém com S&P 500 (Slickcharts) e dólar PTAX', url: 'https://www.slickcharts.com/sp500/returns/details', urlDolar: 'https://trivisiontechglobal.com/pt/economia/dolar/' },
    ipca: { nome: 'IPCA (inflação)', cor: 'ipca', v: [10.67, 6.29, 2.95, 3.75, 4.31, 4.52, 10.06, 5.79, 4.62, 4.83, 4.26, 4.47],
      fonte: 'IBGE (2022 a 2026) e Numerando, com a série 433 do Banco Central (2015 a 2021)', url: 'https://numerando.com.br/indices/ipca/tabela-completa' },
    poupanca: { nome: 'Poupança', cor: 'poupanca', v: [8.07, 8.30, 6.61, 4.62, 4.26, 2.11, 2.99, 7.90, 8.04, 7.03, 8.26, 8.24],
      fonte: 'Brasil Indicadores, regra atual da poupança', url: 'https://brasilindicadores.com.br/poupanca/' },
  },
  metodo: 'Bolsa dos Estados Unidos em reais: retorno total do S&P 500, com dividendos reinvestidos, multiplicado pela variação do dólar PTAX de venda entre o último dia útil de um ano e o do ano seguinte. Em 2026, a conta para em 29/12. O Ibovespa também é um índice de retorno total, então as duas linhas se comparam. Nenhuma linha desconta imposto nem taxa.',
  etfs: [
    { cod: 'IVVB11', nome: 'iShares S&P 500', segue: 'S&P 500, em reais', dentro: 'Cerca de 500 grandes empresas dos Estados Unidos, de vários setores.',
      preco: 473.35, em: '30/12/2026', ano: 11.59, base2025: 424.19, taxa: '0,23% ao ano',
      repara: 'O preço muda com as empresas e com o dólar, e às vezes um puxa para cima e o outro para baixo.',
      fonte: 'B3 Bora Investir (preço) e BlackRock (taxa)', url: 'https://borainvestir.b3.com.br/cotacoes/etfs/IVVB11/', urlTaxa: 'https://www.blackrock.com/br/products/251902/ishares-sp-500-fi-em-cotas-de-fundo-de-ndice-inv-no-exterior-fund' },
    { cod: 'GOLD11', nome: 'Trend Ouro', segue: 'Preço do ouro em dólar (LBMA)', dentro: 'Investimento que acompanha o ouro, sem empresas nem lucros.',
      preco: 20.92, em: '30/12/2026', ano: -15.54, base2025: 24.77, taxa: '0,55% ao ano',
      repara: 'Ouro não paga juro nem dividendo: o resultado vem só da mudança de preço e do dólar.',
      fonte: 'B3 (preço) e ETFs Brasil (taxa)', url: 'https://borainvestir.b3.com.br/cotacoes/etfs/GOLD11/', urlTaxa: 'https://www.etfsbrasil.com.br/etfs/gold11' },
    { cod: 'BOVA11', nome: 'iShares Ibovespa', segue: 'Ibovespa', dentro: 'As ações mais negociadas da bolsa brasileira, com mais peso para as maiores.',
      preco: 165.71, em: '30/12/2026', ano: 4.88, base2025: 158.00, taxa: '0,10% ao ano',
      repara: 'São dezenas de empresas, mas poucas pesam muito: bancos, petróleo e mineração mexem bastante no resultado.',
      fonte: 'B3 (preço) e BlackRock (taxa)', url: 'https://borainvestir.b3.com.br/cotacoes/etfs/BOVA11/', urlTaxa: 'https://www.blackrock.com/br/products/251816/ishares-ibovespa-fundo-de-ndice-fund' },
    { cod: 'HASH11', nome: 'Hashdex Nasdaq Crypto Index', segue: 'Nasdaq Crypto Index', dentro: 'Uma cesta de criptoativos escolhida pelas regras do índice.',
      preco: 36.70, em: '30/12/2026', ano: -44.18, base2025: 65.75, taxa: '1,30% ao ano',
      repara: 'As altas e as quedas costumam ser muito maiores que as da bolsa, e não há lucro de empresa por trás.',
      fonte: 'B3 (preço) e Hashdex (taxa)', url: 'https://borainvestir.b3.com.br/cotacoes/etfs/HASH11/', urlTaxa: 'https://hashdex.com/pt-BR/products/hash11/fees-and-taxation' },
    { cod: 'LFTB11', nome: 'Investo Tesouro 760 dias', segue: 'MarketVector Brazil Treasury 760 Day', dentro: 'Títulos do governo: a maior parte em Tesouro Selic e uma parte menor em Tesouro IPCA+.',
      preco: 131.44, em: '30/12/2026', ano: 13.69, base2025: 115.61, taxa: '0,19% ao ano',
      repara: 'É renda fixa dentro de um ETF: oscila pouco, mas a parte ligada à inflação pode ter dias de queda.',
      fonte: 'B3 Bora Investir (preço) e ETFs Brasil (taxa)', url: 'https://borainvestir.b3.com.br/cotacoes/etfs/LFTB11/', urlTaxa: 'https://etfsbrasil.com.br/etfs/lftb11' },
    { cod: 'B5P211', nome: 'It Now IMA-B 5 P2', segue: 'IMA-B 5 P2', dentro: 'Títulos do governo que pagam a inflação mais um juro, com prazo de até cinco anos.',
      preco: 118.10, em: '30/12/2026', ano: 16.17, base2025: 101.66, taxa: '0,20% ao ano',
      repara: 'O preço cai quando os juros do mercado sobem, mesmo sendo título do governo.',
      fonte: 'B3 Bora Investir (preço) e ETFs Brasil (taxa)', url: 'https://borainvestir.b3.com.br/cotacoes/etfs/B5P211/', urlTaxa: 'https://etfsbrasil.com.br/etfs/b5p211' },
  ],
  empresas: [
    { cod: 'VALE3', nome: 'Vale', faz: 'Tira minério de ferro e outros metais do solo e vende, principalmente para fábricas de aço.',
      preco: 54.06, em: '30/12/2026', ano: -24.87, base2025: 71.96, pl: null, dy: null, emInd: null,
      mexe: 'O preço do minério no mundo, a procura da China por aço e o dólar.',
      fonte: 'SpaceMoney; fechamento conferido na Suno', url: 'https://www.spacemoney.com.br/ibovespa-ibov/vale-vale3/', fonteBase: 'Investidor10', urlBase: 'https://investidor10.com.br/acoes/VALE3/' },
    { cod: 'ITUB4', nome: 'Itaú Unibanco', faz: 'Empresta dinheiro a juros maiores do que paga a quem deposita e cobra tarifas e serviços.',
      preco: 39.47, em: '30/12/2026', ano: 0.61, base2025: 39.23, pl: 9.1, dy: null, emInd: '30/12/2026',
      mexe: 'A taxa de juros, a quantidade de gente que atrasa pagamentos e o ritmo da economia.',
      fonte: 'SpaceMoney', url: 'https://www.spacemoney.com.br/cotacoes/itub4/', fonteBase: 'InfoMoney, com dados da Quantum', urlBase: 'https://www.infomoney.com.br/mercados/quanto-renderam-r-10-mil-investidos-no-itau-itub4-em-janeiro-de-2026/', fonteInd: 'Status Invest', urlInd: 'https://statusinvest.com.br/acoes/itub4' },
    { cod: 'PETR4', nome: 'Petrobras', faz: 'Produz petróleo e gás, transforma em combustível e vende.',
      preco: 41.80, em: '30/12/2026', ano: 35.63, base2025: 30.82, pl: 3.8, dy: null, emInd: '30/12/2026',
      mexe: 'O preço do petróleo no mundo, o dólar e as decisões do governo, que controla a empresa.',
      fonte: 'SpaceMoney; fechamento conferido na Suno', url: 'https://www.spacemoney.com.br/cotacoes/petr4/', fonteBase: 'Investidor10', urlBase: 'https://investidor10.com.br/acoes/PETR4/', fonteInd: 'SpaceMoney', urlInd: 'https://www.spacemoney.com.br/cotacoes/petr4/' },
    { cod: 'AXIA3', nome: 'Axia Energia (antiga Eletrobras)', faz: 'Gera energia, a maior parte em usinas hidrelétricas, e transporta por linhas de transmissão.',
      preco: 49.52, em: '30/12/2026', ano: -2.15, base2025: 50.61, pl: null, dy: null, emInd: null,
      mexe: 'O preço da energia, a quantidade de chuva nos reservatórios e as regras do setor elétrico.',
      fonte: 'Status Invest', url: 'https://statusinvest.com.br/acoes/axia3', fonteBase: 'Investidor10', urlBase: 'https://investidor10.com.br/acoes/axia3/' },
    { cod: 'SBSP3', nome: 'Sabesp', faz: 'Leva água tratada e coleta esgoto em cidades de São Paulo e cobra por isso na conta.',
      preco: 27.67, em: '30/12/2026', ano: 3.89, base2025: 26.63, pl: null, dy: null, emInd: null,
      mexe: 'As tarifas autorizadas pela agência reguladora, os gastos com obras e a taxa de juros.',
      fonte: 'SpaceMoney', url: 'https://www.spacemoney.com.br/cotacoes/sbsp3/', fonteBase: 'Calculado com a variação no ano da SpaceMoney, já ajustado à divisão de cada ação em cinco', urlBase: 'https://www.spacemoney.com.br/cotacoes/sbsp3/' },
    { cod: 'BBDC4', nome: 'Bradesco', faz: 'Ganha com juros de empréstimos, tarifas, cartões e seguros.',
      preco: 14.01, em: '30/12/2026', ano: -22.98, base2025: 18.19, pl: 5.9, dy: null, emInd: '30/12/2026',
      mexe: 'A taxa de juros, os atrasos nos pagamentos e a comparação do lucro com o de outros bancos.',
      fonte: 'SpaceMoney', url: 'https://www.spacemoney.com.br/cotacoes/bbdc4/', fonteBase: 'Calculado com a variação no ano da SpaceMoney', urlBase: 'https://www.spacemoney.com.br/cotacoes/bbdc4/', fonteInd: 'Status Invest', urlInd: 'https://statusinvest.com.br/acoes/bbdc4' },
    { cod: 'B3SA3', nome: 'B3', faz: 'É a dona da bolsa brasileira: cobra tarifas de quem negocia, registra e guarda investimentos.',
      preco: 15.45, em: '30/12/2026', ano: 11.23, base2025: 13.89, pl: 13.7, dy: null, emInd: '30/12/2026',
      mexe: 'O volume de negócios na bolsa, que costuma cair quando os juros sobem e a renda fixa atrai mais gente.',
      fonte: 'Status Invest', url: 'https://statusinvest.com.br/acoes/b3sa3', fonteBase: 'Calculado com a variação no ano da SpaceMoney', urlBase: 'https://www.spacemoney.com.br/cotacoes/b3sa3/', fonteInd: 'Status Invest', urlInd: 'https://statusinvest.com.br/acoes/b3sa3' },
  ],
  criterio: {
    etfs: 'São os seis ETFs com mais investidores na B3 em novembro de 2026, segundo a própria bolsa. Estar aqui mostra que muita gente tem, e não que seja bom.',
    empresas: 'São as sete companhias de maior peso na carteira do Ibovespa que valeu de 08/09 a 31/12/2026, com uma ação por companhia. O peso vem do tamanho e da negociação, e não de qualidade.',
    fonteEtfs: 'B3', urlEtfs: 'https://www.b3.com.br/pt_br/noticias/b3-alcanca-1-milhao-de-investidores-em-etfs.htm',
    fonteEmpresas: 'B3 (cinco maiores pesos) e InvesTalk BB (lista completa)', urlEmpresas: 'https://www.b3.com.br/pt_br/noticias/ibovespa-8AA8D0CDA023AA8301A08263E30959C0.htm', urlLista: 'https://investalk.bb.com.br/noticias/mercado/ibovespa-saiba-quem-fica-e-quem-sai-no-indice-de-setembro-a-dezembro26',
  },
  ler: [
    { t: 'Preço por cota ou ação', p: 'É quanto custa um pedaço da empresa ou do fundo. O preço sozinho não diz se está caro, porque cada empresa se divide em uma quantidade diferente de pedaços.',
      engano: 'Achar que uma ação de R$ 10 é mais barata que uma de R$ 50. Uma pizza cortada em mais fatias tem fatias menores, e a pizza é a mesma.' },
    { t: 'P/L (preço sobre lucro)', p: 'Divide o preço da ação pelo lucro por ação em um ano. Se o preço é R$ 20 e o lucro é R$ 2, o P/L é 10: seriam dez anos desse lucro para somar o preço.',
      engano: 'Tratar P/L baixo como pechincha. Ele pode estar baixo porque o mercado espera lucro menor. E um lucro que caiu por um motivo passageiro faz o P/L disparar sem a ação ter subido.' },
    { t: 'Dividend yield', p: 'Divide o que a empresa pagou aos sócios em 12 meses pelo preço da ação. Se ela pagou R$ 2 e a ação custa R$ 40, dá 5%.',
      engano: 'Pensar que é um rendimento garantido. O número olha para trás, e sobe também quando o preço cai. Sites diferentes contam pagamentos diferentes e mostram valores que não batem.' },
    { t: 'Variação no ano', p: 'Mostra quanto o preço mudou desde o último pregão do ano anterior. Aqui ela não inclui os dividendos pagos no caminho.',
      engano: 'Usar a variação passada como previsão. Quem subiu muito pode cair, e o número não conta por que subiu.' },
    { t: 'Taxa de administração', p: 'É o que o fundo cobra por ano sobre todo o dinheiro aplicado, tenha ganhado ou perdido. O desconto já sai do valor da cota, aos poucos.',
      engano: 'Achar que 1% é pouco. A taxa cai sobre o total, todo ano, e o que ela leva também deixa de render.' },
    { t: 'Liquidez', p: 'É a facilidade de vender rápido sem precisar baixar o preço. Quanto mais negócios por dia, mais fácil achar comprador.',
      engano: 'Confundir liquidez com segurança. Dá para vender na hora uma ação que caiu pela metade. O dinheiro sai rápido, e sai menor.' },
  ],
  historias: [
    { t: 'A ação que perdeu 77% em um dia', p: 'Em 11 de janeiro de 2023, a ação da Americanas fechou a R$ 12,00. Em seguida, a empresa contou que havia cerca de R$ 20 bilhões em problemas na contabilidade. No dia seguinte, a ação fechou a R$ 2,72. Quem tinha R$ 1.000 ficou com cerca de R$ 227.',
      licao: 'Uma empresa conhecida também pode esconder problemas. Quem tinha só essa ação perdeu mais de três quartos do dinheiro em um dia. Quem tinha muitas perdeu um pedaço.',
      fonte: 'CNN Brasil e B3 Bora Investir', url: 'https://www.cnnbrasil.com.br/economia/investimentos/acoes-da-americanas-despencam-quase-80-apos-anuncio-de-rombo-de-r-20-bilhoes/' },
    { t: 'Nove anos para voltar ao mesmo lugar', p: 'Em 20 de maio de 2008, o Ibovespa fechou em 73.516 pontos. Veio a crise mundial e, em 27 de outubro, ele estava em 29.435, uma queda de 60%. O índice só passou o recorde antigo em 11 de setembro de 2017.',
      licao: 'A bolsa voltou, mas levou mais de nove anos, sem contar a inflação do período. Dinheiro com data marcada não aguenta uma espera dessas.',
      fonte: 'Times Brasil', url: 'https://timesbrasil.com.br/investimentos/bolsa/queda-de-18-veja-quanto-tempo-o-ibovespa-levou-para-se-recuperar-de-outros-tombos-e-onde-especialistas-veem-oportunidades/' },
    { t: 'A poupança que cresceu e comprou menos', p: 'Em 2021, a poupança rendeu 2,99%, e os preços subiram 10,06%. Quem começou o ano com R$ 1.000 terminou com R$ 1.029,90. Para comprar as mesmas coisas, precisaria de R$ 1.100,60. O poder de compra caiu cerca de 6,4%.',
      licao: 'O saldo nunca diminuiu na tela, e mesmo assim houve perda. Todo rendimento precisa ser comparado com a inflação.',
      fonte: 'Brasil Indicadores (poupança) e Numerando (IPCA)', url: 'https://brasilindicadores.com.br/poupanca/', url2: 'https://numerando.com.br/indices/ipca/tabela-completa' },
    { t: 'O título do governo que caiu 11%', p: 'Entre 3 de janeiro e 6 de dezembro de 2022, o preço do Tesouro IPCA+ 2045 caiu 11,61%. Os juros do mercado subiram, e o título antigo, que pagava menos, passou a valer menos. Quem tinha comprado em janeiro e vendeu em dezembro perdeu. Quem espera o vencimento recebe a taxa combinada na compra.',
      licao: 'Renda fixa tem regra fixa, e não preço fixo. Prazo muito longo combina com dinheiro que pode esperar.',
      fonte: 'Money Times', url: 'https://www.moneytimes.com.br/tesouro-direto-veja-o-titulo-publico-que-mais-caiu-em-2022-com-perda-acima-de-11/' },
  ],
  quiz: [
    { eixo: 'pode', p: 'Você juntou um dinheiro. Para que ele serve?',
      o: [{ t: 'Já tenho uma conta para pagar com ele', n: 0 }, { t: 'Algo que quero no próximo ano', n: 1 }, { t: 'Um plano para daqui a três ou quatro anos', n: 2 }, { t: 'Não tem data, pode ficar muitos anos', n: 3 }],
      porque: 'O prazo diz se dá tempo de esperar uma queda passar.' },
    { eixo: 'pode', p: 'Imagine que o celular quebra hoje. De onde sairia o dinheiro do conserto?',
      o: [{ t: 'Só desse dinheiro que eu ia investir', n: 0 }, { t: 'De uma parte dele', n: 1 }, { t: 'De outro dinheiro, mas ficaria apertado', n: 2 }, { t: 'De uma reserva separada para isso', n: 3 }],
      porque: 'Sem reserva, um imprevisto obriga a vender na hora errada.' },
    { eixo: 'pode', p: 'Se esse dinheiro ficasse preso por um ano, o que aconteceria?',
      o: [{ t: 'Faltaria para algo importante', n: 0 }, { t: 'Eu teria de pedir emprestado em algum momento', n: 1 }, { t: 'Eu adiaria algumas vontades', n: 2 }, { t: 'Nada mudaria no meu dia a dia', n: 3 }],
      porque: 'Quem depende do dinheiro não pode esperar, mesmo que queira.' },
    { eixo: 'pode', p: 'De quem é o dinheiro e quem conta com ele?',
      o: [{ t: 'Outras pessoas contam com ele', n: 0 }, { t: 'É meu, mas já prometi uma parte', n: 1 }, { t: 'É meu, e combinei o uso com alguém', n: 2 }, { t: 'É meu, e ninguém conta com ele', n: 3 }],
      porque: 'Uma perda que atinge outras pessoas pesa mais que uma perda só sua.' },
    { eixo: 'aguenta', p: 'Você investiu R$ 100. Um mês depois, aparecem R$ 80. O que você faz?',
      o: [{ t: 'Tiro tudo para não perder mais', n: 0 }, { t: 'Tiro uma parte e fico de olho', n: 1 }, { t: 'Espero e tento entender o motivo', n: 2 }, { t: 'Sigo o plano, porque já esperava quedas', n: 3 }],
      porque: 'Quem vende no susto transforma uma queda em perda.' },
    { eixo: 'aguenta', p: 'Quanto você conseguiria explicar sobre a diferença entre renda fixa e ações?',
      o: [{ t: 'Ainda não sei explicar', n: 0 }, { t: 'Sei o nome, mas me enrolo', n: 1 }, { t: 'Explico a ideia com um exemplo', n: 2 }, { t: 'Explico os riscos das duas', n: 3 }],
      porque: 'Risco que a gente não entende é risco que a gente não vê.' },
    { eixo: 'aguenta', p: 'Você já acompanhou algo que sobe e desce de valor, mesmo em um jogo ou simulador?',
      o: [{ t: 'Nunca acompanhei', n: 0 }, { t: 'Olhei algumas vezes', n: 1 }, { t: 'Acompanhei por alguns meses', n: 2 }, { t: 'Acompanhei e passei por uma queda grande', n: 3 }],
      porque: 'Ver uma queda de perto ensina como a gente reage de verdade.' },
    { eixo: 'aguenta', p: 'Sua turma vai vender lanche. Qual combinado você prefere para a sua parte?',
      o: [{ t: 'R$ 30 garantidos, venda o que vender', n: 0 }, { t: 'R$ 20 garantidos e um pouco das vendas', n: 1 }, { t: 'R$ 10 garantidos e uma parte maior das vendas', n: 2 }, { t: 'Só uma parte das vendas: pode dar zero ou R$ 80', n: 3 }],
      porque: 'Mostra se você troca um resultado certo por um incerto e se dorme bem com isso.' },
  ],
  perfis: {
    conservador: { nome: 'Conservador', frase: 'Hoje, para você, não perder importa mais do que ganhar muito.',
      forte: 'Protege o dinheiro que tem data e não se assusta à toa.',
      cuidado: 'Dinheiro parado perde para a inflação. Confira sempre o ganho real.',
      estuda: ['Tesouro Selic, CDB e garantia do FGC', 'Inflação e ganho real', 'Reserva de emergência e liquidez'],
      partida: { fixa: 90, ibov: 5, sp500: 5 } },
    moderado: { nome: 'Moderado', frase: 'Você aceita alguma oscilação, desde que a maior parte fique protegida.',
      forte: 'Consegue esperar e combina segurança com crescimento.',
      cuidado: 'Um ano bom dá vontade de arriscar mais. Decida a divisão antes e mantenha.',
      estuda: ['ETF e índice: o que há dentro', 'Diversificação e peso de cada parte', 'Como voltar à divisão combinada'],
      partida: { fixa: 75, ibov: 15, sp500: 10 } },
    arrojado: { nome: 'Arrojado', frase: 'Você tem tempo e aguenta ver o valor cair sem abandonar o plano.',
      forte: 'O prazo longo dá espaço para atravessar anos ruins.',
      cuidado: 'Aguentar risco não protege da perda. Aposta em uma empresa só continua sendo concentração.',
      estuda: ['Como ler o balanço de uma empresa', 'Câmbio e investimentos no exterior', 'Quedas históricas e tempo de recuperação'],
      partida: { fixa: 50, ibov: 30, sp500: 20 } },
  },
  regras: [
    { t: 'Reserva antes de investir', diz: 'Junte primeiro o que paga alguns meses de despesas. Só depois pense em risco.',
      vem: 'O guia de planejamento financeiro do Portal do Investidor, do governo federal, fala em 6 a 12 meses do custo de vida.',
      falha: 'O número de meses muda com a vida de cada um. Quem mora com a família pode precisar de menos, e quem tem renda incerta, de mais.',
      fonte: 'Portal do Investidor (gov.br)', url: 'https://www.gov.br/investidor/pt-br/educacional/publicacoes-educacionais/guias/guia-de-planejamento-financeiro/guia-planejamento-financeiro.pdf/@@download/file' },
    { t: '100 menos a idade', diz: 'Subtraia a sua idade de 100. O resultado seria a porcentagem em ações.',
      vem: 'É uma regra popular há décadas, pensada para a aposentadoria. Não encontramos quem a criou.',
      falha: 'Para quem tem 16 anos, daria 84% em ações, sem perguntar se há reserva, prazo ou estômago para quedas. Idade sozinha não define perfil.',
      fonte: 'justETF', url: 'https://www.justetf.com/en/academy/100-minus-age-rule.html' },
    { t: 'Entre 25% e 75%', diz: 'Nunca menos de 25% nem mais de 75% em ações. O resto fica em renda fixa.',
      vem: 'Benjamin Graham, no livro O Investidor Inteligente. A versão mais simples dele é metade em cada lado.',
      falha: 'Foi escrita para adultos dos Estados Unidos, com reserva formada e outros juros. A faixa é larga e não diz onde ficar.',
      fonte: 'Novel Investor, notas do livro', url: 'https://novelinvestor.com/notes/the-intelligent-investor-by-benjamin-graham/' },
    { t: 'Um quarto em renda variável', diz: 'De cada R$ 100 investidos, R$ 25 iriam para renda variável e R$ 75 para renda fixa.',
      vem: 'É uma divisão popular, e não achamos quem a criou. O 25% coincide com o piso da faixa de Graham.',
      falha: 'A conta é sobre o dinheiro investido, e não sobre a renda. Um quarto do salário em ações seria outra coisa, e faltaria para as contas. Também não serve para quem ainda não tem reserva.',
      fonte: 'Novel Investor, notas do livro (faixa de 25% a 75%)', url: 'https://novelinvestor.com/notes/the-intelligent-investor-by-benjamin-graham/' },
    { t: 'Dinheiro com data fica fora da bolsa', diz: 'O que você vai usar em poucos anos não combina com ações.',
      vem: 'O regulador dos Estados Unidos ensina que o prazo decide quanto risco cabe, e que ações não combinam com metas curtas.',
      falha: 'Ninguém sabe o número exato de anos. O Ibovespa já levou mais de nove para voltar a um recorde, e já voltou em menos de um.',
      fonte: 'Investor.gov (SEC)', url: 'https://investor.gov/publications-research-studies/info-sheets/beginners-guide-to-asset-allocation' },
    { t: 'Não ponha todos os ovos na mesma cesta', diz: 'Divida entre tipos diferentes de investimento e, dentro de cada tipo, entre vários.',
      vem: 'O mesmo guia diz que quatro ou cinco ações não bastam para diversificar e fala em pelo menos uma dúzia.',
      falha: 'Em crises, muita coisa cai junto. Diversificar diminui o estrago de um erro, mas não impede perdas. Cinco bancos ainda são um setor só.',
      fonte: 'Investor.gov (SEC)', url: 'https://investor.gov/publications-research-studies/info-sheets/beginners-guide-to-asset-allocation' },
    { t: 'Custo pequeno vira diferença grande', diz: 'Entre dois investimentos parecidos, compare as taxas.',
      vem: 'O regulador dos Estados Unidos alerta: além da taxa, você perde o que ela renderia. Em uma conta inventada, R$ 1.000 a 10% ao ano por 30 anos viram cerca de R$ 16.900 com taxa de 0,1% ao ano e R$ 9.500 com taxa de 2%.',
      falha: 'Taxa baixa não transforma um investimento ruim em bom. Ela só desempata coisas parecidas, e ainda há imposto.',
      fonte: 'SEC, boletim sobre taxas', url: 'https://www.sec.gov/investor/alerts/ib_fees_expenses.pdf' },
  ],
  ordem: [
    { t: 'Saber para onde vai o dinheiro', p: 'Anote o que entra e o que sai. Só dá para investir o que sobra de verdade.' },
    { t: 'Resolver as dívidas caras', p: 'O juro de um cartão atrasado costuma ser bem maior que o ganho de qualquer aplicação comum.' },
    { t: 'Montar a reserva', p: 'Guarde em algo de baixo risco que dê para resgatar no mesmo dia. Ela existe para imprevistos.' },
    { t: 'Dar nome e data ao resto', p: 'Separe por objetivo. Cada prazo aceita uma quantidade diferente de risco.' },
    { t: 'Entender antes de escolher', p: 'Se você não consegue explicar como aquilo dá dinheiro e como pode perder, ainda é hora de estudar.' },
  ],
  menor: { p: 'No Brasil, menor de 18 anos pode ter investimentos no próprio CPF, inclusive no Tesouro Direto e na bolsa. A conta é aberta pelos pais ou responsáveis legais, e são eles que cuidam dela e decidem. Mercados como opções e contratos futuros exigem 18 anos.',
    fonte: 'B3 Bora Investir e notícia da B3 de outubro de 2026', url: 'https://borainvestir.b3.com.br/objetivos-financeiros/investir-melhor/tenho-menos-de-18-anos-como-posso-comecar-a-investir/', url2: 'https://www.b3.com.br/pt_br/noticias/dia-das-criancas-criancas-e-adolescentes-ja-acumulam-r-3-5-bilhoes-na-bolsa-brasileira.htm' },
  aula: { t: 'Risco com números de verdade', passos: [
    ['0 a 5 min', 'Aquecimento', 'Pergunte: o que é pior, perder dinheiro ou deixar de ganhar? Anote as respostas no quadro.'],
    ['5 a 13 min', 'Uma história real', 'Leiam a história dos nove anos. Em duplas, os alunos dizem para que tipo de plano essa espera seria impossível.'],
    ['13 a 21 min', 'Teste de perfil', 'Cada um responde sozinho, sem mostrar a ninguém. Explique que vale o menor dos dois lados: poder e aguentar.'],
    ['21 a 35 min', 'Simulador', 'Em duplas, com dinheiro de mentira, testem duas divisões e achem o pior ano de cada uma.'],
    ['35 a 42 min', 'Regras de bolso', 'Cada dupla escolhe uma regra e conta para a turma onde ela falha.'],
    ['42 a 45 min', 'Saída', 'Cada aluno completa a frase: antes de investir, eu preciso saber...'],
  ], cuidado: 'Não peça o resultado do teste, a renda nem os investimentos da família. Se perguntarem o que comprar, volte para as perguntas: para quando é, e o que acontece se cair? O teste é um exercício e não substitui o que as instituições fazem com adultos.' },
  lei: { p: 'No Brasil, analisar ações e fundos específicos para orientar a decisão de outras pessoas é trabalho de analista credenciado. Por isso a Vintém mostra números públicos, com fonte e data, e ensina a ler, sem dizer o que comprar ou vender.',
    fonte: 'Resolução CVM 20, artigos 1º a 3º', url: 'https://conteudo.cvm.gov.br/export/sites/cvm/legislacao/resolucoes/anexos/001/resol020consolid.pdf' },
};

/* Investir (ensino médio): teste de perfil, mercado, simulador com anos reais e regras de bolso.
   O perfil fica só na área do aluno: professor e coordenação abrem estas telas com um teste em branco. */
(() => {
  'use strict';
  const V = window.V, { h, $, botao, link, abre, guardar, inteiro } = V, { R, R0, P } = window.Fmt, D = window.INVESTIR;
  const ORDEM = ['conservador', 'moderado', 'arrojado'], ABAS = [['perfil', 'Perfil'], ['mercado', 'Mercado'], ['simular', 'Simular'], ['regras', 'Regras']];
  const aluno = () => V.S.papel === 'aluno', caixa = () => aluno() ? V.S.invest : V.prev.invest || (V.prev.invest = { r: [], carteira: null, conta: null });
  const fonte = (nome, ...urls) => h('p.fonte', null, 'Fonte: ', urls.filter(Boolean).length ? urls.filter(Boolean).map((u, k) => [k ? ', ' : '', h('a', { href: u, target: '_blank', rel: 'noopener' }, k ? 'segunda página' : nome)]) : nome);
  const sinal = (x) => (x > 0 ? '+' : x < 0 ? '\u2212' : '') + Math.abs(x).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%', data = (s) => s.split('-').reverse().join('/');

  /* ---------- Perfil: dois lados, e vale o menor ---------- */
  function resultado() {
    const r = caixa().r || []; if (!D.quiz.every((_, k) => inteiro(r[k], 0, 3))) return null;
    const lado = (e) => D.quiz.reduce((s, q, k) => q.eixo === e ? s + q.o[r[k]].n : s, 0), pode = lado('pode'), aguenta = lado('aguenta'), nivel = (n) => n <= 4 ? 0 : n <= 8 ? 1 : 2;
    return { pode, aguenta, nPode: nivel(pode), nAguenta: nivel(aguenta), id: ORDEM[Math.min(nivel(pode), nivel(aguenta))] };
  }
  V.perfilInvest = () => { const x = resultado(); return x ? D.perfis[x.id].nome : null; };
  const TEMAS = [[/inflação|ganho real/i, 'inflacao'], [/reserva/i, 'reserva'], [/tesouro|etf|diversifica|divisão|câmbio|quedas|balanço/i, 'investimentos']];
  const temaDe = (s) => { const t = TEMAS.find(([re]) => re.test(s)); return t && t[1]; };

  function perfil() {
    const c = caixa(), palco = h('div'), foca = () => { const x = $('q-titulo'); if (x) { x.focus({ preventScroll: true }); x.closest('section').scrollIntoView({ block: 'nearest' }); } };
    let k = Math.max(0, D.quiz.findIndex((_, n) => !inteiro(c.r[n], 0, 3)));
    const pergunta = () => {
      const q = D.quiz[k], total = D.quiz.length;
      palco.replaceChildren(h('section.iv-q', null, k ? null : h('p.lead', null, 'Oito perguntas sobre prazo, reserva e reação a uma queda. Não há resposta certa.'), h('p.conta-q', null, `${k + 1} de ${total}`, h('span.trilho', { 'aria-hidden': 'true' }, h('i', { style: { '--w': k / total * 100 + '%' } }))),
        h('h2.pergunta', { id: 'q-titulo', tabindex: '-1' }, q.p),
        h('div.ops', null, q.o.map((o, j) => h('button.op', { type: 'button', id: 'pf-' + j, 'aria-pressed': String(c.r[k] === j), onclick: () => { c.r[k] = j; guardar(); if (k < total - 1) { k++; pergunta(); } else mostra(); foca(); } }, h('i', { 'aria-hidden': 'true' }, 'ABCD'[j]), h('span', null, o.t)))),
        h('p.nota', null, h('b', null, 'Por que perguntamos: '), q.porque), k ? h('p', null, botao('pf-volta', 'Pergunta anterior', '.botao--texto', () => { k--; pergunta(); foca(); })) : null));
    };
    const regua = (nome, n, max, nv, obs) => h('div.regua', null, h('p', null, h('b', null, nome), h('span', null, D.perfis[ORDEM[nv]].nome)), h('div.regua__t', { role: 'img', 'aria-label': `${n} de ${max}` }, h('i', { style: { '--w': n / max * 100 + '%' } })), h('p.nota', null, obs));
    const mostra = () => {
      const x = resultado(), p = D.perfis[x.id], igual = x.nPode === x.nAguenta;
      palco.replaceChildren(h('section.iv-p', null, h('div.iv-p__t', null, h('p', null, 'Seu perfil hoje'), h('h2.iv-p__n', { id: 'q-titulo', tabindex: '-1' }, p.nome), h('p.frase', null, p.frase)),
        h('div.iv-p__r', null, regua('Quanto você pode arriscar', x.pode, 12, x.nPode, 'Prazo, reserva e quem conta com o dinheiro.'), regua('Quanto você aguenta', x.aguenta, 12, x.nAguenta, 'Reação à queda, conhecimento e experiência.'),
          h('p', null, igual ? 'Os dois lados deram o mesmo resultado.' : `Vale o menor dos dois. Você ${x.nPode < x.nAguenta ? 'aguenta mais risco do que pode correr agora' : 'até poderia arriscar mais, mas uma queda pesaria demais'}.`))),
      h('section.pros', null, h('div', null, h('h2', null, 'Ponto forte'), h('p', null, p.forte)), h('div', null, h('h2', null, 'Cuidado'), h('p', null, p.cuidado))),
      h('section.bloco', null, h('h2', null, 'O que estudar primeiro'), h('ul.atalhos', null, p.estuda.map((s) => { const t = temaDe(s); return h('li', null, h('a', { href: '#' + t }, h('b', null, s), h('span', null, 'No tema ' + V.meta(t).titulo))); }))),
      h('section.bloco', null, h('h2', null, 'Teste o seu perfil com anos reais'), h('p.lead', null, `O simulador abre com ${p.partida.fixa}% em renda fixa e ${100 - p.partida.fixa}% em bolsa. É só um ponto de partida para testar, não uma indicação do que fazer com dinheiro de verdade.`),
        h('div.acoes', null, link('#investir/simular', 'Abrir o simulador', '.botao--forte', 'pf-simular'), V.confirma('pf-refazer', 'Refazer o teste', 'Apagar as respostas?', '.botao--texto', () => { c.r = []; c.carteira = null; guardar(); k = 0; pergunta(); foca(); }))),
      h('p.nota.iv-fim', null, aluno() ? 'Só você vê este resultado. Ele não vai para o professor nem para a coordenação. ' : 'Este é um teste em branco, para você conhecer. O resultado dos alunos não aparece para a escola. ', 'O perfil muda com a vida: refaça quando o prazo ou a reserva mudarem.'));
    };
    if (resultado()) mostra(); else pergunta();
    return h('div', null, palco);
  }

  /* ---------- Mercado ---------- */
  const SERIES = ['selic', 'cdi', 'ipca', 'dolar'];
  let vivo = null; // promessa com a resposta do servidor do site; nula onde ele não existe
  const busca = () => vivo || (vivo = fetch('api/mercado', { headers: { accept: 'application/json' } }).then((r) => r.ok && /json/.test(r.headers.get('content-type') || '') ? r.json() : null).then((x) => x && x.taxas ? x : null).catch(() => null));
  function taxas() {
    const caixas = {}, aviso = h('p.nota', { role: 'status' }, `Retrato de ${data(D.data)}.`);
    const lista = h('dl.nums.iv-taxas', null, D.taxas.map((t) => { const v = h('dd', null, t.valor), em = h('dd.num__obs', null, t.em); caixas[t.id] = [v, em]; return h('div', { id: 'tx-' + t.id }, h('dt', null, t.nome), v, em); }));
    busca().then((x) => {
      if (!x) return; let n = 0;
      for (const id of SERIES) { const t = x.taxas[id]; if (!t || !Number.isFinite(t.valor) || !caixas[id]) continue; n++; caixas[id][0].textContent = id === 'dolar' ? R(t.valor) : id === 'ipca' ? `${P(t.valor, 2)} em 12 meses` : `${P(t.valor, 2)} ao ano`; caixas[id][1].textContent = t.em; }
      const ib = $('tx-ibov'); if (ib) ib.hidden = true; // o Ibovespa atualizado está no painel da bolsa
      if (n) aviso.textContent = `Atualizado em ${x.quando}, com dados do Banco Central (pela BrasilAPI) e do IBGE. O site busca números novos todo dia.`;
    });
    return h('section.iv-hoje', null, lista, aviso, h('details.outras', null, h('summary', null, 'O que é cada número'), h('dl', null, D.taxas.map((t) => h('div', null, h('dt', null, t.nome), h('dd', null, t.oque + ' ' + t.usa, fonte(t.fonte, t.url)))))));
  }

  // Painel de cotações do TradingView: a B3 autoriza de graça por ele, com 15 minutos de atraso. Só abre no site publicado.
  function aoVivo() {
    const nome = (c) => ({ s: 'BMFBOVESPA:' + c.cod, d: `${c.cod} ${c.nome.replace(/ \(.*/, '')}` }), sec = h('section.bloco.iv-vivo', { hidden: true });
    busca().then((x) => {
      if (!x || !sec.isConnected) return; const alvo = h('div.tradingview-widget-container__widget'), cx = h('div.tradingview-widget-container', null, alvo), s = document.createElement('script');
      const lead = h('p.lead', null, 'Cotações com cerca de 15 minutos de atraso. Toque em um nome para ver o gráfico.'), falhou = () => { lead.hidden = true; const ib = $('tx-ibov'); if (ib) ib.hidden = false; cx.replaceChildren(h('p.vazio', null, 'As cotações não abriram agora. Veja abaixo os números guardados.')); };
      s.type = 'text/javascript'; s.async = true; s.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js'; s.onerror = falhou;
      s.textContent = JSON.stringify({ colorTheme: 'light', dateRange: '12M', locale: 'br', isTransparent: true, showChart: true, showSymbolLogo: false, showFloatingTooltip: true, width: '100%', height: 620, plotLineColorGrowing: '#0b4a3e', plotLineColorFalling: '#b3141b', belowLineFillColorGrowing: 'rgba(11,74,62,.10)', belowLineFillColorFalling: 'rgba(179,20,27,.08)', belowLineFillColorGrowingBottom: 'rgba(11,74,62,0)', belowLineFillColorFallingBottom: 'rgba(179,20,27,0)', gridLineColor: '#c3d5c8', scaleFontColor: '#4c5d56', symbolActiveColor: '#edf3ea',
        tabs: [{ title: 'Bolsas', symbols: [{ s: 'BMFBOVESPA:IBOV', d: 'Ibovespa' }, { s: 'FOREXCOM:SPXUSD', d: 'S&P 500 (EUA)' }, { s: 'FOREXCOM:NSXUSD', d: 'Nasdaq 100 (EUA)' }, { s: 'FX_IDC:USDBRL', d: 'Dólar em reais' }] }, { title: 'Ações', symbols: D.empresas.map(nome) }, { title: 'ETFs', symbols: D.etfs.map(nome) }] });
      cx.append(s); setTimeout(() => { if (cx.isConnected && !cx.querySelector('iframe')) falhou(); }, 12000);
      sec.replaceChildren(h('h2', null, 'A bolsa agora'), lead, cx, h('p.fonte', null, 'Cotações: ', h('a', { href: 'https://br.tradingview.com/', target: '_blank', rel: 'noopener nofollow' }, 'TradingView'), '. O painel é de outra empresa e segue as regras de privacidade dela.')); sec.hidden = false;
    });
    return sec;
  }

  function ativos() {
    let tipo = caixa().tipo === 'etfs' ? 'etfs' : 'empresas', ordem = 'lista'; const corpo = h('div');
    const linha = (x, max) => {
      const etf = tipo === 'etfs', fim = 1000 * (1 + x.ano / 100);
      return h('details.ativo', { id: 'at-' + x.cod }, h('summary', null, h('span.ativo__n', null, h('b', null, x.nome.replace(/ \(.*/, '')), h('i', null, x.cod)), h('span.ativo__v', null, h('b', null, R(x.preco)), h('i', null, 'preço')), h('span.ativo__b', { 'aria-hidden': 'true' }, h('u' + (x.ano < 0 ? '.menos' : ''), { style: { '--w': Math.abs(x.ano) / max * 50 + '%' } })), h('span.ativo__a' + (x.ano < 0 ? '.num--ruim' : ''), null, h('b', null, sinal(x.ano)), h('i', null, 'no ano'))),
        h('div.ativo__c', null, h('dl', null, (etf ? [['O que tem dentro', x.dentro], ['Acompanha', x.segue + '.'], ['Taxa de administração', x.taxa + '.'], ['O que observar', x.repara]] : [['Como ganha dinheiro', x.faz], ['O que mexe com o preço', x.mexe], ['Preço sobre lucro (P/L)', x.pl ? `${P(x.pl, 1).replace('%', '')}, em ${x.emInd}.` : 'Sem dado confiável: os sites que consultamos não concordam entre si.']]).map(([a, b]) => h('div', null, h('dt', null, a), h('dd', null, b)))),
          h('p.ativo__m', null, h('b', null, `R$ 1.000 viraram ${R0(fim)}`), ` entre o último pregão de 2025 e ${x.em}, só pela mudança de preço.`), x.cod === 'HASH11' ? h('p.ativo__r', null, h('b', null, 'Risco muito alto. '), 'Cripto pode perder a maior parte do valor em poucos meses, e não há garantia nenhuma se isso acontecer.') : null, fonte(x.fonte, x.url))); };
    const mostra = () => { const l = [...D[tipo]], max = Math.max(...l.map((x) => Math.abs(x.ano))); if (ordem === 'ano') l.sort((a, b) => b.ano - a.ano); corpo.replaceChildren(h('p.nota', null, D.criterio[tipo], ' ', h('a', { href: tipo === 'etfs' ? D.criterio.urlEtfs : D.criterio.urlEmpresas, target: '_blank', rel: 'noopener' }, 'Ver na B3')), h('div.ativos', null, l.map((x) => linha(x, max)))); };
    const seg = (nome, rot, v, ops, fn) => h('fieldset.seg', null, h('legend', null, rot), ops.map(([id, t]) => h('label', null, h('input', { type: 'radio', name: nome, id: nome + '-' + id, value: id, checked: v === id, onchange: () => { fn(id); mostra(); } }), h('span', null, t)))); mostra();
    return h('section.bloco', null, h('h2', null, 'Conheça cada um'), h('p.lead', null, `Números de ${data(D.data)}. Toque em uma linha para entender o que há por trás do preço.`), h('div.iv-segs', null, seg('tipo', 'Mostrar', tipo, [['empresas', 'Empresas'], ['etfs', 'ETFs']], (x) => { tipo = x; caixa().tipo = x; guardar(); }), seg('ordem', 'Ordem', ordem, [['lista', 'Da fonte'], ['ano', 'Por variação']], (x) => { ordem = x; })), corpo);
  }
  const mercado = () => h('div', null, taxas(), aoVivo(), ativos(),
    h('section.bloco', null, h('h2', null, 'Como ler esses números'), h('div.lendo', null, D.ler.map((x) => h('div', null, h('h3', null, x.t), h('p', null, x.p), h('p.lendo__e', null, h('b', null, 'Engano comum: '), x.engano))))),
    h('section.bloco', null, h('h2', null, 'Aconteceu de verdade'), h('div.contos', null, D.historias.map((x) => h('article', null, h('h3', null, x.t), h('p', null, x.p), h('p.contos__l', null, x.licao), fonte(x.fonte, x.url, x.url2))))),
    lei());
  const lei = () => h('section.iv-lei', null, h('h2', null, 'Aqui ninguém diz o que comprar'), h('p', null, D.lei.p), fonte(D.lei.fonte, D.lei.url));

  /* ---------- Simulador com os retornos de cada ano ---------- */
  const N = D.anos.length, s = (id) => D.series[id].v;
  function carteira(v) {
    const ini = D.anos.indexOf(v.ano), x = v.x / 100, f = v.f / 100, cota = [v.c], fixa = [v.c], ipca = [v.c], anos = [];
    for (let k = ini; k < N; k++) { const r = (1 - x) * s('cdi')[k] + x * ((1 - f) * s('ibov')[k] + f * s('sp500')[k]), u = cota.length - 1; anos.push([D.anos[k], r]); cota.push(cota[u] * (1 + r / 100)); fixa.push(fixa[u] * (1 + s('cdi')[k] / 100)); ipca.push(ipca[u] * (1 + s('ipca')[k] / 100)); }
    const pior = anos.reduce((a, b) => b[1] < a[1] ? b : a), ruins = anos.filter((a) => a[1] < 0).length;
    return { cota, fixa, ipca, anos, pior, ruins, fim: cota[cota.length - 1], fimFixa: fixa[fixa.length - 1], fimIpca: ipca[ipca.length - 1] };
  }
  V.carteiraInvest = carteira;
  function simular() {
    const c = caixa(), res = resultado(), part = res ? D.perfis[res.id].partida : { fixa: 75, ibov: 15, sp500: 10 }, x0 = 100 - part.fixa, f0 = Math.round(part.sp500 / x0 * 10) * 10, faixas = h('div.anosb'), tab = h('section.bloco', null, h('h2', null, 'Ano a ano'), faixas);
    const p = { titulo: 'carteira', controles: [
      { id: 'c', rot: 'Valor investido', min: 100, max: 20000, step: 100, v: 1000, f: R0 }, { id: 'x', rot: 'Parte em bolsa', min: 0, max: 100, step: 5, v: x0, f: (n) => P(n, 0) },
      { id: 'f', rot: 'Da bolsa, quanto nos EUA', min: 0, max: 100, step: 10, v: f0, f: (n) => P(n, 0) }, { id: 'ano', rot: 'Começando em janeiro de', min: D.anos[0], max: D.anos[N - 1] - 1, step: 1, v: D.anos[0], f: String }],
      passos: [{ t: 'Quanto você investe, e desde quando?', ids: ['c', 'ano'], diz: (v) => { const n = D.anos[N - 1] - v.ano + 1; return [`${R0(v.c)} em janeiro de ${v.ano}.`, `São ${n} anos até o fim de ${D.anos[N - 1]}.`]; } },
        { t: 'Quanto vai para a bolsa?', ids: ['x', 'f'], diz: (v) => { const b = v.c * v.x / 100, e = b * v.f / 100; return [v.x ? `${R0(b)} na bolsa: ${R0(b - e)} no Brasil e ${R0(e)} nos EUA.` : 'Nada na bolsa.', v.x === 100 ? 'Nada fica na renda fixa.' : `${R0(v.c - b)} ficam na renda fixa.`]; } }],
      calc(v) {
        const k = carteira(v), max = Math.max(...k.anos.map((a) => Math.abs(a[1])), 1), dif = k.fim - k.fimFixa;
        faixas.replaceChildren(...k.anos.map(([a, r]) => h('div', null, h('span', null, String(a)), h('span.ativo__b', { 'aria-hidden': 'true' }, h('u' + (r < 0 ? '.menos' : ''), { style: { '--w': Math.abs(r) / max * 50 + '%' } })), h('b' + (r < 0 ? '.menos' : ''), null, sinal(r)))));
        return { nums: [['No fim', R0(k.fim), `${D.anos[N - 1]}, sem imposto`], ['Pior ano', sinal(k.pior[1]), 'em ' + k.pior[0], k.pior[1] < 0 ? 'ruim' : ''], ['Anos no vermelho', String(k.ruins), 'de ' + k.anos.length]],
          frase: (Math.abs(dif) < v.c * .005 ? 'Ficou igual a deixar tudo em renda fixa.' : `Terminou ${R0(Math.abs(dif))} ${dif > 0 ? 'acima' : 'abaixo'} de deixar tudo em renda fixa.`) + ` Para não perder da inflação, precisava chegar a ${R0(k.fimIpca)}.`,
          graf: { tipo: 'linhas', eixo: 'anos', x: k.cota.map((_, n) => n), rot: k.cota.map((_, n) => String(v.ano + n - 1)), rotulo: (n) => n ? `Fim de ${v.ano + n - 1}` : `Início de ${v.ano}`, series: [['Sua divisão', k.cota, 'azul'], ['Tudo em renda fixa', k.fixa, 'amarelo'], ['Só a inflação', k.ipca, 'cinza']] } };
      },
      desafio: 'Ponha 50% em bolsa, toda no Brasil (0% nos EUA). Ache um ano de começo em que essa divisão perdeu para a renda fixa.', ok: (v) => { if (v.x !== 50 || v.f !== 0) return false; const k = carteira(v); return k.fim < k.fimFixa; } };
    const d = { prat: c.carteira, desafio: !!c.desafio }, meio = V.pratica(p, d), salva = () => { c.carteira = d.prat; c.desafio = d.desafio; guardar(); }; meio.addEventListener('input', salva); meio.addEventListener('click', salva);
    const q = D.quiz.findIndex((z) => z.eixo === 'aguenta' && /100/.test(z.p)), disse = res && q >= 0 ? D.quiz[q].o[c.r[q]].t : null;
    return h('div', null, h('p.lead', null, res ? `Seu perfil é ${D.perfis[res.id].nome.toLowerCase()}, e a divisão começa nele. Mexa e veja o que mudaria.` : h('span', null, 'Monte uma divisão e veja o que teria acontecido. ', h('a', { href: '#investir/perfil' }, 'Faça o teste de perfil'), ' para começar pela sua.')), meio,
      disse ? h('p.iv-eco', null, `No teste, você disse o que faria se R$ 100 virassem R$ 80: “${disse}”. Olhe o pior ano da sua divisão e pense se manteria a resposta.`) : null, tab,
      h('section.iv-lei', null, h('h2', null, 'O que o ano fechado esconde'), h('p', null, 'Em 2020, o Ibovespa terminou com alta de 2,9%. No caminho, porém, ele caiu 47% em dois meses, de 119.527 pontos em 23 de janeiro para 63.569 em 23 de março. Quem precisou vender em março não viu a recuperação. O pior momento costuma ser bem pior que o pior ano da tabela.'), fonte('InfoMoney', 'https://www.infomoney.com.br/mercados/um-ano-dos-63-mil-pontos-a-trajetoria-do-ibovespa-desde-a-minima-durante-a-pandemia-e-o-que-esperar-daqui-para-frente/')),
      h('p.nota.iv-fim', null, `Retornos que aconteceram, com a divisão refeita todo começo de ano. ${D.parcial} O passado não diz o que vem: outra época daria outro resultado.`),
      h('details.outras', null, h('summary', null, 'De onde vêm os números'), h('p', null, D.metodo), ['cdi', 'ibov', 'sp500', 'ipca'].map((id) => h('div.iv-f', null, h('b', null, D.series[id].nome), fonte(D.series[id].fonte, D.series[id].url, D.series[id].urlDolar)))));
  }

  /* ---------- Regras de bolso e a conta da renda ---------- */
  function regras() {
    const c = caixa(), res = resultado(), pt = res ? 100 - D.perfis[res.id].partida.fixa : 25;
    const C = [{ id: 'r', rot: 'Quanto ganha por mês', max: 5000, step: 50, v: 1000, f: R0 }, { id: 'g', rot: 'Quanto gasta por mês', max: 5000, step: 50, v: 600, f: R0 }, { id: 'j', rot: 'Quanto já guardou', max: 20000, step: 100, v: 3600, f: R0 }, { id: 'm', rot: 'Quantos meses a reserva deve pagar', min: 1, max: 12, step: 1, v: 6, f: (n) => n === 1 ? '1 mês' : n + ' meses' }, { id: 'b', rot: 'De cada R$ 100 que sobram, quanto vai para a bolsa', max: 100, step: 5, v: pt, f: R0 }];
    const v = {}, ent = {}, sai = {}, diz = {}, guardou = h('div.barra', { 'aria-hidden': 'true' }, h('i')), pilha = h('div.pilha', { 'aria-hidden': 'true' }), leg = h('dl.pilha__l'), tit = h('h3'), licao = h('p.conta3__licao', { role: 'status' }), des = h('section.desafio'), st = h('p.desafio__s', { role: 'status' });
    des.append(h('h3', null, 'Desafio'), h('p', null, 'Deixe R$ 25 de cada R$ 100 na bolsa. Depois mude os outros números até a bolsa receber só 5% de tudo o que a pessoa ganha. A reserva precisa estar completa.'), st);
    for (const x of C) { const n = c.conta && c.conta[x.id]; x.min = x.min || 0; v[x.id] = Number.isFinite(n) && n >= x.min && n <= x.max ? n : x.v; }
    const poe = (x, n) => { v[x.id] = Math.min(x.max, Math.max(x.min, Math.round(n / x.step) * x.step)); const e = ent[x.id]; e.value = v[x.id]; e.style.setProperty('--p', (v[x.id] - x.min) / (x.max - x.min) * 100 + '%'); sai[x.id].textContent = x.f(v[x.id]); e.setAttribute('aria-valuetext', x.f(v[x.id])); };
    const roda = () => {
      const sobra = Math.max(0, v.r - v.g), alvo = v.g * v.m, falta = Math.max(0, alvo - v.j), guarda = Math.min(sobra, falta), inv = sobra - guarda, bolsa = inv * v.b / 100, m = sobra ? Math.ceil(falta / sobra) : 0;
      diz.a.replaceChildren(sobra ? `${R0(v.r)} menos ${R0(v.g)}. ` : '', h('b', null, sobra ? `Sobram ${R0(sobra)} por mês.` : v.r === v.g ? 'Não sobra nada.' : `Faltam ${R0(v.g - v.r)} para fechar o mês.`));
      diz.b.replaceChildren(`${C[3].f(v.m)} de gasto ${v.m === 1 ? 'dá' : 'dão'} ${R0(alvo)}. `, h('b', null, !falta ? 'A reserva está completa.' : sobra ? `Faltam ${R0(falta)}: ${window.Fmt.meses(m)} guardando o que sobra.` : `Faltam ${R0(falta)}.`));
      guardou.firstChild.style.width = (alvo ? Math.min(100, v.j / alvo * 100) : 100) + '%';
      diz.c.replaceChildren(...(!sobra ? [h('b', null, 'Ainda não dá para investir.'), ' Primeiro é preciso sobrar dinheiro.'] : !inv ? [h('b', null, 'Ainda não é hora.'), ` Neste mês, os ${R0(sobra)} vão para a reserva.`] : [guarda ? `${R0(guarda)} completam a reserva e sobram ${R0(inv)} para investir. ` : `Dos ${R0(inv)} que sobram: `, h('b', null, `${R0(bolsa)} na bolsa e ${R0(inv - bolsa)} na renda fixa.`)]));
      tit.textContent = `Para onde vão os ${R0(v.r)} deste mês`;
      const partes = [['Gastos', Math.min(v.g, v.r), 'cinza'], ['Reserva', guarda, 'amarelo'], ['Renda fixa', inv - bolsa, 'azul'], ['Bolsa', bolsa, 'tinta']].filter((x) => x[1] > 0);
      pilha.replaceChildren(...partes.map(([, x, cor]) => h('div.pilha__p.c-' + cor, { style: { '--h': x / v.r * 100 + '%' } }))); pilha.hidden = !partes.length;
      leg.replaceChildren(...partes.map(([n, x, cor]) => h('div', null, h('dt.leg__i.c-' + cor, null, n), h('dd', null, h('b', null, R0(x)))))); 
      const l = bolsa > 0 ? `Quem diz “ponha ${P(v.b, 0)} na bolsa” fala do dinheiro que sobra. Aqui são ${R0(bolsa)}, ou ${P(bolsa / v.r * 100, 0)} de tudo o que a pessoa ganha.` : inv ? 'Com nada na bolsa, tudo o que sobra fica na renda fixa.' : !sobra ? 'Sem sobra, nada vai para a reserva nem para a bolsa. Mude quanto ganha ou quanto gasta e veja o que acontece.' : 'Enquanto a reserva não fica completa, nada vai para a bolsa. A ordem é: pagar as contas, fazer a reserva e só depois investir.'; if (licao.textContent !== l) licao.textContent = l;
      const ok = v.b === 25 && v.r > 0 && !falta && Math.abs(sobra * .25 / v.r - .05) < 1e-9; if (ok) c.desafio2 = true; des.classList.toggle('desafio--ok', !!c.desafio2); const e = ok ? 'Isso! A regra é a mesma, mas sobra pouco, então vai pouco para a bolsa.' : c.desafio2 ? 'Já resolvido. Pode continuar testando.' : 'Ainda não. Mexa nos controles.'; if (st.textContent !== e) st.textContent = e;
      c.conta = { ...v };
    };
    const ctl = (id) => { const x = C.find((y) => y.id === id), cid = 'c-' + id, mexe = (q) => () => { poe(x, v[id] + q * x.step); roda(); guardar(); }; sai[id] = h('output', { for: cid }); ent[id] = h('input', { type: 'range', id: cid, min: x.min, max: x.max, step: x.step, oninput: (e) => { poe(x, Number(e.target.value)); roda(); }, onchange: guardar });
      return h('div.ctl', null, h('div.ctl__r', null, h('label', { for: cid }, x.rot), sai[id]), h('div.ctl__l', null, h('button', { type: 'button', id: cid + '-menos', 'aria-label': 'Diminuir: ' + x.rot, onclick: mexe(-1) }, '−'), ent[id], h('button', { type: 'button', id: cid + '-mais', 'aria-label': 'Aumentar: ' + x.rot, onclick: mexe(1) }, '+'))); };
    const passo = (k, t, ajuda, ids, extra) => h('li', null, h('div.conta3__t', null, h('h3', null, t), h('p', null, ajuda)), h('div.conta3__c', null, ids.map(ctl), extra || null, diz[k] = h('p.conta3__r', { role: 'status' })));
    const meio = h('div.conta3', null, h('ol', null,
      passo('a', 'Sobra dinheiro no fim do mês?', 'Só dá para investir o que sobra depois das contas.', ['r', 'g']),
      passo('b', 'A reserva está pronta?', 'Reserva é o dinheiro para emergência, como ficar sem trabalho. Ela vem antes da bolsa.', ['j', 'm'], guardou),
      passo('c', 'Quanto vai para a bolsa?', 'Na bolsa, você compra pedaços de empresas, que sobem e caem. Na renda fixa, você empresta e recebe juros, e o risco costuma ser menor.', ['b'])),
      h('section.conta3__fim', null, tit, pilha, leg, licao), des, botao('valores-iniciais', 'Voltar aos números do começo', '.botao--texto', () => { C.forEach((x) => poe(x, x.v)); roda(); guardar(); }));
    C.forEach((x) => poe(x, v[x.id])); roda();
    const testa = (n) => () => { const a = c.carteira || {}; c.carteira = { c: a.c || 1000, x: n, f: Number.isFinite(a.f) ? a.f : 50, ano: a.ano || D.anos[0] }; guardar(); V.ir('investir/simular'); };
    const PARA = { 1: [85, 'Testar 85% em bolsa'], 2: [50, 'Testar metade em bolsa'], 3: [25, 'Testar 25% em bolsa'] };
    return h('div', null, h('h2', null, 'Quanto do meu dinheiro pode ir para a bolsa?'), h('p.lead', null, 'Responda três perguntas, de cima para baixo. A conta aparece em cada uma.'), meio, h('p.nota', null, 'Use números inventados. A conta fica só neste aparelho e não considera rendimento, imposto nem taxa.'),
      h('section.bloco', null, h('h2', null, 'Regras conhecidas e onde elas falham'), h('div.regras', null, D.regras.map((r, k) => h('article', null, h('h3', null, r.t), h('p.regras__d', null, r.diz), h('dl', null, h('div', null, h('dt', null, 'De onde vem'), h('dd', null, r.vem)), h('div', null, h('dt', null, 'Onde falha'), h('dd', null, r.falha))), PARA[k] ? botao('regra-' + k, PARA[k][1], '', testa(PARA[k][0])) : null, fonte(r.fonte, r.url))))),
      h('section.bloco', null, h('h2', null, 'A ordem que costuma funcionar'), h('ol.passos-i', null, D.ordem.map((x) => h('li', null, h('b', null, x.t), h('p', null, x.p))))),
      h('section.bloco', null, h('h2', null, 'E quem tem menos de 18 anos?'), h('p.lead', null, D.menor.p), fonte(D.menor.fonte, D.menor.url, D.menor.url2)), lei());
  }

  /* ---------- Para o professor ---------- */
  const aula = () => h('div', null, h('p.lead', null, 'Uma aula de 45 minutos com estas telas. O teste é individual e o resultado não aparece para você.'), h('section.bloco', null, h('h2', null, D.aula.t), h('ol.iv-aula', null, D.aula.passos.map(([t, a, b]) => h('li', null, h('span', null, t), h('div', null, h('b', null, a), h('p', null, b)))))), h('section.iv-lei', null, h('h2', null, 'Cuidados'), h('p', null, D.aula.cuidado)));

  V.telas.investir = (aba) => {
    const prof = !aluno(), l = prof ? [['aula', 'Aula'], ...ABAS] : ABAS; if (!l.some((x) => x[0] === aba)) aba = prof ? 'aula' : resultado() ? 'mercado' : 'perfil';
    const nome = !prof && V.perfilInvest();
    return h('section.faixa.invest', null, prof ? h('a.volta', { href: V.S.papel === 'professor' ? '#aulas' : '#conteudo', id: 'voltar-inv' }, V.S.papel === 'professor' ? 'Aulas' : 'Conteúdo') : null, abre('Investir', 'Descubra seu perfil, veja números reais do mercado e teste escolhas sem gastar nada.'),
      h('nav.sub', { 'aria-label': 'Partes de Investir' }, l.map(([id, n]) => h('a', { href: '#investir/' + id, id: 'inv-' + id, 'aria-current': id === aba ? 'page' : null }, id === 'perfil' && nome ? `Perfil: ${nome.toLowerCase()}` : n))), { perfil, mercado, simular, regras, aula }[aba]());
  };
})();
