'use strict';
/* VIEW: temas de cor (paleta viva) e cor própria de cada atividade */
const PAL=['#e11d48','#f97316','#ca8a04','#16a34a','#0d9488','#0284c7','#4f46e5','#9333ea','#c026d3','#db2777','#ea580c','#059669','#2563eb','#7c3aed','#dc2626'];
// p = cor principal, d = escura, a/b = cores de apoio, t/t2 = tons claros, bg = fundo, on = texto sobre a cor principal
const THEMES={
  verde:{p:'#08804a',d:'#05643a',a:'#22c55e',b:'#facc15',t:'#e4f9ec',t2:'#c4f0d6',bg:'#f0fbf4',on:'#ffffff'},
  lilas:{p:'#7c3aed',d:'#5b21b6',a:'#ec4899',b:'#f59e0b',t:'#f0e9ff',t2:'#dccbff',bg:'#f8f3ff',on:'#ffffff'},
  azul:{p:'#0a67d0',d:'#074e9f',a:'#06b6d4',b:'#fb923c',t:'#e3f1ff',t2:'#c2dffd',bg:'#f1f8ff',on:'#ffffff'},
  rosa:{p:'#d61f69',d:'#a3144f',a:'#fb7185',b:'#fbbf24',t:'#ffe6f0',t2:'#ffc9de',bg:'#fff4f8',on:'#ffffff'},
  rustico:{p:'#c2410c',d:'#9a3412',a:'#f59e0b',b:'#ef4444',t:'#ffeedd',t2:'#ffd7b0',bg:'#fff7ed',on:'#ffffff'},
  escuro:{p:'#2dd4bf',d:'#14b8a6',a:'#a78bfa',b:'#fbbf24',t:'#17363a',t2:'#1f4a4f',bg:'#0b1a1d',on:'#04211d'}
};
function setTheme(theme){
  const c=THEMES[theme]||THEMES.verde,s=document.documentElement.style,meta=document.querySelector('meta[name=theme-color]');
  s.setProperty('--green',c.p);s.setProperty('--green-dark',c.d);s.setProperty('--a',c.a);s.setProperty('--b',c.b);
  s.setProperty('--tint',c.t);s.setProperty('--tint2',c.t2);s.setProperty('--bg',c.bg);s.setProperty('--on',c.on);
  document.body.classList.toggle('dark',theme==='escuro');
  if(meta)meta.content=c.bg;
  storage.set('educa-theme',theme);
}
