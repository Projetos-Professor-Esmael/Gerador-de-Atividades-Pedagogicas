'use strict';
/* VIEW: motor de páginas A4 (paginação, fluxo de blocos, ajuste de células) */
/* ---------- construção de páginas ---------- */
/* FILLK: fator de preenchimento da folha. A área útil é montada em tamanho "virtual" (largura e altura divididas por FILLK) e ampliada com transform,
   o que aumenta letras e espaços de forma uniforme sem quebrar o gerador de PDF (html2canvas não suporta a propriedade CSS zoom). */
let FILLK=1;
const KIND={student:'Folha do aluno',key:'Gabarito',teacher:'Folha do professor',cut:'Para recortar',back:'Verso das cartas'};
function newPage(kind,o){
  o=o||{};
  const a=ACT[current],topic=$('topic').value.trim(),school=$('school').value.trim(),teacher=$('teacher').value.trim();
  const prof=kind==='key'||kind==='teacher';let head;
  if(o.compact){
    const info=o.info||[topic,includeHeader?school:'',includeHeader?teacher:''].filter(Boolean).join(' · ');
    head='<div class="p-head compact"><strong>'+esc(o.title||a.name)+(prof?' · '+(kind==='key'?'Gabarito':'Professor'):'')+'</strong><span>'+esc(info)+'</span></div>';
  }else{
    head='<div class="p-head"><div><div class="p-kicker">'+(prof?'Uso exclusivo do professor':'Atividade pedagógica')+'</div><h3>'+esc(o.title||a.name)+'</h3><div class="p-sub">'+esc(prof?(topic?topic+' · respostas e orientações':'Respostas e orientações para correção'):(topic||'Aprender pode ser uma grande descoberta!'))+'</div></div>'+(prof?'<div class="p-badge">'+(kind==='key'?'GABARITO':'PROFESSOR')+'</div>':'<div class="p-symbol"><i data-lucide="'+a.icon+'"></i></div>')+'</div>';
    if(includeHeader){
      const f=id=>$(id)?.value.trim()||'';
      const field=(label,id)=>'<div class="header-field"><strong>'+label+':</strong><span>'+esc(f(id))+'</span></div>';
      head+='<div class="a4-header-grid">';
      head+='<div class="header-row header-row-school">'+field('Instituição','school')+field('Professor(a)','teacher')+field('Disciplina','discipline')+'</div>';
      head+='<div class="header-row header-row-student">'+field('Nome','student')+field('Turma','classroom')+field('Data','date')+'</div>';
      const meta=[['Habilidade',f('skill')],['Objeto de Conhecimento',f('object')],['Expectativa de Aprendizagem',f('expectation')]].filter(x=>x[1]);
      if(meta.length)head+='<div class="header-row-bncc">'+meta.map(x=>'<div><strong>'+x[0]+':</strong> '+esc(x[1])+'</div>').join('')+'</div>';
      head+='</div>';
    }
  }
  const foot='<div class="p-foot"><span class="foot-site"><span>Acesse o site aqui:</span><img class="foot-qr" src="'+SITE_QR+'" width="44" height="44" alt="QR code do site Gerador de Atividades Pedagógicas"></span><span class="pg"></span></div>';
  const item=h('<div class="page-item" data-kind="'+kind+'"><div class="page-tag"></div><div class="page-holder"><article class="paper" style="--k:'+FILLK+'">'+head+'<div class="body-fit"><div class="paper-body"></div></div>'+foot+'</article></div></div>');
  pagesEl.appendChild(item);
  return {item,body:item.querySelector('.paper-body')};
}
const over=b=>b.scrollHeight>b.clientHeight+1;
function flow(blocks,kind,o){
  o=o||{};let page=newPage(kind,o);
  blocks.forEach(b=>{
    if(typeof b==='string')b=h(b);
    page.body.appendChild(b);
    if(over(page.body)&&page.body.children.length>1){
      page.body.removeChild(b);
      let carry=null;const prev=page.body.lastElementChild;
      if(prev&&prev.classList.contains('keep')&&page.body.children.length>1){carry=prev;page.body.removeChild(prev)}
      page=newPage(kind,Object.assign({},o,{compact:true}));
      if(carry)page.body.appendChild(carry);
      page.body.appendChild(b);
    }
  });
  return page;
}
function fitCell(pg,el,start,min,tail,kind){
  let v=start;const set=()=>el.style.setProperty('--cell',v+'px');
  while(over(pg.body)&&v>min){v--;set()}
  if(over(pg.body)&&tail&&tail.parentNode===pg.body){
    pg.body.removeChild(tail);v=start;set();
    while(over(pg.body)&&v>min){v--;set()}
    newPage(kind,{compact:true}).body.appendChild(tail);
  }
}
function fail(msg){notes.push(msg);return false}

