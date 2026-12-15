// PV91 · Gira el pie derecho en el sentido del reloj y dibuja un 6 con la mano derecha: el pie cambia de dirección. Acoplamiento entre movimientos de mano y pie del mismo lado
// (Baldissera, Cavallari y Civaschi, 1982, Neuroscience Letters: los movimientos de mano y pie ipsilaterales tienden a ir en la misma dirección; ir en contra exige esfuerzo y se pierde).
// Con la mano izquierda (otro lado) es mucho más fácil. Fuentes: PubMed 7162702 (Baldissera et al. 1982), Upworthy (Why this simple finger trick forces your foot to change direction)
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['pie','desobedecer','5','segundos','Sentado','gira','derecho','círculos','agujas','reloj','parar','dibuja','6','aire','mano','derecha','cambiado','dirección','sí','mismo','lado','juntos','separarlos','cuesta','muchísimo','cerebro','izquierda','sale','Mándaselo','grupo','consigue','otra','vez'];
const HOOK={end:A(9)-.05,y:110,lines:[['TU PIE TE VA A',WHITE,110],['DESOBEDECER',YEL,140],['EN 5 SEGUNDOS',WHITE,110]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,6],[A(34),.5,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
const YOU=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',coat:'#2fb36a',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a',shoes:'#222'},o));
const F2=o=>person(Object.assign({skin:'#f0d0b0',hair:'#c88a3a',hs:'long',fem:true,coat:'#ff7ab8',cs:'sweater',pants:'#3a3a4a',shoes:'#222'},o));
// zapatilla vista desde arriba-frente
function shoe(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-70 -40 Q-80 -120 0 -130 Q80 -120 70 -40 L60 90 Q0 120 -60 90Z" fill="#f4f4f4" ${sw(9)}/><path d="M-50 -20 H50 M-50 10 H50 M-50 40 H50" stroke="${RED}" stroke-width="8"/><path d="M-62 70 Q0 96 62 70" fill="none" stroke="#c8392b" stroke-width="10"/></g>`}
// flecha circular: dir=1 horario, -1 antihorario
function circArrow(x,y,r,dir,col=YEL,p=1){if(p<=0)return'';const a0=-150,a1=a0+300*p;const pt=a=>[x+r*Math.cos(a*Math.PI/180),y+r*.6*Math.sin(a*Math.PI/180)];
  let d='';for(let k=0;k<=30;k++){const a=a0+(a1-a0)*k/30;const q=pt(dir>0?a:-a);d+=(k?' L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}
  const e=pt(dir>0?a1:-a1),e2=pt(dir>0?a1-8:-(a1-8));const ang=Math.atan2(e[1]-e2[1],e[0]-e2[0])*180/Math.PI;
  return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="34" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="20" stroke-linecap="round"/><g transform="translate(${e[0]},${e[1]}) rotate(${ang})"><path d="M30 0 L-30 -34 L-30 34Z" fill="${col}" ${sw(7)}/></g>`}
// pie girando: dir según el tiempo
function footSpin(x,y,r,s,dir,spd=4){const a=dir*T*spd;return shoe(x+r*Math.cos(a),y+r*.6*Math.sin(a),s,Math.sin(a)*12)}
// el 6 dibujado en el aire con un dedo
const SIX='M70 -170 Q-40 -170 -70 -40 Q-90 60 -30 110 Q40 150 80 80 Q110 10 40 -20 Q-30 -40 -70 20';
function six(x,y,s,p,col=YEL){if(p<=0)return'';const q=cl(p);return `<g transform="translate(${x},${y}) scale(${s})"><path d="${SIX}" fill="none" stroke="${OUT}" stroke-width="44" stroke-linecap="round" pathLength="1" stroke-dasharray="${q} 2"/><path d="${SIX}" fill="none" stroke="${col}" stroke-width="28" stroke-linecap="round" pathLength="1" stroke-dasharray="${q} 2"/></g>`}
function hand(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-14" y="-130" width="28" height="110" rx="14" fill="#f1c4a0" ${sw(7)}/><path d="M-50 -40 Q-60 60 0 70 Q60 60 50 -40Z" fill="#f1c4a0" ${sw(8)}/><path d="M-50 -10 Q-80 -40 -70 -70" fill="none" ${sw(7)}/></g>`}
function chair(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-560" width="400" height="360" rx="30" fill="#c8945a" ${sw(9)}/><rect x="-230" y="-220" width="460" height="70" rx="20" fill="#a87444" ${sw(9)}/><rect x="-200" y="-150" width="34" height="200" fill="#8a5e34" ${sw(7)}/><rect x="166" y="-150" width="34" height="200" fill="#8a5e34" ${sw(7)}/></g>`}
// persona sentada de frente: la pierna derecha (a la izquierda de la pantalla) acaba en el pie que gira
function seated(x,y,s,o,dir){let g=`<g transform="translate(${x},${y}) scale(${s})">`+chair(0,0,1);
  g+=`<g transform="translate(0,-170)">`+YOU(Object.assign({noLegs:true,s:1},o))+`</g>`;
  g+=`<rect x="-80" y="-230" width="60" height="230" fill="#2a3550" ${sw(8)}/><rect x="20" y="-230" width="60" height="230" fill="#2a3550" ${sw(8)}/>`;
  g+=shoe(50,20,.8)+footSpin(-50,40,40,.8,dir);
  return g+'</g>'}
function brain(x,y,s,sweat=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -80 -140 -140 Q-100 -220 0 -190 Q100 -230 150 -150 Q240 -110 210 0 Q240 100 140 130 Q60 180 -40 140 Q-160 160 -190 80Z" fill="#ff9ab8" ${sw(10)}/>`;
  g+=`<path d="M-120 -80 Q-60 -40 -100 20 M0 -160 Q-20 -60 30 0 Q80 60 20 120 M100 -100 Q160 -40 120 40" fill="none" stroke="#d05a80" stroke-width="10"/>`;
  g+=`<circle cx="-60" cy="-10" r="22" fill="#fff" ${sw(6)}/><circle cx="60" cy="-10" r="22" fill="#fff" ${sw(6)}/><circle cx="-56" cy="-6" r="9" fill="${OUT}"/><circle cx="64" cy="-6" r="9" fill="${OUT}"/><path d="M-30 60 Q0 40 30 60" fill="none" ${sw(7)}/>`;
  if(sweat)for(let k=0;k<3;k++){const u=((T*1.5+k/3)%1);g+=`<path d="M${180+k*20} ${-100+u*160} q12 20 0 30 q-12 -10 0 -30Z" fill="#7ac8ff" ${sw(4)} opacity="${1-u}"/>`}
  return g+'</g>'}
const SCENES=[
 // 0 gancho: pie girando grande con flecha horaria y cara de reto
 {at:0,cam:[[0,1.12,540,1250],[A(9),1.0,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+floor(1500,'g_wood');
   s+=circArrow(540,1150,300,1,YEL,1)+footSpin(540,1150,150,1.5,1,5);
   s+=`<g transform="translate(830,${1700+560*.6}) scale(.6)">`+head({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',smile:.6,look:.3,noBlink:true})+'</g>';
   return s}},
 // 1 sentado, gira el pie derecho en círculos
 {at:A(9)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(16)-A(9),1.08,480,1300]],draw:(lt)=>{let s=sky('g_wallw')+floor(1600,'g_wood');
   s+=seated(540,1640,.95,{smile:.5,look:-.3,arms:[20,20],elbows:[40,40]},1)+circArrow(540-48,1680,160,1,YEL,cl((lt-(A(10)-A(9)))/.5));
   return s+sticker(540,640,'PIE DERECHO',90,YEL,OUT,-3,(lt-(A(12)-A(9)))/.3)}},
 // 2 como las agujas del reloj
 {at:A(16)-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.6,1.05,540,1150]],draw:(lt)=>{let s=sky('g_lamp')+rays(540,1000,'#fff6c8',.15,14,T*.2);
   s+=clockFace(540,980,260,(T*3)%12,(T*36)%60)+footSpin(540,1550,120,1.1,1,5)+circArrow(540,1550,240,1,YEL,1);
   return s}},
 // 3 sin parar, dibuja un 6 con la mano derecha
 {at:A(21)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(34)-A(21),1.06,540,1150]],draw:(lt)=>{let s=sky('g_wallw');const p=cl((lt-(A(24)-A(21)))/1.6);
   s+=`<rect x="-100" y="1360" width="1300" height="12" fill="${OUT}" opacity=".3"/>`;
   s+=six(540,930,1.6,p);const L=[[70,-170],[-70,-40],[-30,110],[80,80],[40,-20],[-70,20]];const k=Math.min(4.999,p*5),i=Math.floor(k),f=k-i;const hx=540+1.6*lerp(L[i][0],L[i+1][0],f),hy=930+1.6*lerp(L[i][1],L[i+1][1],f);
   s+=hand(hx+20,hy+130,1.2,-10)+footSpin(540,1620,110,1,1,5)+circArrow(540,1620,220,1,'#fff',1);
   return s+sticker(840,1180,'MANO DERECHA',60,YEL,OUT,4,(lt-(A(32)-A(21)))/.3)}},
 // 4 ¿ha cambiado de dirección?
 {at:A(34)-.1,tr:'zoom',cam:[[0,1.15,540,1300],[1.4,1.0,540,1250]],draw:(lt)=>{let s=sky('g_storm')+burst(540,1250,600,'#3a2a4a',16,T*.4);
   s+=circArrow(540,1200,300,-1,RED,1)+footSpin(540,1200,150,1.4,-1,5);
   s+=`<g transform="translate(830,${1640+560*.6}) scale(.6)">`+head({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',shock:1,noBlink:true,sweat:1})+'</g>';
   return s+UST(380,1680,'¡AL REVÉS!',(lt-.3)/.3,RED,120,-8)}},
 // 5 mano y pie del mismo lado
 {at:A(41)-.1,tr:'slide',cam:[[0,1.0,540,960]],draw:(lt)=>{let s=sky('g_lab');const pk=.5+.5*Math.sin(T*8);
   s+=YOU({x:540,y:1720,s:.95,smile:.3,arms:[30,40],elbows:[20,20]});
   s+=`<circle cx="292" cy="1539" r="${70+10*pk}" fill="none" stroke="${YEL}" stroke-width="14"/><circle cx="497" cy="1700" r="${80+10*pk}" fill="none" stroke="${YEL}" stroke-width="14"/>`;
   s+=`<path d="M300 1620 Q330 1720 420 1710" fill="none" stroke="${YEL}" stroke-width="12" stroke-dasharray="26 18"/>`;
   return s+sticker(540,820,'MISMO LADO = VAN JUNTOS',70,YEL,OUT,-3,(lt-(A(47)-A(41)))/.3)}},
 // 6 separarlos le cuesta a tu cerebro
 {at:A(53)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(61)-A(53),1.1,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(60)+rays(540,1150,'#ff9ab8',.12,14,T*.3);
   s+=brain(540+Math.sin(T*40)*4*cl(lt/.5),1150,1.9,1);
   return s+sticker(540,1700,'¡LE CUESTA MUCHÍSIMO!',80,YEL,OUT,-3,(lt-(A(56)-A(53)))/.3)}},
 // 7 con la mano izquierda, sale
 {at:A(61)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(66)-A(61),1.05,540,1150]],draw:(lt)=>{let s=sky('g_day');const p=cl((lt-.3)/1.2);
   s+=six(540,1050,1.3,p,'#7af07a')+hand(540-110+Math.sin(T*5)*30,1200,1.1,10);
   s+=footSpin(540,1680,100,.9,1,5)+circArrow(540,1680,200,1,YEL,1);
   return s+UST(840,880,'✓',(lt-1.2)/.3,'#2fb36a',150,-8)+sticker(540,1400,'MANO IZQUIERDA',70,'#fff',OUT,3,(lt-(A(64)-A(61)))/.3)}},
 // 8 mándaselo a tu grupo
 {at:A(66)-.1,tr:'iris',cam:[[0,1,540,1050],[2,1.05,540,1050]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1150,.9,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.48,shock:.8,noBlink:true,arms:[40,120],elbows:[20,60]})+F2({x:930,y:1820,s:.48,smile:1,arms:[150,30],elbows:[10,40]});
   return s+sticker(540,720,'¿QUIÉN LO CONSIGUE?',84,YEL,OUT,3,(lt-(A(70)-A(66)))/.3)}},
 // 9 venga, otra vez (bucle con el gancho)
 {at:A(75)-.1,tr:'zoom',cam:[[0,1.0,540,1250],[1.6,1.12,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+floor(1500,'g_wood');
   s+=circArrow(540,1150,300,1,YEL,1)+footSpin(540,1150,150,1.5,1,5)+six(250,1650,.7,cl(lt/1));
   s+=`<g transform="translate(830,${1700+560*.6}) scale(.6)">`+head({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',smile:.9,look:.3,noBlink:true})+'</g>';
   return s}},
];
