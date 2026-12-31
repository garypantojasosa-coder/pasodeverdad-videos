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
// PV139 · Intenta no bostezar. Bostezo contagioso: ~40–60 % de los adultos sanos bosteza ante un estímulo de bostezo (Bartholomew y Cirulli 2014, PLoS ONE 9:e91773;
// Platek 2003: 41,5 % con vídeos de bostezos frente a 9 %). Provine: leer o pensar en bostezos también los provoca. Más contagio entre familiares y amigos que entre
// desconocidos (Norscia y Palagi 2011, PLoS ONE 6:e28472). La función del bostezo sigue sin estar clara.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['bostezar','esto.','mira.','¿Ya?','cuatro','seis','diez','bostezan','bostezar','leer','bostezos…','pensar','contagia','familia','amigos','desconocidos.','Nadie','bostezamos…','pega.','Mándaselo','familia…','bosteza.','bostezar…','vuelve','empezar.'];
const HOOK={end:A(6)-.05,y:90,lines:[['INTENTA',WHITE,110],['NO BOSTEZAR',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(8),.3,10],[A(58),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
// curva de bostezo: abre en .7 s, aguanta .9 s, cierra en .7 s (u = segundos desde el inicio)
function yc(u){if(u<0)return 0;if(u<.7)return ei(u/.7);if(u<1.6)return 1-.06*Math.sin((u-.7)*9);if(u<2.3)return 1-eo((u-1.6)/.7);return 0}
function loopY(lt,ph=0,per=2.8){return yc(((lt+ph)%per+per)%per)}
function brain(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/><path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/></g>`}
function zz(x,y,p=1){let s='';for(let i=0;i<3;i++){const u=(T*.6+i/3)%1;s+=txt(x+u*90,y-u*200,'Z',50+i*16,'#fff',`Anton`,10,'middle',`opacity="${(1-u)*p}"`)}return s}
const ME={skin:'#f1c4a0',hair:'#a05a2a',coat:'#e8443a'};
const HOOKSC=(lt)=>bg('#2a3a6a')+rays(540,1250,'#fff6c8',.1,16,T*.2)+efc(540,1250,1.75,Object.assign({},ME,{yawn:loopY(lt,.9,3.0)}))+zz(800,950,loopY(lt,.9,3.0));
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(6)-.2,1.06,540,1180]],draw:(lt)=>HOOKSC(lt)},
 // Solo mira.
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.2,540,1250],[A(8)-A(6),1.3,540,1260]],draw:(lt)=>bg('#3a2a5a')+efc(540,1250,1.75,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,yawn:yc(lt+.2)})},
 // ¿Ya?
 {at:A(8)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(9)-A(8),1.05,540,1150]],draw:(lt)=>bg('#183a5c')+efc(540,1250,1.75,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1,yawn:yc(lt+.5)})+UST(540,1620,'¿YA?',cl(lt/.2),'#2a9a4a',150,-6)},
 // Entre cuatro y seis de cada diez personas bostezan al ver bostezar a otro.
 {at:A(9)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(23)-A(9),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140');
   const SKN=['#f1c4a0','#c98a5a','#e9b48c','#8a5a3a','#f1c4a0'],HR=['#3b2a22','#1a1a1a','#e8443a','#1a1a1a','#d8b04a'];
   for(let i=0;i<10;i++){const x=140+(i%5)*200,y=1220+Math.floor(i/5)*320;const on=[1,3,4,6,8].includes(i);const st=(A(17)-A(9))+[0,.3,.6,.9,1.2][[1,3,4,6,8].indexOf(i)];
     s+=efc(x,y,.46,{skin:SKN[i%5],hair:HR[(i+2)%5],coat:['#3aa0ff','#9b6bff','#2a8a4a','#ff9a5a','#e8443a'][i%5],fem:i%2,m:'flat',yawn:on?loopY(lt-st,0,2.6)*(lt>st?1:0):0})}
   s+=sticker(540,760,'4–6 DE CADA 10',96,YEL,OUT,-4,(lt-(A(10)-A(9)))/.3);
   return s+tag(540,1620,'¡SE CONTAGIA!',76,WHITE,3,(lt-(A(20)-A(9)))/.3)}},
 // A muchos les basta con leer sobre bostezos… o con pensar en ellos.
 {at:A(23)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(36)-A(23),1.05,540,1150]],draw:(lt)=>{const think=lt>A(31)-A(23);let s=bg(think?'#3a2a5a':'#7a5a3a');
   if(!think){s+=`<g transform="rotate(-4 540 900)"><rect x="200" y="680" width="680" height="420" rx="20" fill="#f6efe0" ${sw(10)}/>${txt(540,930,'BOSTEZO',130,OUT,'Anton',0)}<path d="M260 980 H820 M260 1030 H700" stroke="#9a8a7a" stroke-width="12"/></g>`;
     s+=efc(540,1500,.95,Object.assign({},ME,{yawn:yc(lt-(A(28)-A(23)))}))}
   else{const l2=lt-(A(31)-A(23));s+=efc(380,1450,1.0,Object.assign({},ME,{m:'flat',look:1,yawn:yc(l2-1.2)}));
     s+=`<circle cx="640" cy="1080" r="22" fill="#fff" ${sw(6)}/><circle cx="700" cy="990" r="34" fill="#fff" ${sw(6)}/><ellipse cx="800" cy="800" rx="210" ry="170" fill="#fff" ${sw(8)}/>`+efc(800,800,.55,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,yawn:loopY(l2,0,2.6)})}
   return s+(think?tag(540,1700,'PENSAR',80,YEL,-4,(lt-(A(33)-A(23)))/.3):tag(540,1700,'LEER',80,YEL,-4,(lt-(A(28)-A(23)))/.3))}},
 // Y se contagia más entre familia y amigos que entre desconocidos.
 {at:A(36)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(47)-A(36),1.04,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const F=[{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},ME];
   F.forEach((f,i)=>{s+=efc(200+i*340,1150,.62,Object.assign({},f,{m:'smile',yawn:yc(lt-.4-i*.45)}))});
   s+=`<path d="M60 1400 H1020" stroke="#fff" stroke-width="8" stroke-dasharray="30 20" opacity=".4"/>`;
   const D=[{skin:'#8a5a3a',hair:'#1a1a1a',coat:'#5a6a7a'},{skin:'#f1c4a0',hair:'#d8b04a',coat:'#5a6a7a',fem:1},{skin:'#e9b48c',hair:'#3b2a22',coat:'#5a6a7a'}];
   D.forEach((f,i)=>{s+=efc(200+i*340,1660,.55,Object.assign({},f,{m:'flat',yawn:i===1?yc(lt-(A(45)-A(36)))*.5:0}))});
   s+=tag(540,760,'FAMILIA Y AMIGOS',72,YEL,-3,(lt-(A(41)-A(36)))/.3);
   return s+tag(540,1220,'DESCONOCIDOS',62,WHITE,3,(lt-(A(45)-A(36)))/.3)}},
 // Nadie sabe del todo para qué bostezamos…
 {at:A(47)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(54)-A(47),1.06,540,1150]],draw:(lt)=>{let s=bg('#1d1830')+rays(540,1200,'#fff6c8',.08,16,T*.3)+brain(540,1200,1.5);
   for(let i=0;i<4;i++){const a=i*1.6+T*.8;s+=txt(540+Math.cos(a)*380,1200+Math.sin(a)*300,'?',130,YEL,'Anton',16)}
   return s+tag(540,1640,'¿PARA QUÉ?',90,YEL,-4,(lt-(A(51)-A(47)))/.3)}},
 // pero sí que se pega.
 {at:A(54)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(59)-A(54),1.06,540,1150]],draw:(lt)=>bg('#3a2a5a')+efc(300,1300,.95,Object.assign({},ME,{yawn:yc(lt)}))+efc(780,1300,.95,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,yawn:yc(lt-.6)})+UST(540,1680,'¡SE PEGA!',cl((lt-(A(57)-A(54)))/.3),RED,130,-6)},
 // Mándaselo a alguien de tu familia… y mira si bosteza.
 {at:A(59)-.08,tr:'iris',cam:[[0,1,540,1200],[A(69)-A(59),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=efc(540,1500,.9,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1,m:'smile',yawn:yc(lt-(A(66)-A(59)))});
   s+=sticker(540,1860,'¿BOSTEZA?',84,YEL,OUT,-3,(lt-(A(67)-A(59)))/.3);
   return s+phone(540,860,.55,lt/.35,'ENVIAR')}},
 // Y si has llegado hasta aquí sin bostezar… vuelve a empezar. → bucle
 {at:A(69)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt+1.2)+UST(540,1560,'¡VUELVE A EMPEZAR!',cl((lt-(A(77)-A(69)))/.3),RED,92,-6)},
];
