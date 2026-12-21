// PV108 · Entrelazar los dedos: ¿qué pulgar queda arriba?
// ~55 % pone el pulgar izquierdo arriba, ~44 % el derecho, ~1 % sin preferencia (Reiss 1999, citado en Wikipedia «Hand clasping»).
// Cambiar el orden (mover los dedos un puesto) se siente raro. Los gemelos idénticos no siempre coinciden (J. H. McDonald, «Myths of Human Genetics», Univ. de Delaware; Mental Floss).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['Entrelaza','dedos','pulgar','arriba?','mitad','izquierdo…','derecho.','cámbialo:','puesto.','rarísimo?','otra','persona.','cerebro','vida','forma.','gemelos','idénticos','siempre.','Pregúntale','suyo…','entrelazad'];
const HOOK={end:A(6)-.05,y:110,lines:[['¿QUÉ PULGAR',WHITE,120],['QUEDA ARRIBA?',YEL,130]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(39),.3,10],[A(69),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0',SK2='#8a5a3a',LC='#3ab0a0',RC='#e8892e',LN='#2f80ff',RN='#e2393b';
function room(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#cfe3f0"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#dcecf6"/>`).join('');
  return s+`<rect x="-200" y="1760" width="1480" height="500" fill="#6a7a8a" ${sw(8)}/>`}
// manos entrelazadas de frente. top: 'L' o 'R' (pulgar de arriba); shift: orden cambiado; sR: piel de la mano derecha; wob: temblor
function clasp(cx,cy,o={}){const sc=o.s||1,top=o.top||'L',sR=o.sR||SK,wob=o.wob||0;
  let g=`<g transform="translate(${cx},${cy}) scale(${sc}) rotate(${wob*Math.sin(T*25)*3})">`;
  g+=`<path d="M-560 760 L-330 820 L-80 120 L-250 40Z" fill="${LC}" ${sw(10)}/>`;
  g+=`<path d="M560 760 L330 820 L80 120 L250 40Z" fill="${RC}" ${sw(10)}/>`;
  g+=`<path d="M-250 -40 Q-260 160 -60 190 L0 190 L0 -60Z" fill="${SK}" ${sw(10)}/>`;
  g+=`<path d="M250 -40 Q260 160 60 190 L0 190 L0 -60Z" fill="${sR}" ${sw(10)}/>`;
  // 8 dedos alternos: con el izquierdo arriba, el primer dedo (desde fuera izq.) es de la mano izquierda
  const first=(top==='L')!==(!!o.shift)?0:1;
  for(let i=0;i<8;i++){const x=-196+i*56,isL=((i+first)%2===0);const w=wob?Math.sin(T*30+i)*4:0;
    g+=`<g transform="translate(${x},0) rotate(${w},0,-40)"><rect x="-26" y="-230" width="52" height="230" rx="26" fill="${isL?SK:sR}" ${sw(8)}/><rect x="-16" y="-220" width="32" height="40" rx="14" fill="${isL?LN:RN}" ${sw(4)}/></g>`;}
  g+=`<path d="M-200 -10 q200 40 400 0" fill="none" stroke="#c98a6a" stroke-width="7" stroke-linecap="round"/>`;
  // pulgares
  const th=(isL)=>{const r=isL?24:-24,x=isL?-44:44;return `<g transform="translate(${x},150) rotate(${r})"><rect x="-34" y="-190" width="68" height="200" rx="34" fill="${isL?SK:sR}" ${sw(9)}/><rect x="-22" y="-180" width="44" height="50" rx="18" fill="${isL?LN:RN}" ${sw(4)}/></g>`};
  g+=top==='L'?th(false)+th(true):th(true)+th(false);
  if(o.hl){const x=top==='L'?-10:10;g+=`<circle cx="${x}" cy="20" r="${95+8*Math.sin(T*8)}" fill="none" stroke="${YEL}" stroke-width="12"/>`}
  return g+'</g>'}
function bar(x,y,w,h,p,col,lab,val){return `<rect x="${x}" y="${y-h*p}" width="${w}" height="${h*p}" fill="${col}" ${sw(8)}/>`+txt(x+w/2,y+90,lab,70,'#fff','Anton',10)+(p>0?txt(x+w/2,y-h*p-30,Math.round(val*p)+' %',90,YEL,'Anton',14):'')}
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3a7bd5',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:SK,hair:'#d8a040',hs:'long',fem:true,coat:LC,cs:'sweater',pants:'#2a2a3a'},o));
const TW1=o=>person(Object.assign({skin:'#e0b090',hair:'#6a3a1a',hs:'short',coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>room()+clasp(540,1250,{s:1.2,top:'L',hl:true})+arrow([200,1700],[380,1450],cl((lt-.3)/.5),RED,24)+exclaim(860,860,(lt-.6)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.1,540,1250],[A(6)-.2,1.0,540,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.12,540,1320],[A(11)-A(6),1.22,540,1340]],draw:(lt)=>{const tp=Math.floor(lt*2.2)%2?'R':'L';
   return room()+clasp(540,1250,{s:1.2,top:tp,hl:true})+txt(540,1660,tp==='L'?'¿IZQUIERDO…':'…O DERECHO?',90,YEL,'Anton',16)}},
 {at:A(11)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(27)-A(11),1.05,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2);
   const p1=eo(cl((lt-.5)/.8)),p2=eo(cl((lt-(A(25)-A(11)))/.8));
   s+=bar(220,1520,260,420,p1,LN,'IZQUIERDO',55)+bar(600,1520,260,420,p2,RN,'DERECHO',44);
   s+=`<g transform="translate(540,690) scale(.28)">${clasp(0,0,{top:lt<A(22)-A(11)?'L':'R'})}</g>`;
   return s+sticker(540,1720,lt<A(22)-A(11)?'ALGO MÁS DE LA MITAD':'EL RESTO',90,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(27)-.1,tr:'flash',cam:[[0,1.0,540,1250],[A(35)-A(27),1.1,540,1250]],draw:(lt)=>{const sh=lt>A(31)-A(27);
   let s=room()+clasp(540,1300,{s:1.15,top:'L',shift:sh,hl:sh});
   if(sh)s+=arrow([240,860],[840,860],cl((lt-(A(31)-A(27)))/.5),RED,20);
   return s+sticker(540,1720,sh?'1 PUESTO':'¡CÁMBIALO!',110,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(35)-.1,tr:'zoom',cam:[[0,1.0,540,1300],[A(40)-A(35),1.08,540,1300]],draw:(lt)=>{let s=room();
   s+=F1({x:540,y:1900,s:1.15,shock:1,sweat:1,arms:[80,100],elbows:[40,-40],look:0});
   return s+UST(540,800,'¡RARÍSIMO!',cl((lt-(A(39)-A(35)))/.3),RED,130,-6)}},
 {at:A(40)-.1,tr:'slide',cam:[[0,1.0,540,1250],[A(48)-A(40),1.08,540,1250]],draw:(lt)=>{let s=room()+clasp(540,1300,{s:1.15,top:'R',sR:SK2,wob:1});
   return s+exclaim(860,860,(lt-.3)/.3,'?')+sticker(540,1720,'¿DE QUIÉN SON?',100,YEL,OUT,-3,(lt-(A(43)-A(40)))/.3)}},
 {at:A(48)-.1,tr:'iris',cam:[[0,1.0,540,1150],[A(63)-A(48),1.08,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);
   const late=lt>A(55)-A(48)-.1;
   s+=`<g transform="translate(540,1150) scale(.9)">${clasp(0,0,{top:'L',hl:true})}</g>`;
   if(late)s+=calendarPages(860,820,5,RED)+clockFace(220,820,90,(T*40)%12,(T*480)%60);
   return s+sticker(540,1720,late?'TODA LA VIDA IGUAL':'LA MISMA POSTURA',92,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(63)-.1,tr:'zoom',cam:[[0,1.0,540,1250],[A(71)-A(63),1.06,540,1250]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,700,.2);
   s+=TW1({x:300,y:1850,s:.8,smile:.6,arms:[80,100],elbows:[40,-40],look:.4})+TW1({x:780,y:1850,s:.8,smile:.6,arms:[80,100],elbows:[40,-40],look:-.4,flip:true});
   s+=`<g transform="translate(300,980) scale(.32)">${clasp(0,0,{top:'L',hl:true})}</g><g transform="translate(780,980) scale(.32)">${clasp(0,0,{top:'R',hl:true})}</g>`;
   s+=txt(540,1000,'VS',120,RED,'Anton',16);
   return s+sticker(540,1720,'GEMELOS IDÉNTICOS',96,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(71)-.1,tr:'zoom',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F2({x:690,y:1820,s:.55,smile:1,arms:[80,100],elbows:[40,-40],look:.5})+F1({x:930,y:1820,s:.55,shock:.5,arms:[80,100],elbows:[40,-40],look:-.5,flip:true});
   return s+sticker(540,800,'¿CUÁL ES EL SUYO?',100,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(81)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.1,540,1250]],draw:(lt)=>HOOKSC(lt+.6)},
];
