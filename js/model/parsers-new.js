'use strict';
/* MODEL: leitura do texto das novas atividades */
function parseVF(text){
  return String(text).replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{
    const p=l.split('|').map(s=>s.trim()),m=p[1]||'';
    const v=/^(v|verdadeir[oa]|certo|sim)$/i.test(m)?true:/^(f|fals[oa]|errado|n[aã]o)$/i.test(m)?false:null;
    return {t:p[0].replace(/^\d+\s*[\.\)\-]\s*/,''),v:v,fix:p.slice(2).join(' | ')};
  }).filter(x=>x.t);
}
function parseLacunas(text){
  return String(text).replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{
    const parts=[],words=[],re=/\[([^\]]+)\]/g;let last=0,m;
    while((m=re.exec(l))){parts.push(l.slice(last,m.index));words.push(m[1].trim());last=m.index+m[0].length}
    parts.push(l.slice(last));return {parts:parts,words:words};
  });
}
function parseSeq(text){
  return String(text).replace(/\r/g,'').split(/\n\s*\n/).map(b=>b.split('\n').map(l=>l.trim()).filter(Boolean)).filter(a=>a.length>=4).map(a=>({
    title:a[0].replace(/:$/,''),items:a.slice(1,11).map(s=>s.replace(/^\d+\s*[\.\)\-]\s*/,''))}));
}
COUNT.vf=t=>parseVF(t).length;
COUNT.lacunas=t=>parseLacunas(t).filter(l=>l.words.length).length;
COUNT.sequencia=t=>parseSeq(t).length;
COUNT.matematica=()=>0;
COUNT.labirinto=()=>0;
COUNT.caligrafia=t=>String(t).split('\n').filter(s=>s.trim()).length;
