'use strict';
/* MODEL: leitura e validação do texto digitado pelo professor */
/* ---------- leitura das entradas ---------- */
function parseWords(text,spaces){
  const out=[],seen=new Set();
  const add=(raw,hint)=>{const label=raw.trim().toUpperCase().replace(/\s+/g,' '),word=lettersOnly(label);if(word.length<2||seen.has(word))return;seen.add(word);out.push({word,label,hint:hint||''})};
  String(text).normalize('NFC').split('\n').forEach(line=>{line=line.trim();if(!line)return;const i=line.indexOf(':');
    if(i>=0)add(line.slice(0,i),line.slice(i+1).trim());else line.split(spaces?/[,;\s]+/:/[,;]+/).forEach(w=>add(w,''))});
  return out;
}
function parsePairs(text){return String(text).split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const i=l.indexOf(':');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(p=>p[0])}
function parseTerms(text){
  let a=String(text).split(/[\n,;]+/).map(s=>s.trim()).filter(Boolean);
  if(a.length===1)a=a[0].split(/\s+/);
  const seen=new Set();return a.filter(t=>{const k=t.toLowerCase();if(seen.has(k))return false;seen.add(k);return true});
}
function parseQuiz(text){
  const qs=[];let q=null;
  const push=()=>{if(q&&q.text){if(q.key&&q.correct<0){const i=q.key.charCodeAt(0)-65;if(i<q.alts.length)q.correct=i}qs.push(q)}q=null};
  String(text).replace(/\r/g,'').split('\n').forEach(raw=>{
    const l=raw.trim();if(!l){push();return}
    let m=l.match(/^(?:resposta|gabarito|correta)\s*[:=]\s*(.+)$/i);
    if(m&&q){const v=m[1].trim();if(/^[A-Ha-h]\)?$/.test(v)&&q.alts.length)q.key=v[0].toUpperCase();else q.answer=v;return}
    m=l.match(/^(\*?)\s*\(?([A-Ha-h])\s*[\)\.\-]\s+(.+)$/);
    if(m&&q){let t=m[3].trim(),c=!!m[1];if(/\*\s*$/.test(t)){c=true;t=t.replace(/\s*\*\s*$/,'')}if(/^\*/.test(t)){c=true;t=t.replace(/^\*\s*/,'')}q.alts.push(t);if(c)q.correct=q.alts.length-1;return}
    if(q&&(q.alts.length||q.answer))push();
    if(!q)q={text:'',alts:[],correct:-1,answer:'',key:''};
    q.text+=(q.text?' ':'')+(q.text?l:l.replace(/^\d+\s*[\.\)\-]\s*/,''));
  });
  push();return qs;
}
function parseCase(text){
  const lines=String(text).replace(/\r/g,'').split('\n').map(l=>l.trim());
  const sep=/^(-{3,}|={3,}|perguntas?\s*:?|quest(õ|o)es\s*:?)$/i,paras=[],qs=[];
  const addQ=l=>{const parts=l.replace(/^\d+\s*[\.\)\-]\s*/,'').split(/\s*(?:\||=>|>>)\s*/);if(parts[0])qs.push({q:parts[0],exp:parts.slice(1).join(' ').trim()})};
  const si=lines.findIndex(l=>sep.test(l));
  if(si>=0){lines.slice(0,si).forEach(l=>{if(l)paras.push(l)});lines.slice(si+1).forEach(l=>{if(l&&!sep.test(l))addQ(l)})}
  else lines.forEach(l=>{if(!l)return;if(l.split(/\s*(?:\||=>|>>)\s*/)[0].trim().endsWith('?'))addQ(l);else paras.push(l)});
  return {paras,qs:qs.slice(0,12)};
}
const COUNT={caca:t=>parseWords(t,true).length,cruzadinha:t=>parseWords(t,false).length,bingo:t=>parseTerms(t).length,associacao:t=>parsePairs(t).filter(p=>p[1]).length,memoria:t=>parsePairs(t).length,quiz:t=>parseQuiz(t).length,embaralhadas:t=>parseWords(t,false).length,criptograma:t=>t.split('\n').filter(l=>l.trim()).length,caso:t=>parseCase(t).qs.length,colorir:()=>0};

