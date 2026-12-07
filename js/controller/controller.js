'use strict';
/* CONTROLLER: eventos, formulário, prévia, temas e inicialização */
/* ---------- geração e prévia ---------- */
function drawMatchLines(){
  pagesEl.querySelectorAll('.match-cols[data-map]').forEach(box=>{
    let map;try{map=JSON.parse(box.dataset.map)}catch(e){return}
    const A=box.querySelectorAll('.match-col.a .dot'),B=box.querySelectorAll('.match-col.b .dot');
    let s='<svg class="match-svg" width="'+box.offsetWidth+'" height="'+box.offsetHeight+'">';
    map.forEach((j,i)=>{const a=A[i],b=B[j];if(a&&b)s+=ln(a.offsetLeft+a.offsetWidth/2,a.offsetTop+a.offsetHeight/2,b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2)});
    box.insertAdjacentHTML('beforeend',s+'</svg>');
  });
}
function fit(){
  const wrap=$('paperWrap'),pad=parseFloat(getComputedStyle(wrap).paddingLeft)||0,avail=wrap.clientWidth-pad*2;
  pagesEl.style.setProperty('--s',(zoomed?1:Math.max(.2,Math.min(1,avail/794))).toFixed(4));
}
/* Atividades em grade ou em folha de recorte já calculam o próprio tamanho; as demais são ampliadas até ocupar a folha. */
const FILL_OFF=new Set(['caca','cruzadinha','bingo','memoria','colorir','labirinto']);
const FILL_MAX=1.5;
function buildOnce(k){
  FILLK=k;rnd=mulberry(seed);notes=[];pagesEl.innerHTML='';
  let ok=false;
  try{ok=BUILD[current]($('words').value,getOpts())}catch(e){if(window.console)console.error(e);notes.push('Não foi possível gerar esta atividade. Revise o conteúdo e tente novamente.')}
  return ok;
}
const pageCount=()=>pagesEl.querySelectorAll('.page-item').length;
const allFit=()=>Array.from(pagesEl.querySelectorAll('.paper-body')).every(b=>!over(b));
function gen(){
  let ok=buildOnce(1);
  if(ok&&!FILL_OFF.has(current)&&allFit()){
    const n=pageCount();
    const works=k=>buildOnce(k)&&pageCount()===n&&allFit();
    let best=1;
    if(works(FILL_MAX))best=FILL_MAX;
    else{let lo=1,hi=FILL_MAX;for(let i=0;i<6;i++){const mid=(lo+hi)/2;if(works(mid))lo=mid;else hi=mid}best=lo}
    ok=buildOnce(Math.floor(best*100)/100);
  }
  if(!ok)pagesEl.innerHTML='<div class="empty"><strong>Sua folha aparece aqui</strong>Preencha o conteúdo no formato indicado ou clique em “Usar exemplo”.</div>';
  const items=Array.from(pagesEl.querySelectorAll('.page-item'));
  items.forEach((it,i)=>{it.querySelector('.pg').textContent='Página '+(i+1)+' de '+items.length;it.querySelector('.page-tag').textContent='Página '+(i+1)+' · '+KIND[it.dataset.kind]});
  $('pageCount').textContent=items.length?items.length+(items.length>1?' páginas':' página')+' · A4':'—';
  $('previewHint').textContent=current==='caca'?'Clique nas letras para testar o caça-palavras (as marcações não são impressas).':'Confira as folhas e, quando estiver bom, baixe ou compartilhe.';
  $('notice').textContent=notes.join(' ');
  drawMatchLines();icons();fit();
}
let timer=null;
const genSoon=()=>{clearTimeout(timer);timer=setTimeout(gen,300)};

/* ---------- formulário ---------- */
function updateCount(){
  const a=ACT[current];
  $('wordCount').textContent=a.max?COUNT[current]($('words').value)+' / '+a.max+' '+a.unit:'';
}
function drawActivities(){
  const filter=window.activityFilter||'all';$('activityGrid').innerHTML=ORDER.filter(id=>filter==='all'||id.indexOf('tea_')===0).map(id=>'<button type="button" class="activity '+(id===current?'active':'')+'" data-id="'+id+'" style="--c:'+PAL[ORDER.indexOf(id)%PAL.length]+'" aria-pressed="'+(id===current)+'"><i data-lucide="'+ACT[id].icon+'"></i><span>'+ACT[id].name+'</span></button>').join('');icons();
}
document.querySelectorAll('.filter-btn[data-filter]').forEach(b=>b.addEventListener('click',()=>{window.activityFilter=b.dataset.filter;document.querySelectorAll('.filter-btn[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});drawActivities()}));
function openGuide(){const g=$('curriculumGuide');g.open=true;g.scrollIntoView({behavior:'smooth',block:'start'});g.classList.add('curriculum-focus');setTimeout(()=>g.classList.remove('curriculum-focus'),1400)}
$('navGuide').addEventListener('click',e=>{e.preventDefault();openGuide()});
function drawOptions(){
  const o=getOpts();
  $('optionsGrid').innerHTML=ACT[current].options.map(op=>'<div><label for="opt-'+op.k+'">'+op.label+'</label><select id="opt-'+op.k+'" data-k="'+op.k+'">'+op.ch.map(c=>'<option value="'+c[0]+'"'+(o[op.k]===c[0]?' selected':'')+'>'+c[1]+'</option>').join('')+'</select></div>').join('')
    +(TEA_BANKS[current]?'<div><label for="exampleSet">Exemplo curricular</label><select id="exampleSet">'+TEA_SUBJECTS[current].map((x,i)=>'<option value="'+i+'">'+x.label+'</option>').join('')+'</select></div>':'<div><label for="exampleSet">Tema do exemplo</label><select id="exampleSet">'+Object.keys(banks).map(k=>'<option value="'+k+'"'+(k===bank?' selected':'')+'>'+banks[k].label+'</option>').join('')+'</select></div>');
}
let teaSubjectIndex=0;
function exampleText(){if(TEA_BANKS[current])return TEA_SUBJECTS[current][teaSubjectIndex%TEA_SUBJECTS[current].length].text;return EXAMPLES[current]?EXAMPLES[current](banks[bank],exVar,getOpts()):''}
function saveDraft(){storage.set(K+'draft-'+current,$('words').value)}
function loadActivity(){
  const a=ACT[current],saved=storage.get(K+'draft-'+current);
  $('words').value=saved!==null?saved:exampleText();
  $('wordsLabel').textContent=a.label;$('inputHint').textContent=a.hint;$('words').placeholder=a.ph;
  drawActivities();drawOptions();updateCount();gen();
}
function syncToggles(){
  $('keyToggle').checked=includeKey;$('headerToggle').checked=includeHeader;
}
function setKey(v){includeKey=v;storage.set(K+'key',v?'1':'0');syncToggles();gen()}

$('activityGrid').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b||b.dataset.id===current)return;saveDraft();current=b.dataset.id;storage.set(K+'current',current);loadActivity()});
$('words').addEventListener('input',()=>{updateCount();saveDraft();genSoon()});
$('optionsGrid').addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='exampleSet'){if(TEA_BANKS[current])teaSubjectIndex=+t.value;else{bank=t.value;storage.set(K+'bank',bank)}$('words').value=exampleText();saveDraft();updateCount();gen();return}
  if(t.dataset&&t.dataset.k){opts[current]=opts[current]||{};opts[current][t.dataset.k]=t.value;storage.set(K+'opts',JSON.stringify(opts));gen()}
});
$('exampleBtn').addEventListener('click',()=>{exVar++;$('words').value=exampleText();saveDraft();updateCount();gen()});
SHARE_FIELDS.forEach(id=>{if($(id)){$(id).value=storage.get('educa-'+id)||'';$(id).addEventListener('input',()=>{storage.set('educa-'+id,$(id).value);genSoon()})}});
$('headerToggle').addEventListener('change',e=>{includeHeader=e.target.checked;storage.set(K+'header',includeHeader?'1':'0');gen()});
$('keyToggle').addEventListener('change',e=>setKey(e.target.checked));
$('generateBtn').addEventListener('click',()=>{clearTimeout(timer);gen();if(window.innerWidth<=860)$('previewCard').scrollIntoView({behavior:'smooth',block:'start'})});
$('shuffleBtn').addEventListener('click',()=>{seed=Math.floor(Math.random()*1e9);storage.set(K+'seed',String(seed));gen()});
$('zoomBtn').addEventListener('click',()=>{zoomed=!zoomed;$('zoomBtn').classList.toggle('on',zoomed);$('zoomBtn').querySelector('span').textContent=zoomed?'Ajustar':'Ampliar';fit()});
pagesEl.addEventListener('click',e=>{const c=e.target.closest('.ws-c');if(c&&!c.closest('.ws-key'))c.classList.toggle('marked')});
$('printBtn').addEventListener('click',()=>{
  clearTimeout(timer);gen();
  if(!pagesEl.querySelector('.page-item')){$('notice').textContent='Gere uma atividade antes de imprimir. '+$('notice').textContent;return}
  const old=document.title,topic=$('topic').value.trim();
  document.title=ACT[current].name+(topic?' - '+topic:'')+' - Atividade';
  const restore=()=>{document.title=old;window.removeEventListener('afterprint',restore)};
  window.addEventListener('afterprint',restore);
  window.print();
});

/* ---------- lote e compartilhamento ---------- */
function updateBatchCount(){const n=batchGet().length;$('batchCount').textContent=n?n+(n===1?' atividade no caderno':' atividades no caderno'):'Caderno vazio'}
$('addBatchBtn').addEventListener('click',()=>{batchAdd({current,words:$('words').value,opts:opts[current]||{},bank,includeKey,includeHeader,fields:Object.fromEntries(SHARE_FIELDS.map(k=>[k,$(k)?.value||'']))});updateBatchCount();$('notice').textContent='Atividade adicionada ao caderno. Escolha outra e repita, ou clique em Imprimir caderno.'});
$('clearBatchBtn').addEventListener('click',()=>{batchClear();updateBatchCount();$('notice').textContent='Caderno limpo.'});
$('printBatchBtn').addEventListener('click',()=>{const queue=batchGet();if(!queue.length){$('notice').textContent='Adicione atividades ao caderno antes de imprimir.';return}const original={current,words:$('words').value,opts:JSON.parse(JSON.stringify(opts)),includeKey,includeHeader,fields:Object.fromEntries(SHARE_FIELDS.map(k=>[k,$(k)?.value||'']))};const students=[],keys=[];queue.forEach(item=>{if(!ACT[item.current])return;current=item.current;$('words').value=item.words;opts[current]=item.opts||{};includeHeader=item.includeHeader!==false;includeKey=false;Object.entries(item.fields||{}).forEach(([k,v])=>{if($(k))$(k).value=v});gen();students.push(...Array.from(pagesEl.querySelectorAll('.page-item')).map(x=>x.outerHTML));if(item.includeKey){includeKey=true;gen();keys.push(...Array.from(pagesEl.querySelectorAll('.page-item')).map(x=>x.outerHTML))}});current=original.current;$('words').value=original.words;opts=original.opts;includeKey=original.includeKey;includeHeader=original.includeHeader;Object.entries(original.fields).forEach(([k,v])=>{if($(k))$(k).value=v});pagesEl.innerHTML=students.concat(keys).join('');const items=Array.from(pagesEl.querySelectorAll('.page-item'));items.forEach((it,i)=>{it.querySelector('.pg').textContent='Página '+(i+1)+' de '+items.length;it.querySelector('.page-tag').textContent='Página '+(i+1)+' · '+KIND[it.dataset.kind]});$('pageCount').textContent=items.length+' páginas · Caderno A4';icons();fit();const old=document.title;document.title='Caderno de Atividades - Professor Esmael';window.addEventListener('afterprint',()=>{document.title=old;gen();syncToggles()},{once:true});window.print()});
/* Compartilhamento: o PDF começa a ser montado ao abrir o painel (assim o menu nativo do aparelho ainda reconhece o toque do usuário)
   e o link e a mensagem já ficam prontos para qualquer destino. */
const shareCtx={link:'',pdf:null};
function sharePageInfo(){
  const items=Array.from(pagesEl.querySelectorAll('.page-item'));
  return {total:items.length,keys:items.filter(i=>i.dataset.kind==='key'||i.dataset.kind==='teacher').length};
}
function shareTitle(){const t=$('topic').value.trim();return 'Atividade pedagógica: '+ACT[current].name+(t?' · '+t:'')}
function shareMessageText(link){
  const f=id=>$(id)?.value.trim()||'',a=ACT[current],info=sharePageInfo(),L=[shareTitle()];
  const who=[['Disciplina','discipline'],['Professor(a)','teacher'],['Instituição','school'],['Turma','classroom']].filter(x=>f(x[1])).map(x=>x[0]+': '+f(x[1]));
  if(who.length)L.push(who.join(' · '));
  [['Habilidade (BNCC)','skill'],['Objeto de conhecimento','object'],['Expectativa de aprendizagem','expectation']].forEach(x=>{if(f(x[1]))L.push(x[0]+': '+f(x[1]))});
  let n=0;try{n=a.max?COUNT[current]($('words').value):0}catch(e){}
  if(n)L.push('Conteúdo: '+n+' '+a.unit);
  L.push('Formato: PDF A4 com '+info.total+(info.total===1?' página':' páginas')+(info.keys?' (inclui gabarito)':'')+'.');
  L.push('','Abra a atividade pronta, com o mesmo conteúdo e as mesmas configurações da prévia:',link,'','Crie as suas em: '+SITE_URL);
  return L.join('\n');
}
async function openShare(){
  clearTimeout(timer);gen();
  const status=$('shareStatus');
  if(!pagesEl.querySelector('.page-item')){$('notice').textContent='Gere uma atividade antes de compartilhar. '+$('notice').textContent;return}
  $('shareModal').hidden=false;icons();
  const info=sharePageInfo();
  $('shareSumPdf').textContent='PDF A4 com '+info.total+(info.total===1?' página':' páginas')+(info.keys?' (folha do aluno e gabarito)':'');
  status.textContent='Preparando o PDF, o link e a mensagem...';
  shareCtx.pdf=null;
  try{shareCtx.link=await shareLinkUrl()}catch(e){shareCtx.link=shareBaseUrl()}
  $('shareMessage').value=shareMessageText(shareCtx.link);
  shareCtx.pdf=createActivityPdf();shareCtx.pdf.catch(()=>{});
  shareCtx.pdf.then(()=>{if(!$('shareModal').hidden)status.textContent='Tudo pronto. Escolha como deseja enviar.'},err=>{status.textContent=err?.message||'Não foi possível preparar o PDF.'});
}
const closeShare=()=>{$('shareModal').hidden=true};
$('shareBtn').addEventListener('click',openShare);
$('closeShare').addEventListener('click',closeShare);
$('shareModal').addEventListener('click',e=>{if(e.target===$('shareModal'))closeShare()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('shareModal').hidden)closeShare()});
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  try{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;left:-9999px';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}
}
$('copyShareMsg').addEventListener('click',async()=>{$('shareStatus').textContent=(await copyText($('shareMessage').value))?'Mensagem copiada, com o link da atividade.':'Não foi possível copiar. Selecione o texto e copie manualmente.'});

function pdfFileName(){
  const safe=(($('topic')?.value||ACT[current].name).trim()||'atividade').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9-_]+/g,'-').replace(/^-|-$/g,'').toLowerCase();
  return 'educa-'+safe+'.pdf';
}
async function createActivityPdf(){
  clearTimeout(timer);gen();
  if(!pagesEl.querySelector('.page-item'))throw new Error('Gere uma atividade antes de compartilhar o PDF.');
  if(typeof html2pdf!=='function')throw new Error('O gerador de PDF não foi carregado. Verifique a conexão e tente novamente.');
  const clone=pagesEl.cloneNode(true);
  clone.style.cssText='--s:1;width:794px;min-width:794px;display:block;gap:0;background:#fff;';
  clone.querySelectorAll('.page-tag,.empty').forEach(el=>el.remove());
  clone.querySelectorAll('.page-item').forEach((item,i)=>{
    item.style.cssText='display:block;width:794px;height:1118px;margin:0;break-after:'+(i===clone.querySelectorAll('.page-item').length-1?'auto':'page')+';';
    const holder=item.querySelector('.page-holder');
    if(holder)holder.style.cssText='width:794px;height:1118px;overflow:hidden;';
    const paper=item.querySelector('.paper');
    if(paper)paper.style.cssText+=';width:794px;height:1118px;transform:none;margin:0;box-shadow:none;break-after:page;';
  });
  window.scrollTo(0,0);
  const mount=document.createElement('div');
  mount.style.cssText='position:absolute;left:0;top:0;width:794px;z-index:-1;background:#fff;pointer-events:none;';
  mount.appendChild(clone);document.body.appendChild(mount);
  try{
    const worker=html2pdf().set({
      margin:0,filename:pdfFileName(),
      image:{type:'jpeg',quality:.98},
      html2canvas:{scale:3,useCORS:true,backgroundColor:'#ffffff',logging:false,windowWidth:794,x:0,y:0,scrollX:0,scrollY:0},
      jsPDF:{unit:'mm',format:'a4',orientation:'portrait',compress:true},
      pagebreak:{mode:['css','legacy']}
    }).from(clone).toPdf();
    const blob=await worker.outputPdf('blob');
    return new File([blob],pdfFileName(),{type:'application/pdf',lastModified:Date.now()});
  } finally {mount.remove()}
}
function downloadPdfFile(file){
  const url=URL.createObjectURL(file),a=document.createElement('a');
  a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
const URL_LIMIT=6500; // acima disso WhatsApp e Gmail podem cortar o endereço
async function handleShareDestination(destination){
  const status=$('shareStatus'),title=shareTitle();
  const message=$('shareMessage').value.trim()||shareMessageText(shareCtx.link);
  if(destination==='link'){
    status.textContent=(await copyText(shareCtx.link))?'Link copiado. Quem abrir verá a mesma atividade, com o mesmo conteúdo e configurações.':'Não foi possível copiar automaticamente. Use “Copiar mensagem” e cole onde quiser.';
    return;
  }
  let destinationWindow=null;
  if(['drive','whatsapp','gmail'].includes(destination))destinationWindow=window.open('about:blank','_blank');
  status.textContent='Preparando o PDF...';
  document.querySelectorAll('[data-share-destination]').forEach(b=>b.disabled=true);
  try{
    if(!shareCtx.pdf){shareCtx.pdf=createActivityPdf();shareCtx.pdf.catch(()=>{})}
    const file=await shareCtx.pdf;
    // mensagem que cabe no endereço do destino; se não couber, vai a versão curta e a completa fica na área de transferência
    let urlText=message,copied=false;
    if(['whatsapp','gmail'].includes(destination)&&encodeURIComponent(urlText).length>URL_LIMIT){
      copied=await copyText(message);
      urlText=message.split('\n').filter(l=>!/^https?:\/\//.test(l)).join('\n').slice(0,1200);
    }
    const longNote=copied?' A mensagem completa, com o link, foi copiada: cole-a na conversa.':'';
    if(destination==='download'){
      downloadPdfFile(file);status.textContent='PDF baixado. Ele está na pasta de downloads do computador.';
    }else if(destination==='native'){
      if(navigator.canShare?.({files:[file]})&&navigator.share){
        await navigator.share({files:[file],title,text:message});
        status.textContent='Compartilhamento aberto com o PDF e a mensagem. Escolha o aplicativo.';
      }else if(navigator.share){
        downloadPdfFile(file);
        await navigator.share({title,text:message});
        status.textContent='Este aparelho não anexa o PDF pelo menu: a mensagem com o link foi enviada e o PDF foi baixado para você anexar.';
      }else{
        downloadPdfFile(file);
        status.textContent=(await copyText(message))?'PDF baixado e mensagem copiada. Cole a mensagem e anexe o PDF no aplicativo desejado.':'PDF baixado. Copie a mensagem e anexe o arquivo no aplicativo desejado.';
      }
    }else if(destination==='drive'){
      downloadPdfFile(file);
      if(destinationWindow)destinationWindow.location.href='https://drive.google.com/drive/my-drive';
      status.textContent='PDF baixado e Google Drive aberto. No Drive, clique em Novo, depois Upload de arquivo, e escolha o PDF.';
    }else if(destination==='whatsapp'){
      downloadPdfFile(file);
      if(destinationWindow)destinationWindow.location.href='https://wa.me/?text='+encodeURIComponent(urlText);
      status.textContent='WhatsApp aberto com a mensagem e o link. O PDF foi baixado: escolha a conversa e anexe o arquivo.'+longNote;
    }else if(destination==='gmail'){
      downloadPdfFile(file);
      if(destinationWindow)destinationWindow.location.href='https://mail.google.com/mail/?view=cm&fs=1&su='+encodeURIComponent(title)+'&body='+encodeURIComponent(urlText);
      status.textContent='Gmail aberto com assunto, mensagem e link. O PDF foi baixado: anexe o arquivo antes de enviar.'+longNote;
    }
  }catch(err){
    if(destinationWindow)destinationWindow.close();
    if(err&&err.name==='AbortError')status.textContent='Envio cancelado. Nada foi compartilhado.';
    else if(err&&err.name==='NotAllowedError')status.textContent='O PDF ficou pronto, mas o navegador pediu um novo toque. Clique de novo na mesma opção.';
    else status.textContent=err?.message||'Não foi possível preparar o PDF. Tente novamente.';
  }finally{
    document.querySelectorAll('[data-share-destination]').forEach(b=>b.disabled=false);
  }
}
document.querySelectorAll('[data-share-destination]').forEach(btn=>btn.addEventListener('click',()=>handleShareDestination(btn.dataset.shareDestination)));
async function restoreShared(){
  const raw=new URLSearchParams(location.search).get('atividade');if(!raw)return;
  const data=await shareDecode(raw);if(!data||!ACT[data.current])return;
  current=data.current;storage.set(K+'current',current);
  $('words').value=data.words||'';opts[current]=data.opts||{};
  bank=banks[data.bank]?data.bank:'natureza';
  if(data.seed){seed=data.seed;storage.set(K+'seed',String(seed))}
  includeKey=!!data.includeKey;includeHeader=data.includeHeader!==false;
  Object.entries(data.fields||{}).forEach(([k,v])=>{if($(k))$(k).value=v});
  $('wordsLabel').textContent=ACT[current].label;$('inputHint').textContent=ACT[current].hint;$('words').placeholder=ACT[current].ph;
  drawActivities();drawOptions();updateCount();syncToggles();gen();
}
updateBatchCount();
/* ---------- temas ---------- */
$('themeToggle').addEventListener('click',()=>{const panel=$('themePanel');panel.hidden=!panel.hidden;$('themeToggle').setAttribute('aria-expanded',String(!panel.hidden))});
document.querySelectorAll('.theme-choice').forEach(b=>b.addEventListener('click',()=>{setTheme(b.dataset.theme);$('themePanel').hidden=true;$('themeToggle').setAttribute('aria-expanded','false')}));
document.addEventListener('click',e=>{if(!$('themePanel').contains(e.target)&&!$('themeToggle').contains(e.target)){$('themePanel').hidden=true;$('themeToggle').setAttribute('aria-expanded','false')}});


/* ---------- preferências persistentes de disposição da interface ---------- */
const workspaceEl=$('atividades');
const sidebarToggle=$('sidebarToggle');
const sidebarRestore=$('sidebarRestore');
const resizeHandles=Array.from(document.querySelectorAll('.preview-resize-handle'));
const resetPreviewSize=$('resetPreviewSize');
const LAYOUT_POSITION_KEY='educa-layout-preview-position';
const LAYOUT_COLLAPSED_KEY='educa-layout-sidebar-collapsed';
const PREVIEW_WIDTH_KEY='educa-layout-preview-width';
const PREVIEW_HEIGHT_KEY='educa-layout-preview-height';

function applyWorkspaceLayout(position,collapsed){
  const valid=['left','right','top','bottom'].includes(position)?position:'right';
  workspaceEl.dataset.previewPosition=valid;
  workspaceEl.classList.toggle('sidebar-collapsed',!!collapsed);
  sidebarToggle.setAttribute('aria-expanded',String(!collapsed));
  sidebarToggle.innerHTML=collapsed
    ? '<i data-lucide="panel-left-open"></i><span>Mostrar personalização</span>'
    : '<i data-lucide="panel-left-close"></i><span>Recolher personalização</span>';
  sidebarRestore.setAttribute('aria-hidden',String(!collapsed));
  icons();
  requestAnimationFrame(()=>fit());
}
let previewPosition=storage.get(LAYOUT_POSITION_KEY)||'right';
let sidebarCollapsed=storage.get(LAYOUT_COLLAPSED_KEY)==='1';
applyWorkspaceLayout(previewPosition,sidebarCollapsed);

function applyPreviewSize(width,height){
  const card=$('previewCard');
  if(width){workspaceEl.style.setProperty('--preview-width',Math.round(width)+'px');card.dataset.customWidth='1'}
  else{workspaceEl.style.removeProperty('--preview-width');delete card.dataset.customWidth}
  if(height){card.style.setProperty('--preview-height',Math.round(height)+'px');card.dataset.customHeight='1'}
  else{card.style.removeProperty('--preview-height');delete card.dataset.customHeight}
  requestAnimationFrame(()=>fit());
}
let savedPreviewWidth=parseInt(storage.get(PREVIEW_WIDTH_KEY)||'',10)||0;
let savedPreviewHeight=parseInt(storage.get(PREVIEW_HEIGHT_KEY)||'',10)||0;
if(savedPreviewWidth||savedPreviewHeight)applyPreviewSize(savedPreviewWidth,savedPreviewHeight);

function setSidebarCollapsed(collapsed){
  sidebarCollapsed=!!collapsed;
  storage.set(LAYOUT_COLLAPSED_KEY,sidebarCollapsed?'1':'0');
  applyWorkspaceLayout(previewPosition,sidebarCollapsed);
}
sidebarToggle.addEventListener('click',()=>setSidebarCollapsed(!sidebarCollapsed));
sidebarRestore.addEventListener('click',()=>setSidebarCollapsed(false));
resetPreviewSize.addEventListener('click',()=>{
  savedPreviewWidth=0;savedPreviewHeight=0;
  storage.set(PREVIEW_WIDTH_KEY,'');storage.set(PREVIEW_HEIGHT_KEY,'');
  applyPreviewSize(0,0);
});

let resizeState=null;
function beginPreviewResize(event,handle){
  if(event.button!==undefined&&event.button!==0)return;
  const card=$('previewCard'),rect=card.getBoundingClientRect(),workspaceRect=workspaceEl.getBoundingClientRect();
  resizeState={
    pointerId:event.pointerId,dir:handle.dataset.resize,startX:event.clientX,startY:event.clientY,
    startW:rect.width,startH:rect.height,workspaceW:workspaceRect.width,
    minW:Math.min(360,workspaceRect.width),maxW:Math.max(360,workspaceRect.width-(sidebarCollapsed?0:300)),
    minH:300,maxH:Math.max(360,window.innerHeight-110)
  };
  card.classList.add('is-resizing');
  try{handle.setPointerCapture(event.pointerId)}catch(e){}
  event.preventDefault();
}
function movePreviewResize(event){
  if(!resizeState)return;
  const s=resizeState,dx=event.clientX-s.startX,dy=event.clientY-s.startY;
  let width=s.startW,height=s.startH;
  if(s.dir.includes('e'))width=s.startW+dx;
  if(s.dir.includes('w'))width=s.startW-dx;
  if(s.dir.includes('s'))height=s.startH+dy;
  if(s.dir.includes('n'))height=s.startH-dy;
  const sideBySide=['left','right'].includes(previewPosition)&&!sidebarCollapsed;
  if(s.dir.includes('e')||s.dir.includes('w')){
    width=Math.max(s.minW,Math.min(s.maxW,width));
    savedPreviewWidth=sideBySide?width:0;
    if(sideBySide)storage.set(PREVIEW_WIDTH_KEY,String(Math.round(width)));
  }
  if(s.dir.includes('n')||s.dir.includes('s')){
    height=Math.max(s.minH,Math.min(s.maxH,height));
    savedPreviewHeight=height;storage.set(PREVIEW_HEIGHT_KEY,String(Math.round(height)));
  }
  applyPreviewSize(savedPreviewWidth,savedPreviewHeight);
}
function endPreviewResize(){
  if(!resizeState)return;
  resizeState=null;$('previewCard').classList.remove('is-resizing');
}
resizeHandles.forEach(handle=>{
  handle.addEventListener('pointerdown',event=>beginPreviewResize(event,handle));
  handle.addEventListener('pointermove',movePreviewResize);
  handle.addEventListener('pointerup',endPreviewResize);
  handle.addEventListener('pointercancel',endPreviewResize);
});
window.addEventListener('pointermove',movePreviewResize);
window.addEventListener('pointerup',endPreviewResize);
window.addEventListener('pointercancel',endPreviewResize);
/* ---------- inicialização ---------- */
setTheme(storage.get('educa-theme')||'verde');
syncToggles();
loadActivity();
restoreShared();
if(window.ResizeObserver)new ResizeObserver(fit).observe($('paperWrap'));else window.addEventListener('resize',fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>gen());

/* ---------- guia curricular e exemplos por disciplina ---------- */
function curriculumSubject(){
  const area=CURRICULUM[+$('curriculumArea').value]||CURRICULUM[0];
  return area.subjects[+$('curriculumDiscipline').value]||area.subjects[0];
}
function drawCurriculumAreas(){
  $('curriculumArea').innerHTML=CURRICULUM.map((a,i)=>'<option value="'+i+'">'+a.area+'</option>').join('');
  drawCurriculumDisciplines();
}
function drawCurriculumDisciplines(){
  const area=CURRICULUM[+$('curriculumArea').value]||CURRICULUM[0];
  $('curriculumDiscipline').innerHTML=area.subjects.map((s,i)=>'<option value="'+i+'">'+s[0]+'</option>').join('');
  drawCurriculumSubject();
}
function curriculumTip(id){
  return CURRICULUM_TIPS[id]||'Formato complementar: adapte o conteúdo e o nível de complexidade ao objetivo de aprendizagem.';
}
function drawCurriculumSubject(){
  const s=curriculumSubject();
  $('curriculumSummary').innerHTML='<strong>'+s[0]+'</strong><span><b>Conteúdos:</b> '+s[2]+'.</span><p><b>Objetivo de aprendizagem:</b> '+s[3]+'</p><p><b>Situação para contextualização:</b> '+s[4]+'</p>';
  const prioritized=s[5].filter(id=>ACT[id]);
  $('curriculumRecommendations').innerHTML=prioritized.map((id,i)=>{
    const name=ACT[id].name;
    const note=curriculumTip(id);
    const selected=id===current;
    return '<article class="curriculum-tip '+(selected?'selected':'')+'"><div class="curriculum-tip-copy"><span class="curriculum-order">'+(i+1)+'</span><div><strong>'+name+'</strong><span>'+note+'</span></div></div><button type="button" data-curriculum-activity="'+id+'" aria-pressed="'+selected+'">'+(selected?'Selecionada':'Selecionar formato')+'</button></article>';
  }).join('');
  $('curriculumSelection').innerHTML='<b>Atividade atual:</b> '+(ACT[current]?ACT[current].name:'—')+'.';
}
function useCurriculumExample(activityId){
  const s=curriculumSubject();
  if(!ACT[activityId])return;
  saveDraft();
  current=activityId;bank=s.bank;exVar=0;window.activityFilter='all';
  document.querySelectorAll('.filter-btn[data-filter]').forEach(x=>{const active=x.dataset.filter==='all';x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});
  storage.set(K+'current',current);storage.set(K+'bank',bank);
  $('discipline').value=s[0];storage.set('educa-discipline',s[0]);
  $('words').value=exampleText();
  drawActivities();drawOptions();
  $('wordsLabel').textContent=ACT[current].label;$('inputHint').textContent=ACT[current].hint;$('words').placeholder=ACT[current].ph;
  updateCount();saveDraft();gen();drawCurriculumSubject();
  $('notice').textContent='Exemplo de '+s[0]+' carregado em '+ACT[current].name+'. Edite o conteúdo no passo 2, se quiser.';
  if(window.innerWidth<=860)document.querySelector('.form-card')?.scrollIntoView({behavior:'smooth',block:'start'});
}
$('curriculumArea').addEventListener('change',drawCurriculumDisciplines);
$('curriculumDiscipline').addEventListener('change',drawCurriculumSubject);
$('curriculumRecommendations').addEventListener('click',e=>{const b=e.target.closest('[data-curriculum-activity]');if(b)useCurriculumExample(b.dataset.curriculumActivity)});

drawCurriculumAreas();
