// PV136 · Da palmaditas en la cabeza y frota la barriga a la vez… y luego cambia de mano.
// Acoplamiento bimanual: los movimientos simultáneos de las dos manos tienden a parecerse; cambiar los papeles lo hace más difícil.
// Carson, Riek y Byblow, «Bilateral interactions between the upper limbs», Physiology News 58 (2005, The Physiological Society): ejemplo de frotar la barriga y dar palmaditas;
// movimientos en espejo frecuentes en niños con desarrollo normal; interacción entre hemisferios a través del cuerpo calloso. Swinnen 2002, Nat. Rev. Neurosci. 3:348-359.
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['palmaditas','cabeza…','frota','barriga','círculos.','¿Fácil?','cambia:','lía','todo:','frotar…','golpecitos.','torpeza:','mitades','conectadas,','copiar','otra.','niños','sin','querer.','Mándaselo','dos','cosas','vez…','comparad','aguanta','más.'];
const HOOK={end:A(14)-.05,y:90,lines:[['PALMADITAS EN LA CABEZA',WHITE,92],['+ FROTA LA BARRIGA',YEL,104],['A LA VEZ',YEL,104]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(25),.35,12],[A(43),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function brain(x,y,s=1,sweat=0){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${sweat?Math.sin(T*30)*2:0})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/>`;
  if(sweat)g+=`<path d="M210 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/><path d="M-230 -20 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
// IK de dos tramos en coordenadas de person(): devuelve [a,e] para que la mano (L1=132, L2=134) llegue a (tx,ty)
function ik(side,tx,ty,bend=1){const L1=132,L2=134,sx=side*92,sy=-392;const u=side*(tx-sx),v=ty-sy;let D=Math.hypot(u,v);D=Math.min(D,L1+L2-1);
  const base=Math.atan2(u,v),al=Math.acos((L1*L1+D*D-L2*L2)/(2*L1*D));const a=base+bend*al;const ex=L1*Math.sin(a),ey=L1*Math.cos(a);const f=Math.atan2(u-ex,v-ey);
  const dg=r=>r*180/Math.PI;return [dg(a),dg(f-a)]}
// pose: modo 0 normal (der. palmaditas, izq. frota), 1 cambiado, 2 lío (las dos se confunden)
function pose(m,t){const pat=Math.abs(Math.sin(t*7))*34,ca=t*6;const head=(side,dy)=>[side*112,-640+dy],belly=(side)=>[side*-10+Math.cos(ca)*40,-300+Math.sin(ca)*30];
  let R,L,patR=false,patL=false;
  if(m===0){R=head(1,-pat);L=belly(-1);patR=true}
  else if(m===1){L=head(-1,-pat);R=belly(1);patL=true}
  else{L=[-112+Math.cos(ca)*40,-640+Math.sin(ca)*26];R=[10,-300+(-Math.abs(Math.sin(t*7))*40)]}
  return {R,L,patR,patL}}
function rubber(o,m,t){const p=pose(m,t);const r=ik(1,p.R[0],p.R[1],m===1?-1:1),l=ik(-1,p.L[0],p.L[1],m===1?1:-1);
  let g=person(Object.assign({},o,{arms:[l[0],r[0]],elbows:[l[1],r[1]]}));
  const s=o.s;const hx=(q)=>o.x+q[0]*s,hy=(q)=>o.y+q[1]*s;
  const palm=(q,side)=>`<ellipse cx="${hx(q)}" cy="${hy(q)}" rx="${46*s}" ry="${30*s}" fill="${o.skin}" ${sw(7)} transform="rotate(${side*-20} ${hx(q)} ${hy(q)})"/>`;
  const fa=(side,ae)=>{const r=Math.PI/180,a=ae[0]*r,e=ae[1]*r;const ex=side*92+side*132*Math.sin(a),ey=-392+132*Math.cos(a),hx2=ex+side*134*Math.sin(a+e),hy2=ey+134*Math.cos(a+e);
    const X=v=>o.x+v*s,Y=v=>o.y+v*s;return `<line x1="${X(ex)}" y1="${Y(ey)}" x2="${X(hx2)}" y2="${Y(hy2)}" stroke="${OUT}" stroke-width="${58*s}" stroke-linecap="round"/><line x1="${X(ex)}" y1="${Y(ey)}" x2="${X(hx2)}" y2="${Y(hy2)}" stroke="${o.coat}" stroke-width="${40*s}" stroke-linecap="round"/><circle cx="${X(hx2)}" cy="${Y(hy2)}" r="${30*s}" fill="${o.skin}" ${sw(7)}/>`};
  g+=fa(-1,l);
  if(m!==2){const H=m===0?p.R:p.L;g+=palm(H,m===0?1:-1);if(Math.abs(Math.sin(t*7))<.25)g+=burst(hx(H),hy(H)-40*s,40*s,'#fff36b',8);
    const B=m===0?p.L:p.R;g+=`<ellipse cx="${o.x-10*s}" cy="${o.y-300*s}" rx="${70*s}" ry="${50*s}" fill="none" stroke="#fff36b" stroke-width="${8}" stroke-dasharray="20 14" transform="rotate(${t*200} ${o.x-10*s} ${o.y-300*s})"/>`}
  else{g+=palm(p.L,-1)+palm(p.R,1)}
  return g}
const ME={skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'};
const FAM=[ME,{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#e9b48c',hair:'#e8e8e8',hs:'short',coat:'#2a8a4a',cs:'sweater'}];
const HOOKSC=(lt,m=0)=>bg('#2a3a6a')+rays(540,1250,'#fff6c8',.08,16,T*.15)+rubber(Object.assign({},ME,{x:540,y:1960,s:1.55,smile:1}),m,T);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(14)-.2,1.04,540,1150]],draw:(lt)=>HOOKSC(lt,0)},
 // ¿Fácil?
 {at:A(14)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(15)-A(14),1.05,540,1150]],draw:(lt)=>HOOKSC(lt,0)+UST(540,1640,'¿FÁCIL?',cl(lt/.25),'#2a9a4a',130,-6)},
 // Ahora cambia: la mano de la barriga, a la cabeza.
 {at:A(15)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(25)-A(15),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c')+rubber(Object.assign({},ME,{x:540,y:1960,s:1.55,smile:0}),lt>A(17)-A(15)?1:0,T);
   s+=sticker(540,1560,'¡CAMBIA!',110,YEL,OUT,-4,lt/.25);
   return s}},
 // Y ahí se lía todo: la que daba palmaditas empieza a frotar… o la otra, a dar golpecitos.
 {at:A(25)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(43)-A(25),1.07,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rubber(Object.assign({},ME,{x:540,y:1960,s:1.55,shock:1,tremble:.5}),2,T);
   s+=tag(290,700,'¿FROTA?',80,YEL,-6,(lt-(A(34)-A(25)))/.3)+tag(800,700,'¿GOLPEA?',80,'#7ad0ff',6,(lt-(A(41)-A(25)))/.3);
   return s+UST(540,1720,'¡LÍO!',cl((lt-(A(28)-A(25)))/.25),RED,140,-8)}},
 // No es torpeza: las dos mitades de tu cerebro están conectadas,
 {at:A(43)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(54)-A(43),1.06,540,1150]],draw:(lt)=>{let s=bg('#1d1830')+rays(540,1150,'#fff6c8',.08,16,T*.3);
   const sp=40*cl((lt-(A(46)-A(43)))/.4);
   s+=`<g transform="translate(${-sp},0)">`+brain(540,1150,1.6)+`</g>`;
   s+=`<line x1="540" y1="880" x2="540" y2="1420" stroke="#1d1830" stroke-width="${sp*1.6}"/>`;
   if(lt>A(52)-A(43))s+=`<rect x="${540-sp-20}" y="1110" width="${2*sp+40}" height="60" rx="20" fill="#ffd23f" ${sw(8)}/>`;
   s+=tag(540,1560,'IZQUIERDA · DERECHA',64,WHITE,-2,(lt-(A(47)-A(43)))/.3);
   return s+UST(540,1760,'¡CONECTADAS!',cl((lt-(A(53)-A(43)))/.3),'#2a9a4a',96,-5)}},
 // y cada mano tiende a copiar a la otra.
 {at:A(54)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(63)-A(54),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const ang=T*5;[[300,1],[780,-1]].forEach(([x,k])=>{s+=`<circle cx="${x}" cy="1200" r="170" fill="none" stroke="#fff6c8" stroke-width="10" stroke-dasharray="24 18"/>`;
     const hx=x+Math.cos(ang*k)*170,hy=1200+Math.sin(ang)*170;s+=`<circle cx="${hx}" cy="${hy}" r="60" fill="#f1c4a0" ${sw(9)}/>`});
   s+=arrow([420,900],[660,900],cl((lt-(A(59)-A(54)))/.4),YEL,22);
   return s+UST(540,1600,'¡SE COPIAN!',cl((lt-(A(59)-A(54)))/.3),RED,110,-5)}},
 // Por eso a los niños pequeños, a veces, se les mueve la otra mano sin querer.
 {at:A(63)-.08,tr:'iris',cam:[[0,1.0,540,1200],[A(79)-A(63),1.05,540,1200]],draw:(lt)=>{let s=bg('#4a6a3a')+sun(880,700,90);
   const w=Math.sin(T*8)*25;s+=person({skin:'#f1c4a0',hair:'#e8b040',hs:'messy',coat:'#3aa0ff',cs:'sweater',x:540,y:1850,s:1.05,smile:1,arms:[40+(lt>A(73)-A(63)?w:0),40+w],elbows:[30,30]});
   s+=tag(540,760,'NIÑOS PEQUEÑOS',78,YEL,-3,(lt-(A(67)-A(63)))/.3);
   return s+UST(800,1200,'¡SIN QUERER!',cl((lt-(A(77)-A(63)))/.3),RED,80,8)}},
 // Mándaselo al que dice que puede hacer dos cosas a la vez… y comparad quién aguanta más.
 {at:A(79)-.08,tr:'iris',cam:[[0,1,540,1200],[A(93)-A(79),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=rubber(Object.assign({},FAM[1],{x:290,y:1950,s:.85,smile:1}),0,T)+rubber(Object.assign({},FAM[2],{x:790,y:1950,s:.85,shock:lt>A(91)-A(79)?1:0}),lt>A(91)-A(79)?2:0,T+.5);
   s+=sticker(540,1080,'“YO PUEDO HACER DOS COSAS A LA VEZ”',46,WHITE,OUT,-2,(lt-(A(82)-A(79)))/.3);
   return s+phone(540,830,.5,lt/.35,'ENVIAR')}},
 // ¿quién aguanta más? → bucle al gancho
 {at:A(93)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt,0)+UST(540,1640,'¿QUIÉN AGUANTA MÁS?',cl(lt/.25),'#2a9a4a',84,-5)},
];
