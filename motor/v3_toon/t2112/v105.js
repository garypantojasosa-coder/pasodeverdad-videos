// PV105 · Tu ojo dominante (test de Miles / del agujero con las manos).
// Brazos estirados, manos juntas formando un agujerito (triángulo), mirar un objeto lejano con los dos ojos; cerrar uno y otro:
// con el ojo dominante el objeto sigue en el agujero, con el otro se escapa. ~70 % dominancia derecha; no siempre coincide con la mano (21 % diestros con ojo izquierdo en un estudio de 10.635 personas).
// Fuentes: Cleveland Clinic («Dominant eye»), Wikipedia («Ocular dominance», test de Miles 1930 / Porta 1593), Topend Sports («Eye Dominance - Miles Test»).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['triángulo','manos','ojo','manda','agujerito.','lejano,','abiertos.','izquierdo.','ahí?','derecho.','escapa','agujero.','mantiene…','dominante.','7','10','derecho…','mano.','Mándaselo','comparad…'];
const HOOK={end:A(15)-.05,y:110,lines:[['¿QUÉ OJO MANDA',WHITE,112],['EN TU CARA?',YEL,130]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(53),.3,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0';
// pared lejana con un reloj pequeño (el «objeto lejano»); dx desplaza lo que se ve
function far(dx=0){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#2f6f6a"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200+dx*.3}" y="-200" width="90" height="2320" fill="#357a74"/>`).join('');
  s+=`<rect x="-200" y="1500" width="1480" height="700" fill="#7a5034"/>`;
  s+=`<g transform="translate(${540+dx},1010)">${clockFace(0,0,62,10,10)}<circle r="95" fill="${YEL}" opacity="${.25+.1*Math.sin(T*5)}"/></g>`;
  s+=`<rect x="${80+dx}" y="880" width="130" height="170" fill="#fff6e0" ${sw(6)}/><rect x="${860+dx}" y="900" width="120" height="120" fill="#ff9a5a" ${sw(6)}/>`;
  return s}
const TRI='M540 905 L655 1115 L425 1115Z';
function hands3(dx=0,id='t'){let g='';
  for(const sd of [-1,1]){const cx=540+sd*270;
    g+=`<path d="M${cx-sd*20} 1350 L${cx+sd*80} 2100 L${cx+sd*420} 2100 L${cx+sd*300} 1350Z" fill="#3a7bd5" ${sw(10)}/>`;
    g+=`<rect x="${cx-190}" y="1000" width="380" height="440" rx="120" fill="${SK}" ${sw(10)}/>`;
    for(let k=0;k<4;k++){const fx=cx+sd*(150-k*75)-(sd>0?0:0);g+=`<rect x="${fx-38}" y="${720+Math.abs(k-1.5)*26}" width="76" height="340" rx="38" fill="${SK}" ${sw(9)}/><rect x="${fx-22}" y="${736+Math.abs(k-1.5)*26}" width="44" height="50" rx="16" fill="#ffe3d0" ${sw(4)}/>`}
  }
  // índices que se tocan arriba y pulgares que se tocan abajo (bordes del triángulo)
  const ln=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${OUT}" stroke-width="96" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${SK}" stroke-width="78" stroke-linecap="round"/>`;
  g+=ln(330,1060,535,875)+ln(750,1060,545,875)+ln(330,1150,530,1150)+ln(750,1150,550,1150);
  g+=`<path d="M520 880 q20 -18 40 0" fill="none" stroke="#c98a6a" stroke-width="6"/><path d="M540 1120 V1180" stroke="#c98a6a" stroke-width="6"/>`;
  g+=`<defs><clipPath id="${id}"><path d="${TRI}"/></clipPath></defs><g clip-path="url(#${id})">${far(dx)}</g><path d="${TRI}" fill="none" ${sw(9)}/>`;
  return g}
function eyes(x,y,cl1,cl2,s=1){const e=(ex,c)=>c>0?`<path d="M${ex-60} ${y} Q${ex} ${y+30*c} ${ex+60} ${y}" fill="none" ${sw(10)}/>`:`<ellipse cx="${ex}" cy="${y}" rx="62" ry="44" fill="#fff" ${sw(8)}/><circle cx="${ex}" cy="${y}" r="24" fill="#3a7bd5" ${sw(5)}/><circle cx="${ex}" cy="${y}" r="10" fill="${OUT}"/>`;
  return `<g transform="translate(${x},${y}) scale(${s}) translate(${-x},${-y})"><rect x="${x-190}" y="${y-80}" width="380" height="160" rx="80" fill="#1a1424" opacity=".55"/>${e(x-90,cl1)}${e(x+90,cl2)}${txt(x-90,y+120,'IZQ.',40,'#fff','Anton',8)}${txt(x+90,y+120,'DER.',40,'#fff','Anton',8)}</g>`}
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3a7bd5',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#d8a040',hs:'long',fem:true,coat:'#e8892e',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>{const w=Math.floor(T*1.2)%2;return far(0)+hands3(w?0:150*Math.min(1,(T*1.2%1)*3),'hk')+eyes(540,1560,w?0:1,w?1:0,.9)+exclaim(860,760,(lt-.4)/.3,'?')};

const SCENES=[
 {at:0,cam:[[0,1.15,540,1100],[A(15)-.2,1.0,540,1150]],draw:(lt)=>HOOKSC(lt)},
 {at:A(15)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(25)-A(15),1.06,540,1250]],draw:(lt)=>{let s=far(0);
   const st=lt>A(18)-A(15)-.1;s+=F1({x:400,y:1800,s:1.0,smile:.6,arms:[95,95],elbows:[0,0],look:.6});
   s+=`<g transform="translate(830,1180) scale(.32)"><g transform="translate(-540,-1000)">${hands3(0,'m1')}</g></g>`;
   return s+sticker(540,1700,st?'DEJA UN AGUJERITO':'ESTIRA LOS BRAZOS',96,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(25)-.1,tr:'slide',cam:[[0,1.25,540,1050],[A(35)-A(25),1.05,540,1150]],draw:(lt)=>{let s=far(0)+hands3(0,'h2')+eyes(540,1560,0,0,.9);
   return s+sticker(540,1720,lt<A(30)-A(25)?'MIRA ALGO LEJANO':'LOS 2 OJOS ABIERTOS',92,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(35)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(42)-A(35),1.08,540,1100]],draw:(lt)=>{const c=cl((lt-(A(36)-A(35)))/.25);let s=far(0)+hands3(0,'h3')+eyes(540,1560,c,0,.9);
   return s+sticker(540,1720,lt<A(40)-A(35)?'CIERRA EL IZQUIERDO':'¿SIGUE AHÍ?',96,YEL,OUT,-3,(lt-.1)/.3)+(lt>A(40)-A(35)?UST(840,820,'¡SÍ!',cl((lt-(A(40)-A(35)))/.3),'#2a9a4a',100,8):'')}},
 {at:A(42)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(51)-A(42),1.08,540,1100],[A(57)-A(42),1.2,540,1050]],draw:(lt)=>{const c=cl((lt-(A(43)-A(42)))/.25);const m=eo(cl((lt-(A(51)-A(42)))/.6));
   let s=far(0)+hands3(330*m,'h4')+eyes(540,1560,0,c,.9);
   return s+(m>0?UST(540,800,'¡SE ESCAPA!',cl(m*2),RED,110,-6):sticker(540,1720,'CIERRA EL DERECHO',96,YEL,OUT,3,(lt-.1)/.3))}},
 {at:A(57)-.1,tr:'iris',cam:[[0,1.0,540,1150],[A(66)-A(57),1.08,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1150,'#fff',.18,16,T*.3);
   s+=`<g transform="translate(540,1150) scale(2.2)"><ellipse rx="150" ry="100" fill="#fff" ${sw(6)}/><circle r="58" fill="#3a7bd5" ${sw(4)}/><circle r="26" fill="${OUT}"/><circle cx="-18" cy="-20" r="10" fill="#fff"/></g>`;
   const cr=cl((lt-(A(62)-A(57)))/.4);if(cr>0)s+=`<g transform="translate(540,${lerp(500,840,eo(cr))})"><path d="M-170 0 L-170 -150 L-85 -60 L0 -170 L85 -60 L170 -150 L170 0Z" fill="${YEL}" ${sw(9)}/></g>`;
   return s+UST(540,1640,'OJO DOMINANTE',cl((lt-(A(64)-A(57)))/.3),RED,110,-5)}},
 {at:A(66)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(74)-A(66),1.04,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2);
   const two=lt>A(74)-A(66);
   if(!two){for(let i=0;i<10;i++){const p=cl((lt-.1-i*.08)/.3);const x=150+(i%5)*195,y=900+Math.floor(i/5)*330;if(p>0){const r=i<7;s+=`<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="85" fill="${SK}" ${sw(7)}/><circle cx="-30" cy="-10" r="16" fill="${!r?YEL:OUT}" ${!r?sw(5):''}/><circle cx="30" cy="-10" r="16" fill="${r?YEL:OUT}" ${r?sw(5):''}/><path d="M-25 35 q25 18 50 0" fill="none" ${sw(6)}/></g>`}}
     s+=sticker(540,1700,'7 DE CADA 10: EL DERECHO',86,YEL,OUT,-3,(lt-.3)/.3)}
   else{s+=`<g transform="translate(300,1150) scale(1.3)"><ellipse rx="150" ry="100" fill="#fff" ${sw(6)}/><circle r="58" fill="#3a7bd5" ${sw(4)}/><circle r="26" fill="${OUT}"/></g>`+txt(540,1200,'≠',200,RED,'Anton',20);
     s+=`<g transform="translate(790,1160) scale(.8)"><rect x="-120" y="-60" width="240" height="260" rx="80" fill="${SK}" ${sw(9)}/>${[0,1,2,3].map(k=>`<rect x="${-110+k*60}" y="-240" width="50" height="210" rx="25" fill="${SK}" ${sw(7)}/>`).join('')}<rect x="110" y="0" width="120" height="60" rx="30" fill="${SK}" ${sw(7)}/></g>`;
     s+=sticker(540,1700,'NO SIEMPRE = TU MANO',96,YEL,OUT,3,(lt-(A(74)-A(66))-.1)/.3)}
   return s}},
 {at:A(81)-.1,tr:'zoom',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F2({x:680,y:1820,s:.55,smile:1,arms:[95,95],elbows:[0,0],look:.5})+F3({x:930,y:1820,s:.55,smile:1,arms:[95,95],elbows:[0,0],look:-.5,flip:true});
   return s+sticker(540,800,'¿CUÁL ES EL TUYO?',100,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(86)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.1,540,1100]],draw:(lt)=>HOOKSC(lt+.6)},
];
