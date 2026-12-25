// PV121 · «FELIZ / NAVIDAD Y / Y PRÓSPERO / AÑO NUEVO»: casi nadie ve la «Y» repetida a la primera.
// Versión española del clásico «Paris in the the spring»: lectura predictiva/de arriba abajo; la palabra repetida en el salto de línea se omite (ceguera a la repetición).
// Fuentes: Wikipedia «Paris in the the Spring»; Kanwisher (1987) «Repetition blindness» (Cognition); Psychonomic Bulletin & Review (2018) s13423-018-1492-z
// (lectores que no detectan palabras repetidas); UMD Physics Lecture Demos O4-02 «Paris in the spring – expectations».
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['voz','alta','cartel…','rápido.','¿Ya?','feliz','Navidad','próspero','nuevo.','despacio,','palabra.','griega','más.','Dos','seguidas.','escapa.','cerebro','letra:','frase','conoce…','salta','sobra,','salto','línea.','primera,','lince.','Mándaselo','alguien…','alta.'];
const HOOK={end:A(11)-.05,y:90,lines:[['LÉELO EN VOZ ALTA',WHITE,104],['¡RÁPIDO!',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(29),.3,10],[A(80),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#1f3a5a'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function xmas(){let s=bg('#183a5c')+snow(60,90,4);s+=`<rect x="-900" y="1700" width="2900" height="900" fill="#e8f1f8"/><path d="M-900 1700 H2000" ${sw(10)}/>`;return s}
// cartel triangular: líneas [texto, y]; palabras con caja de resaltado opcional
const LINES=[['FELIZ',1070],['NAVIDAD Y',1190],['Y PRÓSPERO',1310],['AÑO NUEVO',1425]];
const WORDSIGN=[[0,'FELIZ'],[1,'NAVIDAD'],[1,'Y'],[2,'Y'],[2,'PRÓSPERO'],[3,'AÑO'],[3,'NUEVO']];
function sign(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s}) translate(-540,-1150)">`;
  g+=`<rect x="522" y="1480" width="36" height="420" fill="#8a8f99" ${sw(8)}/>`;
  g+=`<path d="M540 640 L990 1500 L90 1500Z" fill="${RED}" ${sw(14)} stroke-linejoin="round"/><path d="M540 760 L895 1440 L185 1440Z" fill="#fff" ${sw(6)}/>`;
  // palabras una a una (para resaltar)
  const fs=84;LINES.forEach(([l,ly],li)=>{const parts=l.split(' ');const ws=parts.map(p=>mw(p,fs,'Anton'));const gap=fs*.32;const tot=ws.reduce((a,b)=>a+b,0)+gap*(parts.length-1);let xx=540-tot/2;
    parts.forEach((p,pi)=>{const idx=WORDSIGN.findIndex(([a,b],k)=>a===li&&b===p&&(p!=='Y'||true));const hi=o.hi!=null&&WORDSIGN[o.hi][0]===li&&WORDSIGN[o.hi][1]===p;
      const isY=p==='Y'&&o.ring;
      if(hi)g+=`<rect x="${xx-12}" y="${ly-fs*.85}" width="${ws[pi]+24}" height="${fs*1.05}" rx="10" fill="${YEL}"/>`;
      g+=`<text x="${xx}" y="${ly}" font-family="Anton" font-size="${fs}" fill="${isY?RED:OUT}">${p}</text>`;
      if(isY)g+=`<ellipse cx="${xx+ws[pi]/2}" cy="${ly-fs*.35}" rx="${ws[pi]*.9+20}" ry="${fs*.7}" fill="none" stroke="${RED}" stroke-width="12" stroke-dasharray="${o.ring*500} 600"/>`;
      xx+=ws[pi]+gap})});
  return g+'</g>'}
const ME={skin:'#f1c4a0',hair:'#5a3a1a',hs:'messy',coat:'#e8443a',cs:'sweater',pants:'#2c3550',shoes:'#1a1a1a'};
const PALS=[{skin:'#f1c4a0',hair:'#3a2a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#2a2a3a'},{skin:'#c98a5a',hair:'#1a1a1a',hs:'long',fem:true,coat:'#9b6bff',cs:'sweater',pants:'#2a2a3a'},{skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#3aa0ff',cs:'sweater',pants:'#3a2a1a'}];
function lynx(x,y,s,p){if(p<=0)return'';const k=back(p);const bl=Math.sin(T*2)>.97?.1:1;return `<g transform="translate(${x},${y}) scale(${s*k})">
 <path d="M-230 -120 L-200 -380 L-90 -200Z M230 -120 L200 -380 L90 -200Z" fill="#d89a5a" ${sw(10)}/><path d="M-200 -380 L-205 -460 M200 -380 L205 -460" ${sw(14)}/>
 <path d="M-260 -60 Q-260 -260 0 -270 Q260 -260 260 -60 Q300 60 330 160 L210 130 Q140 240 0 240 Q-140 240 -210 130 L-330 160 Q-300 60 -260 -60Z" fill="#e8b070" ${sw(10)}/>
 <ellipse cx="-100" cy="-60" rx="70" ry="${62*bl}" fill="#ffe14a" ${sw(8)}/><ellipse cx="100" cy="-60" rx="70" ry="${62*bl}" fill="#ffe14a" ${sw(8)}/><ellipse cx="-100" cy="-60" rx="16" ry="${48*bl}" fill="${OUT}"/><ellipse cx="100" cy="-60" rx="16" ry="${48*bl}" fill="${OUT}"/>
 <path d="M-30 40 L30 40 L0 75Z" fill="#c05a6a" ${sw(6)}/><path d="M0 75 V110 M0 110 Q-40 140 -70 115 M0 110 Q40 140 70 115" fill="none" ${sw(7)}/>
 <path d="M-120 90 L-300 70 M-120 110 L-290 130 M120 90 L300 70 M120 110 L290 130" ${sw(5)}/></g>`}
const HOOKSC=(lt)=>xmas()+sign(540,1150,1.02);

const SCENES=[
 {at:0,cam:[[0,1.06,540,1180],[A(11)-.2,1.0,540,1180]],draw:(lt)=>HOOKSC(lt)},
 // ¿Ya? Seguro que has leído: feliz Navidad y próspero año nuevo.
 {at:A(11)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(22)-A(11),1.05,540,1200]],draw:(lt)=>{let s=xmas()+sign(760,1060,.5)+person(Object.assign({},ME,{x:330,y:1720,s:1.15,smile:1,talk:lt>A(16)-A(11),arms:[20,120],elbows:[0,-50],look:.5}));
   s+=bubble(560,700,'FELIZ NAVIDAD Y PRÓSPERO AÑO NUEVO',(lt-(A(16)-A(11)))/.3,40,'left');
   return s+(lt>A(21)-A(11)?UST(760,1300,'¿SEGURO?',cl((lt-(A(21)-A(11)))/.3),RED,80,8):'')}},
 // Vuelve a mirarlo… despacio, palabra por palabra. Hay una Y de más. Dos seguidas.
 {at:A(22)-.08,tr:'flash',cam:[[0,1.0,540,1180],[A(29)-A(22),1.0,540,1180],[A(29)-A(22)+.6,1.6,500,1240],[A(37)-A(22),1.65,500,1240]],draw:(lt)=>{
   const st=A(25)-A(22),per=(A(29)-A(22)-st)/7;const hi=lt>st&&lt<A(29)-A(22)?Math.min(6,Math.floor((lt-st)/per)):null;
   const ring=cl((lt-(A(31)-A(22)))/.6);
   let s=xmas()+sign(540,1150,1.02,{hi,ring:ring>0?ring:0});
   return s+UST(800,1500,'×2',cl((lt-(A(35)-A(22)))/.25),RED,140,10)}},
 // A muchísima gente se le escapa.
 {at:A(37)-.08,tr:'slide',cam:[[0,1.0,540,1200],[A(43)-A(37),1.05,540,1200]],draw:(lt)=>{let s=xmas();
   PALS.forEach((o,i)=>{const x=220+i*320;s+=person(Object.assign({},o,{x,y:1720,s:.85,smile:1,talk:true,look:0}));s+=`<g transform="translate(${x},860) scale(${back(cl(lt*2-i*.4))})">${txt(0,0,'✓',140,'#3ad66b','Anton',18)}</g>`});
   return s+sticker(540,1600,'SE LES ESCAPA',100,YEL,OUT,-3,(lt-.4)/.3)}},
 // Tu cerebro no lee letra a letra: reconoce la frase que ya conoce…
 {at:A(43)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(56)-A(43),1.05,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   const L=['F','E','L','I','Z'];const p1=lt<A(50)-A(43);
   if(p1){L.forEach((c,i)=>{const k=back(cl(lt*3-i*.3));s+=`<g transform="translate(${220+i*160},1000) scale(${k})"><rect x="-65" y="-90" width="130" height="150" rx="16" fill="#fff" ${sw(8)}/>${txt(0,40,c,120,OUT,'Anton',0)}</g>`});
     s+=lt>A(46)-A(43)?`<path d="M150 860 L930 1120 M930 860 L150 1120" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>`:'';
     s+=sticker(540,1400,'LETRA A LETRA',100,WHITE,OUT,-3,(lt-(A(46)-A(43)))/.3)}
   else{const k=back(cl((lt-(A(50)-A(43)))/.3));s+=`<g transform="translate(540,1050) scale(${k})"><rect x="-470" y="-120" width="940" height="200" rx="40" fill="${YEL}" ${sw(10)}/>${txt(0,30,'FELIZ NAVIDAD…',110,OUT,'Anton',0)}</g>`;
     s+=sticker(540,1400,'¡ESTA YA ME LA SÉ!',90,'#3ad66b',OUT,3,(lt-(A(52)-A(43)))/.3)}
   return s}},
 // …y se salta lo que sobra, sobre todo si está en el salto de línea.
 {at:A(56)-.08,tr:'flash',cam:[[0,1.5,520,1240],[A(62)-A(56),1.5,520,1240],[A(71)-A(56),1.25,540,1230]],draw:(lt)=>{let s=xmas();const fall=cl((lt-(A(58)-A(56)))/.6);
   s+=sign(540,1150,1.02,{ring:0});
   // la segunda «Y» salta fuera del cartel
   const yx=335+fall*-60,yy=1310+ei(fall)*500,rot=fall*-80;
   s+=`<rect x="318" y="1235" width="62" height="88" fill="#fff"/>`;
   s+=`<g transform="translate(${yx},${yy}) rotate(${rot})">${txt(0,0,'Y',92,RED,'Anton',10)}</g>`;
   s+=lt>A(65)-A(56)?`<path d="M820 1160 Q900 1220 820 1290" fill="none" stroke="${YEL}" stroke-width="16" stroke-dasharray="20 14"/>`:'';
   return s+sticker(540,1660,'SALTO DE LÍNEA',96,YEL,OUT,-3,(lt-(A(67)-A(56)))/.3)}},
 // Si lo has visto a la primera, tienes ojo de lince.
 {at:A(71)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(82)-A(71),1.08,540,1150]],draw:(lt)=>{let s=bg('#2a4a2a')+rays(540,1100,'#fff6c8',.18,16,T*.2)+lynx(540,1150,1.3,(lt-.1)/.35);
   return s+sticker(540,1600,'OJO DE LINCE',110,YEL,OUT,-3,(lt-(A(78)-A(71)))/.3)}},
 // Mándaselo a alguien…
 {at:A(82)-.08,tr:'slide',cam:[[0,1,540,1200],[A(86)-A(82),1.05,540,1200]],draw:(lt)=>{let s=xmas()+person(Object.assign({},PALS[0],{x:330,y:1720,s:1.05,smile:.6,look:.4}))+phone(800,1150,.8,lt/.35,'ENVIAR');
   return s+sticker(540,760,'MÁNDASELO',110,YEL,OUT,3,(lt-.15)/.3)}},
 // …y pídele que lo lea en voz alta → vuelve al cartel (bucle)
 {at:A(86)-.06,tr:'zoom',cam:[[0,1.0,540,1180],[3,1.06,540,1180]],draw:(lt)=>HOOKSC(lt)+sticker(540,1660,'¡EN VOZ ALTA!',96,YEL,OUT,-3,(lt-.3)/.3)},
];
