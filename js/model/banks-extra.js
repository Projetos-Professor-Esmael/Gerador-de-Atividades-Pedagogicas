'use strict';
/* MODEL: amplia os 5 temas originais e cria 4 temas novos.
   Formatos: p = PALAVRA: dica | q = pergunta | A | B | C | D | índice da correta (0 a 3)
             c = [texto, "pergunta | resposta esperada"] | v = afirmação | V/F | correção
             l = frase com [lacunas] | s = sequências separadas por linha em branco (1ª linha = título) */
(function(){
const P=s=>s.trim().split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i).trim(),l.slice(i+1).trim()]});
const Q=s=>s.trim().split('\n').map(l=>{const a=l.split('|').map(x=>x.trim());return[a[0],a.slice(1,5),+a[5]]});
const L=s=>s.trim().split('\n'),S=s=>s.trim().split(/\n\s*\n/);
function add(k,label,d){
  const b=banks[k]||(banks[k]={label:label,pairs:[],phrases:[],quiz:[],casos:[]});
  b.casos=b.casos||[b.caso];
  b.pairs.push.apply(b.pairs,P(d.p));b.phrases.push.apply(b.phrases,L(d.f));b.quiz.push.apply(b.quiz,Q(d.q));
  d.c.forEach(c=>b.casos.push([c[0],c[1].trim().split('\n').map(l=>l.split('|').map(x=>x.trim()))]));
  b.caso=b.caso||b.casos[0];
  b.vf=(b.vf||[]).concat(L(d.v));b.lac=(b.lac||[]).concat(L(d.l));b.seq=(b.seq||[]).concat(S(d.s));
}

add('natureza',0,{
p:`NUVEM: Reunião de gotículas de água no céu
VENTO: Ar em movimento
CACHOEIRA: Queda de água de um rio
RECICLAR: Transformar o lixo em novos produtos
CAMPO: Área aberta usada para plantar ou criar animais
ESTAÇÃO: Cada uma das quatro divisões do ano`,
f:`ÁGUA É VIDA E PRECISA SER PRESERVADA`,
q:`Qual gás as plantas absorvem do ar para a fotossíntese? | Oxigênio | Gás carbônico | Nitrogênio | Hélio | 1
O que significa reciclar? | Jogar fora | Queimar o lixo | Reaproveitar materiais para fazer novos produtos | Enterrar o lixo | 2
Qual destas é uma fonte de energia renovável? | Carvão | Petróleo | Energia solar | Gás natural | 2`,
c:[['O rio que passa perto da escola está com lixo nas margens e a água ficou turva. Moradores reclamam do mau cheiro, e os pescadores dizem que há menos peixes do que antes.\nA turma de Ciências foi convidada a fazer uma campanha para recuperar o rio.',
`Quais problemas aparecem no texto? | Lixo nas margens, água turva, mau cheiro e redução dos peixes.
Que ações a campanha pode incluir? | Mutirão de limpeza, cartazes educativos, coleta seletiva e conversa com a comunidade.
Como cada pessoa pode ajudar a proteger o rio? | Resposta pessoal: não jogar lixo, economizar água, descartar óleo corretamente, entre outras.`]],
v:`A fotossíntese acontece principalmente nas folhas. | V
A raiz prende a planta ao solo e absorve água. | V
O oceano é formado por água doce. | F | O oceano é formado por água salgada.
A semente germina sem precisar de água. | F | A semente precisa de água e de temperatura adequada para germinar.
O Sol é a principal fonte de energia para a vida na Terra. | V
As nuvens são formadas por gotículas de água. | V`,
l:`A [fotossíntese] é o processo pelo qual as plantas produzem seu alimento.
A [raiz] fixa a planta no solo e absorve a água.
A água da [chuva] cai das [nuvens].
Reciclar ajuda a diminuir a quantidade de [lixo] no planeta.`,
s:`Ciclo da planta
Semente
Germinação
Muda
Planta adulta
Flores e frutos

Ciclo da água
Evaporação
Condensação
Precipitação
Escoamento até rios e mares`});

add('animais',0,{
p:`JACARÉ: Réptil de focinho comprido que vive em rios
ARARA: Ave grande e colorida
ONÇA: Maior felino das Américas
BOTO: Golfinho de água doce da Amazônia
TUCANO: Ave de bico grande e colorido
PEIXE: Animal que vive na água e respira por brânquias`,
f:`CADA ANIMAL TEM UM PAPEL NA NATUREZA`,
q:`Como se chamam os animais que se alimentam só de plantas? | Carnívoros | Herbívoros | Onívoros | Decompositores | 1
Qual animal passa por metamorfose? | Cachorro | Cavalo | Borboleta | Gato | 2
Qual destes animais é um réptil? | Sapo | Jacaré | Golfinho | Coruja | 1`,
c:[['Na casa de Marina, o cachorro Bolinha late muito à noite e está perdendo pelos. A família descobriu que ele passa o dia sozinho, sem passear e com pouca água.\nA veterinária explicou que animais domésticos precisam de alimentação adequada, exercícios, vacinas e muito carinho.',
`O que pode estar prejudicando a saúde do Bolinha? | Passar o dia sozinho, falta de passeios e pouca água.
Quais cuidados um animal doméstico precisa receber? | Alimentação adequada, água limpa, vacinas, passeios, abrigo e carinho.
Por que é importante pensar antes de adotar um animal? | Resposta pessoal: adotar é uma responsabilidade que dura toda a vida do animal.`]],
v:`O elefante é o maior animal terrestre. | V
Os golfinhos são peixes. | F | Os golfinhos são mamíferos marinhos.
As abelhas produzem mel. | V
Os pinguins voam longas distâncias. | F | Os pinguins são aves que não voam, mas nadam muito bem.
A baleia é o maior mamífero dos oceanos. | V
Os insetos adultos têm seis patas. | V`,
l:`A [baleia] é o maior mamífero que vive nos oceanos.
Os [insetos] têm seis patas e o corpo dividido em três partes.
A [abelha] produz o [mel] que comemos.
Os animais que comem apenas plantas são chamados de [herbívoros].`,
s:`Ciclo da borboleta
Ovo
Lagarta
Casulo (pupa)
Borboleta adulta

Cadeia alimentar
Planta
Gafanhoto
Sapo
Cobra`});

add('escola',0,{
p:`DIRETOR: Pessoa que coordena a escola
UNIFORME: Roupa usada pelos alunos
PROVA: Avaliação para mostrar o que aprendemos
AULA: Momento de ensinar e aprender
LIÇÃO: Tarefa para estudar e praticar
MERENDA: Lanche oferecido na escola`,
f:`ESTUDAR HOJE É CONSTRUIR O AMANHÃ`,
q:`Qual destas palavras é um substantivo? | Correr | Bonito | Escola | Rapidamente | 2
Quantas sílabas tem a palavra "caderno"? | Duas | Três | Quatro | Cinco | 1
Qual é o resultado de 6 + 7? | 12 | 13 | 14 | 11 | 1`,
c:[['Na turma do 5º ano, a hora do recreio vem sendo marcada por empurrões e disputas pela quadra. Alguns alunos ficam de fora das brincadeiras porque os maiores ocupam todo o espaço.\nA professora propôs que a turma criasse regras para que todos pudessem brincar.',
`Qual é o problema descrito no texto? | Disputa pela quadra e exclusão de alunos das brincadeiras.
Que regras a turma pode criar para o recreio? | Revezamento de turnos, divisão de espaços, respeito aos colegas e escolha de mediadores.
Como você se sentiria sendo excluído? O que faria para incluir alguém? | Resposta pessoal. Avaliar empatia e propostas de inclusão.`]],
v:`A biblioteca é um lugar para ler e pesquisar. | V
A régua serve para medir e traçar linhas retas. | V
O recreio acontece apenas dentro da sala de aula. | F | O recreio costuma acontecer em espaços como o pátio e a quadra.
Respeitar os colegas ajuda a construir um bom ambiente na escola. | V
A palavra "escola" é um verbo. | F | "Escola" é um substantivo.
A palavra "caderno" tem três sílabas. | V`,
l:`Na [biblioteca] encontramos livros para ler e pesquisar.
A [régua] é usada para medir.
O [professor] ensina e o [aluno] aprende.
A [borracha] serve para apagar o que foi escrito a lápis.`,
s:`Rotina de estudo
Anotar a lição
Organizar o material
Fazer a tarefa com atenção
Revisar as respostas
Guardar o caderno na mochila

Como produzir um texto
Pensar nas ideias
Escrever o rascunho
Revisar o que foi escrito
Passar a limpo`});

add('alimentos',0,{
p:`ABACATE: Fruta de polpa cremosa e casca verde
PÃO: Alimento feito com farinha de trigo
OVO: Alimento produzido pela galinha
BATATA: Tubérculo que cresce debaixo da terra
UVA: Fruta pequena que nasce em cachos
SUCO: Bebida feita com frutas`,
f:`ÁGUA E FRUTAS FAZEM BEM PARA A SAÚDE`,
q:`Qual vitamina é abundante na laranja? | Vitamina C | Vitamina D | Vitamina K | Vitamina B12 | 0
Qual grupo de alimentos fornece energia rápida ao corpo? | Carboidratos | Vitaminas | Fibras | Sais minerais | 0
Por que devemos lavar as frutas antes de comer? | Para tirar o sabor | Para eliminar sujeira e micro-organismos | Para deixá-las mais doces | Para mudar a cor | 1`,
c:[['A turma do 3º ano plantou alface e cenoura na horta da escola. Depois de algumas semanas, perceberam que algumas plantas estavam murchas e com folhas furadas.\nA professora sugeriu pesquisar como cuidar melhor da horta e observar os horários de rega.',
`O que aconteceu com as plantas da horta? | Algumas ficaram murchas e com folhas furadas.
O que a turma pode fazer para recuperar a horta? | Regar no horário adequado, retirar pragas manualmente, adubar e acompanhar o crescimento.
Que alimentos da horta você gostaria de provar? Por quê? | Resposta pessoal. Avaliar a justificativa.`]],
v:`O leite é fonte de cálcio. | V
A pipoca é feita de milho. | V
A batata cresce em galhos de árvores altas. | F | A batata é um tubérculo que cresce debaixo da terra.
Frutas e verduras fornecem vitaminas e fibras. | V
Refrigerante é a melhor bebida para hidratar o corpo. | F | A água é a melhor bebida para hidratar o corpo.
O queijo é feito a partir do leite. | V`,
l:`O [leite] é uma boa fonte de cálcio.
A [pipoca] é feita de [milho].
A [laranja] é rica em vitamina C.
Devemos [lavar] as mãos antes de comer.`,
s:`Como fazer um suco de laranja
Lavar as laranjas
Cortar as laranjas ao meio
Espremer o suco
Servir em um copo

Do plantio ao prato
Plantar a semente
Regar e cuidar da planta
Colher o alimento
Lavar e preparar
Comer`});

add('universo',0,{
p:`SOL: Estrela mais próxima da Terra
TERRA: Planeta onde vivemos
JÚPITER: Maior planeta do Sistema Solar
VÊNUS: Planeta mais quente do Sistema Solar
ECLIPSE: Quando um astro encobre a luz de outro
CONSTELAÇÃO: Grupo de estrelas que forma uma figura no céu`,
f:`OBSERVAR O CÉU É DESCOBRIR O UNIVERSO`,
q:`Qual é o maior planeta do Sistema Solar? | Terra | Júpiter | Marte | Mercúrio | 1
Quantos planetas tem o Sistema Solar? | Sete | Oito | Nove | Dez | 1
O que causa o dia e a noite na Terra? | A translação | O movimento da Lua | A rotação da Terra | As estações do ano | 2`,
c:[['Durante uma noite sem nuvens, Pedro observou o céu com o pai e viu pontos brilhantes. Ficou em dúvida: eram estrelas ou planetas? O pai explicou que, a olho nu, os planetas parecem estrelas, mas a luz deles pisca menos.\nPedro decidiu pesquisar e montar um caderno de observações do céu.',
`Qual era a dúvida de Pedro? | Se os pontos brilhantes no céu eram estrelas ou planetas.
Como Pedro pode registrar suas observações? | Desenhando o céu, anotando data, hora e posição dos astros e comparando com mapas celestes.
O que você gostaria de descobrir sobre o céu? | Resposta pessoal. Avaliar curiosidade e clareza.`]],
v:`O Sol é uma estrela. | V
A Lua tem luz própria. | F | A Lua reflete a luz do Sol.
O Sistema Solar possui oito planetas. | V
A Terra é o maior planeta do Sistema Solar. | F | O maior planeta é Júpiter.
O dia e a noite acontecem por causa da rotação da Terra. | V
Saturno é famoso por seus anéis. | V`,
l:`O [Sol] é a estrela mais próxima da Terra.
A [Lua] é o satélite natural da Terra.
A Terra gira ao redor do Sol em um movimento chamado [translação].
O planeta [Marte] é conhecido como planeta vermelho.`,
s:`Ordem dos planetas a partir do Sol
Mercúrio
Vênus
Terra
Marte
Júpiter

Fases da Lua
Lua nova
Quarto crescente
Lua cheia
Quarto minguante`});

add('corpo','Corpo humano',{
p:`CORAÇÃO: Órgão que bombeia o sangue
PULMÃO: Órgão responsável pela respiração
CÉREBRO: Órgão que comanda o corpo
ESTÔMAGO: Órgão que recebe o alimento
OSSO: Parte dura que sustenta o corpo
MÚSCULO: Tecido que permite o movimento
SANGUE: Líquido vermelho que circula no corpo
PELE: Maior órgão do corpo humano
DENTE: Ajuda a mastigar os alimentos
OLHO: Órgão da visão
OUVIDO: Órgão da audição
NARIZ: Órgão do olfato`,
f:`CUIDAR DO CORPO É CUIDAR DA SAÚDE
MENTE SÃ EM CORPO SÃO`,
q:`Qual órgão bombeia o sangue pelo corpo? | Pulmão | Coração | Estômago | Rim | 1
Qual órgão é responsável pela audição? | Olho | Nariz | Ouvido | Língua | 2
Qual é o maior órgão do corpo humano? | Fígado | Cérebro | Pele | Coração | 2
Qual hábito ajuda a prevenir cáries? | Escovar os dentes | Comer muito doce | Evitar o dentista | Beber refrigerante | 0
Qual sentido usamos para perceber sabores? | Visão | Paladar | Olfato | Audição | 1`,
c:[['Lucas anda com sono na escola, não tem vontade de brincar e reclama de dor de barriga depois do almoço. Ele costuma dormir tarde, comer salgadinhos e quase não bebe água.\nA enfermeira do posto de saúde conversou com a turma sobre hábitos saudáveis.',
`Que hábitos podem estar prejudicando a saúde de Lucas? | Dormir tarde, comer muitos salgadinhos e beber pouca água.
O que Lucas poderia mudar na rotina? | Dormir cedo, comer frutas e verduras, beber água e praticar atividades físicas.
Que cuidados você tem com a sua saúde? | Resposta pessoal. Avaliar clareza e coerência.`]],
v:`O coração bombeia o sangue. | V
Os pulmões fazem parte do sistema respiratório. | V
O cérebro fica localizado no abdômen. | F | O cérebro fica dentro do crânio, na cabeça.
Escovar os dentes ajuda a evitar cáries. | V
Os ossos não têm função de proteção. | F | Os ossos sustentam o corpo e protegem órgãos, como o crânio protege o cérebro.
O corpo humano precisa de água todos os dias. | V`,
l:`O [coração] bombeia o sangue para todo o corpo.
Respiramos pelo nariz e o ar chega aos [pulmões].
Os [ossos] sustentam o corpo e protegem os órgãos.
A [pele] é o maior órgão do corpo humano.`,
s:`Caminho do ar na respiração
Nariz
Faringe
Laringe
Traqueia
Pulmões

Higiene bucal
Colocar pasta na escova
Escovar todos os dentes
Cuspir o excesso de pasta
Enxaguar a boca`});

add('brasil','Brasil',{
p:`BRASÍLIA: Capital do Brasil
AMAZÔNIA: Maior floresta tropical do mundo
PANTANAL: Maior planície alagável do planeta
SAMBA: Ritmo musical símbolo do Brasil
FEIJOADA: Prato típico feito com feijão preto
CARNAVAL: Grande festa popular brasileira
BANDEIRA: Símbolo verde, amarelo, azul e branco
PORTUGUÊS: Língua oficial do Brasil
CAPOEIRA: Luta e dança de origem afro-brasileira
FOLCLORE: Conjunto de lendas e tradições populares
SERTÃO: Região do interior do Nordeste de clima semiárido
ATLÂNTICO: Oceano que banha o litoral brasileiro`,
f:`O BRASIL É UM PAÍS DE MUITAS CULTURAS
A DIVERSIDADE FAZ O BRASIL MAIS RICO`,
q:`Qual é a capital do Brasil? | Rio de Janeiro | São Paulo | Brasília | Salvador | 2
Quantas unidades federativas (estados e Distrito Federal) tem o Brasil? | 25 | 26 | 27 | 28 | 2
Qual é a maior floresta tropical do mundo? | Mata Atlântica | Floresta Amazônica | Caatinga | Pampa | 1
Qual é a língua oficial do Brasil? | Espanhol | Inglês | Português | Francês | 2
Qual oceano banha o litoral brasileiro? | Pacífico | Atlântico | Índico | Glacial Ártico | 1`,
c:[['A escola vai realizar a Feira da Cultura Brasileira. Cada turma ficou responsável por uma região do país, mas os alunos do 5º ano descobriram que ninguém sabia muito sobre a região Norte.\nEles precisam pesquisar danças, comidas, lendas e paisagens para montar o estande.',
`Qual é o desafio da turma do 5º ano? | Pesquisar a região Norte, sobre a qual sabem pouco, para montar o estande.
Que elementos culturais podem fazer parte do estande? | Danças, comidas típicas, lendas, músicas, artesanato e paisagens da região.
Por que conhecer culturas diferentes é importante? | Resposta pessoal: respeito à diversidade, ampliação de conhecimento e valorização das tradições.`]],
v:`Brasília é a capital do Brasil. | V
O português é a língua oficial do Brasil. | V
A Amazônia é a maior floresta tropical do mundo. | V
O Brasil fica na Europa. | F | O Brasil fica na América do Sul.
A bandeira do Brasil tem as cores vermelha e preta. | F | As cores principais são verde, amarelo, azul e branco.
O Carnaval é uma festa popular brasileira. | V`,
l:`A capital do Brasil é [Brasília].
A língua oficial do Brasil é o [português].
O [Pantanal] é uma grande planície alagável.
O oceano [Atlântico] banha o litoral brasileiro.`,
s:`Fatos da História do Brasil
Chegada dos portugueses (1500)
Independência (1822)
Proclamação da República (1889)
Constituição Cidadã (1988)

Etapas para pesquisar um tema
Escolher o tema
Buscar fontes confiáveis
Anotar o que aprendeu
Apresentar para a turma`});

add('matematica','Matemática',{
p:`SOMA: Resultado da adição
SUBTRAÇÃO: Operação que tira uma quantidade de outra
PRODUTO: Resultado da multiplicação
DIVISÃO: Operação que reparte em partes iguais
TRIÂNGULO: Figura com três lados
QUADRADO: Quatro lados iguais e quatro ângulos retos
CÍRCULO: Figura redonda sem lados
RETÂNGULO: Quatro lados e quatro ângulos retos
DEZENA: Grupo de dez unidades
METADE: Uma de duas partes iguais
DOBRO: Duas vezes uma quantidade
FRAÇÃO: Representa partes de um todo`,
f:`A MATEMÁTICA ESTÁ EM TODO LUGAR
ERRAR FAZ PARTE DE APRENDER`,
q:`Quanto é 8 × 7? | 54 | 56 | 63 | 48 | 1
Quantos lados tem um hexágono? | Cinco | Seis | Sete | Oito | 1
Qual é a metade de 50? | 20 | 30 | 25 | 15 | 2
Qual é o dobro de 18? | 26 | 34 | 36 | 38 | 2
Quantos minutos tem uma hora? | 30 | 60 | 90 | 100 | 1`,
c:[['Na cantina, um suco custa R$ 4,00 e um pão de queijo custa R$ 3,00. Ana tem R$ 20,00 e quer comprar lanche para ela e para dois amigos, com um suco e um pão de queijo para cada um.\nEla ficou na dúvida se o dinheiro será suficiente.',
`Quanto custa um lanche completo (suco e pão de queijo)? | R$ 7,00.
O dinheiro de Ana é suficiente para três lanches? Mostre o cálculo. | Não. Três lanches custam R$ 21,00 e ela tem R$ 20,00; faltará R$ 1,00.
O que Ana pode fazer para resolver a situação? | Resposta pessoal: trocar um item por outro mais barato, dividir o valor ou comprar um lanche a menos.`]],
v:`Um triângulo tem três lados. | V
O dobro de 10 é 30. | F | O dobro de 10 é 20.
Um quadrado tem quatro lados iguais. | V
Dez unidades formam uma dezena. | V
A metade de 100 é 25. | F | A metade de 100 é 50.
Uma hora tem 60 minutos. | V`,
l:`Um [triângulo] tem três lados.
O resultado de uma adição chama-se [soma].
A [metade] de 20 é 10.
Cem centímetros formam um [metro].`,
s:`Resolver um problema de matemática
Ler o enunciado com atenção
Separar os dados importantes
Escolher a operação
Fazer o cálculo
Conferir a resposta

Números em ordem crescente
3
8
15
27
42`});

add('profissoes','Profissões',{
p:`MÉDICO: Cuida da saúde das pessoas
PROFESSOR: Ensina os estudantes
BOMBEIRO: Combate incêndios e salva vidas
PADEIRO: Faz pães e bolos
AGRICULTOR: Cultiva alimentos no campo
MOTORISTA: Conduz veículos
PEDREIRO: Constrói casas e prédios
COZINHEIRO: Prepara refeições
DENTISTA: Cuida dos dentes
ENGENHEIRO: Projeta pontes, prédios e máquinas
ARTISTA: Cria obras de arte
PILOTO: Conduz aviões`,
f:`TODO TRABALHO HONESTO MERECE RESPEITO
SONHAR É O PRIMEIRO PASSO PARA CONQUISTAR`,
q:`Quem combate incêndios? | Bombeiro | Padeiro | Dentista | Artista | 0
Quem cuida dos dentes? | Médico | Dentista | Piloto | Pedreiro | 1
Quem projeta pontes e prédios? | Engenheiro | Cozinheiro | Motorista | Agricultor | 0
Qual profissional produz alimentos no campo? | Padeiro | Agricultor | Piloto | Artista | 1
Quem ensina os estudantes na escola? | Professor | Bombeiro | Médico | Pedreiro | 0`,
c:[['Na Semana das Profissões, os pais de alguns alunos foram convidados a falar sobre o trabalho que fazem. Mariana ficou encantada com a fala do bombeiro, Rafael disse que prefere ser artista, e Júlia ainda não sabe o que quer ser.\nA professora pediu que cada aluno pesquisasse uma profissão e apresentasse à turma.',
`O que a Semana das Profissões propõe aos alunos? | Conhecer diferentes profissões por meio de relatos e pesquisas.
O que Júlia pode fazer para descobrir o que gosta? | Pesquisar profissões, conversar com profissionais, experimentar atividades e observar seus interesses.
Qual profissão você gostaria de pesquisar? Explique por quê. | Resposta pessoal. Avaliar justificativa e curiosidade.`]],
v:`O bombeiro combate incêndios. | V
O padeiro trabalha preparando pães. | V
O piloto conduz aviões. | V
O dentista cuida da saúde dos olhos. | F | O dentista cuida dos dentes; os olhos ficam com o oftalmologista.
O agricultor produz alimentos no campo. | V
O engenheiro só prepara refeições. | F | O engenheiro projeta e planeja construções, máquinas e sistemas.`,
l:`O [bombeiro] combate incêndios e salva vidas.
O [professor] ensina os estudantes na escola.
O [agricultor] cultiva alimentos no campo.
O [médico] cuida da saúde das pessoas.`,
s:`Etapas para construir uma casa
Planejar o projeto
Fazer a fundação
Levantar as paredes
Colocar o telhado
Pintar e decorar

Fazer um pão
Misturar os ingredientes
Deixar a massa descansar
Modelar o pão
Assar no forno`});
})();
