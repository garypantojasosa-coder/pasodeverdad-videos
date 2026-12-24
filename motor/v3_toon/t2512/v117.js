// PV117 · Con el costado pegado a la pared no puedes levantar el otro pie.
// Para sostenerte sobre un pie, la vertical de tu centro de gravedad tiene que caer sobre ese pie; sin pared te inclinas hacia ese lado sin darte cuenta;
// la pared está justo donde tendrías que inclinarte, así que el centro de gravedad queda fuera de la base y caes hacia fuera.
// Fuentes: Science Buddies «Balancing Challenges» (paso 6, de lado contra la pared, levantar el pie de fuera); Scientific American «Balancing Challenges» (misma actividad);
// Universidad de Turku, ScienceEd «The wall is in the way» (2023).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['costado','pared…','pie,','cadera','hombro.','levanta','pie.','puedes.','fuerza.','peso','encima','inclinas','poquito','cuenta.','pared','inclinarte.','aire…','caes','fuera.','turrón','cuñado:','pared.'];
const HOOK={end:A(13)-.05,y:110,lines:[['PEGA EL COSTADO A LA PARED',WHITE,90],['Y LEVANTA EL PIE',YEL,128]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(19),.3,10],[A(73),.35,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const ME={skin:'#f1c4a0',hair:'#5a3a1a',hs:'messy',coat:'#e8443a',cs:'sweater',pants:'#2c3550',shoes:'#1a1a1a'};
const CUN=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',glasses:true,must:'#3a2a1a',coat:'#2a8a4a',cs:'sweater',pants:'#2a2a3a'},o));
// persona de frente: pie izquierdo (lado de la pared) fijo; o.lift = grados que se abre la pierna derecha; o.tilt = grados que gira el cuerpo sobre el pie izquierdo (+ = cae a la derecha, − = se inclina a la izquierda)
function stander(x,y,s,o={}){const tilt=o.tilt||0,lift=o.lift||0;const pants=o.pants||ME.pants,sh=o.shoes||ME.shoes;
  let g=`<g transform="translate(${x},${y}) rotate(${tilt} ${-42*s} 0) scale(${s})">`;
  g+=`<g transform="rotate(0 -42 -205)"><path d="M-75 -210 L-68 -18 L-18 -18 L-12 -210Z" fill="${pants}" ${sw(8)}/><path d="M-82 -22 Q-80 -50 -40 -42 L-6 -40 Q12 -38 10 -4 L-84 -4Z" fill="${sh}" ${sw(7)}/></g>`;
  g+=`<g transform="rotate(${-lift} 42 -205)"><path d="M75 -210 L68 -18 L18 -18 L12 -210Z" fill="${pants}" ${sw(8)}/><path d="M82 -22 Q80 -50 40 -42 L6 -40 Q-12 -38 -10 -4 L84 -4Z" fill="${sh}" ${sw(7)}/></g>`;
  g+=person(Object.assign({},ME,o.p||{},{x:0,y:0,s:1,noLegs:true}));
  return g+'</g>'}
// punto del centro de gravedad (en coordenadas del mundo) y su vertical hasta el suelo
function cog(x,y,s,tilt,col=RED){const a=tilt*Math.PI/180,px=-42*s,py=0,cx0=0,cy0=-300*s;const dx=cx0-px,dy=cy0-py;const cx=x+px+dx*Math.cos(a)-dy*Math.sin(a),cy=y+py+dx*Math.sin(a)+dy*Math.cos(a);
  return `<path d="M${cx} ${cy} V${y+10}" stroke="${col}" stroke-width="10" stroke-dasharray="26 18"/><circle cx="${cx}" cy="${cy}" r="34" fill="#fff" ${sw(8)}/><path d="M${cx-34} ${cy} H${cx+34} M${cx} ${cy-34} V${cy+34}" ${sw(6)}/><path d="M${cx} ${cy} L${cx+34} ${cy} A34 34 0 0 0 ${cx} ${cy-34}Z" fill="${col}"/><path d="M${cx} ${cy} L${cx-34} ${cy} A34 34 0 0 0 ${cx} ${cy+34}Z" fill="${col}"/>`}
function footZone(x,y,s,ok){return `<rect x="${x-90*s}" y="${y-8}" width="${90*s}" height="22" rx="10" fill="${ok?'#3ad66b':RED}" opacity=".85"/>`}
function room(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#f3e2c4"/>`;for(let i=0;i<9;i++)s+=`<rect x="${-200+i*180}" y="-200" width="80" height="2320" fill="#ecd6b2"/>`;
  return s+`<rect x="-200" y="1620" width="1480" height="700" fill="#b9824e"/><path d="M-200 1620 H1280" ${sw(12)}/>`+[0,1,2,3,4,5,6,7].map(i=>`<path d="M${-200+i*200} 1620 L${-320+i*200} 2120" stroke="#9a6a3a" stroke-width="8"/>`).join('')}
function wall(x){return `<rect x="-300" y="-200" width="${x+300}" height="2320" fill="#c9d4e0"/><rect x="-300" y="-200" width="${x+300}" height="2320" fill="url(#p_stripes)" opacity=".08"/><path d="M${x} -200 V2120" stroke="${OUT}" stroke-width="16"/><rect x="${x-40}" y="1560" width="40" height="60" fill="#e8eef4" ${sw(8)}/>`}
function turron(x,y,s){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-170" y="-60" width="340" height="120" rx="14" fill="#f4e2b0" ${sw(10)}/>`+[-110,-40,30,100].map((a,i)=>`<ellipse cx="${a}" cy="${(i%2)*20-10}" rx="26" ry="16" fill="#c98a4a" ${sw(5)}/>`).join('')+`<rect x="-170" y="-60" width="340" height="26" fill="#fff" opacity=".6"/></g>`}
const SX=380,SY=1620,SS=1.25; // persona pegada a la pared en x≈SX-150
const HOOKSC=(lt)=>{const w=Math.sin(T*9)*3;const lift=26+8*Math.sin(T*3);return room()+wall(SX-150*SS/1.25)+stander(SX,SY,SS,{lift,tilt:w+lift*.3,p:{noBlink:true,shock:.7,arms:[14,110],elbows:[0,-40],look:.4}})+exclaim(720,900,(lt-.4)/.3,'?')+txt(820,1460,'¡NO SUBE!',90,RED,'Anton',14)};

const SCENES=[
 {at:0,cam:[[0,1.1,520,1250],[A(13)-.2,1.0,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(13)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(21)-A(13),1.06,560,1250]],draw:(lt)=>{const k=cl((lt-(A(15)-A(13)))/.6);const fall=cl((lt-(A(19)-A(13)))/.5);
   let s=room()+wall(SX-150)+stander(SX,SY,SS,{lift:30*k,tilt:6*k+12*fall,p:{shock:.4+.5*fall,arms:[14,60+60*fall],elbows:[0,-20]}});
   return s+sticker(780,1000,'EL OTRO PIE',90,YEL,OUT,4,(lt-(A(16)-A(13)))/.3)+UST(700,1450,'¡NO PUEDES!',fall,RED,120,-8)}},
 {at:A(21)-.1,tr:'flash',cam:[[0,1.05,540,1200],[A(26)-A(21),1.0,540,1200]],draw:(lt)=>{let s=room()+person(Object.assign({},ME,{x:540,y:1620,s:1.25,smile:1,arms:[150,150],elbows:[-90,-90]}));
   s+=sticker(540,1580,'FUERZA',120,YEL,OUT,-3,(lt-.1)/.3);
   return s+(lt>A(24)-A(21)?`<path d="M330 1500 L750 1660 M750 1500 L330 1660" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>`:'')}},
 {at:A(26)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(41)-A(26),1.06,540,1220]],draw:(lt)=>{const lift=lt>A(29)-A(26)?28:0;const t=-7;let s=room()+stander(540,SY,SS,{lift,tilt:t*(lift?1:0),p:{arms:[60,60],smile:.5}});
   s+=cog(540,SY,SS,t*(lift?1:0))+(lift?footZone(540-10,SY,SS,true):'');
   return s+sticker(540,1580,'EL PESO, ENCIMA DEL PIE',84,YEL,OUT,3,(lt-(A(31)-A(26)))/.3)}},
 {at:A(41)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(53)-A(41),1.08,500,1220]],draw:(lt)=>{const k=cl((lt-(A(43)-A(41)))/.8);let s=room()+stander(560,SY,SS,{lift:28*k,tilt:-8*k,p:{arms:[60,70],smile:.8}});
   s+=cog(560,SY,SS,-8*k,'#3ad66b')+arrow([760,980],[600,930],cl((lt-(A(44)-A(41)))/.3),YEL,20);
   return s+sticker(540,1580,'TE INCLINAS',110,YEL,OUT,-3,(lt-(A(44)-A(41)))/.3)+UST(780,1240,'SIN DARTE CUENTA',cl((lt-(A(50)-A(41)))/.3),RED,70,6)}},
 {at:A(53)-.1,tr:'flash',cam:[[0,1.08,460,1220],[A(62)-A(53),1.0,520,1220]],draw:(lt)=>{let s=room()+wall(SX-150)+stander(SX,SY,SS,{lift:0,p:{arms:[14,30],look:-.6}});
   const p=cl((lt-(A(58)-A(53)))/.4);s+=`<g opacity="${p}"><rect x="${SX-460}" y="900" width="300" height="700" fill="${RED}" opacity=".25"/>${arrow([SX+60,1000],[SX-240,1000],1,RED,20)}</g>`;
   return s+sticker(770,1280,'LA PARED ESTÁ AHÍ',64,YEL,OUT,3,(lt-(A(55)-A(53)))/.3)}},
 {at:A(62)-.1,tr:'slide',cam:[[0,1.0,540,1220],[A(76)-A(62),1.06,600,1220]],draw:(lt)=>{const k=cl((lt-.2)/.5);const fall=cl((lt-(A(72)-A(62)))/.6);const t=4*k+60*ei(fall);
   let s=room()+wall(SX-150)+stander(SX,SY,SS,{lift:24*k,tilt:t,p:{shock:.6+.4*fall,arms:[60,120],elbows:[-20,-30]}});
   s+=fall<.2?cog(SX,SY,SS,t)+footZone(SX-10,SY,SS,false):'';
   s+=sticker(540,1580,'PESO EN EL AIRE',100,YEL,OUT,-3,(lt-(A(66)-A(62)))/.3);
   return s+UST(820,1500,'¡PUM!',cl((fall-.6)/.3),RED,140,8)}},
 {at:A(76)-.1,tr:'iris',cam:[[0,1,540,1200],[A(86)-A(76),1.05,540,1200]],draw:(lt)=>{let s=room()+wall(200)+CUN({x:360,y:1620,s:1.0,smile:.7,arms:[14,40],look:.4})+phone(800,1150,.8,lt/.35,'ENVIAR');
   s+=turron(800,1640,.9*back(cl((lt-(A(77)-A(76)))/.3)));
   return s+sticker(540,760,'APUESTA EL TURRÓN',100,YEL,OUT,3,(lt-(A(78)-A(76)))/.3)+UST(360,1080,'CUÑADO',cl((lt-(A(81)-A(76)))/.3),'#2a8a4a',80,-6)}},
 {at:A(86)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.1,520,1250]],draw:(lt)=>HOOKSC(lt+.6)},
];
