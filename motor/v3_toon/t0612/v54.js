// PV54 · Betty Pack «Cynthia»: la pillaron robando los códigos de Vichy… y se desnudó
const CHIP='ESPÍAS QUE ENGAÑARON A HITLER';
const KEY=['pillaron','noche','códigos','secretos','desnudó','Washington','Londres','navales','Hitler','caja','fuerte','embajada','Beti','Pak','clave','Cintia','diplomático','Charles','Brús','teatro','enamorados','vigilante','somníferos','tiempo','tercer','sospecha','nadie','quita','ropa','linterna','perdón','vergüenza','fotografían','devuelven','entera','aliados','África','Envíaselo','excusa','sí','no'];
const HOOK={end:TW('Washington')-.05,y:200,lines:[['LA PILLARON ROBANDO',WHITE,108],['CÓDIGOS SECRETOS',YEL,128],['…Y SE DESNUDÓ',WHITE,118]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('quita'),.3,10],[TW('linterna'),.25,8],[TW('fotografían'),.2,6]];
const BP=o=>person(Object.assign({fem:1,skin:'#f6d2b8',hair:'#f0c85a',hs:'wavy',coat:'#c8283a',cs:'dress',pants:'#c8283a',shoes:'#2a1418',smile:.5},o));
const CB=o=>person(Object.assign({skin:'#eec4a0',hair:'#3a3a3a',hs:'short',coat:'#2e3448',cs:'suit',tie:'#6a2a8a',pants:'#2e3448',must:'#3a3a3a',glasses:1,smile:.3},o));
const GD=o=>person(Object.assign({skin:'#e9b48c',hair:'#6a6a6a',hat:'cap',hatc:'#24304a',coat:'#2f3e66',cs:'uniform',epaulet:'#1f2a4a',pants:'#24304a',must:'#7a7a7a'},o));

function embassyRoom(dark=.5){let s=sky('g_wall')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#2a1f3a" opacity=".5"/>`;
  s+=`<rect x="-200" y="900" width="1500" height="40" fill="#6a4a30" ${sw(6)}/>`;for(let i=0;i<7;i++)s+=`<rect x="${-60+i*180}" y="300" width="20" height="600" fill="#4a3a52"/>`;
  s+=windowFrame(90,360,250,360,`<rect x="90" y="360" width="250" height="360" fill="#0e1430"/>${moon(215,460,44)}`);
  s+=`<g transform="translate(820,560)"><rect x="-120" y="-140" width="240" height="280" fill="#d8c59a" ${sw(8)}/><rect x="-100" y="-120" width="66" height="240" fill="#2a4fa0"/><rect x="-34" y="-120" width="68" height="240" fill="#fff"/><rect x="34" y="-120" width="66" height="240" fill="#e2393b"/></g>`;
  s+=floor(1500,'g_floor')+`<rect x="-200" y="${H-0}" width="10" height="10"/>`;s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#05020a" opacity="${dark*.4}"/>`;return s}
function screenW(x,y,s,clothes){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<3;i++)g+=`<g transform="translate(${(i-1)*190},0) skewY(${(i-1)*6})"><rect x="-95" y="-620" width="190" height="620" fill="#c8a46a" ${sw(9)}/><path d="M-60 -560 Q0 -600 60 -560 M-60 -300 Q0 -340 60 -300" stroke="#8a6a3a" stroke-width="8" fill="none"/></g>`;
  if(clothes)g+=`<path d="M-250 -640 l90 0 l20 130 l-130 0Z" fill="#c8283a" ${sw(7)} transform="rotate(${Math.sin(T*5)*6} -200 -640)"/><path d="M120 -660 q40 -30 70 0 l-10 40 l-50 0Z" fill="#2a1418" ${sw(6)}/>`;
  return g+'</g>'}
function capitol(){let s=sky('g_night')+stars(90,1000,2)+moon(820,380,80);s+=city(1500,'#2a2550',4,true,.8);
  s+=`<g transform="translate(540,1250)"><rect x="-380" y="0" width="760" height="300" fill="#e8e1d0" ${sw(9)}/>${[...Array(9)].map((_,i)=>`<rect x="${-340+i*82}" y="40" width="34" height="240" fill="#fff" ${sw(5)}/>`).join('')}<rect x="-160" y="-140" width="320" height="140" fill="#e8e1d0" ${sw(9)}/><path d="M-150 -140 Q0 -420 150 -140Z" fill="#f3ecdc" ${sw(9)}/><path d="M-10 -400 h20 v-70 h-20Z" fill="#f3ecdc" ${sw(6)}/></g>`;
  s+=floor(1550,'g_floor');return s}
function codebook(x,y,s,col='#2a6ab0',label='CÓDIGOS'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-200" width="300" height="400" rx="12" fill="${col}" ${sw(10)}/><rect x="-150" y="-200" width="40" height="400" fill="#000" opacity=".25"/><text x="20" y="-40" text-anchor="middle" font-family="Anton" font-size="56" fill="#fff">${label}</text><text x="20" y="40" text-anchor="middle" font-family="Anton" font-size="40" fill="${YEL}">SECRETO</text></g>`}
function camera(x,y,s,flash){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-100" width="300" height="200" rx="20" fill="#2a2a32" ${sw(9)}/><circle cx="0" cy="0" r="70" fill="#5a6a80" ${sw(8)}/><circle cx="0" cy="0" r="34" fill="#0e1430"/><rect x="60" y="-150" width="80" height="50" fill="#d8d8d8" ${sw(6)}/>${flash?`<circle cx="100" cy="-130" r="${200*flash}" fill="#fff" opacity="${flash}"/>`:''}</g>`}

const SCENES=[
 {at:0,cam:[[0,1.1,540,1150],[3.8,1.0,540,1100]],draw:(lt)=>{let s=embassyRoom(.6)+safeBox(250,1450,.7,1);
   s+=flashBeam(1100,900,155,1100,.4);s+=screenW(640,1800,.8,true);
   s+=`<g transform="translate(640,1360) scale(1.05)"><g transform="translate(0,560)">${head({fem:1,skin:'#f6d2b8',hair:'#f0c85a',hs:'wavy',shock:1,sweat:1,noBlink:true,x:5})}</g></g>`;
   s+=exclaim(900,1150,(lt-.2)/.3,'!');return s}},
 {at:TW('Washington'),tr:'iris',cam:[[0,1.0,540,1050],[2.5,1.1,540,1150]],draw:(lt)=>{let s=capitol();s+=sticker(540,820,'WASHINGTON · 1942',92,YEL,OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('Londres'),tr:'slide',cam:[[0,1.05,540,1100],[3.6,1.12,540,1120]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,280,560)+floor(1500)+`<rect x="-60" y="1450" width="1200" height="420" fill="url(#g_wood)" ${sw(10)}/>`;
   s+=person({x:540,y:1700,s:.95,skin:'#f0c8a8',hair:'#c9b07a',hs:'short',coat:'#6a6a4a',cs:'uniform',hat:'officer',hatc:'#5a5a3a',must:'#c9b07a',angry:1,talk:true,noLegs:true,arms:[20,150],elbows:[10,30]});
   s+=codebook(540,860,.7*back((lt-1)/.4),'#2a6ab0','VICHY')+sticker(540,1250,'CÓDIGOS NAVALES',84,YEL,OUT,-3,(lt-.6)/.3);
   s+=sticker(540,1500,'FRANCIA DE HITLER',60,RED,'#fff',3,(lt-2.4)/.3);return s}},
 {at:TW('Están'),tr:'zoom',cam:[[0,1.0,540,1100],[1.1,1.0,540,1100],[2,1.4,300,1350,'cut']],draw:(lt)=>{let s=embassyRoom(.2)+safeBox(300,1450,.8,0);
   s+=sticker(540,820,'EMBAJADA DE VICHY',84,'#fff',OUT,-3,(lt-.2)/.3);if(lt>1)s+=sticker(300,1000,'CAJA FUERTE',84,YEL,OUT,3,(lt-1.1)/.3);return s}},
 {at:TW('encargo')-.15,tr:'flash',cam:[[0,1.1,540,1150],[3.6,1.25,540,1200]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,'#ffd0d8',.14,16,T*.2)+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1600);
   s+=BP({x:540,y:1860,s:1.1,smile:.9,eyes:lt>2.2&&lt<2.6?'squint':'open',arms:[20,150],elbows:[10,150]});
   s+=sticker(540,1500,'BETTY PACK',100,YEL,OUT,-3,(lt-1)/.3);s+=stamp(540,880,'CYNTHIA',(lt-2.9)/.3,RED,110,-8);return s}},
 {at:TW('Primero'),tr:'iris',cam:[[0,1.0,540,1100],[3.2,1.1,540,1150]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,320,480)+floor(1550);
   s+=`<rect x="300" y="1500" width="480" height="40" fill="#8a5a34" ${sw(7)}/><rect x="520" y="1540" width="40" height="300" fill="#5a3a22" ${sw(6)}/>`;
   s+=BP({x:260,y:1840,s:.85,smile:1,talk:true,arms:[20,80],elbows:[10,60]})+CB({x:820,y:1840,s:.85,flip:true,smile:.8,look:-.6});
   for(let i=0;i<3;i++){const u=(T*.6+i/3)%1;s+=`<path d="M${540+Math.sin(i*3+T*2)*40} ${1300-u*400} c-20 -30 -60 -10 -40 20 l40 40 l40 -40 c20 -30 -20 -50 -40 -20Z" fill="#ff5a7a" opacity="${1-u}" ${sw(4)}/>`}
   s+=sticker(820,900,'CHARLES BROUSSE',74,YEL,OUT,3,(lt-2.2)/.3)+sticker(820,1030,'DIPLOMÁTICO',56,'#fff',OUT,-2,(lt-1)/.3);return s}},
 {at:TW('juntos')-.2,tr:'slide',cam:[[0,1.0,540,1080],[4.4,1.12,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(40,800,4);
   s+=`<rect x="-100" y="-100" width="260" height="2200" fill="#8a1a2a" ${sw(8)}/><rect x="920" y="-100" width="260" height="2200" fill="#8a1a2a" ${sw(8)}/><path d="M-100 -100 H1200 V260 Q540 360 -100 260Z" fill="#a8243a" ${sw(8)}/>`;
   s+=`<rect x="300" y="900" width="480" height="700" fill="#e8e1d0" ${sw(9)}/><rect x="430" y="1200" width="220" height="400" fill="#5a3a22" ${sw(8)}/><circle cx="620" cy="1400" r="12" fill="${YEL}"/>`+floor(1600);
   const w=eo(lt/3);s+=BP({x:220+w*200,y:1860,s:.75,walk:T*7,smile:1})+CB({x:100+w*200,y:1860,s:.75,walk:T*7+1,smile:1});
   s+=GD({x:880,y:1860,s:.75,flip:true,smile:.7,arms:[20,140],elbows:[10,60]});
   s+=sticker(540,800,'UN TEATRO',110,YEL,OUT,-4,(lt-.3)/.3)+(lt>2.5?sticker(540,1700,'"SOLO SON 2 ENAMORADOS"',56,'#fff',OUT,2,(lt-2.8)/.3):'');return s}},
 {at:TW('Una'),tr:'flash',cam:[[0,1.15,540,1200],[2.4,1.05,540,1150]],draw:(lt)=>{let s=embassyRoom(.5);
   s+=GD({x:540,y:1820,s:1,eyes:'closed',zzz:1,tilt:16,arms:[5,5]});s+=`<g transform="translate(860,1700) rotate(${-10})"><path d="M-30 -260 h60 v80 q60 40 60 120 v220 h-180 v-220 q0 -80 60 -120Z" fill="#1f5a3a" ${sw(8)}/><rect x="-60" y="-60" width="120" height="90" fill="#f3ecdc" ${sw(5)}/></g>`;
   s+=sticker(540,860,'SOMNÍFEROS',110,'#9b6bff','#fff',-3,(lt-.6)/.3);return s}},
 {at:TW('pero')-.1,tr:'zoom',cam:[[0,1.2,540,1150],[2.2,1.3,540,1150]],draw:(lt)=>{let s=embassyRoom(.4)+safeBox(380,1450,.75,0);
   s+=BP({x:820,y:1860,s:.9,flip:true,shock:.7,sweat:1,tremble:.4,arms:[100,110],elbows:[60,70]});s+=clockFace(540,820,150,T*1.5,T*20);
   s+=sticker(540,1050,'¡NO HAY TIEMPO!',96,RED,'#fff',-4,(lt-.4)/.3);return s}},
 {at:TW('tercer')-.2,tr:'iris',cam:[[0,1.0,540,1080],[3,1.12,620,1150]],draw:(lt)=>{let s=embassyRoom(.75);
   s+=flashBeam(760,1200,200+Math.sin(T*2)*12,900,.45);s+=GD({x:820,y:1860,s:1,eyes:'squint',angry:1,arms:[20,95],elbows:[10,30],look:-1});
   s+=sticker(540,820,'3.er INTENTO',100,YEL,OUT,-4,(lt-.1)/.3);if(lt>1.3)s+=exclaim(560,1150,(lt-1.4)/.3,'?');return s}},
 {at:TW('hace')-.2,tr:'flash',cam:[[0,1.4,540,1250],[2,1.3,540,1250]],draw:(lt)=>{let s=embassyRoom(.6);
   s+=BP({x:540,y:1900,s:1.15,eyes:'squint',smile:.6,look:.8,arms:[20,140],elbows:[10,150]});s+=sticker(540,1500,'UNA IDEA LOCA',84,YEL,OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('quita')-.3,tr:'slide',cam:[[0,1.0,540,1150],[1.5,1.08,540,1180]],draw:(lt)=>{let s=embassyRoom(.55)+screenW(540,1800,1,false);
   s+=`<g transform="translate(540,1170)"><g transform="translate(0,560)">${head({fem:1,skin:'#f6d2b8',hair:'#f0c85a',hs:'wavy',smile:.8,x:2})}</g></g>`;
   const items=[['#c8283a',-1],['#2a1418',1],['#f3ecdc',-.4],['#c8283a',.6]];items.forEach(([c,dir],i)=>{const u=cl((lt-.1-i*.18)/1);if(u<=0)return;
     s+=`<g transform="translate(${540+dir*u*460},${1000-Math.sin(u*Math.PI)*380+u*500}) rotate(${u*500*dir})"><path d="M-60 -50 L60 -50 L80 60 L-80 60Z" fill="${c}" ${sw(7)}/></g>`});
   s+=sticker(540,820,'¡SE QUITA LA ROPA!',96,RED,'#fff',-4,(lt-.2)/.3);return s}},
 {at:TW('vigilante',2)-.2,tr:'zoom',cam:[[0,1.0,540,1100],[2,1.1,700,1150]],draw:(lt)=>{let s=embassyRoom(.7)+screenW(330,1820,.75,true);
   s+=`<g transform="translate(330,1300) scale(.8)"><g transform="translate(0,560)">${head({fem:1,skin:'#f6d2b8',hair:'#f0c85a',hs:'wavy',shock:.6,x:2})}</g></g>`;
   s+=flashBeam(800,1150,180+Math.sin(T*3)*8,800,.55)+GD({x:880,y:1860,s:.95,flip:true,arms:[20,95],elbows:[10,10],look:-1,shock:lt>1.6?.9:0});return s}},
 {at:TW('pide')-.15,tr:'flash',cam:[[0,1.35,620,1150],[2.4,1.2,620,1150]],draw:(lt)=>{let s=embassyRoom(.4);
   s+=GD({x:620,y:1900,s:1.15,shock:.5,sweat:1,eyes:'closed',arms:[20,165],elbows:[10,150],tilt:-8});s+=`<circle cx="560" cy="1290" r="30" fill="#ff4d4d" opacity=".55"/><circle cx="700" cy="1290" r="30" fill="#ff4d4d" opacity=".55"/>`;
   s+=bubble(560,820,'¡MIL PERDONES!',(lt-.2)/.3,70,'right');s+=sticker(540,1650,'MUERTO DE VERGÜENZA',72,YEL,OUT,-3,(lt-1.2)/.3);return s}},
 {at:TW('Esa'),tr:'iris',cam:[[0,1.0,540,1100],[1.8,1.25,540,1250]],draw:(lt)=>{let s=embassyRoom(.5)+safeBox(540,1450,1,eo((lt-.4)/.8));s+=burst(540,1450,420*eo((lt-.8)/.4),'#fff6c8',14,T*.2).replace('<path','<path opacity=".35"');
   s+=safeBox(540,1450,1,eo((lt-.4)/.8));s+=sticker(540,820,'¡ABIERTA!',120,'#3ad66b',OUT,-4,(lt-1)/.3);return s}},
 {at:TW('fotografían')-.1,tr:'flash',cam:[[0,1.1,540,1150],[3,1.0,540,1100]],draw:(lt)=>{let s=embassyRoom(.6);const f=cl(1-((lt*1.6)%1)*3);
   s+=codebook(540,1450,1.1,'#2a6ab0','VICHY')+camera(540,950,1.1,lt<1.8?f:0);
   if(lt>1.6){const u=eo((lt-1.6)/.8);s=embassyRoom(.6)+safeBox(540,1450,1,1-u*.0)+codebook(540,1450-u*0,1.1*(1-u)+.01,'#2a6ab0','VICHY')+sticker(540,850,'…Y LOS DEVUELVEN',84,YEL,OUT,-3,(lt-1.8)/.3)}
   else s+=sticker(540,1700,'FOTOGRAFÍAN LOS CÓDIGOS',64,'#fff',OUT,-2,(lt-.2)/.3);return s}},
 {at:TW('Nadie',1)-.1,tr:'slide',cam:[[0,1.0,540,1100],[1.2,1.06,540,1100]],draw:(lt)=>{let s=embassyRoom(.5)+safeBox(300,1450,.75,0);
   s+=GD({x:760,y:1860,s:.95,eyes:'closed',zzz:1,tilt:12});s+=stamp(540,950,'NADIE SE ENTERÓ',(lt-.2)/.3,RED,96,-8);return s}},
 {at:TW('Meses'),tr:'zoom',cam:[[0,1.0,540,1050],[3.2,1.1,540,1100]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#1d5a8a"/>`+waves(1950,8,.01,1,'#1d5a8a');
   s+=`<path d="M-100 1150 Q200 1080 420 1120 Q700 1060 1200 1100 L1200 2200 L-100 2200Z" fill="#e8c88a" ${sw(9)}/><text x="540" y="1500" text-anchor="middle" font-family="Anton" font-size="100" fill="#b08a50">ÁFRICA</text>`;
   s+=`<path d="M-100 700 Q100 760 260 720 L300 600 L-100 560Z" fill="#c9d89a" ${sw(8)}/>`;
   for(let i=0;i<4;i++){const u=eo((lt-.2-i*.25)/1.6);s+=`<g transform="translate(${150+i*220},${780+u*300})"><path d="M-50 0 L50 0 L36 30 L-36 30Z" fill="#5a6470" ${sw(5)}/><rect x="-14" y="-30" width="28" height="30" fill="#5a6470" ${sw(4)}/></g>`}
   s+=arrow([200,620],[300,1080],eo((lt-.2)/1.2),'#3aa0ff',28)+arrow([800,560],[700,1060],eo((lt-.4)/1.2),'#3aa0ff',28);
   s+=sticker(540,820,'NOVIEMBRE 1942',80,'#fff',OUT,-3,(lt-.3)/.3)+sticker(540,1700,'DESEMBARCO ALIADO',80,YEL,OUT,3,(lt-1.4)/.3);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[3,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'messy',coat:'#3aa0ff',cs:'sweater',talk:true,smile:.7,sweat:1,arms:[130,130],elbows:[60,60]});
   s+=sticker(800,820,'"ES QUE…"',80,YEL,OUT,4,(lt-1.2)/.3);return s}},
 {at:TW('Tú'),tr:'flash',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=sky('g_night')+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1600);s+=BP({x:540,y:1840,s:1,smile:.8,arms:[20,150],elbows:[10,150]});s+=yesno(540,880,(lt-.7)/.3);return s}},
];
