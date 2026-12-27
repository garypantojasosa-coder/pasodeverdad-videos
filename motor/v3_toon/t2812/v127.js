// PV127 · Pato o conejo (figura ambigua). Primera versión conocida: Fliegende Blätter (revista humorística alemana), 23-10-1892; la popularizó Joseph Jastrow.
// Brugger y Brugger 1993 («The Easter Bunny in October: Is it disguised as a duck?», Perceptual and Motor Skills 76): en Suiza, en Semana Santa se ve más el conejo; en octubre, el pato.
// Wiseman, Watt, Gilhooly y Georgiou 2011 (British Journal of Psychology 102:615-622): quienes alternan con facilidad entre las dos lecturas puntúan más en creatividad.
// Wiseman 2025 (PeerJ, 300 personas): lo que ves primero apenas dice nada de tu personalidad (por eso no lo afirmamos).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['pato…','conejo?','Decídelo','ya.','mismo','dibujo:','alemana','1892.','primero','fecha:','Suiza,','Semana','Santa,','conejo…','octubre,','pato.','sí','ti:','rápido','otro…','2011,','facilidad','creativos.','Mándaselo','grupo','familia…','¿pato','conejo?'];
const HOOK={end:A(7)-.05,y:90,lines:[['¿PATO',WHITE,150],['O CONEJO?',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(8),.3,10],[A(72),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
// figura pato-conejo: mode 0 neutro, 1 pato, 2 conejo
function dr(x,y,s,mode=0){const ear=mode===1?'#ff9a2a':mode===2?'#c9b8a6':'#f6efe0',head=mode===1?'#f2f2e8':mode===2?'#d9cbbb':'#f6efe0';
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-60 120 Q-40 260 -90 330 L120 330 Q80 250 90 120Z" fill="${head}" ${sw(10)}/>`;
  g+=`<path d="M-105 -95 C-230 -175 -380 -170 -450 -120 C-390 -40 -250 -30 -128 -15Z" fill="${ear}" ${sw(10)}/>`;
  g+=`<path d="M-130 5 C-250 0 -370 10 -430 30 C-380 90 -240 85 -105 55Z" fill="${ear}" ${sw(10)}/>`;
  if(mode===2)g+=`<path d="M-140 -60 C-240 -120 -350 -130 -410 -125" stroke="#f4a6c0" stroke-width="18" fill="none" stroke-linecap="round"/>`;
  g+=`<circle cx="0" cy="0" r="150" fill="${head}" ${sw(10)}/>`;
  g+=`<path d="M-118 -38 C-128 -15 -128 15 -112 40" fill="${ear}" stroke="none"/>`;
  g+=`<circle cx="40" cy="-35" r="22" fill="${OUT}"/><circle cx="47" cy="-42" r="7" fill="#fff"/>`;
  g+=`<path d="M150 30 L118 46 L148 64" fill="none" ${sw(8)}/>`;
  return g+'</g>'}
function eggs(x,y){return [0,1,2].map(i=>`<ellipse cx="${x-70+i*70}" cy="${y}" rx="30" ry="40" fill="${['#ff7aa8','#7ad0ff','#ffd23f'][i]}" ${sw(6)}/>`).join('')}
function leaves(x,y){return [0,1,2].map(i=>`<path d="M${x-80+i*80} ${y} q30 -50 60 0 q-30 40 -60 0Z" fill="${['#e8742a','#c94a3a','#e8b02a'][i]}" ${sw(6)}/>`).join('')}
function swiss(x,y,w){return `<g transform="translate(${x},${y})"><rect x="${-w/2}" y="${-w/2}" width="${w}" height="${w}" fill="#d52b1e" ${sw(7)}/><rect x="${-w*.1}" y="${-w*.32}" width="${w*.2}" height="${w*.64}" fill="#fff"/><rect x="${-w*.32}" y="${-w*.1}" width="${w*.64}" height="${w*.2}" fill="#fff"/></g>`}
function bulb(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})">${on?rays(0,-40,'#fff6a0',.5,14,T):''}<circle cx="0" cy="-40" r="90" fill="${on?'#ffe14a':'#ddd'}" ${sw(9)}/><rect x="-40" y="45" width="80" height="60" rx="10" fill="#9aa4b0" ${sw(8)}/></g>`}
const FAM=[{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#e9b48c',hair:'#e8e8e8',hs:'short',coat:'#2a8a4a',cs:'sweater'}];
const HOOKSC=(lt)=>bg('#f3e2c4')+`<rect x="-900" y="1700" width="2900" height="900" fill="#e4cfa8"/>`+dr(660,1150,1.2+.02*Math.sin(T*2),0);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(7)-.2,1.05,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(7)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(9)-A(7),1.06,540,1150]],draw:(lt)=>bg('#f3e2c4')+dr(640,1000,1.0,0)+choice(540,1330,'PATO','CONEJO',cl(lt/.25),90)},
 // Es el mismo dibujo:
 {at:A(9)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(13)-A(9),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=dr(350,1050,.72,1)+dr(820,1050,.72,2);
   s+=tag(300,1360,'PATO',80,'#ff9a2a',-4,(lt-.1)/.3)+tag(800,1360,'CONEJO',80,'#c9b8a6',4,(lt-.3)/.3);
   return s+UST(540,1600,'¡EL MISMO!',cl((lt-(A(11)-A(9)))/.3),RED,110,-6)}},
 // salió en una revista alemana en 1892.
 {at:A(13)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(20)-A(13),1.06,540,1150]],draw:(lt)=>{let s=bg('#7a5a3a');
   s+=`<g transform="rotate(-3 540 1180)"><rect x="160" y="760" width="760" height="900" fill="#f6efe0" ${sw(10)}/>${txt(540,860,'FLIEGENDE BLÄTTER',64,OUT,'Anton',0)}<path d="M200 890 H880" ${sw(6)}/></g>`;
   s+=dr(580,1240,.75,0);
   return s+counterBox(540,1820,'1892','',cl((lt-(A(19)-A(13)))/.3),YEL)}},
 // Y lo que ves primero depende de la fecha:
 {at:A(20)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(29)-A(20),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=dr(560,1100,.8,0);
   const m=['ENERO','ABRIL','JULIO','OCTUBRE'][Math.floor(T*3)%4];
   return s+calPage(540,1600,.8,m,'?',RED,(lt-(A(28)-A(20)))/.3)}},
 // en Suiza, en Semana Santa, casi todos veían el conejo… y en octubre, el pato.
 {at:A(29)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(44)-A(29),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140');
   s+=swiss(540,780,120);
   const p1=cl((lt-(A(31)-A(29)))/.3),p2=cl((lt-(A(39)-A(29)))/.3);
   s+=p1>0?`<g transform="translate(290,0)">${calPage(0,1020,.6,'S. SANTA','ABR',RED,p1)}${dr(40,1540,.5,2)}${eggs(0,1780)}</g>`:'';
   s+=p2>0?`<g transform="translate(790,0)">${calPage(0,1020,.6,'OTOÑO','OCT',RED,p2)}${dr(40,1540,.5,1)}${leaves(0,1780)}</g>`:'';
   return s+tag(290,1170,'CONEJO',60,'#c9b8a6',-4,(lt-(A(38)-A(29)))/.3)+tag(790,1170,'PATO',64,'#ff9a2a',4,(lt-(A(43)-A(29)))/.3)}},
 // Pero hay algo que sí dice cosas de ti: si saltas rápido de uno a otro…
 {at:A(44)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(60)-A(44),1.06,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.12,16,T*.3);
   const fl=lt>A(53)-A(44)?(Math.floor(T*2.5)%2?1:2):0;
   s+=dr(600,1150,1.05,fl);
   s+=fl?tag(540,1640,fl===1?'PATO':'CONEJO',100,fl===1?'#ff9a2a':'#c9b8a6',fl===1?-5:5,1):tag(540,1640,'DICE ALGO DE TI',84,YEL,-3,(lt-(A(48)-A(44)))/.3);
   return s}},
 // En un estudio de 2011, los que cambiaban con facilidad eran más creativos.
 {at:A(60)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(73)-A(60),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c')+stars(40,700,6);
   const on=lt>A(70)-A(60);
   s+=person(Object.assign({},FAM[1],{x:540,y:1980,s:.85,smile:1}))+bulb(540,920,1.1,on);
   s+=sticker(220,800,'2011',80,WHITE,OUT,-6,(lt-(A(64)-A(60)))/.3);
   return s+UST(540,1080,'+ CREATIVOS',cl((lt-(A(71)-A(60)))/.3),'#2a9a4a',100,-6)}},
 // Mándaselo al grupo de la familia… y que cada uno diga qué ve
 {at:A(73)-.08,tr:'iris',cam:[[0,1,540,1200],[A(86)-A(73),1.04,540,1200]],draw:(lt)=>{let s=bg('#2a2140')+snow(40,90,3);
   FAM.forEach((o,i)=>{const x=200+i*340;s+=person(Object.assign({},o,{x,y:1880,s:.62,talk:lt>A(80)-A(73),smile:1}));
     s+=bubble(x,1300,i%2?'¡CONEJO!':'¡PATO!',cl((lt-(A(81)-A(73))-i*.25)/.3),50,'left')});
   return s+phone(540,880,.6,lt/.35,'ENVIAR')}},
 // ¿pato o conejo? → bucle
 {at:A(86)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
function calPage(x,y,s,top,big,col=RED,p=1){if(p<=0)return '';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k}) rotate(4)"><rect x="-160" y="-190" width="320" height="380" rx="20" fill="#fff" ${sw(10)}/><rect x="-160" y="-190" width="320" height="110" rx="20" fill="${col}" ${sw(10)}/>${txt(0,-112,top,64,'#fff','Anton',0)}${txt(0,90,big,150,OUT,'Anton',0)}</g>`}
