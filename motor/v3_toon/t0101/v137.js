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
// PV137 · Mueve las orejas sin tocarlas. ~10–20 % de las personas puede (Popular Science; Live Science).
// Músculos auriculares vestigiales: los antepasados dejaron de usarlos hace ~25 millones de años; aún se activan al oír sonidos a un lado
// (Strauss et al. 2020, eLife 9:e54536; Frontiers in Neuroscience 2024/25, músculo auricular superior y esfuerzo de escucha).
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['orejas…','tocarlas.','¿Puedes?','una','cinco','personas,','músculos:','gato','ruido.','antepasados','25','millones','años.','muertos','lado,','activan','solos,','poquito,','oreja.','Mándaselo','grupo','familia…','puede.','Siempre','uno.'];
const HOOK={end:A(5)-.05,y:90,lines:[['MUEVE LAS OREJAS',YEL,120],['SIN TOCARLAS',WHITE,110]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(5),.3,10],[A(43),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function cat(x,y,s,turn){const ear=(k)=>`<g transform="translate(${k*120},-150) rotate(${k*10+turn*28})"><path d="M-70 40 L0 -120 L70 40Z" fill="#f29a3a" ${sw(10)}/><path d="M-36 30 L0 -64 L36 30Z" fill="#ffc2c2"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${ear(-1)}${ear(1)}<ellipse cx="0" cy="0" rx="210" ry="180" fill="#f29a3a" ${sw(10)}/><path d="M-60 -170 L-40 -110 M0 -178 V-112 M60 -170 L40 -110" ${sw(9)}/>
  <ellipse cx="-80" cy="-20" rx="34" ry="42" fill="#c8f56a" ${sw(7)}/><ellipse cx="80" cy="-20" rx="34" ry="42" fill="#c8f56a" ${sw(7)}/><rect x="${-88+turn*10}" y="-50" width="16" height="60" rx="8" fill="${OUT}"/><rect x="${72+turn*10}" y="-50" width="16" height="60" rx="8" fill="${OUT}"/>
  <path d="M-22 40 L22 40 L0 64Z" fill="#ff8aa0" ${sw(6)}/><path d="M0 64 Q-30 100 -60 80 M0 64 Q30 100 60 80" fill="none" ${sw(7)}/><path d="M-110 50 H-230 M-110 75 L-220 100 M110 50 H230 M110 75 L220 100" ${sw(5)}/></g>`}
function primate(x,y,s,turn){const ear=(k)=>`<g transform="translate(${k*175},-40) rotate(${k*-10+turn*30})"><ellipse cx="${k*30}" cy="0" rx="70" ry="95" fill="#8a6a4a" ${sw(9)}/><ellipse cx="${k*30}" cy="0" rx="38" ry="60" fill="#e0b08a"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${ear(-1)}${ear(1)}<ellipse cx="0" cy="0" rx="180" ry="170" fill="#8a6a4a" ${sw(10)}/><ellipse cx="0" cy="40" rx="120" ry="110" fill="#e0b08a" ${sw(7)}/>
  <circle cx="-60" cy="-30" r="40" fill="#ffd23f" ${sw(7)}/><circle cx="60" cy="-30" r="40" fill="#ffd23f" ${sw(7)}/><circle cx="-60" cy="-30" r="18" fill="${OUT}"/><circle cx="60" cy="-30" r="18" fill="${OUT}"/><path d="M-14 40 Q0 52 14 40" fill="none" ${sw(7)}/><path d="M-40 90 Q0 110 40 90" fill="none" ${sw(7)}/></g>`}
const ME={skin:'#f1c4a0',hair:'#a05a2a',coat:'#e8443a'};
const FAM=[{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},ME];
const HOOKSC=(lt)=>bg('#2a3a6a')+rays(540,1250,'#fff6c8',.1,16,T*.2)+efc(540,1250,1.75,Object.assign({},ME,{wig:1,m:'smile'}))+(Math.sin(T*16)>.6?burst(220,1150,50,'#fff36b',8)+burst(860,1150,50,'#fff36b',8):'');
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(5)-.2,1.05,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // ¿Puedes?
 {at:A(5)-.08,tr:'zoom',cam:[[0,1.05,540,1180],[A(6)-A(5),1.12,540,1180]],draw:(lt)=>bg('#3a2a5a')+efc(540,1250,1.75,Object.assign({},ME,{strain:1,m:'flat',wig:.15}))+UST(540,1720,'¿PUEDES?',cl(lt/.25),'#2a9a4a',130,-6)},
 // Solo lo consigue una de cada cinco personas, más o menos.
 {at:A(6)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(17)-A(6),1.04,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const C=[{skin:'#f1c4a0',hair:'#3b2a22',coat:'#3aa0ff'},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},{skin:'#e9b48c',hair:'#e8443a',coat:'#2a8a4a'},{skin:'#8a5a3a',hair:'#1a1a1a',coat:'#ff9a5a'},{skin:'#f1c4a0',hair:'#d8b04a',coat:'#e8443a',fem:1}];
   const P=[[200,1020],[540,1020],[880,1020],[340,1450],[740,1450]];
   C.forEach((c,i)=>{const on=i===2&&lt>A(9)-A(6);s+=efc(P[i][0],P[i][1],.62,Object.assign({},c,{wig:on?1:0,strain:on?0:(lt>.6?.8:0),m:on?'smile':'flat'}));
     if(on)s+=`<circle cx="${P[i][0]}" cy="${P[i][1]}" r="190" fill="none" stroke="#ffd23f" stroke-width="14" stroke-dasharray="26 16" transform="rotate(${T*60} ${P[i][0]} ${P[i][1]})"/>`});
   s+=sticker(540,700,'1 DE CADA 5',110,YEL,OUT,-4,(lt-(A(9)-A(6)))/.3);
   return s+tag(540,1760,'10–20 %',80,WHITE,3,(lt-(A(14)-A(6)))/.3)}},
 // Tienes los músculos:
 {at:A(17)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(20)-A(17),1.08,700,1150]],draw:(lt)=>bg('#2a2140')+efc(540,1250,1.6,Object.assign({},ME,{muscle:cl((lt-.3)/.4),m:'o'}))+tag(800,820,'MÚSCULOS',80,'#ff6b6b',6,(lt-(A(19)-A(17)))/.3)},
 // los mismos que usa un gato para girarlas hacia un ruido.
 {at:A(20)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(31)-A(20),1.05,540,1150]],draw:(lt)=>{const k=cl((lt-(A(28)-A(20)))/.35);let s=bg('#3a5a3a')+rays(540,1250,'#fff6c8',.08,16,T*.2);
   s+=cat(500,1250,1.6,k*(1+.15*Math.sin(T*10)));
   if(lt>A(29)-A(20)-.4)s+=sound(960,1050,-1,1)+`<g transform="translate(960,1050)"><circle r="56" fill="#ffd23f" ${sw(8)}/>${txt(0,22,'!',70,OUT,'Anton',0)}</g>`;
   return s+tag(250,1560,'GATO',84,YEL,-6,(lt-(A(25)-A(20)))/.3)+UST(640,1600,'¡GIRAN!',cl((lt-(A(27)-A(20)))/.3),RED,110,-6)}},
 // Pero nuestros antepasados dejaron de usarlos hace unos 25 millones de años.
 {at:A(31)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(43)-A(31),1.05,540,1150]],draw:(lt)=>{const old=lt<A(37)-A(31);let s=bg(old?'#5a3a2a':'#2a2140')+(old?rays(540,1250,'#ffcf8a',.12,16,T*.2):'');
   s+=primate(540,1180,1.35,old?Math.sin(T*3)*.8:0);
   if(!old)s+=`<g opacity=".9"><path d="M330 1000 L750 1380 M750 1000 L330 1380" stroke="${RED}" stroke-width="34" stroke-linecap="round"/></g>`;
   s+=tag(540,760,'ANTEPASADOS',80,YEL,-4,(lt-(A(33)-A(31)))/.3);
   return s+counterBox(540,1620,'25','MILLONES DE AÑOS',cl((lt-(A(39)-A(31)))/.3),YEL)}},
 // Y no están muertos del todo:
 {at:A(43)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(49)-A(43),1.06,540,1150]],draw:(lt)=>bg('#183a5c')+efc(540,1250,1.6,Object.assign({},ME,{muscle:.5+.5*Math.abs(Math.sin(T*5)),m:'smile'}))+UST(540,1720,'¡SIGUEN AHÍ!',cl((lt-(A(46)-A(43)))/.3),'#2a9a4a',110,-6)},
 // cuando oyes algo a un lado, se activan solos, un poquito, como si quisieran girar la oreja.
 {at:A(49)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(66)-A(49),1.06,500,1150]],draw:(lt)=>{const on=lt>A(55)-A(49);let s=bg('#3a2a5a');
   s+=efc(540,1250,1.6,Object.assign({},ME,{twitch:on?.55+.45*Math.sin(T*9):0,look:-1,m:'o',muscle:on?.8:0}));
   if(lt>A(51)-A(49)-.3)s+=sound(120,1180,1,1)+`<g transform="translate(120,1180)"><circle r="56" fill="#ffd23f" ${sw(8)}/>${txt(0,22,'♪',70,OUT,'Anton',0)}</g>`;
   s+=tag(540,1560,'SE ACTIVAN SOLOS',70,YEL,-4,(lt-(A(56)-A(49)))/.3);
   return s+tag(540,760,'UN POQUITO',64,WHITE,4,(lt-(A(59)-A(49)))/.3)}},
 // Mándaselo al grupo de la familia… y que cada uno diga si puede.
 {at:A(66)-.08,tr:'iris',cam:[[0,1,540,1200],[A(79)-A(66),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   FAM.forEach((f,i)=>{s+=efc(200+i*340,1440,.78,Object.assign({},f,{wig:(i===1&&lt>A(76)-A(66))?1:0,strain:(i!==1&&lt>A(76)-A(66))?.8:0,m:i===1?'smile':'flat'}))});
   s+=sticker(540,1820,'¿QUIÉN PUEDE?',80,YEL,OUT,-3,(lt-(A(73)-A(66)))/.3);
   return s+phone(540,880,.55,lt/.35,'ENVIAR')}},
 // Siempre hay uno → bucle
 {at:A(79)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)+UST(540,1640,'¡SIEMPRE HAY UNO!',cl((lt-.2)/.3),RED,96,-6)},
];
