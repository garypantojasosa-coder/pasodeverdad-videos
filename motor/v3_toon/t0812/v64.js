// PV64 · Franz Stigler y Charlie Brown (20-12-1943): el caza alemán que escoltó al B-17 destrozado
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['alemán','bombardero','tiro','escoltó','casa','Diciembre','Charlie','Brown','destrozado','motor','cola','muerto','heridos','caza','Franz','Stíguler','victorias','ráfaga','agujeros','dispara','consejo','guerra','ala','baterías','mar','saluda','vuelta','años','Mándaselo','creer','carta','escoltó','amigos','mismo','año','dejarle','ir'];
const HOOK={end:TW('Diciembre')-.05,y:190,lines:[['TENÍA ESTE BOMBARDERO',WHITE,100],['A TIRO…',WHITE,120],['¡Y LO ESCOLTÓ A CASA!',YEL,120]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('destrozado'),.35,12],[TW('ráfaga'),.3,10]];

function star5(r,col='#fff'){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;d+=(i?'L':'M')+(Math.cos(a)*rr)+' '+(Math.sin(a)*rr)}return `<path d="${d}Z" fill="${col}"/>`}
function b17(x,y,s,rot=0,dmg=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  if(dmg>0)g+=smoke(-120,-200,5,3,'#3a3440');
  g+=`<path d="M-420 -10 L-60 -40 L40 -330 L130 -330 L120 -40 L380 -30 L420 0 L380 30 L120 40 L130 330 L40 330 L-60 40 L-420 10Z" fill="#8a8a7a" ${sw(9)}/>`;
  g+=`<path d="M-430 -150 L-380 -150 L-360 -10 L-360 10 L-380 150 L-430 150Z" fill="#8a8a7a" ${sw(8)}/>`+(dmg>0?`<path d="M-430 60 L-380 60 L-370 150 L-430 150Z" fill="#1a1424"/>`:'')+`<ellipse cx="380" cy="0" rx="50" ry="36" fill="#bfe6ff" ${sw(7)}/>`;
  [-170,-90,90,170].forEach((oy,i)=>{const ex=20+(i%3?20:0);const dead=dmg>0&&i===1;g+=`<rect x="${ex}" y="${oy-28}" width="140" height="56" rx="20" fill="#5a5a50" ${sw(7)}/>${dead?`<path d="M${ex+150} ${oy-50} V${oy+50}" stroke="#2a2a2a" stroke-width="14"/>`:`<ellipse cx="${ex+150}" cy="${oy}" rx="10" ry="${70*Math.abs(Math.sin(T*40+i))+8}" fill="#cfd6dd" opacity=".7"/>`}`});
  g+=`<g transform="translate(70,-220)"><circle r="40" fill="#2a4fa0" ${sw(6)}/>${star5(32)}</g><g transform="translate(70,220)"><circle r="40" fill="#2a4fa0" ${sw(6)}/>${star5(32)}</g>`;
  if(dmg>0)[[-200,-20],[200,-12],[-20,10],[330,8],[-300,0]].forEach(([hx,hy],i)=>{g+=`<circle cx="${hx}" cy="${hy}" r="${10+i%3*4}" fill="#1a1424"/>`});
  if(dmg>0)g+=`<g transform="rotate(${-rot})">${flames(60,-120,dmg*.6,2)}</g>`;
  return g+'</g>'}
function bf109(x,y,s,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-260 -10 L-40 -24 L10 -220 L70 -220 L60 -24 L230 -16 L260 0 L230 16 L60 24 L70 220 L10 220 L-40 24 L-260 10Z" fill="#8a96a0" ${sw(8)}/><path d="M-270 -90 L-240 -90 L-220 0 L-240 90 L-270 90Z" fill="#8a96a0" ${sw(7)}/><ellipse cx="110" cy="0" rx="46" ry="24" fill="#bfe6ff" ${sw(6)}/><path d="M200 -10 L260 0 L200 10Z" fill="#f3c63a" ${sw(5)}/><ellipse cx="270" cy="0" rx="8" ry="${70*Math.abs(Math.sin(T*40))+8}" fill="#cfd6dd" opacity=".7"/>`;
  g+=`<g transform="translate(40,-150)"><rect x="-20" y="-20" width="40" height="40" fill="#fff" ${sw(5)}/><path d="M0 -20 V20 M-20 0 H20" stroke="${OUT}" stroke-width="10"/></g><g transform="translate(40,150)"><rect x="-20" y="-20" width="40" height="40" fill="#fff" ${sw(5)}/><path d="M0 -20 V20 M-20 0 H20" stroke="${OUT}" stroke-width="10"/></g>`;
  return g+'</g>'}
function skyTop(id='g_day'){let s=sky(id)+clouds(300,'#fff',.55,6,90,3)+clouds(1300,'#fff',.45,6,140,8);return s}
function seaTop(){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="url(#g_sea)"/>`;for(let i=0;i<40;i++){const x=(rnd(i)*1500+T*80)%1500-200,y=rnd(i+9)*2000;s+=`<path d="M${x} ${y} q20 -12 40 0 q20 12 40 0" stroke="#5a8acc" stroke-width="6" fill="none" opacity=".6"/>`}return s+clouds(500,'#fff',.4,5,120,2)}
function flak(n=6,seed=0){let s='';for(let i=0;i<n;i++){const u=((T*.5+rnd(i+seed))%1);const x=rnd(i+seed+1)*1080,y=500+rnd(i+seed+2)*1300;s+=`<g opacity="${1-u}"><circle cx="${x}" cy="${y}" r="${30+u*90}" fill="#2a2a30"/><circle cx="${x}" cy="${y}" r="${14*(1-u)}" fill="#ffb347"/></g>`}return s}
const CB=o=>person(Object.assign({skin:'#f3cfb0',hair:'#8a5a34',hs:'short',hat:'officer',hatc:'#5a5038',coat:'#8a5a34',cs:'coat',belt:'#5a3a22',shirt:'#c8b890',pants:'#5a5038'},o));
const FS=o=>person(Object.assign({skin:'#f0c8a8',hair:'#3a2a1a',hs:'short',hat:'helmet',hatc:'#6a4a2a',coat:'#5a5a50',cs:'coat',belt:'#3a3a30',shirt:'#c8ccc0',pants:'#4a4a40'},o));
function cockpit(inner,glass=true){return `${inner}<path d="M-200 900 Q540 500 1280 900 L1280 2200 L-200 2200Z" fill="none"/>${glass?`<path d="M80 2000 L180 820 Q540 640 900 820 L1000 2000" fill="none" stroke="#3a3a40" stroke-width="40"/><path d="M200 900 Q540 760 880 900" fill="none" stroke="#fff" stroke-width="14" opacity=".35"/>`:''}`}

const SCENES=[
 {at:0,cam:[[0,1.18,540,1330],[2.2,1.02,540,1250],[4.2,1.08,540,1280]],draw:(lt)=>{let s=skyTop('g_dawn')+speedLines(540,1300,20,'#fff',.25);
   s+=b17(470,1300,.95,-90,.8)+bf109(880+Math.sin(T*2)*10,1250+Math.sin(T*1.5)*20,.85,-90);
   s+=`<g transform="translate(470,1300)"><circle r="${260+10*Math.sin(T*6)}" fill="none" stroke="#ff4040" stroke-width="10" opacity=".8"/><path d="M-320 0 H-200 M200 0 H320 M0 -320 V-200 M0 200 V320" stroke="#ff4040" stroke-width="10"/></g>`;return s}},
 {at:TW('Diciembre')-.05,tr:'iris',cam:[[0,1.0,540,1100],[2.4,1.1,540,1200]],draw:(lt)=>{let s=skyTop('g_storm')+flak(8,3);
   for(let i=0;i<3;i++)s+=b17(240+i*300,1300+(i%2)*220,.42,-90,0);return s+sticker(540,820,'DICIEMBRE 1943',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Charlie')-.1,tr:'slide',cam:[[0,1.25,540,1330],[4.2,1.12,540,1280]],draw:(lt)=>{let s=sky('g_day')+rays(540,1200,'#fff',.2,18,T*.3)+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+floor(1620,'g_wood');
   s+=CB({x:540,y:1900,s:1.05,smile:.6,arms:[20,20]});
   return s+sticker(540,1440,'CHARLIE BROWN',110,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1600,'AMERICANO · 21 AÑOS',58,'#fff',OUT,2,(lt-1.3)/.3)}},
 {at:TW('avión')-.3,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.12,540,1220],[6,1.2,540,1260]],draw:(lt)=>{let s=skyTop('g_storm')+flak(5,7);
   s+=b17(540,1300,1.05,-90,1);
   const a=(w)=>(lt-(TW(w)-SCENES[3].at))/.3;
   return s+sticker(540,820,'¡DESTROZADO!',110,RED,'#fff',-3,(lt-.6)/.3)+sticker(300,1480,'MOTOR PARADO',60,'#fff',OUT,-6,a('motor'))+sticker(780,1560,'COLA ROTA',60,'#fff',OUT,5,a('cola'))+sticker(540,1660,'1 MUERTO · VARIOS HERIDOS',58,YEL,OUT,-2,a('compañero'))}},
 {at:TW('Entonces')-.1,tr:'flash',cam:[[0,1.0,540,1150],[2.4,1.08,620,1200]],draw:(lt)=>{let s=skyTop('g_storm');
   s+=b17(420,1300,.9,-90,.8)+bf109(1300-eo(lt/1.6)*420,1250,.85,-90)+(lt<1.6?speedLines(900,1250,14,'#fff',.4):'');
   return s+exclaim(860,980,(lt-1.4)/.3,'!')+sticker(540,820,'UN CAZA ALEMÁN',100,'#fff',OUT,-3,(lt-.4)/.3)}},
 {at:TW('piloto',1)-.1,tr:'iris',cam:[[0,1.3,540,1300],[4,1.15,540,1260]],draw:(lt)=>{let s=sky('g_storm')+clouds(700,'#fff',.6,6,200,4)+speedLines(540,1200,18,'#fff',.25);
   s+=cockpit(FS({x:540,y:2050,s:1.15,glasses:1,grit:lt<2,smile:0,look:-1,arms:[20,20]}));
   return s+sticker(540,1500,'FRANZ STIGLER',110,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,1660,'AS CON 27 VICTORIAS',62,'#fff',OUT,2,(lt-(TW('veintisiete')-SCENES[5].at))/.3)}},
 {at:TW('basta')-.4,tr:'zoom',cam:[[0,1.0,540,1150],[1.3,1.15,540,1200]],draw:(lt)=>{let s=skyTop('g_storm')+b17(540,1250,.9,-90,.8);
   s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#5a0a14" opacity="${.25+.1*Math.sin(T*10)}"/><g transform="translate(540,1250)"><circle r="300" fill="none" stroke="#ff4040" stroke-width="12"/><circle r="10" fill="#ff4040"/><path d="M-360 0 H-60 M60 0 H360 M0 -360 V-60 M0 60 V360" stroke="#ff4040" stroke-width="10"/></g>`;
   return s+sticker(540,1680,'LE BASTA UNA RÁFAGA',84,RED,'#fff',-3,(lt-.1)/.3)}},
 {at:TW('Pero')-.1,tr:'iris',cam:[[0,1.0,540,1150],[3.4,1.12,540,1250]],draw:(lt)=>{let s=sky('g_wall')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#4a4a40"/>`;
   for(let i=0;i<9;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${700+rnd(i+4)*500}" r="${30+rnd(i+2)*30}" fill="#bfe6ff" ${sw(7)}/>`;s+=`<path d="M-200 700 H1300 M-200 1500 H1300" stroke="#3a3a30" stroke-width="20"/>`+floor(1550);
   for(let i=0;i<3;i++)s+=person({x:200+i*340,y:1900,s:.7,skin:['#f3cfb0','#e9bb98','#f0c4a0'][i],hair:'#5a3a22',hs:'short',hat:'cap',hatc:'#5a5038',coat:'#8a5a34',cs:'coat',belt:'#5a3a22',pants:'#5a5038',sad:1,patches:i!==1,tear:i===1,sweat:i===2,arms:[30,30],elbows:[40,60],tilt:i===1?-8:6});
   return s+sticker(540,820,'VE A LOS HERIDOS',100,YEL,OUT,-3,(lt-.6)/.3)}},
 {at:TW('dispara')-.5,tr:'flash',cam:[[0,1.35,540,1300],[1.3,1.45,540,1290]],draw:(lt)=>{let s=sky('g_storm')+clouds(700,'#fff',.6,6,150,4);
   s+=cockpit(FS({x:540,y:2050,s:1.15,glasses:1,sad:1,smile:0,arms:[20,20],shock:.15}));return s+stamp(540,1550,'NO DISPARA',(lt-.4)/.3,'#3ad66b',110,-8)}},
 {at:TW('pillan')-.4,tr:'zoom',cam:[[0,1.0,540,1150],[2.4,1.12,540,1250]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,520,.7)+floor(1550);
   for(let i=0;i<3;i++)s+=`<g opacity=".85">${person({x:180+i*360,y:1500,s:.55,skin:'#1a1424',hair:'#1a1424',hat:'officer',hatc:'#1a1424',coat:'#1a1424',cs:'uniform',pants:'#1a1424',epaulet:'#1a1424',shirt:'#1a1424',noBlink:true,eyes:'squint'})}</g>`;
   s+=FS({x:540,y:1900,s:.95,sweat:1,tremble:.4,shock:.6,noBlink:true,arms:[20,20]});
   return s+stamp(540,1100,'CONSEJO DE GUERRA',(lt-.5)/.3,RED,80,-8)+sticker(540,1660,'SI LE PILLAN…',100,'#fff',OUT,-3,(lt-.1)/.3)}},
 {at:TW('Vuela')-.1,tr:'slide',cam:[[0,1.0,540,1150],[4,1.1,540,1200]],draw:(lt)=>{let s=skyTop('g_day')+flak(6,11);
   s+=b17(470,1300,.85,-90,.6)+bf109(820,1300,.7,-90);
   s+=`<path d="M690 1150 Q760 1000 820 1150" stroke="${YEL}" stroke-width="10" fill="none" stroke-dasharray="20 14"/>`;
   return s+sticker(540,820,'PEGADO A SU ALA',100,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1680,'PARA QUE NO LE DISPAREN',64,'#fff',OUT,3,(lt-(TW('baterías')-SCENES[10].at))/.3)}},
 {at:TW('Allí')-.1,tr:'iris',cam:[[0,1.0,540,1150],[.9,1.0,540,1150],[2,1.0,540,1150]],draw:(lt)=>{
   if(lt<1.2){let s=sky('g_day')+`<rect x="-200" y="1400" width="1500" height="900" fill="url(#g_sea)"/>`+clouds(700,'#fff',.6,6,100,4);s+=cockpit(FS({x:540,y:2050,s:1.15,glasses:1,smile:.6,arms:[20,165],elbows:[10,115]}));return s+sticker(540,1550,'LE SALUDA…',110,YEL,OUT,-3,(lt-.3)/.3)}
   let s=seaTop()+b17(470,1150-(lt-1.2)*100,.8,-90,.4)+bf109(760+(lt-1.2)*500,1250+(lt-1.2)*300,.65,-60+(lt-1.2)*60);
   return s+sticker(540,1650,'…Y SE DA LA VUELTA',90,'#fff',OUT,-3,(lt-1.3)/.3)}},
 {at:TW('Brown',1)-.15,tr:'flash',cam:[[0,1.0,540,1150],[3,1.1,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,520,.7)+floor(1550,'g_wood');
   s+=`<rect x="120" y="760" width="840" height="520" fill="#e8dcc0" ${sw(9)}/><path d="M200 900 Q400 820 600 980 T900 900" stroke="#3a7bd5" stroke-width="8" fill="none"/>${[0,1,2,3].map(i=>`<circle cx="${260+i*190}" cy="${960+(i%2)*120}" r="16" fill="${RED}" ${sw(4)}/>`).join('')}`;
   s+=CB({x:540,y:1900,s:.95,hair:'#9a9aa0',hat:'none',look:Math.sin(T),arms:[20,140],elbows:[10,100],sad:1});
   return s+sticker(540,1480,'¿QUIÉN FUE?',110,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,1640,'LE BUSCA DURANTE AÑOS',64,YEL,OUT,3,(lt-(TW('busca')-SCENES[12].at))/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#1a1414',hs:'bun',fem:1,coat:'#3ad66b',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('mil',1)-.1,tr:'slide',cam:[[0,1.0,540,1150],[4,1.12,540,1220]],draw:(lt)=>{let s=sky('g_night')+rays(540,1200,'#ffe9a8',.15,18,T*.3);
   const op=cl((lt-1.6)/.6);s+=`<g transform="translate(540,1250) rotate(${-4+Math.sin(T*2)*2}) scale(${back(lt/.4)})"><rect x="-380" y="-250" width="760" height="500" rx="14" fill="#f3e9d2" ${sw(12)}/><path d="M-380 -250 L0 ${40-op*300} L380 -250" fill="#e8dcc0" ${sw(10)}/><g transform="translate(250,-150) rotate(8)"><rect x="-60" y="-70" width="120" height="140" fill="#c0392b" ${sw(6)}/><text x="0" y="16" text-anchor="middle" font-family="Anton" font-size="44" fill="#fff">CAN</text></g></g>`;
   if(op>.5)s+=paper(540,1250,700,360,3,[],'',RED,(op-.5)*2)+txt(540,1230,'«YO FUI EL QUE',70,OUT,'Anton',0)+txt(540,1320,'TE ESCOLTÓ»',80,RED,'Anton',0);
   return s+sticker(540,820,'1990: UNA CARTA',96,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Fueron')-.1,tr:'iris',cam:[[0,1.0,540,1150],[3,1.12,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1050,130)+rays(540,1050,'#fff',.2,18,T*.3)+`<path d="M-200 1550 Q540 1500 1300 1550 L1300 2200 L-200 2200Z" fill="#7ab45a" ${sw(8)}/>`;
   s+=CB({x:360,y:1880,s:.9,hair:'#e0e0e6',hat:'none',smile:1,arms:[20,110],elbows:[10,70],coat:'#3a4a6a',cs:'suit',tie:'#2a4a8a',shirt:'#fff',pants:'#3a4a6a'})+FS({x:720,y:1880,s:.9,hat:'none',hair:'#e0e0e6',hs:'bald',glasses:1,smile:1,flip:true,arms:[20,110],elbows:[10,70],coat:'#5a4a3a',cs:'suit',tie:'#8a2a2a',shirt:'#fff',pants:'#5a4a3a'});
   return s+sticker(540,820,'AMIGOS HASTA EL FINAL',86,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,960,'MURIERON EL MISMO AÑO: 2008',62,'#fff',OUT,3,(lt-(TW('murieron')-SCENES[15].at))/.3)}},
 {at:TW('Tú')-.3,tr:'flash',cam:[[0,1,540,1000],[3,1.05,540,1000]],draw:(lt)=>{let s=skyTop('g_dawn')+b17(380,1450,.6,-90,.6)+bf109(820,1430,.55,-90);s+=choice(540,760,'DISPARAR','DEJARLE IR',(lt-.4)/.3,84);return s}},
];
