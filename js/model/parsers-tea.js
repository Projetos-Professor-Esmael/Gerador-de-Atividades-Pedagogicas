'use strict';
function parseTea(id,text){return String(text).replace(/\r/g,'').split('\n').map(s=>s.trim()).filter(Boolean).map(line=>line.split(id==='tea_emocoes'||id==='tea_social'||id==='tea_roteiro'||id==='tea_planejamento'?'|':id==='tea_causa'?'->':':').map(s=>s.trim())).filter(p=>p[0]);}
Object.keys(TEA_BANKS).forEach(id=>COUNT[id]=t=>parseTea(id,t).length);
