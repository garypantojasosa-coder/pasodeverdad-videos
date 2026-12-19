// PV102 · El agujero en la mano (rivalidad binocular / fusión de las imágenes de los dos ojos).
// Tubo de papel en un ojo, la otra mano abierta pegada al tubo a mitad de camino, los dos ojos abiertos mirando al fondo:
// un ojo ve el círculo del fondo y el otro la palma; el cerebro funde las dos imágenes y aparece un «agujero» en la mano.
// Suele salir mejor mirando por el tubo con el ojo dominante.
// Fuentes: Scientific American / Science Buddies («Can You See a Hole in Your Hand?»), American Academy of Ophthalmology («Hole in Your Hand»), National Eye Institute («Cool eye tricks»).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['agujero','mano…','papel.','catalejo','derecho.','abiertos.','izquierda','tubo,','mitad','fondo…','ves?','palma.','distinta:','agujero…','mano.','cerebro,','junta','imágenes','pega','cambia','ojo.','Mándaselo','grupo…','antes'];
const HOOK={end:A(8)-.05,y:110,lines:[['UN AGUJERO EN',WHITE,112],['TU MANO',YEL,130]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(46),.3,10]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}

const SK='#f1c4a0';
// fondo muy reconocible (pared con lunares y un cuadro) para que se vea «a través» del agujero
function wall(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#3a8fd0"/>`;
  for(let i=0;i<9;i++)for(let j=0;j<14;j++)s+=`<circle cx="${-100+i*160+(j%2)*80}" cy="${-100+j*170}" r="26" fill="#ffd23f"/>`;
  s+=`<rect x="290" y="1020" width="500" height="380" fill="#fff6e0" ${sw(10)}/><path d="M330 1360 L470 1180 L560 1280 L640 1200 L750 1360Z" fill="#2a9a4a" ${sw(6)}/><circle cx="680" cy="1110" r="40" fill="${RED}" ${sw(6)}/>`;
  return s+`<rect x="-200" y="1800" width="1480" height="500" fill="#8a5a34" ${sw(8)}/>`}
// palma abierta de frente (primera persona); hole 0..1 = radio del agujero que deja ver la pared
function palm(cx,cy,s,hole,id){const r=95*hole;let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  g+=`<path d="M-150 260 L-170 700 L170 700 L150 260Z" fill="#e8892e" ${sw(10)}/>`;
  const fing=[[-170,-120,-40,190],[-85,-260,-8,230],[0,-290,0,250],[85,-260,8,230],[175,-40,48,150]];
  for(const [x,y,rot,h] of fing)g+=`<rect x="${x-40}" y="${y-h+100}" width="80" height="${h+60}" rx="40" fill="${SK}" ${sw(9)} transform="rotate(${rot},${x},${y+100})"/>`;
  g+=`<rect x="-200" y="-110" width="400" height="390" rx="120" fill="${SK}" ${sw(10)}/>`;
  g+=`<path d="M-140 30 q120 -40 260 10 M-150 120 q130 -20 240 40 M-40 240 q-20 -120 40 -250" fill="none" stroke="#c98a6a" stroke-width="7" stroke-linecap="round"/>`;
  g+='</g>';
  if(r>1){g+=`<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy+60*s}" r="${r*s}"/></clipPath></defs><g clip-path="url(#${id})">${wall()}</g><circle cx="${cx}" cy="${cy+60*s}" r="${r*s}" fill="none" stroke="${OUT}" stroke-width="6" opacity=".5"/>`;}
  return g}
function tube(x,y,len,ang,s=1){return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><rect x="0" y="-55" width="${len}" height="110" fill="#fbfbf4" ${sw(9)}/><ellipse cx="${len}" cy="0" rx="26" ry="55" fill="#d8d8cc" ${sw(8)}/><path d="M${len*.2} -55 L${len*.35} 55 M${len*.55} -55 L${len*.7} 55" stroke="#c9c9bc" stroke-width="6"/></g>`}
function sheet(x,y,roll){const w=lerp(420,110,roll);return `<g transform="translate(${x},${y})"><rect x="${-w/2}" y="-300" width="${w}" height="600" rx="${lerp(4,50,roll)}" fill="#fbfbf4" ${sw(9)}/>${roll<.6?[0,1,2,3,4,5].map(i=>`<path d="M${-w/2+40} ${-220+i*80} H${w/2-40}" stroke="#bcd" stroke-width="6" opacity="${1-roll*1.6}"/>`).join(''):`<ellipse cx="0" cy="-300" rx="${w/2}" ry="26" fill="#d8d8cc" ${sw(7)}/>`}</g>`}
function eyeTop(x,y,look=0){return `<g transform="translate(${x},${y})"><circle r="70" fill="#fff" ${sw(8)}/><circle cx="${look*20}" cy="-34" r="26" fill="#3a7bd5" ${sw(5)}/><circle cx="${look*20}" cy="-40" r="12" fill="${OUT}"/></g>`}
function brain(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -120 -100 -170 Q0 -240 110 -170 Q240 -130 210 30 Q230 140 100 150 Q0 200 -100 150 Q-230 150 -200 40Z" fill="#ff9ab0" ${sw(10)}/><path d="M0 -200 Q-20 -40 0 160 M-140 -80 q40 30 80 0 M60 -110 q40 40 100 10 M-150 60 q50 -30 100 10 M50 60 q50 30 110 -10" fill="none" stroke="#c9587a" stroke-width="10" stroke-linecap="round"/></g>`}
// cara de frente con el tubo en el ojo derecho (a la izquierda de la imagen) y la mano izquierda pegada
function faceTube(handP){let s=`<g transform="translate(540,1150)"><rect x="-120" y="230" width="240" height="420" rx="60" fill="#e8892e" ${sw(10)}/><circle r="250" fill="${SK}" ${sw(10)}/><path d="M-250 -40 Q-260 -280 0 -290 Q260 -280 250 -40 Q200 -200 0 -210 Q-200 -200 -250 -40Z" fill="#6a3a1a" ${sw(9)}/>`;
  s+=`<circle cx="90" cy="-20" r="34" fill="#fff" ${sw(6)}/><circle cx="90" cy="-20" r="14" fill="${OUT}"/><path d="M-60 120 q60 40 120 0" fill="none" ${sw(9)}/></g>`;
  s+=`<g transform="translate(450,1130)"><path d="M-75 -10 L-120 330 L120 330 L75 -10Z" fill="#fbfbf4" ${sw(9)}/><ellipse cx="0" cy="330" rx="120" ry="50" fill="#d8d8cc" ${sw(8)}/><ellipse cx="0" cy="330" rx="95" ry="36" fill="#3a8fd0" ${sw(5)}/><path d="M-95 120 L95 160 M-105 230 L105 260" stroke="#c9c9bc" stroke-width="6"/></g>`;
  if(handP>0){const hx=lerp(980,700,eo(handP)),hy=lerp(1600,1420,eo(handP));s+=`<g transform="translate(${hx},${hy}) rotate(-15) scale(.55)"><rect x="-200" y="-110" width="400" height="390" rx="120" fill="${SK}" ${sw(14)}/>`+[-150,-75,0,75].map((x,i)=>`<rect x="${x-35}" y="-330" width="70" height="260" rx="35" fill="${SK}" ${sw(12)}/>`).join('')+`<path d="M-150 280 L-170 640 L170 640 L150 280Z" fill="#3ab0a0" ${sw(12)}/></g>`}
  return s}
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:SK,hair:'#d8a040',hs:'long',fem:true,coat:'#3ab0a0',cs:'sweater',pants:'#2a3550'},o));
const HOOKSC=(lt)=>wall()+tube(1000,1230,520,180+12,1)+palm(540,1180,1.25,1+.05*Math.sin(T*4),'hk')+exclaim(860,860,(lt-.5)/.3,'!');

const SCENES=[
 {at:0,cam:[[0,1.15,540,1250],[A(8)-.2,1.0,540,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(8)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.08,540,1150]],draw:(lt)=>{const r=eo(cl((lt-(A(14)-A(8)))/.9));
   return sky('g_day')+sheet(540,1200,r)+sticker(540,1720,r<.5?'UNA HOJA DE PAPEL':'ENRÓLLALA',100,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(19)-.1,tr:'flash',cam:[[0,1.0,540,1150],[4,1.05,540,1150]],draw:(lt)=>{
   const two=lt>A(24)-A(19)-.1;return wall()+faceTube(0)+sticker(540,1740,two?'LOS 2 OJOS ABIERTOS':'OJO DERECHO',96,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(28)-.1,tr:'slide',cam:[[0,1.0,540,1150],[4.4,1.08,620,1250]],draw:(lt)=>{const h=cl((lt-.3)/.8);
   const st=lt<A(34)-A(28)-.1?'MANO IZQUIERDA ABIERTA':lt<A(37)-A(28)-.1?'PEGADA AL TUBO':'A MITAD DE CAMINO';
   return wall()+faceTube(h)+sticker(540,1740,st,84,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(41)-.1,tr:'zoom',cam:[[0,1.3,540,1250],[3,1.12,540,1250]],draw:(lt)=>{const p=cl((lt-(A(46)-A(41)))/.5);
   return wall()+tube(1000,1230,520,192,1)+palm(540,1180,1.25,p,'h2')+(p>0?UST(540,820,'¡UN AGUJERO!',p,RED,110,-6):sticker(540,1720,lt<A(44)-A(41)?'MIRA AL FONDO…':'¿LO VES?',110,YEL,OUT,3,lt/.3))}},
 {at:A(53)-.1,tr:'iris',cam:[[0,1.0,540,1150],[4.6,1.06,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2);
   const pL=cl((lt-(A(59)-A(53)))/.4),pR=cl((lt-(A(62)-A(53)))/.4);
   s+=`<g transform="translate(270,1060) scale(.48)"><rect x="-260" y="-260" width="520" height="520" rx="30" fill="#0e1430" ${sw(14)}/><g opacity="${pL}"><circle r="200" fill="#3a8fd0" ${sw(10)}/><circle cx="-60" cy="-40" r="30" fill="#ffd23f"/><circle cx="70" cy="60" r="30" fill="#ffd23f"/></g></g>`;
   s+=`<g opacity="${pR}">`+`<rect x="590" y="930" width="260" height="260" rx="16" fill="#3a8fd0" ${sw(7)}/>`+palm(720,1060,.45,0,'n')+`</g>`;
   s+=eyeTop(320,1480,.4)+eyeTop(760,1480,-.4);
   s+=sticker(280,800,'EL AGUJERO',66,RED,'#fff',-6,pL)+sticker(800,800,'TU MANO',66,'#3aa0ff','#fff',6,pR);
   return s+sticker(540,1720,'CADA OJO, UNA COSA',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:A(66)-.1,tr:'flash',cam:[[0,1.0,540,1150],[4.4,1.06,540,1150]],draw:(lt)=>{const m=eo(cl((lt-(A(71)-A(66)))/1.0));const f=cl((lt-(A(77)-A(66)))/.4);
   let s=sky('g_lab')+lampCone(540,120,600,.2)+brain(540,1500,1.0);
   s+=`<g opacity="${1-f}"><g transform="translate(${lerp(270,540,m)},1000) scale(.48)"><rect x="-260" y="-260" width="520" height="520" rx="30" fill="#0e1430" ${sw(14)}/><circle r="200" fill="#3a8fd0" ${sw(10)}/></g><g opacity="${1-m*.5}"><rect x="${lerp(590,410,m)}" y="870" width="260" height="260" rx="16" fill="#3a8fd0" ${sw(7)}/>${palm(lerp(720,540,m),1000,.45,0,'n2')}</g></g>`;
   if(f>0)s+=`<g opacity="${f}"><rect x="330" y="760" width="420" height="440" rx="20" fill="#3a8fd0" ${sw(8)}/>${palm(540,950,.62,1,'n3')}</g>`;
   return s+sticker(540,1720,f>0?'¡TE PEGA EL AGUJERO!':'JUNTA LAS DOS IMÁGENES',84,YEL,OUT,3,(lt-.2)/.3)}},
 {at:A(84)-.1,tr:'slide',cam:[[0,1.0,540,1150],[2.4,1.05,540,1150]],draw:(lt)=>{let s=wall()+faceTube(1);
   s+=arrow([300,820],[780,820],cl((lt-.3)/.6),RED,24);
   return s+sticker(540,1740,'¿NADA? CAMBIA DE OJO',90,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(91)-.1,tr:'zoom',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F1({x:620,y:1820,s:.5,smile:1,arms:[150,150],elbows:[-70,-70],look:-.5})+F2({x:800,y:1820,s:.5,smile:1,arms:[150,150],elbows:[-70,-70],look:-.5})+F3({x:975,y:1820,s:.5,smile:1,arms:[150,150],elbows:[-70,-70],look:-.5});
   return s+sticker(540,800,'A TU GRUPO',110,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(95)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.12,540,1250]],draw:(lt)=>HOOKSC(lt+.6)+sticker(540,1720,'¿QUIÉN LO VE ANTES?',90,YEL,OUT,-3,(lt-.3)/.3)},
];
