// PV69 · El U-1206, el submarino alemán hundido por un váter (14-04-1945, frente a Peterhead, Escocia)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['Hitler','hundió','váter','Abril','Escocia','sesenta','metros','invento','presión','complicado','técnico','cadena','válvula','equivocada','chorro','mar','baterías','gas','tóxico','subir','patrulla','británica','ataca','capitán','hunde','botes','Mándaselo','creer','prisioneros','veinticuatro','días','guerra','aguantarte'];
const HOOK={end:TW('Abril')-.05,y:170,lines:[['UN SUBMARINO DE HITLER',WHITE,92],['SE HUNDIÓ…',WHITE,120],['¡POR UN VÁTER!',YEL,130]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.35,10],[TW('chorro'),.5,12],[TW('ataca'),.5,14],[TW('hunde'),.4,10]];

const SAIL=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a3a22',hs:'short',hat:'beanie',hatc:'#2a3550',hatc2:'#e8e1d0',coat:'#2e3a52',cs:'sweater',pants:'#232a3a'},o));
const CAPT=o=>person(Object.assign({skin:'#f0c4a0',hair:'#6a4a2a',hs:'short',hat:'officer',hatc:'#f2f2ee',coat:'#2a2f3a',cs:'uniform',shirt:'#e8e8e8',pants:'#23262e',beard:'#6a4a2a'},o));
const BRIT=o=>person(Object.assign({skin:'#f2cfae',hair:'#7a5a32',hs:'short',hat:'helmet',hatc:'#6a6a42',coat:'#7a6e48',cs:'uniform',pants:'#6a5e3a',epaulet:'#5a5232'},o));

function uboat(x,y,s,rot=0,o={}){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  g+=`<path d="M-470 10 Q-430 -55 -300 -62 L330 -62 Q450 -50 500 0 Q450 50 330 60 L-300 60 Q-430 55 -470 10Z" fill="#5d6670" ${sw(10)}/>`;
  g+=`<path d="M-440 -8 Q-300 -50 330 -52 Q430 -40 480 -6" stroke="#8a949f" stroke-width="10" fill="none" opacity=".8"/>`;
  g+=`<path d="M-300 40 H330" stroke="#4a525c" stroke-width="8"/>`;
  for(let i=0;i<14;i++)g+=`<circle cx="${-360+i*55}" cy="12" r="5" fill="#3e454e"/>`;
  g+=`<path d="M-90 -62 L-70 -190 L110 -190 L150 -62Z" fill="#69727d" ${sw(9)}/><path d="M-80 -190 L-70 -215 L100 -215 L110 -190Z" fill="#4e565f" ${sw(7)}/>`;
  g+=`<rect x="20" y="-300" width="12" height="90" fill="#4e565f" ${sw(5)}/><rect x="-30" y="-270" width="10" height="60" fill="#4e565f" ${sw(4)}/>`;
  g+=`<text x="20" y="-115" text-anchor="middle" font-family="Anton" font-size="52" fill="#d8dde2" opacity=".9">U-1206</text>`;
  g+=`<path d="M230 -62 L230 -100 L330 -100" ${sw(9)} fill="none"/><rect x="200" y="-82" width="60" height="20" fill="#4e565f" ${sw(5)}/>`;
  g+=`<path d="M-470 10 L-520 -40 L-520 60Z" fill="#4e565f" ${sw(8)}/>`;
  if(o.prop!==false){const k=Math.sin(T*30)*30;g+=`<ellipse cx="-540" cy="10" rx="12" ry="${40+Math.abs(k)}" fill="#8a949f" ${sw(5)}/>`}
  if(o.crew)o.crew.forEach((c,i)=>{g+=`<g transform="translate(${-40+i*60},-190)">${SAIL({x:0,y:0,s:.22,noLegs:true,shock:c,arms:[c>0.5?150:20,c>0.5?150:20],elbows:[20,20]})}</g>`});
  return g+'</g>'}
function seaSurface(y){return `<rect x="-200" y="${y}" width="1500" height="${2400-y}" fill="url(#g_sea)"/>`+waves(y,14,.018,1.6,'#3a6aa8',.9)+waves(y+30,10,.024,-1.2,'#2d5a96',.8,1)}
function deep(dark=0){let s=`<rect x="-300" y="-300" width="1700" height="2600" fill="${dark?'#06213e':'#0e3a6a'}"/><rect x="-300" y="-300" width="1700" height="900" fill="#2a6ab0" opacity="${dark?.2:.55}"/>`;
  for(let i=0;i<6;i++){const x=60+i*200+Math.sin(T*.7+i)*30;s+=`<path d="M${x} -300 L${x+80} -300 L${x+260} 2300 L${x+120} 2300Z" fill="#bfe6ff" opacity=".07"/>`}
  for(let i=0;i<30;i++){const x=(rnd(i+40)*1300-100+T*20*(rnd(i)-.5))%1300,y=rnd(i+90)*1900;s+=`<circle cx="${x}" cy="${y}" r="${2+rnd(i+3)*4}" fill="#cfe9ff" opacity=".35"/>`}
  return s+bubblesUp(0,1080,500,2100,18,3)}
function hullInterior(red=0){let s=`<rect x="-300" y="-300" width="1700" height="2600" fill="#3a4048"/>`;
  s+=`<path d="M-300 400 Q540 120 1400 400 L1400 -300 L-300 -300Z" fill="#2a2f36" ${sw(10)}/>`;
  for(let i=0;i<8;i++)s+=`<path d="M${-100+i*180} 380 Q${-60+i*180} 900 ${-100+i*180} 1700" stroke="#2a2f36" stroke-width="26" fill="none"/>`;
  s+=`<path d="M-300 500 H1400" stroke="#8a6a3a" stroke-width="30"/><path d="M-300 560 H1400" stroke="#5a7a8a" stroke-width="20"/><path d="M-300 610 H1400" stroke="#9a4a3a" stroke-width="14"/>`;
  for(let i=0;i<7;i++)s+=`<circle cx="${i*180}" cy="500" r="14" fill="#c9a23a" ${sw(4)}/>`;
  s+=`<circle cx="860" cy="760" r="36" fill="${red?'#ff4a3a':'#ffe9a8'}" ${sw(6)}/><circle cx="860" cy="760" r="120" fill="${red?'#ff4a3a':'#ffe9a8'}" opacity=".25" filter="url(#glow)"/>`;
  s+=`<rect x="-300" y="1620" width="1700" height="900" fill="#4a4f56" ${sw(8)}/>`;for(let i=0;i<14;i++)s+=`<path d="M${-300+i*120} 1620 V2400" stroke="#3a3f46" stroke-width="6"/>`;
  if(red)s+=`<rect x="-300" y="-300" width="1700" height="2600" fill="#ff2a1a" opacity="${.12+.08*Math.sin(T*8)}"/>`;
  return s}
function toilet(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<rect x="-150" y="-560" width="300" height="200" rx="20" fill="#e9eef2" ${sw(9)}/><rect x="-120" y="-530" width="240" height="40" rx="10" fill="#cfd8de"/>`;
  g+=`<path d="M-150 -340 H150 Q170 -200 90 -120 L70 0 H-70 L-90 -120 Q-170 -200 -150 -340Z" fill="#f3f6f8" ${sw(9)}/><ellipse cx="0" cy="-340" rx="170" ry="40" fill="#fff" ${sw(9)}/><ellipse cx="0" cy="-340" rx="120" ry="22" fill="#9fc6dc"/>`;
  g+=`<path d="M150 -470 H260 V-80" stroke="#8a949f" stroke-width="34" fill="none" stroke-linejoin="round"/><path d="M150 -470 H260 V-80" ${sw(6)} fill="none" opacity=".6"/>`;
  [[260,-380],[260,-240]].forEach(([vx,vy],i)=>{const r=o.turn&&i===o.turnIdx?o.turn*360:0;g+=`<g transform="translate(${vx},${vy}) rotate(${r})"><circle r="46" fill="${i?'#d93a3a':'#3a8ad9'}" ${sw(7)}/><path d="M-46 0 H46 M0 -46 V46" ${sw(7)}/></g>`});
  g+=`<g transform="translate(-170,-470) rotate(${o.lever||0})"><rect x="-80" y="-12" width="80" height="24" rx="10" fill="#8a949f" ${sw(6)}/></g>`;
  if(o.jet){const j=o.jet;g+=`<path d="M-60 -360 Q${-80+Math.sin(T*20)*20} ${-700*j} ${-200} ${-1000*j} L60 ${-1000*j} Q${80+Math.sin(T*17)*20} ${-700*j} 60 -360Z" fill="#7fc4d8" opacity=".9" ${sw(7)}/>`;
    for(let i=0;i<16;i++){const u=((T*1.6+rnd(i))%1);g+=`<circle cx="${-60+rnd(i+5)*120+(rnd(i+7)-.5)*u*600}" cy="${-400-u*900*j}" r="${10+rnd(i)*16}" fill="${i%3?'#9fd8ea':'#8a7a4a'}" ${sw(4)} opacity="${1-u*.4}"/>`}}
  if(o.shine)g+=`<path d="M-200 -620 l20 -50 l20 50 l50 20 l-50 20 l-20 50 l-20 -50 l-50 -20Z" fill="#fff" opacity="${.5+.5*Math.sin(T*6)}"/><path d="M220 -660 l12 -30 l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12Z" fill="#fff" opacity="${.5+.5*Math.sin(T*6+2)}"/>`;
  return g+'</g>'}
function battery(x,y,s,wet=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-160" width="180" height="200" rx="10" fill="#2a2a30" ${sw(7)}/><rect x="-60" y="-190" width="34" height="34" fill="#d93a3a" ${sw(5)}/><rect x="26" y="-190" width="34" height="34" fill="#3a3a40" ${sw(5)}/><text x="0" y="-40" text-anchor="middle" font-family="Anton" font-size="60" fill="${YEL}">+ −</text>`;
  if(wet)for(let i=0;i<4;i++){const u=((T*3+i/4)%1);g+=`<path d="M${-60+i*40} -200 l${(rnd(i)-.5)*60} ${-40-u*60} l20 10 l-10 -40" stroke="#fff36b" stroke-width="8" fill="none" opacity="${1-u}"/>`}
  return g+'</g>'}
function gasCloud(x,y,r,p){let s='';for(let i=0;i<9;i++){const a=i/9*Math.PI*2+T*.4,rr=r*p*(.5+.5*rnd(i));s+=`<circle cx="${x+Math.cos(a)*rr}" cy="${y+Math.sin(a)*rr*.6}" r="${r*.55*p}" fill="#9be06a" opacity=".55" ${sw(6)}/>`}return s+`<circle cx="${x}" cy="${y}" r="${r*.7*p}" fill="#b6ef7a" opacity=".6"/>`}
function rafPlane(x,y,s,rot=0,shoot=false){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-300 -14 L-50 -30 L0 -260 L80 -260 L70 -30 L250 -20 L300 0 L250 20 L70 30 L80 260 L0 260 L-50 30 L-300 14Z" fill="#7a8a6a" ${sw(8)}/><path d="M-310 -110 L-270 -110 L-250 -10 L-250 10 L-270 110 L-310 110Z" fill="#7a8a6a" ${sw(7)}/><ellipse cx="250" cy="0" rx="40" ry="26" fill="#bfe6ff" ${sw(6)}/>`;
  [-1,1].forEach(k=>{g+=`<g transform="translate(40,${k*170})"><circle r="44" fill="#1a3a8a" ${sw(5)}/><circle r="30" fill="#fff"/><circle r="16" fill="${RED}"/></g><rect x="10" y="${k*110-24}" width="120" height="48" rx="18" fill="#5a6a4a" ${sw(6)}/><ellipse cx="140" cy="${k*110}" rx="8" ry="${60*Math.abs(Math.sin(T*40+k))+8}" fill="#dfe6ea" opacity=".7"/>`});
  if(shoot)for(let i=0;i<6;i++){const u=((T*4+i/6)%1);g+=`<path d="M${310+u*700} ${-8+(i%2)*16} l70 0" stroke="#fff36b" stroke-width="10" stroke-linecap="round" opacity="${1-u*.5}"/>`}
  return g+'</g>'}
function dinghy(x,y,s,n=4,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot+Math.sin(T*2+x)*4}) scale(${s})">`;
  for(let i=0;i<n;i++)g+=`<g transform="translate(${-150+i*100},0)">${SAIL({x:0,y:80,s:.36,noLegs:true,sweat:1,shock:.5,noBlink:true,arms:[i%2?140:30,i%2?30:140],elbows:[20,20]})}</g>`;
  g+=`<ellipse cx="0" cy="0" rx="260" ry="56" fill="#e8a020" ${sw(9)}/><ellipse cx="0" cy="-8" rx="200" ry="30" fill="#c07a10" ${sw(5)}/>`;return g+'</g>'}
function splash(x,y,p,s=1){if(p<=0||p>=1)return'';let g='';for(let i=0;i<14;i++){const a=-Math.PI*(.1+.8*rnd(i)),r=p*260*s*(.5+rnd(i+3));g+=`<circle cx="${x+Math.cos(a)*r}" cy="${y+Math.sin(a)*r+p*p*200*s}" r="${(1-p)*18*s+4}" fill="#e8f6ff" opacity="${1-p}" ${sw(3)}/>`}return g+`<ellipse cx="${x}" cy="${y}" rx="${p*200*s}" ry="${p*40*s}" fill="none" stroke="#fff" stroke-width="${10*(1-p)}"/>`}
function coast(y){return `<path d="M-300 ${y} L-300 ${y-160} Q-100 ${y-240} 120 ${y-170} Q300 ${y-120} 420 ${y-60} L420 ${y}Z" fill="#4a7a4a" ${sw(8)}/><g transform="translate(60,${y-200})"><rect x="-22" y="-160" width="44" height="160" fill="#fff" ${sw(6)}/><path d="M-22 -110 H22 M-22 -60 H22" stroke="${RED}" stroke-width="18"/><rect x="-30" y="-200" width="60" height="44" fill="#ffe9a8" ${sw(6)}/></g>`}

const SCENES=[
 {at:0,cam:[[0,1.25,540,1360],[2.2,1.12,540,1320],[3.9,1.2,540,1340]],draw:(lt)=>{let s=hullInterior(1)+gasCloud(300,1100,160,.6);
   s+=toilet(640,1640,1.0,{jet:1,turn:lt,turnIdx:1});
   s+=SAIL({x:300,y:1900,s:.9,shock:1,noBlink:true,sweat:1,tremble:.5,arms:[150,150],elbows:[20,20]});
   return s+exclaim(300,980,(lt-.2)/.3,'!')}},
 {at:TW('Abril')-.08,tr:'iris',cam:[[0,1.0,540,1150],[2.4,1.08,560,1150]],draw:(lt)=>{let s=deep()+uboat(1300-lt*260,1250,1.0,-2);
   return s+sticker(540,820,'ABRIL DE 1945',110,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'MAR DEL NORTE',64,'#fff',OUT,3,(lt-1)/.3)}},
 {at:TW('Escocia')-.6,tr:'slide',cam:[[0,1.0,540,960],[2.6,1.06,540,1000]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.85,4,14,2)+coast(820)+seaSurface(800);
   s+=`<rect x="-200" y="830" width="1500" height="1600" fill="#0e3a6a" opacity=".5"/>`+bubblesUp(0,1080,900,1900,10,4);
   const dp=eo((lt-.3)/1.4);s+=uboat(620,1560,.62,0);
   s+=`<path d="M940 820 V${820+dp*700}" stroke="${YEL}" stroke-width="14" stroke-dasharray="30 18"/><path d="M915 ${820+dp*700-30} L940 ${820+dp*700} L965 ${820+dp*700-30}" stroke="${YEL}" stroke-width="12" fill="none"/>`;
   return s+counterBox(860,1250,Math.round(dp*60)+' M','DE PROFUNDIDAD',cl(lt/.3))+sticker(300,720,'ESCOCIA',80,'#fff',OUT,-4,(lt-.1)/.3)}},
 {at:TW('Lleva')-.1,tr:'zoom',cam:[[0,1.25,560,1300],[3,1.05,560,1250]],draw:(lt)=>{let s=hullInterior()+rays(560,1200,'#fff6c8',.22,16,T*.3);
   s+=toilet(560,1640,1.15,{shine:1})+SAIL({x:200,y:1900,s:.75,smile:.8,arms:[20,120],elbows:[10,40]});
   return s+sticker(540,780,'INVENTO NUEVO',100,YEL,OUT,-3,(lt-.2)/.3)+sticker(560,1760,'VÁTER DE ALTA PRESIÓN',62,'#fff',OUT,3,(lt-(TW('alta')-TW('Lleva')))/.3)}},
 {at:TW('Pero')-.1,tr:'slide',cam:[[0,1.0,540,1250],[1.8,1.15,640,1250],[3.6,1.0,540,1250]],draw:(lt)=>{let s=hullInterior();
   s+=`<g transform="translate(700,1080)"><rect x="-260" y="-260" width="520" height="460" rx="20" fill="#f3e9d2" ${sw(9)}/>${txt(0,-180,'INSTRUCCIONES',54,RED,'Anton',0)}${[0,1,2,3,4,5].map(i=>`<text x="-220" y="${-110+i*55}" font-family="Anton" font-size="40" fill="${OUT}">${i+1}. ${['ABRIR V1','CERRAR V2','PRESIÓN 2','PALANCA','ABRIR V3','CERRAR V1'][i]}</text>`).join('')}</g>`;
   s+=SAIL({x:260,y:1900,s:.85,eyes:'squint',sweat:1,arms:[20,165],elbows:[10,90]})+exclaim(260,950,(lt-.4)/.3,'?');
   const ta=TW('técnico')-TW('Pero')+.1;if(lt>ta)s+=SAIL({x:1200-eo((lt-ta)/.6)*360,y:1900,s:.8,hat:'cap',hatc:'#3a3a3a',walk:T*8,coat:'#5a5048',cs:'coat',belt:'#3a3028',smile:.4,arms:[20,90],elbows:[10,30],handR:`<g transform="translate(0,140) rotate(-60)"><rect x="-10" y="-90" width="20" height="120" fill="#8a949f" ${sw(5)}/><circle cy="-100" r="26" fill="none" stroke="#8a949f" stroke-width="12"/></g>`});
   return s+sticker(540,1720,'HAY QUE LLAMAR A UN TÉCNICO',60,YEL,OUT,-3,(lt-ta)/.3)}},
 {at:TW('alguien')-.25,tr:'zoom',cam:[[0,1.7,800,1260],[1.2,1.5,800,1240],[2.6,1.6,800,1240]],draw:(lt)=>{let s=hullInterior();
   const tu=eo((lt-.6)/.8);s+=toilet(540,1640,1.0,{turn:tu,turnIdx:1});
   s+=`<g transform="translate(880,${1400+(1-tu)*10}) rotate(${-30+tu*90})"><circle r="34" fill="#f0c8a8" ${sw(7)}/><rect x="-26" y="10" width="52" height="200" fill="#2e3a52" ${sw(7)}/></g>`;
   return s+stamp(560,1760,'VÁLVULA EQUIVOCADA',(lt-(TW('equivocada')-TW('alguien')+.25))/.3,RED,70,-6)}},
 {at:TW('Entra')-.1,tr:'flash',cam:[[0,1.2,540,1320],[1.4,1.0,540,1200],[3.2,1.08,540,1240]],draw:(lt)=>{let s=hullInterior(1);
   s+=toilet(620,1640,1.0,{jet:eo(lt/.4)})+SAIL({x:260,y:1900,s:.85,shock:1,noBlink:true,sweat:1,tremble:.8,arms:[160,140],elbows:[30,20]});
   if(lt>.4)s+=`<rect x="-200" y="${1900-eo((lt-.4)/2.5)*260}" width="1500" height="600" fill="#6aa0b0" opacity=".75"/>`+waves(1900-eo((lt-.4)/2.5)*260,10,.02,3,'#8ac0cc',.8);
   return s+sticker(540,780,'¡AGUA DE MAR…',90,'#3aa0ff','#fff',-3,(lt-.3)/.3)+sticker(540,920,'Y TODO LO DEL VÁTER!',76,YEL,OUT,3,(lt-(TW('todo')-TW('Entra')+.1))/.3)}},
 {at:TW('El',0)>TW('Entra')?TW('El')-.15:TW('cae')-.5,tr:'iris',cam:[[0,1.0,540,1300],[3,1.12,540,1420]],draw:(lt)=>{let s=hullInterior(1);
   s+=`<rect x="-300" y="1220" width="1700" height="40" fill="#4a4f56" ${sw(8)}/><rect x="-300" y="1260" width="1700" height="900" fill="#1e2228"/>`;
   for(let i=0;i<5;i++)s+=battery(140+i*200,1720,.95,lt>1.2?1:0);
   for(let i=0;i<8;i++){const u=((T*1.4+rnd(i))%1);s+=`<path d="M${120+rnd(i+2)*840} ${1240+u*360} q10 22 0 30 q-10 -8 0 -30Z" fill="#7fc4d8" ${sw(4)}/>`}
   s+=`<rect x="-200" y="1100" width="1500" height="130" fill="#6aa0b0" opacity=".8"/>`;
   return s+sticker(540,780,'BATERÍAS JUSTO DEBAJO',80,YEL,OUT,-3,(lt-.4)/.3)+(lt>1.2?exclaim(900,1380,(lt-1.2)/.3,'!'):'')}},
 {at:TW('empieza')-.15,tr:'zoom',cam:[[0,1.0,540,1250],[2.6,1.1,540,1300]],draw:(lt)=>{let s=hullInterior(1)+gasCloud(540,1150,360,eo(lt/1.6))+gasCloud(200,1500,220,eo((lt-.4)/1.6))+gasCloud(900,1450,240,eo((lt-.2)/1.6));
   s+=SAIL({x:300,y:1900,s:.8,eyes:'squint',sweat:1,tremble:.4,arms:[150,30],elbows:[110,10]})+SAIL({x:780,y:1900,s:.8,flip:true,eyes:'closed',sweat:1,tremble:.4,arms:[150,150],elbows:[110,110],hatc:'#5a2a2a'});
   return s+stamp(540,1100,'GAS TÓXICO',(lt-(TW('gas')-TW('empieza')+.15))/.3,'#2a8a2a',120,-8)}},
 {at:TW('No',0)>TW('empieza')?TW('No')-.15:TW('pueden')-.3,tr:'iris',cam:[[0,1.0,540,1300],[2.6,1.05,540,1100]],draw:(lt)=>{let s=deep()+`<rect x="-300" y="-300" width="1700" height="${380+lt*60}" fill="#7ab6e8"/>`+waves(80+lt*60,12,.02,2,'#4a8ad0',.9);
   const up=eo((lt-.2)/2.4);s+=uboat(540,1700-up*760,.85,-14*(1-up*.6))+bubblesUp(200,900,700,1900,30,7);
   return s+sticker(540,1720,'¡A LA SUPERFICIE!',100,YEL,OUT,-3,(lt-(TW('subir')-TW('pueden')+.3))/.3)+`<g transform="translate(900,${1300-((T*500)%400)})"><path d="M-40 40 L0 -20 L40 40" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/></g>`}},
 {at:TW('arriba')-.25,tr:'flash',cam:[[0,1.0,540,1000],[1.6,1.12,600,1060],[3.2,1.0,540,1000]],draw:(lt)=>{let s=sky('g_storm')+clouds(260,'#9aa8b8',.85,5,30,6)+seaSurface(1260)+uboat(540,1300,.75,0,{crew:[lt>1?1:.3,lt>1?1:.3]});
   const dv=eo(lt/1.6);s+=rafPlane(-200+dv*900,300+dv*500,.6,30,lt>1);
   for(let k=0;k<3;k++)s+=splash(300+k*250,1290,((lt-1.2-k*.25)%1.2)/1.2,.7);
   return s+sticker(540,1700,'PATRULLA BRITÁNICA',86,'#1a3a8a','#fff',-3,(lt-.3)/.3)}},
 {at:TW('capitán')-.5,tr:'zoom',cam:[[0,1.3,540,1300],[2.2,1.15,540,1260]],draw:(lt)=>{let s=sky('g_storm')+rain(60,4)+`<path d="M-300 1500 L300 1360 L800 1360 L1400 1500 V2300 H-300Z" fill="#69727d" ${sw(10)}/>`+`<path d="M200 1000 L240 1360 L860 1360 L900 1000Z" fill="#5d6670" ${sw(10)}/>`;
   s+=CAPT({x:540,y:1500,s:.95,angry:1,sweat:1,grit:1,arms:[20,30]});
   return s+stamp(540,1720,'¡HUNDIDLO!',(lt-(TW('hunde')-TW('capitán')+.5))/.3,RED,110,-6)}},
 {at:TW('y',0)>TW('submarino',2)?TW('tripulación')-.4:TW('tripulación')-.4,tr:'slide',cam:[[0,1.0,540,1050],[3,1.08,540,1100]],draw:(lt)=>{let s=sky('g_storm')+clouds(260,'#9aa8b8',.85,5,30,8)+seaSurface(1160);
   const sk=eo(lt/2.6);s+=`<g opacity="${1-sk*.4}">${uboat(680,1200+sk*260,.7,-25*sk,{prop:false})}</g>`+bubblesUp(400,900,1150,1500,12,9);
   s+=dinghy(260,1420,.75,4,-4)+dinghy(820,1640,.6,3,5);
   return s+sticker(540,820,'¡A LOS BOTES!',100,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#c98a3a',hs:'wavy',fem:1,coat:'#e2393b',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Casi')-.15,tr:'slide',cam:[[0,1.0,540,1150],[3,1.1,520,1200]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.8,4,14,5)+seaSurface(1150)+`<path d="M-300 1500 Q540 1380 1400 1520 V2300 H-300Z" fill="url(#g_sand)" ${sw(8)}/>`+coast(1160);
   for(let i=0;i<3;i++)s+=SAIL({x:200+i*190,y:1800,s:.6,sad:1,arms:[165,165],elbows:[10,10],hatc:['#2a3550','#5a2a2a','#2a3550'][i]});
   s+=BRIT({x:900,y:1820,s:.7,flip:true,smile:.3,arms:[20,80],elbows:[10,10]});
   return s+sticker(540,820,'PRISIONEROS EN ESCOCIA',84,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('faltaban')-.35,tr:'zoom',cam:[[0,1.0,540,1150],[2.8,1.1,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,4)+rays(540,1200,'#ffe9a8',.12,18,T*.2);
   const n=Math.round(eo((lt-.2)/1.6)*24);s+=`<g transform="translate(540,1250) scale(1.5)">${calendarPages(0,0,n)}</g>`;
   return s+sticker(540,820,'24 DÍAS',130,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,1700,'PARA EL FIN DE LA GUERRA',66,'#fff',OUT,3,(lt-1.2)/.3)}},
 {at:TW('¿Tú')-.25,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=hullInterior()+toilet(540,1900,.7,{shine:1});s+=choice(540,760,'TIRAR DE LA CADENA','AGUANTARTE',(lt-.3)/.3,76);return s}},
];
