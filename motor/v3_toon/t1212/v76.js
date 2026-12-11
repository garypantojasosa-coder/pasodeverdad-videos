// PV76 · Airey Neave: fuga de Colditz disfrazado de oficial alemán (5-1-1942) y la acusación de Núremberg (19-10-1945)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['escapó','castillo','vigilado','Hitler','disfrazado','oficial','alemán','Colditz','Cólditz','escapaban','Airey','Éiri','Neave','Niv','falso','pillaron','puerta','mejor','Tiñen','holandeses','uniformes','botones','insignias','plomo','teatro','trampilla','escenario','guardia','centinelas','Nadie','tren','Suiza','primer','Mándaselo','creer','mejor','Núremberg','acusación','celda','Göring','Guéring','disfraz','túnel'];
const HOOK={end:TW('Enero')-.05,y:150,lines:[['SE ESCAPÓ DEL CASTILLO',WHITE,88],['MÁS VIGILADO DE HITLER…',WHITE,92],['¡DISFRAZADO DE',YEL,116],['OFICIAL ALEMÁN!',YEL,116]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('pillaron'),.5,12],[TW('Nadie'),.3,6],[TW('Guéring'),.4,8]];

const NEAVE=o=>person(Object.assign({skin:'#f3d0b0',hair:'#6a4a2a',hs:'short',coat:'#8a7a4a',cs:'uniform',shirt:'#c8b88a',pants:'#6a5e3a',epaulet:'#6a5e3a'},o));
const FAKE=o=>person(Object.assign({skin:'#f3d0b0',hair:'#6a4a2a',hs:'short',hat:'officer',hatc:'#5e6a5e',coat:'#5e6a5e',cs:'uniform',shirt:'#d8dcd0',pants:'#4a524a',epaulet:'#c9c4a8'},o));
const DUTCH=o=>FAKE(Object.assign({skin:'#f0c8a0',hair:'#c9a050'},o));
const SENT=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a4a3a',hs:'short',hat:'helmet',hatc:'#5a6256',coat:'#68705f',cs:'coat',belt:'#2a2a22',shirt:'#5a6058',pants:'#4a5048'},o));
const PRIS=o=>person(Object.assign({skin:'#f2cfae',hair:'#4a3a2a',hs:'short',coat:'#7a7060',cs:'sweater',pants:'#4a4438'},o));
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function rifle(){return `<g transform="rotate(-8)"><rect x="-8" y="-40" width="16" height="250" rx="6" fill="#5a3a22" ${sw(5)}/><rect x="-5" y="-150" width="10" height="120" fill="#3a3a40" ${sw(4)}/></g>`}
function colditz(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-700 0 Q-500 -120 -380 -140 L420 -150 Q560 -120 720 0 V400 H-700Z" fill="${o.night?'#2a2e26':'#6a7a52'}" ${sw(9)}/>`;
  g+=`<path d="M-500 -140 V-620 L520 -620 V-150Z" fill="${o.night?'#b8b4a8':'#f1ece0'}" ${sw(10)}/><path d="M-540 -620 L-10 -860 L560 -620Z" fill="#b8452e" ${sw(10)}/>`;
  g+=`<rect x="-380" y="-780" width="170" height="640" fill="${o.night?'#aaa69a':'#e8e2d2'}" ${sw(9)}/><path d="M-410 -780 L-295 -960 L-180 -780Z" fill="#a63a26" ${sw(9)}/><rect x="-310" y="-1000" width="30" height="60" fill="#c9a23a" ${sw(5)}/>`;
  for(let r=0;r<4;r++)for(let c=0;c<9;c++){const wx=-460+c*105,wy=-560+r*100;if(wx>-400&&wx<-190)continue;g+=`<rect x="${wx}" y="${wy}" width="44" height="58" rx="8" fill="${o.night?(rnd(r*9+c)>.55?'#ffd98a':'#1a1a28'):'#3a4a5a'}" ${sw(5)}/>`}
  for(let r=0;r<5;r++)g+=`<rect x="-322" y="${-720+r*110}" width="56" height="70" rx="10" fill="${o.night&&r%2?'#ffd98a':'#2a2a3a'}" ${sw(5)}/>`;
  g+=`<path d="M40 -150 V-260 Q100 -330 160 -260 V-150Z" fill="#3a2a1a" ${sw(8)}/>`;
  return g+'</g>'}
function snowyGround(y){return `<rect x="-200" y="${y}" width="1500" height="${H-y+300}" fill="#e8eef8" ${sw(8)}/>`}
function stage(x,y,s,lt){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<rect x="-520" y="-80" width="1040" height="120" fill="#7a4a2a" ${sw(9)}/><path d="M-520 -80 H520" stroke="#a8703a" stroke-width="10"/>`;
  g+=`<path d="M-560 -760 Q-460 -420 -520 -80 L-380 -80 Q-420 -420 -360 -760Z" fill="#b8262a" ${sw(8)}/><path d="M560 -760 Q460 -420 520 -80 L380 -80 Q420 -420 360 -760Z" fill="#b8262a" ${sw(8)}/><path d="M-560 -780 H560 V-700 Q0 -640 -560 -700Z" fill="#9a1e22" ${sw(8)}/>`;
  return g+'</g>'}
function lampPost(x,y){return `<g transform="translate(${x},${y})"><rect x="-10" y="-420" width="20" height="420" fill="#2a2a30" ${sw(5)}/><path d="M-40 -440 H40 L26 -400 H-26Z" fill="#ffe08a" ${sw(5)}/></g><circle cx="${x}" cy="${y-410}" r="120" fill="#ffe08a" opacity=".3" filter="url(#glow)"/>`}
function gate(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-520" width="840" height="520" fill="#d8d2c2" ${sw(9)}/><path d="M-170 0 V-300 Q0 -420 170 -300 V0Z" fill="#1a1424" ${sw(9)}/><rect x="-440" y="-560" width="880" height="60" fill="#b8452e" ${sw(8)}/></g>`}
function pot(x,y,s,lt){return `<g transform="translate(${x},${y}) scale(${s})">${flames(0,60,.8,1)}<path d="M-150 -60 L150 -60 L120 60 L-120 60Z" fill="#4a4a52" ${sw(9)}/><ellipse cx="0" cy="-60" rx="150" ry="34" fill="#c8ccd4" ${sw(7)}/><ellipse cx="0" cy="-60" rx="110" ry="22" fill="#e8ecf4" opacity="${.6+.3*Math.sin(lt*6)}"/></g>`}
function button(x,y,r,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="${r}" fill="#c8ccd4" ${sw(6)}/><circle r="${r*.55}" fill="none" stroke="#8a8e96" stroke-width="5"/><circle cx="-8" cy="-6" r="5" fill="${OUT}"/><circle cx="8" cy="6" r="5" fill="${OUT}"/></g>`}
function bucket(x,y,s,lt,col){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-170 -120 L170 -120 L140 120 L-140 120Z" fill="#8a8e96" ${sw(9)}/><ellipse cx="0" cy="-120" rx="170" ry="40" fill="${col}" ${sw(8)}/>${[0,1,2].map(i=>`<circle cx="${-60+i*60+Math.sin(lt*4+i)*10}" cy="${-125-((lt*.8+i/3)%1)*80}" r="${10+i*3}" fill="${col}" opacity="${1-((lt*.8+i/3)%1)}" ${sw(3)}/>`).join('')}</g>`}
function coatHanging(x,y,s,col){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -40 L0 -70 Q30 -90 30 -70" fill="none" ${sw(6)}/><path d="M-120 -30 L120 -30 L150 260 L60 260 L60 120 L-60 120 L-60 260 L-150 260Z" fill="${col}" ${sw(8)}/><path d="M0 -30 V260" ${sw(5)}/>${[0,1,2,3].map(i=>`<circle cx="-24" cy="${10+i*60}" r="10" fill="#c8ccd4" ${sw(4)}/>`).join('')}</g>`}
function trainNight(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let c=0;c<3;c++){const cx=-700+c*460;g+=`<rect x="${cx}" y="-220" width="420" height="200" rx="14" fill="${c?'#5a2a2a':'#2a2a30'}" ${sw(8)}/>`+[0,1,2].map(i=>`<rect x="${cx+40+i*125}" y="-190" width="90" height="70" fill="#ffd98a" ${sw(5)}/>`).join('')+`<circle cx="${cx+90}" cy="-10" r="40" fill="#3a3a3a" ${sw(6)}/><circle cx="${cx+330}" cy="-10" r="40" fill="#3a3a3a" ${sw(6)}/>`}
  g+=`<rect x="680" y="-300" width="80" height="120" fill="#2a2a30" ${sw(7)}/>`+smoke(720,-320,6,3,'#c8c0c8');return g+'</g>'}
function swissFlag(x,y,s,lt){const wv=Math.sin(lt*4)*8;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="0" width="16" height="420" fill="#5a3a22" ${sw(5)}/><path d="M8 0 Q120 ${wv} 240 0 V220 Q120 ${220+wv} 8 220Z" fill="#e2262a" ${sw(7)}/><path d="M104 50 H144 V90 H184 V130 H144 V170 H104 V130 H64 V90 H104Z" fill="#fff"/></g>`}
function courthouse(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-480" y="-420" width="960" height="420" fill="#d8c8a8" ${sw(9)}/><path d="M-520 -420 L0 -600 L520 -420Z" fill="#8a6a4a" ${sw(9)}/>`;for(let r=0;r<2;r++)for(let c=0;c<8;c++)g+=`<rect x="${-430+c*112}" y="${-360+r*170}" width="60" height="110" rx="8" fill="#3a4a5a" ${sw(5)}/>`;return g+'</g>'}
function cellDoor(x,y,s,open=0){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-460" width="300" height="460" fill="#5a5a62" ${sw(9)}/><rect x="-60" y="-380" width="120" height="70" fill="#1a1424" ${sw(6)}/>${[0,1,2].map(i=>`<rect x="${-40+i*35}" y="-380" width="10" height="70" fill="#8a8a92"/>`).join('')}<circle cx="110" cy="-230" r="14" fill="#c9a23a" ${sw(5)}/></g>`}
function docs(x,y,s,p,label='ACUSACIÓN'){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)}) rotate(-6)"><rect x="-130" y="-170" width="260" height="340" fill="#fffdf2" ${sw(8)}/><text x="0" y="-110" text-anchor="middle" font-family="Anton" font-size="44" fill="${RED}">${label}</text>${[0,1,2,3,4].map(i=>`<rect x="-90" y="${-70+i*44}" width="${i%2?140:180}" height="12" fill="#8a7a62"/>`).join('')}</g>`}
function corridor(){return sky('g_wall')+`<path d="M-200 1500 L1300 1500 V2400 H-200Z" fill="#3a3440" ${sw(8)}/>`+lampCone(540,200,500,.55)}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1420],[2.4,1.04,540,1380],[4.6,1.1,540,1400]],draw:(lt)=>{let s=sky('g_night')+stars(70,900,4)+moon(860,980,60)+snow(40,120,5)+snowyGround(1640)+gate(540,1640,1.05)+lampPost(120,1640)+searchlight(950,1000,150+Math.sin(T*.8)*12,1400,.25);
   s+=SENT({x:880,y:1860,s:.62,flip:true,handR:`<g transform="translate(0,150)">${rifle()}</g>`,eyes:'squint'});
   s+=FAKE({x:400+Math.min(lt,4.6)*30,y:1880,s:.72,walk:T*7,sweat:1,shock:.3,noBlink:true,arms:[20,40],elbows:[10,10]});return s}},
 {at:TW('Enero')-.08,tr:'iris',cam:[[0,1.0,540,1200],[3,1.06,540,1220]],draw:(lt)=>{let s=sky('g_storm')+snow(80,160,2)+colditz(540,1700,.85)+snowyGround(1780);
   return s+sticker(540,1680,'ENERO DE 1942',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Castillo',1)-.1,tr:'slide',cam:[[0,1.25,540,1100],[3.6,1.0,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(60,800,7)+moon(880,460,60)+colditz(540,1720,.9,{night:1})+searchlight(160,1500,-30+Math.sin(T*.7)*20,1400,.3)+searchlight(940,1480,210+Math.sin(T*.6)*20,1400,.3);
   return s+sticker(540,820,'CASTILLO DE COLDITZ',96,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,1700,'PARA LOS QUE MÁS SE ESCAPABAN',54,'#fff',OUT,3,(lt-(TW('presos')-TW('Castillo',1)+.1))/.3)}},
 {at:TW('teniente')-.2,tr:'zoom',cam:[[0,1.2,540,1400],[2,1.05,540,1350]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-100" y="0" width="1300" height="${H}" fill="url(#p_brick)" opacity=".3"/>`+windowFrame(400,560,280,230,`<rect x="400" y="560" width="280" height="230" fill="#2a2e5a"/>`+`<g>${[0,1,2,3,4].map(i=>`<rect x="${410+i*58}" y="560" width="14" height="230" fill="#5a5560"/>`).join('')}</g>`)+floor(1560);
   s+=NEAVE({x:540,y:1880,s:.95,smile:.5,look:-.3,arms:[20,30],elbows:[10,20]});
   return s+sticker(540,1520,'AIREY NEAVE',100,YEL,OUT,-3,(lt-.6)/.3)+sticker(540,1660,'TENIENTE BRITÁNICO',58,'#fff',OUT,3,(lt-.9)/.3)}},
 {at:TW('ya')-.1,tr:'slide',cam:[[0,1.0,540,1300],[2.2,1.08,600,1320]],draw:(lt)=>{let s=sky('g_night')+stars(40,900,9)+snowyGround(1640)+gate(540,1640,1.05)+lampPost(960,1640);
   s+=person({x:400,y:1880,s:.75,skin:'#f3d0b0',hair:'#6a4a2a',hs:'short',hat:'officer',hatc:'#3a6a3a',coat:'#4a7a3a',cs:'uniform',pants:'#3a5a2a',epaulet:'#c9c4a8',walk:T*6,sweat:1,smile:.5});
   return s+sticker(540,820,'UNIFORME FALSO',100,'#fff',OUT,-3,(lt-.4)/.3)+sticker(320,1420,'¿VERDE?',70,RED,'#fff',6,(lt-1)/.3)}},
 {at:TW('pillaron')-.15,tr:'flash',cam:[[0,1.2,540,1500],[1.2,1.05,540,1450]],draw:(lt)=>{let s=sky('g_night')+snowyGround(1640)+gate(540,1640,1.05)+searchlight(540,700,90,1400,.5);
   s+=person({x:460,y:1880,s:.8,skin:'#f3d0b0',hair:'#6a4a2a',hs:'short',hat:'officer',hatc:'#3a6a3a',coat:'#4a7a3a',cs:'uniform',pants:'#3a5a2a',shock:1,sweat:1,noBlink:true,arms:[150,150],elbows:[20,20]});
   s+=SENT({x:780,y:1880,s:.8,flip:true,angry:true,arms:[100,20],elbows:[10,10]});
   return s+UST(540,720,'¡PILLADO!',(lt-.2)/.3,RED,130,-8)}},
 {at:TW('Esta')-.1,tr:'iris',cam:[[0,1.1,540,1450],[1.6,1.0,540,1400]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,560,.75)+floor(1560,'g_wood');
   s+=`<rect x="160" y="1380" width="760" height="40" fill="#8a5a34" ${sw(8)}/>`+paper(540,1300,420,200,-3,[.8,.6,.9],'PLAN',RED,1);
   s+=NEAVE({x:540,y:1960,s:.85,grit:1,angry:true,arms:[60,60],elbows:[90,90]});
   return s+sticker(540,800,'ESTA VEZ, MEJOR',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Tiñen')-.15,tr:'slide',cam:[[0,1.0,540,1350],[2.8,1.08,540,1380]],draw:(lt)=>{const u=cl((lt-.8)/1.2);const col=`rgb(${Math.round(lerp(58,94,u))},${Math.round(lerp(78,106,u))},${Math.round(lerp(122,94,u))})`;
   let s=sky('g_wall')+floor(1600,'g_wood')+bucket(320,1560,1,lt,col)+coatHanging(780,1400,1,col);
   const cz=TW('cosen')-TW('Tiñen')+.15;if(lt>cz){const nx=760+Math.sin(lt*10)*60;s+=`<g transform="translate(${nx},${1560+Math.cos(lt*10)*40}) rotate(30)"><rect x="-4" y="-80" width="8" height="160" fill="#d8dce4" ${sw(3)}/></g><path d="M${nx} 1560 Q900 1700 980 1600" fill="none" stroke="${YEL}" stroke-width="5"/>`}
   return s+sticker(540,800,'ABRIGOS HOLANDESES',88,'#fff',OUT,-3,(lt-.3)/.3)+sticker(540,960,'¡TEÑIDOS!',90,YEL,OUT,3,(lt-1)/.3)}},
 {at:TW('botones')-.15,tr:'zoom',cam:[[0,1.15,540,1400],[2.4,1.0,540,1350]],draw:(lt)=>{let s=sky('g_lab')+floor(1620,'g_wood')+lampCone(540,200,520,.6)+pot(330,1500,1,lt);
   for(let i=0;i<6;i++)s+=button(640+(i%3)*110,1380+Math.floor(i/3)*110,40,(lt-.6-i*.15)/.3);
   s+=`<g transform="translate(750,1640)">${[0,1].map(i=>`<rect x="${-120+i*140}" y="-30" width="100" height="44" rx="8" fill="#c9c4a8" ${sw(6)}/>`).join('')}</g>`;
   return s+sticker(540,800,'PLOMO FUNDIDO',104,YEL,OUT,-3,(lt-(TW('plomo')-TW('botones')+.15))/.3)}},
 {at:TW('Durante')-.1,tr:'iris',cam:[[0,1.0,540,1250],[2,1.06,540,1260]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,150,700,.6)+stage(540,1450,1,lt);
   s+=PRIS({x:420,y:1370,s:.55,talk:true,arms:[120,30],elbows:[30,10],coat:'#c84a6a',cs:'dress',fem:1,hs:'long',hair:'#e8c060'})+PRIS({x:680,y:1370,s:.55,arms:[30,140],elbows:[10,30],smile:1});
   for(let i=0;i<6;i++)s+=`<g transform="translate(${100+i*176},1880) scale(.42)">${head({skin:'#f2cfae',hair:['#4a3a2a','#7a5a32','#2a1a12'][i%3],smile:.8})}</g>`;
   return s+sticker(540,800,'TEATRO DE LOS PRESOS',90,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Niv',1)-.1,tr:'slide',cam:[[0,1.0,540,1300],[2.2,1.12,540,1450]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="1100" width="1500" height="60" fill="#7a4a2a" ${sw(9)}/>`+`<rect x="-200" y="1160" width="1500" height="1000" fill="#2a2024" ${sw(6)}/>`+lampCone(540,1160,380,.5);
   const op=cl((lt-1.2)/.5);s+=`<rect x="420" y="1090" width="240" height="80" fill="#1a1424" ${sw(6)}/><g transform="translate(420,1100) rotate(${-op*70})"><rect x="0" y="-10" width="240" height="22" fill="#8a5a34" ${sw(6)}/></g>`;
   s+=`<g transform="translate(0,${eo((lt-1.6)/1)*300})">`+FAKE({x:500,y:1500,s:.55,sweat:1,arms:[160,160],elbows:[10,10]})+DUTCH({x:620,y:1440,s:.5,sweat:1,arms:[160,160],elbows:[10,10]})+'</g>';
   return s+sticker(540,800,'UNA TRAMPILLA',100,YEL,OUT,-3,(lt-(TW('trampilla')-TW('Niv',1)+.1))/.3)+sticker(540,960,'BAJO EL ESCENARIO',70,'#fff',OUT,3,(lt-(TW('escenario')-TW('Niv',1)+.1))/.3)}},
 {at:TW('Atraviesan')-.1,tr:'iris',cam:[[0,1.15,400,1450],[1.6,1.0,540,1400]],draw:(lt)=>{let s=attic76();
   s+=FAKE({x:300+lt*90,y:1800,s:.62,walk:T*6,sweat:1,eyes:'squint',arms:[20,20],elbows:[10,10]})+DUTCH({x:130+lt*90,y:1800,s:.6,walk:T*6+1,sweat:1,arms:[20,20],elbows:[10,10]});
   return s+sticker(540,800,'EL CUERPO DE GUARDIA',90,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('pasan')-.2,tr:'slide',cam:[[0,1.0,540,1400],[2.2,1.1,620,1450]],draw:(lt)=>{let s=sky('g_night')+stars(60,900,3)+moon(200,500,60)+snow(40,120,8)+snowyGround(1600)+gate(820,1600,.8)+lampPost(560,1600);
   s+=SENT({x:980,y:1820,s:.62,flip:true,handR:`<g transform="translate(0,150)">${rifle()}</g>`,eyes:'squint'})+SENT({x:700,y:1820,s:.62,handR:`<g transform="translate(0,150)">${rifle()}</g>`});
   const u=lt;s+=FAKE({x:120+u*150,y:1880,s:.72,walk:T*6,sweat:1,arms:[20,20],elbows:[10,10]})+DUTCH({x:-20+u*150,y:1880,s:.7,walk:T*6+1,sweat:1});
   return s+sticker(540,800,'DELANTE DE LOS CENTINELAS',74,'#fff',OUT,-3,(lt-.4)/.3)}},
 {at:TW('Nadie')-.12,tr:'zoom',cam:[[0,1.0,540,1300],[1,1.05,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(40,1900,3)+rays(540,1200,'#fff6c8',.1,16,T*.3);
   s+=`<g transform="translate(300,1450) scale(.95)">${head({skin:'#f0c8a8',hat:'helmet',hatc:'#5a6256',eyes:'squint',smile:.2})}</g>`+`<g transform="translate(780,1450) scale(.95)">${head({skin:'#f3d0b0',hair:'#6a4a2a',hat:'officer',hatc:'#5e6a5e',sweat:1,smile:.6,look:-.6})}</g>`;
   return s+stamp(540,1720,'¡NADIE LES PARA!',(lt-.2)/.3,'#2a9a4a',96,-6)}},
 {at:TW('tren')-.3,tr:'slide',cam:[[0,1.0,540,1300],[2,1.05,540,1300]],draw:(lt)=>{const sz=TW('Suiza')-TW('tren')+.3;let s;
   if(lt<sz){s=sky('g_night')+stars(60,900,8)+moon(200,500,60)+snow(60,160,4)+`<path d="M-300 1500 H1400 V2400 H-300Z" fill="#e8eef8"/>`+`<path d="M-300 1520 H1400 M-300 1560 H1400" stroke="#8a8a92" stroke-width="10"/>`+trainNight(900-lt*300,1500,.9);return s+sticker(540,820,'EN TREN Y A PIE',100,YEL,OUT,-3,(lt-.2)/.3)}
   s=sky('g_dawn')+sun(540,1150,120)+mountains(1350,'#7a8ab0',true,3,1.1)+snowyGround(1560)+swissFlag(620,1150,1.3,lt);
   s+=FAKE({x:300,y:1840,s:.7,smile:1,arms:[160,160],elbows:[20,20],jump:true})+DUTCH({x:860,y:1840,s:.68,smile:1,arms:[150,20],elbows:[20,10]});
   return s+sticker(540,820,'¡SUIZA!',150,YEL,OUT,-3,(lt-sz)/.3)}},
 {at:TW('primer')-.45,tr:'flash',cam:[[0,1.05,540,1300],[2.4,1.0,540,1300]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1200,'#fff',.2,18,T*.3)+colditz(540,1780,.45)+snowyGround(1800);
   s+=NEAVE({x:540,y:1900,s:.9,smile:1,arms:[160,160],elbows:[20,20]});
   return s+UST(540,860,'EL PRIMER BRITÁNICO',(lt-.3)/.3,RED,84,-6)+sticker(540,980,'EN ESCAPAR DE COLDITZ',64,YEL,OUT,3,(lt-.7)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a6ad0',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Pero')-.1,tr:'slide',cam:[[0,1.0,540,1250],[2.6,1.06,540,1260]],draw:(lt)=>{let s=sky('g_day')+clouds(380,'#fff',.85,4,14,2)+courthouse(540,1560,1)+`<rect x="-200" y="1560" width="1500" height="800" fill="#8a8a8a" ${sw(8)}/>`;
   return s+calendarPages(540,950,'1945')+sticker(540,1700,'LO MEJOR LLEGÓ DESPUÉS',70,YEL,OUT,-3,(lt-.5)/.3)}},
 {at:TW('Núremberg')-.25,tr:'iris',cam:[[0,1.0,540,1350],[3.4,1.08,620,1380]],draw:(lt)=>{let s=corridor();for(let i=0;i<4;i++)s+=cellDoor(120+i*290,1500,.75);
   s+=NEAVE({x:200+lt*90,y:1880,s:.72,walk:T*5,smile:.4,hat:'officer',hatc:'#8a7a4a',arms:[20,60],elbows:[10,70],handR:`<g transform="translate(0,140) scale(.45)">${docs(0,0,1,1)}</g>`});
   return s+sticker(540,800,'NÚREMBERG',120,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'ENTREGA LA ACUSACIÓN',70,'#fff',OUT,3,(lt-(TW('acusación')-TW('Núremberg')+.25))/.3)}},
 {at:TW('celda')-.55,tr:'zoom',cam:[[0,1.15,540,1350],[1.2,1.05,540,1350]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,200,420,.5)+floor(1600);
   s+=person({x:540,y:1880,s:.85,skin:'#e8c0a0',hair:'#5a4a3a',hs:'bald',coat:'#5a5a5a',cs:'sweater',pants:'#3a3a3a',sad:true,look:.4})+docs(820,1300,.9,cl((lt-.2)/.3));
   for(let i=0;i<9;i++)s+=`<rect x="${20+i*125}" y="-100" width="26" height="2200" fill="#4a4550" ${sw(6)}/>`;
   return s+sticker(540,800,'EN SU CELDA',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('También')-.1,tr:'flash',cam:[[0,1.2,540,1300],[1,1.05,540,1350]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,200,500,.6)+floor(1600);
   s+=person({x:420,y:1900,s:.9,skin:'#f0c8a8',hair:'#6a5a4a',hs:'short',coat:'#8a8e98',cs:'uniform',shirt:'#d8dce4',pants:'#6a6e78',epaulet:'#c9a23a',shock:1,swell:.5,noBlink:true,arms:[40,90],elbows:[10,60]});
   s+=docs(760,1350,1,cl((lt-.1)/.3));
   return s+UST(540,720,'EL N.º 2 DE HITLER',(lt-.15)/.3,RED,96,-6)}},
 {at:TW('habrías')-.45,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,5)+colditz(540,1900,.5,{night:1});s+=choice(540,760,'EL DISFRAZ','EL TÚNEL',(lt-.3)/.3,92);return s}},
];
function attic76(){return sky('g_wall')+`<path d="M-200 600 L540 260 L1300 600 V2200 H-200Z" fill="#3a2e30" ${sw(8)}/>`+[0,1,2,3].map(i=>`<path d="M${100+i*260} 560 L${100+i*260} 2200" stroke="#2a2024" stroke-width="22"/>`).join('')+lampCone(700,300,380,.45)+floor(1640,'g_wood')}
