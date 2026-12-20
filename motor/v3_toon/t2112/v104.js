// PV104 · Mito: «las uvas de Nochevieja nacieron por el excedente de uva de 1909».
// La cosecha de 1909 (Alicante/Murcia) popularizó las «uvas de la suerte», pero la costumbre ya existía:
// la burguesía madrileña copiaba la moda francesa (champán y uvas en la cena) y la prensa lo recogía en 1894 («costumbre importada de Francia»).
// Versión de la burla (1882, Puerta del Sol, imitando a los ricos): se cuenta como versión, sin prueba firme.
// Fuentes: Directo al Paladar, The Diplomat in Spain («Historia de las doce uvas»), Qué.es (03-12-2026).
const CHIP='PASÓ DE VERDAD · MITOS';
const A=i=>WORDS[i].s;
const KEY=['uvas','sobraran','1909…','mito','medias.','ricos','Madrid','franceses:','champán','1894,','prensa','famoso.','burla','ricos…','Puerta','Sol.','Mándaselo','Nochevieja…'];
const HOOK={end:A(9)-.05,y:110,lines:[['LAS UVAS NO NACIERON',WHITE,100],['PORQUE SOBRARAN',YEL,118]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(15),.3,12],[A(60),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}

const GR='#9ccc3a',GRD='#6a9a1a';
function grapes(x,y,s=1,n=12,eaten=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -170 Q20 -230 70 -240" fill="none" stroke="#6a3a1a" stroke-width="14" stroke-linecap="round"/><path d="M10 -200 q50 -40 90 -10 q-40 30 -90 10Z" fill="#3a9a3a" ${sw(6)}/>`;
  const pos=[[0,-140],[-50,-110],[50,-110],[-80,-60],[-25,-60],[30,-60],[85,-60],[-55,-5],[0,-5],[55,-5],[-25,50],[30,50]];
  pos.slice(0,n).forEach(([a,b],i)=>{if(i<pos.length-eaten)g+=`<circle cx="${a}" cy="${b}" r="34" fill="${GR}" ${sw(6)}/><circle cx="${a-10}" cy="${b-12}" r="8" fill="#e8ffc0"/>`});
  return g+'</g>'}
function crate(x,y,s,label){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-230" y="-90" width="460" height="200" fill="#c98a4a" ${sw(10)}/><path d="M-230 -20 H230 M-230 50 H230" ${sw(6)}/>${[-170,-90,-10,70,150].map((a,i)=>grapes(a+20,-110-(i%2)*30,.7)).join('')}${label?txt(0,80,label,70,'#fff6e0','Anton',12):''}</g>`}
function flute(x,y,s=1,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-40 -160 L40 -160 L28 0 Q0 30 -28 0Z" fill="#ffe27a" ${sw(7)}/><path d="M0 20 V140 M-50 140 H50" ${sw(9)}/>${[0,1,2].map(i=>`<circle cx="${-10+i*10}" cy="${-20-((T*90+i*40)%130)}" r="5" fill="#fff"/>`).join('')}</g>`}
function salon(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#6a2a4a"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${-100+i*200}" y="-200" width="90" height="2320" fill="#76325a"/>`).join('');
  s+=`<g transform="translate(540,420)"><path d="M0 -300 V-60" ${sw(8)}/>${[-180,-90,0,90,180].map(a=>`<path d="M0 -60 Q${a} 0 ${a} 60" fill="none" ${sw(7)}/><circle cx="${a}" cy="70" r="22" fill="#fff3a0" ${sw(5)}/>`).join('')}<circle r="200" fill="#fff3a0" opacity=".18"/></g>`;
  return s+`<rect x="-200" y="1780" width="1480" height="500" fill="#4a2a1a" ${sw(8)}/>`}
function table(){return `<rect x="-100" y="1500" width="1280" height="70" fill="#fff6e0" ${sw(9)}/><path d="M-100 1570 L1180 1570 L1180 1900 L-100 1900Z" fill="#f4f0e0" ${sw(9)}/>`}
function paper(x,y,s,p){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) rotate(-4) scale(${s*k})"><rect x="-300" y="-380" width="600" height="760" fill="#f2ecd8" ${sw(10)}/><text x="0" y="-290" text-anchor="middle" font-family="serif" font-weight="bold" font-size="58" fill="${OUT}">PRENSA DE MADRID</text><path d="M-260 -260 H260" ${sw(6)}/><text x="0" y="-200" text-anchor="middle" font-family="Anton" font-size="52" fill="${RED}">1 DE ENERO · 1894</text>${[0,1,2,3,4,5].map(i=>`<rect x="-260" y="${-150+i*34}" width="${i%3==2?260:520}" height="14" fill="#b8b2a0"/>`).join('')}<g transform="translate(-130,190)">${grapes(0,40,.75)}</g><g transform="translate(130,240)">${flute(0,0,1)}</g></g>`}
function sol(tw=true){let s=sky('g_night')+stars(70,800,4)+`<g transform="translate(0,250)">`+`<rect x="-200" y="1500" width="1480" height="700" fill="#3a3a4a" ${sw(8)}/>`;
  s+=`<rect x="60" y="760" width="960" height="760" fill="#e9c9a0" ${sw(10)}/>`+[0,1,2,3,4].map(i=>[0,1].map(j=>`<rect x="${110+i*190}" y="${1010+j*220}" width="110" height="150" fill="#ffd96a" ${sw(7)}/>`).join('')).join('');
  if(tw)s+=`<rect x="400" y="470" width="280" height="300" fill="#e9c9a0" ${sw(10)}/>`+clockFace(540,610,105,11,59)+`<path d="M540 470 V330" ${sw(9)}/><circle cx="540" cy="${300+Math.sin(T*2)*4}" r="42" fill="${YEL}" ${sw(8)}/>`;
  return s+'</g>'}
const RICO=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',must:'#3a2a1a',coat:'#1a1a2a',cs:'suit',tie:'#fff',pants:'#1a1a2a',hat:'fedora',hatc:'#1a1a2a'},o));
const RICA=o=>person(Object.assign({skin:'#f6d0b0',hair:'#6a3a1a',hs:'bun',fem:true,coat:'#2a8a7a',cs:'dress',pants:'#2a8a7a'},o));
const P1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'messy',coat:'#8a5a2a',cs:'sweater',pants:'#3a3a4a',hat:'beret',hatc:'#2a2a2a'},o));
const P2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#8a3a1a',hs:'long',fem:true,coat:'#c94a3a',cs:'sweater',pants:'#2a2a3a'},o));
const P3=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'short',coat:'#3a6aa0',cs:'sweater',pants:'#2a2a3a',hat:'cap',hatc:'#c9a23a'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#6a3a1a',hs:'long',fem:true,coat:'#ffd23f',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>sol(false)+crate(540,1430,1.25,'1909')+`<g opacity="${.75+.25*Math.sin(T*6)}"><path d="M260 1180 L820 1650 M820 1180 L260 1650" stroke="${RED}" stroke-width="40" stroke-linecap="round"/></g>`+grapes(840,1050,1.1,12,0)+exclaim(240,980,(lt-.4)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.15,540,1300],[A(9)-.2,1.0,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(9)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[2.6,1.08,540,1300]],draw:(lt)=>{let s=sky('g_day')+`<rect x="-200" y="1450" width="1480" height="700" fill="#8ab84a" ${sw(8)}/>`+[0,1,2,3].map(i=>`<path d="M${-50+i*330} 1450 Q${60+i*330} 1300 ${170+i*330} 1450" fill="#4a8a2a" ${sw(7)}/>`).join('');
   s+=crate(330,1560,1.0,'')+crate(760,1600,.9,'')+calendarPages(820,1060,'1909',RED)+P3({x:520,y:1820,s:.8,smile:1,arms:[150,40],elbows:[-60,10],look:.3});
   return s+(lt>A(15)-A(9)?UST(540,1200,'¡MITO A MEDIAS!',cl((lt-(A(15)-A(9)))/.3),RED,110,-6):sticker(540,1700,'LA COSECHA QUE SOBRÓ',90,YEL,OUT,-3,(lt-.2)/.3))}},
 {at:A(20)-.1,tr:'slide',cam:[[0,1.0,540,1300],[2.2,1.12,540,1350],[A(31)-A(20),1.25,540,1450]],draw:(lt)=>{let s=salon();
   s+=RICO({x:300,y:1640,s:.85,smile:.6,arms:[30,150],elbows:[10,-70],look:.5})+RICA({x:780,y:1640,s:.85,smile:1,look:-.5})+table();
   s+=flute(420,1430,1,lt>A(31)-A(20)?-15:0)+flute(660,1430,1,lt>A(31)-A(20)?15:0)+grapes(540,1440,.8);
   s+=bubble(540,760,'¡Como en París!',(lt-(A(27)-A(20)))/.3,64,'left');
   return s+sticker(540,1700,lt<A(31)-A(20)?'LOS RICOS DE MADRID':'CHAMPÁN Y UVAS',96,YEL,OUT,3,(lt-.2)/.3)}},
 {at:A(37)-.1,tr:'flash',cam:[[0,1.0,540,1200],[3.6,1.1,540,1150]],draw:(lt)=>{let s=sky('g_wall')+paper(540,1180,1.1,(lt-.15)/.4);
   return s+sticker(540,1700,lt<A(39)-A(37)?'1894':'15 AÑOS ANTES DE 1909',lt<A(39)-A(37)?130:90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:A(44)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[2.6,1.08,540,1200]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1150,'#fff',.15,16,T*.3);
   for(let i=0;i<6;i++){const p=cl((lt-.1-i*.18)/.35);const x=170+(i%3)*370,y=950+Math.floor(i/3)*420;if(p>0)s+=`<g transform="translate(${x},${y}) scale(${back(p)})"><rect x="-140" y="-130" width="280" height="300" rx="20" fill="#fff6e0" ${sw(8)}/>${grapes(0,40,.6)}${txt(0,-80,'DE LA SUERTE',38,RED,'Anton',8)}</g>`}
   return s+sticker(540,1700,'SOLO LO HIZO FAMOSO',96,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(50)-.1,tr:'iris',cam:[[0,1.0,540,1250],[A(60)-A(50),1.05,540,1300],[A(64)-A(50),1.0,540,1350]],draw:(lt)=>{let s=sol();
   const laugh=lt>A(60)-A(50);
   s+=RICO({x:180,y:1820,s:.6,angry:laugh?1:0,arms:[20,20],look:.6})+RICA({x:330,y:1820,s:.6,angry:laugh?1:0,look:.6});
   s+=P1({x:560,y:1830,s:.7,smile:1,talk:laugh?1:0,arms:[150,30],elbows:[-70,10],look:-.4})+P2({x:740,y:1830,s:.7,smile:1,arms:[150,30],elbows:[-70,10],look:-.4})+P3({x:920,y:1830,s:.7,smile:1,arms:[150,30],elbows:[-70,10],look:-.5});
   s+=[480,660,840].map(x=>grapes(x-50,1500,.4,12,Math.floor(cl(lt/3)*8))).join('');
   s+=(laugh?bubble(640,1000,'¡Como los ricos!',(lt-(A(60)-A(50)))/.3,52,'left'):'');
   return s+sticker(540,1700,lt<A(53)-A(50)+.3?'Y LO MEJOR…':lt<A(64)-A(50)?'¿UNA BURLA A LOS RICOS?':'PUERTA DEL SOL',lt<A(64)-A(50)?88:100,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(69)-.1,tr:'slide',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=salon()+phone(300,1150,.9,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,talk:1,arms:[40,150],elbows:[10,-60],look:-.5})+F2({x:900,y:1820,s:.55,smile:1,look:-.5});
   return s+sticker(540,800,'AL QUE LO CUENTA CADA AÑO',78,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(76)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.12,560,1300]],draw:(lt)=>HOOKSC(lt+.5)},
];
