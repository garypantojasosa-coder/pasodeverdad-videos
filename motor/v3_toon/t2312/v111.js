// PV111 · El dedo de corcho (ilusión del entumecimiento).
// Dieguez, Mercier, Newby y Blanke (2009), «Feeling numbness for someone else's finger», Current Biology 19(24): R1108–R1109 (EPFL, Lausana, Suiza).
// Te frotas a la vez tu índice y el índice de otra persona con el pulgar y el índice de la otra mano: notas su dedo «dormido».
// Se siente más cuando lo hace uno mismo y a la vez (síncrono). Explicación divulgativa: tocas dos dedos pero solo recibes sensación de uno.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['índice','persona…','frota','vez,','pulgar','notas?','corcho,','dormido.','nada:','dos','dedos,','uno','cerebro','Suiza','ilusión','entumecimiento.','Hazlo','lado','corcho…'];
const HOOK={end:A(9)-.05,y:110,lines:[['SU DEDO SE VUELVE',WHITE,108],['DE CORCHO',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(33),.3,10]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0',SK2='#8a5a3a';
function table(){return `<rect x="-200" y="-200" width="1480" height="2320" fill="#b87a4a"/>`+[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M-200 ${i*260-100} q740 ${60*Math.sin(i)} 1480 0" stroke="#a86a3a" stroke-width="14" fill="none"/>`).join('')}
// dos índices juntos (el mío a la izquierda, el de la otra persona a la derecha) y mi otra mano en pinza que frota arriba y abajo
// o.cork 0..1 textura de corcho en el dedo ajeno; o.rub: frotar; o.lab: etiquetas; o.sig: señales
function fingers(cx,cy,s,o={}){const ph=o.rub===false?0:Math.sin(T*9)*70;const ck=o.cork||0;
  let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  // brazos/manos de abajo
  g+=`<path d="M-330 900 L-250 330 Q-200 230 -80 240 L-40 420 L-150 900Z" fill="#3a7bd5" ${sw(10)}/><path d="M330 900 L250 330 Q200 230 80 240 L40 420 L150 900Z" fill="#8a4ab8" ${sw(10)}/>`;
  g+=`<rect x="-190" y="150" width="190" height="220" rx="70" fill="${SK}" ${sw(10)}/><rect x="0" y="150" width="190" height="220" rx="70" fill="${SK2}" ${sw(10)}/>`;
  // índices
  g+=`<rect x="-90" y="-420" width="88" height="600" rx="44" fill="${SK}" ${sw(10)}/><rect x="-74" y="-404" width="56" height="70" rx="22" fill="#f8dcc8" ${sw(5)}/>`;
  g+=`<g><rect x="2" y="-420" width="88" height="600" rx="44" fill="${SK2}" ${sw(10)}/>`;
  if(ck>0)g+=`<g opacity="${ck}"><rect x="2" y="-420" width="88" height="600" rx="44" fill="#c8995a" ${sw(10)}/>`+[...Array(22)].map((_,i)=>`<circle cx="${14+rnd(i)*64}" cy="${-400+rnd(i+40)*560}" r="${4+rnd(i+90)*6}" fill="#8a5a2a"/>`).join('')+`</g>`;
  g+=`<rect x="18" y="-404" width="56" height="70" rx="22" fill="${ck>.5?'#e0b880':'#c89a7a'}" ${sw(5)}/></g>`;
  // pinza: palma a la izquierda, pulgar por delante del dedo izquierdo y índice por delante del derecho
  const y=-150+ph;
  g+=`<g transform="translate(0,${y})"><path d="M-560 160 L-380 40 L-300 120 L-470 280Z" fill="#e8443a" ${sw(10)}/><ellipse cx="-330" cy="40" rx="120" ry="100" fill="${SK}" ${sw(10)}/>`;
  g+=`<rect x="-330" y="-70" width="330" height="62" rx="31" fill="${SK}" ${sw(9)}/><rect x="-330" y="40" width="440" height="58" rx="29" fill="${SK}" ${sw(9)}/><rect x="60" y="46" width="46" height="46" rx="18" fill="#f8dcc8" ${sw(4)}/></g>`;
  if(o.lab){g+=txt(-150,y-120,'PULGAR',58,YEL,'Anton',12)+txt(-120,y+190,'ÍNDICE',58,YEL,'Anton',12)}
  if(o.arrows){g+=`<path d="M200 ${-260} v220 M170 -230 l30 -40 l30 40 M170 -70 l30 40 l30 -40" fill="none" stroke="${YEL}" stroke-width="16" stroke-linecap="round"/>`}
  if(o.zz){for(let i=0;i<3;i++){const k=((T*.8+i/3)%1);g+=`<text x="${180+k*140}" y="${-300-k*200}" font-family="Anton" font-size="${70+k*50}" fill="#fff" opacity="${1-k}" stroke="${OUT}" stroke-width="8" paint-order="stroke">Z</text>`}}
  return g+'</g>'}
function brain(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -120 -100 -170 Q0 -240 110 -170 Q240 -130 210 30 Q230 140 100 150 Q0 200 -100 150 Q-230 150 -200 40Z" fill="#ff9ab0" ${sw(10)}/><path d="M0 -200 Q-20 -40 0 160 M-140 -80 q40 30 80 0 M60 -110 q40 40 100 10 M-150 60 q50 -30 100 10 M50 60 q50 30 110 -10" fill="none" stroke="#c9587a" stroke-width="10" stroke-linecap="round"/></g>`}
function swiss(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-110" width="220" height="220" fill="#e2393b" ${sw(9)}/><path d="M-22 -70 h44 v48 h48 v44 h-48 v48 h-44 v-48 h-48 v-44 h48Z" fill="#fff"/></g>`}
function wave(x1,y1,x2,y2,p,col){const n=5;let s='';for(let i=0;i<n;i++){const k=((T*1.5+i/n)%1);s+=`<circle cx="${lerp(x1,x2,k)}" cy="${lerp(y1,y2,k)}" r="16" fill="${col}" ${sw(5)} opacity="${p}"/>`}return s}
const F1=o=>person(Object.assign({skin:SK,hair:'#3a2a1a',hs:'short',coat:'#3a7bd5',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:SK2,hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>table()+fingers(540,1280,1.0,{cork:.55+.45*Math.sin(T*3),zz:true})+exclaim(860,820,(lt-.5)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.12,540,1150],[A(9)-.2,1.0,540,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(9)-.08,tr:'zoom',cam:[[0,1.25,540,1180],[A(17)-A(9),1.32,540,1150]],draw:(lt)=>table()+fingers(540,1280,1.0,{arrows:true})+sticker(540,1720,'LOS DOS A LA VEZ',100,YEL,OUT,-3,(lt-.2)/.3)},
 {at:A(17)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(27)-A(17),1.08,500,1180]],draw:(lt)=>table()+fingers(540,1280,1.0,{lab:true})+sticker(540,1720,'CON TU OTRA MANO',100,YEL,OUT,3,(lt-.2)/.3)},
 {at:A(27)-.1,tr:'flash',cam:[[0,1.3,600,1050],[A(36)-A(27),1.18,580,1100]],draw:(lt)=>{const c=eo(cl((lt-(A(31)-A(27)))/.6));
   return table()+fingers(540,1280,1.0,{cork:c,zz:c>.5})+UST(560,1540,'¡DE CORCHO!',cl((lt-(A(33)-A(27)))/.3),RED,120,-6)}},
 {at:A(36)-.1,tr:'zoom',cam:[[0,1.0,540,1250],[A(40)-A(36),1.06,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1150,'#fff',.15,16,T*.3);
   s+=F2({x:540,y:1820,s:1.0,smile:1,arms:[150,12],elbows:[-60,5],look:0});
   return s+sticker(540,820,'NO LE PASA NADA',100,'#3ad66b',OUT,-3,(lt-.2)/.3)}},
 {at:A(40)-.1,tr:'slide',cam:[[0,1.0,540,1250],[A(54)-A(40),1.06,540,1250]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,640,.2);
   const p2=lt>A(44)-A(40)-.1;
   s+=fingers(540,1450,.75,{rub:true});
   s+=brain(540,960,.5);
   if(p2){s+=wave(470,1150,520,1030,1,YEL)+txt(820,1080,'?',150,'#9aa6bd','Anton',14)}
   return s+sticker(540,1740,p2?'SOLO 1 TE AVISA':'TOCAS 2 DEDOS',100,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(54)-.1,tr:'iris',cam:[[0,1.05,540,1150],[A(63)-A(54),1.12,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,4);
   s+=brain(540,1150,1.3);
   for(let i=0;i<3;i++){const k=((T*.7+i/3)%1);s+=`<text x="${780+k*120}" y="${1080-k*220}" font-family="Anton" font-size="${90+k*60}" fill="#fff" opacity="${1-k}" stroke="${OUT}" stroke-width="8" paint-order="stroke">Z</text>`}
   return s+sticker(540,1720,'«ESTÁ DORMIDO»',110,YEL,OUT,-3,(lt-(A(61)-A(54)))/.3)}},
 {at:A(63)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(73)-A(63),1.06,540,1200]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,640,.2)+swiss(540,1000,1.2*back(cl(lt/.4)));
   s+=paper(540,1350,520,240,-2,[],'',RED,cl((lt-.3)/.3))+txt(540,1380,'2009',100,OUT,'Anton',0);
   return s+sticker(540,1600,'ILUSIÓN DEL',92,YEL,OUT,3,(lt-(A(69)-A(63)))/.3)+sticker(540,1730,'ENTUMECIMIENTO',92,YEL,OUT,-2,(lt-(A(71)-A(63)))/.3)}},
 {at:A(73)-.1,tr:'slide',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,smile:1,look:.5})+F2({x:920,y:1820,s:.55,shock:.6,look:-.5,flip:true});
   return s+sticker(540,800,'CON QUIEN TENGAS AL LADO',80,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(88)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.1,540,1180]],draw:(lt)=>HOOKSC(lt)},
];
