// PV109 · Ilusión del lápiz de goma (rubber pencil illusion).
// Coger un boli/lápiz cerca de un extremo y agitarlo arriba y abajo: parece que se dobla.
// Explicación de James Pomerantz (Rice University, Houston, Texas), 1983, Perception & Psychophysics: el ojo y el cerebro suman instantáneas sucesivas en una curva;
// según esa teoría, aves e insectos, que procesan más imágenes por segundo, verían una línea recta. Estudios de 2007 (Journal of Vision) matizan el papel de los movimientos oculares.
// Fuentes: Live Science («How does the rubber pencil illusion work?»), Thaler et al. 2007 (Journal of Vision), Pomerantz 1983 (Perception & Psychophysics).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['boli','punta','así…','arriba','abajo,','dobla','goma!','tieso.','ojos','vídeo','continuo:','imágenes','sueltas,','cerebro','curva.','Texas','1983.','mosca,','segundo,','recto','Hazlo','alguien','goma…'];
const HOOK={end:A(13)-.05,y:110,lines:[['TU BOLI ES',WHITE,120],['DE GOMA',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(14),.3,10],[A(66),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0';
function room(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#2f5d8a"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#356894"/>`).join('');
  return s+`<rect x="-200" y="1780" width="1480" height="500" fill="#7a5034" ${sw(8)}/>`}
// boli horizontal sujeto por la izquierda en (hx,hy). bend: amplitud de la curva; off: desplazamiento vertical; ph: fase
function penPts(hx,hy,L,bend,off,ph){const pts=[];for(let i=0;i<=24;i++){const u=i/24;const y=hy+off*u+bend*Math.sin(ph-u*2.4)*u*u;pts.push([hx+u*L,y])}return pts}
function penPath(pts){return pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}
function pen(hx,hy,L,bend,off,ph,op=1){const pts=penPts(hx,hy,L,bend,off,ph);const d=penPath(pts);const e=pts[pts.length-1],q=pts[pts.length-2];
  const a=Math.atan2(e[1]-q[1],e[0]-q[0])*180/Math.PI;
  return `<g opacity="${op}"><path d="${d}" fill="none" stroke="${OUT}" stroke-width="58" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffd23f" stroke-width="42" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="#ffe680" stroke-width="10" stroke-linecap="round" transform="translate(0,-10)"/>
  <g transform="translate(${e[0]},${e[1]}) rotate(${a})"><path d="M-10 -24 L46 0 L-10 24Z" fill="#f1d3a0" ${sw(7)}/><path d="M28 -8 L46 0 L28 8Z" fill="${OUT}"/></g></g>`}
function fist(hx,hy,s=1){return `<g transform="translate(${hx},${hy}) scale(${s})"><path d="M-120 60 L-520 420 L-380 560 L-20 160Z" fill="#e2393b" ${sw(10)}/>
  <rect x="-120" y="-90" width="170" height="190" rx="60" fill="${SK}" ${sw(10)}/>${[0,1,2,3].map(k=>`<rect x="-112" y="${-80+k*44}" width="70" height="42" rx="20" fill="${SK}" ${sw(6)}/>`).join('')}
  <rect x="-20" y="-110" width="110" height="46" rx="23" fill="${SK}" ${sw(8)}/></g>`}
// boli de goma animado: oscila arriba y abajo
function rubber(hx,hy,L,amp=1,sp=7){const ph=T*sp;const off=Math.sin(ph)*160*amp;let s='';
  for(let k=3;k>=1;k--){const p2=ph-k*.35;s+=pen(hx,hy,L,170*amp,Math.sin(p2)*160*amp,p2,.12*(4-k))}
  return s+pen(hx,hy,L,170*amp,off,ph)+fist(hx,hy,1)}
function fly(x,y,s){const w=Math.sin(T*60)*20;return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="-120" cy="-60" rx="150" ry="70" fill="#dff2ff" opacity=".8" ${sw(6)} transform="rotate(${-30+w} -20 -20)"/><ellipse cx="120" cy="-60" rx="150" ry="70" fill="#dff2ff" opacity=".8" ${sw(6)} transform="rotate(${30-w} 20 -20)"/>
  <ellipse cx="0" cy="60" rx="90" ry="140" fill="#3a3a4a" ${sw(9)}/>${[0,1,2].map(k=>`<path d="M-80 ${40+k*45} H80" stroke="#5a5a6a" stroke-width="10"/>`).join('')}
  <circle cx="0" cy="-90" r="80" fill="#3a3a4a" ${sw(9)}/><circle cx="-58" cy="-110" r="52" fill="#c0303a" ${sw(7)}/><circle cx="58" cy="-110" r="52" fill="#c0303a" ${sw(7)}/>
  ${[[-70,-125],[-45,-95],[-70,-90],[-40,-130],[70,-125],[45,-95],[70,-90],[40,-130]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ff6a70"/>`).join('')}</g>`}
function film(x,y,n,p){let s=`<g transform="translate(${x},${y})"><rect x="-470" y="-130" width="940" height="260" fill="#1a1424" ${sw(6)}/>`;
  for(let i=0;i<12;i++)s+=`<rect x="${-455+i*78}" y="-120" width="40" height="22" fill="#fff" opacity=".8"/><rect x="${-455+i*78}" y="98" width="40" height="22" fill="#fff" opacity=".8"/>`;
  for(let i=0;i<n;i++){const q=cl(p*n-i);if(q<=0)continue;const fx=-400+i*200;const off=Math.sin(i*1.3)*40;
    s+=`<g transform="translate(${fx},0) scale(${back(q)})"><rect x="-85" y="-85" width="170" height="170" fill="#fffaf0" ${sw(5)}/><path d="M-70 ${-off*.2} L70 ${off}" stroke="#e0a000" stroke-width="16" stroke-linecap="round"/><circle cx="-70" cy="${-off*.2}" r="16" fill="${SK}" ${sw(4)}/></g>`}
  return s+'</g>'}
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3a7bd5',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:SK,hair:'#d8a040',hs:'long',fem:true,coat:'#e8892e',cs:'sweater',pants:'#2a2a3a'},o));
const PROF=o=>person(Object.assign({skin:'#f1c4a0',hair:'#9a9a9a',hs:'short',coat:'#fff',cs:'labcoat',pants:'#3a3a4a',glasses:true,beard:true},o));
const HOOKSC=(lt)=>room()+rubber(300,1330,620,1)+exclaim(880,760,(lt-.6)/.3,'!');

const SCENES=[
 {at:0,cam:[[0,1.2,570,1200],[A(13)-.2,1.12,570,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(13)-.08,tr:'flash',cam:[[0,1.2,570,1200],[A(20)-A(13),1.12,570,1200]],draw:(lt)=>room()+rubber(300,1330,620,1.15,9)+UST(560,1640,'¡DE GOMA!',cl((lt-.2)/.3),RED,130,-6)},
 {at:A(20)-.1,tr:'slide',cam:[[0,1.2,570,1200],[A(25)-A(20),1.12,570,1200]],draw:(lt)=>{let s=room()+pen(300,1330,620,0,0,0)+fist(300,1330,1);
   s+=`<g transform="translate(610,1470)"><rect x="-380" y="-40" width="760" height="80" fill="#f4e2b0" ${sw(7)}/>${Array.from({length:20},(_,i)=>`<path d="M${-360+i*38} -40 V${i%5?-15:5}" ${sw(4)}/>`).join('')}</g>`;
   return s+sticker(560,1650,'SIGUE RECTO',110,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(25)-.1,tr:'zoom',cam:[[0,1.0,540,1100],[A(32)-A(25),1.06,540,1100]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2);
   s+=`<g transform="translate(540,900) scale(1.4)"><path d="M-160 0 Q0 -120 160 0 Q0 120 -160 0Z" fill="#fff" ${sw(9)}/><circle r="56" fill="#3a7bd5" ${sw(6)}/><circle r="24" fill="${OUT}"/><circle cx="-16" cy="-18" r="10" fill="#fff"/></g>`;
   const no=lt>A(27)-A(25)-.1;s+=`<g transform="translate(540,1350)"><rect x="-220" y="-130" width="440" height="260" rx="30" fill="#3a3a4a" ${sw(9)}/><circle cx="0" cy="0" r="80" fill="#1a1424" ${sw(7)}/><circle cx="150" cy="-80" r="20" fill="${RED}" opacity="${.5+.5*Math.sin(T*8)}"/></g>`;
   if(no)s+=`<path d="M260 1150 L820 1550 M820 1150 L260 1550" stroke="${RED}" stroke-width="40" stroke-linecap="round" opacity="${cl((lt-(A(27)-A(25)))/.2)}"/>`;
   return s+sticker(540,1720,'NO ES UN VÍDEO',100,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(32)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(35)-A(32),1.05,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+film(540,1100,5,cl(lt/1.2));
   return s+sticker(540,1600,'IMÁGENES SUELTAS',96,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(35)-.1,tr:'zoom',cam:[[0,1.2,570,1200],[A(43)-A(35),1.12,570,1200]],draw:(lt)=>{let s=room();
   for(let k=0;k<7;k++){const ph=k/6*Math.PI-Math.PI/2;s+=pen(300,1330,620,170,Math.sin(ph)*160,ph,.28)}
   const c=cl((lt-(A(42)-A(35)))/.4);
   s+=pen(300,1330,620,170,0,0,1)+fist(300,1330,1);
   if(c>0)s+=`<path d="M930 1110 Q1020 1330 930 1550" fill="none" stroke="${YEL}" stroke-width="18" stroke-dasharray="30 20" opacity="${c}"/>`;
   s+=`<g transform="translate(880,860) scale(.4)"><path d="M-200 40 Q-240 -120 -100 -170 Q0 -240 110 -170 Q240 -130 210 30 Q230 140 100 150 Q0 200 -100 150 Q-230 150 -200 40Z" fill="#ff9ab0" ${sw(14)}/></g>`;
   return s+sticker(560,1650,c>0?'¡UNA CURVA!':'TU CEREBRO LAS JUNTA',c>0?110:84,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(43)-.1,tr:'iris',cam:[[0,1.0,540,1200],[A(51)-A(43),1.06,540,1200]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,700,.25);
   s+=PROF({x:360,y:1850,s:1.0,smile:.7,arms:[60,120],elbows:[20,-30],look:.4});
   s+=`<g transform="translate(780,1180) scale(.55)">${pen(-300,0,600,170*Math.sin(T*7),0,T*7)}</g>`;
   return s+sticker(540,780,'TEXAS · 1983',110,YEL,OUT,-3,(lt-(A(46)-A(43)))/.3)}},
 {at:A(51)-.1,tr:'flash',cam:[[0,1.0,540,1100],[A(63)-A(51),1.12,540,1050]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1050,'#fff',.2,16,T*.3)+fly(540,1050,1.6);
   return s+sticker(540,1720,lt<A(58)-A(51)?'LO MEJOR…':'MUCHAS MÁS IMÁGENES',lt<A(58)-A(51)?110:86,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(63)-.1,tr:'zoom',cam:[[0,1.2,570,1200],[A(70)-A(63),1.12,570,1200]],draw:(lt)=>{const off=Math.sin(T*7)*160;let s=room()+pen(300,1330+off*.2,620,0,off,0)+fist(300,1330+off*.2,1);
   s+=`<g transform="translate(900,880) scale(.35)">${fly(0,0,1)}</g>`;
   return s+sticker(560,1650,'LA MOSCA LO VE RECTO',90,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(70)-.1,tr:'zoom',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F1({x:690,y:1820,s:.55,smile:1,arms:[60,120],elbows:[20,-20],look:.5})+F2({x:930,y:1820,s:.55,shock:1,arms:[60,120],elbows:[20,-20],look:-.5,flip:true});
   return s+sticker(540,800,'¿ES DE GOMA?',110,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(80)-.08,tr:'zoom',cam:[[0,1.2,570,1200],[3,1.12,570,1200]],draw:(lt)=>HOOKSC(lt+.6)},
];
