// PV115 · El suelo y la alfombra están a la misma temperatura.
// Objetos que llevan horas en la misma habitación están en equilibrio térmico; la baldosa (buena conductora) se lleva el calor de la piel mucho más deprisa
// que la alfombra (fibras con aire atrapado, mal conductor). La piel detecta el flujo de calor, no la temperatura. Igual con una cuchara de metal y una de madera.
// Fuentes: OpenStax College Physics, 14.5 «Conduction» (suelo de baldosa frente a alfombra); Christopher S. Baird, West Texas A&M University («When I step out of the shower, what makes the tile floor so much colder than the bathroom mat?»).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['suelo…','alfombra.','fría?','Ninguna.','misma','temperatura.','frío:','rápido','calor','piel.','baldosa','deprisa.','aire','atrapado','nada.','metal','madera','grados…','pierde.','descalzo','suelo.'];
const HOOK={end:A(7)-.05,y:110,lines:[['TOCA EL SUELO',WHITE,128],['Y LA ALFOMBRA',YEL,128]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(11),.3,10],[A(44),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0',COLD='#6cc8ff',HOT='#ff7a52';
function tiles(x0,x1){let s=`<rect x="${x0}" y="-200" width="${x1-x0}" height="2320" fill="#e9eef4"/>`;
  for(let y=-200;y<2120;y+=260)for(let x=x0;x<x1;x+=260)s+=`<rect x="${x+6}" y="${y+6}" width="248" height="248" fill="#f6f9fc" stroke="#b9c4d2" stroke-width="10"/><path d="M${x+40} ${y+60} l60 -20" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
  return s}
function carpet(x0,x1){let s=`<rect x="${x0}" y="-200" width="${x1-x0}" height="2320" fill="#c84a5a"/>`;
  for(let i=0;i<260;i++){const x=x0+((i*137)%(x1-x0)),y=-200+((i*211)%2320);s+=`<path d="M${x} ${y} l${(i%5)-2} -26" stroke="${i%2?'#a83a4a':'#e06070'}" stroke-width="8" stroke-linecap="round"/>`}
  return s}
function floorSplit(){return tiles(-200,540)+carpet(540,1280)+`<path d="M540 -200 V2120" ${sw(12)}/>`}
// mano vista desde arriba que entra por arriba y se apoya plana
function handTop(x,y,s,o={}){const sk=o.cold?'#b9d8f0':SK;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-900" width="180" height="720" fill="${o.sleeve||'#3a7bd5'}" ${sw(10)}/><rect x="-120" y="-220" width="240" height="250" rx="90" fill="${sk}" ${sw(10)}/>`+
  [[-112,-30,-18],[-58,-10,-6],[0,-4,0],[58,-10,6]].map(([fx,fy,r])=>`<rect x="${fx-24}" y="${fy}" width="50" height="${fx===0?200:fx===58?180:fx===-58?190:150}" rx="25" fill="${sk}" ${sw(8)} transform="rotate(${r} ${fx} ${fy})"/>`).join('')+
  `<rect x="96" y="-180" width="54" height="150" rx="27" fill="${sk}" ${sw(8)} transform="rotate(-40 120 -150)"/></g>`}
// flujo de calor que sale de la mano (puntos rojos que se alejan)
function flow(x,y,n,speed,spread=200){let s='';for(let i=0;i<n;i++){const k=(T*speed+i/n)%1;const a=(i*2.39)%6.28;s+=`<circle cx="${x+Math.cos(a)*(60+k*spread)}" cy="${y+Math.sin(a)*(40+k*spread*.7)}" r="${16*(1-k)+4}" fill="${HOT}" opacity="${1-k}"/>`}return s}
function thermoPair(xl,xr,y,fl,fr,lab){return thermo(xl,y,.8,fl,'','#ffb347')+thermo(xr,y,.8,fr,'','#ffb347')+(lab?txt(xl,y+300,lab,80,'#fff','Anton',14)+txt(xr,y+300,lab,80,'#fff','Anton',14):'')}
function spoon(x,y,s,metal,rot=0){const c=metal?'#c8ccd6':'#c9894a';return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><ellipse cx="0" cy="-260" rx="90" ry="130" fill="${c}" ${sw(10)}/><ellipse cx="-20" cy="-290" rx="30" ry="60" fill="#fff" opacity="${metal?.6:.15}"/><rect x="-24" y="-140" width="48" height="420" rx="24" fill="${c}" ${sw(9)}/></g>`}
function drawer(){return `<rect x="-200" y="-200" width="1480" height="2320" fill="#6a4a30"/><rect x="60" y="760" width="960" height="980" rx="30" fill="#e8d4b0" ${sw(12)}/><rect x="100" y="800" width="880" height="900" rx="20" fill="#d4bc92" ${sw(8)}/>`}
const KID=o=>person(Object.assign({skin:'#f1c4a0',hair:'#6a3a1a',hs:'messy',coat:'#3aa0ff',cs:'sweater',pants:'#3aa0ff',shoes:'#f1c4a0'},o));
const HOOKSC=(lt)=>{const onTile=Math.floor((T+.2)/1.4)%2===0;let s=floorSplit();
  s+=handTop(onTile?290:790,1250,1.0,{cold:onTile});
  s+=onTile?txt(290,1560,'¡BRRR!',110,COLD,'Anton',14)+flow(290,1300,10,1.6,240):txt(790,1560,'¡CALENTITO!',90,HOT,'Anton',14);
  return s+exclaim(880,820,(lt-.5)/.3,'?')};

const SCENES=[
 {at:0,cam:[[0,1.1,540,1200],[A(7)-.2,1.0,540,1220]],draw:(lt)=>HOOKSC(lt)},
 {at:A(7)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(11)-A(7),1.05,540,1150]],draw:(lt)=>floorSplit()+choice(540,1150,'EL SUELO','LA ALFOMBRA',cl(lt/.4))},
 {at:A(11)-.08,tr:'flash',cam:[[0,1.1,540,1200],[A(12)-A(11),1.15,540,1200]],draw:(lt)=>floorSplit()+thermoPair(290,790,1200,.5,.5,'')+UST(540,1620,'¡NINGUNA!',cl(lt/.25),RED,150,-8)},
 {at:A(12)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(24)-A(12),1.06,540,1200]],draw:(lt)=>{let s=floorSplit()+clockFace(540,820,110,(T*20)%12,(T*240)%60);
   s+=thermoPair(290,790,1250,.5,.5,'20 °C');
   return s+sticker(540,1720,'MISMA TEMPERATURA',96,YEL,OUT,-3,(lt-(A(19)-A(12)))/.3)}},
 {at:A(24)-.1,tr:'iris',cam:[[0,1.0,540,1150],[A(42)-A(24),1.08,540,1150]],draw:(lt)=>{const late=lt>A(31)-A(24)-.1;let s=sky('g_lab')+lampCone(540,120,640,.2);
   s+=handTop(540,1180,1.25,{});
   if(!late)s+=txt(540,1500,'FRÍO ?',140,'#9aa6bd','Anton',14)+`<path d="M330 1430 L750 1570 M750 1430 L330 1570" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`;
   else s+=flow(540,1230,16,1.2,420);
   return s+sticker(540,1720,late?'CALOR QUE SE VA':'NO ES EL FRÍO',100,YEL,OUT,3,late?1:(lt-.2)/.3)}},
 {at:A(42)-.1,tr:'flash',cam:[[0,1.1,440,1250],[A(50)-A(42),1.15,440,1250]],draw:(lt)=>{let s=tiles(-200,1280)+handTop(300,1200,1.1,{cold:lt>.6})+flow(300,1260,22,2.6,520);
   return s+sticker(440,1680,'LA BALDOSA ROBA CALOR',80,COLD,OUT,-3,(lt-(A(44)-A(42)))/.3)}},
 {at:A(50)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(60)-A(50),1.08,540,1200]],draw:(lt)=>{let s=carpet(-200,1280);
   for(let i=0;i<18;i++){const x=80+(i*173)%920,y=900+((i*311)%800)-((T*30+i*20)%60);s+=`<circle cx="${x}" cy="${y}" r="${22+(i%3)*8}" fill="#fff" opacity=".55" ${sw(4)}/>`}
   s+=handTop(540,1150,1.1,{})+flow(540,1210,4,.5,120);
   return s+sticker(540,1680,'AIRE ATRAPADO',110,YEL,OUT,3,(lt-(A(53)-A(50)))/.3)+UST(540,800,'CASI NADA',cl((lt-(A(58)-A(50)))/.3),'#3ad66b',100,-6)}},
 {at:A(60)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(76)-A(60),1.06,540,1220]],draw:(lt)=>{let s=drawer()+spoon(360,1350,1.0,true,-8)+spoon(720,1350,1.0,false,8);
   const p1=cl((lt-(A(65)-A(60)))/.3),p2=cl((lt-(A(72)-A(60)))/.3);
   s+=UST(360,920,'¡FRÍA!',p1,COLD,110,-8)+UST(720,920,'NORMAL',p2,'#c9894a',100,8);
   return s+sticker(540,1700,'EL MISMO CAJÓN',100,YEL,OUT,-3,(lt-(A(73)-A(60)))/.3)}},
 {at:A(76)-.1,tr:'iris',cam:[[0,1.0,540,1150],[A(85)-A(76),1.08,540,1150]],draw:(lt)=>{const late=lt>A(81)-A(76)-.1;let s=sky('g_spot')+rays(540,1100,YEL,.15,16,T*.2)+handTop(540,1120,1.2,{});
   if(!late)s+=txt(540,1640,'°C',170,'#9aa6bd','Anton',14)+`<path d="M380 1540 L700 1720 M700 1540 L380 1720" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`;
   else s+=flow(540,1180,14,1.4,380)+txt(540,1520,'LO QUE PIERDE',110,HOT,'Anton',16);
   return s}},
 {at:A(85)-.1,tr:'slide',cam:[[0,1,540,1150],[A(92)-A(85),1.05,540,1150]],draw:(lt)=>{let s=tiles(-200,1280)+phone(300,1150,.9,lt/.35,'ENVIAR')+KID({x:780,y:1800,s:.75,smile:.6,look:-.3,arms:[150,12],elbows:[-70,5]});
   return s+sticker(540,780,'A QUIEN VA DESCALZO',96,YEL,OUT,3,(lt-.3)/.3)+txt(780,1700,'❄',80,COLD,'Archivo Black',8)}},
 {at:A(92)-.08,tr:'zoom',cam:[[0,1.0,540,1220],[3,1.1,540,1200]],draw:(lt)=>HOOKSC(lt+.6)},
];
