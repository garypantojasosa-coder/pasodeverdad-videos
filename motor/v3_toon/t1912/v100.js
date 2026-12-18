// PV100 · La fuga en globo de Alemania del Este (16-09-1979). Familias Strelzyk y Wetzel: 4 adultos y 4 niños.
// Primer intento (3-07-1979, solo los Strelzyk): el globo cayó unos 180 m antes de la frontera, en la zona minada; la Stasi encontró los restos
// y el 14-08 pidió ayuda para encontrar a los autores. Segundo globo de ~1.250 m² de tela, comprada en tiendas distintas; despegue poco después de
// las 2:00 del 16-09; vuelo de ~28 minutos; aterrizan cerca de Naila (Baviera). Les encontró la policía bávara: el coche era un Audi.
// Fuentes: Wikipedia («East Germany balloon escape»), Bundesarchiv («Spektakuläre Fluchtversuche»), TIME 1979 («The Great Balloon Escape»), Amusing Planet.
const CHIP='PASÓ DE VERDAD · FUGAS';
const A=i=>WORDS[i].s;
const KEY=['globo','casa.','1979.','prohibido:','muros,','minas','soldados.','tela','distintas,','escondidas.','falló:','180','minas.','secreta','restos.','otro','16','2','8','4','niños,','28','policía.','Audi.','Occidental.','Libres.','Mándaselo','imposible…','subido?'];
const HOOK={end:A(12)-.05,y:110,lines:[['ESCAPARON EN UN GLOBO',WHITE,104],['HECHO EN CASA',YEL,132]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(52),.4,12],[A(69),.3,8],[A(102),.4,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const GORES=['#e2393b','#f5f0e0','#3a7bd5','#ffd23f','#3ad66b','#f5f0e0','#e8892e','#8a4ab8'];
// globo de retales. o: flame(0..1), crew(n), sway, deflate(0..1)
function balloon(x,y,s,o={}){const df=o.deflate||0,sw2=(o.sway||0)*Math.sin(T*1.3)*4;
  let g=`<g transform="translate(${x},${y}) rotate(${sw2}) scale(${s})">`;
  const R=330,top=-1050,th=-330; // centro de la esfera en top+R
  const cy=top+R;
  // cuerdas
  g+=`<path d="M-120 ${th} L-150 -60 M120 ${th} L150 -60 M-40 ${th} L-60 -60 M40 ${th} L60 -60" stroke="${OUT}" stroke-width="6"/>`;
  // llama
  if(o.flame){const fh=(160+60*Math.sin(T*17))*o.flame;g+=`<circle cx="0" cy="${th+20}" r="${140*o.flame}" fill="#ffb347" opacity=".45" filter="url(#glow)"/><path d="M-40 -150 Q-50 ${-150-fh*.6} 0 ${-150-fh} Q50 ${-150-fh*.6} 40 -150Z" fill="#4aa8ff" ${sw(5)}/><path d="M-22 -150 Q-26 ${-150-fh*.4} 0 ${-150-fh*.7} Q26 ${-150-fh*.4} 22 -150Z" fill="#fff3b0"/>`}
  // envoltura con gajos
  const n=8;
  for(let i=0;i<n;i++){const a0=-Math.PI/2+(i/n)*Math.PI-Math.PI/2,a1=a0+Math.PI/n;
    const x0=Math.sin(-Math.PI/2+i/n*Math.PI)*R,x1=Math.sin(-Math.PI/2+(i+1)/n*Math.PI)*R;
    const b0=x0*.36,b1=x1*.36;
    g+=`<path d="M0 ${top+df*120} C${x0*1.02} ${top+df*120} ${x0*1.38*(1-df*.3)} ${cy-40} ${x0*(1-df*.2)} ${cy+80} C${x0*.9} ${cy+260} ${b0} ${th-60} ${b0} ${th} L${b1} ${th} C${b1} ${th-60} ${x1*.9} ${cy+260} ${x1*(1-df*.2)} ${cy+80} C${x1*1.38*(1-df*.3)} ${cy-40} ${x1*1.02} ${top+df*120} 0 ${top+df*120}Z" fill="${GORES[i]}" ${sw(7)}/>`;}
  // parches de tela
  g+=[[-150,-760],[110,-640],[-60,-520],[170,-860]].map(([px,py],k)=>`<rect x="${px}" y="${py}" width="56" height="44" fill="${GORES[(k+3)%8]}" ${sw(4)} transform="rotate(${k*17-20} ${px} ${py})"/><path d="M${px+6} ${py+8} h40 M${px+6} ${py+22} h40" stroke="${OUT}" stroke-width="2" stroke-dasharray="6 6"/>`).join('');
  g+=`<path d="M-120 ${th} Q0 ${th+26} 120 ${th}" fill="none" ${sw(8)}/>`;
  // plataforma con tripulación
  const crew=o.crew||0;for(let i=0;i<crew;i++){const hx=-150+i*(300/Math.max(1,crew-1)),kid=i%2===1;g+=`<g transform="translate(${hx},${-80-(kid?0:30)}) scale(${kid?.22:.28})"><g transform="translate(0,560)">${head({skin:['#f1c4a0','#f3d0b0','#e9b48c'][i%3],hair:['#3b2a22','#d8a040','#1a1a1a','#6a3a1a'][i%4],hs:i%3?'short':'long',fem:i%3===0,shock:o.shock||0,smile:o.smile||0,x:i*80})}</g></g>`}
  g+=`<rect x="-190" y="-70" width="380" height="40" rx="8" fill="#8a8f98" ${sw(8)}/><path d="M-170 -70 V-200 M170 -70 V-200 M-170 -200 H170" stroke="${OUT}" stroke-width="10" fill="none"/><rect x="-36" y="-150" width="72" height="80" rx="16" fill="#c0392b" ${sw(6)}/>`;
  return g+'</g>'}
function tower(x,y,s,light=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-60 0 L-30 -620 L30 -620 L60 0Z" fill="#6a6a72" ${sw(8)}/><rect x="-110" y="-760" width="220" height="150" fill="#5a5a62" ${sw(8)}/><rect x="-80" y="-730" width="160" height="70" fill="${light?'#ffe9a8':'#1a1a24'}" ${sw(5)}/><path d="M-130 -760 L0 -850 L130 -760Z" fill="#3a3a42" ${sw(8)}/></g>`;return g}
function fence(y){let s=`<path d="M-200 ${y} H1300" stroke="#8a8f98" stroke-width="10"/>`;for(let i=0;i<14;i++){s+=`<rect x="${-180+i*110}" y="${y-260}" width="18" height="300" fill="#8a8f98" ${sw(5)}/>`}for(let r=0;r<6;r++)s+=`<path d="M-200 ${y-240+r*44} H1300" stroke="#b9bec8" stroke-width="3" stroke-dasharray="14 8"/>`;return s}
function mineSign(x,y,s,p=1){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)})"><rect x="-8" y="-20" width="16" height="140" fill="#5a3a22" ${sw(5)}/><path d="M0 -150 L110 -40 L0 70 L-110 -40Z" fill="${YEL}" ${sw(7)}/><text x="0" y="-22" text-anchor="middle" font-family="Anton" font-size="44" fill="${OUT}">MINEN</text></g>`}
function soldier(x,y,s,o={}){return person(Object.assign({x,y,s,skin:'#f1c4a0',hat:'helmet',hatc:'#4a5a3a',coat:'#5a6a4a',cs:'uniform',pants:'#4a5a3a',angry:1},o))}
const PET=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3b2a22',hs:'short',coat:'#4a6fa5',cs:'coat',belt:'#3a2a1a',pants:'#2c3550',must:'#3b2a22'},o));
const GUN=o=>person(Object.assign({skin:'#f3d0b0',hair:'#a06a2a',hs:'messy',coat:'#8a4a3a',cs:'sweater',pants:'#3a3a4a',glasses:1},o));
function sewing(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-260" y="-40" width="520" height="60" fill="#5a3a22" ${sw(8)}/><path d="M-160 -40 L-160 -240 L160 -240 L160 -180 L-90 -180 L-90 -40Z" fill="#2a2a32" ${sw(8)}/><rect x="120" y="-180" width="24" height="${90+Math.abs(Math.sin(T*30))*30}" fill="#c9ccd4" ${sw(4)}/><circle cx="-160" cy="-200" r="34" fill="#c9a23a" ${sw(6)} transform="rotate(${T*600} -160 -200)"/><text x="10" y="-200" text-anchor="middle" font-family="Anton" font-size="34" fill="${YEL}">SINGER</text></g>`}
function fabricPile(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;GORES.forEach((c,i)=>{g+=`<path d="M${-260+i*12} ${-i*26} Q0 ${-60-i*26} ${260-i*12} ${-i*26} L${270-i*10} ${20-i*26} L${-270+i*10} ${20-i*26}Z" fill="${c}" ${sw(6)}/>`});return g+'</g>'}
function roll(col){return `<g><rect x="-30" y="-150" width="60" height="300" rx="20" fill="${col}" ${sw(7)}/><ellipse cx="0" cy="-150" rx="30" ry="12" fill="#fff" ${sw(5)}/></g>`}
function car(x,y,s,lights=0){return `<g transform="translate(${x},${y}) scale(${s})">${lights?`<path d="M300 -40 L1100 -260 L1100 200 L300 20Z" fill="#fff6c8" opacity="${.35*lights}"/>`:''}<path d="M-320 0 L-300 -120 L-160 -130 L-80 -230 L170 -230 L250 -130 L330 -110 L340 0Z" fill="#2e7d4f" ${sw(9)}/><path d="M-60 -210 L-130 -130 L80 -130 L80 -210Z M110 -210 L110 -130 L230 -130 L170 -210Z" fill="#bfe6ff" ${sw(6)}/><rect x="-200" y="-110" width="440" height="40" fill="#f5f0e0" ${sw(5)}/><text x="20" y="-79" text-anchor="middle" font-family="Anton" font-size="34" fill="#2e7d4f">POLIZEI</text><rect x="20" y="-270" width="80" height="40" rx="10" fill="#3a8aff" ${sw(5)} opacity="${.6+.4*Math.sin(T*16)}"/><circle cx="-180" cy="10" r="62" fill="#222" ${sw(8)}/><circle cx="200" cy="10" r="62" fill="#222" ${sw(8)}/><circle cx="-180" cy="10" r="24" fill="#bbb"/><circle cx="200" cy="10" r="24" fill="#bbb"/><g transform="translate(-20,-40)"><ellipse rx="56" ry="22" fill="#d8dde6" ${sw(4)}/>${[0,1,2,3].map(i=>`<circle cx="${-33+i*22}" cy="0" r="12" fill="none" stroke="${OUT}" stroke-width="4"/>`).join('')}</g></g>`}
const NIGHT=()=>sky('g_night')+stars(90,1300,2)+moon(850,330,90);
const HOOKSC=(lt,extra=0)=>{let s=NIGHT()+searchlight(160,1500,-60+Math.sin(T*.9)*18,1500,.3)+searchlight(940,1520,-118+Math.sin(T*.7+1)*16,1500,.3);
  s+=`<rect x="-200" y="1520" width="1480" height="700" fill="#1f2a24" ${sw(8)}/>`+fence(1560)+tower(150,1560,.7,1)+tower(950,1560,.7,1);
  s+=balloon(540,1380-(lt+extra)*70,1.0,{flame:1,crew:8,sway:1});return s};

const SCENES=[
 {at:0,cam:[[0,1.15,540,1050],[A(12)-.2,1.0,540,1000]],draw:(lt)=>HOOKSC(lt)},
 {at:A(12)-.08,tr:'zoom',cam:[[0,1.0,540,1100],[3.3,1.08,540,1150]],draw:(lt)=>{let s=sky('g_storm')+clouds(300,'#6a7486',.6,5,20,2)+`<rect x="-200" y="1300" width="1480" height="900" fill="#3a4a3a" ${sw(8)}/>`+fence(1340)+tower(800,1340,.8,0)+city(1300,'#4a4a5a',4,false,.5);
   return s+sticker(540,1650,'ALEMANIA DEL ESTE',96,YEL,OUT,-3,(lt-.2)/.3)+UST(540,900,'1979',(lt-(A(15)-A(12)))/.3,RED,150,-8)}},
 {at:A(16)-.1,tr:'slide',cam:[[0,1.05,540,1150],[4.5,1.0,540,1100]],draw:(lt)=>{const L=k=>lt-(A(k)-A(16));let s=NIGHT()+searchlight(540,1350,-90+Math.sin(T*1.2)*40,1500,.35)+`<rect x="-200" y="1350" width="1480" height="900" fill="#2a3a2a" ${sw(8)}/>`;
   s+=`<rect x="-200" y="1000" width="1480" height="360" fill="#9a9aa2" ${sw(8)}/>`+[0,1,2,3,4,5,6].map(i=>`<path d="M${-100+i*200} 1000 V1360" stroke="#6a6a72" stroke-width="6"/>`).join('');
   if(L(22)>0)s+=mineSign(220,1600,1,L(22)/.3)+mineSign(560,1650,.9,(L(22)-.15)/.3)+mineSign(880,1600,1,(L(22)-.3)/.3);
   if(L(24)>0)s+=soldier(360,1900,.55,{})+soldier(760,1900,.55,{flip:1});
   s+=sticker(540,760,'PROHIBIDO CRUZAR',100,RED,'#fff',-3,(lt-.2)/.3);
   return s+(L(21)>0?sticker(230,1820,'MUROS',72,YEL,OUT,-5,L(21)/.3):'')+(L(22)>0?sticker(540,1820,'MINAS',72,YEL,OUT,3,L(22)/.3):'')+(L(24)>0?sticker(850,1820,'SOLDADOS',72,YEL,OUT,-4,L(24)/.3):'')}},
 {at:A(25)-.1,tr:'flash',cam:[[0,1.1,540,1250],[2.2,1.0,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,120,560,.5)+floor(1640,'g_wood');
   s+=PET({x:330,y:1900,s:.95,smile:.6,talk:lt<.9})+GUN({x:760,y:1900,s:.95,smile:.6,talk:lt>1.4,flip:1});
   return s+sticker(330,820,'PETER STRELZYK',64,YEL,OUT,-4,(lt-.2)/.3)+sticker(760,980,'GÜNTER WETZEL',64,'#3aa0ff','#fff',4,(lt-(A(30)-A(25)))/.3)}},
 {at:A(32)-.1,tr:'iris',cam:[[0,1.0,540,1200],[4,1.06,580,1200]],draw:(lt)=>{let s=sky('g_day')+clouds(200,'#fff',.8,4,30,4)+city(1450,'#c98a5a',3,false,.7)+`<rect x="-200" y="1450" width="1480" height="700" fill="#8a8a8a" ${sw(8)}/>`;
   const w=lt*2.4;s+=PET({x:120+lt*120,y:1880,s:.8,walk:w,arms:[12,160],elbows:[10,20],handR:`<g transform="translate(0,120) rotate(90)">${roll('#e2393b')}</g>`});
   s+=GUN({x:900-lt*90,y:1880,s:.8,walk:w+1,flip:1,arms:[12,160],elbows:[10,20],handR:`<g transform="translate(0,120) rotate(90)">${roll('#3a7bd5')}</g>`});
   [['TELAS',250],['TEJIDOS',820]].forEach(([n,x])=>{s+=`<g transform="translate(${x},1050)"><rect x="-150" y="-50" width="300" height="80" rx="10" fill="#5a3a22" ${sw(6)}/><text y="12" text-anchor="middle" font-family="Anton" font-size="56" fill="${YEL}">${n}</text></g>`});
   return s+sticker(540,820,'TIENDAS DISTINTAS',96,YEL,OUT,-3,(lt-(A(35)-A(32)))/.3)}},
 {at:A(41)-.1,tr:'flash',cam:[[0,1.1,540,1300],[1.7,1.02,540,1300]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,180,520,.8)+floor(1500,'g_wood');
   s+=fabricPile(540,1720,1.1)+sewing(540,1460,1.2)+GUN({x:860,y:1900,s:.7,flip:1,arms:[40,60],elbows:[60,60],sweat:1,look:-1});
   return s+UST(540,900,'A ESCONDIDAS',(lt-(A(43)-A(41)))/.3,RED,110,-6)}},
 {at:A(46)-.1,tr:'slide',cam:[[0,1.0,540,1000],[4.8,1.1,540,1250]],draw:(lt)=>{const d=A(60)-A(46),u=cl(lt/d);let s=NIGHT()+`<rect x="-200" y="1550" width="1480" height="700" fill="#1f2a24" ${sw(8)}/>`+fence(1590)+tower(920,1590,.6,1);
   s+=balloon(380+u*150,700+ei(u)*760,.75,{flame:cl(1-u*1.6),crew:4,deflate:cl((u-.6)*2.5),shock:cl((lt-(A(49)-A(46)))*2),sway:1});
   if(lt>A(54)-A(46))s+=arrow([600,1500],[900,1500],cl((lt-(A(54)-A(46)))/.5),YEL,20);
   return s+(lt>A(49)-A(46)?UST(540,600,'FALLÓ',(lt-(A(49)-A(46)))/.3,RED,130,-8):'')+counterBox(540,1250,'180 M','',(lt-(A(55)-A(46)))/.3)}},
 {at:A(60)-.1,tr:'zoom',cam:[[0,1.1,540,1300],[1.5,1.0,540,1300]],draw:(lt)=>{let s=NIGHT()+`<rect x="-200" y="1100" width="1480" height="1000" fill="#2a3a2a" ${sw(8)}/>`;
   s+=`<path d="M100 1500 Q300 1380 540 1450 Q780 1360 980 1500 L960 1560 L120 1560Z" fill="#e2393b" ${sw(8)}/><path d="M200 1480 Q400 1420 560 1470" stroke="#f5f0e0" stroke-width="30" fill="none"/>`;
   s+=mineSign(180,1330,.9)+mineSign(900,1330,.9)+mineSign(540,1800,.9);
   return s+sticker(540,820,'ZONA DE MINAS',110,YEL,OUT,3,(lt-.15)/.3)}},
 {at:A(65)-.1,tr:'flash',cam:[[0,1.0,540,1300],[2.8,1.08,540,1350]],draw:(lt)=>{let s=sky('g_dawn')+`<rect x="-200" y="1300" width="1480" height="900" fill="#3a4a3a" ${sw(8)}/>`;
   s+=`<path d="M200 1600 Q400 1480 640 1560 Q820 1480 960 1600 L940 1660 L220 1660Z" fill="#e2393b" ${sw(8)}/>`;
   s+=person({x:300,y:1850,s:.75,skin:'#f1c4a0',hat:'officer',hatc:'#5a5a5a',coat:'#5a5a5a',cs:'trench',pants:'#3a3a3a',angry:1,arms:[12,70],elbows:[10,20],look:1})+person({x:820,y:1850,s:.75,skin:'#e9b48c',hat:'fedora',hatc:'#2a2a2a',coat:'#3a3a3a',cs:'trench',pants:'#2a2a2a',angry:1,flip:1,look:-1});
   return s+sticker(540,800,'POLICÍA SECRETA',100,RED,'#fff',-3,(lt-(A(67)-A(65)))/.3)+UST(540,1060,'LOS BUSCAN',(lt-(A(69)-A(65)))/.3,RED,96,8)}},
 {at:A(72)-.1,tr:'slide',cam:[[0,1.1,540,1300],[2,1.0,540,1300]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,180,520,.8)+floor(1500,'g_wood');
   s+=fabricPile(540,1720,1.3)+sewing(540,1460,1.2)+PET({x:220,y:1900,s:.7,arms:[40,60],elbows:[60,60],sweat:1,look:1})+GUN({x:860,y:1900,s:.7,flip:1,arms:[40,60],elbows:[60,60],sweat:1,look:-1});
   return s+sticker(540,880,'OTRO GLOBO',120,YEL,OUT,-3,(lt-(A(75)-A(72)))/.3)}},
 {at:A(77)-.1,tr:'iris',cam:[[0,1.0,540,1000],[3.2,1.08,540,1000]],draw:(lt)=>{let s=NIGHT()+calendarPages(300,1150,'16',RED)+clockFace(780,1150,190,(2+lt*.02)/12*Math.PI*2,lt*.3);
   return s+sticker(300,880,'16 SEPT.',80,YEL,OUT,-4,(lt-(A(78)-A(77)))/.3)+sticker(780,880,'2:00',90,YEL,OUT,4,(lt-(A(83)-A(77)))/.3)}},
 {at:A(87)-.1,tr:'flash',cam:[[0,1.0,540,1300],[3.3,1.0,540,900]],draw:(lt)=>{let s=NIGHT()+`<rect x="-200" y="1600" width="1480" height="600" fill="#1f3a24" ${sw(8)}/>`+[0,1,2,3,4,5].map(i=>pine(-60+i*230,1640,.9,'#163a26')).join('');
   s+=balloon(540,1640-ei(cl(lt/3))*380,1.05,{flame:1,crew:8,sway:1,smile:.4});
   return s+counterBox(820,620,'8','PERSONAS',(lt-(A(88)-A(87)))/.3)+(lt>A(90)-A(87)?sticker(300,600,'4 NIÑOS',90,YEL,OUT,-4,(lt-(A(90)-A(87)))/.3):'')}},
 {at:A(94)-.1,tr:'zoom',cam:[[0,1.6,540,1650],[2,1.35,540,1600]],draw:(lt)=>{let s=NIGHT()+clouds(1200,'#3a3a6a',.7,5,40,3);
   s+=balloon(540,1900,1.25,{flame:1,crew:8,shock:.3});
   return s+sticker(540,1700,'PLATAFORMA DE METAL',84,YEL,OUT,3,(lt-(A(96)-A(94)))/.3)}},
 {at:A(99)-.1,tr:'slide',cam:[[0,1.0,540,1000],[2.8,1.0,540,1000]],draw:(lt)=>{const d=A(102)-A(99),u=cl(lt/d),m=Math.round(u*28);let s=NIGHT()+clouds(1300,'#3a3a6a',.8,6,60,5)+`<rect x="-200" y="1700" width="1480" height="500" fill="#163a26" ${sw(8)}/>`;
   s+=balloon(300+u*500,900+ei(u)*600,.6,{flame:cl(1-u),crew:8,sway:1});
   return s+counterBox(540,620,m+' MIN','',1,YEL)+(lt>d?UST(540,1250,'¡TIERRA!',(lt-d)/.3,RED,110,-6):'')}},
 {at:A(104)-.1,tr:'iris',cam:[[0,1.0,540,1300],[4,1.08,540,1300]],draw:(lt)=>{const L=lt-(A(110)-A(104));let s=NIGHT()+`<rect x="-200" y="1400" width="1480" height="800" fill="#1f3a24" ${sw(8)}/>`;
   s+=`<path d="M650 1600 Q820 1520 1000 1600 L990 1650 L660 1650Z" fill="#e2393b" ${sw(7)}/>`;
   s+=PET({x:260,y:1820,s:.6,shock:L>0?.8:.2,look:1})+GUN({x:450,y:1840,s:.55,shock:L>0?.8:.2,look:1});
   if(L>0)s+=`<path d="M1200 1500 L560 1300 L560 1900Z" fill="#fff6c8" opacity="${.3*cl(L)}"/>`;
   return s+(L<0?sticker(540,900,'¿DÓNDE ESTAMOS?',100,YEL,OUT,-3,(lt-.3)/.3):exclaim(800,1000,L/.3,'!'))}},
 {at:A(115)-.1,tr:'flash',cam:[[0,1.15,540,1400],[2.2,1.0,540,1350]],draw:(lt)=>{let s=NIGHT()+`<rect x="-200" y="1500" width="1480" height="700" fill="#4a4a4a" ${sw(8)}/>`;
   s+=car(540,1600,1.3,1);
   return s+UST(540,1000,'AUDI',(lt-(A(117)-A(115)))/.3,'#3a8aff',170,-6)}},
 {at:A(118)-.1,tr:'zoom',cam:[[0,1.0,540,1100],[3,1.08,540,1100]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1150,140)+rays(540,1150,'#fff',.15,16,T*.2)+`<rect x="-200" y="1500" width="1480" height="700" fill="#3a6a3a" ${sw(8)}/>`;
   s+=PET({x:260,y:1880,s:.7,smile:1,arms:[160,160],elbows:[-20,-20],jump:true,shock:.6})+GUN({x:540,y:1880,s:.7,smile:1,arms:[150,150],elbows:[-20,-20],shock:.6})+person({x:820,y:1880,s:.6,fem:true,hs:'long',hair:'#d8a040',coat:'#3ab0a0',cs:'sweater',smile:1,arms:[150,150],elbows:[-20,-20]});
   return s+sticker(540,780,'ALEMANIA OCCIDENTAL',84,YEL,OUT,-3,(lt-(A(120)-A(118)))/.3)+UST(540,1050,'¡LIBRES!',(lt-(A(122)-A(118)))/.3,'#3ad66b',140,-8)}},
 {at:A(123)-.1,tr:'slide',cam:[[0,1,540,1000],[2.4,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(330,1180,.95,lt/.35,'ENVIAR');
   s+=PET({x:780,y:1820,s:.6,smile:.5,arms:[20,120],elbows:[10,40],look:-.5,talk:true});
   return s+sticker(540,780,'AL QUE DICE «IMPOSIBLE»',76,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(130)-.08,tr:'zoom',cam:[[0,1.0,540,1000],[3,1.1,540,1050]],draw:(lt)=>HOOKSC(lt,1)+(lt>A(133)-A(130)-.2?yesno(540,1640,(lt-(A(133)-A(130)-.2))/.3):sticker(540,1640,'¿TE HABRÍAS SUBIDO?',90,YEL,OUT,-3,(lt-.2)/.3))},
];
