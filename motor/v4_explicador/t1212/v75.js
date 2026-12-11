// PV75 · El agujerito junto a la cámara del móvil (micrófono: vídeo y cancelación de ruido)
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const HOOK={end:TW('Fíjate')-.05};
SHAKES=[[TW('oreja'),.3,8],[TW('tapa'),.3,8]];

// móvil por detrás; el agujerito está en (-50,-210) del módulo
const HOLE=[-50,-210];
function phoneBack(x,y,s,p,lt,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=R(-170,-340,340,680,58,p,9);
  g+=R(-150,-315,200,210,46,cl(p*1.4-.2),7);
  [[-105,-265],[-105,-155],[5,-210]].forEach(([a,b],i)=>{const q=cl(p*1.6-.4-i*.1);g+=C(a,b,40,q,7)+C(a,b,20,q,5)});
  g+=C(5,-140,0,0)+fillin(`<circle cx="5" cy="-275" r="13" fill="none" stroke="${FG}" stroke-width="5"/>`,cl(p*2-1));
  g+=fillin(`<circle cx="${HOLE[0]}" cy="${HOLE[1]}" r="${o.big?10:7}" fill="${o.hl?ACC:FG}"/>`,cl(p*2-1.1));
  if(o.case)g+=fillin(`<rect x="-186" y="-356" width="372" height="712" rx="70" fill="${o.caseCol||'#6b6b6b'}" opacity=".9"/><rect x="-140" y="-305" width="180" height="190" rx="40" fill="${BG}"/>${[[-105,-265],[-105,-155],[5,-210]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="40" fill="none" stroke="${FG}" stroke-width="7"/>`).join('')}`,o.case);
  return g+'</g>'}
function holeAt(x,y,s){return [x+HOLE[0]*s,y+HOLE[1]*s]}
function phoneFront(x,y,s,p){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=R(-170,-340,340,680,58,p,9)+R(-145,-315,290,630,40,cl(p*1.4-.3),4);
  g+=fillin(`<rect x="-55" y="-300" width="110" height="30" rx="15" fill="${FG}"/>`,cl(p*2-1));
  return g+'</g>'}
function micDot(x,y,p,n,lt){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${k})"><circle r="30" fill="${ACC}"/><circle r="30" fill="none" stroke="${INK}" stroke-width="5"/>${tx(0,13,n,38,1,INK)}</g>`}
function arcs(x,y,ang,lt,col,n=3,sp=1,sc=1){let s='';for(let i=0;i<n;i++){const u=((lt*sp+i/n)%1);const r=(40+u*160)*sc;const a0=ang-.6,a1=ang+.6;
  s+=`<path d="M${x+Math.cos(a0)*r} ${y+Math.sin(a0)*r} A${r} ${r} 0 0 1 ${x+Math.cos(a1)*r} ${y+Math.sin(a1)*r}" fill="none" stroke="${col||FG}" stroke-width="${8*sc}" stroke-linecap="round" opacity="${1-u}"/>`}return s}
// ondas entrando hacia un punto (desde la dirección ang)
function arcsIn(x,y,ang,lt,col,n=3,sc=1){let s='';for(let i=0;i<n;i++){const u=1-((lt*.9+i/n)%1);const r=(30+u*220)*sc;const a0=ang-.5,a1=ang+.5;
  s+=`<path d="M${x+Math.cos(a0)*r} ${y+Math.sin(a0)*r} A${r} ${r} 0 0 1 ${x+Math.cos(a1)*r} ${y+Math.sin(a1)*r}" fill="none" stroke="${col||FG}" stroke-width="${8*sc}" stroke-linecap="round" opacity="${cl(u*1.3)}"/>`}return s}
function wave(x0,x1,y,amp,p,lt,col,kind='voice',w=8){let d='';const n=120;for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u);let v;
  if(kind==='voice')v=Math.sin(u*28+lt*6)*Math.pow(Math.sin(u*Math.PI*3+.4),2)*amp;
  else if(kind==='noise')v=(Math.sin(u*97+lt*20)*.5+Math.sin(u*53-lt*13)*.35+Math.sin(u*171+lt*31)*.3)*amp;
  else v=(Math.sin(u*28+lt*6)*Math.pow(Math.sin(u*Math.PI*3+.4),2)*amp)+(Math.sin(u*97+lt*20)*.5+Math.sin(u*53-lt*13)*.35)*amp*.35;
  d+=(i?'L':'M')+x.toFixed(1)+' '+(y+v).toFixed(1)}return D(d,p,w,col)}
function stickP(x,y,s,p,lt,talk){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=C(0,-210,48,p,8);g+=D(`M0 -160 L0 30 M0 30 L-60 190 M0 30 L60 190 M0 -100 L-80 -20 M0 -100 L80 -20`,cl(p*1.4-.3),8);
  if(talk)g+=D(`M18 ${-196+Math.abs(Math.sin(lt*14))*6} q14 6 0 14`,1,6);return g+'</g>'}
function ear(x,y,s,p,col){return `<g transform="translate(${x},${y}) scale(${s})">${D('M-60 -40 Q-70 -150 20 -150 Q110 -150 100 -50 Q95 10 50 40 Q25 58 25 95 Q25 140 -20 140 Q-55 140 -62 105',p,14,col)}${D('M-15 -50 Q-15 -95 25 -95 Q60 -95 58 -55 Q55 -25 30 -15',cl(p*1.4-.3),12,col)}</g>`}
function truck(x,y,s,p){let g=`<g transform="translate(${x},${y}) scale(${s})">`;g+=R(-260,-200,330,200,14,p,9)+D('M70 -130 L170 -130 L230 -60 L230 0 L70 0 Z',p,9)+D('M95 -110 L160 -110 L200 -64 L95 -64Z',cl(p*1.4-.4),6)+C(-170,20,44,cl(p*1.5-.3),9)+C(150,20,44,cl(p*1.5-.4),9);return g+'</g>'}
function eraser(x,y,ang,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) rotate(${ang})" opacity="${cl(p*3)}"><rect x="-70" y="-38" width="140" height="76" rx="12" fill="${ACC}" stroke="${FG}" stroke-width="6"/><rect x="-70" y="-38" width="50" height="76" rx="12" fill="${FG}"/></g>`}

const B0=TW('una')-.2;
SCENES=[
 {at:0,big:['ESE AGUJERITO','DE TU MÓVIL…'],hi:'AGUJERITO',dark:true,z:[2.6,2.3],cx:540,cy:1050,clipTop:620,draw:(p,lt)=>{const [hx,hy]=holeAt(602.5,1312.5,1.25);return phoneBack(602.5,1312.5,1.25,1,lt,{hl:1,big:1})+ring(hx,hy,26,lt)}},
 {at:B0,big:['NO ES UN FALLO:','ES UNA OREJA'],hi:'OREJA',dark:true,z:[1.9,1.7],cx:540,cy:1050,clipTop:620,draw:(p,lt)=>{const [hx,hy]=holeAt(602.5,1312.5,1.25);return phoneBack(602.5,1312.5,1.25,1,lt,{hl:1,big:1})+arcsIn(hx,hy,-0.2,lt,ACC,3,.6)+ear(hx+170,hy-10,.45,cl(lt/.5),ACC)}},
 {at:TW('Fíjate')-.05,label:'01 · EL DETALLE',big:['ENTRE LAS','LENTES…'],hi:'LENTES…',z:[1,2.2],cx:540-50*1.1,cy:1110-210*1.1,clipTop:610,draw:(p,lt)=>{const [hx,hy]=holeAt(540,1110,1.1);return phoneBack(540,1110,1.1,p,lt,{hl:lt>2.2})+(lt>2.2?ring(hx,hy,22,lt):'')}},
 {at:TW('micrófono')-.35,label:'01 · EL DETALLE',big:['ES UN','MICRÓFONO'],hi:'MICRÓFONO',draw:(p,lt)=>{let g=`<g transform="translate(540,1080)">`;
   g+=D('M-320 -40 H-60 M-320 40 H-60',p,9)+fillin(`<rect x="-60" y="-40" width="30" height="80" fill="${FG}"/>`,cl(p*2-1))+mono(-190,-70,'AGUJERO',30,cl(lt/.5));
   g+=R(20,-150,220,300,110,cl(p*1.3-.3),9)+D('M60 -60 H200 M60 0 H200 M60 60 H200',cl(p*1.6-.7),5)+D('M130 150 V260 M60 260 H200',cl(p*1.6-.8),9)+mono(130,320,'MICRÓFONO',30,cl((lt-.6)/.5));
   g+=arcsIn(-60,0,Math.PI,lt,ACC,3,.8);return g+'</g>'}},
 {at:TW('único')-.55,label:'01 · EL DETALLE',big:['Y NO ES','EL ÚNICO'],hi:'ÚNICO',dark:true,draw:(p,lt)=>phoneFront(330,1100,.95,p)+phoneBack(760,1100,.95,p,lt,{hl:1})+mono(330,1460,'DELANTE',30,cl(lt/.5))+mono(760,1460,'DETRÁS',30,cl(lt/.5))},
 {at:TW('iPhone')-.2,label:'01 · EL DETALLE',big:['UN IPHONE','TIENE 4'],hi:'4',draw:(p,lt)=>{const tA=TW('abajo')-TW('iPhone')+.2,tU=TW('arriba')-TW('iPhone')+.2,tD=TW('detrás')-TW('iPhone')+.2;const [hx,hy]=holeAt(760,1100,.95);
   return phoneFront(330,1100,.95,1)+phoneBack(760,1100,.95,1,lt,{hl:1})+micDot(260,1418,(lt-tA)/.3,'1',lt)+micDot(400,1418,(lt-tA-.25)/.3,'2',lt)+micDot(330,782,(lt-tU)/.3,'3',lt)+micDot(hx,hy,(lt-tD)/.3,'4',lt)}},
 {at:TW('Para')-.1,label:'02 · PARA QUÉ SIRVE',big:['¿PARA QUÉ','TANTOS?'],hi:'TANTOS?',dark:true,draw:(p,lt)=>D('M440 820 Q440 700 540 700 Q650 700 650 800 Q650 880 560 910 Q540 920 540 990',p,22)+fillin(`<circle cx="540" cy="1090" r="22" fill="${FG}"/>`,cl(p*2-1))+[0,1,2,3].map(i=>micDot(300+i*160,1320,(lt-.4-i*.12)/.3,''+(i+1),lt)).join('')},
 {at:TW('grabas')-.3,label:'02 · PARA QUÉ SIRVE',big:['AL GRABAR','UN VÍDEO'],hi:'VÍDEO',z:[1,1.08],draw:(p,lt)=>{let g=phoneBack(250,1080,.75,p,lt,{hl:1});const [hx,hy]=holeAt(250,1080,.75);
   g+=stickP(800,1250,1.1,cl(p*1.3-.2),lt,true)+arcsIn(hx,hy,0,lt,ACC,3,1.4)+D(`M${hx+40} ${hy} L760 1000`,cl((lt-.8)/.6),4,FG,'stroke-dasharray="14 14"');
   g+=fillin(`<circle cx="230" cy="800" r="16" fill="#ff4a3d"/>`,(Math.sin(lt*6)>0?1:.25))+mono(330,808,'REC',30,1,'#ff4a3d','start');return g}},
 {at:TW('llamadas')-1.4,label:'02 · PARA QUÉ SIRVE',big:['EN LAS','LLAMADAS'],hi:'LLAMADAS',draw:(p,lt)=>{let g=C(420,1000,150,p,9)+D('M330 1140 Q300 1300 250 1420 M510 1140 Q560 1300 620 1420',cl(p*1.4-.4),9);
   g+=`<g transform="translate(600,1030) rotate(-12)">${R(-60,-200,120,400,30,cl(p*1.3-.3),8)}</g>`;
   const eq=cl((lt-(TW('equipo')-TW('llamadas')+1.4))/.4);g+=micDot(650,1215,eq,'1',lt)+micDot(690,850,eq,'4',lt)+D('M680 1185 Q760 1030 700 880',eq,6,ACC,'stroke-dasharray="12 12"')+mono(870,1040,'EQUIPO',34,eq,ACC);return g}},
 {at:TW('abajo',2)-.4,label:'03 · EL TRUCO',big:['ABAJO:','TU VOZ'],hi:'VOZ',dark:true,draw:(p,lt)=>mono(140,860,'MIC. DE ABAJO',30,cl(lt/.4),FG,'start')+wave(140,940,1080,150,cl(lt/1.2),lt,ACC,'voice',9)+C(140,1080,0,0)},
 {at:TW('atrás')-.35,label:'03 · EL TRUCO',big:['ATRÁS:','EL RUIDO'],hi:'RUIDO',dark:true,draw:(p,lt)=>mono(140,860,'MIC. DE ATRÁS',30,cl(lt/.4),FG,'start')+wave(140,940,1080,60,cl(lt/1.2),lt,FG,'noise',6)+truck(560,1380,.6,cl((lt-.9)/.6))},
 {at:TW('compara')-.6,label:'03 · EL TRUCO',big:['COMPARA','Y BORRA'],hi:'BORRA',draw:(p,lt)=>{const er=TW('borra')-TW('compara')+.6;const k=cl((lt-er)/.9);
   let g=mono(140,800,'ABAJO',28,1,FG,'start')+wave(140,940,900,80,1,lt,FG,'mix',6)+mono(140,1030,'ATRÁS',28,1,FG,'start')+wave(140,940,1110,35,1,lt,FG,'noise',5);
   g+=tx(540,1250,'=',90,cl((lt-er+.2)/.3))+wave(140,940,1400,80,k,lt,ACC,'voice',9)+eraser(140+800*k,1110,-20,k<1&&k>0?1:0);return g}},
 {at:TW('Así')-.05,label:'03 · EL TRUCO',big:['VOZ LIMPIA','AUNQUE PASE','UN CAMIÓN'],hi:'LIMPIA',dark:true,y0:300,draw:(p,lt)=>truck(lerp(1300,-300,lt/2.6),1380,.75,1)+arcs(lerp(1300,-300,lt/2.6),1300,-Math.PI/2,lt,'#777',3,1.5,.8)+wave(140,940,1020,90,1,lt,ACC,'voice',9)},
 {at:TW('Por')-.05,label:'04 · OJO',big:['SI LA FUNDA','LO TAPA…'],hi:'TAPA…',draw:(p,lt)=>{const tp=TW('tapa')-TW('Por')+.05;const [hx,hy]=holeAt(540,1110,1);
   let g=phoneBack(540,1110,1,1,lt,{hl:1,case:cl((lt-tp+.6)/.5)});if(lt>tp)g+=cross(hx,hy,.8,cl((lt-tp)/.4))+mono(540,1520,'SE OYE PEOR',34,cl((lt-tp-.6)/.4),'#ff4a3d');return g}},
 {at:TW('Tu',3)-.05,label:'05 · EL GIRO',big:['NO TIENE','UN OÍDO…'],hi:'OÍDO…',dark:true,draw:(p,lt)=>ear(540,1080,1.4,p,FG)},
 {at:TW('Tiene',2)-.05,label:'05 · EL GIRO',big:['TIENE','CUATRO'],hi:'CUATRO',dark:true,draw:(p,lt)=>[0,1,2,3].map(i=>ear(250+(i%2)*580,880+Math.floor(i/2)*400,.8,cl(lt/.3-i*.4),ACC)+micDot(250+(i%2)*580+130,880+Math.floor(i/2)*400+120,(lt-i*.13)/.3,''+(i+1),lt)).join('')},
 {at:TW('Mándaselo')-.05,label:'COMPÁRTELO',big:['MÁNDASELO A','QUIEN CREÍA','QUE ERA UN FALLO'],hi:'MÁNDASELO',y0:300,fs:104,draw:(p,lt)=>share(540,1230,1.2,p)},
 {at:TW('sabías')-.3,label:'TU TURNO',big:['¿LO','SABÍAS?'],hi:'SABÍAS?',dark:true,draw:(p,lt)=>{const [hx,hy]=holeAt(540,1080,.6);return phoneBack(540,1080,.6,1,lt,{hl:1})+btn(330,1380,'SÍ',cl((lt-.7)/.4),true)+btn(750,1380,'NO',cl((lt-1.1)/.4),false)}},
];
