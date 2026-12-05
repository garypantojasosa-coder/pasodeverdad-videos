// PV55 · Shackleton parte 3/3: el James Caird, Georgia del Sur y el rescate de los 22
const CHIP='SUPERVIVENCIA · SHACKLETON 3/3';
const KEY=['Seis','bote','siete','mil','peor','Endúrans','hundió','veintidós','nadie','Shákelton','cinco','salvavidas','Olas','gigantes','Hielo','hundirlo','agua','semanas','tierra','Georgia','equivocado','montañas','jamás','treinta','mapa','tornillos','botas','llegan','reconocen','increíble','cuatro','meses','Elefante','vivos','murió','uno','Envíaselo','rinde','sí','no'];
const HOOK={end:TW('barco')-.3,y:200,lines:[['6 HOMBRES, 1 BOTE',WHITE,118],['1.300 KM',YEL,170],['DEL PEOR MAR DEL MUNDO',WHITE,84]]};
const FINALE={bubble:'¡Serie completa!',stamp:'VERIFICADO'};
SHAKES=[[TW('Olas'),.4,14],[TW('hundirlo'),.3,8],[TW('vivos'),.3,8]];
const SH=o=>person(Object.assign({skin:'#f0c4a0',hair:'#3a2a1a',hs:'short',hat:'beanie',hatc:'#2a3a5a',hatc2:'#d8d0c0',coat:'#6a5a44',cs:'parka',pants:'#3a3530',beard:'#4a3a2a'},o));
const MAN=(i,o)=>person(Object.assign({skin:['#f0c4a0','#e9b48c','#f3cfb0','#e0b090'][i%4],hat:['hood','beanie','beanie','hood'][i%4],hatc:['#7a6a54','#8a2a2a','#2a5a4a','#5a4a6a'][i%4],hatc2:'#e8e1d0',coat:['#7a6a54','#5a4a3a','#4a5a5a','#6a5a6a'][i%4],cs:'parka',pants:'#3a3530',beard:['#5a3a22','#3a2a1a','#8a6a4a','#2a2a2a'][i%4]},o));

function stormSea(dark=0){let s=sky('g_storm')+clouds(200,'#2a3242',.9,6,30,2)+rain(70,3);
  s+=waves(1250,40,.012,2.2,'#1d3a6e')+waves(1400,50,.009,-2.8,'#173060',1,1)+waves(1600,40,.014,3,'#0f2550',1,2);
  if(dark)s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#05020a" opacity="${dark}"/>`;return s}
function polarSea(){let s=sky('g_polar')+sun(800,700,80,'#fff6d8')+clouds(300,'#fff',.5,4,8,4);
  s+=waves(1250,14,.01,1,'#2f6fb0')+waves(1450,18,.012,-1.3,'#1d4f90',1,1);
  for(let i=0;i<5;i++)s+=`<path d="M${rnd(i+2)*1000} ${1300+i*90} l60 -50 l90 10 l40 40Z" fill="#fff" ${sw(5)}/>`;return s}
function island(y,col='#4a4a52'){return `<path d="M-200 ${y} L80 ${y-260} L260 ${y-160} L420 ${y-380} L620 ${y-200} L820 ${y-320} L1300 ${y} L1300 2200 L-200 2200Z" fill="${col}" ${sw(9)}/><path d="M420 ${y-380} L480 ${y-290} L380 ${y-290}Z M820 ${y-320} L870 ${y-250} L770 ${y-250}Z" fill="#fff"/>`}
function boot(x,y,s,lt){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-260 -380 L60 -380 L80 -120 Q300 -110 330 40 L-280 40Z" fill="#5a3a22" ${sw(12)}/><path d="M-280 40 H330 V100 H-280Z" fill="#2a1d18" ${sw(10)}/>`;
  for(let i=0;i<6;i++){const p=back((lt-.3-i*.12)/.25);if(p>0)g+=`<g transform="translate(${-220+i*100},${110}) scale(${p})"><path d="M-12 0 L12 0 L4 50 L-4 50Z" fill="#c9ced6" ${sw(5)}/><rect x="-24" y="-14" width="48" height="16" rx="6" fill="#c9ced6" ${sw(5)}/></g>`}
  return g+'</g>'}
function whalingStation(){let s=sky('g_day')+mountains(1100,'#8aa0c0',true,6,.9)+floor(1450,'g_floor');
  for(let i=0;i<4;i++){const x=80+i*250;s+=`<rect x="${x}" y="1180" width="200" height="280" fill="${['#b0503a','#8a4a3a','#c0603a','#9a5a40'][i]}" ${sw(8)}/><path d="M${x-20} 1180 L${x+100} 1100 L${x+220} 1180Z" fill="#5a3a2a" ${sw(7)}/><rect x="${x+70}" y="1260" width="60" height="80" fill="#ffd98a" ${sw(5)}/>`}
  s+=`<rect x="900" y="900" width="60" height="320" fill="#5a4a4a" ${sw(7)}/>`+smoke(930,900,6,3,'#7a7480');return s}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1250],[3,1.0,540,1150],[5.9,1.05,540,1150]],draw:(lt)=>{let s=stormSea();
   s+=bigWave(820,1420,1.1,0);s+=lifeboat(470,1470+Math.sin(T*2)*40,1.2,Math.sin(T*1.6)*12,6,0);s+=waves(1700,30,.015,3.4,'#0f2550',1,3);return s}},
 {at:TW('barco')-.3,tr:'iris',cam:[[0,1.0,540,1100],[3,1.1,540,1150]],draw:(lt)=>{let s=sky('g_polar')+`<path d="M-200 1350 H1300 V2200 H-200Z" fill="url(#g_ice)" ${sw(8)}/>`;
   const k=eo(lt/2.8);s+=`<g transform="translate(540,${1380+k*160}) rotate(${-8-k*16})"><path d="M-360 -40 L360 -40 L300 160 L-300 160Z" fill="#2a2a2a" ${sw(10)}/><path d="M-200 -40 V-560 M60 -40 V-620 M280 -40 V-460" ${sw(14)}/><path d="M-200 -500 H-60 M60 -560 H200 M60 -420 H180" ${sw(8)}/></g>`;
   s+=`<path d="M-200 ${1620} H1300 V2200 H-200Z" fill="url(#g_ice)" opacity=".95"/>`+[0,1,2,3].map(i=>`<path d="M${120+i*260} 1620 l40 -60 l50 60Z" fill="#fff" ${sw(6)}/>`).join('');
   s+=sticker(540,820,'EL ENDURANCE SE HUNDIÓ',78,'#fff',OUT,-3,(lt-.4)/.3);return s+snow(40,100,2)}},
 {at:TW('Ahora'),tr:'slide',cam:[[0,1.0,540,1050],[5,1.1,540,1150]],draw:(lt)=>{let s=sky('g_storm')+snow(60,160,8)+island(1300,'#3e3e48');
   s+=`<path d="M-200 1500 Q540 1430 1300 1500 L1300 2200 L-200 2200Z" fill="#e8f2fb" ${sw(8)}/>`;
   for(let i=0;i<2;i++)s+=`<path d="M${180+i*460} 1540 Q${330+i*460} 1400 ${480+i*460} 1540Z" fill="#8a5a34" ${sw(8)}/>`;
   for(let i=0;i<6;i++)s+=MAN(i,{x:110+i*170,y:1800,s:.42,sad:1,tremble:.4,arms:[60,60],elbows:[90,90]});
   s+=sticker(540,820,'22 HOMBRES ESPERAN',86,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,960,'ISLA ELEFANTE',62,'#fff',OUT,3,(lt-1.8)/.3);
   if(lt>3.4)s+=stamp(540,1180,'NADIE VENDRÁ',(lt-3.6)/.3,RED,96,-8);return s}},
 {at:TW('Así'),tr:'flash',cam:[[0,1.3,540,1200],[2.4,1.15,540,1150]],draw:(lt)=>{let s=sky('g_storm')+rays(540,1100,'#fff6c8',.12,16,T*.2)+snow(50,120,3)+floor(1600,'g_floor');
   s+=SH({x:540,y:1880,s:1.15,grit:1,angry:1,arms:[20,95],elbows:[10,0]});s+=sticker(540,1520,'SHACKLETON',110,YEL,OUT,-3,(lt-.2)/.3);
   s+=sticker(540,820,'ELIGE A 5 HOMBRES',80,'#fff',OUT,3,(lt-1.4)/.3);return s}},
 {at:TW('lanzan')-.2,tr:'zoom',cam:[[0,1.0,540,1150],[2,1.1,600,1200]],draw:(lt)=>{let s=polarSea()+island(1350,'#3e3e48').replace(/1300 2200/,'1300 1360');
   s+=lifeboat(300+eo(lt/2)*400,1400+Math.sin(T*2)*20,.9,Math.sin(T*1.5)*6,6,0);s+=waves(1550,20,.012,2,'#1d4f90',1,2);
   s+=sticker(540,820,'BOTE DE 7 METROS',90,YEL,OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('Olas'),tr:'flash',cam:[[0,1.2,540,1250],[1.3,1.05,540,1150]],draw:(lt)=>{let s=stormSea(.1);
   s+=bigWave(600,1300,1.6*(.8+.2*eo(lt/1)),1);s+=lifeboat(420,1500+Math.sin(T*3)*50,.75,-20+Math.sin(T*2.5)*16,6,0);
   s+=sticker(540,820,'OLAS GIGANTES',110,'#fff',OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('Hielo'),tr:'iris',cam:[[0,1.4,540,1300],[2.4,1.25,540,1300]],draw:(lt)=>{let s=stormSea(.25)+snow(80,260,6);
   s+=lifeboat(540,1450,1.25,Math.sin(T*2)*5,6,cl(.3+lt/1.5));s+=sticker(540,1700,'EL HIELO LO HUNDE',84,'#7fd0ff',OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('Casi'),tr:'slide',cam:[[0,1.25,540,1200],[1.5,1.15,540,1180]],draw:(lt)=>{let s=sky('g_storm')+floor(1600,'g_floor');
   s+=MAN(1,{x:540,y:1880,s:1.1,shock:.3,sad:1,tremble:.3,arms:[20,150],elbows:[10,150],tilt:10});
   s+=`<g transform="translate(830,1650) rotate(-${eo(lt/1)*30})"><rect x="-90" y="-130" width="180" height="230" rx="40" fill="#8a5a34" ${sw(9)}/><path d="M-90 -70 H90 M-90 40 H90" stroke="#5a3a22" stroke-width="10"/></g>`;
   s+=sticker(540,820,'CASI SIN AGUA',100,RED,'#fff',-3,(lt-.2)/.3);return s}},
 {at:TW('Más'),tr:'zoom',cam:[[0,1.0,540,1100],[1.5,1.0,540,1100],[3.2,1.15,540,1200]],draw:(lt)=>{if(lt<1.5){return sky('g_night')+stars(60,1900,4)+calendarPages(540,1150,Math.min(17,1+Math.floor(lt*12)),RED)+sticker(540,1450,'DÍAS EN EL MAR',72,'#fff',OUT,-3,(lt-.2)/.3)}
   let s=polarSea()+island(1300,'#4a5a52');s+=lifeboat(540,1520,.85,Math.sin(T*1.5)*5,6,0);s+=sticker(540,820,'¡TIERRA!',150,'#3ad66b',OUT,-5,(lt-1.6)/.3)+sticker(540,980,'GEORGIA DEL SUR',70,'#fff',OUT,3,(lt-2.4)/.3);return s}},
 {at:TW('Pero'),tr:'flash',cam:[[0,1.0,540,1100],[2,1.05,540,1120]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#1d5a8a"/>`;
   s+=`<path d="M60 1300 Q200 1020 420 1040 Q600 900 800 980 Q1020 1000 1000 1150 Q860 1260 640 1300 Q420 1420 200 1420 Q40 1420 60 1300Z" fill="#e8e1d0" ${sw(10)}/><path d="M300 1250 L420 1100 L520 1220 L640 1060 L760 1180" fill="none" stroke="#8a8a9a" stroke-width="10"/>`;
   s+=`<circle cx="200" cy="1360" r="24" fill="${RED}" ${sw(6)}/><circle cx="860" cy="1040" r="24" fill="#3ad66b" ${sw(6)}/>`+txt(860,990,'BALLENEROS',48,'#fff','Anton',10);
   s+=arrow([200,1360],[860,1040],eo((lt-.4)/1.2),YEL,22);s+=sticker(540,820,'LADO EQUIVOCADO',96,RED,'#fff',-3,(lt-.2)/.3);return s}},
 {at:TW('estación')-.3,tr:'iris',cam:[[0,1.0,540,1000],[4.4,1.15,540,1050]],draw:(lt)=>{let s=sky('g_day')+clouds(400,'#fff',.6,5,14);
   s+=mountains(1150,'#5a6a8a',true,9,1.5)+mountains(1450,'#7a8aa8',true,4,1)+`<path d="M-200 1550 H1300 V2200 H-200Z" fill="url(#g_ice)" ${sw(8)}/>`;
   s+=sticker(540,820,'MONTAÑAS SIN CRUZAR',86,'#fff',OUT,-3,(lt-.5)/.3);s+=stamp(540,1700,'JAMÁS',(lt-3.6)/.3,RED,110,-8);return s+snow(40,140,8)}},
 {at:TW('Shákelton',1)-.1,tr:'slide',cam:[[0,1.0,400,1100],[4,1.05,700,1150]],draw:(lt)=>{let s=sky('g_night')+stars(80,1000,8)+moon(820,380,70);
   s+=`<path d="M-200 1700 L300 1300 L700 1500 L1300 1200 L1300 2200 L-200 2200Z" fill="#e8f2fb" ${sw(9)}/>`;
   const ry=x=>x<300?1700-(x+200)*.8:1300+(x-300)*.5;const xs=[260,420,580];const off=lt*40;xs.forEach((x,i)=>{const xx=x+off;s+=(i===0?SH:o=>MAN(i,o))({x:xx,y:ry(xx)+40,s:.5,walk:T*5+i,grit:1})});
   s+=`<path d="M${260+off} ${ry(260+off)-200} L${420+off} ${ry(420+off)-200} L${580+off} ${ry(580+off)-200}" fill="none" stroke="#c9a23a" stroke-width="7"/>`;
   s+=clockFace(830,800,130,T*.5,T*6)+sticker(830,1000,'36 HORAS',80,YEL,OUT,3,(lt-1.2)/.3)+sticker(300,800,'SIN MAPA',72,'#fff',OUT,-3,(lt-3.2)/.3);return s+snow(30,120,3)}},
 {at:TW('tornillos')-.25,tr:'zoom',cam:[[0,1.0,540,1150],[2.6,1.1,540,1250]],draw:(lt)=>{let s=sky('g_polar')+`<path d="M-200 1600 H1300 V2200 H-200Z" fill="url(#g_ice)" ${sw(8)}/>`;
   s+=boot(520,1450,1.3,lt)+sticker(540,820,'TORNILLOS DEL BOTE',84,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('llegan')-.2,tr:'flash',cam:[[0,1.0,540,1100],[2.6,1.1,540,1150]],draw:(lt)=>{let s=whalingStation();
   s+=SH({x:200,y:1860,s:.7,walk:lt<1?T*6:null,beard:'#3a2a1a',sad:1})+MAN(1,{x:360,y:1860,s:.7,sad:1});
   s+=person({x:840,y:1860,s:.75,flip:true,skin:'#f0c8a8',hair:'#c9b07a',hs:'short',hat:'cap',hatc:'#2a3a5a',coat:'#3a4a6a',cs:'sweater',shock:lt>1.2?.9:.2,sweat:lt>1.2,arms:[100,100],elbows:[60,60]});
   s+=sticker(540,820,'STROMNESS',100,YEL,OUT,-3,(lt-.2)/.3)+(lt>1.3?bubble(800,1050,'¿QUIÉNES SOIS?',(lt-1.4)/.3,56,'right'):'');return s}},
 {at:TW('falta')-.2,tr:'iris',cam:[[0,1.0,540,1100],[3,1.1,540,1150]],draw:(lt)=>{let s=polarSea();
   s+=steamer(540-eo(lt/3)*120,1350+Math.sin(T*2)*10,.9);s+=sticker(540,820,'4 MESES DESPUÉS',96,YEL,OUT,-4,(lt-1.4)/.3);return s}},
 {at:TW('vuelve')-.2,tr:'slide',cam:[[0,1.0,540,1100],[1.6,1.15,600,1200]],draw:(lt)=>{let s=sky('g_storm')+island(1250,'#3e3e48');s+=`<path d="M-200 1350 Q540 1300 1300 1350 L1300 2200 L-200 2200Z" fill="#1d4f90" ${sw(8)}/>`;
   s+=steamer(860,1420,.55);for(let i=0;i<5;i++)s+=MAN(i,{x:100+i*120,y:1350,s:.3,arms:[160,165],elbows:[10,10],smile:1});s+=sticker(540,820,'ISLA ELEFANTE',96,'#fff',OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('veintidós',1)-.15,tr:'flash',cam:[[0,1.1,540,1200],[3.2,1.0,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.22,18,T*.4);
   for(let r=0;r<2;r++)for(let i=0;i<5;i++)s+=MAN(i+r,{x:130+i*205,y:1500+r*360,s:.42+r*.06,smile:1,arms:[160,165],elbows:[10,10],jump:true,shock:0});
   s+=sticker(540,760,'¡LOS 22 VIVOS!',130,'#3ad66b',OUT,-5,(lt-.4)/.3);s+=stamp(540,1160,'NO MURIÓ NI UNO',(lt-1.8)/.3,RED,84,-6);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'messy',coat:'#e2393b',cs:'sweater',grit:1,angry:1,arms:[150,30],elbows:[100,10]});
   s+=sticker(800,820,'NUNCA SE RINDE',72,YEL,OUT,4,(lt-1)/.3);return s}},
 {at:TW('Tú'),tr:'flash',cam:[[0,1,540,1000],[3,1.06,540,1000]],draw:(lt)=>{let s=stormSea();s+=lifeboat(540,1500+Math.sin(T*2)*20,.8,Math.sin(T*1.5)*6,6,0);s+=yesno(540,880,(lt-.9)/.3);return s}},
];
