// PV56 · Nicholas Alkemade: saltó sin paracaídas de un Lancaster en llamas a 5.500 m… y vivió
const CHIP='GUERRA · SOBREVIVIÓ A LO IMPOSIBLE';
const KEY=['Saltó','llamas','paracaídas','cinco','Alemania','Nícolas','Álkameid','artillero','veintiún','Berlín','caza','acribilla','incendia','arder','opciones','quemado','saltar','vacío','doscientos','desmaya','Tres','ojos','nieve','vivo','pinos','colchón','hueso','roto','Gestapo','espía','escondido','restos','encuentran','certificado','vivió','Envíaselo','pie','sí','no'];
const HOOK={end:TW('Alemania')-.05,y:200,lines:[['SALTÓ SIN PARACAÍDAS',WHITE,104],['DESDE 5.500 M',YEL,150],['DE UN AVIÓN EN LLAMAS',WHITE,84]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('acribilla'),.4,14],[TW('incendia'),.3,10],[TW('salta',1),.3,10],[TW('pinos'),.3,8]];
const AK=o=>person(Object.assign({skin:'#f3cfb0',hair:'#6a4a2a',hat:'helmet',hatc:'#7a4a28',coat:'#7a5230',cs:'parka',pants:'#3a4250',shoes:'#2a1d18'},o));
const GS=o=>person(Object.assign({skin:'#f0c8a8',hair:'#c9b07a',hs:'short',coat:'#2a2a2a',cs:'coat',belt:'#111',shirt:'#ddd',hat:'fedora',hatc:'#2a2a2a',pants:'#2a2a2a',angry:1},o));
const SOL=o=>person(Object.assign({skin:'#e9bb98',coat:'#5d6650',cs:'uniform',hat:'helmet',hatc:'#4d5545',pants:'#4d5545',epaulet:'#3d4535'},o));

function nightSky(){return sky('g_night')+stars(120,1900,7)+moon(860,330,70)+clouds(900,'#3a3070',.6,5,40,3)+clouds(1500,'#2a2460',.7,5,60,9)}
function falling(x,y,s,o={}){return `<g transform="translate(${x},${y}) rotate(${(o.rot||0)+Math.sin(T*4)*8}) translate(0,280)">${AK(Object.assign({x:0,y:0,s,arms:[150,150],elbows:[30,30],shock:1,tremble:.5,noBlink:true},o))}</g>`}
function snowForest(skyId='g_night'){let s=sky(skyId)+stars(100,1100,5)+moon(830,330,60);
  for(let i=0;i<7;i++)s+=pine(rnd(i+20)*1080,1250+rnd(i)*80,.9+rnd(i+4)*.4,'#1f4a3a',true);
  s+=`<path d="M-200 1350 Q540 1280 1300 1350 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`;
  for(let i=0;i<4;i++)s+=pine(100+i*300,1500+rnd(i+9)*60,1.1,'#2a5a4a',true);return s}
function turret(x,y,s,fire){let g=`<g transform="translate(${x},${y}) scale(${s})"><circle r="320" fill="#bfe6ff" fill-opacity=".35" ${sw(12)}/><path d="M-320 0 H320 M0 -320 V320" stroke="${OUT}" stroke-width="8" opacity=".6"/>`;
  g+=`<path d="M-260 120 L-460 80 M-260 170 L-460 150" stroke="#2a2a32" stroke-width="22"/>`;return g+'</g>'}
function wreck(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-380 0 L-120 -120 L80 -60 L260 -150 L360 -40 L200 40 L-300 60Z" fill="#3e4636" ${sw(10)}/><path d="M-120 -120 L-40 -320 L40 -300 L0 -90" fill="#3e4636" ${sw(9)}/><circle cx="60" cy="-60" r="30" fill="#e2393b" ${sw(6)}/><circle cx="60" cy="-60" r="14" fill="#fff"/>${smoke(-100,-140,5,3,'#4a4450')}</g>`}
function chuteBurnt(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 0 Q-160 -120 -60 -90 Q0 -150 70 -100 Q170 -130 200 0 Q120 40 60 10 Q0 50 -60 10 Q-120 50 -200 0Z" fill="#c9c0a8" ${sw(8)}/><path d="M-120 -40 q30 -30 60 0 q30 30 70 -10 M-40 10 q20 -20 50 0" stroke="#2a2420" stroke-width="22" fill="none" opacity=".7"/><path d="M-60 10 L-30 160 M60 10 L30 160 M0 20 L0 160" stroke="${OUT}" stroke-width="5"/><rect x="-50" y="150" width="100" height="40" rx="10" fill="#5a5a4a" ${sw(6)}/></g>`}
function gauge(x,y,s,v){const a=-120+v/250*240;return `<g transform="translate(${x},${y}) scale(${s})"><circle r="220" fill="#1d2430" ${sw(12)}/><path d="M-170 100 A190 190 0 1 1 170 100" fill="none" stroke="#3a4558" stroke-width="30"/><path d="M60 -180 A190 190 0 0 1 170 100" fill="none" stroke="#e2393b" stroke-width="30"/><g transform="rotate(${a})"><path d="M-10 0 L0 -180 L10 0Z" fill="${YEL}" ${sw(5)}/></g><circle r="24" fill="${YEL}" ${sw(6)}/><text y="130" text-anchor="middle" font-family="Anton" font-size="90" fill="#fff">${Math.round(v)}</text><text y="185" text-anchor="middle" font-family="Anton" font-size="40" fill="#9fb3c8">KM/H</text></g>`}

const SCENES=[
 {at:0,cam:[[0,1.1,540,1150],[5,1.0,540,1080]],draw:(lt)=>{let s=nightSky()+speedLines(540,1300,22,'#fff',.25);
   s+=bomber(740,1000,.85,-12,1)+smoke(800,940,6,2);s+=falling(360,1300+lt*40,.9,{rot:-20});return s}},
 {at:TW('Alemania'),tr:'iris',cam:[[0,1.0,540,1080],[2.4,1.1,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(80,1100,3);
   for(let i=0;i<4;i++)s+=`<path d="M${160+i*260} 1600 L${160+i*260+Math.sin(T*.8+i)*420} 400" stroke="#fff6c8" stroke-width="40" opacity=".18" stroke-linecap="round"/>`;
   s+=city(1650,'#221d40',2,true,.8)+sticker(540,820,'ALEMANIA · 1944',96,YEL,OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('Nícolas'),tr:'slide',cam:[[0,1.3,540,1250],[3,1.18,540,1200]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,'#bfd0ff',.12,16,T*.2)+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1600);
   s+=AK({x:540,y:1880,s:1.1,smile:.6,grit:0,arms:[20,20]});s+=sticker(540,1480,'NICHOLAS ALKEMADE',84,YEL,OUT,-3,(lt-.6)/.3)+sticker(540,1640,'ARTILLERO DE COLA · 21 AÑOS',54,'#fff',OUT,2,(lt-1.4)/.3);return s}},
 {at:TW('vuelve')-.15,tr:'flash',cam:[[0,1.0,540,1050],[1.7,1.08,540,1100]],draw:(lt)=>{let s=nightSky()+city(1900,'#2a1d30',5,true,.5);
   s+=`<circle cx="540" cy="1800" r="300" fill="#ff8a2a" opacity=".25" filter="url(#glow2)"/>`+bomber(300+lt*120,1000,.75,0,0);s+=sticker(540,820,'VUELVE DE BERLÍN',90,'#fff',OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('caza')-.15,tr:'zoom',cam:[[0,1.0,540,1050],[2,1.05,540,1050]],draw:(lt)=>{let s=nightSky();const f=lt>1.9?cl((lt-1.9)/.4):0;
   s+=bomber(720,1000,.6,-6,f)+fighter(180,1250,.6,-14,lt>.6&&lt<2.2)+(f>0?smoke(760,930,6,4):'');
   s+=sticker(540,820,lt<1.9?'¡UN CAZA ALEMÁN!':'¡EN LLAMAS!',96,lt<1.9?'#fff':RED,lt<1.9?OUT:'#fff',-4,(lt-.2)/.3);return s}},
 {at:TW('paracaídas',1)-.15,tr:'flash',cam:[[0,1.15,540,1200],[2.6,1.3,540,1300]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#2a1a10" opacity=".4"/>`+floor(1550);
   s+=`<rect x="380" y="1350" width="300" height="220" rx="24" fill="#c9c0a8" ${sw(10)}/><path d="M400 1400 H660 M400 1460 H660" stroke="#8a7a62" stroke-width="10"/>`+flames(530,1360,.9*eo(lt/1),2)+smoke(530,1200,6,5);
   s+=AK({x:880,y:1860,s:.8,flip:true,shock:.9,sweat:1,arms:[100,110],elbows:[60,60],tremble:.4});s+=sticker(540,820,'SU PARACAÍDAS ARDE',90,RED,'#fff',-3,(lt-.4)/.3);return s}},
 {at:TW('Tiene'),tr:'slide',cam:[[0,1.0,540,1080],[3,1.05,540,1100]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="760" height="2400" fill="#5a1a10"/>`+`<rect x="540" y="-200" width="760" height="2400" fill="#0b0f2e"/>`+stars(40,1900,9);
   s+=flames(270,1500,1.4,1)+flames(170,1600,1,3)+`<path d="M540 -200 V2200" ${sw(14)}/>`;s+=`<g transform="translate(810,1300)">${burst(0,0,150,'#2a3a7a',10,T)}</g>`;
   s+=sticker(270,950,'QUEMARSE',84,RED,'#fff',-4,(lt-1.2)/.3)+sticker(810,950,'SALTAR',90,'#3aa0ff','#fff',4,(lt-2.4)/.3);
   s+=AK({x:540,y:1880,s:.7,shock:.6,sweat:1,look:lt<2.2?-1:1});return s}},
 {at:TW('salta',1)-.15,tr:'flash',cam:[[0,1.2,540,1000],[1.3,1.0,540,1100]],draw:(lt)=>{let s=nightSky();s+=bomber(760,700-lt*80,.55,-20,1);
   s+=falling(540,900+eo(lt/1.4)*300,.75,{rot:30-lt*40});s+=speedLines(540,1300,20,'#fff',.3);return s}},
 {at:TW('Cae'),tr:'zoom',cam:[[0,1.0,540,1100],[3,1.05,540,1100]],draw:(lt)=>{let s=sky('g_night')+stars(120,1900,6)+speedLines(540,1100,28,'#fff',.45);
   for(let i=0;i<4;i++){const y=((i*600-T*1600)%2400+2400)%2400-200;s+=`<g transform="translate(${rnd(i)*800},${y})"><path d="M0 0 q40 -55 100 -25 q45 -60 110 -10 q60 -20 70 30 q10 35 -40 35 h-210 q-55 -5 -30 -30Z" fill="#3a3070" opacity=".8"/></g>`}
   s+=falling(380,950,.75,{rot:-10,eyes:lt>2.4?'closed':'open',shock:lt>2.4?0:1});s+=gauge(800,1550,.85,Math.min(193,lt*160));
   if(lt>2.5)s+=sticker(380,1500,'SE DESMAYA',80,'#9b6bff','#fff',-3,(lt-2.6)/.3);return s}},
 {at:TW('Tres'),tr:'iris',cam:[[0,1.0,540,1100],[1,1.0,540,1100],[2.2,1.4,480,1350]],draw:(lt)=>{if(lt<1.1)return sky('g_night')+stars(80,1900,2)+clockFace(540,1150,260,T*2,T*24)+sticker(540,1550,'3 HORAS DESPUÉS',90,YEL,OUT,-3,(lt-.1)/.3);
   let s=snowForest()+lying(600,1500,.75,{skin:'#f3cfb0',hair:'#6a4a2a',hat:'helmet',hatc:'#7a4a28',eyes:lt>1.6?'open':'closed',shock:lt>1.8?.5:0,x:7},'#7a5230');return s+snow(30,40,4)}},
 {at:TW('tumbado')-.3,tr:'flash',cam:[[0,1.0,540,1150],[3,1.08,540,1200]],draw:(lt)=>{let s=snowForest();
   s+=lying(600,1520,.75,{skin:'#f3cfb0',hair:'#6a4a2a',hat:'helmet',hatc:'#7a4a28',smile:1,x:7},'#7a5230')+snow(30,40,4);
   if(lt>1.2)s+=sticker(540,850,'¡VIVO!',170,'#3ad66b',OUT,-5,(lt-1.3)/.3);return s}},
 {at:TW('Unos'),tr:'zoom',cam:[[0,1.0,540,1050],[3.8,1.08,540,1150]],draw:(lt)=>{let s=snowForest('g_night');const u=eo(lt/1.8);
   s+=pine(540,1500,2.3,'#2a5a4a',true);for(let i=0;i<5;i++){const k=cl((lt-.2-i*.3)/.5);if(k>0)s+=`<path d="M${400+i*60} ${900+i*110} l${60*k} ${-40*k}" stroke="#5a3a22" stroke-width="14" stroke-linecap="round"/>`}
   s+=`<g transform="translate(0,${-500+u*1000})">${falling(540,800,.45,{rot:180,eyes:'closed',shock:0})}</g>`;
   s+=`<rect x="80" y="1560" width="920" height="70" rx="20" fill="#fff" fill-opacity=".8" ${sw(6)}/>`;s+=sticker(540,1720,'50 CM DE NIEVE = COLCHÓN',62,YEL,OUT,-2,(lt-2.4)/.3)+sticker(540,820,'LOS PINOS LO FRENAN',84,'#fff',OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('hueso')-.4,tr:'flash',cam:[[0,1.2,540,1200],[3.2,1.1,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,'#bfd0ff',.15,16,T*.3)+floor(1600);
   s+=AK({x:540,y:1880,s:1.05,smile:.8,patches:1,arms:[40,30],elbows:[30,10]});s+=stamp(540,820,'0 HUESOS ROTOS',(lt-.3)/.3,'#3ad66b',100,-6);
   s+=sticker(540,1500,'QUEMADURAS Y UNA RODILLA',60,'#fff',OUT,2,(lt-1.6)/.3);return s}},
 {at:TW('alemanes')-.15,tr:'iris',cam:[[0,1.0,540,1100],[1.4,1.05,540,1100]],draw:(lt)=>{let s=snowForest('g_dawn');
   s+=SOL({x:240,y:1860,s:.78,angry:1})+AK({x:540,y:1860,s:.78,sad:1,arms:[160,160],elbows:[30,30]})+SOL({x:840,y:1860,s:.78,flip:true,angry:1});s+=sticker(540,820,'CAPTURADO',110,RED,'#fff',-4,(lt-.3)/.3);return s}},
 {at:TW('Gestapo')-.2,tr:'slide',cam:[[0,1.0,540,1100],[2.6,1.1,620,1150],[4.6,1.2,700,1150]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,280,560)+floor(1550)+`<rect x="-60" y="1550" width="1200" height="420" fill="url(#g_wood)" ${sw(10)}/>`;
   s+=AK({x:300,y:1750,s:.85,noLegs:true,sweat:1,sad:1})+GS({x:800,y:1750,s:.9,flip:true,talk:true,arms:[20,95],elbows:[10,0]});
   s+=sticker(540,820,'LA GESTAPO NO SE LO CREE',70,'#fff',OUT,-3,(lt-.4)/.3);if(lt>2.6)s+=bubble(760,1000,'¡ERES UN ESPÍA!',(lt-2.7)/.3,60,'right');return s}},
 {at:TW('Pero'),tr:'flash',cam:[[0,1.0,540,1100],[1.8,1.05,540,1100],[3.2,1.35,560,1450]],draw:(lt)=>{let s=snowForest('g_day').replace(/url\(#g_night\)/g,'url(#g_day)');
   s+=wreck(560,1500,1.1);if(lt>1.8)s+=chuteBurnt(560,1520,.9*back((lt-1.9)/.4));s+=sticker(540,820,lt<1.9?'LOS RESTOS DEL AVIÓN':'¡SU PARACAÍDAS QUEMADO!',lt<1.9?84:74,lt<1.9?'#fff':YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('final')-.15,tr:'iris',cam:[[0,1.0,540,1100],[2,1.1,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.2,18,T*.3);
   s+=paper(540,1250,700,860,-3,['CERTIFICADO','',.8,.7,.85,.6,'18.000 PIES',''],'',RED,back(lt/.4));s+=stamp(700,1550,'VERIFICADO',(lt-1)/.3,RED,70,-12);return s}},
 {at:TW('cayó')-.1,tr:'flash',cam:[[0,1.2,540,1200],[2,1.1,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1000,'#fff',.25,18,T*.5);
   s+=AK({x:540,y:1880,s:1.1,smile:1,arms:[160,165],elbows:[10,10]});if(lt>1.4)s+=sticker(540,820,'…Y VIVIÓ',150,'#3ad66b',OUT,-5,(lt-1.5)/.3);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2.3,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35);
   s+=person({x:800,y:1820-Math.abs(Math.sin(T*3))*60,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'messy',coat:'#ff9a5a',cs:'sweater',smile:1,arms:[150,150],elbows:[20,20]});
   s+=sticker(800,820,'SIEMPRE CAE DE PIE',64,YEL,OUT,4,(lt-1)/.3);return s}},
 {at:TW('habrías')-.3,tr:'flash',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=nightSky()+speedLines(540,1300,18,'#fff',.25);s+=falling(540,1150,.85,{rot:-10,shock:.6});s+=yesno(540,880,(lt-.9)/.3);return s}},
];
