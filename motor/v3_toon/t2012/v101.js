// PV101 · Ilusión de las manos cruzadas («Japanese illusion» / hand-reversal illusion).
// Brazos estirados y cruzados, pulgares abajo, palmas juntas, dedos entrelazados y manos giradas hacia el pecho.
// Si alguien SEÑALA un dedo sin tocarlo, se suele mover el de la otra mano; si lo TOCA, se acierta mucho más.
// Fuentes: Hong, Xu, Kang y Tong (2012), «The hand-reversal illusion revisited», Frontiers in Integrative Neuroscience; BrainFacts.org («Point to Finger Illusion», 2021).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['equivocado.','brazos,','crúzalos','pulgares','palmas','entrelaza','gira','pecho.','señale','tocarlo…','muévelo.','otra','derecha','izquierda…','cerebro','ojos,','equivoca.','tocan','aciertas.','Mándaselo','alguien,','así.'];
const HOOK={end:A(11)-.05,y:110,lines:[['VAS A MOVER EL',WHITE,112],['DEDO EQUIVOCADO',YEL,112]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(47),.3,10],[A(75),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}

const SK='#f1c4a0',LC='#3ab0a0',RC='#e8892e',LN='#2f80ff',RN='#e2393b';
function room(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#f3d9a6"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#f7e2b8"/>`).join('');
  s+=`<rect x="700" y="330" width="240" height="300" fill="#7fb0d8" ${sw(8)}/><path d="M820 330 V630 M700 480 H940" ${sw(8)}/>`;
  return s+`<rect x="-200" y="1760" width="1480" height="500" fill="#8a5a34" ${sw(8)}/>`}
// nudo de manos visto de frente: brazos cruzados en X, 8 dedos entrelazados (uñas azules = mano izquierda, rojas = derecha)
// hl: dedo señalado (0..7), wig: dedo que se mueve, touch: el dedo del amigo toca
function knot(cx,cy,o={}){const rot=o.rot||0,sc=o.s||1;let g=`<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${sc})">`;
  // mangas: la izquierda (verde) sale abajo-izquierda y termina a la derecha; la derecha (naranja) al revés
  g+=`<path d="M-520 760 L-380 820 L120 60 L-10 -10Z" fill="${LC}" ${sw(10)}/>`;
  g+=`<path d="M520 760 L380 820 L-120 60 L10 -10Z" fill="${RC}" ${sw(10)}/>`;
  g+=`<rect x="-230" y="-60" width="460" height="190" rx="80" fill="${SK}" ${sw(10)}/>`;
  for(let i=0;i<8;i++){const x=-196+i*56,isL=(i%2===1);const w=(o.wig===i)?Math.sin(T*22)*14:0;const up=(o.wig===i)?-22-Math.abs(Math.sin(T*11))*18:0;
    g+=`<g transform="translate(${x},${up}) rotate(${w},0,-40)"><rect x="-26" y="-210" width="52" height="210" rx="26" fill="${SK}" ${sw(8)}/><rect x="-16" y="-200" width="32" height="40" rx="14" fill="${isL?LN:RN}" ${sw(4)}/></g>`;
    if(o.hl===i)g+=`<circle cx="${x}" cy="-150" r="${54+6*Math.sin(T*8)}" fill="none" stroke="${YEL}" stroke-width="12"/>`;}
  g+=`<path d="M-200 40 q200 50 400 0" fill="none" stroke="#c98a6a" stroke-width="7" stroke-linecap="round"/>`;
  if(o.point!=null){const x=-196+o.point*56,d=o.touch?-120:-215;
    g+=`<g transform="translate(${x+8},${d-260})"><rect x="-26" y="-40" width="52" height="230" rx="26" fill="#c98a5a" ${sw(8)}/><rect x="-80" y="-360" width="160" height="340" rx="60" fill="#c98a5a" ${sw(9)}/><path d="M-120 -700 L-60 -340 L80 -340 L130 -700Z" fill="#8a4ab8" ${sw(9)}/></g>`;}
  return g+'</g>'}
function armsX(p){// los dos brazos estirados que se cruzan (paso 1)
  const a=lerp(0,1,p);let s='';const lx=lerp(-300,300,a),rx=lerp(300,-300,a);
  s+=`<path d="M200 1900 L340 1900 L${540+lx+60} 1060 L${540+lx-60} 1060Z" fill="${LC}" ${sw(10)}/>`+`<rect x="${540+lx-70}" y="880" width="140" height="200" rx="60" fill="${SK}" ${sw(9)}/><rect x="${540+lx-62}" y="842" width="40" height="70" rx="18" fill="${SK}" ${sw(7)}/>`;
  s+=`<path d="M880 1900 L740 1900 L${540+rx-60} 1060 L${540+rx+60} 1060Z" fill="${RC}" ${sw(10)}/>`+`<rect x="${540+rx-70}" y="880" width="140" height="200" rx="60" fill="${SK}" ${sw(9)}/><rect x="${540+rx+22}" y="842" width="40" height="70" rx="18" fill="${SK}" ${sw(7)}/>`;
  return s}
function brain(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -120 -100 -170 Q0 -240 110 -170 Q240 -130 210 30 Q230 140 100 150 Q0 200 -100 150 Q-230 150 -200 40Z" fill="#ff9ab0" ${sw(10)}/><path d="M0 -200 Q-20 -40 0 160 M-140 -80 q40 30 80 0 M60 -110 q40 40 100 10 M-150 60 q50 -30 100 10 M50 60 q50 30 110 -10" fill="none" stroke="#c9587a" stroke-width="10" stroke-linecap="round"/></g>`}
function eyeBig(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160 0 Q0 -120 160 0 Q0 120 -160 0Z" fill="#fff" ${sw(9)}/><circle r="56" fill="#3a7bd5" ${sw(6)}/><circle r="24" fill="${OUT}"/><circle cx="-16" cy="-18" r="10" fill="#fff"/></g>`}
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#8a4ab8',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:SK,hair:'#6a3a1a',hs:'bun',fem:true,coat:LC,cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>room()+knot(540,1300,{s:1.15,point:5,hl:5,wig:4})+exclaim(860,980,(lt-.5)/.3,'?')+UST(250,1000,'¡ESE NO!',(lt-1.2)/.3,RED,90,-10);

const SCENES=[
 {at:0,cam:[[0,1.12,540,1250],[A(11)-.2,1.0,540,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(11)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.05,540,1250]],draw:(lt)=>{const p=eo(cl((lt-(A(14)-A(11)))/.8));
   let s=room()+armsX(p);
   return s+sticker(540,1720,p<1?'1 · ESTIRA Y CRUZA':'2 · PULGARES ABAJO',96,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(20)-.1,tr:'flash',cam:[[0,1.1,540,1250],[2.6,1.0,540,1250]],draw:(lt)=>{const ent=lt>A(24)-A(20)-.1;
   return room()+knot(540,1350,{s:1.1})+sticker(540,1720,ent?'3 · ENTRELAZA LOS DEDOS':'PALMAS JUNTAS',ent?84:100,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(27)-.1,tr:'slide',cam:[[0,1.0,540,1250],[3.4,1.08,540,1250]],draw:(lt)=>{const r=eo(cl((lt-.3)/1.6));
   let s=room()+knot(540,1300,{s:1.0,rot:r*180*0+Math.sin(r*Math.PI)*25});
   s+=arrow([200,1000],[200,1500],cl((lt-.2)/.8),RED,22)+arrow([880,1000],[880,1500],cl((lt-.4)/.8),RED,22);
   return s+sticker(540,1720,'4 · GIRA HACIA EL PECHO',84,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(37)-.1,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.12,540,1150]],draw:(lt)=>{const pp=eo(cl(lt/.8));
   return room()+knot(540,1350,{s:1.1,point:2,hl:pp>.9?2:null})+sticker(540,1720,lt<A(43)-A(37)-.1?'QUE TE SEÑALEN UN DEDO':'¡SIN TOCARLO!',84,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(45)-.1,tr:'flash',cam:[[0,1.15,540,1150],[3,1.05,540,1200]],draw:(lt)=>{const wr=lt>A(47)-A(45)-.1;
   let s=room()+knot(540,1350,{s:1.1,point:2,hl:2,wig:wr?3:2});
   return s+(wr?UST(540,1720,'¡EL DE LA OTRA MANO!',cl((lt-(A(47)-A(45)))/.3),RED,84,-6)+exclaim(870,930,(lt-(A(47)-A(45)))/.3,'!'):sticker(540,1720,'MUÉVELO',110,YEL,OUT,-3,(lt-.05)/.3))}},
 {at:A(55)-.1,tr:'iris',cam:[[0,1.0,540,1250],[4.2,1.06,540,1250]],draw:(lt)=>{const p=cl((lt-(A(62)-A(55)))/.5);
   let s=room()+knot(540,1350,{s:1.1,hl:p>0?5:null});
   s+=`<g opacity="${p}"><path d="M240 1500 Q420 1250 700 1200" fill="none" stroke="${LN}" stroke-width="16" stroke-dasharray="30 18"/></g>`;
   s+=sticker(800,1580,'LOS DE LA DERECHA',70,'#fff',OUT,6,(lt-.2)/.3);
   return s+sticker(540,1740,'= TU MANO IZQUIERDA',90,LN,'#fff',-3,p)}},
 {at:A(67)-.1,tr:'flash',cam:[[0,1.0,540,1150],[3.4,1.08,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2)+brain(540,1350,1.3)+eyeBig(540,900,1.2);
   const e=cl((lt-(A(75)-A(67)))/.3);
   s+=sticker(540,1720,'SE FÍA DE LOS OJOS',96,YEL,OUT,3,(lt-.2)/.3);
   return s+UST(540,1150,'ERROR',e,RED,140,-10)}},
 {at:A(78)-.1,tr:'slide',cam:[[0,1.0,540,1250],[2.6,1.1,540,1250]],draw:(lt)=>{const ok=lt>A(83)-A(78)-.1;
   let s=room()+knot(540,1350,{s:1.1,point:6,touch:true,hl:6,wig:ok?6:null});
   return s+(ok?UST(540,1720,'¡ACIERTAS!',cl((lt-(A(83)-A(78)))/.3),'#2a9a4a',120,-6):sticker(540,1720,'SI TE LO TOCAN…',96,YEL,OUT,3,(lt-.1)/.3))}},
 {at:A(84)-.1,tr:'zoom',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F1({x:720,y:1820,s:.6,smile:1,arms:[150,30],elbows:[-70,40],look:-.5})+F2({x:930,y:1820,s:.6,smile:1,arms:[150,150],elbows:[-70,-70],look:-.5});
   return s+sticker(540,800,'¡QUE TE SEÑALE UN DEDO!',84,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(92)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.12,540,1250]],draw:(lt)=>HOOKSC(lt+0.4)},
];
