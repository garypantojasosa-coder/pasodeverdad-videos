// PV80 · Fuga de Alcatraz (11-6-1962): Frank Morris y los hermanos John y Clarence Anglin; taladro con motor de aspiradora, cabezas falsas, balsa de más de 50 chubasqueros; nunca encontrados, caso abierto (US Marshals)
const CHIP='PASÓ DE VERDAD · FUGAS';
const KEY=['escaparon','cárcel','segura','cabezas','falsas','Alcatraz','helada','corrientes','nadie','escapar','Frank','Mórris','Morris','Ánglin','Anglin','plan','taladro','aspiradora','rejilla','cartón','yeso','pelo','verdad','chubasqueros','balsa','junio','camas','cama','guardias','nada','tejado','agua','oscuridad','Mándaselo','creer','cabeza','suelo','Nunca','encontraron','abierto','tierra'];
const HOOK={end:TW('Mil')-.05,y:150,lines:[['SE ESCAPARON DE',WHITE,96],['LA CÁRCEL MÁS SEGURA…',WHITE,86],['¡Y DEJARON EN LA CAMA',YEL,84],['CABEZAS FALSAS!',YEL,124]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('rueda'),.5,12],[TW('Nunca'),.35,6]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const PRIS=o=>person(Object.assign({skin:'#f2cfae',hair:'#3a2a1a',hs:'short',coat:'#9db4cf',cs:'sweater',shirt:'#c8d6e6',pants:'#4a5a76',shoes:'#2a2a2a'},o));
const MORRIS=o=>PRIS(Object.assign({hair:'#2a1d14',hs:'short'},o));
const JOHN=o=>PRIS(Object.assign({hair:'#c9a050',hs:'messy',skin:'#f3d4b4'},o));
const CLAR=o=>PRIS(Object.assign({hair:'#a8803a',hs:'short',skin:'#efcca8'},o));
const GUARD=o=>person(Object.assign({skin:'#f0c8a8',hair:'#4a3a2a',hs:'short',hat:'cap',hatc:'#1e2a44',coat:'#26324e',cs:'uniform',shirt:'#b8c4d8',pants:'#1e2a44',epaulet:'#c9a23a',belt:'#111'},o));
const flash=(ang=0)=>`<g transform="rotate(${ang})"><rect x="-16" y="0" width="32" height="90" rx="8" fill="#3a3a44" ${sw(6)}/><rect x="-22" y="80" width="44" height="26" rx="6" fill="#c8ccd4" ${sw(6)}/></g>`;

// celda: pared de hormigón, litera, lavabo y rejilla de ventilación
function cell(o={}){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="${o.night?'#3a4250':'#8a929e'}"/>`;
  for(let r=0;r<14;r++)for(let c=0;c<6;c++)s+=`<rect x="${-60+c*220+(r%2)*110}" y="${r*140}" width="210" height="130" fill="none" stroke="${o.night?'#2e3440':'#7a828e'}" stroke-width="5"/>`;
  s+=`<rect x="-200" y="1640" width="1500" height="600" fill="${o.night?'#262a32':'#5a606a'}" ${sw(8)}/>`;
  if(o.light)s+=`<circle cx="${o.light[0]}" cy="${o.light[1]}" r="420" fill="#ffe8a8" opacity=".22" filter="url(#glow2)"/>`;
  return s}
function vent(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-100" width="260" height="200" fill="${o.open?'#0c0c12':'#6a707a'}" ${sw(9)}/>`;
  if(!o.open)for(let i=0;i<7;i++)g+=`<rect x="-112" y="${-84+i*25}" width="224" height="12" rx="4" fill="#3a3e46"/>`;
  if(o.holes)for(let i=0;i<o.holes;i++){const a=i/22*Math.PI*2;const hx=Math.cos(a)*140,hy=Math.sin(a)*112;g+=`<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="7" fill="#0c0c12"/>`}
  if(o.card)g+=`<rect x="-150" y="-120" width="300" height="240" fill="#c8a878" ${sw(8)} opacity="${o.card}"/><path d="M-110 -60 H90 M-110 0 H110 M-110 60 H60" stroke="#a8885a" stroke-width="10" opacity="${o.card}"/>`;
  return g+'</g>'}
function sink(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-130 -40 H130 L100 60 H-100Z" fill="#e8ecf0" ${sw(8)}/><rect x="-14" y="-110" width="28" height="70" fill="#c8ccd4" ${sw(6)}/><path d="M-14 -110 H50 V-90" fill="none" ${sw(8)}/></g>`}
function bunk(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-380" y="-40" width="760" height="70" fill="#7a6a5a" ${sw(9)}/><rect x="-380" y="30" width="24" height="200" fill="#4a4a52" ${sw(6)}/><rect x="356" y="30" width="24" height="200" fill="#4a4a52" ${sw(6)}/>`;
  g+=`<ellipse cx="-260" cy="-60" rx="120" ry="44" fill="#fff" ${sw(8)}/>`;
  if(o.head!==false)g+=dummyHead(-250,-120,.42,o.headRot||-80,{eyes:'closed',hair:o.hair||'#2a1d14'});
  g+=`<path d="M-170 -80 Q60 ${o.flat?-90:-150} 360 -70 L370 -30 L-180 -30Z" fill="#6a7a9a" ${sw(9)}/><path d="M-160 -86 Q60 ${o.flat?-96:-156} 350 -76" fill="none" stroke="#8a9aba" stroke-width="10"/>`;
  return g+'</g>'}
function dummyHead(x,y,s,rot,o={}){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s}) translate(0,560)">${head(Object.assign({skin:'#e8c4a0',hs:'short',noBlink:true},o))}</g>`}
function bars(x0,x1,y0,y1,step=110,col='#3a3e46'){let s='';for(let x=x0;x<=x1;x+=step)s+=`<rect x="${x-12}" y="${y0}" width="24" height="${y1-y0}" fill="${col}" ${sw(6)}/>`;return s+`<rect x="${x0-30}" y="${y0}" width="${x1-x0+60}" height="34" fill="${col}" ${sw(6)}/><rect x="${x0-30}" y="${(y0+y1)/2}" width="${x1-x0+60}" height="26" fill="${col}" ${sw(6)}/>`}
function island(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-560 0 Q-520 -140 -380 -190 L-200 -230 Q0 -300 220 -240 L420 -170 Q560 -100 580 0Z" fill="#6a5a4a" ${sw(10)}/><path d="M-380 -190 Q-300 -160 -200 -180 M120 -250 Q200 -220 300 -210" fill="none" stroke="#8a7a62" stroke-width="10"/>`;
  g+=`<rect x="-300" y="-430" width="560" height="210" fill="#e8e2d2" ${sw(9)}/><path d="M-320 -430 H280 V-470 H-320Z" fill="#c8c0ae" ${sw(8)}/>`;
  for(let r=0;r<3;r++)for(let c=0;c<9;c++)g+=`<rect x="${-276+c*60}" y="${-410+r*62}" width="30" height="40" fill="${o.night?(rnd(r*9+c+3)>.6?'#ffd98a':'#1a1a28'):'#3a4a5a'}" ${sw(4)}/>`;
  g+=`<rect x="320" y="-560" width="56" height="330" fill="#f1ece0" ${sw(8)}/><rect x="306" y="-610" width="84" height="60" fill="#ffd98a" ${sw(7)}/><path d="M300 -610 L348 -660 L396 -610Z" fill="#b8452e" ${sw(7)}/>`;
  if(o.night)g+=`<g transform="translate(348,-580) rotate(${180+Math.sin(T*.8)*40})"><path d="M0 -14 L900 -140 L900 140 L0 14Z" fill="#fff6c8" opacity=".22"/></g>`;
  return g+'</g>'}
function fog(y,op=.5,seed=1){let s='';for(let i=0;i<6;i++){const x=((i*260+T*30+rnd(i+seed)*200)%1600)-300;s+=`<ellipse cx="${x}" cy="${y+rnd(i+seed+3)*120}" rx="${260+rnd(i)*120}" ry="60" fill="#dfe6ee" opacity="${op}"/>`}return s}
function drill(x,y,s,lt,on=true){const v=on?Math.sin(lt*70)*3:0;let g=`<g transform="translate(${x+v},${y}) scale(${s})">`;
  g+=`<rect x="-120" y="-70" width="160" height="140" rx="30" fill="#b8473a" ${sw(8)}/>${[0,1,2,3].map(i=>`<rect x="${-100+i*34}" y="-50" width="14" height="100" rx="6" fill="#7a2a22"/>`).join('')}`;
  g+=`<rect x="40" y="-24" width="70" height="48" fill="#8a8e96" ${sw(6)}/><rect x="110" y="-8" width="90" height="16" fill="#c8ccd4" ${sw(4)}/><rect x="-60" y="60" width="50" height="110" rx="14" fill="#3a3a44" ${sw(6)}/>`;
  g+=`<path d="M-120 0 Q-200 30 -230 120" fill="none" stroke="#222" stroke-width="10"/>`;
  if(on)for(let i=0;i<6;i++){const u=((lt*3+i/6)%1);g+=`<circle cx="${210+u*60}" cy="${(rnd(i)-.5)*80*u}" r="${6*(1-u)+2}" fill="#d8d0c0" opacity="${1-u}"/>`}
  return g+'</g>'}
function bust(x,y,s,stage,lt){// stage 0 = yeso, 1 = pintura, 2 = pelo
  let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="120" width="320" height="60" fill="#7a5a3a" ${sw(8)}/>`;
  g+=`<g transform="translate(0,560) scale(1)">${head({skin:stage>=1?'#e8c4a0':'#ece8e0',hs:stage>=2?'short':'bald',hair:'#5a3a22',eyes:'closed',noBlink:true})}</g>`;
  return g+'</g>'}
function bucketP(x,y,s,col){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90 -70 L90 -70 L74 70 L-74 70Z" fill="#c8ccd4" ${sw(8)}/><ellipse cx="0" cy="-70" rx="90" ry="22" fill="${col}" ${sw(6)}/></g>`}
function brush(x,y,ang){return `<g transform="translate(${x},${y}) rotate(${ang})"><rect x="-10" y="-150" width="20" height="130" rx="8" fill="#8a5a34" ${sw(5)}/><rect x="-22" y="-30" width="44" height="30" fill="#c8ccd4" ${sw(5)}/><path d="M-22 0 L-18 50 L18 50 L22 0Z" fill="#e8c4a0" ${sw(5)}/></g>`}
function raincoat(x,y,s,col,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-90 -110 L90 -110 L130 120 L-130 120Z" fill="${col}" ${sw(7)}/><path d="M-90 -110 L-150 30 L-120 50 L-80 -40 M90 -110 L150 30 L120 50 L80 -40" fill="${col}" ${sw(7)}/><path d="M0 -110 V120" ${sw(5)}/><path d="M-40 -110 Q0 -80 40 -110" fill="none" ${sw(6)}/></g>`}
function raft(x,y,s,rot=0,crew=0,lt=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  if(crew)for(let i=0;i<crew;i++)g+=`<g transform="translate(${-180+i*180},-40)">${PRIS({s:.42,smile:0,sweat:1,arms:[100,30],elbows:[40,20],noLegs:true})}</g>`;
  g+=`<path d="M-360 -40 Q-420 0 -360 50 L360 50 Q420 0 360 -40Z" fill="#2a2a30" ${sw(10)}/>`;
  for(let i=0;i<6;i++)g+=`<path d="M${-300+i*120} -40 L${-280+i*120} 50" stroke="#4a4a52" stroke-width="8"/>`;
  g+=`<path d="M-360 -40 Q0 -70 360 -40" fill="none" stroke="#5a5a62" stroke-width="10"/>`;
  if(crew)g+=`<g transform="translate(240,-40) rotate(${30+Math.sin(lt*4)*20})"><rect x="-8" y="-20" width="16" height="200" fill="#8a5a34" ${sw(5)}/><rect x="-26" y="160" width="52" height="70" rx="10" fill="#8a5a34" ${sw(5)}/></g>`;
  return g+'</g>'}
function roofTop(){return `<path d="M-200 1500 L1300 1500 V2400 H-200Z" fill="#2a2e36" ${sw(8)}/><rect x="720" y="1300" width="180" height="200" fill="#3a3e46" ${sw(8)}/><rect x="760" y="1260" width="100" height="50" fill="#4a4e56" ${sw(6)}/>`}
function poster(x,y,s,p,hair,name){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k}) rotate(${(rnd(x)-.5)*8})"><rect x="-150" y="-210" width="300" height="420" fill="#f4ead2" ${sw(8)}/><text x="0" y="-150" text-anchor="middle" font-family="Anton" font-size="56" fill="${RED}">BUSCADO</text><g transform="translate(0,-10) scale(.42) translate(0,560)">${head({skin:'#efcca8',hair,hs:'short',angry:false,noBlink:true})}</g><text x="0" y="170" text-anchor="middle" font-family="Anton" font-size="40" fill="${OUT}">${name}</text></g>`}
function folder(x,y,s,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)}) rotate(-4)"><path d="M-260 -180 H-60 L-30 -150 H260 V200 H-260Z" fill="#d8b46a" ${sw(9)}/><rect x="-220" y="-110" width="440" height="280" fill="#fffdf2" ${sw(6)}/><text x="0" y="-40" text-anchor="middle" font-family="Anton" font-size="58" fill="${OUT}">ALCATRAZ</text><text x="0" y="30" text-anchor="middle" font-family="Anton" font-size="44" fill="#6a5a4a">FUGA · 1962</text></g>`}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1300],[2.6,1.05,540,1250],[5,1.1,540,1280]],draw:(lt)=>{let s=cell({night:1,light:[300,900]});
   s+=vent(820,1520,1,{open:true})+bunk(430,1560,1,{head:true,hair:'#2a1d14'});
   s+=`<g transform="translate(820,1560)">`+MORRIS({x:0,y:0,s:.55,shock:.6,sweat:1,noBlink:true,look:-.8,arms:[150,40],elbows:[30,20],noLegs:true})+`</g>`;
   s+=flashBeam(-120,900,22+Math.sin(T*1.5)*5,900,.35);return s}},
 {at:TW('Mil')-.08,tr:'iris',cam:[[0,1.0,540,1150],[2,1.05,540,1180]],draw:(lt)=>{let s=sky('g_storm')+island(540,1500,1.1)+waves(1480,22,.012,2.4,'#2a5a7a')+waves(1560,18,.016,3.1,'#1e4a68')+fog(1380,.45,2);
   return s+sticker(540,1720,'JUNIO DE 1962',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Alcatraz')-.1,tr:'slide',cam:[[0,1.25,700,1250],[3.4,1.0,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(60,700,3)+moon(180,420,60)+city(1300,'#1a2238',4,true,.6)+island(540,1560,1,{night:1})+waves(1540,24,.012,2.4,'#163a58')+waves(1620,20,.016,3.1,'#0e2c46')+fog(1500,.35,5);
   return s+sticker(540,820,'ALCATRAZ',140,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,1000,'AGUA HELADA Y CORRIENTES',62,'#fff',OUT,3,(lt-(TW('helada')-TW('Alcatraz')+.1))/.3)}},
 {at:TW('Oficialmente')-.1,tr:'zoom',cam:[[0,1.1,540,1400],[2.6,1.0,540,1350]],draw:(lt)=>{let s=cell({light:[540,800]})+bars(60,1020,700,1640,120);
   s+=GUARD({x:540,y:1880,s:.85,angry:true,arms:[60,60],elbows:[80,80]});
   return s+UST(540,820,'0 FUGAS CON ÉXITO',(lt-.3)/.3,RED,96,-6)}},
 {at:TW('Frank')-.1,tr:'iris',cam:[[0,1.0,540,1350],[2.6,1.08,540,1380]],draw:(lt)=>{let s=cell({light:[540,700]})+floor(1640);
   s+=JOHN({x:230,y:1880,s:.7,smile:.6,look:.4})+MORRIS({x:540,y:1900,s:.8,grit:1,smile:.4,arms:[60,30],elbows:[90,20]})+CLAR({x:850,y:1880,s:.7,smile:.6,look:-.4});
   return s+sticker(540,820,'FRANK MORRIS',100,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,980,'Y LOS HERMANOS ANGLIN',66,'#fff',OUT,3,(lt-(TW('hermanos')-TW('Frank')+.1))/.3)}},
 {at:TW('taladro')-.25,tr:'zoom',cam:[[0,1.3,540,1250],[2.2,1.05,540,1250]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,520,.6)+floor(1560,'g_wood');
   const asp=TW('aspiradora')-TW('taladro')+.25;s+=`<g transform="translate(300,1400)"><rect x="-130" y="-90" width="260" height="180" rx="60" fill="#c8ccd4" ${sw(8)}/><circle cx="-80" cy="90" r="30" fill="#3a3a44" ${sw(6)}/><circle cx="80" cy="90" r="30" fill="#3a3a44" ${sw(6)}/><path d="M130 -20 Q260 -80 300 40" fill="none" stroke="#3a3a44" stroke-width="22"/></g>`;
   s+=drill(720,1330,1.3,lt,lt>asp);
   return s+sticker(540,820,'UN TALADRO CASERO',96,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'CON EL MOTOR DE UNA ASPIRADORA',54,'#fff',OUT,3,(lt-asp)/.3)}},
 {at:TW('agujerean')-.1,tr:'slide',cam:[[0,1.25,700,1450],[2.4,1.05,620,1400]],draw:(lt)=>{let s=cell({light:[700,1000]})+sink(700,1240,1)+vent(700,1480,1.1,{holes:Math.floor(cl(lt/2)*22)});
   s+=`<g transform="translate(330,1900)">${MORRIS({x:0,y:0,s:.75,grit:1,sweat:1,arms:[90,80],elbows:[60,40],look:.8})}</g>`+drill(560,1500,.6,lt,true);
   return s+sticker(540,820,'LA REJILLA DE VENTILACIÓN',72,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('tapan')-.15,tr:'flash',cam:[[0,1.05,700,1450],[1.8,1.2,700,1480]],draw:(lt)=>{let s=cell({light:[700,1000]})+sink(700,1240,1)+vent(700,1480,1.1,{holes:22,card:cl(lt/.6)});
   return s+sticker(540,820,'¡TAPADO CON CARTÓN!',96,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('Fabrican')-.15,tr:'iris',cam:[[0,1.0,540,1350],[2.6,1.1,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,200,560,.7)+floor(1560,'g_wood')+`<rect x="80" y="1380" width="920" height="40" fill="#8a5a34" ${sw(8)}/>`;
   const pz=TW('pintura')-TW('Fabrican')+.15;const st=lt<pz?0:1;
   s+=bust(540,1240,.62,st,lt)+bucketP(220,1300,.9,'#ece8e0')+bucketP(860,1300,.9,'#e8c4a0');
   if(lt>pz)s+=brush(660+Math.sin(lt*8)*30,1060,30);
   return s+sticker(540,820,'YESO',110,'#fff',OUT,-3,(lt-.4)/.3)+sticker(540,980,'Y PINTURA',90,YEL,OUT,3,(lt-pz)/.3)}},
 {at:TW('pelo')-.25,tr:'zoom',cam:[[0,1.3,540,1150],[1.4,1.1,540,1200]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,200,560,.7)+floor(1560,'g_wood')+`<rect x="80" y="1380" width="920" height="40" fill="#8a5a34" ${sw(8)}/>`;
   s+=bust(540,1240,.62,lt>.3?2:1,lt);
   return s+UST(540,820,'¡PELO DE VERDAD!',(lt-.3)/.3,RED,100,-6)}},
 {at:TW('chubasqueros')-.75,tr:'slide',cam:[[0,1.0,540,1300],[2.2,1.06,540,1320]],draw:(lt)=>{let s=sky('g_wall')+floor(1600,'g_wood');
   const cols=['#e8b830','#2a2a30','#4a5a3a','#2a3a5a','#e8b830','#3a3a3a'];for(let i=0;i<6;i++)s+=raincoat(150+i*156,1250+(i%2)*70,.8,cols[i],(i-2.5)*4);
   s+=counterBox(540,1520,Math.min(50,Math.floor(lt*28))+'+','CHUBASQUEROS',1,YEL);
   return s}},
 {at:TW('cosen')-.15,tr:'iris',cam:[[0,1.1,540,1450],[1.6,1.0,540,1400]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,200,560,.6)+floor(1600,'g_wood')+raft(540,1560,1.05,0,0,lt);
   s+=`<g transform="translate(${360+Math.sin(lt*9)*40},1500) rotate(30)"><rect x="-4" y="-70" width="8" height="140" fill="#d8dce4" ${sw(3)}/></g>`;
   s+=JOHN({x:180,y:1880,s:.62,grit:1,arms:[90,90],elbows:[70,70],look:.6})+CLAR({x:900,y:1880,s:.62,smile:.6,flip:true,arms:[90,30],elbows:[60,20]});
   return s+sticker(540,820,'¡UNA BALSA!',120,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('noche')-.15,tr:'iris',cam:[[0,1.0,540,1150],[1.6,1.05,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(80,900,6)+moon(800,520,80)+island(540,1600,.9,{night:1})+waves(1580,20,.012,2.4,'#163a58')+fog(1520,.3,7);
   return s+calendarPages(540,1050,'11',RED)+sticker(540,1350,'11 DE JUNIO · NOCHE',72,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('dejan')-.1,tr:'slide',cam:[[0,1.25,420,1450],[1.6,1.05,500,1450]],draw:(lt)=>{let s=cell({night:1,light:[300,1000]})+vent(830,1500,1,{open:true})+bunk(420,1560,1,{head:true,hair:'#2a1d14'});
   s+=`<g transform="translate(${830+Math.min(lt,1.2)*60},${1560+eo((lt-.4)/.8)*250})">`+MORRIS({x:0,y:0,s:.5,sweat:1,smile:.6,look:-.8,arms:[150,150],elbows:[20,20],noLegs:true})+`</g>`;
   return s+sticker(540,820,'LA CABEZA, EN LA CAMA',80,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('guardias')-.15,tr:'zoom',cam:[[0,1.0,540,1350],[2,1.1,420,1450]],draw:(lt)=>{let s=cell({night:1})+bunk(420,1560,1,{head:true,hair:'#2a1d14'})+bars(60,1020,780,1640,120,'#2a2e36');
   const gx=1100-lt*260;s+=flashBeam(gx-40,1250,165,800,.45)+GUARD({x:gx,y:1880,s:.8,flip:true,eyes:'squint',arms:[100,20],elbows:[40,10],handR:`<g transform="translate(0,150)">${flash(-80)}</g>`});
   return s}},
 {at:TW('notan')-.2,tr:'flash',cam:[[0,1.2,540,1300],[1.2,1.05,540,1300]],draw:(lt)=>{let s=cell({night:1})+bars(60,1020,780,1640,120,'#2a2e36');
   s+=`<g transform="translate(300,1500) scale(.95)">${head({skin:'#f0c8a8',hat:'cap',hatc:'#1e2a44',eyes:'squint',smile:.4})}</g>`;
   s+=`<g transform="translate(780,1460)">${dummyHead(0,0,.8,-12,{eyes:'closed',hair:'#2a1d14'})}</g>`;
   return s+UST(540,820,'¡NO NOTAN NADA!',(lt-.2)/.3,'#2a9a4a',100,-6)}},
 {at:TW('Suben')-.15,tr:'slide',cam:[[0,1.0,540,1300],[1.6,1.08,600,1300]],draw:(lt)=>{let s=sky('g_night')+stars(80,1100,9)+moon(200,500,60)+city(1350,'#1a2238',2,true,.5)+roofTop();
   const u=lt;s+=MORRIS({x:300+u*120,y:1560,s:.6,walk:T*7,sweat:1})+JOHN({x:150+u*120,y:1560,s:.58,walk:T*7+1,sweat:1})+CLAR({x:20+u*120,y:1560,s:.58,walk:T*7+2,sweat:1});
   s+=`<g transform="translate(1000,1300) rotate(${200+Math.sin(T)*20})"><path d="M0 -14 L1100 -150 L1100 150 L0 14Z" fill="#fff6c8" opacity=".25"/></g>`;
   return s+sticker(540,820,'AL TEJADO',120,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('bajan')-.15,tr:'iris',cam:[[0,1.1,540,1350],[1.2,1.0,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(60,900,4)+moon(860,500,60)+`<path d="M-200 1200 Q200 1100 500 1250 L700 1500 H-200Z" fill="#4a3e34" ${sw(9)}/>`+waves(1450,22,.012,2.4,'#163a58')+waves(1540,18,.016,3.1,'#0e2c46');
   s+=raft(560+lt*60,1480,.9,Math.sin(lt*3)*3,3,lt);
   return s+sticker(540,820,'AL AGUA',120,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('desaparecen')-.15,tr:'zoom',cam:[[0,1.0,540,1250],[2.2,1.15,700,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,900,4)+city(1300,'#1a2238',4,true,.5)+waves(1350,20,.012,2.4,'#163a58')+waves(1460,16,.016,3.1,'#0e2c46');
   s+=raft(760+lt*40,1380,.5*(1-lt*.15),Math.sin(lt*3)*3,3,lt)+fog(1330,cl(lt/1.5)*.8,3)+fog(1400,cl(lt/1.5)*.7,8);
   return s+sticker(540,820,'Y DESAPARECEN',110,'#fff',OUT,-3,(lt-.3)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a6ad0',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('mañana')-.5,tr:'slide',cam:[[0,1.0,540,1400],[2.4,1.12,460,1450]],draw:(lt)=>{let s=cell({light:[540,700]})+bunk(420,1560,1,{head:true,hair:'#2a1d14'});
   s+=GUARD({x:780,y:1880,s:.85,flip:true,eyes:'squint',arms:[20,110],elbows:[10,30],look:.6});
   return s+sticker(540,820,'A LA MAÑANA SIGUIENTE',84,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('rueda')-.15,tr:'flash',cam:[[0,1.1,500,1450],[1.2,1.0,540,1400]],draw:(lt)=>{let s=cell({light:[540,700]})+bunk(420,1560,1,{head:false,flat:true});
   const u=eo(lt/.7);const hx=lerp(170,380,u),hy=lerp(1440,1610+Math.abs(Math.sin(lt*9))*-40*Math.exp(-lt*3),u);
   s+=dummyHead(hx,hy,.42,lerp(-80,260,u),{eyes:'closed',hair:'#2a1d14'});
   s+=GUARD({x:800,y:1880,s:.85,flip:true,shock:1,sweat:1,noBlink:true,arms:[150,150],elbows:[20,20]});
   return s+UST(540,820,'¡ERA DE YESO!',(lt-.2)/.3,RED,110,-6)}},
 {at:TW('Nunca')-.1,tr:'iris',cam:[[0,1.0,540,1250],[1.4,1.05,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+`<rect x="-200" y="900" width="1500" height="900" fill="#8a6a4a" ${sw(8)}/>`;
   s+=poster(230,1300,.9,(lt-.1)/.3,'#2a1d14','F. MORRIS')+poster(540,1260,.9,(lt-.3)/.3,'#c9a050','J. ANGLIN')+poster(850,1300,.9,(lt-.5)/.3,'#a8803a','C. ANGLIN');
   return s+UST(540,820,'NUNCA LOS ENCONTRARON',(lt-.6)/.3,RED,80,-5)}},
 {at:TW('caso')-.3,tr:'slide',cam:[[0,1.0,540,1300],[2.6,1.08,540,1300]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,540,.6)+floor(1600,'g_wood')+`<rect x="80" y="1460" width="920" height="40" fill="#5a3a22" ${sw(8)}/>`;
   s+=folder(420,1330,.85,(lt-.1)/.3)+calendarPages(820,1130,'2026',RED);
   return s+sticker(540,820,'MÁS DE 60 AÑOS DESPUÉS',76,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('sigue')-.1,tr:'flash',cam:[[0,1.15,540,1300],[1,1.05,540,1300]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,540,.6)+floor(1600,'g_wood')+`<rect x="80" y="1460" width="920" height="40" fill="#5a3a22" ${sw(8)}/>`+folder(540,1260,1,1);
   return s+stamp(540,1300,'CASO ABIERTO',(lt-.1)/.3,RED,110,-10)}},
 {at:TW('crees')-.4,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,5)+island(540,1900,.55,{night:1})+waves(1850,16,.012,2.4,'#163a58');s+=choice(540,760,'LLEGARON','SE AHOGARON',(lt-.3)/.3,80);return s}},
];
