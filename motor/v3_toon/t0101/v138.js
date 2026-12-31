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
// Figura «Mi mujer y mi suegra» (W. E. Hill, Puck, 1915), redibujada: coords locales 0..800 x -100..1000.
// mode 0 neutra; 1 marca la chica (oreja, barbilla, collar); 2 marca la anciana (ojo, nariz, boca); hi = resaltar 'oreja'|'barbilla'|'collar'
const SKINP='M300 250 C272 296 244 326 234 348 C222 366 204 382 194 394 C206 400 214 404 216 412 C172 452 128 500 146 546 C160 578 212 592 244 602 C252 616 246 632 248 650 L250 694 C240 722 222 746 232 772 L560 800 L560 560 C520 470 470 360 430 290 Z';
function hillFig(x,y,s,mode=0,hi=''){const SK2='#f3dcc4',HAIR='#3a2418',COAT='#2a1c14';
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="${SKINP}" fill="${SK2}" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>`;
  // oreja (= ojo de la anciana)
  g+=`<ellipse cx="438" cy="476" rx="26" ry="38" fill="${SK2}" ${sw(7)}/><path d="M428 450 Q416 476 430 500" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>`;
  // pestaña y naricita de la chica
  g+=`<path d="M236 338 l-24 -10 M238 346 l-28 -2 M241 354 l-24 8" ${sw(5)}/>`;
  // collar (= boca)
  g+=`<path d="M244 650 C320 662 420 660 548 642 L548 680 C420 700 320 700 248 692 Z" fill="${OUT}"/>`;
  // pelo (= pañuelo de la anciana)
  g+=`<path d="M250 260 C220 180 300 90 420 70 C560 50 720 90 790 200 C830 300 820 480 790 620 C760 700 640 700 560 640 L560 560 C520 470 470 360 430 290 C400 250 340 240 300 250 Z" fill="${HAIR}" ${sw(8)}/>`;
  g+=`<path d="M330 150 C400 110 520 100 600 140 M300 210 C380 170 500 170 640 210 M620 300 C680 360 700 460 690 560" fill="none" stroke="#5a3a28" stroke-width="10" stroke-linecap="round"/>`;
  // pluma
  g+=`<path d="M430 90 C360 0 260 -60 150 -70 C230 -30 300 20 340 90 C300 40 230 10 170 0 C250 40 320 90 380 120 Z" fill="#efe6d6" ${sw(7)}/><path d="M420 96 C340 10 250 -40 160 -66" fill="none" ${sw(4)}/>`;
  // abrigo de piel
  g+=`<path d="M100 1000 L110 820 C120 780 180 760 232 772 C330 790 450 790 560 760 C640 720 760 700 820 760 L860 1000 Z" fill="${COAT}" ${sw(8)}/>`;
  for(let i=0;i<14;i++){const xx=130+i*52,yy=790+((i*37)%5)*20;g+=`<path d="M${xx} ${yy} q10 30 -4 60" fill="none" stroke="#4a3426" stroke-width="7" stroke-linecap="round"/>`}
  const glow=(d,on)=>on?`<path d="${d}" fill="none" stroke="#ffd23f" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity="${.65+.35*Math.sin(T*8)}"/>`:'';
  if(mode===2){g+=`<circle cx="430" cy="478" r="11" fill="${OUT}"/><path d="M404 448 Q440 430 470 452" fill="none" ${sw(6)}/>`;
    g+=`<path d="M150 470 q14 20 4 40 M180 590 q30 8 56 6" fill="none" stroke="#c99a7a" stroke-width="6" stroke-linecap="round"/>`}
  if(mode===1){g+=`<ellipse cx="250" cy="510" rx="46" ry="30" fill="#ff8a8a" opacity=".45"/><path d="M232 336 l-30 -16 M235 346 l-34 -6 M239 356 l-30 10" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/><circle cx="444" cy="526" r="12" fill="#ffd23f" ${sw(5)}/>`}
  g+=glow('M412 438 Q470 430 470 476 Q470 520 420 516',hi==='oreja');
  g+=glow('M216 412 C172 452 128 500 146 546 C160 578 212 592 244 602',hi==='barbilla');
  g+=glow('M244 650 C320 662 420 660 548 642 L548 680 C420 700 320 700 248 692 Z',hi==='collar');
  return g+'</g>'}
// PV138 · ¿Chica joven o anciana? «My Wife and My Mother-in-Law», W. E. Hill, revista Puck, 6-11-1915 (figura ambigua).
// Nicholls, Churches y Loetscher 2018, Scientific Reports 8:13837 (Flinders University): ~400 adultos; los jóvenes tendían a ver antes a la joven y los mayores a la anciana
// (sesgo de edad propio). Matiz posterior: Manea et al. 2021, Sci. Rep. 11:8909 (el sesgo afecta al juicio de la edad).
const CHIP='PASÓ DE VERDAD · TEST';
const A=i=>WORDS[i].s;
const KEY=['joven…','anciana?','Decídelo','ya.','mismo','dibujo.','oreja','ojo','barbilla,','nariz.','collar,','boca.','William Hill','1915.','2018,','400','curioso:','jóvenes','chica…','mayores,','anciana.','Mándaselo','grupo','familia…','qué','primero.'];
const HOOK={end:A(8)-.05,y:90,lines:[['¿UNA CHICA JOVEN',WHITE,104],['O UNA ANCIANA?',YEL,116]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(10),.3,10],[A(53),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function card(x,y,s,mode=0,hi=''){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-590" width="840" height="1180" rx="30" fill="#f6efe0" ${sw(12)}/>${hillFig(-390,-460,1.0,mode,hi)}</g>`}
const BIG=(mode=0,hi='')=>card(540,1150,1,mode,hi);
const HOOKSC=(lt)=>bg('#183a5c')+rays(540,1150,'#fff6c8',.08,16,T*.15)+card(540,1180,.92,0,'');
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(8)-.2,1.04,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(8)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(10)-A(8),1.03,540,1150]],draw:(lt)=>bg('#2a2140')+card(540,1080,.86,0,'')+sticker(280,1720,'JOVEN',92,'#3aa0ff','#fff',-6,lt/.25)+sticker(800,1720,'ANCIANA',92,RED,'#fff',6,(lt-.15)/.25)},
 // Es el mismo dibujo.
 {at:A(10)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(14)-A(10),1.04,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=card(285,1120,.56,1,'')+card(795,1120,.56,2,'');
   s+=tag(285,1450,'JOVEN',76,'#3aa0ff',-4,(lt-.1)/.3)+tag(795,1450,'ANCIANA',76,'#ff8a8a',4,(lt-.3)/.3);
   return s+UST(540,1620,'¡EL MISMO!',cl((lt-(A(12)-A(10)))/.3),RED,110,-6)}},
 // La oreja de la chica es el ojo de la anciana.
 {at:A(14)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[.6,1.7,600,1150],[A(25)-A(14),1.75,600,1150]],draw:(lt)=>{const old=lt>A(21)-A(14);let s=bg('#183a5c')+BIG(old?2:1,'oreja');
   return s+(old?tag(780,1000,'OJO',74,'#ff8a8a',6,(lt-(A(21)-A(14)))/.25):tag(780,1000,'OREJA',74,'#3aa0ff',-6,(lt-(A(15)-A(14)))/.25))}},
 // Su barbilla, la nariz.
 {at:A(25)-.08,tr:'slide',cam:[[0,1.6,380,1180],[A(29)-A(25),1.65,380,1180]],draw:(lt)=>{const old=lt>A(28)-A(25);let s=bg('#2a2140')+BIG(old?2:1,'barbilla');
   return s+(old?tag(300,1440,'NARIZ',74,'#ff8a8a',6,(lt-(A(28)-A(25)))/.25):tag(300,1440,'BARBILLA',70,'#3aa0ff',-6,(lt-(A(26)-A(25)))/.25))}},
 // Y su collar, la boca.
 {at:A(29)-.08,tr:'slide',cam:[[0,1.6,520,1300],[A(34)-A(29),1.65,520,1300]],draw:(lt)=>{const old=lt>A(32)-A(29);let s=bg('#3a2a5a')+BIG(old?2:1,'collar');
   return s+(old?tag(560,1520,'BOCA',74,'#ff8a8a',6,(lt-(A(32)-A(29)))/.25):tag(560,1520,'COLLAR',74,'#3aa0ff',-6,(lt-(A(30)-A(29)))/.25))}},
 // Lo publicó el dibujante William Hill en 1915.
 {at:A(34)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(41)-A(34),1.05,540,1150]],draw:(lt)=>{let s=bg('#7a5a3a');
   s+=`<g transform="rotate(-3 540 1150)"><rect x="150" y="640" width="780" height="1060" fill="#f6efe0" ${sw(10)}/>${txt(540,760,'PUCK',110,RED,'Anton',0)}<path d="M190 790 H890" ${sw(6)}/>${txt(540,1640,'MY WIFE AND MY MOTHER-IN-LAW',40,OUT,'Anton',0)}</g>`;
   s+=card(540,1200,.62,0,'');
   return s+counterBox(540,1860,'1915','',cl((lt-(A(40)-A(34)))/.3),YEL)+tag(540,560,'W. E. HILL',70,YEL,-4,(lt-(A(37)-A(34)))/.3)}},
 // Y en 2018, un estudio con casi 400 personas vio algo curioso:
 {at:A(41)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(53)-A(41),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const C=['#f1c4a0','#c98a5a','#e9b48c','#8a5a3a','#f1c4a0','#e9b48c','#c98a5a','#f1c4a0','#8a5a3a'],H=['#3b2a22','#1a1a1a','#e8e8e8','#1a1a1a','#d8b04a','#a05a2a','#e8e8e8','#1a1a1a','#3b2a22'];
   for(let i=0;i<9;i++){const x=220+(i%3)*320,y=1060+Math.floor(i/3)*250;s+=efc(x,y,.48,{skin:C[i],hair:H[i],coat:['#3aa0ff','#9b6bff','#2a8a4a','#ff9a5a','#e8443a'][i%5],fem:i%2,grey:H[i]==='#e8e8e8',m:'o'})}
   s+=sticker(540,740,'2018',110,WHITE,OUT,-5,(lt-.2)/.3);
   return s+counterBox(540,1760,'400','PERSONAS',cl((lt-(A(48)-A(41)))/.3),YEL)}},
 // los más jóvenes tendían a ver primero a la chica… y los mayores, a la anciana.
 {at:A(53)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(69)-A(53),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+`<path d="M540 640 V1800" stroke="#fff" stroke-width="8" stroke-dasharray="30 20" opacity=".4"/>`;
   s+=efc(280,1480,.75,{skin:'#f1c4a0',hair:'#d8b04a',coat:'#3aa0ff',fem:1,m:'smile'})+card(280,900,.42,lt>A(58)-A(53)?1:0,'');
   const on=lt>A(64)-A(53);s+=efc(800,1480,.75,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1,m:on?'smile':'flat'})+card(800,900,.42,on?2:0,'');
   s+=tag(280,1690,'JÓVENES',70,'#3aa0ff',-4,(lt-(A(55)-A(53)))/.3)+tag(800,1690,'MAYORES',70,'#ff8a8a',4,(lt-(A(65)-A(53)))/.3);
   return s}},
 // Mándaselo al grupo de la familia… y que cada uno diga qué ve primero.
 {at:A(69)-.08,tr:'iris',cam:[[0,1,540,1200],[A(80)-A(69),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   const F=[{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},{skin:'#f1c4a0',hair:'#a05a2a',coat:'#e8443a'}];
   F.forEach((f,i)=>{s+=efc(200+i*340,1440,.78,Object.assign({},f,{m:lt>A(77)-A(69)?'o':'smile'}))});
   s+=sticker(540,1820,'¿QUÉ VES PRIMERO?',76,YEL,OUT,-3,(lt-(A(76)-A(69)))/.3);
   return s+phone(540,880,.55,lt/.35,'ENVIAR')}},
 // qué ve primero → bucle
 {at:A(80)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
