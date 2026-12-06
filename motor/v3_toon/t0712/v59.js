// PV59 · José Salvador Alvarenga: 438 días a la deriva en el Pacífico (México 2012 → Islas Marshall 2014)
const CHIP='SUPERVIVENCIA · SOBREVIVIÓ A LO IMPOSIBLE';
const KEY=['días','océano','sobrevivió','México','José','Alvarenga','Ezequiel','lancha','solo','tormenta','motor','radio','corriente','velas','remos','nada','crudo','tortugas','pájaros','manos','lluvia','orina','meses','muere','barcos','ninguno','luna','lunas','palmeras','Islas','Marshall','kilómetros','orilla','puerta','Mándaselo','creer','detector','pasó','semana','mes'];
const HOOK={end:TW('México')-.05,y:190,lines:[['438 DÍAS',YEL,200],['PERDIDO EN EL OCÉANO',WHITE,92]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('tormenta'),.4,14],[TW('rompe'),.3,10]];
const ALV=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1414',hs:'messy',coat:'#d8d0b8',cs:'sweater',pants:'#3a4a6a',beard:o&&o.nobeard?null:'#1a1414',shoes:'#2a2a2a',nose:'#b87a4a'},o));
const EZ=o=>person(Object.assign({skin:'#d9a070',hair:'#2a1a14',hs:'short',hat:'cap',hatc:'#2a6ab0',coat:'#e2393b',cs:'sweater',pants:'#3a3a4a',nose:'#c08a5a'},o));
function skiff(x,y,s,rot=0,inner=''){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${inner}<path d="M-380 -60 L360 -60 Q420 -60 440 -120 L420 10 Q380 90 300 90 L-360 90 Q-390 60 -380 -60Z" fill="#f4f6f8" ${sw(10)}/><path d="M-370 -20 H410" stroke="#2a8ab0" stroke-width="16"/><path d="M-390 -80 L-430 -80 L-440 60 L-400 60Z" fill="#3a3a3a" ${sw(7)}/><rect x="-480" y="-130" width="70" height="80" rx="12" fill="#555" ${sw(7)}/></g>`}
function ocean(skyId='g_day',sunY=500){let s=sky(skyId)+(skyId==='g_day'?sun(820,sunY,90,'#fff6d8'):'')+clouds(300,'#fff',.5,4,10,5);
  s+=waves(1200,18,.012,1.4,'#2a7ac0')+waves(1350,24,.01,-1.8,'#1f64a8',1,1);return s}
function oceanFront(){return waves(1700,26,.013,2.2,'#18508a',1,2)+waves(1850,20,.016,-2.6,'#123e70',1,3)}
function moonPhase(x,y,r,k){const lit=Math.abs(1-2*k);return `<g transform="translate(${x},${y})"><circle r="${r}" fill="#2a2a4a" ${sw(5)}/><ellipse cx="${k<.5?r*(1-lit)*0:0}" r="${r}" rx="${r*lit}" ry="${r}" fill="#fff3c4"/><path d="M0 ${-r} A${r} ${r} 0 0 ${k<.5?1:0} 0 ${r}" fill="#fff3c4"/></g>`}
function palmIsland(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-500 0 Q0 -160 500 0Z" fill="#f2d48a" ${sw(9)}/>`;
  for(let i=0;i<3;i++){const px=-200+i*200,h=320+i*40;g+=`<path d="M${px} -60 Q${px+30} ${-h/2} ${px+10} ${-h}" fill="none" stroke="${OUT}" stroke-width="34"/><path d="M${px} -60 Q${px+30} ${-h/2} ${px+10} ${-h}" fill="none" stroke="#8a5a34" stroke-width="20"/>`;
    for(let k=0;k<5;k++){const a=k*72+Math.sin(T*2+i)*6;g+=`<g transform="translate(${px+10},${-h}) rotate(${a})"><path d="M0 0 Q80 -40 170 20 Q80 0 0 0Z" fill="#3a9a4a" ${sw(6)}/></g>`}}
  return g+'</g>'}

const SCENES=[
 {at:0,cam:[[0,1.3,540,1420],[2.2,1.2,540,1400],[4.1,1.28,540,1430]],draw:(lt)=>{let s=sky('g_day')+sun(540,900,140,'#fff6d8')+rays(540,900,'#fff6c8',.12,16,T*.1);
   s+=`<rect x="-200" y="1150" width="1500" height="1200" fill="#1f64a8"/>`+waves(1150,14,.008,1,'#2a7ac0');for(let i=0;i<12;i++)s+=`<path d="M${rnd(i)*1080} ${1250+rnd(i+3)*700} q30 -14 60 0" stroke="#bfe6ff" stroke-width="6" fill="none" opacity=".6"/>`;
   s+=skiff(540,1600+Math.sin(T*2)*14,1.0,Math.sin(T*1.4)*4,ALV({x:-60,y:-20,s:.7,shock:.6,sweat:1,arms:[160,30],elbows:[20,20],tremble:.2,noBlink:true}));
   s+=oceanFront();return s}},
 {at:TW('México')-.05,tr:'iris',cam:[[0,1.0,540,1100],[2.4,1.08,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1150,100)+waves(1250,10,.01,1,'#e07a6a')+`<path d="M-200 1450 Q540 1400 1300 1480 L1300 2200 L-200 2200Z" fill="#f2d48a" ${sw(8)}/>`;
   s+=palmIsland(180,1460,.7).replace(/<path d="M-500 0 Q0 -160 500 0Z"[^>]*>/,'')+skiff(700,1560,.55,-4);
   s+=sticker(540,820,'MÉXICO · NOV. 2012',96,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('José')-.1,tr:'slide',cam:[[0,1.15,540,1300],[2.8,1.0,540,1200],[5.5,1.05,540,1220]],draw:(lt)=>{let s=ocean('g_day',600);
   s+=skiff(540,1560+Math.sin(T*2)*10,1.0,Math.sin(T*1.4)*3,ALV({x:-150,y:-20,s:.6,nobeard:1,smile:1,arms:[20,120],elbows:[10,40]})+EZ({x:150,y:-20,s:.55,smile:1,arms:[100,20],elbows:[30,10]}))+oceanFront();
   s+=sticker(300,1180,'JOSÉ SALVADOR ALVARENGA',52,YEL,OUT,-3,(lt-.3)/.3,560)+(lt>3.3?sticker(780,1300,'EZEQUIEL',60,'#fff',OUT,3,(lt-3.4)/.3):'')+(lt>4.8?sticker(540,820,'LANCHA DE 7 METROS',84,'#fff',OUT,-2,(lt-4.9)/.3):'');return s}},
 {at:TW('Iba'),tr:'zoom',cam:[[0,1.0,540,1100],[1.6,1.05,540,1100]],draw:(lt)=>ocean('g_day',600)+calendarPages(540,1350,'1',RED)+sticker(540,820,'1 SOLO DÍA',110,'#3ad66b',OUT,-3,(lt-.2)/.3)+oceanFront()},
 {at:TW('tormenta')-.15,tr:'flash',cam:[[0,1.15,540,1300],[3.7,1.0,540,1200]],draw:(lt)=>{let s=sky('g_storm')+clouds(200,'#1a2232',.95,6,60,2)+rain(110,3);
   if((T*1.3)%1<.07)s+=`<rect x="-200" y="-200" width="1500" height="2400" fill="#fff" opacity=".5"/><path d="M700 100 L620 500 L700 520 L600 900" fill="none" stroke="#fff6c8" stroke-width="14"/>`;
   s+=waves(1250,60,.01,3,'#1d3a6e')+bigWave(880,1400,1.0,0)+skiff(460,1480+Math.sin(T*3)*50,.85,Math.sin(T*2)*18,ALV({x:-80,y:-20,s:.52,nobeard:1,shock:1,sweat:1,arms:[150,150],elbows:[30,30],noBlink:true})+EZ({x:160,y:-20,s:.48,shock:1,arms:[150,150],elbows:[20,20],noBlink:true}));
   if(lt>1.6)s+=`<g transform="translate(110,1400)">${burst(0,0,70,'#ffb347',8,T*5)}</g>`+smoke(110,1380,4,2,'#2a2a2a');
   s+=waves(1650,50,.012,-3,'#0f2550',1,2)+sticker(540,820,'TORMENTA DE 5 DÍAS',88,'#fff',OUT,-3,(lt-.3)/.3)+(lt>1.7?sticker(540,960,'¡SIN MOTOR NI RADIO!',70,RED,'#fff',3,(lt-1.8)/.3):'');return s}},
 {at:TW('corriente')-.15,tr:'iris',cam:[[0,1.0,540,1100],[2.2,1.15,540,1200]],draw:(lt)=>{let s=sky('g_day')+`<rect x="-200" y="-200" width="1500" height="2400" fill="url(#g_sea)"/>`;
   for(let i=0;i<9;i++){const y=700+i*150,ph=(T*.6+i*.2)%1;s+=`<path d="M${1200-ph*1500} ${y} q60 -30 120 0 t120 0" stroke="#7fc4ff" stroke-width="10" fill="none" opacity=".55"/>`}
   s+=`<path d="M900 1500 L1300 1700 L1300 2200 L700 2200Z" fill="#c9a26a" ${sw(8)}/>`;s+=skiff(700-eo(lt/2.2)*500,1300,.45,0)+arrow([800,1100],[200,1100],cl(lt/1.2),YEL,22);
   s+=sticker(540,1700,'MAR ADENTRO',100,YEL,OUT,-3,(lt-.4)/.3);return s}},
 {at:TW('Sin')-.1,tr:'zoom',cam:[[0,1.3,540,1250],[3,1.0,540,1150]],draw:(lt)=>{let s=ocean('g_day',500)+skiff(540,1450,1.0,Math.sin(T*1.4)*3,ALV({x:-80,y:-20,s:.6,sad:1,arms:[30,30],elbows:[60,60]})+EZ({x:160,y:-20,s:.55,sad:1}))+oceanFront();
   s+=sticker(260,1480,'SIN VELAS',72,'#fff',OUT,-6,(lt-.1)/.25,360)+sticker(800,1480,'SIN REMOS',72,'#fff',OUT,5,(lt-1.05)/.25,360)+sticker(540,1640,'SIN NADA',110,RED,'#fff',-3,(lt-2.1)/.25);return s}},
 {at:TW('Comen'),tr:'slide',cam:[[0,1.0,540,1150],[1.4,1.15,380,1300],[2.6,1.15,700,1300],[4.2,1.0,540,1200]],draw:(lt)=>{let s=ocean('g_day',500);
   const by=1100+Math.sin(T*3)*20;s+=`<g transform="translate(${400+Math.sin(T)*30},${by})"><path d="M-80 0 Q-40 -50 0 0 Q40 -50 80 0" fill="none" ${sw(10)}/><circle r="20" fill="#fff" ${sw(6)}/></g>`;
   s+=skiff(540,1500,1.0,Math.sin(T*1.4)*3,ALV({x:-100,y:-20,s:.62,shock:.3,beard:'#1a1414',arms:[150,140],elbows:[30,30]})+EZ({x:200,y:-20,s:.55,arms:[80,80],elbows:[60,60],handR:`<g transform="translate(0,140)"><ellipse rx="60" ry="26" fill="#7ab0d0" ${sw(6)}/><path d="M60 0 l40 -26 v52Z" fill="#7ab0d0" ${sw(6)}/></g>`}));
   s+=`<g transform="translate(860,1640) rotate(${Math.sin(T*2)*6})"><ellipse rx="110" ry="70" fill="#4a7a3a" ${sw(8)}/><path d="M-60 -30 l40 30 l40 -30 l40 30 M-60 20 l40 -20 l40 20 l40 -20" stroke="#2a4a2a" stroke-width="6" fill="none"/><circle cx="130" cy="-10" r="34" fill="#7aa45a" ${sw(7)}/></g>`+oceanFront();
   s+=sticker(540,1650,'PESCADO, TORTUGAS Y PÁJAROS',62,YEL,OUT,-3,(lt-.3)/.3);return s}},
 {at:TW('Beben'),tr:'flash',cam:[[0,1.0,540,1150],[3.8,1.12,540,1300]],draw:(lt)=>{const dry=lt>2.2;let s=dry?sky('g_dawn')+sun(540,700,160,'#fff0b8'):sky('g_storm')+rain(90,4);
   s+=waves(1250,16,.012,1.4,dry?'#e07a6a':'#2a4a7a')+skiff(540,1500,1.0,Math.sin(T*1.4)*3,ALV({x:-60,y:-20,s:.62,sad:dry,sweat:dry,arms:[60,60],elbows:[80,80],handR:`<g transform="translate(0,140)"><path d="M-50 -30 L50 -30 L40 60 L-40 60Z" fill="#e2393b" ${sw(6)}/></g>`}))+oceanFront();
   s+=sticker(540,1640,dry?'CUANDO NO LLUEVE…':'AGUA DE LLUVIA',dry?84:96,dry?RED:'#fff',dry?'#fff':OUT,-3,dry?(lt-2.3)/.3:(lt-.2)/.3);return s}},
 {at:TW('meses')-.7,tr:'iris',cam:[[0,1.0,540,1150],[2.8,1.1,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(140,1100,9)+moon(800,400,80)+waves(1250,12,.01,.8,'#141a40')+waves(1400,16,.012,-1,'#0e1430',1,1);
   s+=skiff(540,1520,.95,Math.sin(T)*2,lying(-60,-70,.4,{skin:'#d9a070',hair:'#2a1a14',eyes:'closed',sad:1,x:4},'#e2393b')+ALV({x:220,y:-20,s:.55,sad:1,tear:1,arms:[40,40],elbows:[60,60]}));
   s+=sticker(540,820,'4 MESES',110,YEL,OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('Alvarenga',1)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[1.5,1.15,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(160,1300,4)+moon(300,400,60)+waves(1300,10,.01,.8,'#141a40');
   s+=skiff(540,1520,.95,0,ALV({x:0,y:-20,s:.62,sad:1,arms:[30,30],elbows:[90,90]}))+sticker(540,1620,'SOLO',150,'#fff',OUT,-3,(lt-.2)/.3);return s}},
 {at:TW('pasar')-.2,tr:'slide',cam:[[0,1.0,540,1150],[2.8,1.08,500,1200]],draw:(lt)=>{let s=ocean('g_day',500);
   const sx=1300-lt*220;s+=`<g transform="translate(${sx},1180) scale(.8)"><path d="M-500 -40 L460 -40 L420 90 L-470 90Z" fill="#2a3a5a" ${sw(9)}/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${-460+i*110}" y="-130" width="100" height="90" fill="${['#e2393b','#3aa0ff','#ffd23f','#3ad66b'][i%4]}" ${sw(6)}/>`).join('')}<rect x="320" y="-260" width="120" height="220" fill="#f4f6f8" ${sw(7)}/></g>`;
   s+=skiff(400,1560,.95,Math.sin(T*1.4)*3,ALV({x:0,y:-20,s:.62,shock:.6,arms:[170,30],elbows:[0,20],handR:'',handL:`<g transform="translate(0,140) rotate(${Math.sin(T*10)*20})"><path d="M0 0 L60 -120 L120 -60Z" fill="#fff" ${sw(6)}/></g>`}))+oceanFront();
   s+=bubble(560,980,'¡AQUÍ! ¡AQUÍ!',(lt-.3)/.3,56,'left')+(lt>1.9?stamp(700,1350,'NADIE LE VE',(lt-2)/.3,RED,80,-8):'');return s}},
 {at:TW('Cuenta'),tr:'iris',cam:[[0,1.0,540,1150],[3,1.06,540,1150]],draw:(lt)=>{let s=sky('g_night')+stars(140,1900,6);
   const n=Math.min(15,Math.floor(eo((lt-.3)/2.4)*15));for(let i=0;i<n;i++){const r=Math.floor(i/5),c=i%5;s+=moonPhase(170+c*185,900+r*190,64,(i*.27)%1)}
   s+=counterBox(540,1650,n,'LUNAS',(lt-.2)/.3);return s}},
 {at:TW('Hasta')-.1,tr:'flash',cam:[[0,1.0,540,1100],[2.4,1.12,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(820,1050,100)+rays(820,1050,'#fff',.15,16,T*.2)+waves(1250,12,.01,1,'#e07a6a');
   s+=palmIsland(700,1300,.85)+skiff(300,1560,.8,Math.sin(T*1.4)*3,ALV({x:0,y:-20,s:.62,shock:1,arms:[160,165],elbows:[20,20],noBlink:true}))+waves(1700,20,.013,2,'#7a5aa0',1,2);
   s+=sticker(540,820,'¡PALMERAS!',140,'#3ad66b',OUT,-4,(lt-.4)/.3);return s}},
 {at:TW('Islas')-.15,tr:'zoom',cam:[[0,1.0,540,1100],[2.8,1.05,540,1100]],draw:(lt)=>{let s=sky('g_day')+`<rect x="-200" y="-200" width="1500" height="2400" fill="url(#g_sea)" opacity=".9"/>`;
   s+=`<path d="M840 1300 L1300 1200 L1300 1700 L900 1700Z" fill="#9ac46a" ${sw(8)}/>`+txt(1000,1780,'MÉXICO',50,'#fff','Anton',12);
   for(let i=0;i<5;i++)s+=`<circle cx="${160+rnd(i)*80}" cy="${1000+rnd(i+3)*80}" r="12" fill="#f2d48a" ${sw(4)}/>`;s+=txt(200,1180,'ISLAS MARSHALL',48,YEL,'Anton',12);
   s+=arrow([900,1450],[220,1050],cl(lt/1.6),RED,20)+counterBox(540,1600,'10.000 KM','',(lt-1.2)/.3);return s}},
 {at:TW('Nada',1)-.1,tr:'slide',cam:[[0,1.0,540,1150],[1.4,1.05,540,1150],[2.6,1.15,700,1250]],draw:(lt)=>{let s=sky('g_day')+sun(200,500,80)+`<path d="M-200 1380 H1300 V2200 H-200Z" fill="#f2d48a" ${sw(8)}/>`+waves(1600,14,.012,1.5,'#2a9ad0');
   s+=palmIsland(260,1400,.6).replace(/<path d="M-500 0 Q0 -160 500 0Z"[^>]*>/,'');
   s+=`<rect x="640" y="1000" width="380" height="400" fill="#d9b08a" ${sw(9)}/><path d="M600 1010 L830 840 L1060 1010Z" fill="#a0603a" ${sw(9)}/><rect x="780" y="1180" width="110" height="220" fill="#6a4a2a" ${sw(7)}/>`;
   const k=eo(lt/1.4);s+=ALV({x:150+k*500,y:1880,s:.8,walk:T*6,sad:lt<1.4,shock:lt>1.6?.4:0,arms:[20,lt>1.5?110:30],elbows:[10,20]})+(lt>1.7?exclaim(850,1100,(lt-1.7)/.3,'TOC'):'');
   if(lt>2.2)s+=person({x:960,y:1880,s:.7,flip:true,skin:'#b07a50',hair:'#1a1414',hs:'bun',fem:1,coat:'#ff9a5a',cs:'dress',shock:1,noBlink:true});return s}},
 {at:TW('Mándaselo'),tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#6a3a22',hs:'short',coat:'#3ad66b',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   s+=sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3);return s}},
 {at:TW('prueba')-.4,tr:'flash',cam:[[0,1.0,540,1150],[2.8,1.12,540,1250]],draw:(lt)=>{let s=sky('g_hosp')+floor(1550,'g_floor');
   let d='M-260 0';for(let i=0;i<=52;i++){const x=-260+i*10;d+=` L${x} ${Math.sin(i*.9+T*6)*(20+10*Math.sin(i))}`}
   s+=`<g transform="translate(540,1050)"><rect x="-300" y="-160" width="600" height="320" rx="24" fill="#f4f0e0" ${sw(10)}/><path d="${d}" fill="none" stroke="#2a6ab0" stroke-width="7"/><path d="${d}" transform="translate(0,70) scale(1,-1)" fill="none" stroke="${RED}" stroke-width="6"/></g>`;
   s+=ALV({x:540,y:1900,s:.9,arms:[30,30],elbows:[40,40]})+stamp(540,1500,'PRUEBA SUPERADA',(lt-1.4)/.3,'#3ad66b',80,-8);return s}},
 {at:TW('cuánto')-.4,tr:'iris',cam:[[0,1,540,1000],[3,1.06,540,1000]],draw:(lt)=>{let s=ocean('g_day',500)+skiff(540,1600,.8,Math.sin(T*1.4)*3,ALV({x:0,y:-20,s:.6,sad:1,arms:[30,30],elbows:[60,60]}))+oceanFront();s+=choice(540,760,'1 SEMANA','1 MES',(lt-.4)/.3,90);return s}},
];
