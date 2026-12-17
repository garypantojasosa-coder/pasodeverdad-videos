// PV95 · El bolsillo pequeño de los vaqueros: bolsillo del reloj (watch pocket), ya en los primeros pantalones remachados de Levi's de 1873.
// Remaches de cobre: idea del sastre Jacob Davis (Reno) para reforzar los bolsillos que se rompían; patente con Levi Strauss, 20-05-1873.
// 1937: Levi's tapa los remaches de los bolsillos traseros porque rayaban sillas de montar, coches y muebles (en 1966 se cambian por pespuntes).
// Fuentes: levistrauss.com («Pockets full of history», 2017; «The 80-year cover-up», 2017), Britannica («Why do jeans have that tiny pocket?»), Smithsonian NMAH.
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const A=i=>WORDS[i].s;
const KEY=['diminuto','monedas.','derecho.','reloj','remachitos','metal?','rompían','sastre','cobre.','mejor.','taparon','rayaban','sillas','coches','muebles.','Mándaselo','ahí','sirve'];
const HOOK={end:A(11)-.05,y:110,lines:[['ESE BOLSILLO MINI…',WHITE,112],['NO ES PARA MONEDAS',YEL,112]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(42),.35,10],[A(60),.3,8],[A(73),.4,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const DEN='#3a64a8',DEN2='#2c4f88',STI='#f0b040',COP='#d07a3a';
const stitch=(d)=>`<path d="${d}" fill="none" stroke="${STI}" stroke-width="5" stroke-dasharray="14 9"/>`;
const rivet=(x,y,r=14,p=1)=>p>0?`<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="${r+6}" fill="${COP}" opacity=".35" filter="url(#soft)"/><circle r="${r}" fill="${COP}" ${sw(5)}/><circle cx="${-r*.3}" cy="${-r*.3}" r="${r*.35}" fill="#ffd2a0"/></g>`:'';
// vaqueros de frente. o: rivets(0..1), glow (bolsillito), torn, watch (0..1 entra el reloj), coins
function jeansFront(cx,cy,s,o={}){let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  g+=`<path d="M-330 -420 L330 -420 L360 700 L40 700 L0 80 L-40 700 L-360 700Z" fill="${DEN}" ${sw(10)}/>`;
  g+=`<rect x="-340" y="-470" width="680" height="80" rx="10" fill="${DEN2}" ${sw(9)}/>`+stitch('M-330 -400 H330')+stitch('M-330 -460 H330');
  [-250,-80,80,250].forEach(x=>{g+=`<rect x="${x-18}" y="-480" width="36" height="100" rx="6" fill="${DEN2}" ${sw(6)}/>`});
  g+=`<circle cx="0" cy="-430" r="26" fill="#c9a23a" ${sw(6)}/>`;
  g+=`<path d="M0 -390 L0 60" ${sw(6)}/>`+stitch('M60 -390 L60 0 Q50 60 0 70');
  // bolsillos delanteros (derecho del que lo lleva = izquierda de la pantalla)
  g+=`<path d="M-330 -390 Q-160 -380 -150 -200" fill="none" ${sw(8)}/>`+stitch('M-330 -370 Q-180 -360 -172 -200');
  g+=`<path d="M330 -390 Q160 -380 150 -200" fill="none" ${sw(8)}/>`+stitch('M330 -370 Q180 -360 172 -200');
  // bolsillito
  if(o.glow)g+=`<rect x="-310" y="-400" width="160" height="170" fill="${YEL}" opacity="${.35+.25*Math.sin(T*6)}" filter="url(#glow)"/>`;
  g+=`<path d="M-300 -385 L-180 -380 L-178 -250 L-298 -255Z" fill="${DEN}" ${sw(7)}/>`+stitch('M-290 -370 L-190 -366');
  if(o.watch){const u=eo(cl(o.watch));g+=`<g transform="translate(-240,${lerp(-900,-330,u)}) rotate(${(1-u)*Math.sin(T*5)*25})"><path d="M0 -60 Q60 -200 200 -150" fill="none" stroke="#e0b040" stroke-width="8" stroke-dasharray="10 6"/><circle cx="0" cy="0" r="70" fill="#e0b040" ${sw(8)}/><circle cx="0" cy="0" r="54" fill="#fffdf2" ${sw(5)}/><path d="M0 0 L0 -36 M0 0 L26 8" ${sw(6)}/><rect x="-12" y="-92" width="24" height="24" rx="6" fill="#e0b040" ${sw(5)}/></g>`;
    g+=`<path d="M-300 -385 L-180 -380 L-178 -310 L-298 -315Z" fill="${DEN}" ${sw(7)}/>`+stitch('M-290 -370 L-190 -366')}
  if(o.rivets!=null){g+=rivet(-330,-385,14,o.rivets)+rivet(-150,-200,14,cl(o.rivets-.15))+rivet(330,-385,14,cl(o.rivets-.3))+rivet(150,-200,14,cl(o.rivets-.45))+rivet(-300,-385,10,cl(o.rivets-.1))+rivet(-180,-380,10,cl(o.rivets-.2))}
  if(o.torn)g+=`<path d="M150 -200 L120 -120 L160 -80 L110 0 L150 40" fill="none" stroke="#fff" stroke-width="10" opacity="${o.torn}"/><path d="M150 -200 L200 -130 L170 -60 L220 10" fill="none" stroke="#dfe8ff" stroke-width="6" opacity="${o.torn}"/>`;
  return g+'</g>'}
function jeansBack(cx,cy,s,o={}){let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  g+=`<path d="M-330 -420 L330 -420 L360 700 L40 700 L0 120 L-40 700 L-360 700Z" fill="${DEN}" ${sw(10)}/><rect x="-340" y="-470" width="680" height="80" rx="10" fill="${DEN2}" ${sw(9)}/>`+stitch('M-330 -400 H330');
  g+=`<path d="M-330 -300 Q0 -230 330 -300" fill="none" ${sw(6)}/><rect x="-60" y="-470" width="120" height="70" fill="#c89a6a" ${sw(6)}/><text x="0" y="-424" text-anchor="middle" font-family="Anton" font-size="34" fill="${OUT}">501</text>`;
  [[-170],[170]].forEach(([x])=>{g+=`<path d="M${x-120} -230 L${x+120} -230 L${x+110} 20 L${x} 70 L${x-110} 20Z" fill="${DEN}" ${sw(8)}/>`+stitch(`M${x-100} -130 Q${x-50} -90 ${x} -130 Q${x+50} -90 ${x+100} -130`);
    const c=o.cover||0;g+=rivet(x-120,-230,14,1-c)+rivet(x+120,-230,14,1-c);
    if(c>0)g+=`<rect x="${x-140}" y="-250" width="40" height="40" rx="8" fill="${DEN}" opacity="${c}" ${sw(5)}/><rect x="${x+100}" y="-250" width="40" height="40" rx="8" fill="${DEN}" opacity="${c}" ${sw(5)}/>`});
  return g+'</g>'}
function coin(x,y,r,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot})"><circle r="${r}" fill="#e6c25a" ${sw(7)}/><circle r="${r*.72}" fill="none" stroke="#b8922a" stroke-width="6"/><text y="${r*.3}" text-anchor="middle" font-family="Anton" font-size="${r*.9}" fill="#9a7420">€</text></g>`}
function bigX(x,y,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${back(p)})"><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="${OUT}" stroke-width="56" stroke-linecap="round"/><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="${RED}" stroke-width="34" stroke-linecap="round"/></g>`}
function saddle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-220 0 Q-200 -120 -80 -90 Q0 -60 80 -90 Q190 -140 220 -40 Q180 60 0 60 Q-180 60 -220 0Z" fill="#9a5a2a" ${sw(9)}/><path d="M-60 -90 Q-70 -170 -20 -170 Q20 -170 10 -100" fill="#7a4520" ${sw(8)}/><path d="M-40 60 L-40 220 M40 60 L40 220" ${sw(8)}/><rect x="-70" y="210" width="60" height="30" rx="8" fill="#c9a23a" ${sw(6)}/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260 0 L-250 -80 L-150 -90 L-90 -170 L120 -170 L190 -90 L260 -70 L270 0Z" fill="#d8443a" ${sw(9)}/><path d="M-70 -155 L-120 -95 L20 -95 L20 -155Z M50 -155 L50 -95 L160 -95 L110 -155Z" fill="#bfe6ff" ${sw(6)}/><circle cx="-150" cy="0" r="56" fill="#2a2a2a" ${sw(8)}/><circle cx="160" cy="0" r="56" fill="#2a2a2a" ${sw(8)}/><circle cx="-150" cy="0" r="22" fill="#bbb"/><circle cx="160" cy="0" r="22" fill="#bbb"/></g>`}
function chair(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-360" width="240" height="40" rx="10" fill="#8a5a34" ${sw(8)}/><rect x="-110" y="-320" width="30" height="200" fill="#8a5a34" ${sw(7)}/><rect x="80" y="-320" width="30" height="200" fill="#8a5a34" ${sw(7)}/><rect x="-150" y="-130" width="300" height="50" rx="10" fill="#a8703f" ${sw(8)}/><rect x="-140" y="-80" width="30" height="200" fill="#8a5a34" ${sw(7)}/><rect x="110" y="-80" width="30" height="200" fill="#8a5a34" ${sw(7)}/></g>`}
const scratch=(x,y,p)=>p>0?`<g transform="translate(${x},${y})" opacity="${cl(p*2)}">${[0,1,2].map(i=>`<path d="M${-60+i*30} ${-40+i*10} l${120*cl(p)} ${50*cl(p)}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`).join('')}</g>`:'';
const MINER=o=>person(Object.assign({skin:'#e8b48c',hair:'#5a3a22',hs:'short',hat:'fedora',hatc:'#8a6a3a',coat:'#b84a3a',cs:'sweater',pants:DEN,beard:'#5a3a22'},o));
const TAILOR=o=>person(Object.assign({skin:'#f3cfb0',hair:'#2a2a2a',hs:'short',coat:'#5a4a7a',cs:'suit',tie:RED,pants:'#2a2a3a',glasses:true,must:'#2a2a2a'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:DEN},o));
const BG=()=>sky('g_night')+rays(540,1150,'#8ab4ff',.12,16,T*.25);
const HOOKJ=(lt)=>{let s=BG()+jeansFront(560,1500,1.45,{glow:1});
  [0,1,2].forEach(i=>{s+=coin(200+i*90+Math.sin(T*3+i)*10,900+Math.cos(T*2+i)*14+i*30,48,i*20)});
  return s+bigX(290,980,(lt-.4)/.3)};

const SCENES=[
 {at:0,cam:[[0,1.25,330,1050],[A(11)-.2,1.15,360,1050]],draw:(lt)=>HOOKJ(lt)},
 {at:A(11)-.08,tr:'zoom',cam:[[0,.95,540,1250],[3.2,1.05,480,1200]],draw:(lt)=>BG()+jeansFront(540,1400,1.1,{glow:1})+arrow([780,860],[300,1040],cl((lt-.3)/.6),YEL,24)+sticker(540,1720,'DELANTERO DERECHO',96,YEL,OUT,-3,(lt-(A(15)-A(11)))/.3)},
 {at:A(18)-.1,tr:'slide',cam:[[0,1.0,540,1250],[3,1.08,540,1250]],draw:(lt)=>{let s=sky('g_sand')+sun(820,700,110)+mountains(1300,'#b07a4a',false,4,.6);
   s+=floor(1560,'g_sand')+MINER({x:420,y:1850,s:.95,smile:1,arms:[15,30],elbows:[10,20]});
   s+=paper(790,1180,330,380,5,[.9,.7,.8,.6],"LEVI'S",RED,(lt-.2)/.3);
   return s+counterBox(540,1700,'1873','',cl((lt-(A(27)-A(18)))/.3),YEL)}},
 {at:A(28)-.1,tr:'flash',cam:[[0,1.2,360,1150],[2.4,1.3,330,1120]],draw:(lt)=>BG()+jeansFront(540,1500,1.3,{watch:cl((lt-.1)/1.0)})+sticker(540,1720,'¡RELOJ DE BOLSILLO!',96,YEL,OUT,-3,(lt-(A(32)-A(28)))/.3)},
 {at:A(35)-.1,tr:'zoom',cam:[[0,1.3,400,1100],[2,1.15,450,1150]],draw:(lt)=>BG()+jeansFront(540,1500,1.3,{rivets:cl(lt/.8)})+sticker(540,1720,'¿Y ESTO?',120,YEL,OUT,3,(lt-(A(37)-A(35)))/.3)},
 {at:A(40)-.1,tr:'slide',cam:[[0,1.0,540,1250],[3.2,1.08,600,1250]],draw:(lt)=>{let s=sky('g_sand')+floor(1600,'g_sand')+MINER({x:330,y:1860,s:.9,shock:cl((lt-(A(42)-A(40)))/.3)*.8,arms:[20,40],elbows:[10,30]});
   s+=jeansFront(760,1420,.62,{torn:cl((lt-(A(42)-A(40)))/.3)});
   [0,1,2].forEach(i=>{s+=`<g transform="translate(${700+i*60},${1220-i*40}) rotate(${-30+i*30})"><rect x="-10" y="-120" width="20" height="160" fill="#5a3a22" ${sw(5)}/><rect x="-50" y="-140" width="100" height="40" fill="#9aa0aa" ${sw(6)}/></g>`});
   return s+UST(760,900,'¡RAAAS!',(lt-(A(42)-A(40)))/.3,RED,110,-8)}},
 {at:A(49)-.1,tr:'iris',cam:[[0,1.05,540,1250],[3.6,1.0,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(380,250,500,.6)+floor(1650,'g_wood')+TAILOR({x:340,y:1880,s:.95,smile:1,talk:true,arms:[20,120],elbows:[10,60]});
   s+=`<g transform="translate(340,${880+Math.sin(T*4)*10})" opacity="${cl((lt-(A(54)-A(49)))/.3)}"><circle r="70" fill="#fff36b" ${sw(8)}/><rect x="-30" y="60" width="60" height="40" fill="#9aa0aa" ${sw(6)}/></g>`;
   s+=jeansFront(800,1500,.6,{rivets:cl((lt-(A(57)-A(49)))/.8)});
   return s+sticker(540,1740,'REMACHES DE COBRE',96,YEL,OUT,-3,(lt-(A(57)-A(49)))/.3)}},
 {at:A(60)-.1,tr:'flash',cam:[[0,1.1,540,1250],[1.6,1.0,540,1250]],draw:(lt)=>sky('g_dawn')+rays(540,1200,'#fff',.2,18,T*.4)+burst(540,1250,330,YEL,16,T)+txt(540,1290,'LO MEJOR',130,WHITE,'Anton',18)},
 {at:A(65)-.1,tr:'slide',cam:[[0,1.0,540,1300],[3,1.06,540,1250]],draw:(lt)=>BG()+jeansBack(540,1450,1.15,{cover:cl((lt-(A(67)-A(65)))/.6)})+counterBox(540,1960,'1937','',cl((lt-(A(66)-A(65)))/.3),YEL)+sticker(540,820,'REMACHES TAPADOS',96,YEL,OUT,-3,(lt-(A(68)-A(65)))/.3)},
 {at:A(72)-.1,tr:'zoom',cam:[[0,1.0,540,960],[4,1.05,540,1000]],draw:(lt)=>{let s=sky('g_day')+clouds(500,'#fff',.7)+floor(1380,'g_floor');
   s+=saddle(270,1150,.85)+scratch(270,1130,(lt-(A(75)-A(72)))/.4);
   if(lt>A(78)-A(72)-.1)s+=car(790,1200,.75)+scratch(790,1130,(lt-(A(79)-A(72)))/.4);
   if(lt>A(81)-A(72)-.1)s+=chair(540,1720,.75)+scratch(540,1580,(lt-(A(82)-A(72)))/.4);
   return s+sticker(540,860,'¡LO RAYABAN TODO!',92,YEL,OUT,-3,(lt-(A(73)-A(72)))/.3)}},
 {at:A(83)-.1,tr:'slide',cam:[[0,1,540,1000],[1.9,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F1({x:800,y:1830,s:.62,smile:1,arms:[20,120],elbows:[10,40],look:-.5})+coin(900,1520,36,T*90);
   return s+sticker(540,820,'AL DE LAS MONEDAS',90,YEL,OUT,3,(lt-.4)/.3)}},
 {at:A(90)-.08,tr:'zoom',cam:[[0,1.15,360,1050],[2.4,1.25,330,1050]],draw:(lt)=>HOOKJ(lt+1)+sticker(540,1720,'¿PARA QUÉ SIRVE?',100,YEL,OUT,-3,(lt-.3)/.3)},
];
