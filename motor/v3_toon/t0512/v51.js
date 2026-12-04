// PV51 · Shackleton y el Endurance – Parte 2/3
const CHIP='SUPERVIVENCIA · PARTE 2/3';
const KEY=['Veintiocho','hielo','rompiendo','Endúrans','hundido','deriva','focas','pingüinos','agua','meses','pequeño','parte','dormido','helada','Shákelton','último','abre','tres','botes','Seis','congelados','tierra','Elefante','cuatrocientos','problema','nadie','locura','Envíaselo','frío','Mañana','sí','no'];
const HOOK={end:TW('Su')-.05,y:230,lines:[['28 HOMBRES',YEL,140],['SOBRE UN TROZO DE HIELO',WHITE,90],['...QUE SE ROMPE',RED,120]]};
const FINALE={bubble:'¡Mañana, la parte 3!',stamp:'VERIFICADO'};
SHAKES=[[0.2,.5,8],[TW('parte',0),.5,14],[TW('Cae'),.4,12],[TW('abre'),.5,14],[TW('tierra',0),.3,8]];
const SH=o=>person(Object.assign({skin:'#efc19c',hair:'#2a2420',hs:'short',hat:'beanie',hatc:'#7a2a2a',hatc2:'#e8e1d0',coat:'#4a5a6a',cs:'parka',pants:'#3a3a3a',grit:0},o));
const MEN=[{hat:'beanie',hatc:'#2a4a7a',beard:'#6a4a2a',coat:'#7a6a4a'},{hat:'hood',hatc:'#6a7a5a',beard:'#3a2a1a',coat:'#6a7a5a'},{hat:'beanie',hatc:'#a8522a',beard:'#a8823a',coat:'#5a4a5a'},{hat:'cap',hatc:'#3a3a3a',beard:'#2a2a2a',coat:'#3a5a6a'}];
const MAN=(i,o)=>person(Object.assign({skin:'#f0c4a0',hair:'#4a3a2a',hs:'short',cs:'parka',pants:'#3a3a3a'},MEN[i%4],o));

function seaPolar(y=1250){return sky('g_polar')+clouds(380,'#fff',.55,5,10)+`<path d="M-100 ${y-120} L120 ${y-260} L260 ${y-140} L420 ${y-300} L560 ${y-130}Z" fill="#e8f3ff" ${sw(8)}/><path d="M700 ${y-100} L860 ${y-230} L980 ${y-110}Z" fill="#dbeeff" ${sw(8)}/>`+`<rect x="-100" y="${y-110}" width="1300" height="${H}" fill="url(#g_sea)"/>`+waves(y-100,8,.012,1.6,'#2a4a80',.7)}
function floe(cx,cy,w,h,seed=1,crack=0){let d='';const n=14;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=1+.12*(rnd(i+seed)-.5);d+=(i?'L':'M')+(cx+Math.cos(a)*w*r)+' '+(cy+Math.sin(a)*h*r)}
  let s=`<path d="${d}Z" transform="translate(0,40)" fill="url(#g_iceside)" ${sw(9)}/><path d="${d}Z" fill="url(#g_ice)" ${sw(9)}/>`;
  if(crack>0){let c=`M${cx-w*.1} ${cy-h}`;for(let i=1;i<=8;i++)c+=` L${cx-w*.1+(rnd(i+seed)-.5)*80+i*6} ${cy-h+i*h*2/8*cl(crack*1.2)}`;s+=`<path d="${c}" stroke="#0b1a3a" stroke-width="${8+crack*18}" fill="none" stroke-linejoin="round"/>`}
  return s}
function tent(x,y,s,col='#e8d9a8'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120 0 L0 -170 L120 0Z" fill="${col}" ${sw(8)}/><path d="M0 -170 L-30 0 L30 0Z" fill="#6a5a3a" ${sw(6)}/><path d="M0 -170 V-210" ${sw(7)}/></g>`}
function penguin(x,y,s,shock=0){return `<g transform="translate(${x},${y+(-Math.abs(Math.sin(T*6+x))*8)}) scale(${s})"><ellipse cx="0" cy="-110" rx="80" ry="115" fill="#1d2230" ${sw(8)}/><ellipse cx="0" cy="-90" rx="55" ry="85" fill="#fff"/><circle cx="0" cy="-200" r="58" fill="#1d2230" ${sw(8)}/><ellipse cx="-20" cy="-205" rx="${10+shock*8}" ry="${12+shock*10}" fill="#fff" ${sw(4)}/><ellipse cx="20" cy="-205" rx="${10+shock*8}" ry="${12+shock*10}" fill="#fff" ${sw(4)}/><circle cx="-20" cy="-203" r="5" fill="${OUT}"/><circle cx="20" cy="-203" r="5" fill="${OUT}"/><path d="M-16 -180 L16 -180 L0 -150Z" fill="#ffb02a" ${sw(5)}/><path d="M-40 0 h30 l-10 -16Z M10 0 h30 l-10 -16Z" fill="#ffb02a" ${sw(5)}/><path d="M-78 -140 Q-120 -80 -90 -40" fill="#1d2230" ${sw(7)}/><path d="M78 -140 Q120 -80 90 -40" fill="#1d2230" ${sw(7)}/></g>`}
function seal(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 0 Q-220 -110 -60 -130 Q80 -150 140 -60 Q170 -10 230 -20 Q250 0 220 20 L-180 20Z" fill="#8a8f9a" ${sw(8)}/><circle cx="110" cy="-90" r="8" fill="${OUT}"/><circle cx="140" cy="-80" r="8" fill="${OUT}"/><path d="M130 -64 q10 6 20 0" ${sw(4)} fill="none"/><path d="M150 -70 l60 -10 M150 -64 l60 6" stroke="${OUT}" stroke-width="3"/></g>`}
function boat(x,y,s,rot=0,n=3,col='#9a6a3a',seed=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;for(let i=0;i<n;i++){g+=`<g transform="translate(${-150+i*150},-20) scale(.42)">${head(Object.assign({skin:'#f0c4a0',hair:'#4a3a2a',hs:'short',sad:1,x:i*100+seed},MEN[(i+seed)%4]))}</g>`}
  g+=`<path d="M-300 -40 L300 -40 Q280 60 180 80 L-180 80 Q-280 60 -300 -40Z" fill="${col}" ${sw(9)}/><path d="M-290 -10 H290" stroke="#6a4a2a" stroke-width="8"/><path d="M60 -40 V-330" ${sw(10)}/><path d="M66 -320 L240 -90 L66 -90Z" fill="#efe6d0" ${sw(7)}/></g>`;return g}
function berg(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 0 L-120 -220 L-40 -160 L40 -320 L180 -100 L220 0Z" fill="#eaf6ff" ${sw(8)}/><path d="M40 -320 L60 -100 L180 -100Z" fill="#a8d0f0"/></g>`}
function stormSea(){let s=sky('g_storm')+clouds(300,'#1b2433',.9,6,40)+rain(80);s+=berg(150,1150,1)+berg(950,1100,.7);
  s+=waves(1150,40,.008,3,'#2a4a6a',1)+waves(1300,60,.006,3.5,'#1d3a5a',1,1)+waves(1480,70,.005,4,'#122a44',1,2);return s}
function island(){return `<path d="M-100 1350 L80 900 L220 980 L360 760 L520 880 L700 700 L880 900 L1000 820 L1200 1350Z" fill="#4a4a52" ${sw(10)}/><path d="M360 760 L420 830 L300 860Z M700 700 L760 780 L640 800Z" fill="#fff"/><path d="M-100 1350 Q540 1300 1200 1350 L1200 1450 L-100 1450Z" fill="#7a7468" ${sw(8)}/>`}
function ship(x,y,s,tilt){return `<g transform="translate(${x},${y}) rotate(${tilt}) scale(${s})"><path d="M-380 -40 L380 -40 L320 120 L-330 120Z" fill="#2a2a2a" ${sw(10)}/><rect x="-200" y="-110" width="260" height="70" fill="#e8e0d0" ${sw(8)}/><path d="M-250 -40 V-560 M0 -40 V-640 M240 -40 V-520" ${sw(12)}/><path d="M-330 -480 H-170 M-80 -560 H80 M170 -440 H310" ${sw(9)}/><text x="-40" y="70" text-anchor="middle" font-family="Anton" font-size="56" fill="#d9b44a">ENDURANCE</text></g>`}

const SCENES=[
 {at:0,cam:[[0,1.15,540,1250],[5,1.05,540,1200]],draw:(lt)=>{let s=seaPolar(1250);const sep=eo((lt-1.5)/2)*60;
   s+=`<g transform="translate(${-sep},0)">`+floe(400,1480,330,170,3)+MAN(0,{x:330,y:1560,s:.55,shock:.8,sweat:1})+MAN(1,{x:500,y:1580,s:.55,shock:1})+`</g>`;
   s+=`<g transform="translate(${sep},0)">`+floe(800,1500,250,150,7)+SH({x:800,y:1600,s:.6,shock:.7,arms:[120,120],elbows:[20,20]})+`</g>`;
   s+=`<path d="M580 1320 L600 1420 L570 1520 L610 1640" stroke="#0b1a3a" stroke-width="${10+sep*.4}" fill="none"/>`+snow(50,120);return s}},
 {at:TW('Su'),tr:'iris',cam:[[0,1,540,1050],[3.2,1.08,540,1100]],draw:(lt)=>{let s=sky('g_polar')+clouds(400,'#fff',.5,4,10);s+=`<rect x="-100" y="1200" width="1300" height="900" fill="url(#g_ice)" ${sw(8)}/>`;
   s+=`<g clip-path="none">${ship(560,1180+eo(lt/3)*160,1,10+eo(lt/3)*16)}</g><path d="M-100 1340 Q540 1300 1200 1350 L1200 2100 L-100 2100Z" fill="url(#g_ice)" ${sw(8)}/>`;
   for(let i=0;i<4;i++)s+=MAN(i,{x:160+i*250,y:1820,s:.5,sad:1,look:.3});s+=sticker(540,820,'ENDURANCE: HUNDIDO',84,RED,'#fff',-3,(lt-.6)/.3);return s}},
 {at:TW('Ahora'),tr:'slide',cam:[[0,1,540,1000],[3.6,1.1,540,1080]],draw:(lt)=>{let s=seaPolar(1150);const dx=Math.sin(T*.6)*30;s+=`<g transform="translate(${dx},0)">`+floe(540,1500,520,260,4);
   s+=tent(330,1450,.9)+tent(560,1400,.8,'#d8c898')+tent(760,1480,.95)+MAN(2,{x:460,y:1650,s:.45})+MAN(3,{x:680,y:1680,s:.45})+`</g>`;
   s+=arrow([200,1820],[880,1800],eo((lt-.5)/1.2),YEL,22);s+=sticker(540,820,'A LA DERIVA',110,YEL,OUT,-4,(lt-1.2)/.3);return s}},
 {at:TW('Comen'),tr:'flash',cam:[[0,1.05,540,1150],[1.8,1.12,560,1200]],draw:(lt)=>{let s=seaPolar(1150)+floe(540,1550,560,280,5);
   s+=seal(300,1520,.9)+penguin(780,1560,.9,eo((lt-.5)/.3))+MAN(0,{x:540,y:1800,s:.75,smile:.3,talk:true,arms:[30,40],elbows:[100,110]});
   s+=sticker(540,820,'FOCAS Y PINGÜINOS',80,'#fff',OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('Tienen'),tr:'iris',cam:[[0,1.2,540,1200],[4.5,1.35,560,1250]],draw:(lt)=>{let s=sky('g_night')+stars(40,800)+`<rect x="-100" y="-100" width="1300" height="2200" fill="#e8d9a8" opacity=".25"/>`;s+=tent(540,1500,5,'#c9b98a');
   s+=`<rect x="-100" y="1500" width="1300" height="600" fill="#d7ecff"/>`;
   s+=`<g transform="translate(540,1470)"><path d="M-380 -40 Q-380 -120 -260 -120 L340 -110 Q400 -60 340 40 L-300 40 Q-380 40 -380 -40Z" fill="#7a5a3a" ${sw(9)}/></g>`;
   s+=`<g transform="translate(220,1430) rotate(-80) translate(0,560) scale(.8)">${head({skin:'#f0c4a0',hair:'#4a3a2a',hs:'short',hat:'beanie',hatc:'#2a4a7a',beard:'#6a4a2a',tremble:1,sad:1,sweat:0})}</g>`;
   s+=`<g transform="translate(560,1330)"><rect x="-70" y="-60" width="140" height="110" rx="10" fill="#b9b9c0" ${sw(7)}/>${[0,1,2].map(i=>`<path d="M${-40+i*36} -60 l18 -40 l22 30Z" fill="#dff3ff" ${sw(5)}/>`).join('')}</g>`;
   for(let i=0;i<3;i++){const u=((T*1.2+i*.33)%1);s+=`<path d="M${560+i*20-20} ${1380+u*80} q8 14 0 20 q-8 -6 0 -20Z" fill="#9fd8ff" opacity="${1-u}"/>`}
   s+=sticker(540,860,'SIN AGUA',120,RED,'#fff',-4,(lt-.4)/.3);return s}},
 {at:TW('Pasan'),tr:'flash',cam:[[0,1,540,1000],[1.3,1.05,540,1000]],draw:(lt)=>{let s=sky('g_storm')+snow(140,320,2)+`<rect x="-100" y="1500" width="1300" height="700" fill="url(#g_ice)" ${sw(8)}/>`;
   const m=['DICIEMBRE','ENERO','FEBRERO','MARZO'][Math.min(3,Math.floor(lt*3))];s+=`<g transform="translate(540,1080)"><rect x="-300" y="-220" width="600" height="440" rx="24" fill="#fff" ${sw(10)}/><rect x="-300" y="-220" width="600" height="110" rx="24" fill="${RED}" ${sw(10)}/><text x="0" y="60" text-anchor="middle" font-family="Anton" font-size="110" fill="${OUT}">${m}</text></g>`;return s}},
 {at:TW('Y',2),tr:'zoom',cam:[[0,1,540,1100],[3,1.15,540,1150]],draw:(lt)=>{let s=`<rect x="-100" y="-100" width="1300" height="2200" fill="url(#g_sea)"/>`+waves(400,10,.01,1,'#244a7a',.4)+waves(900,10,.012,1.2,'#244a7a',.4);
   const k=1-eo(lt/2.8)*.45;s+=floe(540,1150,420*k,330*k,6);for(let i=0;i<3;i++)s+=tent(540+(i-1)*150*k,1150+(i%2)*60*k,.55*k);
   s+=sticker(540,1660,'CADA VEZ MÁS PEQUEÑO',72,YEL,OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('Una'),tr:'iris',cam:[[0,1.05,540,1300],[3.5,1.2,540,1350]],draw:(lt)=>{let s=sky('g_night')+stars(90,900)+moon(820,400,80)+`<rect x="-100" y="1200" width="1300" height="900" fill="url(#g_sea)"/>`;
   const cr=eo((lt-1.2)/1.2);s+=floe(540,1550,520,260,8,cr);
   s+=tent(250,1430,.7,'#a89a70')+`<g transform="translate(540,1560)"><path d="M-200 -40 Q-200 -110 -100 -100 L220 -90 Q260 -40 220 30 L-160 30 Q-200 30 -200 -40Z" fill="#6a8a4a" ${sw(8)}/></g><g transform="translate(330,1520) rotate(-80) translate(0,560) scale(.55)">${head({skin:'#f0c4a0',hair:'#4a3a2a',hs:'short',hat:'beanie',hatc:'#a8522a',beard:'#a8823a',eyes:'closed',noBlink:true,zzz:lt<1.5,shock:lt>2?1:0})}</g>`;
   s+=exclaim(760,1250,(lt-1.6)/.3,'!');return s}},
 {at:TW('Cae'),tr:'flash',cam:[[0,1.15,540,1250],[2,1.25,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(60,800)+`<rect x="-100" y="1100" width="1300" height="1000" fill="url(#g_sea)"/>`+floe(130,1400,280,140,2)+floe(980,1420,280,150,9);
   s+=waves(1300,14,.02,4,'#244a7a',.9);const y=1460+Math.sin(T*5)*14;s+=`<g transform="translate(540,${y}) rotate(${Math.sin(T*3)*10})"><path d="M-170 -40 Q-170 -110 -70 -100 L180 -90 Q220 -40 180 30 L-130 30 Q-170 30 -170 -40Z" fill="#6a8a4a" ${sw(8)}/><g transform="translate(-200,-60) rotate(-60) translate(0,560) scale(.5)">${head({skin:'#f0c4a0',hair:'#4a3a2a',hs:'short',hat:'beanie',hatc:'#a8522a',beard:'#a8823a',shock:1})}</g></g>`;
   for(let i=0;i<14;i++){const a=rnd(i)*3.14,u=((lt*1.4+rnd(i+2))%1);s+=`<circle cx="${540+Math.cos(a)*u*300}" cy="${1420-Math.sin(a)*u*260+u*u*200}" r="${(1-u)*14+4}" fill="#cfe3ff" opacity="${1-u}"/>`}
   s+=waves(1520,18,.018,5,'#122a44',1,2);s+=sticker(540,860,'AGUA HELADA',110,'#7ff7ff',OUT,-4,(lt-.4)/.3);return s}},
 {at:TW('Shákelton',0),tr:'slide',cam:[[0,1.1,540,1250],[2.6,1.2,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,800)+moon(820,380,70)+`<rect x="-100" y="1150" width="1300" height="1000" fill="url(#g_sea)"/>`+floe(420,1500,520,200,10);
   const up=eo((lt-.4)/1.2);s+=SH({x:380,y:1560,s:.85,grit:1,arms:[40,40],elbows:[-70,-70],angry:1,sweat:1,tilt:8});
   s+=`<g transform="translate(${700-up*120},${1560-up*120}) rotate(${-30+up*20})"><path d="M-170 -40 Q-170 -110 -70 -100 L180 -90 Q220 -40 180 30 L-130 30 Q-170 30 -170 -40Z" fill="#6a8a4a" ${sw(8)}/><g transform="translate(-200,-60) rotate(-60) translate(0,560) scale(.5)">${head({skin:'#f0c4a0',hair:'#4a3a2a',hs:'short',hat:'beanie',hatc:'#a8522a',beard:'#a8823a',shock:.6})}</g></g>`;
   s+=waves(1560,14,.02,4,'#122a44',1,2);s+=sticker(540,840,'¡SHACKLETON!',110,YEL,OUT,-4,(lt-.3)/.3);s+=sticker(540,990,'EN EL ÚLTIMO SEGUNDO',60,'#fff',OUT,3,(lt-1.4)/.3);return s}},
 {at:TW('abril'),tr:'flash',cam:[[0,1,540,1100],[3.4,1.12,540,1150]],draw:(lt)=>{let s=seaPolar(1100);const sp=eo((lt-1.6)/1.4)*200;
   s+=`<g transform="translate(${-sp},0)">`+floe(330,1500,330,220,11)+tent(300,1450,.7)+`</g><g transform="translate(${sp},0)">`+floe(760,1500,330,220,12)+tent(780,1470,.7,'#d8c898')+`</g>`;
   s+=sticker(540,830,'ABRIL 1916',120,YEL,OUT,-4,(lt-.3)/.3);s+=sticker(540,990,'EL HIELO SE ABRE',70,RED,'#fff',3,(lt-2)/.3);return s}},
 {at:TW('Saltan'),tr:'iris',cam:[[0,1,540,1100],[2,1.08,540,1150]],draw:(lt)=>{let s=seaPolar(1100);s+=floe(120,1350,260,110,13);
   for(let i=0;i<3;i++){const u=eo((lt-i*.25)/1.2);s+=boat(260+i*290+u*20,1380+i*170-(1-u)*40,.62,Math.sin(T*2+i)*5,3,['#9a6a3a','#7a8a5a','#8a5a5a'][i],i)}
   s+=sticker(540,830,'3 BOTES',130,YEL,OUT,-4,(lt-.4)/.3);return s}},
 {at:TW('Seis'),tr:'flash',cam:[[0,1,540,1150],[2.2,1.15,540,1200]],draw:(lt)=>{let s=stormSea();s+=boat(540+Math.sin(T*1.2)*60,1330+Math.sin(T*2.4)*70,.9,Math.sin(T*2.4)*16,3,'#9a6a3a',1);s+=waves(1560,60,.007,4.4,'#0b1f35',1,3);
   s+=sticker(540,820,'6 DÍAS',140,YEL,OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('empapados'),tr:'zoom',cam:[[0,1.45,540,1170],[2.8,1.35,540,1170]],draw:(lt)=>{let s=stormSea();
   s+=MAN(0,{x:330,y:1700,s:.95,tremble:1,sad:1,eyes:lt%2>1.4?'closed':'open'})+SH({x:740,y:1720,s:1,tremble:1,grit:1,sweat:0});
   s+=`<path d="M-100 1500 L1200 1500 L1200 2000 L-100 2000Z" fill="#9a6a3a" ${sw(10)}/>`+snow(90,260,8);
   s+=sticker(540,1430,'CONGELADOS',96,'#7ff7ff',OUT,-3,(lt-.9)/.3);return s}},
 {at:TW('Y',6),tr:'flash',cam:[[0,1.2,540,1050],[2,1.0,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,850,140)+rays(540,850,'#fff6c8',.25,20,T*.2);s+=`<g opacity="${cl(lt/1.2)}">${island()}</g>`;
   s+=`<rect x="-100" y="1420" width="1300" height="700" fill="url(#g_sea)"/>`+waves(1420,14,.01,2,'#2a4a80',.8);s+=boat(540,1560,.8,Math.sin(T*2)*4,3,'#9a6a3a',2);
   s+=sticker(540,700,'¡TIERRA!',150,YEL,OUT,-5,(lt-1.1)/.3);return s}},
 {at:TW('isla'),tr:'slide',cam:[[0,1,540,1050],[2.4,1.08,540,1100]],draw:(lt)=>{let s=sky('g_polar')+island()+`<rect x="-100" y="1440" width="1300" height="700" fill="#8a8274" ${sw(8)}/>`;
   for(let i=0;i<4;i++)s+=MAN(i,{x:170+i*250,y:1800,s:.55,smile:1,arms:[150,150],elbows:[20,20]});
   s+=sticker(540,720,'ISLA ELEFANTE',110,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('primera'),tr:'flash',cam:[[0,1,540,1000],[3,1.06,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.2,20,T*.3);
   s+=counter(540,1180,Math.floor(eo(lt/2.2)*497)+'',360,YEL);s+=sticker(540,1380,'DÍAS SIN PISAR TIERRA',72,'#fff',OUT,-3,(lt-.4)/.3);
   s+=MAN(1,{x:200,y:1860,s:.6,smile:1})+SH({x:880,y:1860,s:.62,smile:.8});return s}},
 {at:TW('Pero'),tr:'iris',cam:[[0,1,540,1000],[3.8,1.12,540,1000]],draw:(lt)=>{let s=`<rect x="-100" y="-100" width="1300" height="2200" fill="#123456"/>`;for(let i=0;i<14;i++)s+=`<path d="M0 ${i*150} H1080 M${i*90} 0 V1920" stroke="#fff" opacity=".06" stroke-width="3"/>`;
   s+=`<path d="M-100 380 Q300 340 600 420 Q900 480 1200 400 L1200 -100 L-100 -100Z" fill="#d4b47a" ${sw(8)}/><text x="300" y="320" font-family="Anton" font-size="56" fill="${OUT}">SUDAMÉRICA</text>`;
   s+=`<path d="M-100 1720 Q400 1660 1200 1740 L1200 2100 L-100 2100Z" fill="#eaf6ff" ${sw(8)}/><text x="540" y="1860" text-anchor="middle" font-family="Anton" font-size="60" fill="${OUT}">ANTÁRTIDA</text>`;
   s+=`<path d="M560 1140 l30 -20 l40 10 l-10 30 l-50 6Z" fill="#7a7468" ${sw(6)}/><circle cx="590" cy="1140" r="${60+((T*1.5)%1)*120}" fill="none" stroke="${YEL}" stroke-width="8" opacity="${1-((T*1.5)%1)}"/>`;
   s+=sticker(590,1020,'ISLA ELEFANTE',54,YEL,OUT,-3,(lt-.2)/.3);s+=`<path d="M100 560 Q300 760 140 980" stroke="#fff" stroke-width="8" stroke-dasharray="20 20" fill="none" opacity=".6"/>`;
   s+=sticker(540,1420,'NADIE LOS BUSCARÁ AQUÍ',70,RED,'#fff',-3,(lt-1.6)/.3);return s}},
 {at:TW('Así'),tr:'zoom',cam:[[0,1.35,620,1150],[2.6,1.1,540,1100]],draw:(lt)=>{let s=stormSea();s+=boat(330,1450+Math.sin(T*2)*20,.55,Math.sin(T*2)*6,2,'#9a6a3a',3);
   s+=SH({x:760,y:1880,s:1.05,grit:1,look:-1,angry:1,arms:[20,80],elbows:[10,60]});s+=sticker(540,800,'¿UNA LOCURA?',120,YEL,OUT,-4,(lt-.8)/.3);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_polar')+rays(540,1100,'#fff',.15,16,T*.3)+snow(60,140);s+=phone(330,1160,.95,lt/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'short',coat:'#3aa0ff',cs:'parka',hat:'beanie',hatc:RED,tremble:1,sad:1});s+=sticker(800,820,'SE QUEJA DEL FRÍO',58,YEL,OUT,4,(lt-1)/.3);return s}},
 {at:TW('Mañana'),tr:'flash',cam:[[0,1.1,540,1050],[1.8,1,540,1000]],draw:(lt)=>{let s=stormSea();s+=boat(540,1400+Math.sin(T*2)*30,.8,Math.sin(T*2)*10,3,'#9a6a3a',0);s+=waves(1560,60,.007,4.4,'#0b1f35',1,3);
   s+=sticker(540,800,'MAÑANA: PARTE 3',110,YEL,OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('Tú',0),tr:'iris',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=seaPolar(1300);s+=boat(540,1500,.85,Math.sin(T*2)*6,3,'#9a6a3a',1);s+=yesno(540,860,(lt-1.1)/.3);return s}},
];
