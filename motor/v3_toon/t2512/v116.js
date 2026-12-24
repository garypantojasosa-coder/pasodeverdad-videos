// PV116 · Los ojos de los renos cambian de color: dorados en verano, azules en invierno.
// El tapetum lucidum (capa reflectante detrás de la retina) refleja oro en verano y azul profundo en invierno. Hipótesis de los autores: meses de oscuridad
// con la pupila dilatada suben la presión del ojo, las fibras de colágeno del tapetum se aprietan y reflejan luz azul; mejor visión en penumbra.
// Fuentes: Stokkan, Folkow, Dukes, Neveu, Hogg, Siefken, Dakin, Jeffery (2013) «Shifting mirrors: adaptive changes in retinal reflections to winter darkness in Arctic reindeer», Proc. R. Soc. B 280: 20132451 (UCL y Univ. de Tromsø);
// National Geographic (Ed Yong, 29-10-2013) «Why are reindeer eyes golden in summer but blue in winter?»; UiT «Rudolph's eyes turn blue for Christmas».
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const A=i=>WORDS[i].s;
const KEY=['ojos','color.','verano','dorados…','invierno,','azules.','Navidad:','2013.','Ártico,','noche.','pupilas','meses','hincha…','espejo','retina','aprieta.','oro:','azul.','penumbra.','Rodolfo','nariz…','ojos.'];
const HOOK={end:A(8)-.05,y:110,lines:[['LOS OJOS DE LOS RENOS',WHITE,100],['CAMBIAN DE COLOR',YEL,128]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(15),.3,8],[A(62),.3,10],[A(69),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const GOLD='#ffb21f',BLUE='#2f8cff';
function mixc(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));const A_=h(a),B=h(b);return '#'+A_.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')}
function antlers(col='#e8dcc0'){return `<path d="M220 -390 Q200 -470 150 -510 M200 -445 L150 -450 M175 -480 L130 -470 M240 -390 Q270 -480 330 -520 M268 -455 L315 -445 M295 -490 L345 -480" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M220 -390 Q200 -470 150 -510 M200 -445 L150 -450 M175 -480 L130 -470 M240 -390 Q270 -480 330 -520 M268 -455 L315 -445 M295 -490 L345 -480" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round"/>`}
function rd(x,y,s,o={}){const ph=o.ph||0;const lg=o.walk===false?0:Math.sin(T*8+ph)*22;let g=`<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><ellipse cx="0" cy="6" rx="200" ry="22" fill="#000" opacity=".2"/>`;
  [[-110,lg],[-60,-lg],[80,-lg],[130,lg]].forEach(([lx,a])=>{g+=`<g transform="rotate(${a} ${lx} -150)"><rect x="${lx-16}" y="-160" width="32" height="160" rx="12" fill="#8a6a4a" ${sw(7)}/></g>`});
  g+=`<ellipse cx="0" cy="-200" rx="180" ry="85" fill="${o.fur||'#9a7a5a'}" ${sw(9)}/><ellipse cx="0" cy="-170" rx="120" ry="40" fill="#e8dcc0"/>`;
  g+=`<path d="M140 -240 L200 -340 L250 -330 L210 -220Z" fill="${o.fur||'#9a7a5a'}" ${sw(8)}/>`+antlers();
  g+=`<ellipse cx="250" cy="-350" rx="70" ry="44" fill="${o.fur||'#9a7a5a'}" ${sw(8)}/>`;
  g+=o.eye?`<circle cx="240" cy="-365" r="${26+4*Math.sin(T*6)}" fill="${o.eye}" opacity=".5"/><circle cx="240" cy="-365" r="13" fill="${o.eye}" ${sw(4)}/>`:`<circle cx="240" cy="-365" r="10" fill="${OUT}"/>`;
  g+=o.nose?`<circle cx="318" cy="-342" r="${30+4*Math.sin(T*8)}" fill="#ff5a5a" opacity=".45"/><circle cx="314" cy="-342" r="20" fill="#ff2a2a" ${sw(5)}/>`:`<circle cx="312" cy="-340" r="16" fill="${OUT}"/>`;
  return g+'</g>'}
// cabeza de reno de frente-perfil en primer plano con un ojo grande: col = color del brillo, pup = 0..1 pupila abierta, sw_ = hinchazón
function rhead(x,y,s,col,pup=.4,swl=0,nose=false){const er=120*(1+swl*.12);let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<g transform="translate(-420,250) scale(1.4)">${antlers()}</g>`;
  g+=`<path d="M-330 -60 Q-380 -220 -260 -300 L-300 -470 L-170 -330 Q60 -420 250 -250 Q420 -120 430 60 Q440 220 300 260 Q100 300 -100 240 Q-330 160 -330 -60Z" fill="#9a7a5a" ${sw(12)}/>`;
  g+=`<path d="M160 80 Q330 60 420 120 Q440 220 300 250 Q170 260 120 190Z" fill="#c9a882" ${sw(9)}/>`;
  g+=nose?`<circle cx="410" cy="120" r="${70+6*Math.sin(T*8)}" fill="#ff5a5a" opacity=".45"/><circle cx="405" cy="118" r="48" fill="#ff2a2a" ${sw(8)}/>`:`<ellipse cx="400" cy="120" rx="40" ry="30" fill="${OUT}"/>`;
  g+=`<circle cx="-20" cy="-60" r="${er+26}" fill="${col}" opacity=".35"/><circle cx="-20" cy="-60" r="${er}" fill="#fff" ${sw(12)}/>`;
  g+=`<circle cx="-20" cy="-60" r="${er*.86}" fill="${col}"/><circle cx="-20" cy="-60" r="${er*(.25+pup*.55)}" fill="${OUT}"/>`;
  g+=`<circle cx="-20" cy="-60" r="${er*(.25+pup*.55)*.7}" fill="${col}" opacity=".55"/><circle cx="-60" cy="-105" r="${er*.16}" fill="#fff"/>`;
  return g+'</g>'}
function summer(x0,x1){return `<rect x="${x0}" y="-200" width="${x1-x0}" height="2320" fill="#9fdcff"/>`+`<circle cx="${(x0+x1)/2+120}" cy="420" r="110" fill="#ffe46b" ${sw(10)}/>`+`<rect x="${x0}" y="1450" width="${x1-x0}" height="900" fill="#6fcf5a"/>`}
function winter(x0,x1){let s=`<rect x="${x0}" y="-200" width="${x1-x0}" height="2320" fill="#14183a"/>`;for(let i=0;i<30;i++)s+=`<circle cx="${x0+((i*97)%(x1-x0))}" cy="${100+(i*173)%800}" r="${3+i%3*2}" fill="#fff" opacity=".8"/>`;
  return s+`<rect x="${x0}" y="1450" width="${x1-x0}" height="900" fill="#dfe9f6"/>`}
function snowland(night){let s=sky(night?'g_night':'g_polar');if(night)s+=stars(60,900,3)+moon(860,330,90);
  s+=mountains(1150,'#c9d8ea',true,2,1,1)+`<rect x="-200" y="1400" width="1480" height="900" fill="#eef4fb"/>`;
  s+=pine(-20,1500,1.2,'#1f5a3a',true)+pine(1080,1520,1.3,'#1f5a3a',true);return s+snow(50,120,5)}
// corte del ojo: fibras del espejo (tapetum) con separación gap
function eyeCut(x,y,gap,col){let s=`<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="380" fill="#fff" ${sw(12)}/><path d="M-380 0 A380 380 0 0 1 -330 -190" fill="none"/>`;
  s+=`<ellipse cx="-360" cy="0" rx="40" ry="150" fill="#bfe6ff" ${sw(8)}/>`;
  s+=`<path d="M200 -320 A380 380 0 0 1 200 320" fill="none" stroke="#ff9a9a" stroke-width="40"/>`;
  for(let i=0;i<7;i++){const dx=250+i*gap;if(dx>370)break;s+=`<path d="M${dx} -260 Q${dx+40} 0 ${dx} 260" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round"/>`}
  return s+'</g>'}
function lichen(x,y){return `<g transform="translate(${x},${y})">`+[[-40,0],[0,-20],[40,4],[10,20]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="26" fill="#b8d86a" ${sw(5)}/>`).join('')+'</g>'}
const HOOKSC=(lt)=>{const c=Math.floor(T/1.1)%2?BLUE:GOLD;let s=sky('g_spot')+rays(540,1150,c,.25,18,T*.15);
  s+=rhead(500,1300,1.1,c,.45);
  return s+txt(260,1720,'VERANO',96,GOLD,'Anton',14)+txt(820,1720,'INVIERNO',96,BLUE,'Anton',14)+arrow([420,1690],[640,1690],1,WHITE,18)};

const SCENES=[
 {at:0,cam:[[0,1.12,540,1250],[A(8)-.2,1.0,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(8)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(16)-A(8),1.05,540,1200]],draw:(lt)=>{const pW=cl((lt-(A(12)-A(8)))/.3);let s=summer(-200,540)+winter(540,1280)+`<path d="M540 -200 V2120" ${sw(12)}/>`;
   s+=rhead(290,1150,.62,GOLD,.25)+(pW>0?rhead(800,1150,.62,BLUE,.8):'');
   return s+sticker(290,1650,'DORADOS',100,GOLD,OUT,-4,(lt-(A(11)-A(8)))/.3)+sticker(800,1650,'AZULES',100,BLUE,WHITE,4,(lt-(A(15)-A(8)))/.3)}},
 {at:A(16)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(32)-A(16),1.08,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,640,.2);
   s+=paper(540,1080,560,660,-3,[.9,.8,.95,.7,.85,.6,.9,.75,.8],'PROC. R. SOC. B',RED,cl((lt-(A(23)-A(16)))/.3));
   s+=person({x:200,y:1820,s:.8,cs:'labcoat',coat:'#f4f4f4',skin:'#f1c4a0',hair:'#6a4a2a',hs:'short',smile:.6,arms:[150,20]});
   s+=person({x:880,y:1820,s:.8,cs:'labcoat',coat:'#f4f4f4',skin:'#f6d2b8',hair:'#e8c66a',hs:'long',fem:true,smile:.6,flip:true,arms:[150,20]});
   s+=lt<A(22)-A(16)-.1?UST(540,700,'NO ES UN CUENTO',cl((lt-.1)/.3),RED,110,-6):'';
   return s+sticker(540,700,'LONDRES + NORUEGA',90,YEL,OUT,3,(lt-(A(26)-A(16)))/.3)+UST(540,1450,'2013',cl((lt-(A(31)-A(16)))/.3),RED,150,-8)}},
 {at:A(32)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(41)-A(32),1.07,540,1220]],draw:(lt)=>{let s=snowland(true)+rd(300+lt*30,1650,.85,{eye:BLUE})+rd(720+lt*30,1690,.7,{ph:1.4,eye:BLUE,fur:'#8a6a4a'});
   s+=clockFace(540,820,120,(T*30)%12,(T*360)%60);
   return s+sticker(540,1080,'CASI TODO NOCHE',100,YEL,OUT,-3,(lt-(A(38)-A(32)))/.3)}},
 {at:A(41)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(48)-A(41),1.1,540,1200],[A(52)-A(41),1.18,540,1200]],draw:(lt)=>{const p=.3+.7*cl((lt-.3)/1.2);const h=cl((lt-(A(49)-A(41)))/.6);let s=sky('g_night')+stars(60,900,3);
   s+=rhead(560,1250,1.2,BLUE,p,h);
   s+=sticker(540,1700,'MESES ABIERTAS',100,YEL,OUT,3,(lt-(A(44)-A(41)))/.3);
   return s+UST(820,800,'SE HINCHA',h,RED,90,8)}},
 {at:A(52)-.1,tr:'iris',cam:[[0,1.0,540,1150],[A(63)-A(52),1.05,540,1150]],draw:(lt)=>{const g=lerp(40,18,cl((lt-(A(61)-A(52)))/.6));let s=sky('g_lab')+eyeCut(540,1150,g,'#ffd23f');
   s+=sticker(820,760,'ESPEJO',90,YEL,OUT,4,(lt-(A(54)-A(52)))/.3)+arrow([800,820],[830,1000],cl((lt-(A(54)-A(52)))/.3),RED,18);
   return s+sticker(540,1700,'SE APRIETA',110,YEL,OUT,-3,(lt-(A(62)-A(52)))/.3)}},
 {at:A(63)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(70)-A(63),1.06,540,1150]],draw:(lt)=>{const late=lt>A(68)-A(63)-.1;const col=late?BLUE:GOLD;let s=sky('g_lab')+eyeCut(540,1150,18,late?'#8ab8ff':'#ffd23f');
   s+=arrow([-50,900],[720,1120],1,WHITE,22)+arrow([720,1180],[60,1420],cl((lt-.3)/.3),col,30);
   s+=!late?UST(300,1560,'ORO',cl((lt-(A(66)-A(63)))/.3),GOLD,140,-8)+(lt>A(67)-A(63)?`<path d="M180 1480 L420 1640 M420 1480 L180 1640" stroke="${RED}" stroke-width="22" stroke-linecap="round"/>`:''):UST(300,1560,'AZUL',1,BLUE,150,-8);
   return s}},
 {at:A(70)-.1,tr:'slide',cam:[[0,1.05,540,1250],[A(78)-A(70),1.0,540,1250]],draw:(lt)=>{let s=snowland(true)+`<rect x="-200" y="-200" width="1480" height="2320" fill="#000" opacity=".35"/>`;
   s+=lichen(780,1640)+rd(460,1660,1.1,{walk:false,eye:BLUE});
   return s+sticker(540,1000,'VEN MEJOR EN LA PENUMBRA',78,YEL,OUT,3,(lt-(A(72)-A(70)))/.3)}},
 {at:A(78)-.1,tr:'zoom',cam:[[0,1,540,1150],[A(91)-A(78),1.05,540,1150]],draw:(lt)=>{let s=snowland(true)+phone(270,1150,.85,lt/.35,'ENVIAR')+rd(740,1680,.9,{walk:false,nose:true,eye:BLUE,flip:true});
   s+=sticker(540,760,'¿SOLO LA NARIZ?',100,YEL,OUT,-3,(lt-(A(84)-A(78)))/.3);
   return s+UST(740,1050,'¡Y LOS OJOS!',cl((lt-(A(88)-A(78)))/.3),BLUE,90,6)}},
 {at:A(91)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.1,540,1250]],draw:(lt)=>HOOKSC(lt+.6)},
];
