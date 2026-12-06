const questoesMatematica = [
    {
        numero: 1,
        texto_apoio: 'Em um mapa turístico elaborado na escala cartográfica de 1 : 250.000, a distância em linha reta medida entre o terminal rodoviário e um parque ecológico é de 8 cm.',
        comando: 'Qual é a distância real, em quilômetro, entre esses dois pontos?',
        alternativa_a: '2,0',
        alternativa_b: '8,0',
        alternativa_c: '20,0',
        alternativa_d: '200,0',
        alternativa_e: '2.000,0',
        gabarito: 'C'
    },
    {
        numero: 2,
        texto_apoio: 'Um estudante obteve as seguintes notas em seis avaliações bimestrais de uma disciplina: 6,5; 8,0; 7,0; 8,5; 7,0 e 9,0. Para compor o relatório de desempenho da turma, o professor calculou a mediana e a moda desse conjunto de notas.',
        comando: 'Os valores da mediana e da moda das notas desse estudante são, respectivamente:',
        alternativa_a: '7,0 e 7,5',
        alternativa_b: '7,5 e 7,0',
        alternativa_c: '7,5 e 8,0',
        alternativa_d: '7,6 e 7,0',
        alternativa_e: '8,0 e 7,5',
        gabarito: 'B'
    },
    {
        numero: 3,
        texto_apoio: 'Um aparelho eletrônico custava R$ 400,00 em uma loja. Devido à alta demanda, o preço sofreu um reajuste positivo de 20%. No mês seguinte, para liquidar o estoque, o gerente aplicou um desconto de 20% sobre o novo preço do aparelho.',
        comando: 'Após essas duas alterações, o preço final do aparelho passou a ser de:',
        alternativa_a: 'R$ 360,00',
        alternativa_b: 'R$ 384,00',
        alternativa_c: 'R$ 400,00',
        alternativa_d: 'R$ 416,00',
        alternativa_e: 'R$ 480,00',
        gabarito: 'B'
    },
    {
        numero: 4,
        texto_apoio: 'Um terreno retangular possui perímetro igual a 100 metros. Sabe-se que a medida do seu comprimento supera a medida da sua largura em 10 metros.',
        comando: 'A área total desse terreno, em metro quadrado, é igual a:',
        alternativa_a: '400',
        alternativa_b: '500',
        alternativa_c: '600',
        alternativa_d: '900',
        alternativa_e: '2.400',
        gabarito: 'C'
    },
    {
        numero: 5,
        texto_apoio: 'Uma indústria instalará um reservatório de água no formato de um cilindro circular reto, com raio da base medindo 2 metros e altura igual a 5 metros. Utilize 3 como aproximação para pi.',
        comando: 'A capacidade máxima de armazenamento desse reservatório, em litro, é:',
        alternativa_a: '6.000',
        alternativa_b: '15.000',
        alternativa_c: '30.000',
        alternativa_d: '60.000',
        alternativa_e: '120.000',
        gabarito: 'D'
    },
    {
        numero: 6,
        texto_apoio: 'Uma gráfica possui 4 impressoras idênticas que, operando simultaneamente durante 6 horas por dia, produzem 12.000 panfletos. Para atender a uma campanha eleitoral, a empresa adquiriu mais 2 impressoras idênticas às anteriores e passou a operar todas elas durante 8 horas por dia.',
        comando: 'Mantendo o mesmo ritmo de produção, quantos panfletos passarão a ser produzidos por dia?',
        alternativa_a: '16.000',
        alternativa_b: '18.000',
        alternativa_c: '20.000',
        alternativa_d: '24.000',
        alternativa_e: '32.000',
        gabarito: 'D'
    },
    {
        numero: 7,
        texto_apoio: 'O valor cobrado por um serviço de transporte por aplicativo consiste em uma taxa fixa (bandeirada) de R$ 5,50 acrescida de R$ 2,20 por quilômetro rodado. Ao final de uma viagem sem paradas adicionais, um passageiro pagou o valor total de R$ 38,50.',
        comando: 'A distância total percorrida nessa viagem foi de:',
        alternativa_a: '12 km',
        alternativa_b: '14 km',
        alternativa_c: '15 km',
        alternativa_d: '17 km',
        alternativa_e: '20 km',
        gabarito: 'C'
    },
    {
        numero: 8,
        texto_apoio: 'O lucro mensal L(x), em milhar de real, obtido por uma fábrica na venda de determinado componente eletrônico é modelado pela função L(x) = -x^2 + 12x - 20, em que x representa a quantidade produzida e vendida, em milhar de unidade.',
        comando: 'A quantidade que maximiza o lucro mensal da fábrica e o valor desse lucro máximo são, respectivamente:',
        alternativa_a: '6 mil unidades e R$ 16 mil',
        alternativa_b: '6 mil unidades e R$ 36 mil',
        alternativa_c: '12 mil unidades e R$ 16 mil',
        alternativa_d: '12 mil unidades e R$ 20 mil',
        alternativa_e: '16 mil unidades e R$ 6 mil',
        gabarito: 'A'
    },
    {
        numero: 9,
        texto_apoio: 'Em uma urna opaca foram colocadas 5 bolas azuis, 7 bolas vermelhas e 8 bolas amarelas, todas de mesmo tamanho e massa. Retirando-se aleatoriamente uma única bola dessa urna, deseja-se saber a chance de ela não ser da cor vermelha.',
        comando: 'A probabilidade de que a bola retirada não seja vermelha é igual a:',
        alternativa_a: '25%',
        alternativa_b: '35%',
        alternativa_c: '40%',
        alternativa_d: '60%',
        alternativa_e: '65%',
        gabarito: 'E'
    },
    {
        numero: 10,
        texto_apoio: 'A coordenação pedagógica de uma escola precisa formar uma comissão de 3 estudantes para representá-la em uma feira regional de ciências. Entre os interessados, 7 estudantes se voluntariaram, e todos os membros da comissão terão exatamente as mesmas atribuições, sem hierarquia de cargos.',
        comando: 'De quantas maneiras distintas essa comissão pode ser formada?',
        alternativa_a: '21',
        alternativa_b: '35',
        alternativa_c: '42',
        alternativa_d: '210',
        alternativa_e: '343',
        gabarito: 'B'
    },
    {
        numero: 11,
        texto_apoio: 'Uma praça pública tem formato circular com raio medindo 10 metros. A prefeitura construirá, ao redor de toda a borda externa dessa praça, uma pista de caminhada circular com largura constante de 2 metros. Utilize 3,14 como aproximação para pi.',
        comando: 'A área ocupada exclusivamente pela pista de caminhada, em metro quadrado, será de:',
        alternativa_a: '12,56',
        alternativa_b: '62,80',
        alternativa_c: '138,16',
        alternativa_d: '314,00',
        alternativa_e: '452,16',
        gabarito: 'C'
    },
    {
        numero: 12,
        texto_apoio: 'Um investidor aplicou um capital de R$ 2.000,00 em um fundo de investimento que rende juros compostos à taxa de 10% ao mês. Ele resgatou todo o valor acumulado exatamente 2 meses após a aplicação.',
        comando: 'O valor referente apenas aos juros obtidos nessa operação financeira foi de:',
        alternativa_a: 'R$ 200,00',
        alternativa_b: 'R$ 400,00',
        alternativa_c: 'R$ 420,00',
        alternativa_d: 'R$ 2.400,00',
        alternativa_e: 'R$ 2.420,00',
        gabarito: 'C'
    },
    {
        numero: 13,
        texto_apoio: 'Em um concurso público, a nota final do candidato é calculada pela média aritmética ponderada de três provas: Língua Portuguesa (peso 3), Matemática (peso 4) e Redação (peso 3). Um participante obteve nota 7,0 em Língua Portuguesa, 8,5 em Matemática e 8,0 em Redação.',
        comando: 'A nota final alcançada por esse candidato foi:',
        alternativa_a: '7,5',
        alternativa_b: '7,8',
        alternativa_c: '7,9',
        alternativa_d: '8,0',
        alternativa_e: '8,2',
        gabarito: 'C'
    },
    {
        numero: 14,
        texto_apoio: 'Uma piscina residencial possui o formato de um paralelepípedo reto-retângulo com dimensões internas de 8 metros de comprimento, 4 metros de largura e 1,5 metro de profundidade. Por recomendação técnica, ela foi abastecida com água até atingir 80% de sua capacidade total.',
        comando: 'O volume de água presente nessa piscina, em milhar de litro, é:',
        alternativa_a: '32,0',
        alternativa_b: '36,0',
        alternativa_c: '38,4',
        alternativa_d: '42,5',
        alternativa_e: '48,0',
        gabarito: 'C'
    },
    {
        numero: 15,
        texto_apoio: 'Três empreendedores abriram uma empresa investindo R$ 20.000,00, R$ 30.000,00 e R$ 50.000,00, respectivamente. Ao final do primeiro exercício fiscal, a empresa apurou um lucro líquido de R$ 40.000,00, que foi repartido entre os sócios de forma diretamente proporcional ao capital investido por cada um.',
        comando: 'Quanto recebeu o sócio que realizou o maior aporte financeiro inicial?',
        alternativa_a: 'R$ 8.000,00',
        alternativa_b: 'R$ 12.000,00',
        alternativa_c: 'R$ 13.333,33',
        alternativa_d: 'R$ 20.000,00',
        alternativa_e: 'R$ 25.000,00',
        gabarito: 'D'
    },
    {
        numero: 16,
        texto_apoio: 'Em um terminal urbano, três linhas de ônibus (A, B e C) iniciam suas operações simultaneamente às 06h00 da manhã. A linha A tem saídas regulares a cada 15 minutos, a linha B a cada 20 minutos e a linha C a cada 30 minutos.',
        comando: 'A que horas as três linhas voltarão a partir juntas do terminal pela primeira vez após o início das operações?',
        alternativa_a: '06h30',
        alternativa_b: '06h45',
        alternativa_c: '07h00',
        alternativa_d: '07h30',
        alternativa_e: '08h00',
        gabarito: 'C'
    },
    {
        numero: 17,
        texto_apoio: 'Em um laboratório de microbiologia, observou-se que a população de determinada bactéria dobra de quantidade a cada 3 horas sob condições ideais de temperatura e nutrientes. No início do experimento, havia exatamente 500 bactérias na amostra.',
        comando: 'Após 12 horas de observação, o número total de bactérias na amostra será igual a:',
        alternativa_a: '2.000',
        alternativa_b: '4.000',
        alternativa_c: '6.000',
        alternativa_d: '8.000',
        alternativa_e: '16.000',
        gabarito: 'D'
    },
    {
        numero: 18,
        texto_apoio: 'Uma escada rígida de 5 metros de comprimento está apoiada em uma parede vertical perfeitamente perpendicular ao piso horizontal, com sua base posicionada a 3 metros de distância da parede. Em determinado momento, a base da escada desliza 1 metro para trás, ficando a 4 metros da parede.',
        comando: 'Com esse deslizamento, quantos metros a extremidade superior da escada desceu ao longo da parede?',
        alternativa_a: '0,5',
        alternativa_b: '1,0',
        alternativa_c: '1,5',
        alternativa_d: '2,0',
        alternativa_e: '3,0',
        gabarito: 'B'
    },
    {
        numero: 19,
        texto_apoio: 'Em um evento corporativo, será servido suco em copos descartáveis no formato de cone circular reto, com raio da abertura superior igual a 3 cm e altura igual a 10 cm. Utilize 3 como aproximação para pi.',
        comando: 'Quantos desses copos, completamente cheios, são necessários para esvaziar totalmente uma jarra contendo 1,8 litro de suco?',
        alternativa_a: '10',
        alternativa_b: '15',
        alternativa_c: '18',
        alternativa_d: '20',
        alternativa_e: '30',
        gabarito: 'D'
    },
    {
        numero: 20,
        texto_apoio: 'Uma loja de eletrodomésticos anuncia uma geladeira por R$ 1.500,00 com 10% de desconto promocional. Além disso, para pagamentos realizados à vista via Pix, a loja concede um desconto adicional de 10% aplicado sobre o valor já reduzido pela primeira promoção.',
        comando: 'O valor final pago por um cliente que adquirir essa geladeira via Pix será de:',
        alternativa_a: 'R$ 1.200,00',
        alternativa_b: 'R$ 1.215,00',
        alternativa_c: 'R$ 1.250,00',
        alternativa_d: 'R$ 1.300,00',
        alternativa_e: 'R$ 1.350,00',
        gabarito: 'B'
    },
    {
        numero: 21,
        texto_apoio: 'A média aritmética das idades dos 5 jogadores titulares de uma equipe de basquete que iniciou uma partida era de 24 anos. Durante o jogo, um atleta de 28 anos foi substituído por um reserva mais jovem, fazendo com que a média de idade da equipe em quadra passasse a ser de 23 anos.',
        comando: 'A idade do jogador reserva que entrou na partida é igual a:',
        alternativa_a: '20 anos',
        alternativa_b: '21 anos',
        alternativa_c: '22 anos',
        alternativa_d: '23 anos',
        alternativa_e: '24 anos',
        gabarito: 'D'
    },
    {
        numero: 22,
        texto_apoio: 'Um motorista realizou o trajeto de ida entre duas cidades em exatamente 4 horas, mantendo uma velocidade escalar média de 90 km/h. Na viagem de volta, devido a interdições parciais na rodovia, sua velocidade média reduziu-se para 60 km/h.',
        comando: 'O tempo gasto por esse motorista na viagem de volta foi de:',
        alternativa_a: '2 horas e 40 minutos',
        alternativa_b: '4 horas e 30 minutos',
        alternativa_c: '5 horas',
        alternativa_d: '6 horas',
        alternativa_e: '6 horas e 30 minutos',
        gabarito: 'D'
    },
    {
        numero: 23,
        texto_apoio: 'Ao receber seu salário mensal, um trabalhador destina 1/3 do valor total para o pagamento do aluguel e gasta 2/5 do dinheiro restante com alimentação. Após essas duas despesas, ainda lhe sobram R$ 1.200,00 para outros gastos.',
        comando: 'O valor integral do salário mensal desse trabalhador é:',
        alternativa_a: 'R$ 2.400,00',
        alternativa_b: 'R$ 2.800,00',
        alternativa_c: 'R$ 3.000,00',
        alternativa_d: 'R$ 3.200,00',
        alternativa_e: 'R$ 3.600,00',
        gabarito: 'C'
    },
    {
        numero: 24,
        texto_apoio: 'Um terreno urbano possui o formato de um trapézio retângulo cuja base maior mede 24 metros, a base menor mede 16 metros e a altura é igual a 15 metros. Na região onde o imóvel está localizado, o metro quadrado é avaliado em R$ 500,00.',
        comando: 'O valor de mercado desse terreno corresponde a:',
        alternativa_a: 'R$ 120.000,00',
        alternativa_b: 'R$ 140.000,00',
        alternativa_c: 'R$ 150.000,00',
        alternativa_d: 'R$ 180.000,00',
        alternativa_e: 'R$ 300.000,00',
        gabarito: 'C'
    },
    {
        numero: 25,
        texto_apoio: 'Uma esfera metálica maciça com raio de 6 cm será fundida para a fabricação de esferas maciças menores e idênticas, cada uma com raio de 2 cm. Desprezando qualquer perda de material durante o processo de fundição, pretende-se aproveitar todo o metal disponível.',
        comando: 'A quantidade máxima de esferas menores que poderá ser obtida é:',
        alternativa_a: '3',
        alternativa_b: '9',
        alternativa_c: '12',
        alternativa_d: '18',
        alternativa_e: '27',
        gabarito: 'E'
    },
    {
        numero: 26,
        texto_apoio: 'O nível sonoro N, medido em decibel (dB), relaciona-se com a intensidade física do som I (em W/m^2) pela expressão N = 10 * log10(I / I0), em que I0 = 10^-12 W/m^2 representa o limiar da audição humana. Durante uma apresentação musical, o sensor registrou uma intensidade sonora I = 10^-2 W/m^2.',
        comando: 'O nível sonoro registrado pelo sensor durante essa apresentação foi de:',
        alternativa_a: '10 dB',
        alternativa_b: '20 dB',
        alternativa_c: '100 dB',
        alternativa_d: '120 dB',
        alternativa_e: '140 dB',
        gabarito: 'C'
    },
    {
        numero: 27,
        texto_apoio: 'Um topógrafo posicionado sobre um terreno plano observa o ponto mais alto de uma torre de transmissão sob um ângulo de elevação de 30 graus. Ao caminhar 40 metros em linha reta na direção da base da torre, ele passa a observar o mesmo topo sob um ângulo de elevação de 60 graus.',
        comando: 'Desprezando a altura do aparelho de medição, a altura dessa torre, em metro, é igual a:',
        alternativa_a: '20',
        alternativa_b: '20 raiz de 2',
        alternativa_c: '20 raiz de 3',
        alternativa_d: '40',
        alternativa_e: '40 raiz de 3',
        gabarito: 'C'
    },
    {
        numero: 28,
        texto_apoio: 'Em uma turma composta por 50 estudantes, realizou-se uma pesquisa sobre preferências esportivas: 30 afirmaram praticar futebol, 20 afirmaram praticar voleibol e 10 declararam praticar ambas as modalidades.',
        comando: 'Escolhendo-se um estudante dessa turma ao acaso, a probabilidade de ele não praticar nenhuma dessas duas modalidades é de:',
        alternativa_a: '10%',
        alternativa_b: '20%',
        alternativa_c: '30%',
        alternativa_d: '40%',
        alternativa_e: '80%',
        gabarito: 'B'
    },
    {
        numero: 29,
        texto_apoio: 'Um lojista adquire um produto junto ao fornecedor pelo preço de custo de R$ 80,00. Para cobrir despesas operacionais e garantir rentabilidade, ele deseja fixar um preço de venda de modo que o lucro obtido corresponda exatamente a 20% do preço final de venda.',
        comando: 'Por qual valor o lojista deve comercializar esse produto?',
        alternativa_a: 'R$ 96,00',
        alternativa_b: 'R$ 100,00',
        alternativa_c: 'R$ 104,00',
        alternativa_d: 'R$ 110,00',
        alternativa_e: 'R$ 120,00',
        gabarito: 'B'
    },
    {
        numero: 30,
        texto_apoio: 'Preparando-se para uma meia maratona, um corredor estabeleceu uma planilha progressiva de treinos: no primeiro dia correu 2.000 metros e, a cada dia seguinte, aumentou a distância percorrida em exatamente 400 metros em relação ao dia anterior.',
        comando: 'Seguindo rigorosamente esse planejamento, a distância que o atleta correrá no 15º dia de treino será de:',
        alternativa_a: '5.600 metros',
        alternativa_b: '6.000 metros',
        alternativa_c: '7.200 metros',
        alternativa_d: '7.600 metros',
        alternativa_e: '8.000 metros',
        gabarito: 'D'
    },
    {
        numero: 31,
        texto_apoio: 'Uma barraca de camping montada tem o formato de um prisma reto cuja base é um triângulo isósceles com 2 metros de largura na base e 1,5 metro de altura. O comprimento longitudinal da barraca (altura do prisma) mede 3 metros.',
        comando: 'O volume interno total dessa barraca montada é igual a:',
        alternativa_a: '3,0 m³',
        alternativa_b: '4,5 m³',
        alternativa_c: '6,0 m³',
        alternativa_d: '7,5 m³',
        alternativa_e: '9,0 m³',
        gabarito: 'B'
    },
    {
        numero: 32,
        texto_apoio: 'Uma loja registrou o número de unidades vendidas de um produto durante os cinco dias úteis de uma semana: Segunda-feira (18), Terça-feira (22), Quarta-feira (15), Quinta-feira (25) e Sexta-feira (30).',
        comando: 'A média diária de vendas nesse período e o dia da semana cuja quantidade vendida corresponde exatamente à mediana da distribuição são, respectivamente:',
        alternativa_a: '20 e Segunda-feira',
        alternativa_b: '22 e Terça-feira',
        alternativa_c: '22 e Quarta-feira',
        alternativa_d: '24 e Quinta-feira',
        alternativa_e: '25 e Sexta-feira',
        gabarito: 'B'
    },
    {
        numero: 33,
        texto_apoio: 'Um aplicativo de mensagens cria códigos de verificação para novos usuários gerando aleatoriamente anagramas distintos formados com todas as letras da palavra ARARA.',
        comando: 'A quantidade máxima de códigos diferentes que esse sistema consegue gerar utilizando essa palavra é:',
        alternativa_a: '10',
        alternativa_b: '20',
        alternativa_c: '30',
        alternativa_d: '60',
        alternativa_e: '120',
        gabarito: 'A'
    },
    {
        numero: 34,
        texto_apoio: 'O rótulo de uma garrafa de suco concentrado orienta que, para obter o sabor ideal, deve-se misturar 1 parte de suco concentrado para cada 4 partes de água potável. Uma pessoa deseja preparar 2,5 litros (2.500 mL) dessa bebida pronta seguindo rigorosamente a proporção indicada.',
        comando: 'A quantidade de suco concentrado necessária para esse preparo é de:',
        alternativa_a: '400 mL',
        alternativa_b: '500 mL',
        alternativa_c: '625 mL',
        alternativa_d: '1.000 mL',
        alternativa_e: '2.000 mL',
        gabarito: 'B'
    },
    {
        numero: 35,
        texto_apoio: 'Em uma tarde ensolarada, um poste vertical de 6 metros de altura projeta sobre o solo plano uma sombra de 4 metros de comprimento. No mesmo instante, um edifício residencial vizinho projeta uma sombra de 28 metros de comprimento.',
        comando: 'A altura desse edifício residencial é igual a:',
        alternativa_a: '18,6 metros',
        alternativa_b: '30,0 metros',
        alternativa_c: '36,0 metros',
        alternativa_d: '42,0 metros',
        alternativa_e: '48,0 metros',
        gabarito: 'D'
    },
    {
        numero: 36,
        texto_apoio: 'O custo mensal total C(x), em real, para fabricar x unidades de um brinquedo educativo é dado por C(x) = 1.200 + 15x. Cada unidade produzida é vendida no mercado por R$ 35,00, gerando uma receita R(x) = 35x.',
        comando: 'Qual é o número mínimo de unidades que devem ser fabricadas e vendidas em um mês para que a empresa obtenha lucro positivo?',
        alternativa_a: '35',
        alternativa_b: '40',
        alternativa_c: '60',
        alternativa_d: '61',
        alternativa_e: '80',
        gabarito: 'D'
    },
    {
        numero: 37,
        texto_apoio: 'Um registro hidráulico defeituoso permite o vazamento de água à taxa constante de 1 gota a cada 2 segundos. Considerando que o volume médio de 20 gotas equivale a 1 mL, um técnico calculou o desperdício acumulado ao longo de um dia inteiro (24 horas).',
        comando: 'O volume total de água desperdiçado em 24 horas é igual a:',
        alternativa_a: '1,08 litro',
        alternativa_b: '2,16 litros',
        alternativa_c: '4,32 litros',
        alternativa_d: '21,60 litros',
        alternativa_e: '43,20 litros',
        gabarito: 'B'
    },
    {
        numero: 38,
        texto_apoio: 'Um monumento decorativo maciço possui o formato de uma pirâmide quadrangular regular, cuja aresta da base mede 6 cm e a altura mede 4 cm.',
        comando: 'O volume desse monumento, em centímetro cúbico, é igual a:',
        alternativa_a: '24',
        alternativa_b: '36',
        alternativa_c: '48',
        alternativa_d: '72',
        alternativa_e: '144',
        gabarito: 'C'
    },
    {
        numero: 39,
        texto_apoio: 'Em um experimento de física, uma esfera elástica é abandonada do repouso a uma altura de 16 metros acima de um piso rígido. A cada colisão com o solo, a esfera perde energia mecânica e atinge exatamente a metade da altura máxima alcançada no salto anterior.',
        comando: 'Qual será a altura máxima atingida pela esfera imediatamente após o quarto toque no solo?',
        alternativa_a: '0,5 metro',
        alternativa_b: '1,0 metro',
        alternativa_c: '2,0 metros',
        alternativa_d: '4,0 metros',
        alternativa_e: '8,0 metros',
        gabarito: 'B'
    },
    {
        numero: 40,
        texto_apoio: 'O projeto paisagístico de um condomínio prevê a construção de um canteiro de flores no formato de um hexágono regular com lado medindo 2 metros. Utilize 1,7 como aproximação para raiz de 3.',
        comando: 'A área aproximada destinada a esse canteiro, em metro quadrado, é:',
        alternativa_a: '5,1',
        alternativa_b: '6,8',
        alternativa_c: '10,2',
        alternativa_d: '12,0',
        alternativa_e: '20,4',
        gabarito: 'C'
    },
    {
        numero: 41,
        texto_apoio: 'Um microempreendedor contraiu um empréstimo de R$ 5.000,00 junto a uma cooperativa de crédito sob o regime de juros simples, com taxa mensal de 2,5%. O contrato prevê a quitação integral da dívida em uma única parcela após 8 meses.',
        comando: 'O montante total a ser pago pelo microempreendedor na data de vencimento será de:',
        alternativa_a: 'R$ 1.000,00',
        alternativa_b: 'R$ 5.200,00',
        alternativa_c: 'R$ 5.800,00',
        alternativa_d: 'R$ 6.000,00',
        alternativa_e: 'R$ 6.250,00',
        gabarito: 'D'
    },
    {
        numero: 42,
        texto_apoio: 'Em um jogo de tabuleiro, dois dados cúbicos convencionais e não viciados, com faces numeradas de 1 a 6, são lançados simultaneamente sobre uma mesa. O jogador avança casas especiais caso a soma dos pontos das faces superiores seja igual a 9.',
        comando: 'A probabilidade de um jogador obter soma igual a 9 em um lançamento é:',
        alternativa_a: '1/12',
        alternativa_b: '1/9',
        alternativa_c: '1/6',
        alternativa_d: '1/4',
        alternativa_e: '5/36',
        gabarito: 'B'
    },
    {
        numero: 43,
        texto_apoio: 'No sistema de coordenadas cartesianas utilizado por uma central de emergências, em que cada unidade nos eixos equivale a 1 km, uma ambulância encontra-se estacionada no ponto A(2, 3) e recebe um chamado para atender uma ocorrência no ponto B(8, 11).',
        comando: 'Considerando um deslocamento em linha reta entre os dois pontos, a distância percorrida pela ambulância será de:',
        alternativa_a: '6 km',
        alternativa_b: '8 km',
        alternativa_c: '10 km',
        alternativa_d: '12 km',
        alternativa_e: '14 km',
        gabarito: 'C'
    },
    {
        numero: 44,
        texto_apoio: 'Cinco máquinas industriais (I, II, III, IV e V) foram avaliadas durante uma semana quanto à produção diária de parafusos. Todas apresentaram exatamente a mesma média de 500 parafusos por dia, mas registraram os seguintes desvios-padrão: Máquina I (12,4), Máquina II (3,2), Máquina III (8,9), Máquina IV (15,0) e Máquina V (5,7). A diretoria premiará a máquina que demonstrou maior regularidade operacional.',
        comando: 'Qual máquina deve receber a premiação?',
        alternativa_a: 'Máquina I',
        alternativa_b: 'Máquina II',
        alternativa_c: 'Máquina III',
        alternativa_d: 'Máquina IV',
        alternativa_e: 'Máquina V',
        gabarito: 'B'
    },
    {
        numero: 45,
        texto_apoio: 'Uma caixa organizadora no formato de cubo sem tampa possui aresta medindo 50 cm. Deseja-se revestir externamente todas as cinco faces dessa caixa (o fundo e as quatro faces laterais) utilizando folhas de papel adesivo, sem sobreposições ou sobras.',
        comando: 'A área mínima de papel adesivo necessária para realizar esse revestimento, em metro quadrado, é igual a:',
        alternativa_a: '1,00',
        alternativa_b: '1,25',
        alternativa_c: '1,50',
        alternativa_d: '2,50',
        alternativa_e: '12,50',
        gabarito: 'B'
    }
];

async function popularSimuladoMatematica({ run, get }) {
    const SIMULADO_MATEMATICA_ID = 6;

    const existente = await get(
        `SELECT COUNT(*) as total FROM questoes WHERE simulado_id = ?`,
        [SIMULADO_MATEMATICA_ID]
    );

    if (existente && existente.total > 0) return;

    await run('BEGIN TRANSACTION');
    try {
        for (const q of questoesMatematica) {
            await run(
                `INSERT INTO questoes (
                    simulado_id, numero, texto_apoio, imagem_url, comando,
                    alternativa_a, alternativa_b, alternativa_c, alternativa_d, alternativa_e, gabarito
                ) VALUES (?, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    SIMULADO_MATEMATICA_ID,
                    q.numero,
                    q.texto_apoio,
                    q.comando,
                    q.alternativa_a,
                    q.alternativa_b,
                    q.alternativa_c,
                    q.alternativa_d,
                    q.alternativa_e,
                    q.gabarito
                ]
            );
        }
        await run('COMMIT');
        console.log('45 questões do Simulado de Matemática inseridas com sucesso.');
    } catch (err) {
        await run('ROLLBACK');
        console.error('Erro ao inserir questões de Matemática:', err.message);
    }
}

module.exports = { popularSimuladoMatematica };