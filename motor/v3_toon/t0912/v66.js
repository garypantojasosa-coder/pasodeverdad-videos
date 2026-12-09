// PV66 · Mijaíl Deviátaev: escapó de la isla de los cohetes (Usedom/Peenemünde) robando un Heinkel He 111, 08-02-1945
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['nazi','robándoles','bombardero','Febrero','Mijaíl','piloto','isla','secreta','cohetes','Nadie','nombre','muerto','restos','mediodía','nueve','guardia','uniforme','Jáinkel','arranca','baterías','carro','Primer','control','Segundo','despega','cazas','compañeros','disparan','aterriza','Mándaselo','creer','premio','traidor','Doce','héroe','clave','espaciales','subirte','quedarte'];
const HOOK={end:TW('Febrero')-.05,y:170,lines:[['ESCAPÓ DE UN CAMPO NAZI…',WHITE,96],['¡ROBÁNDOLES',YEL,124],['UN BOMBARDERO!',YEL,124]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('gira'),.6,10],[TW('disparan'),.4,12],[TW('aterriza'),.4,14]];

function heinkel(x,y,s,rot=0,props=true,dmg=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  g+=`<path d="M-360 -10 L-470 -150 L-420 -150 L-330 -40Z" fill="#7a8478" ${sw(8)}/>`;
  g+=`<path d="M-440 -10 Q-200 -70 200 -64 Q330 -60 360 0 Q330 56 200 56 Q-200 50 -440 14Z" fill="#8a948a" ${sw(9)}/>`;
  g+=`<path d="M200 -64 Q330 -60 360 0 Q330 56 200 56 Q240 0 200 -64Z" fill="#bfe6ff" ${sw(7)}/><path d="M250 -56 L250 52 M300 -44 L300 44 M210 -20 Q300 -14 350 0" stroke="${OUT}" stroke-width="4" fill="none"/>`;
  g+=`<path d="M-120 -30 H160 M-120 30 H160" stroke="#6a7468" stroke-width="5"/><rect x="-300" y="-24" width="40" height="40" fill="#ffd23f" ${sw(5)}/>`;
  g+=`<path d="M-80 10 L120 10 L60 60 L-120 60Z" fill="#7a8478" ${sw(7)}/>`;
  g+=`<rect x="20" y="10" width="140" height="50" rx="20" fill="#5a6458" ${sw(7)}/>`+(props?`<ellipse cx="172" cy="35" rx="10" ry="${80*Math.abs(Math.sin(T*40))+10}" fill="#dfe6ea" opacity=".75"/>`:`<path d="M172 -40 V110" ${sw(10)}/>`);
  g+=`<path d="M60 60 L60 110 M-60 60 L-60 110" ${sw(8)}/><circle cx="60" cy="118" r="26" fill="#2a2a2a" ${sw(6)}/><circle cx="-60" cy="118" r="26" fill="#2a2a2a" ${sw(6)}/>`;
  if(dmg>0)g+=smoke(-100,-40,5,3,'#3a3440');
  return g+'</g>'}
function heinkelTop(x,y,s,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-420 -12 Q0 -40 330 -30 Q390 0 330 30 Q0 40 -420 12Z" fill="#8a948a" ${sw(9)}/><path d="M-60 -30 Q-20 -420 60 -440 L120 -440 Q100 -200 90 -30Z M-60 30 Q-20 420 60 440 L120 440 Q100 200 90 30Z" fill="#7a8478" ${sw(8)}/><path d="M-420 -12 L-440 -150 L-390 -150 L-370 -12Z M-420 12 L-440 150 L-390 150 L-370 12Z" fill="#7a8478" ${sw(7)}/><ellipse cx="320" cy="0" rx="50" ry="30" fill="#bfe6ff" ${sw(6)}/>`;
  [-200,200].forEach(oy=>{g+=`<rect x="40" y="${oy-30}" width="150" height="60" rx="22" fill="#5a6458" ${sw(7)}/><ellipse cx="200" cy="${oy}" rx="10" ry="${80*Math.abs(Math.sin(T*40+oy))+10}" fill="#dfe6ea" opacity=".75"/>`});return g+'</g>'}
function rocket(x,y,s,flame=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;if(flame>0)g+=`<g transform="rotate(180) translate(0,-10)">${flames(0,0,flame*1.3,1)}</g>`+smoke(0,80,5,4,'#d8d8de');
  g+=`<path d="M-50 0 L-50 -380 Q0 -520 50 -380 L50 0Z" fill="#f2f2ea" ${sw(8)}/><path d="M-50 -100 H50 V-200 H-50Z M-50 -300 H0 V-380 L-50 -380Z" fill="#1a1424"/><path d="M-50 0 L-110 60 L-50 -80Z M50 0 L110 60 L50 -80Z" fill="#1a1424" ${sw(6)}/>`;return g+'</g>'}
const PRI=o=>person(Object.assign({skin:'#eac0a0',hair:'#5a4030',hs:'short',hat:'beanie',hatc:'#4a5a7a',hatc2:'#4a5a7a',coat:'#4a5a7a',cs:'stripes',pants:'#4a5a7a'},o));
const DEV=o=>PRI(Object.assign({skin:'#f0c8a8',hair:'#3a2a1a',number:'—',sad:0},o));
const GUARD=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a4030',hs:'short',hat:'helmet',hatc:'#5a6458',coat:'#6a7468',cs:'coat',belt:'#2a2a22',shirt:'#5a6458',pants:'#4a5448'},o));
function snowGround(y){return `<path d="M-200 ${y} Q300 ${y-40} 600 ${y} T1300 ${y} V2200 H-200Z" fill="#eef6ff" ${sw(8)}/>`}
function balticSea(){return sky('g_polar')+`<rect x="-200" y="1300" width="1500" height="900" fill="url(#g_sea)"/>`+waves(1300,10,.02,1.5,'#2d5a96',.8)}
function battery(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-60" width="140" height="100" rx="10" fill="#3a3a40" ${sw(6)}/><rect x="-50" y="-80" width="24" height="20" fill="#e2393b" ${sw(4)}/><rect x="26" y="-80" width="24" height="20" fill="#c8ccd2" ${sw(4)}/><text x="0" y="12" text-anchor="middle" font-family="Anton" font-size="44" fill="${YEL}">+ −</text></g>`}

const SCENES=[
 {at:0,cam:[[0,1.0,540,1220],[3.3,1.06,540,1240]],draw:(lt)=>{let s=sky('g_dawn')+sun(200,1100,100)+clouds(800,'#fff',.4,5,80,2)+snowGround(1500)+`<rect x="-200" y="1580" width="1500" height="120" fill="#6a6a72" ${sw(6)}/>`+barbed(1380,'#5a5a62');
   s+=heinkel(560,1300-lt*50,1.05,-8-lt*2)+speedLines(560,1400,16,'#fff',.3);
   for(let i=0;i<3;i++)s+=GUARD({x:110+i*150,y:1760,s:.42,shock:1,walk:T*14+i,arms:[150,30],elbows:[10,40],noBlink:true});
   return s+searchlight(980,1300,200+Math.sin(T)*12,900,.3)}},
 {at:TW('Febrero')-.05,tr:'iris',cam:[[0,1.0,540,1150],[2.4,1.08,540,1180]],draw:(lt)=>{let s=balticSea()+`<path d="M120 1360 Q300 1180 560 1220 Q820 1170 980 1360Z" fill="#eef6ff" ${sw(8)}/>`+pine(260,1330,.4,'#1f5a3a',true)+pine(860,1330,.45,'#1f5a3a',true)+rocket(560,1290,.8);
   return s+snow(50,120,3)+sticker(540,820,'FEBRERO DE 1945',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Mijaíl')-.1,tr:'slide',cam:[[0,1.25,540,1300],[3,1.12,540,1260]],draw:(lt)=>{let s=sky('g_storm')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+barbed(1100,'#4a4a52')+snow(40,100,8);
   s+=DEV({x:540,y:1900,s:1.05,grit:1,arms:[20,20]});
   return s+sticker(540,1440,'MIJAÍL DEVIÁTAEV',96,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1600,'PILOTO DE CAZA SOVIÉTICO',58,'#fff',OUT,2,(lt-1)/.3)}},
 {at:TW('está')-.1,tr:'zoom',cam:[[0,1.0,540,1150],[3.6,1.12,540,1150]],draw:(lt)=>{let s=balticSea()+`<path d="M60 1360 Q300 1150 560 1200 Q820 1140 1040 1360Z" fill="#eef6ff" ${sw(8)}/>`;
   const r=TW('prueban')-TW('está');s+=rocket(560,1290-Math.max(0,lt-r)*400,.55,lt>r?1:0)+rocket(820,1300,.35)+rocket(300,1300,.35);
   return s+sticker(540,820,'ISLA SECRETA',100,'#fff',OUT,-3,(lt-.4)/.3)+sticker(540,1660,'AQUÍ PRUEBAN SUS COHETES',62,YEL,OUT,3,(lt-r)/.3)}},
 {at:TW('Nadie')-.1,tr:'flash',cam:[[0,1.1,540,1250],[3.4,1.2,540,1300]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,520,.7)+floor(1600);
   s+=DEV({x:300,y:1900,s:.85,look:1,sweat:1,arms:[20,120],elbows:[10,80]});
   const sw2=TW('cambiado')-TW('Nadie');s+=paper(720,1250,380,460,4,[.9,.7,.8],'',RED,1)+txt(720,1130,lt<sw2?'PILOTO':'SOLDADO',62,OUT,'Anton',0)+(lt>sw2?stamp(720,1300,'NOMBRE FALSO',(lt-sw2)/.3,RED,56,-10):'');
   return s+sticker(540,820,'NADIE SABE QUE ES PILOTO',76,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Cada')-.1,tr:'iris',cam:[[0,1.0,540,1150],[2.5,1.1,640,1250],[4.6,1.25,720,1300]],draw:(lt)=>{let s=sky('g_polar')+snowGround(1450)+snow(40,90,4);
   s+=`<g transform="translate(760,1520) rotate(-12)"><path d="M-260 0 L120 -40 L240 30 L-200 80Z" fill="#7a8478" ${sw(8)}/><rect x="-120" y="-120" width="160" height="80" fill="#5a6458" ${sw(6)}/><path d="M150 -30 L200 -120" ${sw(10)}/></g>`+paper(860,1280,200,120,6,[.8,.6],'',RED,1);
   s+=PRI({x:200,y:1800,s:.6,arms:[60,60],elbows:[60,60],sad:1})+DEV({x:520,y:1820,s:.75,eyes:'squint',arms:[30,110],elbows:[10,70]});
   return s+sticker(540,820,'ESTUDIA LOS RESTOS',90,YEL,OUT,-3,(lt-(TW('estudia')-TW('Cada')))/.3)}},
 {at:TW('mediodía')-.3,tr:'slide',cam:[[0,1.0,540,1150],[2.4,1.08,540,1200]],draw:(lt)=>{let s=sky('g_day')+snowGround(1500)+clockFace(540,1080,170,0,0);
   for(let i=0;i<10;i++)s+=(i===4?DEV:PRI)({x:80+i*103,y:1820+(i%2)*40,s:.42,grit:1,x2:i,arms:[20,20]});
   return s+sticker(540,1340,'ÉL Y 9 PRESOS MÁS',84,YEL,OUT,-3,(lt-(TW('nueve')-TW('mediodía')))/.3)}},
 {at:TW('reducen')-.15,tr:'flash',cam:[[0,1.15,540,1300],[1.1,1.15,540,1300],[2.6,1.05,540,1250]],draw:(lt)=>{let s=sky('g_day')+snowGround(1500);const u=TW('uno')-TW('reducen');
   if(lt<u){s+=GUARD({x:540,y:1880,s:.9,shock:1,tremble:1,eyes:'open',noBlink:true,arms:[40,40]})+burst(540,1200,160,'#fff36b',12,T)+txt(540,1230,'¡ZAS!',110,RED,'Anton',18);return s}
   s+=PRI({x:300,y:1880,s:.8,smile:.6,arms:[20,20]})+GUARD({x:760,y:1880,s:.85,skin:'#eac0a0',grit:1,arms:[20,20]});
   return s+sticker(760,1440,'¡CON SU UNIFORME!',76,YEL,OUT,3,(lt-u-.3)/.3)}},
 {at:TW('suben')-.2,tr:'zoom',cam:[[0,1.0,540,1200],[2,1.1,600,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(800,'#fff',.6,5,50,3)+snowGround(1560)+`<rect x="-200" y="1620" width="1500" height="100" fill="#6a6a72" ${sw(6)}/>`;
   s+=heinkel(560,1460,1.25,0,false);for(let i=0;i<4;i++){const u=cl(lt*1.2-i*.25);s+=PRI({x:160+i*70+u*260,y:1720-u*160,s:.35,walk:T*14+i,arms:[150,150],elbows:[20,20]})}
   return s+sticker(540,820,'BOMBARDERO HEINKEL',90,YEL,OUT,-3,(lt-(TW('Jáinkel')-TW('suben')))/.3)}},
 {at:TW('Pero')-.1,tr:'iris',cam:[[0,1.2,540,1300],[2,1.1,540,1260]],draw:(lt)=>{let s=sky('g_wall');s+=`<rect x="-200" y="1250" width="1500" height="900" fill="#3a3a40" ${sw(8)}/>`;
   for(let i=0;i<8;i++){const on=false;s+=`<circle cx="${180+i*100}" cy="1350" r="30" fill="#5a5a60" ${sw(5)}/><rect x="${160+i*100}" y="1420" width="40" height="70" rx="8" fill="#7a7a80" ${sw(5)}/>`}
   s+=`<g transform="translate(0,-300)">${DEV({x:540,y:2150,s:1.0,sweat:1,shock:lt>1?.6:.2,tremble:.5,noBlink:true,arms:[70,70],elbows:[70,70]})}</g>`;
   s+=`<path d="M80 2000 L180 820 Q540 640 900 820 L1000 2000" fill="none" stroke="#3a3a40" stroke-width="40"/>`;
   return s+stamp(540,1100,'NO ARRANCA',(lt-.4)/.3,RED,110,-8)+sticker(540,1660,'¡SIN BATERÍAS!',90,'#fff',OUT,3,(lt-(TW('baterías')-TW('Pero')))/.3)}},
 {at:TW('Las')-.1,tr:'slide',cam:[[0,1.0,540,1200],[1.3,1.1,560,1250]],draw:(lt)=>{let s=sky('g_day')+snowGround(1500)+heinkel(900,1380,.7,0,false);
   const x=-100+lt*500;s+=`<g transform="translate(${x},1680)"><rect x="-160" y="-70" width="320" height="70" fill="#8a5a34" ${sw(7)}/><circle cx="-100" cy="10" r="36" fill="#2a2a2a" ${sw(6)}/><circle cx="100" cy="10" r="36" fill="#2a2a2a" ${sw(6)}/>${battery(-70,-110,.8)+battery(70,-110,.8)}</g>`;
   s+=PRI({x:x-260,y:1800,s:.55,walk:T*16,grit:1,arms:[100,100],elbows:[20,20],sweat:1});
   return s+speedLines(x,1600,10,'#fff',.25)+sticker(540,820,'LAS TRAEN EN UN CARRO',84,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Primer')-.1,tr:'flash',cam:[[0,1.0,540,1150],[3.2,1.12,540,1200]],draw:(lt)=>{let s=sky('g_polar')+snowGround(1100)+`<rect x="-200" y="1250" width="1500" height="500" fill="#6a6a72" ${sw(6)}/>`+snow(30,60,2);
   const r=TW('gira')-TW('Primer');const a=lt>r?(lt-r)*260:0;s+=heinkelTop(540,1500,.75,a);if(lt>r)s+=speedLines(540,1500,14,'#fff',.4)+smoke(300,1600,4,2,'#e8eef4');
   return s+sticker(540,820,'PRIMER INTENTO',96,'#fff',OUT,-3,(lt-.2)/.3)+(lt>r?stamp(540,1900,'¡SIN CONTROL!',(lt-r-.2)/.3,RED,90,-6):'')}},
 {at:TW('Segundo')-.1,tr:'zoom',cam:[[0,1.0,540,1200],[2,1.08,600,1100]],draw:(lt)=>{let s=sky('g_dawn')+sun(860,900,100)+snowGround(1600);const u=cl((lt-1.2)/1.2);
   s+=heinkel(300+lt*260,1480-ei(u)*500,1.0,-u*14)+speedLines(500,1300,16,'#fff',.25);
   for(let i=0;i<3;i++)s+=GUARD({x:60+i*110,y:1780,s:.3,shock:1,walk:T*14+i,arms:[150,30]});
   return s+sticker(540,820,'SEGUNDO INTENTO…',90,'#fff',OUT,-3,(lt-.2)/.3)+(u>0?sticker(540,1700,'¡DESPEGA!',110,YEL,OUT,3,(u-.1)/.25):'')}},
 {at:TW('Les')-.1,tr:'iris',cam:[[0,1.0,540,1150],[1.6,1.08,600,1180]],draw:(lt)=>{let s=sky('g_storm')+clouds(900,'#fff',.4,6,300,5)+speedLines(540,1200,16,'#fff',.25);
   s+=heinkel(680,1150,.8,0)+fighter(200+Math.sin(T*2)*40,1450,.55,-6,true)+fighter(80,1650,.45,-4,true);
   return s+sticker(540,820,'¡CAZAS ALEMANES!',100,RED,'#fff',-3,(lt-.3)/.3)}},
 {at:TW('cruzar')-.3,tr:'flash',cam:[[0,1.0,540,1150],[2.8,1.1,540,1180]],draw:(lt)=>{let s=sky('g_storm')+flak(9,2);
   s+=heinkel(540+Math.sin(T*3)*20,1050,.75,-4,true,1)+snowGround(1650);
   for(let i=0;i<3;i++)s+=`<g transform="translate(${200+i*340},1700)"><rect x="-60" y="-40" width="120" height="50" fill="#4a5a3a" ${sw(6)}/><path d="M0 -30 L${60} -150" stroke="${OUT}" stroke-width="22" stroke-linecap="round"/><path d="M0 -30 L60 -150" stroke="#6a7a5a" stroke-width="10"/></g>`;
   return s+sticker(540,1450,'¡SUS PROPIOS COMPAÑEROS!',74,RED,'#fff',-3,(lt-(TW('disparan')-TW('cruzar')))/.3)}},
 {at:TW('Pero',1)-.1,tr:'zoom',cam:[[0,1.05,540,1250],[1.1,1.1,540,1280]],draw:(lt)=>{let s=sky('g_polar')+snowGround(1450)+snow(30,60,3);
   s+=heinkel(540,1500,1.0,6,false,1)+`<path d="M-200 1560 Q540 1500 1300 1560" stroke="#fff" stroke-width="30" opacity=".7"/>`;
   for(let i=0;i<3;i++)s+=PRI({x:220+i*300,y:1880,s:.45,smile:1,jump:true,shock:0,arms:[160,160],elbows:[10,10]});
   return s+stamp(540,1100,'¡ATERRIZA!',(lt-.3)/.3,'#2a9a4a',110,-8)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#6a3a1a',hs:'long',fem:1,coat:'#3aa0ff',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('premio')-.3,tr:'slide',cam:[[0,1.0,540,1200],[2.6,1.12,540,1260]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,520,.8)+floor(1600);const p=TW('país')-TW('premio');
   s+=DEV({x:540,y:1900,s:.9,sad:1,sweat:1,arms:[20,20]});
   for(let i=0;i<2;i++)s+=`<g opacity=".85">${person({x:i?960:120,y:1650,s:.6,skin:'#1a1424',hair:'#1a1424',hat:'officer',hatc:'#1a1424',coat:'#1a1424',cs:'uniform',pants:'#1a1424',epaulet:'#1a1424',shirt:'#1a1424',noBlink:true,eyes:'squint',flip:!!i})}</g>`;
   return s+(lt<p?exclaim(540,1000,(lt-.1)/.3,'?'):stamp(540,1100,'¿TRAIDOR?',(lt-p-.6)/.3,RED,110,-8))}},
 {at:TW('Doce')-.1,tr:'flash',cam:[[0,1.0,540,1200],[2.6,1.1,540,1250]],draw:(lt)=>{let s=sky('g_night')+rays(540,1200,'#ffe9a8',.18,18,T*.3);
   s+=person({x:540,y:1900,s:1.0,skin:'#f0c8a8',hair:'#8a8a90',hs:'short',coat:'#2e3a5a',cs:'suit',tie:'#8a2a2a',shirt:'#fff',pants:'#2e3a5a',smile:1,arms:[20,20]});
   s+=`<g transform="translate(470,1600) scale(${back((lt-.5)/.3)})"><path d="M-30 -80 L0 -20 L30 -80Z" fill="${RED}" ${sw(4)}/><path d="${(()=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?18:44;d+=(i?'L':'M')+Math.cos(a)*r+' '+Math.sin(a)*r}return d})()}Z" fill="#ffd23f" ${sw(5)}/></g>`;
   return s+sticker(540,820,'1957: ¡HÉROE!',110,YEL,OUT,-3,(lt-(TW('héroe')-TW('Doce')))/.3)}},
 {at:TW('porque')-.1,tr:'iris',cam:[[0,1.0,540,1300],[3.6,1.0,540,900]],draw:(lt)=>{let s=sky('g_night')+stars(120,1900,4)+`<circle cx="540" cy="2400" r="900" fill="#3a6ad0" ${sw(10)}/>`;
   s+=rocket(540,1700-lt*200,1.0,1);
   return s+sticker(540,820,'CLAVE PARA IR AL ESPACIO',80,YEL,OUT,-3,(lt-(TW('clave')-TW('porque')))/.3)}},
 {at:TW('¿Tú')-.25,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+clouds(900,'#fff',.4,5,80,2)+heinkel(540,1500,.8,-6);s+=choice(540,760,'SUBIRTE AL AVIÓN','QUEDARTE',(lt-.3)/.3,80);return s}},
];
function flak(n=6,seed=0){let s='';for(let i=0;i<n;i++){const u=((T*.5+rnd(i+seed))%1);const x=rnd(i+seed+1)*1080,y=500+rnd(i+seed+2)*1300;s+=`<g opacity="${1-u}"><circle cx="${x}" cy="${y}" r="${30+u*90}" fill="#2a2a30"/><circle cx="${x}" cy="${y}" r="${14*(1-u)}" fill="#ffb347"/></g>`}return s}
