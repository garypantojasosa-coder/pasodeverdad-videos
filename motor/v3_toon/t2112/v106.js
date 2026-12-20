// PV106 · ¿Puedes enrollar la lengua? (mito de la genética «de manual»).
// 65–81 % de la gente la enrolla; ya en los años 50 se conocían gemelos idénticos en los que uno la enrolla y otro no;
// en escolares japoneses pasó del 54 % (6–7 años) al 76 % (12 años): se puede aprender. No es un rasgo genético simple.
// Fuentes: John H. McDonald, «Myths of Human Genetics» (Univ. de Delaware), Mental Floss («Tongue rolling and 5 other oversimplified genetic traits»), Gizmodo («Yet another lesson that should be banished from biology»).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['Enrolla','lengua','sale?','genético:','nunca','Mentira.','gemelos','idénticos,','mismos','genes,','no.','Japón,','mitad','aprender.','Mándaselo','lado…','intente:'];
const HOOK={end:A(6)-.05,y:110,lines:[['¿PUEDES ENROLLAR',WHITE,108],['LA LENGUA?',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(19),.3,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
// cara grande de frente; roll 0 = lengua plana fuera, 1 = enrollada en U; o.sweat, o.hair, o.skin
function face(x,y,s,roll,o={}){const sk=o.skin||'#f1c4a0',hr=o.hair||'#3a2a1a';const r=roll;
  let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="260" width="220" height="240" fill="${o.coat||'#3a7bd5'}" ${sw(10)}/><circle r="300" fill="${sk}" ${sw(12)}/>`;
  g+=`<path d="M-300 -40 Q-310 -330 0 -330 Q310 -330 300 -40 Q250 -230 0 -240 Q-250 -230 -300 -40Z" fill="${hr}" ${sw(10)}/>`;
  g+=`<circle cx="-110" cy="-40" r="44" fill="#fff" ${sw(7)}/><circle cx="110" cy="-40" r="44" fill="#fff" ${sw(7)}/><circle cx="${-110+Math.sin(T*2)*6}" cy="-30" r="20" fill="${OUT}"/><circle cx="${110+Math.sin(T*2)*6}" cy="-30" r="20" fill="${OUT}"/>`;
  g+=`<path d="M-160 -110 q50 ${o.sad?20:-25} 100 0 M60 -110 q50 ${o.sad?20:-25} 100 0" fill="none" ${sw(9)}/>`;
  g+=`<ellipse cx="0" cy="150" rx="120" ry="80" fill="#5a1a2a" ${sw(9)}/>`;
  // lengua: plana (ancha y redondeada) → enrollada (U vista de frente: dos bordes que suben y un hueco oscuro)
  const fl=cl(1-r*2),ro=cl(r*2-1);
  if(fl>0)g+=`<g opacity="${fl}"><path d="M-110 150 Q-120 300 0 310 Q120 300 110 150 Z" fill="#ff7a9a" ${sw(9)}/><path d="M0 170 V270" stroke="#d85a7a" stroke-width="8"/></g>`;
  if(ro>0)g+=`<g opacity="${ro}"><path d="M-62 150 L-66 250 L66 250 L62 150Z" fill="#ff7a9a" ${sw(9)}/><circle cx="0" cy="270" r="${lerp(60,82,ro)}" fill="#ff8aa6" ${sw(10)}/><ellipse cx="0" cy="252" rx="${36*ro+4}" ry="${30*ro+4}" fill="#6a1a2a" ${sw(6)}/><path d="M-14 ${190} Q0 ${215} 14 190" fill="none" stroke="#d85a7a" stroke-width="7"/><path d="M-70 300 Q0 345 70 300" fill="none" stroke="#d85a7a" stroke-width="7"/></g>`;
  if(o.sweat)g+=`<path d="M230 -160 q20 40 0 60 q-20 -20 0 -60Z" fill="#7fd0ff" ${sw(5)} transform="translate(0,${(T*60)%40})"/>`;
  return g+'</g>'}
function classroom(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#d8c08a"/>`+`<rect x="80" y="620" width="920" height="560" fill="#2a4a3a" ${sw(12)}/><rect x="60" y="1180" width="960" height="40" fill="#8a5a34" ${sw(8)}/>`;
  // ADN dibujado con tiza
  let d='';for(let i=0;i<9;i++){const y=680+i*55,a=Math.sin(i*.8)*120;d+=`<path d="M${330-a} ${y} L${330+a} ${y}" stroke="#e8f0e0" stroke-width="7"/><circle cx="${330-a}" cy="${y}" r="12" fill="#e8f0e0"/><circle cx="${330+a}" cy="${y}" r="12" fill="#e8f0e0"/>`}
  s+=d+txt(740,820,'= GENES',70,'#e8f0e0','Anton',0);
  return s+`<rect x="-200" y="1780" width="1480" height="500" fill="#8a5a34" ${sw(8)}/>`}
const PROF=o=>person(Object.assign({skin:'#f1c4a0',hair:'#8a8a8a',hs:'short',glasses:true,must:'#8a8a8a',coat:'#7a5a3a',cs:'suit',tie:'#d8282e',pants:'#3a3a4a'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#d8a040',hs:'long',fem:true,coat:'#e8443a',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>sky('g_dawn')+rays(540,1150,'#fff',.15,16,T*.3)+face(540,1300,1.2,cl(.5+.8*Math.sin(T*2.0+1.2)))+exclaim(880,780,(lt-.4)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.2,540,1300],[A(6)-.2,1.0,540,1200]],draw:(lt)=>HOOKSC(lt)},
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(19)-A(6),1.06,540,1250]],draw:(lt)=>{let s=classroom()+PROF({x:820,y:1800,s:.9,talk:1,arms:[150,12],elbows:[-60,5],look:-.5});
   const p=lt>A(13)-A(6);if(p){s+=sticker(320,1400,'NACES SABIENDO',62,'#3ad66b',OUT,-5,(lt-(A(13)-A(6)))/.3)+sticker(320,1560,'NUNCA PODRÁS',62,RED,'#fff',4,(lt-(A(16)-A(6)))/.3)}
   return s+sticker(540,1720,'«ES GENÉTICO»',100,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(19)-.1,tr:'flash',cam:[[0,1.15,540,1100],[A(20)-A(19)+.3,1.05,540,1150]],draw:(lt)=>classroom()+UST(540,950,'¡MENTIRA!',cl(lt/.3),RED,150,-8)},
 {at:A(20)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(35)-A(20),1.08,540,1250]],draw:(lt)=>{let s=sky('g_wall');const sp=lt>A(27)-A(20);
   s+=face(290,1200,.82,sp?1:0,{coat:'#ffd23f'})+face(790,1200,.82,0,{coat:'#ffd23f',sweat:sp,sad:sp});
   if(sp){s+=UST(300,700,'SÍ',cl((lt-(A(28)-A(20)))/.3),'#2a9a4a',100,-6)+UST(780,700,'NO',cl((lt-(A(33)-A(20)))/.3),RED,100,6)}
   return s+sticker(540,1700,lt<A(23)-A(20)?'GEMELOS IDÉNTICOS':'MISMOS GENES',100,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(35)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(52)-A(35),1.05,540,1200]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,600,.2);
   const b1=eo(cl((lt-(A(41)-A(35)))/.7)),b2=eo(cl((lt-(A(48)-A(35)))/.7));const base=1480;
   s+=`<path d="M120 ${base} H960" ${sw(10)}/>`;
   s+=`<rect x="220" y="${base-540*b1}" width="240" height="${540*b1}" fill="#3aa0ff" ${sw(9)}/><rect x="620" y="${base-760*b2}" width="240" height="${760*b2}" fill="${YEL}" ${sw(9)}/>`;
   s+=txt(340,base+90,'6 AÑOS',64,'#fff','Anton',12)+txt(740,base+90,'12 AÑOS',64,'#fff','Anton',12);
   if(b1>.1)s+=txt(340,base-540*b1-30,'LA MITAD',62,'#fff','Anton',12);if(b2>.1)s+=txt(740,base-760*b2-30,'3 DE CADA 4',62,YEL,'Anton',12);
   return s+sticker(540,1720,'NIÑOS DE JAPÓN',100,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(52)-.1,tr:'iris',cam:[[0,1.0,540,1200],[A(55)-A(52),1.12,540,1250]],draw:(lt)=>{const r=eo(cl((lt-.3)/.8));
   return sky('g_dawn')+rays(540,1150,'#fff',.15,16,T*.3)+face(540,1200,1.1,r)+UST(540,1720,'¡SE APRENDE!',cl((lt-(A(54)-A(52)))/.3),'#2a9a4a',120,-5)}},
 {at:A(55)-.1,tr:'slide',cam:[[0,1,540,1000],[1.6,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1180,.9,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,smile:1,look:.5})+F2({x:920,y:1820,s:.55,smile:1,look:-.5});
   return s+sticker(540,800,'A QUIEN TENGAS AL LADO',84,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(65)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[3,1.12,540,1250]],draw:(lt)=>HOOKSC(lt+.6)},
];
