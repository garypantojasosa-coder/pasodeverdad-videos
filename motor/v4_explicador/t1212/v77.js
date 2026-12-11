// PV77 · Los puntitos negros del parabrisas (frit: banda cerámica, protege el adhesivo del sol, agarre, reparto del calor, tercer parasol)
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const HOOK={end:TW('ayudan')-.1};
SHAKES=[[TW('rajarse'),.45,12]];
const RED_='#ff4a3d';

function poly(d,dx=1.1){return [[-380+d*dx,-220+d],[380-d*dx,-220+d],[460-d*dx,220-d],[-460+d*dx,220-d]]}
function polyD(pts){return 'M'+pts.map(p=>p.join(' ')).join(' L')+'Z'}
// parabrisas con banda negra y puntos que se van haciendo pequeños
function shield(x,y,s,p,lt,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  const fr=o.frit==null?1:o.frit;g+=fillin(`<path d="${polyD(poly(0))}" fill="#d9ecf7"/>`,p);
  if(fr>0){g+=`<path d="${polyD(poly(0))} ${polyD(poly(34)).replace('M','M')}" fill="${o.bandCol||INK}" fill-rule="evenodd" opacity="${fr}"/>`;
    [[44,9],[58,7],[71,5.2],[83,3.6]].forEach(([d,r],k)=>{const P=poly(d);for(let e=0;e<4;e++){const a=P[e],b=P[(e+1)%4];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.floor(L/22);
      for(let i=0;i<n;i++){const u=(i+.5)/n;const q=cl(fr*5-k*.6-u*.0);if(q>0)g+=`<circle cx="${(a[0]+(b[0]-a[0])*u).toFixed(1)}" cy="${(a[1]+(b[1]-a[1])*u).toFixed(1)}" r="${r}" fill="${o.bandCol||INK}" opacity="${q}"/>`}}});
    if(o.mirror){for(let r=0;r<7;r++)for(let c=-6+Math.floor(r/2);c<=6-Math.floor(r/2);c++){const rr=7-r*.6;g+=`<circle cx="${c*20}" cy="${-170+r*18}" r="${rr}" fill="${o.mirrorCol||INK}" opacity="${cl(o.mirror*3-r*.3)}"/>`}}}
  g+=D(polyD(poly(0)),p,9);
  if(o.glue)g+=D(polyD(poly(-14)),o.glue,10,ACC,'stroke-dasharray="26 14"');
  return g+'</g>'}
function carFront(x,y,s,p){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=D('M-520 380 L-520 120 Q-500 60 -420 40 L-470 -230 Q-460 -260 -420 -260 L420 -260 Q460 -260 470 -230 L420 40 Q500 60 520 120 L520 380',p,9);
  g+=D('M-470 380 V440 H-360 V380 M470 380 V440 H360 V380',cl(p*1.4-.3),9)+R(-440,160,180,90,30,cl(p*1.4-.4),8)+R(260,160,180,90,30,cl(p*1.4-.4),8)+R(-180,180,360,90,20,cl(p*1.4-.5),7);
  return g+'</g>'}
// corte lateral: cristal, pegamento y chapa del coche
function section(x,y,s,p,lt,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=fillin(`<rect x="-420" y="-40" width="840" height="50" fill="#bfe3ff" opacity=".45"/>`,p)+R(-420,-40,840,50,6,p,7);
  if(o.band)g+=fillin(`<rect x="60" y="-44" width="360" height="58" fill="${FG}"/>`,o.band);
  g+=fillin(`<path d="M160 10 Q150 60 190 70 L330 70 Q370 60 360 10Z" fill="${o.bad?'#a88':ACC}" stroke="${FG}" stroke-width="6"/>`,cl(p*2-1));
  g+=D('M-80 150 H420 M420 150 V70 M100 150 V70 H420',cl(p*1.4-.5),10);
  g+=mono(260,220,'CHAPA',26,cl(p*2-1))+mono(-200,-70,'CRISTAL',26,cl(p*2-1))+mono(260,120,'PEGAMENTO',24,cl(p*2-1.2));
  return g+'</g>'}
function sunAt(x,y,r,lt,p=1){if(p<=0)return'';let g=`<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="${r}" fill="${ACC}"/>`;for(let i=0;i<12;i++){const a=i/12*Math.PI*2+lt*.4;g+=`<path d="M${Math.cos(a)*(r+18)} ${Math.sin(a)*(r+18)} L${Math.cos(a)*(r+50)} ${Math.sin(a)*(r+50)}" stroke="${ACC}" stroke-width="10" stroke-linecap="round"/>`}return g+'</g>'}
function ray(x1,y1,x2,y2,u,col=ACC){const xe=lerp(x1,x2,u),ye=lerp(y1,y2,u);return `<path d="M${x1} ${y1} L${xe} ${ye}" stroke="${col}" stroke-width="8" stroke-dasharray="20 12" stroke-dashoffset="${-T*60}" stroke-linecap="round"/>`}
// tira ampliada: negro sólido → puntos cada vez más pequeños → cristal
function strip(x,y,w,h,p,lt,o={}){let g=`<g transform="translate(${x},${y})">`+fillin(`<rect width="${w}" height="${h}" rx="10" fill="#d9ecf7"/>`,p);const sol=w*.32;
  g+=fillin(`<rect x="0" y="0" width="${sol}" height="${h}" fill="${o.hot?'#c22':INK}"/>`,p);
  const cols=9;for(let c=0;c<cols;c++){const cx=sol+24+c*((w-sol-40)/cols);const r=22*(1-c/cols)+2;for(let rr=0;rr<Math.floor(h/48);rr++){const q=cl(p*3-1-c*.12);if(q>0)g+=`<circle cx="${cx+(rr%2)*12}" cy="${24+rr*48}" r="${r}" fill="${o.hot?`rgb(${200-c*15},${30+c*5},${30+c*5})`:INK}" opacity="${q}"/>`}}
  g+=R(0,0,w,h,10,p,6);
  if(o.heat){for(let i=0;i<4;i++){const u=((lt*.8+i/4)%1);g+=`<path d="M${40+i*55} ${-20-u*120} q14 -20 0 -40 q-14 -20 0 -40" fill="none" stroke="${RED_}" stroke-width="7" opacity="${1-u}"/>`}}
  return g+'</g>'}
function graph(x,y,p,lt,kind){let g=`<g transform="translate(${x},${y})">`;g+=D('M0 -300 V0 H760',p,7)+mono(-10,-320,'CALOR',26,cl(p*2-1),FG,'start')+mono(760,50,'NEGRO → CRISTAL',24,cl(p*2-1),FG,'end');
  const q=cl(p*1.5-.4);if(kind==='step')g+=D('M20 -250 H360 V-40 H740',q,12,RED_);else g+=D('M20 -250 H230 C420 -250 470 -40 740 -40',q,12,ACC);return g+'</g>'}
function crack(x,y,p){return D(`M${x} ${y} L${x+60} ${y+70} L${x+30} ${y+130} L${x+110} ${y+200} L${x+90} ${y+260} M${x+60} ${y+70} L${x+150} ${y+90} L${x+190} ${y+160} M${x+30} ${y+130} L${x-50} ${y+190}`,p,8,RED_)}
function flame(x,y,s,lt){const k=1+.1*Math.sin(lt*12+x);return `<g transform="translate(${x},${y}) scale(${s},${s*k})"><path d="M0 0 Q-50 -40 -20 -100 Q-10 -60 10 -70 Q0 -120 30 -160 Q40 -90 60 -60 Q70 -30 40 0Z" fill="none" stroke="${ACC}" stroke-width="8" stroke-linejoin="round"/></g>`}
function scraper(x,y,ang){return `<g transform="translate(${x},${y}) rotate(${ang})"><rect x="-60" y="-14" width="120" height="28" rx="4" fill="#cfd6dc" stroke="${FG}" stroke-width="6"/><rect x="-26" y="14" width="52" height="120" rx="14" fill="${ACC}" stroke="${FG}" stroke-width="6"/></g>`}
function magnifier(x,y,r,p,inner){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${k})"><defs><clipPath id="mg"><circle r="${r}"/></clipPath></defs><circle r="${r}" fill="${BG}"/><g clip-path="url(#mg)">${inner}</g><circle r="${r}" fill="none" stroke="${FG}" stroke-width="12"/><path d="M${r*.72} ${r*.72} L${r*1.25} ${r*1.25}" stroke="${FG}" stroke-width="30" stroke-linecap="round"/></g>`}
function visors(x,y,p){return `<g transform="translate(${x},${y})">${R(-440,-60,330,130,24,p,9)}${R(110,-60,330,130,24,p,9)}${D('M-275 -60 V-100 M275 -60 V-100',p,9)}</g>`}

SCENES=[
 {at:0,big:['ESTOS PUNTITOS','NEGROS…'],hi:'PUNTITOS',z:[1.55,1.35],cx:300,cy:1150,clipTop:600,draw:(p,lt)=>shield(540,1050,1.15,1,lt)+ring(150,1250,60,lt)},
 {at:TW('ayudan')-.1,big:['SUJETAN','EL CRISTAL'],hi:'SUJETAN',dark:true,z:[1,1.06],draw:(p,lt)=>carFront(540,1150,.95,1)+shield(540,1060,.82,1,lt,{glue:cl(lt/.8)})},
 {at:TW('Mira')-.05,label:'01 · EL DETALLE',big:['MIRA','EL BORDE'],hi:'BORDE',z:[1,1.1],draw:(p,lt)=>shield(540,1080,1.05,p,lt,{frit:cl(lt/1.2)})},
 {at:TW('franja')-.3,label:'01 · EL DETALLE',big:['UNA FRANJA','NEGRA…'],hi:'NEGRA…',z:[1.1,1.45],cx:300,cy:1200,clipTop:600,draw:(p,lt)=>shield(540,1080,1.05,1,lt)},
 {at:TW('deshaciendo')-.45,label:'01 · EL DETALLE',big:['…QUE ACABA','EN PUNTITOS'],hi:'PUNTITOS',draw:(p,lt)=>strip(100,860,880,430,cl(lt/1.2),lt)+arrow(300,1380,900,1380,cl((lt-1)/.6),7,ACC)+mono(600,1440,'CADA VEZ MÁS PEQUEÑOS',28,cl((lt-1.4)/.4))},
 {at:TW('pintura')-.15,label:'01 · EL DETALLE',big:['PINTURA','CERÁMICA'],hi:'CERÁMICA',dark:true,draw:(p,lt)=>{let g=`<g transform="translate(540,1000)">`+fillin(`<rect x="-380" y="-30" width="760" height="40" fill="#bfe3ff" opacity=".3"/>`,p)+R(-380,-30,760,40,6,p,7)+fillin(`<rect x="-380" y="-34" width="220" height="48" fill="${FG}"/>`,cl(p*2-1))+'</g>';
   const hp=TW('horneada')-TW('pintura')+.15;for(let i=0;i<5;i++)g+=lt>hp?flame(260+i*140,1330,.9,lt):'';return g+mono(540,1440,'HORNEADA EN EL VIDRIO',30,cl((lt-hp)/.4))}},
 {at:TW('quita')-.4,label:'01 · EL DETALLE',big:['NO SE QUITA','NI RASCANDO'],hi:'RASCANDO',draw:(p,lt)=>{const u=(Math.sin(lt*5)+1)/2;return strip(100,900,880,330,1,lt)+scraper(160+u*260,1060,-20)+check(820,1400,1.2,cl((lt-1)/.4))}},
 {at:TW('sirve')-.6,label:'02 · PARA QUÉ SIRVE',big:['¿Y PARA QUÉ','SIRVE?'],hi:'SIRVE?',dark:true,draw:(p,lt)=>D('M440 820 Q440 700 540 700 Q650 700 650 800 Q650 880 560 910 Q540 920 540 990',p,22)+fillin(`<circle cx="540" cy="1090" r="22" fill="${FG}"/>`,cl(p*2-1))+shield(540,1350,.4,1,lt)},
 {at:TW('Primero')-.05,label:'02 · 1. EL PEGAMENTO',big:['VA PEGADO','AL COCHE'],hi:'PEGADO',draw:(p,lt)=>section(540,1100,1,p,lt)},
 {at:TW('sol')-.4,label:'02 · 1. EL PEGAMENTO',big:['EL SOL','LO ESTROPEA'],hi:'SOL',dark:true,draw:(p,lt)=>{const u=cl(lt/.8);return section(540,1100,1,1,lt,{bad:lt>1})+sunAt(900,760,60,lt)+ray(860,800,790,1160,u)+ray(800,780,700,1160,u)+cross(790,1350,.8,cl((lt-1)/.4))}},
 {at:TW('franja',1)-.2,label:'02 · 1. EL PEGAMENTO',big:['LA FRANJA','LE DA SOMBRA'],hi:'SOMBRA',draw:(p,lt)=>section(540,1100,1,1,lt,{band:cl(lt/.5)})+sunAt(900,760,60,lt)+ray(860,800,820,1040,1)+ray(780,790,740,1040,1)+check(790,1360,1,cl((lt-.8)/.4))},
 {at:TW('Segundo')-.05,label:'02 · 2. EL AGARRE',big:['ES','RUGOSA'],hi:'RUGOSA',draw:(p,lt)=>magnifier(540,1080,300,cl(lt/.4),`<rect x="-300" y="-300" width="600" height="230" fill="${FG}"/><path d="M-300 -70 ${[...Array(15)].map((_,i)=>`L${-300+i*40+20} ${-70+(i%2?36:0)}`).join(' ')} L300 -70 L300 -40 L-300 -40Z" fill="${FG}"/><path d="M-300 -30 ${[...Array(15)].map((_,i)=>`L${-300+i*40+20} ${-30+(i%2?40:4)}`).join(' ')} L300 -30 L300 300 L-300 300Z" fill="${ACC}" opacity="${cl((lt-.8)/.5)}"/>`)+mono(540,1470,'EL PEGAMENTO AGARRA MEJOR',28,cl((lt-1.2)/.4))},
 {at:TW('puntitos',1)-.2,label:'03 · LOS PUNTITOS',big:['¿Y LOS','PUNTITOS?'],hi:'PUNTITOS?',z:[1.3,1],cx:640,draw:(p,lt)=>strip(100,880,880,400,cl(lt/.8),lt)},
 {at:TW('negro',1)-.1,label:'03 · LOS PUNTITOS',big:['EL NEGRO SE','CALIENTA MÁS'],hi:'CALIENTA',draw:(p,lt)=>strip(100,1000,880,330,1,lt,{hot:cl(lt/.6)>.5,heat:1})+sunAt(880,760,50,lt)+mono(250,1400,'MUY CALIENTE',26,cl((lt-.6)/.4),RED_)+mono(830,1400,'MENOS',26,cl((lt-.9)/.4))},
 {at:TW('cortara')-.7,label:'03 · LOS PUNTITOS',big:['SI CORTARA','DE GOLPE…'],hi:'GOLPE…',dark:true,draw:(p,lt)=>graph(160,1300,cl(lt/.8),lt,'step')},
 {at:TW('podría')-.15,label:'03 · LOS PUNTITOS',big:['SE PODRÍA','RAJAR'],hi:'RAJAR',dark:true,draw:(p,lt)=>shield(540,1080,1,1,lt)+crack(230,940,cl((lt-(TW('rajarse')-TW('podría')+.15))/.4))+crack(760,950,cl((lt-(TW('rajarse')-TW('podría')+.3))/.4))},
 {at:TW('hacen')-.6,label:'03 · LOS PUNTITOS',big:['EL CAMBIO,','POCO A POCO'],hi:'POCO',draw:(p,lt)=>graph(160,1300,cl(lt/.8),lt,'ramp')+check(800,880,1,cl((lt-1.2)/.4))},
 {at:TW('detrás')-.7,label:'04 · Y UNO MÁS',big:['DETRÁS DEL','RETROVISOR'],hi:'RETROVISOR',z:[1,1.5],cx:540,cy:960,clipTop:600,draw:(p,lt)=>shield(540,1100,1.05,1,lt,{mirror:cl(lt/.8)})+`<g transform="translate(540,${1100-1.05*120})">${R(-90,0,180,60,24,1,8)}${D('M0 0 V-40',1,8)}</g>`},
 {at:TW('tapan')-.05,label:'04 · Y UNO MÁS',big:['DONDE NO','LLEGAN LOS','PARASOLES'],hi:'PARASOLES',y0:300,dark:true,draw:(p,lt)=>sunAt(540,860,70,lt)+shield(540,1100,1.05,1,lt,{mirror:1,frit:1})+visors(540,960,cl(lt/.6))+arrow(540,1360,540,1060,cl((lt-1)/.5),7,ACC)},
 {at:TW('Mándaselo')-.05,label:'COMPÁRTELO',big:['MÁNDASELO A','QUIEN CREÍA','QUE ERAN DE ADORNO'],hi:'MÁNDASELO',y0:300,fs:100,draw:(p,lt)=>share(540,1230,1.2,p)},
 {at:TW('sabías')-.3,label:'TU TURNO',big:['¿LO','SABÍAS?'],hi:'SABÍAS?',dark:true,draw:(p,lt)=>shield(540,1000,.6,1,lt)+btn(330,1380,'SÍ',cl((lt-.7)/.4),true)+btn(750,1380,'NO',cl((lt-1.1)/.4),false)},
];
