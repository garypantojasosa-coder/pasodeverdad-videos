// PV73 · La flechita del indicador de gasolina (Jim Moylan, Ford, 1986)
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const HOOK={end:TW('Mira')-.05};
SHAKES=[[TW('equivocado'),.35,10]];

function pumpIcon(x,y,s,p,col){return `<g transform="translate(${x},${y}) scale(${s})">${R(-40,-60,70,120,8,p,7,col)}${R(-28,-46,46,34,4,cl(p*1.4-.2),6,col)}${D('M30 -40 L58 -20 L58 40 Q58 56 44 56',cl(p*1.3-.3),7,col)}${D('M-52 60 H42',p,7,col)}</g>`}
function tri(x,y,s,p,dir=1,col=ACC,filled=true){if(p<=0)return'';const k=back(p)*s;return `<g transform="translate(${x},${y}) scale(${k*dir},${k})"><path d="M-14 -22 L22 0 L-14 22Z" fill="${filled?col:'none'}" stroke="${col}" stroke-width="5" stroke-linejoin="round"/></g>`}
function gauge(x,y,s,p,lt,hiArrow=0,needle=.22){
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=D('M-300 60 A300 300 0 0 1 300 60',p,10);
  for(let i=0;i<=8;i++){const a=Math.PI*(1.1+i*.8/8*1),r1=300,r2=i%4==0?240:265;const pp=cl(p*1.6-.3-i*.05);g+=D(`M${r1*Math.cos(a)} ${60+r1*Math.sin(a)} L${r2*Math.cos(a)} ${60+r2*Math.sin(a)}`,pp,i%4==0?9:6)}
  g+=tx(-215,40,'E',64,cl(p*2-1));g+=tx(215,40,'F',64,cl(p*2-1));
  const a=Math.PI*(1.1+needle*.8);g+=D(`M0 60 L${230*Math.cos(a)} ${60+230*Math.sin(a)}`,cl(p*2-.8),10,'#ff4a3d');g+=fillin(`<circle cx="0" cy="60" r="18" fill="${FG}"/>`,cl(p*2-1));
  g+=pumpIcon(-20,-90,1,cl(p*1.8-.6));
  g+=tri(60,-90,1.2,hiArrow,1,hiArrow?ACC:FG);
  if(hiArrow>0){const q=cl(hiArrow*1.5-.5);g+=arrow(200,-230,95,-120,q,8,ACC)+mono(250,-250,'AQUÍ',40,q,ACC)}
  return g+'</g>'}
function carTop(x,y,s,p,cap='R',capHi=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=R(-140,-280,280,560,90,p,9);g+=D('M-110 -130 Q0 -170 110 -130 L95 -60 Q0 -80 -95 -60Z',cl(p*1.5-.4),7);g+=D('M-95 120 Q0 100 95 120 L110 190 Q0 220 -110 190Z',cl(p*1.5-.5),7);
  [[-150,-170],[150,-170],[-150,170],[150,170]].forEach(([wx,wy],i)=>g+=fillin(`<rect x="${wx-18}" y="${wy-50}" width="36" height="100" rx="10" fill="${FG}"/>`,cl(p*2-1-i*.05)));
  const cx=cap=='R'?140:-140;g+=fillin(`<rect x="${cx-(cap=='R'?14:22)}" y="40" width="36" height="60" rx="8" fill="${capHi?ACC:BG}" stroke="${FG}" stroke-width="6"/>`,cl(p*2-1));
  return g+'</g>'}
function carSide(x,y,s,p,dir=1){let g=`<g transform="translate(${x},${y}) scale(${s*dir},${s})">`;
  g+=D('M-300 40 L-300 -20 Q-290 -60 -220 -70 L-120 -80 Q-60 -170 40 -170 L120 -170 Q180 -160 230 -80 L290 -60 Q310 -50 310 0 L310 40 Z',p,9);
  g+=D('M-100 -80 Q-50 -150 30 -150 L30 -80 Z',cl(p*1.5-.4),6)+D('M55 -150 L115 -150 Q160 -140 200 -80 L55 -80Z',cl(p*1.5-.5),6);
  g+=C(-180,45,50,cl(p*1.5-.3),9)+C(190,45,50,cl(p*1.5-.4),9);return g+'</g>'}
function pumpStation(x,y,s,p){let g=`<g transform="translate(${x},${y}) scale(${s})">`;g+=R(-70,-260,140,300,14,p,9);g+=R(-45,-220,90,70,8,cl(p*1.4-.3),6);g+=D('M70 -160 Q140 -150 140 -40 L140 20',cl(p*1.5-.4),8);return g+'</g>'}
function stick(x,y,s,p,lt,wet=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;const sh=wet?Math.sin(lt*30)*4:0;
  g+=C(sh,-210,48,p,8);g+=D(`M${sh} -160 L0 30 M0 30 L-60 190 M0 30 L60 190 M0 -100 L-90 ${wet?-180:-10} M0 -100 L90 ${wet?-180:-10}`,cl(p*1.4-.3),8);
  if(wet)for(let i=0;i<6;i++){const yy=((lt*300+i*60)%240)-120;g+=`<path d="M${-80+i*32} ${yy-200} q8 14 0 22 q-8 -8 0 -22" fill="${ACC}"/>`}
  return g+'</g>'}

SCENES=[
 {at:0,big:['ESTA FLECHITA','DE TU COCHE…'],hi:'FLECHITA',dark:true,z:[1.25,1.1],cy:1060,draw:(p,lt)=>gauge(540,1180,1.35,1,lt,cl(lt/.4))},
 {at:TW('Mira')-.05,label:'01 · EL DETALLE',big:['MIRA EL','INDICADOR'],hi:'INDICADOR',z:[1,1.06],draw:(p,lt)=>gauge(540,1180,1.3,p,lt,0,.22+.05*Math.sin(lt*2))},
 {at:TW('Al'),label:'01 · EL DETALLE',big:['JUNTO AL','SURTIDOR…'],hi:'SURTIDOR…',z:[1.2,2.2],cx:600,cy:1020,draw:(p,lt)=>gauge(540,1180,1.3,1,lt,cl((lt-1.3)/.4))},
 {at:TW('Apunta'),label:'02 · PARA QUÉ SIRVE',big:['APUNTA','AL TAPÓN'],hi:'TAPÓN',z:[1,1.06],draw:(p,lt)=>gauge(300,900,.55,1,lt,1)+carTop(680,1120,.9,p,'R',1)+arrow(400,880,810,1100,cl((lt-.7)/.6),7,ACC)},
 {at:TW('Así'),label:'02 · PARA QUÉ SIRVE',big:['SIN BAJARTE','A MIRAR'],hi:'MIRAR',dark:true,draw:(p,lt)=>pumpStation(830,1260,1.1,p)+carSide(lerp(-200,420,eo(lt/1.4)),1260,1,1)+check(540,780,1.6,cl((lt-1.6)/.4))},
 {at:TW('quién')-.17,label:'03 · EL ORIGEN',big:['¿QUIÉN LA','INVENTÓ?'],hi:'INVENTÓ?',draw:(p,lt)=>D('M440 820 Q440 700 540 700 Q650 700 650 800 Q650 880 560 910 Q540 920 540 990',p,22)+fillin(`<circle cx="540" cy="1090" r="22" fill="${FG}"/>`,cl(p*2-1))},
 {at:TW('abril')-.15,label:'03 · EL ORIGEN',big:['ABRIL','DE 1986'],hi:'1986',dark:true,draw:(p,lt)=>rain(lt,50,PAPER,.35)+`<g transform="translate(540,1130)">${R(-220,-230,440,460,30,p,9)}${D('M-220 -120 H220',p,9)}${tx(0,-150,'ABRIL',60,p)}${tx(0,110,'1986',150,cl(p*2-.6))}</g>`},
 {at:TW('diseñador'),label:'03 · EL ORIGEN',big:['UN DISEÑADOR','DE FORD'],hi:'FORD',dark:true,draw:(p,lt)=>rain(lt,60,PAPER,.4)+stick(540,1200,1.2,p,lt)+mono(540,1480,'JIM MOYLAN',44,cl(lt/.5))},
 {at:TW('paró'),label:'03 · EL ORIGEN',big:['PARA A','ECHAR GASOLINA'],hi:'GASOLINA',dark:true,draw:(p,lt)=>rain(lt,70,PAPER,.45)+pumpStation(260,1300,1,p)+carSide(lerp(1300,640,eo(lt/1.2)),1300,.9,1)},
 {at:TW('Se',0),label:'03 · EL ORIGEN',big:['LADO','EQUIVOCADO'],hi:'EQUIVOCADO',dark:true,draw:(p,lt)=>rain(lt,70,PAPER,.45)+pumpStation(220,1300,1,1)+carTop(640,1150,.75,1,'R',1)+D('M290 1130 Q420 1100 480 1120',p,8,'#ff4a3d')+cross(540,800,1.6,cl((lt-.4)/.5))},
 {at:TW('Tuvo'),label:'03 · EL ORIGEN',big:['ACABÓ','EMPAPADO'],hi:'EMPAPADO',dark:true,draw:(p,lt)=>rain(lt,110,PAPER,.6)+stick(540,1200,1.3,p,lt,1)},
 {at:TW('Nada'),label:'04 · LA IDEA',big:['UNA PROPUESTA','A SUS JEFES'],hi:'PROPUESTA',draw:(p,lt)=>doc(540,1140,1,p,5)+tri(600,1290,1.6,cl((lt-1.2)/.4),1,ACC)},
 {at:TE('jefes')+.1,label:'04 · LA IDEA',big:['1989:','FORD ESCORT'],hi:'1989:',draw:(p,lt)=>carSide(540,1300,1.2,p)+gauge(540,900,.5,cl(lt/.6),lt,cl((lt-.8)/.4))},
 {at:TW('Hoy'),label:'04 · LA IDEA',big:['HOY, EN LA','MAYORÍA'],hi:'MAYORÍA',draw:(p,lt)=>{let g='';for(let i=0;i<6;i++){const x=300+(i%2)*480,y=820+Math.floor(i/2)*300;g+=gauge(x,y,.42,cl(lt/.4-i*.12),lt,cl(lt/.3-1-i*.15))}return g}},
 {at:TW('Todo'),label:'05 · EL GIRO',big:['TODO POR UN','DÍA DE LLUVIA'],hi:'LLUVIA',dark:true,z:[1,1.12],draw:(p,lt)=>rain(lt,120,PAPER,.55)+`<path d="M540 ${900} Q460 1060 460 1130 A80 80 0 0 0 620 1130 Q620 1060 540 900Z" fill="none" stroke="${ACC}" stroke-width="12" opacity="${p}"/>`},
 {at:TW('Mándaselo'),label:'COMPÁRTELO',big:['MÁNDASELO A','QUIEN SIEMPRE','SE EQUIVOCA'],hi:'MÁNDASELO',draw:(p,lt)=>share(540,1220,1.3,p)},
 {at:TW('conocías')-.25,label:'TU TURNO',big:['¿LA','CONOCÍAS?'],hi:'CONOCÍAS?',dark:true,draw:(p,lt)=>btn(370,1200,'SÍ',cl((lt-.8)/.4),true)+btn(710,1200,'NO',cl((lt-1.3)/.4),false)},
];
