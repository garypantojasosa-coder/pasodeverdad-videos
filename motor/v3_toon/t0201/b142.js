// PV142 · ¿Qué número ves? Lámina de puntos PROPIA (plate_gen.py, no es una lámina de Ishihara): 29 en naranjas sobre verdes, colores que solo cambian en el cono M
// → en la simulación de deuteranopía (Viénot, Brettel y Mollon 1999) el número desaparece. Daltonismo rojo-verde: ~1 de cada 12 hombres (8 %) y ~1 de cada 200 mujeres (0,5 %)
// (NHS; Colour Blind Awareness; NEI/NIH); herencia ligada al cromosoma X. No es una prueba médica: el diagnóstico lo hace un óptico/oftalmólogo.
const CHIP='PASÓ DE VERDAD · TEST';
const KEY=['número','círculo?','ya.','29,','rojo','verde.','12','hombres…','200','mujeres','distinto.','daltonismo.','saben.','cromosoma','X:','hombres.','juego,','médica.','Mándaselo','grupo','familia…','número','ve.','Sobre','todo','hombres.'];
const HOOK={end:A(9)-.05,y:90,lines:[['¿QUÉ NÚMERO',WHITE,130],['VES?',YEL,170]]};
SHAKES=[[A(40),.3,10],[A(87),.3,8]];
function plate(x,y,s,m=0,hl=0){let a='',b='';for(const [dx,dy,r,ci] of DOTS){a+=`<circle cx="${dx}" cy="${dy}" r="${r}" fill="${PN[ci]}"/>`;if(m>0)b+=`<circle cx="${dx}" cy="${dy}" r="${r}" fill="${PD[ci]}"/>`}
  let g=`<g transform="translate(${x},${y}) scale(${s})"><circle r="424" fill="#f4ecd8" ${sw(12/s)}/>${a}${m>0?`<g opacity="${m}">${b}</g>`:''}`;
  if(hl>0)g+=`<text x="0" y="150" text-anchor="middle" font-family="Anton" font-size="440" fill="none" stroke="#fff" stroke-width="10" opacity="${hl}" stroke-dasharray="30 18">29</text>`;
  return g+'</g>'}
function man(x,y,s,col,fem=0){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-70" r="44" fill="${col}" ${sw(8)}/>${fem?`<path d="M-50 100 L-30 -10 Q0 -26 30 -10 L50 100Z" fill="${col}" ${sw(8)}/>`:`<rect x="-46" y="-16" width="92" height="120" rx="30" fill="${col}" ${sw(8)}/>`}</g>`}
function chromo(x,y,s,col,ty=0){const arm=(a,L)=>`<rect x="-24" y="${-L}" width="48" height="${L}" rx="24" fill="${col}" ${sw(8)} transform="rotate(${a})"/>`;
  let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(T*2+x)*4})">`;
  g+=ty?arm(-18,180)+arm(18,180)+arm(180,110):arm(-24,190)+arm(24,190)+arm(156,190)+arm(204,190);
  return g+`<circle r="30" fill="${col}" ${sw(8)}/></g>`}
const HOOKSC=(lt)=>bg('#1d2a44')+rays(540,1200,'#fff6c8',.08,16,T*.15)+plate(540,1180,1.05+Math.sin(lt*1.5)*.01);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(9)-.2,1.05,540,1170]],draw:(lt)=>HOOKSC(lt)+UST(540,1700,'¡DILO YA!',cl((lt-(A(7)-0))/.25),RED,110,-6)},
 // Si ves un 29, tus ojos distinguen bien el rojo del verde.
 {at:A(9)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(21)-A(9),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a2c')+plate(540,1250,.9,0,cl((lt-(A(12)-A(9)))/.4));
   return s+sticker(300,1680,'ROJO',84,'#e2573b','#fff',-5,(lt-(A(18)-A(9)))/.3,260)+sticker(780,1680,'VERDE',84,'#4a9a3a','#fff',5,(lt-(A(20)-A(9)))/.3,280)+sticker(540,730,'¿VES UN 29?',100,YEL,OUT,-4,(lt-(A(10)-A(9)))/.3)}},
 // Pero 1 de cada 12 hombres… y 1 de cada 200 mujeres lo ven muy distinto.
 {at:A(21)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(40)-A(21),1.04,540,1150]],draw:(lt)=>{let s=bg('#1d1830');
   for(let i=0;i<12;i++){const x=145+(i%6)*158,y=1060+Math.floor(i/6)*260;const on=i===7&&lt>(A(28)-A(21));s+=(on?`<circle cx="${x}" cy="${y}" r="110" fill="${YEL}" opacity=".45"/>`:'')+man(x,y,1.0,on?'#ff9a5a':'#5a7aa8')}
   const l2=lt-(A(30)-A(21));
   if(l2>0){s+=man(300,1600,.75,'#ff9ec4',1)+txt(640,1640,'1 DE CADA 200',86,'#ff9ec4','Anton',14)}
   return s+sticker(540,720,'1 DE CADA 12 HOMBRES',86,YEL,OUT,-4,(lt-(A(25)-A(21)))/.3)}},
 // Así lo ve una persona con daltonismo.
 {at:A(40)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(47)-A(40),1.05,540,1150]],draw:(lt)=>{const m=cl((lt-.3)/1.2);let s=bg('#2a2a2a')+plate(540,1250,.9,m);
   s+=txt(540,1680,'simulación (deuteranopía)',44,'#ddd','Archivo Black',8);
   return s+sticker(540,730,'ASÍ LO VE',110,YEL,OUT,-4,lt/.3)+UST(540,1250,'¿Y EL 29?',cl((lt-1.6)/.3),RED,110,-6)}},
 // Muchos ni lo saben.
 {at:A(47)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(51)-A(47),1.05,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a');
   s+=efc(540,1250,1.2,{skin:'#e9b48c',hair:'#3b2a22',coat:'#4a9a3a',m:'flat',look:Math.sin(T*2)});
   for(let i=0;i<3;i++){const a=i*2.1+T*.8;s+=txt(540+Math.cos(a)*380,1150+Math.sin(a)*260,'?',130,YEL,'Anton',16)}
   return s+tag(540,1660,'NI LO SABEN',86,YEL,-4,(lt-.2)/.3)}},
 // Va en el cromosoma X: por eso casi siempre les toca a los hombres.
 {at:A(51)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(65)-A(51),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const l2=lt-(A(56)-A(51));
   s+=chromo(260,1250,.9,'#ff9ec4')+chromo(420,1250,.9,'#ff9ec4')+txt(340,1540,'MUJERES: XX',62,'#ff9ec4','Anton',12);
   s+=chromo(680,1250,.9,'#5ac8fa')+chromo(840,1270,.9,'#5ac8fa',1)+txt(760,1540,'HOMBRES: XY',62,'#5ac8fa','Anton',12);
   if(l2>0)s+=`<g opacity="${cl(l2/.3)}"><rect x="620" y="1100" width="120" height="300" rx="20" fill="none" stroke="${RED}" stroke-width="14" stroke-dasharray="26 14"/></g>`;
   return s+sticker(540,780,'CROMOSOMA X',100,YEL,OUT,-4,lt/.3)+tag(540,1660,'UNA SOLA X',76,WHITE,3,(lt-(A(63)-A(51)))/.3)}},
 // Esto es un juego, no una prueba médica.
 {at:A(65)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(73)-A(65),1.04,540,1150]],draw:(lt)=>{let s=bg('#24364a')+plate(540,1180,.62);
   return s+sticker(540,800,'ES UN JUEGO',110,YEL,OUT,-4,lt/.3)+sticker(540,1610,'NO UNA PRUEBA MÉDICA',78,WHITE,OUT,3,(lt-(A(69)-A(65)))/.3)}},
 // Mándaselo al grupo de la familia… y que cada uno diga qué número ve.
 {at:A(73)-.08,tr:'iris',cam:[[0,1,540,1200],[A(87)-A(73),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=phone(300,1120,.75,lt/.35,'ENVIAR')+plate(790,1120,.33);
   s+=bubble(790,1420,'¿QUÉ NÚMERO VES?',40,(lt-(A(84)-A(73)))/.3,'left','#dcf8c6');
   return s+sticker(540,1650,'AL GRUPO DE LA FAMILIA',72,YEL,OUT,-3,(lt-(A(75)-A(73)))/.3)}},
 // Sobre todo los hombres. → bucle
 {at:A(87)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt+1.2)+UST(540,1700,'¿QUÉ NÚMERO VES?',cl((lt-(A(88)-A(87)))/.3),RED,96,-6)},
];
