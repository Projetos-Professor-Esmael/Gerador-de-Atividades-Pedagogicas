'use strict';
/* MODEL: serialização do estado da atividade (link compartilhável) e texto de apresentação.
   O link carrega TUDO o que está na prévia: atividade, conteúdo, opções, cabeçalho, metadados BNCC, gabarito e a semente
   do embaralhamento (por isso a grade do caça-palavras, por exemplo, abre idêntica para quem recebe). */
const SHARE_FIELDS=['school','teacher','discipline','topic','student','classroom','date','skill','object','expectation'];
const b64url=bytes=>{let s='';bytes.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64url=t=>{const b=atob(t.replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
async function streamBytes(stream,bytes){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())}
/* Prefixo "z": JSON comprimido (deflate). Sem prefixo: formato antigo (base64 do JSON), mantido para links já enviados. */
async function shareEncode(obj){
  const json=new TextEncoder().encode(JSON.stringify(obj));
  try{if(window.CompressionStream){const z=await streamBytes(new CompressionStream('deflate-raw'),json);return 'z'+b64url(z)}}catch(e){}
  return b64url(json);
}
async function shareDecode(s){
  try{
    if(s[0]==='z'){const raw=await streamBytes(new DecompressionStream('deflate-raw'),unb64url(s.slice(1)));return JSON.parse(new TextDecoder().decode(raw))}
    return JSON.parse(new TextDecoder().decode(unb64url(s)));
  }catch(e){
    try{return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e2){return null}
  }
}
function shareState(){
  return {v:2,current,words:$('words').value,opts:opts[current]||{},bank,seed,includeKey,includeHeader,
    fields:Object.fromEntries(SHARE_FIELDS.map(k=>[k,$(k)?.value||'']))};
}
/* Endereço-base do link: o próprio site quando publicado; o endereço oficial quando o arquivo foi aberto do computador (file://). */
function shareBaseUrl(){
  return /^https?:$/.test(location.protocol)?location.origin+location.pathname:SITE_URL;
}
async function shareLinkUrl(){
  const u=new URL(shareBaseUrl());u.searchParams.set('atividade',await shareEncode(shareState()));
  return u.toString();
}
