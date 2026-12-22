// PV112 · Dibuja una E en tu frente (prueba de toma de perspectiva).
// Hass, R. G. (1984), «Perspective taking and self-awareness: Drawing an E on your forehead», Journal of Personality and Social Psychology.
// Galinsky, Magee, Inesi y Gruenfeld (2006), «Power and Perspectives Not Taken», Psychological Science: los participantes inducidos a sentirse poderosos
// dibujaban la E orientada hacia sí mismos casi 3 veces más que los de poco poder (ScienceDaily, 10-01-2007).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['E','frente…','mira?','tú,','ti.','delante,','demás.','psicología','1984:','lugar','otro','poderosa','3','veces','más.','Mándaselo','jefe…'];
const HOOK={end:A(11)-.05,y:110,lines:[['DIBUJA UNA E',WHITE,128],['EN TU FRENTE',YEL,128]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(69),.3,10],[A(76),.3,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0';
// letra E trazada en 4 trazos (p 0..1). mir=true → espejo (se lee desde dentro de la cabeza)
const EPTS=[[[60,-90],[-60,-90]],[[-60,-90],[-60,90]],[[-60,0],[40,0]],[[-60,90],[60,90]]];
function eLetter(x,y,s,p,mir,col='#2f6fe0'){let g=`<g transform="translate(${x},${y}) scale(${mir?-s:s},${s})">`;let tip=null;
  EPTS.forEach((sg,i)=>{const q=cl(p*4-i);if(q<=0)return;const [a,b]=sg;const ex=lerp(a[0],b[0],q),ey=lerp(a[1],b[1],q);
    g+=`<path d="M${a[0]} ${a[1]} L${ex} ${ey}" stroke="${col}" stroke-width="26" stroke-linecap="round" fill="none"/>`;tip=[ex,ey]});
  g+='</g>';return {g,tip:tip?[x+(mir?-s:s)*tip[0],y+s*tip[1]]:null}}
// dedo índice que dibuja (puño abajo, dedo hacia arriba)
function finger(x,y,s=1,sk=SK){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-12)"><rect x="-26" y="-10" width="52" height="210" rx="26" fill="${sk}" ${sw(8)}/><rect x="-16" y="0" width="32" height="34" rx="14" fill="#f8dcc8" ${sw(4)}/><rect x="-80" y="150" width="150" height="170" rx="60" fill="${sk}" ${sw(9)}/><path d="M-60 200 h90 M-60 245 h90" stroke="#c98a6a" stroke-width="7"/><rect x="-70" y="300" width="130" height="300" fill="#e8443a" ${sw(9)}/></g>`}
// cara grande de frente con E en la frente
function face(x,y,s,o={}){const sk=o.skin||SK,hr=o.hair||'#3a2a1a';
  let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="260" width="240" height="300" fill="${o.coat||'#3a7bd5'}" ${sw(10)}/>`;
  if(o.tie)g+=`<path d="M0 270 l-26 40 l26 170 l26 -170Z" fill="${o.tie}" ${sw(7)}/>`;
  g+=`<circle r="300" fill="${sk}" ${sw(12)}/>`;
  g+=`<path d="M-300 -60 Q-310 -340 0 -340 Q310 -340 300 -60 Q280 -250 0 -262 Q-280 -250 -300 -60Z" fill="${hr}" ${sw(10)}/>`;
  const lk=(o.look||0)*14;
  g+=`<circle cx="-110" cy="20" r="44" fill="#fff" ${sw(7)}/><circle cx="110" cy="20" r="44" fill="#fff" ${sw(7)}/><circle cx="${-110+lk}" cy="${o.up?8:28}" r="20" fill="${OUT}"/><circle cx="${110+lk}" cy="${o.up?8:28}" r="20" fill="${OUT}"/>`;
  g+=`<path d="M-160 -50 q50 ${o.sad?20:-25} 100 0 M60 -50 q50 ${o.sad?20:-25} 100 0" fill="none" ${sw(9)}/>`;
  g+=o.smile?`<path d="M-90 160 Q0 240 90 160" fill="#fff" ${sw(9)}/>`:(o.oh?`<ellipse cx="0" cy="180" rx="44" ry="54" fill="#5a1a2a" ${sw(8)}/>`:`<path d="M-70 175 h140" ${sw(9)}/>`);
  if(o.crown)g+=`<path d="M-200 -300 L-200 -440 L-110 -360 L0 -470 L110 -360 L200 -440 L200 -300Z" fill="${YEL}" ${sw(10)}/><circle cx="0" cy="-370" r="22" fill="${RED}" ${sw(6)}/>`;
  if(o.E!=null){const e=eLetter(0,-150,.62,o.E,!!o.mir);g+=e.g;if(o.fing&&e.tip&&o.E<1)g+=finger(e.tip[0]+8,e.tip[1]-6,.55,sk)}
  if(o.sweat)g+=`<path d="M230 -100 q20 40 0 60 q-20 -20 0 -60Z" fill="#7fd0ff" ${sw(5)} transform="translate(0,${(T*60)%40})"/>`;
  return g+'</g>'}
// persona de espaldas (vista desde detrás) mirando a la otra
function backHead(x,y,s,hr='#1a1a1a',coat='#2a8a4a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260 520 Q-250 260 0 250 Q250 260 260 520Z" fill="${coat}" ${sw(10)}/><circle cy="0" r="230" fill="${hr}" ${sw(11)}/><ellipse cx="-228" cy="20" rx="34" ry="56" fill="${SK}" ${sw(8)}/><ellipse cx="228" cy="20" rx="34" ry="56" fill="${SK}" ${sw(8)}/></g>`}
function room(){return `<rect x="-200" y="-200" width="1480" height="2320" fill="#f3d9a8"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#f8e4bc"/>`).join('')+`<rect x="-200" y="1780" width="1480" height="500" fill="#a0603a" ${sw(8)}/>`}
const BOSS=o=>person(Object.assign({skin:'#f1c4a0',hair:'#6a6a6a',hs:'short',coat:'#2a2a3a',cs:'suit',tie:'#d8282e',pants:'#2a2a3a'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#d8a040',hs:'long',fem:true,coat:'#e8443a',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt,full)=>room()+face(540,1280,1.15,{E:full?1:cl(.5+lt/2.2),fing:true,up:true,oh:true})+exclaim(880,760,(lt-.5)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.12,540,1200],[A(11)-.2,1.0,540,1220]],draw:(lt)=>HOOKSC(lt)},
 {at:A(11)-.08,tr:'zoom',cam:[[0,1.2,540,1100],[A(14)-A(11),1.3,540,1080]],draw:(lt)=>{const m=Math.floor(lt*2.4)%2===1;
   return room()+face(540,1280,1.15,{E:1,mir:m,look:Math.sin(T*3)})+sticker(540,1720,m?'¿ASÍ…':'…O ASÍ?',110,YEL,OUT,m?-4:4,1)}},
 {at:A(14)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(24)-A(14),1.08,540,1150]],draw:(lt)=>{let s=room()+face(540,1250,1.05,{E:1,mir:true,smile:1,up:true});
   s+=bubble(840,900,'E',(lt-.4)/.3,120,'left');
   return s+sticker(540,1720,'PARA TI',130,'#3ad66b',OUT,-4,(lt-(A(22)-A(14)))/.3)}},
 {at:A(24)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(36)-A(24),1.08,540,1150]],draw:(lt)=>{let s=room()+face(540,1000,.85,{E:1,mir:false,smile:1});
   s+=backHead(540,1640,1.0)+exclaim(860,1300,(lt-.5)/.3,'!');
   s+=`<path d="M540 1400 L540 1150" stroke="${YEL}" stroke-width="14" stroke-dasharray="30 22" opacity="${cl((lt-.3)/.3)}"/>`;
   return s+sticker(540,1740,'PARA LOS DEMÁS',110,YEL,OUT,3,(lt-(A(33)-A(24)))/.3)}},
 {at:A(36)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(43)-A(36),1.06,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,640,.2);
   s+=paper(540,1150,560,720,-3,[],'PRUEBA',RED,cl((lt-.1)/.4));
   if(lt>.4){s+=eLetter(400,1230,.9,cl((lt-.4)/.6),false).g+eLetter(680,1230,.9,cl((lt-.8)/.6),true).g}
   return s+sticker(540,1720,'PSICOLOGÍA · 1984',100,YEL,OUT,-3,(lt-(A(41)-A(36)))/.3)}},
 {at:A(43)-.1,tr:'slide',cam:[[0,1.0,540,1250],[A(55)-A(43),1.06,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1150,'#fff',.15,16,T*.3);
   const sw2=eo(cl((lt-.6)/1.2));const xa=lerp(300,780,sw2),xb=lerp(780,300,sw2);
   s+=F1({x:xa,y:1780,s:.75,smile:.5,look:.5})+F2({x:xb,y:1780,s:.75,smile:.5,look:-.5});
   s+=arrow([360,900],[720,900],cl((lt-.3)/.5),RED,22)+arrow([720,980],[360,980],cl((lt-.5)/.5),RED,22);
   return s+sticker(540,1720,'EN EL LUGAR DEL OTRO',92,YEL,OUT,3,(lt-(A(49)-A(43)))/.3)}},
 {at:A(55)-.1,tr:'iris',cam:[[0,1.05,540,1200],[A(75)-A(55),1.12,540,1150]],draw:(lt)=>{let s=sky('g_spot')+rays(540,1000,YEL,.18,18,T*.2);
   const pw=lt>A(68)-A(55)-.1;
   s+=face(540,1250,1.0,{E:pw?1:0,mir:true,crown:pw,smile:pw?1:0,up:true});
   if(!pw)s+=sticker(540,1720,'UN ESTUDIO',110,YEL,OUT,-3,(lt-(A(58)-A(55)))/.3);
   else s+=sticker(540,1720,'SE SIENTEN PODEROSOS',92,YEL,OUT,-3,(lt-(A(68)-A(55)))/.3);
   return s}},
 {at:A(75)-.1,tr:'flash',cam:[[0,1.0,540,1200],[A(79)-A(75),1.05,540,1200]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,640,.2);const b=eo(cl((lt-.1)/.6));const base=1500;
   s+=`<path d="M120 ${base} H960" ${sw(10)}/><rect x="200" y="${base-220*b}" width="260" height="${220*b}" fill="#3aa0ff" ${sw(9)}/><rect x="620" y="${base-560*b}" width="260" height="${560*b}" fill="${YEL}" ${sw(9)}/>`;
   s+=txt(330,base+90,'NORMAL',62,'#fff','Anton',12)+txt(750,base+90,'PODEROSOS',62,YEL,'Anton',12);
   s+=`<g transform="translate(750,${base-560*b-110}) scale(.28)">${face(0,0,1,{crown:true,smile:1})}</g>`;
   return s+UST(330,1000,'×3',cl((lt-(A(76)-A(75)))/.3),RED,170,-8)}},
 {at:A(79)-.1,tr:'slide',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=room()+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=BOSS({x:760,y:1800,s:.7,smile:.6,arms:[150,12],elbows:[-70,5],look:-.3});
   return s+sticker(540,800,'A TU JEFE',120,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(83)-.08,tr:'zoom',cam:[[0,1.0,540,1220],[3,1.1,540,1220]],draw:(lt)=>HOOKSC(lt)},
];
