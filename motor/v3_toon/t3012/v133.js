// PV133 · Di «mamá» sin cerrar los labios. La /m/ es una consonante nasal BILABIAL: se forma con los labios juntos y el aire saliendo por la nariz.
// Con los labios separados, la oclusión se hace con la lengua contra los alvéolos → /n/ («nana»). /p/ y /b/ también son bilabiales.
// Ventrílocuos: sustituyen las labiales (b, p, m) por sonidos parecidos sin labios (p. ej. «n» o «ng» por «m») y el público oye lo que espera.
// Fuentes: Junta de Castilla y León, «Rasgos distintivos de los fonemas consonánticos» (/m/ nasal bilabial); Maher Studios (ventriloquía, «How do I say the hard letters»); Wikipedia «Ventriloquism».
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['«mamá»','cerrar','labios.','Ya.','abierta,','juntarlos…','«nana»?','torpeza:','M','existe','cierras','labios.','nariz,','cerrados','sonido.','lengua','N.','«papá»,','prueba.','ventrílocuos','cambian','letras','cerebro','esperaba.','Mándaselo','nunca','boca…','madre.'];
const HOOK={end:A(6)-.05,y:90,lines:[['DI “MAMÁ”',WHITE,150],['SIN CERRAR',YEL,140],['LOS LABIOS',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(13),.3,10],[A(48),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
const SK='#f1c4a0';
function brain(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-230 -90 -120 -140 Q-60 -200 20 -160 Q120 -200 180 -110 Q250 -30 200 60 Q190 140 90 140 Q20 180 -60 140 Q-190 150 -200 40Z" fill="#ff9ec4" ${sw(10)}/><path d="M-120 -60 Q-80 -100 -40 -60 Q0 -20 40 -70 Q90 -110 130 -50 M-150 40 Q-100 0 -60 40 Q-20 80 30 30 Q80 -10 150 50 M0 -150 Q-20 -100 10 -60" fill="none" stroke="#d1608c" stroke-width="10" stroke-linecap="round"/></g>`}
// boca: 'wide' abierta (labios separados), 'shut' labios juntos (M), 'tongue' abierta con la lengua arriba (N)
function mouth(m,talk=0){const o=talk?.6+.4*Math.abs(Math.sin(T*14)):1;
  if(m==='shut')return `<path d="M-70 110 Q0 96 70 110 Q0 150 -70 110Z" fill="#d9606a" ${sw(8)}/><path d="M-70 110 Q0 120 70 110" fill="none" ${sw(8)}/>`;
  let g=`<ellipse cx="0" cy="118" rx="72" ry="${58*o}" fill="#d9606a" ${sw(8)}/><ellipse cx="0" cy="118" rx="54" ry="${42*o}" fill="#5a1222"/><rect x="-36" y="${118-42*o}" width="72" height="16" rx="5" fill="#fff"/>`;
  if(m==='tongue')g+=`<path d="M-44 ${118+34*o} Q-20 ${118-30*o} 0 ${118-38*o} Q20 ${118-30*o} 44 ${118+34*o}Z" fill="#ff7a8a" ${sw(6)}/>`;
  else g+=`<ellipse cx="0" cy="${118+28*o}" rx="40" ry="16" fill="#ff7a8a"/>`;
  return g}
function mface(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${o.tilt||Math.sin(T*2)*2})">`;
  g+=`<path d="M-150 260 Q-150 160 -80 150 L80 150 Q150 160 150 260Z" fill="${o.coat||'#e8443a'}" ${sw(9)}/><rect x="-40" y="110" width="80" height="60" fill="${SK}" ${sw(7)}/>`;
  g+=`<ellipse cx="0" cy="0" rx="170" ry="200" fill="${o.skin||SK}" ${sw(10)}/>`;
  g+=`<path d="M-170 -30 Q-190 -210 0 -210 Q190 -210 170 -30 Q140 -130 40 -150 Q-60 -120 -170 -30Z" fill="${o.hair||'#a05a2a'}" ${sw(8)}/>`;
  const sh=o.shock;g+=`<circle cx="-62" cy="-40" r="${sh?30:22}" fill="#fff" ${sw(6)}/><circle cx="62" cy="-40" r="${sh?30:22}" fill="#fff" ${sw(6)}/><circle cx="-60" cy="-36" r="11" fill="${OUT}"/><circle cx="64" cy="-36" r="11" fill="${OUT}"/>`;
  g+=`<path d="M-95 ${-85-(sh?14:0)} Q-62 ${-102-(sh?14:0)} -30 -88 M30 -88 Q62 ${-102-(sh?14:0)} 95 ${-85-(sh?14:0)}" fill="none" ${sw(8)}/>`;
  g+=`<path d="M-8 -20 Q-26 30 -20 44 Q0 54 22 44" fill="${SK}" ${sw(7)}/>`;
  g+=mouth(o.m||'wide',o.talk);
  if(o.gap)g+=`<path d="M-120 ${70} H-90 M-120 ${170} H-90" ${sw(6)}/><path d="M-105 75 V165" stroke="${RED}" stroke-width="10"/><path d="M-118 92 L-105 75 L-92 92 M-118 148 L-105 165 L-92 148" fill="none" stroke="${RED}" stroke-width="8"/>`;
  return g+'</g>'}
// labios en primer plano: open 0 (juntos) .. 1 (abiertos)
function lips(x,y,s,open){const h=open*80;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-200" width="600" height="400" rx="60" fill="${SK}" ${sw(10)}/>
  <ellipse cx="0" cy="0" rx="200" ry="${10+h}" fill="#5a1222" ${sw(8)}/>
  <path d="M-210 ${-h/2} Q-100 ${-70-h} 0 ${-40-h} Q100 ${-70-h} 210 ${-h/2} Q100 ${-10-h/2} 0 ${-h/2} Q-100 ${-10-h/2} -210 ${-h/2}Z" fill="#d9606a" ${sw(8)}/>
  <path d="M-210 ${h/2} Q-100 ${20+h/2} 0 ${h/2} Q100 ${20+h/2} 210 ${h/2} Q100 ${90+h} 0 ${90+h} Q-100 ${90+h} -210 ${h/2}Z" fill="#d9606a" ${sw(8)}/></g>`}
function letter(x,y,t,s=1,col=YEL,p=1){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${s*back(p)}) rotate(-4)"><rect x="-110" y="-120" width="220" height="240" rx="26" fill="${col}" ${sw(10)}/>${txt(0,70,t,190,OUT,'Anton',0)}</g>`}
function nose2air(x,y,p){let s='';for(let i=0;i<6;i++){const u=(T*.8+i/6)%1;s+=`<circle cx="${x+u*240}" cy="${y+u*70+Math.sin(T*7+i)*10}" r="${14+u*10}" fill="#7fd0ff" opacity="${(1-u)*p}" ${sw(4)}/>`}return s}
function puppet(x,y,s,talk){const j=talk?Math.abs(Math.sin(T*12))*40:0;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="60" width="160" height="200" rx="30" fill="#2a8a4a" ${sw(9)}/><circle cx="0" cy="-30" r="110" fill="#ffb98a" ${sw(9)}/>
  <circle cx="-40" cy="-60" r="22" fill="#fff" ${sw(6)}/><circle cx="40" cy="-60" r="22" fill="#fff" ${sw(6)}/><circle cx="-38" cy="-56" r="9" fill="${OUT}"/><circle cx="42" cy="-56" r="9" fill="${OUT}"/><circle cx="-60" cy="0" r="18" fill="#ff7a8a" opacity=".6"/><circle cx="60" cy="0" r="18" fill="#ff7a8a" opacity=".6"/>
  <path d="M-60 20 H60" ${sw(8)}/><g transform="translate(0,${j})"><path d="M-62 22 Q0 70 62 22 L62 40 Q0 100 -62 40Z" fill="#ffb98a" ${sw(8)}/></g><path d="M-120 -110 Q0 -200 120 -110 Q0 -150 -120 -110Z" fill="#ffd23f" ${sw(8)}/></g>`}
const HOOKSC=(lt)=>bg('#1d1640')+rays(540,1250,'#ffb48c',.14,18,T*.4)+mface(540,1250,1.7,{m:'wide',talk:lt>.4&&lt<2.2,shock:lt>2.4});
const SCENES=[
 {at:0,cam:[[0,1.0,540,1250],[A(6)-.2,1.05,540,1250]],draw:(lt)=>HOOKSC(lt)},
 // Ya. Boca abierta, sin juntarlos…
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.15,540,1300],[A(11)-A(6),1.25,540,1320]],draw:(lt)=>bg('#2a2140')+mface(540,1250,1.6,{m:'wide',gap:lt>A(9)-A(6)})+sticker(540,1660,'BOCA ABIERTA',84,YEL,OUT,-3,(lt-(A(7)-A(6)))/.3)},
 // ¿Te sale «nana»?
 {at:A(11)-.08,tr:'flash',cam:[[0,1.0,540,1250],[A(14)-A(11),1.05,540,1250]],draw:(lt)=>bg('#3a2a5a')+rays(540,1250,'#fff6c8',.1,16,T*.3)+mface(540,1350,1.4,{m:'tongue',talk:true,shock:lt>.9})+bubble(560,900,'¿NANA?',cl((lt-(A(13)-A(11)))/.25),90,'left')},
 // No es torpeza: la M solo existe si cierras los labios.
 {at:A(14)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(25)-A(14),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=letter(540,880,'M',1.1,YEL,(lt-(A(18)-A(14)))/.3);
   const cls=lt>A(22)-A(14);s+=lips(540,1380,1.0,cls?0:.9);
   return s+UST(540,1700,'LABIOS JUNTOS',cl((lt-(A(23)-A(14)))/.3),'#2a9a4a',96,-5)}},
 // El aire sale por la nariz, y son los labios cerrados los que le dan ese sonido.
 {at:A(25)-.08,tr:'iris',cam:[[0,1.0,540,1200],[A(42)-A(25),1.06,540,1200]],draw:(lt)=>{let s=bg('#2a2140');
   s+=mface(470,1260,1.35,{m:'shut',tilt:0});s+=nose2air(470,1325,cl((lt-(A(27)-A(25)))/.3));
   s+=tag(560,1660,'AIRE POR LA NARIZ',62,'#7fd0ff',3,(lt-(A(29)-A(25)))/.3);
   return s+UST(860,1000,'= M',cl((lt-(A(39)-A(25)))/.3),RED,120,-5)}},
 // Sin ellos, tu lengua hace una N.
 {at:A(42)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[A(49)-A(42),1.05,540,1250]],draw:(lt)=>{let s=bg('#3a2a5a');
   s+=mface(540,1350,1.4,{m:'tongue',coat:'#9b6bff',hair:'#1a1a1a',skin:'#c98a5a'});
   s+=sticker(540,1700,'LENGUA ARRIBA',78,WHITE,OUT,-3,(lt-(A(45)-A(42)))/.3);
   return s+letter(870,1060,'N',.8,'#ff9a2a',(lt-(A(48)-A(42)))/.3)}},
 // Y con «papá», igual: prueba.
 {at:A(49)-.08,tr:'slide',cam:[[0,1.0,540,1250],[A(54)-A(49),1.05,540,1250]],draw:(lt)=>{let s=bg('#183a5c')+rays(540,1250,'#fff6c8',.1,16,T*.3);
   s+=mface(540,1380,1.35,{m:'wide',talk:true,coat:'#2a8a4a',hair:'#e8e8e8'});
   s+=letter(270,880,'P',.7,YEL,(lt-(A(51)-A(49)))/.3)+letter(810,880,'B',.7,YEL,(lt-(A(51)-A(49))-.2)/.3);
   return s+UST(540,1720,'¡PRUEBA!',cl((lt-(A(53)-A(49)))/.3),RED,110,-5)}},
 // Por eso los ventrílocuos cambian esas letras por otras parecidas… y tu cerebro oye la que esperaba.
 {at:A(54)-.08,tr:'iris',cam:[[0,1.0,540,1250],[A(71)-A(54),1.05,540,1250]],draw:(lt)=>{let s=bg('#5a1a2a')+`<path d="M-200 600 L1280 600 L1280 1900 L-200 1900Z" fill="#7a2a3a"/><rect x="-900" y="1800" width="2900" height="900" fill="#3a1a1a"/>`;
   s+=person({x:330,y:2000,s:.85,skin:'#e9b48c',hair:'#1a1a1a',hs:'short',coat:'#2a2a3a',cs:'suit',smile:1});
   s+=puppet(600,1430,.85,lt>A(58)-A(54));
   const sw2=lt>A(62)-A(54);s+=bubble(760,980,sw2?'¡MAMÁ!':'¡NANÁ!',cl((lt-(A(57)-A(54)))/.3),72,'left');
   s+=lt>A(66)-A(54)?brain(260,1000,.55):'';
   return s+UST(540,1700,'OYES LA M',cl((lt-(A(67)-A(54)))/.3),'#2a9a4a',100,-5)}},
 // Mándaselo al que nunca cierra la boca… a ver si así consigue
 {at:A(71)-.08,tr:'zoom',cam:[[0,1,540,1250],[A(84)-A(71),1.04,540,1250]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1250,'#fff6c8',.08,16,T*.3);
   s+=mface(500,1480,1.15,{m:'wide',talk:true,coat:'#9b6bff',hair:'#5a3a1a'});
   ['BLA','BLA','BLA'].forEach((b,i)=>{s+=bubble(180+i*220,1130+(i%2)*80,b,cl((lt-.3-i*.25)/.3),58,i%2?'right':'left')});
   return s+phone(870,1000,.45,lt/.35,'ENVIAR')+sticker(540,1720,'NUNCA CIERRA LA BOCA',66,YEL,OUT,-3,(lt-(A(75)-A(71)))/.3)}},
 // llamar a su madre → bucle
 {at:A(84)-.06,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.03,540,1250]],draw:(lt)=>HOOKSC(lt+.5)},
];
