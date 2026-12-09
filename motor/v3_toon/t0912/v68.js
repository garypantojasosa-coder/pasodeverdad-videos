// PV68 · Wilm Hosenfeld y Władysław Szpilman (Varsovia, noviembre de 1944)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['alemán','pianista','escondido','comida','Varsovia','ruinas','Vuadísuaf','Shpílman','años','desván','noche','descubre','capitán','Vilm','Jósenfeld','piano','temblando','nocturno','Chopén','delatarle','semanas','pan','mermelada','abrigo','frío','nombre','Mándaselo','creer','cinco','ayudarle','murió','preso','Justo','Naciones','ayudarle'];
const HOOK={end:TW('Varsovia')-.05,y:170,lines:[['UN OFICIAL ALEMÁN',WHITE,104],['LO ENCONTRÓ ESCONDIDO…',WHITE,92],['¡Y LE TRAJO COMIDA!',YEL,108]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[TW('descubre'),.35,10]];

const SZP=o=>person(Object.assign({skin:'#ead2b8',hair:'#2a1a12',hs:'messy',beard:'#3a2a1a',coat:'#5a5048',cs:'coat',belt:'#3a3028',shirt:'#c8c0b0',pants:'#3a3430'},o));
const HOS=o=>person(Object.assign({skin:'#f0c8a8',hair:'#8a7050',hs:'short',hat:'officer',hatc:'#6a7068',coat:'#6a7068',cs:'coat',belt:'#2a2a22',shirt:'#5a6058',pants:'#4a5048'},o));
function ruins(y,col='#4a3a40',seed=1){let s='';let x=-200,i=0;while(x<1300){const w=140+rnd(i+seed)*140,h=260+rnd(i+seed+3)*420;
  s+=`<path d="M${x} ${y} V${y-h} L${x+w*.3} ${y-h+60} L${x+w*.5} ${y-h-30} L${x+w*.75} ${y-h+90} L${x+w} ${y-h+20} V${y}Z" fill="${col}" ${sw(7)}/>`;
  for(let r=0;r<3;r++)for(let c=0;c<2;c++)if(rnd(i*9+r*3+c+seed)>.3)s+=`<rect x="${x+20+c*(w/2)}" y="${y-h+120+r*110}" width="${w/2-40}" height="60" fill="#1a1424"/>`;x+=w+10;i++}return s}
function rubble(y,n=14,seed=2){let s='';for(let i=0;i<n;i++){const x=rnd(i+seed)*1300-100,w=60+rnd(i+seed+1)*120;s+=`<path d="M${x} ${y} l${w*.3} ${-w*.5} l${w*.4} ${w*.1} l${w*.3} ${w*.4}Z" fill="${['#6a5a5a','#5a4a4a','#7a6a62'][i%3]}" ${sw(5)}/>`}return s}
function piano(x,y,s,keysGlow=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-320" y="-520" width="640" height="420" rx="16" fill="#2a1a14" ${sw(9)}/><rect x="-280" y="-480" width="560" height="200" rx="10" fill="#3a2a20" ${sw(5)}/><rect x="-340" y="-110" width="680" height="90" fill="#2a1a14" ${sw(8)}/><rect x="-320" y="-110" width="640" height="54" fill="#fffdf2" ${sw(5)}/>`;
  for(let i=0;i<22;i++)g+=`<path d="M${-320+i*29} -110 V-56" stroke="${OUT}" stroke-width="3"/>`+(i%7!==2&&i%7!==6?`<rect x="${-304+i*29}" y="-110" width="16" height="32" fill="${OUT}"/>`:'');
  g+=`<rect x="-300" y="-20" width="40" height="300" fill="#2a1a14" ${sw(6)}/><rect x="260" y="-20" width="40" height="300" fill="#2a1a14" ${sw(6)}/>`;
  if(keysGlow)g+=`<rect x="-320" y="-110" width="640" height="54" fill="#fff6a0" opacity="${.3*keysGlow}"/>`;return g+'</g>'}
function bread(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="60" fill="#c98a3a" ${sw(7)}/><path d="M-60 -40 q10 30 0 60 M0 -50 q10 40 0 80 M60 -40 q10 30 0 60" stroke="#8a5a20" stroke-width="7" fill="none"/></g><g transform="translate(${x+170*s},${y+10*s}) scale(${s})"><rect x="-50" y="-80" width="100" height="120" rx="14" fill="#c0392b" ${sw(7)}/><rect x="-56" y="-100" width="112" height="30" rx="6" fill="#e8dcc0" ${sw(6)}/><rect x="-36" y="-50" width="72" height="44" fill="#fff" ${sw(4)}/></g>`}
function flashlight(x,y,ang,len=1100,op=.45){return `<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0 -16 L${len} -230 L${len} 230 L0 16Z" fill="#fff6c8" opacity="${op}"/><rect x="-60" y="-18" width="60" height="36" rx="8" fill="#3a3a40" ${sw(5)}/></g>`}
function attic(){return sky('g_wall')+`<path d="M-200 600 L540 200 L1300 600 V2200 H-200Z" fill="#3a2e30" ${sw(8)}/><path d="M-200 600 L540 200 L1300 600" fill="none" stroke="#5a4038" stroke-width="40"/>`+[0,1,2,3].map(i=>`<path d="M${100+i*260} ${560-i*0} L${100+i*260} 2200" stroke="#2a2024" stroke-width="22"/>`).join('')+`<path d="M640 330 L800 420 L760 520 L600 440Z" fill="#0b0f2e" ${sw(6)}/>`+stars(8,500,2)+floor(1620,'g_wood')}

const SCENES=[
 {at:0,cam:[[0,1.32,560,1420],[2.4,1.22,560,1400],[4.8,1.28,560,1410]],draw:(lt)=>{let s=attic()+flashlight(880,1160,160,1000,.4)+rubble(1640,8,4);
   s+=`<g opacity=".95">${SZP({x:330,y:1880,s:.85,shock:.9,noBlink:true,sweat:1,tremble:.6,arms:[110,110],elbows:[90,90]})}</g>`;
   s+=HOS({x:800,y:1900,s:.95,flip:true,smile:.2,arms:[20,95],elbows:[10,0],handR:`<g transform="translate(0,150) rotate(-90)">${bread(0,0,.5)}</g>`});
   return s}},
 {at:TW('Varsovia')-.05,tr:'iris',cam:[[0,1.0,540,1150],[3.2,1.1,540,1180]],draw:(lt)=>{let s=sky('g_night')+stars(60,900)+moon(820,700,70)+ruins(1500,'#2a2030',3)+ruins(1650,'#3a2e36',7)+smoke(300,1300,5,2,'#4a4450')+smoke(800,1350,5,6,'#4a4450')+snow(50,90,3);
   return s+floor(1650,'g_floor')+sticker(540,820,'VARSOVIA',110,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'NOVIEMBRE DE 1944',70,'#fff',OUT,3,(lt-1)/.3)}},
 {at:TW('ciudad')-.2,tr:'slide',cam:[[0,1.15,540,1300],[1.8,1.0,540,1250]],draw:(lt)=>{let s=sky('g_storm')+ruins(1550,'#5a4a50',11)+rubble(1560,16,5)+smoke(540,1300,6,3,'#3a3440')+snow(50,90,5);
   return s+floor(1600,'g_floor')+rubble(1700,10,9)+stamp(540,1100,'EN RUINAS',(lt-.3)/.3,RED,110,-8)}},
 {at:TW('Vuadísuaf')-.1,tr:'zoom',cam:[[0,1.25,540,1300],[3.8,1.12,540,1260]],draw:(lt)=>{let s=sky('g_wall')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+notes(540,1100,6,2)+floor(1650);
   s+=SZP({x:540,y:1900,s:1.05,sad:1,arms:[20,20]});
   return s+sticker(540,1440,'WŁADYSŁAW SZPILMAN',86,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1600,'PIANISTA · AÑOS ESCONDIDO',58,'#fff',OUT,2,(lt-1.4)/.3)}},
 {at:TW('Vive')-.1,tr:'iris',cam:[[0,1.0,540,1250],[1.5,1.08,540,1300],[3.2,1.0,560,1250]],draw:(lt)=>{let s=attic()+`<path d="M600 440 L380 1620 L980 1620 L760 520Z" fill="#bfd6ff" opacity=".12"/>`;
   const n=TW('sale')-TW('Vive');
   if(lt<n)s+=SZP({x:540,y:1880,s:.85,sad:1,arms:[60,60],elbows:[100,100],headDy:20});
   else{s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#05020a" opacity=".45"/>`+SZP({x:200+(lt-n)*220,y:1880,s:.8,walk:T*7,look:1,sweat:1,arms:[20,95],elbows:[10,0],handR:`<g transform="translate(0,150)"><rect x="-14" y="-60" width="28" height="60" fill="#f3e9d2" ${sw(4)}/>${flames(0,-60,.25,1)}</g>`})}
   return s+sticker(540,820,lt<n?'SOLO EN UN DESVÁN':'DE NOCHE, A BUSCAR COMIDA',lt<n?96:72,YEL,OUT,-3,(lt-(lt<n?.3:n+.1))/.3)}},
 {at:TW('noche',1)-.4,tr:'flash',cam:[[0,1.0,540,1250],[1.2,1.18,440,1300]],draw:(lt)=>{let s=attic()+`<rect x="-200" y="-200" width="1500" height="2400" fill="#05020a" opacity=".5"/>`;const d=TW('descubre')-TW('noche',1)+.4;
   if(lt>d)s+=flashlight(1100,1100,170,1100,.5);
   s+=SZP({x:400,y:1880,s:.9,shock:lt>d?1:.2,noBlink:lt>d,tremble:lt>d?.8:0,sweat:lt>d?1:0,arms:[lt>d?150:30,lt>d?150:30],elbows:[20,20]});
   return s+(lt>d?exclaim(400,920,(lt-d)/.3,'!')+sticker(540,1680,'¡LE DESCUBREN!',100,RED,'#fff',-3,(lt-d-.1)/.3):'')}},
 {at:TW('capitán')-.3,tr:'zoom',cam:[[0,1.25,540,1300],[3,1.12,540,1260]],draw:(lt)=>{let s=sky('g_storm')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+ruins(1650,'#3a3036',13)+snow(40,80,6);
   s+=HOS({x:540,y:1900,s:1.05,eyes:'open',smile:0,arms:[20,20]});
   return s+sticker(540,1440,'WILM HOSENFELD',100,YEL,OUT,-3,(lt-(TW('Vilm')-TW('capitán')+.3))/.3)+sticker(540,1600,'CAPITÁN ALEMÁN',66,'#fff',OUT,2,(lt-.3)/.3)}},
 {at:TW('pregunta')-.3,tr:'slide',cam:[[0,1.0,540,1250],[3,1.06,540,1260]],draw:(lt)=>{let s=attic()+lampCone(540,240,560,.5);const r=TW('Soy')-TW('pregunta')+.3;
   s+=SZP({x:300,y:1880,s:.85,sweat:1,tremble:.4,sad:1,talk:lt>r,arms:[30,30]})+HOS({x:790,y:1900,s:.9,flip:true,talk:lt<r,arms:[20,30]});
   return s+bubble(700,900,'¿A QUÉ TE DEDICAS?',(lt-.2)/.3,52,'right')+bubble(380,1060,'SOY PIANISTA',(lt-r)/.3,58,'left')}},
 {at:TW('hasta')-.4,tr:'iris',cam:[[0,1.0,540,1250],[2,1.1,540,1300]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="500" width="1500" height="1200" fill="#4a3a40"/>`+windowFrame(140,620,300,380,`<rect x="140" y="620" width="300" height="380" fill="#0b0f2e"/>`+moon(300,760,40))+rubble(1620,6,3)+floor(1620,'g_wood');
   s+=piano(620,1660,.9)+HOS({x:300,y:1900,s:.8,arms:[20,80],elbows:[10,0]})+SZP({x:900,y:1900,s:.7,sad:1,flip:true,arms:[20,20]});
   return s+sticker(540,820,'Y LE LLEVA A UN PIANO',84,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('temblando')-.9,tr:'flash',cam:[[0,1.15,540,1350],[3.2,1.05,540,1300]],draw:(lt)=>{let s=sky('g_night')+rays(540,700,'#bfd6ff',.12,16,T*.2)+`<rect x="-200" y="900" width="1500" height="800" fill="#3a2e36"/>`+floor(1650,'g_wood');
   s+=piano(540,1640,1.0,1)+`<g transform="translate(0,-200)">${SZP({x:540,y:2000,s:.85,tremble:.5,sweat:1,eyes:'closed',arms:[50,50],elbows:[70,70],headDy:0})}</g>`+notes(540,1100,8,5);
   return s+sticker(540,820,'NOCTURNO DE CHOPIN',90,YEL,OUT,-3,(lt-(TW('nocturno')-TW('temblando')+.9))/.3)}},
 {at:TW('decide')-.6,tr:'zoom',cam:[[0,1.3,540,1300],[2.2,1.18,540,1280]],draw:(lt)=>{let s=sky('g_night')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+notes(300,1200,4,9);
   s+=HOS({x:540,y:1900,s:1.05,sad:1,smile:0,eyes:'open',arms:[20,20]});
   return s+stamp(540,1740,'NO LE DELATA',(lt-.6)/.3,'#2a9a4a',100,-8)}},
 {at:TW('Durante')-.1,tr:'iris',cam:[[0,1.0,540,1250],[3.2,1.12,540,1350]],draw:(lt)=>{let s=attic()+lampCone(540,240,500,.5);
   s+=SZP({x:280,y:1880,s:.8,smile:.6,arms:[20,20]})+HOS({x:820,y:1900,s:.85,flip:true,smile:.4,arms:[20,70],elbows:[10,10]})+bread(500,1560,.9);
   return s+sticker(540,820,'DURANTE SEMANAS',96,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,1700,'PAN Y MERMELADA',86,YEL,OUT,3,(lt-(TW('pan')-TW('Durante')))/.3)}},
 {at:TW('antes')-.3,tr:'slide',cam:[[0,1.0,540,1250],[3,1.1,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(40,900)+ruins(1550,'#2a2030',5)+snow(80,140,7)+floor(1620,'g_floor');
   const g=cl((lt-1)/1);
   s+=SZP({x:300,y:1880,s:.85,coat:g>.5?'#6a7068':'#5a5048',smile:g>.5?.5:0,sad:g<.5,arms:[20,20]})+HOS({x:800,y:1900,s:.9,flip:true,coat:'#5a6058',cs:'uniform',arms:[20,g<1?70:20],elbows:[10,10]});
   if(g<1)s+=`<g transform="translate(${640-g*300},1500) scale(${1-g*.3})"><path d="M-80 -120 L80 -120 L110 160 L-110 160Z" fill="#6a7068" ${sw(7)}/></g>`;
   return s+sticker(540,820,'LE DEJA SU ABRIGO',96,YEL,OUT,-3,(lt-(TW('abrigo')-TW('antes')+.3))/.3)}},
 {at:TW('nunca')-.3,tr:'iris',cam:[[0,1.0,540,1250],[2,1.08,540,1280]],draw:(lt)=>{let s=sky('g_night')+ruins(1550,'#2a2030',8)+snow(80,140,9)+floor(1620,'g_floor');
   s+=`<g opacity="${1-cl(lt/2)*.5}">${HOS({x:700+lt*120,y:1880,s:.8,walk:T*8,arms:[20,20]})}</g>`+SZP({x:240,y:1880,s:.75,coat:'#6a7068',look:1,arms:[20,20]});
   return s+exclaim(700,980,(lt-.3)/.3,'?')+sticker(540,1700,'NUNCA LE DICE SU NOMBRE',70,'#fff',OUT,-3,(lt-.3)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#c98a3a',hs:'wavy',fem:1,coat:'#e2393b',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('tardó')-.7,tr:'slide',cam:[[0,1.0,540,1250],[2.8,1.1,540,1280]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,520,.7)+floor(1620,'g_wood');
   s+=SZP({x:330,y:1900,s:.85,beard:null,hair:'#3a2a1a',hs:'short',coat:'#2e3a5a',cs:'suit',tie:'#8a2a2a',shirt:'#fff',pants:'#2e3a5a',shock:.5,noBlink:true,arms:[20,120],elbows:[10,70]});
   s+=paper(780,1250,340,420,5,[.9,.7,.8,.6],'1950',RED,1)+txt(780,1330,'HOSENFELD',52,OUT,'Anton',0);
   return s+sticker(540,820,'5 AÑOS DESPUÉS',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Intentó')-.2,tr:'iris',cam:[[0,1.0,540,1250],[4,1.1,540,1280]],draw:(lt)=>{let s=sky('g_polar')+snow(90,140,4)+barbed(1240,'#4a4a52')+`<path d="M-200 1500 Q540 1460 1300 1500 V2200 H-200Z" fill="#eef6ff" ${sw(8)}/>`;
   for(let i=0;i<3;i++)s+=`<rect x="${120+i*320}" y="1300" width="240" height="200" fill="#6a5a4a" ${sw(7)}/><path d="M${100+i*320} 1300 L${240+i*320} 1200 L${380+i*320} 1300Z" fill="#eef6ff" ${sw(7)}/>`;
   s+=`<g transform="translate(540,1700)"><rect x="-20" y="-60" width="40" height="80" fill="#f3e9d2" ${sw(5)}/>${flames(0,-60,.3,2)}</g>`;
   return s+sticker(540,820,'INTENTÓ AYUDARLE…',90,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,980,'MURIÓ PRESO EN 1952',76,RED,'#fff',3,(lt-(TW('murió')-TW('Intentó')+.2))/.3)}},
 {at:TW('Hoy')-.15,tr:'flash',cam:[[0,1.0,540,1250],[2,1.1,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1050,130)+rays(540,1050,'#fff',.2,18,T*.3)+`<path d="M-200 1550 Q540 1500 1300 1550 V2200 H-200Z" fill="#7ab45a" ${sw(8)}/>`;
   s+=`<g transform="translate(540,1560)"><rect x="-30" y="-300" width="60" height="300" fill="#6a4a2a" ${sw(7)}/><circle cx="0" cy="-380" r="170" fill="#3a8a4a" ${sw(8)}/><circle cx="-120" cy="-300" r="110" fill="#3a8a4a" ${sw(8)}/><circle cx="120" cy="-300" r="110" fill="#3a8a4a" ${sw(8)}/></g>`;
   return s+sticker(540,820,'JUSTO ENTRE LAS NACIONES',78,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('¿Tú')-.25,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900)+piano(540,1800,.6)+notes(540,1400,5,3);s+=choice(540,760,'DELATARLE','AYUDARLE',(lt-.3)/.3,86);return s}},
];
