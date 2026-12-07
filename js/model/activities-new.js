'use strict';
/* MODEL: 5 novas atividades (Verdadeiro ou falso, Lacunas, Sequência, Matemática, Labirinto) */
ACT.vf={name:'Verdadeiro ou falso',icon:'badge-check',max:30,unit:'afirmações',label:'Afirmações',
  hint:'Uma por linha no formato Afirmação | V ou F. Nas falsas, acrescente a correção: Afirmação | F | texto correto.',
  ph:'A Lua é um satélite natural da Terra. | V\nO Sol é um planeta. | F | O Sol é uma estrela.',
  options:[{k:'mark',label:'Marcação',def:'par',ch:[['par','Parênteses ( V ) ( F )'],['circ','Circular Ⓥ ou Ⓕ']]},
           {k:'just',label:'Pedir correção das falsas',def:'nao',ch:YN},
           {k:'shuf',label:'Embaralhar afirmações',def:'nao',ch:YN}]};
ACT.lacunas={name:'Lacunas',icon:'text-cursor-input',max:20,unit:'frases',label:'Frases com [lacunas]',
  hint:'Escreva uma frase por linha e coloque entre colchetes as palavras a esconder. Exemplo: O [Sol] é uma estrela.',
  ph:'A [fotossíntese] acontece nas folhas.\nA água da [chuva] cai das [nuvens].',
  options:[{k:'bank',label:'Banco de palavras',def:'sim',ch:[['sim','Mostrar (embaralhado)'],['nao','Não mostrar']]},
           {k:'size',label:'Tamanho da lacuna',def:'prop',ch:[['prop','Proporcional à palavra'],['fixa','Fixo (não entrega a resposta)']]}]};
ACT.sequencia={name:'Sequência',icon:'list-ordered',max:8,unit:'sequências',label:'Sequências na ordem correta',
  hint:'Primeira linha: título. Linhas seguintes: de 3 a 10 passos na ordem certa. Separe cada sequência com uma linha em branco.',
  ph:'Ciclo da borboleta\nOvo\nLagarta\nCasulo\nBorboleta adulta',
  options:[{k:'mode',label:'Forma de resposta',def:'num',ch:[['num','Numerar os parênteses'],['esc','Reescrever na ordem']]}]};
ACT.matematica={name:'Matemática',icon:'calculator',max:0,unit:'',label:'Título da lista (opcional)',
  hint:'As contas são sorteadas e mudam a cada “Nova versão”. O gabarito traz todos os resultados.',
  ph:'Ex.: Treino de tabuada',
  options:[{k:'op',label:'Operação',def:'mix',ch:[['add','Adição'],['sub','Subtração'],['mul','Multiplicação'],['div','Divisão'],['mix','Mistas']]},
           {k:'max',label:'Números até',def:'20',ch:[['10','10'],['20','20'],['100','100'],['1000','1.000']]},
           {k:'qty',label:'Quantidade de contas',def:'20',ch:[['12','12 contas'],['20','20 contas'],['30','30 contas']]},
           {k:'lay',label:'Formato',def:'linha',ch:[['linha','Em linha (a + b = __)'],['armada','Armadas (na vertical)']]}]};
ACT.labirinto={name:'Labirinto',icon:'route',max:0,unit:'',label:'Mensagem sob o labirinto (opcional)',
  hint:'Cada “Nova versão” cria um labirinto novo. O gabarito mostra o caminho certo em destaque.',
  ph:'Ex.: Ajude o coelho a chegar à toca!',
  options:[{k:'nivel',label:'Nível',def:'medio',ch:[['facil','Fácil (10 × 13)'],['medio','Médio (16 × 21)'],['dificil','Difícil (22 × 29)']]}]};
ORDER.push('vf','lacunas','sequencia','matematica','labirinto');
'use strict';
/* MODEL: atividades recentes previstas no README */
ACT.sudoku={name:'Sudoku infantil',icon:'grid-3x3',max:0,unit:'',label:'Título (opcional)',hint:'Escolha grade 4x4 ou 6x6, números ou ícones e dificuldade. O desafio é gerado automaticamente.',ph:'Ex.: Desafio lógico',options:[{k:'size',label:'Grade',def:'4',ch:[['4','4 × 4'],['6','6 × 6']]},{k:'symbols',label:'Símbolos',def:'num',ch:[['num','Números'],['icon','Ícones']]},{k:'level',label:'Dificuldade',def:'medio',ch:[['facil','Fácil'],['medio','Médio'],['dificil','Difícil']]}]};
ACT.tabuada={name:'Tabuada',icon:'table',max:0,unit:'',label:'Multiplicador ou intervalo',hint:'Informe um multiplicador (ex.: 7) ou intervalo (ex.: 2-5). Escolha completa, para preencher ou mista.',ph:'7 ou 2-5',options:[{k:'mode',label:'Formato',def:'preencher',ch:[['completa','Tabela completa'],['preencher','Para preencher'],['mista','Mista']]},{k:'max',label:'Até',def:'10',ch:[['10','10'],['12','12'],['15','15']]}]};
ACT.caligrafia={name:'Caligrafia',icon:'pen-line',max:30,unit:'linhas',label:'Letras, sílabas, palavras ou frases',hint:'Digite um item por linha. Serão criadas pautas com modelo tracejado pontilhado para treino.',ph:'A a\nBA BE BI BO BU\nBORBOLETA\nA leitura abre caminhos.',options:[{k:'rows',label:'Repetições por item',def:'2',ch:[['1','1 pauta'],['2','2 pautas'],['3','3 pautas']]}]};
ORDER.push('sudoku','tabuada','caligrafia');
