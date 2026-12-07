'use strict';
/* Exemplos curriculares inclusivos: pelo menos um banco por atividade e nível */
const TEA_BANKS={
tea_rotina:['Acordar : sol\nEscovar os dentes : escova\nTomar café : prato','Lavar as mãos : sabonete\nGuardar brinquedos : caixa'],
tea_emocoes:['Ganhei um abraço | Feliz\nMeu brinquedo quebrou | Triste\nOuvi um barulho alto | Assustado','Resolvi um desafio | Orgulhoso\nPreciso esperar | Calmo'],
tea_sombra:['Maçã : maca\nBanana : banana\nLaranja : laranja','Livro : livro\nLápis : lapis\nBola : bola'],
tea_mapa:['Sistema Solar\nPlanetas : Terra : planeta\nEstrela : Sol : sol\nSatélite : Lua : lua','Brasil\nRegião : Norte : mapa\nNatureza : Floresta : arvore\nCultura : Festa : musica'],
tea_social:['Na sala | Levantar a mão | Gritar\nNo recreio | Esperar a vez | Empurrar','Em grupo | Compartilhar materiais | Tomar objetos'],
tea_passos:['1. Separar : frasco\n2. Medir : copo\n3. Misturar : colher\n4. Guardar : caixa','1. Abrir : livro\n2. Ler : olho\n3. Responder : lapis'],
tea_roteiro:['20 min | Ler : livro\n10 min | Resolver : calculadora\n5 min | Revisar : caderno','15 min | Observar : lupa\n15 min | Registrar : lapis'],
tea_causa:['Chuva : nuvem -> Planta cresce : planta\nSol : sol -> Dia claro : luz','Estudar : livro -> Aprender : ideia\nReciclar : reciclagem -> Menos lixo : lixeira'],
tea_planejamento:['Manhã | Ler : livro\nTarde | Fazer atividade : lapis\nNoite | Descansar : lua','Manhã | Organizar : agenda\nTarde | Pesquisar : computador\nNoite | Revisar : caderno']
};
/* Bancos por disciplina e etapa: seleção explícita no formulário */
const TEA_SUBJECTS={
tea_rotina:[{label:'Alfabetização',text:'Chegar à escola : escola\nGuardar a mochila : mochila\nSentar para ler : livro'},{label:'Matemática',text:'Contar objetos : numeros\nSeparar formas : formas\nOrganizar materiais : caixa'},{label:'Ciências',text:'Lavar as mãos : sabonete\nBeber água : copo\nCuidar da planta : planta'}],
tea_emocoes:[{label:'Alfabetização',text:'Li uma história | Curioso\nContei uma novidade | Feliz'},{label:'Matemática',text:'Resolvi uma conta | Confiante\nPreciso tentar novamente | Persistente'},{label:'Ciências',text:'Vi uma borboleta | Surpreso\nOuvi trovão | Assustado'}],
tea_sombra:[{label:'Alfabetização',text:'Livro : livro\nLápis : lapis\nBola : bola'},{label:'Matemática',text:'Círculo : circulo\nQuadrado : quadrado\nTriângulo : triangulo'},{label:'Ciências',text:'Folha : folha\nSol : sol\nÁgua : agua'}],
tea_mapa:[{label:'Ciências',text:'Sistema Solar\nPlanetas : Terra : planeta\nEstrela : Sol : sol\nSatélite : Lua : lua'},{label:'História',text:'História do Brasil\nPeríodo : Colônia : livro\nIndependência : 1822 : bandeira\nRepública : Governo : predio'},{label:'Geografia',text:'Paisagem\nRelevo : Montanha : montanha\nÁgua : Rio : agua\nVegetação : Floresta : arvore'}],
tea_social:[{label:'História',text:'Na visita ao museu | Observar e respeitar | Correr entre as peças'},{label:'Geografia',text:'No transporte | Aguardar a parada | Atravessar fora do local'},{label:'Ciências',text:'No laboratório | Seguir orientação | Tocar nos materiais sem autorização'}],
tea_passos:[{label:'Ciências',text:'1. Observar : lupa\n2. Registrar : lapis\n3. Comparar : balanca'},{label:'Matemática',text:'1. Separar : numeros\n2. Calcular : calculadora\n3. Conferir : caderno'},{label:'História',text:'1. Escolher fonte : livro\n2. Ler : olho\n3. Registrar : lapis'}],
tea_roteiro:[{label:'Biologia',text:'15 min | Observar células : lupa\n15 min | Registrar : caderno\n5 min | Revisar : livro'},{label:'Física',text:'10 min | Ler conceitos : livro\n15 min | Resolver questões : calculadora\n5 min | Revisar : caderno'},{label:'Química',text:'15 min | Ler símbolos : livro\n10 min | Fazer resumo : lapis\n5 min | Revisar : caderno'}],
tea_causa:[{label:'Biologia',text:'Luz solar : sol -> Fotossíntese : planta\nPouca água : torneira -> Planta murcha : planta'},{label:'Física',text:'Força : mao -> Movimento : bola\nCalor : sol -> Temperatura aumenta : termometro'},{label:'Química',text:'Misturar substâncias : frasco -> Nova mistura : tubo\nResfriar vapor : gelo -> Condensação : agua'}],
tea_planejamento:[{label:'Sociologia',text:'Manhã | Ler sobre sociedade : livro\nTarde | Debater em grupo : pessoas\nNoite | Registrar ideias : caderno'},{label:'Física',text:'Manhã | Estudar movimento : livro\nTarde | Resolver exercícios : calculadora\nNoite | Revisar fórmulas : caderno'},{label:'Química',text:'Manhã | Ler tabela periódica : livro\nTarde | Organizar conceitos : lapis\nNoite | Revisar conteúdo : caderno'}]
};
