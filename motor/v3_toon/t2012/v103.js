// PV103 · Mito: «Papá Noel va de rojo por culpa de Coca-Cola».
// Coca-Cola encargó a Haddon Sundblom sus anuncios de Papá Noel en 1931 (y le dio la cara cálida y humana que conocemos),
// pero el traje rojo ya existía: en 1927 The New York Times describía «las ropas rojas, la capucha y las barbas blancas» como lo estándar,
// hay ilustraciones de Papá Noel de rojo de 1906, 1908 o 1868, y el archivero de Coca-Cola Phil Mooney reconoció que «no se nos ocurrió a nosotros vestirlo de rojo».
// Fuentes: The Coca-Cola Company («Did Coca-Cola create Santa Claus?»), Snopes («Did Coca-Cola invent Santa?»), Ripley's («Did Coca-Cola invent the modern image of Santa Claus?»).
// Sin logotipos: el refresco se dibuja como una botella roja genérica.
const CHIP='PASÓ DE VERDAD · MITOS';
const A=i=>WORDS[i].s;
const KEY=['rojo…','refresco.','mil','mentira.','Coca-Cola','1931.','1927,','New','York','Times,','traje','rojo','barba','blanca','siempre.','archivero','reconoce:','idea','nuestra.','cara','abuelito','simpático.','Mándaselo','Nochebuena…','Papá','Noel'];
const HOOK={end:A(10)-.05,y:110,lines:[['¿PAPÁ NOEL ES ROJO',WHITE,104],['POR UN REFRESCO?',YEL,112]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(16),.3,12],[A(25),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}

const SR='#d8282e';
const SANTA=o=>person(Object.assign({skin:'#f6c9a8',hair:'#fff',hs:'short',beard:'#fff',must:'#fff',coat:SR,cs:'coat',belt:true,pants:SR,shoes:'#1a1a1a',hat:'beanie',hatc:SR,nose:'#e88'},o));
const GREEN=o=>person(Object.assign({skin:'#f6c9a8',hair:'#fff',hs:'short',beard:'#fff',coat:'#2a8a4a',cs:'coat',pants:'#2a8a4a',hat:'beanie',hatc:'#2a8a4a'},o));
function pompom(x,y,s=1){return `<circle cx="${x}" cy="${y}" r="${26*s}" fill="#fff" ${sw(6)}/>`}
function bottle(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-30 -260 L30 -260 L34 -170 Q90 -110 86 0 L86 220 Q86 260 46 260 L-46 260 Q-86 260 -86 220 L-86 0 Q-90 -110 -34 -170Z" fill="#a8101a" ${sw(10)}/><rect x="-40" y="-300" width="80" height="48" rx="10" fill="${YEL}" ${sw(8)}/><path d="M-50 -100 Q-60 40 -50 200" stroke="#ff6b6b" stroke-width="16" fill="none" stroke-linecap="round" opacity=".7"/>${[0,1,2,3].map(i=>`<circle cx="${-20+i*14}" cy="${-40-((T*120+i*60)%220)}" r="${6+i%2*4}" fill="#ffb3b3" opacity=".7"/>`).join('')}</g>`}
function xmasRoom(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#7a2a3a"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#86303f"/>`).join('');
  s+=`<g transform="translate(160,1250)"><path d="M0 -520 L170 -120 L80 -120 L210 180 L-210 180 L-80 -120 L-170 -120Z" fill="#1f7a3a" ${sw(9)}/><rect x="-40" y="180" width="80" height="120" fill="#6a3a1a" ${sw(8)}/>${[[-60,-200,'#ffd23f'],[60,-60,'#3aa0ff'],[-90,80,'#ff6b6b'],[100,120,'#ffd23f']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="22" fill="${c}" ${sw(5)}/>`).join('')}<path d="M0 -580 l18 40 l44 4 l-34 28 l10 44 l-38 -24 l-38 24 l10 -44 l-34 -28 l44 -4Z" fill="${YEL}" ${sw(6)}/></g>`;
  s+=snow(30,60,7,'#ffe9ef');
  return s+`<rect x="-200" y="1780" width="1480" height="500" fill="#5a3a26" ${sw(8)}/>`}
function table(){let s=`<rect x="-100" y="1500" width="1280" height="70" fill="#fff6e0" ${sw(9)}/><path d="M-100 1570 L1180 1570 L1180 1900 L-100 1900Z" fill="#d8282e" ${sw(9)}/>`;
  s+=`<ellipse cx="540" cy="1490" rx="140" ry="40" fill="#fff" ${sw(7)}/><path d="M440 1480 Q540 1380 640 1480Z" fill="#c9782e" ${sw(7)}/>`;
  return s}
function newspaper(x,y,s,p){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) rotate(-4) scale(${s*k})"><rect x="-300" y="-380" width="600" height="760" fill="#f2ecd8" ${sw(10)}/><text x="0" y="-290" text-anchor="middle" font-family="serif" font-weight="bold" font-size="62" fill="${OUT}">The New York Times</text><path d="M-260 -260 H260" ${sw(6)}/><text x="0" y="-205" text-anchor="middle" font-family="Anton" font-size="44" fill="${OUT}">1927</text>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="-260" y="${-150+i*34}" width="${i%3==2?260:520}" height="14" fill="#b8b2a0"/>`).join('')}<rect x="-80" y="140" width="340" height="210" fill="#fff" ${sw(6)}/><g transform="translate(90,340) scale(.22)">${SANTA({x:0,y:0,s:1,smile:1})}</g>${[0,1,2,3].map(i=>`<rect x="-260" y="${150+i*50}" width="150" height="14" fill="#b8b2a0"/>`).join('')}</g>`}
function easel(x,y,p){let s=`<g transform="translate(${x},${y})"><path d="M-200 450 L-60 -350 M200 450 L60 -350 M0 -380 L0 470" ${sw(16)}/><rect x="-260" y="-340" width="520" height="560" fill="#fff6e0" ${sw(10)}/>`;
  s+=`<g opacity="${p}"><rect x="-230" y="-310" width="460" height="500" fill="#2a3a6a"/><g transform="translate(0,170) scale(.36)">${SANTA({x:0,y:0,s:1,smile:1,arms:[60,60]})}</g></g>`;
  return s+`</g>`}
const ARCH=o=>person(Object.assign({skin:'#f1c4a0',hair:'#8a8a8a',hs:'bald',glasses:true,coat:'#5a6a8a',cs:'suit',tie:'#d8282e',pants:'#2a3550'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#6a3a1a',hs:'long',fem:true,coat:'#ffd23f',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'messy',coat:'#3aa0ff',cs:'sweater',pants:'#2a2a3a',glasses:true},o));
const HOOKSC=(lt)=>xmasRoom()+SANTA({x:420,y:1760,s:1.05,shock:.4+.2*Math.sin(T*3),arms:[30,150],elbows:[20,-60],look:.6})+bottle(820,1350,1.0,8+Math.sin(T*2)*4)+exclaim(820,900,(lt-.4)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.12,560,1300],[A(10)-.2,1.0,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(10)-.08,tr:'zoom',cam:[[0,1.0,540,1300],[2.2,1.06,540,1300]],draw:(lt)=>{let s=xmasRoom();
   s+=F1({x:250,y:1600,s:.75,talk:1,arms:[40,150],elbows:[10,-60],look:.5})+F2({x:540,y:1600,s:.75,smile:.6,look:-.3})+F3({x:830,y:1600,s:.75,smile:.3,look:-.5})+table();
   return s+bubble(560,900,'¡Es por Coca-Cola!',(lt-.2)/.3,62,'left')}},
 {at:A(16)-.1,tr:'flash',cam:[[0,1.15,540,1300],[2,1.05,540,1300]],draw:(lt)=>{let s=xmasRoom()+bottle(540,1300,1.2,0);
   s+=`<g opacity="${cl(lt/.2)}"><path d="M300 1000 L780 1600 M780 1000 L300 1600" stroke="${RED}" stroke-width="44" stroke-linecap="round"/></g>`;
   return s+UST(540,820,'¡MENTIRA!',cl((lt-.05)/.3),RED,140,-8)}},
 {at:A(19)-.1,tr:'slide',cam:[[0,1.0,540,1250],[3.4,1.08,540,1250]],draw:(lt)=>{let s=sky('g_lamp')+easel(560,1250,cl((lt-.4)/.8));
   return s+sticker(540,1740,'ANUNCIOS DE 1931',100,YEL,OUT,-3,(lt-(A(24)-A(19)))/.3)}},
 {at:A(25)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[4.6,1.1,540,1150]],draw:(lt)=>{let s=sky('g_wall');
   s+=calendarPages(260,880,'1927',RED)+newspaper(600,1280,1.05,(lt-.4)/.4);
   return s+sticker(540,1760,lt<A(35)-A(25)?'4 AÑOS ANTES':'«TRAJE ROJO Y BARBA BLANCA»',lt<A(35)-A(25)?100:74,YEL,OUT,3,(lt-.2)/.3)}},
 {at:A(42)-.1,tr:'flash',cam:[[0,1.25,540,1150],[2,1.12,540,1250]],draw:(lt)=>{let s=xmasRoom()+SANTA({x:540,y:1780,s:1.25,smile:1,arms:[40,40],elbows:[-20,-20]});
   return s+UST(540,1700,'LO DE SIEMPRE',cl(lt/.3),'#2a9a4a',110,-6)}},
 {at:A(46)-.1,tr:'iris',cam:[[0,1.0,540,1250],[4,1.08,540,1250]],draw:(lt)=>{let s=sky('g_lamp');
   for(let i=0;i<3;i++)for(let j=0;j<4;j++)s+=`<rect x="${60+j*250}" y="${760+i*230}" width="220" height="190" fill="#c9a26a" ${sw(7)}/><rect x="${130+j*250}" y="${820+i*230}" width="80" height="34" fill="#fff6e0" ${sw(4)}/>`;
   s+=`<rect x="-200" y="1460" width="1480" height="700" fill="#5a3a26" ${sw(8)}/>`+ARCH({x:540,y:1820,s:.95,talk:lt>A(53)-A(46)?1:0,arms:[150,20],elbows:[-60,10],look:0});
   return s+bubble(560,820,'¡El rojo no fue idea nuestra!',(lt-(A(53)-A(46)))/.3,58,'left')+sticker(540,1700,'EL ARCHIVERO DE COCA-COLA',76,YEL,OUT,3,(lt-.2)/.3)}},
 {at:A(59)-.1,tr:'zoom',cam:[[0,1.0,540,1300],[4,1.18,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+SANTA({x:540,y:1850,s:1.25,smile:1,arms:[150,150],elbows:[-70,-70]});
   for(let i=0;i<5;i++){const u=(T*.4+i*.2)%1;s+=`<text x="${200+i*170}" y="${1500-u*500}" font-size="80" opacity="${1-u}" text-anchor="middle">❤</text>`}
   return s+sticker(540,1720,'LA CARA DE ABUELITO',96,YEL,OUT,-3,(lt-(A(65)-A(59)))/.3)}},
 {at:A(70)-.1,tr:'slide',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=xmasRoom()+phone(300,1150,.9,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,talk:1,arms:[40,150],elbows:[10,-60],look:-.5})+F2({x:900,y:1820,s:.55,smile:1,look:-.5});
   return s+sticker(540,800,'PARA LA CENA DE NOCHEBUENA',76,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(79)-.1,tr:'zoom',cam:[[0,1.0,540,1300],[2.4,1.06,540,1300]],draw:(lt)=>{let s=xmasRoom();
   s+=F1({x:250,y:1600,s:.75,talk:1,arms:[40,150],elbows:[10,-60],look:.5})+F2({x:540,y:1600,s:.75,smile:.6,look:-.3})+F3({x:830,y:1600,s:.75,smile:.3,look:-.5})+table();
   return s+bubble(560,900,'Papá Noel es rojo por…',(lt-.2)/.3,58,'left')}},
 {at:A(88)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.12,560,1300]],draw:(lt)=>HOOKSC(lt+.5)},
];
