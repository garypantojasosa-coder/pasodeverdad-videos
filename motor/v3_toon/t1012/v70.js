// PV70 · El Caballo de Madera: fuga de Stalag Luft III (29-10-1943) con un potro de gimnasia
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['Escaparon','nazi','potro','gimnasia','Stálag','micrófonos','túneles','idea','madera','alambrada','saltan','escondido','cava','golpes','ruido','arena','bolsas','sospechan','nada','Ciento','catorce','dentro','tres','tren','noruego','margarina','Suecia','Mándaselo','creer','setenta','Gran','Evasión','casa','saltar','cavar'];
const HOOK={end:TW('Mil')-.05,y:170,lines:[['ESCAPARON DE UN',WHITE,96],['CAMPO NAZI…',WHITE,120],['¡CON UN POTRO',YEL,124],['DE GIMNASIA!',YEL,124]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('golpes'),.6,8],[TW('Salen'),.3,8]];

const POW=o=>person(Object.assign({skin:'#f2cfae',hair:'#7a5a32',hs:'short',coat:'#5a6a8a',cs:'uniform',shirt:'#c8d0dc',pants:'#4a5672',epaulet:'#4a5672'},o));
const GRD=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a4a3a',hs:'short',hat:'helmet',hatc:'#5a6052',coat:'#6a7062',cs:'coat',belt:'#2a2a22',shirt:'#5a6058',pants:'#4a5048'},o));
function horse(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-230 0 L-170 -300 L170 -300 L230 0Z" fill="#c98a4a" ${sw(9)}/>`;
  for(let i=1;i<5;i++)g+=`<path d="M${-230+i*12} ${-i*60} H${230-i*12}" stroke="#8a5a2a" stroke-width="6"/>`;
  g+=`<rect x="-200" y="-340" width="400" height="56" rx="26" fill="#7a3a22" ${sw(8)}/><path d="M-170 -322 H170" stroke="#a85a3a" stroke-width="8" stroke-dasharray="14 10"/>`;
  g+=`<rect x="-150" y="-140" width="40" height="70" rx="8" fill="#5a3a1a" ${sw(5)}/><rect x="110" y="-140" width="40" height="70" rx="8" fill="#5a3a1a" ${sw(5)}/>`;
  if(o.cut){g+=`<path d="M-200 -10 L-150 -280 L150 -280 L200 -10Z" fill="#3a2a1a" opacity=".85"/>`;(o.inside||[]).forEach((c,i)=>{g+=`<g transform="translate(${-90+i*90},-20)">${POW({x:0,y:0,s:.28,sweat:1,shock:.4,noBlink:true,arms:[30,30],elbows:[100,100],headDy:40})}</g>`})}
  return g+'</g>'}
function hut(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-220" width="600" height="220" fill="#7a5a3a" ${sw(8)}/><path d="M-330 -220 L0 -360 L330 -220Z" fill="#4a3a32" ${sw(8)}/>${[-200,0,200].map(wx=>`<rect x="${wx-45}" y="-170" width="90" height="80" fill="#2a2a3a" ${sw(5)}/>`).join('')}${[0,1,2,3,4,5].map(i=>`<path d="M${-300+i*100} -220 V0" stroke="#5a4028" stroke-width="5"/>`).join('')}<rect x="-310" y="0" width="620" height="40" fill="#5a4a3a" ${sw(6)}/></g>`}
function tower(x,y,s,beam=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-80 0 L-50 -440 M80 0 L50 -440 M-70 -150 L60 -300 M70 -150 L-60 -300" ${sw(14)} fill="none"/><rect x="-110" y="-560" width="220" height="130" fill="#6a5a42" ${sw(8)}/><rect x="-90" y="-540" width="180" height="60" fill="#1a1424"/><path d="M-140 -560 L0 -640 L140 -560Z" fill="#4a3a2a" ${sw(8)}/>`;
  if(beam)g+=`<g transform="translate(-60,-500) rotate(${100+Math.sin(T*.8)*30})"><path d="M0 -14 L1300 -180 L1300 180 L0 14Z" fill="#fff6c8" opacity="${.35*beam}"/></g>`;
  return g+'</g>'}
function fence(y,col='#7a7a82'){let s='';for(let i=0;i<12;i++)s+=`<rect x="${-200+i*140}" y="${y-260}" width="18" height="270" fill="#5a4a3a" ${sw(5)}/>`;for(let r=0;r<6;r++)s+=`<path d="M-200 ${y-240+r*44} H1300" stroke="${col}" stroke-width="4"/>`;for(let i=0;i<60;i++)s+=`<path d="M${-180+i*25} ${y-246+(i%6)*44} l10 12 M${-170+i*25} ${y-246+(i%6)*44} l-10 12" stroke="${col}" stroke-width="4"/>`;return s}
function earth(y){return `<rect x="-300" y="${y}" width="1700" height="${2400-y}" fill="#8a6038" ${sw(8)}/>`+[...Array(26)].map((_,i)=>`<circle cx="${rnd(i+5)*1300-100}" cy="${y+60+rnd(i+9)*700}" r="${6+rnd(i)*14}" fill="#6a4628"/>`).join('')}
function digger(x,y,s,ph){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="200" ry="90" fill="#4a3018" ${sw(6)}/>${POW({x:-30,y:110,s:.36,noLegs:true,sweat:1,arms:[100+Math.sin(ph)*40,140],elbows:[60,30],coat:'#c8c0b0',cs:'sweater',handR:`<g transform="translate(0,140) rotate(${Math.sin(ph)*40})"><rect x="-8" y="0" width="16" height="90" fill="#8a5a34" ${sw(4)}/><path d="M-30 90 L30 90 L20 140 L-20 140Z" fill="#a0a8b0" ${sw(4)}/></g>`})}</g>`}
function vaulter(x,y,s,ph){const u=(ph%1);const jx=-260+u*520,jy=-Math.sin(u*Math.PI)*320;return POW({x:x+jx*s,y:y+jy*s,s:.75*s,coat:'#f2f2ee',cs:'sweater',pants:'#3a4a6a',smile:.8,arms:[150-u*60,150-u*60],elbows:[20,20],walk:u<.3||u>.8?T*10:null})}
function train(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let c=0;c<3;c++){const cx=-700+c*460;g+=`<rect x="${cx}" y="-220" width="420" height="200" rx="14" fill="${c?'#7a2a2a':'#2a2a30'}" ${sw(8)}/>`+[0,1,2].map(i=>`<rect x="${cx+40+i*125}" y="-190" width="90" height="70" fill="#ffd98a" ${sw(5)}/>`).join('')+`<circle cx="${cx+90}" cy="-10" r="40" fill="#3a3a3a" ${sw(6)}/><circle cx="${cx+330}" cy="-10" r="40" fill="#3a3a3a" ${sw(6)}/>`}
  g+=`<rect x="680" y="-300" width="80" height="120" fill="#2a2a30" ${sw(7)}/>`+smoke(720,-320,6,3,'#c8c0c8');return g+'</g>'}
function steamerSE(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">${smoke(60,-360,6,7,'#4a4450')}<path d="M-440 -60 L420 -60 L360 90 L-380 90Z" fill="#3a3a44" ${sw(10)}/><rect x="-220" y="-180" width="320" height="120" fill="#e8e1d0" ${sw(8)}/><rect x="20" y="-340" width="80" height="170" fill="#2a2a30" ${sw(8)}/><g transform="translate(-380,-160)"><rect width="150" height="96" fill="#2a6ad0" ${sw(6)}/><rect x="40" width="26" height="96" fill="${YEL}"/><rect y="36" width="150" height="24" fill="${YEL}"/></g>${[...Array(4)].map((_,i)=>`<rect x="${200+i*50}" y="-110" width="44" height="50" fill="#a07a4a" ${sw(5)}/>`).join('')}</g>`}
function campBg(night=0){return sky(night?'g_night':'g_day')+(night?stars(60,800,3)+moon(840,520,70):clouds(320,'#fff',.8,4,12,3))+`<path d="M-300 1300 L1400 1300 V2400 H-300Z" fill="${night?'#3a3a36':'#a0906a'}" ${sw(8)}/>`+[...Array(5)].map((_,i)=>pine(-80+i*300,1310,.9,night?'#1a3a2a':'#2a5a3a')).join('')}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1380],[2.2,1.05,540,1350],[4.4,1.12,540,1380]],draw:(lt)=>{let s=campBg()+fence(1300)+tower(940,1310,.7,0)+earth(1560);
   s+=`<path d="M490 1560 V1820 H760" stroke="#3a2412" stroke-width="80" fill="none"/>`+digger(760,1800,.8,T*8);
   s+=horse(490,1560,.8)+vaulter(490,1560,1,T*.55);
   s+=GRD({x:100,y:1560,s:.62,smile:.4,arms:[20,20]});return s}},
 {at:TW('Mil')-.08,tr:'iris',cam:[[0,1.0,540,1150],[3,1.08,540,1180]],draw:(lt)=>{let s=campBg()+hut(280,1460,.8)+hut(820,1500,.7)+fence(1700)+tower(100,1720,.8)+tower(980,1720,.8);
   return s+sticker(540,780,'1943',150,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,960,'STALAG LUFT III',90,'#fff',OUT,3,(lt-(TW('Stálag')-TW('Mil')+.1))/.3)+sticker(540,1670,'CAMPO PARA PILOTOS ALIADOS',58,YEL,OUT,-2,(lt-(TW('pilotos')-TW('Mil')))/.3)}},
 {at:TW('guardias')-.25,tr:'slide',cam:[[0,1.0,540,1250],[3,1.08,540,1300]],draw:(lt)=>{let s=campBg()+fence(1300)+earth(1300);
   for(let i=0;i<3;i++){const mx=200+i*340;s+=`<g transform="translate(${mx},1560)"><rect x="-26" y="-60" width="52" height="90" rx="20" fill="#3a3a40" ${sw(6)}/><path d="M0 -60 V-260" stroke="#2a2a30" stroke-width="8" stroke-dasharray="16 10"/>${[1,2,3].map(r=>`<path d="M${-30-r*30} ${-10} a${30+r*30} ${30+r*30} 0 0 1 0 ${40}" stroke="#fff36b" stroke-width="6" fill="none" opacity="${(Math.sin(T*6-r)+1)/2}"/>`).join('')}</g>`}
   s+=GRD({x:820,y:1300,s:.75,flip:true,eyes:'squint',arms:[160,160],elbows:[120,120],handL:'',handR:''})+'';
   return s+sticker(540,1670,'MICRÓFONOS BAJO TIERRA',70,YEL,OUT,-3,(lt-(TW('micrófonos')-TW('guardias')+.25))/.3)}},
 {at:TW('Pero')-.1,tr:'zoom',cam:[[0,1.15,540,1350],[2.4,1.05,540,1320]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,620,.7)+floor(1620,'g_wood');
   for(let i=0;i<3;i++)s+=POW({x:240+i*300,y:1900,s:.78,smile:lt>1.6?.8:0,look:lt>1.6?0:(i-1),arms:[20,i===1&&lt>1.6?160:20],elbows:[10,i===1&&lt>1.6?30:10],hair:['#7a5a32','#2a1a12','#c98a3a'][i]});
   if(lt>1.6)s+=`<g transform="translate(540,${760-eo((lt-1.6)/.4)*40})"><circle r="70" fill="#fff36b" ${sw(8)}/><rect x="-30" y="60" width="60" height="40" fill="#8a949f" ${sw(6)}/></g>`+rays(540,760,'#fff36b',.25,14,T*.6);
   return s+sticker(540,1720,'3 PRESOS BRITÁNICOS',80,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Construyen')-.1,tr:'slide',cam:[[0,1.1,540,1350],[1.4,1.0,540,1300],[3.6,1.0,540,1300]],draw:(lt)=>{const go=TW('cada')-TW('Construyen')+.1;let s;
   if(lt<go){s=sky('g_wall')+lampCone(540,240,620,.6)+floor(1620,'g_wood')+horse(540,1620,.9*eo(lt/1));const hm=Math.abs(Math.sin(T*10));
     s+=POW({x:200,y:1900,s:.75,grit:1,arms:[20,90+hm*60],elbows:[10,30],handR:`<g transform="translate(0,140) rotate(${-60+hm*40})"><rect x="-8" y="0" width="16" height="90" fill="#8a5a34" ${sw(4)}/><rect x="-34" y="80" width="68" height="34" fill="#8a949f" ${sw(4)}/></g>`})+(hm>.9?`<text x="330" y="1280" font-family="Anton" font-size="80" fill="${YEL}" stroke="${OUT}" stroke-width="10" paint-order="stroke">¡TOC!</text>`:'');
     return s+sticker(540,780,'UN POTRO DE MADERA',90,YEL,OUT,-3,(lt-.4)/.3)}
   const u=eo((lt-go)/1.4);s=campBg()+fence(1300)+tower(980,1310,.6);
   s+=horse(160+u*380,1600,.8)+POW({x:40+u*380,y:1640,s:.6,walk:u<1?T*9:null,arms:[90,90],elbows:[20,20]})+POW({x:290+u*380,y:1640,s:.6,walk:u<1?T*9:null,arms:[90,90],elbows:[20,20],hair:'#2a1a12'});
   return s+sticker(540,780,'JUNTO A LA ALAMBRADA',84,'#fff',OUT,-3,(lt-go-.2)/.3)}},
 {at:TW('Mientras')-.1,tr:'iris',cam:[[0,1.0,540,1250],[2.2,1.18,560,1620,'cut'],[4.2,1.0,540,1300]],draw:(lt)=>{let s=campBg()+fence(1300)+tower(980,1310,.6)+earth(1560);
   s+=`<path d="M540 1560 V1800 H860" stroke="#3a2412" stroke-width="80" fill="none"/>`+digger(820,1790,.8,T*9);
   s+=horse(540,1560,.85)+vaulter(540,1560,1,T*.7)+POW({x:120,y:1560,s:.55,smile:.7,coat:'#f2f2ee',cs:'sweater',arms:[30,30]});
   return s+sticker(540,780,'ENCIMA: SALTAN',84,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,1680,'DEBAJO: UNO CAVA',84,YEL,OUT,3,(lt-(TW('debajo')-TW('Mientras')+.1))/.3)}},
 {at:TW('golpes')-.25,tr:'zoom',cam:[[0,1.0,540,1300],[2,1.1,540,1350]],draw:(lt)=>{let s=campBg()+earth(1500);const th=(T*1.4)%1<.15;
   s+=horse(400,1500,.75)+vaulter(400,1500,.9,T*1.4);
   if(th)s+=burst(400,1500,180,YEL,14,T)+txt(400,1250,'¡PUM!',120,YEL,'Anton',18);
   s+=`<g transform="translate(400,1700)"><rect x="-26" y="-60" width="52" height="90" rx="20" fill="#3a3a40" ${sw(6)}/></g>`;
   s+=GRD({x:860,y:1500,s:.7,flip:true,eyes:'squint',smile:.2,arms:[160,160],elbows:[120,120]});
   return s+sticker(540,780,'EL RUIDO SE TAPA',90,YEL,OUT,-3,(lt-(TW('ruido')-TW('golpes')+.25))/.3)}},
 {at:TW('arena')-.4,tr:'slide',cam:[[0,1.15,540,1500],[3,1.05,540,1450]],draw:(lt)=>{let s=campBg()+earth(1400)+`<rect x="490" y="1400" width="100" height="340" fill="#3a2412"/><path d="M540 1740 H1100" stroke="#3a2412" stroke-width="90"/>`;
   s+=horse(540,1400,.9,{cut:1,inside:[]});
   for(let i=0;i<4;i++){const u=((T*.5+i/4)%1);s+=`<g transform="translate(540,${1740-u*480})"><path d="M-40 -30 Q0 -60 40 -30 L50 40 Q0 60 -50 40Z" fill="#d8c8a0" ${sw(6)}/><path d="M-20 -40 L20 -40" ${sw(5)}/></g>`}
   return s+sticker(540,780,'LA ARENA, EN BOLSAS',88,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,940,'DENTRO DEL POTRO',70,'#fff',OUT,3,(lt-1)/.3)}},
 {at:TW('miran')-.6,tr:'iris',cam:[[0,1.3,800,1200],[1.6,1.0,540,1250],[3,1.05,540,1260]],draw:(lt)=>{let s=campBg()+fence(1350)+tower(800,1350,.9)+horse(300,1650,.7)+vaulter(300,1650,.8,T*.7);
   s+=`<g transform="translate(800,1100) scale(.42)">${head({skin:'#f0c8a8',hat:'helmet',hatc:'#5a6052',smile:.6,eyes:lt>1.8?'squint':'open'})}</g>`;
   return s+stamp(540,1670,'NO SOSPECHAN NADA',(lt-(TW('sospechan')-TW('miran')+.6))/.3,'#2a9a4a',86,-6)}},
 {at:TW('Ciento')-.15,tr:'flash',cam:[[0,1.0,540,1150],[2.4,1.1,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1300,140,'#ffb070')+rays(540,1300,'#ffe0b0',.18,18,T*.2)+`<path d="M-300 1420 L1400 1420 V2400 H-300Z" fill="#5a4a3a" ${sw(8)}/>`+fence(1420,'#3a3a40');
   return s+counterBox(540,1100,Math.round(eo((lt-.1)/1.2)*114),'DÍAS CAVANDO',cl(lt/.3))+sticker(540,1700,'AL ANOCHECER…',86,YEL,OUT,-3,(lt-(TW('anochecer')-TW('Ciento')+.15))/.3)}},
 {at:TW('potro',3)-.3,tr:'zoom',cam:[[0,1.2,540,1500],[2,1.05,540,1450]],draw:(lt)=>{let s=campBg(1)+fence(1300,'#5a5a62')+tower(980,1310,.6,1);
   s+=horse(540,1640,1.05,{cut:1,inside:[1,1,1]})+POW({x:220,y:1660,s:.55,arms:[90,90],elbows:[20,20],sweat:1})+POW({x:860,y:1660,s:.55,flip:true,arms:[90,90],elbows:[20,20],sweat:1});
   return s+sticker(540,780,'3 HOMBRES DENTRO',96,YEL,OUT,-3,(lt-(TW('tres',1)-TW('potro',3)+.3))/.3)}},
 {at:TW('Salen')-.15,tr:'iris',cam:[[0,1.0,540,1300],[1.8,1.1,540,1320]],draw:(lt)=>{let s=sky('g_night')+stars(80,900,6)+moon(820,520,70)+`<path d="M-300 1400 L1400 1400 V2400 H-300Z" fill="#2a3a2a" ${sw(8)}/>`+fence(1400,'#5a5a62');
   for(let i=0;i<6;i++)s+=pine(-60+i*230,1720+(i%2)*40,1.0,'#13301f');
   const up=eo(lt/.8);s+=`<ellipse cx="560" cy="1760" rx="120" ry="40" fill="#0a0a0a" ${sw(6)}/>`+`<g transform="translate(0,${(1-up)*200})">${POW({x:560,y:1820,s:.7,noLegs:true,sweat:1,shock:.5,coat:'#2a2a3a',arms:[150,150],elbows:[30,30]})}</g>`;
   return s+sticker(540,820,'¡FUERA DE LA ALAMBRADA!',76,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('suben')-.4,tr:'slide',cam:[[0,1.0,540,1200],[1.4,1.05,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(60,900,8)+moon(200,500,60)+`<path d="M-300 1500 H1400 V2400 H-300Z" fill="#2a2a2a"/>`+`<path d="M-300 1520 H1400 M-300 1560 H1400" stroke="#8a8a92" stroke-width="10"/>`;
   return s+train(800-lt*260,1500,.9)+sticker(540,820,'¡AL TREN!',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Uno')-.15,tr:'zoom',cam:[[0,1.2,540,1350],[2.2,1.05,540,1320]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,560,.6)+floor(1620,'g_wood');
   s+=POW({x:420,y:1900,s:.9,hat:'fedora',hatc:'#3a3a3a',coat:'#5a4a3a',cs:'suit',tie:'#2a6ad0',shirt:'#fff',pants:'#4a3a2a',smile:.6,sweat:lt>2.5?1:0,arms:[20,40],elbows:[10,10],handR:`<g transform="translate(0,150)"><rect x="-60" y="0" width="120" height="90" rx="10" fill="#f3e9d2" ${sw(6)}/><text x="0" y="56" text-anchor="middle" font-family="Anton" font-size="28" fill="${RED}">MARGARINA</text></g>`});
   s+=`<g transform="translate(820,1500)"><rect x="-90" y="-60" width="180" height="120" rx="12" fill="#ffe08a" ${sw(7)}/>${txt(0,20,'MARGARINA',40,RED,'Anton',0)}</g>`;
   return s+sticker(540,780,'VENDEDOR NORUEGO',94,YEL,OUT,-3,(lt-.4)/.3)+stamp(540,1200,'¡SIN HABLAR NORUEGO!',(lt-(TW('sin')-TW('Uno')+.15))/.3,RED,72,-6)}},
 {at:TW('cuela')-.5,tr:'iris',cam:[[0,1.0,540,1250],[1.8,1.08,540,1260]],draw:(lt)=>{let s=sky('g_dawn')+sun(800,1100,100)+`<rect x="-200" y="1250" width="1500" height="1200" fill="url(#g_sea)"/>`+waves(1250,12,.02,1.6,'#3a6aa8',.9);
   return s+steamerSE(560+lt*40,1300,1.0)+sticker(540,820,'RUMBO A SUECIA',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a8a5a',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Meses')-.1,tr:'slide',cam:[[0,1.0,540,1300],[3.6,1.05,540,1340]],draw:(lt)=>{let s=campBg(1)+earth(1300)+`<path d="M-300 1650 H1400" stroke="#2a1a0a" stroke-width="150"/>`;
   for(let i=0;i<7;i++){const x=((i*190+T*80)%1500)-200;s+=`<g transform="translate(${x},1700)">${POW({x:0,y:0,s:.3,noLegs:true,sweat:1,arms:[160,160],elbows:[20,20]})}</g>`}
   return s+counterBox(540,1180,Math.round(eo((lt-.4)/1)*76),'PRESOS ESCAPAN',cl((lt-.4)/.3))+sticker(540,1670,'LA GRAN EVASIÓN',88,YEL,OUT,-3,(lt-(TW('Gran')-TW('Meses')+.1))/.3)}},
 {at:TW('Solo')-.2,tr:'flash',cam:[[0,1.0,540,1250],[2.6,1.05,540,1260]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,9);const P2=TW('del',2)-TW('Solo')+.2;
   if(lt<P2){for(let i=0;i<76;i++){const cx=130+(i%9)*102,cy=820+Math.floor(i/9)*104;const ok=i===20||i===40||i===60;s+=`<circle cx="${cx}" cy="${cy}" r="40" fill="${ok?'#3ad06a':'#5a5a66'}" ${sw(5)}/>`}
     return s+sticker(540,1670,'SOLO 3 DE 76',100,RED,'#fff',-3,(lt-.3)/.3)}
   s+=rays(540,1250,'#ffe9a8',.2,18,T*.3)+horse(540,1620,1.0);for(let i=0;i<3;i++)s+=POW({x:250+i*290,y:1900,s:.6,smile:1,arms:[150,150],elbows:[20,20],hair:['#7a5a32','#2a1a12','#c98a3a'][i]});
   return s+stamp(540,950,'3 DE 3',(lt-P2-.6)/.3,'#2a9a4a',160,-8)}},
 {at:TW('habrías')-.45,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=campBg(1)+horse(540,1880,.6);s+=choice(540,760,'CAVAR','SALTAR',(lt-.3)/.3,100);return s}},
];
