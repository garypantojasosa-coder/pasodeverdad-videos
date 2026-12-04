// PV50 · Witold Pilecki: se dejó atrapar a propósito para entrar en Auschwitz
const CHIP='ESPÍAS QUE ENGAÑARON A HITLER';
const KEY=['propósito','Áushvits','Pilétski','Vítold','nadie','falsos','nombre','redada','alemanes','prisionero','secreto','resistencia','informes','primeros','mundo','Londres','exagera','novecientos','escapar','panadería','guardia','huyen','voluntad','peor','propio','pie','Envíaselo','valiente','sí','no'];
const HOOK={end:TW('Varsovia')-.05,y:240,lines:[['SE DEJÓ ATRAPAR',WHITE,120],['A PROPÓSITO',YEL,150],['PARA ENTRAR EN AUSCHWITZ',WHITE,84]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('redada'),.4,10],[TW('reducen'),.4,14],[TW('exagera'),.3,8]];
const PIL={skin:'#efc19c',hair:'#8a6a40',hs:'short',coat:'#6b5a48',cs:'coat',pants:'#3a3530',shirt:'#e8e0d0',belt:'#4a3a2a'};
const P=o=>person(Object.assign({},PIL,o));
const PRI=o=>person(Object.assign({},PIL,{cs:'stripes',number:'4859',hs:'bald',hair:'#b08a5a',pants:'#4a5a7a'},o));
const SOL=o=>person(Object.assign({skin:'#e9bb98',coat:'#5d6650',cs:'uniform',hat:'helmet',hatc:'#4d5545',pants:'#4d5545',angry:1,epaulet:'#3d4535'},o));

function fence(y,h=420,col='#5a5560'){let s='';for(let x=-60;x<1200;x+=180){s+=`<path d="M${x} ${y} V${y-h} l40 -40" ${sw(14)} fill="none"/><path d="M${x} ${y} V${y-h} l40 -40" stroke="${col}" stroke-width="8" fill="none"/>`}
  for(let k=0;k<6;k++){let d=`M-80 ${y-60-k*62}`;for(let x=-80;x<1200;x+=30)d+=` L${x} ${y-60-k*62+(x/30%2?8:-8)}`;s+=`<path d="${d}" stroke="#9a96a0" stroke-width="5" fill="none"/>`;
   for(let x=-60;x<1200;x+=60)s+=`<path d="M${x-8} ${y-68-k*62} l16 16 M${x+8} ${y-68-k*62} l-16 16" stroke="#9a96a0" stroke-width="4"/>`}
  return s}
function tower(x,y,s,light){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-90 0 L-60 -420 M90 0 L60 -420 M-80 -140 L80 -260 M80 -140 L-80 -260" ${sw(12)} fill="none"/><path d="M-90 0 L-60 -420 M90 0 L60 -420" stroke="#4a3a30" stroke-width="10"/><rect x="-110" y="-520" width="220" height="110" fill="#5a4a3a" ${sw(9)}/><rect x="-80" y="-500" width="160" height="50" fill="#1a1424"/><path d="M-140 -520 L0 -600 L140 -520Z" fill="#3a2e28" ${sw(9)}/></g>`;
  if(light){const a=Math.sin(T*.9+x)*.5;g=`<path d="M${x} ${y-470*s} L${x+Math.sin(a)*1400-260} ${y+700} L${x+Math.sin(a)*1400+260} ${y+700}Z" fill="#fff6c8" opacity=".16"/>`+g}return g}
function truck(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-420 -330 Q-420 -380 -380 -380 L120 -380 Q150 -380 150 -340 L150 -60 L-420 -60Z" fill="#5d6650" ${sw(10)}/><path d="M-380 -380 Q-140 -440 120 -380" fill="none" ${sw(8)}/><path d="M-300 -370 V-70 M-160 -375 V-70 M-20 -375 V-70" stroke="#4d5545" stroke-width="8"/><path d="M150 -260 L330 -260 L400 -150 L400 -60 L150 -60Z" fill="#4d5545" ${sw(10)}/><path d="M180 -240 L310 -240 L360 -160 L180 -160Z" fill="#9fd8ff" ${sw(6)}/><circle cx="-280" cy="-50" r="62" fill="#222" ${sw(9)}/><circle cx="270" cy="-50" r="62" fill="#222" ${sw(9)}/><circle cx="-280" cy="-50" r="22" fill="#888"/><circle cx="270" cy="-50" r="22" fill="#888"/><circle cx="395" cy="-120" r="20" fill="#ffe9a8"/></g>`}
function idCard(x,y,s,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)}) rotate(-5)"><rect x="-360" y="-230" width="720" height="460" rx="24" fill="#efe3c2" ${sw(10)}/><rect x="-360" y="-230" width="720" height="80" rx="24" fill="#8a6a40" ${sw(10)}/><text x="0" y="-172" text-anchor="middle" font-family="Anton" font-size="52" fill="#fff">DOCUMENTO</text>
  <rect x="-320" y="-120" width="220" height="280" fill="#cfc0a0" ${sw(7)}/><g transform="translate(-210,180) scale(.42)">${head(Object.assign({},PIL,{x:0}))}</g>
  <text x="-70" y="-60" font-family="Anton" font-size="44" fill="${OUT}">NOMBRE:</text><text x="-70" y="10" font-family="Anton" font-size="60" fill="${RED}">TOMASZ</text><text x="-70" y="80" font-family="Anton" font-size="60" fill="${RED}">SERAFIŃSKI</text><rect x="-70" y="110" width="360" height="12" fill="#a8977a"/><rect x="-70" y="140" width="280" height="12" fill="#a8977a"/></g>`}
function barrack(){let s=`<rect x="-100" y="-100" width="1300" height="2200" fill="#2a2018"/>`;for(let i=0;i<9;i++)s+=`<rect x="${i*130-40}" y="0" width="120" height="${H}" fill="#3a2c20" ${sw(6)}/>`;
  for(let r=0;r<3;r++)s+=`<rect x="-60" y="${560+r*260}" width="1200" height="40" fill="#5a4330" ${sw(8)}/>`;s+=floor(1500,'g_floor');return s}
function candle(x,y){return `<circle cx="${x}" cy="${y-60}" r="${160+Math.sin(T*9)*10}" fill="url(#g_fire)" opacity=".7"/><rect x="${x-16}" y="${y-40}" width="32" height="60" fill="#f4ead0" ${sw(5)}/><path d="M${x} ${y-44} q-14 -20 0 -${44+Math.sin(T*12)*6} q14 24 0 ${44}Z" fill="#ffd23f" ${sw(4)}/>`}
function bigBen(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-700" width="160" height="700" fill="#c9a86a" ${sw(9)}/><rect x="-100" y="-880" width="200" height="200" fill="#d8b878" ${sw(9)}/>${clockFace(0,-780,72,T*.1,T)}<path d="M-100 -880 L0 -1100 L100 -880Z" fill="#6a7a5a" ${sw(9)}/>${Array.from({length:6},(_,i)=>`<rect x="-60" y="${-640+i*100}" width="30" height="60" fill="#8a6a3a"/><rect x="30" y="${-640+i*100}" width="30" height="60" fill="#8a6a3a"/>`).join('')}</g>`}
function oven(x,y){return `<g transform="translate(${x},${y})"><path d="M-360 0 L-360 -360 Q0 -560 360 -360 L360 0Z" fill="#9a6a4a" ${sw(10)}/><path d="M-200 0 L-200 -200 Q0 -330 200 -200 L200 0Z" fill="#2a0a04" ${sw(9)}/><path d="M-180 0 L-180 -190 Q0 -310 180 -190 L180 0Z" fill="url(#g_fire)" opacity="${.85+.15*Math.sin(T*10)}"/>${Array.from({length:14},(_,i)=>`<path d="M${-340+i*50} -340 l40 -6" stroke="#6a4a30" stroke-width="5"/>`).join('')}</g>`}
function bread(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="80" ry="40" fill="#d99a4a" ${sw(7)}/><path d="M-40 -20 l20 30 M0 -26 l20 30 M40 -20 l16 26" stroke="#a8682a" stroke-width="7"/></g>`}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1180],[4.2,1.05,540,1120]],draw:(lt)=>{let s=sky('g_night')+stars(70,700)+moon(860,380,80);s+=tower(170,1250,.9,true)+tower(930,1250,.9,true);s+=fence(1300,380);s+=floor(1290,'g_floor');
   s+=SOL({x:200,y:1860,s:1,arms:[60,70],elbows:[60,40],look:1});s+=SOL({x:880,y:1860,s:1,flip:true,arms:[60,70],elbows:[60,40],look:1});
   s+=P({x:540,y:1860,s:1.12,arms:[160,160],elbows:[10,10],smile:.8,eyes:lt%2>1.5?'squint':'open',look:.3});
   return s}},
 {at:TW('Varsovia'),tr:'iris',cam:[[0,1,540,1000],[2.6,1.1,540,1050]],draw:(lt)=>{let s=sky('g_night')+stars(80,800,4)+moon(240,400,90);s+=city(1300,'#3a3458',2,true,.8)+city(1500,'#26223e',6,true,.6);s+=`<rect x="-100" y="1500" width="1300" height="600" fill="#1a1424"/>`;
   s+=sticker(540,820,'VARSOVIA · 1940',110,YEL,OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('Nadie',0),tr:'flash',cam:[[0,1,540,1000],[2.8,1.12,540,1060]],draw:(lt)=>{let s=sky('g_storm')+clouds(400,'#2a3242',.9,5,30);s+=tower(540,1250,1.2,true)+tower(80,1250,.7,true)+tower(1000,1250,.7,true);s+=fence(1330,440)+floor(1320,'g_floor');
   for(let i=0;i<3;i++)s+=`<text x="${260+i*280}" y="${960-Math.abs(Math.sin(T*3+i))*40}" text-anchor="middle" font-family="Anton" font-size="${150+i*20}" fill="${YEL}" stroke="${OUT}" stroke-width="8" opacity="${cl((lt-i*.3)/.3)}">?</text>`;
   s+=sticker(540,1580,'NADIE SABE QUÉ PASA DENTRO',62,'#fff',OUT,-2,(lt-.4)/.3);return s}},
 {at:TW('Así'),tr:'slide',cam:[[0,1.3,540,1150],[3.4,1.15,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,'#ffd23f',.08,16,T*.1)+city(1500,'#26223e',6,true,.5);s+=floor(1500);
   s+=P({x:540,y:1830,s:1.15,grit:1,angry:.0,look:0});s+=sticker(540,1560,'WITOLD PILECKI',90,YEL,OUT,-3,(lt-.4)/.3);s+=sticker(540,1720,'RESISTENCIA POLACA',60,'#fff',OUT,2,(lt-1.4)/.3);return s}},
 {at:TW('hace'),tr:'zoom',cam:[[0,1.5,540,1060],[1.6,1.6,540,1060]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1000,'#fff',.2,20,T*.4)+speedLines(540,1000,24,'#fff',.35);
   s+=P({x:540,y:1900,s:1.3,grit:1,angry:1});s+=sticker(540,1380,'VOLUNTARIO',110,RED,'#fff',-4,(lt-.4)/.3);return s}},
 {at:TW('Con',0),tr:'iris',cam:[[0,1,540,1000],[2,1.1,540,1050]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,320,520);s+=`<rect x="-100" y="1500" width="1300" height="600" fill="url(#g_wood)" ${sw(8)}/>`;
   s+=idCard(540,1120,1.15,lt/.35);s+=stamp(760,1380,'FALSO',lt>1.2?(lt-1.2)/.25:0,RED,110,-14);return s}},
 {at:TW('mete'),tr:'flash',cam:[[0,1.05,540,1000],[2.2,1.12,600,1060]],draw:(lt)=>{let s=sky('g_night')+city(1250,'#2e2a4a',3,true,.7)+floor(1250);s+=truck(560,1500,1.1);
   for(let i=0;i<3;i++)s+=person({x:110+i*150,y:1820,s:.62,skin:'#efc19c',hair:['#2a2a2a','#6a4a2a','#3a2a1a'][i],hs:'short',coat:['#4a4a5a','#5a4a3a','#3a4a5a'][i],cs:'coat',arms:[160,160],elbows:[10,10],sad:1,tremble:.4,hat:i==1?'cap':null,hatc:'#3a3a3a'});
   s+=P({x:110+3*150+(1-eo(lt/1))*300,y:1820,s:.62,arms:[160,160],elbows:[10,10],smile:.5,walk:lt<1?lt*12:null});
   s+=SOL({x:900,y:1840,s:.8,flip:true,arms:[90,30],elbows:[0,20],talk:true});s+=sticker(540,860,'REDADA',120,RED,'#fff',-4,(lt-.3)/.3);return s}},
 {at:TW('deja'),tr:'slide',cam:[[0,1,540,1000],[1.8,1.1,500,1050]],draw:(lt)=>{let s=sky('g_night')+stars(60,700)+moon(860,400,70)+city(1300,'#2e2a4a',3,true,.6)+floor(1300);
   s+=`<path d="M-100 1500 L1200 1470 L1200 1600 L-100 1640Z" fill="#3a3448"/>`;const x=700-eo(lt/2)*760;s+=truck(x,1600,1.05);
   s+=`<g transform="translate(${x-300},1440) scale(.38)">${head(Object.assign({},PIL,{x:0,smile:.8,eyes:'squint'}))}</g>`;return s}},
 {at:TW('Dos',0),tr:'iris',cam:[[0,1.05,540,1050],[3.5,1.18,540,1100]],draw:(lt)=>{let s=sky('g_storm')+fence(1100,300)+floor(1090,'g_floor');
   s+=PRI({x:540,y:1840,s:1.15,sad:0,grit:1});s+=counter(540,930,'4859',220+Math.sin(T*6)*6,YEL);s+=sticker(540,1060,'PRISIONERO',70,'#fff',OUT,-3,(lt-1.4)/.3);return s}},
 {at:TW('Dentro',1),tr:'flash',cam:[[0,1,540,1050],[3,1.1,540,1100]],draw:(lt)=>{let s=barrack();s+=candle(540,1500);
   const pos=[[220,1800,-1],[400,1880,-1],[680,1880,1],[860,1800,1]];pos.forEach(([x,y,f],i)=>{s+=PRI({x,y,s:.6,flip:f<0,number:'',hs:'bald',hair:['#5a4a3a','#2a2a2a','#9a7a4a','#3a2a1a'][i],talk:Math.floor(T*2+i)%4===0,look:f>0?-.6:.6})});
   const p=eo((lt-.8)/1);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){s+=`<path d="M${pos[i][0]} 1250 L${pos[j][0]} 1250" stroke="${YEL}" stroke-width="8" stroke-dasharray="20 14" opacity="${p}"/>`}
   s+=sticker(540,960,'RED SECRETA',100,YEL,OUT,-3,(lt-.4)/.3);return s}},
 {at:TW('saca'),tr:'slide',cam:[[0,1,540,1000],[3,1.08,540,1040]],draw:(lt)=>{let s=sky('g_storm')+tower(900,1250,.8,true)+fence(1300,380)+floor(1290);
   const u=eo((lt-.3)/2.4);s+=person({x:300+u*400,y:1850,s:.85,skin:'#efc19c',hair:'#3a2a1a',hs:'short',coat:'#5a5048',cs:'coat',walk:lt*8,look:-.6,sweat:1});
   s+=paper(300+u*400-100,1500-Math.abs(Math.sin(T*8))*10,160,200,-10,[.8,.6,.9,.5],'',RED,1);s+=sticker(540,860,'INFORMES ESCONDIDOS',74,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('primeros'),tr:'zoom',cam:[[0,1,540,1000],[3,1.1,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(80,1900,9);
   s+=`<g transform="translate(540,1150) rotate(${T*8})"><circle r="330" fill="#2f80ff" ${sw(12)}/><path d="M-200 -150 Q-120 -230 -20 -180 Q30 -90 -60 -40 Q-150 0 -200 -150Z M60 60 Q160 20 220 100 Q180 220 80 200 Q20 140 60 60Z M-260 80 Q-200 60 -160 120 Q-200 200 -260 160Z" fill="#3ad66b" ${sw(8)}/></g>`;
   for(let i=0;i<5;i++){const a=i*1.25+T*.6;s+=paper(540+Math.cos(a)*420,1150+Math.sin(a)*420,110,140,a*30,[.8,.6,.7],'',RED,1)}
   s+=sticker(540,760,'LOS PRIMEROS INFORMES',76,RED,'#fff',-3,(lt-.4)/.3);return s}},
 {at:TW('Pero',0),tr:'iris',cam:[[0,1,540,1000],[2.4,1.12,540,1080]],draw:(lt)=>{let s=sky('g_storm')+rain(70)+bigBen(840,1450,.9)+city(1450,'#3a3a4a',5,true,.5)+`<rect x="-100" y="1440" width="1300" height="700" fill="url(#g_wall)"/>`;
   s+=person({x:420,y:1880,s:1.05,skin:'#f3cfb0',hair:'#c9b89a',hs:'short',coat:'#7a6a4a',cs:'uniform',must:'#c9b89a',hat:'officer',hatc:'#7a6a4a',arms:[40,40],elbows:[110,110],sad:0,angry:lt>1.6,look:.5,handL:'',handR:''});
   s+=paper(420,1420,280,200,-4,[.9,.7,.8],'INFORME',RED,1);
   s+=stamp(560,960,'¿EXAGERA?',lt>TW('exagera')-TW('Pero',0)?(lt-(TW('exagera')-TW('Pero',0)))/.25:0,RED,120,-10);return s}},
 {at:TW('Después',1),tr:'flash',cam:[[0,1.05,540,1050],[3,1.15,540,1080]],draw:(lt)=>{let s=barrack();s+=PRI({x:540,y:1860,s:1.05,sad:1,sweat:1});
   s+=calendarPages(540,820,Math.min(950,Math.floor(eo(lt/1.8)*950))+'');s+=sticker(540,1040,'DÍAS DENTRO',64,'#fff',OUT,-3,(lt-.4)/.3);return s}},
 {at:TW('decide'),tr:'zoom',cam:[[0,1.6,540,1070],[1.2,1.45,540,1070]],draw:(lt)=>{let s=sky('g_night')+rays(540,1000,RED,.12,18,T*.3);s+=PRI({x:540,y:1900,s:1.3,grit:1,angry:1});s+=sticker(540,1650,'ESCAPAR',130,YEL,OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('Una',2),tr:'iris',cam:[[0,1,540,1000],[3,1.08,560,1040],[5.5,1.15,520,1080]],draw:(lt)=>{let s=sky('g_wallw');s+=`<rect x="-100" y="0" width="1300" height="${H}" fill="url(#p_brick)" opacity=".5"/>`+oven(780,1450)+floor(1450,'g_wood');
   for(let i=0;i<5;i++)s+=bread(110+i*120,1290,.7);s+=`<rect x="30" y="1320" width="620" height="30" fill="#6a4a30" ${sw(7)}/>`;
   const q=[[230,'#6a4a2a'],[420,'#2a2a2a'],[600,'#b08a5a']];q.forEach(([x,h],i)=>s+=PRI({x,y:1840,s:.72,hair:h,number:i==2?'4859':'',arms:[50,50],elbows:[90,90],look:1,sweat:i==2}));
   s+=SOL({x:950,y:1800,s:.72,flip:true,eyes:'closed',zzz:true,noBlink:true});
   s+=sticker(540,820,'ABRIL 1943 · PANADERÍA',70,YEL,OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('reducen'),tr:'flash',cam:[[0,1.1,540,1050],[2.4,1.0,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(80,900)+moon(820,420,100);s+=`<path d="M-100 1300 Q300 1250 700 1310 Q950 1340 1200 1290 L1200 2100 L-100 2100Z" fill="#2a3a2a" ${sw(8)}/>`;
   s+=`<path d="M-100 1420 Q500 1380 1200 1440 L1200 1520 Q500 1470 -100 1510Z" fill="#3a5a8a" opacity=".8"/>`+speedLines(540,1300,20,'#fff',.25);
   const u=eo(lt/2.5);[[0,'#6a4a2a'],[1,'#2a2a2a'],[2,'#b08a5a']].forEach(([i,h])=>{s+=PRI({x:-100+i*170+u*520,y:1800+i*30,s:.7,hair:h,number:'',walk:T*14+i,arms:[40,-30],elbows:[60,80],shock:.2,look:1})});
   s+=sticker(540,800,'¡HUYEN!',140,YEL,OUT,-5,(lt-.8)/.3);return s}},
 {at:TW('Entró'),tr:'iris',cam:[[0,1,540,1000],[2,1,540,1000],[4,1.12,540,1060]],draw:(lt)=>{const k=TW('salió')-TW('Entró');let s;
   if(lt<k){s=sky('g_storm')+fence(1300,420)+tower(540,1300,1,true)+floor(1290);s+=P({x:540,y:1820,s:.9,flip:true,walk:T*8,look:0});s+=sticker(540,860,'ENTRÓ POR VOLUNTAD PROPIA',62,'#fff',OUT,-2,(lt-.2)/.3)}
   else{s=sky('g_dawn')+sun(540,1150,130)+rays(540,1150,'#fff6c8',.2,18,T*.2)+`<rect x="-100" y="1300" width="1300" height="800" fill="#4a6a3a" ${sw(8)}/>`;s+=P({x:540,y:1820,s:1.0,walk:T*8,smile:1});s+=sticker(540,860,'...Y SALIÓ POR SU PIE',76,YEL,OUT,-3,(lt-k-.1)/.3)}return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(330,1160,.95,lt/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#6a3a20',hs:'long',fem:1,coat:'#e2393b',cs:'sweater',smile:1,arms:[150,30],elbows:[30,10]});s+=sticker(800,820,'LA MÁS VALIENTE',64,YEL,OUT,4,(lt-1.2)/.3);return s}},
 {at:TW('Tú',0),tr:'flash',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1150,110)+`<rect x="-100" y="1450" width="1300" height="700" fill="#4a6a3a" ${sw(8)}/>`;s+=P({x:540,y:1820,s:1,smile:.6,arms:[20,20]});s+=yesno(540,860,(lt-.9)/.3);return s}},
];
