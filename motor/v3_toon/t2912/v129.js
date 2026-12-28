// PV129 · «Tápate la nariz y tararea»: con la boca cerrada y la nariz tapada el zumbido se apaga en un par de segundos.
// Para que suene, el aire tiene que pasar por las cuerdas vocales y salir; con la boca cerrada sale por la nariz (la «m» y la «n» son sonidos nasales).
// Si se tapa, la presión por encima de las cuerdas vocales iguala a la de los pulmones, deja de pasar aire y dejan de vibrar.
// Fuentes: Cleveland Clinic (cuerdas vocales y nasofaringe); Healthline «Nasal voice» (voz hiponasal al estar congestionado: m, n y ng); Grunge/The World (explicación divulgativa); fonética: /m/ y /n/ consonantes nasales.
const CHIP='PASÓ DE VERDAD · RETO';
const A=i=>WORDS[i].s;
const KEY=['nariz','tararea','cerrada.','¿Nada?','2 segundos,','apaga.','aire','salir','sitio:','nariz.','tapas,','atrapado,','presión','sube…','cuerdas','vocales','vibrar.','M','N','raras','resfriado.','Mándaselo','tarareando…','tararee.'];
const HOOK={end:A(7)-.05,y:90,lines:[['TÁPATE LA NARIZ',WHITE,118],['Y TARAREA',YEL,170]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(11),.3,10],[A(49),.4,12]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
const SK='#f1c4a0';
function note(x,y,s,col=YEL,op=1){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(T*4+x)*10})" opacity="${op}"><path d="M0 0 V-90 L50 -110 V-20" fill="none" stroke="${OUT}" stroke-width="22" stroke-linecap="round"/><path d="M0 0 V-90 L50 -110 V-20" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"/><ellipse cx="-16" cy="0" rx="26" ry="20" fill="${col}" ${sw(7)}/><ellipse cx="34" cy="-20" rx="26" ry="20" fill="${col}" ${sw(7)}/></g>`}
// notas que salen de (x,y); fade 0..1 (1 = se apagan)
function notes2(x,y,fade=0,n=5){let s='';for(let i=0;i<n;i++){const u=(T*.6+i/n)%1;const op=(1-u)*(1-fade);if(op<=0.02)continue;s+=note(x+u*260+Math.sin(T*3+i)*30,y-u*380,.9+u*.4,fade>.5?'#9aa6bd':YEL,op)}return s}
// cara grande de frente
function face(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${o.tilt||Math.sin(T*2)*2})">`;const puff=o.puff||0;
  g+=`<path d="M-150 260 Q-150 160 -80 150 L80 150 Q150 160 150 260Z" fill="${o.coat||'#3a7bd5'}" ${sw(9)}/><rect x="-40" y="110" width="80" height="60" fill="${SK}" ${sw(7)}/>`;
  g+=`<ellipse cx="0" cy="0" rx="${170+puff*14}" ry="190" fill="${SK}" ${sw(10)}/>`;
  g+=`<path d="M-170 -30 Q-190 -210 0 -200 Q190 -210 170 -30 Q140 -130 40 -150 Q-60 -120 -170 -30Z" fill="${o.hair||'#5a3a1a'}" ${sw(8)}/>`;
  if(puff)g+=`<circle cx="-110" cy="60" r="${30+puff*16}" fill="#ff8a8a" opacity=".55"/><circle cx="110" cy="60" r="${30+puff*16}" fill="#ff8a8a" opacity=".55"/>`;
  const sh=o.shock;g+=`<circle cx="-62" cy="-30" r="${sh?30:22}" fill="#fff" ${sw(6)}/><circle cx="62" cy="-30" r="${sh?30:22}" fill="#fff" ${sw(6)}/><circle cx="-60" cy="-26" r="11" fill="${OUT}"/><circle cx="64" cy="-26" r="11" fill="${OUT}"/>`;
  g+=`<path d="M-95 ${-75-(sh?14:0)} Q-62 ${-92-(sh?14:0)} -30 -78 M30 -78 Q62 ${-92-(sh?14:0)} 95 ${-75-(sh?14:0)}" fill="none" ${sw(8)}/>`;
  g+=`<path d="M-8 -10 Q-26 40 -20 54 Q0 64 22 54" fill="${o.redNose?'#ff6a6a':SK}" ${sw(7)}/>`;
  if(o.mouth==='open')g+=`<ellipse cx="0" cy="110" rx="40" ry="34" fill="#6a1a2a" ${sw(7)}/>`;
  else if(o.mouth==='zip')g+=`<path d="M-60 105 H60" ${sw(9)}/>${[-45,-25,-5,15,35].map(v=>`<path d="M${v} 95 V115" stroke="#c9c9c9" stroke-width="8"/>`).join('')}<rect x="52" y="96" width="22" height="30" rx="5" fill="#c9c9c9" ${sw(5)}/>`;
  else g+=`<path d="M-44 104 Q0 ${116-puff*6} 44 104" fill="none" ${sw(9)}/>`;
  if(o.pinch)g+=`<path d="M150 100 Q230 180 230 300" fill="none" stroke="${OUT}" stroke-width="86" stroke-linecap="round"/><path d="M150 100 Q230 180 230 300" fill="none" stroke="${o.coat||'#3a7bd5'}" stroke-width="66" stroke-linecap="round"/><path d="M30 20 Q70 -10 130 30 Q180 70 150 110 Q110 130 60 80Z" fill="${SK}" ${sw(7)}/><ellipse cx="-30" cy="30" rx="18" ry="26" fill="${SK}" ${sw(6)}/><path d="M-30 50 Q0 90 40 60" fill="none" stroke="${SK}" stroke-width="22"/><ellipse cx="34" cy="32" rx="20" ry="28" fill="${SK}" ${sw(6)}/>`;
  return g+'</g>'}
// corte de la cabeza de perfil (mira a la derecha)
function prof(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="M-220 -40 Q-230 -270 -20 -280 Q170 -280 200 -110 Q205 -60 250 -10 Q262 14 220 20 L215 60 Q240 80 220 110 Q230 150 200 170 Q120 220 70 210 L60 470 L-120 470 L-130 160 Q-230 100 -220 -40Z" fill="${SK}" ${sw(10)}/>`;
  g+=`<path d="M-200 -80 Q-210 -260 -20 -265 Q140 -265 180 -150 Q60 -200 -80 -160 Q-170 -130 -200 -80Z" fill="#5a3a1a" ${sw(7)}/>`;
  g+=`<circle cx="110" cy="-90" r="14" fill="${OUT}"/>`;
  // conductos: nariz (arriba) y boca, unidos en la garganta
  g+=`<path d="M230 0 Q140 -40 40 -20 Q-20 -10 -30 60 L-30 470" fill="none" stroke="#c9566a" stroke-width="56" stroke-linecap="round"/><path d="M230 0 Q140 -40 40 -20 Q-20 -10 -30 60 L-30 470" fill="none" stroke="#ffb3c0" stroke-width="36" stroke-linecap="round"/>`;
  g+=`<path d="M210 120 Q120 100 40 110 Q0 115 -20 160" fill="none" stroke="#c9566a" stroke-width="50" stroke-linecap="round"/><path d="M210 120 Q120 100 40 110 Q0 115 -20 160" fill="none" stroke="${o.mouthOpen?'#ffb3c0':'#e88a9a'}" stroke-width="30" stroke-linecap="round"/>`;
  if(!o.mouthOpen)g+=`<path d="M190 98 L230 140" ${sw(14)}/>`;
  // cuerdas vocales
  const vib=o.vib==null?1:o.vib;const a=Math.sin(T*60)*14*vib;
  g+=`<path d="M-80 ${320+a} L-30 345 M20 ${320-a} L-30 345" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M-80 ${320+a} L-30 345 M20 ${320-a} L-30 345" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`;
  if(o.clip)g+=`<g transform="translate(240,0)"><rect x="-30" y="-60" width="60" height="120" rx="18" fill="${RED}" ${sw(8)}/><path d="M-30 -20 H30 M-30 20 H30" stroke="#fff" stroke-width="6"/></g>`;
  g+='</g>';return g}
// puntos de aire subiendo por la garganta y saliendo por la nariz; trap = vuelven y se acumulan
function airDots(x,y,s,trap=0,p=1){if(p<=0)return'';const P=[[-30,470],[-30,200],[-30,60],[-20,-10],[40,-20],[140,-40],[230,0],[330,10]];
  const at=u=>{const L=P.length-1,k=Math.min(L-1,Math.floor(u*L)),f=u*L-k;return [P[k][0]+(P[k+1][0]-P[k][0])*f,P[k][1]+(P[k+1][1]-P[k][1])*f]};
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<10;i++){let u=(T*.5+i/10)%1;if(trap)u=u*(1-trap*.3)+trap*.55*rnd(i);if(u>cl(p))continue;const [px,py]=at(u);g+=`<circle cx="${px+(trap?Math.sin(T*9+i)*18:0)}" cy="${py+(trap?Math.cos(T*8+i)*18:0)}" r="16" fill="#7fd0ff" ${sw(5)}/>`}return g+'</g>'}
function gauge(x,y,v,p=1){if(p<=0)return'';const a=-120+240*cl(v);return `<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="130" fill="#fff" ${sw(10)}/><path d="M-90 60 A110 110 0 1 1 90 60" fill="none" stroke="#3ad66b" stroke-width="20"/><path d="M60 -95 A110 110 0 0 1 100 50" fill="none" stroke="${RED}" stroke-width="20"/><g transform="rotate(${a})"><path d="M-10 0 L0 -100 L10 0Z" fill="${OUT}"/></g><circle r="16" fill="${OUT}"/>${txt(0,95,'PRESIÓN',38,OUT,'Anton',0)}</g>`}
function stopw(x,y,v,p=1){if(p<=0)return'';const a=v*360;return `<g transform="translate(${x},${y}) scale(${back(p)})"><rect x="-26" y="-170" width="52" height="40" rx="8" fill="#9aa6bd" ${sw(7)}/><circle r="140" fill="#fff" ${sw(10)}/><path d="M0 0 L0 -110 A110 110 0 ${a>180?1:0} 1 ${Math.sin(a*Math.PI/180)*110} ${-Math.cos(a*Math.PI/180)*110}Z" fill="${RED}" opacity=".35"/><path d="M0 0 L${Math.sin(a*Math.PI/180)*110} ${-Math.cos(a*Math.PI/180)*110}" ${sw(10)}/><circle r="14" fill="${OUT}"/></g>`}
function volBars(x,y,v){let s='';for(let i=0;i<6;i++){const on=i<Math.round(6*cl(v));s+=`<rect x="${x+i*60}" y="${y-40-i*30}" width="44" height="${40+i*30}" rx="8" fill="${on?'#3ad66b':'#4a4560'}" ${sw(6)}/>`}return s}
function tissue(x,y){return `<g transform="translate(${x},${y})"><rect x="-90" y="-50" width="180" height="100" rx="12" fill="#7fc4e8" ${sw(8)}/><path d="M-30 -50 Q0 -130 30 -50" fill="#fff" ${sw(7)}/></g>`}
const SING={skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater',pants:'#2a2a3a'};
const HOOKSC=(lt)=>{const f=cl((lt-1.0)/1.0);let s=bg('#1d1640')+rays(540,1250,'#b48cff',.16,18,T*.4);
  s+=face(540,1250,1.6,{pinch:true,puff:f,shock:f>.8});
  s+=notes2(600,1420,f,5);
  return s+volBars(700,1730,1-f)};
const SCENES=[
 {at:0,cam:[[0,1.0,540,1250],[A(7)-.2,1.05,540,1250]],draw:(lt)=>HOOKSC(lt)},
 // … con la boca cerrada.
 {at:A(7)-.08,tr:'zoom',cam:[[0,1.2,540,1300],[A(11)-A(7),1.3,540,1320]],draw:(lt)=>bg('#2a2140')+face(540,1250,1.6,{pinch:true,mouth:'zip'})+notes2(600,1420,.3,4)+sticker(540,1640,'BOCA CERRADA',84,YEL,OUT,-3,(lt-.2)/.3)},
 // ¿Nada? A los 2 segundos, el sonido se apaga.
 {at:A(11)-.08,tr:'flash',cam:[[0,1.0,540,1250],[A(19)-A(11),1.05,540,1250]],draw:(lt)=>{const v=cl((lt-(A(12)-A(11)))/(A(17)-A(12)));let s=bg('#3a2a5a');
   s+=face(330,1300,1.0,{pinch:true,puff:v,shock:v>.9})+notes2(360,1400,v,4);
   s+=stopw(800,1050,v*2/12*6,(lt-(A(13)-A(11)))/.3)+txt(800,1260,'2 s',90,YEL,'Anton',14);
   return s+volBars(640,1700,1-v)+UST(540,1500,'¡SE APAGA!',cl((lt-(A(18)-A(11)))/.25),RED,96,-6)}},
 // Para tararear, el aire tiene que salir por algún sitio:
 {at:A(19)-.08,tr:'iris',cam:[[0,1.0,540,1200],[A(29)-A(19),1.04,540,1200]],draw:(lt)=>{let s=bg('#183a5c')+prof(470,1050,1.05,{});
   s+=airDots(470,1050,1.05,0,cl((lt-(A(21)-A(19)))/1.2));
   return s+sticker(540,1660,'EL AIRE TIENE QUE SALIR',64,'#7fd0ff',OUT,-3,(lt-(A(23)-A(19)))/.3)}},
 // con la boca cerrada, sale por la nariz.
 {at:A(29)-.08,tr:'slide',cam:[[0,1.0,540,1200],[A(37)-A(29),1.08,600,1150]],draw:(lt)=>{let s=bg('#183a5c')+prof(470,1050,1.05,{})+airDots(470,1050,1.05,0,1);
   s+=notes2(820,980,0,4);
   return s+sticker(540,1660,'SALE POR LA NARIZ',76,YEL,OUT,3,(lt-(A(33)-A(29)))/.3)}},
 // Si te la tapas, el aire se queda atrapado, la presión sube…
 {at:A(37)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(49)-A(37),1.05,540,1200]],draw:(lt)=>{const v=cl((lt-(A(46)-A(37)))/(A(49)-A(46)));let s=bg('#3a2a5a')+prof(400,1050,1.0,{clip:lt>.3});
   s+=airDots(400,1050,1.0,cl((lt-.4)/.8),1);
   s+=gauge(860,1450,.2+.8*v,(lt-(A(46)-A(37)))/.3);
   return s+sticker(380,1650,'¡ATRAPADO!',90,RED,'#fff',-4,(lt-(A(44)-A(37)))/.3)}},
 // y tus cuerdas vocales dejan de vibrar.
 {at:A(49)-.08,tr:'flash',cam:[[0,2.2,440,1390],[A(56)-A(49),2.3,440,1390]],draw:(lt)=>{const vib=1-cl((lt-(A(53)-A(49)))/.5);let s=bg('#3a2a5a')+prof(470,1050,1.0,{clip:true,vib});
   return s+sticker(540,780,'CUERDAS VOCALES',70,'#fff',OUT,-3,(lt-.1)/.3)+UST(540,1550,'STOP',cl((lt-(A(54)-A(49)))/.25),RED,130,-6)}},
 // Por eso la M y la N suenan tan raras cuando estás resfriado.
 {at:A(56)-.08,tr:'iris',cam:[[0,1.0,540,1250],[A(69)-A(56),1.05,540,1250]],draw:(lt)=>{let s=bg('#2a4a3a')+snow(30,90,4);
   s+=face(540,1300,1.2,{redNose:lt>A(66)-A(56),mouth:'open',coat:'#e8443a'})+tissue(850,1600);
   const pM=cl((lt-(A(59)-A(56)))/.3),pN=cl((lt-(A(62)-A(56)))/.3);
   s+=pM>0?`<g transform="translate(250,950) scale(${back(pM)}) rotate(${Math.sin(T*8)*8})">${txt(0,60,'M',220,YEL,'Anton',20)}</g>`:'';
   s+=pN>0?`<g transform="translate(830,950) scale(${back(pN)}) rotate(${Math.sin(T*8+1)*8})">${txt(0,60,'N',220,YEL,'Anton',20)}</g>`:'';
   return s+sticker(540,1700,'RESFRIADO: ¡SUENAN RARAS!',64,WHITE,OUT,-3,(lt-(A(67)-A(56)))/.3)}},
 // Mándaselo al que se pasa el día tarareando…
 {at:A(69)-.08,tr:'slide',cam:[[0,1,540,1250],[A(77)-A(69),1.05,540,1250]],draw:(lt)=>{let s=bg('#2a2140')+stars(30,700,6);
   s+=person(Object.assign({},SING,{x:320,y:1800,s:1.0,smile:1,talk:true,arms:[20,140],elbows:[0,40]}))+notes2(360,1050,0,5);
   s+=sticker(320,770,'EL QUE TARAREA TODO EL DÍA',54,WHITE,OUT,-3,(lt-(A(72)-A(69)))/.3);
   return s+phone(820,1300,.72,(lt-.1)/.35,'ENVIAR')}},
 // …y que se tape la nariz y tararee. → bucle
 {at:A(77)-.06,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.03,540,1250]],draw:(lt)=>HOOKSC(lt)},
];
