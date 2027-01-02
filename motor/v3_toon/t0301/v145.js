// cabecera común de la tanda t0301
const A=i=>WORDS[i].s;
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
const ME={skin:'#f1c4a0',hair:'#a05a2a',coat:'#e8443a'};
// nube de pensamiento
function thought(x,y,rx,ry,inner='',p=1,fx=null,fy=null){if(p<=0)return'';const k=back(p);let s=`<g transform="translate(${x},${y}) scale(${k})">`;
  let d='';const n=10;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;d+=`<circle cx="${Math.cos(a)*rx*.86}" cy="${Math.sin(a)*ry*.82}" r="${ry*.42}"/>`}
  s+=`<g fill="#fff" ${sw(10)}>${d}</g><g fill="#fff">${d.replace(/r="[\d.]+"/g,m=>'r="'+(parseFloat(m.slice(3))-6)+'"')}</g><ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#fff"/>`+inner+`</g>`;
  if(fx!==null){s+=`<circle cx="${fx}" cy="${fy}" r="20" fill="#fff" ${sw(6)}/><circle cx="${(fx+x)/2}" cy="${(fy+y+ry)/2}" r="32" fill="#fff" ${sw(6)}/>`}
  return s}
// cara de frente con orejas que se mueven (wig 0..1), esfuerzo (strain), boca: 'smile'|'o'|'flat'|'yawn' (yawn 0..1), ojos cerrados (shut 0..1), oreja que gira hacia un lado (turn -1..1)
function efc(x,y,s,o={}){const sk=o.skin||'#f1c4a0',hair=o.hair||'#a05a2a';const w=(o.wig||0)*Math.sin(T*16),tw=(o.twitch||0);
  const yw=o.yawn||0,shut=Math.max(o.shut||0,yw*.9);
  let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${(o.tilt||0)+Math.sin(T*2+x)*1.5-yw*6})">`;
  g+=`<path d="M-160 300 Q-160 170 -80 160 L80 160 Q160 170 160 300Z" fill="${o.coat||'#e8443a'}" ${sw(9)}/><rect x="-40" y="120" width="80" height="60" fill="${sk}" ${sw(7)}/>`;
  [-1,1].forEach(k=>{const lift=-Math.abs(w)*18-(k===-1?tw:0)*14,rot=k*(w*10+(o.turn||0)*k*14+(k===-1?tw*-12:0));
    g+=`<g transform="translate(${k*168},${-10+lift}) rotate(${rot})"><ellipse cx="${k*22}" cy="0" rx="46" ry="74" fill="${sk}" ${sw(9)}/><path d="M${k*12} -36 Q${k*42} -10 ${k*14} 34" fill="none" stroke="#c98a6a" stroke-width="9" stroke-linecap="round"/></g>`;
    if(o.muscle)g+=`<g opacity="${o.muscle}"><path d="M${k*150} -90 Q${k*200} -150 ${k*250} -110 L${k*205} -50Z" fill="#ff6b6b" ${sw(6)}/><path d="M${k*195} 40 Q${k*260} 50 ${k*262} 10 L${k*205} 0Z" fill="#ff6b6b" ${sw(6)}/></g>`});
  g+=`<ellipse cx="0" cy="0" rx="172" ry="202" fill="${sk}" ${sw(10)}/>`;
  g+=o.fem?`<path d="M-176 40 Q-196 -220 0 -214 Q196 -220 176 40 Q160 -120 60 -150 Q-40 -110 -176 40Z" fill="${hair}" ${sw(8)}/>`:`<path d="M-172 -30 Q-192 -212 0 -212 Q192 -212 172 -30 Q140 -132 40 -152 Q-60 -122 -172 -30Z" fill="${hair}" ${sw(8)}/>`;
  if(o.grey)g+=`<path d="M-140 60 Q-160 -20 -150 -40 M140 60 Q160 -20 150 -40" fill="none" stroke="#ddd" stroke-width="14"/>`;
  const by=-88-(o.strain||0)*18-Math.abs(w)*14;
  if(shut>.5){g+=`<path d="M-92 -38 Q-62 ${-30+shut*14} -32 -38 M32 -38 Q62 ${-30+shut*14} 92 -38" fill="none" ${sw(9)}/>`}
  else{const r=o.shock?30:24;g+=`<circle cx="-62" cy="-40" r="${r}" fill="#fff" ${sw(6)}/><circle cx="62" cy="-40" r="${r}" fill="#fff" ${sw(6)}/><circle cx="${-60+(o.look||0)*10}" cy="-36" r="11" fill="${OUT}"/><circle cx="${64+(o.look||0)*10}" cy="-36" r="11" fill="${OUT}"/>`}
  g+=`<path d="M-95 ${by} Q-62 ${by-16} -30 ${by+2} M30 ${by+2} Q62 ${by-16} 95 ${by}" fill="none" ${sw(8)}/>`;
  g+=`<path d="M-8 -14 Q-26 36 -20 50 Q0 60 22 50" fill="${sk}" ${sw(7)}/>`;
  const m=o.m||'smile';
  if(yw>0.05){const h=20+yw*130;g+=`<ellipse cx="0" cy="${96+h*.35}" rx="${50+yw*22}" ry="${h/2}" fill="#5a1222" ${sw(8)}/><ellipse cx="0" cy="${96+h*.6}" rx="${30+yw*12}" ry="${h/6}" fill="#e06a7a"/>`}
  else if(m==='o')g+=`<ellipse cx="0" cy="110" rx="30" ry="36" fill="#5a1222" ${sw(7)}/>`;
  else if(m==='flat')g+=`<path d="M-50 110 Q0 ${100+(o.strain||0)*-10} 50 110" fill="none" ${sw(9)}/>`;
  else g+=`<path d="M-70 96 Q0 160 70 96 Q0 120 -70 96Z" fill="#5a1222" ${sw(8)}/>`;
  g+=`<circle cx="-110" cy="50" r="22" fill="#ff8a8a" opacity=".35"/><circle cx="110" cy="50" r="22" fill="#ff8a8a" opacity=".35"/>`;
  if(o.strain>.5)g+=`<path d="M190 -140 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
function sound(x,y,dir,p=1){let s='';for(let i=0;i<3;i++){const u=((T*1.6+i/3)%1);const r=40+u*170;s+=`<path d="M${x+dir*r*Math.cos(.7)} ${y-r*Math.sin(.7)} A${r} ${r} 0 0 ${dir>0?1:0} ${x+dir*r*Math.cos(.7)} ${y+r*Math.sin(.7)}" fill="none" stroke="#ffd23f" stroke-width="16" stroke-linecap="round" opacity="${(1-u)*p}"/>`}return s}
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
