// PV132 · ¿Una copa o dos caras? (jarrón de Rubin). Edgar Rubin, «Synsoplevede Figurer», Copenhague 1915 (figura y fondo).
// Hasson, Hendler, Ben Bashat y Malach 2001, J. Cogn. Neurosci. 13(6):744-753, «Vase or face?»: el área de caras (giro fusiforme) se activa más cuando se perciben las caras.
// Percepción biestable: no se pueden ver las dos lecturas a la vez.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['copa…','caras?','Decídelo','ya.','mismo','dibujo,','cerebro','vez:','figura','fondo…','revés.','danés,','Edgar Rubin,','1915.','2001','escáner:','caras','enciende','caras.','Mándaselo','brindar','Nochevieja…','¿copa','caras?'];
const HOOK={end:A(7)-.05,y:90,lines:[['¿UNA COPA',WHITE,140],['O DOS CARAS?',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(11),.3,10],[A(64),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function brain(x,y,s=1,sweat=0,glow=0){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${sweat?Math.sin(T*30)*2:0})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/>`;
  if(glow>0)g+=`<circle cx="70" cy="95" r="${60+20*Math.sin(T*10)}" fill="#fff36a" opacity="${.35*glow}"/><circle cx="70" cy="95" r="38" fill="#ffd23f" ${sw(7)} opacity="${glow}"/>`;
  if(sweat)g+=`<path d="M210 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/><path d="M-230 -20 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
// ---- jarrón de Rubin como copa de cava: medio ancho del hueco central w(y), y de 0 (arriba) a 1000 ----
const PRO=[[0,262],[60,252],[170,230],[240,214],[272,226],[330,172],[392,96],[418,106],[442,154],[468,144],[496,118],[516,140],[540,118],[575,142],[612,170],[662,122],[700,130],[735,172],[790,112],[860,82],[920,92],[960,190],[1000,262]];
function cr(pts){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];
  d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`}return d}
const RP=cr(PRO.map(p=>[p[1],p[0]])),LP=cr(PRO.map(p=>[-p[1],p[0]]));
// mode 0 neutro, 1 copa (dorada con burbujas), 2 caras (piel, ojo, pelo)
function vase(x,y,s,mode=0){const cen=mode===1?'url(#gold)':mode===2?'#1d1830':'#f6efe0';const side=mode===2?'#f1c4a0':'#1a1424';
  let g=`<g transform="translate(${x},${y}) scale(${s})"><defs><linearGradient id="gold" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#e8a52a"/></linearGradient><clipPath id="vclip"><rect x="-430" y="0" width="860" height="1000" rx="30"/></clipPath></defs><g clip-path="url(#vclip)">`;
  g+=`<rect x="-430" y="0" width="860" height="1000" fill="${cen}"/>`;
  if(mode===1){for(let i=0;i<16;i++){const u=((T*.4+rnd(i))%1);const yy=560-u*500,xx=(rnd(i+5)-.5)*260*(1-u*.2);g+=`<circle cx="${xx}" cy="${yy}" r="${6+rnd(i+2)*10}" fill="#fffbe0" opacity=".85" ${sw(3)}/>`}
    g+=`<path d="M-250 40 Q0 70 250 40" stroke="#fffbe0" stroke-width="16" fill="none" opacity=".8"/>`}
  const rf=`${RP} L440 1000 L440 0Z`,lf=`${LP} L-440 1000 L-440 0Z`;
  g+=`<path d="${rf}" fill="${side}" ${mode===2?sw(9):''}/><path d="${lf}" fill="${side}" ${mode===2?sw(9):''}/>`;
  if(mode===2){[1,-1].forEach(k=>{g+=`<ellipse cx="${k*300}" cy="282" rx="16" ry="20" fill="${OUT}"/><path d="M${k*262} 240 Q${k*300} 222 ${k*345} 238" fill="none" ${sw(9)}/><path d="M${k*250} 0 Q${k*240} 120 ${k*330} 150 Q${k*400} 170 ${k*440} 150 L${k*440} 0Z" fill="#5a3a1a" ${sw(8)}/><path d="M${k*150} 535 Q${k*175} 552 ${k*200} 538" fill="none" stroke="#c0503a" stroke-width="8"/>`})}
  else g+=`<path d="${RP}" fill="none" stroke="${OUT}" stroke-width="6"/><path d="${LP}" fill="none" stroke="${OUT}" stroke-width="6"/>`;
  return g+`</g><rect x="-430" y="0" width="860" height="1000" rx="30" fill="none" ${sw(12)}/></g>`}
function coupe(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-70 -60 Q0 -40 70 -60 Q60 20 0 26 Q-60 20 -70 -60Z" fill="#ffd23f" ${sw(7)}/><path d="M0 26 V110 M-45 112 H45" ${sw(10)}/></g>`}
function dkFlag(x,y,w){const h=w*.7;return `<g transform="translate(${x-w/2},${y-h/2})"><rect width="${w}" height="${h}" fill="#c8102e" ${sw(8)}/><rect x="${w*.32}" width="${w*.12}" height="${h}" fill="#fff"/><rect y="${h*.43}" width="${w}" height="${h*.14}" fill="#fff"/><rect width="${w}" height="${h}" fill="none" ${sw(8)}/></g>`}
function scanner(x,y,p){return `<g transform="translate(${x},${y})"><rect x="-420" y="120" width="840" height="60" rx="20" fill="#cfd8e3" ${sw(9)}/><circle cx="160" cy="0" r="260" fill="#e9eef5" ${sw(12)}/><circle cx="160" cy="0" r="140" fill="#2a3550" ${sw(10)}/>
  <g transform="translate(${-260+cl(p)*300},40)"><rect x="-220" y="40" width="300" height="70" rx="30" fill="#7fb0e8" ${sw(8)}/><circle cx="110" cy="50" r="70" fill="#f1c4a0" ${sw(8)}/><path d="M60 10 Q110 -40 170 20" fill="#5a3a1a" ${sw(6)}/></g></g>`}
function fireworks(n=4){let s='';for(let i=0;i<n;i++){const cx=150+rnd(i+1)*780,cy=760+rnd(i+7)*300,ph=(T*.7+rnd(i+3))%1,r=40+ph*140;const col=['#ffd23f','#ff7aa8','#7ad0ff','#9b6bff'][i%4];
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2;s+=`<path d="M${cx+Math.cos(a)*r*.6} ${cy+Math.sin(a)*r*.6} L${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r}" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity="${1-ph}"/>`}}return s}
const HOOKSC=(lt)=>bg('#3a2a5a')+rays(540,1150,'#fff6c8',.08,16,T*.15)+vase(540,640,1.0+.01*Math.sin(T*2),0);
const FAM=[{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#e9b48c',hair:'#e8e8e8',hs:'short',coat:'#2a8a4a',cs:'sweater'}];
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(7)-.2,1.04,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(7)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(9)-A(7),1.05,540,1150]],draw:(lt)=>bg('#183a5c')+vase(540,700,.68,0)+choice(540,1420,'COPA','CARAS',cl(lt/.25),90)},
 // Es el mismo dibujo,
 {at:A(9)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(13)-A(9),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=vase(290,860,.52,1)+vase(790,860,.52,2);
   s+=tag(290,1480,'COPA',80,YEL,-4,(lt-.1)/.3)+tag(790,1480,'CARAS',80,'#f1c4a0',4,(lt-.3)/.3);
   return s+UST(540,1640,'¡EL MISMO!',cl((lt-(A(11)-A(9)))/.3),RED,110,-6)}},
 // y tu cerebro no puede ver las dos cosas a la vez:
 {at:A(13)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(25)-A(13),1.05,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a');
   s+=brain(540,1420,1.15,1);s+=vase(540,700,.5,Math.floor(T*2.2)%2?1:2);
   return s+UST(540,1700,'¡NUNCA A LA VEZ!',cl((lt-(A(22)-A(13)))/.3),RED,96,-5)}},
 // o la copa es la figura y las caras son el fondo… o al revés.
 {at:A(25)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(40)-A(25),1.05,540,1150]],draw:(lt)=>{const rev=lt>A(37)-A(25);let s=bg('#183a5c')+vase(540,830,.82,rev?2:1);
   if(!rev){s+=tag(540,1150,'FIGURA',70,YEL,-4,(lt-(A(30)-A(25)))/.3)+tag(860,1500,'FONDO',58,WHITE,6,(lt-(A(36)-A(25)))/.3)}
   else{s+=tag(250,1150,'FIGURA',62,'#f1c4a0',-4,1)+tag(540,1500,'FONDO',58,WHITE,4,1)}
   return s}},
 // Lo dibujó un psicólogo danés, Edgar Rubin, en 1915.
 {at:A(40)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(48)-A(40),1.06,540,1150]],draw:(lt)=>{let s=bg('#7a5a3a');
   s+=`<g transform="rotate(-3 540 1180)"><rect x="160" y="760" width="760" height="900" fill="#f6efe0" ${sw(10)}/>${txt(540,860,'SYNSOPLEVEDE FIGURER',54,OUT,'Anton',0)}<path d="M200 890 H880" ${sw(6)}/></g>`;
   s+=vase(540,940,.62,0)+dkFlag(800,800,170*cl((lt-(A(44)-A(40)))/.3+.001));
   return s+counterBox(540,1820,'1915','',cl((lt-(A(47)-A(40)))/.3),YEL)}},
 // Y en 2001 lo midieron con un escáner:
 {at:A(48)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(56)-A(48),1.05,540,1150]],draw:(lt)=>{let s=bg('#2a3a4a');
   s+=scanner(540,1300,lt/(A(55)-A(48)+.3));
   return s+sticker(260,850,'2001',96,WHITE,OUT,-6,(lt-(A(50)-A(48)))/.3)+vase(800,780,.25,0)}},
 // la zona del cerebro que reconoce caras se enciende más cuando ves las caras.
 {at:A(56)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(70)-A(56),1.06,540,1150]],draw:(lt)=>{let s=bg('#1d1830')+rays(540,1250,'#fff6c8',.08,16,T*.3);
   const on=lt>A(63)-A(56);s+=brain(540,1350,1.45,0,on?1:0)+vase(540,700,.4,on?2:0);
   s+=tag(760,1780,'ZONA DE LAS CARAS',58,YEL,4,(lt-(A(61)-A(56)))/.3);
   return s+UST(540,1600,'¡SE ENCIENDE!',cl((lt-(A(64)-A(56)))/.3),'#2a9a4a',96,-6)}},
 // Mándaselo a quien vaya a brindar contigo en Nochevieja… y que te diga:
 {at:A(70)-.08,tr:'iris',cam:[[0,1,540,1200],[A(83)-A(70),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6)+fireworks(4);
   s+=person(Object.assign({},FAM[0],{x:290,y:1900,s:.75,smile:1,talk:lt>A(79)-A(70)}))+person(Object.assign({},FAM[1],{x:790,y:1900,s:.75,smile:1}));
   const k=Math.min(1,lt/1.2);s+=coupe(400+k*90,1590,1.1,-10+k*20)+coupe(680-k*90,1590,1.1,10-k*20);
   s+=sticker(540,1720,'NOCHEVIEJA',84,YEL,OUT,-3,(lt-(A(78)-A(70)))/.3);
   return s+phone(540,880,.55,lt/.35,'ENVIAR')}},
 // ¿copa o caras? → bucle
 {at:A(83)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
