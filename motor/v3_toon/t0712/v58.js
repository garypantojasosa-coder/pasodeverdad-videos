// PV58 · Jan Karski: se disfrazó de guardia para entrar en un campo nazi… y se lo contó a Roosevelt (1942-1943)
const CHIP='ESPÍAS QUE ENGAÑARON A HITLER';
const KEY=['disfrazó','guardia','campo','Roosevelt','Polonia','Karski','correo','secreto','misión','ojos','mundo','veces','gueto','Varsovia','loco','uniforme','tránsito','descubren','matan','miles','trenes','vivo','Europa','Londres','julio','Casa','Blanca','juez','Supremo','creerle','Mándaselo','creer','Israel','Justo','entrar','fuera'];
const HOOK={end:TW('Polonia')-.05,y:190,lines:[['SE DISFRAZÓ DE GUARDIA',WHITE,96],['PARA ENTRAR EN',YEL,118],['UN CAMPO NAZI',YEL,140]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('descubren'),.35,12],[TW('puedo'),.3,8]];
const JK=o=>person(Object.assign({skin:'#f1c8a6',hair:'#2a2220',hs:'short',coat:'#3a3f4a',cs:'coat',belt:'#2a2a30',shirt:'#e8e8e8',pants:'#2a2e38',shoes:'#1a1414'},o));
const GUARD=o=>JK(Object.assign({coat:'#5d6650',cs:'uniform',hat:'officer',hatc:'#4d5545',pants:'#4d5545',epaulet:'#3d4535',shirt:'#c8ccc0'},o));
const RES=o=>person(Object.assign({skin:'#e9bb98',hair:'#4a3a2a',hs:'short',hat:'cap',hatc:'#3a3a3a',coat:'#6a5a4a',cs:'sweater',pants:'#3a3530',beard:'#4a3a2a'},o));
const PRES=o=>person(Object.assign({skin:'#f0c8a8',hair:'#9a9aa0',hs:'short',glasses:1,coat:'#3a3a48',cs:'suit',tie:'#2a4a8a',shirt:'#fff',pants:'#3a3a48',smile:.3},o));
const JUDGE=o=>person(Object.assign({skin:'#f3cfb0',hair:'#bbb',hs:'bald',glasses:1,coat:'#15131a',cs:'suit',tie:'#15131a',shirt:'#fff',pants:'#15131a'},o));

function warsaw(){let s=sky('g_night')+stars(100,900,2)+moon(820,300,70);
  s+=city(1350,'#2a2440',4,true,.9)+city(1550,'#1f1a33',8,true,.7)+snow(60,60,4);return s}
function gate(open=0){let s=sky('g_night')+stars(80,900,6)+`<rect x="-200" y="1400" width="1500" height="900" fill="#2e2a38" ${sw(8)}/>`;
  s+=`<rect x="60" y="620" width="70" height="800" fill="#5a4a3a" ${sw(7)}/><rect x="950" y="620" width="70" height="800" fill="#5a4a3a" ${sw(7)}/><rect x="20" y="560" width="160" height="90" fill="#5a4a3a" ${sw(7)}/>`;
  s+=`<g transform="translate(130,900) scale(${1-open*.7},1)"><rect width="410" height="520" fill="none" ${sw(8)}/><path d="M0 130 H410 M0 260 H410 M0 390 H410 M100 0 V520 M200 0 V520 M300 0 V520" stroke="#6a6a72" stroke-width="8"/></g>`;
  s+=`<g transform="translate(950,900) scale(${-(1-open*.7)},1)"><rect width="410" height="520" fill="none" ${sw(8)}/><path d="M0 130 H410 M0 260 H410 M0 390 H410 M100 0 V520 M200 0 V520 M300 0 V520" stroke="#6a6a72" stroke-width="8"/></g>`;
  return s+searchlight(100,600,40+Math.sin(T*.9)*30,1500,.32)}
function wagons(){let s=sky('g_storm')+clouds(300,'#2a3242',.8,6,20,7)+rain(40,2)+`<rect x="-200" y="1500" width="1500" height="800" fill="#2a2630" ${sw(8)}/>`;
  s+=`<path d="M-200 1500 H1300" stroke="#6a5a4a" stroke-width="16"/>`;
  for(let i=0;i<3;i++){const x=-260+i*480+((T*-30)%480);s+=`<g transform="translate(${x},1180)"><rect width="440" height="300" fill="#6a3a2a" ${sw(9)}/>${[0,1,2,3,4,5].map(k=>`<path d="M${20+k*70} 20 V280" stroke="#4a2a1e" stroke-width="10"/>`).join('')}<rect x="150" y="40" width="140" height="40" fill="#1a1424"/><circle cx="90" cy="320" r="40" fill="#2a2a2a" ${sw(7)}/><circle cx="350" cy="320" r="40" fill="#2a2a2a" ${sw(7)}/></g>`}
  return s}
function europe(lt){let s=sky('g_day')+`<rect x="-200" y="-200" width="1500" height="2400" fill="url(#g_sea)" opacity=".85"/>`;
  s+=`<path d="M180 1500 L260 1200 L420 1120 L520 980 L700 960 L900 1000 L1000 1200 L980 1500 L700 1600 L400 1620Z" fill="#9ac46a" ${sw(9)}/><path d="M140 700 L300 640 L330 800 L260 960 L160 930Z" fill="#9ac46a" ${sw(8)}/>`;
  const p=cl(lt/2.6),A=[880,1150],B=[230,800];s+=arrow(A,B,p,RED,22);
  s+=`<circle cx="${A[0]}" cy="${A[1]}" r="22" fill="#fff" ${sw(6)}/>`+txt(880,1260,'VARSOVIA',54,'#fff','Anton',12)+(p>.95?txt(230,700,'LONDRES',54,YEL,'Anton',12):'');return s}
function bigBen(){let s=sky('g_dawn')+clouds(600,'#c9a0b0',.5,5,10,3);s+=`<rect x="420" y="560" width="240" height="1100" fill="#c9a26a" ${sw(9)}/><path d="M400 560 L540 300 L680 560Z" fill="#5a6a5a" ${sw(9)}/>`+clockFace(540,700,90,T*.2,T*2.4)+city(1650,'#4a3a5a',3,true,.6);
  for(let i=0;i<4;i++)s+=`<rect x="-200" y="${1300+i*90}" width="1500" height="60" fill="#e8dfe8" opacity=".18"/>`;return s}
function whiteHouse(){let s=sky('g_day')+clouds(400,'#fff',.7,5,15,2)+`<path d="M-200 1500 H1300 V2200 H-200Z" fill="#7ab45a" ${sw(8)}/>`;
  s+=`<rect x="100" y="1050" width="880" height="450" fill="#f6f3ea" ${sw(9)}/><path d="M340 1050 L540 920 L740 1050Z" fill="#f6f3ea" ${sw(8)}/><rect x="320" y="1040" width="440" height="30" fill="#e0dccf" ${sw(6)}/>`;
  for(let i=0;i<6;i++)s+=`<rect x="${350+i*76}" y="1080" width="28" height="400" fill="#fff" ${sw(5)}/>`;for(let i=0;i<4;i++)s+=`<rect x="${140+(i%2)*80+(i>1?600:0)}" y="1150" width="50" height="90" fill="#9fc4e8" ${sw(5)}/>`;
  s+=`<path d="M540 920 V820" ${sw(6)}/><rect x="540" y="820" width="90" height="56" fill="#c0392b" ${sw(5)}/><path d="M540 838 H630 M540 856 H630" stroke="#fff" stroke-width="6"/>`;return s}
function office(){let s=sky('g_wallw')+lampCone(540,240,520,.6)+floor(1550,'g_wood');
  s+=`<rect x="120" y="700" width="260" height="360" fill="#0b2040" ${sw(9)}/><path d="M250 700 V1060 M120 880 H380" ${sw(7)}/>`;
  s+=`<path d="M780 700 Q900 640 1020 700 V1100 Q900 1040 780 1100Z" fill="#2a4a8a" ${sw(7)}/>`;return s}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1300],[2.5,1.05,540,1230],[4.5,1.1,560,1260]],draw:(lt)=>{let s=gate(0);
   s+=GUARD({x:540,y:1900,s:1.15,sweat:1,tremble:.3,look:Math.sin(T*3),shock:.35,noBlink:true});
   s+=`<circle cx="540" cy="1300" r="700" fill="#e2393b" opacity="${.08+.06*Math.sin(T*6)}"/>`;return s}},
 {at:TW('Polonia'),tr:'iris',cam:[[0,1.0,540,1050],[2.6,1.1,540,1150]],draw:(lt)=>warsaw()+sticker(540,820,'POLONIA · 1942',104,YEL,OUT,-4,(lt-.2)/.3)},
 {at:TW('Yan')-.15,tr:'slide',cam:[[0,1.25,540,1300],[3.3,1.12,540,1250]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,'#bfd0ff',.12,16,T*.2)+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1620);
   s+=JK({x:540,y:1880,s:1.1,grit:0,smile:.3,arms:[18,30],elbows:[10,20],handR:`<g transform="translate(0,150)"><rect x="-60" y="0" width="120" height="90" rx="10" fill="#6a4a2a" ${sw(7)}/><path d="M-20 0 q20 -30 40 0" fill="none" ${sw(6)}/></g>`});
   s+=sticker(540,1460,'JAN KARSKI',110,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,1640,'CORREO SECRETO',62,'#fff',OUT,2,(lt-1.6)/.3);return s}},
 {at:TW('misión')-.2,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.12,540,1150]],draw:(lt)=>{let s=warsaw()+`<rect x="-200" y="-200" width="1500" height="2400" fill="#000" opacity=".25"/>`;
   s+=`<g transform="translate(540,1150) scale(${1+.05*Math.sin(T*2)})"><circle cx="-170" r="170" fill="#bfe6ff" fill-opacity=".25" ${sw(16)}/><circle cx="170" r="170" fill="#bfe6ff" fill-opacity=".25" ${sw(16)}/><circle cx="${-170+Math.sin(T)*40}" cy="0" r="40" fill="${OUT}"/><circle cx="${170+Math.sin(T)*40}" cy="0" r="40" fill="${OUT}"/></g>`;
   s+=sticker(540,1500,'VERLO CON SUS OJOS',84,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,1660,'…Y CONTÁRSELO AL MUNDO',58,'#fff',OUT,3,(lt-3.2)/.3);return s}},
 {at:TW('veces')-.3,tr:'slide',cam:[[0,1.0,540,1150],[2,1.06,600,1200],[4.3,1.12,620,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,700,5)+`<rect x="-200" y="700" width="1500" height="900" fill="url(#p_brick)" ${sw(8)}/>`;
   s+=`<path d="M-200 700 H1300" stroke="#2a2420" stroke-width="30"/>`+barbed(620,'#7a7a82')+`<rect x="-200" y="1600" width="1500" height="700" fill="#1a1424" ${sw(8)}/>`;
   s+=`<path d="M360 1600 L360 1360 Q480 1250 600 1360 L600 1600Z" fill="#0a0810" ${sw(9)}/>`;
   s+=RES({x:300,y:1880,s:.8,look:1,arms:[20,95],elbows:[10,30],handR:`<g transform="translate(0,140)"><rect x="-26" y="-10" width="52" height="70" rx="8" fill="#c9a23a" ${sw(5)}/><circle cy="25" r="16" fill="#ffe7a3"/></g>`})+`<circle cx="400" cy="1520" r="200" fill="#ffe7a3" opacity=".22" filter="url(#glow)"/>`;
   s+=JK({x:700,y:1880,s:.85,sweat:1,look:-1,arms:[30,30],elbows:[40,40]});
   s+=sticker(540,820,'GUETO DE VARSOVIA',90,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,960,'2 VECES',100,YEL,OUT,4,(lt-1)/.3);return s}},
 {at:TW('luego'),tr:'iris',cam:[[0,1.0,540,1150],[2.4,1.1,540,1200],[4.2,1.3,540,1250]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,500,.7)+floor(1600);
   s+=`<rect x="760" y="760" width="240" height="760" rx="20" fill="#9fc4e8" ${sw(9)}/><rect x="780" y="780" width="200" height="720" rx="14" fill="#cfe6ff" opacity=".6"/>`;
   const d=cl((lt-1.4)/.6);s+=d<1?JK({x:480,y:1880,s:1,look:1,shock:.3,arms:[60,60],elbows:[60,60]}):GUARD({x:480,y:1880,s:1,look:1,sweat:1,shock:.3,arms:[20,20]});
   if(d>0&&d<1)s+=`<circle cx="480" cy="1450" r="${400*Math.sin(d*Math.PI)}" fill="#fff" opacity="${.8*Math.sin(d*Math.PI)}"/>`;
   s+=sticker(540,820,'¡EL UNIFORME DE UN GUARDIA!',68,YEL,OUT,-3,(lt-1.6)/.3);return s}},
 {at:TW('entra',1)-.15,tr:'flash',cam:[[0,1.0,540,1150],[3,1.1,540,1250]],draw:(lt)=>{let s=gate(eo(lt/.8));
   s+=GUARD({x:540,y:1880-eo(lt/2.5)*120,s:1-eo(lt/2.5)*.25,walk:T*5,sweat:1,look:Math.sin(T*2)});s+=sticker(540,820,'CAMPO DE TRÁNSITO',90,RED,'#fff',-3,(lt-.3)/.3);return s}},
 {at:TW('descubren')-.4,tr:'zoom',cam:[[0,1.5,540,1240],[1.6,1.8,540,1220]],draw:(lt)=>{let s=sky('g_night')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#5a0a14" opacity="${.35+.2*Math.sin(T*10)}"/>`+speedLines(540,1230,24,'#ff8a8a',.3);
   s+=GUARD({x:540,y:1900,s:1.1,sweat:1,shock:.8,tremble:.6,noBlink:true});return s+sticker(540,1500,'SI LE DESCUBREN…',96,RED,'#fff',-4,(lt-.1)/.3)}},
 {at:TW('Allí'),tr:'iris',cam:[[0,1.0,540,1150],[3.6,1.08,540,1200]],draw:(lt)=>wagons()+sticker(540,820,'MILES DE PERSONAS',92,'#fff',OUT,-3,(lt-.3)/.3)+sticker(540,960,'EN TRENES DE GANADO',72,YEL,OUT,3,(lt-1.8)/.3)},
 {at:TW('Sale'),tr:'slide',cam:[[0,1.0,540,1100],[3,1.05,500,1050]],draw:(lt)=>europe(lt)+sticker(540,1700,'CRUZA MEDIA EUROPA',90,YEL,OUT,-3,(lt-.5)/.3)},
 {at:TW('Londres')-.1,tr:'flash',cam:[[0,1.0,540,1100],[1,1.05,540,1100]],draw:(lt)=>bigBen()+JK({x:780,y:1880,s:.7,smile:.5,arms:[20,20]})+sticker(540,1700,'LONDRES',110,'#fff',OUT,-3,(lt-.1)/.25)},
 {at:TW('julio'),tr:'iris',cam:[[0,1.0,540,1150],[2.2,1.1,540,1150]],draw:(lt)=>whiteHouse()+sticker(540,820,'CASA BLANCA',100,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,960,'JULIO 1943',80,'#fff',OUT,3,(lt-1)/.3)},
 {at:TW('presidente'),tr:'slide',cam:[[0,1.0,540,1150],[2.8,1.1,600,1200]],draw:(lt)=>{let s=office();
   s+=PRES({x:760,y:1780,s:.9,flip:true,noLegs:true,arms:[30,40],elbows:[60,70]})+`<rect x="460" y="1480" width="620" height="120" fill="#6a4a2a" ${sw(9)}/><rect x="500" y="1600" width="80" height="300" fill="#5a3a22" ${sw(7)}/><rect x="960" y="1600" width="80" height="300" fill="#5a3a22" ${sw(7)}/>`;
   s+=JK({x:260,y:1880,s:.9,talk:true,arms:[20,100],elbows:[10,30]});s+=sticker(540,820,'EL PRESIDENTE ROOSEVELT',70,'#fff',OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('juez'),tr:'zoom',cam:[[0,1.0,540,1150],[2.6,1.1,620,1150],[3.6,1.25,700,1200]],draw:(lt)=>{let s=office();
   s+=JUDGE({x:760,y:1880,s:1,flip:true,angry:lt>2.8?0:1,sad:lt>2.8,talk:lt>3.2,arms:[20,20]});s+=JK({x:250,y:1880,s:.85,talk:lt<2.6,arms:[20,100],elbows:[10,30],shock:lt>3.3?.6:0});
   s+=sticker(540,820,'UN JUEZ DEL SUPREMO',84,'#fff',OUT,-3,lt<3.1?(lt-.3)/.3:1-(lt-3.1)/.2);if(lt>3.1)s+=bubble(560,1130,'«NO PUEDO CREERLE»',(lt-3.2)/.3,52,'right');return s}},
 {at:TW('Mándaselo'),tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#d9a07a',hair:'#3a2418',hs:'long',fem:1,coat:'#5ac8fa',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('Hoy'),tr:'flash',cam:[[0,1.0,540,1150],[3.2,1.1,540,1200]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1050,120)+rays(540,1050,'#fff',.2,18,T*.3)+`<path d="M-200 1550 H1300 V2200 H-200Z" fill="#7ab45a" ${sw(8)}/>`;
   s+=`<g transform="translate(820,1560)"><rect x="-20" y="-300" width="40" height="300" fill="#6a4a2a" ${sw(6)}/><circle cx="0" cy="-360" r="150" fill="#3a8a4a" ${sw(8)}/><circle cx="-90" cy="-300" r="90" fill="#4a9a5a" ${sw(7)}/><circle cx="90" cy="-300" r="90" fill="#4a9a5a" ${sw(7)}/></g>`;
   s+=JK({x:380,y:1880,s:.95,hair:'#cfcfcf',smile:1,arms:[20,20]})+`<g transform="translate(400,1570) scale(${back((lt-.6)/.4)*.8})"><circle r="44" fill="#ffd23f" ${sw(7)}/><path d="M-20 -40 L-30 -110 M20 -40 L30 -110" stroke="#2a6ab0" stroke-width="16"/></g>`;
   s+=sticker(540,820,'JUSTO ENTRE LAS NACIONES',70,YEL,OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('habrías')-.4,tr:'iris',cam:[[0,1,540,1000],[3,1.06,540,1000]],draw:(lt)=>{let s=gate(.3);s+=GUARD({x:540,y:1880,s:.95,sweat:1,look:Math.sin(T*2)});s+=choice(540,760,'ENTRAR','QUEDARTE FUERA',(lt-.5)/.3,80);return s}},
];
