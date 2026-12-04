// PV52 · Krystyna Skarbek: entró sola en la Gestapo y sacó a tres condenados
const CHIP='ESPÍAS QUE ENGAÑARON A HITLER';
const KEY=['sola','Gestapo','condenados','muerte','ejecución','jefe','Kristina','Skárbek','polaca','armas','farol','sobrina','Móngomeri','llegar','caro','horas','millones','paracaídas','acepta','libres','primera','lengua','tuberculosis','contagio','Envíaselo','labia','sí','no'];
const HOOK={end:TW('Francia')-.05,y:230,lines:[['ENTRÓ SOLA',YEL,150],['EN LA GESTAPO',WHITE,120],['PARA SACAR A 3 CONDENADOS',WHITE,80]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('caro'),.3,10],[TW('acepta'),.3,10],[TW('libres'),.3,8]];
const KR=o=>person(Object.assign({fem:1,skin:'#f3cfb0',hair:'#2a1a14',hs:'wavy',coat:'#2f6a4a',cs:'coat',pants:'#2a2a3a',shirt:'#f2e6d0',belt:'#1a3a2a',hat:'beret',hatc:'#b0272a',smile:.4},o));
const OFF=o=>person(Object.assign({skin:'#f0c8a8',hair:'#c9b07a',hs:'short',coat:'#6a6e72',cs:'uniform',pants:'#55595d',hat:'officer',hatc:'#5a5e62',epaulet:'#4a4e52',angry:1},o));
const GUARD=o=>person(Object.assign({skin:'#e9bb98',coat:'#5d6650',cs:'uniform',hat:'helmet',hatc:'#4d5545',pants:'#4d5545',angry:1,epaulet:'#3d4535'},o));
const AG=(i,o)=>person(Object.assign({skin:['#f0c4a0','#e9b48c','#f3cfb0'][i],hair:['#3a2a1a','#6a4a2a','#2a2a2a'][i],hs:'short',coat:['#5a5048','#4a5a6a','#6a5a4a'][i],cs:'sweater',pants:'#3a3530',must:i===1?'#6a4a2a':null,sad:1},o));

function townDigne(){let s=sky('g_day')+clouds(380,'#fff',.8,5,16);s+=`<path d="M-100 1150 L150 700 L330 900 L560 620 L760 880 L940 720 L1200 1150Z" fill="#7a8fa8" ${sw(8)}/><path d="M560 620 L610 700 L510 710Z M150 700 L190 770 L110 770Z" fill="#fff"/>`;
  let x=-40;for(let i=0;i<9;i++){const w=120+rnd(i)*60,h=200+rnd(i+3)*180;s+=`<rect x="${x}" y="${1400-h}" width="${w}" height="${h+400}" fill="${['#f2d8b0','#e8c49a','#f6e2c0','#e0b890'][i%4]}" ${sw(7)}/><path d="M${x-10} ${1400-h} L${x+w/2} ${1400-h-70} L${x+w+10} ${1400-h}Z" fill="#c0603a" ${sw(7)}/><rect x="${x+w/2-22}" y="${1400-h+50}" width="44" height="60" fill="#4a7ab0" ${sw(5)}/>`;x+=w+4}
  s+=floor(1400,'g_floor');return s}
function cell(){let s=sky('g_wall');s+=`<rect x="-100" y="0" width="1300" height="${H}" fill="url(#p_brick)" opacity=".35"/>`+windowFrame(420,330,240,200,`<rect x="420" y="330" width="240" height="200" fill="#9fc9ef"/>`);s+=floor(1500);
  s+=`<path d="M0 1520 L1080 1520" ${sw(6)}/>`;return s}
function bars(){let s='';for(let i=0;i<9;i++)s+=`<rect x="${20+i*125}" y="-100" width="30" height="2200" fill="#5a5560" ${sw(7)}/>`;s+=`<rect x="-100" y="700" width="1300" height="34" fill="#5a5560" ${sw(7)}/>`;return s}
function office(){let s=sky('g_wall')+lampCone(540,300,560);s+=windowFrame(90,380,240,300,`<rect x="90" y="380" width="240" height="300" fill="#0e1430"/>${moon(210,470,40)}`);
  s+=`<rect x="680" y="400" width="300" height="200" fill="#d8c59a" ${sw(8)}/><path d="M700 560 L760 470 L820 520 L880 450 L960 560" fill="none" stroke="#8a7a5a" stroke-width="8"/>`;s+=floor(1500,'g_floor');return s}
function desk(y=1520){return `<rect x="-60" y="${y}" width="1200" height="420" fill="url(#g_wood)" ${sw(10)}/><rect x="-60" y="${y}" width="1200" height="30" fill="#a8743e"/>`}
function cards(x,y,s,p){let g=`<g transform="translate(${x},${y}) scale(${s*back(p)})">`;['A','K','Q','J'].forEach((c,i)=>{g+=`<g transform="rotate(${-30+i*20}) translate(0,-160)"><rect x="-80" y="-120" width="160" height="230" rx="16" fill="#fff" ${sw(7)}/><text x="0" y="30" text-anchor="middle" font-family="Anton" font-size="110" fill="${i%2?RED:OUT}">${c}</text></g>`});return g+'</g>'}
function gun(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160 -40 H140 V20 H-40 L-70 120 H-140 L-110 20 H-160Z" fill="#5a5a62" ${sw(9)}/><path d="M-260 -240 L260 240 M260 -240 L-260 240" stroke="${RED}" stroke-width="40" stroke-linecap="round" opacity=".9"/></g>`}
function moneyChute(x,y,s){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(T*2+x)*8})"><path d="M-170 -260 Q0 -440 170 -260Z" fill="#f2f2f2" ${sw(8)}/><path d="M-170 -260 Q-90 -300 -50 -260 Q0 -300 50 -260 Q90 -300 170 -260" fill="#e2393b" ${sw(6)}/><path d="M-170 -260 L-50 -40 M170 -260 L50 -40 M0 -260 L0 -40" stroke="${OUT}" stroke-width="4"/><path d="M-80 -40 Q-110 60 -60 90 L60 90 Q110 60 80 -40 Q40 -70 0 -60 Q-40 -70 -80 -40Z" fill="#c9a86a" ${sw(8)}/><text x="0" y="50" text-anchor="middle" font-family="Anton" font-size="60" fill="#2a6a2a">F</text></g>`}
function general(x,y,s){return person({x,y,s,skin:'#f3cfb0',hair:'#b9b0a0',hs:'short',hat:'beret',hatc:'#1a1a1a',coat:'#a89a6a',cs:'sweater',pants:'#7a6a4a',must:'#d8d0c0',smile:.3,noLegs:true})}
function thought(x,y,r,inner){return `<g><circle cx="${x-r*.9}" cy="${y+r*1.05}" r="22" fill="#fff" ${sw(6)}/><circle cx="${x-r*.6}" cy="${y+r*.8}" r="34" fill="#fff" ${sw(6)}/><ellipse cx="${x}" cy="${y}" rx="${r*1.2}" ry="${r}" fill="#fff" ${sw(8)}/>${inner}</g>`}

const SCENES=[
 {at:0,cam:[[0,1.1,540,1200],[4.8,1.0,540,1120]],draw:(lt)=>{let s=sky('g_night')+stars(60,600)+moon(860,360,70);
   s+=`<rect x="140" y="760" width="800" height="900" fill="#3a3648" ${sw(10)}/>`;for(let r=0;r<2;r++)for(let c=0;c<4;c++)s+=`<rect x="${190+c*190}" y="${800+r*150}" width="110" height="120" fill="#ffd98a" opacity=".8" ${sw(5)}/>`;
   s+=`<rect x="380" y="1240" width="320" height="420" fill="#1a1424" ${sw(9)}/><path d="M380 1240 L700 1240 L960 1900 L120 1900Z" fill="#fff3c4" opacity=".1"/><rect x="330" y="1120" width="420" height="90" fill="#6a6e72" ${sw(8)}/><text x="540" y="1185" text-anchor="middle" font-family="Anton" font-size="60" fill="#fff">GESTAPO</text>`+floor(1660);
   s+=GUARD({x:200,y:1860,s:.95,look:.6})+GUARD({x:880,y:1860,s:.95,flip:true,look:.6});
   s+=KR({x:540,y:1880-eo(lt/4)*80,s:1.02-eo(lt/4)*.1,smile:.6,walk:T*6,look:-.2});return s}},
 {at:TW('Francia'),tr:'iris',cam:[[0,1,540,1000],[3.2,1.08,540,1050]],draw:(lt)=>{let s=townDigne();s+=sticker(540,820,'FRANCIA · AGOSTO 1944',86,YEL,OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('Tres',1),tr:'slide',cam:[[0,1,540,1050],[3.4,1.12,540,1150]],draw:(lt)=>{let s=cell();for(let i=0;i<3;i++)s+=AG(i,{x:250+i*290,y:1820,s:.82,tremble:.3});s+=bars();
   s+=sticker(540,860,'CONDENADOS A MUERTE',80,RED,'#fff',-3,(lt-.6)/.3);s+=sticker(540,1000,'DIGNE',70,'#fff',OUT,3,(lt-2.4)/.3);return s}},
 {at:TW('Uno'),tr:'zoom',cam:[[0,1.45,540,1100],[2.6,1.3,540,1100]],draw:(lt)=>{let s=cell();s+=AG(1,{x:540,y:1850,s:1.15,grit:1});s+=bars();s+=sticker(540,1500,'EL JEFE DE LA RED',84,YEL,OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('Y',0),tr:'flash',cam:[[0,1.05,540,1100],[2,1.05,540,1100],[3.6,1.3,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1000,'#fff6c8',.14,16,T*.2)+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1600);
   s+=KR({x:540,y:1860,s:1.1,smile:.7,look:0,arms:[20,20]});s+=sticker(540,1530,'KRYSTYNA SKARBEK',86,YEL,OUT,-3,(lt-2)/.3);s+=sticker(540,1690,'ESPÍA POLACA',64,'#fff',OUT,3,(lt-3.6)/.3);return s}},
 {at:TW('No',0),tr:'iris',cam:[[0,1.2,540,1150],[1.2,1.25,540,1150]],draw:(lt)=>{let s=sky('g_night')+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1600);
   s+=KR({x:540,y:1860,s:1.1,smile:.3,arms:[60,60],elbows:[40,40]});s+=gun(540,1000,.9*back(lt/.3));s+=sticker(540,1520,'SIN ARMAS',110,'#fff',OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('Lleva',1),tr:'flash',cam:[[0,1.2,540,1150],[1.3,1.1,540,1100]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1000,'#fff',.2,18,T*.4);s+=KR({x:540,y:1860,s:1.1,smile:1,eyes:lt>.6&&lt<1?'squint':'open'});
   s+=cards(540,1020,1.1,lt/.35);s+=sticker(540,1530,'UN FAROL',120,YEL,OUT,-4,(lt-.4)/.3);return s}},
 {at:TW('presenta'),tr:'slide',cam:[[0,1,540,1050],[3.4,1.08,540,1100]],draw:(lt)=>{let s=office();s+=OFF({x:800,y:1840,s:.95,flip:true,look:.8,angry:lt<1.5,shock:lt>1.6?.5:0});s+=KR({x:290,y:1840,s:.95,talk:true,smile:.6,arms:[20,90],elbows:[10,40]});
   s+=thought(560,760,210,`<g transform="translate(560,800) scale(.62)"><g transform="translate(0,560)">${head({skin:'#f3cfb0',hair:'#b9b0a0',hs:'short',hat:'beret',hatc:'#1a1a1a',must:'#d8d0c0',smile:.3,x:0})}</g></g>`);
   s+=sticker(540,1100,'"SOY SOBRINA DE MONTGOMERY"',56,'#fff',OUT,-2,(lt-1.3)/.3);return s}},
 {at:TW('los',0),tr:'zoom',cam:[[0,1,540,1000],[2.8,1.08,540,1050]],draw:(lt)=>{let s=`<rect x="-100" y="-100" width="1300" height="2200" fill="#123456"/>`;
   s+=`<path d="M200 620 L520 560 L820 640 L960 900 L900 1300 L760 1560 L420 1600 L180 1420 L120 1060Z" fill="#d9c79a" ${sw(9)}/><text x="540" y="1000" text-anchor="middle" font-family="Anton" font-size="80" fill="#8a7a5a">FRANCIA</text>`;
   const [dx,dy]=[800,1380];s+=`<circle cx="${dx}" cy="${dy}" r="22" fill="${RED}" ${sw(6)}/><text x="${dx-40}" y="${dy+80}" font-family="Anton" font-size="56" fill="${OUT}">DIGNE</text>`;
   s+=arrow([1000,1900],[dx+30,dy+30],eo((lt-.2)/1.2),'#3aa0ff',36)+arrow([300,300],[dx-40,dy-60],eo((lt-.6)/1.2),'#3aa0ff',30);
   s+=sticker(540,780,'LOS ALIADOS LLEGAN',86,'#3aa0ff','#fff',-3,(lt-1)/.3);return s}},
 {at:TW('si',0),tr:'flash',cam:[[0,1.35,700,1100],[2.2,1.25,620,1100]],draw:(lt)=>{let s=office();s+=OFF({x:800,y:1840,s:1,flip:true,shock:.8,sweat:1,tremble:.6});s+=KR({x:300,y:1840,s:1,angry:1,talk:true,arms:[20,95],elbows:[0,0]});
   s+=sticker(560,1500,'¡LO PAGARÁ CARO!',96,RED,'#fff',-4,(lt-.8)/.3);return s}},
 {at:TW('Durante'),tr:'iris',cam:[[0,1,540,1050],[3.5,1.08,540,1100]],draw:(lt)=>{let s=office()+desk(1550);s+=OFF({x:820,y:1700,s:.8,flip:true,talk:Math.floor(T*1.3)%2==0,noLegs:true})+KR({x:260,y:1700,s:.8,talk:Math.floor(T*1.3)%2==1,noLegs:true});
   s+=clockFace(540,900,190,T*2.2,T*26);s+=sticker(540,1180,'3 HORAS',110,YEL,OUT,-4,(lt-.3)/.3);return s}},
 {at:TW('Le'),tr:'flash',cam:[[0,1,540,1000],[4,1.1,540,1080]],draw:(lt)=>{let s=sky('g_night')+stars(90,1200)+moon(860,420,90)+townDigne().replace(/url\(#g_day\)/,'url(#g_night)').slice(0,0);
   s+=`<path d="M-100 1600 L200 1450 L420 1560 L700 1420 L1200 1600 L1200 2100 L-100 2100Z" fill="#1d2a24" ${sw(8)}/>`;
   for(let i=0;i<4;i++){const y=((lt*220+i*380)%1500)+300;s+=moneyChute(170+i*250,y,.75)}
   s+=sticker(540,760,'2 MILLONES DE FRANCOS',80,YEL,OUT,-3,(lt-.6)/.3);return s}},
 {at:TW('acepta')-.6,tr:'slide',cam:[[0,1.3,540,1150],[1.6,1.2,540,1150]],draw:(lt)=>{let s=office();s+=OFF({x:760,y:1880,s:1.05,flip:true,smile:.5,sweat:1,arms:[20,70],elbows:[10,10]})+KR({x:320,y:1880,s:1.05,smile:1,arms:[20,70],elbows:[10,10]});
   s+=stamp(540,1500,'ACEPTA',lt>.6?(lt-.6)/.25:0,'#2aa84a',120,-8);return s}},
 {at:TW('Horas',1),tr:'flash',cam:[[0,1,540,1050],[3.6,1.1,540,1120]],draw:(lt)=>{let s=cell();const o=eo((lt-.3)/1);s+=`<circle cx="540" cy="1250" r="${200+o*500}" fill="#fff6c8" opacity="${o*.5}" filter="url(#glow2)"/>`;
   for(let i=0;i<3;i++)s+=AG(i,{x:250+i*290+eo((lt-1.2)/2)*(i-1)*60,y:1820+eo((lt-1.2)/2)*60,s:.82+eo((lt-1.2)/2)*.1,sad:0,smile:1,shock:lt<1.2?0:0});
   s+=`<g transform="translate(${-o*1100},0)">${bars()}</g>`;s+=sticker(540,860,'¡LIBRES!',150,'#3ad66b',OUT,-5,(lt-1.4)/.3);return s}},
 {at:TW('No',1),tr:'zoom',cam:[[0,1.45,540,1100],[1.4,1.35,540,1100]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1000,'#fff',.2,18,T*.5);s+=KR({x:540,y:1900,s:1.25,smile:1,eyes:lt>.5&&lt<.9?'squint':'open'});
   s+=sticker(540,1480,'NO ERA LA PRIMERA VEZ',72,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('Años'),tr:'iris',cam:[[0,1.05,540,1100],[4,1.18,520,1150]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,300,500)+floor(1500)+desk(1580);
   s+=OFF({x:800,y:1700,s:.85,flip:true,noLegs:true,talk:lt<2.5,angry:1});s+=KR({x:300,y:1720,s:.9,noLegs:true,hat:null,sad:lt<2,grit:lt>2.6&&lt<4,tremble:lt>2.6?.6:0});
   if(lt>3)s+=`<path d="M300 ${1250+((T*.8)%1)*40} q8 14 0 20 q-8 -6 0 -20Z" fill="#d23a3a" ${sw(3)}/>`;
   s+=sticker(540,800,'HUNGRÍA · 1941',100,'#fff',OUT,-3,(lt-.4)/.3);return s}},
 {at:TW('para',2),tr:'flash',cam:[[0,1,540,1050],[2,1.1,540,1100]],draw:(lt)=>{let s=sky('g_hosp')+floor(1500);s+=KR({x:330,y:1840,s:.95,hat:null,tremble:.8,sad:1,talk:Math.sin(T*9)>.3,arms:[40,40],elbows:[110,110]});
   s+=person({x:790+eo(lt/1.2)*80,y:1840,s:.95,flip:true,skin:'#f0c09a',hair:'#ddd',hs:'bald',coat:'#fff',cs:'labcoat',glasses:1,shock:.9,sweat:1,arms:[140,140],elbows:[30,30]});
   for(let i=0;i<3;i++)s+=`<text x="${420+i*40}" y="${1150-i*40-((T*60)%60)}" font-family="Anton" font-size="60" fill="#fff" stroke="${OUT}" stroke-width="5">¡COF!</text>`;
   s+=sticker(540,800,'¿TUBERCULOSIS?',100,RED,'#fff',-3,(lt-.4)/.3);return s}},
 {at:TW('soltaron'),tr:'slide',cam:[[0,1,540,1050],[2,1.08,540,1080]],draw:(lt)=>{let s=townDigne().replace('g_day','g_dawn');s+=KR({x:300+eo(lt/2)*300,y:1840,s:.95,walk:T*8,smile:1});
   s+=OFF({x:950,y:1840,s:.85,flip:true,shock:.5,sweat:1,arms:[100,100],elbows:[60,60]});s+=sticker(540,820,'¡LA SOLTARON!',110,'#3ad66b',OUT,-4,(lt-.2)/.3);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(330,1160,.95,lt/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'messy',coat:'#9b6bff',cs:'sweater',talk:true,smile:.8,arms:[130,20],elbows:[40,10]});s+=sticker(800,820,'PICO DE ORO',72,YEL,OUT,4,(lt-1.2)/.3);return s}},
 {at:TW('Tú',1),tr:'flash',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=sky('g_night')+`<circle cx="540" cy="1250" r="520" fill="url(#g_spot)"/>`+floor(1600);s+=KR({x:540,y:1840,s:1,smile:.8});s+=yesno(540,860,(lt-.7)/.3);return s}},
];
