// PV67 · Louis Zamperini: 47 días en una balsa, ametrallado por un bombardero japonés y entre tiburones (1943)
const CHIP='SUPERVIVENCIA · GUERRA';
const KEY=['ametralló','balsa','agua','tiburones','Mayo','Zamperíni','Olimpiadas','Berlín','Hitler','estrella','Pacífico','Tres','dos','comida','avión','rescate','japonés','dispara','Debajo','golpea','morro','vuelve','bala','toca','Cuarenta','días','deriva','tres','kilómetros','tierra','enemigo','Mándaselo','creer','muerto','pésame','vivo','ochenta','antorcha','preso','saltar','quedarte'];
const HOOK={end:TW('Mayo')-.05,y:170,lines:[['LE AMETRALLARON LA BALSA…',WHITE,88],['¡Y SE TIRÓ AL AGUA',YEL,112],['CON LOS TIBURONES!',YEL,112]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('estrella'),.4,12],[TW('dispara'),.5,12],[TW('golpea'),.3,10]];

const ZAMP=o=>person(Object.assign({skin:'#e3b48e',hair:'#2a1a12',hs:'wavy',coat:'#8a7a5a',cs:'sweater',pants:'#5a5040'},o));
function shark(x,y,s,flip=false,bite=0){const tw=Math.sin(T*6+x*.01)*10;let g=`<g transform="translate(${x},${y}) scale(${flip?-s:s},${s})">`;
  g+=`<path d="M-260 0 Q-120 -90 120 -60 Q230 -40 280 10 Q220 60 100 60 Q-120 70 -260 0Z" fill="#7a8ea6" ${sw(8)}/><path d="M-60 -80 L0 -190 L60 -70Z" fill="#7a8ea6" ${sw(7)}/><path d="M-250 0 L-360 ${-90+tw} L-330 0 L-360 ${90+tw}Z" fill="#7a8ea6" ${sw(7)}/>`;
  g+=`<path d="M-120 30 Q40 70 260 20 Q220 60 100 60 Q-60 66 -120 30Z" fill="#e8eef4"/><path d="M0 40 L-60 110 L40 50Z" fill="#6a7e96" ${sw(6)}/>`;
  g+=`<circle cx="170" cy="-14" r="14" fill="#fff" ${sw(4)}/><circle cx="174" cy="-12" r="6" fill="${OUT}"/><path d="M150 -40 L200 -26" ${sw(6)}/>`;
  g+=`<path d="M180 ${24-bite*10} Q230 ${30+bite*20} 270 ${14}" fill="#5a1a2a" ${sw(5)}/>${[0,1,2,3].map(i=>`<path d="M${190+i*20} ${24-bite*8} l8 12 l8 -12" fill="#fff"/>`).join('')}`;
  g+=[0,1,2].map(i=>`<path d="M${90-i*18} -20 q-6 20 0 40" fill="none" stroke="#5a6e86" stroke-width="5"/>`).join('');
  return g+'</g>'}
function fin(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50 0 L10 -110 L60 0Z" fill="#7a8ea6" ${sw(7)}/><path d="M-80 6 Q0 -10 90 6" stroke="#fff" stroke-width="8" fill="none" opacity=".7"/></g>`}
function raft(x,y,s,men=[],rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot+Math.sin(T*2+x)*3}) scale(${s})">`;
  men.forEach((m,i)=>{g+=`<g transform="translate(${m.x||0},0)">${ZAMP(Object.assign({x:0,y:90,s:.55,noLegs:true},m.o||{}))}</g>`});
  g+=`<ellipse cx="0" cy="0" rx="260" ry="62" fill="#f0b02a" ${sw(9)}/><ellipse cx="0" cy="-10" rx="200" ry="34" fill="#d08a1a" ${sw(5)}/><path d="M-250 -10 Q0 30 250 -10" stroke="#fff" stroke-width="8" opacity=".4" fill="none"/>`;
  return g+'</g>'}
function jbomber(x,y,s,rot=0,shoot=false){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-420 -14 L-40 -36 L30 -360 L120 -360 L110 -36 L360 -26 L410 0 L360 26 L110 36 L120 360 L30 360 L-40 36 L-420 14Z" fill="#6a7a4a" ${sw(9)}/><path d="M-430 -140 L-380 -140 L-360 -10 L-360 10 L-380 140 L-430 140Z" fill="#6a7a4a" ${sw(8)}/><ellipse cx="370" cy="0" rx="44" ry="30" fill="#bfe6ff" ${sw(6)}/>`;
  [-180,180].forEach(oy=>{g+=`<rect x="20" y="${oy-30}" width="150" height="60" rx="22" fill="#4a5a34" ${sw(7)}/><ellipse cx="180" cy="${oy}" rx="10" ry="${80*Math.abs(Math.sin(T*40+oy))+10}" fill="#dfe6ea" opacity=".75"/>`});
  g+=`<circle cx="70" cy="-250" r="42" fill="#fff" ${sw(5)}/><circle cx="70" cy="-250" r="30" fill="${RED}"/><circle cx="70" cy="250" r="42" fill="#fff" ${sw(5)}/><circle cx="70" cy="250" r="30" fill="${RED}"/>`;
  if(shoot)for(let i=0;i<6;i++){const u=((T*4+i/6)%1);g+=`<path d="M${420+u*800} ${-10+(i%2)*20} l80 0" stroke="#fff36b" stroke-width="12" stroke-linecap="round" opacity="${1-u*.5}"/>`}
  return g+'</g>'}
function b24(x,y,s,rot=0,fire=0){return bomber(x,y,s,rot,fire)}
function seaSurface(y){return `<rect x="-200" y="${y}" width="1500" height="${2400-y}" fill="url(#g_sea)"/>`+waves(y,14,.018,1.6,'#3a6aa8',.9)+waves(y+30,10,.024,-1.2,'#2d5a96',.8,1)}
function underwater(){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#0e3a6a"/><rect x="-200" y="-200" width="1500" height="900" fill="#2a6ab0" opacity=".6"/>`;
  for(let i=0;i<6;i++){const x=100+i*190+Math.sin(T+i)*30;s+=`<path d="M${x} -200 L${x+80} -200 L${x+260} 2200 L${x+120} 2200Z" fill="#bfe6ff" opacity=".08"/>`}return s+bubblesUp(0,1080,600,2000,24,3)}
function bulletsWater(n=7,seed=0){let s='';for(let i=0;i<n;i++){const u=((T*1.6+rnd(i+seed))%1);const x=120+rnd(i+seed+2)*840;s+=`<path d="M${x} ${700+u*700} l${-20} 90" stroke="#fff6c8" stroke-width="8" stroke-linecap="round" opacity="${1-u}"/>`+bubblesUp(x-20,x+20,700,700+u*700,3,i+seed)}return s}
function torch(){return `<g><path d="M-18 0 L18 0 L10 160 L-10 160Z" fill="#c9cfd6" ${sw(6)}/><path d="M-30 0 L30 0 L22 -30 L-22 -30Z" fill="#c9a23a" ${sw(5)}/>${flames(0,-28,.55,3)}</g>`}

const SCENES=[
 {at:0,cam:[[0,1.06,540,1300],[2.5,1.0,540,1280],[4.9,1.05,540,1300]],draw:(lt)=>{let s=sky('g_day')+clouds(700,'#fff',.6,5,60,2);
   s+=`<rect x="-200" y="1180" width="1500" height="1400" fill="#0e3a6a"/>`+bubblesUp(0,1080,1230,2200,20,5)+`<rect x="-200" y="1180" width="1500" height="260" fill="#2a6ab0" opacity=".7"/>`;
   s+=jbomber(280+Math.sin(T)*40,990,.45,0,true)+raft(760,1180,.7,[{x:-80,o:{shock:1,noBlink:true,arms:[160,160],elbows:[10,10]}}]);
   for(let i=0;i<5;i++){const u=((T*1.4+i*.2)%1);s+=`<path d="M${580+i*60} ${1180+u*450} l-16 70" stroke="#fff6c8" stroke-width="8" opacity="${1-u}"/>`}
   s+=shark(240+Math.sin(T*.8)*60,1880,.7,false,.6)+shark(880-Math.sin(T*.7)*60,1700,.55,true);
   s+=`<g transform="translate(500,1560) rotate(-10)">${ZAMP({x:0,y:260,s:.62,shock:.6,noBlink:true,arms:[150,150],elbows:[20,20]})}</g>`;
   return s+`<path d="M-200 1180 Q540 1160 1300 1180" stroke="#e8fbff" stroke-width="14" fill="none" opacity=".8"/>`}},
 {at:TW('Mayo')-.05,tr:'iris',cam:[[0,1.0,540,1150],[2.4,1.08,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1200,150)+seaSurface(1280)+b24(300+lt*200,900,.45,0);
   return s+sticker(540,1600,'MAYO DE 1943',100,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1760,'OCÉANO PACÍFICO',60,'#fff',OUT,3,(lt-.8)/.3)}},
 {at:TW('Siete')-.1,tr:'slide',cam:[[0,1.0,540,1150],[2,1.1,540,1200],[4,1.2,540,1260]],draw:(lt)=>{let s=sky('g_day')+`<path d="M-200 1100 Q540 820 1300 1100 V1350 H-200Z" fill="#9a9aa8" ${sw(8)}/>`;
   for(let i=0;i<40;i++)s+=`<circle cx="${-100+(i%20)*70}" cy="${1000+Math.floor(i/20)*90+Math.sin(i)*20}" r="18" fill="${['#e2393b','#3a7bd5','#ffd23f','#3ad66b'][i%4]}" ${sw(3)}/>`;
   s+=`<rect x="-200" y="1350" width="1500" height="900" fill="#c0503a" ${sw(8)}/>`+[0,1,2,3].map(i=>`<path d="M-200 ${1450+i*110} H1300" stroke="#fff" stroke-width="8"/>`).join('');
   s+=ZAMP({x:540,y:1880,s:.95,coat:'#fff',cs:'sweater',pants:'#fff',hs:'short',walk:T*14,arms:[40,-30],elbows:[60,60],smile:.6})+speedLines(540,1500,12,'#fff',.25);
   const h=TW('Hitler')-TW('Siete');
   return s+sticker(540,820,'BERLÍN 1936',110,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,980,'OLIMPIADAS',70,'#fff',OUT,3,(lt-1.2)/.3)+(lt>h?sticker(540,1250,'¡HITLER LE DIO LA MANO!',72,RED,'#fff',-2,(lt-h)/.3):'')}},
 {at:TW('Ahora')-.1,tr:'flash',cam:[[0,1.0,540,1150],[3,1.1,540,1250]],draw:(lt)=>{let s=sky('g_storm')+clouds(600,'#fff',.3,6,200,4)+seaSurface(1400);const u=cl(lt/2.4);
   s+=b24(300+u*300,800+ei(u)*650,.55,20+u*25,1);if(lt>2.4)s+=`<g transform="translate(700,1420)">${burst(0,0,180+((lt-2.4)*200),'#e8fbff',14)}</g>`;
   return s+sticker(540,1700,'SE ESTRELLA EN EL MAR',80,RED,'#fff',-3,(lt-(TW('estrella')-TW('Ahora')))/.3)}},
 {at:TW('Tres')-.1,tr:'iris',cam:[[0,1.0,540,1200],[3,1.1,540,1250]],draw:(lt)=>{let s=sky('g_day')+sun(860,700,90)+seaSurface(1300);
   s+=raft(330,1360,.8,[{x:-60,o:{sad:1,sweat:1,arms:[20,20]}},{x:80,o:{sad:1,hair:'#8a5a34',hs:'short',arms:[20,20]}}],-4)+raft(800,1440,.7,[{x:0,o:{sad:1,hs:'short',hair:'#5a3a22',arms:[20,20],tilt:-8}}],4);
   return s+sticker(540,820,'3 HOMBRES · 2 BALSAS',90,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1700,'SIN COMIDA',90,'#fff',OUT,3,(lt-(TW('comida')-TW('Tres')))/.3)}},
 {at:TW('aparece')-.7,tr:'slide',cam:[[0,1.0,540,1150],[3,1.12,540,1100]],draw:(lt)=>{let s=sky('g_day')+clouds(600,'#fff',.6,5,60,3)+seaSurface(1400);
   s+=jbomber(-100+lt*180,700,.25,0)+raft(540,1460,.9,[{x:-80,o:{smile:1,arms:[160,150],elbows:[10,20]}},{x:80,o:{smile:1,hs:'short',hair:'#8a5a34',arms:[150,160],elbows:[20,10]}}]);
   return s+sticker(540,1000,'¿EL RESCATE?',100,'#3aa0ff','#fff',-3,(lt-(TW('Creen')-TW('aparece')+.7))/.3)}},
 {at:TW('japonés')-.4,tr:'zoom',cam:[[0,1.15,540,1000],[1.2,1.0,540,1150]],draw:(lt)=>{let s=sky('g_day')+seaSurface(1400);const d=TW('dispara')-TW('japonés')+.4;
   s+=jbomber(540,lt<d?900:820,lt<d?.7:.85,lt<d?0:-15,lt>=d);
   s+=raft(540,1480,.8,[{x:-80,o:{shock:1,noBlink:true,arms:[150,150],elbows:[20,20]}},{x:80,o:{shock:1,noBlink:true,hs:'short',hair:'#8a5a34',arms:[150,150],elbows:[20,20]}}]);
   if(lt>=d)for(let i=0;i<8;i++){const u=((T*3+i/8)%1);s+=`<circle cx="${200+i*90}" cy="${1420+Math.sin(i)*30}" r="${10+u*30}" fill="none" stroke="#fff" stroke-width="6" opacity="${1-u}"/>`}
   return s+stamp(540,1180,'¡ES JAPONÉS!',(lt-.2)/.3,RED,96,-6)}},
 {at:TW('Zamperíni')-.1,tr:'flash',cam:[[0,1.1,540,1250],[1.6,1.0,540,1200]],draw:(lt)=>{let s=sky('g_day')+seaSurface(1250);
   s+=raft(300,1300,.6,[])+`<g transform="translate(640,${1100+eo(lt/.8)*300}) rotate(${180*cl(lt/.6)})">${ZAMP({x:0,y:200,s:.7,arms:[170,170],elbows:[0,0],eyes:'closed'})}</g>`;
   if(lt>.6)s+=burst(640,1260,120+(lt-.6)*150,'#e8fbff',14);
   return s+sticker(540,820,'¡SE TIRA AL AGUA!',100,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Debajo')-.1,tr:'iris',cam:[[0,1.0,540,1150],[2,1.12,540,1250]],draw:(lt)=>{let s=underwater();
   s+=shark(250+Math.sin(T*.7)*100,900,.8)+shark(820-Math.sin(T*.6)*80,1700,.75,true,.5)+shark(900,1100,.5,true);
   s+=ZAMP({x:540,y:1700,s:.75,shock:.5,noBlink:true,arms:[100,100],elbows:[60,60],tilt:Math.sin(T)*6})+bubblesUp(500,580,900,1200,8,9);
   return s+sticker(540,820,'¡TIBURONES!',110,RED,'#fff',-3,(lt-.3)/.3)}},
 {at:TW('golpea')-.1,tr:'zoom',cam:[[0,1.2,540,1300],[2,1.1,540,1260]],draw:(lt)=>{let s=underwater();const hit=Math.abs(Math.sin(lt*5));
   s+=shark(820-hit*30,1250,1.0,true,.8)+ZAMP({x:330,y:1850,s:.9,grit:1,arms:[20,95+hit*10],elbows:[10,-10]});
   s+=`<g transform="translate(600,1240)" opacity="${hit>.7?1:0}">${burst(0,0,110,'#fff36b',10)}${txt(0,30,'¡PAM!',80,RED,'Anton',14)}</g>`;
   return s+sticker(540,1700,'¡EN EL MORRO!',100,YEL,OUT,-3,(lt-(TW('morro')-TW('golpea')))/.3)}},
 {at:TW('vuelve')-.5,tr:'slide',cam:[[0,1.0,540,1150],[2.4,1.08,540,1200]],draw:(lt)=>{let s=underwater()+`<ellipse cx="540" cy="700" rx="260" ry="50" fill="#1a1424" opacity=".6"/>`+bulletsWater(9,2);
   s+=ZAMP({x:540,y:1880,s:.7,sweat:0,shock:.3,noBlink:true,arms:[60,60],elbows:[90,90]})+shark(200,1500,.45)+shark(900,1300,.4,true);
   return s+sticker(540,1600,'UNA Y OTRA VEZ',96,'#fff',OUT,-3,(lt-(TW('una',0)-TW('vuelve')+.5))/.3)}},
 {at:TW('Ni')-.1,tr:'flash',cam:[[0,1.15,540,1300],[1.4,1.05,540,1260]],draw:(lt)=>{let s=sky('g_day')+seaSurface(1350);
   s+=raft(540,1460,1.0,[{x:-90,o:{grit:1,arms:[20,20]}},{x:90,o:{smile:.4,hs:'short',hair:'#8a5a34',arms:[20,20]}}]);
   for(let i=0;i<14;i++)s+=`<circle cx="${300+rnd(i)*480}" cy="${1440+rnd(i+3)*50}" r="7" fill="${OUT}"/>`;
   return s+stamp(540,1100,'NI UNA BALA',(lt-.2)/.3,'#2a9a4a',110,-8)}},
 {at:TW('Cuarenta')-.1,tr:'iris',cam:[[0,1.0,540,1150],[3.6,1.08,540,1150]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#2a5a9a"/>`;
   for(let i=0;i<8;i++)s+=`<path d="M-200 ${800+i*140} q300 -20 600 0 t600 0 t600 0" stroke="#3a6ab0" stroke-width="6" fill="none"/>`;
   s+=`<circle cx="300" cy="1500" r="26" fill="${RED}" ${sw(5)}/>`+arrow([300,1500],[820,980],cl(lt/3),YEL,22)+`<path d="M820 980 q40 -40 90 -10 q-20 40 -90 10Z" fill="#7ab45a" ${sw(6)}/>`;
   return s+counterBox(540,1250,'47 DÍAS',null,(lt-.1)/.3)+sticker(540,1700,'+3.000 KM A LA DERIVA',76,YEL,OUT,-3,(lt-(TW('tres',1)-TW('Cuarenta')))/.3)}},
 {at:TW('tierra')-.5-.1,tr:'zoom',cam:[[0,1.0,540,1200],[1,1.08,540,1220]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1150,90);const e=TW('territorio')-TW('tierra')-.5;
   s+=`<path d="M200 1320 Q540 1150 900 1320Z" fill="#7ab45a" ${sw(8)}/>`+pine(400,1280,.3,'#2a7a3a')+pine(650,1270,.35,'#2a7a3a')+seaSurface(1320);
   if(lt>e)for(let i=0;i<3;i++)s+=person({x:420+i*110,y:1300,s:.18,skin:'#e9bb98',hat:'helmet',hatc:'#6a6a3a',coat:'#7a7a4a',cs:'uniform',pants:'#6a6a3a'});
   s+=raft(540,1600,.85,[{x:-80,o:{smile:lt<e?1:0,shock:lt>e?1:0,noBlink:true,arms:[150,20],elbows:[10,10]}},{x:80,o:{hs:'short',hair:'#8a5a34',smile:lt<e?1:0,shock:lt>e?1:0,noBlink:true,arms:[20,20]}}]);
   return s+(lt<e?sticker(540,820,'¡TIERRA!',110,'#3ad66b',OUT,-3,(lt-.3)/.3):sticker(540,820,'TERRITORIO ENEMIGO',96,RED,'#fff',-3,(lt-e)/.3))}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#c98a5a',hair:'#1a1414',hs:'short',coat:'#9b6bff',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('casa')-.3,tr:'slide',cam:[[0,1.0,540,1200],[3.6,1.1,540,1260]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,520,.7)+floor(1600,'g_wood');const p=TW('presidente')-TW('casa')+.3;
   s+=person({x:540,y:1900,s:.9,skin:'#e3b48e',hair:'#6a6a70',hs:'bun',fem:1,coat:'#5a3a5a',cs:'dress',sad:1,tear:1,arms:[20,130],elbows:[10,70]});
   s+=paper(820,1250,320,380,6,[.9,.7,.8],'',RED,1)+txt(820,1180,lt<p?'DESAPARECIDO':'PÉSAME',lt<p?40:56,RED,'Anton',0);
   return s+sticker(540,820,lt<p?'LE DAN POR MUERTO':'CARTA DEL PRESIDENTE',lt<p?96:84,'#fff',OUT,-3,(lt-.2)/.3)}},
 {at:TW('estaba')-.3,tr:'flash',cam:[[0,1.2,540,1300],[1.4,1.1,540,1260]],draw:(lt)=>{let s=sky('g_day')+rays(540,1100,'#fff6c8',.3,18,T*.4);
   s+=ZAMP({x:540,y:1900,s:1.0,smile:1,arms:[150,150],elbows:[20,20]});return s+stamp(540,1080,'¡VIVO!',(lt-.2)/.3,'#2a9a4a',140,-8)}},
 {at:TW('ochenta')-.4,tr:'iris',cam:[[0,1.0,540,1200],[3,1.1,540,1250],[5.6,1.0,540,1200]],draw:(lt)=>{let s=sky('g_polar')+snow(70,120,5)+mountains(1250,'#9cc6ee',true,4,.7)+snowGround(1500);
   for(let i=0;i<6;i++)s+=person({x:80+i*190,y:1520,s:.22,skin:['#f0c8a0','#e9bb98'][i%2],hair:'#1a1414',coat:['#e2393b','#3a7bd5','#3ad66b'][i%3],cs:'parka',arms:[150,20],smile:1});
   s+=ZAMP({x:540,y:1900,s:.95,hair:'#e0e0e6',hs:'short',coat:'#fff',cs:'parka',pants:'#3a3a48',walk:T*9,smile:1,arms:[20,165],elbows:[10,0],handR:`<g transform="translate(0,150) rotate(180)">${torch()}</g>`});
   const c=TW('junto')-TW('ochenta')+.4;
   return s+sticker(540,820,'1998 · 81 AÑOS',100,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,980,'ANTORCHA OLÍMPICA',64,'#fff',OUT,3,(lt-(TW('antorcha')-TW('ochenta')+.4))/.3)+sticker(540,1700,'JUNTO A SU ANTIGUO CAMPO',64,RED,'#fff',-2,(lt-c)/.3)}},
 {at:TW('¿Tú')-.25,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_day')+seaSurface(1500)+raft(540,1560,.6,[])+fin(240,1620,.6)+fin(860,1700,.5);s+=choice(540,760,'SALTAR AL AGUA','QUEDARTE',(lt-.3)/.3,82);return s}},
];

function snowGround(y){return `<path d="M-200 ${y} Q300 ${y-40} 600 ${y} T1300 ${y} V2200 H-200Z" fill="#eef6ff" ${sw(8)}/>`}
