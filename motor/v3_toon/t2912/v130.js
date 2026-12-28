// PV130 · «No vas a poder ponerte de puntillas»: frente al canto de una puerta abierta, un pie a cada lado, nariz y tripa tocando el canto → no puedes subir de puntillas.
// Para subir, el cuerpo se inclina antes un poco hacia delante y el centro de masas pasa encima de la punta de los pies (la nueva base); la puerta impide inclinarse y el peso se queda atrás.
// Fuentes: Giancoli, «Physics: Principles with Applications» (7.ª ed.), cap. 9, pregunta 11 (Vaia); Universidad de Iowa, demostraciones de física 1J11.40 «Human Center of Gravity» («Tiptoes at Door»);
// Cobb y Darling, «Bet You Can't! Science Impossibilities to Fool You»; OpenStax College Physics 9.3 «Stability».
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['puntillas.','puerta','canto:','pie','lado,','nariz','tripa','puerta.','sube','¿No','puedes?','inclina','delante,','peso','encima','dedos.','inclinarte…','talones.','libros','física','décadas.','Mándaselo','alto','casa…','puede'];
const HOOK={end:A(7)-.05,y:90,lines:[['NARIZ CONTRA LA PUERTA',WHITE,98],['¡Y DE PUNTILLAS!',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(32),.4,14],[A(56),.3,10]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const FL=1700, WX=230;
function room(wall=true){let s=`<rect x="-900" y="-900" width="2900" height="3800" fill="#f3e2c4"/>`;for(let i=0;i<10;i++)s+=`<rect x="${-200+i*180}" y="-900" width="80" height="2600" fill="#ecd6b2"/>`;
  s+=`<rect x="-900" y="${FL}" width="2900" height="900" fill="#b9824e"/><path d="M-900 ${FL} H2000" ${sw(12)}/>`;
  if(wall){s+=`<rect x="-900" y="-900" width="${WX+900}" height="${FL+900}" fill="#c9563c" ${sw(12)}/>`;for(let r=0;r<40;r++){const y=FL-60*r;s+=`<path d="M-900 ${y} H${WX}" stroke="#8e3424" stroke-width="7"/>`;for(let c=0;c<8;c++){const x=WX-((r%2)*60)-c*120;if(x<WX&&x>-900)s+=`<path d="M${x} ${y} V${y-60}" stroke="#8e3424" stroke-width="7"/>`}}}
  return s}
function bill(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-22" width="160" height="40" rx="6" fill="#7fc47a" ${sw(6)}/><circle cx="0" cy="-2" r="13" fill="#4a9a4a" ${sw(4)}/>${txt(-52,10,'50',26,'#2a6a2a','Anton',0)}</g>`}
// persona de perfil mirando a la derecha. hx = x de la cadera, b = flexión del tronco (grados), tip = caída (grados) alrededor de la punta del pie
function side(hx,b,tip,o={}){const hipY=FL-390,bb=b*Math.PI/180;const dx=Math.sin(bb),dy=-Math.cos(bb);
  const heel=o.heel!=null?o.heel:WX+8,toe=heel+150;const sx=hx+dx*330,sy=hipY+dy*330;const hdx=hx+dx*440,hdy=hipY+dy*440;
  const ax=sx+dx*10+(o.reach||0)*Math.sin(T*9)*0,ay=sy;const armA=o.armA!=null?o.armA:0;const aa=armA*Math.PI/180;const ex=ax+Math.sin(aa)*320,ey=ay+Math.cos(aa)*320;
  const coat=o.coat||'#2a8a4a',pants=o.pants||'#2c3550',skin=o.skin||'#f1c4a0';
  const L=(x1,y1,x2,y2,c,w)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${OUT}" stroke-width="${w+16}" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  let g=`<g transform="rotate(${tip} ${toe} ${FL})">`;
  g+=`<ellipse cx="${(heel+toe)/2}" cy="${FL+6}" rx="120" ry="16" fill="#000" opacity=".2"/>`;
  g+=`<path d="M${heel} ${FL} L${heel} ${FL-50} L${heel+60} ${FL-50} Q${toe+10} ${FL-40} ${toe} ${FL}Z" fill="#2a1d18" ${sw(7)}/>`;
  const kx=(heel+40+hx)/2+(o.knee||0),ky=(FL-50+hipY)/2;
  g+=L(heel+40,FL-50,kx,ky,pants,70)+L(kx,ky,hx,hipY,pants,74);
  g+=L(hx,hipY,sx,sy,coat,120);
  g+=L(ax,ay,ex,ey,coat,46)+`<circle cx="${ex}" cy="${ey}" r="30" fill="${skin}" ${sw(7)}/>`;
  g+=`<g transform="translate(${hdx},${hdy}) rotate(${b*.7})"><circle r="78" fill="${skin}" ${sw(9)}/><path d="M-78 -10 Q-80 -86 0 -86 Q60 -86 76 -40 Q20 -60 -20 -30 Q-40 -10 -78 -10Z" fill="${o.hair||'#5a3a1a'}" ${sw(7)}/><circle cx="40" cy="-8" r="${o.shock?13:9}" fill="${OUT}"/>${o.shock?`<ellipse cx="50" cy="38" rx="14" ry="18" fill="${OUT}"/>`:`<path d="M30 36 Q48 46 62 32" fill="none" ${sw(6)}/>`}</g>`;
  g+='</g>';return g}
// centro de masas aproximado
function comX(hx,b){return hx+Math.sin(b*Math.PI/180)*190}
function cog(x,y,ok,p){if(p<=0)return'';const col=ok?'#3ad66b':RED;return `<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="40" fill="${col}" ${sw(8)}/><path d="M0 -40 V40 M-40 0 H40" stroke="${OUT}" stroke-width="6"/></g><path d="M${x} ${y+40} V${FL-10}" stroke="${col}" stroke-width="8" stroke-dasharray="18 14"/>`}
function base(heel,p){if(p<=0)return'';return `<rect x="${heel}" y="${FL+8}" width="150" height="26" rx="10" fill="#3ad66b" ${sw(6)} opacity="${cl(p)}"/>`}
// puerta vista de lado: la hoja ocupa desde el canto DX hacia la derecha
function door(DX){return `<g><rect x="${DX}" y="${FL-1180}" width="560" height="1180" fill="#a8733f" ${sw(12)}/><rect x="${DX+60}" y="${FL-1100}" width="440" height="480" rx="10" fill="#b98450" ${sw(8)}/><rect x="${DX+60}" y="${FL-560}" width="440" height="460" rx="10" fill="#b98450" ${sw(8)}/><rect x="${DX-16}" y="${FL-1180}" width="32" height="1180" fill="#8a5a2a" ${sw(10)}/></g>`}
// puerta de frente (se ve solo el canto, estrecho)
function edgeFront(x){return `<rect x="${x-40}" y="${FL-1180}" width="80" height="1180" fill="#a8733f" ${sw(12)}/><rect x="${x-60}" y="${FL-1200}" width="120" height="30" fill="#8a5a2a" ${sw(8)}/>`}
const HX0=330, HEEL=HX0-40, DX0=HX0+108;
function sidePerson(b,tip,o={}){return side(HX0,b,tip,Object.assign({heel:HEEL},o))}
const ME={skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater',pants:'#2c3550'};
const TALL={skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#2a2a3a'};
const KID={skin:'#f1c4a0',hair:'#f0c040',hs:'messy',coat:'#9b6bff',cs:'sweater',pants:'#2a2a3a'};
const HOOKSC=(lt)=>{const w=Math.sin(T*7);const tip=-Math.max(0,w)*4;return room(false)+door(DX0)+sidePerson(2,tip,{coat:'#e8443a',armA:-6,shock:true})+(lt>.8?exclaim(760,880,cl((lt-.8)/.3),'?'):'')};
function book(x,y,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${back(p)}) rotate(-6)"><rect x="-230" y="-300" width="460" height="600" rx="16" fill="#2f80ff" ${sw(12)}/><rect x="-200" y="-300" width="30" height="600" fill="#1a5ac8"/>${txt(15,-130,'FÍSICA',110,WHITE,'Anton',16)}<circle cx="15" cy="70" r="90" fill="none" stroke="${YEL}" stroke-width="14"/><circle cx="15" cy="70" r="20" fill="${YEL}"/><ellipse cx="15" cy="70" rx="150" ry="50" fill="none" stroke="${YEL}" stroke-width="10" transform="rotate(30 15 70)"/></g>`}
const SCENES=[
 {at:0,cam:[[0,1.12,520,1220],[A(7)-.2,1.18,520,1240]],draw:(lt)=>HOOKSC(lt)},
 // Abre una puerta y ponte frente al canto:
 {at:A(7)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(15)-A(7),1.04,540,1250]],draw:(lt)=>{let s=room(false);
   s+=`<g opacity="${cl((lt-.2)/.3)}">${edgeFront(540)}</g>`+person(Object.assign({},ME,{x:540,y:FL,s:1.15,smile:1,look:0}));
   return s+sticker(540,1650,'FRENTE AL CANTO',84,YEL,OUT,-3,(lt-(A(12)-A(7)))/.3)}},
 // un pie a cada lado, la nariz y la tripa tocando la puerta.
 {at:A(15)-.08,tr:'slide',cam:[[0,1.0,540,1250],[A(28)-A(15),1.04,540,1250]],draw:(lt)=>{let s=room(false)+edgeFront(540)+person(Object.assign({},ME,{x:540,y:FL,s:1.15,smile:.5}));
   const L=[['PIE',300,1600,A(16)],['PIE',780,1600,A(18)],['NARIZ',800,980,A(21)],['TRIPA',800,1250,A(24)]];
   L.forEach(([t,x,y,at])=>{s+=sticker(x,y-290,t,64,t==='PIE'?'#3ad66b':YEL,OUT,-3,(lt-(at-A(15)))/.3)});return s}},
 // Ahora… sube de puntillas. ¿No puedes?
 {at:A(28)-.08,tr:'zoom',cam:[[0,1.1,520,1300],[A(34)-A(28),1.15,520,1320]],draw:(lt)=>{const tr=cl((lt-(A(29)-A(28)))/.5);const w=Math.max(0,Math.sin(T*9))*tr;let s=room(false)+door(DX0)+sidePerson(2,-w*4,{armA:-6,shock:lt>A(32)-A(28)});
   s+=lt>A(29)-A(28)?arrow([HEEL-60,FL-60],[HEEL-60,FL-240],cl((lt-(A(29)-A(28)))/.4),YEL,18):'';
   return s+UST(540,1500,'¡NO PUEDES!',cl((lt-(A(32)-A(28)))/.25),RED,110,-8)}},
 // Para ponerte de puntillas, tu cuerpo primero se inclina un poco hacia delante,
 {at:A(34)-.08,tr:'iris',cam:[[0,1.0,540,1250],[A(47)-A(34),1.04,540,1250]],draw:(lt)=>{const u=ease(cl((lt-(A(41)-A(34)))/1.0));let s=room(false)+sidePerson(0,u*7,{armA:-u*10});
   const cx=comX(HX0,0)+u*90;s+=cog(cx,FL-470,true,(lt-.4)/.3);
   s+=u>0?arrow([HX0,FL-900],[HX0+200,FL-860],u,YEL,20):'';
   return s+sticker(540,1650,'PRIMERO TE INCLINAS',72,YEL,OUT,-3,(lt-(A(42)-A(34)))/.3)}},
 // para que tu peso quede encima de los dedos.
 {at:A(47)-.08,tr:'slide',cam:[[0,1.1,450,1350],[A(56)-A(47),1.15,450,1360]],draw:(lt)=>{const u=ease(cl((lt-1.0)/.6));let s=room(false)+base(HEEL+105,(lt-.2)/.3).replace('width="150"','width="45"')+sidePerson(0,7-u*12,{armA:-10});
   s+=cog(HEEL+128,FL-470,true,1);
   return s+sticker(540,1650,'PESO SOBRE LOS DEDOS',68,'#3ad66b',OUT,3,(lt-(A(52)-A(47)))/.3)}},
 // Pero la puerta no te deja inclinarte…
 {at:A(56)-.08,tr:'flash',cam:[[0,1.1,520,1150],[A(63)-A(56),1.15,520,1150]],draw:(lt)=>{const b=Math.min(2,lt*4);let s=room(false)+door(DX0)+sidePerson(b,0,{armA:-6,shock:lt>.5});
   s+=`<g opacity="${cl((lt-.4)/.2)}">${burst(DX0,FL-830,80,'#fff36b',10)}${burst(DX0,FL-470,70,'#fff36b',10)}</g>`;
   return s+UST(540,1550,'¡LA PUERTA!',cl((lt-(A(58)-A(56)))/.25),RED,110,-8)}},
 // y tu peso se queda en los talones.
 {at:A(63)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(71)-A(63),1.05,540,1260]],draw:(lt)=>{let s=room(false)+door(DX0)+base(HEEL,1).replace('width="150"','width="70"').replace('#3ad66b',RED)+sidePerson(0,0,{armA:-6});
   s+=cog(HX0-10,FL-470,false,(lt-.2)/.3);
   return s+sticker(780,1650,'PESO EN LOS TALONES',64,RED,'#fff',-3,(lt-(A(67)-A(63)))/.3)}},
 // Viene en los libros de física desde hace décadas.
 {at:A(71)-.08,tr:'iris',cam:[[0,1.0,540,1200],[A(80)-A(71),1.05,540,1200]],draw:(lt)=>{let s=`<rect x="-900" y="-900" width="2900" height="3800" fill="#183a5c"/>`+stars(30,700,8);
   s+=book(540,1150,(lt-.1)/.35);
   return s+sticker(540,1650,'EXPERIMENTO CLÁSICO',72,YEL,OUT,-3,(lt-(A(77)-A(71)))/.3)}},
 // Mándaselo al más alto de la casa…
 {at:A(80)-.08,tr:'slide',cam:[[0,1,540,1250],[A(87)-A(80),1.05,540,1250]],draw:(lt)=>{let s=room(false);
   s+=person(Object.assign({},TALL,{x:330,y:FL,s:1.25,smile:1}))+person(Object.assign({},KID,{x:560,y:FL,s:.75,smile:1,look:-.5}));
   s+=sticker(330,780,'EL MÁS ALTO',80,YEL,OUT,-3,(lt-(A(83)-A(80)))/.3);
   return s+phone(850,1250,.7,(lt-.1)/.35,'ENVIAR')}},
 // …a ver si él sí puede ponerse de puntillas. → bucle
 {at:A(87)-.06,tr:'zoom',cam:[[0,1.12,520,1220],[3,1.15,520,1230]],draw:(lt)=>HOOKSC(lt)},
];
