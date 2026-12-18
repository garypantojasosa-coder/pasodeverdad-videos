// PV99 · La salchicha flotante (floating finger / «Frankfurter illusion», W. L. Sharp 1928).
// Índices a 20–30 cm de los ojos, puntas casi tocándose, mirar a la pared del fondo: aparece un trozo de dedo flotando entre las puntas.
// Al mirar lejos, cada ojo ve los dedos desde un ángulo distinto (imágenes dobles) y el cerebro, al fusionarlas, forma ese «trozo». Si se enfoca, desaparece.
// Fuentes: Michael Bach, «Optical Illusions & Visual Phenomena» (Frankfurter Illusion); Scientific American («Seeing in Stereo»); Neuroscience for Kids (U. Washington).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['salchicha','flotando.','índices','palmo','puntas','pared','fondo.','ves?','salchichita','Sepáralos','flotando','magia.','ojo','ángulo','cerebro,','imágenes,','inventa','directamente…','desaparece.','Mándaselo','grupo…','visto?','¿Sí'];
const HOOK={end:A(11)-.05,y:110,lines:[['VAS A VER UNA',WHITE,112],['SALCHICHA FLOTANDO',YEL,112]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(42),.3,10]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const SK='#f1c4a0';
// pared del fondo (salón)
function room(blur=0){let s=`<g ${blur?'filter="url(#soft)"':''}><rect x="-200" y="-200" width="1480" height="2320" fill="#7fb0a8"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#8fc0b8"/>`).join('');
  s+=`<rect x="160" y="360" width="300" height="220" fill="#f6e7c8" ${sw(8)}/><path d="M190 540 L280 440 L340 500 L380 460 L430 540Z" fill="#3a8a5a"/><circle cx="400" cy="420" r="26" fill="#ffd23f"/>`;
  s+=`<rect x="640" y="300" width="220" height="300" fill="#e2393b" ${sw(8)}/><circle cx="750" cy="450" r="70" fill="#ffd23f" ${sw(6)}/>`;
  s+=`<rect x="-200" y="1700" width="1480" height="500" fill="#8a5a34" ${sw(8)}/></g>`;return s}
// manos en primera persona: índices horizontales con las puntas en x=540±gap
function hands(gap,y,o={}){const bl=o.blur?'filter="url(#soft)"':'';const dbl=o.double||0;
  const one=(side,dx,op)=>{const tip=540+side*gap+dx;const fx=tip+side*210;
    return `<g opacity="${op}"><path d="M${fx+side*40} ${y+60} L${fx+side*420} ${y+900} L${fx+side*120} ${y+1000} L${fx-side*80} ${y+110}Z" fill="#3ab0a0" ${sw(9)}/>`+
    `<rect x="${Math.min(tip,fx)-10}" y="${y-40}" width="${Math.abs(fx-tip)+60}" height="84" rx="42" fill="${SK}" ${sw(9)}/>`+
    `<rect x="${side<0?tip-34:tip-16}" y="${y-28}" width="50" height="58" rx="18" fill="#ffe3d0" ${sw(5)}/>`+
    `<rect x="${fx-120}" y="${y-30}" width="240" height="200" rx="70" fill="${SK}" ${sw(9)}/>`+[0,1,2].map(k=>`<path d="M${fx-side*100} ${y+60+k*44} q${side*60} 10 ${side*120} 0" fill="none" stroke="#c98a6a" stroke-width="6" stroke-linecap="round"/>`).join('')+`</g>`};
  let g=`<g ${bl}>`;if(dbl>0){g+=one(-1,-70*dbl,.45)+one(1,70*dbl,.45)+one(-1,70*dbl,.45)+one(1,-70*dbl,.45)}else g+=one(-1,0,1)+one(1,0,1);
  return g+'</g>'}
// la salchicha: trozo de dedo con dos puntas
function sausage(cx,y,len,op){if(op<=0)return'';const bob=Math.sin(T*3)*6;return `<g opacity="${op}" transform="translate(0,${bob})"><ellipse cx="${cx}" cy="${y}" rx="${len/2+50}" ry="70" fill="${YEL}" opacity=".35" filter="url(#glow)"/><rect x="${cx-len/2}" y="${y-40}" width="${len}" height="80" rx="40" fill="${SK}" ${sw(8)}/><rect x="${cx-len/2+10}" y="${y-26}" width="40" height="52" rx="16" fill="#ffe3d0" ${sw(4)}/><rect x="${cx+len/2-50}" y="${y-26}" width="40" height="52" rx="16" fill="#ffe3d0" ${sw(4)}/></g>`}
function eyeTop(x,y,look=0){return `<g transform="translate(${x},${y})"><circle r="70" fill="#fff" ${sw(8)}/><circle cx="${look*20}" cy="-34" r="26" fill="#3a7bd5" ${sw(5)}/><circle cx="${look*20}" cy="-40" r="12" fill="${OUT}"/></g>`}
function brain(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -120 -100 -170 Q0 -240 110 -170 Q240 -130 210 30 Q230 140 100 150 Q0 200 -100 150 Q-230 150 -200 40Z" fill="#ff9ab0" ${sw(10)}/><path d="M0 -200 Q-20 -40 0 160 M-140 -80 q40 30 80 0 M60 -110 q40 40 100 10 M-150 60 q50 -30 100 10 M50 60 q50 30 110 -10" fill="none" stroke="#c9587a" stroke-width="10" stroke-linecap="round"/></g>`}
const YOU=o=>person(Object.assign({skin:SK,hair:'#6a3a1a',hs:'wavy',coat:'#3ab0a0',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>room()+hands(80+Math.sin(T*1.5)*20,1250,{blur:1})+sausage(540,1250,300+Math.sin(T*1.5)*40,1)+exclaim(850,950,(lt-.4)/.3,'!');

const SCENES=[
 {at:0,cam:[[0,1.15,540,1250],[A(11)-.2,1.0,540,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(11)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[4.8,1.08,540,1250]],draw:(lt)=>{const g=lerp(200,20,eo(cl((lt-(A(25)-A(11)))/1.0)));
   let s=room()+hands(g,1250);
   if(lt>A(19)-A(11))s+=sticker(540,880,'A UN PALMO (20 CM)',90,YEL,OUT,-3,(lt-(A(19)-A(11)))/.3);
   return s+sticker(540,1700,lt<A(25)-A(11)?'LOS DOS ÍNDICES':'PUNTAS CASI TOCÁNDOSE',lt<A(25)-A(11)?100:84,YEL,OUT,3,(lt-.15)/.3)}},
 {at:A(30)-.1,tr:'flash',cam:[[0,1.0,540,1150],[3,1.12,620,700]],draw:(lt)=>{let s=room()+hands(20,1250,{blur:1,double:cl(lt/1.2)});
   s+=`<g transform="translate(750,450)"><circle r="${60+10*Math.sin(T*6)}" fill="none" stroke="${RED}" stroke-width="12"/><circle r="14" fill="${RED}"/></g>`;
   return s+sticker(540,1700,lt<A(35)-A(30)?'NO MIRES LOS DEDOS':'MIRA AL FONDO',100,YEL,OUT,-3,(lt-.15)/.3)}},
 {at:A(40)-.1,tr:'zoom',cam:[[0,1.3,540,1250],[3,1.15,540,1250]],draw:(lt)=>{const p=cl((lt-(A(42)-A(40)))/.4);
   return room()+hands(20,1250,{blur:1})+sausage(540,1250,220,p)+(p>0?UST(540,860,'¡AHÍ ESTÁ!',p,RED,110,-6):sticker(540,860,'¿LA VES?',120,YEL,OUT,3,(lt)/.3))}},
 {at:A(47)-.1,tr:'slide',cam:[[0,1.15,540,1250],[3.6,1.05,540,1200]],draw:(lt)=>{const g=lerp(20,150,eo(cl(lt/1.2)));
   return room()+hands(g,1250,{blur:1})+sausage(540,1250-cl(lt/1.2)*40,260,1)+sticker(540,1700,'¡FLOTA!',130,YEL,OUT,-3,(lt-(A(52)-A(47)))/.3)}},
 {at:A(57)-.1,tr:'flash',cam:[[0,1.05,540,1250],[1.2,1.0,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,4)+YOU({x:540,y:1880,s:1.0,smile:.6,arms:[40,40],elbows:[-60,-60],look:0});
   s+=`<g transform="translate(540,620) rotate(${Math.sin(T*3)*6})"><path d="M-110 80 L0 -200 L110 80Z" fill="#5a3aa0" ${sw(8)}/><circle cx="-20" cy="-60" r="14" fill="${YEL}"/><circle cx="30" cy="20" r="10" fill="${YEL}"/><path d="M-130 70 H130" ${sw(14)}/></g>`;
   return s+UST(540,1500,'NO ES MAGIA',(lt-.1)/.3,RED,120,-8)}},
 {at:A(60)-.1,tr:'iris',cam:[[0,1.0,540,1150],[3.4,1.06,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2);
   const fx=540,fy=760;s+=`<rect x="${fx-30}" y="${fy-80}" width="60" height="160" rx="30" fill="${SK}" ${sw(8)}/>`;
   const pL=cl(lt/.5),pR=cl((lt-.5)/.5);
   if(pL>0)s+=`<path d="M380 1420 L${lerp(380,fx,pL)} ${lerp(1420,fy,pL)}" stroke="${RED}" stroke-width="12" stroke-dasharray="26 16"/>`;
   if(pR>0)s+=`<path d="M700 1420 L${lerp(700,fx,pR)} ${lerp(1420,fy,pR)}" stroke="#3aa0ff" stroke-width="12" stroke-dasharray="26 16"/>`;
   s+=eyeTop(380,1480,.6)+eyeTop(700,1480,-.6);
   s+=sticker(260,1060,'OJO IZQ.',64,RED,'#fff',-6,pL)+sticker(820,1060,'OJO DCHO.',64,'#3aa0ff','#fff',6,pR);
   return s+sticker(540,1720,'ÁNGULOS DISTINTOS',96,YEL,OUT,-3,(lt-(A(67)-A(60)))/.3)}},
 {at:A(69)-.1,tr:'flash',cam:[[0,1.0,540,1150],[4,1.06,540,1150]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2)+brain(540,1250,1.4);
   const m=eo(cl((lt-(A(73)-A(69)))/1.0));
   const card=(x,dx,col,lab)=>`<g transform="translate(${x},820)"><rect x="-200" y="-150" width="400" height="300" rx="24" fill="#7fb0a8" ${sw(9)}/><rect x="${-170+dx}" y="-30" width="150" height="60" rx="30" fill="${SK}" ${sw(6)}/><rect x="${20+dx}" y="-30" width="150" height="60" rx="30" fill="${SK}" ${sw(6)}/><text y="-90" text-anchor="middle" font-family="Anton" font-size="50" fill="${col}">${lab}</text></g>`;
   s+=`<g opacity="${1-m*.3}">`+card(lerp(260,540,m),-40,RED,'OJO IZQ.')+card(lerp(820,540,m),40,'#3aa0ff','OJO DCHO.')+`</g>`;
   s+=sausage(540,1250,260*cl((lt-(A(77)-A(69)))/.4)+1,cl((lt-(A(77)-A(69)))/.3));
   return s+sticker(540,1720,lt<A(77)-A(69)?'JUNTA LAS DOS IMÁGENES':'SE INVENTA EL TROZO',84,YEL,OUT,3,(lt-.2)/.3)}},
 {at:A(81)-.1,tr:'zoom',cam:[[0,1.1,540,1250],[2.6,1.3,540,1250]],draw:(lt)=>{const f=cl((lt-(A(85)-A(81)))/.3);
   let s=room(1)+hands(150,1250)+sausage(540,1250,260,1-f);
   if(f>0&&f<1)s+=`<g opacity="${1-f}">${burst(540,1250,160*f+60,'#fff',10)}</g>`;
   return s+(f>0?UST(540,860,'¡PUF!',f,RED,140,-8):sticker(540,860,'MÍRALA DE FRENTE…',90,YEL,OUT,3,lt/.3))}},
 {at:A(86)-.1,tr:'slide',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,smile:1,arms:[150,150],elbows:[-70,-70],look:-.5})+F2({x:910,y:1820,s:.55,smile:1,arms:[150,150],elbows:[-70,-70],look:-.5});
   return s+sticker(540,800,'A TU GRUPO',110,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(90)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.1,540,1250]],draw:(lt)=>HOOKSC(lt+1)+(lt>A(93)-A(90)-.1?yesno(540,1700,(lt-(A(93)-A(90)-.1))/.3):sticker(540,1700,'¿LA HABÉIS VISTO?',96,YEL,OUT,-3,(lt-.2)/.3))},
];
