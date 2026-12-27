// PV126 · «Te leo la mente»: número del 1 al 10 × 9 → sus cifras suman 9 (9, 18, 27 … 90; prueba del nueve) → −5 = 4 → D → Dinamarca.
// En español solo hay dos Estados con D: Dinamarca y Dominica (lista de países de la RAE/Fundéu; «República Dominicana» va por la R).
// Fuentes: propiedad de los múltiplos de 9 (suma de cifras ≡ número mód 9; Wikipedia «Prueba del nueve», Khan Academy divisibilidad por 9); RAE «Ortografía» apéndice de países; Fundéu.
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['leer','mente…','número','1 al 10.','Multiplícalo','9.','2 cifras,','súmalas.','Réstale','5.','letra:','A…','B…','C…','país','letra.','¿Dinamarca?','magia:','9…','9.','4:','D.','español','2 países','Dinamarca…','Dominica,','nadie','Házselo','alguien…','mente.'];
const HOOK={end:A(6)-.05,y:90,lines:[['TE VOY A LEER',WHITE,120],['LA MENTE',YEL,170]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(41),.4,14],[A(59),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function tile(x,y,t,on,col=YEL,sz=120){return `<g transform="translate(${x},${y})"><rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="${sz*.18}" fill="${on?col:'#fff'}" ${sw(8)}/>${txt(0,sz*.25,t,sz*.62,OUT,'Anton',0)}</g>`}
function mwaves(x,y,n){let s='';for(let i=0;i<n;i++){const r=60+((T*120+i*70)%210);s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${YEL}" stroke-width="8" opacity="${1-r/270}"/>`}return s}
function dk(x,y,w){const h=w*.7;return `<g transform="translate(${x-w/2},${y-h/2})"><rect width="${w}" height="${h}" fill="#c8102e" ${sw(8)}/><rect x="${w*.32}" width="${w*.12}" height="${h}" fill="#fff"/><rect y="${h*.43}" width="${w}" height="${h*.14}" fill="#fff"/><rect width="${w}" height="${h}" fill="none" ${sw(8)}/></g>`}
function dm(x,y,w){const h=w*.5;return `<g transform="translate(${x-w/2},${y-h/2})"><rect width="${w}" height="${h}" fill="#006b3f" ${sw(8)}/><rect x="${w*.4}" width="${w*.18}" height="${h}" fill="#fcd116"/><rect x="${w*.46}" width="${w*.06}" height="${h}" fill="#111"/><rect y="${h*.38}" width="${w}" height="${h*.24}" fill="#fcd116"/><rect y="${h*.46}" width="${w}" height="${h*.08}" fill="#111"/><circle cx="${w*.49}" cy="${h*.5}" r="${h*.24}" fill="#d41c30" ${sw(5)}/><circle cx="${w*.49}" cy="${h*.5}" r="${h*.08}" fill="#7a3fa0"/><rect width="${w}" height="${h}" fill="none" ${sw(8)}/></g>`}
const VIC={skin:'#f1c4a0',hair:'#a05a2a',hs:'messy',coat:'#e8443a',cs:'sweater'};
const HOOKSC=(lt)=>{let s=bg('#1d1640')+rays(540,1150,'#b48cff',.18,18,T*.4)+stars(50,700,2);
  s+=mwaves(540,860,3)+pepe(540,1560,.8,{arms:[150,150],elbows:[40,40],talk:true});
  s+=`<g transform="translate(540,1740)"><rect x="-450" y="-85" width="900" height="170" rx="30" fill="#2a2140" stroke="#fff" stroke-width="10"/>${txt(0,30,'PIENSA UN NÚMERO DEL 1 AL 10',66,YEL,'Anton',12)}</g>`;
  return s+`<g transform="translate(540,860)"><circle r="120" fill="#bfe6ff" fill-opacity=".5" ${sw(10)}/>${txt(0,45,'?',140,YEL,'Anton',14)}</g>`};
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(6)-.2,1.06,540,1100]],draw:(lt)=>HOOKSC(lt)},
 // Piensa un número del 1 al 10.
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(11)-A(6),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140');
   for(let i=0;i<10;i++){const x=180+(i%5)*180,y=1000+Math.floor(i/5)*190;s+=tile(x,y,String(i+1),Math.floor(T*3)%10===i)}
   s+=person(Object.assign({},VIC,{x:540,y:1900,s:.7,look:.3}));
   return s+bubble(760,1450,'¿?',cl((lt-.3)/.3),80,'left')}},
 // Multiplícalo por 9.
 {at:A(11)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(14)-A(6),1.08,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.1,16,T*.3);
   s+=tile(360,1150,'?',false,YEL,240)+`<g transform="translate(700,1150) scale(${back(cl((lt-(A(13)-A(11)))/.3))})">${txt(0,70,'× 9',220,YEL,'Anton',22)}</g>`;return s}},
 // Si tiene 2 cifras, súmalas.
 {at:A(14)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(18)-A(14),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=tile(380,1050,'?',false,YEL,170)+tile(580,1050,'?',false,YEL,170);
   const p=cl((lt-(A(17)-A(14)))/.3);
   s+=p>0?`<g transform="translate(480,1400) scale(${back(p)})">${tile(-180,0,'?',true)}${txt(0,45,'+',140,WHITE,'Anton',14)}${tile(180,0,'?',true)}</g>`:'';
   return s+(p>0?arrow([480,1160],[480,1300],p,YEL,20):'')}},
 // Réstale 5.
 {at:A(18)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(20)-A(18),1.06,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.1,16,T*.3);
   return s+tile(360,1150,'?',false,YEL,240)+`<g transform="translate(700,1150) scale(${back(cl((lt-(A(19)-A(18)))/.3))})">${txt(0,70,'− 5',220,RED,'Anton',22)}</g>`}},
 // Ahora pasa ese número a letra: 1 la A… 2 la B… 3 la C…
 {at:A(20)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(35)-A(20),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140');
   s+=tag(540,690,'NÚMERO → LETRA',80,YEL,-3,lt/.3);const L=[['1','A',A(24)],['2','B',A(29)],['3','C',A(32)],['4','?',A(34)+.4]];
   L.forEach(([n,l,at],i)=>{const y=1100+i*200,p=cl((lt-(at-A(20)))/.25);if(p<=0)return;s+=`<g transform="translate(0,0) scale(1)">${tile(330,y,n,false,YEL,140)}${txt(540,y+40,'→',110,WHITE,'Anton',12)}${tile(750,y,l,l!=='?',YEL,140)}</g>`});
   return s}},
 // Piensa un país con esa letra.
 {at:A(35)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(41)-A(35),1.06,540,1150]],draw:(lt)=>{let s=bg('#183a5c')+stars(40,700,4);
   s+=`<g transform="translate(540,1180) rotate(${T*20})"><circle r="300" fill="#3aa0ff" ${sw(12)}/><path d="M-200 -150 q80 -60 160 0 q40 80 -40 120 q-90 20 -120 -120Z M60 40 q90 -40 160 30 q-20 120 -110 110 q-80 -40 -50 -140Z M-150 120 q60 0 70 70 q-60 50 -100 0Z" fill="#3ad66b" ${sw(8)}/></g>`;
   return s+`<g transform="translate(540,1180) scale(${back(cl((lt-.3)/.3))})">${txt(0,90,'?',300,YEL,'Anton',24)}</g>`}},
 // ¿Dinamarca?
 {at:A(41)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(42)-A(41),1.1,540,1150]],draw:(lt)=>{let s=bg('#7a1020')+rays(540,1100,'#fff6c8',.2,18,T*.5);
   s+=`<g transform="translate(540,1080) rotate(${Math.sin(T*4)*4}) scale(${back(cl(lt/.25))})">${dk(0,0,640)}</g>`;
   return s+tag(540,1540,'¿DINAMARCA?',120,YEL,-4,lt/.2)}},
 // No es magia: cualquier número del 1 al 10 por 9… sus cifras suman 9.
 {at:A(42)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(55)-A(42),1.04,540,1170]],draw:(lt)=>{let s=bg('#f3e2c4');
   const M=[9,18,27,36,45,54,63,72,81,90];const pr=cl((lt-.4)/((A(54)-A(42)-.6)))*10;
   M.forEach((m,i)=>{const x=i<5?300:780,y=780+(i%5)*190;if(pr<i+.2)return;const d=String(m).split('');
     s+=txt(x-60,y+30,String(m),96,OUT,'Anton',0)+txt(x+90,y+30,d.length>1?`${d[0]}+${d[1]}=9`:'= 9',62,RED,'Anton',0)});
   return s+tag(540,1660,'NO ES MAGIA',84,YEL,-3,(lt-(A(43)-A(42)))/.3)}},
 // Menos 5, 4: la D.
 {at:A(55)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(60)-A(55),1.06,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+rays(540,1150,'#fff6c8',.12,16,T*.3);
   s+=txt(540,1000,'9 − 5 = 4',170,WHITE,'Anton',20);
   return s+(lt>A(58)-A(55)?`<g transform="translate(540,1350) scale(${back(cl((lt-(A(58)-A(55)))/.3))})">${tile(0,0,'D',true,YEL,300)}</g>`:'')}},
 // Y en español solo hay 2 países con D: Dinamarca… y Dominica, que casi nadie recuerda.
 {at:A(60)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(75)-A(60),1.04,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   s+=counterBox(540,860,'2','PAÍSES CON D',cl((lt-(A(65)-A(60)))/.3),YEL);
   const p1=cl((lt-(A(68)-A(60)))/.3),p2=cl((lt-(A(70)-A(60)))/.3);
   s+=p1>0?`<g transform="translate(290,1260) scale(${back(p1)})">${dk(0,0,380)}${txt(0,230,'DINAMARCA',64,WHITE,'Anton',12)}</g>`:'';
   s+=p2>0?`<g transform="translate(790,1260) scale(${back(p2)})">${dm(0,0,400)}${txt(0,230,'DOMINICA',64,WHITE,'Anton',12)}</g>`:'';
   return s+UST(790,1600,'¿¿QUÉ??',cl((lt-(A(72)-A(60)))/.3),RED,80,8)}},
 // Házselo hoy a alguien… y te mirará como si le leyeras la mente.
 {at:A(75)-.08,tr:'iris',cam:[[0,1,540,1200],[A(86)-A(75),1.05,540,1200]],draw:(lt)=>{let s=bg('#2a2140')+snow(40,90,3);
   const sh=lt>A(81)-A(75)?.9:0;
   s+=person(Object.assign({},VIC,{x:300,y:1800,s:.95,shock:sh,smile:sh?0:1}));
   s+=sh?exclaim(300,1050,cl((lt-(A(81)-A(75)))/.3)):'';
   return s+phone(800,1280,.75,(lt-.1)/.35,'ENVIAR')+calPage(800,760,.6,'INOCENTES','28',RED,(lt-(A(76)-A(75)))/.3)}},
 // …la mente → vuelve al principio (bucle)
 {at:A(86)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1130]],draw:(lt)=>HOOKSC(lt)},
];
function calPage(x,y,s,top,big,col=RED,p=1){if(p<=0)return '';const k=back(p);return `<g transform="translate(${x},${y}) scale(${s*k}) rotate(4)"><rect x="-160" y="-190" width="320" height="380" rx="20" fill="#fff" ${sw(10)}/><rect x="-160" y="-190" width="320" height="110" rx="20" fill="${col}" ${sw(10)}/>${txt(0,-112,top,64,'#fff','Anton',0)}${txt(0,90,big,150,OUT,'Anton',0)}</g>`}
