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
// PV140 · Intenta no pensar en un oso blanco. Wegner, Schneider, Carter y White 1987, «Paradoxical effects of thought suppression», J. Pers. Soc. Psychol. 53(1):5-13
// (PubMed 3612492): 5 minutos hablando en voz alta, campana cada vez que aparece el oso → más de una vez por minuto; después, el grupo que lo había suprimido
// pensó en él más que el grupo que pudo pensarlo desde el principio (efecto rebote). Origen: Dostoievski, «Notas de invierno sobre impresiones de verano», 1863. APA Monitor 2011.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const KEY=['10','segundos…','pienses','oso','blanco.','osos','blancos.','viendo?','normal.','1987,','psicólogo','campana','cabeza.','Sonó','minuto.','peor:','todavía','más.','apartas,','vuelve.','Mándaselo','mensaje:','blanco.','verlo?'];
const HOOK={end:A(9)-.05,y:90,lines:[['NO PIENSES EN UN',WHITE,104],['OSO BLANCO',YEL,150]]};
SHAKES=[[A(47),.3,10],[A(61),.3,8]];
// oso polar de frente (wave 0..1 saluda con la pata, blink)
function bear(x,y,s,o={}){const w=o.wave||0,bob=Math.sin(T*3+x)*6;const fur='#fbfbff',sh='#d9e2f0';
  let g=`<g transform="translate(${x},${y+bob}) scale(${s}) rotate(${(o.tilt||0)+Math.sin(T*2)*2})">`;
  g+=`<ellipse cx="0" cy="250" rx="230" ry="210" fill="${fur}" ${sw(10)}/><ellipse cx="0" cy="290" rx="130" ry="130" fill="${sh}"/>`;
  g+=`<ellipse cx="-150" cy="430" rx="80" ry="50" fill="${fur}" ${sw(9)}/><ellipse cx="150" cy="430" rx="80" ry="50" fill="${fur}" ${sw(9)}/>`;
  const ang=-30-w*(70+Math.sin(T*10)*22);
  g+=`<g transform="translate(170,180) rotate(${ang})"><ellipse cx="0" cy="90" rx="60" ry="110" fill="${fur}" ${sw(9)}/></g><ellipse cx="-180" cy="290" rx="58" ry="100" fill="${fur}" ${sw(9)} transform="rotate(14 -180 290)"/>`;
  g+=`<circle cx="-130" cy="-130" r="56" fill="${fur}" ${sw(9)}/><circle cx="-130" cy="-130" r="26" fill="${sh}"/><circle cx="130" cy="-130" r="56" fill="${fur}" ${sw(9)}/><circle cx="130" cy="-130" r="26" fill="${sh}"/>`;
  g+=`<ellipse cx="0" cy="0" rx="190" ry="170" fill="${fur}" ${sw(10)}/>`;
  const bl=(o.blink===false)?1:((T*.7)%3<.12?.1:1);
  g+=`<ellipse cx="-70" cy="-30" rx="18" ry="${22*bl}" fill="${OUT}"/><ellipse cx="70" cy="-30" rx="18" ry="${22*bl}" fill="${OUT}"/><circle cx="-64" cy="-38" r="6" fill="#fff"/><circle cx="76" cy="-38" r="6" fill="#fff"/>`;
  g+=`<ellipse cx="0" cy="60" rx="92" ry="66" fill="${sh}" ${sw(7)}/><path d="M-34 30 Q0 14 34 30 Q30 60 0 66 Q-30 60 -34 30Z" fill="${OUT}"/>`;
  g+=o.grin?`<path d="M-50 90 Q0 140 50 90" fill="#5a1222" ${sw(7)}/>`:`<path d="M0 66 V92 M-34 100 Q0 122 34 100" fill="none" ${sw(7)}/>`;
  g+=`<circle cx="-120" cy="40" r="20" fill="#ff9ec4" opacity=".5"/><circle cx="120" cy="40" r="20" fill="#ff9ec4" opacity=".5"/>`;
  return g+'</g>'}
function bell(x,y,s,ring=0){const a=Math.sin(T*40)*ring*18;let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${a})"><path d="M-110 60 Q-110 -120 0 -130 Q110 -120 110 60 L140 100 H-140Z" fill="#f4c542" ${sw(10)}/><rect x="-24" y="-170" width="48" height="44" rx="12" fill="#c99a2a" ${sw(8)}/><circle cx="${a*1.5}" cy="120" r="30" fill="#c99a2a" ${sw(8)}/><path d="M-60 -60 Q-70 0 -70 40" stroke="#fff" stroke-width="14" fill="none" opacity=".6" stroke-linecap="round"/></g>`;
  if(ring>0){for(let i=0;i<3;i++){const u=(T*2+i/3)%1;g+=`<path d="M${x-190-u*60} ${y-40} q-30 60 0 120 M${x+190+u*60} ${y-40} q30 60 0 120" fill="none" stroke="#fff" stroke-width="10" opacity="${(1-u)*ring}" stroke-linecap="round"/>`}}return g}
const HOOKSC=(lt)=>bg('#2a4a7a')+rays(540,1250,'#fff6c8',.1,16,T*.2)+snow(40,60,3)+bear(540,1120,1.35,{wave:1,grin:1})+stamp(540,1720,'¡NO!',cl(lt/.25),RED,150,-8);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(9)-.2,1.06,540,1170]],draw:(lt)=>HOOKSC(lt)},
 // Nada de osos blancos.
 {at:A(9)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(13)-A(9),1.05,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+efc(300,1480,.9,Object.assign({},ME,{shut:1,strain:1,m:'flat'}));
   let inner='';const nb=Math.min(5,Math.floor(lt/.3)+1);for(let i=0;i<nb;i++){inner+=bear(-200+i*100,-60+((i%2)*50),.36,{wave:i%2})}
   s+=thought(650,880,330,220,inner,lt/.25,420,1230);
   return s+tag(540,1650,'NADA DE OSOS',86,WHITE,-4,(lt-.3)/.3)}},
 // ¿Ya lo estás viendo? Es normal.
 {at:A(13)-.08,tr:'flash',cam:[[0,1.15,540,1200],[A(19)-A(13),1.0,540,1150]],draw:(lt)=>{let s=bg('#183a5c')+snow(50,80,9);
   const px=cl((lt-.1)/.5);s+=bear(1080-px*420,1250,1.0,{tilt:-14,wave:lt>1?1:0});
   s+=efc(300,1500,.8,Object.assign({},ME,{shock:1,m:'o',look:1}));
   s+=sticker(540,760,'¿YA LO VES?',100,YEL,OUT,-4,(lt)/.3);
   return s+UST(540,1720,'¡ES NORMAL!',cl((lt-(A(17)-A(13)))/.3),'#2a9a4a',110,-6)}},
 // En 1987, un psicólogo pidió a unas personas que no pensaran en un oso blanco…
 {at:A(19)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(34)-A(19),1.06,540,1180]],draw:(lt)=>{let s=bg('#24364a')+`<rect x="-100" y="1560" width="1300" height="600" fill="#6a4a32" ${sw(10)}/>`;
   s+=efc(300,1300,.85,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#f2f2f2',grey:1,m:'smile'})+`<rect x="160" y="1500" width="280" height="200" rx="14" fill="#fffdf2" ${sw(8)} transform="rotate(-6 300 1600)"/>`;
   s+=efc(790,1330,.75,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#3aa0ff',fem:1,m:'flat',strain:.6});
   const l2=lt-(A(29)-A(19));
   if(l2>0)s+=thought(780,830,240,160,bear(0,-30,.3,{})+`<path d="M-140 -140 L140 120 M140 -140 L-140 120" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>`,l2/.3,700,1100);
   return s+sticker(300,820,'1987',120,YEL,OUT,-6,lt/.3)+tag(300,1660,'PSICÓLOGO',62,WHITE,3,(lt-(A(22)-A(19)))/.3)}},
 // …y que tocaran una campana cada vez que les viniera a la cabeza.
 {at:A(34)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(47)-A(34),1.05,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.08,16,T*.3);
   const rg=lt>A(38)-A(34)?1:0;s+=bell(540,1080,1.5,rg);
   s+=efc(540,1560,.5,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#3aa0ff',fem:1,m:'o'});
   return s+(rg?UST(540,760,'¡DING!',cl((lt-(A(38)-A(34)))/.2),RED,140,-8):'')+tag(540,1400,'CADA VEZ QUE LO PIENSES',58,YEL,-3,(lt-(A(43)-A(34)))/.3)}},
 // Sonó más de una vez por minuto.
 {at:A(47)-.08,tr:'flash',cam:[[0,1.08,540,1150],[A(54)-A(47),1.0,540,1150]],draw:(lt)=>{let s=bg('#1d1830');
   const m=lt*3.2;s+=clockFace(330,1150,210,m/12,m);
   s+=bell(780,1120,.9,1);
   const k=Math.floor(lt*4)+1;s+=counterBox(780,1520,'×'+Math.min(k,99),'',1,YEL);
   return s+sticker(540,780,'+1 VEZ POR MINUTO',84,YEL,OUT,-4,(lt-(A(51)-A(47)))/.3)}},
 // Y lo peor: después pensaron en él todavía más.
 {at:A(54)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(63)-A(54),1.08,540,1150]],draw:(lt)=>{let s=bg('#3a1a2a')+efc(540,1600,.7,Object.assign({},ME,{shock:1,m:'o'}));
   let inner='';const nb=Math.min(12,1+Math.floor(Math.max(0,lt-(A(57)-A(54)))/.18));for(let i=0;i<nb;i++){const a=i*2.4,r=40+i*16;inner+=bear(Math.cos(a)*r*1.5,Math.sin(a)*r*.8-20,.22+rnd(i)*.08,{wave:i%2})}
   s+=thought(540,1000,400,280,inner,lt/.25,520,1390);
   return s+UST(540,760,'¡TODAVÍA MÁS!',cl((lt-(A(61)-A(54)))/.3),RED,110,-6)}},
 // Cuanto más lo apartas, más vuelve.
 {at:A(63)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(69)-A(63),1.04,540,1150]],draw:(lt)=>{let s=bg('#183a5c')+snow(40,70,4);
   const ph=lt%1.6,push=ph<.6?ei(ph/.6):1-eo((ph-.6)/1.0);const sc=.55+lt*.08;
   s+=bear(760+push*260,1250,sc,{tilt:push*20,grin:1});
   s+=efc(260,1350,.75,Object.assign({},ME,{strain:1,m:'flat'}));
   const hx=560+push*200;s+=`<path d="M340 1500 Q440 1470 ${hx} 1400" fill="none" stroke="${OUT}" stroke-width="52" stroke-linecap="round"/><path d="M340 1500 Q440 1470 ${hx} 1400" fill="none" stroke="${ME.coat}" stroke-width="34" stroke-linecap="round"/><ellipse cx="${hx+20}" cy="1390" rx="40" ry="52" fill="${ME.skin}" ${sw(8)}/>`;
   return s+tag(540,780,'APARTAS',84,WHITE,-5,lt/.3)+tag(540,1650,'¡Y VUELVE MÁS GRANDE!',70,YEL,4,(lt-(A(67)-A(63)))/.3)}},
 // Mándaselo a alguien con este mensaje: no pienses en un oso blanco.
 {at:A(69)-.08,tr:'iris',cam:[[0,1,540,1200],[A(81)-A(69),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=phone(540,1050,.9,lt/.35,'ENVIAR');
   s+=bubble(540,780,'NO PIENSES EN UN OSO BLANCO',44,(lt-(A(75)-A(69)))/.3,'right','#dcf8c6');
   return s+bear(860,1480,.42,{wave:1,grin:1})+tag(360,1640,'MÁNDASELO',80,YEL,-4,(lt-.2)/.3)}},
 // Y tú… ¿ya has dejado de verlo? → bucle
 {at:A(81)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt+1.2)+UST(540,760,'¿YA NO LO VES?',cl((lt-(A(83)-A(81)))/.3),RED,100,-6)},
];
