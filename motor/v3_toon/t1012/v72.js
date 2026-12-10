// PV72 · La batalla del castillo de Itter (5 de mayo de 1945): americanos y alemanes juntos contra las SS
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['americanos','alemanes','juntos','SS','Mayo','Austria','castillo','Alpes','franceses','importantes','ministros','generales','hermana','campeón','tenis','huyen','vienen','obedece','Sep','Gánguel','buscar','Yac','Li','tanque','amanecer','cien','atacan','presos','disparan','murallas','destrozan','balas','salta','muralla','corre','ayuda','Mándaselo','creer','justo','tiempo','murió','protegiendo','héroe','tres','días','defender','huir'];
const HOOK={end:TW('Mayo')-.05,y:170,lines:[['SOLDADOS AMERICANOS',WHITE,96],['Y ALEMANES, JUNTOS…',WHITE,100],['¡CONTRA LAS SS!',YEL,130]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('atacan'),.5,10],[TW('destrozan')+.3,.6,16]];

const USA=o=>person(Object.assign({skin:'#f2cfae',hair:'#7a5a32',hs:'short',hat:'helmet',hatc:'#5a6a3a',coat:'#7a7a4a',cs:'uniform',pants:'#6a6a42',epaulet:'#5a5a32'},o));
const GER=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a4a3a',hs:'short',hat:'helmet',hatc:'#6a7266',coat:'#6a7062',cs:'uniform',pants:'#4a5048',epaulet:'#4a5048'},o));
const GANGL=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a4a3a',hs:'short',hat:'officer',hatc:'#6a7062',coat:'#6a7062',cs:'uniform',pants:'#4a5048',epaulet:'#c9a23a',must:'#5a4a3a'},o));
const LEE=o=>person(Object.assign({skin:'#f2cfae',hair:'#3a2a1a',hs:'short',hat:'helmet',hatc:'#5a6a3a',coat:'#8a7a4a',cs:'coat',belt:'#5a4a2a',shirt:'#d8c8a0',pants:'#6a6a42'},o));
const PRIS=(k,o)=>person(Object.assign([{skin:'#f0c4a0',hair:'#c8c8c8',hs:'bald',coat:'#2a2a3a',cs:'suit',tie:'#8a2a2a',shirt:'#fff',pants:'#2a2a3a',must:'#c8c8c8'},{skin:'#f2cfae',hair:'#9a9a9a',hs:'short',coat:'#3a3a4a',cs:'suit',tie:'#2a4a8a',shirt:'#fff',pants:'#3a3a4a',glasses:1},{skin:'#f0c4a0',hair:'#ddd',hs:'short',hat:'officer',hatc:'#2a2a5a',coat:'#5a5a3a',cs:'uniform',pants:'#4a4a2a',must:'#ddd'},{skin:'#f2cfae',hair:'#6a5a4a',hs:'bun',fem:1,coat:'#5a3a5a',cs:'dress',pants:'#3a2a3a'},{skin:'#e3b48e',hair:'#1a1a1a',hs:'short',coat:'#f2f2ee',cs:'sweater',pants:'#f2f2ee'}][k],o));
const SSM=o=>person(Object.assign({skin:'#c8b8a8',hair:'#2a2a2a',hs:'short',hat:'helmet',hatc:'#2a2a30',coat:'#3a3a40',cs:'coat',belt:'#1a1a1a',shirt:'#2a2a30',pants:'#2a2a30',angry:1},o));
function rifle(){return `<g transform="translate(0,130) rotate(-80)"><rect x="-10" y="-20" width="20" height="200" fill="#5a3a22" ${sw(5)}/><rect x="-6" y="-120" width="12" height="110" fill="#3a3a40" ${sw(4)}/></g>`}
function flash(x,y,on){return on?`<g transform="translate(${x},${y})"><path d="M0 0 L60 -20 L40 0 L60 20Z" fill="#fff36b" ${sw(4)}/><circle r="20" fill="#ffb040"/></g>`:''}
function castle(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<rect x="-360" y="-420" width="720" height="420" fill="#d8ccb0" ${sw(9)}/>`;for(let i=0;i<9;i++)g+=`<rect x="${-360+i*85}" y="-470" width="50" height="50" fill="#d8ccb0" ${sw(7)}/>`;
  g+=`<rect x="-480" y="-640" width="200" height="640" fill="#cbbf9f" ${sw(9)}/><path d="M-500 -640 L-380 -800 L-260 -640Z" fill="#8a3a2a" ${sw(9)}/><rect x="260" y="-560" width="180" height="560" fill="#cbbf9f" ${sw(9)}/><path d="M240 -560 L350 -700 L460 -560Z" fill="#8a3a2a" ${sw(9)}/>`;
  [[-410,-520],[-410,-380],[320,-440],[-200,-300],[60,-300],[200,-300]].forEach(([wx,wy])=>{g+=`<rect x="${wx}" y="${wy}" width="56" height="80" rx="26" fill="${o.lit?'#ffd98a':'#2a2a3a'}" ${sw(6)}/>`});
  g+=`<path d="M-80 0 V-150 Q0 -220 80 -150 V0Z" fill="#4a3220" ${sw(8)}/>`;
  if(o.flash)for(let i=0;i<5;i++)g+=flash(-300+i*150,-480,Math.sin(T*20+i*2)>.4);
  return g+'</g>'}
function alps(){return sky('g_dawn')+mountains(1300,'#7a8ab0',true,3,1.2,1)+mountains(1450,'#5a6a90',true,7,.9,1)}
function sherman(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-320 -40 L320 -40 L360 60 L-360 60Z" fill="#5a6a3a" ${sw(9)}/><rect x="-380" y="40" width="760" height="110" rx="55" fill="#3a3a30" ${sw(9)}/>`;for(let i=0;i<6;i++)g+=`<circle cx="${-300+i*120}" cy="95" r="38" fill="#5a5a4a" ${sw(6)}/>`;
  g+=`<path d="M-200 -40 Q-180 -200 0 -200 Q180 -200 200 -40Z" fill="#6a7a44" ${sw(9)}/><rect x="150" y="-150" width="330" height="40" rx="12" fill="#5a6a3a" ${sw(8)}/>`;
  g+=`<g transform="translate(-180,10)"><circle r="48" fill="#fff" ${sw(5)}/></g>`+(()=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?16:40;p+=(i?'L':'M')+(-180+Math.cos(a)*rr)+' '+(10+Math.sin(a)*rr)}return `<path d="${p}Z" fill="#5a6a3a"/>`})();
  if(o.lee)g+=`<g transform="translate(-20,-190)">${LEE({x:0,y:0,s:.42,noLegs:true,smile:.5,arms:[20,150],elbows:[10,30]})}</g>`;
  if(o.fire)g+=flames(0,-200,1.4*o.fire,2)+smoke(0,-380,6,4,'#3a3440');
  return g+'</g>'}
function wall(y){let s=`<rect x="-300" y="${y}" width="1700" height="${2400-y}" fill="#cbbf9f" ${sw(9)}/>`;for(let i=0;i<10;i++)s+=`<rect x="${-260+i*170}" y="${y-70}" width="100" height="80" fill="#cbbf9f" ${sw(8)}/>`;for(let r=0;r<6;r++)for(let i=0;i<10;i++)s+=`<rect x="${-300+i*170+(r%2)*85}" y="${y+20+r*80}" width="170" height="80" fill="none" stroke="#a89a78" stroke-width="5"/>`;return s}

const SCENES=[
 {at:0,cam:[[0,1.1,540,1380],[3,1.02,540,1340],[5.8,1.1,540,1380]],draw:(lt)=>{let s=alps()+castle(540,1380,.75)+wall(1560);
   s+=USA({x:250,y:1640,s:.62,grit:1,arms:[90,100],elbows:[80,80],noBlink:true,handR:rifle()})+flash(70,1200,Math.sin(T*18)>.3);
   s+=GER({x:800,y:1640,s:.62,flip:true,grit:1,arms:[90,100],elbows:[80,80],noBlink:true,handR:rifle()})+flash(990,1200,Math.sin(T*18+1)>.3);
      return s}},
 {at:TW('Mayo')-.08,tr:'iris',cam:[[0,1.0,540,1150],[3,1.1,540,1250]],draw:(lt)=>{let s=alps()+castle(540,1440,.6)+pine(80,1520,1.2,'#1f4a3a',true)+pine(980,1540,1.3,'#1f4a3a',true)+snow(40,60,4);
   return s+sticker(540,780,'MAYO DE 1945',110,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,940,'AUSTRIA · LOS ALPES',70,'#fff',OUT,3,(lt-.8)/.3)}},
 {at:TW('nazis')-.3,tr:'slide',cam:[[0,1.0,540,1250],[6.6,1.04,540,1270]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,700,.5)+floor(1620,'g_wood');
   const base=TW('nazis')-.3;const at=w=>TW(w)-base;
   for(let k=0;k<5;k++)s+=PRIS(k,{x:110+k*215,y:1880,s:.58,sad:k!==4,smile:k===4?.4:0,arms:[20,k===4?60:20],elbows:[10,k===4?40:10]});
   s+=sticker(540,920,'2 EX PRIMEROS MINISTROS',46,YEL,OUT,-3,(lt-at('ministros'))/.3)+sticker(540,1010,'GENERALES',46,'#fff',OUT,3,(lt-at('generales'))/.3)+sticker(540,1100,'HERMANA DE DE GAULLE',46,YEL,OUT,-2,(lt-at('hermana'))/.3)+sticker(540,1190,'¡CAMPEÓN DE TENIS!',46,'#3aa0ff','#fff',4,(lt-at('campeón'))/.3);
   return s+sticker(540,780,'PRESOS MUY IMPORTANTES',80,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('guardias')-.25,tr:'zoom',cam:[[0,1.0,540,1300],[1.4,1.05,540,1300]],draw:(lt)=>{let s=alps()+castle(540,1460,.6)+`<path d="M-300 1460 H1400 V2400 H-300Z" fill="#8a9a6a" ${sw(8)}/>`;
   for(let i=0;i<3;i++)s+=GER({x:540+(lt*420)+i*150,y:1700+i*50,s:.5,walk:T*12,shock:.8,sweat:1,noBlink:true,coat:'#4a4a42',arms:[60,60]});
   return s+sticker(540,820,'¡LOS GUARDIAS HUYEN!',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('vienen')-.5,tr:'flash',cam:[[0,1.0,540,1200],[1.8,1.08,540,1260]],draw:(lt)=>{let s=sky('g_storm')+mountains(1300,'#3a3a50',true,5,1,1)+`<path d="M-300 1400 H1400 V2400 H-300Z" fill="#4a4a3a" ${sw(8)}/><path d="M300 1400 L-200 2000 L1300 2000 L780 1400Z" fill="#6a6a5a"/>`;
   for(let i=0;i<6;i++){const d=i%3,r=Math.floor(i/3);s+=SSM({x:340+d*200+r*60,y:1700+r*160+((T*3+i)%1)*10,s:.42+r*.08,walk:T*8,arms:[30,30]})}
   return s+sticker(540,820,'LAS SS VIENEN A POR ELLOS',72,RED,'#fff',-3,(lt-.2)/.3)}},
 {at:TW('oficial')-.25,tr:'iris',cam:[[0,1.25,540,1320],[3.6,1.08,540,1290]],draw:(lt)=>{let s=sky('g_wall')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+GANGL({x:540,y:1900,s:1.05,smile:.2,arms:[20,20]});
   return s+sticker(540,820,'YA NO OBEDECE A LOS NAZIS',70,'#fff',OUT,-3,(lt-.6)/.3)+sticker(540,1660,'MAYOR SEPP GANGL',92,YEL,OUT,3,(lt-(TW('Sep')-TW('oficial')+.25))/.3)}},
 {at:TW('buscar')-.5,tr:'slide',cam:[[0,1.0,540,1250],[1.6,1.05,540,1260]],draw:(lt)=>{let s=alps()+`<path d="M-300 1450 H1400 V2400 H-300Z" fill="#8a9a6a" ${sw(8)}/>`;
   s+=GANGL({x:200+lt*200,y:1800,s:.62,walk:T*8,arms:[20,160],elbows:[10,10],handR:`<g transform="translate(0,130)"><path d="M0 0 V-260" ${sw(6)}/><path d="M0 -260 Q60 ${-270+Math.sin(T*6)*10} 120 -260 L120 -180 Q60 ${-190+Math.sin(T*6)*10} 0 -180Z" fill="#fff" ${sw(5)}/></g>`});
   return s+sticker(540,820,'VA A BUSCAR A LOS AMERICANOS',62,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Llega')-.15,tr:'zoom',cam:[[0,1.0,540,1300],[2.6,1.1,540,1330]],draw:(lt)=>{let s=alps()+`<path d="M-300 1450 H1400 V2400 H-300Z" fill="#8a9a6a" ${sw(8)}/>`;
   s+=sherman(1300-eo(lt/1.4)*760,1640,.85,{lee:1});const p=TW('puñado')-TW('Llega')+.15;
   for(let i=0;i<3;i++)if(lt>p)s+=USA({x:180+i*130,y:1860,s:.45,smile:.4,arms:[20,90],elbows:[10,10],handR:rifle()});
   return s+sticker(540,820,'TENIENTE JACK LEE',96,YEL,OUT,-3,(lt-(TW('Yac')-TW('Llega')+.15))/.3)+sticker(540,960,'+ UN TANQUE SHERMAN',62,'#fff',OUT,3,(lt-(TW('tanque')-TW('Llega')+.15))/.3)}},
 {at:TW('amanecer')-.3,tr:'iris',cam:[[0,1.0,540,1200],[3.6,1.08,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(820,1150,100,'#ffb070')+mountains(1300,'#7a6a90',true,4,1,1)+castle(540,1400,.55,{flash:1})+`<path d="M-300 1400 H1400 V2400 H-300Z" fill="#6a7a4a" ${sw(8)}/>`;
   for(let i=0;i<9;i++){const x=80+i*115,y=1750+(i%3)*60;s+=SSM({x,y,s:.3,arms:[90,100],elbows:[80,80],handR:rifle()})+flash(x+50,y-160,Math.sin(T*16+i*1.7)>.5)}
   return s+counterBox(540,1020,'+'+Math.round(eo((lt-(TW('cien')-TW('amanecer')+.3))/.8)*100),'SOLDADOS DE LAS SS',cl((lt-(TW('cien')-TW('amanecer')+.3))/.3))}},
 {at:TW('Americanos',2)-.15,tr:'flash',cam:[[0,1.12,540,1420],[4.4,1.0,540,1350]],draw:(lt)=>{let s=sky('g_dawn')+smoke(200,900,5,2,'#8a8090')+smoke(900,850,5,6,'#8a8090')+wall(1560);
   const t0=TW('Americanos',2)-.15,a=(w,n=0)=>TW(w,n)-t0;
   s+=USA({x:220,y:1640,s:.55,grit:1,noBlink:true,arms:[90,100],elbows:[80,80],handR:rifle()})+flash(60,1240,Math.sin(T*18)>.3);
   if(lt>a('alemanes',1)-.1)s+=GER({x:540,y:1640,s:.55,grit:1,noBlink:true,arms:[90,100],elbows:[80,80],handR:rifle()})+flash(380,1240,Math.sin(T*18+1)>.3);
   if(lt>a('presos',1)-.3)s+=PRIS(1,{x:860,y:1640,s:.55,grit:1,sweat:1,noBlink:true,arms:[90,100],elbows:[80,80],handR:rifle()})+flash(700,1240,Math.sin(T*18+2)>.3);
   return s+sticker(540,1700,'¡HASTA LOS PRESOS DISPARAN!',62,YEL,OUT,-3,(lt-a('disparan'))/.3)}},
 {at:TW('destrozan')-.3,tr:'zoom',cam:[[0,1.15,540,1500],[1.4,1.0,540,1400]],draw:(lt)=>{let s=sky('g_storm')+mountains(1300,'#4a4a60',true,5,1,1)+`<path d="M-300 1400 H1400 V2400 H-300Z" fill="#5a6a3a" ${sw(8)}/>`;
   const h=.6;s+=sherman(540,1660,.95,{fire:lt>h?eo((lt-h)/.5):0});if(lt>h)s+=burst(540,1500,300*eo((lt-h)/.3),'#ffb040',16,T)+`<circle cx="540" cy="1500" r="${240*eo((lt-h)/.3)}" fill="#fff36b" opacity="${1-cl((lt-h)/.7)}"/>`;
   return s+stamp(540,1100,'¡TANQUE DESTROZADO!',(lt-h)/.3,RED,84,-6)}},
 {at:TW('quedando')-.4,tr:'slide',cam:[[0,1.2,540,1400],[1.4,1.05,540,1350]],draw:(lt)=>{let s=sky('g_dawn')+wall(1600);
   s+=USA({x:300,y:1680,s:.6,sweat:1,shock:.6,noBlink:true,arms:[30,130],elbows:[10,60],handR:rifle()})+GER({x:780,y:1680,s:.6,flip:true,sweat:1,shock:.6,noBlink:true,arms:[30,130],elbows:[10,60]});
   s+=`<g transform="translate(540,1560)"><rect x="-120" y="-80" width="240" height="140" fill="#5a6a3a" ${sw(8)}/>${txt(0,10,'VACÍA',50,'#fff','Anton',10)}</g>`;
   const n=Math.max(0,5-Math.floor(lt*3));for(let i=0;i<5;i++)s+=`<rect x="${380+i*70}" y="1340" width="40" height="110" rx="18" fill="${i<n?'#d9b44a':'#4a4a4a'}" ${sw(5)}/>`;
   return s+sticker(540,820,'¡SIN BALAS!',120,RED,'#fff',-3,(lt-.4)/.3)}},
 {at:TW('entonces')-.25,tr:'iris',cam:[[0,1.0,540,1300],[2.2,1.0,640,1300],[4.6,1.05,700,1320]],draw:(lt)=>{let s=sky('g_dawn')+mountains(1250,'#7a8ab0',true,6,1,1)+`<path d="M-300 1400 H1700 V2400 H-300Z" fill="#7a8a5a" ${sw(8)}/>`+`<rect x="-300" y="1300" width="480" height="1100" fill="#cbbf9f" ${sw(9)}/>`;
   const j=TW('salta')-TW('entonces')+.25;const u=cl((lt-j)/.8);
   const x=lt<j?80:80+u*300+Math.max(0,lt-j-.8)*420,y=lt<j?1300:1300-Math.sin(u*Math.PI)*200+u*400;
   s+=PRIS(4,{x,y:Math.min(y,1700),s:.6,walk:lt>j+.8?T*14:null,shock:.4,noBlink:true,sweat:1,arms:[150,150],elbows:[20,20]});
   for(let i=0;i<6;i++){const uu=((T*2+i/6)%1);s+=`<path d="M${1400-uu*900} ${1500+i*40} l-60 0" stroke="#fff36b" stroke-width="8" stroke-linecap="round" opacity="${1-uu}"/>`}
   return s+sticker(540,820,'EL CAMPEÓN DE TENIS SALTA',70,YEL,OUT,-3,(lt-j)/.3)+sticker(540,960,'Y CORRE A PEDIR AYUDA',66,'#fff',OUT,3,(lt-(TW('corre')-TW('entonces')+.25))/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#c98a3a',hs:'wavy',fem:1,coat:'#e2393b',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('llegó')-.6,tr:'flash',cam:[[0,1.0,540,1250],[1.8,1.06,540,1260]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.8,4,14,3)+castle(540,1400,.55,{lit:1})+`<path d="M-300 1400 H1400 V2400 H-300Z" fill="#7a9a5a" ${sw(8)}/>`;
   s+=sherman(1300-eo(lt/1.2)*600,1700,.6)+sherman(-260+eo(lt/1.2)*500,1820,.55);
   return s+sticker(540,820,'¡JUSTO A TIEMPO!',110,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Pero')-.15,tr:'iris',cam:[[0,1.15,540,1350],[3.4,1.02,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(40,900,2)+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+floor(1650);
   s+=PRIS(1,{x:720,y:1900,s:.75,shock:.6,noBlink:true,arms:[30,30]})+GANGL({x:380,y:1900,s:.85,grit:1,arms:[100,20],elbows:[10,10]});
   return s+sticker(540,820,'MURIÓ PROTEGIENDO',90,'#fff',OUT,-3,(lt-(TW('murió')-TW('Pero')+.15))/.3)+sticker(540,960,'A UN PRESO FRANCÉS',74,YEL,OUT,3,(lt-(TW('presos',2)-TW('Pero')+.15))/.3)}},
 {at:TW('Hoy')-.2,tr:'zoom',cam:[[0,1.0,540,1250],[1.6,1.08,540,1280]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.2,18,T*.2)+mountains(1350,'#7a8ab0',true,3,1,1)+`<path d="M-300 1500 H1400 V2400 H-300Z" fill="#7ab45a" ${sw(8)}/>`;
   s+=`<g transform="translate(540,1520)"><rect x="-260" y="-420" width="520" height="420" rx="20" fill="#9a9a8a" ${sw(9)}/>${txt(0,-300,'SEPP GANGL',70,YEL,'Anton',12)}${txt(0,-200,'HÉROE',90,'#fff','Anton',14)}</g>`;
   for(let i=0;i<5;i++)s+=`<circle cx="${380+i*80}" cy="1520" r="26" fill="${[RED,YEL,'#fff',RED,YEL][i]}" ${sw(5)}/>`;
   return s+sticker(540,820,'HÉROE EN AUSTRIA',100,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('guerra')-.4,tr:'flash',cam:[[0,1.0,540,1150],[2,1.08,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,4);
   for(let i=0;i<4;i++){const u=((T*.6+i/4)%1);s+=burst(200+i*230,600+(i%2)*200,60+u*140,[YEL,RED,'#3aa0ff','#fff'][i],12,T)}
   s+=`<g transform="translate(540,1300) scale(1.5)">${calendarPages(0,0,'8')}</g>`+txt(540,1540,'MAYO 1945',70,'#fff','Anton',12);
   return s+sticker(540,1700,'FIN DE LA GUERRA EN EUROPA',62,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,820,'3 DÍAS DESPUÉS',100,'#fff',OUT,3,(lt-.2)/.3)}},
 {at:TW('habrías')-.45,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=alps()+castle(540,1900,.5);s+=choice(540,760,'DEFENDER EL CASTILLO','HUIR',(lt-.3)/.3,78);return s}},
];
