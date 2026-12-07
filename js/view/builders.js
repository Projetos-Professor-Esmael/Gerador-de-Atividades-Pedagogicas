'use strict';
/* VIEW: construtores das atividades originais (cada um monta as páginas do aluno e do gabarito) */
const SYMS=['★','●','■','▲','▼','◆','♠\uFE0E','♣\uFE0E','♥\uFE0E','♦\uFE0E','♪','✚','✖','☆','○','□','△','◇','#','@','&amp;','%','∞','Ω','π','Σ'];

/* ---------- geradores de cada atividade ---------- */
const BUILD={
  caca(text,o){
    let items=parseWords(text,true).slice(0,60);
    const long=items.filter(w=>w.word.length>22);
    items=items.filter(w=>w.word.length<=22);
    if(long.length)notes.push('Ignoradas por terem mais de 22 letras: '+long.map(w=>w.label).join(', ')+'.');
    if(items.length<2)return fail('Digite pelo menos 2 palavras para montar o caça-palavras.');
    const res=buildGrid(items.map(w=>w.word),o.difficulty);
    const byWord={};items.forEach(w=>{byWord[w.word]=w});
    const placed=res.placed.map(p=>Object.assign({},p,byWord[p.word])).sort((a,b)=>a.label.localeCompare(b.label,'pt'));
    if(res.failed.length)notes.push(res.failed.length+' palavra(s) não couberam na grade: '+res.failed.join(', ')+'. Use “Nova versão” ou reduza a lista.');
    if(!placed.length)return fail('Não foi possível posicionar as palavras.');
    const ans=new Set();res.placed.forEach(p=>{for(let i=0;i<p.word.length;i++)ans.add((p.r+p.dr*i)+','+(p.c+p.dc*i))});
    const cell=Math.min(56,Math.floor(704/res.cols)); // 704 = largura útil (794 - 2 x 34 de margem) menos borda e respiro da caixa
    const grid=key=>{
      let s='<div class="ws-box'+(key?' ws-key':'')+'"><div class="ws-inner"><div class="ws-grid" style="grid-template-columns:repeat('+res.cols+',var(--cell));--cell:'+cell+'px">';
      res.cells.forEach((row,r)=>row.forEach((ch,c)=>{s+='<span class="ws-c'+(key&&ans.has(r+','+c)?' a':'')+'">'+ch+'</span>'}));
      s+='</div>';
      if(key)s+='<svg class="ws-svg" viewBox="0 0 '+res.cols+' '+res.rows+'" preserveAspectRatio="none">'+res.placed.map(p=>ln(p.c+.5,p.r+.5,p.c+p.dc*(p.word.length-1)+.5,p.r+p.dr*(p.word.length-1)+.5)).join('')+'</svg>';
      return s+'</div></div>';
    };
    const useHints=o.list==='hints'&&placed.some(p=>p.hint);
    const dirTxt={easy:'na horizontal e na vertical',medium:'na horizontal, na vertical e na diagonal',hard:'em todas as direções, inclusive de trás para frente'}[o.difficulty];
    const bank=useHints
      ?'<div class="bank'+(placed.length>24?' dense':'')+'"><div class="bank-title">Dicas — descubra e encontre as '+placed.length+' palavras</div><div class="bank-list c2">'+placed.map((p,i)=>'<span><b>'+(i+1)+'.</b> '+esc(p.hint||p.label)+(p.hint?' ('+p.word.length+' letras)':'')+'</span>').join('')+'</div></div>'
      :'<div class="bank'+(placed.length>24?' dense':'')+'"><div class="bank-title">Palavras para encontrar ('+placed.length+')</div><div class="bank-list">'+placed.map(p=>'<span>'+esc(p.label)+'</span>').join('')+'</div></div>';
    const pg=newPage('student'),gEl=h(grid(false)),bEl=h(bank);
    pg.body.append(h('<p class="instr">Encontre as palavras escondidas na grade. Elas estão '+dirTxt+'.</p>'),gEl,bEl);
    fitCell(pg,gEl.querySelector('.ws-grid'),cell,12,bEl,'student');
    if(includeKey){
      const kp=newPage('key'),kg=h(grid(true));
      const kb=h('<div class="bank'+(placed.length>24?' dense':'')+'"><div class="bank-title">Palavras e dicas</div><div class="bank-list'+(placed.length>24&&!placed.some(p=>p.hint)?'':' c2')+'">'+placed.map(p=>'<span><b>'+esc(p.label)+'</b>'+(p.hint?' — '+esc(p.hint):'')+'</span>').join('')+'</div></div>');
      kp.body.append(h('<p class="instr">Palavras destacadas na grade.</p>'),kg,kb);
      fitCell(kp,kg.querySelector('.ws-grid'),cell,12,kb,'key');
    }
    return true;
  },
  cruzadinha(text,o){
    let items=parseWords(text,false).slice(0,20);
    const long=items.filter(w=>w.word.length>16);items=items.filter(w=>w.word.length<=16);
    if(long.length)notes.push('Ignoradas por terem mais de 16 letras: '+long.map(w=>w.label).join(', ')+'.');
    if(items.length<3)return fail('Informe pelo menos 3 palavras no formato PALAVRA: dica (o ideal é de 5 a 10).');
    if(items.length<5)notes.push('Dica: com 5 ou mais palavras os cruzamentos ficam melhores.');
    const L=buildCross(items);
    if(L.list.length<2)return fail('As palavras não têm letras em comum para cruzar. Tente outras palavras.');
    if(L.rest.length)notes.push('Sem cruzamento possível para: '+L.rest.map(w=>w.label).join(', ')+'. Use “Nova versão” ou troque essas palavras.');
    const cell=Math.min(60,Math.floor(726/L.cols));
    const svg=fill=>{
      let s='<svg class="cw-svg" viewBox="-0.5 -0.5 '+(L.cols*10+1)+' '+(L.rows*10+1)+'" style="--cell:'+cell+'px;width:calc(var(--cell)*'+L.cols+')" role="img" aria-label="Grade da cruzadinha">';
      L.cells.forEach(c=>{const x=c.c*10,y=c.r*10,n=L.nums[c.r+','+c.c];
        s+='<rect x="'+x+'" y="'+y+'" width="10" height="10"/>'+(n?'<text class="n" x="'+(x+.9)+'" y="'+(y+3.2)+'">'+n+'</text>':'')+(fill?'<text class="l" x="'+(x+5)+'" y="'+(y+7.7)+'">'+c.ch+'</text>':'')});
      return s+'</svg>';
    };
    const clue=p=>esc(p.w.hint||('Palavra iniciada pela letra '+p.w.word[0]))+' ('+p.w.word.length+' letras)';
    const col=(dir,title,key)=>'<div><h4>'+title+'</h4>'+L.list.filter(p=>p.dir===dir).map(p=>'<p><b>'+p.num+'.</b> '+(key?'<b>'+esc(p.w.label)+'</b>'+(p.w.hint?' — '+esc(p.w.hint):''):clue(p))+'</p>').join('')+'</div>';
    const clues=key=>'<div class="cw-clues">'+col('h','Horizontais →',key)+col('v','Verticais ↓',key)+'</div>';
    const pg=newPage('student'),sEl=h(svg(false)),tail=h('<div>'+clues(false)+(o.bank==='sim'?'<div class="bank" style="margin-top:12px"><div class="bank-title">Banco de palavras</div><div class="bank-list">'+shuffle(L.list.map(p=>p.w.label)).map(w=>'<span>'+esc(w)+'</span>').join('')+'</div></div>':'')+'</div>');
    pg.body.append(h('<p class="instr">Leia as dicas e complete a cruzadinha. Escreva uma letra em cada quadradinho, sem acentos.</p>'),sEl,tail);
    fitCell(pg,sEl,cell,15,tail,'student');
    if(includeKey){
      const kp=newPage('key'),ks=h(svg(true)),kt=h(clues(true));
      kp.body.append(h('<p class="instr">Grade totalmente preenchida.</p>'),ks,kt);
      fitCell(kp,ks,cell,15,kt,'key');
    }
    return true;
  },
  bingo(text,o){
    const terms=parseTerms(text).slice(0,150),n=+o.size,free=o.free==='sim'&&n%2===1,k=n*n-(free?1:0),count=+o.count;
    if(terms.length<=k)return fail('A cartela '+n+'×'+n+' usa '+k+' itens: informe pelo menos '+(k+1)+' termos (a lista tem '+terms.length+').');
    const base=terms.map((_,i)=>i),sets=new Set(),ords=new Set(),cards=[];let rep=false;
    for(let c=0;c<count;c++){
      let pick,sig,ord,t=0;
      do{pick=shuffle(base.slice()).slice(0,k);sig=pick.slice().sort((a,b)=>a-b).join(',');ord=pick.join(',');t++}
      while((sets.has(sig)&&t<80)||(ords.has(ord)&&t<200));
      if(sets.has(sig))rep=true;
      sets.add(sig);ords.add(ord);cards.push(pick);
    }
    if(rep)notes.push('Com poucos termos, algumas cartelas repetem os mesmos itens em posições diferentes. Adicione mais termos para aumentar a variedade.');
    const lay={3:[2,3],4:[2,2],5:[1,2]}[n],per=lay[0]*lay[1],fs={3:15,4:13,5:15}[n],topic=$('topic').value.trim();
    const cls=t=>t.length<=3?'xl':t.length<=9?'':t.length<=16?'m':'s';
    const cardHTML=(card,idx)=>{
      const cellsArr=card.map(i=>'<span class="'+cls(terms[i])+'">'+esc(terms[i])+'</span>');
      if(free)cellsArr.splice((n*n-1)/2,0,'<span class="free">★ LIVRE</span>');
      return '<div class="bingo-card"><div class="bc-head"><strong>BINGO</strong><span>'+esc(topic)+'</span><em>Cartela '+String(idx+1).padStart(2,'0')+'</em></div><div class="bc-grid" style="grid-template-columns:repeat('+n+',minmax(0,1fr));grid-template-rows:repeat('+n+',minmax(0,1fr))">'+cellsArr.join('')+'</div><div class="bc-foot">Nome:<i></i></div></div>';
    };
    for(let s=0;s<cards.length;s+=per){
      const pg=newPage('cut',{compact:true,info:'Recorte nas linhas tracejadas'});
      pg.body.innerHTML='<div class="sheet" style="grid-template-columns:repeat('+lay[0]+',minmax(0,1fr));grid-template-rows:repeat('+lay[1]+',minmax(0,1fr));--fs:'+fs+'px">'+cards.slice(s,s+per).map((c,i)=>cardHTML(c,s+i)).join('')+'</div>';
    }
    if(includeKey){
      const order=shuffle(terms.slice()),blocks=['<p class="instr">Sequência de sorteio já embaralhada: chame os termos na ordem abaixo e marque cada um. São '+terms.length+' termos e '+count+(count>1?' cartelas':' cartela')+' de '+n+'×'+n+'.</p>','<div class="sec-title keep">Controle de sorteio</div>'];
      for(let i=0;i<order.length;i+=3)blocks.push('<div class="ctrl-row">'+order.slice(i,i+3).map((t,j)=>'<span><i class="box"></i><b>'+(i+j+1)+'</b>'+esc(t)+'</span>').join('')+'</div>');
      flow(blocks,'teacher',{title:'Bingo — controle de sorteio'});
    }
    return true;
  },
  associacao(text,o){
    const pairs=parsePairs(text).filter(p=>p[1]).slice(0,30);
    if(pairs.length<2)return fail('Escreva pelo menos 2 pares no formato Coluna A : Coluna B.');
    const ng=Math.ceil(pairs.length/10),size=Math.ceil(pairs.length/ng),link=o.style==='ligar',groups=[];
    let start=0;
    for(let i=0;i<pairs.length;i+=size){
      const g=pairs.slice(i,i+size),order=g.map((_,j)=>j);
      for(let t=0;t<20;t++){shuffle(order);const fixed=order.filter((v,j)=>v===j).length;if(g.length<2||fixed<=Math.floor(g.length/4)&&fixed<g.length)break}
      groups.push({g,order,start});start+=g.length;
    }
    const block=(d,gi,key)=>{
      let a='',b='';
      d.g.forEach((p,i)=>{a+='<div class="m-item"><b class="m-n">'+(d.start+i+1)+'.</b><span>'+esc(p[0])+'</span>'+(link?'<i class="dot"></i>':'')+'</div>'});
      d.order.forEach((pi,j)=>{b+='<div class="m-item">'+(link?'<i class="dot"></i><b class="m-n">'+String.fromCharCode(97+j)+')</b>':'<span class="par">( '+(key?String(d.start+pi+1).padStart(2,' '):'  ')+' )</span>')+'<span>'+esc(d.g[pi][1])+'</span></div>'});
      const map=d.g.map((_,i)=>d.order.indexOf(i));
      return '<div class="match'+(link?' link':'')+'">'+(groups.length>1?'<div class="match-title">Grupo '+(gi+1)+'</div>':'')+'<div class="match-heads"><span>Coluna A</span><span>Coluna B</span></div><div class="match-cols"'+(key&&link?" data-map='"+JSON.stringify(map)+"'":'')+'><div class="match-col a">'+a+'</div><div class="match-col b">'+b+'</div></div>'+(key?'<div class="match-keyline">Respostas: '+d.g.map((_,i)=>(d.start+i+1)+' – '+String.fromCharCode(97+map[i])).join(' · ')+'</div>':'')+'</div>';
    };
    const instr=link?'Ligue com um traço cada item da coluna A ao seu par na coluna B.':'Escreva nos parênteses da coluna B o número do item correspondente da coluna A.';
    flow(['<p class="instr">'+instr+'</p>'].concat(groups.map((d,i)=>block(d,i,false))),'student');
    if(includeKey)flow(['<p class="instr">Correspondências corretas.</p>'].concat(groups.map((d,i)=>block(d,i,true))),'key');
    return true;
  },
  memoria(text,o){
    const pairs=parsePairs(text).map(p=>[p[0],p[1]||p[0]]).slice(0,40);
    if(pairs.length<2)return fail('Escreva pelo menos 2 pares no formato Carta 1 : Carta 2.');
    const lay={6:[2,3],12:[3,4],20:[4,5]}[o.per],per=lay[0]*lay[1],fs={6:30,12:21,20:15}[o.per],topic=$('topic').value.trim();
    const cards=[];pairs.forEach(p=>{cards.push(p[0]);cards.push(p[1])});shuffle(cards);
    const cls=t=>t.length<=5?'xl':t.length<=14?'':t.length<=32?'m':'s';
    const gridStyle='grid-template-columns:repeat('+lay[0]+',minmax(0,1fr));grid-template-rows:repeat('+lay[1]+',minmax(0,1fr));--fs:'+fs+'px';
    const backCard='<div class="mem-card"><div class="mem-in back"><span class="q">?</span><small>'+esc(topic||'Jogo da memória')+'</small></div></div>';
    for(let s=0;s<cards.length;s+=per){
      const slice=cards.slice(s,s+per);let html='';
      for(let i=0;i<per;i++)html+=i<slice.length?'<div class="mem-card"><div class="mem-in '+cls(slice[i])+'"><span>'+esc(slice[i])+'</span></div></div>':'<div class="mem-card"></div>';
      newPage('cut',{compact:true,info:'Recorte nas linhas tracejadas'}).body.innerHTML='<div class="sheet mem-sheet" style="'+gridStyle+'">'+html+'</div>';
      if(o.back==='sim')newPage('back',{compact:true,title:'Memória — verso',info:'Imprima no verso da folha anterior'}).body.innerHTML='<div class="sheet mem-sheet" style="'+gridStyle+'">'+backCard.repeat(per)+'</div>';
    }
    if(includeKey){
      const blocks=['<p class="instr">Lista de conferência: '+pairs.length+' pares ('+cards.length+' cartas). Use para validar as jogadas dos alunos.</p>','<div class="sec-title keep">Pares corretos</div>'];
      for(let i=0;i<pairs.length;i+=2)blocks.push('<div class="pair-row">'+pairs.slice(i,i+2).map((p,j)=>'<span><b>'+(i+j+1)+'.</b><span>'+esc(p[0])+(p[0]===p[1]?' <em>(cartas iguais)</em>':' ↔ '+esc(p[1]))+'</span></span>').join('')+'</div>');
      flow(blocks,'teacher',{title:'Jogo da memória — conferência'});
    }
    return true;
  },
  quiz(text,o){
    let qs=parseQuiz(text).slice(0,40);
    if(!qs.length)return fail('Escreva o enunciado e, nas linhas seguintes, as alternativas A) B) C) D) com * na correta.');
    if(o.shuffleQ==='sim')shuffle(qs);
    qs=qs.map(q=>{
      const idx=q.alts.map((_,i)=>i);
      if(o.shuffleA==='sim'&&q.alts.length>1&&!q.alts.some(a=>/anteriores|acima|alternativas/i.test(a)))shuffle(idx);
      return {text:q.text,alts:idx.map(i=>q.alts[i]),correct:idx.indexOf(q.correct),answer:q.answer};
    });
    const Lt=i=>String.fromCharCode(65+i);
    const missing=qs.map((q,i)=>q.alts.length&&q.correct<0?i+1:0).filter(Boolean);
    if(missing.length)notes.push('Sem resposta marcada na(s) questão(ões) '+missing.join(', ')+'. Coloque * ao final da alternativa correta.');
    const blocks=['<p class="instr">Leia cada questão com atenção e marque apenas uma alternativa.</p>'];
    qs.forEach((q,n)=>{
      let s='<div class="quiz-q"><div class="q-t"><b>'+(n+1)+'.</b>'+esc(q.text)+'</div>';
      if(q.alts.length)s+='<div class="q-alts'+(q.alts.every(a=>a.length<=30)?' c2':'')+'">'+q.alts.map((a,i)=>'<div class="alt">'+(o.mark==='bolha'?'<span class="bub">'+Lt(i)+'</span>':'<span class="par">(   )</span><b>'+Lt(i)+')</b>')+'<span>'+esc(a)+'</span></div>').join('')+'</div>';
      else s+='<div class="rule"></div>'.repeat(3);
      blocks.push(s+'</div>');
    });
    flow(blocks,'student');
    if(includeKey){
      const kb=['<div class="sec-title keep">Quadro de respostas</div>','<div class="key-grid">'+qs.map((q,i)=>'<span><small>Questão '+(i+1)+'</small>'+(q.alts.length?(q.correct>=0?Lt(q.correct):'—'):'✎')+'</span>').join('')+'</div>','<div class="sec-title keep">Respostas comentadas</div>'];
      qs.forEach((q,i)=>{kb.push('<div class="key-line"><b>'+(i+1)+'.</b> '+esc(q.text)+'<br><b>'+(q.alts.length?(q.correct>=0?Lt(q.correct)+') '+esc(q.alts[q.correct]):'Resposta não informada'):(q.answer?esc(q.answer):'Resposta pessoal'))+'</b></div>')});
      flow(kb,'key');
    }
    return true;
  },
  embaralhadas(text,o){
    const items=parseWords(text,false).slice(0,30);
    if(!items.length)return fail('Digite pelo menos uma palavra (opcionalmente no formato PALAVRA: dica).');
    const data=items.map(it=>{const ws=it.label.split(' ').map(w=>w.replace(/[^\p{L}]/gu,'')).filter(Boolean);return {ws,sc:ws.map(scramble),hint:it.hint}}).filter(d=>d.ws.length);
    const blk=(d,n,key)=>{
      const len=d.ws.join('').length+d.ws.length-1,stack=len>12;
      const chips='<div class="chips">'+d.sc.map(w=>'<span class="chipw">'+Array.from(w).map(c=>'<i>'+esc(c)+'</i>').join('')+'</span>').join('')+'</div>';
      let ans;
      if(o.answer==='caixas'&&len<=26)ans=d.ws.map(w=>'<span class="boxw">'+Array.from(w).map(c=>'<i>'+(key?esc(c):'')+'</i>').join('')+'</span>').join('');
      else ans=key?'<strong>'+esc(d.ws.join(' '))+'</strong>':'<span class="ans-line"></span>';
      return '<div class="anag'+(stack?' stack':'')+'"><b class="anag-n">'+(n+1)+'.</b><div>'+chips+(o.hints==='sim'&&d.hint?'<div class="anag-hint">Dica: '+esc(d.hint)+'</div>':'')+'</div><div class="anag-ans">'+ans+'</div></div>';
    };
    flow(['<p class="instr">As letras estão fora de ordem! Organize-as e escreva a palavra correta.</p>'].concat(data.map((d,i)=>blk(d,i,false))),'student');
    if(includeKey)flow(['<p class="instr">Palavras decifradas.</p>'].concat(data.map((d,i)=>blk(d,i,true))),'key');
    return true;
  },
  criptograma(text,o){
    const lines=String(text).normalize('NFC').split('\n').map(s=>s.trim().toUpperCase()).filter(Boolean).slice(0,6).map(s=>s.slice(0,140));
    const all=lettersOnly(lines.join('')),used=Array.from(new Set(all));
    if(used.length<3)return fail('Escreva uma frase secreta com pelo menos 3 letras diferentes.');
    const pool=o.code==='sym'?SYMS.map((s,i)=>({s,i})):Array.from({length:26},(_,i)=>({s:String(i+1),i}));
    shuffle(pool);
    const code={};'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch,i)=>{code[ch]=pool[i]});
    const freq={};Array.from(all).forEach(c=>{freq[c]=(freq[c]||0)+1});
    const byFreq=shuffle(used.slice()).sort((a,b)=>freq[b]-freq[a]);
    const nRev=o.reveal==='all'?used.length:o.reveal==='half'?Math.ceil(used.length/2):Math.max(2,Math.round(used.length*.2));
    const rev=new Set(byFreq.slice(0,nRev)),order=used.slice().sort((a,b)=>code[a].i-code[b].i);
    const table=key=>'<div class="cz-table">'+order.map(ch=>'<span class="cz-k"><b>'+code[ch].s+'</b><i>'+(key||rev.has(ch)?ch:'')+'</i></span>').join('')+'</div>';
    const msg=(line,key)=>'<div class="cz-msg">'+line.split(/\s+/).map(w=>'<span class="cz-w">'+Array.from(w).map(c=>{const b=lettersOnly(c);return b?'<span class="cz-l"><i>'+(key?b[0]:'')+'</i><b>'+code[b[0]].s+'</b></span>':'<span class="cz-p">'+esc(c)+'</span>'}).join('')+'</span>').join('')+'</div>';
    const what=o.code==='sym'?'símbolo':'número';
    const instr=o.reveal==='all'?'Cada '+what+' representa uma letra. Use a tabela de códigos para descobrir a mensagem secreta.':'Cada '+what+' representa uma letra. Algumas já foram reveladas na tabela: descubra as demais por dedução, complete a tabela e decifre a mensagem.';
    flow(['<p class="instr">'+instr+'</p>','<div class="sec-title keep">Tabela de códigos</div>',table(false),'<div class="sec-title keep">Mensagem secreta</div>'].concat(lines.map(l=>msg(l,false))).concat(['<p class="note-sm">Na cifra, acentos e cedilha não são considerados.</p>']),'student');
    if(includeKey){
      const kb=['<div class="sec-title keep">Tabela completa</div>',table(true),'<div class="sec-title keep">Mensagem revelada</div>'];
      lines.forEach(l=>{kb.push(msg(l,true));kb.push('<p class="key-line"><b>'+esc(l)+'</b></p>')});
      flow(kb,'key');
    }
    return true;
  },
  caso(text,o){
    const c=parseCase(text);
    if(!c.paras.length&&!c.qs.length)return fail('Escreva o texto-base e as perguntas.');
    if(!c.qs.length)return fail('Adicione uma linha com PERGUNTAS e, abaixo dela, uma pergunta por linha.');
    const mk=n=>{
      const bl=['<p class="instr">Leia o texto com atenção e responda às questões.</p>'];
      if(c.paras.length){bl.push('<div class="case-label keep">Texto de apoio</div>');c.paras.forEach(p=>bl.push('<p class="case-text">'+esc(p)+'</p>'))}
      c.qs.forEach((q,i)=>bl.push('<div class="case-q"><div class="q-t"><b>'+(i+1)+'.</b>'+esc(q.q)+'</div>'+'<div class="rule"></div>'.repeat(n)+'</div>'));
      return bl;
    };
    let n=parseInt(o.lines,10);
    if(o.lines==='auto'){
      flow(mk(0),'student');n=4;
      const its=pagesEl.querySelectorAll('.page-item');
      if(its.length===1){const b=its[0].querySelector('.paper-body'),last=b.lastElementChild,free=b.clientHeight-(last.offsetTop+last.offsetHeight);n=Math.max(3,Math.min(12,Math.floor((free-4)/(c.qs.length*27))))}
      pagesEl.innerHTML='';
    }
    flow(mk(n),'student');
    if(includeKey){
      const kb=['<p class="instr">Critérios e respostas esperadas para a correção.</p>'];
      c.qs.forEach((q,i)=>kb.push('<div class="case-q"><div class="q-t"><b>'+(i+1)+'.</b>'+esc(q.q)+'</div><div class="exp">'+(q.exp?esc(q.exp):'Resposta pessoal. Avaliar a compreensão do texto, a coerência dos argumentos e a clareza da escrita.')+'</div></div>'));
      kb.push('<p class="note-sm">Sugestão de critérios gerais: compreensão da situação-problema, uso de informações do texto, argumentação e proposta de solução.</p>');
      flow(kb,'key');
    }
    return true;
  },
  colorir(text,o){
    const cap=String(text).split('\n')[0].trim().toUpperCase().slice(0,30),H=cap?800:720;
    const art=ART[o.tema](o.detalhe);
    const fsz=cap?Math.min(58,560/(cap.length*.62)).toFixed(1):0;
    const svg='<svg class="color-svg" viewBox="0 0 600 '+H+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Desenho para colorir"><g fill="#fff" stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+art+'</g>'+(cap?'<text x="300" y="784" text-anchor="middle" font-family="Outfit,Arial,sans-serif" font-weight="800" font-size="'+fsz+'" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="round">'+esc(cap)+'</text>':'')+'</svg>';
    newPage('student').body.innerHTML=svg;
    return true;
  }
};

