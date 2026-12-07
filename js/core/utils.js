'use strict';
/* CORE: utilitários, armazenamento local e aleatoriedade com semente */
const $=id=>document.getElementById(id);
const icons=()=>{try{if(window.lucide)lucide.createIcons()}catch(e){}};
const K='educa2-';
const storage={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const lettersOnly=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
const pagesEl=$('pages');

/* ---------- aleatoriedade com semente (a prévia fica estável até "Nova versão") ---------- */
let seed=parseInt(storage.get(K+'seed'),10)||Math.floor(Math.random()*1e9);
let rnd=Math.random;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}

