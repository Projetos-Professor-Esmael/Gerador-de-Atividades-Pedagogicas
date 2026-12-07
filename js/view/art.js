'use strict';
/* VIEW: ilustrações vetoriais para colorir */
/* ---------- ilustrações para colorir (viewBox 600 x 720) ---------- */
const P=(cx,cy,r,a)=>[(cx+r*Math.sin(a*Math.PI/180)).toFixed(1),(cy-r*Math.cos(a*Math.PI/180)).toFixed(1)];
const path=(d,x)=>'<path d="'+d+'"'+(x?' '+x:'')+'/>';
const circ=(x,y,r,e)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+(e?' '+e:'')+'/>';
const ln=(x1,y1,x2,y2)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
const poly=(cx,cy,r,n,rot)=>'<polygon points="'+Array.from({length:n},(_,i)=>P(cx,cy,r,(rot||0)+i*360/n).join(',')).join(' ')+'"/>';
const star=(cx,cy,R,r,n,rot)=>'<polygon points="'+Array.from({length:n*2},(_,i)=>P(cx,cy,i%2?r:R,(rot||0)+i*180/n).join(',')).join(' ')+'"/>';
const mirror=s=>'<g transform="translate(600 0) scale(-1 1)">'+s+'</g>';
const cloud=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" stroke-width="'+(4/s).toFixed(1)+'" d="M0,0 a35,35 0 0 1 10,-68 a45,45 0 0 1 85,-12 a38,38 0 0 1 35,80 Z"/>';
const NOFILL='fill="none"',BLACK='fill="#111"';
const ART={
  mandala(d){
    const L={simples:3,medio:5,detalhado:7}[d],cx=300,cy=360,base=[6,8,10,12][Math.floor(rnd()*4)],step=(280-52)/L;
    let s=circ(cx,cy,288);
    for(let k=0;k<L;k++){
      const ro=280-k*step,ri=ro-step,rm=(ro+ri)/2,n=base*(rm>150?2:1),type=Math.floor(rnd()*4),off=k%2?180/n:0,w=(2*Math.PI*rm/n)*.75;
      for(let i=0;i<n;i++){
        const a=off+i*360/n;
        if(type===0||type===3){
          s+='<path transform="rotate('+a.toFixed(2)+' '+cx+' '+cy+')" d="M'+cx+','+(cy-ri).toFixed(1)+' Q'+(cx+w).toFixed(1)+','+(cy-rm).toFixed(1)+' '+cx+','+(cy-ro).toFixed(1)+' Q'+(cx-w).toFixed(1)+','+(cy-rm).toFixed(1)+' '+cx+','+(cy-ri).toFixed(1)+' Z"/>';
          if(type===3){const p=P(cx,cy,rm,a);s+=circ(p[0],p[1],(Math.min(step*.16,w*.2)).toFixed(1))}
        }else if(type===1){
          const p=P(cx,cy,rm,a);s+=circ(p[0],p[1],Math.max(4,Math.min(step/2-3,Math.PI*rm/n-2)).toFixed(1));
        }else{
          s+='<polygon points="'+P(cx,cy,ri,a-180/n)+' '+P(cx,cy,ro,a)+' '+P(cx,cy,ri,a+180/n)+'"/>';
        }
      }
      s+=circ(cx,cy,ri.toFixed(1));
    }
    for(let i=0;i<8;i++)s+='<path transform="rotate('+(i*45)+' '+cx+' '+cy+')" d="M'+cx+','+(cy-16)+' Q'+(cx+19)+','+(cy-33)+' '+cx+','+(cy-50)+' Q'+(cx-19)+','+(cy-33)+' '+cx+','+(cy-16)+' Z"/>';
    s+=circ(cx,cy,16);
    return d==='detalhado'?'<g stroke-width="3">'+s+'</g>':s;
  },
  formas(d){
    const g={simples:[2,3],medio:[3,4],detalhado:[4,5]}[d],c=g[0],r=g[1],w=580/c,hh=700/r;let s='';
    const draw=(cx,cy,R)=>{const k=Math.floor(rnd()*8);
      return k===0?circ(cx.toFixed(1),cy.toFixed(1),R.toFixed(1)):k===1?poly(cx,cy,R,4,45):k===2?poly(cx,cy,R,3,0):k===3?poly(cx,cy,R,4,0):k===4?poly(cx,cy,R,6,0):k===5?star(cx,cy,R,R*.45,5,0):k===6?poly(cx,cy,R,5,0):poly(cx,cy,R,8,22.5)};
    for(let y=0;y<r;y++)for(let x=0;x<c;x++){
      const cx=10+w*x+w/2,cy=10+hh*y+hh/2,R=Math.min(w,hh)/2-12;
      s+='<rect x="'+(10+w*x).toFixed(1)+'" y="'+(10+hh*y).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+hh.toFixed(1)+'"/>'+draw(cx,cy,R);
      if(d!=='simples')s+=draw(cx,cy,R*.36);
      if(d==='detalhado')s+=circ(cx.toFixed(1),cy.toFixed(1),(R*.12).toFixed(1));
    }
    return d==='detalhado'?'<g stroke-width="3">'+s+'</g>':s;
  },
  flor(){
    const leaf='M291,575 C235,535 165,545 140,610 C200,640 265,625 291,590 Z',vein='M291,582 C240,580 190,592 140,610';
    let s=path('M30,704 C150,690 450,690 570,704',NOFILL)+path('M289,380 C285,480 283,590 288,700 L312,700 C317,590 315,480 311,380 Z');
    s+=path(leaf)+path(vein,NOFILL)+mirror(path(leaf)+path(vein,NOFILL));
    for(let i=0;i<8;i++)s+='<ellipse cx="300" cy="140" rx="44" ry="96" transform="rotate('+(i*45)+' 300 250)"/>';
    s+=circ(300,250,64);
    for(let i=0;i<7;i++){const p=P(300,250,37,i*360/7);s+=circ(p[0],p[1],11)}
    return s+circ(300,250,12);
  },
  estrela(){
    const cx=300,cy=345;let s=star(cx,cy,275,112,5,0);
    for(let i=0;i<10;i++){const p=P(cx,cy,i%2?112:275,i*36);s+=ln(cx,cy,p[0],p[1])}
    s+=circ(cx,cy,66)+circ(276,332,8,BLACK)+circ(324,332,8,BLACK)+path('M268,360 Q300,392 332,360',NOFILL);
    [[75,95,34],[525,95,34],[70,640,40],[530,640,40],[300,662,26]].forEach(a=>{s+=star(a[0],a[1],a[2],a[2]*.42,5,0)});
    return s;
  },
  coracao(){
    const d='M300,640 C120,500 40,380 40,250 C40,150 110,90 190,90 C245,90 285,120 300,165 C315,120 355,90 410,90 C490,90 560,150 560,250 C560,380 480,500 300,640 Z';
    const hrt=(x,y,k)=>'<path transform="translate('+x+' '+y+') scale('+k+') translate(-300 -350)" stroke-width="'+(4/k).toFixed(1)+'" d="'+d+'"/>';
    return path(d)+hrt(300,350,.72)+hrt(300,350,.44)+hrt(300,350,.18)+hrt(85,625,.2)+hrt(515,625,.2)+hrt(50,55,.1)+hrt(550,55,.1)+hrt(58,505,.09)+hrt(542,505,.09);
  },
  sol(){
    const cx=300,cy=330;let s='';
    for(let i=0;i<12;i++){const a=i*30;s+='<polygon points="'+P(cx,cy,148,a-11)+' '+P(cx,cy,i%2?232:275,a)+' '+P(cx,cy,148,a+11)+'"/>'}
    s+=circ(cx,cy,132)+circ(255,312,10,BLACK)+circ(345,312,10,BLACK)+path('M240,362 Q300,420 360,362',NOFILL)+circ(222,352,15)+circ(378,352,15);
    return s+cloud(50,700,1.35)+cloud(385,705,1.25);
  },
  borboleta(){
    const up='M282,330 C240,180 120,100 50,150 C0,200 30,340 120,390 C180,420 250,400 282,380 Z',low='M282,395 C220,410 120,430 90,510 C70,590 130,650 200,630 C250,610 280,520 284,440 Z';
    const wing=path(up)+path(low)+circ(140,255,48)+circ(140,255,20)+circ(222,335,20)+circ(170,535,36)+circ(170,535,14)+path('M288,212 C275,160 245,130 220,118',NOFILL)+circ(214,114,9);
    let s=cloud(20,90,.7)+cloud(489,90,.7)+wing+mirror(wing);
    s+='<ellipse cx="300" cy="385" rx="20" ry="125"/>'+circ(300,238,30);
    [330,380,430,475].forEach(y=>{s+=path('M284,'+y+' H316',NOFILL)});
    return s+circ(290,232,4,BLACK)+circ(310,232,4,BLACK)+path('M290,248 Q300,256 310,248',NOFILL);
  },
  peixe(){
    let s=path('M20,704 Q160,684 300,704 T580,704',NOFILL);
    s+=path('M70,704 C50,640 100,610 75,545 C115,600 80,650 105,704 Z')+path('M500,704 C480,650 530,625 505,570 C545,620 510,660 535,704 Z');
    s+=path('M462,360 L575,255 C552,325 552,395 575,465 Z')+path('M215,245 C245,150 335,150 365,258 Z')+path('M250,480 C265,545 325,545 335,476 Z');
    s+='<ellipse cx="280" cy="360" rx="200" ry="130"/>';
    s+=path('M210,262 Q245,360 210,458',NOFILL)+circ(160,325,24)+circ(154,325,10,BLACK)+path('M90,392 Q112,408 130,388',NOFILL);
    [300,350,400].forEach((y,ri)=>{[255,305,355,405].forEach(x=>{s+=path('M'+(x+(ri===1?20:0))+','+(y-24)+' q26,24 0,48',NOFILL)})});
    return s+circ(62,255,13)+circ(40,205,9)+circ(78,160,17);
  },
  arvore(){
    let s=path('M20,704 H580',NOFILL)+path('M262,704 C276,610 276,520 258,440 L342,440 C324,520 324,610 338,704 Z');
    let d='';for(let i=0;i<=10;i++){const p=P(300,265,185,i*36+18);d+=i?'A68.6,68.6 0 0 1 '+p[0]+','+p[1]+' ':'M'+p[0]+','+p[1]+' '}
    s+=path(d+'Z');
    [[225,215],[365,195],[300,300],[395,315],[205,325],[300,150]].forEach(p=>{s+=circ(p[0],p[1],19)+path('M'+p[0]+','+(p[1]-19)+' q4,-10 12,-14',NOFILL)});
    s+=path('M40,80 q18,-24 36,0 q18,-24 36,0',NOFILL)+path('M470,60 q16,-22 32,0 q16,-22 32,0',NOFILL);
    [95,505].forEach(x=>{s+=ln(x,704,x,655);for(let i=0;i<5;i++){const p=P(x,640,15,i*72);s+=circ(p[0],p[1],9)}s+=circ(x,640,8)});
    return s;
  },
  casa(){
    let s=circ(92,100,44);
    for(let i=0;i<8;i++){const a=P(92,100,56,i*45),b=P(92,100,78,i*45);s+=ln(a[0],a[1],b[0],b[1])}
    s+=cloud(400,125,.95)+'<rect x="385" y="185" width="46" height="100"/><rect x="150" y="330" width="300" height="280"/><polygon points="115,332 300,165 485,332"/>';
    s+=circ(300,262,27)+ln(273,262,327,262)+ln(300,235,300,289)+'<rect x="265" y="465" width="70" height="145"/>'+circ(322,542,5);
    [180,350].forEach(x=>{s+='<rect x="'+x+'" y="385" width="70" height="70"/>'+ln(x+35,385,x+35,455)+ln(x,420,x+70,420)});
    s+=path('M20,610 H150 M450,610 H580',NOFILL)+path('M265,610 L235,704 L365,704 L335,610',NOFILL);
    return s+cloud(22,610,.9)+cloud(462,610,.9);
  },
  foguete(){
    const fin='M210,352 C150,405 124,465 120,535 L214,470 Z';
    let s=path(fin)+mirror(path(fin));
    s+=path('M258,508 C238,580 282,622 300,694 C318,622 362,580 342,508 Z')+path('M278,508 C270,560 292,590 300,634 C308,590 330,560 322,508 Z');
    s+='<polygon points="232,470 368,470 346,512 254,512"/>'+path('M300,58 C380,150 400,280 390,470 L210,470 C200,280 220,150 300,58 Z');
    s+=path('M237,170 Q300,192 363,170',NOFILL)+path('M211,432 H389',NOFILL)+circ(300,275,44)+circ(300,275,29);
    s+=circ(505,185,44)+'<ellipse cx="505" cy="185" rx="72" ry="15" fill="none" transform="rotate(-18 505 185)"/>';
    [[82,120,30],[520,400,26],[75,330,24],[505,610,30],[95,620,26],[455,70,18]].forEach(a=>{s+=star(a[0],a[1],a[2],a[2]*.42,5,0)});
    return s;
  }
};
