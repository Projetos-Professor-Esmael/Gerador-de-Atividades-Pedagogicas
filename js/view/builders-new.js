/* VIEW: construtores das 5 novas atividades (mesmo contrato dos originais: montam páginas do aluno e do gabarito) */
BUILD.vf=function(text,o){
  let it=parseVF(text).slice(0,30);
  if(it.length<2)return fail('Escreva pelo menos 2 afirmações no formato Afirmação | V ou F.');
  const sem=it.filter(x=>x.v===null).length;
  if(sem)notes.push(sem+' afirmação(ões) sem “V” ou “F” foram tratadas como falsas.');
  it=it.map(x=>({t:x.t,v:x.v===true,fix:x.fix}));
  if(o.shuf==='sim')shuffle(it);
  const mark=o.mark==='circ'
    ?'<span class="vf-opt"><span class="bub">V</span></span><span class="vf-opt"><span class="bub">F</span></span>'
    :'<span class="vf-opt"><span class="par">(   )</span>V</span><span class="vf-opt"><span class="par">(   )</span>F</span>';
  const row=(x,i,key)=>'<div class="vf-q"><div class="q-t"><b>'+(i+1)+'.</b>'+esc(x.t)+'</div><div class="vf-a">'
    +(key?'<span class="vf-res '+(x.v?'t':'f')+'">'+(x.v?'V':'F')+'</span>':mark)+'</div>'
    +(key?(!x.v&&x.fix?'<div class="exp">Correção: '+esc(x.fix)+'</div>':''):(o.just==='sim'?'<div class="vf-j">Se for falsa, corrija: <i></i></div>':''))+'</div>';
  flow(['<p class="instr">Leia cada afirmação e marque <b>V</b> para verdadeira ou <b>F</b> para falsa.'+(o.just==='sim'?' Depois, corrija as falsas.':'')+'</p>']
    .concat(it.map((x,i)=>row(x,i,false))),'student');
  if(includeKey){
    flow(['<div class="sec-title keep">Quadro de respostas</div>',
      '<div class="key-grid">'+it.map((x,i)=>'<span><small>Item '+(i+1)+'</small>'+(x.v?'V':'F')+'</span>').join('')+'</div>',
      '<div class="sec-title keep">Respostas comentadas</div>'].concat(it.map((x,i)=>row(x,i,true))),'key');
  }
  return true;
};

BUILD.lacunas=function(text,o){
  const ls=parseLacunas(text).slice(0,20),pool=[].concat.apply([],ls.map(l=>l.words));
  if(!pool.length)return fail('Coloque entre colchetes as palavras a esconder. Exemplo: O [Sol] é uma estrela.');
  const wd=(w,key)=>'<u class="blank'+(key?' k':'')+'" style="min-width:'+(o.size==='fixa'?120:Math.max(56,w.length*12))+'px">'+(key?esc(w):'&nbsp;')+'</u>';
  const line=(l,i,key)=>'<p class="lac"><b>'+(i+1)+'.</b>'+l.parts.map((p,j)=>esc(p)+(j<l.words.length?wd(l.words[j],key):'')).join('')+'</p>';
  const bank=o.bank==='sim'?['<div class="bank"><div class="bank-title">Banco de palavras</div><div class="bank-list">'+shuffle(pool.slice()).map(w=>'<span>'+esc(w)+'</span>').join('')+'</div></div>']:[];
  flow(['<p class="instr">Complete as frases com as palavras que estão faltando.</p>'].concat(bank,ls.map((l,i)=>line(l,i,false))),'student');
  if(includeKey)flow(['<p class="instr">Frases completas (palavras em destaque).</p>'].concat(ls.map((l,i)=>line(l,i,true))),'key');
  return true;
};

BUILD.sequencia=function(text,o){
  const seqs=parseSeq(text).slice(0,8),num=o.mode!=='esc';
  if(!seqs.length)return fail('Escreva um título e, nas linhas seguintes, de 3 a 10 passos na ordem correta (uma sequência por bloco).');
  const data=seqs.map(s=>{const idx=s.items.map((_,i)=>i);let t=0;do{shuffle(idx);t++}while(idx.every((v,i)=>v===i)&&t<40);return {s:s,idx:idx}});
  const blk=(d,n,key)=>{
    let s='<div class="seq"><div class="sec-title">'+(n+1)+'. '+esc(d.s.title)+'</div>';
    if(key&&!num)d.s.items.forEach((t,j)=>{s+='<div class="m-item"><b class="m-n">'+(j+1)+'.</b><span>'+esc(t)+'</span></div>'});
    else d.idx.forEach((k,j)=>{s+='<div class="m-item">'+(num?'<span class="par">( '+(key?String(k+1).padStart(2,' '):'  ')+' )</span>':'<b class="m-n">'+String.fromCharCode(97+j)+')</b>')+'<span>'+esc(d.s.items[k])+'</span></div>'});
    if(!key&&!num)d.s.items.forEach((_,j)=>{s+='<div class="seq-w"><b>'+(j+1)+'.</b><i></i></div>'});
    return s+'</div>';
  };
  flow(['<p class="instr">'+(num?'Os passos estão fora de ordem. Numere os parênteses para colocá-los na sequência correta.':'Os passos estão fora de ordem. Reescreva-os na sequência correta.')+'</p>'].concat(data.map((d,i)=>blk(d,i,false))),'student');
  if(includeKey)flow(['<p class="instr">'+(num?'Numeração correta de cada sequência.':'Ordem correta de cada sequência.')+'</p>'].concat(data.map((d,i)=>blk(d,i,true))),'key');
  return true;
};

BUILD.matematica=function(text,o){
  const title=String(text).split('\n')[0].trim().slice(0,60),n=+o.qty,M=+o.max,ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
  const ops=o.op==='mix'?['add','sub','mul','div']:[o.op],sym={add:'+',sub:'−',mul:'×',div:'÷'},it=[];
  for(let i=0;i<n;i++){
    const op=ops[i%ops.length];let a,b,r;
    if(op==='add'){a=ri(1,M);b=ri(1,M);r=a+b}
    else if(op==='sub'){a=ri(2,M);b=ri(1,a);r=a-b}
    else if(op==='mul'){a=ri(2,Math.min(M,M<=20?12:M<=100?25:60));b=ri(2,M<=100?9:12);r=a*b}
    else{b=ri(2,Math.min(M,10));r=ri(1,Math.max(2,Math.min(M<=100?M:99,Math.floor(M/b))));a=b*r}
    it.push({a:a,b:b,r:r,s:sym[op]});
  }
  const lin=o.lay!=='armada';
  const cell=(x,i,key)=>lin
    ?'<div class="mt-i"><span class="n">'+(i+1)+')</span><span>'+x.a+' '+x.s+' '+x.b+' =</span><span class="a">'+(key?x.r:'')+'</span></div>'
    :'<div class="mt-v"><span class="n">'+(i+1)+')</span><div class="mt-st"><div>'+x.a+'</div><div><em>'+x.s+'</em>'+x.b+'</div></div><div class="mt-r">'+(key?x.r:'')+'</div></div>';
  const grid=key=>'<div class="mt-grid '+(lin?'l':'v')+'">'+it.map((x,i)=>cell(x,i,key)).join('')+'</div>';
  flow(['<p class="instr">'+(title?esc(title)+': ':'')+'resolva as operações. Use o espaço livre para os cálculos.</p>',grid(false)],'student');
  if(includeKey)flow(['<p class="instr">Resultados esperados.</p>',grid(true)],'key');
  return true;
};

BUILD.labirinto=function(text,o){
  const dim={facil:[10,13],medio:[16,21],dificil:[22,29]}[o.nivel]||[16,21],C=dim[0],R=dim[1],S=20;
  const cap=String(text).split('\n')[0].trim().slice(0,70);
  const right=[],down=[],vis=[];
  for(let r=0;r<R;r++){right.push(Array(C).fill(true));down.push(Array(C).fill(true));vis.push(Array(C).fill(false))}
  const par={},st=[[0,0]];vis[0][0]=true;
  while(st.length){ // busca em profundidade: gera um labirinto "perfeito" (um único caminho entre dois pontos)
    const cur=st[st.length-1],r=cur[0],c=cur[1];
    const nb=[[r-1,c,'u'],[r+1,c,'d'],[r,c-1,'l'],[r,c+1,'r']].filter(q=>q[0]>=0&&q[0]<R&&q[1]>=0&&q[1]<C&&!vis[q[0]][q[1]]);
    if(!nb.length){st.pop();continue}
    const q=nb[Math.floor(rnd()*nb.length)],y=q[0],x=q[1];
    if(q[2]==='r')right[r][c]=false;else if(q[2]==='l')right[y][x]=false;else if(q[2]==='d')down[r][c]=false;else down[y][x]=false;
    vis[y][x]=true;par[y+','+x]=[r,c];st.push([y,x]);
  }
  let d='M'+S+',0H'+C*S+'V'+R*S+'M'+(C-1)*S+','+R*S+'H0V0'; // borda com entrada (topo, à esquerda) e saída (base, à direita)
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){
    if(c<C-1&&right[r][c])d+='M'+(c+1)*S+','+r*S+'V'+(r+1)*S;
    if(r<R-1&&down[r][c])d+='M'+c*S+','+(r+1)*S+'H'+(c+1)*S;
  }
  const pts=[[(C-.5)*S,R*S+S/2],[(C-.5)*S,(R-.5)*S]];let k=(R-1)+','+(C-1);
  while(par[k]){const p=par[k];pts.push([(p[1]+.5)*S,(p[0]+.5)*S]);k=p[0]+','+p[1]}
  pts.push([S/2,-S/2]);
  const tx=(x,y,t,sz)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Outfit,Arial,sans-serif" font-weight="800" font-size="'+sz+'" fill="#111">'+t+'</text>';
  const svg=key=>'<svg class="color-svg" viewBox="-8 -30 '+(C*S+16)+' '+(R*S+90)+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Labirinto">'
    +'<path d="'+d+'" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
    +(key?'<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>':'')
    +tx(S/2,-14,'INÍCIO ▼',11)+tx((C-.5)*S,R*S+24,'▲ CHEGADA',11)+(cap?tx(C*S/2,R*S+52,esc(cap),14):'')+'</svg>';
  newPage('student').body.innerHTML=svg(false);
  if(includeKey)newPage('key').body.innerHTML=svg(true);
  return true;
};
BUILD.caligrafia=function(text,o){const a=String(text).split('\n').map(s=>s.trim()).filter(Boolean);if(!a.length)return fail('Digite ao menos uma letra, sílaba, palavra ou frase.');const b=[];a.slice(0,30).forEach((s,i)=>{for(let n=0;n<+o.rows;n++)b.push('<div class="calli"><b>'+esc(s)+'</b><span>'+esc(s)+'</span><span>'+esc(s)+'</span></div>')});flow(b,'student');if(includeKey)flow(['<p class="instr">Modelo de escrita utilizado.</p>',...a.map(s=>'<div class="key-line">'+esc(s)+'</div>')],'key');return true};
BUILD.tabuada=function(text,o){let nums=String(text).trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/),start=nums?+nums[1]:2,end=nums&&nums[2]?+nums[2]:start;start=Math.max(1,Math.min(20,start));end=Math.max(start,Math.min(20,end));const max=+o.max||10,rows=[];for(let n=start;n<=end;n++)for(let i=1;i<=max;i++)rows.push({n,i,r:n*i});const title='Tabuada'+(start===end?' do '+start:' de '+start+' a '+end);const student=rows.map((x,i)=>'<div class="tab-row">'+(i+1)+'. '+x.n+' × '+x.i+' = '+(o.mode==='completa'||(o.mode==='mista'&&i%2===0)?x.r:'________')+'</div>');for(let i=0;i<student.length;i+=24)flow(['<h3>'+title+'</h3>','<div class="tab-grid">'+student.slice(i,i+24).join('')+'</div>'],'student',{compact:i>0});if(includeKey)for(let i=0;i<rows.length;i+=24)flow(['<h3>'+title+' — gabarito</h3>','<div class="tab-grid">'+rows.slice(i,i+24).map((x,j)=>'<div class="tab-row">'+(i+j+1)+'. '+x.n+' × '+x.i+' = '+x.r+'</div>').join('')+'</div>'],'key',{compact:i>0});return true};
BUILD.sudoku=function(text,o){const n=+o.size||4,sym=o.symbols==='icon'?['🟡','🔺','🟦','⭐','💎','❤️']:['1','2','3','4','5','6'];const pattern=(r,c)=>n===4?(r*2+Math.floor(r/2)+c)%n:(r*3+Math.floor(r/2)+c)%n;const blanks=o.level==='facil'?Math.floor(n*n*.2):o.level==='dificil'?Math.floor(n*n*.55):Math.floor(n*n*.38);const hide=new Set();let pool=Array.from({length:n*n},(_,i)=>i);shuffle(pool);pool.slice(0,blanks).forEach(i=>hide.add(i));const cells=Array.from({length:n*n},(_,i)=>{const r=Math.floor(i/n),c=i%n,v=pattern(r,c);return '<span>'+(!hide.has(i)?sym[v]:'&nbsp;')+'</span>'});const full=Array.from({length:n*n},(_,i)=>'<span>'+sym[pattern(Math.floor(i/n),i%n)]+'</span>');const title=String(text).trim()||'Desafio lógico';newPage('student').body.innerHTML='<h3>Sudoku infantil — '+n+' × '+n+'</h3><p class="instr">'+esc(title)+' · Complete as casas vazias sem repetir símbolos nas linhas e colunas.</p><div class="sudoku-grid" style="--n:'+n+'">'+cells.join('')+'</div>';if(includeKey)newPage('key').body.innerHTML='<h3>Gabarito — Sudoku</h3><div class="sudoku-grid" style="--n:'+n+'">'+full.join('')+'</div>';return true};
