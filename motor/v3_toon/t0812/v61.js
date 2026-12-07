// PV61 · Wojtek, el oso soldado del II Cuerpo polaco (Irán 1942 → Montecassino 1944 → zoo de Edimburgo)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['oso','batalla','proyectiles','Irán','polacos','osezno','huérfano','Vóitek','vodka','cerveza','prohíbe','mascotas','Italia','solución','alistan','Soldado','raso','número','Montecassino','imita','cajas','artillería','cabo','emblema','Mándaselo','creer','Edimburgo','kilos','visitarle','miel'];
const HOOK={end:TW('Irán')-.05,y:190,lines:[['CARGABA PROYECTILES',WHITE,104],['EN PLENA BATALLA…',WHITE,104],['¡Y ERA UN OSO!',YEL,150]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.35,12],[TW('Montecassino'),.4,14],[TW('artillería'),.3,10]];

/* ---------- oso ---------- */
function bear(o){const s=o.s||1,col=o.col||'#7a4a2a',lt2=o.light||'#c48a5a',sh=o.shock||0,sm=o.smile==null?.6:o.smile;
  const bob=o.walk!=null?Math.abs(Math.sin(o.walk))*-14:Math.sin(T*2.4+(o.x||0))*4;const aL=(o.arms?o.arms[0]:20)+Math.sin(T*2)*3,aR=(o.arms?o.arms[1]:20)+Math.sin(T*2.2+1)*3;
  let g=`<g transform="translate(${o.x||0},${o.y||0}) scale(${(o.flip?-1:1)*s},${s})"><ellipse cx="0" cy="6" rx="190" ry="26" fill="#000" opacity=".22"/>`;
  const l1=o.walk!=null?Math.sin(o.walk)*18:0;
  g+=`<g transform="rotate(${l1} -60 -150)"><rect x="-120" y="-180" width="100" height="186" rx="44" fill="${col}" ${sw(9)}/><ellipse cx="-70" cy="0" rx="62" ry="26" fill="${lt2}" ${sw(7)}/></g>`;
  g+=`<g transform="rotate(${-l1} 60 -150)"><rect x="20" y="-180" width="100" height="186" rx="44" fill="${col}" ${sw(9)}/><ellipse cx="70" cy="0" rx="62" ry="26" fill="${lt2}" ${sw(7)}/></g>`;
  g+=`<g transform="translate(0,${bob})">`;
  const arm=(side,a)=>`<g transform="translate(${side*125},-390) rotate(${-side*a})"><rect x="-38" y="-20" width="76" height="230" rx="38" fill="${col}" ${sw(9)}/><ellipse cx="0" cy="214" rx="46" ry="40" fill="${lt2}" ${sw(7)}/>${side===1&&o.handR?`<g transform="translate(0,220) rotate(${side*a})">${o.handR}</g>`:''}${side===-1&&o.handL?`<g transform="translate(0,220) rotate(${-side*a})">${o.handL}</g>`:''}</g>`;
  g+=arm(-1,aL);
  g+=`<ellipse cx="0" cy="-300" rx="165" ry="200" fill="${col}" ${sw(10)}/><ellipse cx="0" cy="-270" rx="100" ry="135" fill="${lt2}"/>`;
  if(o.uniform)g+=`<path d="M-150 -400 Q0 -450 150 -400 L140 -300 Q0 -270 -140 -300Z" fill="#6a7050" ${sw(8)}/><path d="M-30 -430 L0 -360 L30 -430" fill="none" ${sw(6)}/>${o.stripes?`<g transform="translate(120,-360) rotate(-10)"><path d="M-30 -10 L0 10 L30 -10 M-30 10 L0 30 L30 10" stroke="${YEL}" stroke-width="12" fill="none"/></g>`:''}`;
  if(o.hold)g+=o.hold;
  g+=arm(1,aR);
  // cabeza
  const hy=-560+(o.headDy||0);const tilt=(o.tilt||0)+Math.sin(T*1.6+(o.x||0)*.01)*3;
  g+=`<g transform="translate(0,${hy}) rotate(${tilt})">`;
  g+=`<circle cx="-105" cy="-100" r="52" fill="${col}" ${sw(9)}/><circle cx="-105" cy="-100" r="26" fill="${lt2}"/><circle cx="105" cy="-100" r="52" fill="${col}" ${sw(9)}/><circle cx="105" cy="-100" r="26" fill="${lt2}"/>`;
  g+=`<ellipse cx="0" cy="0" rx="150" ry="135" fill="${col}" ${sw(10)}/>`;
  g+=`<ellipse cx="0" cy="55" rx="78" ry="58" fill="${lt2}" ${sw(7)}/><ellipse cx="0" cy="22" rx="34" ry="22" fill="${OUT}"/><ellipse cx="-8" cy="15" rx="10" ry="5" fill="#fff" opacity=".6"/>`;
  const blink=(o.eyes==='closed')||(!o.noBlink&&((T*0.8+(o.x||0)*.003)%3.3)<.09);const er=18+sh*12;
  [-55,55].forEach(cx=>{g+=blink?`<path d="M${cx-20} -30 Q${cx} -18 ${cx+20} -30" fill="none" ${sw(7)}/>`:`<ellipse cx="${cx}" cy="-30" rx="${er}" ry="${er+4+sh*8}" fill="#fff" ${sw(6)}/><circle cx="${cx+(o.look||0)*8}" cy="-27" r="${Math.max(5,10-sh*4)}" fill="${OUT}"/><circle cx="${cx+(o.look||0)*8+4}" cy="-33" r="3.5" fill="#fff"/>`});
  g+=`<path d="M-80 ${-75-sh*18} L-30 ${-68-sh*18}" ${sw(9)}/><path d="M80 ${-75-sh*18} L30 ${-68-sh*18}" ${sw(9)}/>`;
  if(sh>.4)g+=`<ellipse cx="0" cy="82" rx="${22+sh*10}" ry="${14+sh*20}" fill="#5a1a2a" ${sw(6)}/>`;
  else if(o.tongue)g+=`<path d="M-34 70 Q0 112 34 70Z" fill="#5a1a2a" ${sw(6)}/><path d="M-12 86 Q0 118 14 88" fill="#ff7a8a" ${sw(5)}/>`;
  else g+=`<path d="M-34 70 Q0 ${86+sm*24} 34 70" fill="${sm>.5?'#5a1a2a':'none'}" ${sw(7)}/>`;
  g+=`<circle cx="-92" cy="40" r="18" fill="#ff7a7a" opacity=".35"/><circle cx="92" cy="40" r="18" fill="#ff7a7a" opacity=".35"/>`;
  if(o.cap)g+=`<path d="M-120 -82 Q-130 -170 0 -178 Q130 -170 120 -82 Q0 -60 -120 -82Z" fill="#6a7050" ${sw(8)}/><path d="M-120 -82 Q0 -50 160 -86 L160 -66 Q0 -30 -120 -62Z" fill="#4a5038" ${sw(6)}/><circle cx="0" cy="-130" r="16" fill="${YEL}" ${sw(4)}/>`;
  if(o.zzz)g+=`<text x="150" y="${-120-((T*40)%60)}" font-family="Anton" font-size="70" fill="#fff" stroke="${OUT}" stroke-width="5" opacity="${1-((T*40)%60)/60}">Z</text>`;
  if(o.hearts)for(let i=0;i<3;i++){const u=((T*.7+i/3)%1);g+=`<path transform="translate(${-80+i*80+Math.sin(T*3+i)*20},${-160-u*220}) scale(${.8+u*.4})" d="M0 0 c-20 -30 -60 -10 -40 20 l40 40 l40 -40 c20 -30 -20 -50 -40 -20Z" fill="#ff4d6a" opacity="${1-u}" ${sw(4)}/>`}
  g+=`</g></g></g>`;return g}
function shell(x,y,s=1,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-26 60 V-20 Q-26 -80 0 -100 Q26 -80 26 -20 V60Z" fill="#c9a23a" ${sw(7)}/><rect x="-30" y="40" width="60" height="30" fill="#a07a2a" ${sw(6)}/><path d="M-26 -10 H26" stroke="#8a6a2a" stroke-width="6"/></g>`}
function crate(x,y,s=1,rot=0,shells=true){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;if(shells)for(let i=0;i<3;i++)g+=shell(-60+i*60,-80,.8);g+=`<rect x="-110" y="-70" width="220" height="140" rx="10" fill="#9a6a3a" ${sw(9)}/><path d="M-110 -20 H110 M-110 30 H110" stroke="#6a4626" stroke-width="7"/>${txt(0,20,'25 PDR',40,'#f3e2b0','Anton',0)}</g>`;return g}
const PL=(i,o)=>person(Object.assign({skin:['#f3cfb0','#f0c4a0','#e9bb98','#f6d2b6'][i%4],hair:['#6a4a2a','#3a2a1a','#c9a060','#2a2220'][i%4],hs:'short',hat:i%2?'helmet':'beret',hatc:i%2?'#5a6040':'#7a2a2a',coat:'#6a7050',cs:'uniform',pants:'#5a6040',epaulet:'#4a5038',must:i===1?'#3a2a1a':null},o));
function explosion(x,y,r,p){if(p<=0||p>=1.4)return'';const k=back(Math.min(1,p/.35)),o=p>1?1-(p-1)/.4:1;return `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r*1.4*k}" fill="#ff8a2a" opacity=".35" filter="url(#glow)"/>${burst(x,y,r*k,'#ffb347',12,T*3)}${burst(x,y,r*.6*k,'#fff3b0',10,-T*2)}</g>`}
function battlefield(lt){let s=sky('g_storm')+`<rect x="-200" y="-200" width="1500" height="2400" fill="#ff6a2a" opacity=".12"/>`+clouds(250,'#2a2a3a',.8,6,30,9);
  s+=`<path d="M-200 1050 L120 760 L330 880 L540 640 L760 860 L980 720 L1300 980 L1300 2200 L-200 2200Z" fill="#5a5048" ${sw(9)}/>`;
  s+=`<g transform="translate(540,660)"><rect x="-150" y="-110" width="300" height="110" fill="#d8cdb8" ${sw(7)}/><path d="M-150 -110 L-120 -150 L-60 -120 L0 -170 L60 -125 L110 -160 L150 -110Z" fill="#d8cdb8" ${sw(7)}/>${[0,1,2,3].map(i=>`<rect x="${-120+i*70}" y="-80" width="30" height="50" fill="#2a2430"/>`).join('')}</g>`;
  s+=`<path d="M-200 1350 Q540 1250 1300 1350 L1300 2200 L-200 2200Z" fill="#6a5a44" ${sw(8)}/>`+smoke(200,1300,5,2,'#3a3440')+smoke(900,1250,5,8,'#3a3440');
  for(let i=0;i<3;i++){const ph=((T*.5+i*.37)%1);s+=explosion(150+i*380,1050+((i*170)%200),130,ph*2)}
  return s}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1330],[2.2,1.0,540,1230],[4,1.06,540,1260]],draw:(lt)=>{let s=battlefield(lt);
   s+=PL(0,{x:180,y:1900,s:.62,shock:1,arms:[40,150],elbows:[20,30],noBlink:true,flip:false});
   s+=bear({x:620,y:1900,s:1.05,walk:T*5,arms:[150,150],cap:true,uniform:true,smile:.8,handR:'',hold:`<g transform="translate(0,-720)">${crate(0,0,1.2)}</g>`});
   s+=`<circle cx="620" cy="1300" r="680" fill="#ffd23f" opacity="${.06+.04*Math.sin(T*6)}"/>`;
   if(lt>2.9)s+=exclaim(250,1240,(lt-2.9)/.3,'!?');return s}},
 {at:TW('Irán')-.05,tr:'iris',cam:[[0,1.0,540,1050],[3,1.08,540,1120]],draw:(lt)=>{let s=sky('g_dawn')+sun(760,900,130)+rays(760,900,'#fff4c0',.18,16,T*.2);
   s+=`<path d="M-200 1250 Q200 1100 600 1230 Q900 1120 1300 1240 L1300 2200 L-200 2200Z" fill="#e8b46a" ${sw(9)}/><path d="M-200 1480 Q300 1360 760 1480 Q1000 1420 1300 1500 L1300 2200 L-200 2200Z" fill="#d89a52" ${sw(9)}/>`+dust(30,3,'#fff0c8');
   for(let i=0;i<5;i++){const x=((i*260+T*40)%1500)-200;s+=`<g transform="translate(${x},1420) scale(.5)"><rect x="-40" y="-180" width="80" height="180" fill="#6a7050" ${sw(7)}/><path d="M-60 -180 L0 -260 L60 -180Z" fill="#6a7050" ${sw(7)}/></g>`}
   return s+sticker(540,820,'IRÁN · 1942',120,YEL,OUT,-4,(lt-.2)/.3)}},
 {at:TW('Unos')-.1,tr:'slide',cam:[[0,1.0,540,1150],[2.2,1.12,640,1300],[4.5,1.18,720,1380]],draw:(lt)=>{let s=sky('g_dawn')+sun(200,820,100)+`<path d="M-200 1350 Q540 1260 1300 1350 L1300 2200 L-200 2200Z" fill="#e8b46a" ${sw(9)}/>`;
   s+=PL(0,{x:200,y:1880,s:.75,shock:lt>2.2?.5:0,look:1,arms:[20,40]})+PL(1,{x:420,y:1880,s:.72,look:1,smile:.6,arms:[20,20]});
   s+=person({x:820,y:1880,s:.55,skin:'#d9a07a',hair:'#1a1414',hs:'messy',coat:'#e8e1d0',cs:'sweater',pants:'#8a6a4a',arms:[60,60],elbows:[60,60],smile:.5,look:-1});
   s+=bear({x:820,y:1560,s:.22,arms:[30,30],shock:.2,smile:.3,look:-1,noBlink:false});
   s+=sticker(540,820,'UN OSEZNO HUÉRFANO',90,'#fff',OUT,-3,(lt-.4)/.3)+(lt>3.4?sticker(540,960,'¡SE LO QUEDAN!',86,YEL,OUT,3,(lt-3.5)/.3):'');return s}},
 {at:TW('llaman')-.2,tr:'zoom',cam:[[0,1.25,540,1300],[1.4,1.15,540,1280]],draw:(lt)=>{let s=sky('g_day')+rays(540,1200,'#fff',.2,18,T*.4)+`<circle cx="540" cy="1300" r="560" fill="url(#g_spot)"/>`+floor(1600,'g_wood');
   s+=bear({x:540,y:1880,s:.62,arms:[40,40],smile:1,hearts:1});return s+sticker(540,1450,'WOJTEK',150,YEL,OUT,-4,(lt-.4)/.3)}},
 {at:TW('dan')-.15,tr:'flash',cam:[[0,1.0,540,1150],[3,1.12,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(80,800,3)+`<path d="M-200 1350 L-200 600 L540 300 L1300 600 L1300 1350Z" fill="#7a8050" ${sw(10)}/><path d="M540 300 V1350" stroke="#5a6040" stroke-width="10"/>`+lampCone(540,560,460,.6)+floor(1500,'g_floor');
   s+=PL(2,{x:380,y:1880,s:.85,smile:.9,arms:[20,95],elbows:[10,70],look:1,handR:`<g transform="translate(10,150) rotate(-60)"><rect x="-22" y="-120" width="44" height="120" rx="12" fill="#cfe8ff" ${sw(6)}/><rect x="-22" y="-60" width="44" height="60" fill="#fff"/><rect x="-10" y="-150" width="20" height="32" fill="#c9a23a" ${sw(4)}/>${txt(0,-80,'VODKA',22,OUT,'Anton',0)}</g>`});
   s+=bear({x:720,y:1880,s:.32,arms:[100,100],smile:.3,tongue:1,look:-1});
   s+=sticker(540,820,'LECHE…',100,'#fff',OUT,-3,(lt-.3)/.3)+sticker(540,960,'¡EN BOTELLA DE VODKA!',76,YEL,OUT,3,(lt-1.2)/.3);return s}},
 {at:TW('Duerme')-.15,tr:'iris',cam:[[0,1.0,540,1150],[1.4,1.1,540,1250],[1.5,1.0,540,1150],[3.9,1.08,540,1200]],draw:(lt)=>{
   if(lt<1.45){let s=sky('g_night')+stars(120,1000,4)+moon(820,420,80)+floor(1450,'g_floor');s+=`<path d="M100 1500 L540 900 L980 1500Z" fill="#6a7050" ${sw(10)}/><path d="M440 1500 L540 1100 L640 1500Z" fill="#2a2430" ${sw(7)}/>`;
     s+=bear({x:540,y:1900,s:.45,eyes:'closed',zzz:1,arms:[60,60],smile:.4})+PL(1,{x:270,y:1900,s:.55,eyes:'closed',arms:[30,30]})+PL(3,{x:810,y:1900,s:.55,eyes:'closed',arms:[30,30],flip:true});return s+sticker(540,820,'DUERME CON ELLOS',90,'#fff',OUT,-3,(lt-.2)/.3)}
   let s=sky('g_day')+clouds(300,'#fff',.8,5,30,2)+`<path d="M-200 1450 Q540 1380 1300 1450 L1300 2200 L-200 2200Z" fill="#c8a868" ${sw(9)}/>`+dust(20,5);
   const w=Math.sin(T*8)*8;s+=`<g transform="rotate(${w} 540 1700)">`+PL(0,{x:420,y:1880,s:.8,grit:1,arms:[110,110],elbows:[40,40],tilt:10,shock:.2})+bear({x:680,y:1880,s:.55,arms:[120,120],smile:1,tilt:-8,flip:true})+`</g>`;
   s+=sticker(540,820,'LUCHA EN BROMA',90,'#fff',OUT,-3,(lt-1.6)/.3);
   const bp=(lt-(TW('cerveza')-SCENES[5].at))/.3;if(bp>0)s+=`<g transform="translate(860,1150) scale(${back(bp)}) rotate(${Math.sin(T*4)*8})"><rect x="-80" y="-120" width="160" height="220" rx="20" fill="#ffb347" ${sw(9)}/><path d="M80 -60 q70 0 70 60 q0 60 -70 60" fill="none" ${sw(14)}/><path d="M-90 -120 q30 -50 60 -20 q30 -50 60 -10 q40 -30 50 20 Z" fill="#fff" ${sw(7)}/></g>`+sticker(540,960,'¡Y LE ENCANTA LA CERVEZA!',70,YEL,OUT,3,bp);
   return s}},
 {at:TW('Pero')-.1,tr:'slide',cam:[[0,1.0,540,1150],[4.8,1.12,600,1250]],draw:(lt)=>{let s=sky('g_day')+sun(880,560,90)+`<rect x="-200" y="1250" width="1500" height="900" fill="url(#g_sea)" ${sw(6)}/>`+waves(1260,12,.01,2,'#2f6fb0',.6);
   s+=`<g transform="translate(${560+Math.sin(T)*10},1280)"><path d="M-380 -40 L380 -40 L320 120 L-330 120Z" fill="#5a6a7a" ${sw(10)}/><rect x="-200" y="-170" width="320" height="130" fill="#e8e1d0" ${sw(8)}/><rect x="40" y="-320" width="70" height="150" fill="#c0392b" ${sw(8)}/>${smoke(75,-330,5,4,'#4a4450')}${[0,1,2].map(i=>`<circle cx="${-150+i*90}" cy="-105" r="18" fill="#9fd4ff" ${sw(5)}/>`).join('')}</g>`;
   s+=`<path d="M-200 1550 H1300 V2200 H-200Z" fill="#8a7a6a" ${sw(8)}/>`;
   s+=`<g transform="translate(300,1520) scale(${back((lt-.8)/.4)})"><rect x="-12" y="0" width="24" height="200" fill="#6a4a2a" ${sw(6)}/><rect x="-170" y="-200" width="340" height="220" rx="16" fill="#fff" ${sw(9)}/><g transform="translate(0,-90) scale(.12)">${bear({x:0,y:500,s:1,arms:[20,20],smile:0})}</g><circle cx="0" cy="-90" r="90" fill="none" stroke="${RED}" stroke-width="20"/><path d="M-64 -26 L64 -154" stroke="${RED}" stroke-width="20"/></g>`;
   s+=PL(0,{x:780,y:1880,s:.7,sad:1,arms:[20,20],flip:true})+bear({x:620,y:1880,s:.4,sad:1,smile:0,shock:.2,arms:[20,20]});
   s+=sticker(540,820,'1944: PROHIBIDO',96,RED,'#fff',-3,(lt-.2)/.3)+sticker(540,960,'MASCOTAS EN EL BARCO',72,'#fff',OUT,3,(lt-1.4)/.3);return s}},
 {at:TW('solución')-.3,tr:'zoom',cam:[[0,1.0,540,1150],[2,1.1,540,1250],[3.4,1.2,560,1300]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,520,.7)+floor(1550,'g_wood');
   s+=`<rect x="140" y="1400" width="800" height="130" fill="#6a4a2a" ${sw(9)}/><rect x="180" y="1530" width="70" height="300" fill="#5a3a22" ${sw(7)}/><rect x="830" y="1530" width="70" height="300" fill="#5a3a22" ${sw(7)}/>`;
   s+=PL(1,{x:260,y:1880,s:.85,arms:[20,lt>.9?140:30],elbows:[10,lt>.9?60:10],look:1,smile:.5,handR:lt>.9?`<g transform="translate(0,140)">${stampTool()}</g>`:''});
   s+=bear({x:740,y:1880,s:.62,cap:lt>.9,uniform:lt>.9,arms:[20,lt>1.2?150:20],smile:1,look:-1});
   s+=paper(540,1360,300,180,-4,[.8,.6,.7],'',RED,(lt-.2)/.3);
   s+=stamp(540,1350,'ALISTADO',(lt-(TW('alistan')-SCENES[7].at))/.3,RED,70,-12)+exclaim(840,1050,(lt-.2)/.3,'?');return s}},
 {at:TW('Soldado',3)-.1,tr:'flash',cam:[[0,1.0,540,1100],[3,1.1,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1100,YEL,.12,18,T*.3)+`<circle cx="540" cy="1150" r="560" fill="url(#g_spot)"/>`;
   s+=`<g transform="translate(540,1180) rotate(${-3+Math.sin(T*2)*2}) scale(${back(lt/.4)})"><rect x="-400" y="-260" width="800" height="520" rx="30" fill="#f3e2b0" ${sw(12)}/><rect x="-400" y="-260" width="800" height="100" rx="30" fill="#a8342a" ${sw(12)}/>${txt(0,-185,'WOJSKO POLSKIE',56,'#fff','Anton',0)}<rect x="-360" y="-120" width="280" height="340" fill="#cfe6ff" ${sw(8)}/><g transform="translate(-220,215) scale(.36)">${bear({x:0,y:0,s:1,cap:1,uniform:1,arms:[20,20],smile:.8,noBlink:true})}</g>${txt(-30,-40,'NOMBRE: WOJTEK',46,OUT,'Anton',0,'start')}${txt(-30,40,'RANGO: SOLDADO',46,OUT,'Anton',0,'start')}${txt(-30,120,'Nº 253',62,RED,'Anton',0,'start')}</g>`;
   return s+sticker(540,1640,'SOLDADO RASO',100,YEL,OUT,-3,(lt-.6)/.3)}},
 {at:TW('batalla',1)-.2,tr:'iris',cam:[[0,1.0,540,1100],[3.2,1.12,540,1000]],draw:(lt)=>battlefield(lt)+sticker(540,1500,'MONTECASSINO · 1944',90,RED,'#fff',-3,(lt-.3)/.3)},
 {at:TW('imita')-.65,tr:'slide',cam:[[0,1.15,600,1350],[1.5,1.0,540,1250],[3.7,1.1,640,1300]],draw:(lt)=>{let s=battlefield(lt);
   for(let i=0;i<2;i++)s+=PL(i,{x:110+i*200,y:1900,s:.6,walk:T*5+i,arms:[150,150],elbows:[20,20],handR:'',sweat:1,tilt:4});
   s+=`<g transform="translate(130,1280)">${crate(0,0,.7)}</g><g transform="translate(330,1280)">${crate(0,0,.7)}</g>`;
   s+=bear({x:720,y:1900,s:.95,walk:T*4.5,arms:[160,160],cap:1,uniform:1,smile:.9,hold:`<g transform="translate(0,-720)">${crate(0,0,1.15)}</g>`});
   s+=sticker(540,820,'¡CARGA PROYECTILES!',88,YEL,OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('ascienden')-.2,tr:'zoom',cam:[[0,1.2,540,1280],[2,1.05,540,1220]],draw:(lt)=>{let s=sky('g_day')+rays(540,1100,'#fff',.25,18,T*.3)+`<path d="M-200 1500 H1300 V2200 H-200Z" fill="#9a8a6a" ${sw(8)}/>`;
   s+=bear({x:540,y:1880,s:.78,cap:1,uniform:1,stripes:lt>.5,arms:[20,165],smile:1,noBlink:true});
   for(let i=0;i<10;i++){const u=((T*.6+i*.1)%1);s+=`<rect x="${(rnd(i)*1080)}" y="${600+u*1300}" width="24" height="14" fill="${['#ffd23f','#e2393b','#5ac8fa','#3ad66b'][i%4]}" transform="rotate(${T*200+i*40} ${rnd(i)*1080} ${600+u*1300})"/>`}
   return s+sticker(540,820,'¡ASCENDIDO A CABO!',96,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('cambia')-.2,tr:'flash',cam:[[0,1.0,540,1150],[3,1.08,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1150,YEL,.14,20,T*.3);
   const k=back(lt/.5);s+=`<g transform="translate(540,1150) scale(${k}) rotate(${Math.sin(T*2)*3})"><circle r="380" fill="#f3e2b0" ${sw(14)}/><circle r="330" fill="none" stroke="#a8342a" stroke-width="16"/><g transform="translate(-10,250) scale(.5)">${bear({x:0,y:0,s:1,arms:[150,150],smile:.6,noBlink:true,hold:`<g transform="translate(0,-700) rotate(90)">${shell(0,0,2.2)}</g>`})}</g></g>`;
   return s+sticker(540,1640,'EL EMBLEMA DE SU COMPAÑÍA',66,YEL,OUT,-3,(lt-.6)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#e9bb98',hair:'#5a3a22',hs:'wavy',fem:1,coat:'#ff8a5a',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('Acabó')-.1,tr:'slide',cam:[[0,1.0,540,1100],[3.6,1.1,600,1250]],draw:(lt)=>{let s=sky('g_dawn')+clouds(500,'#c9a0b0',.5,5,10,4);
   s+=`<path d="M-200 1000 Q200 820 540 900 L560 760 L620 760 L640 700 L700 700 L720 760 L780 760 L800 900 Q1000 860 1300 980 L1300 1300 L-200 1300Z" fill="#4a3a5a" ${sw(8)}/>`+city(1300,'#3a2e4a',6,true,.4);
   s+=`<path d="M-200 1350 H1300 V2200 H-200Z" fill="#7ab45a" ${sw(8)}/>`;
   s+=bear({x:540,y:1880,s:1.1,arms:[30,lt>1.2?150:30],smile:1,look:0});
   for(let i=0;i<12;i++)s+=`<rect x="${-180+i*120}" y="1300" width="22" height="620" fill="#5a5a62" ${sw(5)}/>`;s+=`<rect x="-200" y="1290" width="1500" height="28" fill="#5a5a62" ${sw(6)}/>`;
   s+=sticker(540,820,'ZOO DE EDIMBURGO',90,'#fff',OUT,-3,(lt-.2)/.3)+sticker(540,960,'¡CASI 500 KILOS!',96,YEL,OUT,3,(lt-(TW('kilos')-SCENES[14].at)+.5)/.3);return s}},
 {at:TW('antiguos')-.3,tr:'iris',cam:[[0,1.0,540,1150],[2.4,1.08,540,1200]],draw:(lt)=>{let s=sky('g_day')+clouds(400,'#fff',.8,5,15,6)+`<path d="M-200 1350 H1300 V2200 H-200Z" fill="#7ab45a" ${sw(8)}/>`;
   s+=bear({x:740,y:1700,s:.75,arms:[30,160],smile:1,look:-1,hearts:1});for(let i=0;i<7;i++)s+=`<rect x="${560+i*90}" y="1250" width="20" height="500" fill="#5a5a62" ${sw(5)}/>`;s+=`<rect x="540" y="1240" width="700" height="24" fill="#5a5a62" ${sw(5)}/>`;
   for(let i=0;i<2;i++)s+=PL(i+2,{x:180+i*220,y:1900,s:.72,hair:'#cfcfcf',smile:1,arms:[20,i?160:20],elbows:[10,i?20:10],look:1});
   return s+sticker(540,820,'SUS COMPAÑEROS IBAN A VERLE',64,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Tú')-.3,tr:'flash',cam:[[0,1,540,1000],[3,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+rays(540,1200,'#ffe9a8',.12,18,T*.2);
   s+=bear({x:540,y:1900,s:.72,cap:1,uniform:1,arms:[20,20],smile:.8,look:Math.sin(T*2)});s+=choice(540,760,'CERVEZA','MIEL',(lt-.4)/.3,80);return s}},
];
