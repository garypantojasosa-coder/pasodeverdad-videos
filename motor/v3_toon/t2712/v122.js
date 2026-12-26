// PV122 · Ilusión de Moisés: «¿Cuántos animales de cada especie metió Moisés en el arca?» → casi todos dicen «dos», pero el del arca era Noé.
// Erickson y Mattson (1981, J. Verbal Learning and Verbal Behavior): 52,3 % de respuestas «Moisés» en el estudio 1 aun avisados de que había preguntas con trampa.
// Explicación: procesamiento superficial; si la palabra cambiada encaja en el significado (personaje bíblico, anciano con barba) no se detecta (Reder y Kusbit 1991).
// Fuentes: Memory & Cognition (2021) s13421-020-01128-z; Lancaster University 2022 UG conference (Meacham); Duke Scholars (Marsh, «Moses illusion»).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['rápido,','alta…','¿Cuántos','animales','Moisés','arca?','¿Dos?','Ninguno.','Noé…','Moisés.','1981,','mitad','«dos»','cuenta.','cerebro','comprueba','palabra:','parecido,','Biblia,','barba…','bueno.','pregúntaselo','alguien','contesta.'];
const HOOK={end:A(5)-.05,y:90,lines:[['CONTESTA RÁPIDO',WHITE,110],['EN VOZ ALTA',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(16),.35,12],[A(21),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function seaSky(){let s=`<rect x="-900" y="-900" width="2900" height="3800" fill="#5aa8e0"/>`+clouds?'':'';
  s=`<rect x="-900" y="-900" width="2900" height="2600" fill="#6cb8ec"/><circle cx="880" cy="420" r="110" fill="#ffe14a" ${sw(8)}/>`;
  s+=`<rect x="-900" y="1560" width="2900" height="1500" fill="#2a6fb0"/>`;
  for(let i=0;i<8;i++){const y=1600+i*55,o=Math.sin(T*2+i)*30;s+=`<path d="M${-900+o} ${y} q60 -24 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" fill="none" stroke="#8fd0ff" stroke-width="8" opacity=".6"/>`}
  return s}
// animal: cabeza simple (tipo, x, y, s)
function animal(k,x,y,s){const bob=Math.sin(T*3+x*.01)*6;let g=`<g transform="translate(${x},${y+bob}) scale(${s})">`;
  if(k==='jirafa'){g+=`<rect x="-22" y="-260" width="44" height="260" fill="#f2c14e" ${sw(7)}/><ellipse cx="18" cy="-280" rx="62" ry="40" fill="#f2c14e" ${sw(7)}/><circle cx="20" cy="-292" r="7" fill="${OUT}"/><path d="M-10 -316 v-30 M14 -318 v-30" ${sw(8)}/><circle cx="-6" cy="-200" r="10" fill="#b8742a"/><circle cx="8" cy="-120" r="10" fill="#b8742a"/>`}
  else if(k==='elef'){g+=`<circle cx="0" cy="-70" r="80" fill="#9aa4b0" ${sw(7)}/><ellipse cx="-80" cy="-80" rx="45" ry="60" fill="#b8c0ca" ${sw(6)}/><ellipse cx="80" cy="-80" rx="45" ry="60" fill="#b8c0ca" ${sw(6)}/><path d="M0 -40 Q10 40 40 50" fill="none" stroke="${OUT}" stroke-width="40" stroke-linecap="round"/><path d="M0 -40 Q10 40 40 50" fill="none" stroke="#9aa4b0" stroke-width="26" stroke-linecap="round"/><circle cx="-28" cy="-90" r="8" fill="${OUT}"/><circle cx="28" cy="-90" r="8" fill="${OUT}"/>`}
  else if(k==='leon'){g+=`<circle cx="0" cy="-70" r="95" fill="#c8742a" ${sw(7)}/><circle cx="0" cy="-70" r="62" fill="#f2b84e" ${sw(6)}/><circle cx="-22" cy="-82" r="8" fill="${OUT}"/><circle cx="22" cy="-82" r="8" fill="${OUT}"/><path d="M-12 -55 L12 -55 L0 -42Z" fill="${OUT}"/>`}
  else {g+=`<circle cx="0" cy="-60" r="62" fill="#fff" ${sw(7)}/><circle cx="-22" cy="-70" r="8" fill="${OUT}"/><circle cx="22" cy="-70" r="8" fill="${OUT}"/><ellipse cx="-60" cy="-80" rx="26" ry="14" fill="#333" ${sw(5)}/><ellipse cx="60" cy="-80" rx="26" ry="14" fill="#333" ${sw(5)}/>`}
  return g+'</g>'}
function ark(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=animal('jirafa',-150,-160,1)+animal('jirafa',-60,-150,.9)+animal('elef',120,-170,.9)+animal('leon',260,-170,.75);
  g+=`<rect x="-260" y="-240" width="420" height="140" fill="#b07a44" ${sw(9)}/><path d="M-290 -240 L-50 -330 L190 -240Z" fill="#8a5a2a" ${sw(9)}/><rect x="-200" y="-210" width="70" height="60" fill="#3a2414" ${sw(6)}/><rect x="40" y="-210" width="70" height="60" fill="#3a2414" ${sw(6)}/>`;
  g+=`<path d="M-470 -110 L470 -110 L380 90 L-380 90Z" fill="#9a6232" ${sw(10)}/><path d="M-440 -50 H440 M-410 20 H410" stroke="#6a3e1a" stroke-width="10"/>`;
  return g+'</g>'}
const MOI={skin:'#e9b48c',hair:'#e8e8e8',hs:'long',beard:'#e8e8e8',coat:'#c94a3a',cs:'coat',belt:'#e8c060',pants:'#c94a3a'};
const NOE={skin:'#e9b48c',hair:'#e8e8e8',hs:'long',beard:'#e8e8e8',coat:'#4a7ab0',cs:'coat',belt:'#e8c060',pants:'#4a7ab0'};
function tablets(){return `<g transform="translate(0,120)"><path d="M-70 -110 Q-70 -150 -35 -150 Q0 -150 0 -110 L0 30 L-70 30Z" fill="#c9c2b4" ${sw(6)}/><path d="M0 -110 Q0 -150 35 -150 Q70 -150 70 -110 L70 30 L0 30Z" fill="#c9c2b4" ${sw(6)}/><path d="M-55 -100 h40 M-55 -70 h40 M-55 -40 h40 M15 -100 h40 M15 -70 h40 M15 -40 h40" stroke="#7a7266" stroke-width="7"/></g>`}
function staff(){return `<path d="M0 140 L0 -260" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M0 140 L0 -260" stroke="#8a5a2a" stroke-width="16" stroke-linecap="round"/>`}
const PEOPLE=[{skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a8a4a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#3aa0ff',cs:'sweater'},{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'}];
const HOOKSC=(lt)=>seaSky()+ark(640,1640,.95)+person(Object.assign({},MOI,{x:165,y:1790,s:.85,talk:true,arms:[20,140],elbows:[0,30],handR:`<g transform="translate(0,0)">${staff()}</g>`}))
  +`<g transform="translate(540,800)"><rect x="-470" y="-90" width="940" height="330" rx="36" fill="#fff" ${sw(10)}/>${txt(0,0,'¿CUÁNTOS ANIMALES',84,WHITE,'Anton',16)}${txt(0,100,'DE CADA ESPECIE METIÓ',84,WHITE,'Anton',16)}${txt(0,200,'MOISÉS EN EL ARCA?',84,YEL,'Anton',16)}</g>`;
const SCENES=[
 {at:0,cam:[[0,1.0,540,960],[A(15)-.2,1.03,540,980]],draw:(lt)=>HOOKSC(lt)},
 // ¿Dos? Ninguno.
 {at:A(15)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(17)-A(15),1.06,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1100,'#fff6c8',.14,16,T*.3);
   s+=animal('jirafa',380,1450,1.6)+animal('jirafa',660,1450,1.6);
   s+=lt<A(16)-A(15)-.05?`<g transform="translate(540,900) scale(${back(cl(lt/.25))})">${txt(0,0,'¿2?',260,YEL,'Anton',24)}</g>`:'';
   return s+UST(540,1150,'¡NINGUNO!',cl((lt-(A(16)-A(15)))/.25),RED,150,-8)}},
 // El del arca era Noé… no Moisés.
 {at:A(17)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(24)-A(17),1.04,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=person(Object.assign({},NOE,{x:300,y:1650,s:.95,smile:1,arms:[20,30]}))+`<g transform="translate(300,1780) scale(.42)">${ark(0,0,1)}</g>`;
   s+=person(Object.assign({},MOI,{x:790,y:1650,s:.95,shock:lt>A(22)-A(17)?.6:0,arms:[150,20],elbows:[30,0],handL:tablets()}));
   s+=sticker(300,660,'NOÉ',110,'#3ad66b',OUT,-4,(lt-(A(20)-A(17)))/.3)+sticker(790,660,'MOISÉS',100,WHITE,OUT,4,(lt-(A(22)-A(17)))/.3);
   s+=UST(300,1380,'✓ EL DEL ARCA',cl((lt-(A(21)-A(17)))/.3),'#2a9a4a',60,-8)+UST(790,1380,'✗ NO',cl((lt-(A(23)-A(17)))/.3),RED,80,8);
   return s}},
 // En un experimento de 1981, más de la mitad contestó «dos» sin darse cuenta.
 {at:A(24)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(38)-A(24),1.06,540,1150]],draw:(lt)=>{let s=bg('#f3e2c4')+`<rect x="-900" y="1640" width="2900" height="900" fill="#b9824e"/><path d="M-900 1640 H2000" ${sw(12)}/>`;
   s+=`<rect x="90" y="740" width="440" height="250" rx="20" fill="#fff" ${sw(9)}/>`+txt(310,830,'EXPERIMENTO',56,OUT,'Anton',0)+txt(310,950,'1981',120,RED,'Anton',0);
   PEOPLE.forEach((o,i)=>{const x=160+i*255;s+=person(Object.assign({},o,{x,y:1720,s:.62,talk:lt>A(33)-A(24),smile:1}));
     const p=(lt-(A(33)-A(24))-i*.18)/.3;if(i<3)s+=bubble(x,1200,'¡DOS!',p,52,'left')});
   s+=lt>A(29)-A(24)?counterBox(770,900,'+50 %','',cl((lt-(A(29)-A(24)))/.3),YEL):'';
   return s+UST(540,1090,'SIN DARSE CUENTA',cl((lt-(A(35)-A(24)))/.3),RED,60,-6)}},
 // Tu cerebro no comprueba cada palabra
 {at:A(38)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(44)-A(38),1.05,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   const W2=['¿CUÁNTOS','ANIMALES','METIÓ','MOISÉS','EN EL ARCA?'];const ys=[880,1000,1120,1240,1360];
   const prog=cl((lt-.2)/((A(43)-A(38))))*5;
   W2.forEach((w,i)=>{const isM=i===3;s+=txt(470,ys[i],w,90,isM?YEL:WHITE,'Anton',14);
     if(prog>i+.5)s+=isM?txt(800,ys[i],'?',90,'#888','Anton',12):txt(820,ys[i],'✓',90,'#3ad66b','Anton',12)});
   const my=lerp(840,1380,cl(prog/5));s+=`<g transform="translate(180,${my}) rotate(-20)">${magnifier(150)}</g>`;
   return s+sticker(540,1620,'NO LO COMPRUEBA',90,YEL,OUT,-3,(lt-(A(41)-A(38)))/.3)}},
 // si suena parecido: un señor de la Biblia, mayor y con barba… lo da por bueno.
 {at:A(44)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(60)-A(44),1.05,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1100,'#fff6c8',.12,16,T*.2);
   s+=person(Object.assign({},NOE,{x:200,y:1650,s:.85,smile:1}))+person(Object.assign({},MOI,{x:880,y:1650,s:.85,smile:1}));
   s+=txt(540,1400,'≈',180,YEL,'Anton',18);
   const tags=[['BIBLIA ✓',A(51)],['MAYOR ✓',A(52)],['BARBA ✓',A(55)]];
   tags.forEach(([w,at],i)=>{s+=sticker(540,880+i*115,w,66,i===2?'#3ad66b':WHITE,OUT,i%2?3:-3,(lt-(at-A(44)))/.3)});
   return s+UST(540,1500,'LO DA POR BUENO',cl((lt-(A(56)-A(44)))/.3),RED,74,-6)}},
 // Ahora pregúntaselo a alguien en voz alta…
 {at:A(60)-.08,tr:'slide',cam:[[0,1,540,1200],[A(67)-A(60),1.05,540,1200]],draw:(lt)=>{let s=bg('#183a5c')+snow(40,90,3)+person(Object.assign({},PEOPLE[3],{x:300,y:1720,s:1.0,smile:1,talk:true,look:.5}))+phone(800,1160,.8,lt/.35,'ENVIAR');
   return s+sticker(540,760,'PREGÚNTASELO',100,YEL,OUT,3,(lt-.15)/.3)}},
 // …y mira qué contesta → vuelve al arca (bucle)
 {at:A(67)-.06,tr:'zoom',cam:[[0,1.0,540,960],[3,1.03,540,980]],draw:(lt)=>HOOKSC(lt)},
];
