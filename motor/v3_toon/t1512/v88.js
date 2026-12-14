// PV88 · Reg Spiers (1964): atleta australiano de jabalina sin dinero en Londres, quería llegar al cumpleaños de su hija; su amigo John McSorley le fabricó una caja
// y se envió como carga aérea a pagar en destino. 63 horas (~3 días), retraso en Bombay al sol, en Perth salió de la caja sin ser visto y volvió a casa (Adelaida) haciendo autostop.
// Fuentes: BBC News (The man who posted himself to Australia, 2015), Atlas Obscura (The strangely successful history of people mailing themselves in boxes), Wikipedia (Human mail), Vice/Broadly
const CHIP='PASÓ DE VERDAD · HISTORIAS REALES';
const KEY=['Londres','Australia','caja','Reg','Spiers','dinero','cumpleaños','hija','amigo','madera','avión','pagar','destino','Tres','días','encogido','botella','pipí','Bombay','sol','Perth','nadie','autostop','Mándaselo','nunca','viajar'];
const HOOK={end:TW('Reg')-.05,y:110,lines:[['VIAJÓ DE LONDRES',WHITE,104],['A AUSTRALIA…',WHITE,112],['¡DENTRO DE UNA CAJA!',YEL,104]]};
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[TW('pagar'),.3,8],[TW('sale'),.3,8]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const REG=o=>person(Object.assign({skin:'#f0c8a0',hair:'#c88a3a',hs:'short',coat:'#2a6ac8',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const MATE=o=>person(Object.assign({skin:'#f3d0b0',hair:'#2a1d14',hs:'messy',coat:'#c8392b',cs:'sweater',pants:'#3a3a4a'},o));
const GIRL=o=>person(Object.assign({skin:'#f0c8a0',hair:'#c88a3a',hs:'long',fem:true,coat:'#ff7ab8',cs:'dress',pants:'#ff7ab8',shoes:'#c8392b'},o));
const GUARD=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3a4a6a',cs:'uniform',pants:'#2a2a36',shoes:'#111'},o));
const PAL=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
function crate(x,y,s,o={}){const lid=o.lid||0;let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  if(o.cut){g+=`<rect x="-300" y="-400" width="600" height="400" fill="#3a2414" ${sw(10)}/>`+o.cut}
  else{g+=`<rect x="-300" y="-400" width="600" height="400" fill="#c8945a" ${sw(10)}/>`;for(let i=1;i<4;i++)g+=`<path d="M-300 ${-400+i*100} H300" stroke="#8a5e34" stroke-width="8"/>`;
   g+=`<path d="M-300 -400 L300 0 M300 -400 L-300 0" stroke="#a87444" stroke-width="22" opacity=".8"/>`;
   if(o.eyes){g+=`<rect x="-70" y="-250" width="140" height="44" fill="#1a1010" ${sw(5)}/><circle cx="-30" cy="-228" r="14" fill="#fff"/><circle cx="30" cy="-228" r="14" fill="#fff"/><circle cx="${-30+Math.sin(T*2)*5}" cy="-228" r="6" fill="${OUT}"/><circle cx="${30+Math.sin(T*2)*5}" cy="-228" r="6" fill="${OUT}"/>`}
   g+=txt(0,-60,o.label||'FRÁGIL',64,RED,'Anton',0)}
  g+=`<rect x="-300" y="-400" width="600" height="400" fill="none" ${sw(10)}/>`;
  g+=`<g transform="translate(-300,-400) rotate(${-lid*80})"><rect x="0" y="-36" width="600" height="40" fill="#b8844a" ${sw(9)}/></g>`;
  return g+'</g>'}
function plane(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-300 0 Q-300 -50 -240 -50 L220 -50 Q320 -40 330 0 Q320 40 220 40 L-240 40 Q-300 40 -300 0Z" fill="#f4f4f4" ${sw(9)}/><path d="M-220 -50 L-280 -170 L-200 -170 L-130 -50Z" fill="${RED}" ${sw(8)}/><path d="M-20 10 L-140 150 L-60 150 L80 10Z" fill="#c8ccd4" ${sw(8)}/>`+[0,1,2,3,4,5].map(i=>`<circle cx="${-150+i*60}" cy="-10" r="14" fill="#7ac8ff" ${sw(5)}/>`).join('')+`<path d="M250 -30 Q300 -20 310 0 L250 0Z" fill="#2a3a5a" ${sw(5)}/></g>`}
function bigben(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-700" width="180" height="700" fill="#c8a868" ${sw(9)}/><rect x="-110" y="-860" width="220" height="180" fill="#d8b878" ${sw(9)}/><circle cy="-770" r="70" fill="#fffdf2" ${sw(7)}/><path d="M0 -770 V-820 M0 -770 L30 -760" ${sw(6)}/><path d="M-110 -860 L0 -1060 L110 -860Z" fill="#4a5a4a" ${sw(9)}/></g>`}
function cake(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-160" width="400" height="160" rx="20" fill="#ffd0e0" ${sw(9)}/><path d="M-200 -110 Q-150 -70 -100 -110 Q-50 -70 0 -110 Q50 -70 100 -110 Q150 -70 200 -110" fill="none" stroke="#fff" stroke-width="18"/><rect x="-240" y="0" width="480" height="30" rx="14" fill="#e8ecf0" ${sw(7)}/>`;
  for(let i=0;i<5;i++){const cx=-120+i*60;g+=`<rect x="${cx-10}" y="-250" width="20" height="90" fill="${['#4ab0ff','#ffd23f','#ff7ab8','#4ab84a','#ff9a3a'][i]}" ${sw(5)}/><ellipse cx="${cx}" cy="${-275+Math.sin(T*12+i)*3}" rx="12" ry="22" fill="#ffb03a"/>`}
  return g+'</g>'}
function pockets(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-130 0 Q-170 60 -120 110 Q-80 120 -70 70Z" fill="#fff" ${sw(7)}/><path d="M130 0 Q170 60 120 110 Q80 120 70 70Z" fill="#fff" ${sw(7)}/></g>`}
function moth(x,y){return `<g transform="translate(${x},${y+Math.sin(T*5)*20})"><ellipse rx="10" ry="26" fill="#7a6a5a" ${sw(4)}/><path d="M0 -6 Q-50 ${-40+Math.sin(T*30)*20} -46 10Z M0 -6 Q50 ${-40+Math.sin(T*30)*20} 46 10Z" fill="#c8b8a0" ${sw(4)}/></g>`}
function hammer(x,y,rot){return `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-10" y="-200" width="20" height="200" fill="#8a5a34" ${sw(6)}/><rect x="-60" y="-240" width="120" height="50" rx="8" fill="#9aa4b0" ${sw(7)}/></g>`}
function bottle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40 0 V-150 Q-40 -190 -16 -210 V-260 H16 V-210 Q40 -190 40 -150 V0Z" fill="#a8e0c8" opacity=".9" ${sw(7)}/></g>`}
function heat(n=8){let s='';for(let i=0;i<n;i++){const xx=100+i*120,ph=T*3+i;s+=`<path d="M${xx} 1500 q20 -40 0 -80 q-20 -40 0 -80 q20 -40 0 -80" fill="none" stroke="#fff3c0" stroke-width="7" opacity="${.35+.2*Math.sin(ph)}" transform="translate(0,${-((T*120+i*40)%160)})"/>`}return s}
function tarmac(){return `<rect x="-200" y="1500" width="1500" height="700" fill="#6a6a72" ${sw(9)}/><path d="M-200 1700 H1300" stroke="#fff" stroke-width="16" stroke-dasharray="80 60"/>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260 -40 L-200 -140 L120 -140 L200 -40 L280 -30 L280 60 L-280 60 L-280 -30Z" fill="#e8b830" ${sw(9)}/><rect x="-180" y="-125" width="140" height="80" fill="#9fd4ff" ${sw(6)}/><rect x="-20" y="-125" width="130" height="80" fill="#9fd4ff" ${sw(6)}/><circle cx="-160" cy="60" r="56" fill="#222" ${sw(8)}/><circle cx="170" cy="60" r="56" fill="#222" ${sw(8)}/><circle cx="-160" cy="60" r="20" fill="#aaa"/><circle cx="170" cy="60" r="20" fill="#aaa"/></g>`}
function road(){return sky('g_dawn')+sun(820,900,110)+mountains(1350,'#c8845a',false,4,.6)+`<rect x="-200" y="1450" width="1500" height="800" fill="#d8a868" ${sw(9)}/><path d="M-200 1650 H1300 M-200 1850 H1300" ${sw(8)}/><path d="M-200 1750 H1300" stroke="#fff" stroke-width="14" stroke-dasharray="70 60"/>`}
function curled(){return `<ellipse cx="0" cy="-150" rx="190" ry="120" fill="#2a6ac8" ${sw(8)}/><g transform="translate(-150,-170) scale(.55)"><g transform="translate(0,560)">${head({skin:'#f0c8a0',hair:'#c88a3a',hs:'short',eyes:'squint',noBlink:true,droop:0,shock:.2})}</g></g><rect x="40" y="-120" width="200" height="60" rx="30" fill="#2a3550" ${sw(7)}/>`}

const SCENES=[
 {at:0,cam:[[0,1.25,540,1350],[TW('Reg')-.1,1.0,540,1300]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.8)+plane(lerp(1000,-350,(lt%3.5)/3.5),1080,.5)+tarmac();
   return s+crate(540,1620,1.0,{eyes:true})}},
 {at:TW('Reg')-.1,tr:'zoom',cam:[[0,1.0,540,1250],[2,1.08,540,1250]],draw:(lt)=>{let s=sky('g_storm')+rain(60,3)+city(1500,'#5a6a7a',2,true,.8)+bigben(850,1600,.9)+floor(1600,'g_floor');
   s+=REG({x:420,y:1840,s:.85,droop:1,look:.2,arms:[40,40],elbows:[20,20]})+pockets(420,1600,.85)+moth(600,1250);
   return s+sticker(540,780,'LONDRES, 1964',96,'#fff',OUT,3,(lt-.1)/.3)+sticker(540,1700,'SIN DINERO',110,YEL,OUT,-3,(lt-(TW('dinero')-TW('Reg')))/.3)}},
 {at:TW('y')-.1,tr:'iris',cam:[[0,1.1,540,1300],[2.2,1.0,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+floor(1600,'g_wood')+`<rect x="80" y="1380" width="920" height="40" fill="#8a5a34" ${sw(8)}/>`+cake(700,1380,1);
   s+=GIRL({x:290,y:1850,s:.72,smile:1,arms:[150,150],elbows:[20,20]})+notes(560,1100,4,2);
   return s+sticker(540,1720,'EL CUMPLE DE SU HIJA',86,YEL,OUT,-3,(lt-(TW('cumpleaños')-TW('y')))/.3)}},
 {at:TW('Un',1)-.1,tr:'slide',cam:[[0,1.0,540,1300],[2.4,1.08,560,1300]],draw:(lt)=>{let s=sky('g_wall')+lampCone(600,300,600,.5)+floor(1650,'g_wood')+crate(700,1650,.8);
   s+=MATE({x:280,y:1880,s:.8,grit:1,noBlink:true,arms:[20,150+Math.sin(T*14)*20],elbows:[10,30]});
   s+=hammer(430,1260+Math.sin(T*14)*30,-50+Math.sin(T*14)*25);
   return s+sticker(540,780,'UN AMIGO',96,'#fff',OUT,3,(lt-.1)/.3)+sticker(540,1690,'CAJA DE MADERA',96,YEL,OUT,-3,(lt-(TW('madera')-TW('Un',1)))/.3)}},
 {at:TW('Reg',1)-.1,tr:'zoom',cam:[[0,1.1,540,1350],[1.9,1.0,540,1350]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,300,600,.5)+floor(1700,'g_wood');
   const dn=ease((lt-.6)/1);s+=`<g transform="translate(0,${dn*420})">${REG({x:540,y:1420,s:.6,smile:.6,arms:[150,150],elbows:[10,10],noBlink:true})}</g>`;
   s+=`<rect x="200" y="1300" width="680" height="400" fill="#c8945a" ${sw(10)}/>`+crate(540,1700,1.13,{lid:1-ease((lt-1.3)/.5)});
   return s+plane(lerp(1300,-300,ease((lt-.2)/2)),700,.5)}},
 {at:TW('pagar')-.2,tr:'flash',cam:[[0,1.15,540,1350],[1.3,1.05,540,1350]],draw:(lt)=>{let s=sky('g_day')+clouds(800,'#fff',.7)+tarmac()+crate(540,1650,1.0,{label:' '});
   return s+UST(540,1180,'A PAGAR EN DESTINO',(lt-.1)/.3,RED,76,-10)}},
 {at:TW('Tres')-.1,tr:'iris',cam:[[0,1.15,540,1300],[3.4,1.0,540,1300]],draw:(lt)=>{let s=sky('g_night')+`<rect x="-200" y="700" width="1500" height="1300" fill="#2a2a36"/>`+crate(540,1750,1.0,{cut:curled()});
   s+=lt>(TW('botella')-TW('Tres'))?bottle(760,1730,.7):'';
   return s+counterBox(540,1230,'3 DÍAS','',cl((lt-.1)/.3),YEL)+sticker(540,1690,'UNA BOTELLA PARA EL PIPÍ',70,'#fff',OUT,3,(lt-(TW('botella')-TW('Tres')))/.3)}},
 {at:TW('Bombay')-.25,tr:'flash',cam:[[0,1.0,540,1300],[2.2,1.1,540,1350]],draw:(lt)=>{let s=sky('g_fire')+rays(800,700,'#fff3b0',.3,18,T*.2)+sun(800,700,180,'#fff3a0')+tarmac()+heat()+crate(540,1650,1.0,{eyes:true,label:'FRÁGIL'});
   s+=`<g transform="translate(540,1650)">${[0,1,2].map(i=>`<path d="M${-200+i*200} -420 q-10 ${30+((T*80+i*20)%40)} 0 ${60+((T*80+i*20)%40)}" stroke="#7ac8ff" stroke-width="12" fill="none"/>`).join('')}</g>`+thermo(900,1350,.7,.9+.05*Math.sin(T*3),'',RED);
   return s+sticker(540,780,'BOMBAY',110,YEL,OUT,-3,(lt-.1)/.3)+sticker(540,1690,'HORAS AL SOL',90,'#fff',OUT,3,(lt-(TW('horas')-TW('Bombay')))/.3)}},
 {at:TW('Pero')-.1,tr:'iris',cam:[[0,1.0,540,1300],[2.7,1.08,540,1300]],draw:(lt)=>{let s=sky('g_night')+stars(50,900,4)+moon(860,420,60)+`<rect x="-200" y="800" width="1500" height="900" fill="#2a2a3a" ${sw(9)}/>`+lampCone(300,800,400,.35)+floor(1700,'g_floor');
   const op=ease((lt-.4)/.5);s+=crate(380,1700,.8,{lid:op});
   s+=GUARD({x:880,y:1900,s:.62,eyes:'closed',noBlink:true,arms:[10,10],elbows:[60,60]})+txt(950,1320+Math.sin(T*3)*10,'Zzz',70,'#fff','Anton',12);
   if(lt>.9)s+=REG({x:lerp(380,640,ease((lt-1)/1.6)),y:1700,s:.55,look:.8,eyes:'squint',noBlink:true,walk:T*6,arms:[60,60],elbows:[-60,-60]});
   return s+sticker(540,780,'PERTH',110,YEL,OUT,-3,(lt-.1)/.3)+sticker(540,1690,'SIN QUE NADIE LO VEA',80,'#fff',OUT,3,(lt-(TW('nadie')-TW('Pero')))/.3)}},
 {at:TW('vuelve')-.15,tr:'slide',cam:[[0,1.05,540,1350],[2,1.0,540,1350]],draw:(lt)=>{let s=road();
   s+=REG({x:300,y:1680,s:.75,smile:.8,arms:[10,100],elbows:[10,-60],look:.6})+car(lerp(1400,760,ease(lt/1.4)),1760,.9);
   return s+sticker(540,1250,'¡AUTOSTOP!',110,YEL,OUT,-3,(lt-(TW('autostop')-TW('vuelve')))/.3)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2.2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=PAL({x:800,y:1820,s:.8,droop:1,arms:[40,40],elbows:[20,20],look:-.4})+pockets(800,1590,.8);
   return s+sticker(540,780,'AL QUE NUNCA TIENE DINERO',64,YEL,OUT,3,(lt-.4)/.3)}},
];
