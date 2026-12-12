// PV82 · Nobuo Fujita: bombardeó los bosques de Oregón (9-9-1942, hidroavión desde el submarino I-25) y en 1962 regaló a Brookings la espada de su familia; árbol en 1992; parte de sus cenizas en el lugar (1998)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['piloto','japonés','bombardeó','Estados','Unidos','espada','submarino','superficie','Oregón','cubierta','avión','Nobuo','Fújita','Fujita','incendiarias','quemar','bosques','único','enemigo','continental','llovido','fuego','apenas','guardas','apagan','pueblo','Brúquins','Brookings','invita','todos','familia','años','regala','Mándaselo','creer','Volvió','veces','árbol','bomba','cenizas','bosque','perdonado'];
const HOOK={end:TW('Mil')-.05,y:150,lines:[['ESTE PILOTO BOMBARDEÓ',WHITE,90],['ESTADOS UNIDOS…',WHITE,104],['¡Y 20 AÑOS DESPUÉS',YEL,104],['LES REGALÓ SU ESPADA!',YEL,98]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('quemar'),.4,8],[TW('todos'),.35,6]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const FUJI=o=>person(Object.assign({skin:'#f0cfa8',hair:'#1a1410',hs:'short',hat:'hood',hatc:'#6a4a2a',coat:'#7a6a3a',cs:'coat',belt:'#4a3a22',shirt:'#e8e0c8',pants:'#5a4e2e',shoes:'#2a1d18'},o));
const FUJIOLD=o=>person(Object.assign({skin:'#efcfa8',hair:'#c8c8c8',hs:'short',glasses:true,coat:'#3a3e4a',cs:'suit',shirt:'#fff',tie:'#8a2a2a',pants:'#2e323c',shoes:'#1a1a1a'},o));
const RANGER=o=>person(Object.assign({skin:'#f2cfae',hair:'#6a4a2a',hs:'short',hat:'fedora',hatc:'#7a6a3a',band:'#3a2a1a',coat:'#5a6a3a',cs:'uniform',shirt:'#c8b888',pants:'#4a4a2a'},o));
const TOWN=(o)=>person(Object.assign({skin:'#f1c4a0',hair:'#6a4a2a',hs:'short',coat:'#4a6fa5',cs:'sweater',pants:'#2c3550'},o));
const SWR=(rot=0,g=1)=>`<g transform="translate(0,120) rotate(${rot})">${sword(380,g)}</g>`;

function forestBG(night,dense=1){let s=`<rect x="-200" y="1330" width="1500" height="1000" fill="${night?'#173424':'#3a7a44'}" ${sw(6)}/>`;for(let row=0;row<3;row++)for(let i=0;i<9;i++){const x=-60+i*150+(row%2)*70+rnd(i+row*9)*40,y=1300+row*120;s+=pine(x,y,.75+row*.18,row===0?'#1c4a34':row===1?'#21573c':'#286a46')}return s}
function sea(y,night){return `<rect x="-200" y="${y+60}" width="1500" height="1400" fill="${night?'#0e2c46':'#1e5a7a'}"/>`+waves(y,22,.012,2.4,night?'#163a58':'#2a6a8a')+waves(y+80,18,.016,3.1,night?'#0e2c46':'#1e5a7a')}
function sub(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-560 0 Q-520 -70 -380 -80 L420 -80 Q580 -70 600 0 Q560 50 -500 40Z" fill="#3a4048" ${sw(10)}/>`;
  g+=`<path d="M-80 -80 L-40 -230 L120 -230 L160 -80Z" fill="#4a5058" ${sw(9)}/><rect x="10" y="-300" width="14" height="80" fill="#2a2e36" ${sw(4)}/>`;
  g+=`<path d="M-460 -80 Q-480 -150 -380 -160 L-220 -160 Q-180 -150 -180 -80Z" fill="#4a5058" ${sw(8)}/><circle cx="-430" cy="-115" r="34" fill="#2a2e36" ${sw(6)}/>`;
  g+=`<rect x="180" y="-100" width="380" height="18" fill="#5a6068" ${sw(5)}/>`;
  g+=`<text x="-60" y="-140" font-family="Anton" font-size="50" fill="#fff" opacity=".85">I-25</text>`;
  if(o.spray)for(let i=0;i<10;i++){const u=((T*1.2+i/10)%1);g+=`<circle cx="${-500+i*110}" cy="${20-u*120}" r="${18*(1-u)+4}" fill="#dfeaf4" opacity="${1-u}"/>`}
  return g+'</g>'}
function seaplane(x,y,s,rot=0,o={}){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  g+=`<path d="M-50 60 L-30 120 M90 60 L110 120 M-50 60 L-70 120 M90 60 L70 120" ${sw(7)} fill="none"/>`;
  g+=`<path d="M-200 130 Q-160 110 -20 115 L30 130 Q-40 150 -200 140Z" fill="#c8c0a0" ${sw(7)}/><path d="M-60 130 Q-20 110 120 115 L170 130 Q100 150 -60 140Z" fill="#c8c0a0" ${sw(7)}/>`;
  g+=`<path d="M-260 0 Q-240 -40 -120 -40 L200 -30 Q260 -20 270 0 Q260 30 200 34 L-120 40 Q-240 40 -260 0Z" fill="#a8a68a" ${sw(9)}/>`;
  g+=`<path d="M-40 -40 Q0 -90 80 -40Z" fill="#bfe6ff" ${sw(7)}/>`;
  g+=`<path d="M-80 -10 L-60 -10 L40 -10 L60 -10 L120 -170 L60 -170Z" fill="#b8b696" ${sw(8)}/><circle cx="80" cy="-110" r="24" fill="#d8282a" ${sw(4)}/>`;
  g+=`<path d="M-250 0 L-330 -70 L-290 -70 L-210 -20Z" fill="#b8b696" ${sw(7)}/>`;
  const pr=(T*40)%(Math.PI*2);g+=`<g transform="translate(275,0)"><ellipse rx="10" ry="${70*Math.abs(Math.cos(pr))+8}" fill="#3a3a3a" opacity=".85"/><circle r="12" fill="#5a5a5a" ${sw(4)}/></g>`;
  if(o.bombs)for(let i=0;i<o.bombs;i++)g+=`<g transform="translate(${-20+i*80},50)"><path d="M-14 0 Q-14 -24 0 -24 Q14 -24 14 0 L14 40 Q0 60 -14 40Z" fill="#4a4a52" ${sw(5)}/></g>`;
  return g+'</g>'}
function bomb(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-22 -40 Q-22 -70 0 -70 Q22 -70 22 -40 L22 40 Q0 70 -22 40Z" fill="#4a4a52" ${sw(6)}/><path d="M-22 -60 L-40 -90 L40 -90 L22 -60" fill="#6a6a72" ${sw(5)}/></g>`}
function tower(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90 0 L-40 -520 M90 0 L40 -520 M-75 -150 L75 -150 M-60 -330 L60 -330 M-75 -150 L60 -330 M75 -150 L-60 -330" fill="none" stroke="#5a3a22" stroke-width="16"/><rect x="-110" y="-660" width="220" height="150" fill="#c8a878" ${sw(8)}/><rect x="-90" y="-640" width="180" height="70" fill="#bfe6ff" ${sw(5)}/><path d="M-140 -660 L0 -740 L140 -660Z" fill="#8a3a26" ${sw(8)}/></g>`}
function house(x,y,s,col){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-160" width="260" height="160" fill="${col}" ${sw(8)}/><path d="M-160 -160 L0 -280 L160 -160Z" fill="#8a3a26" ${sw(8)}/><rect x="-30" y="-90" width="60" height="90" fill="#5a3a22" ${sw(6)}/><rect x="-105" y="-130" width="50" height="45" fill="#bfe6ff" ${sw(5)}/><rect x="55" y="-130" width="50" height="45" fill="#bfe6ff" ${sw(5)}/></g>`}
function sign(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-12" y="-60" width="24" height="200" fill="#5a3a22" ${sw(6)}/><rect x="-220" y="-160" width="440" height="110" rx="12" fill="#2a6a3a" ${sw(8)}/><text x="0" y="-85" text-anchor="middle" font-family="Anton" font-size="62" fill="#fff">${t}</text></g>`}
function sapling(x,y,s,grow){const h=80+grow*260;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60 0 Q0 -30 60 0Z" fill="#6a4a2a" ${sw(6)}/><rect x="-8" y="${-h}" width="16" height="${h}" fill="#6a4a2a" ${sw(5)}/><circle cx="0" cy="${-h}" r="${40+grow*120}" fill="#3a8a4a" ${sw(7)}/><circle cx="${-30-grow*40}" cy="${-h+30}" r="${26+grow*70}" fill="#4a9a5a" ${sw(6)}/><circle cx="${30+grow*40}" cy="${-h+20}" r="${26+grow*70}" fill="#4a9a5a" ${sw(6)}/></g>`}
function shovel(x,y,ang){return `<g transform="translate(${x},${y}) rotate(${ang})"><rect x="-8" y="-220" width="16" height="220" fill="#8a5a34" ${sw(5)}/><path d="M-40 0 L40 0 L30 80 Q0 100 -30 80Z" fill="#a8acb4" ${sw(6)}/></g>`}
function plaque(x,y,s,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)})"><path d="M-130 0 L-110 -150 L110 -150 L130 0Z" fill="#8a8a8a" ${sw(8)}/><rect x="-80" y="-120" width="160" height="80" fill="#c9a23a" ${sw(5)}/><path d="M-60 -95 H60 M-60 -70 H40" stroke="#6a5020" stroke-width="7"/></g>`}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1350],[3,1.04,540,1300],[6.2,1.1,540,1320]],draw:(lt)=>{let s=sky('g_night')+stars(70,900,3)+moon(860,860,60)+mountains(1250,'#26304a',false,4,.6)+forestBG(true);
   s+=seaplane(300+Math.sin(T*.8)*30,1000,.55,-4)+bomb(360,1130+((lt*120)%200),.5,10);
   s+=FUJIOLD({x:700,y:1900,s:.85,smile:.7,arms:[60,90],elbows:[90,40],handR:SWR(-80,1),noBlink:true});return s}},
 {at:TW('Mil')-.08,tr:'iris',cam:[[0,1.0,540,1150],[1.8,1.05,540,1180]],draw:(lt)=>{let s=sky('g_storm')+sea(1350,true)+sub(540,1380,.85,{});
   return s+sticker(540,1700,'SEPTIEMBRE DE 1942',100,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('submarino')-.15,tr:'slide',cam:[[0,1.25,540,1350],[3,1.0,540,1250]],draw:(lt)=>{const up=eo(lt/1.4);let s=sky('g_dawn')+sun(820,1150,80,'#ffe6b0')+mountains(1260,'#4a5a6a',false,7,.4);
   s+=`<path d="M-200 1250 L400 1240 Q700 1230 1300 1260 V1300 H-200Z" fill="#2c5a3a" ${sw(6)}/>`;for(let i=0;i<8;i++)s+=pine(560+i*80,1250,.35,'#1c4a34');
   s+=sea(1300,false)+sub(480,1520-up*120,.95,{spray:lt<2});
   return s+sticker(540,820,'FRENTE A OREGÓN',100,YEL,OUT,-3,(lt-.4)/.3)+sticker(300,1000,'EE. UU.',60,'#fff',OUT,4,(lt-.8)/.3)}},
 {at:TW('cubierta')-.2,tr:'zoom',cam:[[0,1.0,540,1250],[2.4,1.08,600,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(200,1100,70,'#ffe6b0')+sea(1500,false)+sub(440,1560,1,{});
   const u=eo(lt/1.6);s+=seaplane(700,1380-u*0,.6*(.7+.3*u),0)+`<g transform="translate(560,1470)">${FUJI({x:0,y:0,s:.38,arms:[100,100],elbows:[60,60],grit:1,noLegs:true})}</g>`;
   return s+sticker(540,820,'UN AVIÓN EN EL SUBMARINO',78,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('pilota')-.25,tr:'iris',cam:[[0,1.2,540,1250],[2,1.05,540,1300]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff6c8',.15,16,T*.3)+sea(1600,false);
   s+=FUJI({x:540,y:1900,s:.95,grit:1,smile:.3,arms:[30,40],elbows:[20,90]});
   return s+sticker(540,1560,'NOBUO FUJITA',110,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('misión')-.1,tr:'slide',cam:[[0,1.0,540,1250],[2.2,1.08,540,1260]],draw:(lt)=>{let s=sky('g_day')+clouds(500,'#fff',.85,4,24,2)+clouds(900,'#fff',.6,3,40,5);
   s+=seaplane(540+Math.sin(T)*20,1150,1.05,-3,{bombs:2});
   return s+sticker(540,820,'BOMBAS INCENDIARIAS',94,YEL,OUT,-3,(lt-(TW('incendiarias')-TW('misión')+.1))/.3)}},
 {at:TW('quemar')-.15,tr:'flash',cam:[[0,1.15,540,1350],[1.2,1.0,540,1300]],draw:(lt)=>{let s=sky('g_day')+mountains(1150,'#5a7a6a',false,3,.6)+forestBG(false);
   s+=seaplane(260+lt*200,800,.4,6)+bomb(420+lt*80,900+lt*380,.6,20);
   return s+sticker(540,1650,'¡PARA QUEMAR EL BOSQUE!',78,RED,'#fff',-3,(lt-.3)/.3)}},
 {at:TW('único')-.45,tr:'zoom',cam:[[0,1.0,540,1250],[4.2,1.1,540,1280]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1150,'#fff6c8',.18,16,T*.2)+mountains(1300,'#4a5a6a',false,9,.5)+forestBG(false);
   s+=seaplane(540,1200,.8,-2);
   return s+UST(540,820,'EL ÚNICO',(lt-.2)/.3,RED,130,-6)+sticker(540,1660,'EN TODA LA GUERRA',74,YEL,OUT,3,(lt-(TW('guerra')-TW('único')+.45))/.3)}},
 {at:TW('noche')-.3,tr:'iris',cam:[[0,1.0,540,1300],[2,1.06,540,1300]],draw:(lt)=>{let s=sky('g_storm')+mountains(1150,'#2a3444',false,3,.6)+forestBG(true)+rain(120,4);
   return s+sticker(540,820,'HABÍA LLOVIDO',110,'#fff',OUT,-3,(lt-.3)/.3)}},
 {at:TW('fuego')-.15,tr:'slide',cam:[[0,1.3,540,1450],[1.4,1.1,540,1400]],draw:(lt)=>{let s=sky('g_day')+mountains(1150,'#5a7a6a',false,3,.6)+forestBG(false)+`<ellipse cx="540" cy="1640" rx="300" ry="60" fill="#3a5a2a"/>`;
   s+=flames(540,1620,.45+.08*Math.sin(lt*9),2)+smoke(540,1500,5,3,'#8a8a92');
   return s+sticker(540,820,'APENAS PRENDE',110,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('guardas')-.25,tr:'iris',cam:[[0,1.0,540,1350],[2,1.06,580,1380]],draw:(lt)=>{let s=sky('g_day')+tower(160,1650,.8)+forestBG(false);
   const out=cl(lt/1.6);s+=flames(560,1700,.4*(1-out)+.01,2)+smoke(560,1580,4,5,'#a8a8b0');
   s+=RANGER({x:360,y:1900,s:.75,grit:1,arms:[100,100],elbows:[60,60],handR:`<g transform="translate(0,140)">${shovel(0,0,60+Math.sin(lt*8)*20)}</g>`})+RANGER({x:800,y:1900,s:.75,flip:true,grit:1,hat:'cap',hatc:'#5a6a3a',arms:[100,30],elbows:[60,10]});
   return s+sticker(540,820,'LOS GUARDAS LO APAGAN',84,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('veinte',1)-.1,tr:'flash',cam:[[0,1.0,540,1300],[3.6,1.08,540,1320]],draw:(lt)=>{let s=sky('g_day')+clouds(500,'#fff',.8,4,16,3)+mountains(1250,'#7a9a8a',false,5,.5)+`<rect x="-200" y="1500" width="1500" height="800" fill="#8ab06a" ${sw(8)}/>`;
   s+=house(200,1520,.9,'#e8d8b8')+house(560,1500,.8,'#d8e8f0')+house(900,1530,.9,'#f0d8c8')+sign(540,1720,.9,'BROOKINGS');
   return s+calendarPages(820,980,'1962',RED)+sticker(400,1000,'20 AÑOS DESPUÉS',76,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('todos')-.3,tr:'zoom',cam:[[0,1.15,540,1450],[1.4,1.0,540,1400]],draw:(lt)=>{let s=sky('g_day')+`<rect x="-200" y="1400" width="1500" height="800" fill="#8ab06a" ${sw(8)}/>`+house(540,1400,1,'#e8d8b8');
   s+=TOWN({x:180,y:1880,s:.7,angry:true,arms:[150,20],elbows:[20,10]})+TOWN({x:420,y:1900,s:.72,hair:'#c9a050',coat:'#a83a3a',angry:true,arms:[40,40],elbows:[110,110]})+TOWN({x:680,y:1890,s:.7,fem:1,hs:'long',hair:'#5a3a22',coat:'#4a8a6a',cs:'dress',smile:.6})+TOWN({x:900,y:1880,s:.68,hair:'#2a1d14',coat:'#6a5aa0',sad:true});
   s+=paper(260,1440,190,130,-8,[.8,.6],'¡NO!',RED,cl((lt-.4)/.3));
   return s+sticker(540,820,'NO TODOS LE QUIEREN',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('llega')-.6,tr:'iris',cam:[[0,1.0,540,1350],[2.4,1.12,540,1250]],draw:(lt)=>{let s=sky('g_day')+rays(540,1100,'#fff6c8',.15,16,T*.2)+`<rect x="-200" y="1500" width="1500" height="800" fill="#8ab06a" ${sw(8)}/>`+house(860,1500,.8,'#e8d8b8');
   s+=FUJIOLD({x:380+Math.min(lt,1.2)*100,y:1900,s:.9,walk:lt<1.2?T*5:null,smile:.4,sweat:.6,arms:[30,80],elbows:[10,60],handR:SWR(-70,0)});
   return s+sticker(540,820,'LA ESPADA DE SU FAMILIA',84,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('cuatrocientos')-.2,tr:'zoom',cam:[[0,1.25,540,1150],[1.4,1.05,540,1200]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,200,560,.7)+`<g transform="translate(540,1250) rotate(-90) scale(1.6)">${sword(420,1)}</g>`;
   return s+counterBox(540,1600,'400','AÑOS',cl((lt-.2)/.3),YEL)}},
 {at:TW('regala',1)-.45,tr:'flash',cam:[[0,1.1,540,1400],[1.8,1.0,540,1350]],draw:(lt)=>{let s=sky('g_day')+rays(540,1150,'#fff',.2,18,T*.3)+`<rect x="-200" y="1500" width="1500" height="800" fill="#8ab06a" ${sw(8)}/>`;
   s+=FUJIOLD({x:330,y:1900,s:.85,smile:.8,arms:[90,90],elbows:[70,70],look:.6});
   s+=TOWN({x:760,y:1900,s:.85,coat:'#3a4a7a',cs:'suit',tie:'#2a4a8a',shirt:'#fff',smile:1,flip:true,arms:[90,90],elbows:[70,70],look:.6});
   s+=`<g transform="translate(545,1600) rotate(-90) scale(.9)">${sword(380,1)}</g>`;
   return s+UST(540,820,'¡SE LA REGALA!',(lt-.3)/.3,'#2a9a4a',110,-6)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a6ad0',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Volvió',1)-.1,tr:'slide',cam:[[0,1.0,540,1300],[1.4,1.05,540,1300]],draw:(lt)=>{let s=sky('g_day')+clouds(500,'#fff',.8,4,16,7)+`<rect x="-200" y="1500" width="1500" height="800" fill="#8ab06a" ${sw(8)}/>`+sign(800,1720,.8,'BROOKINGS');
   s+=FUJIOLD({x:400,y:1900,s:.85,smile:1,arms:[150,20],elbows:[20,10]});
   return s+sticker(540,820,'1990 · 1992 · 1995',96,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'VOLVIÓ 3 VECES',80,'#fff',OUT,3,(lt-.5)/.3)}},
 {at:TW('plantó')-.15,tr:'iris',cam:[[0,1.05,540,1400],[3,1.12,620,1400]],draw:(lt)=>{let s=sky('g_day')+mountains(1200,'#6a8a7a',false,6,.5)+forestBG(false)+`<rect x="-200" y="1640" width="1500" height="700" fill="#6a8a4a" ${sw(8)}/>`;
   s+=sapling(680,1660,1,0)+FUJIOLD({x:360,y:1900,s:.78,smile:.8,arms:[100,100],elbows:[60,60],handR:`<g transform="translate(0,140)">${shovel(0,0,40)}</g>`});
   return s+sticker(540,820,'UN ÁRBOL',120,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'DONDE CAYÓ SU BOMBA',70,'#fff',OUT,3,(lt-(TW('cayó')-TW('plantó')+.15))/.3)}},
 {at:TW('Hoy')-.1,tr:'iris',cam:[[0,1.0,540,1300],[3,1.08,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1050,110,'#ffe6b0')+rays(540,1050,'#fff6c8',.25,18,T*.15)+mountains(1250,'#5a6a7a',false,8,.5)+forestBG(false)+`<rect x="-200" y="1640" width="1500" height="700" fill="#5a7a3a" ${sw(8)}/>`;
   s+=sapling(540,1680,1.1,1)+plaque(820,1700,.8,cl((lt-.6)/.3));
   for(let i=0;i<14;i++){const u=((T*.15+i/14)%1);s+=`<circle cx="${100+rnd(i)*880}" cy="${1600-u*700}" r="5" fill="#fff6c8" opacity="${(1-u)*.8}"/>`}
   return s+sticker(540,820,'DESCANSA EN ESE BOSQUE',84,YEL,OUT,-3,(lt-(TW('cenizas')-TW('Hoy')+.1))/.3)}},
 {at:TW('habrías')-.45,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,5)+forestBG(true);s+=choice(540,760,'SÍ, PERDONO','NO',(lt-.3)/.3,86);return s}},
];
