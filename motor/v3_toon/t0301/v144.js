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
// PV144 · Intenta no sonreír. Dimberg, Thunberg y Grunedal 2002, «Facial reactions to emotional stimuli: Automatically controlled emotional responses»,
// Cognition and Emotion 16(4):449-471 (Universidad de Uppsala, Suecia): electromiografía del cigomático mayor (sonrisa) y del corrugador; incluso con la
// instrucción de NO reaccionar, los participantes no podían evitar la reacción facial correspondiente. Dimberg, Thunberg y Elmehed 2000, Psychol. Sci. 11:86-89:
// caras alegres vistas sin darse cuenta (enmascaradas) activan el músculo de la sonrisa.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const KEY=['sonreír','esto.','seria…','aguanta.','escapado?','culpa','músculo','sonrisa','solo,','cuenta.','Suecia','electrodos','cara:','reaccionara…','copiaba','sonrisa.','risa','pega.','Mándaselo','serio','familia…','aguanta.','¿Tú','aguantado?','Vuelve','empezar.'];
const HOOK={end:A(5)-.05,y:90,lines:[['INTENTA',WHITE,120],['NO SONREÍR',YEL,150]]};
SHAKES=[[A(8),.3,10],[A(60),.3,8]];
// cara que se ríe a carcajadas (laugh 0..1), lágrimas
function laugh(x,y,s,o={}){const k=o.laugh==null?1:o.laugh;const bob=Math.abs(Math.sin(T*9))*16*k;const sk=o.skin||'#f1c4a0';
  let g=efc(x,y-bob,s,Object.assign({},o,{shut:k>.5?1:0,m:'smile',tilt:(o.tilt||0)+Math.sin(T*9)*4*k}));
  g+=`<g transform="translate(${x},${y-bob}) scale(${s}) rotate(${(o.tilt||0)+Math.sin(T*9)*4*k})"><path d="M-84 92 Q0 ${200+k*20} 84 92 Q0 118 -84 92Z" fill="#5a1222" ${sw(8)}/><path d="M-60 100 Q0 112 60 100 L56 116 Q0 126 -56 116Z" fill="#fff"/><ellipse cx="0" cy="${160+k*12}" rx="34" ry="16" fill="#e06a7a"/>`;
  if(k>.5)g+=`<path d="M-100 -20 q-14 40 -4 60 q14 -10 4 -60Z M100 -20 q14 40 4 60 q-14 -10 -4 -60Z" fill="#8fd3ff" ${sw(5)} transform="translate(0,${(T*50)%30})"/>`;
  return g+'</g>'}
// cara seria a la que se le escapa la sonrisa (u 0..1)
function serious(x,y,s,o={}){const u=cl(o.u||0);let g=efc(x,y,s,Object.assign({},o,{m:'flat',muscle:0,strain:o.strain==null?.6:o.strain}));
  const c=u*44-3;g+=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="80" width="140" height="60" fill="${o.skin||'#f1c4a0'}"/><path d="M-60 104 Q0 ${104+c*2} 60 104" fill="none" ${sw(10)}/>`;
  if(o.muscle)g+=`<g opacity="${o.muscle}"><ellipse cx="-110" cy="60" rx="46" ry="30" fill="${RED}" opacity="${.55+.3*Math.sin(T*10)}" transform="rotate(-30 -110 60)"/><ellipse cx="110" cy="60" rx="46" ry="30" fill="${RED}" opacity="${.55+.3*Math.sin(T*10)}" transform="rotate(30 110 60)"/></g>`;
  if(o.elec){g+=`<circle cx="-110" cy="62" r="18" fill="#c0c8d0" ${sw(5)}/><circle cx="110" cy="62" r="18" fill="#c0c8d0" ${sw(5)}/><path d="M-128 62 Q-230 90 -270 240 M128 62 Q230 90 270 240" fill="none" stroke="#3aa0ff" stroke-width="8"/>`}
  return g+'</g>'}
// electromiograma: spike (0..1) altura de los picos
function emg(x,y,w,h,spike,lab=''){let d=`M${x} ${y}`;for(let i=0;i<=120;i++){const u=i/120,xx=x+u*w;const ph=(u*14-T*3);const sp=spike*Math.exp(-Math.pow((((ph%3)+3)%3)-1.5,2)*6);
  d+=` L${xx} ${y-(Math.sin(i*1.7+T*20)*6+sp*h*Math.sin(i*2.3))}`}
  return `<rect x="${x-30}" y="${y-h-50}" width="${w+60}" height="${2*h+100}" rx="24" fill="#0e1a2a" ${sw(9)}/><path d="${d}" fill="none" stroke="#5aff8a" stroke-width="7" stroke-linejoin="round"/>`+(lab?txt(x+w/2,y+h+30,lab,40,'#9fe8b0','Anton',0):'')}
const HOOKSC=(lt)=>bg('#6a2a5a')+rays(540,1250,'#fff6c8',.14,16,T*.3)+laugh(540,1260,1.55,Object.assign({},ME,{}))+sticker(230,1700,'JA JA',76,YEL,OUT,-10,lt/.2)+sticker(850,1660,'JA JA JA',70,WHITE,OUT,8,(lt-.3)/.2);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(5)-.2,1.06,540,1180]],draw:(lt)=>HOOKSC(lt)},
 // Cara seria… aguanta.
 {at:A(5)-.08,tr:'zoom',cam:[[0,1.1,540,1250],[A(8)-A(5),1.2,540,1250]],draw:(lt)=>{let s=bg('#24364a')+serious(540,1250,1.5,Object.assign({},ME,{u:0,strain:1}));
   return s+tag(540,1700,'CARA SERIA',96,WHITE,-4,lt/.3)+(lt>A(7)-A(5)?UST(540,780,'AGUANTA…',1,RED,110,-6):'')}},
 // ¿Ya se te ha escapado?
 {at:A(8)-.08,tr:'flash',cam:[[0,1.0,540,1200],[A(13)-A(8),1.2,540,1300]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1250,'#fff6c8',.1,16,T*.3);
   const u=eo(cl((lt-.25)/.6));s+=serious(540,1250,1.5,Object.assign({},ME,{u,strain:1-u}));
   return s+sticker(540,780,'¿YA?',140,YEL,OUT,-5,(lt-.5)/.25)}},
 // No es culpa tuya.
 {at:A(13)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(17)-A(13),1.04,540,1150]],draw:(lt)=>{let s=bg('#1d2a4a');
   s+=serious(540,1280,1.2,Object.assign({},ME,{u:1,strain:0}));
   return s+UST(540,1720,'NO ES CULPA TUYA',cl(lt/.25),'#2a9a4a',96,-5)}},
 // Cuando ves a alguien sonreír, tu músculo de la sonrisa se activa solo, antes de que te des cuenta.
 {at:A(17)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(36)-A(17),1.05,540,1160]],draw:(lt)=>{let s=bg('#183a5c');
   s+=laugh(270,1180,.75,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,laugh:.6});
   const l2=lt-(A(22)-A(17)),l3=lt-(A(27)-A(17));
   s+=serious(800,1180,.75,Object.assign({},ME,{u:cl(l3/.6),strain:.3,muscle:cl(l2/.3)}));
   s+=arrow([420,1000],[650,1000],cl((lt-.2)/.4),YEL,22);
   s+=tag(560,1520,'MÚSCULO DE LA SONRISA',56,YEL,3,l2/.3);
   return s+UST(540,1720,'¡SE ACTIVA SOLO!',cl(l3/.25),RED,96,-5)}},
 // En Suecia lo midieron con electrodos en la cara:
 {at:A(36)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(45)-A(36),1.06,540,1170]],draw:(lt)=>{let s=bg('#24364a')+`<rect x="-100" y="1700" width="1300" height="400" fill="#dfe7ef" ${sw(10)}/>`;
   s+=serious(330,1240,.95,{skin:'#e9b48c',hair:'#d8b04a',coat:'#3aa0ff',u:0,strain:.2,elec:cl((lt-(A(41)-A(36)))/.3)});
   s+=emg(620,1250,360,120,.15,'ACTIVIDAD');
   return s+sticker(540,780,'SUECIA',120,YEL,OUT,-5,(lt-(A(37)-A(36)))/.3)+tag(330,1640,'ELECTRODOS',70,WHITE,4,(lt-(A(41)-A(36)))/.3)}},
 // pidieron a la gente que no reaccionara… y aun así su cara copiaba la sonrisa.
 {at:A(45)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(60)-A(45),1.05,540,1160]],draw:(lt)=>{let s=bg('#1d1830');
   const l2=lt-(A(52)-A(45));const sp=cl(l2/.3);
   s+=sticker(540,800,'NO REACCIONES',96,WHITE,RED,-3,lt/.3);
   s+=laugh(230,1130,.5,{skin:'#8a5a3a',hair:'#1a1a1a',coat:'#ff9a5a',laugh:.7});
   s+=emg(440,1130,520,130,sp,'MÚSCULO DE LA SONRISA');
   s+=serious(540,1560,.6,{skin:'#e9b48c',hair:'#d8b04a',coat:'#3aa0ff',u:sp*.8,strain:.3,elec:1});
   return s+(sp>0?UST(540,1790,'¡LA COPIABA!',sp,RED,100,-5):'')}},
 // Por eso la risa se pega.
 {at:A(60)-.08,tr:'zoom',cam:[[0,1.08,540,1200],[A(66)-A(60),1.0,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1250,'#fff6c8',.12,16,T*.4);
   const F=[{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},ME,{skin:'#8a5a3a',hair:'#1a1a1a',coat:'#ff9a5a'}];
   F.forEach((f,i)=>{const x=170+i*250,y=1250+(i%2)*120;const on=lt>i*.35;s+=on?laugh(x,y,.5,Object.assign({},f,{laugh:cl((lt-i*.35)/.3)})):serious(x,y,.5,Object.assign({},f,{u:0}))});
   return s+sticker(540,800,'LA RISA SE PEGA',104,YEL,OUT,-4,(lt-(A(62)-A(60)))/.3)}},
 // Mándaselo al más serio de la familia… a ver cuánto aguanta.
 {at:A(66)-.08,tr:'iris',cam:[[0,1,540,1200],[A(77)-A(66),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=phone(540,960,.6,lt/.35,'ENVIAR');
   const u=eo(cl((lt-(A(73)-A(66)))/.8));
   s+=serious(540,1480,.7,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#3a4a5a',grey:1,u,strain:1-u});
   return s+sticker(540,1790,'AL MÁS SERIO',96,YEL,OUT,-3,(lt-(A(68)-A(66)))/.3)}},
 // ¿Tú has aguantado? Vuelve a empezar. → bucle
 {at:A(77)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt+1)+UST(540,700,'¿HAS AGUANTADO?',cl((lt-(A(78)-A(77)))/.3),RED,96,-6)},
];
