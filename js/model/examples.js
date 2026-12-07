'use strict';
/* MODEL: gerador de exemplos. Cada clique em "Usar exemplo" avança exVar e gira o conteúdo do tema escolhido. */
const rot=(a,n)=>{if(!a||!a.length)return [];n=n%a.length;return a.slice(n).concat(a.slice(0,n))};
const cap1=w=>w[0]+w.slice(1).toLowerCase();
const pl=(b,v,n,k)=>rot(b.pairs,v*k).slice(0,n);
const EXAMPLES={
  caca:(b,v)=>pl(b,v,12,3).map(p=>p[0]+': '+p[1]).join('\n'),
  cruzadinha:(b,v)=>pl(b,v,10,2).map(p=>p[0]+': '+p[1]).join('\n'),
  embaralhadas:(b,v)=>pl(b,v,10,2).map(p=>p[0]+': '+p[1]).join('\n'),
  bingo:(b,v,o)=>{const n=+o.size,need=Math.max(12,n*n+6),all=rot(b.pairs,v*2).map(p=>p[0]);
    Object.keys(banks).forEach(k=>{if(banks[k]!==b)banks[k].pairs.forEach(p=>{if(all.length<need&&all.indexOf(p[0])<0)all.push(p[0])})});
    return all.map(cap1).join(', ')},
  associacao:(b,v)=>pl(b,v,8,2).map(p=>cap1(p[0])+' : '+p[1]).join('\n'),
  memoria:(b,v)=>pl(b,v,6,2).map(p=>cap1(p[0])+' : '+p[1]).join('\n'),
  quiz:(b,v)=>rot(b.quiz,v*2).slice(0,6).map(q=>q[0]+'\n'+q[1].map((a,i)=>'ABCD'[i]+') '+a+(i===q[2]?' *':'')).join('\n')).join('\n\n'),
  criptograma:(b,v)=>rot(b.phrases,v).slice(0,2).join('\n'),
  caso:(b,v)=>{const c=rot(b.casos,v)[0];return c[0]+'\n\nPERGUNTAS\n'+c[1].map(q=>q[0]+' | '+q[1]).join('\n')},
  colorir:(b,v)=>['PINTE COM CAPRICHO','USE SUA CRIATIVIDADE','CORES DA ALEGRIA','ARTE E IMAGINAÇÃO'][v%4],
  vf:(b,v)=>rot(b.vf,v*2).join('\n'),
  lacunas:(b,v)=>rot(b.lac,v).join('\n'),
  sequencia:(b,v)=>rot(b.seq,v).join('\n\n'),
  matematica:(b,v)=>['Treino de tabuada','Calculando com atenção','Desafio matemático','Contas do dia'][v%4],
  labirinto:(b,v)=>['Ache o caminho até a saída!','Boa sorte, explorador!','Siga o caminho certo','Descubra a saída'][v%4],
  sudoku:(b,v)=>['Desafio lógico','Observe os padrões','Complete a grade','Raciocínio em ação'][v%4],
  tabuada:(b,v)=>['7','3-5','8','2-4'][v%4],
  caligrafia:(b,v)=>['A a\nBA BE BI BO BU\nBORBOLETA','SOL\nCASA\nESCOLA','MATEMÁTICA\nCIÊNCIAS','A leitura abre caminhos.'][v%4]
};
