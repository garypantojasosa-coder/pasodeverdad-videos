// PV57 · Jack Churchill «Jack el Loco»: a la Segunda Guerra Mundial con espada y arco; 42 prisioneros en Molina (1943)
const CHIP='GUERRA · CASOS INCREÍBLES';
const KEY=['espada','arco','broma','Churchill','Loco','Francia','flechazo','único','gaita','loco','Italia','noche','solo','cabo','oscuras','amanecer','prisioneros','empujar','heridos','Mándaselo','creer','capturan','túnel','atrapan','escapar','irías'];
const HOOK={end:TW('llamaba')-.3,y:190,lines:[['FUE A LA 2ª GUERRA MUNDIAL',WHITE,82],['CON ESPADA',YEL,160],['Y ARCO',YEL,160]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.35,10],[TW('flechazo'),.3,8],[TW('Entra'),.3,10],[TW('capturan'),.3,8]];
// Jack Churchill: bigote, boina verde de comando, uniforme caqui
const JC=o=>person(Object.assign({skin:'#f2c6a2',hair:'#6a4a2a',hs:'short',hat:'beret',hatc:'#2e5a3a',coat:'#8a7a4a',cs:'uniform',epaulet:'#6a5a34',pants:'#6a5e3a',must:'#6a4a2a',shoes:'#2a1d18'},o));
const CAB=o=>person(Object.assign({skin:'#e9b896',hair:'#2a2a2a',hs:'short',hat:'helmet',hatc:'#5a5a3a',coat:'#8a7a4a',cs:'uniform',epaulet:'#6a5a34',pants:'#6a5e3a'},o));
const SOL=o=>person(Object.assign({skin:'#f0c8a8',coat:'#5d6650',cs:'uniform',hat:'helmet',hatc:'#4d5545',pants:'#4d5545',epaulet:'#3d4535'},o));
const SWR=(rot=0,g=1)=>`<g transform="translate(0,120) rotate(${rot})">${sword(400,g)}</g>`;

function battle(skyId='g_dawn'){let s=sky(skyId)+sun(820,760,90,'#ffe0a0')+clouds(500,'#c2507a',.35,5,20,4);
  s+=mountains(1250,'#5a3a5a',false,3,.6,.9)+`<path d="M-200 1350 Q540 1280 1300 1350 L1300 2200 L-200 2200Z" fill="#6a5a3a" ${sw(8)}/>`;
  for(let i=0;i<3;i++)s+=smoke(150+i*380,1350,5,i*4,'#4a3a4a');
  for(let i=0;i<4;i++){const ph=(T*.7+i*.27)%1;if(ph<.25)s+=`<circle cx="${100+rnd(i+Math.floor(T*.7))*880}" cy="${1300+rnd(i+3)*80}" r="${60+ph*400}" fill="#ffb347" opacity="${.7*(1-ph*4)}"/>`}
  return s+`<path d="M-200 1600 Q540 1540 1300 1600 L1300 2200 L-200 2200Z" fill="#4e4228" ${sw(8)}/>`+dust(30,2,'#ffd9a0')}
function village(lit=1){let s=sky('g_night')+stars(120,1000,4)+moon(820,320,70);
  s+=`<path d="M-200 1500 Q200 1000 540 950 Q880 1000 1300 1450 L1300 2200 L-200 2200Z" fill="#2a2440" ${sw(8)}/>`;
  for(let i=0;i<9;i++){const x=160+(i%5)*190+(i>4?90:0),y=i>4?1150:1300,w=150,h=130;s+=`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="${['#c9a27a','#b8906a','#d4b088'][i%3]}" ${sw(7)}/><path d="M${x-w/2-14} ${y-h} L${x} ${y-h-70} L${x+w/2+14} ${y-h}Z" fill="#a0503a" ${sw(7)}/>`+(lit&&rnd(i)>.4?`<rect x="${x-18}" y="${y-90}" width="36" height="44" fill="#ffd98a" opacity="${.7+.3*Math.sin(T*3+i)}"/>`:`<rect x="${x-18}" y="${y-90}" width="36" height="44" fill="#1a1424"/>`)}
  return s}
function landingCraft(x,y,s,ramp=0){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-380 -120 L380 -120 L340 80 L-340 80Z" fill="#6a7466" ${sw(10)}/><path d="M-380 -120 L-380 -260 L-300 -260 L-300 -120" fill="#5a6456" ${sw(8)}/><g transform="translate(380,-120) rotate(${ramp*70})"><rect x="0" y="0" width="40" height="220" fill="#7a8476" ${sw(8)}/></g><path d="M-340 -60 H340" stroke="#4a5446" stroke-width="8"/></g>`}
function italyMap(lt){let s=sky('g_day')+`<rect x="-200" y="-200" width="1500" height="2400" fill="url(#g_sea)" opacity=".85"/>`;
  s+=`<path d="M300 700 L520 640 L620 760 L600 900 L700 1080 L820 1240 L900 1300 L860 1360 L760 1300 L700 1420 L620 1380 L560 1220 L460 1060 L380 900 L320 820Z" fill="#9ac46a" ${sw(9)}/><path d="M640 1460 L760 1440 L800 1500 L660 1520Z" fill="#9ac46a" ${sw(7)}/><path d="M200 640 L760 600 L780 660 L200 700Z" fill="#7aa45a" ${sw(7)}/>`;
  const p=back((lt-.4)/.4);if(p>0)s+=`<g transform="translate(700,1200) scale(${p})"><path d="M0 0 Q-50 -60 -50 -100 A50 50 0 1 1 50 -100 Q50 -60 0 0Z" fill="${RED}" ${sw(7)}/><circle cx="0" cy="-100" r="20" fill="#fff"/></g>`;return s}
function interior(){let s=sky('g_wallw')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#000" opacity=".35"/>`+floor(1550,'g_wood');
  s+=`<rect x="120" y="700" width="220" height="300" fill="#0b0f2e" ${sw(9)}/>`+moon(230,800,30)+`<path d="M230 700 V1000 M120 850 H340" ${sw(8)}/>`;
  s+=`<rect x="640" y="1260" width="300" height="40" fill="#8a5a34" ${sw(7)}/><path d="M670 1300 V1550 M910 1300 V1550" ${sw(10)}/><path d="M760 1260 l10 -40 h40 l10 40Z" fill="#ffd98a" ${sw(5)}/>`;
  return s}
function camp(){let s=sky('g_night')+stars(90,1000,8)+`<rect x="-200" y="1250" width="1500" height="1000" fill="#2e2a38" ${sw(8)}/>`;
  for(let i=0;i<3;i++)s+=`<rect x="${-40+i*400}" y="1050" width="320" height="200" fill="#4a4250" ${sw(8)}/><path d="M${-60+i*400} 1050 L${120+i*400} 960 L${300+i*400} 1050Z" fill="#3a3240" ${sw(7)}/>`;
  s+=`<rect x="900" y="700" width="40" height="560" fill="#5a4a3a" ${sw(6)}/><rect x="860" y="640" width="120" height="80" fill="#5a4a3a" ${sw(6)}/>`;
  return s}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1250],[2.5,1.0,540,1150],[5,1.06,560,1180]],draw:(lt)=>{let s=battle()+speedLines(540,1300,22,'#fff',.22);
   s+=SOL({x:120,y:1880,s:.55,shock:1,tremble:.6,arms:[150,150],elbows:[20,20],noBlink:true})+SOL({x:960,y:1880,s:.55,flip:true,shock:1,tremble:.6,arms:[160,150],elbows:[20,20],noBlink:true});
   s+=`<g transform="translate(330,1330) rotate(-25)">${longbow(0)}</g>`;
   s+=JC({x:540,y:1900+Math.abs(Math.sin(T*8))*-20,s:1.15,shock:.25,grit:1,angry:1,walk:T*8,arms:[30,165],elbows:[20,10],handR:SWR(0,1),noBlink:true});return s}},
 {at:TW('llamaba')-.3,tr:'iris',cam:[[0,1.25,540,1300],[3.2,1.12,540,1250]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,'#bfd0ff',.12,16,T*.2)+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1620);
   s+=JC({x:540,y:1880,s:1.1,smile:.7,arms:[18,25],elbows:[10,30],handR:SWR(-20,1)});
   s+=`<g transform="translate(250,1350) rotate(10)">${longbow(0)}</g>`;
   s+=sticker(540,1470,'JACK CHURCHILL',100,YEL,OUT,-3,(lt-.6)/.3)+sticker(540,1640,'OFICIAL BRITÁNICO',58,'#fff',OUT,2,(lt-1.6)/.3);return s}},
 {at:TW('hombres')-.2,tr:'slide',cam:[[0,1.0,540,1150],[2.4,1.08,540,1200]],draw:(lt)=>{let s=sky('g_dawn')+clouds(500,'#fff',.3,4,20,2)+floor(1550,'g_floor');
   for(let i=0;i<4;i++)s+=CAB({x:120+i*280,y:1860,s:.62,flip:i>1,smile:1,talk:true,arms:[30,i%2?150:40],elbows:[10,i%2?60:20],x2:i});
   s+=sticker(540,840,'«JACK EL LOCO»',120,RED,'#fff',-4,(lt-.5)/.3);return s}},
 {at:TW('Francia'),tr:'flash',cam:[[0,1.0,540,1100],[2.2,1.15,420,1200],[4.4,1.2,380,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.7,5,20,6)+mountains(1250,'#7a9a6a',false,2,.5);
   s+=`<path d="M-200 1350 H1300 V2200 H-200Z" fill="#8ab45a" ${sw(8)}/>`;for(let i=0;i<6;i++)s+=`<path d="M${-100+i*220} 1350 L${100+i*240} 2200" stroke="#6a9440" stroke-width="20"/>`;
   const pull=cl((lt-.6)/1.2);s+=JC({x:400,y:1880,s:.95,grit:1,arms:[90,95],elbows:[0,40],look:1,handL:`<g transform="translate(0,140) rotate(-90)">${longbow(0)}</g>`});
   s+=`<g transform="translate(560,1250)">${longbow(pull)}</g>`;
   s+=sticker(540,820,'FRANCIA · 1940',100,YEL,OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('flechazo')-.25,tr:'zoom',cam:[[0,1.0,540,1150],[1.2,1.0,540,1150]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.7,5,60,6)+speedLines(540,1250,20,'#fff',.35);
   s+=`<path d="M-200 1350 H1300 V2200 H-200Z" fill="#8ab45a" ${sw(8)}/>`;
   const ax=-300+eo(lt/.5)*800;s+=`<g transform="translate(${ax},1200) scale(2.2)"><path d="M-300 0 H0" ${sw(10)}/><path d="M0 0 l-40 -20 v40Z" fill="#c0c8d0" ${sw(5)}/><path d="M-300 0 l30 -24 h40 l-30 24 l30 24 h-40Z" fill="${RED}" ${sw(4)}/></g>`;
   if(lt>.5){const k=eo((lt-.5)/.8);s+=`<g transform="translate(${760+k*200},${1150-k*300+k*k*400}) rotate(${k*540})"><path d="M-90 20 Q-90 -90 0 -95 Q90 -90 90 20Z" fill="#4d5545" ${sw(8)}/><path d="M-110 20 H110" ${sw(12)}/></g>`+exclaim(700,1150,(lt-.5)/.3,'¡ZAS!')}
   s+=SOL({x:850,y:1900,s:1.0,flip:true,shock:1,tremble:.5,hat:'none',hs:'short',hair:'#c9b07a',noBlink:true})+sticker(540,1650,'¡DE UN FLECHAZO!',90,YEL,OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('Dicen'),tr:'iris',cam:[[0,1.0,540,1100],[3,1.08,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1150,'#ffe9a8',.14,18,T*.3)+`<circle cx="540" cy="1250" r="480" fill="url(#g_spot)"/>`;
   s+=`<g transform="translate(540,1300) rotate(${-10+Math.sin(T*2)*4})">${longbow(.6)}</g>`;
   s+=stamp(540,1650,'ÚNICO EN TODA LA GUERRA',(lt-.8)/.3,RED,74,-6);s+=sticker(540,820,'DICEN QUE ES…',90,'#fff',OUT,-3,(lt-.1)/.3);return s}},
 {at:TW('desembarcos'),tr:'slide',cam:[[0,1.0,540,1100],[2,1.12,620,1200],[3.4,1.15,640,1220]],draw:(lt)=>{let s=sky('g_storm')+clouds(300,'#4a5262',.8,6,40,3)+mountains(1150,'#3a4a5a',true,8,.5);
   s+=waves(1250,24,.012,2,'#2a4a7a')+landingCraft(380,1420+Math.sin(T*2)*14,1.0,eo((lt-.3)/.8));
   s+=JC({x:700,y:1500,s:.82,smile:.4,arms:[60,70],elbows:[70,80],handL:`<g transform="translate(40,60) rotate(30)">${bagpipes()}</g>`})+notes(760,900,6,2);
   s+=waves(1560,30,.014,-2.6,'#1d3a6e',1,2)+sticker(540,1720,'¡TOCANDO LA GAITA!',90,YEL,OUT,-3,(lt-1)/.3);return s}},
 {at:TW('Pero'),tr:'flash',cam:[[0,1.0,540,1050],[1.5,1.0,540,1050],[4,1.35,700,1180]],draw:(lt)=>italyMap(lt)+sticker(540,1650,'ITALIA · 1943',110,YEL,OUT,-4,(lt-.5)/.3)},
 {at:TW('mandan'),tr:'iris',cam:[[0,1.0,540,1050],[2.8,1.15,540,1000]],draw:(lt)=>{let s=village(1);
   s+=searchlight(540,940,-60+Math.sin(T*.9)*40,1500,.3)+`<rect x="480" y="880" width="120" height="80" fill="#4d5545" ${sw(7)}/>`;
   s+=sticker(540,1450,'PUESTO ALEMÁN',100,RED,'#fff',-3,(lt-.4)/.3)+sticker(540,1620,'DE NOCHE',70,'#fff',OUT,3,(lt-1.4)/.3);return s}},
 {at:TW('Va'),tr:'slide',cam:[[0,1.15,540,1300],[2.5,1.0,540,1200]],draw:(lt)=>{let s=village(0)+`<rect x="-200" y="-200" width="1500" height="2400" fill="#0b0f2e" opacity=".35"/>`;
   const wx=lt*40;s+=CAB({x:280+wx,y:1880,s:.85,walk:T*5,sweat:1,look:1,noBlink:true})+JC({x:640+wx,y:1880,s:.95,walk:T*5,grit:1,angry:1,arms:[20,150],elbows:[10,20],handR:SWR(0,1)});
   s+=sticker(540,820,'SOLO CON UN CABO',90,'#fff',OUT,-3,(lt-.2)/.3);if(lt>1.4)s+=sticker(540,960,'…Y SU ESPADA',90,YEL,OUT,3,(lt-1.5)/.3);return s}},
 {at:TW('Entra'),tr:'zoom',cam:[[0,1.0,540,1150],[1.3,1.0,540,1150],[2.6,1.12,640,1250]],draw:(lt)=>{let s=interior();
   const door=eo(lt/.3);s+=`<rect x="0" y="1050" width="220" height="500" fill="#ffe9a8" opacity="${.6*door}"/><g transform="translate(0,1050) scale(${1-door*.8},1)"><rect width="220" height="500" fill="#6a4a2a" ${sw(9)}/></g>`;
   s+=JC({x:200+eo(lt/.5)*120,y:1880,s:.9,grit:1,angry:1,arms:[20,160],elbows:[10,10],handR:SWR(0,1)});
   s+=SOL({x:700,y:1880,s:.78,flip:true,hat:'none',hs:'messy',hair:'#c9b07a',shock:1,tremble:.4,arms:[165,165],elbows:[20,20],noBlink:true})+SOL({x:930,y:1880,s:.72,flip:true,shock:1,arms:[160,165],elbows:[20,20],noBlink:true});
   s+=exclaim(820,1100,(lt-.3)/.3,'!');s+=sticker(540,820,'CASA POR CASA',100,YEL,OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('amanecer')-.2,tr:'iris',cam:[[0,1.0,540,1100],[3.6,1.1,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1150,110)+rays(540,1150,'#fff',.15,18,T*.2)+mountains(1300,'#6a3a5a',false,5,.5);
   s+=`<path d="M-200 1450 Q540 1400 1300 1450 L1300 2200 L-200 2200Z" fill="#7a5a3a" ${sw(8)}/>`;
   const n=Math.min(42,Math.floor(eo((lt-.6)/2)*42));
   for(let i=0;i<9;i++){const k=cl((lt-.4-i*.18)/.4);if(k>0)s+=SOL({x:80+i*115,y:1720+(i%2)*40,s:.42,flip:true,sad:1,arms:[160,165],elbows:[20,20],x2:i})}
   s+=JC({x:880,y:1900,s:.75,smile:1,arms:[20,150],elbows:[10,30],handR:SWR(30,0)});
   s+=counterBox(540,1050,n,'PRISIONEROS',(lt-.5)/.3);return s}},
 {at:TW('pone'),tr:'slide',cam:[[0,1.0,540,1150],[2.4,1.1,460,1200]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.6,4,20,3)+mountains(1300,'#8aa07a',false,6,.6)+`<path d="M-200 1500 H1300 V2200 H-200Z" fill="#b09a6a" ${sw(8)}/>`;
   const cx=300+lt*60;s+=`<g transform="translate(${cx},1600)"><rect x="-200" y="-120" width="400" height="120" fill="#8a5a34" ${sw(9)}/><circle cx="-130" cy="20" r="60" fill="#5a3a22" ${sw(8)}/><circle cx="130" cy="20" r="60" fill="#5a3a22" ${sw(8)}/>${lying(0,-150,.38,{skin:'#e9b896',hat:'helmet',hatc:'#5a5a3a',eyes:'closed',x:3},'#d8d0c0')}</g>`;
   s+=SOL({x:cx+300,y:1860,s:.62,walk:T*4,sweat:1,arms:[80,80],elbows:[10,10],flip:true})+SOL({x:cx+440,y:1860,s:.58,walk:T*4+1,sweat:1,arms:[80,80],elbows:[10,10],flip:true});
   s+=JC({x:cx+700,y:1880,s:.7,walk:T*4,smile:.8,arms:[20,150],elbows:[10,60],handR:SWR(60,0)});
   s+=sticker(540,820,'¡A EMPUJAR LOS CARROS!',80,'#fff',OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('Mándaselo'),tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'messy',coat:'#ff9a5a',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,820,'NO SE LO VA A CREER',62,YEL,OUT,4,(lt-.6)/.3);return s}},
 {at:TW('capturan')-1.6,tr:'flash',cam:[[0,1.0,540,1150],[2.6,1.1,540,1250]],draw:(lt)=>{let s=camp()+searchlight(920,680,110+Math.sin(T*.8)*25,1500,.3);
   s+=JC({x:540,y:1880,s:.85,sad:1,angry:1,arms:[40,40],elbows:[60,60],x2:1})+barbed(1500);
   s+=sticker(540,820,'CAPTURADO · 1944',100,RED,'#fff',-3,(lt-.2)/.3);return s}},
 {at:TW('escapa'),tr:'zoom',cam:[[0,1.0,540,1150],[2,1.1,700,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,700,3)+`<rect x="-200" y="900" width="1500" height="1400" fill="#5a3a26" ${sw(8)}/>`+barbed(700);
   for(let i=0;i<30;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${950+rnd(i+5)*1000}" r="${6+rnd(i+2)*14}" fill="#4a2e1e"/>`;
   const tx=-100+eo(lt/2)*900;s+=`<path d="M-200 1350 H${tx+200} Q${tx+260} 1350 ${tx+260} 1290" fill="none" stroke="#2a1a10" stroke-width="200" stroke-linecap="round"/>`;
   s+=`<g transform="translate(${tx},1460) rotate(-90)">${JC({x:0,y:0,s:.42,grit:1,arms:[150,170],elbows:[30,30],walk:T*10,noBlink:true})}</g>`;
   s+=sticker(540,1700,'¡POR UN TÚNEL!',100,YEL,OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('atrapan')-.2,tr:'flash',cam:[[0,1.2,540,1300],[1.6,1.05,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(80,1100,5)+`<path d="M-200 1500 H1300 V2200 H-200Z" fill="#2a2a3a" ${sw(8)}/>`;
   s+=searchlight(150,700,50,1600,.55)+searchlight(950,700,130,1600,.45);
   s+=JC({x:540,y:1880,s:.95,shock:1,sweat:1,arms:[165,165],elbows:[20,20],noBlink:true});s+=sticker(540,820,'¡OTRA VEZ!',140,RED,'#fff',-5,(lt-.2)/.3);return s}},
 {at:TW('vuelve',1),tr:'slide',cam:[[0,1.0,540,1100],[2,1.08,600,1150]],draw:(lt)=>{let s=sky('g_dawn')+sun(820,900,90)+mountains(1250,'#7a5a8a',true,9,.8)+`<path d="M-200 1550 Q540 1480 1300 1550 L1300 2200 L-200 2200Z" fill="#6a8a5a" ${sw(8)}/>`;
   s+=JC({x:300+lt*220,y:1880,s:.9,walk:T*12,smile:1,arms:[60,150],elbows:[60,40],handR:SWR(20,1)})+speedLines(300+lt*220,1500,14,'#fff',.25);
   s+=sticker(540,820,'¡Y SE VUELVE A ESCAPAR!',76,'#3ad66b',OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('irías')-.5,tr:'iris',cam:[[0,1,540,1000],[3,1.06,540,1000]],draw:(lt)=>{let s=sky('g_night')+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+rays(540,1200,'#ffe9a8',.1,16,T*.2)+floor(1620);
   s+=JC({x:540,y:1880,s:1,smile:.9,arms:[150,150],elbows:[20,20],handR:SWR(0,1),handL:`<g transform="translate(0,140) rotate(180)">${longbow(0)}</g>`});
   s+=choice(540,760,'ESPADA','ARCO',(lt-.6)/.3,90);return s}},
];
