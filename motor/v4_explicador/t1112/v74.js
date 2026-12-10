// PV74 · El agujerito del capuchón del boli (ISO 11540)
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const HOOK={end:TW('Está')-.05};
SHAKES=[[TW('tapar'),.35,9]];

// capuchón vertical; la punta (con el agujero) arriba
function cap(x,y,s,p,lt,hole=0,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  g+=D('M-60 260 L-60 -170 Q-60 -240 0 -250 Q60 -240 60 -170 L60 260',p,9);
  g+=D('M-60 260 H60',cl(p*1.5-.4),9);
  g+=D('M60 -120 H95 Q110 -120 110 -100 V140 Q110 170 90 175',cl(p*1.4-.4),8);// clip
  g+=D('M-30 -150 V220',cl(p*1.6-.7),4,undefined,'opacity=".35"');
  const hr=16+hole*6;g+=fillin(`<circle cx="0" cy="-205" r="${hr}" fill="${hole?ACC:BG}" stroke="${FG}" stroke-width="6"/>`,cl(p*2-1));
  return g+'</g>'}
function pen(x,y,s,p,lt){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=D('M-40 -200 L-40 380 L0 470 L40 380 L40 -200',p,8)+D('M-40 380 H40',cl(p*1.5-.5),6)+D('M0 470 V500',cl(p*2-1),8);
  return g+'</g>'+cap(x,y-330*s,s,p,lt,0)}
function head(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s})">${D('M-120 -300 Q60 -340 120 -180 Q140 -120 170 -60 Q180 -40 150 -30 L150 10 Q170 30 150 50 Q150 120 60 120 L40 240',p,9)}${D('M-120 -300 Q-230 -200 -200 0 Q-180 120 -120 240',cl(p*1.3-.3),9)}${fillin(`<circle cx="80" cy="-150" r="12" fill="${FG}"/>`,cl(p*2-1))}</g>`}
function airway(x,y,s,p,lt,blocked=0,flow=1){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=D('M-70 -420 V80 Q-70 160 -170 260 M70 -420 V80 Q70 160 170 260',p,10);
  for(let i=0;i<9;i++)g+=D(`M-70 ${-380+i*50} H70`,cl(p*1.6-.6-i*.04),4,undefined,'opacity=".3"');
  // flujo de aire
  for(let i=0;i<5;i++){const yy=-440+((lt*260*flow+i*110)%560);const stop=blocked?Math.min(yy,-130):yy;if(!blocked||yy<-140)g+=`<path d="M-10 ${stop} l10 26 l10 -26" fill="none" stroke="${ACC}" stroke-width="7" stroke-linecap="round" opacity="${p}"/>`}
  if(blocked>0)g+=`<g transform="translate(0,${lerp(-560,-100,eo(blocked))}) scale(.42)">${cap(0,0,1,1,lt,0)}</g>`;
  return g+'</g>'}
function flowThrough(x,y,s,p,lt){let g=cap(x,y,s,p,lt,1);for(let i=0;i<6;i++){const k=((lt*1.2+i/6)%1);const yy=y-205*s-260+k*520;const op=Math.sin(k*Math.PI);g+=`<path d="M${x-12} ${yy} l12 22 l12 -22" fill="none" stroke="${ACC}" stroke-width="8" stroke-linecap="round" opacity="${op*p}"/>`}return g}
function seal(x,y,s,p,txt){if(p<=0)return'';const k=back(p)*s;return `<g transform="translate(${x},${y}) rotate(-10) scale(${k})"><rect x="-230" y="-70" width="460" height="120" rx="14" fill="none" stroke="${ACC}" stroke-width="10"/>${tx(0,22,txt,78,1,ACC)}</g>`}
function timeline(p,lt){let g=D('M160 1150 H920',p,8);g+=fillin(`<circle cx="160" cy="1150" r="18" fill="${FG}"/>`,p)+fillin(`<circle cx="920" cy="1150" r="18" fill="${FG}"/>`,cl(p*2-1));
  g+=tx(160,1250,'1970',72,p)+tx(920,1250,'1984',72,cl(p*2-1));return g}
function dots(p,lt){let g='';for(let i=0;i<9;i++){const x=300+(i%3)*240,y=880+Math.floor(i/3)*220;const q=cl(lt/.12-i*.6);g+=q>0?`<g transform="translate(${x},${y}) scale(${back(q)})">${C(0,-50,30,1,7)}${D('M-55 70 Q-55 0 0 0 Q55 0 55 70',1,7)}</g>`:''}return g}
function chart(p,lt){let g=D('M160 760 V1400 H940',p,7);const pts=[[200,830],[330,800],[460,860],[560,1100],[680,1290],[820,1330],[920,1340]];
  let d='M'+pts.map(q=>q.join(' ')).join(' L');g+=D(d,cl((lt-.3)/1.4),12,ACC);g+=mono(200,1460,'ANTES',34,p,FG,'start')+mono(920,1460,'DESPUÉS',34,p,FG,'end');return g}

SCENES=[
 {at:0,big:['ESE AGUJERITO','DE TU BOLI…'],hi:'AGUJERITO',dark:true,z:[1.35,1.15],cy:980,draw:(p,lt)=>cap(540,1150,1.5,1,lt,cl(lt/.4))+(lt>.4?ring(540,1150-205*1.5,60,lt):'')},
 {at:TW('Está')-.05,big:['ES PARA','RESPIRAR'],hi:'RESPIRAR',dark:true,draw:(p,lt)=>flowThrough(540,1200,1.3,p,lt)},
 {at:TW('Fíjate'),label:'01 · EL DETALLE',big:['LA PUNTA DEL','CAPUCHÓN'],hi:'PUNTA',z:[1,1.7],cx:540,cy:972,draw:(p,lt)=>pen(540,1466,.8,p,lt)},
 {at:TW('Mucha'),label:'01 · EL DETALLE',big:['LO MORDEMOS','AL PENSAR'],hi:'MORDEMOS',draw:(p,lt)=>head(470,1150,1.25,p)+`<g transform="translate(${720+Math.sin(lt*5)*6},1140) rotate(-70) scale(.55)">${D('M-40 -200 L-40 380 L0 470 L40 380 L40 -200',p,10)}${cap(0,-330,1,p,lt,0)}</g>`},
 {at:TW('veces')-.25,label:'02 · EL PELIGRO',big:['Y A VECES…','SE LO TRAGAN'],hi:'TRAGAN',dark:true,draw:(p,lt)=>`<g transform="translate(540,${lerp(820,1350,ease(lt/2.6))}) rotate(${lt*140}) scale(.7)">${cap(0,0,1,p,lt,0)}</g>`},
 {at:TW('tráquea')-.72,label:'02 · EL PELIGRO',big:['PUEDE TAPAR','EL AIRE'],hi:'AIRE',dark:true,draw:(p,lt)=>airway(540,1240,1,p,lt,cl((lt-.6)/.9))+cross(820,860,1.2,cl((lt-1.8)/.4))},
 {at:TW('existe')-.42,label:'03 · LA NORMA',big:['UNA NORMA','MUNDIAL'],hi:'NORMA',draw:(p,lt)=>doc(540,1140,1,p,6)+seal(540,1200,1,cl((lt-1.7)/.4),'ISO 11540')},
 {at:TW('Obliga'),label:'03 · LA NORMA',big:['DEBE DEJAR','PASAR AIRE'],hi:'AIRE',dark:true,z:[1,1.08],draw:(p,lt)=>flowThrough(540,1200,1.3,p,lt)},
 {at:TW('Como'),label:'03 · LA NORMA',big:['COMO MÍNIMO'],hi:'MÍNIMO',draw:(p,lt)=>tx(540,1200,Math.round(8*eo(lt/.9)),420,1)+mono(540,1330,'LITROS POR MINUTO',46,cl(lt/.5))},
 {at:TW('funciona')-.12,label:'04 · ¿FUNCIONA?',big:['Y FUNCIONA'],hi:'FUNCIONA',dark:true,draw:(p,lt)=>check(540,1120,3.2,p)},
 {at:TW('Reino')-.3,label:'04 · ¿FUNCIONA?',big:['REINO UNIDO'],hi:'',draw:(p,lt)=>timeline(cl(lt/1.6),lt)},
 {at:TW('nueve'),label:'04 · ¿FUNCIONA?',big:['9 NIÑOS'],hi:'9',dark:true,draw:(p,lt)=>dots(p,lt)},
 {at:TW('casos')-1.68,label:'04 · ¿FUNCIONA?',big:['LOS CASOS','SE DESPLOMAN'],hi:'DESPLOMAN',draw:(p,lt)=>chart(p,lt)},
 {at:TW('diminuto')-.62,label:'05 · EL GIRO',big:['UN AGUJERO QUE','SALVA VIDAS'],hi:'VIDAS',dark:true,z:[1.05,1.2],cy:900,draw:(p,lt)=>cap(540,1180,1.4,p,lt,1)+`<circle cx="540" cy="${1180-205*1.4}" r="${70+10*Math.sin(lt*5)}" fill="${ACC}" opacity=".25"/>`},
 {at:TW('Mándaselo'),label:'COMPÁRTELO',big:['MÁNDASELO A','QUIEN SIEMPRE','MUERDE EL BOLI'],hi:'MÁNDASELO',draw:(p,lt)=>share(540,1220,1.3,p)},
 {at:TW('sabías')-.17,label:'TU TURNO',big:['¿LO','SABÍAS?'],hi:'SABÍAS?',dark:true,draw:(p,lt)=>btn(370,1200,'SÍ',cl((lt-.8)/.4),true)+btn(710,1200,'NO',cl((lt-1.3)/.4),false)},
];
