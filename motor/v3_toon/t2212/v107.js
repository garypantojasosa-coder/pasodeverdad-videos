// PV107 · Círculo con una mano y cuadrado con la otra a la vez (acoplamiento bimanual).
// Las dos manos tienden a copiar el movimiento: el círculo se vuelve cuadrado o el cuadrado redondo.
// Las dos mitades del cerebro se unen por el cuerpo calloso (~200 millones de fibras). Pacientes con callosotomía (operación contra la epilepsia)
// dibujan figuras distintas con cada mano mucho mejor (Franz, Eliassen, Ivry y Gazzaniga, 1996, Psychological Science).
// Fuentes: Franz et al. 1996 (ivrylab.berkeley.edu), PMC3218756 (revisión de acoplamiento bimanual), Psychological Science.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['círculo','mano…','cuadrado','otra.','vez.','puedes?','cuadrado…','redondo.','torpeza:','mitades','cerebro','puente','millones','fibras,','copian','loco:','cortaron','operación…','sí','distintas','Mándaselo','aguanta','más…'];
const HOOK={end:A(15)-.05,y:110,lines:[['CÍRCULO Y CUADRADO',WHITE,104],['A LA VEZ',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(18),.3,10],[A(59),.3,10]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0',SK2='#c98a5a';
function desk(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#b9794a"/>`;
  for(let i=0;i<9;i++)s+=`<path d="M-200 ${300+i*200} Q540 ${260+i*200+(i%2?30:-30)} 1280 ${310+i*200}" fill="none" stroke="#a5683c" stroke-width="10"/>`;
  s+=`<rect x="50" y="760" width="460" height="600" rx="10" fill="#fffaf0" ${sw(8)} transform="rotate(-3 280 1060)"/>`;
  s+=`<rect x="570" y="760" width="460" height="600" rx="10" fill="#fffaf0" ${sw(8)} transform="rotate(3 800 1060)"/>`;
  return s}
// punto de la figura: m=0 círculo perfecto, m=1 cuadrado perfecto
function fig(cx,cy,R,m,th){const c=Math.cos(th),s=Math.sin(th);const r=R*lerp(1,1/Math.max(Math.abs(c),Math.abs(s)),m);return [cx+r*c,cy+r*s]}
function trace(cx,cy,R,m,prog,col,w=14,ph=-Math.PI/2){const n=Math.max(2,Math.floor(120*prog));let d='';for(let i=0;i<=n;i++){const th=ph+i/120*Math.PI*2;const p=fig(cx,cy,R,m,th);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}
// mano con boli: la punta del boli en (x,y)
function penHand(x,y,flip,skin=SK,sleeve='#3a7bd5'){const f=flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${f},1)"><path d="M60 -150 L260 520 L460 520 L220 -190Z" fill="${sleeve}" ${sw(10)}/>
  <path d="M0 0 L-12 -40 L12 -40Z" fill="${OUT}"/><rect x="-14" y="-300" width="28" height="262" rx="8" fill="#ffd23f" ${sw(7)} transform="rotate(18 0 0)"/>
  <ellipse cx="110" cy="-120" rx="120" ry="105" fill="${skin}" ${sw(10)}/><rect x="10" y="-110" width="120" height="44" rx="22" fill="${skin}" ${sw(8)} transform="rotate(-30 70 -90)"/>
  <rect x="25" y="-170" width="110" height="40" rx="20" fill="${skin}" ${sw(8)}/><path d="M150 -160 q30 20 20 60" fill="none" stroke="#c98a6a" stroke-width="6"/></g>`}
// las dos manos dibujando: prog 0..1, mL y mR deformación
function drawing(prog,mL,mR,cL='#2f80ff',cR='#e2393b'){let s=desk();
  s+=trace(280,1060,170,mL,prog,cL)+trace(800,1060,170,mR,prog,cR);
  const th=-Math.PI/2+prog*Math.PI*2;const pL=fig(280,1060,170,mL,th),pR=fig(800,1060,170,mR,th);
  s+=penHand(pL[0],pL[1],true)+penHand(pR[0],pR[1],false,SK2,'#e8892e');
  return s}
function brainTop(x,y,s,cut=0,glow=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-20 -300 Q-260 -320 -300 -60 Q-320 220 -120 300 Q-40 320 -20 260Z" fill="#ff9ab0" ${sw(10)}/>`;
  g+=`<path d="M20 -300 Q260 -320 300 -60 Q320 220 120 300 Q40 320 20 260Z" fill="#ffb0c4" ${sw(10)}/>`;
  g+=`<path d="M-230 -150 q60 40 120 0 M-260 40 q70 -40 150 10 M-200 190 q50 -30 110 0 M230 -150 q-60 40 -120 0 M260 40 q-70 -40 -150 10 M200 190 q-50 -30 -110 0" fill="none" stroke="#c9587a" stroke-width="10" stroke-linecap="round"/>`;
  // puente (cuerpo calloso)
  g+=`<rect x="-110" y="-60" width="220" height="120" rx="30" fill="${YEL}" ${sw(8)}/>`;
  for(let i=0;i<6;i++){const yy=-40+i*16;g+=`<path d="M-100 ${yy} H100" stroke="#e0a000" stroke-width="5" stroke-dasharray="20 10" stroke-dashoffset="${-T*120*(i%2?1:-1)}"/>`}
  if(glow>0)g+=`<rect x="-130" y="-80" width="260" height="160" rx="40" fill="none" stroke="#fff" stroke-width="${10+6*Math.sin(T*10)}" opacity="${glow}"/>`;
  if(cut>0){g+=`<rect x="-30" y="-90" width="60" height="180" fill="#1a1424" opacity="${cut}"/><path d="M-70 -110 L70 110 M70 -110 L-70 110" stroke="${RED}" stroke-width="26" stroke-linecap="round" opacity="${cut}"/>`}
  return g+'</g>'}
const F1=o=>person(Object.assign({skin:SK2,hair:'#1a1a1a',hs:'short',coat:'#3a7bd5',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:SK,hair:'#d8a040',hs:'long',fem:true,coat:'#e8892e',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>{const pr=(0.5+T*0.4)%1;return drawing(pr,.38+.1*Math.sin(T*3),.45)+exclaim(540,700,(lt-.6)/.3,'?')};

const SCENES=[
 {at:0,cam:[[0,1.12,540,1060],[A(15)-.2,1.0,540,1080]],draw:(lt)=>HOOKSC(lt)},
 {at:A(15)-.08,tr:'flash',cam:[[0,1.0,540,1080],[A(19)-A(15),1.06,540,1080]],draw:(lt)=>{let s=drawing(1,.45,.5);
   return s+UST(540,1640,'¡NO PUEDES!',cl((lt-(A(17)-A(15)))/.3),RED,120,-6)}},
 {at:A(19)-.1,tr:'zoom',cam:[[0,1.25,280,1060],[A(25)-A(19),1.35,280,1060]],draw:(lt)=>{const m=eo(cl((lt-.4)/1.2));let s=desk()+trace(280,1060,170,0,1,'#cfd8e6',10)+trace(280,1060,170,m*.85,1,'#2f80ff',16);
   return s+sticker(300,1430,'CÍRCULO → CUADRADO',72,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(25)-.1,tr:'slide',cam:[[0,1.25,800,1060],[A(29)-A(25),1.35,800,1060]],draw:(lt)=>{const m=1-eo(cl((lt-.4)/1.2))*.8;let s=desk()+trace(800,1060,170,1,1,'#f0c8c8',10)+trace(800,1060,170,m,1,'#e2393b',16);
   return s+sticker(780,1430,'CUADRADO → REDONDO',72,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(29)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(32)-A(29),1.06,540,1150]],draw:(lt)=>{let s=desk();
   s+=F1({x:540,y:1900,s:1.1,shock:.7,arms:[40,140],elbows:[30,-30],look:0});
   return s+sticker(540,780,'NO ES TORPEZA',110,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(32)-.1,tr:'iris',cam:[[0,1.0,540,1100],[A(47)-A(32),1.1,540,1080]],draw:(lt)=>{const g=cl((lt-(A(42)-A(32)))/.4);let s=sky('g_lab')+rays(540,1080,'#fff',.15,16,T*.3)+brainTop(540,1080,1.3,0,g);
   s+=txt(330,1580,'IZQ.',70,'#fff','Anton',10)+txt(750,1580,'DER.',70,'#fff','Anton',10);
   if(g>0)s+=arrow([540,700],[540,950],g,YEL,22);
   return s+(lt>A(44)-A(32)?sticker(540,1720,'MILLONES DE FIBRAS',90,YEL,OUT,-3,(lt-(A(44)-A(32)))/.3):sticker(540,1720,'2 MITADES + 1 PUENTE',90,YEL,OUT,3,(lt-.1)/.3))}},
 {at:A(47)-.1,tr:'zoom',cam:[[0,1.0,540,1060],[A(52)-A(47),1.08,540,1060]],draw:(lt)=>{const pr=(lt*.6)%1;let s=drawing(pr,.5,.5);
   s+=`<g transform="translate(540,780) scale(.36)">${brainTop(0,0,1,0,1)}</g>`+arrow([450,820],[320,900],1,YEL,16)+arrow([630,820],[760,900],1,YEL,16);
   return s+sticker(540,1500,'SE COPIAN',110,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(52)-.1,tr:'flash',cam:[[0,1.0,540,1100],[A(65)-A(52),1.12,540,1080]],draw:(lt)=>{const c=cl((lt-(A(59)-A(52)))/.4);let s=sky('g_lab')+lampCone(540,120,600,.25)+brainTop(540,1080,1.3,c,0);
   if(lt<A(59)-A(52))return s+sticker(540,1720,'LO MÁS LOCO…',100,YEL,OUT,3,(lt-.1)/.3);
   return s+UST(540,700,'PUENTE CORTADO',c,RED,100,-6)+sticker(540,1720,'OPERACIÓN REAL',96,YEL,OUT,-3,(lt-(A(62)-A(52)))/.3)}},
 {at:A(65)-.1,tr:'zoom',cam:[[0,1.0,540,1080],[A(73)-A(65),1.06,540,1080]],draw:(lt)=>{const pr=Math.min(1,.3+lt/1.8);let s=drawing(pr,0,1,'#2a9a4a','#2a9a4a');
   s+=`<g transform="translate(540,770) scale(.34)">${brainTop(0,0,1,1,0)}</g>`;
   return s+UST(540,1560,'¡SÍ PUEDEN!',cl((lt-1.2)/.3),'#2a9a4a',120,-6)}},
 {at:A(73)-.1,tr:'zoom',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F2({x:680,y:1820,s:.55,smile:1,arms:[60,120],elbows:[20,-20],look:.5})+F3({x:930,y:1820,s:.55,shock:.6,arms:[60,120],elbows:[20,-20],look:-.5,flip:true});
   return s+sticker(540,800,'¿QUIÉN AGUANTA MÁS?',96,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(81)-.08,tr:'zoom',cam:[[0,1.0,540,1080],[3,1.1,540,1060]],draw:(lt)=>HOOKSC(lt+.6)},
];
