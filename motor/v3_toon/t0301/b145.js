// PV145 · Ahora estás viendo tu nariz. Live Science, «Why don't you usually see your nose?» (Michael Webster, Universidad de Nevada en Reno):
// la nariz está siempre en el campo visual, pero el cerebro la filtra porque es constante e invariable (visión predictiva); al prestarle atención
// o al cerrar un ojo se hace evidente. Scientific American, «Your Hidden Censor: What Your Mind Will Not Let You See»; IFLScience, ScienceABC.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const KEY=['viendo','nariz.','abajo,','Ahí','está.','Siempre','segundo','vida.','cerebro','borra,','cambia','nada','Cierra','ojo…','todavía','más.','problema','dicho…','borrarla.','Intenta','verla.','Mándaselo','mensaje:','nariz.','¿Ya','verla?','tampoco.'];
const HOOK={end:A(6)-.05,y:90,lines:[['AHORA ESTÁS VIENDO',WHITE,98],['TU NARIZ',YEL,160]]};
SHAKES=[[A(12),.3,10],[A(46),.3,8]];
const NF='<defs><filter id="nb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter></defs>';
// la nariz vista desde dentro (primera persona): dos siluetas borrosas abajo en el centro. op opacidad, one = un ojo cerrado (-1 izq / 1 der / 0 ambos)
function povNose(op=.5,one=0,hl=0){let g=NF;const side=(dx,o)=>`<path d="M${540+dx-150} 2000 Q${540+dx-120} 1500 ${540+dx-10} 1330 Q${540+dx+40} 1300 ${540+dx+70} 1380 Q${540+dx+150} 1620 ${540+dx+160} 2000Z" fill="#f2b48e" opacity="${o}" filter="url(#nb)"/>`;
  if(one===0)g+=side(-110,Math.min(1,op*1.25))+side(110,Math.min(1,op*1.25));else g+=side(one*-70,Math.min(1,op*1.5));
  if(hl>0)g+=`<path d="M300 1960 Q330 1420 540 1250 Q750 1420 780 1960" fill="none" stroke="${YEL}" stroke-width="14" stroke-dasharray="40 26" opacity="${hl}"/>`;
  return g}
// habitación vista en primera persona
function room(){return bg('#3a4a6a')+`<rect x="-100" y="1380" width="1300" height="800" fill="#6a4a32" ${sw(10)}/>`+windowFrame(140,720,360,340,`<circle cx="400" cy="800" r="46" fill="#fff0b8"/>`)+
  `<rect x="600" y="780" width="300" height="200" fill="#c9a06a" ${sw(9)}/><rect x="630" y="810" width="240" height="140" fill="#fffdf2" ${sw(6)}/><path d="M680 880 L740 830 L800 900 L840 860" fill="none" stroke="#3aa0ff" stroke-width="10"/>`+
  `<rect x="100" y="1120" width="880" height="200" rx="40" fill="#e8443a" ${sw(10)}/><rect x="60" y="1060" width="120" height="300" rx="40" fill="#c83a30" ${sw(10)}/><rect x="900" y="1060" width="120" height="300" rx="40" fill="#c83a30" ${sw(10)}/>`}
// cara bizca mirando su nariz (cross 0..1)
function crossFace(x,y,s,o={}){const c=cl(o.cross==null?1:o.cross);let g=efc(x,y,s,Object.assign({},o,{m:o.m||'o'}));
  g+=`<g transform="translate(${x},${y}) scale(${s})"><circle cx="-62" cy="-40" r="26" fill="#fff" ${sw(6)}/><circle cx="62" cy="-40" r="26" fill="#fff" ${sw(6)}/>`;
  if(o.wink)g+=`<rect x="-92" y="-70" width="60" height="60" fill="${o.skin||'#f1c4a0'}"/><path d="M-92 -38 Q-62 -26 -32 -38" fill="none" ${sw(9)}/>`;else g+=`<circle cx="${-62+c*12}" cy="${-36+c*10}" r="11" fill="${OUT}"/>`;
  g+=`<circle cx="${62-c*12}" cy="${-36+c*10}" r="11" fill="${OUT}"/>`;
  if(o.glow)g+=`<ellipse cx="0" cy="18" rx="46" ry="52" fill="${YEL}" opacity="${.35+.2*Math.sin(T*8)}"/>`;
  return g+'</g>'}
// cerebro con goma de borrar (erase 0..1 movimiento, broken)
function brain(x,y,s,o={}){const sh=o.shock||0;let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(T*3)*3})">`;
  g+=`<path d="M-200 40 Q-230 -120 -100 -170 Q-40 -230 40 -190 Q150 -220 200 -110 Q260 0 190 90 Q120 160 0 130 Q-140 160 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -100 q40 30 0 70 M-20 -150 q40 50 -10 100 q-30 40 20 80 M90 -140 q-30 50 20 90 M150 -40 q-40 20 -10 70" fill="none" stroke="#c8588a" stroke-width="10" stroke-linecap="round"/>`;
  g+=sh?`<circle cx="-60" cy="-20" r="30" fill="#fff" ${sw(6)}/><circle cx="60" cy="-20" r="30" fill="#fff" ${sw(6)}/><circle cx="-60" cy="-16" r="12" fill="${OUT}"/><circle cx="60" cy="-16" r="12" fill="${OUT}"/><ellipse cx="0" cy="70" rx="28" ry="32" fill="#5a1222" ${sw(6)}/>`:
    `<path d="M-84 -24 Q-60 -40 -36 -24 M36 -24 Q60 -40 84 -24" fill="none" ${sw(8)}/><path d="M-40 60 Q0 90 40 60" fill="none" ${sw(8)}/>`;
  g+='</g>';
  if(o.eraser!=null){const e=o.eraser,ex=x+200*s+Math.sin(T*12)*40*e,ey=y+120*s;g+=`<g transform="translate(${ex},${ey}) rotate(-25)"><rect x="-70" y="-40" width="140" height="80" rx="14" fill="#ff6b8a" ${sw(8)}/><rect x="-70" y="-40" width="50" height="80" rx="10" fill="#3aa0ff" ${sw(8)}/></g>`;
    if(o.broken)g+=`<path d="M${ex-20} ${ey-50} l30 40 l-20 20 l30 40" fill="none" stroke="${OUT}" stroke-width="10"/>`}
  return g}
const HOOKSC=(lt)=>room()+povNose(.55+.1*Math.sin(T*2),0,0)+arrow([860,1120],[660,1440],cl((lt+.5)/.35),YEL,26)+tag(840,1060,'TU NARIZ',80,YEL,-6,(lt+.5)/.3);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(6)-.2,1.05,540,1180]],draw:(lt)=>HOOKSC(lt)},
 // Mira abajo, sin mover la cabeza…
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(12)-A(6),1.15,540,1250]],draw:(lt)=>{let s=bg('#24364a')+crossFace(540,1250,1.45,Object.assign({},ME,{cross:cl(lt/.5)}));
   return s+tag(540,1700,'MIRA ABAJO',96,YEL,-4,lt/.3)+tag(540,780,'SIN MOVER LA CABEZA',70,WHITE,3,(lt-(A(8)-A(6)))/.3)}},
 // Ahí está.
 {at:A(12)-.08,tr:'flash',cam:[[0,1.08,540,1350],[A(14)-A(12),1.0,540,1150]],draw:(lt)=>room()+povNose(.8,0,cl(lt/.2))+UST(540,1130,'¡AHÍ ESTÁ!',cl(lt/.2),RED,130,-8)},
 // Siempre ha estado ahí, cada segundo de tu vida.
 {at:A(14)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(23)-A(14),1.05,540,1160]],draw:(lt)=>{let s=bg('#1d2a4a');
   const m=lt*40;s+=clockFace(540,1200,260,m/12,m);
   s+=calendarPages(860,1620,Math.floor(lt*6));
   return s+sticker(540,800,'SIEMPRE',120,YEL,OUT,-4,lt/.3)+tag(360,1660,'CADA SEGUNDO',70,WHITE,4,(lt-(A(18)-A(14)))/.3)}},
 // Pero tu cerebro la borra, porque nunca cambia y no le sirve de nada verla.
 {at:A(23)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(38)-A(23),1.05,540,1160]],draw:(lt)=>{let s=room();const f=1-cl((lt-.4)/1.5);
   s+=povNose(.55*f+.03,0,0)+brain(540,950,1.05,{eraser:1});
   s+=tag(540,700,'TU CEREBRO LA BORRA',74,YEL,-3,(lt-(A(26)-A(23)))/.3);
   return s+tag(300,1250,'NUNCA CAMBIA',64,WHITE,-5,(lt-(A(29)-A(23)))/.3)+tag(780,1340,'NO SIRVE DE NADA',60,WHITE,5,(lt-(A(34)-A(23)))/.3)}},
 // Cierra un ojo… y la verás todavía más.
 {at:A(38)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(46)-A(38),1.08,540,1250]],draw:(lt)=>{const l2=lt-(A(41)-A(38));let s=room()+povNose(l2>0?.9:.5,l2>0?1:0,0);
   s+=crossFace(840,1040,.45,Object.assign({},ME,{wink:1,m:'smile'}));
   return s+sticker(400,800,'CIERRA UN OJO',90,YEL,OUT,-4,lt/.3)+(l2>0?UST(540,1180,'¡TODAVÍA MÁS!',cl(l2/.25),RED,100,-6):'')}},
 // El problema es que ahora que te lo he dicho… tu cerebro ya no puede borrarla.
 {at:A(46)-.08,tr:'zoom',cam:[[0,1.08,540,1200],[A(62)-A(46),1.0,540,1150]],draw:(lt)=>{const l2=lt-(A(56)-A(46));let s=room()+povNose(.6+cl(l2/.5)*.35,0,cl(l2/.3));
   s+=brain(540,1070,.95,{shock:1,eraser:0,broken:l2>0});
   return s+sticker(540,700,'EL PROBLEMA…',96,WHITE,OUT,-3,lt/.3)+(l2>0?UST(540,1250,'¡YA NO PUEDE BORRARLA!',cl(l2/.25),RED,80,-5):'')}},
 // Intenta no verla.
 {at:A(62)-.08,tr:'flash',cam:[[0,1.15,540,1300],[A(65)-A(62),1.0,540,1150]],draw:(lt)=>room()+povNose(.95,0,1)+UST(540,1120,'INTENTA NO VERLA',cl(lt/.2),RED,110,-6)},
 // Mándaselo a alguien con este mensaje: mira tu nariz.
 {at:A(65)-.08,tr:'iris',cam:[[0,1,540,1200],[A(74)-A(65),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=phone(540,1050,.9,lt/.35,'ENVIAR');
   s+=bubble(540,780,'MIRA TU NARIZ',56,(lt-(A(70)-A(65)))/.3,'right','#dcf8c6');
   return s+crossFace(850,1520,.42,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,cross:cl((lt-(A(71)-A(65)))/.4)})+tag(330,1640,'MÁNDASELO',80,YEL,-4,(lt-.2)/.3)}},
 // ¿Ya has dejado de verla? Yo tampoco. → bucle
 {at:A(74)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt+1)+UST(540,760,'¿YA NO LA VES?',cl((lt-(A(76)-A(74)))/.3),RED,100,-6)},
];
