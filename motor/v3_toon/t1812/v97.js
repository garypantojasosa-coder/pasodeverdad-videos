// PV97 · El dedo anular que no se levanta (mano plana, dedo corazón doblado debajo).
// El índice (extensor del índice) y el meñique (extensor del meñique) tienen extensor propio; el anular depende del extensor común de los dedos,
// unido al del corazón por conexiones intertendinosas (juncturae tendinum). Con el corazón flexionado, su tendón queda tenso y frena al anular.
// Fuentes: anatomía estándar (Gray's Anatomy, extensor digitorum / juncturae tendinum); scienceinsights.org; I'm a Scientist (UK).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['dedo','levantar.','corazón','anular.','mueve?','fuerza.','tendón','propio','músculo','atados','bandas.','abajo.','Mándaselo','grupo…','levantado.'];
const HOOK={end:A(9)-.05,y:110,lines:[['HAY UN DEDO QUE',WHITE,112],['NO PODRÁS LEVANTAR',YEL,112]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(35),.4,12],[A(69),.3,8]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const SK='#f1c4a0';
const TABLE=()=>`<rect x="-200" y="-200" width="1480" height="2320" fill="url(#g_wood)"/>`+[0,1,2,3,4,5,6,7].map(i=>`<path d="M-200 ${200+i*230} Q540 ${170+i*230+Math.sin(i)*30} 1280 ${210+i*230}" stroke="#4a2e1a" stroke-width="6" fill="none" opacity=".5"/>`).join('');
// mano derecha vista desde arriba. o: fold(0..1 corazón doblado), lift:{t,i,r,p}, trem (anular), glow, xray, pull
function finger(x,by,rot,len,w,lift,trem,col,xray,tcol){
  const lo=70*lift,sc=1+.25*lift,tr=trem?Math.sin(T*42)*3*trem:0;
  let g='';
  if(lift>0)g+=`<g transform="translate(${x},${by}) rotate(${rot})"><rect x="${-w/2}" y="${-len}" width="${w}" height="${len}" rx="${w/2}" fill="#000" opacity="${.28*lift}"/></g>`;
  g+=`<g transform="translate(${x},${by}) rotate(${rot+tr}) translate(0,${-lo}) scale(${sc})">`;
  g+=`<rect x="${-w/2}" y="${-len}" width="${w}" height="${len+60}" rx="${w/2}" fill="${col}" ${sw(9)} ${xray?'fill-opacity=".55"':''}/>`;
  if(!xray){g+=`<rect x="${-w*.3}" y="${-len+10}" width="${w*.6}" height="${w*.62}" rx="${w*.25}" fill="#ffe3d0" ${sw(5)}/>`;
    g+=`<path d="M${-w*.28} ${-len*.62} q${w*.28} 8 ${w*.56} 0 M${-w*.28} ${-len*.3} q${w*.28} 8 ${w*.56} 0" fill="none" stroke="#b07a5a" stroke-width="5" stroke-linecap="round"/>`}
  if(xray&&tcol)g+=`<path d="M0 60 L0 ${-len+30}" stroke="${tcol}" stroke-width="16" stroke-linecap="round"/>`;
  return g+'</g>'}
function hand(cx,cy,s,o={}){
  const L=o.lift||{},f=o.fold||0,col=o.xray?'#9fd0ff':SK;
  let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  if(o.glow)g+=`<ellipse cx="42" cy="-300" rx="90" ry="220" fill="${YEL}" opacity="${.35+.2*Math.sin(T*6)}" filter="url(#glow)"/>`;
  // manga y muñeca
  g+=`<path d="M-150 180 L150 180 L170 760 L-170 760Z" fill="${col}" ${sw(9)} ${o.xray?'fill-opacity=".55"':''}/><path d="M-185 420 L185 420 L205 800 L-205 800Z" fill="#3ab0a0" ${sw(9)}/><path d="M-185 450 H185" stroke="${OUT}" stroke-width="5" opacity=".4"/>`;
  const tc=o.xray?{i:'#3ad66b',p:'#3ad66b',r:RED,m:RED,t:'#3ad66b'}:{};
  g+=finger(-122,-120,-4,300,80,L.i||0,0,col,o.xray,tc.i);
  const ml=lerp(330,60,ease(f));g+=finger(-40,-140,0,ml,84,0,0,col,o.xray&&f<.5,tc.m);
  g+=finger(44,-138,3,312,82,L.r||0,o.trem||0,col,o.xray,tc.r);
  g+=finger(124,-110,9,240,70,L.p||0,0,col,o.xray,tc.p);
  g+=finger(-190,90,-55,230,88,L.t||0,0,col,o.xray,tc.t);
  // palma (dorso)
  g+=`<path d="M-200 -150 Q-210 210 -150 240 L150 240 Q210 200 200 -140 Q180 -175 0 -175 Q-180 -175 -200 -150Z" fill="${col}" ${sw(10)} ${o.xray?'fill-opacity=".55"':''}/>`;
  if(!o.xray)g+=[-122,-40,44,124].map(x=>`<path d="M${x-22} -120 q22 -14 44 0" fill="none" stroke="#c98a6a" stroke-width="6" stroke-linecap="round"/>`).join('');
  if(f>.5)g+=`<path d="M-82 -150 Q-40 -205 2 -150" fill="${col}" ${sw(8)} ${o.xray?'fill-opacity=".55"':''}/>`;
  if(o.xray){ // tendones en el dorso
    [[-122,tc.i],[-40,tc.m],[44,tc.r],[124,tc.p]].forEach(([x,c])=>{g+=`<path d="M${x*.5} 600 Q${x*.7} 200 ${x} -140" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>`});
    const bp=o.bands||0;if(bp>0)g+=`<g opacity="${bp}"><path d="M-30 -20 L36 30 M50 -10 L116 40" stroke="#ff9a9a" stroke-width="14" stroke-linecap="round"/><path d="M-30 -20 L36 30 M50 -10 L116 40" stroke="${OUT}" stroke-width="3" fill="none"/></g>`;
    if(o.pull)g+=arrow([20,-60],[0,330],o.pull,YEL,22);
  }
  return g+'</g>'}
const ok=(x,y,p)=>p>0?`<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="60" fill="#3ad66b" ${sw(8)}/><path d="M-26 2 L-6 24 L28 -20" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>`:'';
const no=(x,y,p)=>p>0?`<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="60" fill="${RED}" ${sw(8)}/><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="#fff" stroke-width="16" stroke-linecap="round"/></g>`:'';
const motion=(x,y,p)=>p>0?`<g opacity="${cl(p)}"><path d="M${x-50} ${y} q-20 -30 0 -60 M${x+50} ${y} q20 -30 0 -60" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`:'';
const YOU=o=>person(Object.assign({skin:SK,hair:'#6a3a1a',hs:'wavy',coat:'#3ab0a0',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#f3d0b0',hair:'#d8a040',hs:'long',fem:true,coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a'},o));
const HOOKHAND=(lt)=>TABLE()+hand(540,1300,1.25,{fold:1,trem:1,glow:1,lift:{r:.15+.1*Math.sin(T*20)}})+exclaim(830,880,(lt-.2)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.1,540,1200],[A(9)-.2,1.0,540,1200]],draw:(lt)=>HOOKHAND(lt)},
 {at:A(9)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3.6,1.08,540,1150]],draw:(lt)=>{const f=cl((lt-(A(16)-A(9)))/1.0);
   return TABLE()+hand(540,1300,1.2,{fold:f})+(f>0&&f<1?arrow([700,900],[600,1000],cl(f*2),YEL,20):'')+sticker(540,1720,'DOBLA EL CORAZÓN',100,YEL,OUT,-3,(lt-(A(16)-A(9)))/.3)}},
 {at:A(22)-.1,tr:'flash',cam:[[0,1.1,500,1250],[2.4,1.0,540,1200]],draw:(lt)=>{const p=cl((lt-(A(24)-A(22)))/.4);
   return TABLE()+hand(540,1300,1.2,{fold:1,lift:{t:p}})+motion(250,1300,p)+ok(250,1100,(lt-(A(25)-A(22)))/.3)+sticker(540,1720,'PULGAR: FÁCIL',100,YEL,OUT,-3,(lt-(A(25)-A(22)))/.3)}},
 {at:A(26)-.1,tr:'slide',cam:[[0,1.15,470,1100],[2,1.05,470,1100]],draw:(lt)=>{const p=cl((lt-(A(27)-A(26)))/.4);
   return TABLE()+hand(540,1300,1.2,{fold:1,lift:{i:p}})+motion(394,880,p)+ok(394,720,(lt-(A(28)-A(26)))/.3)+sticker(540,1720,'ÍNDICE: FÁCIL',100,YEL,OUT,3,(lt-(A(28)-A(26)))/.3)}},
 {at:A(29)-.1,tr:'flash',cam:[[0,1.15,610,1100],[2,1.05,610,1100]],draw:(lt)=>{const p=cl((lt-(A(30)-A(29)))/.4);
   return TABLE()+hand(540,1300,1.2,{fold:1,lift:{p:p}})+motion(690,950,p)+ok(700,780,(lt-(A(31)-A(29)))/.3)+sticker(540,1720,'MEÑIQUE: FÁCIL',100,YEL,OUT,-3,(lt-(A(31)-A(29)))/.3)}},
 {at:A(32)-.1,tr:'zoom',cam:[[0,1.25,560,1050],[3,1.1,560,1100]],draw:(lt)=>{const tr=cl((lt-(A(34)-A(32)))/.3);
   return TABLE()+hand(540,1300,1.2,{fold:1,trem:tr,glow:1,lift:{r:tr*(.12+.08*Math.sin(T*25))}})+no(600,760,(lt-(A(37)-A(32)))/.3)+UST(540,1640,'¡NO SE MUEVE!',(lt-(A(37)-A(32)))/.3,RED,100,-6)+sticker(540,820,'AHORA, EL ANULAR',84,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(40)-.1,tr:'slide',cam:[[0,1.0,540,1250],[1.6,1.08,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+floor(1650,'g_wood');
   s+=F1({x:540,y:1880,s:1.0,grit:1,sweat:1,tremble:1,arms:[150,150],elbows:[-110,-110],angry:1});
   return s+sticker(540,820,'NO ES FUERZA',120,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:A(45)-.1,tr:'iris',cam:[[0,1.05,540,1200],[3.2,1.0,540,1200]],draw:(lt)=>{const b=cl((lt-(A(66)-A(45)))/.4);
   let s=sky('g_lab')+lampCone(540,150,600,.25)+hand(540,1300,1.15,{xray:1,bands:b});
   s+=sticker(260,820,'TENDÓN PROPIO',64,'#3ad66b',OUT,-4,(lt-(A(52)-A(45)))/.3);
   if(lt>A(56)-A(45))s+=sticker(760,820,'COMPARTIDO',64,RED,'#fff',4,(lt-(A(59)-A(45)))/.3);
   return s+sticker(540,1720,'ATADOS POR BANDAS',90,YEL,OUT,-3,(lt-(A(66)-A(45)))/.3)}},
 {at:A(70)-.1,tr:'flash',cam:[[0,1.0,540,1200],[2.6,1.1,560,1150]],draw:(lt)=>{const f=cl(lt/.6);
   return sky('g_lab')+lampCone(540,150,600,.25)+hand(540,1300,1.15,{xray:1,bands:1,fold:f,pull:cl((lt-(A(75)-A(70)))/.6)})+sticker(540,1720,'TIRA HACIA ABAJO',100,YEL,OUT,3,(lt-(A(75)-A(70)))/.3)}},
 {at:A(80)-.1,tr:'slide',cam:[[0,1,540,1000],[1.9,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F2({x:700,y:1820,s:.55,smile:1,arms:[20,120],elbows:[10,40],look:-.5})+F3({x:900,y:1820,s:.55,smile:1,arms:[20,120],elbows:[10,40],look:-.5});
   return s+sticker(540,800,'A TU GRUPO',100,YEL,OUT,3,(lt-.4)/.3)}},
 {at:A(84)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.1,540,1200]],draw:(lt)=>HOOKHAND(lt+1)+(lt>A(93)-A(84)?yesno(540,1700,(lt-(A(93)-A(84)))/.3):sticker(540,1700,'¿ALGUIEN PUEDE?',100,YEL,OUT,-3,(lt-.3)/.3))},
];
