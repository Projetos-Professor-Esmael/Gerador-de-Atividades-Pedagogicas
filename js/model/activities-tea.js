'use strict';
/* MODEL: nove atividades adaptadas por nível escolar */
const TEA=[
{id:'tea_rotina',name:'Rotina Visual',icon:'calendar-check',level:'Fund. I',label:'Etapas da rotina',hint:'Uma por linha: Etapa : ícone. Ex.: Escovar : escova',ph:'Acordar : sol\nEscovar : escova\nTomar café : prato'},
{id:'tea_emocoes',name:'Emoções e Expressões',icon:'smile',level:'Fund. I',label:'Situações e emoções',hint:'Uma por linha: Situação | Emoção.',ph:'Ganhei um abraço | Feliz\nPerdi meu brinquedo | Triste'},
{id:'tea_sombra',name:'Sombra e Objeto',icon:'shapes',level:'Fund. I',label:'Objetos e ícones',hint:'Uma por linha: Objeto : ícone.',ph:'Maçã : maca\nCasa : casa\nSol : sol'},
{id:'tea_mapa',name:'Mapa Mental Visual',icon:'network',level:'Fund. II',label:'Tema e ramificações',hint:'Tema na primeira linha; depois Ramo : palavra-chave : ícone.',ph:'Sistema Solar\nPlanetas : Terra : planeta\nEstrela : Sol : sol\nSatélite : Lua : lua'},
{id:'tea_social',name:'Situação Social',icon:'users',level:'Fund. II',label:'Contextos sociais',hint:'Uma por linha: Contexto | Ação esperada | Ação inadequada.',ph:'Quero um brinquedo | Pedir emprestado | Tomar sem pedir'},
{id:'tea_passos',name:'Passo a Passo',icon:'list-ordered',level:'Fund. II',label:'Etapas de uma tarefa',hint:'Uma por linha: Número. Verbo curto : ícone.',ph:'1. Separar : frasco\n2. Organizar : caixa\n3. Guardar : armario'},
{id:'tea_roteiro',name:'Roteiro de Estudo',icon:'book-open',level:'Médio',label:'Tempo e ações',hint:'Uma por linha: Tempo | Ação : ícone.',ph:'20 min | Ler : livro\n10 min | Anotar : lapis\n5 min | Revisar : caderno'},
{id:'tea_causa',name:'Causa e Efeito',icon:'git-branch',level:'Médio',label:'Relações de causa e efeito',hint:'Uma por linha: Causa : ícone -> Efeito : ícone.',ph:'Chuva : nuvem -> Planta cresce : planta\nEstudar : livro -> Aprender : ideia'},
{id:'tea_planejamento',name:'Planejamento Diário',icon:'calendar-days',level:'Médio',label:'Turnos e tarefas',hint:'Uma por linha: Turno | Tarefa : ícone.',ph:'Manhã | Agenda : calendario\nTarde | Estudar : livro\nNoite | Descansar : lua'}
];
TEA.forEach(a=>{ACT[a.id]={name:a.name,icon:a.icon,max:30,unit:'itens',label:a.label,hint:a.hint,ph:a.ph,options:[]};ORDER.push(a.id)});
