// PV85 · ¿Por qué no puedes hacerte cosquillas tú solo? El cerebelo predice la sensación de tu propio movimiento y la atenúa.
// Experimento de Blakemore, Wolpert y Frith (UCL, Londres): robot movido por la persona; con un retraso de décimas de segundo vuelve a hacer cosquillas.
// Fuentes: UCL News (Why can't I tickle myself?), Scientific American (Why can't a person tickle himself?), Blakemore et al., NeuroReport 2000 (PubMed 10943682)
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const KEY=['cosquillas','solo','Ahora','Nada','cerebro','mano','sabe','sentir','volumen','dedo','mejor','Londres','robot','tardaba','décimas','segundo','sí','sentían','Mándaselo','muchas','intente'];
const HOOK={end:TW('Nada')-.05,y:110,lines:[['INTENTA',WHITE,120],['HACERTE COSQUILLAS',YEL,104],['TÚ SOLO… ¡AHORA!',WHITE,104]]};
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[TW('sí',1),.5,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const YOU=o=>person(Object.assign({skin:'#f1c4a0',hair:'#6a3a1a',hs:'wavy',coat:'#3ab0a0',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const FRIEND=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const SCI=o=>person(Object.assign({skin:'#f0caa6',hair:'#4a3a2a',hs:'bun',fem:true,coat:'#f4f4f4',cs:'labcoat',pants:'#3a4a6a',glasses:true},o));
// mano que señala con el índice (apunta hacia la derecha)
function hand(x,y,s,rot,wig=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-200" y="-34" width="130" height="68" fill="#3ab0a0" ${sw(8)}/><path d="M-80 -40 Q-80 -60 -50 -60 L40 -50 Q60 -48 58 -30 L${150+Math.sin(T*25)*wig} ${-30+Math.cos(T*25)*wig} Q180 -26 176 -8 Q172 6 150 6 L60 4 L60 40 Q40 56 -50 52 Q-80 50 -80 30Z" fill="#f1c4a0" ${sw(7)}/><path d="M60 4 Q80 20 60 40" fill="none" ${sw(5)}/></g>`}
function brain(x,y,s,glow=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;if(glow)g+=`<circle r="330" fill="#ff9ad0" opacity="${.25*glow}" filter="url(#glow2)"/>`;
  g+=`<path d="M-240 40 Q-290 -60 -220 -140 Q-200 -240 -90 -240 Q-20 -300 60 -250 Q170 -280 220 -180 Q300 -120 260 -10 Q290 90 200 140 Q160 220 60 200 Q-20 250 -100 200 Q-220 210 -240 40Z" fill="#ff9ac0" ${sw(10)}/>`;
  g+=`<path d="M0 -250 Q-30 -100 10 40 Q30 120 0 200 M-200 -100 Q-120 -80 -140 0 Q-160 60 -80 90 M-60 -200 Q-20 -150 -80 -110 M140 -200 Q80 -140 140 -90 Q200 -40 150 30 M80 100 Q140 120 190 90 M-200 60 Q-160 120 -100 120" fill="none" stroke="#c85a8a" stroke-width="10" stroke-linecap="round"/>`;
  g+=`<path d="M60 190 Q90 260 70 330 L20 330 Q30 260 10 200Z" fill="#ff9ac0" ${sw(8)}/><path d="M120 150 Q200 160 220 120 Q260 150 220 200 Q160 230 110 200Z" fill="#e87aa8" ${sw(7)}/>`;
  return g+'</g>'}
function slider(x,y,s,v){const h=600;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="${-h/2-60}" width="180" height="${h+120}" rx="40" fill="#2a2a36" ${sw(9)}/><rect x="-14" y="${-h/2}" width="28" height="${h}" rx="14" fill="#111"/><rect x="-14" y="${h/2-h*v}" width="28" height="${h*v}" rx="14" fill="${v>.4?'#3ad66b':RED}"/><rect x="-70" y="${h/2-h*v-30}" width="140" height="60" rx="16" fill="#e8ecf0" ${sw(7)}/></g>`}
function feather(x,y,s,rot){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0 0 Q60 -120 20 -300 Q-60 -160 0 0Z" fill="#fffdf2" ${sw(7)}/><path d="M0 0 Q20 -150 20 -300" fill="none" stroke="#c8c0ae" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<path d="M${8+i*2} ${-60-i*45} l${i%2?30:-30} -24" stroke="#d8d0be" stroke-width="4"/>`).join('')}</g>`}
function robot(x,y,s,ang,lag=0){// brazo robótico con pluma; ang en grados
  let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-30" width="300" height="80" rx="12" fill="#5a6a7a" ${sw(9)}/><rect x="-60" y="-120" width="120" height="100" rx="20" fill="#8a9aaa" ${sw(8)}/>`;
  g+=`<g transform="translate(0,-110) rotate(${-40+ang})"><rect x="-26" y="-320" width="52" height="320" rx="20" fill="#e8b830" ${sw(8)}/><circle r="40" fill="#5a6a7a" ${sw(7)}/><g transform="translate(0,-320) rotate(${100+ang*.6})"><circle r="34" fill="#5a6a7a" ${sw(7)}/><rect x="-22" y="-260" width="44" height="260" rx="18" fill="#e8b830" ${sw(8)}/><g transform="translate(0,-260)">${feather(0,0,.7,0)}</g></g></g>`;
  if(lag)g+=`<circle cx="160" cy="-200" r="56" fill="#fff" ${sw(7)}/><path d="M160 -236 V-200 L186 -186" fill="none" ${sw(7)}/>`;
  return g+'</g>'}
function lever(x,y,s,ang){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-30" width="180" height="70" rx="14" fill="#3a3a44" ${sw(8)}/><g transform="rotate(${ang})"><rect x="-12" y="-200" width="24" height="200" fill="#c8ccd4" ${sw(6)}/><circle cy="-210" r="40" fill="${RED}" ${sw(7)}/></g></g>`}
function bigben(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-700" width="180" height="700" fill="#c8a868" ${sw(9)}/><rect x="-110" y="-860" width="220" height="180" fill="#d8b878" ${sw(9)}/><circle cy="-770" r="70" fill="#fffdf2" ${sw(7)}/><path d="M0 -770 V-820 M0 -770 L30 -760" ${sw(6)}/><path d="M-110 -860 L0 -1060 L110 -860Z" fill="#4a5a4a" ${sw(9)}/>`+[0,1,2,3,4].map(i=>`<rect x="-60" y="${-620+i*120}" width="30" height="70" fill="#4a3a2a" ${sw(4)}/><rect x="30" y="${-620+i*120}" width="30" height="70" fill="#4a3a2a" ${sw(4)}/>`).join('')+`</g>`}
function qmarks(n=4,seed=0){let s='';for(let i=0;i<n;i++){const u=((T*.7+i/n+rnd(i+seed))%1);s+=`<g transform="translate(${200+rnd(i+seed)*680},${1500-u*500})" opacity="${1-u}">${txt(0,0,'?',120,YEL,'Anton',14)}</g>`}return s}
function laughLines(x,y){let s='';for(let i=0;i<3;i++){const u=((T*2+i/3)%1);s+=txt(x+(i-1)*140,y-u*120,'JA',70+i*10,YEL,'Anton',12).replace('<text','<text opacity="'+(1-u)+'"')}return s}
function room(){return sky('g_wallw')+`<rect x="720" y="980" width="260" height="300" fill="#9fd4ff" ${sw(9)}/><path d="M850 980 V1280 M720 1130 H980" ${sw(7)}/>`+floor(1600,'g_wood')}
function lab(){return sky('g_lab')+lampCone(540,200,560,.5)+floor(1600,'g_floor')+`<rect x="40" y="1380" width="1000" height="40" fill="#c8ccd4" ${sw(8)}/>`}
// tú intentando hacerte cosquillas (brazos hacia la tripa)
const SELF=(o={})=>YOU(Object.assign({x:540,y:1880,s:.95,arms:[-8+Math.sin(T*14)*4,-8+Math.sin(T*14+1)*4],elbows:[-110,-110],look:0,noBlink:true},o));

const SCENES=[
 {at:0,cam:[[0,1.3,540,1400],[TW('Nada')-.1,1.2,540,1400]],draw:(lt)=>{let s=room()+SELF({grit:1});
   return s+exclaim(800,950,(lt-.2)/.3,'?')}},
 {at:TW('Nada')-.08,tr:'zoom',cam:[[0,1.5,540,1300],[TW('No')-TW('Nada'),1.4,540,1300]],draw:(lt)=>{let s=room()+SELF({droop:1,eyes:'squint'});
   return s+sticker(540,780,'¿NADA?',130,YEL,OUT,-4,(lt-.1)/.3)}},
 {at:TW('No')-.1,tr:'slide',cam:[[0,1.0,540,1300],[1.8,1.08,540,1300]],draw:(lt)=>{let s=room();
   s+=YOU({x:380,y:1880,s:.85,smile:1,tear:1,tremble:1,noBlink:true,eyes:'closed',arms:[150,150],elbows:[40,40]})+FRIEND({x:760,y:1880,s:.85,smile:1,flip:true,arms:[70,20],elbows:[-60,10]});
   return s+laughLines(380,1000)+sticker(540,820,'SÍ TIENES COSQUILLAS',86,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('cerebro')-.2,tr:'iris',cam:[[0,1.2,540,1250],[1.6,1.05,540,1250]],draw:(lt)=>{let s=sky('g_night')+rays(540,1250,'#ffc8e8',.15,18,T*.3)+brain(540,1250,1.4,1);
   return s+sticker(540,1620,'TU CEREBRO',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('antes')-.1,tr:'slide',cam:[[0,1.0,540,1250],[2.6,1.06,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,3)+brain(380,1050,.75,.6);
   const hx=lerp(260,560,ease((lt-.3)/1.2));s+=hand(hx,1550,1.5,0);
   s+=arrow([520,1050],[800,1450],(lt-.2)/.6,YEL,20);
   s+=`<g transform="translate(800,1500)"><circle r="${90+Math.sin(T*6)*6}" fill="none" stroke="${YEL}" stroke-width="10" stroke-dasharray="20 16"/></g>`;
   return s+sticker(540,820,'YA SABE LO QUE VAS A SENTIR',64,YEL,OUT,-3,(lt-(TW('ya')-TW('antes')+.1))/.3)}},
 {at:TW('baja')-.2,tr:'zoom',cam:[[0,1.1,540,1250],[1.4,1.0,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,3)+brain(330,1250,.7,.4);
   const v=lerp(.95,.1,ease((lt-.2)/.8));s+=slider(780,1250,1.1,v);
   return s+txt(780,1700,Math.round(v*100)+'%',110,v>.4?'#3ad66b':RED,'Anton',18)+sticker(540,820,'LE BAJA EL VOLUMEN',86,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Por')-.1,tr:'flash',cam:[[0,1.05,540,1300],[2.6,1.12,500,1300]],draw:(lt)=>{let s=room()+qmarks(5,2);
   s+=YOU({x:420,y:1880,s:.9,smile:lt>1.6?1:.2,shock:lt>1.6?0:.5,tremble:lt>1.6?1:0,noBlink:true,eyes:lt>1.6?'closed':null,look:.6,arms:[lt>1.6?150:20,lt>1.6?150:20],elbows:[30,30]});
   const hx=lerp(1200,700,ease((lt-.6)/1));s+=hand(hx,1400,1,180,8);
   return s+(lt>1.6?laughLines(420,1000):'')+sticker(540,820,'¿DE DÓNDE VIENE EL DEDO?',68,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Pero')-.1,tr:'iris',cam:[[0,1.0,540,1150],[2,1.1,540,1150]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.7)+city(1500,'#6a7a8a',9,false,.7)+bigben(780,1600,.9)+floor(1600,'g_floor');
   s+=SCI({x:330,y:1880,s:.8,smile:.8,look:.5,arms:[20,120],elbows:[10,40]});
   return s+sticker(540,820,'¡LO MEJOR!',110,YEL,OUT,-3,(lt-.1)/.3)+sticker(540,980,'LONDRES',100,'#fff',OUT,3,(lt-(TW('Londres')-TW('Pero')+.1))/.3)}},
 {at:TW('pusieron')-.1,tr:'slide',cam:[[0,1.05,540,1250],[2.4,1.1,600,1250]],draw:(lt)=>{let s=lab()+robot(720,1400,.75,Math.sin(T*3)*10);
   s+=SCI({x:250,y:1880,s:.75,smile:.6,look:.7,arms:[20,80],elbows:[10,30]});
   return s+sticker(540,1700,'UN ROBOT CON PLUMA',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('movido')-.1,tr:'iris',cam:[[0,1.0,540,1300],[2,1.06,540,1300]],draw:(lt)=>{let s=lab();const a=Math.sin(T*3)*25;
   s+=YOU({x:280,y:1880,s:.8,look:.6,eyes:'squint',arms:[20,50],elbows:[10,60]})+lever(470,1370,.9,a)+robot(820,1400,.75,a);
   s+=`<path d="M470 1400 Q620 1500 760 1420" fill="none" stroke="#222" stroke-width="10"/>`;
   return s+sticker(540,1700,'LO MUEVES TÚ',100,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('tardaba')-.4,tr:'zoom',cam:[[0,1.15,620,1300],[2,1.05,600,1300]],draw:(lt)=>{let s=lab();const a=Math.sin(T*3)*25,a2=Math.sin((T-.3)*3)*25;
   s+=YOU({x:280,y:1880,s:.8,look:.6,shock:.4,noBlink:true,arms:[20,50],elbows:[10,60]})+lever(470,1370,.9,a)+robot(820,1400,.75,a2,1);
   return s+sticker(540,1700,'CON RETRASO',100,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,1560,'DÉCIMAS DE SEGUNDO',72,'#fff',OUT,3,(lt-(TW('décimas')-TW('tardaba')+.4))/.3)}},
 {at:TW('sí',1)-.1,tr:'flash',cam:[[0,1.2,500,1300],[1.4,1.05,540,1300]],draw:(lt)=>{let s=lab()+rays(400,1200,'#fff6c8',.15,16,T*.5);const a=Math.sin(T*6)*25,a2=Math.sin((T-.3)*6)*25;
   s+=YOU({x:300,y:1880,s:.85,smile:1,tear:1,tremble:1,eyes:'closed',noBlink:true,arms:[150,60],elbows:[40,60]})+robot(820,1400,.75,a2,1);
   return s+laughLines(300,1000)+UST(560,1640,'¡COSQUILLAS!',(lt-.2)/.3,RED,120,-8)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[1.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=FRIEND({x:800,y:1820,s:.85,smile:1,tremble:.6,arms:[20,120],elbows:[10,40],look:-.5});
   return s+sticker(540,780,'AL QUE TIENE COSQUILLAS',70,YEL,OUT,3,(lt-.4)/.3)}},
 {at:TW('dile')-.1,tr:'flash',cam:[[0,1.2,540,1400],[1.5,1.3,540,1400]],draw:(lt)=>{let s=room()+SELF({grit:1});
   return s+sticker(540,1690,'¡INTÉNTALO!',120,YEL,OUT,-3,(lt-.2)/.3)}},
];
