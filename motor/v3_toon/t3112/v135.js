// PV135 · ¿Esta caja la ves desde arriba o desde abajo? Cubo de Necker: Louis Albert Necker, cristalógrafo suizo, carta de 1832 (London and Edinburgh Philosophical Magazine), al dibujar cristales romboédricos.
// Percepción biestable: la interpretación salta sola cada pocos segundos. Sesgo «desde arriba»: Troje y McAdam 2010 (i-Perception, «Asymmetries in perception of 3D orientation», PMC2832009);
// Kuc et al. 2023, Frontiers in Psychology 14:1160605 (sesgo hacia la vista desde arriba). Fuentes: Wikipedia «Necker cube»; PMC2832009; PMC10546315.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['arriba…','abajo?','Decídelo','ya.','mirándola…','¿Ha','saltado?','mismas','líneas,','cerebro','delante,','inventa…','cambia','idea.','suizo,','Louis Necker,','1832,','cristales.','mayoría','primero','arriba:','acostumbrados','mesa.','Mándaselo','grupo…','¿arriba','abajo?'];
const HOOK={end:A(9)-.05,y:90,lines:[['¿DESDE ARRIBA',WHITE,130],['O DESDE ABAJO?',YEL,130]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(14),.3,12],[A(38),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function brain(x,y,s=1,sweat=0){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${sweat?Math.sin(T*30)*2:0})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/>`;
  g+=`<path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/>`;
  if(sweat)g+=`<path d="M210 -60 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/><path d="M-230 -20 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
// cubo de Necker: cuadrado delantero F (abajo-izq) y trasero B (arriba-der). mode 0 alambre ambiguo, 1 visto desde arriba, 2 desde abajo
function necker(x,y,s=1,mode=0,col=WHITE,lw=16){const L=300,d=150;const F=[[-L/2-d/2,-L/2+d/2],[L/2-d/2,-L/2+d/2],[L/2-d/2,L/2+d/2],[-L/2-d/2,L/2+d/2]];const B=F.map(p=>[p[0]+d,p[1]-d]);
  const P=a=>a.map(p=>p.join(',')).join(' ');let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  if(mode===1){ // F delante: se ven delante, arriba y derecha
    g+=`<polygon points="${P([F[0],F[1],B[1],B[0]])}" fill="#ffd23f" ${sw(lw*.7)}/><polygon points="${P([F[1],F[2],B[2],B[1]])}" fill="#e8a52a" ${sw(lw*.7)}/><polygon points="${P(F)}" fill="#ff7a3a" ${sw(lw*.7)}/>`;
    g+=`<path d="M${F[0][0]} ${F[0][1]+L*.45} H${F[1][0]} M${F[1][0]} ${F[1][1]+L*.45} L${B[1][0]} ${B[1][1]+L*.45}" stroke="${RED}" stroke-width="26"/>`}
  else if(mode===2){ // B delante: se ven delante, abajo e izquierda
    g+=`<polygon points="${P([F[3],F[2],B[2],B[3]])}" fill="#7ad0ff" ${sw(lw*.7)}/><polygon points="${P([F[0],F[3],B[3],B[0]])}" fill="#3a8ad8" ${sw(lw*.7)}/><polygon points="${P(B)}" fill="#9b6bff" ${sw(lw*.7)}/>`}
  else{g+=`<g fill="none" stroke="${col}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"><polygon points="${P(F)}"/><polygon points="${P(B)}"/>${F.map((p,i)=>`<path d="M${p[0]} ${p[1]} L${B[i][0]} ${B[i][1]}"/>`).join('')}</g>`;
    g+=[...F,...B].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${lw*.9}" fill="${col}"/>`).join('')}
  return g+'</g>'}
function eye(x,y,s=1){const bl=(T%3)<.12;return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="${bl?8:70}" fill="#fff" ${sw(9)}/>${bl?'':`<circle cx="${Math.sin(T*1.3)*20}" cy="0" r="40" fill="#3a8ad8" ${sw(6)}/><circle cx="${Math.sin(T*1.3)*20}" cy="0" r="18" fill="${OUT}"/>`}</g>`}
function chFlag(x,y,w){return `<g transform="translate(${x-w/2},${y-w/2})"><rect width="${w}" height="${w}" fill="#d52b1e" ${sw(8)}/><rect x="${w*.4}" y="${w*.2}" width="${w*.2}" height="${w*.6}" fill="#fff"/><rect x="${w*.2}" y="${w*.4}" width="${w*.6}" height="${w*.2}" fill="#fff"/></g>`}
function crystal(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"><path d="M-120 40 L-20 -110 L130 -70 L30 80Z M-120 40 L-110 120 L40 160 L30 80 M40 160 L140 10 L130 -70"/><path d="M-110 120 L-10 -30 L140 10 M-10 -30 L-20 -110" stroke-dasharray="14 12"/></g>`}
function table(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-420 0 L420 0 L320 -160 L-320 -160Z" fill="#a0683a" ${sw(10)}/><rect x="-420" y="0" width="840" height="40" fill="#7a4a22" ${sw(9)}/><rect x="-380" y="40" width="40" height="300" fill="#7a4a22" ${sw(8)}/><rect x="340" y="40" width="40" height="300" fill="#7a4a22" ${sw(8)}/></g>`}
const FAM=[{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#e9b48c',hair:'#e8e8e8',hs:'short',coat:'#2a8a4a',cs:'sweater'}];
const HOOKSC=(lt)=>bg('#1d2a4a')+rays(540,1150,'#fff6c8',.07,16,T*.15)+necker(540,1180,1.75+.02*Math.sin(T*2),0);
const flip=(r=1.1)=>Math.floor(T/r)%2?1:2;
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(9)-.2,1.05,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(9)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(11)-A(9),1.05,540,1150]],draw:(lt)=>bg('#183a5c')+necker(540,860,1.15,0)+choice(540,1320,'ARRIBA','ABAJO',cl(lt/.25),96)},
 // Ahora sigue mirándola… ¿Ha saltado?
 {at:A(11)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(16)-A(11),1.08,540,1150]],draw:(lt)=>{let s=bg('#1d2a4a')+necker(540,1230,1.5,0);
   s+=eye(540,790,1);
   if(lt>A(14)-A(11))s+=necker(540,1230,1.5,flip(.45));
   return s+UST(540,1720,'¡ZAS!',cl((lt-(A(14)-A(11)))/.25),RED,130,-8)}},
 // Son las mismas líneas,
 {at:A(16)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(20)-A(16),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=necker(290,1050,.95,1)+necker(790,1050,.95,2);
   s+=tag(290,1420,'ARRIBA',72,YEL,-4,(lt-.1)/.3)+tag(790,1420,'ABAJO',72,'#7ad0ff',4,(lt-.3)/.3);
   return s+UST(540,1640,'¡MISMAS LÍNEAS!',cl((lt-(A(18)-A(16)))/.3),'#2a9a4a',70,-5)}},
 // pero tu cerebro no sabe qué cara va delante, así que se la inventa…
 {at:A(20)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(34)-A(20),1.06,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a');
   s+=necker(540,880,1.05,lt>A(31)-A(20)?flip(.6):0)+brain(540,1500,1.0,1);
   s+=tag(540,1180,'¿CUÁL VA DELANTE?',70,YEL,-3,(lt-(A(25)-A(20)))/.3);
   return s+UST(540,1800,'¡SE LA INVENTA!',cl((lt-(A(31)-A(20)))/.3),RED,90,-5)}},
 // y cada pocos segundos cambia de idea.
 {at:A(34)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(41)-A(34),1.08,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const m=flip(.9);s+=necker(540,1100,1.45,m)+necker(540,1100,1.45,0,OUT,8);
   s+=clockFace(860,760,110,0,T*60%60);
   return s+sticker(540,1600,m===1?'ARRIBA':'ABAJO',96,m===1?YEL:'#7ad0ff',OUT,-3,1)}},
 // Lo descubrió un científico suizo, Louis Necker, en 1832, dibujando cristales.
 {at:A(41)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(51)-A(41),1.06,540,1150]],draw:(lt)=>{let s=bg('#7a5a3a');
   s+=`<g transform="rotate(-3 540 1180)"><rect x="160" y="760" width="760" height="860" fill="#f6efe0" ${sw(10)}/></g>`;
   s+=necker(400,1050,.55,0,OUT,9)+(lt>A(49)-A(41)?crystal(700,1330,.9):'');
   s+=chFlag(800,830,150*cl((lt-(A(45)-A(41)))/.3)+.001);
   s+=sticker(380,1500,'LOUIS NECKER',66,WHITE,OUT,-4,(lt-(A(46)-A(41)))/.3);
   return s+counterBox(540,1800,'1832','',cl((lt-(A(48)-A(41)))/.3),YEL)}},
 // Y a la mayoría le sale primero desde arriba:
 {at:A(51)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(60)-A(51),1.05,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.3);
   s+=necker(540,1050,1.35,1);
   return s+tag(540,1560,'LA MAYORÍA: ARRIBA',78,YEL,-3,(lt-(A(54)-A(51)))/.3)}},
 // estamos acostumbrados a ver las cajas así, encima de la mesa.
 {at:A(60)-.08,tr:'slide',cam:[[0,1.0,540,1200],[A(71)-A(60),1.05,540,1200]],draw:(lt)=>{let s=bg('#3a4a5a');
   s+=table(540,1520,1)+necker(470,1300,.75,1);
   s+=person(Object.assign({},FAM[0],{x:860,y:1900,s:.8,smile:1,look:-1}));
   s+=arrow([820,1080],[560,1210],cl((lt-(A(63)-A(60)))/.4),RED,22);
   return s+tag(330,880,'DESDE ARRIBA',72,YEL,-4,(lt-(A(65)-A(60)))/.3)}},
 // Mándaselo al grupo… y que cada uno diga:
 {at:A(71)-.08,tr:'iris',cam:[[0,1,540,1200],[A(79)-A(71),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=person(Object.assign({},FAM[0],{x:200,y:1900,s:.6,smile:1}))+person(Object.assign({},FAM[1],{x:540,y:1900,s:.6,smile:1}))+person(Object.assign({},FAM[2],{x:880,y:1900,s:.6,smile:1}));
   s+=tag(200,1330,'ARRIBA',64,YEL,-6,(lt-(A(76)-A(71)))/.3)+tag(540,1300,'ABAJO',64,'#7ad0ff',4,(lt-(A(77)-A(71)))/.3)+tag(880,1330,'ARRIBA',64,YEL,6,(lt-(A(78)-A(71)))/.3);
   return s+phone(540,880,.55,lt/.35,'ENVIAR')}},
 // ¿arriba o abajo? → bucle
 {at:A(79)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
