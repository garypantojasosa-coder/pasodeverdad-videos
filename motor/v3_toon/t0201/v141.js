// cabecera común de la tanda t0201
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
// PV141 · Tocarse la nariz con la lengua (signo de Gorlin): ~10 % de la población general puede (Kassam y Cascarini, «Gorlin's sign», BMJ 2014;348:g1786);
// es mucho más frecuente en personas con hiperlaxitud articular / síndrome de Ehlers-Danlos (~50 %). Se describió como signo clínico (Gorlin, Pindborg y Cohen).
const CHIP='PASÓ DE VERDAD · RETO';
const KEY=['lengua…','punta','nariz.','manos.','¿Llegas?','una','10','personas.','médicos','signo','Gorlin.','común','articulaciones','flexibles.','Mándaselo','grupo','familia…','llega.','Siempre','uno.','¿Eres','tú?','inténtalo','vez.'];
const HOOK={end:A(11)-.05,y:90,lines:[['TOCA TU NARIZ',WHITE,118],['CON LA LENGUA',YEL,132]]};
SHAKES=[[A(14),.3,10],[A(62),.3,8]];
// cara con la lengua hacia la nariz: reach 0..1 (1 = toca), strain, sweat
function tface(x,y,s,o={}){const r=cl(o.reach||0);const rot=(o.tilt||0)+Math.sin(T*2+x)*1.5;
  let g=efc(x,y,s,Object.assign({},o,{m:'flat',strain:o.strain||0,shut:0}));
  g+=`<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><ellipse cx="0" cy="118" rx="56" ry="40" fill="#5a1222" ${sw(8)}/>`;
  const yT=150-r*108,wob=Math.sin(T*14)*(r<1?3:1);
  if(r<.3){g+=`<ellipse cx="0" cy="140" rx="34" ry="14" fill="#ef6a82"/>`;return g+'</g>'}
  g+=`<path d="M-34 ${150} L-34 ${yT+30} Q-34 ${yT} 0 ${yT+wob} Q34 ${yT} 34 ${yT+30} L34 150Z" fill="#ef6a82" ${sw(8)}/><path d="M0 ${yT+26} V140" stroke="#c84a64" stroke-width="7" stroke-linecap="round"/>`;
  if(o.hit){const k=o.hit;g+=`<g opacity="${k}" stroke="#fff36b" stroke-width="12" stroke-linecap="round"><path d="M-70 20 l-50 -30 M-74 50 l-60 0 M-70 80 l-50 30 M70 20 l50 -30 M74 50 l60 0 M70 80 l50 30"/></g>`}
  if(o.sweat)g+=`<path d="M150 -120 q14 26 0 40 q-14 -14 0 -40Z" fill="#8fd3ff" ${sw(5)} transform="translate(0,${(T*60)%40})"/>`;
  return g+'</g>'}
// ciclo de intento: sube, aguanta, baja (u = s desde el inicio), per = periodo
function tryC(lt,per=2.4,max=1){const u=((lt%per)+per)%per;return max*(u<.5?eo(u/.5):u<1.6?1:1-ei((u-1.6)/.6))}
function crown(x,y,s){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(T*4)*5})"><path d="M-90 40 L-100 -50 L-50 0 L0 -70 L50 0 L100 -50 L90 40Z" fill="#ffd23f" ${sw(8)}/><circle cx="0" cy="-70" r="14" fill="${RED}" ${sw(5)}/></g>`}
function rubber(x,y,lt){let d=`M${x-120} ${y+300}`;for(let i=1;i<=12;i++){const u=i/12;d+=` L${x-120+u*240+Math.sin(lt*4+u*6)*60*u} ${y+300-u*560}`}const ex=x+120+Math.sin(lt*4+6)*60,ey=y-260;
  return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="96" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f1c4a0" stroke-width="74" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${ex}" cy="${ey}" r="62" fill="#f1c4a0" ${sw(9)}/>`}
function hand(x,y,s,bend){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="40" width="140" height="300" rx="50" fill="#f1c4a0" ${sw(9)}/><rect x="-110" y="-120" width="220" height="200" rx="60" fill="#f1c4a0" ${sw(9)}/>`;
  [-78,-26,26,78].forEach((fx,i)=>{const L=[120,150,140,105][i];g+=`<g transform="translate(${fx},-110) rotate(${bend*(40+i*4)} 0 0)"><rect x="-24" y="${-L}" width="48" height="${L+20}" rx="24" fill="#f1c4a0" ${sw(8)} transform="rotate(${bend*20} 0 0)"/></g>`});
  return g+'</g>'}
const FAM=[{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},ME,{skin:'#8a5a3a',hair:'#1a1a1a',coat:'#ff9a5a'}];
const HOOKSC=(lt)=>bg('#6a2a5a')+rays(540,1250,'#fff6c8',.12,16,T*.2)+tface(540,1250,1.7,Object.assign({},ME,{reach:tryC(lt+.45,2.6),hit:tryC(lt+.45,2.6)>.98?1:0}));
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(11)-.2,1.06,540,1180]],draw:(lt)=>HOOKSC(lt)},
 // Sin manos.
 {at:A(11)-.08,tr:'zoom',cam:[[0,1.15,540,1250],[A(13)-A(11),1.2,540,1250]],draw:(lt)=>{let s=bg('#2a3a6a')+tface(540,1250,1.5,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,reach:.75,strain:1,sweat:1});
   s+=hand(170,1550,.55,0)+hand(910,1550,.55,0)+`<path d="M90 1430 L250 1650 M250 1430 L90 1650 M830 1430 L990 1650 M990 1430 L830 1650" stroke="${RED}" stroke-width="24" stroke-linecap="round"/>`;
   return s+UST(540,1660,'¡SIN MANOS!',cl(lt/.2),RED,110,-6)}},
 // ¿Llegas?
 {at:A(13)-.08,tr:'flash',cam:[[0,1.9,540,1420],[A(14)-A(13),2.1,540,1420]],draw:(lt)=>bg('#3a2a5a')+tface(540,1400,1.6,Object.assign({},ME,{reach:.86+Math.sin(T*8)*.04,strain:1,sweat:1}))+sticker(540,1500,'¿LLEGAS?',120,YEL,OUT,-5,lt/.2)},
 // Solo lo consigue más o menos una de cada diez personas.
 {at:A(14)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(25)-A(14),1.04,540,1150]],draw:(lt)=>{let s=bg('#1d2a4a');
   const SKN=['#f1c4a0','#c98a5a','#e9b48c','#8a5a3a','#f1c4a0'],HR=['#3b2a22','#1a1a1a','#e8443a','#1a1a1a','#d8b04a'];
   for(let i=0;i<10;i++){const x=140+(i%5)*200,y=1180+Math.floor(i/5)*330;const win=i===6;const st=.3+i*.08;
     if(win)s+=`<circle cx="${x}" cy="${y}" r="120" fill="${YEL}" opacity="${.5*cl((lt-(A(23)-A(14)))/.3)}"/>`;
     s+=tface(x,y,.44,{skin:SKN[i%5],hair:HR[(i+2)%5],coat:['#3aa0ff','#9b6bff','#2a8a4a','#ff9a5a','#e8443a'][i%5],fem:i%2,reach:lt>st?(win?tryC(lt-st,2.2,1):tryC(lt-st,2.2,.72)):0,strain:1})}
   return s+sticker(540,780,'1 DE CADA 10',110,YEL,OUT,-4,(lt-(A(20)-A(14)))/.3)}},
 // Los médicos hasta le han puesto nombre: el signo de Gorlin.
 {at:A(25)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(36)-A(25),1.06,540,1170]],draw:(lt)=>{let s=bg('#24364a')+`<rect x="-100" y="1700" width="1300" height="400" fill="#dfe7ef" ${sw(10)}/>`;
   s+=efc(330,1300,.95,{skin:'#e9b48c',hair:'#3b2a22',coat:'#f4f7fb',m:'smile'})+`<path d="M250 1480 Q250 1580 330 1590 Q410 1580 410 1480" fill="none" stroke="#3a4a5a" stroke-width="12"/><circle cx="330" cy="1600" r="22" fill="#9aa6bd" ${sw(6)}/>`;
   s+=`<g transform="translate(760,1230) rotate(6)"><rect x="-190" y="-250" width="380" height="500" rx="20" fill="#c9a06a" ${sw(9)}/><rect x="-160" y="-210" width="320" height="440" fill="#fffdf2" ${sw(6)}/><rect x="-60" y="-270" width="120" height="50" rx="12" fill="#9aa6bd" ${sw(6)}/></g>`;
   s+=tface(760,1260,.5,Object.assign({},ME,{reach:1}));
   return s+sticker(540,780,'SIGNO DE GORLIN',96,YEL,OUT,-4,(lt-(A(32)-A(25)))/.3)+tag(330,1650,'MÉDICOS',66,WHITE,4,(lt-.2)/.3)}},
 // Y es mucho más común en la gente con las articulaciones muy flexibles.
 {at:A(36)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(49)-A(36),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=rubber(300,1250,lt);
   s+=tface(780,1250,.8,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,reach:tryC(lt,2.2),hit:tryC(lt,2.2)>.98?1:0});
   return s+sticker(540,780,'MÁS FLEXIBLES',100,YEL,OUT,-4,(lt-(A(47)-A(36)))/.3)+tag(540,1660,'MÁS COMÚN',72,WHITE,3,(lt-(A(40)-A(36)))/.3)}},
 // Mándaselo al grupo de la familia… y que cada uno diga si llega.
 {at:A(49)-.08,tr:'iris',cam:[[0,1,540,1200],[A(62)-A(49),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=phone(540,930,.62,lt/.35,'ENVIAR');
   FAM.slice(0,3).forEach((f,i)=>{s+=tface(200+i*340,1480,.55,Object.assign({},f,{reach:lt>(A(55)-A(49))+i*.3?tryC(lt-i*.3,2.3,.75):0,strain:1}))});
   return s+sticker(540,1680,'¿QUIÉN LLEGA?',80,YEL,OUT,-3,(lt-(A(59)-A(49)))/.3)}},
 // Siempre hay uno. ¿Eres tú?
 {at:A(62)-.08,tr:'flash',cam:[[0,1.1,540,1200],[A(67)-A(62),1.0,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1250,'#fff6c8',.14,16,T*.4);
   s+=tface(540,1250,1.3,Object.assign({},FAM[3],{reach:1,hit:cl(lt/.3)}))+crown(540,880,1.3);
   return s+UST(540,1660,'¡SIEMPRE HAY UNO!',cl(lt/.25),RED,96,-6)+sticker(540,760,'¿ERES TÚ?',110,YEL,OUT,-4,(lt-(A(65)-A(62)))/.3)}},
 // Venga… inténtalo otra vez. → bucle
 {at:A(67)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt+1.2)+UST(540,1660,'¡OTRA VEZ!',cl((lt-(A(68)-A(67)))/.3),RED,110,-6)},
];
