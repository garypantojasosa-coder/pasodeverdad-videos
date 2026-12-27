// PV125 · Bate y pelota (Test de Reflexión Cognitiva, Shane Frederick 2005): bate + pelota = 1,10 €; el bate cuesta 1 € más → la pelota cuesta 5 céntimos, no 10.
// Más del 50 % de los estudiantes de Harvard, MIT y Princeton dieron la respuesta intuitiva (10 céntimos); >80 % en universidades menos selectivas (Kahneman, «Pensar rápido, pensar despacio»).
// Fuentes: Frederick 2005 (J. Economic Perspectives); Wikipedia «Cognitive reflection test»; TheJournal.ie (2012, Kahneman); PMC5225989.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['fallas…','bate','pelota','1,10 €.','1 €','más','¿Cuánto','pelota?','¿10 céntimos?','Inocente.','1,20 €.','5 céntimos.','mitad','Harvard,','MIT','Princeton','cayó.','rápida…','comprueba.','Inocentes:','listo','familia…','2 segundos.'];
const HOOK={end:A(5)-.05,y:90,lines:[['SI CONTESTAS EN 2 S',WHITE,104],['FALLAS',YEL,170]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(25),.35,12],[A(55),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function bat(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-30 300 L-22 -40 Q-60 -330 0 -360 Q60 -330 22 -40 L30 300Z" fill="#d9a066" ${sw(10)}/><rect x="-40" y="290" width="80" height="34" rx="12" fill="#8a5a2a" ${sw(8)}/><path d="M-8 -300 Q-30 -150 -10 -20" stroke="#f2c894" stroke-width="12" fill="none"/></g>`}
function ball(x,y,r){return `<g transform="translate(${x},${y})"><circle r="${r}" fill="#fff" ${sw(9)}/><path d="M${-r*.62} ${-r*.75} Q${-r*.15} 0 ${-r*.62} ${r*.75} M${r*.62} ${-r*.75} Q${r*.15} 0 ${r*.62} ${r*.75}" stroke="${RED}" stroke-width="${r*.09}" fill="none" stroke-dasharray="${r*.12} ${r*.08}"/></g>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function watch(x,y,s,v,lab){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="-190" width="52" height="40" rx="8" fill="#ddd" ${sw(7)}/><circle cx="0" cy="0" r="150" fill="#fff" ${sw(12)}/><path d="M0 0 L${110*Math.sin(v*6.28)} ${-110*Math.cos(v*6.28)}" ${sw(12)}/>${txt(0,95,lab,70,RED,'Anton',0)}</g>`}
const P1={skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a8a4a',cs:'sweater'};
const LISTO={skin:'#e9b48c',hair:'#1a1a1a',hs:'messy',coat:'#3a5ab0',cs:'sweater'};
const PEOPLE=[{skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater'},{skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#3aa0ff',cs:'sweater'}];
function monigote(x,y,s,rot){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0 -90 a30 30 0 1 1 0.1 0 M-8 -32 L-60 -60 M8 -32 L60 -60 M0 -30 L0 40 M0 40 L-40 110 M0 40 L40 110" fill="#fff" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M0 -90 a30 30 0 1 1 0.1 0 M-8 -32 L-60 -60 M8 -32 L60 -60 M0 -30 L0 40 M0 40 L-40 110 M0 40 L40 110" fill="none" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/></g>`}
function eq(y,a,b,c,ok,p){if(p<=0)return'';const k=back(p);return `<g transform="translate(540,${y}) scale(${k})"><rect x="-480" y="-90" width="960" height="180" rx="30" fill="#fff" ${sw(10)}/>${txt(-300,30,a,92,OUT,'Anton',0)}${txt(-160,30,'+',92,OUT,'Anton',0)}${txt(0,30,b,92,OUT,'Anton',0)}${txt(150,30,'=',92,OUT,'Anton',0)}${txt(320,30,c,92,ok?'#2a9a4a':RED,'Anton',0)}</g>`}
const HOOKSC=(lt)=>{let s=bg('#183a5c')+rays(540,1250,'#fff6c8',.12,16,T*.3);
  s+=bat(400,1180,1.0,-18)+ball(740,1290,115);
  const v=cl(A(4)>0?lt/2:0);s+=watch(860,800,.75,lt/2,lt<2?(2-Math.floor(lt))+' s':'¡YA!');
  s+=`<g transform="translate(540,1730)"><rect x="-470" y="-120" width="940" height="250" rx="30" fill="#2a2140" stroke="#fff" stroke-width="10"/>${txt(0,-20,'BATE + PELOTA = 1,10 €',76,WHITE,'Anton',14)}${txt(0,90,'BATE = PELOTA + 1 €',76,YEL,'Anton',14)}</g>`;
  return s};
const SCENES=[
 {at:0,cam:[[0,1.0,540,1100],[A(12)-.2,1.05,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // El bate cuesta 1 € más que la pelota.
 {at:A(12)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(20)-A(12),1.05,540,1150]],draw:(lt)=>{let s=bg('#2a2140');
   s+=bat(330,1250,1.1,0)+ball(760,1450,110);
   s+=tag(330,840,'PELOTA + 1 €',80,YEL,-5,(lt-(A(15)-A(12)))/.3)+tag(760,1680,'PELOTA',70,WHITE,4,(lt-(A(19)-A(12)))/.3);
   return s+(lt>A(16)-A(12)?arrow([700,1330],[430,1100],cl((lt-(A(16)-A(12)))/.4),YEL,22):'')}},
 // ¿Cuánto cuesta la pelota?
 {at:A(20)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(24)-A(20),1.1,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1200,'#fff6c8',.14,16,T*.3);
   s+=ball(540,1250,230)+`<g transform="translate(540,1250) scale(${back(cl(lt/.3))})">${txt(0,70,'?',260,YEL,'Anton',22)}</g>`;
   return s+watch(860,800,.6,lt/1.5,'1 s')}},
 // ¿10 céntimos? Inocente.
 {at:A(24)-.08,tr:'flash',cam:[[0,1.0,540,1200],[A(26)-A(24),1.05,540,1200]],draw:(lt)=>{let s=bg('#183a5c');
   const sh=lt>A(25)-A(24)?.8:0;
   s+=person(Object.assign({},P1,{x:540,y:1900,s:.85,smile:sh?0:1,shock:sh,talk:!sh,arms:sh?[150,150]:[20,20],elbows:[30,30]}));
   s+=lt>A(25)-A(24)?monigote(680,1640,.9,12+Math.sin(T*6)*4):'';
   s+=tag(540,780,'¿10 CÉNTIMOS?',110,WHITE,-3,lt/.25);
   return s+UST(540,1010,'¡INOCENTE!',cl((lt-(A(25)-A(24)))/.25),RED,150,-8)}},
 // Si costara 10, el bate costaría 1,10 € y juntos 1,20 €.
 {at:A(26)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(36)-A(26),1.04,540,1150]],draw:(lt)=>{let s=bg('#f3e2c4');
   s+=ball(250,1000,90)+tag(250,1140,'0,10',70,WHITE,-4,(lt-(A(28)-A(26)))/.3);
   s+=bat(760,1050,.75,20)+tag(760,1180,'1,10',70,WHITE,4,(lt-(A(32)-A(26)))/.3);
   s+=eq(1480,'0,10','1,10','1,20',false,(lt-(A(35)-A(26)))/.3);
   return s+UST(540,1700,'✗ NO CUADRA',cl((lt-(A(35)-A(26))-.3)/.3),RED,96,-6)}},
 // La pelota cuesta 5 céntimos.
 {at:A(36)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(40)-A(36),1.05,540,1150]],draw:(lt)=>{let s=bg('#1f4a3a')+rays(540,1150,'#fff6c8',.12,16,T*.3);
   s+=ball(540,1050,170)+counterBox(540,1120,'5 cts','',cl((lt-(A(39)-A(36)))/.3),YEL);
   s+=eq(1520,'0,05','1,05','1,10',true,(lt-(A(39)-A(36))-.2)/.3);
   return s+UST(540,1680,'✓ ESTA SÍ',cl((lt-(A(39)-A(36))-.5)/.3),'#2a9a4a',90,-6)}},
 // Más de la mitad de Harvard, MIT y Princeton cayó.
 {at:A(40)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(56)-A(40),1.06,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+stars(50,700,3);
   const U=[['HARVARD','#a51c30',A(49)],['MIT','#8a8b8c',A(51)],['PRINCETON','#e77500',A(54)]];
   U.forEach(([n,c,at],i)=>{const x=200+i*340;s+=`<g transform="translate(${x},${930})"><path d="M-130 0 L0 -90 L130 0Z" fill="${c}" ${sw(8)}/><rect x="-120" y="0" width="240" height="190" fill="#e8dcc4" ${sw(8)}/><rect x="-80" y="40" width="40" height="150" fill="${c}" ${sw(5)}/><rect x="40" y="40" width="40" height="150" fill="${c}" ${sw(5)}/></g>`;
     s+=tag(x,1180,n,i===2?56:66,c===('#8a8b8c')?WHITE:YEL,i%2?4:-4,(lt-(at-A(40)))/.3)});
   s+=lt>A(44)-A(40)?counterBox(540,1640,'+50 %','CAYÓ',cl((lt-(A(44)-A(40)))/.3),YEL):'';
   return s}},
 // Tu cerebro suelta la respuesta rápida… y no la comprueba.
 {at:A(56)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(66)-A(56),1.06,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=`<g transform="translate(540,1150)"><path d="M-260 40 Q-300 -200 -100 -230 Q0 -330 120 -230 Q310 -210 270 20 Q300 200 100 210 Q0 280 -110 210 Q-300 220 -260 40Z" fill="#f4a6c0" ${sw(10)}/><path d="M0 -250 Q-30 0 0 220 M-200 -80 q60 30 120 0 M80 -60 q60 -30 130 10 M-180 100 q70 -30 140 10 M60 120 q60 30 140 -10" fill="none" ${sw(7)}/></g>`;
   const p=cl((lt-(A(61)-A(56)))/.3);
   s+=p>0?`<g transform="translate(540,800) scale(${back(p)})"><path d="M-40 -110 L40 -110 L0 -10 L60 -10 L-50 140 L-10 20 L-60 20Z" fill="${YEL}" ${sw(8)}/></g>`:'';
   s+=tag(540,1440,'10 CÉNTIMOS ⚡',84,YEL,-4,(lt-(A(59)-A(56)))/.3);
   return s+UST(540,1660,'SIN COMPROBAR',cl((lt-(A(65)-A(56)))/.3),RED,90,-6)}},
 // Hoy es el día de los Inocentes: pregúntaselo al listo de la familia…
 {at:A(66)-.08,tr:'slide',cam:[[0,1,540,1200],[A(79)-A(66),1.05,540,1200]],draw:(lt)=>{let s=bg('#183a5c')+snow(40,90,3);
   s+=calPage(250,880,.85,'DICIEMBRE','28',RED,lt/.3);
   s+=person(Object.assign({},LISTO,{x:330,y:1760,s:.95,smile:1,look:.5}))+monigote(470,1470,.8,10+Math.sin(T*6)*4);
   s+=tag(330,1150,'EL LISTO',80,YEL,-4,(lt-(A(75)-A(66)))/.3);
   return s+phone(800,1300,.75,(lt-(A(73)-A(66)))/.35,'ENVIAR')}},
 // …en 2 segundos → vuelve al principio (bucle)
 {at:A(79)-.06,tr:'zoom',cam:[[0,1.0,540,1100],[3,1.03,540,1120]],draw:(lt)=>HOOKSC(lt)},
];
function calPage(x,y,s,top,big,col=RED,p=1){if(p<=0)return '';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k}) rotate(4)"><rect x="-160" y="-190" width="320" height="380" rx="20" fill="#fff" ${sw(10)}/><rect x="-160" y="-190" width="320" height="110" rx="20" fill="${col}" ${sw(10)}/>${txt(0,-112,top,64,'#fff','Anton',0)}${txt(0,90,big,150,OUT,'Anton',0)}</g>`}
