// PV113 · Mito de temporada: los renos de Papá Noel (con cuernos en Navidad) casi seguro son hembras.
// El reno es el único ciervo en el que las hembras también tienen cornamenta. Los machos adultos la pierden entre finales de noviembre y diciembre;
// las hembras (preñadas) la conservan todo el invierno hasta el parto en primavera (mayo). Los machos castrados la conservan hasta febrero-marzo.
// Fuentes: Almanac («Why Santa's reindeer are female»), KSDK/VERIFY (San Diego Zoo, Alaska Dept. of Fish and Game, Univ. of Alaska Fairbanks, Craig Roberts — Univ. of Stirling), Live Science.
const CHIP='PASÓ DE VERDAD · MITOS';
const A=i=>WORDS[i].s;
const KEY=['hembras.','único','ciervo','hembras','cuernos.','machos','pierden','Navidad.','invierno,','primavera.','Nochebuena…','hembra.','castrado,','febrero.','Rodolfo','cuñado…','machos.'];
const HOOK={end:A(10)-.05,y:110,lines:[['LOS RENOS DE PAPÁ NOEL',WHITE,96],['SON HEMBRAS',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(28),.3,10],[A(63),.3,10],[A(73),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SR='#d8282e';
const SANTA=o=>person(Object.assign({skin:'#f6c9a8',hair:'#fff',hs:'short',beard:'#fff',must:'#fff',coat:SR,cs:'coat',belt:true,pants:SR,shoes:'#1a1a1a',hat:'beanie',hatc:SR,nose:'#e88'},o));
const CUN=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',glasses:true,must:'#3a2a1a',coat:'#2a8a4a',cs:'sweater',pants:'#2a2a3a'},o));
// reno de perfil: o.ant 0..1 cornamenta, o.drop 0..1 se cae, o.nose nariz roja, o.walk patas
function antlers(col='#e8dcc0'){return `<path d="M220 -390 Q200 -470 150 -510 M200 -445 L150 -450 M175 -480 L130 -470 M240 -390 Q270 -480 330 -520 M268 -455 L315 -445 M295 -490 L345 -480" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M220 -390 Q200 -470 150 -510 M200 -445 L150 -450 M175 -480 L130 -470 M240 -390 Q270 -480 330 -520 M268 -455 L315 -445 M295 -490 L345 -480" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round"/>`}
function rd(x,y,s,o={}){const ph=o.ph||0;const lg=o.walk===false?0:Math.sin(T*8+ph)*22;let g=`<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><ellipse cx="0" cy="6" rx="200" ry="22" fill="#000" opacity=".2"/>`;
  [[-110,lg],[-60,-lg],[80,-lg],[130,lg]].forEach(([lx,a])=>{g+=`<g transform="rotate(${a} ${lx} -150)"><rect x="${lx-16}" y="-160" width="32" height="160" rx="12" fill="#8a6a4a" ${sw(7)}/></g>`});
  g+=`<ellipse cx="0" cy="-200" rx="180" ry="85" fill="${o.fur||'#9a7a5a'}" ${sw(9)}/><ellipse cx="0" cy="-170" rx="120" ry="40" fill="#e8dcc0"/>`;
  g+=`<path d="M140 -240 L200 -340 L250 -330 L210 -220Z" fill="${o.fur||'#9a7a5a'}" ${sw(8)}/>`;
  const a=o.ant==null?1:o.ant;
  if(a>0){const d=o.drop||0;g+=`<g opacity="${a}" transform="translate(${d*60},${d*d*520}) rotate(${d*70} 230 -390)">${antlers()}</g>`}
  g+=`<ellipse cx="250" cy="-350" rx="70" ry="44" fill="${o.fur||'#9a7a5a'}" ${sw(8)}/><circle cx="240" cy="-365" r="10" fill="${OUT}"/>`;
  g+=o.nose?`<circle cx="318" cy="-342" r="${30+4*Math.sin(T*8)}" fill="#ff5a5a" opacity=".45"/><circle cx="314" cy="-342" r="20" fill="#ff2a2a" ${sw(5)}/>`:`<circle cx="312" cy="-340" r="16" fill="${OUT}"/>`;
  return g+'</g>'}
function sled(x,y,s,inner=''){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-320 0 H300 Q360 0 370 -50" fill="none" stroke="${OUT}" stroke-width="22" stroke-linecap="round"/><path d="M-300 -20 L-300 -110 L280 -110 L300 -20Z" fill="#8a5a34" ${sw(9)}/>${inner}<path d="M-300 -60 H300" stroke="#5a3a22" stroke-width="6"/></g>`}
function snowland(night){let s=sky(night?'g_night':'g_polar');if(night)s+=stars(60,900,3)+moon(860,330,90);
  s+=mountains(1150,'#c9d8ea',true,2,1,1)+`<rect x="-200" y="1400" width="1480" height="900" fill="#eef4fb"/>`;
  s+=pine(-20,1500,1.2,'#1f5a3a',true)+pine(1080,1520,1.3,'#1f5a3a',true);return s+snow(50,120,5)}
function spring(){let s=sky('g_day')+sun(860,330,100)+clouds(420,'#fff',.8,4,14,2);
  s+=`<rect x="-200" y="1400" width="1480" height="900" fill="#7cc86a"/>`;
  for(let i=0;i<14;i++){const x=(i*97)%1080,y=1460+(i*53)%380;s+=`<circle cx="${x}" cy="${y}" r="14" fill="${['#ffd23f','#ff7ab8','#fff'][i%3]}" ${sw(4)}/>`}
  return s}
function calPage(x,y,s,top,big,col=RED,p=1){if(p<=0)return '';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k}) rotate(4)"><rect x="-160" y="-190" width="320" height="380" rx="20" fill="#fff" ${sw(10)}/><rect x="-160" y="-190" width="320" height="110" rx="20" fill="${col}" ${sw(10)}/>${txt(0,-112,top,64,'#fff','Anton',0)}${txt(0,90,big,150,OUT,'Anton',0)}</g>`}
const HOOKSC=(lt)=>snowland(true)+sled(880,1660,1.05,SANTA({x:0,y:-60,s:.55,smile:1,arms:[150,30]}))+rd(380,1650,.95,{ph:0})+rd(110,1690,.8,{ph:1.5})+exclaim(880,820,(lt-.5)/.3,'!');

const SCENES=[
 {at:0,cam:[[0,1.1,540,1250],[A(10)-.2,1.0,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(10)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(24)-A(10),1.06,540,1200]],draw:(lt)=>{let s=snowland();
   s+=rd(230,1600,.75,{ph:0,walk:false})+rd(850,1600,.75,{ph:1,walk:false,flip:true,fur:'#8a6a4a'});
   s+=sticker(250,1100,'HEMBRA',84,'#ff7ab8',OUT,-5,(lt-(A(19)-A(10)))/.3)+sticker(830,1100,'MACHO',84,'#3aa0ff',OUT,5,(lt-(A(19)-A(10)))/.3);
   return s+sticker(540,1700,'EL ÚNICO CIERVO',100,YEL,OUT,-3,(lt-(A(14)-A(10)))/.3)}},
 {at:A(24)-.1,tr:'flash',cam:[[0,1.15,560,1200],[A(33)-A(24),1.05,540,1200]],draw:(lt)=>{let s=snowland();const d=cl((lt-(A(28)-A(24)))/.7);
   s+=rd(480,1620,1.15,{walk:false,drop:d,fur:'#8a6a4a'});
   s+=calPage(860,820,.8,'NOV',`DIC`,RED,cl((lt-(A(30)-A(24)))/.3));
   return s+sticker(540,1640,'LOS MACHOS LOS PIERDEN',84,YEL,OUT,3,(lt-(A(27)-A(24)))/.3)}},
 {at:A(33)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(37)-A(33),1.06,540,1150]],draw:(lt)=>{let s=snowland(true);
   s+=rd(420,1660,1.1,{walk:false,ant:0,fur:'#8a6a4a'})+calPage(800,900,.85,'DICIEMBRE','24',RED,cl((lt-.1)/.3));
   return s+UST(640,1330,'¡SIN CUERNOS!',cl((lt-.4)/.3),RED,90,-8)}},
 {at:A(37)-.1,tr:'zoom',cam:[[0,1.05,540,1200],[A(44)-A(37),1.0,540,1200]],draw:(lt)=>{let s=snowland()+snow(80,220,9);
   s+=rd(500,1640,1.1,{ph:.5});
   return s+sticker(540,1000,'TODO EL INVIERNO',100,'#ff7ab8',OUT,-4,(lt-(A(40)-A(37)))/.3)}},
 {at:A(44)-.1,tr:'iris',cam:[[0,1.0,540,1200],[A(51)-A(44),1.06,540,1220]],draw:(lt)=>{let s=spring();
   s+=rd(380,1620,.95,{walk:false})+rd(760,1660,.45*back(cl((lt-(A(46)-A(44)))/.4)),{ant:0,ph:2,walk:false,fur:'#b08a6a'});
   return s+sticker(540,1000,'CRÍAS EN PRIMAVERA',96,YEL,OUT,3,(lt-(A(48)-A(44)))/.3)}},
 {at:A(51)-.1,tr:'flash',cam:[[0,1.0,540,1250],[A(59)-A(51),1.35,560,1300]],draw:(lt)=>{let s=HOOKSC(lt).replace(exclaim(880,820,(lt-.5)/.3,'!'),'');
   return s+calPage(860,880,.7,'NOCHEBUENA','24',RED,cl((lt-(A(57)-A(51)))/.3))}},
 {at:A(59)-.1,tr:'zoom',cam:[[0,1.3,520,1300],[A(64)-A(59),1.25,520,1300]],draw:(lt)=>{let s=snowland(true)+rd(440,1650,1.1,{ph:0});
   return s+UST(560,1000,'¡HEMBRA!',cl((lt-(A(62)-A(59)))/.3),'#ff3a8a',140,-8)}},
 {at:A(64)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(73)-A(64),1.06,540,1200]],draw:(lt)=>{let s=snowland();
   s+=rd(500,1620,1.0,{walk:false,fur:'#8a6a4a'})+calPage(860,880,.7,'HASTA','FEB',RED,cl((lt-(A(71)-A(64)))/.3));
   return s+sticker(540,1640,'O UN MACHO CASTRADO',90,YEL,OUT,-3,(lt-(A(65)-A(64)))/.3)}},
 {at:A(73)-.1,tr:'iris',cam:[[0,1.25,580,1250],[A(75)-A(73),1.15,560,1250]],draw:(lt)=>{let s=snowland(true)+rays(760,1300,'#ffb3b3',.25,16,T*.4);
   s+=rd(470,1650,1.15,{nose:true,ph:0});
   return s+UST(540,860,'RODOLFO TAMBIÉN',cl((lt-.3)/.3),'#ff3a8a',96,-6)}},
 {at:A(75)-.1,tr:'flash',cam:[[0,1,540,1150],[A(79)-A(75),1.05,540,1150]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#7a2a3a"/>`+snow(30,60,7,'#ffe9ef')+`<rect x="-200" y="1780" width="1480" height="500" fill="#5a3a26" ${sw(8)}/>`;
   s+=phone(300,1180,.9,lt/.35,'ENVIAR')+CUN({x:770,y:1800,s:.75,smile:.6,arms:[150,12],elbows:[-70,5],look:-.3});
   return s+sticker(540,800,'A TU CUÑADO',120,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(79)-.1,tr:'zoom',cam:[[0,1,540,1150],[A(85)-A(79),1.05,540,1150]],draw:(lt)=>snowland(true)+rd(800,1740,.6,{ph:0})+choice(540,980,'MACHOS','HEMBRAS',cl(lt/.4))},
 {at:A(85)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.1,540,1250]],draw:(lt)=>HOOKSC(lt+.6)},
];
