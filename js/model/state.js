'use strict';
/* MODEL: estado da aplicação */
/* ---------- estado ---------- */
let current=storage.get(K+'current');if(!ACT[current])current='caca';
let bank=storage.get(K+'bank');if(!banks[bank])bank='natureza';
let opts={};try{opts=JSON.parse(storage.get(K+'opts')||'{}')||{}}catch(e){opts={}}
let includeKey=storage.get(K+'key')!=='0',includeHeader=storage.get(K+'header')!=='0',zoomed=false,notes=[];
function getOpts(){const o={};ACT[current].options.forEach(op=>{const v=(opts[current]||{})[op.k];o[op.k]=op.ch.some(c=>c[0]===v)?v:op.def});return o}

let exVar=0; // variação do exemplo (cada clique em "Usar exemplo" gira o conteúdo)
