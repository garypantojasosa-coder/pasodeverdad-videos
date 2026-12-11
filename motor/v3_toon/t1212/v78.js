// PV78 · Elisabeth Vincken: Nochebuena de 1944, 3 americanos y 4 alemanes a la misma mesa (Hürtgen)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['Escondía','soldados','americanos','Nochebuena','llamaron','puerta','alemanes','cabaña','bosque','Bélgica','Elisabeth','Vínken','Fritz','perdidos','herido','pasar','llaman','otra','enemigo','traición','dispara','armas','fuera','leña','enemigos','misma','mesa','medicina','cura','sopa','gallina','Mándaselo','creer','mapa','camino','buscándolos','encontró','abrir'];
const HOOK={end:TW('Mil')-.05,y:150,lines:[['ESCONDÍA A 3 AMERICANOS',WHITE,82],['EN NOCHEBUENA…',WHITE,104],['¡Y LLAMARON',YEL,116],['4 ALEMANES!',YEL,128]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('llaman'),.5,10],[TW('traición'),.4,8]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const ELI=o=>person(Object.assign({skin:'#f3d0b0',hair:'#7a5232',hs:'bun',fem:1,coat:'#6a2a3a',cs:'dress',pants:'#4a2a32',shoes:'#2a1d18'},o));
const FRITZ=o=>person(Object.assign({skin:'#f6d6b8',hair:'#c99a50',hs:'messy',coat:'#3a6a9a',cs:'sweater',pants:'#3a3a4a'},o));
const USA=o=>person(Object.assign({skin:'#f2cfae',hair:'#7a5a32',hs:'short',hat:'helmet',hatc:'#5a6a3a',coat:'#7a7a4a',cs:'coat',belt:'#5a4a2a',shirt:'#c8b888',pants:'#6a6a42'},o));
const GER=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a4a3a',hs:'short',hat:'helmet',hatc:'#5a6256',coat:'#68705f',cs:'coat',belt:'#2a2a22',shirt:'#5a6058',pants:'#4a5048'},o));
const WOUND={patches:true,sad:true,eyes:'squint',arms:[40,20],elbows:[120,10]};
function rifleV(x,y,rot){return `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-9" y="-300" width="18" height="300" rx="6" fill="#5a3a22" ${sw(5)}/><rect x="-6" y="-420" width="12" height="140" fill="#3a3a40" ${sw(4)}/></g>`}
function forest(night=1){let s=sky(night?'g_night':'g_dawn')+(night?stars(90,900,2)+moon(860,420,70):sun(800,700,110,'#fff3c8'));
  s+=mountains(1250,night?'#2a2a5a':'#8a9ac0',true,4,.7);for(let i=0;i<7;i++)s+=pine(-60+i*190,1330+(i%2)*30,1.0,night?'#173a2a':'#2a5a3a',true);
  s+=`<rect x="-200" y="1480" width="1500" height="900" fill="#e8eef8" ${sw(8)}/>`+[...Array(8)].map((_,i)=>`<ellipse cx="${rnd(i+3)*1080}" cy="${1560+rnd(i+7)*300}" rx="${80+rnd(i)*80}" ry="16" fill="#cfd9ea"/>`).join('');
  return s+snow(70,110,3)}
function cabin(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  if(o.glow)g+=`<circle cx="0" cy="-200" r="420" fill="#ffd98a" opacity=".25" filter="url(#glow2)"/>`;
  g+=`<rect x="-380" y="-380" width="760" height="380" fill="#7a4a2a" ${sw(9)}/>`;for(let i=1;i<7;i++)g+=`<path d="M-380 ${-i*54} H380" stroke="#5a3218" stroke-width="7"/>`;
  g+=`<path d="M-460 -360 L0 -640 L460 -360 Z" fill="#5a3a2a" ${sw(10)}/><path d="M-470 -350 Q-300 -400 0 -650 Q300 -400 470 -350 Q300 -380 0 -600 Q-300 -380 -470 -350Z" fill="#fff" ${sw(7)}/>`;
  g+=`<rect x="200" y="-720" width="80" height="160" fill="#6a5a52" ${sw(8)}/>`+smoke(240,-740,5,2,'#8a8a9a');
  g+=`<rect x="-300" y="-280" width="170" height="140" fill="#ffd98a" ${sw(8)}/><path d="M-215 -280 V-140 M-300 -210 H-130" ${sw(7)}/>`;
  const op=o.open||0;g+=`<rect x="20" y="-300" width="170" height="300" fill="${op?'#ffe7a3':'#3a2414'}" ${sw(8)}/>`;
  if(op)g+=`<path d="M20 -300 L${20-op*120} -330 L${20-op*120} 30 L20 0Z" fill="#6a3a1a" ${sw(7)}/><path d="M190 0 L360 220 L-150 220 L20 0Z" fill="#ffe7a3" opacity=".35"/>`;
  else g+=`<circle cx="160" cy="-150" r="12" fill="#c9a23a" ${sw(4)}/>`;
  return g+'</g>'}
function interior(){let s=sky('g_wallw');for(let i=1;i<20;i++)s+=`<path d="M-100 ${i*90} H1200" stroke="#3a2a1a" stroke-width="6" opacity=".5"/>`;
  s+=windowFrame(90,520,230,200,`<rect x="90" y="520" width="230" height="200" fill="#1a2050"/>`+[0,1,2,3,4,5].map(i=>`<circle cx="${100+((i*47+T*20)%220)}" cy="${530+((i*61+T*60)%190)}" r="5" fill="#fff"/>`).join(''));
  s+=`<g transform="translate(900,1380)"><rect x="-150" y="-260" width="300" height="260" fill="#8a6a5a" ${sw(8)}/><rect x="-100" y="-180" width="200" height="180" fill="#2a1a14" ${sw(6)}/>${flames(0,0,.6,2)}</g>`;
  s+=floor(1500,'g_wood')+`<circle cx="540" cy="700" r="500" fill="#ffd98a" opacity=".18" filter="url(#glow2)"/>`;return s}
function xtree(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-18" y="-40" width="36" height="60" fill="#5a3a22" ${sw(5)}/>`;
  [[0,-320,90],[0,-220,130],[0,-110,170]].forEach(([a,b,w])=>g+=`<path d="M${a} ${b-110} L${w} ${b+20} L${-w} ${b+20}Z" fill="#2a6a3a" ${sw(7)}/>`);
  for(let i=0;i<6;i++){const cx=-100+i*40,cy=-90-(i%3)*100;g+=`<rect x="${cx-5}" y="${cy-26}" width="10" height="26" fill="#fff" ${sw(3)}/><path d="M${cx} ${cy-30} q8 -12 0 -24 q-8 12 0 24" fill="#ffb347" opacity="${.7+.3*Math.sin(T*9+i)}"/>`}
  return g+'</g>'}
function table(x,y,w=700){return `<g transform="translate(${x},${y})"><rect x="${-w/2}" y="-30" width="${w}" height="44" rx="10" fill="#8a5a34" ${sw(8)}/><path d="M${-w/2+40} 14 V200 M${w/2-40} 14 V200" ${sw(18)}/><path d="M${-w/2+10} -30 H${w/2-10}" stroke="#fff" stroke-width="10" opacity=".5"/></g>`}
function bowl(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50 -10 Q0 60 50 -10Z" fill="#e8dcc8" ${sw(6)}/><ellipse cx="0" cy="-10" rx="50" ry="12" fill="#e0a040" ${sw(5)}/>${[0,1].map(i=>`<path d="M${-14+i*24} ${-24-((T*.7+i*.5)%1)*60} q10 -14 0 -28" fill="none" stroke="#fff" stroke-width="5" opacity="${1-((T*.7+i*.5)%1)}"/>`).join('')}</g>`}
function soupPot(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160 -100 L160 -100 L140 80 L-140 80Z" fill="#3a3a42" ${sw(9)}/><ellipse cx="0" cy="-100" rx="160" ry="36" fill="#e0a040" ${sw(7)}/><path d="M-30 -110 q30 -50 70 -10" fill="#f0d8a8" ${sw(5)}/>${[0,1,2].map(i=>`<path d="M${-60+i*60} ${-140-((T*.6+i/3)%1)*160} q20 -24 0 -48 q-20 -24 0 -48" fill="none" stroke="#fff" stroke-width="8" opacity="${.8*(1-((T*.6+i/3)%1))}"/>`).join('')}</g>`}
function woodpile(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let r=0;r<4;r++)for(let c=0;c<6-r;c++)g+=`<circle cx="${-250+r*50+c*100}" cy="${-50-r*86}" r="48" fill="#a06a3a" ${sw(7)}/><circle cx="${-250+r*50+c*100}" cy="${-50-r*86}" r="22" fill="#d8a870"/>`;
  g+=`<path d="M-320 -380 Q0 -420 320 -380" stroke="#fff" stroke-width="30" stroke-linecap="round" fill="none"/>`;return g+'</g>'}
function mapSheet(x,y,s,p){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)}) rotate(-4)"><rect x="-200" y="-140" width="400" height="280" fill="#f3e6c0" ${sw(8)}/><path d="M-200 -50 L-60 -100 L40 -20 L200 -80 M-150 140 L-80 30 L60 60 L120 -140" stroke="#7aa0c8" stroke-width="10" fill="none"/><path d="M-140 90 Q-40 -10 60 20 T150 -90" stroke="${RED}" stroke-width="10" fill="none" stroke-dasharray="20 14"/><circle cx="150" cy="-90" r="16" fill="${RED}" ${sw(5)}/></g>`}
function photo(x,y,s,rot,inner){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-150" y="-120" width="300" height="240" fill="#f4ecd8" ${sw(7)}/><rect x="-125" y="-95" width="250" height="160" fill="#b8a888"/>${inner||''}</g>`}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1500],[2.5,1.04,540,1470],[5,1.1,540,1500]],draw:(lt)=>{let s=forest()+cabin(560,1640,1.05,{glow:1});
   for(let i=0;i<4;i++)s+=GER({x:160+i*120,y:1880+(i%2)*30,s:.5,flip:false,sweat:i===0?1:0,arms:[20,i===3?120:20],elbows:[10,i===3?60:10]});
   const knock=(T*2.2)%1<.5;if(lt>3)s+=txt(780,1260,knock?'¡TOC, TOC!':'',90,YEL,'Anton',16);
   s+=`<g transform="translate(240,1290) scale(.32)">${head({skin:'#f2cfae',hat:'helmet',hatc:'#5a6a3a',shock:1,noBlink:true})}</g>`;return s}},
 {at:TW('Mil')-.08,tr:'iris',cam:[[0,1.0,540,1250],[2,1.06,540,1260]],draw:(lt)=>forest()+calendarPages(540,1150,'24')+sticker(540,1660,'NOCHEBUENA DE 1944',96,YEL,OUT,-3,(lt-.3)/.3)},
 {at:TW('Una')-.1,tr:'slide',cam:[[0,1.25,560,1400],[3.4,1.0,540,1300]],draw:(lt)=>{let s=forest()+cabin(540,1600,.9,{glow:1});
   return s+sticker(540,800,'UNA CABAÑA EN EL BOSQUE',80,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1720,'ALEMANIA · FRONTERA CON BÉLGICA',52,'#fff',OUT,3,(lt-(TW('frontera')-TW('Una')+.1))/.3)}},
 {at:TW('Allí')-.1,tr:'zoom',cam:[[0,1.1,540,1450],[3.2,1.0,540,1400]],draw:(lt)=>{let s=interior()+xtree(260,1500,1);
   s+=ELI({x:560,y:1820,s:.85,smile:.7})+FRITZ({x:820,y:1820,s:.6,smile:1,look:-.5});
   return s+sticker(540,800,'ELISABETH VINCKEN',90,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,960,'Y SU HIJO FRITZ, 12 AÑOS',64,'#fff',OUT,3,(lt-(TW('Fritz')-TW('Allí')+.1))/.3)}},
 {at:TW('Esa')-.1,tr:'iris',cam:[[0,1.0,540,1400],[3.4,1.1,600,1450]],draw:(lt)=>{let s=forest()+cabin(860,1560,.7);
   s+=USA({x:180+lt*40,y:1840,s:.6,walk:T*4,sweat:1,arms:[20,20]})+USA({x:360+lt*40,y:1860,s:.62,walk:T*4+1,...WOUND,arms:[60,20],elbows:[80,10]})+USA({x:520+lt*40,y:1840,s:.6,walk:T*4+2,arms:[20,90],elbows:[10,40]});
   return s+sticker(540,800,'3 AMERICANOS PERDIDOS',84,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,960,'UNO, HERIDO',72,RED,'#fff',3,(lt-(TW('herido')-TW('Esa')+.1))/.3)}},
 {at:TW('Ella')-.1,tr:'slide',cam:[[0,1.1,600,1450],[1.3,1.0,600,1400]],draw:(lt)=>{let s=forest()+cabin(600,1620,1.0,{open:cl(lt/.5),glow:1});
   s+=ELI({x:690,y:1640,s:.55,smile:.6,arms:[20,120],elbows:[10,40]})+USA({x:330,y:1860,s:.6,smile:.5,...WOUND})+USA({x:160,y:1860,s:.6,smile:.6});
   return s+sticker(540,800,'LES DEJA PASAR',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('poco')-.25,tr:'zoom',cam:[[0,1.0,540,1400],[2.2,1.15,600,1380]],draw:(lt)=>{let s=interior()+xtree(160,1500,.8)+table(560,1640,560);
   const kn=TW('llaman')-TW('poco')+.25;const sh=lt>kn?1:0;
   s+=USA({x:400,y:1880,s:.62,shock:sh,noBlink:true,sweat:sh})+USA({x:620,y:1880,s:.62,...WOUND,shock:sh})+USA({x:820,y:1880,s:.62,shock:sh,noBlink:true});
   s+=`<rect x="960" y="1050" width="160" height="450" fill="#5a3218" ${sw(9)}/>`;
   if(lt>kn)s+=burst(940,1200,90,'#fff36b',10,T*3)+txt(860,1120,(T*2.2)%1<.5?'¡TOC!':'',80,YEL,'Anton',14);
   return s+sticker(540,800,'LLAMAN OTRA VEZ…',96,YEL,OUT,-3,(lt-kn)/.3)}},
 {at:TW('Son')-.1,tr:'flash',cam:[[0,1.15,540,1500],[1.8,1.02,540,1450]],draw:(lt)=>{let s=forest()+searchlight(1000,900,160,1400,.15);
   for(let i=0;i<4;i++)s+=GER({x:180+i*240,y:1860+(i%2)*20,s:.68,eyes:i%2?'squint':'open',sweat:1,arms:[20,30],elbows:[10,10],flip:i>1});
   return s+sticker(540,800,'4 SOLDADOS ALEMANES',90,RED,'#fff',-3,(lt-.2)/.3)}},
 {at:TW('Esconder')-.1,tr:'zoom',cam:[[0,1.0,540,1300],[1.8,1.1,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,200,500,.7);
   s+=`<g transform="translate(540,2150) scale(1.25)">${head({skin:'#f3d0b0',hair:'#7a5232',hs:'bun',fem:1,sweat:1,shock:.6,noBlink:true})}</g>`;
   return s+UST(540,820,'TRAICIÓN',(lt-(TW('traición')-TW('Esconder')+.1))/.3,RED,140,-8)}},
 {at:TW('Pero')-.1,tr:'slide',cam:[[0,1.0,540,1450],[3.8,1.08,560,1470]],draw:(lt)=>{let s=forest()+cabin(860,1620,.85,{open:1,glow:1});
   s+=ELI({x:720,y:1880,s:.72,flip:true,angry:true,arms:[150,20],elbows:[20,10],talk:true})+GER({x:180,y:1880,s:.66,shock:.4,eyes:'open'})+GER({x:380,y:1880,s:.66,sweat:1});
   s+=bubble(560,1330,'¡ES NOCHEBUENA!',(lt-(TW('Nochebuena',1)-TW('Pero')+.1))/.3,50,'right');
   return s+sticker(540,820,'AQUÍ NO SE DISPARA',90,YEL,OUT,-3,(lt-(TW('dispara')-TW('Pero')+.1))/.3)}},
 {at:TW('Todas')-.1,tr:'iris',cam:[[0,1.15,540,1450],[2.4,1.0,540,1400]],draw:(lt)=>{let s=forest()+woodpile(540,1640,1);
   for(let i=0;i<7;i++){const d=cl((lt-.2-i*.18)/.3);if(d>0)s+=`<g opacity="${d}">${rifleV(260+i*90,1680-(1-d)*60,-10+i*3)}</g>`}
   return s+sticker(540,800,'LAS ARMAS, FUERA',100,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,960,'JUNTO A LA LEÑA',70,'#fff',OUT,3,(lt-(TW('leña')-TW('Todas')+.1))/.3)}},
 {at:TW('Siete')-.1,tr:'flash',cam:[[0,1.2,540,1500],[3,1.0,540,1430]],draw:(lt)=>{let s=interior()+xtree(150,1460,.8);
   const ppl=[USA({x:140,y:1900,s:.5,smile:.6}),GER({x:290,y:1900,s:.5,smile:.5}),USA({x:440,y:1900,s:.5,...WOUND}),GER({x:590,y:1900,s:.5,smile:.6}),USA({x:740,y:1900,s:.5,smile:.7}),GER({x:890,y:1900,s:.5,smile:.4,eyes:'squint'}),GER({x:1010,y:1900,s:.5,smile:.6})];
   s+=ppl.join('')+table(560,1770,980);for(let i=0;i<7;i++)s+=bowl(140+i*145,1730,.8);
   return s+(UIBUF.push(counterBox(540,1010,'7','',cl(lt/.3))),'')+sticker(540,820,'ENEMIGOS, A LA MISMA MESA',72,YEL,OUT,-3,(lt-(TW('mesa')-TW('Siete')+.1))/.3)}},
 {at:TW('estudiado')-.9,tr:'slide',cam:[[0,1.0,540,1400],[3.2,1.1,500,1420]],draw:(lt)=>{let s=interior()+lampCone(500,200,460,.6);
   s+=USA({x:380,y:1880,s:.75,...WOUND,smile:lt>2?.5:0,sad:lt<2});
   s+=GER({x:700,y:1880,s:.75,flip:true,smile:.4,hat:undefined,hs:'short',arms:[110,110],elbows:[50,50],handR:`<g transform="translate(0,140)"><rect x="-40" y="-14" width="80" height="28" rx="10" fill="#fff" ${sw(5)}/></g>`});
   return s+sticker(540,800,'ESTUDIÓ MEDICINA',100,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,960,'CURA AL AMERICANO',70,'#fff',OUT,3,(lt-(TW('cura')-TW('estudiado')+.9))/.3)}},
 {at:TW('cenan')-.15,tr:'zoom',cam:[[0,1.25,540,1350],[2.8,1.0,540,1380]],draw:(lt)=>{let s=interior()+table(540,1560,900)+soupPot(540,1480,1);
   for(let i=0;i<5;i++)s+=bowl(200+i*170,1530,.9);s+=ELI({x:860,y:1900,s:.6,smile:1,arms:[20,110],elbows:[10,60]})+FRITZ({x:200,y:1900,s:.45,smile:1});
   return s+sticker(540,800,'SOPA DE GALLINA',100,YEL,OUT,-3,(lt-(TW('sopa')-TW('cenan')+.15))/.3)+sticker(540,960,'CON PATATAS',70,'#fff',OUT,3,(lt-(TW('patatas')-TW('cenan')+.15))/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#c83a3a',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Por')-.1,tr:'slide',cam:[[0,1.0,540,1400],[3.8,1.08,540,1420]],draw:(lt)=>{let s=forest(0)+cabin(900,1560,.55);
   s+=GER({x:360,y:1880,s:.72,smile:.6,arms:[20,120],elbows:[10,30]})+USA({x:720,y:1880,s:.72,flip:true,smile:.6,look:-.6})+mapSheet(540,1330,.9,cl((lt-(TW('mapa')-TW('Por')+.1))/.3));
   return s+sticker(540,800,'EL CAMINO DE VUELTA',90,YEL,OUT,-3,(lt-(TW('camino')-TW('Por')+.1))/.3)}},
 {at:TW('Fritz',1)-.1,tr:'iris',cam:[[0,1.1,540,1400],[2,1.0,540,1380]],draw:(lt)=>{let s=interior()+lampCone(540,200,500,.6)+table(540,1600,760);
   s+=photo(330,1500,.8,-8,`<g transform="translate(0,40) scale(.18)">${head({skin:'#f2cfae',hat:'helmet',hatc:'#5a6a3a',smile:.6})}</g>`)+photo(720,1500,.8,6,`<g transform="translate(0,40) scale(.18)">${head({skin:'#f2cfae',hat:'helmet',hatc:'#5a6a3a',smile:.4})}</g>`);
   s+=person({x:540,y:1960,s:.75,skin:'#f3d0b0',hair:'#d8d8d8',hs:'short',coat:'#3a6a9a',cs:'sweater',glasses:true,look:.3,sad:true});
   return s+sticker(540,800,'AÑOS BUSCÁNDOLOS',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Cincuenta')-.1,tr:'flash',cam:[[0,1.0,540,1400],[3.4,1.08,540,1420]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1300,'#fff',.2,18,T*.3);
   s+=person({x:400,y:1900,s:.85,skin:'#f3d0b0',hair:'#d8d8d8',hs:'short',coat:'#3a6a9a',cs:'sweater',glasses:true,smile:1,tear:true,arms:[110,60],elbows:[60,30]});
   s+=person({x:680,y:1900,s:.85,flip:true,skin:'#f2cfae',hair:'#eeeeee',hs:'bald',coat:'#7a7a4a',cs:'suit',tie:'#2a3a6a',shirt:'#fff',pants:'#4a4a3a',smile:1,tear:true,arms:[110,60],elbows:[60,30]});
   return s+counterBox(540,1180,Math.round(eo((lt-.1)/.8)*52),'AÑOS DESPUÉS',cl(lt/.3))}},
 {at:TW('habrías')-.45,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=forest()+cabin(540,1900,.5,{glow:1});s+=choice(540,760,'ABRIR','NO ABRIR',(lt-.3)/.3,96);return s}},
];
