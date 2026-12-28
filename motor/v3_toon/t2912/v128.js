// PV128 · «Tu pie te va a desobedecer»: gira el pie derecho en el sentido de las agujas del reloj y dibuja un 6 con la mano derecha → el pie cambia de sentido.
// Acoplamiento de mano y pie del mismo lado: moverlos en el mismo sentido es fácil; en sentidos contrarios es difícil y tiende a pasar al mismo sentido.
// Fuentes: Baldissera, Cavallari y Civaschi 1982 (Neuroscience Letters, «Preferential coupling between voluntary movements of ipsilateral limbs»);
// Baldissera, Cavallari, Marini y Tassone 1991 (Experimental Brain Research 83:375-380), Universidad de Milán; Swinnen 2002 (Nature Reviews Neuroscience, «Intermanual coordination»).
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['pie','desobedecer.','derecho','círculos,','reloj.','6','mano','derecha.','vuelta.','práctica:','cerebro','ata','mismo','contrarios','muchísimo.','Universidad','Milán.','izquierdo,','igual.','Mándaselo','controla','todo…','desobedece.'];
const HOOK={end:A(6)-.05,y:90,lines:[['GIRA EL PIE DERECHO',WHITE,104],['Y DIBUJA UN 6',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(33),.4,14],[A(57),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
const SKIN='#f1c4a0';
// pierna vista de frente desde arriba: la espinilla baja desde (x,y-520) al tobillo (x,y); la punta del pie traza un círculo (ang en radianes)
function leg(x,y,ang,o={}){const r=o.r||110,tx=x+Math.cos(ang)*r,ty=y+120+Math.sin(ang)*r*.55;const pants=o.pants||'#2c3550',sock=o.sock||'#ffd23f',shoe=o.shoe||'#e2393b';
  const L=(x1,y1,x2,y2,c,w)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${OUT}" stroke-width="${w+18}" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const ax=x+Math.cos(ang)*r*.25,ay=y+Math.sin(ang)*r*.12;
  let s=`<ellipse cx="${x}" cy="${y+150}" rx="${r+80}" ry="${r*.45}" fill="#000" opacity=".18"/>`;
  s+=L(x,y-560,ax,ay-80,pants,150)+L(ax,ay-90,ax,ay,sock,96);
  const fa=Math.atan2(ty-ay,tx-ax)*180/Math.PI;
  s+=`<g transform="translate(${ax},${ay}) rotate(${fa})"><path d="M-40 -58 L${r+30} -46 Q${r+90} -10 ${r+60} 40 Q${r+20} 64 -30 58 Q-70 0 -40 -58Z" fill="${shoe}" ${sw(9)}/><path d="M${r+10} -40 Q${r+50} 0 ${r+20} 44" fill="none" stroke="#fff" stroke-width="10" opacity=".7"/></g>`;
  return s}
// flecha circular alrededor de (x,y): dir=1 horario, -1 antihorario
function circArrow(x,y,r,dir,col,p=1,ry=.55){if(p<=0)return'';const n=40,a0=-Math.PI*.15+T*dir*2.2;let pts=[];for(let i=0;i<=n*cl(p)*.82;i++){const a=a0+dir*i/n*Math.PI*2;pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r*ry])}
  if(pts.length<3)return'';const e=pts[pts.length-1],q=pts[pts.length-3],ang=Math.atan2(e[1]-q[1],e[0]-q[0])*180/Math.PI;
  return `<path d="M${pts.map(v=>v.join(' ')).join(' L')}" fill="none" stroke="${OUT}" stroke-width="34" stroke-linecap="round"/><path d="M${pts.map(v=>v.join(' ')).join(' L')}" fill="none" stroke="${col}" stroke-width="18" stroke-linecap="round"/><g transform="translate(${e[0]},${e[1]}) rotate(${ang})"><path d="M10 0 L-44 -34 L-44 34Z" fill="${col}" ${sw(8)}/></g>`}
// el 6: trazo de arriba a la izquierda y bucle en sentido antihorario
function sixPts(x,y,s=1){const P=[];for(let i=0;i<=20;i++){const u=i/20;const bx=(1-u)*(1-u)*70+2*(1-u)*u*(-90)+u*u*(-80),by=(1-u)*(1-u)*(-200)+2*(1-u)*u*(-150)+u*u*(40);P.push([x+bx*s,y+by*s])}
  for(let i=1;i<=40;i++){const a=Math.PI-i/40*Math.PI*2;P.push([x+(Math.cos(a)*80)*s,y+(40+Math.sin(a)*-1*-80+0)*s])}return P}
function six(x,y,s,p,col=YEL){const P=sixPts(x,y,s);const k=Math.max(2,Math.floor(P.length*cl(p)));const Q=P.slice(0,k);const d='M'+Q.map(v=>v.join(' ')).join(' L');const h=Q[Q.length-1];
  return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="${44*s}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${26*s}" stroke-linecap="round" stroke-linejoin="round"/>${hand(h[0]+40*s,h[1]+60*s,s*1.1)}`}
function hand(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-20)"><path d="M-30 0 L-30 -70 Q-30 -88 -14 -88 Q0 -88 0 -70 L0 -20 L30 -24 Q50 -10 44 30 Q36 80 -6 84 Q-50 84 -52 40 Z" fill="${SKIN}" ${sw(7)}/><rect x="-46" y="70" width="80" height="80" fill="#4a6fa5" ${sw(7)}/></g>`}
// ángulo del pie: horario hasta ts, luego antihorario
function fang(t,ts){const w=7.5;return t<ts?w*t:w*ts-w*(t-ts)}
function brain(x,y,s=1,sweat=0){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${sweat?Math.sin(T*30)*2:0})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/>`;
  if(sweat)g+=`<path d="M210 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/><path d="M-230 -20 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
function rope(x1,y1,x2,y2,p){if(p<=0)return'';const mx=(x1+x2)/2+60*Math.sin(T*3),my=(y1+y2)/2;const d=`M${x1} ${y1} Q${mx} ${my} ${x1+(x2-x1)*cl(p)} ${y1+(y2-y1)*cl(p)}`;return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c98a3a" stroke-width="16" stroke-dasharray="22 12" stroke-linecap="round"/>`}
function itFlag(x,y,w){const h=w*.66;return `<g transform="translate(${x-w/2},${y-h/2})"><rect width="${w/3}" height="${h}" fill="#009246"/><rect x="${w/3}" width="${w/3}" height="${h}" fill="#fff"/><rect x="${2*w/3}" width="${w/3}" height="${h}" fill="#ce2b37"/><rect width="${w}" height="${h}" fill="none" ${sw(8)}/></g>`}
function uni(x,y){let s=`<g transform="translate(${x},${y})"><path d="M-330 -200 L0 -330 L330 -200Z" fill="#e9d8b0" ${sw(10)}/><rect x="-310" y="-200" width="620" height="360" fill="#f3e6c4" ${sw(10)}/>`;for(let i=0;i<5;i++)s+=`<rect x="${-270+i*120}" y="-160" width="60" height="280" fill="#d8c290" ${sw(7)}/>`;return s+`<rect x="-340" y="160" width="680" height="40" fill="#cdb27a" ${sw(8)}/></g>`}
const BOSS={skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a8a4a',cs:'suit',tie:RED,pants:'#2a2a3a'};
const HOOKSC=(lt)=>{const ts=1.1;let s=bg('#183a5c')+rays(540,1350,'#9fd8ff',.12,16,T*.3);
  s+=leg(420,1420,fang(lt,ts),{});
  s+=circArrow(420+0,1540,190,lt<ts?1:-1,lt<ts?'#3ad66b':RED,1);
  s+=six(800,1130,1.5,cl((lt+.5)/1.3));
  return s+(lt>ts?exclaim(250,1050,cl((lt-ts)/.3),'?'):'')};
const SCENES=[
 {at:0,cam:[[0,1.0,540,1200],[A(6)-.2,1.05,540,1220]],draw:(lt)=>HOOKSC(lt)},
 // Siéntate y gira el pie derecho en círculos, como las agujas del reloj.
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(19)-A(6),1.06,540,1270]],draw:(lt)=>{let s=bg('#2a2140')+stars(30,700,3);
   s+=clockFace(830,1020,150,(T*.6)%12,(T*7)%60);
   s+=leg(440,1500,fang(lt,99));
   s+=circArrow(440,1620,190,1,'#3ad66b',cl((lt-(A(13)-A(6)))/.4));
   return s+sticker(540,1640,'COMO EL RELOJ',80,'#3ad66b',OUT,-3,(lt-(A(14)-A(6)))/.3)}},
 // Sin parar… dibuja un 6 en el aire con la mano derecha.
 {at:A(19)-.08,tr:'slide',cam:[[0,1.0,540,1250],[A(31)-A(19),1.05,540,1250]],draw:(lt)=>{let s=bg('#183a5c');
   s+=leg(360,1500,fang(lt,99))+circArrow(360,1620,190,1,'#3ad66b',1);
   s+=sticker(360,1640,'SIN PARAR',70,'#3ad66b',OUT,-3,(lt-.1)/.3);
   s+=six(790,1120,1.4,cl((lt-(A(21)-A(19)))/1.6));
   return s+sticker(800,1120,'UN 6',100,YEL,OUT,4,(lt-(A(23)-A(19)))/.3)}},
 // ¿Lo notas? Tu pie se ha dado la vuelta.
 {at:A(31)-.08,tr:'flash',cam:[[0,1.15,540,1450],[A(40)-A(31),1.2,540,1480]],draw:(lt)=>{let s=bg('#7a1020')+rays(540,1450,'#fff6c8',.16,18,T*.5);
   s+=leg(540,1450,fang(lt+3,3.3))+circArrow(540,1570,200,lt<.2?1:-1,lt<.2?'#3ad66b':RED,1);
   s+=six(860,1200,.9,1);
   return s+UST(540,980,'¡SE DIO LA VUELTA!',cl((lt-(A(33)-A(31)))/.25),YEL,84,-6)}},
 // No es falta de práctica: tu cerebro ata la mano y el pie del mismo lado,
 {at:A(40)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(56)-A(40),1.04,540,1250]],draw:(lt)=>{let s=bg('#2a2140')+stars(30,700,5);
   s+=lt<A(46)-A(40)?sticker(540,1650,'NO ES FALTA DE PRÁCTICA',62,WHITE,OUT,-3,lt/.3):sticker(540,1650,'MISMO LADO = ATADOS',72,YEL,OUT,3,(lt-(A(46)-A(40)))/.3);
   s+=brain(400,1150,.8);
   const p=cl((lt-(A(47)-A(40)))/.6);
   s+=hand(860,1300,1.3)+`<g transform="translate(860,1660) scale(.9) rotate(-10)"><path d="M-60 -50 L120 -40 Q190 0 150 50 L-60 50Z" fill="${RED}" ${sw(9)}/></g>`;
   s+=rope(560,1150,820,1280,p)+rope(860,1360,860,1600,cl((lt-(A(49)-A(40)))/.6));
   return s}},
 // y moverlos en sentidos contrarios le cuesta muchísimo.
 {at:A(56)-.08,tr:'slide',cam:[[0,1.0,540,1250],[A(64)-A(56),1.08,540,1250]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.1,16,T*.3);
   s+=brain(540,1000,.95,1);
   s+=circArrow(300,1500,140,1,'#3ad66b',cl((lt-.3)/.4),1)+circArrow(780,1500,140,-1,RED,cl((lt-.5)/.4),1);
   s+=txt(300,1530,'PIE',60,WHITE,'Anton',12)+txt(780,1530,'MANO',60,WHITE,'Anton',12);
   return s+UST(540,1560,'¡CORTOCIRCUITO!',cl((lt-(A(62)-A(56)))/.25),RED,84,-5)}},
 // Lo midieron en la Universidad de Milán.
 {at:A(64)-.08,tr:'iris',cam:[[0,1.0,540,1250],[A(71)-A(64),1.05,540,1230]],draw:(lt)=>{let s=bg('#9fd8ff')+`<rect x="-900" y="1500" width="2900" height="900" fill="#7cc26a"/>`;
   s+=uni(540,1300)+`<g transform="translate(540,${980+Math.sin(T*3)*6})">${itFlag(0,0,220)}</g><path d="M540 1060 V1140" ${sw(8)}/>`;
   s+=paper(820,1650,300,180,6,['RITMO','MANO + PIE'],'ESTUDIO',RED,(lt-.4)/.3);
   return s+sticker(540,780,'UNIVERSIDAD DE MILÁN',72,YEL,OUT,-3,(lt-(A(68)-A(64)))/.3)}},
 // Y con el lado izquierdo, pasa igual.
 {at:A(71)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(78)-A(71),1.05,540,1250]],draw:(lt)=>{let s=bg('#183a5c');
   s+=`<g transform="translate(1080,0) scale(-1,1)">${leg(360,1500,fang(lt,.9))}${circArrow(360,1620,190,lt<.9?1:-1,lt<.9?'#3ad66b':RED,1)}${six(790,1120,1.4,cl(lt/1.2))}</g>`;
   return s+sticker(540,780,'LADO IZQUIERDO: IGUAL',70,WHITE,OUT,-3,(lt-(A(75)-A(71)))/.3)}},
 // Mándaselo al que dice que lo controla todo…
 {at:A(78)-.08,tr:'slide',cam:[[0,1,540,1250],[A(86)-A(78),1.05,540,1250]],draw:(lt)=>{let s=bg('#2a2140')+snow(30,90,3);
   s+=person(Object.assign({},BOSS,{x:330,y:1800,s:1.0,smile:1,arms:[20,150],elbows:[0,40]}));
   s+=sticker(400,770,'YO LO CONTROLO TODO',56,WHITE,OUT,-3,(lt-(A(81)-A(78)))/.3);
   return s+phone(800,1300,.75,(lt-.1)/.35,'ENVIAR')}},
 // …y mira cómo su pie también le desobedece. → bucle
 {at:A(86)-.08,tr:'flash',cam:[[0,1,540,1250],[A(89)-A(86),1.06,540,1300]],draw:(lt)=>{let s=bg('#7a1020')+rays(540,1300,'#fff6c8',.14,18,T*.5);
   s+=person(Object.assign({},BOSS,{x:540,y:1820,s:1.0,shock:1,arms:[20,150],elbows:[0,40]}));
   return s+circArrow(540,1700,220,-1,RED,1)+exclaim(800,1000,cl(lt/.3),'?')}},
 {at:A(89)-.06,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.03,540,1200]],draw:(lt)=>HOOKSC(lt)},
];
