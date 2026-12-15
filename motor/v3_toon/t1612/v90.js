// PV90 · John Dillinger se escapa de la cárcel del condado de Lake (Crown Point, Indiana) el 3-3-1934 con una pistola de madera (trozo de madera, mango de cuchilla
// de afeitar como cañón, ennegrecida con betún). Encerró a los guardias en celdas y huyó en el Ford V8 nuevo de la sheriff Lillian Holley; al cruzar a Illinois con un coche
// robado cometió un delito federal (Dyer Act) y entraron los agentes federales (División de Investigación, futuro FBI).
// Fuentes: The Mob Museum (John Dillinger's wooden gun), Chicago Sun-Times (2020, escape de Crown Point), History.com (10 things you may not know about John Dillinger)
const CHIP='PASÓ DE VERDAD · FUGAS';
const A=i=>WORDS[i].s;
const KEY=['cárcel','fugas','pistola','madera','Indiana','1934','Dillinger','atracador','bancos','famoso','trozo','cuchilla','afeitar','betún','zapatos','negro','guardia','celdas','puerta','coche','nuevo','sheriff','error','estado','robado','federales','Mándaselo','listo','Todo'];
const HOOK={end:A(16)-.05,y:110,lines:[['SE ESCAPÓ DE LA CÁRCEL',WHITE,96],['CON UNA PISTOLA…',WHITE,110],['¡DE MADERA!',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,6],[A(45),.4,10],[A(69),.4,12],[A(89)-.4,.3,8]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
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
function cell(o={}){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="${o.night?'#3a4250':'#8a929e'}"/>`;
  for(let r=0;r<14;r++)for(let c=0;c<6;c++)s+=`<rect x="${-60+c*220+(r%2)*110}" y="${r*140}" width="210" height="130" fill="none" stroke="${o.night?'#2e3440':'#7a828e'}" stroke-width="5"/>`;
  s+=`<rect x="-200" y="1640" width="1500" height="600" fill="${o.night?'#262a32':'#5a606a'}" ${sw(8)}/>`;
  if(o.light)s+=`<circle cx="${o.light[0]}" cy="${o.light[1]}" r="420" fill="#ffe8a8" opacity=".22" filter="url(#glow2)"/>`;
  return s}
function bars(x0,x1,y0,y1,step=110,col='#3a3e46'){let s='';for(let x=x0;x<=x1;x+=step)s+=`<rect x="${x-12}" y="${y0}" width="24" height="${y1-y0}" fill="${col}" ${sw(6)}/>`;return s+`<rect x="${x0-30}" y="${y0}" width="${x1-x0+60}" height="34" fill="${col}" ${sw(6)}/><rect x="${x0-30}" y="${(y0+y1)/2}" width="${x1-x0+60}" height="26" fill="${col}" ${sw(6)}/>`}
const DIL=o=>person(Object.assign({skin:'#f1c8a4',hair:'#3a2618',hs:'short',coat:'#e8e2d0',cs:'stripes',pants:'#4a4a58',shoes:'#2a1d18'},o));
const DILS=o=>person(Object.assign({skin:'#f1c8a4',hair:'#3a2618',hs:'short',coat:'#3a3a48',cs:'suit',tie:'#c8392b',pants:'#2a2a36',shoes:'#2a1d18',hat:'fedora',hatc:'#5a4a3a'},o));
const GRD=o=>person(Object.assign({skin:'#e8b890',hair:'#5a4030',hs:'short',coat:'#2a4a7a',cs:'uniform',pants:'#1e2a40',shoes:'#111',hat:'cap',hatc:'#1e2a40'},o));
const GRD2=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'bald',coat:'#2a4a7a',cs:'uniform',pants:'#1e2a40',shoes:'#111',hat:'cap',hatc:'#1e2a40',must:true},o));
const PAL=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'messy',coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a',shoes:'#222',glasses:true},o));
// pistola de madera: blk 0..1 (ennegrecida), apunta hacia +x
function wgun(x,y,s,blk=1,rot=0){const c=blk>=1?'#26201c':(blk<=0?'#c8945a':`rgb(${200-162*blk},${148-116*blk},${90-62*blk})`);
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-120 -40 L150 -40 L150 20 L-30 20 L-50 120 L-120 120 L-100 20 L-120 20Z" fill="${c}" ${sw(10)}/>`+
  (blk<.5?`<path d="M-100 -20 Q0 -30 130 -16 M-90 0 Q20 -6 120 4" stroke="#8a5e34" stroke-width="6" fill="none"/>`:'')+
  `<rect x="150" y="-34" width="70" height="26" rx="6" fill="#d8d8e0" ${sw(7)}/><rect x="60" y="-62" width="12" height="24" fill="#888" ${sw(4)}/><rect x="-80" y="-62" width="12" height="24" fill="#888" ${sw(4)}/><path d="M-30 20 Q-10 60 20 20" fill="none" ${sw(7)}/></g>`}
function woodBlock(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-60" width="300" height="120" rx="10" fill="#c8945a" ${sw(9)}/><path d="M-130 -30 Q0 -40 130 -24 M-130 10 Q0 0 130 16" stroke="#8a5e34" stroke-width="7" fill="none"/></g>`}
function razor(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-20" y="-20" width="200" height="40" rx="14" fill="#d8d8e0" ${sw(8)}/><rect x="-120" y="-50" width="100" height="100" rx="8" fill="#f4f4f4" ${sw(8)}/><path d="M-110 -30 H-30 M-110 30 H-30" stroke="#888" stroke-width="6"/></g>`}
function polish(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="30" rx="140" ry="40" fill="#1a1a1a" ${sw(8)}/><rect x="-140" y="-40" width="280" height="70" fill="#c8392b" ${sw(8)}/><ellipse cx="0" cy="-40" rx="140" ry="40" fill="#e04a3a" ${sw(8)}/>${txt(0,-20,'BETÚN',46,'#ffd23f','Anton',0)}</g>`}
function brush(x,y,s,rot){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-20" y="-200" width="40" height="160" rx="10" fill="#a0602a" ${sw(7)}/><rect x="-40" y="-50" width="80" height="60" fill="#3a3030" ${sw(7)}/></g>`}
function jailExt(){let s=sky('g_dawn')+clouds(400,'#fff',.6,4,10,2);s+=`<rect x="-100" y="1500" width="1300" height="600" fill="#6a7a5a" ${sw(9)}/>`;
  s+=`<rect x="140" y="760" width="800" height="760" fill="#b8a888" ${sw(10)}/><path d="M110 760 L540 560 L970 760Z" fill="#8a5a3a" ${sw(10)}/>`;
  for(let r=0;r<3;r++)for(let c=0;c<5;c++)s+=`<rect x="${200+c*150}" y="${820+r*190}" width="80" height="120" fill="#2a2a36" ${sw(6)}/>`+bars(200+c*150+14,200+c*150+66,820+r*190,940+r*190,26,'#8a8a96');
  return s+`<rect x="460" y="1300" width="160" height="220" fill="#5a3a24" ${sw(8)}/>`}
function usMap(p,carP){let s=sky('g_day');s+=`<rect x="80" y="700" width="920" height="1000" rx="30" fill="#f2e6c8" ${sw(10)}/>`;
  s+=`<path d="M180 820 L520 800 L540 1560 L200 1580Z" fill="#9ad08a" ${sw(8)}/><path d="M540 800 L900 780 L880 1560 L540 1560Z" fill="#f2c870" ${sw(8)}/>`;
  s+=txt(360,1180,'INDIANA',64,OUT,'Anton',0)+txt(720,1180,'ILLINOIS',64,OUT,'Anton',0);
  s+=`<path d="M540 790 L540 1570" stroke="${RED}" stroke-width="14" stroke-dasharray="30 22"/>`;
  const x=lerp(330,760,ease(carP));s+=`<path d="M330 1350 L${x} 1350" stroke="${OUT}" stroke-width="10" stroke-dasharray="20 16"/>`;
  return s+`<g transform="translate(${x},1350) scale(.28)">`+car(0,0,1,{col:'#2a2a30',speed:1})+`</g>`}
function badge(x,y,s,lab){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -200 L60 -80 L190 -70 L95 25 L120 160 L0 95 L-120 160 L-95 25 L-190 -70 L-60 -80Z" fill="#e8c040" ${sw(10)}/><circle r="70" fill="#f4dc80" ${sw(7)}/>`;return g+txt(0,22,lab,62,OUT,'Anton',0)+'</g>'}
const SCENES=[
 // 0 gancho: Dillinger apunta con la pistola de madera a un guardia, entre rejas
 {at:0,cam:[[0,1.3,520,1300],[A(11),1.1,540,1300]],draw:(lt)=>{let s=cell({night:true,light:[540,900]});
   s+=GRD({x:820,y:1650,s:.72,shock:1,noBlink:true,arms:[160,160],elbows:[20,20],sweat:1,tremble:.6});
   s+=DIL({x:300,y:1660,s:.78,grit:1,angry:.4,look:.6,arms:[10,92],elbows:[10,0],handR:wgun(0,170,.7,1,90)});
   return s+bars(-40,1120,700,1080,140,'#4a4e56')}},
 // 1 Indiana 1934, cárcel "a prueba de fugas"
 {at:A(16)-.1,tr:'iris',cam:[[0,1.08,540,1150],[2.6,1.0,540,1150]],draw:(lt)=>{let s=jailExt();
   return s+sticker(540,1680,'"A PRUEBA DE FUGAS"',84,YEL,OUT,-3,(lt-.2)/.3)+UST(820,560,'1934',(lt-(A(17)-A(16)))/.3,RED,120,-10)}},
 // 2 John Dillinger, atracador de bancos más famoso
 {at:A(18)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(28)-A(18),1.1,540,1100]],draw:(lt)=>{let s=sky('g_lamp')+rays(540,1000,'#fff6c8',.18,14,T*.2)+floor(1600,'g_wood');
   for(let i=0;i<5;i++){const u=((T*.5+i/5)%1);s+=`<g transform="translate(${120+i*210},${400+u*1300}) rotate(${u*300})"><rect x="-60" y="-30" width="120" height="60" fill="#7ac87a" ${sw(5)}/>${txt(0,14,'$',40,'#2a6a2a','Anton',0)}</g>`}
   s+=DILS({x:540,y:1660,s:.85,smile:.5,look:.2,arms:[20,20],elbows:[10,10]});
   return s+sticker(540,1730,'JOHN DILLINGER',90,YEL,OUT,-3,(lt-.1)/.3)+sticker(540,820,'ATRACADOR DE BANCOS',70,'#fff',OUT,3,(lt-(A(21)-A(18)))/.3)}},
 // 3 madera, cuchilla, betún
 {at:A(28)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(41)-A(28),1.08,540,1180]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-100" y="1200" width="1300" height="900" fill="#8a5a34" ${sw(10)}/>`;
   const p1=back(cl(lt/.35)),p2=back(cl((lt-(A(34)-A(28)))/.35)),p3=back(cl((lt-(A(38)-A(28)))/.35));
   if(p1>0)s+=woodBlock(540,1000,p1*1.9);if(p2>0)s+=razor(320,1400,p2*1.4);if(p3>0)s+=polish(780,1420,p3*1.3);
   return s+sticker(540,1720,'SOLO ESTO',90,YEL,OUT,-3,(lt-(A(38)-A(28)))/.3)}},
 // 4 lo pintó de negro
 {at:A(41)-.1,tr:'zoom',cam:[[0,1.2,540,1100],[1.3,1.05,540,1100]],draw:(lt)=>{let s=sky('g_lamp')+lampCone(540,600,700,.5);const b=cl(lt/1.0);
   s+=wgun(520,1120,1.9,b,0)+brush(lerp(260,860,(Math.sin(lt*7)+1)/2),980,1.2,30);
   return s+sticker(540,1700,'¡PARECE DE VERDAD!',84,YEL,OUT,-3,(lt-.6)/.3)}},
 // 5 apuntó a un guardia
 {at:A(45)-.1,tr:'flash',cam:[[0,1.05,540,1200],[.7,1.25,700,1050,'cut'],[1.2,1.1,540,1150]],draw:(lt)=>{let s=cell({light:[540,800]});
   s+=GRD({x:800,y:1650,s:.78,shock:cl(lt/.25),noBlink:true,arms:[165,165],elbows:[15,15],sweat:1,tremble:.8});
   s+=DIL({x:280,y:1660,s:.8,grit:1,look:.8,arms:[10,92],elbows:[10,0],handR:wgun(0,150,.42,1,90)});
   return s+exclaim(800,760,cl((lt-.2)/.3))}},
 // 6 encerró a los vigilantes en las celdas
 {at:A(49)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(56)-A(49),1.08,540,1220]],draw:(lt)=>{let s=cell({});
   s+=GRD({x:360,y:1500,s:.62,sad:1,arms:[30,30],elbows:[60,60]})+GRD2({x:720,y:1500,s:.62,angry:.8,arms:[150,30],elbows:[30,60]});
   s+=bars(80,1000,700,1520,115,'#3a3e46');
   s+=DIL({x:860,y:1820,s:.62,smile:.9,look:-.5,arms:[20,100],elbows:[10,40]});
   return s+sticker(540,640,'¡ENCERRADOS!',96,YEL,OUT,-3,(lt-(A(53)-A(49)))/.3)}},
 // 7 y salió por la puerta
 {at:A(56)-.1,tr:'iris',cam:[[0,1.0,540,1150],[A(61)-A(56),1.12,540,1150]],draw:(lt)=>{let s=sky('g_wall');const o=ease(cl((lt-.2)/.6));
   s+=`<rect x="300" y="700" width="480" height="900" fill="#fff6c8" ${sw(10)}/><circle cx="540" cy="1150" r="500" fill="#fff6c8" opacity="${.3*o}" filter="url(#glow2)"/>`;
   s+=`<g transform="translate(300,700) scale(${1-o*.85},1)"><rect x="0" y="0" width="480" height="900" fill="#5a3a24" ${sw(10)}/><circle cx="420" cy="460" r="22" fill="#e8c040" ${sw(6)}/></g>`;
   s+=floor(1600,'g_floor')+DIL({x:lerp(560,600,lt),y:1640,s:.8,smile:.7,look:-.4,walk:lt*6,arms:[20,20],elbows:[10,10],flip:true});
   return s+sticker(540,1740,'POR LA PUERTA',90,YEL,OUT,-3,(lt-.4)/.3)}},
 // 8 huyó en el coche nuevo de la sheriff
 {at:A(61)-.1,tr:'flash',cam:[[0,1.0,540,1300],[1.5,1.05,600,1300]],draw:(lt)=>{let s=sky('g_day')+clouds(500,'#fff',.7,4,30)+city(1300,'#8a9ab0',3,false,.8)+`<rect x="-100" y="1500" width="1300" height="600" fill="#5a5a66" ${sw(9)}/>`;
   for(let i=0;i<5;i++){const xx=((-T*900+i*320)%1600+1600)%1600-200;s+=`<rect x="${xx}" y="1620" width="140" height="18" fill="#fff"/>`}
   s+=car(lerp(300,620,ease(lt/1.5)),1560,.95,{col:'#2a2a30',speed:1,heads:[[60,{skin:'#f1c8a4',hair:'#3a2618',hs:'short',smile:1,hat:'fedora',hatc:'#5a4a3a'}]]});
   return s+sticker(540,820,'EL COCHE DE LA SHERIFF',76,YEL,OUT,-3,(lt-(A(64)-A(61)))/.3)}},
 // 9 pero ese fue su error
 {at:A(69)-.1,tr:'zoom',cam:[[0,1.25,540,1150],[1.2,1.1,540,1150]],draw:(lt)=>{let s=sky('g_storm')+burst(540,1150,600,'#3a2a4a',16,T*.4);
   s+=`<g transform="translate(540,${1100+560*1.6}) scale(1.6)">`+head({skin:'#f1c8a4',hair:'#3a2618',hs:'short',hat:'fedora',hatc:'#5a4a3a',shock:cl((lt-.2)/.3),noBlink:true,sweat:1})+'</g>';
   return s+UST(540,1650,'ERROR',(lt-(A(73)-A(69)))/.3,RED,150,-8)}},
 // 10 cruzó a otro estado con un coche robado
 {at:A(74)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(82)-A(74),1.05,540,1150]],draw:(lt)=>{let s=usMap(0,cl((lt-.2)/1.2));
   return s+sticker(540,1740,'COCHE ROBADO = DELITO FEDERAL',56,YEL,OUT,-3,(lt-(A(80)-A(74)))/.3)}},
 // 11 le empezaron a perseguir los federales
 {at:A(82)-.1,tr:'flash',cam:[[0,1.1,540,1200],[1.6,1.0,540,1200]],draw:(lt)=>{let s=sky('g_night')+searchlight(150,1900,-60-Math.sin(T*1.5)*15,1500,.35)+searchlight(930,1900,-120+Math.sin(T*1.3)*15,1500,.35)+city(1500,'#2a3040',5,true,1);
   s+=badge(540,1000,1.1*back(cl(lt/.4)),'FEDERAL');
   s+=GRD2({x:280,y:1760,s:.55,angry:1,coat:'#2a2a30',cs:'suit',hat:'fedora',hatc:'#2a2a30',arms:[20,20]})+GRD({x:800,y:1760,s:.55,angry:1,coat:'#2a2a30',cs:'suit',hat:'fedora',hatc:'#2a2a30',arms:[20,20]});
   return s+sticker(540,640,'(EL FUTURO FBI)',72,'#fff',OUT,3,(lt-(A(87)-A(82)))/.3)}},
 // 12 Mándaselo a tu amigo que se cree el más listo
 {at:A(89)-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.95,lt/.35,'ENVIAR');
   s+=PAL({x:780,y:1800,s:.72,smile:.8,look:-.3,arms:[30,150],elbows:[60,40]});
   return s+sticker(540,760,'AL QUE SE CREE EL MÁS LISTO',62,YEL,OUT,3,(lt-(A(92)-A(89)))/.3)}},
 // 13 Todo, por una pistola de madera (enlaza con el gancho)
 {at:A(99)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[2.6,1.15,540,1150]],draw:(lt)=>{let s=sky('g_spot')+lampCone(540,500,800,.55)+burst(540,1150,520,YEL,14,T*.3);
   s+=wgun(540,1150,2.1,1,-8+Math.sin(T*2)*3);
   return s+sticker(540,1650,'DE MADERA',110,YEL,OUT,-3,(lt-(A(103)-A(99)))/.3)}},
];
