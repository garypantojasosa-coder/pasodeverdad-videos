// PV84 · ¿Qué pasaría si saltaras a un agujero que atraviesa la Tierra? (experimento mental, sin aire)
// ~38 min con la densidad real (42 min con densidad uniforme), >8 km/s en el centro, oscilarías para siempre. Fuentes: Live Science (How Long Would It Take to Fall Through the Earth?), Klotz, American Journal of Physics 2015 (arXiv 1308.1342)
const CHIP='PASÓ DE VERDAD · ¿QUÉ PASARÍA SI…?';
const KEY=['agujero','atraviesa','Tierra','rápido','centro','kilómetros','segundo','nada','frenar','minutos','otro','lado','España','Nueva','Zelanda','fuerza','salir','caer','otra','siempre','Mándaselo','saltaras'];
const HOOK={end:TW('Caerías')-.05,y:110,lines:[['¿Y SI SALTARAS',WHITE,112],['A UN AGUJERO QUE',WHITE,100],['ATRAVIESA',YEL,128],['LA TIERRA?',YEL,128]]};
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,6],[TW('Caerías'),.4,10],[TW('vuelves'),.3,8]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const JUMPER=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',coat:'#e2393b',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
function rotP(x,y,rot,s,o){return `<g transform="translate(${x},${y}) rotate(${rot})"><g transform="translate(0,${400*s})">${JUMPER(Object.assign({s},o))}</g></g>`}
function ground(y,col='#4a9a4a',top='#6ac46a'){return `<rect x="-200" y="${y}" width="1500" height="900" fill="${col}" ${sw(9)}/><rect x="-200" y="${y}" width="1500" height="40" fill="${top}" ${sw(7)}/>`}
function hole(x,y,rx,ry){return `<ellipse cx="${x}" cy="${y}" rx="${rx+30}" ry="${ry+14}" fill="#5a3a22" ${sw(8)}/><ellipse cx="${x}" cy="${y+6}" rx="${rx}" ry="${ry}" fill="#07040c" ${sw(6)}/>`}
function section(x,y,r,o={}){let g=`<g transform="translate(${x},${y})">`;
  g+=`<circle r="${r+40}" fill="#2a8ad8" opacity=".25" filter="url(#glow)"/><circle r="${r}" fill="#3a6a3a" ${sw(10)}/><circle r="${r*.94}" fill="#b8562e" ${sw(6)}/><circle r="${r*.55}" fill="#e8892e" ${sw(6)}/><circle r="${r*.2}" fill="#ffd23f" ${sw(6)}/>`;
  g+=`<circle r="${r*.2+30}" fill="#fff3b0" opacity="${.3+.1*Math.sin(T*4)}" filter="url(#glow)"/>`;
  g+=`<rect x="-16" y="${-r-20}" width="32" height="${2*r+40}" fill="#07040c" ${sw(5)}/>`;
  if(o.labels){g+=txt(r*.0+150,-r-40,'ESPAÑA',54,YEL,'Anton',12,'start');g+=txt(150,r+80,'NUEVA ZELANDA',54,YEL,'Anton',12,'start')}
  if(o.p!=null){const py=o.p*r;g+=`<circle cy="${py}" r="34" fill="${RED}" ${sw(7)}/><circle cy="${py}" r="60" fill="${RED}" opacity=".3" filter="url(#soft)"/>`;
    if(o.trail)for(let i=1;i<8;i++){const pp=o.trailF(i);g+=`<circle cy="${pp*r}" r="${30-i*3}" fill="${RED}" opacity="${.5-i*.06}"/>`}}
  return g+'</g>'}
function tunnelWalls(speed){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#3a2a22"/><rect x="200" y="-200" width="680" height="2400" fill="#120a10"/>`;
  for(let i=0;i<26;i++){const yy=((i*170-T*speed)%2600+2600)%2600-300;const side=i%2;const xx=side?880+rnd(i)*120:80+rnd(i)*100;s+=`<ellipse cx="${xx}" cy="${yy}" rx="${40+rnd(i+2)*50}" ry="${24+rnd(i+4)*20}" fill="${['#5a3e30','#6a4a36','#4a3228'][i%3]}" ${sw(5)}/>`}
  s+=`<path d="M200 -200 V2400 M880 -200 V2400" ${sw(10)}/>`;
  for(let i=0;i<14;i++){const yy=((i*200-T*speed*1.6)%2400+2400)%2400-200;s+=`<path d="M${260+rnd(i)*560} ${yy} v120" stroke="#fff" stroke-width="5" opacity=".35"/>`}
  return s}
function scale_(x,y,s,v){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-60" width="300" height="120" rx="24" fill="#e8ecf0" ${sw(9)}/><rect x="-90" y="-40" width="180" height="70" rx="10" fill="#1a2a1a" ${sw(5)}/><text x="0" y="18" text-anchor="middle" font-family="Anton" font-size="56" fill="#7aff7a">${v}</text></g>`}
function stopwatch(x,y,s,mins){const a=mins/60*Math.PI*2;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-30" y="-300" width="60" height="50" fill="#c8ccd4" ${sw(7)}/><circle r="250" fill="#fffdf2" ${sw(12)}/>`+[...Array(12)].map((_,i)=>{const b=i/12*Math.PI*2;return `<path d="M${Math.sin(b)*200} ${-Math.cos(b)*200} L${Math.sin(b)*230} ${-Math.cos(b)*230}" ${sw(i%3?5:10)}/>`}).join('')+`<path d="M0 0 L0 -230 A230 230 0 ${a>Math.PI?1:0} 1 ${Math.sin(a)*230} ${-Math.cos(a)*230}Z" fill="${RED}" opacity=".35"/><path d="M0 0 L${Math.sin(a)*210} ${-Math.cos(a)*210}" ${sw(14)}/><circle r="18" fill="${RED}" ${sw(5)}/><text x="0" y="120" text-anchor="middle" font-family="Anton" font-size="90" fill="${OUT}">${Math.floor(mins)} MIN</text></g>`}
function sheep(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="10" width="16" height="60" fill="${OUT}"/><rect x="40" y="10" width="16" height="60" fill="${OUT}"/>${[[-50,-10],[0,-30],[50,-10],[-20,20],[30,20]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="48" fill="#fff" ${sw(6)}/>`).join('')}<ellipse cx="95" cy="-30" rx="34" ry="28" fill="#2a2a30" ${sw(6)}/><circle cx="105" cy="-36" r="6" fill="#fff"/></g>`}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1170],[TW('Caerías')-.1,1.0,540,1200]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.8)+ground(1450)+hole(540,1560,260,70);
   s+=JUMPER({x:540+Math.sin(T*3)*6,y:1520,s:.72,shock:.4,noBlink:true,look:0,arms:[60,60],elbows:[10,10]});
   return s}},
 {at:TW('Caerías')-.08,tr:'flash',cam:[[0,1.0,540,1150],[3,1.1,540,1150]],draw:(lt)=>{let s=tunnelWalls(600+lt*900);
   s+=rotP(540+Math.sin(T*5)*20,1150,180+Math.sin(T*2)*10,.8,{shock:1,noBlink:true,arms:[160,160],elbows:[10,10],sweat:1});
   return s+sticker(540,1720,'CADA VEZ MÁS RÁPIDO',80,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,760,'EXPERIMENTO MENTAL: SIN AIRE NI CALOR',40,'#fff',OUT,0,(lt-.3)/.3)}},
 {at:TW('centro')-.3,tr:'zoom',cam:[[0,1.0,540,1250],[2.6,1.1,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(120,1900,2)+section(540,1300,440,{p:-1+eo(lt/2)});
   return s+counterBox(540,1900-80,(Math.min(8,Math.floor(lt*6)))+' KM/S','EN EL CENTRO',cl((lt-(TW('ocho')-TW('centro')))/.3),YEL)}},
 {at:TW('Allí')-.1,tr:'iris',cam:[[0,1.2,540,1200],[1.6,1.05,540,1200]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#e8892e"/>`+`<circle cx="540" cy="1200" r="700" fill="#ffd23f" opacity=".7" filter="url(#glow2)"/>`+rays(540,1200,'#fff6c8',.25,18,T*.3);
   s+=rotP(540,1150+Math.sin(T*2)*30,lt*40,.8,{smile:1,noBlink:true,arms:[120,120],elbows:[40,40]});
   s+=scale_(540,1600,1.3,'0 KG');
   return s+sticker(540,820,'¡NO PESAS NADA!',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Después')-.1,tr:'slide',cam:[[0,1.0,540,1250],[2,1.06,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(120,1900,2)+section(540,1300,440,{p:eo(lt/2.2)*.8});
   s+=arrow([780,1050],[780,1600],(lt-.3)/.6,RED,22);
   return s+sticker(540,820,'EMPIEZAS A FRENAR',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('treinta')-.1,tr:'flash',cam:[[0,1.1,540,1250],[1.6,1.0,540,1250]],draw:(lt)=>{let s=sky('g_lab')+rays(540,1250,'#fff6c8',.12,16,T*.3)+stopwatch(540,1180,1.3,Math.min(38,lt*30));
   return s+sticker(540,1700,'38 MINUTOS',110,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('asomarías')-.1,tr:'iris',cam:[[0,1.25,540,1450],[1.8,1.05,540,1400]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.8)+`<path d="M-200 1300 Q300 1150 700 1300 T1300 1250 V1500 H-200Z" fill="#3a8a4a" ${sw(8)}/>`+ground(1450,'#3a8a3a','#5ab45a')+sheep(880,1380,.8)+hole(540,1560,260,70);
   s+=`<g transform="translate(0,${-eo(lt/.5)*120})">${JUMPER({x:540,y:1900,s:.72,shock:1,noBlink:true,look:-.3,arms:[150,150],elbows:[30,30]})}</g>`+`<rect x="-200" y="1566" width="1500" height="600" fill="#3a8a3a"/><path d="M250 1566 A290 84 0 0 0 830 1566" fill="#5a3a22" ${sw(8)}/><path d="M280 1566 A260 70 0 0 0 800 1566" fill="#3a8a3a"/>`;
   return s+sticker(540,820,'¡AL OTRO LADO!',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('España')-.75,tr:'zoom',cam:[[0,1.0,540,1250],[2.6,1.06,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(120,1900,2)+section(540,1300,440,{labels:1});
   s+=arrow([540,800],[540,1800],(lt-.4)/.9,YEL,26);
   return s+sticker(540,1650,'DE ESPAÑA A NUEVA ZELANDA',62,YEL,OUT,-2,(lt-(TW('Nueva')-TW('España')+.75))/.3)}},
 {at:TW('pero')-.1,tr:'slide',cam:[[0,1.2,540,1500],[1.6,1.1,540,1500]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.8)+ground(1450,'#3a8a3a','#5ab45a')+sheep(200,1380,.7)+hole(540,1560,260,70);
   const up=Math.sin(lt*3)*40;s+=JUMPER({x:540,y:1900+up,s:.72,sweat:1,grit:1,noBlink:true,arms:[170,170],elbows:[0,0]})+`<rect x="-200" y="1566" width="1500" height="600" fill="#3a8a3a"/><path d="M250 1566 A290 84 0 0 0 830 1566" fill="#5a3a22" ${sw(8)}/><path d="M280 1566 A260 70 0 0 0 800 1566" fill="#3a8a3a"/>`;
   return s+sticker(540,820,'SIN FUERZA PARA SALIR',86,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('nadie')-.4,tr:'flash',cam:[[0,1.0,540,1150],[2,1.1,540,1150]],draw:(lt)=>{let s=tunnelWalls(900);
   s+=rotP(540,1150,180+lt*60,.8,{shock:1,noBlink:true,arms:[160,160],elbows:[10,10]});
   return s+UST(540,820,'¡OTRA VEZ ABAJO!',(lt-.6)/.3,RED,96,-6)}},
 {at:TW('Y',2)-.1,tr:'iris',cam:[[0,1.0,540,1250],[2.4,1.08,540,1250]],draw:(lt)=>{const f=u=>Math.cos(u*3.2);let s=sky('g_night')+stars(120,1900,2)+section(540,1300,440,{p:f(lt),trail:1,trailF:i=>f(lt-i*.05)});
   return s+counterBox(540,1860-40,'×'+(1+Math.floor(lt*3.2/Math.PI)),'VIAJES',1,YEL)+sticker(540,820,'PARA SIEMPRE',110,YEL,OUT,-3,(lt-(TW('Para',1)-TW('Y',2)+.1))/.3)}},
 {at:TW('Mándaselo')-.1,tr:'flash',cam:[[0,1,540,1000],[1.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#e8b890',hair:'#1a1a1a',hs:'short',coat:'#2a8a5a',cs:'sweater',smile:1,arms:[20,120],elbows:[10,40],look:-.5});
   return s+sticker(540,780,'AL DE LOS ¿Y SI…?',84,YEL,OUT,3,(lt-.4)/.3)}},
 {at:TW('Qué',2)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[2,1.12,540,1170]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.8)+ground(1450)+hole(540,1560,260,70);
   s+=JUMPER({x:540+Math.sin(T*3)*6,y:1520,s:.72,shock:.4,noBlink:true,look:0,arms:[60,60],elbows:[10,10]});
   return s+sticker(540,820,'¿SALTARÍAS?',120,YEL,OUT,-3,(lt-.2)/.3)}},
];
