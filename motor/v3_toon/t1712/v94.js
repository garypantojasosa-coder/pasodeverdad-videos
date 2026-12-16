// PV94 · Ferdinand Waldo Demara, «el gran impostor»: durante la guerra de Corea se hizo pasar por el cirujano canadiense Joseph Cyr a bordo del destructor HMCS Cayuga.
// Al subir soldados heridos, leyó a toda prisa sus libros de cirugía y operó; sacó una bala del pecho de uno de ellos, que sobrevivió. La prensa contó la hazaña,
// el verdadero Dr. Cyr (Grand Falls, Nuevo Brunswick) la leyó y le descubrieron. La Marina canadiense no presentó cargos y lo devolvió a EE. UU.
// Fuentes: Legion Magazine («Playing doctor aboard ship»), War History Online («The Great Impostor»), Wikipedia (Ferdinand Waldo Demara), TIME 1952 («Medicine: All at Sea»)
const CHIP='PASÓ DE VERDAD · ENGAÑOS';
const A=i=>WORDS[i].s;
const KEY=['operó','heridos','guerra…','médico.','Corea.','Demara','pasar','Joseph Cyr,','cirujano','barco','canadiense.','heridos.','camarote,','prisa','libro','cirugía…','operar.','bala','pecho.','sobrevive.','pillaron?','periódicos…','verdadero','Cyr.','Mándaselo','YouTube…','operar'];
const HOOK={end:A(13)-.05,y:110,lines:[['OPERÓ A SOLDADOS',WHITE,104],['EN PLENA GUERRA…',WHITE,104],['¡Y NO ERA MÉDICO!',YEL,128]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(9),.4,10],[A(64),.3,8],[A(85),.4,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const DEM=o=>person(Object.assign({skin:'#f0c4a0',hair:'#2a1a10',hs:'short',coat:'#f4f6f8',cs:'labcoat',pants:'#2a3550',shoes:'#222'},o));
const DEMU=o=>person(Object.assign({skin:'#f0c4a0',hair:'#2a1a10',hs:'short',coat:'#1f2b4a',cs:'uniform',pants:'#1f2b4a',epaulet:true,shoes:'#111'},o));
const CYR=o=>person(Object.assign({skin:'#e8b890',hair:'#6a4a2a',hs:'wavy',coat:'#7a5a3a',cs:'suit',pants:'#3a3a4a',tie:true,glasses:true},o));
const SOL=o=>person(Object.assign({skin:'#d8a070',hair:'#3a2a1a',hs:'short',coat:'#5a6a3a',cs:'uniform',pants:'#4a5a30'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
// destructor gris de perfil, base en y
function destroyer(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-520 -40 L470 -40 L560 -90 L520 40 L-480 40Z" fill="#7a8696" ${sw(10)}/><path d="M-480 40 L520 40 L500 70 L-460 70Z" fill="#a83a3a" ${sw(8)}/>`;
  g+=`<rect x="-120" y="-170" width="260" height="130" fill="#9aa4b4" ${sw(8)}/><rect x="-60" y="-260" width="140" height="90" fill="#aab4c4" ${sw(8)}/><rect x="-40" y="-240" width="100" height="30" fill="#bfe6ff" ${sw(5)}/>`;
  g+=`<path d="M10 -260 V-400 M-40 -360 H60" ${sw(8)}/><rect x="180" y="-130" width="70" height="90" fill="#6a7484" ${sw(7)}/>${smoke(215,-150,4,3,'#5a5460')}`;
  g+=`<rect x="320" y="-80" width="90" height="40" fill="#6a7484" ${sw(6)}/><path d="M410 -64 H500" stroke="${OUT}" stroke-width="14"/><rect x="-400" y="-80" width="90" height="40" fill="#6a7484" ${sw(6)}/><path d="M-400 -64 H-490" stroke="${OUT}" stroke-width="14"/>`;
  g+=`<text x="-250" y="20" font-family="Anton" font-size="56" fill="#fff">218</text>`;
  return g+'</g>'}
function book(x,y,s,flip=0,title='CIRUGÍA'){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-300 -180 Q-150 -220 0 -170 Q150 -220 300 -180 L300 180 Q150 140 0 190 Q-150 140 -300 180Z" fill="#fffaf0" ${sw(9)}/><path d="M0 -170 V190" ${sw(6)}/>`;
  for(let i=0;i<6;i++)g+=`<rect x="-260" y="${-120+i*48}" width="${200-(i%3)*30}" height="12" rx="6" fill="#b8a888"/><rect x="40" y="${-120+i*48}" width="${210-(i%2)*40}" height="12" rx="6" fill="#b8a888"/>`;
  g+=`<path d="M-200 60 q40 -60 80 0 q40 60 80 0" fill="none" stroke="${RED}" stroke-width="8"/>`;
  const f=(flip%1);g+=`<path d="M0 -170 Q${150*Math.cos(f*Math.PI)} -210 ${300*Math.cos(f*Math.PI)} -180 L${300*Math.cos(f*Math.PI)} 180 Q${150*Math.cos(f*Math.PI)} 140 0 190Z" fill="#fff" ${sw(6)} opacity=".95"/>`;
  return g+`<rect x="-160" y="210" width="320" height="70" rx="10" fill="${RED}" ${sw(6)}/><text x="0" y="262" text-anchor="middle" font-family="Anton" font-size="52" fill="#fff">${title}</text></g>`}
function opTable(x,y,s,o={}){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-360" y="40" width="720" height="40" fill="#c8d0dc" ${sw(8)}/><path d="M-300 80 V260 M300 80 V260" ${sw(14)}/>${lying(60,10,1,Object.assign({skin:'#d8a070',hair:'#3a2a1a',hs:'short',eyes:'closed',noBlink:true},o),'#8ac8b8')}</g>`}
function lamp(x,y){return `<g transform="translate(${x},${y})"><path d="M0 -400 V-140" ${sw(10)}/><path d="M-170 -60 Q0 -220 170 -60Z" fill="#dfe6ee" ${sw(9)}/><ellipse cx="0" cy="-60" rx="150" ry="26" fill="#fffbe0" ${sw(6)}/></g>`}
function tweezers(x,y,s,bullet=true){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-25)"><path d="M-12 0 L-4 -260 M12 0 L4 -260" stroke="#c0c8d0" stroke-width="16" stroke-linecap="round"/><path d="M-12 0 L-4 -260 M12 0 L4 -260" fill="none" stroke="${OUT}" stroke-width="4"/>${bullet?`<path d="M-16 6 Q0 -10 16 6 L14 50 L-14 50Z" fill="#c8963a" ${sw(5)}/>`:''}</g>`}
function newspaper(x,y,s,rot=0,p=1){if(p<=0)return'';const k=back(p);let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s*k})"><rect x="-300" y="-380" width="600" height="760" fill="#f4efe2" ${sw(9)}/>`;
  g+=`<text x="0" y="-300" text-anchor="middle" font-family="Anton" font-size="56" fill="${OUT}">THE DAILY NEWS</text><path d="M-270 -280 H270" ${sw(5)}/>`;
  g+=`<text x="0" y="-180" text-anchor="middle" font-family="Anton" font-size="92" fill="${RED}">¡MÉDICO</text><text x="0" y="-80" text-anchor="middle" font-family="Anton" font-size="92" fill="${RED}">HÉROE!</text>`;
  g+=`<rect x="-260" y="-30" width="240" height="220" fill="#cfc8b8" ${sw(6)}/><g transform="translate(-140,100) scale(.32)"><g transform="translate(0,560)">${head({skin:'#f0c4a0',hair:'#2a1a10',hs:'short',smile:1})}</g></g>`;
  for(let i=0;i<8;i++)g+=`<rect x="10" y="${-20+i*36}" width="${250-(i%3)*30}" height="14" fill="#a8a090"/>`;
  for(let i=0;i<3;i++)g+=`<rect x="-260" y="${230+i*36}" width="${520-(i%2)*80}" height="14" fill="#a8a090"/>`;
  return g+'</g>'}
function laptop(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-260" width="400" height="260" rx="16" fill="#2a2e3a" ${sw(9)}/><rect x="-176" y="-236" width="352" height="212" fill="#fff"/><rect x="-60" y="-170" width="120" height="84" rx="22" fill="#ff2b2b"/><path d="M-16 -150 L24 -128 L-16 -106Z" fill="#fff"/><path d="M-250 0 H250 L220 40 H-220Z" fill="#9aa0ac" ${sw(8)}/></g>`}
const SEA=()=>sky('g_night')+moon(820,640,90)+stars(50,1100,6)+waves(1450,24,.012,1.2,'#1c3a5a',1)+waves(1520,30,.01,1.6,'#16304c',1,2);
function surgery(lt){let s=sky('g_hosp')+lampCone(540,600,700,.5)+lamp(680,760)+opTable(700,1430,.95,{});
  s+=DEM({x:230,y:1880,s:.85,look:.6,shock:.15,arms:[20,120],elbows:[10,80]})+tweezers(820,1330,.9,false);
  return s+`<g transform="translate(900,1050)"><circle r="70" fill="${YEL}" ${sw(8)}/><text y="36" text-anchor="middle" font-family="Anton" font-size="100" fill="${OUT}">?</text></g>`}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1300],[A(13)-.2,1.0,540,1300]],draw:(lt)=>surgery(lt)},
 {at:A(13)-.08,tr:'zoom',cam:[[0,1.0,540,1300],[2.6,1.08,540,1300]],draw:(lt)=>{let s=SEA()+destroyer(540,1440,1.0);
   return s+sticker(540,1700,'GUERRA DE COREA',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:A(16)-.1,tr:'slide',cam:[[0,1.1,540,1250],[2,1.0,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+floor(1650,'g_wood')+DEMU({x:330,y:1880,s:.9,smile:.6,look:.6,arms:[20,110],elbows:[10,60]});
   s+=paper(760,1230,440,300,5,[.8,.6,.7],'DR. JOSEPH CYR',RED,(lt-(A(23)-A(16)))/.3);
   return s+sticker(540,800,'IMPOSTOR',110,RED,'#fff',-3,(lt-(A(18)-A(16)))/.3)}},
 {at:A(25)-.1,tr:'zoom',cam:[[0,1.0,540,1350],[2.6,1.1,540,1350]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.7)+waves(1500,20,.012,1,'#2a6aa0',1)+destroyer(540,1520,1.0);
   s+=`<g transform="translate(540,1440) scale(.28)">${DEMU({x:0,y:0,s:1,smile:1,arms:[20,160],elbows:[10,40]})}</g>`;
   return s+sticker(540,1720,'CIRUJANO DEL BARCO',96,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:A(33)-.1,tr:'flash',cam:[[0,1.08,540,1300],[2.8,1.0,540,1300]],draw:(lt)=>{let s=SEA()+destroyer(700,1420,.9)+lifeboat(lerp(120,330,eo(cl(lt/2))),1530,.7,Math.sin(T*2)*3,5);
   return s+sticker(540,1720,'SOLDADOS HERIDOS',100,RED,'#fff',-3,(lt-(A(39)-A(33)))/.3)}},
 {at:A(41)-.1,tr:'iris',cam:[[0,1.0,540,1300],[2,1.1,540,1250],[A(54)-A(41),1.15,540,1250]],draw:(lt)=>{let s=sky('g_lamp')+lampCone(540,700,600,.45)+floor(1650,'g_wood');
   s+=DEM({x:540,y:1880,s:.9,shock:.6,tremble:.4,arms:[40,40],elbows:[60,60]})+book(540,1600,.55,lt*1.3)+clockFace(860,880,90,(lt*.4)%12,(lt*6)%60);
   s+=`<path d="M${420} 1010 q-8 20 0 30 q8 -10 0 -30Z" fill="#8ad0ff" ${sw(4)}/>`;
   return s+sticker(540,1720,'¡A TODA PRISA!',100,YEL,OUT,-3,(lt-(A(48)-A(41)))/.3)}},
 {at:A(55)-.1,tr:'zoom',cam:[[0,1.0,540,1350],[2.6,1.12,560,1350]],draw:(lt)=>{let s=sky('g_hosp')+lampCone(540,600,700,.55)+lamp(680,760)+opTable(700,1430,.95,{});
   s+=DEM({x:230,y:1880,s:.85,look:.6,arms:[20,120],elbows:[10,80]});const u=cl((lt-(A(62)-A(55)))/1);s+=tweezers(lerp(780,840,u),lerp(1440,1250,eo(u)),.9,u>.1);
   return s+sticker(540,1720,'UNA BALA DEL PECHO',96,YEL,OUT,-3,(lt-(A(64)-A(55)))/.3)}},
 {at:A(67)-.1,tr:'flash',cam:[[0,1.1,540,1250],[1.8,1.0,540,1250]],draw:(lt)=>{let s=sky('g_hosp')+heartMon(540,1050,1.0,1,'')+opTable(560,1530,.8,{eyes:undefined,noBlink:false,smile:1});
   return s+sticker(540,1720,'¡SOBREVIVE!',120,'#3ad66b',OUT,-3,(lt-(A(70)-A(67)))/.3)}},
 {at:A(71)-.1,tr:'slide',cam:[[0,1.15,540,1250],[1.2,1.0,540,1250]],draw:(lt)=>{let s=sky('g_night')+rays(540,1150,'#ffc8a0',.15,16,T*.4)+DEMU({x:540,y:1880,s:1,shock:1,arms:[60,60],elbows:[90,90]});
   return s+exclaim(820,1000,(lt-.2)/.3,'?')}},
 {at:A(74)-.1,tr:'zoom',cam:[[0,1.0,540,1250],[2.6,1.08,540,1250]],draw:(lt)=>sky('g_dawn')+rays(540,1250,'#fff6c8',.2,16,T*.3)+newspaper(540,1270,1.0,-3,lt/.3)},
 {at:A(83)-.1,tr:'flash',cam:[[0,1.12,540,1300],[2.2,1.0,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+floor(1650,'g_wood')+CYR({x:380,y:1880,s:.9,shock:cl((lt-.6)/.3),arms:[100,100],elbows:[60,60],look:.6})+newspaper(760,1300,.55,6,1);
   return s+sticker(540,800,'EL VERDADERO DR. CYR',80,YEL,OUT,-3,(lt-(A(87)-A(83)))/.3)+UST(540,1720,'¡DESCUBIERTO!',(lt-(A(89)-A(83)))/.3,RED,110,-8)}},
 {at:A(90)-.1,tr:'slide',cam:[[0,1,540,1000],[1.9,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F1({x:800,y:1860,s:.6,smile:1,arms:[20,120],elbows:[10,40],look:-.5})+laptop(800,1300,.65);
   return s+sticker(540,800,'AL QUE LO APRENDE TODO EN YOUTUBE',58,YEL,OUT,3,(lt-.4)/.3)}},
 {at:A(102)-.08,tr:'zoom',cam:[[0,1.0,540,1300],[2.4,1.1,540,1300]],draw:(lt)=>surgery(lt)+sticker(540,1720,'¿TE DEJARÍAS OPERAR?',90,YEL,OUT,-3,(lt-(A(105)-A(102)))/.3)},
];
