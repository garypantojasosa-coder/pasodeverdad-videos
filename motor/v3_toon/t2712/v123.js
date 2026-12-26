// PV123 · Con los talones pegados a la pared no puedes coger un billete del suelo (sin doblar las rodillas ni mover los pies).
// Al inclinarte, cabeza y tronco van hacia delante y el centro de masas sale por delante de los pies; normalmente echas la cadera atrás para compensar, pero la pared lo impide.
// Fuentes: Science Buddies «Balancing Challenges»; Scientific American «Bet You Can't! Balancing Challenges»; Science World (Canadá) «Betcha can't: balancing challenges»;
// Universidad de Turku «The wall is in the way» (2023).
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['talones','pared…','suelo.','puedes.','billete','palmo','pegados,','rodillas','pies.','agacharte,','peso','delante,','lejos','bruces.','culo','atrás','compensar…','pared.','problema.','Apuéstale','primo…','acaso.'];
const HOOK={end:A(14)-.05,y:90,lines:[['TALONES A LA PARED',WHITE,104],['¡Y COGE EL BILLETE!',YEL,124]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(14),.3,10],[A(53),.4,14],[A(64),.3,10]];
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
const PRIMO={skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#e8443a',cs:'sweater',pants:'#2a2a3a'};
const ME={skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater',pants:'#2a2a3a'};
const HX=WX+40;
const HOOKSC=(lt)=>{const b=52+Math.min(14,lt*6)+Math.sin(T*7)*3;const tip=Math.sin(T*6)*3+3;return room()+bill(560,FL-14,1.2)+side(HX,b,tip,{armA:-25,shock:true})+exclaim(760,960,(lt-.6)/.3)};
const SCENES=[
 {at:0,cam:[[0,1.0,540,1250],[A(14)-.2,1.05,540,1280]],draw:(lt)=>HOOKSC(lt)},
 // No puedes.
 {at:A(14)-.08,tr:'flash',cam:[[0,1.1,520,1300],[A(16)-A(14),1.15,520,1320]],draw:(lt)=>room()+bill(560,FL-14,1.2)+side(HX,64,6+Math.sin(T*8)*3,{armA:-30,shock:true})+UST(620,820,'¡NO PUEDES!',cl(lt/.25),RED,110,-8)},
 // Pon un billete a un palmo de tus pies.
 {at:A(16)-.08,tr:'zoom',cam:[[0,1.7,480,1560],[A(25)-A(16),1.8,480,1580]],draw:(lt)=>{let s=room()+side(HX,0,0,{})+bill(560,FL-14,lerp(0,1.2,back(cl(lt/.3))));
   if(lt>A(21)-A(16))s+=`<path d="M${WX+170} ${FL+50} H${560-80}" stroke="${YEL}" stroke-width="12"/><path d="M${WX+170} ${FL+30} V${FL+70} M${560-80} ${FL+30} V${FL+70}" stroke="${YEL}" stroke-width="12"/>`+txt((WX+170+480)/2,FL+130,'1 PALMO',58,YEL,'Anton',14);
   return s}},
 // Espalda y talones pegados, sin doblar las rodillas ni mover los pies.
 {at:A(25)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(37)-A(25),1.04,540,1180]],draw:(lt)=>{let s=room()+bill(560,FL-14,1.2)+side(HX,0,0,{smile:1});
   const R=[['✓ ESPALDA Y TALONES',A(25),'#3ad66b'],['✗ DOBLAR RODILLAS',A(30),RED],['✗ MOVER LOS PIES',A(34),RED]];
   R.forEach(([w,at,c],i)=>{s+=sticker(700,760+i*130,w,62,c,i?'#fff':OUT,i%2?3:-3,(lt-(at-A(25)))/.3)});return s}},
 // Al agacharte, tu peso se va hacia delante, lejos de los pies…
 {at:A(37)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(49)-A(37),1.05,560,1250]],draw:(lt)=>{const b=lerp(0,70,ease(cl((lt-.2)/1.6)));let s=room()+bill(560,FL-14,1.2)+base(WX+8,(lt-.3)/.3)+side(HX,b,0,{armA:-b*.2});
   const cx=comX(HX,b);s+=cog(cx,FL-470,cx<WX+170,(lt-(A(39)-A(37)))/.3);
   s+=lt>A(45)-A(37)?arrow([WX+170,FL-300],[cx+60,FL-300],cl((lt-(A(45)-A(37)))/.4),RED,20):'';
   return s+sticker(780,780,'TU PESO',90,YEL,OUT,-3,(lt-(A(40)-A(37)))/.3)}},
 // …y te vas de bruces.
 {at:A(49)-.08,tr:'flash',cam:[[0,1.0,560,1250],[A(54)-A(49),1.08,600,1300]],draw:(lt)=>{const tip=lerp(0,22,ei(cl(lt/.7)));let s=room()+bill(560,FL-14,1.2)+side(HX,70,tip,{armA:-60,shock:true})+speedLines?'':'';
   s=room()+bill(560,FL-14,1.2)+side(HX,70,tip,{armA:-60,shock:true});
   return s+sticker(720,800,'¡DE BRUCES!',100,RED,'#fff',4,(lt-(A(53)-A(49)))/.3)}},
 // Normalmente echas el culo hacia atrás para compensar…
 {at:A(54)-.08,tr:'iris',cam:[[0,1.0,560,1250],[A(62)-A(54),1.04,560,1250]],draw:(lt)=>{const u=ease(cl((lt-.3)/1.4));const b=lerp(0,80,u),hx=lerp(HX+240,HX+90,u);
   let s=room(false)+bill(700,FL-14,1.2)+base(WX+248,1)+side(hx,b,0,{heel:WX+248,armA:-b*.1,knee:0});
   const cx=comX(hx,b)-80*u;s+=cog(cx,FL-450,true,(lt-.6)/.3);
   s+=lt>A(57)-A(54)?arrow([hx+120,FL-560],[hx-60,FL-470],cl((lt-(A(57)-A(54)))/.4),YEL,20):'';
   return s+sticker(760,780,'CULO ATRÁS = EQUILIBRIO',58,'#3ad66b',OUT,-3,(lt-(A(59)-A(54)))/.3)}},
 // …pero ahí está la pared.
 {at:A(62)-.08,tr:'slide',cam:[[0,1.15,420,1350],[A(67)-A(62),1.2,420,1360]],draw:(lt)=>{const b=lerp(0,50,ease(cl(lt/.6)));let s=room()+bill(560,FL-14,1.2)+side(HX,b,0,{armA:-10,shock:lt>.6});
   s+=`<g opacity="${cl((lt-.5)/.2)}">${burst(WX+10,FL-400,90,'#fff36b',10)}</g>`;
   return s+UST(560,880,'¡LA PARED!',cl((lt-(A(64)-A(62)))/.25),RED,110,-8)}},
 // Sin pared, lo coges sin problema.
 {at:A(67)-.08,tr:'zoom',cam:[[0,1.0,560,1250],[A(73)-A(67),1.04,560,1250]],draw:(lt)=>{const u=ease(cl((lt-.2)/1.2));const b=lerp(0,95,u),hx=lerp(HX+240,HX+60,u);
   const got=lt>1.6;let s=room(false)+(got?'':bill(700,FL-14,1.2))+side(hx,got?lerp(95,10,ease(cl((lt-1.6)/.6))):b,0,{heel:WX+248,armA:-b*.25});
   if(got)s+=bill(760,1300,1.4);
   return s+sticker(760,780,'¡FÁCIL!',110,'#3ad66b',OUT,-3,(lt-(A(71)-A(67)))/.3)}},
 // Apuéstale el billete a tu primo… con alguien delante, por si acaso.
 {at:A(73)-.08,tr:'slide',cam:[[0,1,540,1200],[A(82)-A(73),1.05,540,1200]],draw:(lt)=>{let s=room(false)+person(Object.assign({},ME,{x:300,y:1720,s:1.0,smile:1,talk:true,arms:[20,120],elbows:[0,-40]}))+person(Object.assign({},PRIMO,{x:780,y:1720,s:1.0,smile:.3,look:-.5,shock:lt>1.2?.3:0}));
   s+=bill(560,1330,1.2);
   s+=sticker(540,760,'APUÉSTALE',110,YEL,OUT,3,(lt-.15)/.3);
   return s+sticker(540,1600,'CON ALGUIEN DELANTE',64,WHITE,OUT,-3,(lt-(A(79)-A(73)))/.3)}},
 // bucle
 {at:A(82)-.06,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.05,540,1280]],draw:(lt)=>HOOKSC(lt)},
];
