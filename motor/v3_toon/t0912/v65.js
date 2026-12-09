// PV65 · Proyecto X-Ray: las bombas de murciélagos que quemaron su propia base (Carlsbad, 15-05-1943)
const CHIP='PASÓ DE VERDAD · GUERRA';
const KEY=['murciélago','quemó','base','diciembre','dentista','Láitel','Ádams','cuevas','millones','Pearl','Harbor','locos','bombita','incendiaria','mil','Japón','madera','ardería','Casa','Rúsvelt','sí','Mayo','Cárlsbad','verdad','calor','escapan','edificios','propia','arde','Mándaselo','creer','dólares','nunca','aprobarlo','reírte'];
const HOOK={end:TW('Siete')-.05,y:170,lines:[['BOMBARDEAR JAPÓN',WHITE,104],['CON MURCIÉLAGOS…',YEL,118],['¡Y QUEMÓ SU BASE!',WHITE,112]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('Harbor'),.35,10],[TW('arde',1),.5,14]];

function bat(x,y,s,ph=0,bomb=false,sleep=false){const f=sleep?0:Math.sin(T*22+ph);const wy=-60*f;
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  if(bomb)g+=`<path d="M0 30 L0 60" ${sw(4)}/><rect x="-16" y="56" width="32" height="54" rx="10" fill="${RED}" ${sw(5)}/><path d="M-16 70 H16" stroke="#fff" stroke-width="5"/>`;
  if(!sleep){g+=`<path d="M-20 -10 Q-80 ${-50+wy} -150 ${-20+wy} Q-130 ${10+wy*.5} -110 ${30+wy*.3} Q-90 ${10+wy*.4} -70 ${34+wy*.2} Q-50 ${14+wy*.2} -26 20Z" fill="#4a2f5e" ${sw(6)}/>`;
    g+=`<path d="M20 -10 Q80 ${-50+wy} 150 ${-20+wy} Q130 ${10+wy*.5} 110 ${30+wy*.3} Q90 ${10+wy*.4} 70 ${34+wy*.2} Q50 ${14+wy*.2} 26 20Z" fill="#4a2f5e" ${sw(6)}/>`}
  else g+=`<path d="M-34 -20 Q-50 30 0 46 Q50 30 34 -20Z" fill="#4a2f5e" ${sw(6)}/>`;
  g+=`<ellipse cx="0" cy="6" rx="32" ry="38" fill="#6a4a80" ${sw(6)}/><path d="M-24 -20 L-30 -62 L-6 -30Z M24 -20 L30 -62 L6 -30Z" fill="#6a4a80" ${sw(5)}/>`;
  g+=sleep?`<path d="M-18 -4 q8 6 14 0 M4 -4 q8 6 14 0" ${sw(4)} fill="none"/>`:`<circle cx="-12" cy="-4" r="9" fill="#fff" ${sw(3)}/><circle cx="12" cy="-4" r="9" fill="#fff" ${sw(3)}/><circle cx="-10" cy="-3" r="4" fill="${OUT}"/><circle cx="14" cy="-3" r="4" fill="${OUT}"/>`;
  g+=`<path d="M-8 14 L-4 22 L0 14 L4 22 L8 14" fill="#fff" ${sw(3)}/>`;
  return g+'</g>'}
function swarm(cx,cy,n,spread,s,bomb,seed=0,sp=1){let o='';for(let i=0;i<n;i++){const a=rnd(i+seed)*6.28,r=spread*Math.sqrt(rnd(i+seed+3));const x=cx+Math.cos(a+T*.4*sp)*r+Math.sin(T*3+i)*20,y=cy+Math.sin(a+T*.3*sp)*r*.6+Math.cos(T*2.6+i)*16;o+=bat(x,y,s*(.7+rnd(i+seed+5)*.5),i,bomb)}return o}
function caveBG(){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#1b1220"/>`;s+=`<path d="M-200 -200 H1300 V700 Q1100 560 900 640 Q700 520 540 600 Q340 520 160 640 Q20 560 -200 700Z" fill="#2e2036" ${sw(8)}/>`;
  for(let i=0;i<9;i++){const x=40+i*125,h=80+rnd(i)*160;s+=`<path d="M${x-34} ${590+rnd(i+2)*60} L${x} ${640+h} L${x+34} ${590+rnd(i+2)*60}Z" fill="#3a2a44" ${sw(6)}/>`}
  s+=`<path d="M-200 1650 Q200 1560 540 1620 Q900 1560 1300 1650 V2200 H-200Z" fill="#2e2036" ${sw(8)}/>`;return s}
function desert(id='g_dawn'){return sky(id)+`<path d="M-200 1380 L120 1180 L300 1300 L520 1120 L760 1300 L980 1160 L1300 1380Z" fill="#c26a4a" ${sw(8)}/>`+floor(1380,'g_sand')}
function house(x,y,s,fire=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-140" width="300" height="140" fill="#c9a26a" ${sw(7)}/><path d="M-200 -130 Q0 -260 200 -130 L170 -120 Q0 -220 -170 -120Z" fill="#5a3a22" ${sw(7)}/><rect x="-110" y="-110" width="80" height="80" fill="#f3e6c8" ${sw(5)}/><path d="M-70 -110 V-30 M-110 -70 H-30" stroke="${OUT}" stroke-width="4"/><rect x="40" y="-100" width="70" height="100" fill="#8a5a34" ${sw(5)}/>`;if(fire>0)g+=flames(0,-160,fire,x*.01);return g+'</g>'}
function tower(x,y,s,fire=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-50" y="-420" width="100" height="420" fill="#b8b0a0" ${sw(8)}/><rect x="-120" y="-540" width="240" height="120" fill="#9fd4ff" ${sw(8)}/><path d="M-140 -540 H140 L110 -590 H-110Z" fill="#7a7468" ${sw(8)}/><path d="M-60 -540 V-420 M0 -540 V-420 M60 -540 V-420" stroke="${OUT}" stroke-width="5"/>`;if(fire>0)g+=flames(0,-560,fire,2);return g+'</g>'}
function hangar(x,y,s,fire=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-260 0 V-160 Q0 -330 260 -160 V0Z" fill="#a8a090" ${sw(8)}/><rect x="-140" y="-130" width="280" height="130" fill="#5a5448" ${sw(6)}/><path d="M-200 -200 Q0 -310 200 -200" fill="none" stroke="#fff" stroke-width="8" opacity=".3"/>`;if(fire>0)g+=flames(-80,-200,fire,4)+flames(100,-180,fire*.8,6);return g+'</g>'}
const DENT=o=>person(Object.assign({skin:'#f3cfb0',hair:'#6a5a4a',hs:'short',coat:'#eef3f6',cs:'labcoat',pants:'#3a3a48',glasses:1,must:'#6a5a4a'},o));
function radioBox(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-80" width="260" height="160" rx="24" fill="#8a5a34" ${sw(8)}/><circle cx="-60" cy="0" r="50" fill="#e8dcc0" ${sw(6)}/>${[0,1,2].map(i=>`<path d="M-90 ${-24+i*24} H-30" stroke="#8a7a62" stroke-width="6"/>`).join('')}<circle cx="60" cy="-20" r="22" fill="#c9a23a" ${sw(5)}/><circle cx="60" cy="40" r="16" fill="#c9a23a" ${sw(5)}/>${on?[1,2,3].map(i=>`<path d="M${150+i*40} ${-60-i*10} Q${180+i*50} 0 ${150+i*40} ${60+i*10}" fill="none" stroke="#fff" stroke-width="8" opacity="${.5+.5*Math.sin(T*8-i)}"/>`).join(''):''}</g>`}
function carSide(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-300 0 L-300 -90 Q-280 -120 -200 -120 L-130 -210 L150 -210 L230 -120 L300 -110 L310 0Z" fill="#2a6ab0" ${sw(9)}/><path d="M-110 -195 L-30 -195 L-30 -125 L-180 -125Z M0 -195 L130 -195 L200 -125 L0 -125Z" fill="#bfe6ff" ${sw(6)}/><circle cx="-180" cy="10" r="60" fill="#2a2a2a" ${sw(8)}/><circle cx="-180" cy="10" r="22" fill="#aaa"/><circle cx="190" cy="10" r="60" fill="#2a2a2a" ${sw(8)}/><circle cx="190" cy="10" r="22" fill="#aaa"/><circle cx="300" cy="-70" r="20" fill="#fff6a0" ${sw(5)}/></g>`}
function whiteHouse(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-260" width="840" height="260" fill="#f4f2ea" ${sw(9)}/><path d="M-200 -260 L0 -400 L200 -260Z" fill="#f4f2ea" ${sw(9)}/>`;for(let i=0;i<6;i++)g+=`<rect x="${-170+i*64}" y="-250" width="26" height="250" fill="#fff" ${sw(5)}/>`;for(let i=0;i<4;i++){g+=`<rect x="${-390+i*60}" y="-200" width="36" height="60" fill="#9fc4e8" ${sw(4)}/><rect x="${250+i*36}" y="-200" width="26" height="60" fill="#9fc4e8" ${sw(4)}/>`}g+=`<path d="M0 -400 V-480" ${sw(6)}/><rect x="0" y="-480" width="70" height="44" fill="#3a6ad0" ${sw(4)}/>`;return g+'</g>'}
function money(x,y,s,fire=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let r=0;r<4;r++)for(let c=0;c<4-r;c++)g+=`<g transform="translate(${-180+c*120+r*60},${-r*56})"><rect x="-56" y="-26" width="112" height="56" rx="6" fill="#7ac26a" ${sw(6)}/><circle r="16" fill="#cfe9b8" ${sw(4)}/><text x="0" y="9" text-anchor="middle" font-family="Anton" font-size="26" fill="${OUT}">$</text></g>`;if(fire>0)g+=flames(0,-200,fire,8);return g+'</g>'}
function bombCase(x,y,s,open=0,n=12){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-110 -320 L110 -320 L110 260 Q0 380 -110 260Z" fill="#7a8088" ${sw(9)}/><path d="M-110 -320 L-170 -420 L-60 -360 M110 -320 L170 -420 L60 -360" fill="#7a8088" ${sw(7)}/>`;
  for(let k=0;k<n;k++){const yy=-280+k*46;g+=`<rect x="-96" y="${yy}" width="192" height="38" rx="8" fill="#c8ccd2" ${sw(4)}/>`;for(let j=0;j<4;j++)g+=`<circle cx="${-66+j*44}" cy="${yy+19}" r="12" fill="#4a2f5e"/>`}
  return g+'</g>'}
function japanMap(){return `<path d="M740 620 Q820 700 780 820 Q700 900 640 1000 Q560 1100 460 1140 Q380 1180 300 1250 Q260 1200 330 1140 Q420 1080 500 1020 Q600 940 660 860 Q720 760 700 660Z" fill="#7ab45a" ${sw(9)}/><path d="M760 520 Q820 560 800 600 Q760 590 740 560Z" fill="#7ab45a" ${sw(6)}/>`}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1250],[2.5,1.02,540,1200],[5,1.08,540,1220]],draw:(lt)=>{let s=sky('g_night')+stars(60,900)+moon(860,760,80);
   s+=`<path d="M-200 1500 H1300 V2200 H-200Z" fill="#3a2a30" ${sw(8)}/>`+hangar(300,1520,.9,1)+tower(800,1520,.7,.9);
   s+=`<rect x="-200" y="1300" width="1500" height="260" fill="#ff7a2a" opacity=".18" filter="url(#glow2)"/>`;
   return s+swarm(540,1120,18,420,.75,true,1)+bat(540+Math.sin(T*2)*20,1180,1.9,0,true)}},
 {at:TW('Siete')-.05,tr:'iris',cam:[[0,1.0,540,1150],[2.6,1.1,540,1180]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1240,110)+`<path d="M-200 1700 L-200 1250 Q200 1100 540 1180 Q880 1100 1300 1250 V1700Z" fill="#a8543a" ${sw(8)}/><path d="M380 1500 Q540 1240 700 1500Z" fill="#1b1220" ${sw(8)}/>`+floor(1500,'g_sand');
   s+=swarm(540,1260-lt*140,26,300+lt*80,.4,false,9,2);return s+calendarPages(820,1640,'7',RED)+sticker(540,820,'7 DE DICIEMBRE DE 1941',80,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('dentista')-.15,tr:'slide',cam:[[0,1.25,540,1300],[2,1.15,540,1260]],draw:(lt)=>{let s=caveBG()+`<circle cx="540" cy="1200" r="520" fill="url(#g_spot)"/>`;
   s+=DENT({x:540,y:1900,s:1.05,smile:.5,arms:[20,150],elbows:[10,40],handR:`<g transform="translate(0,150)"><rect x="-12" y="-40" width="24" height="90" fill="#c9cfd6" ${sw(5)}/><circle cx="0" cy="-50" r="22" fill="#e8f4ff" ${sw(5)}/></g>`});
   return s+sticker(540,1460,'LYTLE ADAMS',110,YEL,OUT,-3,(lt-.6)/.3)+sticker(540,1620,'DENTISTA',70,'#fff',OUT,3,(lt-.2)/.3)}},
 {at:TW('visita')-.1,tr:'zoom',cam:[[0,1.0,540,1100],[3.6,1.14,540,1150]],draw:(lt)=>{let s=caveBG()+swarm(540,1000,40,520,.45,false,3,1.5);
   s+=DENT({x:540,y:1900,s:.7,shock:.8,noBlink:true,arms:[150,150],elbows:[20,20]});
   return s+counterBox(540,1520,'MILLONES',null,(lt-(TW('millones')-TW('visita')))/.3)+sticker(540,820,'NUEVO MÉXICO',84,'#fff',OUT,-3,(lt-.4)/.3)}},
 {at:TW('radio')-.45,tr:'iris',cam:[[0,1.0,540,1200],[1.8,1.12,620,1260],[3.4,1.3,640,1320]],draw:(lt)=>{let s=sky('g_night')+stars(70,1100)+desert('g_night').replace(sky('g_night'),'');
   s+=carSide(540,1620,1.15)+`<g transform="translate(470,1445) scale(.3)"><g transform="translate(0,560)">${head({skin:'#f3cfb0',hair:'#6a5a4a',glasses:1,must:'#6a5a4a',shock:lt>2.5?1:0,noBlink:true,x:0})}</g></g>`;
   s+=radioBox(760,1180,.9,true);
   return s+exclaim(300,1100,(lt-(TW('Pearl')-TW('radio')))/.3,'!')+sticker(540,820,'PEARL HARBOR',110,RED,'#fff',-3,(lt-(TW('Pearl')-TW('radio')))/.3)}},
 {at:TW('Entonces')-.1,tr:'flash',cam:[[0,1.3,540,1300],[2.4,1.18,540,1260]],draw:(lt)=>{let s=sky('g_wallw')+rays(540,700,'#fff6c8',.25,18,T*.5);
   s+=`<g transform="translate(540,${720+Math.sin(T*4)*10}) scale(${back(lt/.3)})"><circle r="${130+10*Math.sin(T*9)}" fill="#fff36b" opacity=".5" filter="url(#glow)"/><path d="M-70 40 Q-110 -40 -60 -100 Q0 -150 60 -100 Q110 -40 70 40Z" fill="#fff36b" ${sw(8)}/><rect x="-44" y="40" width="88" height="56" fill="#b9b9b9" ${sw(6)}/></g>`;
   s+=DENT({x:540,y:1900,s:1.0,smile:1,shock:.2,noBlink:true,arms:[150,150],elbows:[30,30],eyes:'open'});
   return s+sticker(540,1520,'¡UNA IDEA DE LOCOS!',90,YEL,OUT,-3,(lt-.6)/.3)}},
 {at:TW('Pegar')-.1,tr:'zoom',cam:[[0,1.0,540,1100],[3,1.08,540,1120]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,240,520,.7)+floor(1550,'g_wood');
   s+=`<rect x="140" y="1380" width="800" height="40" fill="#8a5a34" ${sw(7)}/>`;s+=bat(540,1160+Math.sin(T*3)*20,2.6,0,lt>.8);
   if(lt<.8)s+=`<g transform="translate(${760-lt*200},${1500-lt*200})"><rect x="-16" y="0" width="32" height="54" rx="10" fill="${RED}" ${sw(5)}/></g>`;
   return s+sticker(540,1650,'+ BOMBITA INCENDIARIA',72,RED,'#fff',-3,(lt-.9)/.3)}},
 {at:TW('meter')-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.5,1.06,540,1150]],draw:(lt)=>{let s=sky('g_storm')+rays(540,1150,'#fff',.1,16,T*.2);s+=bombCase(540,1180,1.25,0,Math.min(12,Math.floor(lt*12)));
   return s+counterBox(820,1500,'1.000',null,(lt-.3)/.3)+sticker(540,820,'EN UNA BOMBA',96,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:TW('soltarlos')-.15,tr:'flash',cam:[[0,1.0,540,1150],[1.6,1.06,540,1180]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.6,6,60,2)+`<path d="M-200 1700 Q540 1600 1300 1700 V2200 H-200Z" fill="url(#g_sea)"/>`+`<g transform="translate(0,560) scale(1)">${japanMap()}</g>`;
   s+=bomber(320+lt*200,820,.42,0);const op=cl((lt-.5)/.4);s+=`<g opacity="${op}">${swarm(560,1250,22,120+lt*220,.4,true,5)}</g>`;
   return s+sticker(540,1680,'SOBRE JAPÓN',96,'#fff',OUT,-3,(lt-.4)/.3)}},
 {at:TW('esconderían')-.2,tr:'iris',cam:[[0,1.0,540,1200],[2.2,1.1,540,1260],[3.6,1.0,540,1200]],draw:(lt)=>{let s=sky(lt>2.2?'g_dawn':'g_night')+stars(40,800);const f=cl((lt-2.2)/.4);
   s+=house(250,1500,1.1,f)+house(780,1520,1.15,f*.9)+house(520,1720,1.2,f);
   for(let i=0;i<5;i++)s+=bat(150+i*190+Math.sin(T+i)*10,1300+(i%2)*40,.45,i,true,true);
   return s+sticker(540,820,lt<2.2?'BAJO LOS TEJADOS':'¡TODO A LA VEZ!',96,lt<2.2?'#fff':RED,lt<2.2?OUT:'#fff',-3,(lt-.3)/.3)}},
 {at:TW('Le')-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.5,1.08,540,1180]],draw:(lt)=>{let s=sky('g_day')+clouds(800,'#fff',.6,5,50,7)+`<path d="M-200 1500 Q540 1440 1300 1500 V2200 H-200Z" fill="#6aa84a" ${sw(8)}/>`+whiteHouse(540,1520,1.0);
   s+=`<g transform="translate(${100+eo(lt/1.2)*400},${1050+Math.sin(lt*4)*40}) rotate(${-10+lt*10})"><rect x="-90" y="-60" width="180" height="120" fill="#f3e9d2" ${sw(7)}/><path d="M-90 -60 L0 10 L90 -60" fill="none" ${sw(6)}/></g>`;
   return s+sticker(540,820,'CARTA A LA CASA BLANCA',80,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('presidente')-.25,tr:'zoom',cam:[[0,1.15,540,1280],[1.8,1.05,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,560,.7)+`<rect x="-200" y="700" width="1500" height="900" fill="#3a5a8a" opacity=".35"/>`+floor(1600,'g_wood');
   s+=person({x:540,y:1900,s:1.0,skin:'#f3cfb0',hair:'#9a9aa0',hs:'short',glasses:1,coat:'#2e3a5a',cs:'suit',tie:'#8a2a2a',shirt:'#fff',pants:'#2e3a5a',smile:.8,arms:[20,140],elbows:[10,60]});
   s+=`<rect x="140" y="1560" width="800" height="60" fill="#6a3a22" ${sw(8)}/>`;
   return s+stamp(540,1760,'APROBADO',(lt-(TW('dice')-TW('presidente')+.15))/.3,'#2a9a4a',110,-8)+sticker(540,820,'EL PRESIDENTE',90,'#fff',OUT,-3,(lt-.2)/.3)}},
 {at:TW('Mayo')-.1,tr:'iris',cam:[[0,1.0,540,1150],[3.4,1.1,540,1200]],draw:(lt)=>{let s=desert('g_day')+sun(860,760,90);s+=hangar(300,1520,.85)+tower(800,1520,.7)+hangar(620,1640,.6);
   for(let i=0;i<4;i++)s+=`<path d="M${-100+i*360+((T*120)%360)} 1720 l60 0" stroke="#fff" stroke-width="10" opacity=".6"/>`;
   return s+sticker(540,820,'MAYO DE 1943',100,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1680,'BASE DE CARLSBAD',76,'#fff',OUT,3,(lt-(TW('Cárlsbad')-.5-TW('Mayo')))/.3)}},
 {at:TW('Preparan')-.1,tr:'slide',cam:[[0,1.1,540,1250],[3.4,1.0,540,1200]],draw:(lt)=>{let s=desert('g_dawn')+sun(540,900,160)+`<rect x="-200" y="700" width="1500" height="900" fill="#ffb347" opacity="${.15+.1*Math.sin(T*6)}"/>`;
   const wake=lt>(TW('despierta')-TW('Preparan'));
   s+=person({x:300,y:1900,s:.85,skin:'#e9bb98',hair:'#3a2a1a',hat:'cap',hatc:'#6a6a4a',coat:'#7a7a5a',cs:'uniform',pants:'#5a5a40',shock:wake?1:0,sweat:1,noBlink:wake,arms:[60,60],elbows:[60,60]});
   s+=`<rect x="380" y="1420" width="520" height="40" fill="#c8ccd2" ${sw(6)}/>`;
   if(!wake)for(let i=0;i<5;i++)s+=bat(430+i*100,1405,.55,i,true,true)+`<text x="${440+i*100}" y="${1330-((T*40+i*12)%50)}" font-family="Anton" font-size="40" fill="#fff" stroke="${OUT}" stroke-width="4">z</text>`;
   else for(let i=0;i<5;i++){const u=lt-(TW('despierta')-TW('Preparan'));s+=bat(430+i*100+u*180*(i%2?1:-.5),1405-u*500-i*40,.55,i,true)}
   return s+sticker(540,820,wake?'¡SE ESCAPAN!':'BOMBAS DE VERDAD',96,wake?RED:YEL,wake?'#fff':OUT,-3,(lt-.3)/.3)}},
 {at:TW('dónde')-.2,tr:'flash',cam:[[0,1.0,540,1150],[1.4,1.0,540,1150],[3.4,1.18,560,1300]],draw:(lt)=>{let s=desert('g_day')+hangar(300,1560,.95)+tower(820,1560,.75);
   s+=swarm(560,1100+lt*80,12,300-lt*50,.45,true,11);
   return s+(lt<1.2?exclaim(540,1000,(lt-.1)/.3,'?'):sticker(540,820,'¡EN SU PROPIA BASE!',88,RED,'#fff',-3,(lt-1.2)/.3))}},
 {at:TW('arde',1)-.85,tr:'zoom',cam:[[0,1.0,540,1150],[1.4,1.1,540,1200]],draw:(lt)=>{let s=sky('g_dawn')+smoke(300,1300,7,2)+smoke(800,1300,7,5)+`<rect x="-200" y="900" width="1500" height="800" fill="#ff6a2a" opacity=".22" filter="url(#glow2)"/>`+floor(1600,'g_sand');
   s+=hangar(300,1600,.95,1.2)+tower(820,1600,.75,1.1);
   s+=person({x:540+Math.sin(T*8)*80,y:1900,s:.6,skin:'#e9bb98',hat:'cap',hatc:'#6a6a4a',coat:'#7a7a5a',cs:'uniform',pants:'#5a5a40',shock:1,walk:T*12,arms:[160,160],elbows:[10,10],sweat:1});
   return s+stamp(540,1200,'¡LA BASE ARDE!',(lt-.3)/.3,RED,110,-8)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#e9bb98',hair:'#1a1414',hs:'messy',coat:'#ff9a5a',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true})+bat(820,900+Math.sin(T*3)*20,.7,0,false);
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Gastaron')-.1,tr:'slide',cam:[[0,1.0,540,1150],[2.2,1.08,540,1180]],draw:(lt)=>{let s=sky('g_wallw')+rays(540,1200,'#ffe9a8',.15,18,T*.3)+floor(1650,'g_wood');
   const z=TW('ni')-TW('Gastaron');s+=money(540,1560,1.3,0);
   if(lt>z)s+=bat(870,1440,.9,0,false,true)+`<text x="930" y="${1350-((T*40)%60)}" font-family="Anton" font-size="70" fill="#fff" stroke="${OUT}" stroke-width="6">z</text>`;
   return s+counterBox(540,1000,'2 MILLONES',null,(lt-.3)/.3)+sticker(540,1130,'DE DÓLARES',70,YEL,OUT,3,(lt-.6)/.3)+sticker(540,1720,'0 MURCIÉLAGOS EN JAPÓN',70,RED,'#fff',-3,(lt-z)/.3)}},
 {at:TW('¿Tú')-.25,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900)+swarm(540,1500,10,320,.45,true,21);s+=choice(540,760,'APROBARLO','REÍRTE',(lt-.3)/.3,84);return s}},
];
