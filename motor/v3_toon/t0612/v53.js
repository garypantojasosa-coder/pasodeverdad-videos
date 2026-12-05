// PV53 · Anna Bågenholm: 80 minutos bajo el hielo, el corazón parado más de 2 horas… y sobrevivió
const CHIP='PASÓ DE VERDAD · CASOS INCREÍBLES';
const KEY=['corazón','paró','horas','sobrevivió','Noruega','Ana','Bógenjolm','médica','cabeza','hielo','rompe','atrapada','abajo','bolsa','aire','cuarenta','moverse','ochenta','respira','pulso','trece','Nadie','frío','salvó','enfrió','cerebro','máquina','latir','increíble','hospital','vida','Envíaselo','sí','no'];
const HOOK={end:TW('Noruega')-.05,y:200,lines:[['SU CORAZÓN SE PARÓ',WHITE,112],['MÁS DE 2 HORAS',YEL,150],['…Y SOBREVIVIÓ',WHITE,104]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('hielo',1),.35,14],[TW('respira')-.1,.25,8],[TW('latir'),.3,8]];
const AN=o=>person(Object.assign({fem:1,skin:'#f6d2b8',hair:'#e8c35a',hs:'long',hat:'beanie',hatc:'#e2393b',hatc2:'#fff',coat:'#e2393b',cs:'parka',pants:'#24304a',shoes:'#1a1a2a'},o));
const RESC=(i,o)=>person(Object.assign({skin:['#f0c4a0','#e9b48c'][i%2],hat:'helmet',hatc:'#f5b800',coat:'#e8501c',cs:'parka',pants:'#2a2a3a',beard:i?'#6a4a2a':null},o));
const DOC=(i,o)=>person(Object.assign({skin:['#f3cfb0','#e0b090','#f0c8a8'][i%3],hair:['#4a3a2a','#2a2a2a','#a88a5a'][i%3],hs:i===1?'bun':'short',fem:i===1,coat:'#5ab0a0',cs:'sweater',pants:'#5ab0a0',glasses:i===2},o));

function snowLand(skyId='g_dawn'){let s=sky(skyId)+sun(780,620,90,'#fff3c8')+clouds(260,'#fff',.55,4,10,7);
  s+=mountains(1050,'#7d93c0',true,3,1.1,.85)+mountains(1250,'#9fb4dc',true,8,.8);
  s+=`<path d="M-200 1250 Q300 1180 700 1300 T1300 1250 L1300 2200 L-200 2200Z" fill="url(#g_ice)" ${sw(8)}/>`;
  for(let i=0;i<6;i++)s+=pine(60+i*200+rnd(i)*60,1290+rnd(i+3)*60,.55+rnd(i+1)*.2,'#2a5a4a',true);
  return s}
function waterfall(x,y,h){let s=`<rect x="${x-90}" y="${y}" width="180" height="${h}" fill="#bfe6ff" ${sw(8)}/>`;for(let i=0;i<6;i++){const xx=x-70+i*28;s+=`<path d="M${xx} ${y+10} V${y+h-10}" stroke="#fff" stroke-width="8" stroke-dasharray="40 30" stroke-dashoffset="${-T*240-i*20}" opacity=".8"/>`}
  s+=`<ellipse cx="${x}" cy="${y+h}" rx="160" ry="40" fill="#e8fbff" ${sw(7)}/>`;return s}
function underIce(dark=0){let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#0c3a66"/><rect x="-200" y="-200" width="1500" height="2400" fill="#02101e" opacity="${dark}"/>`;
  s+=rays(540,560,'#9fe2ff',.12,12,Math.sin(T*.4)*.1);
  s+=`<path d="M-200 -200 H1300 V640 Q1180 700 1040 660 Q900 720 760 670 Q620 730 480 675 Q340 720 200 668 Q60 720 -200 660Z" fill="#cfeeff" ${sw(10)}/>`;
  s+=`<path d="M-200 600 H1300" stroke="#fff" stroke-width="10" opacity=".6"/>`+[...Array(6)].map((_,i)=>`<path d="M${80+i*180} 640 l30 70 l-14 40" stroke="#8fc6ee" stroke-width="7" fill="none"/>`).join('');
  s+=bubblesUp(100,1000,700,1900,22,4)+dust(30,9,'#9fe2ff');return s}
function upside(x,y,s,o){return `<g transform="translate(${x},${y}) rotate(180) translate(${-x},${-y})">${AN(Object.assign({x,y,s},o))}</g>`}
function hospital(){let s=sky('g_hosp')+`<rect x="-200" y="300" width="1500" height="40" fill="#7fa39b"/>`;
  s+=windowFrame(700,480,280,260,`<rect x="700" y="480" width="280" height="260" fill="#9fd4ff"/>${mountains(740,'#c9dcf0',true,2,.25)}`);
  s+=`<rect x="80" y="500" width="200" height="120" rx="12" fill="#fff" ${sw(7)}/><path d="M150 560 h60 M180 530 v60" stroke="#e2393b" stroke-width="18"/>`;
  s+=floor(1500,'g_floor');return s}
function machine(x,y,s,warm){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-170" y="-420" width="340" height="420" rx="20" fill="#dfe6ee" ${sw(10)}/><rect x="-130" y="-380" width="260" height="140" rx="10" fill="#0b1a20"/>`;
  g+=`<text x="0" y="-290" text-anchor="middle" font-family="Anton" font-size="70" fill="${warm>.5?'#ffb347':'#7fd0ff'}">${(13.7+warm*22).toFixed(1).replace('.',',')}°</text>`;
  for(let i=0;i<3;i++)g+=`<circle cx="${-90+i*90}" cy="-140" r="34" fill="#b9c3cf" ${sw(7)}/><g transform="translate(${-90+i*90},-140) rotate(${T*200})"><path d="M0 -26 V26 M-26 0 H26" ${sw(6)}/></g>`;
  return g+'</g>'}
function tubes(x1,y1,x2,y2,phase=0){const d=`M${x1} ${y1} C${x1} ${y1+260} ${x2} ${y2-260} ${x2} ${y2}`;return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="30"/><path d="${d}" fill="none" stroke="#d6283a" stroke-width="16" stroke-dasharray="30 22" stroke-dashoffset="${-T*120+phase}"/>`}
function brain(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -120 -110 -170 Q-40 -240 40 -190 Q170 -220 210 -90 Q260 40 160 110 Q80 170 -40 140 Q-170 160 -200 40Z" fill="#ffb3c1" ${sw(10)}/><path d="M-120 -100 Q-60 -40 -130 20 M0 -180 Q-30 -80 40 -20 Q90 30 40 100 M120 -140 Q90 -60 170 -10" fill="none" ${sw(7)}/></g>`}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1150],[3.6,1.0,540,1080]],draw:(lt)=>{let s=underIce(.15);
   s+=upside(540,640,1.05,{shock:.9,eyes:'open',noBlink:true,arms:[150,150],elbows:[20,20],tremble:.4});
   s+=heartMon(540,1700,.62,0,'SIN PULSO');return s}},
 {at:TW('Noruega'),tr:'iris',cam:[[0,1.0,540,1000],[2.7,1.1,540,1080]],draw:(lt)=>{let s=snowLand()+waterfall(820,920,360);
   s+=sticker(540,820,'NORUEGA · 1999',96,YEL,OUT,-4,(lt-.3)/.3);s+=snow(40,90,3);return s}},
 {at:TW('Ana'),tr:'slide',cam:[[0,1.35,540,1250],[3,1.2,540,1200]],draw:(lt)=>{let s=snowLand('g_day');
   s+=AN({x:540,y:1780,s:1.1,smile:.9,arms:[30,30],elbows:[30,30]})+skis(540,1790,1.1);
   s+=sticker(540,1500,'ANNA BÅGENHOLM',88,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1650,'MÉDICA · 29 AÑOS',62,'#fff',OUT,3,(lt-1.6)/.3);return s+snow(30,80,5)}},
 {at:TW('baja'),tr:'flash',cam:[[0,1.0,400,1050],[2.2,1.05,700,1100]],draw:(lt)=>{let s=snowLand('g_day')+waterfall(900,860,420);
   const x=150+eo(lt/2.2)*520,y=1500+eo(lt/2.2)*160;
   s+=`<g transform="translate(${x},${y}) rotate(14)">${AN({x:0,y:0,s:.78,smile:1,arms:[60,60],elbows:[50,50],eyes:'squint'})}${skis(0,10,.78)}</g>`;
   for(let i=0;i<10;i++){const u=(T*2+i/10)%1;s+=`<circle cx="${x-80-u*260}" cy="${y-20-u*60+rnd(i)*40}" r="${10+u*24}" fill="#fff" opacity="${1-u}"/>`}
   return s+speedLines(x,y-300,16,'#fff',.35)}},
 {at:TW('Pierde'),tr:'zoom',cam:[[0,1.2,540,1150],[2.4,1.3,540,1180]],draw:(lt)=>{let s=snowLand('g_day');const r=lt*260;
   s+=`<g transform="translate(540,${1250+Math.sin(lt*3)*40}) rotate(${r})">${AN({x:0,y:280,s:.8,shock:1,arms:[150,160],elbows:[10,10]})}${skis(0,290,.8,40)}</g>`;
   s+=exclaim(860,860,(lt-.2)/.3,'!');return s}},
 {at:TW('hielo',1)-.25,tr:'flash',cam:[[0,1.25,540,1300],[1.5,1.1,540,1250]],draw:(lt)=>{let s=snowLand('g_day');
   const c=eo(lt/.4);s+=`<path d="M540 1350 L${540-260*c} ${1300+40*c} M540 1350 L${540+300*c} ${1380+30*c} M540 1350 L${540-80*c} ${1520*c+1350*(1-c)} M540 1350 L${540+120*c} ${1260*c+1350*(1-c)}" stroke="${OUT}" stroke-width="12" fill="none"/>`;
   s+=`<ellipse cx="540" cy="1380" rx="${200*c}" ry="${70*c}" fill="#0c3a66" ${sw(8)}/>`;
   s+=AN({x:540,y:1470-c*120,s:.7*(1-.4*c),shock:1,arms:[160,160]});s+=burst(540,1360,180*c,'#fff',12,T)+sticker(540,900,'¡CRAC!',150,'#fff',OUT,-6,(lt-.1)/.25);return s}},
 {at:TW('Queda'),tr:'iris',cam:[[0,1.0,540,1050],[2.7,1.12,540,1100]],draw:(lt)=>{let s=underIce(.1);
   s+=upside(540,700,.95,{shock:.8,arms:[150,140],elbows:[30,30],tremble:.5});
   s+=sticker(540,1650,'ATRAPADA BAJO EL HIELO',78,RED,'#fff',-3,(lt-.4)/.3);return s}},
 {at:TW('Encuentra'),tr:'zoom',cam:[[0,1.5,540,900],[2,1.5,540,900],[4,1.15,540,1050]],draw:(lt)=>{let s=underIce(.2);
   s+=`<ellipse cx="540" cy="700" rx="260" ry="120" fill="#e8fbff" opacity=".9" ${sw(8)}/><ellipse cx="480" cy="680" rx="80" ry="22" fill="#fff"/>`;
   s+=upside(540,640,.95,{shock:.3,arms:[150,150],elbows:[40,40],tilt:Math.sin(T*2)*4});
   s+=sticker(540,1250,'BOLSA DE AIRE',90,YEL,OUT,-3,(lt-.4)/.3);
   if(lt>2.3)s+=clockFace(540,1560,170,T*.4,T*4)+sticker(540,1820,'40 MINUTOS',80,'#fff',OUT,3,(lt-2.6)/.3);return s}},
 {at:TW('Luego'),tr:'slide',cam:[[0,1.2,540,1000],[1.8,1.3,540,950]],draw:(lt)=>{let s=underIce(.35+lt*.12);
   s+=upside(540,700,.95,{eyes:'closed',arms:[170,170],elbows:[5,5],sad:1});s+=sticker(540,1500,'…Y DEJA DE MOVERSE',80,'#9fb3c8',OUT,-2,(lt-.6)/.3);return s}},
 {at:TW('Cuando'),tr:'flash',cam:[[0,1.0,540,1050],[3.2,1.08,540,1100]],draw:(lt)=>{let s=snowLand('g_storm')+snow(80,200,9);
   s+=`<ellipse cx="560" cy="1460" rx="220" ry="70" fill="#0c3a66" ${sw(8)}/>`;
   const p=eo((lt-.3)/1.4);s+=RESC(0,{x:260,y:1620,s:.8,arms:[100,110],elbows:[60,60],grit:1})+RESC(1,{x:860,y:1620,s:.8,flip:true,arms:[100,110],elbows:[60,60],grit:1});
   s+=`<g transform="translate(560,${1500-p*120}) rotate(-90)">${AN({x:0,y:0,s:.6,eyes:'closed',arms:[10,10],noLegs:false})}</g>`;
   s+=sticker(540,860,'80 MINUTOS BAJO EL AGUA',72,YEL,OUT,-3,(lt-1.4)/.3);return s}},
 {at:TW('respira')-.3,tr:'zoom',cam:[[0,1.15,540,1050],[2,1.05,540,1050]],draw:(lt)=>{let s=sky('g_night')+`<circle cx="540" cy="1100" r="560" fill="#ff3b3b" opacity="${.1+.08*Math.sin(T*6)}" filter="url(#glow2)"/>`;
   s+=heartMon(540,1100,1.25,0,'0 LATIDOS');s+=stamp(540,1600,'SIN PULSO',(lt-.9)/.3,RED,110,-8);return s}},
 {at:TW('cuerpo')-.15,tr:'iris',cam:[[0,1.0,540,1050],[2.4,1.08,540,1080]],draw:(lt)=>{let s=sky('g_polar')+snow(60,120,4);
   s+=thermo(380,1500,1.3,.25+.5*(1-eo(lt/1.2)),'');s+=counter(760,1200,'13,7 °C',190,'#7fd0ff');
   s+=sticker(760,1400,'TEMPERATURA',62,'#fff',OUT,3,(lt-.6)/.3);return s}},
 {at:TW('Nadie'),tr:'flash',cam:[[0,1.15,540,1100],[2.6,1.05,540,1050]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.2,18,T*.5);
   s+=burst(540,1100,340,YEL,16,T*.3)+txt(540,1080,'RÉCORD',150,RED,'Anton',22)+txt(540,1230,'MUNDIAL',100,OUT,'Anton',0);
   s+=sticker(540,1600,'NADIE SOBREVIVIÓ TAN FRÍO',66,'#fff',OUT,-2,(lt-.8)/.3);return s}},
 {at:TW('Pero'),tr:'slide',cam:[[0,1.0,540,1050],[3,1.1,540,1100]],draw:(lt)=>{let s=underIce(.05)+`<circle cx="540" cy="1250" r="420" fill="#7fe0ff" opacity=".3" filter="url(#glow2)"/>`;
   s+=`<g transform="translate(540,1200) scale(${1+.02*Math.sin(T*3)})"><rect x="-300" y="-320" width="600" height="560" rx="40" fill="#bfe6ff" fill-opacity=".55" ${sw(12)}/><g transform="scale(1.25) translate(0,520)">${head({skin:'#cfe0f0',hair:'#e8c35a',hs:'long',fem:1,eyes:'closed',hat:'beanie',hatc:'#e2393b',hatc2:'#fff',x:3})}</g><path d="M-260 -280 l120 0 M-260 -240 l60 0" stroke="#fff" stroke-width="16" stroke-linecap="round"/>${snow(25,40,12)}</g>`;
   s+=sticker(540,1250,'EL FRÍO LA SALVÓ',100,YEL,OUT,-4,(lt-1.6)/.3);return s}},
 {at:TW('cuerpo',1)-.2,tr:'zoom',cam:[[0,1.05,540,1100],[2.8,1.12,540,1120]],draw:(lt)=>{let s=sky('g_polar');
   const k=eo(lt/2.5);s+=thermo(300,1550,1.1,.75-.55*k,'');
   s+=`<g transform="translate(720,1200) scale(${1.4+.12*Math.max(0,Math.sin(T*(8-6*k)))})"><path d="M0 40 c-60 -90 -180 -30 -120 60 l120 120 l120 -120 c60 -90 -60 -150 -120 -60Z" fill="${k>.7?'#7fb4e6':'#ff4d6a'}" ${sw(9)}/></g>`;
   s+=sticker(540,800,'PRIMERO SE ENFRÍA',82,'#7fd0ff',OUT,-3,(lt-.3)/.3)+sticker(600,1720,'…LUEGO SE PARA EL CORAZÓN',58,'#fff',OUT,2,(lt-1.6)/.3);return s}},
 {at:TW('eso')-.1,tr:'flash',cam:[[0,1.2,540,1150],[1.8,1.1,540,1120]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,6);
   s+=`<circle cx="540" cy="1150" r="${340+10*Math.sin(T*3)}" fill="#bfe6ff" fill-opacity=".25" stroke="#e8fbff" stroke-width="16"/>`+brain(540,1170,1.2*back(lt/.4));
   s+=sticker(540,1650,'CEREBRO PROTEGIDO',84,'#3ad66b',OUT,-3,(lt-.5)/.3);return s}},
 {at:TW('médicos')-.2,tr:'iris',cam:[[0,1.0,540,1050],[3.2,1.1,560,1100]],draw:(lt)=>{let s=hospital();
   s+=`<rect x="80" y="1380" width="560" height="60" rx="16" fill="#fff" ${sw(8)}/>`+lying(380,1350,.75,{skin:'#d8e0f0',hair:'#e8c35a',hs:'long',fem:1,eyes:'closed'},'#7fa8d8');
   s+=machine(860,1500,.9,eo(lt/3.2))+tubes(800,1300,560,1370,0)+tubes(920,1300,640,1380,15);
   s+=DOC(0,{x:300,y:1840,s:.6,arms:[60,30],elbows:[40,10],sweat:1,look:.6})+DOC(1,{x:660,y:1840,s:.6,flip:true,look:.5});
   s+=sticker(540,860,'LE CALIENTAN LA SANGRE',74,YEL,OUT,-3,(lt-.5)/.3);return s}},
 {at:TW('corazón',2)-.35,tr:'flash',cam:[[0,1.2,540,1050],[1.8,1.08,540,1050]],draw:(lt)=>{let s=hospital()+rays(540,1050,'#fff',.18,16,T*.4);
   s+=heartMon(540,1050,1.2,1,'');s+=DOC(2,{x:220,y:1880,s:.62,smile:1,arms:[160,150],elbows:[10,10]})+DOC(1,{x:860,y:1880,s:.62,flip:true,smile:1,arms:[160,150],elbows:[10,10]});
   s+=sticker(540,1500,'¡VUELVE A LATIR!',104,'#3ad66b',OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('increíble')-.4,tr:'zoom',cam:[[0,1.3,540,1150],[3.6,1.12,540,1100]],draw:(lt)=>{let s=hospital()+rays(540,1000,'#fff6c8',.16,14,T*.2);
   s+=AN({x:540,y:1880,s:1.05,hat:null,hs:'bun',coat:'#fff',cs:'labcoat',pants:'#5ab0a0',smile:1,arms:[20,120],elbows:[10,40],handR:`<g transform="translate(0,150) scale(.8)">${magnifier(180).replace('#bfe6ff','#cfe8ff')}</g>`});
   s+=sticker(540,800,'HOY TRABAJA',100,YEL,OUT,-4,(lt-.9)/.3)+sticker(540,950,'EN EL HOSPITAL QUE LA SALVÓ',58,'#fff',OUT,2,(lt-2.2)/.3);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_polar')+snow(60,100,2);s+=phone(320,1180,.95,lt/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'messy',hat:'beanie',hatc:'#3a6ab0',coat:'#9b6bff',cs:'parka',tremble:.8,shock:.4,arms:[150,150],elbows:[100,100]});
   s+=sticker(800,800,'¡QUÉ FRÍO!',80,'#7fd0ff',OUT,4,(lt-1.2)/.3);return s}},
 {at:TW('Tú'),tr:'flash',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=snowLand('g_day');s+=AN({x:540,y:1800,s:1,smile:.8})+skis(540,1810,1);s+=yesno(540,880,(lt-.9)/.3);return s}},
];
