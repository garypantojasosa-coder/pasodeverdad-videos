// PV134 · ¿Una B o un 13? Bruner y Minturn 1955 (Harvard), «Perceptual identification and perceptual organization», J. Gen. Psychol. 53:21-28.
// Una B «rota» (la parte curva separada ~1 mm del palo): tras letras (L, M, Y, A) la mayoría la nombró B; tras números (16, 17, 10, 12), 13 (83-88 %).
// Fuentes: Simply Psychology «Bruner and Minturn's Perceptual Set Study (1955)»; Griggs, Psychology: A Concise Introduction (Macmillan), 3.3.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['B…','13?','Decídelo','ya.','mismo','dibujo,','correctas.','letras:','números:','nada…','cerebro','elegido','1955,','Harvard:','letras','B,','números,','13.','Mándaselo','grupo…','¿B','13?'];
const HOOK={end:A(8)-.05,y:90,lines:[['¿UNA B',WHITE,150],['O UN 13?',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(10),.3,10],[A(39),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function brain(x,y,s=1,sweat=0){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${sweat?Math.sin(T*30)*2:0})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/>`;
  if(sweat)g+=`<path d="M210 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/><path d="M-230 -20 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
// la figura ambigua: palo + dos curvas separadas del palo (B rota = 13)
function glyph(x,y,s=1,col=OUT,glow=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  if(glow)g+=`<circle cx="10" cy="0" r="${300+12*Math.sin(T*8)}" fill="#fff36a" opacity="${.25*glow}"/>`;
  g+=`<rect x="-150" y="-220" width="70" height="440" fill="${col}"/>`;
  g+=`<path d="M-62 -185 H30 Q150 -185 150 -95 Q150 -10 40 -10 H-48 M40 -10 Q175 -10 175 95 Q175 185 30 185 H-62" fill="none" stroke="${col}" stroke-width="70" stroke-linejoin="round"/>`;
  return g+'</g>'}
function card(x,y,w,h,inner,rot=0,bgc='#f6efe0'){return `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26" fill="${bgc}" ${sw(10)}/>${inner}</g>`}
function tileT(x,y,t,p=1,col=OUT,bgc='#f6efe0'){if(p<=0)return '';const s=Math.min(1,p)*(1+.15*Math.max(0,1-p*1.3));return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-160" width="260" height="320" rx="26" fill="${bgc}" ${sw(10)}/>${txt(0,95,t,260,col,'Anton',0)}</g>`}
function tileG(x,y,p=1,glow=0){if(p<=0)return '';const s=Math.min(1,p);return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-160" width="260" height="320" rx="26" fill="${glow?'#fff3b0':'#f6efe0'}" ${sw(10)}/>${glyph(8,0,.56)}</g>`}
const FAM=[{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#e9b48c',hair:'#e8e8e8',hs:'short',coat:'#2a8a4a',cs:'sweater'}];
const HOOKSC=(lt)=>bg('#3a2a5a')+rays(540,1150,'#fff6c8',.08,16,T*.15)+card(540,1180,700,760,glyph(10,0,1.2+.01*Math.sin(T*2)));
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(8)-.2,1.05,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(8)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(10)-A(8),1.05,540,1150]],draw:(lt)=>bg('#183a5c')+card(540,880,520,560,glyph(8,0,.9))+choice(540,1330,'B','13',cl(lt/.25),110)},
 // Es el mismo dibujo, y las dos respuestas son correctas.
 {at:A(10)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(20)-A(10),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=card(290,980,400,460,glyph(8,0,.72),-3)+card(790,980,400,460,glyph(8,0,.72),3);
   s+=tag(290,1340,'B',110,YEL,-4,(lt-.1)/.3)+tag(790,1340,'13',110,'#7ad0ff',4,(lt-.3)/.3);
   s+=UST(540,1600,'¡LAS DOS VALEN!',cl((lt-(A(17)-A(10)))/.3),'#2a9a4a',100,-5);
   return s}},
 // Pero mira qué pasa si lo pongo entre letras: A, B, C.
 {at:A(20)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(32)-A(20),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=tag(540,820,'ENTRE LETRAS',84,YEL,-3,lt/.3);
   s+=tileT(225,1200,'A',(lt-(A(29)-A(20)))/.25)+tileG(540,1200,1,lt>A(30)-A(20))+tileT(855,1200,'C',(lt-(A(31)-A(20)))/.25);
   if(lt>A(30)-A(20)+.3)s+=txt(540,1520,'B',150,YEL,'Anton',16);
   return s}},
 // Y ahora, entre números: 12, 13, 14.
 {at:A(32)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(39)-A(32),1.05,540,1150]],draw:(lt)=>{let s=bg('#1d3a2a');
   s+=tag(540,820,'ENTRE NÚMEROS',84,'#7ad0ff',3,lt/.3);
   s+=tileT(225,1200,'12',(lt-(A(36)-A(32)))/.25,OUT)+tileG(540,1200,1,lt>A(37)-A(32))+tileT(855,1200,'14',(lt-(A(38)-A(32)))/.25,OUT);
   if(lt>A(37)-A(32)+.3)s+=txt(540,1520,'13',150,'#7ad0ff','Anton',16);
   return s}},
 // No he cambiado nada… y tu cerebro ya ha elegido por ti.
 {at:A(39)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(51)-A(39),1.06,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a');
   s+=tileT(225,880,'A',1)+tileG(540,880,1,1)+tileT(855,880,'C',1);
   s+=tileT(225,1260,'12',1)+tileG(540,1260,1,1)+tileT(855,1260,'14',1);
   s+=`<path d="M540 1050 V1090" stroke="${RED}" stroke-width="14"/>`+txt(540,1095,'=',120,RED,'Anton',12);
   if(lt>A(43)-A(39))s+=brain(540,1640,.8,1);
   return s+UST(540,1480,'¡IGUALES!',cl((lt-(A(40)-A(39)))/.3),RED,100,-6)}},
 // Lo probaron en 1955, en Harvard:
 {at:A(51)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(57)-A(51),1.06,540,1150]],draw:(lt)=>{let s=bg('#7a5a3a');
   const fl=Math.floor(T*3)%2;
   s+=`<rect x="140" y="760" width="800" height="620" rx="30" fill="#2a2420" ${sw(10)}/><rect x="190" y="810" width="700" height="520" fill="${fl?'#f6efe0':'#3a3430'}" ${sw(8)}/>`;
   if(fl)s+=glyph(540,1070,.85);
   s+=counterBox(540,1560,'1955','',cl((lt-(A(54)-A(51)))/.3),YEL);
   return s+sticker(540,1800,'HARVARD',90,'#a51c30',WHITE,-3,(lt-(A(56)-A(51)))/.3)}},
 // quien esperaba letras veía una B, y quien esperaba números, un 13.
 {at:A(57)-.08,tr:'slide',cam:[[0,1.0,540,1200],[A(69)-A(57),1.04,540,1200]],draw:(lt)=>{let s=bg('#183a5c');
   s+=person(Object.assign({},FAM[1],{x:290,y:1880,s:.72,smile:1}))+person(Object.assign({},FAM[0],{x:790,y:1880,s:.72,smile:1}));
   s+=bubble(270,900,'A · L · M…',cl((lt-(A(58)-A(57)))/.3),58,'left');
   s+=bubble(800,900,'10 · 12…',cl((lt-(A(64)-A(57)))/.3),58,'right');
   s+=tileG(540,1200,1);
   s+=tag(250,1080,'B',110,YEL,-5,(lt-(A(62)-A(57)))/.3)+tag(830,1080,'13',110,'#7ad0ff',5,(lt-(A(68)-A(57)))/.3);
   return s}},
 // Mándaselo al grupo… y que cada uno diga:
 {at:A(69)-.08,tr:'iris',cam:[[0,1,540,1200],[A(77)-A(69),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=person(Object.assign({},FAM[0],{x:200,y:1900,s:.6,smile:1,talk:lt>A(74)-A(69)}))+person(Object.assign({},FAM[1],{x:540,y:1900,s:.6,smile:1}))+person(Object.assign({},FAM[2],{x:880,y:1900,s:.6,smile:1}));
   s+=tag(200,1330,'B',90,YEL,-6,(lt-(A(74)-A(69)))/.3)+tag(540,1300,'13',90,'#7ad0ff',4,(lt-(A(75)-A(69)))/.3)+tag(880,1330,'B',90,YEL,6,(lt-(A(76)-A(69)))/.3);
   return s+phone(540,880,.55,lt/.35,'ENVIAR')}},
 // ¿B o 13? → bucle
 {at:A(77)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
