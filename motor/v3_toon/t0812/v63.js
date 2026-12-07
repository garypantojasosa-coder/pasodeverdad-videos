// PV63 · Jan Baalsrud (Noruega, marzo-mayo 1943): el único que escapó, se cortó los dedos de los pies y llegó a Suecia en trineo de renos
const CHIP='SUPERVIVENCIA · GUERRA';
const KEY=['cortó','dedos','pies','navaja','morir','Noruega','Doce','explosivos','nazis','delata','alemán','Yan','Bálsrud','único','escapa','bota','avalancha','ciego','congelan','infección','corta','mismo','esconden','mes','muro','nieve','soldados','camilla','samis','trineo','renos','Suecia','Libre','Mándaselo','creer','enterraran','salvaron','médico'];
const HOOK={end:TW('Noruega')-.05,y:190,lines:[['SE CORTÓ LOS DEDOS',WHITE,120],['DE LOS PIES…',WHITE,120],['¡PARA NO MORIR!',YEL,140]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('ataca'),.4,12],[TW('avalancha'),.6,20],[TW('corta')+.3,.3,10]];

const JB=o=>person(Object.assign({skin:'#f3cfb0',hair:'#c9a060',hs:'messy',beard:o&&o.beardOn?'#b08850':null,coat:'#3a4a5a',cs:'parka',pants:'#2a3440',shoes:'#2a1d18'},o));
const VIL=(i,o)=>person(Object.assign({skin:['#f0c4a0','#e9b48c','#f3cfb0','#f6d2b6'][i%4],hair:['#8a6a4a','#c9a060','#3a2a1a','#e0c080'][i%4],hs:'short',hat:i%2?'beanie':'cap',hatc:['#8a2a2a','#2a4a6a','#5a5a3a','#3a6a3a'][i%4],hatc2:'#e8e1d0',coat:['#6a3a2a','#2a4a6a','#5a5a3a','#7a5a2a'][i%4],cs:'sweater',pants:'#2a2a30',beard:i%2?'#6a4a2a':null},o));
const SAMI=o=>person(Object.assign({skin:'#e6b896',hair:'#2a2220',hs:'short',hat:'beanie',hatc:'#c0392b',hatc2:'#ffd23f',coat:'#2a5ab0',cs:'sweater',pants:'#2a2a40',shoes:'#c0a070'},o));
const SOLD=o=>person(Object.assign({skin:'#f0c8a8',coat:'#5d6650',cs:'uniform',hat:'helmet',hatc:'#4d5545',pants:'#4d5545',epaulet:'#3d4535'},o));
function knife(open=1){return `<g><rect x="-14" y="0" width="28" height="90" rx="10" fill="#c0392b" ${sw(6)}/><circle cx="0" cy="45" r="6" fill="#fff"/>${open?`<path d="M-10 0 L-6 -110 Q4 -120 12 -100 L10 0Z" fill="#dfe6ee" ${sw(5)}/><path d="M0 ${-90+((T*120)%80)} l-6 -4 l6 -14 l6 14Z" fill="#fff"/>`:''}</g>`}
function reindeer(x,y,s,ph=0,flip=false){const lg=Math.sin(T*8+ph)*22;let g=`<g transform="translate(${x},${y}) scale(${flip?-s:s},${s})"><ellipse cx="0" cy="6" rx="200" ry="22" fill="#000" opacity=".2"/>`;
  [[-110,lg],[-60,-lg],[80,-lg],[130,lg]].forEach(([lx,a])=>{g+=`<g transform="rotate(${a} ${lx} -150)"><rect x="${lx-16}" y="-160" width="32" height="160" rx="12" fill="#8a6a4a" ${sw(7)}/></g>`});
  g+=`<ellipse cx="0" cy="-200" rx="180" ry="85" fill="#9a7a5a" ${sw(9)}/><ellipse cx="0" cy="-170" rx="120" ry="40" fill="#e8dcc0"/>`;
  g+=`<path d="M140 -240 L200 -340 L250 -330 L210 -220Z" fill="#9a7a5a" ${sw(8)}/><ellipse cx="250" cy="-350" rx="70" ry="44" fill="#9a7a5a" ${sw(8)}/><circle cx="312" cy="-340" r="16" fill="${OUT}"/><circle cx="240" cy="-365" r="10" fill="${OUT}"/>`;
  g+=`<path d="M220 -390 Q200 -470 150 -500 M200 -440 L160 -440 M240 -390 Q270 -480 330 -500 M270 -450 L310 -440" fill="none" stroke="#e8dcc0" stroke-width="16" stroke-linecap="round"/><path d="M220 -390 Q200 -470 150 -500 M240 -390 Q270 -480 330 -500" fill="none" stroke="${OUT}" stroke-width="5" opacity=".5"/>`;
  return g+'</g>'}
function sled(x,y,s,inner=''){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-320 0 H300 Q360 0 370 -50" fill="none" stroke="${OUT}" stroke-width="22" stroke-linecap="round"/><path d="M-300 -20 L-300 -110 L280 -110 L300 -20Z" fill="#8a5a34" ${sw(9)}/>${inner}<path d="M-300 -60 H300" stroke="#5a3a22" stroke-width="6"/></g>`}
function fjord(){let s=sky('g_night')+stars(120,900,3)+`<g>${[0,1,2].map(i=>{let d=`M-200 ${520+i*90}`;for(let x=-200;x<=1300;x+=60)d+=` L${x} ${520+i*90+Math.sin(x*.006+T*.8+i)*80}`;return `<path d="${d}" stroke="${['#4cff8a','#5affd0','#9b6bff'][i]}" stroke-width="${70-i*15}" fill="none" opacity=".28" filter="url(#soft)"/>`}).join('')}</g>`;
  s+=mountains(1250,'#3a3a5a',true,4,1)+`<rect x="-200" y="1300" width="1500" height="900" fill="url(#g_sea)"/>`+waves(1300,10,.01,1.5,'#2a4a7a',.7);return s}
function snowfield(id='g_polar'){return sky(id)+mountains(1250,'#7a8ab0',true,6,.9)+mountains(1450,'#9aaad0',true,12,.6)+`<path d="M-200 1550 Q540 1480 1300 1560 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`}

const SCENES=[
 {at:0,cam:[[0,1.25,540,1350],[2,1.1,540,1300],[3.6,1.15,540,1320]],draw:(lt)=>{let s=sky('g_night')+stars(100,1000,7)+mountains(1300,'#2a2a44',true,3,.9)+`<path d="M-200 1500 Q540 1440 1300 1500 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+snow(70,160,4);
   s+=`<circle cx="540" cy="1400" r="520" fill="#9fd8ff" opacity=".12" filter="url(#glow2)"/>`;
   s+=JB({x:540,y:1900,s:1.05,grit:1,sweat:1,tremble:.4,noBlink:true,look:.6,beardOn:1,arms:[25,70],elbows:[20,80],handR:`<g transform="translate(0,150) rotate(-30)">${knife(1)}</g>`});
   s+=`<g transform="translate(760,1880)"><ellipse rx="110" ry="40" fill="#fff" ${sw(8)}/><path d="M-90 -10 Q0 -40 90 -10" stroke="#cfd8e0" stroke-width="10" fill="none"/></g>`;
   return s}},
 {at:TW('Noruega')-.05,tr:'iris',cam:[[0,1.0,540,1050],[3.2,1.08,540,1120]],draw:(lt)=>fjord()+snow(30,50,2)+sticker(540,820,'NORUEGA · MARZO 1943',90,YEL,OUT,-3,(lt-.2)/.3)},
 {at:TW('Doce')-.1,tr:'slide',cam:[[0,1.0,540,1150],[4.2,1.12,600,1300]],draw:(lt)=>{let s=fjord();
   s+=`<g transform="translate(${480+lt*30},1380) rotate(${Math.sin(T*1.5)*2})"><path d="M-360 -60 L360 -60 L300 80 L-300 80Z" fill="#5a3a26" ${sw(10)}/><rect x="-120" y="-200" width="200" height="140" fill="#e8dcc0" ${sw(8)}/><path d="M160 -60 V-380" ${sw(10)}/>${[0,1,2].map(i=>`<g transform="translate(${-300+i*90},-60)"><rect x="-38" y="-60" width="76" height="60" fill="#9a6a3a" ${sw(6)}/><text x="0" y="-22" text-anchor="middle" font-family="Anton" font-size="22" fill="${RED}">TNT</text></g>`).join('')}${[0,1,2,3,4,5].map(i=>`<g transform="translate(${-100+i*45},-200) scale(.18)"><g transform="translate(0,560)">${head({skin:'#f0c4a0',hat:'beanie',hatc:['#8a2a2a','#2a4a6a','#5a5a3a'][i%3],x:i*50})}</g></g>`).join('')}</g>`;
   return s+sticker(540,820,'12 HOMBRES',110,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,960,'Y UN BARCO DE EXPLOSIVOS',68,YEL,OUT,3,(lt-1.4)/.3)}},
 {at:TW('Alguien')-.1,tr:'zoom',cam:[[0,1.0,540,1150],[1.3,1.12,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,500,.7)+floor(1550,'g_wood');
   s+=`<rect x="80" y="760" width="920" height="40" fill="#5a3a22" ${sw(7)}/>`+[0,1,2,3,4,5].map(i=>`<rect x="${120+i*140}" y="660" width="90" height="100" fill="${['#c0392b','#2a6ab0','#e8b46a'][i%3]}" ${sw(6)}/>`).join('');
   s+=VIL(0,{x:540,y:1880,s:.95,look:-1,eyes:'squint',smile:.2,arms:[20,140],elbows:[10,90],handR:`<g transform="translate(0,120)"><rect x="-30" y="-60" width="60" height="120" rx="20" fill="#1a1414" ${sw(6)}/></g>`});
   s+=`<rect x="-200" y="1450" width="1500" height="120" fill="#6a4a2a" ${sw(9)}/>`;return s+sticker(540,820,'ALGUIEN LES DELATA',90,RED,'#fff',-3,(lt-.2)/.3)}},
 {at:TW('barco')-.15,tr:'flash',cam:[[0,1.0,540,1150],[1.6,1.1,600,1250]],draw:(lt)=>{let s=fjord();
   s+=`<g transform="translate(860,1330)"><path d="M-260 -40 L260 -40 L210 70 L-220 70Z" fill="#6a7078" ${sw(9)}/><rect x="-100" y="-160" width="180" height="120" fill="#5a6068" ${sw(8)}/><rect x="-220" y="-90" width="120" height="24" fill="#3a3a40" ${sw(6)}/></g>`;
   for(let i=0;i<5;i++){const u=((T*2.5+i/5)%1);s+=`<path d="M${640-u*520} ${1250+i*8-u*30} l-60 4" stroke="#fff36b" stroke-width="10" stroke-linecap="round"/>`}
   s+=`<g transform="translate(200,1380)"><path d="M-110 -20 L110 -20 L90 30 L-90 30Z" fill="#8a5a34" ${sw(7)}/></g>`;const ex=(lt%1.1)/1.1;s+=`<g transform="translate(240,1330) scale(${back(ex*2)})">${burst(0,0,110,'#ffb347',12,T*2)}</g>`+smoke(240,1300,4,5,'#3a3440');
   return s+sticker(540,820,'UN BARCO ALEMÁN ATACA',84,RED,'#fff',-3,(lt-.2)/.3)}},
 {at:TW('Yan')-.1,tr:'iris',cam:[[0,1.0,540,1200],[2.5,1.12,560,1300],[4.6,1.0,540,1200]],draw:(lt)=>{let s=snowfield('g_dawn')+speedLines(900,1500,18,'#fff',.35)+snow(60,240,9);
   s+=JB({x:520,y:1880,s:.95,walk:T*7,arms:[50,-30],elbows:[60,60],sweat:1,shock:.3,beardOn:1});
   s+=`<g transform="translate(560,1870)"><ellipse cx="40" cy="0" rx="62" ry="22" fill="#e8e1d0" ${sw(6)}/></g>`;
   const so=(lt-(TW('sola')-SCENES[5].at))/.3;
   return s+sticker(540,820,'JAN BAALSRUD',110,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,960,'EL ÚNICO QUE ESCAPA',72,'#fff',OUT,3,(lt-1)/.3)+(so>0?sticker(540,1650,'¡CON UNA SOLA BOTA!',76,RED,'#fff',-3,so):'')}},
 {at:TW('cae')-.15,tr:'slide',cam:[[0,1.0,540,1150],[1.9,1.15,540,1350]],draw:(lt)=>{let s=snowfield('g_storm')+snow(80,300,3);
   const k=eo(lt/1.2);s+=`<path d="M-200 ${-400+k*1700} Q200 ${-600+k*1700} 540 ${-450+k*1700} Q900 ${-650+k*1700} 1300 ${-420+k*1700} L1300 -400 L-200 -400Z" fill="#f3f8ff" ${sw(10)}/>`;
   for(let i=0;i<8;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${-500+k*1700+rnd(i+3)*80}" r="${60+rnd(i)*50}" fill="#fff" ${sw(7)}/>`;
   s+=lt<1.1?JB({x:540,y:1880,s:.9,shock:1,noBlink:true,arms:[150,150],elbows:[20,20],beardOn:1}):`<g transform="translate(540,1660)"><g transform="scale(.45)"><g transform="translate(0,560)">${head({skin:'#f3cfb0',hair:'#c9a060',hs:'messy',beard:'#b08850',shock:.9,noBlink:true})}</g></g></g><path d="M-200 1680 Q540 1560 1300 1680 L1300 2200 L-200 2200Z" fill="#f3f8ff" ${sw(9)}/>`;
   return s+sticker(540,1500,'¡AVALANCHA!',120,'#fff',OUT,-4,(lt-.3)/.3)}},
 {at:TW('queda')-.15,tr:'flash',cam:[[0,1.3,540,1260],[2,1.45,540,1240]],draw:(lt)=>{let s=snowfield('g_day');
   s+=JB({x:540,y:1900,s:1.05,eyes:'squint',sweat:1,tremble:.3,arms:[150,150],elbows:[70,70],beardOn:1});
   s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#fff" opacity="${.45+.15*Math.sin(T*4)}"/>`;
   return s+sticker(540,1500,'CIEGO POR LA NIEVE',90,'#3aa0ff','#fff',-3,(lt-.3)/.3)}},
 {at:TW('pies',1)-.2,tr:'zoom',cam:[[0,1.0,540,1150],[1.8,1.08,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(80,900,6)+snow(60,120,8)+`<circle cx="540" cy="1250" r="560" fill="#5ac8fa" opacity=".12" filter="url(#glow2)"/>`;
   s+=thermo(320,1500,1.1,cl(.6-lt*.25),'-20 °C','#3aa0ff');
   s+=`<g transform="translate(720,1350) scale(1.3)"><path d="M-120 60 Q-140 -40 -60 -60 L80 -60 Q140 -60 140 0 Q140 60 80 60Z" fill="#9fd8ff" ${sw(9)}/>${[0,1,2,3,4].map(i=>`<circle cx="${100-i*0}" cy="${-50+i*24}" r="${16-i}" fill="#bfe6ff" ${sw(5)} transform="translate(${20+i*4},0)"/>`).join('')}<path d="M-80 -20 l20 20 l-20 20 M0 -30 l16 16 l-16 16" stroke="#fff" stroke-width="6" fill="none"/></g>`;
   return s+sticker(540,820,'PIES CONGELADOS',96,'#3aa0ff','#fff',-3,(lt-.2)/.3)}},
 {at:TW('Para',2)-.15,tr:'iris',cam:[[0,1.0,540,1200],[2.2,1.18,540,1320],[4.4,1.28,540,1340]],draw:(lt)=>{let s=sky('g_wallw')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#000" opacity=".3"/>`+lampCone(540,300,420,.8)+floor(1600,'g_wood');
   s+=`<rect x="760" y="860" width="200" height="200" fill="#0b1430" ${sw(9)}/><path d="M860 860 V1060 M760 960 H960" ${sw(7)}/>`+snow(10,40,3);
   const cut=lt>(TW('corta')-SCENES[9].at);
   s+=JB({x:520,y:1880,s:1,grit:cut,eyes:cut&&Math.sin(T*6)>0?'closed':'open',sweat:1,tremble:cut?.5:.1,beardOn:1,arms:[40,70],elbows:[60,90],handR:`<g transform="translate(0,150) rotate(-40)">${knife(1)}</g>`});
   s+=`<path d="M200 1720 Q540 1640 900 1720 L900 1900 L200 1900Z" fill="#7fa8d8" ${sw(9)}/><path d="M220 1730 Q540 1660 880 1730" stroke="#fff" stroke-width="14" fill="none" opacity=".5"/>`;
   if(cut)s+=exclaim(820,1250,(lt-(TW('corta')-SCENES[9].at)-.3)/.3,'¡AY!');
   return s+sticker(540,820,'¡SE LOS CORTA ÉL MISMO!',80,RED,'#fff',-3,(lt-1.8)/.3)}},
 {at:TW('Unos')-.1,tr:'slide',cam:[[0,1.0,540,1150],[2.8,1.1,500,1250],[6,1.15,480,1300]],draw:(lt)=>{let s=sky('g_night')+stars(120,900,2)+moon(820,380,70)+mountains(1300,'#3a3a5a',true,8,.8)+`<path d="M-200 1450 Q540 1400 1300 1460 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+snow(40,60,5);
   s+=`<path d="M60 1700 Q60 1500 260 1470 Q460 1450 520 1560 L520 1740 L60 1740Z" fill="#8a8a9a" ${sw(9)}/><path d="M120 1720 L120 1580 Q300 1500 480 1580 L480 1720Z" fill="#f3f8ff" ${sw(8)}/>`;
   s+=`<g transform="translate(300,1650) scale(.38)"><g transform="translate(0,560)">${head({skin:'#f3cfb0',hair:'#c9a060',hs:'messy',beard:'#b08850',hat:'beanie',hatc:'#8a2a2a',eyes:'closed',zzz:1})}</g></g><path d="M200 1700 Q300 1620 420 1700Z" fill="#6a3a2a" ${sw(6)}/>`;
   s+=VIL(1,{x:640,y:1880,s:.55,arms:[60,60],elbows:[40,40],smile:.4,handR:`<g transform="translate(0,140)"><rect x="-40" y="-20" width="80" height="50" fill="#fff" ${sw(5)}/></g>`});
   for(let i=0;i<3;i++){const x=780+i*110+Math.sin(T+i)*20;s+=`<g transform="translate(${x},1460) scale(.22)">${SOLD({x:0,y:0,s:1,walk:T*3+i,arms:[20,20]})}</g>`}
   s+=searchlight(1000,1340,200+Math.sin(T*.8)*12,700,.25);
   return s+sticker(540,820,'ESCONDIDO CASI UN MES',84,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,960,'TRAS UN MURO DE NIEVE',68,'#fff',OUT,3,(lt-1.6)/.3)}},
 {at:TW('Luego')-.15,tr:'iris',cam:[[0,1.0,540,1150],[3,1.1,600,1250]],draw:(lt)=>{let s=snowfield('g_polar')+snow(40,90,6);
   const x=200+lt*60;s+=`<g transform="translate(0,-60) rotate(-8 540 1700)">`;s+=VIL(0,{x:x,y:1900,s:.6,walk:T*4,arms:[100,100],elbows:[30,30],grit:1})+VIL(2,{x:x+520,y:1900,s:.6,walk:T*4+1,arms:[100,100],elbows:[30,30],sweat:1});
   s+=`<rect x="${x+20}" y="1530" width="480" height="40" rx="10" fill="#8a5a34" ${sw(7)}/><path d="M${x+60} 1530 Q${x+260} 1470 ${x+460} 1530" fill="#7fa8d8" ${sw(7)}/><g transform="translate(${x+90},1510) scale(.3)"><g transform="translate(0,560)">${head({skin:'#f3cfb0',hair:'#c9a060',hs:'messy',beard:'#b08850',hat:'beanie',hatc:'#8a2a2a',smile:.3,tilt:-70})}</g></g></g>`;
   return s+sticker(540,820,'EN CAMILLA',110,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,960,'POR MONTAÑAS HELADAS',70,'#fff',OUT,3,(lt-1.2)/.3)}},
 {at:TW('final')-.4,tr:'flash',cam:[[0,1.0,540,1150],[4.6,1.1,620,1250]],draw:(lt)=>{let s=sky('g_night')+stars(120,1000,9)+`<g>${[0,1,2].map(i=>{let d=`M-200 ${600+i*90}`;for(let x=-200;x<=1300;x+=60)d+=` L${x} ${600+i*90+Math.sin(x*.006+T*.8+i)*80}`;return `<path d="${d}" stroke="${['#4cff8a','#5affd0','#9b6bff'][i]}" stroke-width="${70-i*15}" fill="none" opacity=".32" filter="url(#soft)"/>`}).join('')}</g>`+mountains(1350,'#3a3a5a',true,3,.7)+`<path d="M-200 1500 Q540 1460 1300 1500 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+speedLines(-200,1600,14,'#fff',.25);
   const x=lt*40;s+=reindeer(720+x,1720,.75,0)+reindeer(900+x,1760,.7,1.5);s+=`<path d="M${420+x} 1690 L${600+x} 1620" ${sw(6)}/>`;
   s+=sled(300+x,1790,.75,`<g transform="translate(-60,-110) scale(.42)"><g transform="translate(0,560)">${head({skin:'#f3cfb0',hair:'#c9a060',hs:'messy',beard:'#b08850',hat:'beanie',hatc:'#8a2a2a',smile:.7})}</g></g>`)+SAMI({x:560+x,y:1860,s:.5,walk:T*5,arms:[40,60],smile:.6});
   return s+sticker(540,820,'PASTORES SAMIS',96,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,960,'TRINEO DE RENOS',86,YEL,OUT,3,(lt-1.6)/.3)}},
 {at:TW('Suecia')-.25,tr:'zoom',cam:[[0,1.0,540,1150],[1.6,1.08,540,1200]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1050,150)+rays(540,1050,'#fff',.22,18,T*.3)+`<path d="M-200 1550 Q540 1480 1300 1550 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`;
   s+=`<g transform="translate(820,1530)"><rect x="-8" y="-420" width="16" height="420" fill="#6a4a2a" ${sw(5)}/><g transform="translate(8,-410) skewY(${Math.sin(T*3)*4})"><rect width="260" height="170" fill="#2a6ab0" ${sw(7)}/><rect x="70" width="40" height="170" fill="#ffd23f"/><rect y="65" width="260" height="40" fill="#ffd23f"/><rect width="260" height="170" fill="none" ${sw(7)}/></g></g>`;
   s+=JB({x:380,y:1880,s:.9,smile:1,arms:[160,160],elbows:[20,20],beardOn:1});
   return s+stamp(540,1100,'¡LIBRE!',(lt-(TW('Libre')-SCENES[13].at))/.3,'#3ad66b',140,-10)+sticker(540,1650,'SUECIA',120,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c8a6',hair:'#c9802a',hs:'long',fem:1,coat:'#9b6bff',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('Cuando')-.1,tr:'slide',cam:[[0,1.0,540,1150],[4.4,1.12,540,1300]],draw:(lt)=>{let s=sky('g_dawn')+`<g>${[0,1].map(i=>{let d=`M-200 ${500+i*90}`;for(let x=-200;x<=1300;x+=60)d+=` L${x} ${500+i*90+Math.sin(x*.006+T*.6+i)*70}`;return `<path d="${d}" stroke="${['#4cff8a','#9b6bff'][i]}" stroke-width="50" fill="none" opacity=".22" filter="url(#soft)"/>`}).join('')}</g>`+mountains(1250,'#5a4a7a',true,5,1)+`<path d="M-200 1450 Q540 1400 1300 1460 L1300 2200 L-200 2200Z" fill="#7a9a6a" ${sw(8)}/>`;
   [[400,'J. B.'],[680,'']].forEach(([x,l],i)=>{s+=`<g transform="translate(${x},1640)"><path d="M-90 0 V-200 Q-90 -270 0 -270 Q90 -270 90 -200 V0Z" fill="#a8a8b4" ${sw(9)}/><path d="M-20 -200 H20 M0 -230 V-150" stroke="#6a6a78" stroke-width="10"/>${l?txt(0,-90,l,40,'#4a4a58','Anton',0):''}${[0,1,2].map(k=>`<circle cx="${-60+k*60}" cy="10" r="16" fill="${['#ff7a8a','#ffd23f','#fff'][k]}" ${sw(4)}/>`).join('')}</g>`});
   return s+sticker(540,820,'ENTERRADO EN ESE VALLE',80,'#fff',OUT,-3,(lt-.4)/.3)+sticker(540,960,'JUNTO A QUIEN LE SALVÓ',72,YEL,OUT,3,(lt-(TW('junto')-SCENES[15].at))/.3)}},
 {at:TW('Tú')-.3,tr:'flash',cam:[[0,1,540,1000],[3,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(80,900,4)+`<path d="M-200 1550 Q540 1480 1300 1550 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+snow(40,80,2);
   s+=JB({x:540,y:1900,s:.75,grit:1,sweat:1,beardOn:1,arms:[25,70],elbows:[20,80],handR:`<g transform="translate(0,150) rotate(-30)">${knife(1)}</g>`});s+=choice(540,760,'CORTAR','ESPERAR AL MÉDICO',(lt-.4)/.3,78);return s}},
];
