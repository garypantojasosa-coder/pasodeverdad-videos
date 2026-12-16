// PV93 · ¿Qué pasaría si tiraras una moneda desde lo alto del Empire State? Una moneda plana cae dando vueltas y alcanza su velocidad terminal
// (~40 km/h, 25 mph) tras unos 15 m de caída; el impacto se nota como un capirotazo (Louis Bloomfield, Universidad de Virginia).
// Sin aire, desde ~373 m: v = raíz(2·9,8·373) ≈ 85 m/s ≈ 300 km/h.
// Fuentes: Scientific American («Could a penny dropped off the Empire State Building kill someone?»), NBC News / Live Science (Life's Little Mysteries), HowStuffWorks
const CHIP='PASÓ DE VERDAD · ¿QUÉ PASARÍA SI…?';
const A=i=>WORDS[i].s;
const KEY=['moneda','Empire State…','cabeza?','mataría.','no.','15','metros','aire','frena:','40','kilómetros','vueltas,','hoja.','capirotazo.','salva…','aire.','Sin','300','Mándaselo','mata…'];
const HOOK={end:A(11)-.05,y:110,lines:[['¿Y SI TIRAS UNA MONEDA',WHITE,92],['DESDE EL',WHITE,92],['EMPIRE STATE?',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(25),.4,12],[A(57),.3,8],[A(73),.4,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

// moneda vista de canto girando: ph fase
function coin(x,y,r,ph=0,glow=false){const k=Math.abs(Math.cos(ph));const w=Math.max(.12,k);
  return `<g transform="translate(${x},${y}) rotate(${Math.sin(ph*.7)*25})">${glow?`<circle r="${r*1.8}" fill="#fff6b0" opacity=".35"/>`:''}<ellipse rx="${r*w}" ry="${r}" fill="#e8a33a" ${sw(7)}/><ellipse rx="${r*w*.72}" ry="${r*.72}" fill="#f6c454" stroke="#c07a1a" stroke-width="5"/>${w>.5?`<text x="0" y="${r*.25}" text-anchor="middle" font-family="Anton" font-size="${r*.8}" fill="#b06a10" transform="scale(${w},1)">1</text>`:''}</g>`}
// rascacielos tipo Empire State (escalonado con aguja); base en y
function tower(x,y,s,lit=true){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  const tiers=[[-210,0,420,900],[-160,-900,320,520],[-110,-1420,220,260],[-70,-1680,140,160],[-38,-1840,76,120]];
  tiers.forEach(([tx,ty,w,h],i)=>{g+=`<rect x="${tx}" y="${ty-h}" width="${w}" height="${h}" fill="${['#8a93a8','#9aa3b8','#a8b0c4','#b4bccf','#c2c9da'][i]}" ${sw(9)}/>`;
    if(i<3)for(let cx=tx+30;cx<tx+w-20;cx+=44)for(let cy=ty-h+30;cy<ty-20;cy+=70)g+=`<rect x="${cx}" y="${cy}" width="18" height="38" fill="${lit&&rnd(cx*7+cy)>.55?'#ffe9a0':'#4a5268'}"/>`});
  g+=`<path d="M-8 -1960 L0 -2240 L8 -1960Z" fill="#c2c9da" ${sw(7)}/>`;
  return g+'</g>'}
function viewer(x,y,s,o={}){return person(Object.assign({x,y,s,skin:'#e8b890',hair:'#2a1a10',hs:'short',coat:'#e2393b',cs:'sweater',pants:'#2a3550',look:0,shoes:'#fff'},o))}
const SK='#f1c4a0';
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#f3d0b0',hair:'#d8a040',hs:'long',fem:true,coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a'},o));
function bigFace(x,y,S,o={}){return `<g transform="translate(${x},${y+560*S}) scale(${S})">${head(Object.assign({skin:'#e8b890',hair:'#2a1a10',hs:'short'},o))}</g>`}
function airArrows(x0,x1,y0,y1,n=8,col='#bfe6ff'){let s='';for(let i=0;i<n;i++){const u=((T*1.4+rnd(i+2))%1),x=x0+(x1-x0)*rnd(i+9),y=y1-(y1-y0)*u;s+=`<path d="M${x} ${y} l0 -90 M${x-22} ${y-62} L${x} ${y-92} L${x+22} ${y-62}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" opacity="${Math.sin(u*Math.PI)*.9}"/>`}return s}
function speedo(x,y,s,frac,label,col=YEL){const a=-120+240*frac;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-220 60 A230 230 0 1 1 220 60" fill="#1c2236" ${sw(12)}/>${[0,1,2,3,4,5,6].map(i=>{const b=(-120+i*40)*Math.PI/180;return `<path d="M${Math.sin(b)*170} ${-Math.cos(b)*170} L${Math.sin(b)*200} ${-Math.cos(b)*200}" stroke="#fff" stroke-width="8"/>`}).join('')}<g transform="rotate(${a})"><path d="M-12 0 L0 -180 L12 0Z" fill="${col}" ${sw(5)}/></g><circle r="26" fill="${OUT}"/>${txt(0,140,label,110,col,'Anton',16)}</g>`}

const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(11)-.2,1.08,540,1100]],draw:(lt)=>{let s=sky('g_dawn')+clouds(1300,'#fff',.6,4,22,5)+city(1820,'#6a7890',2,true,.6)+tower(540,1900,.5);
   s+=`<g transform="translate(600,790)"><path d="M0 0 q30 -40 70 -20 l20 30 q10 20 -10 30 l-60 10Z" fill="#e8b890" ${sw(6)}/></g>`;
   const u=cl((lt-.6)/2.6);s+=coin(680,lerp(830,1550,u*u),40,T*9,true);
   return s+(u>0?arrow([760,850],[760,1050],cl((lt-.4)/.3),YEL,16):'')}},
 {at:A(11)-.08,tr:'zoom',cam:[[0,1.12,540,1250],[2.2,1.0,540,1250]],draw:(lt)=>{let s=sky('g_day')+city(1500,'#8a9aaa',4,false,.6)+floor(1650,'g_floor')+viewer(540,1880,1,{look:0,shock:cl((lt-.8)/.4),tilt:-8});
   const u=cl(lt/1.4);s+=coin(560,lerp(250,880,u),40,T*10,true);
   s+=`<circle cx="540" cy="980" r="${90+10*Math.sin(T*8)}" fill="none" stroke="${RED}" stroke-width="12" stroke-dasharray="30 20"/>`;
   return s+sticker(540,1700,'¿Y SI LE DA A ALGUIEN?',80,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:A(19)-.1,tr:'slide',cam:[[0,1.0,540,1300],[2.4,1.08,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+floor(1650,'g_wood');
   [[F1,230],[F2,540],[F3,850]].forEach(([f,x],i)=>{s+=f({x,y:1880,s:.7,shock:.8,talk:true,arms:[20,150],elbows:[10,120]});s+=bubble(x,1080+i*20,'¡TE MATA!',(lt-.2-i*.2)/.3,52,i===2?'right':'left')});
   return s+sticker(540,1700,'ESO CREE MUCHA GENTE',80,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:A(25)-.08,tr:'flash',cam:[[0,1.2,540,1200],[1,1.0,540,1200]],draw:(lt)=>{let s=sky('g_night')+rays(540,1200,'#ff9a9a',.18,18,T*.5)+coin(540,1200,180,T*2.5,true);
   return s+UST(540,1250,'¡FALSO!',(lt-.15)/.25,RED,190,-10)}},
 {at:A(27)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[4,1.06,540,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(1000,'#fff',.7,4,30,2)+airArrows(120,960,800,1800,12);
   s+=tower(170,2100,.5,false);const u=cl(lt/2);s+=coin(560,lerp(960,1400,eo(u)),60,T*8,false);
   s+=`<path d="M840 950 V1400" stroke="${YEL}" stroke-width="12" stroke-dasharray="20 14"/><path d="M800 950 H880 M800 1400 H880" ${sw(10)}/>`+txt(900,1200,'15 m',90,YEL,'Anton',14,'start');
   return s+sticker(540,1700,'EL AIRE LA FRENA',100,YEL,OUT,-3,(lt-(A(33)-A(27)))/.3)}},
 {at:A(38)-.1,tr:'flash',cam:[[0,1.15,540,1250],[2,1.0,540,1250]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,560,.35)+speedo(540,1250,1.4,cl(lt/.9)*.27,'40 KM/H');
   return s+sticker(540,1700,'NO PASA DE AHÍ',100,YEL,OUT,-3,(lt-.6)/.3)}},
 {at:A(46)-.1,tr:'slide',cam:[[0,1.0,540,1250],[3,1.05,540,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(950,'#fff',.7,4,30,4)+airArrows(100,980,900,1800,8);
   const u=(lt*.35)%1,x=540+Math.sin(lt*3.2)*260,y=lerp(950,1650,u);s+=coin(x,y,80,lt*6,false);
   s+=`<g transform="translate(${1080-x},${lerp(880,1650,(u+.5)%1)}) rotate(${Math.sin(lt*3.2)*40})"><path d="M0 -60 Q50 -20 0 60 Q-50 -20 0 -60Z" fill="#6ac04a" ${sw(6)}/><path d="M0 -50 V55" stroke="#3a7a2a" stroke-width="5"/></g>`;
   return s+sticker(540,1720,'COMO UNA HOJA',100,YEL,OUT,-3,(lt-(A(50)-A(46)))/.3)}},
 {at:A(53)-.1,tr:'zoom',cam:[[0,1.1,540,1150],[2,1.0,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1050,'#fff6c8',.15,16,T*.3)+bigFace(540,1050,2.1,{shock:cl((lt-(A(57)-A(53)))/.2)*.5,smile:.4,eyes:lt>A(57)-A(53)&&lt<A(57)-A(53)+.4?'closed':undefined,noBlink:true});
   const u=cl((lt-(A(57)-A(53))+.2)/.2);s+=`<g transform="translate(${lerp(900,720,u)},${lerp(900,960,u)}) rotate(-30)"><rect x="-40" y="-130" width="80" height="200" rx="40" fill="#f1c4a0" ${sw(8)}/><ellipse cx="0" cy="-100" rx="24" ry="28" fill="#ffe2d2" ${sw(4)}/></g>`;
   return s+exclaim(760,880,(lt-(A(57)-A(53)))/.2,'¡TOC!')+sticker(540,1700,'UN CAPIROTAZO',100,YEL,OUT,-3,(lt-(A(57)-A(53)))/.3)}},
 {at:A(58)-.1,tr:'iris',cam:[[0,1.05,540,1250],[3,1.0,540,1250]],draw:(lt)=>{let s=sky('g_day')+airArrows(100,980,800,1800,14,'#dff4ff')+viewer(540,1880,1,{smile:1,arms:[20,160],elbows:[10,40]})+coin(540,1000,48,T*6);
   return s+sticker(540,1700,'TE SALVA EL AIRE',100,YEL,OUT,-3,(lt-(A(64)-A(58)))/.3)}},
 {at:A(67)-.08,tr:'flash',cam:[[0,1.0,540,1200],[3.2,1.12,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(80,1900,4)+speedLines(540,1250,26,'#fff',.6)+tower(220,2050,.5,false);
   const u=cl((lt-.4)/1.2);s+=`<path d="M640 ${lerp(980,1500,u*u)-300} L640 ${lerp(980,1500,u*u)}" stroke="#ffd23f" stroke-width="26" opacity=".5" stroke-linecap="round"/>`+coin(640,lerp(980,1500,u*u),50,T*3,true);
   return s+sticker(300,1200,'SIN AIRE',100,'#fff',OUT,3,(lt-.1)/.3)+counterBox(540,1640,'300 KM/H','',cl((lt-(A(73)-A(67)))/.3),RED)}},
 {at:A(77)-.1,tr:'slide',cam:[[0,1,540,1000],[1.9,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F1({x:780,y:1820,s:.6,shock:.7,arms:[20,120],elbows:[10,40],look:-.5})+bubble(780,1080,'¡TE MATA!',(lt-.5)/.3,48,'right');
   return s+sticker(540,800,'AL QUE AÚN SE LO CREE',76,YEL,OUT,3,(lt-.4)/.3)}},
 {at:A(87)-.08,tr:'zoom',cam:[[0,1.08,540,1100],[2.2,1.0,540,1150]],draw:(lt)=>{let s=sky('g_dawn')+clouds(1300,'#fff',.6,4,22,5)+city(1820,'#6a7890',2,true,.6)+tower(540,1900,.5);
   s+=`<g transform="translate(600,790)"><path d="M0 0 q30 -40 70 -20 l20 30 q10 20 -10 30 l-60 10Z" fill="#e8b890" ${sw(6)}/></g>`+coin(680,830,40,T*9,true);
   return s+sticker(540,1700,'¿QUÉ PASARÍA SI…?',96,YEL,OUT,-3,(lt-(A(89)-A(87)))/.3)}},
];
