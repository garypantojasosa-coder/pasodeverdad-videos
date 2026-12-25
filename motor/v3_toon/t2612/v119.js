// PV119 · Mira 18 s el árbol en negativo y, al mirar el blanco, lo ves verde con bolas rojas (post-imagen negativa).
// Los conos que miraban el magenta (rojo+azul) se adaptan/cansan; al mirar el blanco responden mejor los del verde → se ve el color complementario.
// Fuentes: AMNH OLogy «Optical illusions and how they work: colors»; Scientific American «Bring Science Home: Afterimages» (2013);
// CSIRO Double Helix «optical illusion notes»; Wikipedia «Afterimage» (proceso oponente, Hering).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['puntito','blanco','ojos.','colores','revés.','punto…','parpadees.','¡Ahora,','blanco!','verde…','rojas','amarilla.','color.','ojo:','sensores','rosa','cansan…','verde.','niños…','primero.'];
const HOOK={end:A(11)-.05,y:90,lines:[['MIRA EL PUNTO BLANCO',WHITE,96],['Y EL ÁRBOL CAMBIA',YEL,120]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
// árbol: neg=true → colores invertidos (magenta, cian, azul) sobre negro; neg=false → verde, rojo, amarillo
const FX=540,FY=1150; // punto de fijación (no se mueve nunca)
function tree(x,y,s,neg,op=1){const G=neg?'#ff3cf2':'#16b640',B=neg?'#00e8ff':'#ff1f2e',S=neg?'#1f3cff':'#ffe100',TR=neg?'#70b4ff':'#8a4a10',L=neg?'#ff8cf8':'#5fe07a';
  const ln=neg?'':sw(9);
  let g=`<g transform="translate(${x},${y}) scale(${s})" opacity="${op}">`;
  g+=`<rect x="-55" y="300" width="110" height="150" fill="${TR}" ${ln}/>`;
  g+=`<path d="M0 -480 L-210 -120 L-120 -120 L-300 120 L-190 120 L-380 330 L380 330 L190 120 L300 120 L120 -120 L210 -120Z" fill="${G}" ${ln}/>`;
  g+=`<path d="M-150 -40 Q0 40 170 -60 M-250 210 Q0 300 260 190" stroke="${L}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  [[-90,-170],[100,-230],[-170,40],[160,60],[-260,260],[250,250],[-60,200],[90,180],[30,-330]].forEach(([a,b])=>{g+=`<circle cx="${a}" cy="${b}" r="38" fill="${B}" ${ln}/>`});
  g+=`<path d="M0 -640 L36 -546 L136 -546 L56 -486 L86 -390 L0 -450 L-86 -390 L-56 -486 L-136 -546 L-36 -546Z" fill="${S}" ${ln}/>`;
  return g+'</g>'}
function fix(col='#fff'){return `<circle cx="${FX}" cy="${FY}" r="15" fill="${col}"/>`}
function blackBg(){return `<rect x="-300" y="-300" width="1680" height="2520" fill="#000"/>`}
function whiteBg(){return `<rect x="-300" y="-300" width="1680" height="2520" fill="#f2f2f0"/>`}
// cuenta atrás (pantalla, sin mover nada cerca del punto)
function countdown(t){if(t<A(24)-.05||t>=A(34)-.05)return'';let i=24;while(i<33&&t>=A(i+1)-.05)i++;const v=34-i-24+10-(10);const n=10-(i-24);
  const u=cl((t-A(i))/.25);return `<g transform="translate(900,1560) scale(${1+.25*(1-u)})">${txt(0,0,String(n),110,YEL,'Anton',18)}</g>`}
const NEGSC=(lt,t)=>blackBg()+tree(FX,FY,1.18,true)+fix()+(t!=null?countdown(t):'');
// ojo con tres sensores (R, V, A): k = cansancio de los del rosa (rojo y azul)
function eye(x,y,s,k,glow){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-420 0 Q0 -330 420 0 Q0 330 -420 0Z" fill="#fff" ${sw(12)}/><circle cx="0" cy="0" r="170" fill="#4a90d0" ${sw(10)}/><circle cx="0" cy="0" r="80" fill="${OUT}"/><circle cx="-40" cy="-50" r="28" fill="#fff"/></g>`;
  return g}
function cone(x,y,col,h,tired,lab,p){if(p<=0)return'';const k=back(p);let g=`<g transform="translate(${x},${y}) scale(${k})"><rect x="-70" y="${-h}" width="140" height="${h}" rx="30" fill="${col}" ${sw(9)}/>`;
  g+=`<circle cx="-24" cy="${-h+50}" r="10" fill="${OUT}"/><circle cx="24" cy="${-h+50}" r="10" fill="${OUT}"/>`;
  g+=tired?`<path d="M-40 ${-h+50} h30 M10 ${-h+50} h30" ${sw(8)}/><text x="70" y="${-h-20}" font-family="Anton" font-size="70" fill="${OUT}">Z</text>`:`<path d="M-26 ${-h+86} Q0 ${-h+110} 26 ${-h+86}" fill="none" ${sw(7)}/>`;
  return g+`</g>`+txt(x,y+90,lab,60,WHITE,'Anton',12)}
const KIDA={skin:'#f1c4a0',hair:'#8a4a1a',hs:'messy',coat:'#e8443a',cs:'sweater',pants:'#2c3550'};
const KIDB={skin:'#c98a5a',hair:'#2a1a10',hs:'bun',fem:true,coat:'#2a8a4a',cs:'sweater',pants:'#3a2a4a'};

const SCENES=[
 // 0–18 s: imagen quieta (no mover la cámara: si se mueve, no hay post-imagen)
 {at:0,cam:[[0,1,540,960]],draw:(lt,t)=>NEGSC(lt,t)},
 // ¡Ahora, mira el blanco! → pantalla blanca con el mismo punto en el mismo sitio
 {at:A(34)-.02,tr:'none',cam:[[0,1,540,960]],draw:(lt)=>{let s=whiteBg()+`<circle cx="${FX}" cy="${FY}" r="12" fill="${OUT}"/>`;
   const p=cl((lt-(A(43)-A(34)))/1.2);s+=tree(FX,FY,1.18,false,p*.9);
   return s+(lt>A(38)-A(34)?sticker(540,1720,'¿LO VES?',90,YEL,OUT,-3,(lt-(A(38)-A(34)))/.3):'')}},
 // en la pantalla no hay ni un color
 {at:A(50)-.08,tr:'flash',cam:[[0,1,540,1100],[A(59)-A(50),1.05,540,1100]],draw:(lt)=>{let s=`<rect x="-300" y="-300" width="1680" height="2520" fill="#2a2140"/>`;
   s+=`<rect x="60" y="760" width="460" height="760" rx="30" fill="#000" ${sw(10)}/>`+tree(290,1210,.6,true)+`<rect x="560" y="760" width="460" height="760" rx="30" fill="#f2f2f0" ${sw(10)}/>`+tree(790,1210,.6,false,cl((lt-.6)/.5));
   s+=sticker(290,1640,'EN LA PANTALLA',56,WHITE,OUT,-3,(lt-.1)/.3)+sticker(790,1640,'EN TU CABEZA',56,YEL,OUT,3,(lt-.5)/.3);
   return s+UST(290,1440,'¡CERO VERDE!',cl((lt-(A(56)-A(50)))/.3),RED,64,8)}},
 // es tu ojo: los sensores que miraban el rosa se cansan
 {at:A(59)-.08,tr:'zoom',cam:[[0,1.0,540,1100],[A(70)-A(59),1.06,540,1150]],draw:(lt)=>{let s=`<rect x="-300" y="-300" width="1680" height="2520" fill="#2a2140"/>`+rays(540,900,'#fff6c8',.12,16,T*.2);
   s+=eye(540,880,.95,0);
   const tired=lt>A(68)-A(59);const pa=(lt-(A(62)-A(59)))/.3;
   s+=cone(260,1560,'#ff4a4a',tired?220:320,tired,'ROJO',pa)+cone(540,1560,'#3ad66b',320,false,'VERDE',pa-.3)+cone(820,1560,'#4a7aff',tired?220:320,tired,'AZUL',pa-.6);
   s+=lt>A(65)-A(59)?`<g opacity="${cl((lt-(A(65)-A(59)))/.3)}">${txt(540,1150,'ROSA = ROJO + AZUL',70,'#ff8cf8','Anton',14)}</g>`:'';
   return s+UST(540,1700,'SE CANSAN',cl((lt-(A(69)-A(59)))/.3),RED,80,-6)}},
 // al mirar el blanco, solo responden bien los del verde
 {at:A(70)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(81)-A(70),1.05,540,1100]],draw:(lt)=>{let s=whiteBg();
   s+=cone(260,1560,'#ff4a4a',200,true,'',1)+cone(540,1560,'#3ad66b',420+20*Math.sin(T*8),false,'',1)+cone(820,1560,'#4a7aff',200,true,'',1);
   s+=`<circle cx="540" cy="1000" r="${180+20*Math.sin(T*6)}" fill="#3ad66b" opacity=".35"/>`+tree(540,820,.45,false,cl((lt-(A(78)-A(70)))/.4));
   return s+sticker(540,1720,'GANA EL VERDE',96,'#3ad66b',OUT,-3,(lt-(A(75)-A(70)))/.3)}},
 // hazlo con los niños
 {at:A(81)-.08,tr:'iris',cam:[[0,1,540,1200],[A(85)-A(81),1.05,540,1200]],draw:(lt)=>{let s=`<rect x="-300" y="-300" width="1680" height="2520" fill="#f3e2c4"/><rect x="-300" y="1620" width="1680" height="700" fill="#b9824e"/>`;
   s+=person(Object.assign({},KIDA,{x:300,y:1640,s:.85,smile:1,look:.6,arms:[20,120],elbows:[0,-60]}))+person(Object.assign({},KIDB,{x:780,y:1640,s:.85,smile:1,look:-.6,arms:[120,20],elbows:[-60,0]}));
   s+=`<g transform="translate(540,1180) rotate(${Math.sin(T*2)*3})"><rect x="-170" y="-240" width="340" height="480" rx="34" fill="#1d1f2a" ${sw(10)}/><rect x="-150" y="-215" width="300" height="430" rx="16" fill="#000"/></g>`+tree(540,1200,.32,true);
   return s+sticker(540,750,'CON LOS NIÑOS',100,YEL,OUT,3,(lt-.1)/.3)}},
 // ...y mirad quién lo ve primero → vuelve al árbol (bucle)
 {at:A(85)-.06,tr:'zoom',cam:[[0,1,540,960]],draw:(lt)=>NEGSC(lt)+sticker(540,1600,'¿QUIÉN LO VE PRIMERO?',74,YEL,OUT,-3,(lt-.2)/.3)},
];
