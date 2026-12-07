// PV62 · Kazimierz Piechowski: la fuga de Auschwitz en el coche de las SS (20-06-1942)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['Auschwitz','puerta','principal','SS','junio','Kazimierz','Piechowski','plan','locos','carro','trabajo','almacén','carbonera','uniformes','armas','mecánico','coche','rápido','salida','barrera','metros','descubren','matan','grita','abra','abre','Mándaselo','creer','informe','secreto','Pilétski','Cazimiesh','Piejovski','atrapar','quedarte'];
const HOOK={end:TW('Veinte')-.05,y:190,lines:[['ESCAPARON DE AUSCHWITZ',WHITE,98],['POR LA PUERTA PRINCIPAL…',WHITE,90],['¡VESTIDOS DE SS!',YEL,140]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('descubren')-.3,.35,12],[TW('abre',1),.4,14]];

const PRIS=(i,o)=>person(Object.assign({skin:['#ecc6a6','#f0c8a8','#e6b896','#f3cfb0'][i%4],hair:['#3a2a1a','#6a4a2a','#2a2220','#8a6a4a'][i%4],hs:'short',cs:'stripes',coat:'#d9dde6',pants:'#4a5a7a',hat:'cap',hatc:'#4a5a7a'},o));
const SSU=(i,o)=>person(Object.assign({skin:['#ecc6a6','#f0c8a8','#e6b896','#f3cfb0'][i%4],hair:'#3a2a1a',hs:'short',coat:'#59604f',cs:'uniform',hat:'officer',hatc:'#4b5243',pants:'#4b5243',epaulet:'#c0c4b0',shirt:'#c8ccc0'},o));
const GUARD=o=>person(Object.assign({skin:'#f0c8a8',hair:'#c9a060',hs:'short',coat:'#59604f',cs:'uniform',hat:'helmet',hatc:'#4b5243',pants:'#4b5243',epaulet:'#3d4535'},o));
function car(x,y,s,o={}){const sp=o.speed||0;let g=`<g transform="translate(${x},${y}) scale(${(o.flip?-1:1)*s},${s})">`;
  g+=`<ellipse cx="0" cy="10" rx="440" ry="30" fill="#000" opacity=".3"/>`;
  if(sp>0)for(let i=0;i<6;i++){const u=((T*3+i/6)%1);g+=`<path d="M${-470-u*300} ${-60-i*30} h-${120+u*80}" stroke="#fff" stroke-width="10" opacity="${.5*(1-u)}" stroke-linecap="round"/>`}
  g+=`<path d="M-430 -60 Q-430 -130 -360 -140 L-180 -150 L-120 -290 Q-100 -320 -60 -320 L170 -320 Q220 -320 240 -280 L300 -160 L400 -150 Q450 -140 450 -80 L450 -40 L-430 -40Z" fill="${o.col||'#2a2a30'}" ${sw(10)}/>`;
  g+=`<path d="M-100 -280 L-40 -280 L-40 -170 L-160 -170Z" fill="#9fc4e8" ${sw(6)}/><path d="M-10 -290 L150 -290 Q190 -290 205 -260 L250 -170 L-10 -170Z" fill="#9fc4e8" ${sw(6)}/>`;
  if(o.heads)o.heads.forEach(([hx,ho])=>{g+=`<g transform="translate(${hx},-170) scale(.34)"><g transform="translate(0,560)">${head(ho)}</g></g>`});
  g+=`<path d="M-100 -280 L-40 -280 L-40 -170 L-160 -170Z M-10 -290 L150 -290 Q190 -290 205 -260 L250 -170 L-10 -170Z" fill="none" ${sw(7)}/>`;
  g+=`<path d="M-440 -40 Q-430 -140 -280 -120 Q-200 -110 -190 -40Z M180 -40 Q190 -130 320 -120 Q450 -110 460 -40Z" fill="${o.col2||'#1a1a20'}" ${sw(8)}/>`;
  g+=`<rect x="-120" y="-160" width="10" height="110" fill="${OUT}"/><circle cx="440" cy="-100" r="26" fill="#fff6c8" ${sw(6)}/>`+(o.lights?`<path d="M460 -100 L1100 -260 L1100 60Z" fill="#fff6c8" opacity=".25"/>`:'');
  [-300,330].forEach(wx=>{g+=`<g transform="translate(${wx},-20) rotate(${T*sp*400})"><circle r="78" fill="#1a1414" ${sw(8)}/><circle r="38" fill="#9a9aa0" ${sw(6)}/><path d="M-38 0 H38 M0 -38 V38" ${sw(5)}/></g>`});
  if(o.lean)g+=`<g transform="translate(-40,-260) scale(.5)"><g transform="translate(0,560)">${head(o.lean)}</g></g>`;
  return g+'</g>'}
function tower(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80 0 L-50 -420 L50 -420 L80 0" fill="none" ${sw(12)}/><path d="M-70 -120 L60 -260 M70 -120 L-60 -260" ${sw(7)}/><rect x="-110" y="-540" width="220" height="130" fill="#5a4a3a" ${sw(9)}/><path d="M-140 -540 L0 -620 L140 -540Z" fill="#3a2e28" ${sw(9)}/></g>`}
function camp(night=true){let s=sky(night?'g_night':'g_storm')+(night?stars(90,800,3)+moon(840,330,70):clouds(300,'#2a3242',.8,6,20,4));
  s+=`<rect x="-200" y="1250" width="1500" height="900" fill="#3e3a40" ${sw(8)}/>`;
  for(let i=0;i<4;i++)s+=`<rect x="${-120+i*330}" y="1000" width="260" height="250" fill="#7a4a3a" ${sw(8)}/><path d="M${-140+i*330} 1000 L${10+i*330} 920 L${160+i*330} 1000Z" fill="#4a2e24" ${sw(8)}/>`;
  s+=barbed(1150,'#8a8a92')+tower(140,1250,.8)+tower(960,1250,.8)+searchlight(140,820,30+Math.sin(T*.8)*25,1400,.25)+searchlight(960,820,150+Math.sin(T*.7+1)*25,1400,.25);return s}
function barrier(x,y,s,up=0){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-260" width="80" height="260" fill="#5a4a3a" ${sw(8)}/><g transform="translate(0,-200) rotate(${-up*80})"><rect x="0" y="-22" width="700" height="44" fill="#fff" ${sw(8)}/>${[0,1,2,3,4].map(i=>`<rect x="${40+i*140}" y="-22" width="70" height="44" fill="${RED}"/>`).join('')}<rect x="0" y="-22" width="700" height="44" fill="none" ${sw(8)}/></g></g>`}
const PH={skin:'#ecc6a6',hair:'#3a2a1a',hs:'short',hat:'officer',hatc:'#4b5243'};

const SCENES=[
 {at:0,cam:[[0,1.12,540,1320],[2.4,1.0,540,1250],[4.6,1.06,560,1270]],draw:(lt)=>{let s=camp(true);
   s+=barrier(860,1600,1.05,0)+GUARD({x:960,y:1880,s:.72,flip:true,shock:.4+.3*Math.sin(T*3),sweat:1,arms:[20,20]});
   s+=car(380,1720,.95,{speed:.6,lights:1,heads:[[-90,Object.assign({},PH,{sweat:1,shock:.3,noBlink:true})],[90,Object.assign({},PH,{hair:'#6a4a2a',grit:1,skin:'#f0c8a8'})]]});
   s+=`<circle cx="540" cy="1400" r="700" fill="#e2393b" opacity="${.07+.05*Math.sin(T*6)}"/>`;return s}},
 {at:TW('Veinte')-.05,tr:'iris',cam:[[0,1.0,540,1100],[2.5,1.1,540,1150]],draw:(lt)=>{let s=camp(false);
   s+=`<g transform="translate(540,1450) scale(${back(lt/.4)}) rotate(-4)">${calendarPages(0,0,'20',RED)}${txt(0,-95,'JUNIO 1942',52,'#fff','Anton',0)}</g>`;return s+sticker(540,820,'AUSCHWITZ',120,'#fff',OUT,-3,(lt-.2)/.3)}},
 {at:TW('Cazimiesh')-.1,tr:'slide',cam:[[0,1.25,540,1330],[3.8,1.12,540,1280]],draw:(lt)=>{let s=sky('g_storm')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+barbed(1100,'#6a6a72')+floor(1600);
   s+=PRIS(0,{x:540,y:1900,s:1.05,number:'918',grit:1,look:Math.sin(T),arms:[15,15]});
   s+=sticker(540,1440,'KAZIMIERZ PIECHOWSKI',72,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1600,'22 AÑOS · PRESO 918',58,'#fff',OUT,2,(lt-1.4)/.3);return s}},
 {at:TW('plan')-.6,tr:'zoom',cam:[[0,1.0,540,1150],[1.8,1.15,540,1280]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,480,.6)+floor(1550);
   for(let i=0;i<4;i++)s+=PRIS(i,{x:150+i*260,y:1880,s:.7,flip:i>1,look:i>1?-1:1,talk:i===1,smile:i===1?.6:0,shock:i===0?0:.25,arms:[20,i===1?100:20],elbows:[10,i===1?40:10]});
   s+=`<g transform="translate(410,1000) scale(${back((lt-.4)/.4)})"><circle r="120" fill="#fff36b" opacity=".4" filter="url(#glow)"/><path d="M-60 20 Q-90 -60 0 -90 Q90 -60 60 20 L40 60 H-40Z" fill="#fff36b" ${sw(8)}/><rect x="-36" y="60" width="72" height="40" fill="#9a9aa0" ${sw(6)}/></g>`;
   return s+sticker(540,820,'UN PLAN DE LOCOS',100,YEL,OUT,-3,(lt-.6)/.3)}},
 {at:TW('tres')-.3,tr:'slide',cam:[[0,1.0,540,1150],[3.8,1.1,640,1250]],draw:(lt)=>{let s=camp(false);
   const x=-200+lt*120;s+=`<g transform="translate(${x+620},1720)"><rect x="-200" y="-140" width="400" height="120" fill="#8a6a3a" ${sw(9)}/><circle cx="-130" cy="-10" r="50" fill="#5a3a22" ${sw(7)}/><circle cx="130" cy="-10" r="50" fill="#5a3a22" ${sw(7)}/><path d="M-200 -80 L-330 -150" ${sw(10)}/></g>`;
   for(let i=0;i<4;i++)s+=PRIS(i,{x:x+60+i*120-(i%2)*30,y:1880+(i%2)*20,s:.55,walk:T*5+i,arms:[60,60],elbows:[40,40],sweat:i===0});
   s+=GUARD({x:960,y:1880,s:.6,flip:true,look:-1,arms:[20,20]});
   return s+sticker(540,820,'COMO SI FUERAN A TRABAJAR',70,'#fff',OUT,-3,(lt-.4)/.3)}},
 {at:TW('cuelan')-.25,tr:'iris',cam:[[0,1.0,540,1150],[2,1.12,500,1250],[4.6,1.0,540,1150]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#000" opacity=".35"/>`+floor(1600);
   for(let r=0;r<2;r++)for(let i=0;i<7;i++)s+=`<g transform="translate(${80+i*150},${830+r*330})"><path d="M-50 0 H50" ${sw(6)}/><path d="M-46 4 L-60 230 L60 230 L46 4Z" fill="#59604f" ${sw(6)}/><path d="M-20 4 L0 60 L20 4" fill="#c8ccc0" ${sw(4)}/></g>`;
   s+=`<g transform="translate(540,1550)"><rect x="-150" y="-40" width="300" height="80" fill="#1a1414" ${sw(8)}/><g transform="rotate(${-cl(lt/.6)*60} -150 -40)"><rect x="-160" y="-60" width="320" height="30" fill="#5a5a62" ${sw(7)}/></g></g>`;
   s+=PRIS(1,{x:540,y:1880-Math.min(1,lt/1)*180,s:.6,shock:.3,sweat:1,arms:[150,150],elbows:[20,20]});
   const cp=(lt-(TW('cogen')-SCENES[5].at))/.3;if(cp>0)for(let i=0;i<4;i++){const u=cl(cp*.5-i*.1);s+=`<g transform="translate(${540+(i-1.5)*220*u},${1300-u*300}) rotate(${u*40*(i%2?1:-1)})"><path d="M-46 0 L-60 200 L60 200 L46 0Z" fill="#59604f" ${sw(6)}/></g>`}
   return s+sticker(540,820,'POR LA CARBONERA',90,'#fff',OUT,-3,(lt-.3)/.3)+sticker(540,960,'UNIFORMES Y ARMAS',80,YEL,OUT,3,cp)}},
 {at:TW('mecánico')-.4,tr:'flash',cam:[[0,1.0,540,1150],[2,1.12,600,1300],[3.9,1.18,640,1330]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,520,.8)+floor(1450,'g_floor');
   s+=`<rect x="-200" y="700" width="1500" height="30" fill="#2a2430"/>`+rays(620,1400,'#fff6c8',.08,14,T*.2);
   s+=car(560,1650,1.05,{col:'#1d1d24'})+`<path d="M300 1450 l20 -30 l20 30 l-20 30Z M820 1420 l16 -24 l16 24 l-16 24Z" fill="#fff" opacity="${.5+.5*Math.sin(T*6)}"/>`;
   s+=PRIS(2,{x:140,y:1880,s:.7,look:1,smile:.6,arms:[20,95],elbows:[10,40],handR:`<g transform="translate(0,150)"><circle r="16" fill="none" stroke="#c9a23a" stroke-width="8"/><rect x="10" y="-6" width="50" height="12" fill="#c9a23a"/></g>`});
   return s+sticker(540,820,'EL COCHE MÁS RÁPIDO',96,YEL,OUT,-3,(lt-1.2)/.3)+sticker(540,960,'DEL CAMPO',80,'#fff',OUT,3,(lt-1.8)/.3)}},
 {at:TW('visten')-.2,tr:'zoom',cam:[[0,1.0,540,1150],[.9,1.0,540,1150],[3.2,1.1,540,1300]],draw:(lt)=>{
   if(lt<.9){let s=sky('g_wall')+rays(540,1300,YEL,.15,16,T)+floor(1600);for(let i=0;i<4;i++)s+=SSU(i,{x:150+i*260,y:1880,s:.7,grit:1,arms:[20,20],look:i>1?-1:1});
     const f=1-cl(lt/.25);if(f>0)s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#fff" opacity="${f}"/>`;return s+sticker(540,820,'¡DE OFICIALES DE LAS SS!',76,YEL,OUT,-3,(lt-.1)/.3)}
   let s=camp(false)+speedLines(900,1600,22,'#fff',.35);s+=car(540,1720,1,{speed:1.2,heads:[[-90,Object.assign({},PH,{grit:1})],[90,Object.assign({},PH,{hair:'#6a4a2a',sweat:1})]]});
   return s+sticker(540,820,'¡ARRANCAN!',110,YEL,OUT,-3,(lt-1)/.3)}},
 {at:TW('Pero')-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.8,1.08,600,1250],[5,1.2,700,1350]],draw:(lt)=>{let s=camp(false);
   s+=barrier(800,1620,1.1,0)+GUARD({x:960,y:1880,s:.7,flip:true,look:-1,arms:[20,20],angry:1});
   const d=cl((lt-1.4)/3.4);s+=car(60+d*420,1730,.85,{speed:.5-d*.4,heads:[[-90,Object.assign({},PH,{sweat:1,shock:.5,noBlink:true})],[90,Object.assign({},PH,{hair:'#6a4a2a',sweat:1,shock:.4})]]});
   const C=[[TW('Ochenta'),'80 m'],[TW('Sesenta'),'60 m'],[TW('Veinte',1),'20 m']];let v='';C.forEach(([a,l])=>{if(T>=a)v=l});
   if(v)s+=sticker(540,1010,v,130,RED,'#fff',4,1,360);
   return s+sticker(540,820,'LA BARRERA NO SE ABRE',80,RED,'#fff',-3,(lt-.6)/.3)}},
 {at:TW('descubren')-.45,tr:'zoom',cam:[[0,1.5,540,1240],[1.8,1.75,540,1220]],draw:(lt)=>{let s=sky('g_night')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#5a0a14" opacity="${.35+.2*Math.sin(T*10)}"/>`+speedLines(540,1230,24,'#ff8a8a',.3);
   s+=SSU(0,{x:540,y:1900,s:1.1,sweat:1,shock:.8,tremble:.6,noBlink:true});return s+sticker(540,1500,'SI LES DESCUBREN…',96,RED,'#fff',-4,(lt-.1)/.3)}},
 {at:TW('Entonces')-.1,tr:'iris',cam:[[0,1.0,540,1200],[2.2,1.12,600,1380],[4.6,1.16,620,1390]],draw:(lt)=>{let s=camp(true);
   s+=barrier(840,1620,1.1,0)+GUARD({x:990,y:1880,s:.75,flip:true,look:-1,shock:lt>2.8?1:.2,tremble:lt>2.8?.5:0,noBlink:true,arms:[20,lt>3.2?60:20]});
   s+=car(420,1730,.95,{lean:lt>.8?Object.assign({},PH,{angry:1,talk:lt>2.6,shock:lt>2.6&&lt<3.4?.5:0}):null,heads:[[90,Object.assign({},PH,{hair:'#6a4a2a',sweat:1})]]});
   if(lt>2.8)s+=bubble(380,1050,'¡ABRE!',(lt-2.9)/.25,90,'left');return s}},
 {at:TW('guardia',1)-.35,tr:'flash',cam:[[0,1.1,600,1300],[1.6,1.0,540,1200]],draw:(lt)=>{let s=camp(true);
   s+=barrier(840,1620,1.1,eo(lt/.6))+GUARD({x:990,y:1880,s:.75,flip:true,look:-1,sweat:1,arms:[20,100],elbows:[10,60]});
   s+=car(200+eo(cl((lt-.3)/2.4))*1200,1730,.95,{speed:2,heads:[[-90,Object.assign({},PH,{smile:1})],[90,Object.assign({},PH,{hair:'#6a4a2a',smile:1})]]})+speedLines(540,1500,20,'#fff',.3);
   return s+sticker(540,820,'¡Y EL GUARDIA ABRE!',96,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#d9a07a',hair:'#2a1a14',hs:'short',coat:'#5ac8fa',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true,beard:'#2a1a14'});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('Uno')-.1,tr:'slide',cam:[[0,1.15,540,1300],[2.4,1.0,540,1200],[5.6,1.06,540,1220]],draw:(lt)=>{const pk=TW('Pilétski')-SCENES[13].at;
   if(lt<pk-.2){let s=sky('g_dawn')+mountains(1300,'#5a4a7a',true,2,.8)+`<path d="M-200 1500 H1300 V2200 H-200Z" fill="#6a8a5a" ${sw(8)}/>`;
     s+=car(540,1730,1,{speed:.8,heads:[[-90,Object.assign({},PH,{smile:.8})],[90,Object.assign({},PH,{hair:'#8a6a4a',look:-1})]]});
     s+=paper(540,1180,420,300,-6,[.9,.7,.8,.6],'INFORME SECRETO',RED,(lt-.4)/.3);return s+sticker(540,820,'ESCONDIDO EN EL COCHE…',76,'#fff',OUT,-3,(lt-.2)/.3)}
   let s=sky('g_night')+rays(540,1200,'#ffe9a8',.15,18,T*.3)+`<circle cx="540" cy="1300" r="520" fill="url(#g_spot)"/>`+floor(1620);
   s+=PRIS(3,{x:540,y:1900,s:.95,number:'4859',hair:'#c9a060',grit:1,arms:[20,20],smile:.2,noBlink:false});
   return s+sticker(540,1440,'WITOLD PILECKI',100,YEL,OUT,-3,(lt-pk)/.3)+sticker(540,1600,'¿TE ACUERDAS DE ÉL?',62,'#fff',OUT,3,(lt-pk-.8)/.3)}},
 {at:TW('Tú')-.3,tr:'flash',cam:[[0,1,540,1000],[3,1.05,540,1000]],draw:(lt)=>{let s=camp(true);s+=car(540,1760,.85,{heads:[[-90,Object.assign({},PH,{look:1})],[90,Object.assign({},PH,{hair:'#6a4a2a',look:-1})]]});
   s+=choice(540,760,'SUBIRME AL COCHE','QUEDARME',(lt-.4)/.3,78);return s}},
];
