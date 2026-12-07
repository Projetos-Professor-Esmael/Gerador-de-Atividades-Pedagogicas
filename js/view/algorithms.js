'use strict';
/* VIEW: algoritmos de geração (grade, cruzadinha, embaralhar) */
/* ---------- algoritmos ---------- */
function buildGrid(words,diff){
  /* Dimensiona a grade pela quantidade de letras: grades largas (até 26 colunas) aproveitam melhor a folha A4 em pé.
     Com muitas palavras (até 60) a grade pode chegar a 26 x 26. */
  const total=words.join('').length,longest=Math.max.apply(null,words.map(w=>w.length)),f=words.length>40?(diff==='easy'?1.8:1.5):(diff==='easy'?2.4:2);
  const big=words.length>40,MAXC=big?26:22,MAXR=big?26:24;
  let cols=Math.min(MAXC,Math.max(10,longest+1,Math.ceil(Math.sqrt(total*f))));
  let rows=Math.min(MAXR,Math.max(10,Math.ceil(total*f/cols)));
  let dirs=[[0,1],[1,0]];
  if(diff!=='easy')dirs.push([1,1],[-1,1]);
  if(diff==='hard')dirs=dirs.concat(dirs.map(d=>[-d[0],-d[1]]));
  const sorted=words.slice().sort((a,b)=>b.length-a.length);
  for(let attempt=0;attempt<8;attempt++){
    const cells=Array.from({length:rows},()=>Array(cols).fill('')),placed=[],failed=[];
    for(const word of sorted){
      let best=null;
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)for(const d of dirs){
        const er=r+d[0]*(word.length-1),ec=c+d[1]*(word.length-1);
        if(er<0||er>=rows||ec<0||ec>=cols)continue;
        let ok=true,ov=0;
        for(let i=0;i<word.length;i++){const v=cells[r+d[0]*i][c+d[1]*i];if(v&&v!==word[i]){ok=false;break}if(v)ov++}
        if(!ok)continue;
        const score=ov*1.5+rnd()*3;
        if(!best||score>best.score)best={r,c,d,score};
      }
      if(!best){failed.push(word);continue}
      for(let i=0;i<word.length;i++)cells[best.r+best.d[0]*i][best.c+best.d[1]*i]=word[i];
      placed.push({word,r:best.r,c:best.c,dr:best.d[0],dc:best.d[1]});
    }
    if(!failed.length||attempt===7){
      return {cells:cells.map(row=>row.map(v=>v||String.fromCharCode(65+Math.floor(rnd()*26)))),placed,failed,rows,cols};
    }
    rows=Math.min(MAXR,rows+2);cols=Math.min(MAXC,cols+1);
  }
}
function crossCheck(g,word,r,c,dir){
  const dr=dir==='v'?1:0,dc=dir==='h'?1:0,n=word.length;
  if(g.has((r-dr)+','+(c-dc))||g.has((r+dr*n)+','+(c+dc*n)))return -1;
  let inter=0;
  for(let i=0;i<n;i++){const rr=r+dr*i,cc=c+dc*i,e=g.get(rr+','+cc);
    if(e){if(e.ch!==word[i]||e[dir])return -1;inter++}
    else if(g.has((rr+dc)+','+(cc+dr))||g.has((rr-dc)+','+(cc-dr)))return -1}
  return inter;
}
function buildCross(words){
  let best=null;
  for(let att=0;att<20;att++){
    const order=words.map(w=>({w,k:w.word.length+(att?rnd()*6:0)})).sort((a,b)=>b.k-a.k).map(x=>x.w);
    const g=new Map(),placed=[];let b=null;
    const put=(w,r,c,dir)=>{const n=w.word.length;
      for(let i=0;i<n;i++){const k=dir==='h'?r+','+(c+i):(r+i)+','+c;const e=g.get(k)||{ch:w.word[i]};e[dir]=true;g.set(k,e)}
      placed.push({w,r,c,dir});
      const er=dir==='h'?r:r+n-1,ec=dir==='h'?c+n-1:c;
      b=b?{r0:Math.min(b.r0,r),c0:Math.min(b.c0,c),r1:Math.max(b.r1,er),c1:Math.max(b.c1,ec)}:{r0:r,c0:c,r1:er,c1:ec}};
    put(order[0],0,0,att%2?'v':'h');
    let rest=order.slice(1),progress=true;
    while(rest.length&&progress){
      progress=false;const next=[];
      for(const w of rest){
        let bp=null;const n=w.word.length,area=(b.r1-b.r0+1)*(b.c1-b.c0+1);
        g.forEach((e,k)=>{
          const p=k.split(','),r=+p[0],c=+p[1];
          for(let i=0;i<n;i++){
            if(w.word[i]!==e.ch)continue;
            for(const dir of ['h','v']){
              if(e[dir])continue;
              const sr=dir==='h'?r:r-i,sc=dir==='h'?c-i:c,inter=crossCheck(g,w.word,sr,sc,dir);
              if(inter<1)continue;
              const er=dir==='h'?sr:sr+n-1,ec=dir==='h'?sc+n-1:sc;
              const H=Math.max(b.r1,er)-Math.min(b.r0,sr)+1,W=Math.max(b.c1,ec)-Math.min(b.c0,sc)+1;
              if(W>24||H>26)continue;
              const score=inter*30-(W*H-area)*.6-Math.abs(W-H)*1.5+rnd()*4;
              if(!bp||score>bp.score)bp={sr,sc,dir,score};
            }
          }
        });
        if(bp){put(w,bp.sr,bp.sc,bp.dir);progress=true}else next.push(w);
      }
      rest=next;
    }
    const H=b.r1-b.r0+1,W=b.c1-b.c0+1,sc=placed.length*1000-W*H-Math.abs(W-H)*5;
    if(!best||sc>best.sc)best={sc,g,placed,b,rest};
  }
  const b=best.b,cells=[];
  best.g.forEach((e,k)=>{const p=k.split(',');cells.push({r:+p[0]-b.r0,c:+p[1]-b.c0,ch:e.ch})});
  const list=best.placed.map(p=>({w:p.w,dir:p.dir,r:p.r-b.r0,c:p.c-b.c0})).sort((x,y)=>x.r-y.r||x.c-y.c);
  let num=0;const nums={};
  list.forEach(p=>{const k=p.r+','+p.c;if(!nums[k])nums[k]=++num;p.num=nums[k]});
  return {rows:b.r1-b.r0+1,cols:b.c1-b.c0+1,cells,nums,list,rest:best.rest};
}
function scramble(w){const a=Array.from(w);if(new Set(a).size<2)return w;for(let t=0;t<40;t++){const s=shuffle(a.slice()).join('');if(s!==w)return s}return a.reverse().join('')}

