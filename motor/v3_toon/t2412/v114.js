// PV114 · Con un dedo en la frente no se puede levantar de la silla.
// Sentado recto, espalda contra el respaldo, pies en el suelo, sin usar las manos: para levantarse hay que echar el tronco y la cabeza hacia delante
// para llevar el centro de gravedad encima de los pies; si un dedo frena la cabeza, las piernas solas no pueden.
// Fuentes: Science Buddies / Scientific American («Balancing Challenges»: levantarse de la silla y centro de masa); Cobb y Darling, «Bet You Can!» («Bet You Can Keep A Friend In A Chair With One Finger!», recogido en la colección de demostraciones de Física de la Universidad de Iowa, 1J11.40).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['dedo','frente…','levantar','silla.','cena.','recto,','respaldo','pies','suelo.','sin','empujar.','manos.','No','puede.','cabeza','delante,','peso','encima','avanza…','bastan.','fuerte','cuñado…','frente.'];
const HOOK={end:A(14)-.05,y:110,lines:[['UN SOLO DEDO',WHITE,130],['Y NO SE LEVANTA',YEL,118]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(50),.35,12],[A(77),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0';
const FX=570,FY=1790,SC=.78; // silla
function rot(p,L){const a=L*Math.PI/180;return [p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)]}
function hipOf(o){const up=(o.rise||0)*26+(o.tremble?Math.abs(Math.sin(T*38))*6:0);return [-150,-520-up]}
// punto del cuerpo (coordenadas del tronco) → pantalla
function bodyPt(x,y,s,o,p){const h=hipOf(o);const r=rot(p,o.lean||0);return [x+(h[0]+r[0])*s,y+(h[1]+r[1])*s]}
function sitter(x,y,s,o={}){const L=o.lean||0,sk=o.skin||SK,coat=o.coat||'#2a8a4a',pants=o.pants||'#2a2a3a',hr=o.hair||'#3a2a1a';
  const h=hipOf(o);const up=-520-h[1];
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  // silla
  g+=`<rect x="-250" y="-1060" width="44" height="620" rx="14" fill="#8a5a34" ${sw(9)}/><rect x="-200" y="-450" width="34" height="450" fill="#8a5a34" ${sw(8)}/><rect x="110" y="-450" width="34" height="450" fill="#8a5a34" ${sw(8)}/><rect x="-250" y="-480" width="410" height="44" rx="12" fill="#a8703e" ${sw(9)}/>`;
  // piernas
  g+=`<rect x="60" y="${-560-up*.3}" width="90" height="${520+up*.3}" rx="30" fill="${pants}" ${sw(9)}/><ellipse cx="150" cy="-26" rx="95" ry="36" fill="#2a1a14" ${sw(8)}/>`;
  g+=`<rect x="-220" y="${-570-up}" width="380" height="100" rx="46" fill="${pants}" ${sw(9)}/>`;
  // tronco + cabeza
  g+=`<g transform="translate(${h[0]},${h[1]}) rotate(${L})"><rect x="-90" y="-430" width="180" height="450" rx="70" fill="${coat}" ${sw(10)}/>`;
  g+=`<rect x="-20" y="-490" width="60" height="80" fill="${sk}" ${sw(8)}/>`;
  g+=`<circle cx="20" cy="-590" r="120" fill="${sk}" ${sw(10)}/><path d="M-100 -560 Q-120 -730 20 -720 Q130 -720 140 -640 Q60 -680 0 -650 Q-40 -600 -60 -540Z" fill="${hr}" ${sw(9)}/>`;
  g+=`<path d="M136 -600 L168 -560 L134 -552" fill="${sk}" ${sw(7)}/><circle cx="80" cy="-610" r="${o.shut?3:13}" fill="${OUT}"/><path d="M58 -650 q26 ${o.strain?14:-10} 50 0" fill="none" ${sw(7)}/>`;
  g+=o.strain?`<path d="M80 -520 h44" ${sw(8)}/>`:`<path d="M84 -526 q24 14 44 0" fill="none" ${sw(7)}/>`;
  g+=`<ellipse cx="-20" cy="-590" rx="22" ry="34" fill="${sk}" ${sw(7)}/>`;
  if(o.sweat)g+=`<path d="M-60 -720 q18 36 0 54 q-18 -18 0 -54Z" fill="#7fd0ff" ${sw(5)} transform="translate(0,${(T*70)%50})"/>`;
  g+=`</g>`;
  // brazo apoyado en el muslo
  const sh=[h[0]+rot([10,-380],L)[0],h[1]+rot([10,-380],L)[1]];const hand=o.handsUp?[sh[0]+60,sh[1]-120]:[90,-600-up];const el=[(sh[0]+hand[0])/2-30,(sh[1]+hand[1])/2+40];
  g+=`<path d="M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${hand[0]} ${hand[1]}" fill="none" stroke="${OUT}" stroke-width="74" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${hand[0]} ${hand[1]}" fill="none" stroke="${coat}" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hand[0]+20}" cy="${hand[1]}" r="38" fill="${sk}" ${sw(8)}/>`;
  if(o.cog!=null){const c=rot([0,-200],L);const cx=h[0]+c[0],cy=h[1]+c[1];const ok=cx>40;
    g+=`<rect x="40" y="-14" width="230" height="28" rx="12" fill="#3ad66b" opacity=".85" ${sw(5)}/>`;
    g+=`<path d="M${cx} ${cy} L${cx} -10" stroke="${ok?'#3ad66b':RED}" stroke-width="12" stroke-dasharray="26 18"/><circle cx="${cx}" cy="${cy}" r="40" fill="#fff" ${sw(8)}/><path d="M${cx} ${cy-40} A40 40 0 0 1 ${cx+40} ${cy} L${cx} ${cy}Z M${cx} ${cy+40} A40 40 0 0 1 ${cx-40} ${cy} L${cx} ${cy}Z" fill="${OUT}"/>`}
  return g+'</g>'}
function forehead(x,y,s,o){return bodyPt(x,y,s,o,[128,-650])}
// brazo de otra persona que entra por la derecha con el índice
function poke(px,py,s=1,sk='#c98a5a',sleeve='#e8443a',push=0){return `<g transform="translate(${px+push},${py}) scale(${s})"><rect x="160" y="-70" width="900" height="140" rx="40" fill="${sleeve}" ${sw(10)}/><rect x="40" y="-62" width="170" height="124" rx="50" fill="${sk}" ${sw(9)}/><rect x="-10" y="-62" width="90" height="38" rx="19" fill="${sk}" ${sw(7)}/><path d="M80 -10 h70 M80 22 h70" stroke="#8a5a3a" stroke-width="6"/></g>`}
function dining(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#7a2a3a"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#86303f"/>`).join('');
  s+=`<path d="M-200 560 Q100 680 400 560 Q700 680 1000 560 Q1150 620 1300 560" fill="none" stroke="#1f7a3a" stroke-width="34"/>`+[0,1,2,3,4,5].map(i=>`<circle cx="${-60+i*230}" cy="${610+(i%2)*20}" r="20" fill="${['#ffd23f','#3aa0ff','#ff6b6b'][i%3]}" ${sw(5)}/>`).join('');
  return s+`<rect x="-200" y="1780" width="1480" height="500" fill="#5a3a26" ${sw(8)}/>`}
function table(){let s=`<rect x="-100" y="1500" width="1280" height="70" fill="#fff6e0" ${sw(9)}/><path d="M-100 1570 L1180 1570 L1180 1900 L-100 1900Z" fill="#d8282e" ${sw(9)}/>`;
  s+=`<ellipse cx="540" cy="1490" rx="160" ry="44" fill="#fff" ${sw(7)}/><path d="M430 1480 Q540 1370 650 1480Z" fill="#c9782e" ${sw(7)}/>`;
  s+=[[200,1470],[880,1470]].map(([x,y])=>`<path d="M${x-30} ${y-110} L${x+30} ${y-110} L${x+10} ${y-40} L${x+10} ${y} L${x-10} ${y} L${x-10} ${y-40}Z" fill="#fff8" ${sw(6)}/>`).join('');
  return s}
const CUN=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',glasses:true,must:'#3a2a1a',coat:'#2a8a4a',cs:'sweater',pants:'#2a2a3a'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8443a',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#d8a040',hs:'long',fem:true,coat:'#3a7bd5',cs:'sweater',pants:'#2a2a3a'},o));
function scenePoke(lt,o={}){const so=Object.assign({strain:true,tremble:true,sweat:true,rise:.25+.15*Math.sin(T*6)},o);const f=forehead(FX,FY,SC,so);
  return dining()+sitter(FX,FY,SC,so)+poke(f[0],f[1],SC)+(o.ex!==false?exclaim(860,1350,(lt-.5)/.3,'!'):'')}
const HOOKSC=(lt)=>scenePoke(lt);

const SCENES=[
 {at:0,cam:[[0,1.2,560,1200],[A(14)-.2,1.02,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(14)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(18)-A(14),1.06,540,1200]],draw:(lt)=>{let s=dining()+F1({x:250,y:1470,s:.7,smile:1,look:.5})+F2({x:830,y:1470,s:.7,smile:1,look:-.5})+table();
   return s+sticker(540,820,'PRUÉBALO EN LA CENA',96,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(18)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(34)-A(18),1.05,540,1220]],draw:(lt)=>{let s=dining()+sitter(FX,FY,SC,{});
   const p1=cl((lt-(A(24)-A(18)))/.3),p2=cl((lt-(A(29)-A(18)))/.3);
   s+=arrow([170,900],[330,1080],p1,YEL,24)+arrow([800,1500],[720,1700],p2,YEL,24);
   if(p2>0)return s+sticker(540,1640,'PIES EN EL SUELO',96,YEL,OUT,3,p2);
   return s+sticker(540,1640,'ESPALDA PEGADA',100,YEL,OUT,-3,p1)}},
 {at:A(34)-.1,tr:'zoom',cam:[[0,1.4,560,1080],[A(42)-A(34),1.45,560,1060]],draw:(lt)=>{const f=forehead(FX,FY,SC,{});const k=eo(cl(lt/.6));
   return dining()+sitter(FX,FY,SC,{})+poke(f[0]+(1-k)*500,f[1],SC)+UST(540,1380,'SIN EMPUJAR',cl((lt-(A(40)-A(34)))/.3),'#3ad66b',110,-6)}},
 {at:A(42)-.1,tr:'flash',cam:[[0,1.0,540,1200],[A(50)-A(42),1.1,520,1150]],draw:(lt)=>scenePoke(lt,{ex:false})+sticker(540,1640,'SIN USAR LAS MANOS',92,YEL,OUT,3,(lt-(A(46)-A(42)))/.3)},
 {at:A(50)-.08,tr:'zoom',cam:[[0,1.2,560,1200],[A(52)-A(50),1.25,560,1200]],draw:(lt)=>scenePoke(lt,{ex:false})+UST(540,1450,'¡NO PUEDE!',cl(lt/.25),RED,150,-8)},
 {at:A(52)-.1,tr:'iris',cam:[[0,1.0,540,1200],[A(60)-A(52),1.05,540,1200]],draw:(lt)=>{const L=40*eo(cl((lt-(A(55)-A(52)))/1.0));let s=dining()+sitter(FX,FY,SC,{lean:L,cog:1});
   return s+sticker(540,1640,'LA CABEZA, HACIA DELANTE',84,YEL,OUT,-3,(lt-(A(55)-A(52)))/.3)}},
 {at:A(60)-.1,tr:'slide',cam:[[0,1.0,540,1300],[A(69)-A(60),1.06,540,1300]],draw:(lt)=>{const r=cl((lt-(A(64)-A(60)))/.8);let s=dining()+sitter(FX,FY,SC,{lean:40,cog:1,rise:r*4,handsUp:false});
   return s+UST(820,1300,'✔',cl((lt-(A(65)-A(60)))/.3),'#3ad66b',170,0)+sticker(540,1640,'PESO ENCIMA DE LOS PIES',84,'#3ad66b',OUT,3,(lt-(A(62)-A(60)))/.3)}},
 {at:A(69)-.1,tr:'flash',cam:[[0,1.0,540,1250],[A(79)-A(69),1.06,540,1250]],draw:(lt)=>{const so={cog:1,strain:true,tremble:true,rise:.2};const f=forehead(FX,FY,SC,so);
   let s=dining()+sitter(FX,FY,SC,so)+poke(f[0],f[1],SC);
   return s+UST(280,1560,'✖',cl((lt-(A(72)-A(69)))/.3),RED,170,0)+sticker(540,1640,'LAS PIERNAS NO BASTAN',88,YEL,OUT,-3,(lt-(A(75)-A(69)))/.3)}},
 {at:A(79)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(85)-A(79),1.06,540,1200]],draw:(lt)=>{const so={strain:true,tremble:true,sweat:true,rise:.3,coat:'#3a3a3a',hair:'#1a1a1a'};const f=forehead(FX,FY,SC,so);
   let s=dining()+sitter(FX,FY,SC,so)+poke(f[0],f[1],SC*.8,'#f6c9a8','#ff7ab8');
   return s+sticker(540,1640,'DA IGUAL LA FUERZA',100,YEL,OUT,3,(lt-.2)/.3)}},
 {at:A(85)-.1,tr:'slide',cam:[[0,1,540,1150],[A(89)-A(85),1.05,540,1150]],draw:(lt)=>{let s=dining()+phone(300,1180,.9,lt/.35,'ENVIAR')+CUN({x:770,y:1800,s:.75,smile:.6,arms:[150,12],elbows:[-70,5],look:-.3});
   return s+sticker(540,800,'A TU CUÑADO',120,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(89)-.08,tr:'zoom',cam:[[0,1.02,540,1250],[3,1.12,560,1200]],draw:(lt)=>HOOKSC(lt+.6)},
];
