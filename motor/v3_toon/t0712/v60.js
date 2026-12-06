// PV60 · Operación Gunnerside (Vemork, Noruega, 27-28 feb 1943): esquiadores noruegos destruyen el agua pesada sin disparar un tiro
const CHIP='ESPÍAS QUE ENGAÑARON A HITLER';
const KEY=['esquiadores','bomba','atómica','Hitler','bala','Noruega','fábrica','barranco','agua','pesada','clave','desastre','estrellan','noruegos','montañas','paracaídas','nieve','esquían','vigilado','río','helado','acantilado','metros','noche','cerrada','túnel','explosivos','mecha','segundos','kilos','destruidos','británica','propósito','inglés','Nadie','tiro','Mándaselo','creer','Suecia','escalar','casa'];
const HOOK={end:TW('Noruega')-.05,y:190,lines:[['9 ESQUIADORES',YEL,150],['FRENARON LA BOMBA',WHITE,104],['ATÓMICA DE HITLER',WHITE,104]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('estrellan'),.35,12],[TW('Quinientos')-.1,.6,22]];
const NO=(i,o)=>person(Object.assign({skin:['#f3cfb0','#f0c4a0','#e9bb98','#f6d2b6'][i%4],hair:['#c9a060','#6a4a2a','#3a2a1a','#e0c080'][i%4],hs:'short',hat:i%2?'hood':'beanie',hatc:'#eef2f6',hatc2:'#c8d4e0',coat:'#eef2f6',cs:'parka',pants:'#dfe6ee',shoes:'#5a4a3a',beard:i%3===1?'#8a6a4a':null},o));
const SOL=o=>person(Object.assign({skin:'#f0c8a8',coat:'#5d6650',cs:'uniform',hat:'helmet',hatc:'#4d5545',pants:'#4d5545',epaulet:'#3d4535'},o));
function aurora(){let s='';for(let i=0;i<3;i++){let d=`M-200 ${500+i*90}`;for(let x=-200;x<=1300;x+=60)d+=` L${x} ${500+i*90+Math.sin(x*.006+T*.8+i)*80}`;s+=`<path d="${d}" stroke="${['#4cff8a','#5affd0','#9b6bff'][i]}" stroke-width="${70-i*15}" fill="none" opacity=".28" filter="url(#soft)"/>`}return s}
function factory(x,y,s,lit=1){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-520" width="600" height="520" fill="#7a6a5a" ${sw(10)}/><path d="M-320 -520 H320 L300 -560 H-300Z" fill="#5a4a3a" ${sw(8)}/>`;
  for(let r=0;r<6;r++)for(let c=0;c<6;c++)g+=`<rect x="${-260+c*90}" y="${-490+r*80}" width="56" height="50" fill="${lit&&rnd(r*7+c)>.3?'#ffd98a':'#2a2430'}" ${sw(4)} opacity="${lit?.85+.15*Math.sin(T*3+r+c):1}"/>`;
  return g+`<rect x="220" y="-700" width="50" height="180" fill="#5a4a3a" ${sw(6)}/></g>`}
function ravine(){let s=sky('g_night')+stars(120,800,4)+aurora();
  s+=`<path d="M-200 900 L380 900 L420 1100 L360 1400 L430 1700 L-200 1800Z" fill="#4a4458" ${sw(9)}/><path d="M1300 900 L700 900 L660 1150 L720 1450 L640 1700 L1300 1800Z" fill="#4a4458" ${sw(9)}/>`;
  s+=`<path d="M-200 900 L380 900 L390 940 L-200 940Z M1300 900 L700 900 L695 940 L1300 940Z" fill="#fff"/>`+`<path d="M360 1750 Q540 1700 720 1750 L720 1900 L360 1900Z" fill="#7fb4e6" ${sw(7)}/>`;
  for(let i=0;i<6;i++)s+=`<path d="M${400+i*50} ${1760+Math.sin(T*3+i)*6} l30 0" stroke="#fff" stroke-width="6" opacity=".7"/>`;
  return s+factory(1000,900,.55,1)}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1300],[2.5,1.0,540,1200],[4.8,1.05,560,1220]],draw:(lt)=>{let s=sky('g_night')+stars(140,1100,2)+aurora()+mountains(1150,'#3a3a5a',true,4,.8);
   s+=factory(880,1290,.42,1)+`<path d="M-200 1300 Q540 1150 1300 1250 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+speedLines(540,1500,20,'#fff',.25)+snow(50,200,3);
   for(let i=0;i<4;i++){const x=120+i*260-((T*90)%40),y=1500+i*90;s+=`<g transform="translate(${x},${y}) rotate(12)">${NO(i,{x:0,y:0,s:.42+i*.08,grit:1,arms:[60,60],elbows:[40,40],tilt:-8,noBlink:true})}${skis(0,10,.5+i*.08,0)}</g>`}
   return s}},
 {at:TW('Noruega')-.05,tr:'iris',cam:[[0,1.0,540,1050],[3,1.1,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(120,900,5)+aurora()+mountains(1200,'#3a3a5a',true,7,1)+mountains(1500,'#2a2a44',true,11,.6);
   s+=`<path d="M-200 1700 Q540 1640 1300 1700 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+snow(40,60,2)+sticker(540,820,'NORUEGA · FEB. 1943',90,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('fábrica')-.2,tr:'slide',cam:[[0,1.0,540,1150],[2,1.15,760,1050]],draw:(lt)=>ravine()+sticker(540,1500,'EN LO ALTO DE UN BARRANCO',70,'#fff',OUT,-3,(lt-.4)/.3)},
 {at:TW('nazis')-.2,tr:'zoom',cam:[[0,1.0,540,1150],[3.4,1.12,540,1200]],draw:(lt)=>{let s=sky('g_lab')+floor(1550,'g_floor');
   for(let i=0;i<4;i++){const x=180+i*240;s+=`<rect x="${x-80}" y="1050" width="160" height="500" rx="40" fill="#8a9aa8" ${sw(9)}/><rect x="${x-60}" y="1200" width="120" height="${200+Math.sin(T*2+i)*20}" fill="#5ac8fa" opacity=".6"/><path d="M${x} 1050 V900 H${x+120}" ${sw(10)} fill="none"/>`}
   s+=`<g transform="translate(540,1300) scale(${back((lt-.6)/.4)})"><circle r="150" fill="#5affd0" opacity=".3" filter="url(#glow)"/><path d="M-50 -130 H50 V-60 L120 90 Q130 130 90 130 H-90 Q-130 130 -120 90 L-50 -60Z" fill="#cfe8ff" ${sw(8)}/><path d="M-100 40 H100 L120 90 Q130 130 90 130 H-90 Q-130 130 -120 90Z" fill="#5affd0"/>${txt(0,10,'D₂O',70,OUT,'Anton',0)}</g>`;
   s+=sticker(540,820,'AGUA PESADA',110,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1720,'CLAVE PARA LA BOMBA',76,RED,'#fff',3,(lt-2.4)/.3);return s}},
 {at:TW('primer'),tr:'flash',cam:[[0,1.0,540,1100],[3.8,1.1,620,1200]],draw:(lt)=>{let s=sky('g_storm')+clouds(200,'#1a2232',.9,6,60,5)+snow(80,300,7)+mountains(1350,'#3a3a4a',true,2,1.1);
   const k=eo(lt/2.6);s+=`<g transform="translate(${100+k*600},${700+k*600}) rotate(${15+k*25})"><path d="M-260 0 L240 -10 L260 10 L-260 20Z" fill="#8a8a7a" ${sw(8)}/><path d="M-40 -6 L-10 -220 L50 -220 L40 0Z M-40 10 L-10 230 L50 230 L40 14Z" fill="#9a9a8a" ${sw(7)}/><path d="M-260 0 L-300 -80 L-250 -80 L-220 0Z" fill="#9a9a8a" ${sw(6)}/></g>`;
   if(lt>2.6)s+=`<g transform="translate(700,1300)">${burst(0,0,220*back((lt-2.6)/.3),'#ffb347',12,T*2)}</g>`+smoke(700,1250,6,3,'#2a2a2a');
   s+=sticker(540,820,'1.º INTENTO BRITÁNICO',84,'#fff',OUT,-3,(lt-.2)/.3)+(lt>2.7?stamp(540,1700,'DESASTRE',(lt-2.8)/.3,RED,110,-8):'');return s}},
 {at:TW('intentan')-.2,tr:'iris',cam:[[0,1.2,540,1350],[2.4,1.0,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+mountains(1250,'#6a5a8a',true,3,.9)+`<path d="M-200 1550 Q540 1500 1300 1550 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`;
   for(let i=0;i<4;i++)s+=NO(i,{x:150+i*260,y:1880+(i%2)*20,s:.68,grit:i%2===0,smile:i%2,arms:[20,20],flip:i>1});s+=sticker(540,820,'NORUEGOS',120,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,960,'QUE CONOCEN LA NIEVE',64,'#fff',OUT,3,(lt-1.4)/.3);return s}},
 {at:TW('Saltan')-.15,tr:'flash',cam:[[0,1.0,540,1100],[1.8,1.1,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(120,1300,8)+aurora()+mountains(1550,'#2a2a44',true,5,.6)+`<path d="M-200 1750 H1300 V2200 H-200Z" fill="url(#g_ice)" ${sw(8)}/>`;
   for(let i=0;i<3;i++){const y=500+i*200+lt*120+Math.sin(T*2+i)*10,x=240+i*300;s+=`<path d="M${x-150} ${y-260} Q${x} ${y-420} ${x+150} ${y-260} Q${x} ${y-300} ${x-150} ${y-260}Z" fill="#eef2f6" ${sw(7)}/><path d="M${x-140} ${y-260} L${x} ${y-40} L${x+140} ${y-260}" stroke="${OUT}" stroke-width="4" fill="none"/>${NO(i,{x,y:y+150,s:.32,arms:[150,150],elbows:[20,20],shock:.3})}`}
   return s+sticker(540,1650,'EN PARACAÍDAS',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('esquían')-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.4,1.08,560,1200]],draw:(lt)=>{let s=sky('g_night')+stars(100,900,9)+aurora()+mountains(1250,'#3a3a5a',true,8,.7)+`<path d="M-200 1350 Q540 1300 1300 1350 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+speedLines(900,1500,18,'#fff',.4)+snow(60,250,6);
   for(let i=0;i<3;i++){const x=200+i*300+Math.sin(T*3+i)*20;s+=`<g transform="translate(${x},${1720+i*30}) rotate(-8)">${NO(i,{x:0,y:0,s:.6,grit:1,walk:T*6+i,arms:[50,50],elbows:[30,30],noBlink:true})}${skis(0,10,.7,0)}</g>`}return s}},
 {at:TW('puente')-.1,tr:'zoom',cam:[[0,1.0,540,1100],[1.8,1.12,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(80,900,3)+aurora();
   s+=`<path d="M-200 1250 L200 1250 L220 2200 L-200 2200Z M1300 1250 L860 1250 L840 2200 L1300 2200Z" fill="#4a4458" ${sw(9)}/><rect x="150" y="1200" width="760" height="60" fill="#6a6a72" ${sw(8)}/><path d="M200 1260 Q540 1500 860 1260" fill="none" ${sw(12)}/>`;
   s+=SOL({x:400,y:1205,s:.45,arms:[20,20]})+SOL({x:680,y:1205,s:.45,flip:true,arms:[20,20]})+searchlight(540,950,90+Math.sin(T)*40,1400,.35);
   s+=sticker(540,1650,'PUENTE VIGILADO',100,RED,'#fff',-3,(lt-.3)/.3);return s}},
 {at:TW('bajan')-.15,tr:'iris',cam:[[0,1.25,420,1650],[3,1.2,480,1500],[5.8,1.25,620,1000]],draw:(lt)=>{let s=ravine();
   const u=cl(lt/6);const px=u<.4?380-u*60:(u<.55?380+(u-.4)/.15*300:680+Math.sin(T*6)*6),py=u<.4?1000+u/.4*700:(u<.55?1760:1760-(u-.55)/.45*840);
   s+=NO(1,{x:px,y:py,s:.42,grit:1,sweat:1,arms:[160,150],elbows:[30,20],walk:T*5,noBlink:true});
   s+=`<path d="M690 ${py-260} L700 ${py-400}" stroke="#c9a060" stroke-width="5"/>`;
   if(lt>2.8)s+=sticker(540,1500,'150 METROS',110,YEL,OUT,-4,(lt-2.9)/.3);if(lt>4.6)s+=sticker(540,1680,'DE NOCHE',70,'#fff',OUT,3,(lt-4.7)/.3);return s}},
 {at:TW('puerta')-.1,tr:'flash',cam:[[0,1.15,540,1300],[1.3,1.0,540,1200]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="-200" width="1500" height="2400" fill="url(#p_brick)" opacity=".7"/>`+floor(1600);
   s+=`<rect x="330" y="900" width="420" height="700" fill="#5a5a62" ${sw(10)}/><path d="M360 940 H720 M360 1560 H720" stroke="#4a4a52" stroke-width="10"/><g transform="translate(540,1250) rotate(${Math.sin(T*20)*4})"><path d="M-40 -40 Q-40 -110 0 -110 Q40 -110 40 -40" fill="none" stroke="#c9ced6" stroke-width="18"/><rect x="-60" y="-50" width="120" height="100" rx="14" fill="#c9a23a" ${sw(7)}/></g>`;
   s+=NO(0,{x:150,y:1880,s:.7,angry:1,arms:[20,95],elbows:[10,10]})+stamp(540,1720,'CERRADA',(lt-.3)/.3,RED,100,-8);return s}},
 {at:TW('Encuentran')-.1,tr:'zoom',cam:[[0,1.0,540,1150],[2,1.1,640,1250]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#000" opacity=".4"/>`;
   s+=`<rect x="-200" y="1150" width="1500" height="460" fill="#1a1424" ${sw(10)}/><path d="M-200 1150 H1300 M-200 1610 H1300" stroke="#5a5a62" stroke-width="22"/>`;for(let i=0;i<6;i++)s+=`<path d="M${-100+i*240} 1170 V1590" stroke="#2a2430" stroke-width="10"/>`;
   for(let i=0;i<2;i++){const x=-100+eo(lt/2)*700-i*260;s+=`<g transform="translate(${x},1560) rotate(-90)">${NO(i,{x:0,y:0,s:.5,arms:[160,160],elbows:[20,20],walk:T*8,noBlink:true})}</g>`}
   s+=`<circle cx="${-100+eo(lt/2)*700+200}" cy="1380" r="140" fill="#ffe7a3" opacity=".25" filter="url(#glow)"/>`+sticker(540,820,'¡UN TÚNEL!',130,YEL,OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('Colocan')-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.6,1.15,540,1250],[3.4,1.35,540,1300]],draw:(lt)=>{let s=sky('g_lab')+floor(1550,'g_floor');
   for(let i=0;i<4;i++){const x=180+i*240;s+=`<rect x="${x-80}" y="1050" width="160" height="500" rx="40" fill="#8a9aa8" ${sw(9)}/>`;if(lt>.3+i*.2)s+=`<rect x="${x-40}" y="1250" width="80" height="120" rx="10" fill="#c0392b" ${sw(6)}/><path d="M${x} 1250 Q${x+40} 1180 ${x+120} 1210" stroke="${OUT}" stroke-width="6" fill="none"/>`}
   if(lt>1.4){const c=Math.max(0,30-Math.floor((lt-1.4)*6));s+=`<g transform="translate(540,1350)">${clockFace(0,0,170,0,(30-c)/60*Math.PI*2)}</g>`+counterBox(540,1720,c+' s','',(lt-1.5)/.3,RED)}
   s+=NO(2,{x:900,y:1900,s:.65,flip:true,sweat:1,grit:1,arms:[90,60],elbows:[40,40]})+sticker(540,820,'MECHA: 30 SEGUNDOS',84,RED,'#fff',-3,(lt-1.6)/.3);return s}},
 {at:TW('Quinientos')-.15,tr:'flash',cam:[[0,1.25,540,1250],[2,1.0,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(80,900,3)+aurora()+factory(540,1450,1.0,0);
   s+=`<g transform="translate(540,1200)">${burst(0,0,360*back(lt/.4),'#ffb347',14,T)}${burst(0,0,220*back(lt/.4),'#fff36b',12,-T)}</g>`+smoke(540,1100,8,4,'#4a4450')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#fff" opacity="${cl(1-lt/.4)*.8}"/>`;
   s+=counterBox(540,1720,'500 KG','DE AGUA PESADA, DESTRUIDOS',(lt-.6)/.3);return s}},
 {at:TW('dejan')-.1,tr:'iris',cam:[[0,1.0,540,1150],[2,1.2,560,1450],[4,1.25,560,1480]],draw:(lt)=>{let s=sky('g_lab')+floor(1550,'g_floor')+smoke(300,1500,5,3,'#4a4450');
   s+=`<g transform="translate(560,1480) rotate(-8) scale(1.1)"><rect x="-220" y="-26" width="300" height="52" rx="10" fill="#3a3a3a" ${sw(7)}/><path d="M80 -20 H240 V12 H80Z" fill="#3a3a3a" ${sw(6)}/><rect x="-300" y="-40" width="90" height="70" rx="12" fill="#8a5a34" ${sw(7)}/><rect x="-70" y="20" width="40" height="110" rx="8" fill="#3a3a3a" ${sw(6)}/><rect x="10" y="20" width="30" height="80" rx="6" fill="#8a5a34" ${sw(6)}/></g>`;
   s+=`<g transform="translate(830,1350) scale(${back((lt-1.2)/.4)})"><rect x="-120" y="-80" width="240" height="160" fill="#012169" ${sw(8)}/><path d="M-120 -80 L120 80 M120 -80 L-120 80" stroke="#fff" stroke-width="26"/><path d="M-120 -80 L120 80 M120 -80 L-120 80" stroke="#c8102e" stroke-width="10"/><path d="M0 -80 V80 M-120 0 H120" stroke="#fff" stroke-width="40"/><path d="M0 -80 V80 M-120 0 H120" stroke="#c8102e" stroke-width="22"/></g>`;
   s+=sticker(540,820,'¡PISTA FALSA!',120,YEL,OUT,-4,(lt-.4)/.3)+sticker(540,1720,'PARA QUE PAREZCA INGLÉS',64,'#fff',OUT,3,(lt-2.6)/.3);return s}},
 {at:TW('Nadie')-.1,tr:'zoom',cam:[[0,1.0,540,1150],[2,1.06,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1150,'#bfd0ff',.15,16,T*.2)+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1620);
   for(let i=0;i<3;i++)s+=NO(i,{x:240+i*300,y:1880,s:.7,smile:1,arms:[20,20]});return s+stamp(540,1000,'0 DISPAROS',(lt-.2)/.3,'#3ad66b',130,-8)}},
 {at:TW('Mándaselo'),tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f0c4a0',hair:'#c9a060',hs:'messy',coat:'#9b6bff',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('huyen')-.3,tr:'flash',cam:[[0,1.0,540,1100],[3.2,1.08,600,1150]],draw:(lt)=>{let s=sky('g_dawn')+sun(860,1000,100)+rays(860,1000,'#fff',.15,16,T*.2)+mountains(1250,'#7a5a8a',true,4,.8)+`<path d="M-200 1400 Q540 1350 1300 1400 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`+speedLines(200,1500,14,'#fff',.25);
   s+=`<g transform="translate(900,1500)"><rect x="-10" y="0" width="20" height="200" fill="#6a4a2a" ${sw(6)}/><path d="M-130 -60 H110 L150 -20 L110 20 H-130Z" fill="#2a6ab0" ${sw(7)}/>${txt(-10,-4,'SUECIA',52,YEL,'Anton',8)}</g>`;
   for(let i=0;i<3;i++){const x=60+i*200+lt*120;s+=`<g transform="translate(${x},${1760+i*30})">${NO(i,{x:0,y:0,s:.5,smile:1,walk:T*6+i,arms:[50,50],elbows:[30,30]})}${skis(0,10,.6,0)}</g>`}return s}},
 {at:TW('habrías')-.4,tr:'iris',cam:[[0,1,540,1000],[3,1.06,540,1000]],draw:(lt)=>{let s=ravine();s+=NO(1,{x:380,y:1900,s:.75,sweat:1,look:1,arms:[20,20]});s+=choice(540,760,'ESCALAR','VOLVER A CASA',(lt-.4)/.3,84);return s}},
];
