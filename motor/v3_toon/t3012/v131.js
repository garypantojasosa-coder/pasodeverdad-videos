// PV131 · La bailarina que gira (silueta ambigua). Original: Nobuyuki Kayahara, 2003 (Wikipedia «Spinning dancer»).
// Troje y McAdam 2010 (i-Perception 1:143-148, «The viewing-from-above bias and the silhouette illusion»): la silueta no tiene profundidad; el sentido lo pone el cerebro.
// Bulo de los hemisferios: Maldita Ciencia (2022, 2024), «La ilusión óptica que dice qué hemisferio domina» es falsa.
// Esta silueta se calcula en 3D con proyección ortográfica y cámara a la altura del cuerpo (elevación 0): es ambigua de verdad.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['derecha…','izquierda?','Decídelo','ya.','lado','otro…','dos','razón.','sombra:','profundidad,','cerebro','inventa.','cambiar','sentido','nada.','lado','bulo.','Mándaselo','grupo…','¿derecha','izquierda?'];
const HOOK={end:A(10)-.05,y:90,lines:[['¿HACIA DÓNDE',WHITE,140],['GIRA?',YEL,170]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(31),.3,10],[A(74),.3,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function circArrow(x,y,r,dir,col,p=1,ry=.55){if(p<=0)return'';const n=40,a0=-Math.PI*.15+T*dir*2.2;let pts=[];for(let i=0;i<=n*cl(p)*.82;i++){const a=a0+dir*i/n*Math.PI*2;pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r*ry])}
  if(pts.length<3)return'';const e=pts[pts.length-1],q=pts[pts.length-3],ang=Math.atan2(e[1]-q[1],e[0]-q[0])*180/Math.PI;
  return `<path d="M${pts.map(v=>v.join(' ')).join(' L')}" fill="none" stroke="${OUT}" stroke-width="34" stroke-linecap="round"/><path d="M${pts.map(v=>v.join(' ')).join(' L')}" fill="none" stroke="${col}" stroke-width="18" stroke-linecap="round"/><g transform="translate(${e[0]},${e[1]}) rotate(${ang})"><path d="M10 0 L-44 -34 L-44 34Z" fill="${col}" ${sw(8)}/></g>`}
function brain(x,y,s=1,sweat=0){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${sweat?Math.sin(T*30)*2:0})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/>`;
  if(sweat)g+=`<path d="M210 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/><path d="M-230 -20 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
// ---- bailarina 3D (y hacia arriba negativo, eje de giro = pierna de apoyo) ----
const DB=[ // [p1, p2, grosor, grupo]  grupo: 'leg' pierna levantada, 'body' resto
 [[0,0,0],[2,-230,4],44,'body'],[[2,-230,4],[22,-462,0],54,'body'],          // pierna de apoyo
 [[-22,-470,0],[-205,-555,70],52,'leg'],[[-205,-555,70],[-385,-610,120],40,'leg'], // pierna levantada (de lado y algo adelantada)
 [[0,-480,0],[12,-610,-4],104,'body'],[[12,-610,-4],[18,-745,-8],118,'body'],  // tronco
 [[18,-765,-6],[26,-820,-8],40,'body'],                                       // cuello
 [[-62,-740,-8],[-125,-880,-40],34,'body'],[[-125,-880,-40],[-40,-1015,-30],28,'body'], // brazo izq. arriba
 [[95,-735,-6],[150,-875,30],34,'body'],[[150,-875,30],[50,-1020,25],28,'body'],     // brazo der. arriba
 [[-385,-610,120],[-430,-600,135],30,'leg']                                    // punta del pie
];
const HEADC=[30,-890,-8],BUN=[34,-955,-50];
function rot(p,th,flip){const c=Math.cos(th),s=Math.sin(th);const x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c;return [x,p[1],flip?-z:z]}
function seg(a,b,w,col){return `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`}
// mode 0 silueta pura; mode 1 = IZQUIERDA (profundidad real), mode 2 = DERECHA (profundidad invertida): contorno que dice qué va delante
function dancer(x,y,s,th,mode=0,col='#1a1424'){const flip=mode===2;let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  const P=DB.map(d=>[rot(d[0],th,flip),rot(d[1],th,flip),d[2],d[3]]);const hc=rot(HEADC,th,flip),bn=rot(BUN,th,flip);
  // falda: anillos a dos alturas, ancho proyectado
  const sk=(yy,r)=>{let mn=1e9,mx=-1e9;for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const p=rot([Math.cos(a)*r+6,yy,Math.sin(a)*r],th,flip);mn=Math.min(mn,p[0]);mx=Math.max(mx,p[0])}return [mn,mx]};
  const s1=sk(-560,60),s2=sk(-445,150);
  const skirt=`<path d="M${s1[0]} -560 L${s1[1]} -560 L${s2[1]} -445 L${s2[0]} -445Z" fill="${col}" stroke="${col}" stroke-width="10" stroke-linejoin="round"/>`;
  const body=P.filter(p=>p[3]==='body'),leg=P.filter(p=>p[3]==='leg');
  const head=`<circle cx="${hc[0]}" cy="${hc[1]}" r="62" fill="${col}"/><circle cx="${bn[0]}" cy="${bn[1]}" r="34" fill="${col}"/>`;
  g+=body.map(p=>seg(p[0],p[1],p[2],col)).join('')+leg.map(p=>seg(p[0],p[1],p[2],col)).join('')+skirt+head;
  if(mode){const legZ=(leg[0][1][2]+leg[1][1][2])/2;const hl=mode===1?'#ff9a2a':'#5ec8ff';
    if(legZ>0){g+=leg.map(p=>seg(p[0],p[1],p[2]+14,hl)).join('')+leg.map(p=>seg(p[0],p[1],p[2],col)).join('')}
    else{const b2=body.slice(0,2);g+=b2.map(p=>seg(p[0],p[1],p[2]+14,hl)).join('')+b2.map(p=>seg(p[0],p[1],p[2],col)).join('')+skirt}}
  return g+'</g>'}
const WSP=2*Math.PI/1.9; // una vuelta cada 1,9 s
function stage(c1='#3a2a5a',spot='#ffe9a8'){return bg(c1)+`<path d="M380 -200 L700 -200 L1080 1720 L0 1720Z" fill="${spot}" opacity=".18"/><ellipse cx="540" cy="1150" rx="430" ry="560" fill="${spot}" opacity=".9"/><rect x="-900" y="1720" width="2900" height="900" fill="#2a1d3a"/>`}
const HOOKSC=(lt)=>stage()+dancer(540,1660,.95,T*WSP,0);
const FAM=[{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#e9b48c',hair:'#e8e8e8',hs:'short',coat:'#2a8a4a',cs:'sweater'}];
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(10)-.2,1.04,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(10)-.08,tr:'zoom',cam:[[0,1.0,540,1100],[A(12)-A(10),1.05,540,1100]],draw:(lt)=>stage('#183a5c')+dancer(540,1480,.72,T*WSP,0)+choice(540,1420,'DERECHA','IZQUIERDA',cl(lt/.25),84)},
 // Hay gente que la ve girar hacia un lado y gente que la ve hacia el otro…
 {at:A(12)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(29)-A(12),1.05,540,1150]],draw:(lt)=>{let s=stage('#2a2140');s+=dancer(540,1280,.55,T*WSP,0);
   s+=person(Object.assign({},FAM[0],{x:220,y:2050,s:.7,talk:lt>A(17)-A(12)&&lt<A(21)-A(12),smile:1}))+person(Object.assign({},FAM[1],{x:860,y:2050,s:.7,talk:lt>A(25)-A(12),smile:1}));
   s+=bubble(250,1380,'¡DERECHA!',cl((lt-(A(17)-A(12)))/.3),60,'left')+bubble(830,1380,'¡IZQUIERDA!',cl((lt-(A(25)-A(12)))/.3),60,'right');
   return s}},
 // y las dos tienen razón.
 {at:A(29)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(34)-A(29),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=`<ellipse cx="290" cy="1150" rx="250" ry="430" fill="#cfe9ff"/><ellipse cx="790" cy="1150" rx="250" ry="430" fill="#ffe2bf"/>`;
   s+=circArrow(290,1520,170,1,'#5ec8ff',1,.3)+circArrow(790,1520,170,-1,'#ff9a2a',1,.3);
   s+=dancer(290,1510,.5,T*WSP,2)+dancer(790,1510,.5,T*WSP,1);
   s+=tag(290,1700,'DERECHA',66,'#5ec8ff',-4,1)+tag(790,1700,'IZQUIERDA',66,'#ff9a2a',4,1);
   return s+UST(540,1500,'¡LAS DOS!',cl((lt-(A(31)-A(29)))/.3),RED,120,-6)}},
 // Es solo una sombra: le falta la profundidad,
 {at:A(34)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(42)-A(34),1.06,540,1150]],draw:(lt)=>{let s=bg('#1d1830');
   s+=`<rect x="140" y="760" width="800" height="900" rx="20" fill="#f6efe0" ${sw(10)}/>`;
   s+=dancer(540,1600,.62,T*WSP,0,'#3a3350');
   s+=`<g transform="translate(120,1760) rotate(-30)"><rect x="-60" y="-40" width="120" height="80" rx="16" fill="#ffd23f" ${sw(8)}/><path d="M60 -40 L200 -110 L200 110 L60 40Z" fill="#fff6a0" opacity=".5"/></g>`;
   s+=tag(540,700,'SOLO UNA SOMBRA',76,YEL,-4,(lt-(A(37)-A(34)))/.3);
   return s+sticker(540,1720,'¿DELANTE O DETRÁS?',70,WHITE,OUT,3,(lt-(A(40)-A(34)))/.3)}},
 // y tu cerebro se la inventa.
 {at:A(42)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(48)-A(42),1.06,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1100,'#fff6c8',.12,16,T*.3);
   s+=brain(540,1150,1.5,1);s+=dancer(540,1160,.28,T*WSP,Math.floor(T*1.2)%2?1:2);
   s+=txt(300,880,'?',150,YEL)+txt(800,900,'?',130,YEL);
   return s+UST(540,1560,'SE LA INVENTA',cl((lt-(A(46)-A(42)))/.3),RED,96,-5)}},
 // Si la miras un rato, puede cambiar de sentido sin que cambie nada.
 {at:A(48)-.08,tr:'slide',cam:[[0,1.08,540,1150],[A(61)-A(48),1.0,540,1150]],draw:(lt)=>{let s=stage('#183a5c');s+=dancer(540,1640,.78,T*WSP,0);
   s+=sticker(540,690,'MÍRALA UN RATO…',76,WHITE,OUT,-3,(lt-.1)/.3);
   return s+sticker(540,1620,'¡PUEDE CAMBIAR!',84,YEL,OUT,3,(lt-(A(53)-A(48)))/.3)}},
 // Y no, no dice qué lado del cerebro usas más: eso es un bulo.
 {at:A(61)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(75)-A(61),1.05,540,1150]],draw:(lt)=>{let s=bg('#2a2140');
   s+=brain(540,1150,1.7,0)+`<path d="M540 870 V1430" stroke="${OUT}" stroke-width="12" stroke-dasharray="26 18"/>`;
   s+=tag(330,1520,'IZQUIERDO',64,'#ff9a2a',-5,(lt-(A(66)-A(61)))/.3)+tag(760,1520,'DERECHO',64,'#5ec8ff',5,(lt-(A(67)-A(61)))/.3);
   return s+UST(540,1120,'BULO',cl((lt-(A(74)-A(61)))/.25),RED,190,-10)}},
 // Mándaselo al grupo… y que cada uno diga:
 {at:A(75)-.08,tr:'iris',cam:[[0,1,540,1200],[A(83)-A(75),1.04,540,1200]],draw:(lt)=>{let s=bg('#2a2140')+snow(40,90,3);
   FAM.forEach((o,i)=>{const x=200+i*340;s+=person(Object.assign({},o,{x,y:1880,s:.62,talk:lt>A(78)-A(75),smile:1}));
     s+=bubble(x,1300,i%2?'¡IZQUIERDA!':'¡DERECHA!',cl((lt-(A(79)-A(75))-i*.25)/.3),46,'left')});
   return s+phone(540,880,.6,lt/.35,'ENVIAR')}},
 // ¿derecha o izquierda? → bucle
 {at:A(83)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
