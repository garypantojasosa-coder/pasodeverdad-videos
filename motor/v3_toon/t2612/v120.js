// PV120 · No puedes tragar y coger aire a la vez.
// Al tragar, la epiglotis se pliega sobre la entrada de la laringe y el tronco del encéfalo para la respiración (apnea de deglución, ~0,5–1,5 s);
// así la comida no va a las vías respiratorias. Hablar o reír con la boca llena puede hacer que el aire/comida vaya por donde no toca (atragantarse).
// Fuentes: Cleveland Clinic «Epiglottis»; NCBI Bookshelf «Physiology, Swallowing» (NBK541071 / NBK564399); Matsuo y Palmer (2009) «Coordination of mastication,
// swallowing and breathing» (PMC); Biology Insights «Can you breathe and swallow at the same time?».
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['Traga','saliva…','vez,','aire','nariz.','puedes.','Nada.','seguridad.','tragas,','tapita,','epiglotis,','cierra','corta','respiración','segundo.','pulmones.','atragantas','ríes','llena:','toca.','polvorón','cuñado…','traga','respira'];
const HOOK={end:A(11)-.05,y:90,lines:[['TRAGA SALIVA Y RESPIRA',WHITE,92],['A LA VEZ',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(11),.3,10],[A(16),.3,8],[A(67),.35,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const ME={skin:'#f1c4a0',hair:'#5a3a1a',hs:'messy',coat:'#e8443a',cs:'sweater',pants:'#2c3550',shoes:'#1a1a1a'};
const CUN=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',glasses:true,must:'#3a2a1a',coat:'#2a8a4a',cs:'sweater',pants:'#2a2a3a'},o));
function bg(c1='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c1}"/>`}
function room(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#f3e2c4"/>`;for(let i=0;i<9;i++)s+=`<rect x="${-200+i*180}" y="-200" width="80" height="2320" fill="#ecd6b2"/>`;
  return s+`<rect x="-200" y="1620" width="1480" height="700" fill="#b9824e"/><path d="M-200 1620 H1280" ${sw(12)}/>`}
// punto a lo largo de una polilínea (u 0..1)
function along(P,u){let L=[],tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(d);tot+=d}let r=cl(u)*tot;for(let i=0;i<L.length;i++){if(r<=L[i]){const k=r/L[i];return [lerp(P[i][0],P[i+1][0],k),lerp(P[i][1],P[i+1][1],k)]}r-=L[i]}return P[P.length-1]}
const AIR=[[880,660],[640,650],[500,700],[505,1150],[530,1240],[530,1560]];
const FOOD=[[720,820],[580,830],[480,900],[470,1150],[425,1240],[425,1560]];
const WRONG=[[720,820],[580,830],[480,900],[490,1150],[530,1240],[530,1560]];
// corte de la garganta de perfil (mira a la derecha). o.close 0..1 (epiglotis), o.air (flujo de aire), o.bolus 0..1 o -1, o.wrong
function throat(o={}){const cls=o.close||0;let g='';
  g+=`<path d="M240 420 Q250 230 470 215 Q720 210 770 420 L790 560 L880 650 Q890 680 850 690 L800 700 L810 770 Q815 850 740 870 L735 905 Q715 990 640 1000 L640 1700 L300 1700 L300 1010 Q190 900 215 700Z" fill="#f1c4a0" ${sw(12)}/>`;
  g+=`<path d="M300 300 Q470 160 700 260 Q560 230 430 300 Q340 340 300 300Z" fill="#5a3a1a" ${sw(8)}/>`;
  g+=`<circle cx="650" cy="470" r="22" fill="${OUT}"/>`;
  // conductos
  g+=`<path d="M870 655 L640 630 Q520 630 470 700 L440 1150 L395 1240 L395 1700 L455 1700 L455 1250 L475 1210 L500 1200 L500 1700 L560 1700 L560 1230 L560 1180 L545 760 Q560 690 640 690 L850 690" fill="#d86a6a" ${sw(9)}/>`;
  g+=`<path d="M790 790 L600 790 Q540 800 545 840" fill="none" ${sw(9)}/><path d="M600 800 Q680 760 780 800 L780 850 Q680 860 600 840Z" fill="#e8858a" ${sw(7)}/>`;
  for(let y=1280;y<1700;y+=55)g+=`<path d="M502 ${y} H558" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
  // epiglotis: bisagra en (560,1190); abierta = hacia arriba; cerrada = tapa la tráquea (hacia la izquierda)
  const ang=lerp(-100,-185,ease(cls));const ex=560+90*Math.cos(ang*Math.PI/180),ey=1190+90*Math.sin(ang*Math.PI/180);
  g+=`<path d="M560 1190 L${ex} ${ey}" stroke="${OUT}" stroke-width="38" stroke-linecap="round"/><path d="M560 1190 L${ex} ${ey}" stroke="#ffd23f" stroke-width="22" stroke-linecap="round"/>`;
  if(o.air){for(let i=0;i<7;i++){const u=((T*.55+i/7)%1);const [x,y]=along(AIR,u);g+=`<circle cx="${x}" cy="${y}" r="16" fill="#8fd8ff" ${sw(5)}/>`}}
  if(o.bolus!=null&&o.bolus>=0){const [x,y]=along(o.wrong?WRONG:FOOD,o.bolus);g+=`<circle cx="${x}" cy="${y}" r="30" fill="#c98a4a" ${sw(7)}/>`}
  return g}
function label(x,y,s,col,p){return p>0?`<g opacity="${cl(p)}">${txt(x,y,s,64,col,'Anton',14)}</g>`:''}
function stopwatch(x,y,s,p,v){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k})"><rect x="-26" y="-190" width="52" height="40" rx="8" fill="#ddd" ${sw(7)}/><circle cx="0" cy="0" r="150" fill="#fff" ${sw(12)}/><path d="M0 0 L${110*Math.sin(v*6.28)} ${-110*Math.cos(v*6.28)}" ${sw(12)}/><text x="0" y="90" text-anchor="middle" font-family="Anton" font-size="64" fill="${RED}">1 s</text></g>`}
function padlock(x,y,s,p){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k})"><path d="M-70 -20 V-90 Q-70 -170 0 -170 Q70 -170 70 -90 V-20" fill="none" stroke="${OUT}" stroke-width="40"/><path d="M-70 -20 V-90 Q-70 -170 0 -170 Q70 -170 70 -90 V-20" fill="none" stroke="#c0c6d0" stroke-width="22"/><rect x="-110" y="-30" width="220" height="180" rx="24" fill="${YEL}" ${sw(10)}/><circle cx="0" cy="50" r="22" fill="${OUT}"/><rect x="-8" y="50" width="16" height="50" fill="${OUT}"/></g>`}
function polvoron(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-150 -40 L-190 -80 L-150 -20 Z M150 -40 L190 -80 L150 -20Z" fill="#fff" ${sw(6)}/><ellipse cx="0" cy="0" rx="160" ry="90" fill="#f5f0e6" ${sw(9)}/><ellipse cx="0" cy="-10" rx="120" ry="60" fill="#e8c890" ${sw(7)}/>`+[[-50,-20],[30,-30],[10,10],[-20,0],[60,0]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#fff"/>`).join('')+`</g>`}
function airIn(x,y,p,blocked){let s='';for(let i=0;i<3;i++){const u=(T*1.3+i/3)%1;const xx=x+160-u*140;s+=`<path d="M${xx+90} ${y-30+i*30} H${xx}" stroke="#8fd8ff" stroke-width="16" stroke-linecap="round" opacity="${1-u}"/>`}
  return s+(blocked?`<path d="M${x+40} ${y-70} L${x+180} ${y+70} M${x+180} ${y-70} L${x+40} ${y+70}" stroke="${RED}" stroke-width="24" stroke-linecap="round"/>`:'')}
const HOOKSC=(lt)=>{const g=Math.sin(T*7)*.5+.5;let s=room()+person(Object.assign({},ME,{x:540,y:1640,s:1.35,shock:.7,noBlink:true,swell:.2,arms:[14,150],elbows:[0,-120],look:.2}));
  s+=airIn(610,1050,1,lt>.6)+bubble(300,700,'GLUP',(lt-.2)/.3,70,'right');
  return s+exclaim(820,820,(lt-.8)/.3,'?')};

const SCENES=[
 {at:0,cam:[[0,1.12,540,1150],[A(11)-.2,1.0,540,1150]],draw:(lt)=>HOOKSC(lt)},
 {at:A(11)-.08,tr:'zoom',cam:[[0,.8,560,760],[A(17)-A(11),.86,560,800]],draw:(lt)=>{let s=bg()+throat({close:1,bolus:.6});
   s+=label(760,1500,'AIRE',`#8fd8ff`,1)+`<path d="M700 1450 L580 1260" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`;
   s+=UST(540,1560,'¡NO PUEDES!',cl(lt/.25),RED,110,-8)+sticker(780,1250,'OTRA VEZ…',80,YEL,OUT,3,(lt-(A(13)-A(11)))/.3);
   return s+UST(800,1150,'NADA',cl((lt-(A(16)-A(11)))/.25),RED,100,10)}},
 {at:A(17)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(26)-A(17),1.06,540,1100]],draw:(lt)=>{let s=room()+person(Object.assign({},ME,{x:540,y:1640,s:1.35,smile:.6,arms:[30,30]}));
   s+=padlock(540,1030,.7,(lt-(A(21)-A(17)))/.35);
   return s+sticker(540,800,'CIERRE DE SEGURIDAD',84,YEL,OUT,-3,(lt-(A(23)-A(17)))/.3)}},
 {at:A(26)-.08,tr:'slide',cam:[[0,.8,560,760],[A(37)-A(26),.95,540,900]],draw:(lt)=>{const cls=cl((lt-(A(32)-A(26)))/.5);const air=lt<A(32)-A(26);
   let s=bg()+throat({close:cls,air,bolus:cl((lt-.2)/(A(37)-A(26)))});
   s+=label(300,1350,'COMIDA','#ffb36b',(lt-.3)/.3)+label(760,1420,'AIRE','#8fd8ff',(lt-.3)/.3);
   s+=sticker(820,1000,'EPIGLOTIS',80,YEL,OUT,4,(lt-(A(30)-A(26)))/.3)+(lt>A(30)-A(26)?arrow([780,1060],[600,1170],cl((lt-(A(30)-A(26)))/.3),YEL,18):'');
   return s}},
 {at:A(37)-.08,tr:'zoom',cam:[[0,.8,560,760],[A(46)-A(37),.84,560,780]],draw:(lt)=>{let s=bg()+throat({close:1,bolus:cl(.75+lt*.05)});
   s+=`<path d="M880 660 L960 660" stroke="${RED}" stroke-width="22"/>`+airIn(780,660,1,true);
   s+=sticker(540,1630,'RESPIRACIÓN: STOP',80,RED,'#fff',-3,(lt-(A(40)-A(37)))/.3);
   return s+stopwatch(820,1350,.8,(lt-(A(43)-A(37)))/.3,cl((lt-(A(43)-A(37)))/1))}},
 {at:A(46)-.08,tr:'flash',cam:[[0,.8,560,900],[A(56)-A(46),.85,560,1000]],draw:(lt)=>{let s=bg('#3a1a2a')+throat({close:0,bolus:cl((lt-.2)/1.6),wrong:true});
   s+=`<g transform="translate(530,1700)"><ellipse cx="-150" cy="120" rx="120" ry="170" fill="#ff8a9a" ${sw(10)}/><ellipse cx="150" cy="120" rx="120" ry="170" fill="#ff8a9a" ${sw(10)}/></g>`;
   s+=sticker(760,1150,'¡A LOS PULMONES!',72,RED,'#fff',3,(lt-(A(53)-A(46)))/.3);
   return s+(lt>A(53)-A(46)?`<path d="M300 1500 L760 1900 M760 1500 L300 1900" stroke="${RED}" stroke-width="30" stroke-linecap="round"/>`:'')}},
 {at:A(56)-.08,tr:'slide',cam:[[0,1.0,540,1200],[A(74)-A(56),1.08,540,1150]],draw:(lt)=>{const cough=lt>A(67)-A(56);let s=room()+`<rect x="-200" y="1500" width="1480" height="140" fill="#c0392b" ${sw(10)}/>`;
   s+=person(Object.assign({},ME,{x:540,y:1640,s:1.35,smile:cough?0:1,shock:cough?.9:0,swell:.5,eyes:cough?'squint':'closed',arms:cough?[14,150]:[40,40],elbows:cough?[0,-120]:[0,0],sweat:cough}));
   s+=polvoron(250,1460,.6)+polvoron(830,1470,.6);
   if(!cough){s+=txt(240,900,'JA',100,YEL,'Anton',16)+txt(840,960,'JA',110,YEL,'Anton',16)}
   else{for(let i=0;i<8;i++){const u=((lt*1.5+i/8)%1);s+=`<circle cx="${620+u*300}" cy="${980-60*Math.sin(i)+u*60}" r="10" fill="#e8c890" ${sw(3)}/>`}}
   s+=sticker(540,1560,'CON LA BOCA LLENA',84,YEL,OUT,-3,(lt-(A(60)-A(56)))/.3);
   return s+UST(820,1150,'¡COF COF!',cl((lt-(A(67)-A(56)))/.25),RED,100,10)}},
 {at:A(74)-.08,tr:'iris',cam:[[0,1,540,1200],[A(81)-A(74),1.05,540,1200]],draw:(lt)=>{let s=room()+CUN({x:360,y:1640,s:1.05,smile:.7,arms:[14,40],look:.4})+phone(800,1150,.8,lt/.35,'ENVIAR');
   s+=polvoron(800,1600,.8*back(cl((lt-(A(76)-A(74)))/.3)));
   return s+sticker(540,760,'APUESTA EL POLVORÓN',94,YEL,OUT,3,(lt-(A(77)-A(74)))/.3)+UST(360,1060,'CUÑADO',cl((lt-(A(80)-A(74)))/.3),'#2a8a4a',80,-6)}},
 {at:A(81)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.1,540,1150]],draw:(lt)=>HOOKSC(lt+.7)},
];
