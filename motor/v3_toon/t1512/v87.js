// PV87 · Ilusión de Aristóteles: con los dedos índice y corazón cruzados y los ojos cerrados, al tocar un objeto redondo (la nariz) se notan dos.
// El cerebro asume la posición normal de los dedos: los lados de fuera de dos dedos juntos solo se tocan a la vez con dos objetos distintos.
// Fuentes: Illusions Index (Aristotle's Illusion), Popular Science (Three ancient optical illusions explained by modern science), New Scientist (Tactile illusions 1: the Aristotle illusion), Aristóteles, Parva Naturalia
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const KEY=['Cruza','dedos','nariz','ojos','cerrados','dos','narices','raro','muchísima','Aristóteles','mil','años','cerebro','sitio','fuera','nunca','misma','vez','inventa','segunda','Mándaselo','grupo','cuántas'];
const HOOK={end:TW('y')-.05,y:110,lines:[['CRUZA ESTOS',WHITE,116],['DOS DEDOS…',YEL,132],['¡Y TÓCATE LA NARIZ!',WHITE,96]]};
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[TW('Notas'),.5,12],[TW('segunda'),.5,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const SK='#f1c4a0';
const YOU=o=>person(Object.assign({skin:SK,hair:'#6a3a1a',hs:'wavy',coat:'#3ab0a0',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#f3d0b0',hair:'#d8a040',hs:'long',fem:true,coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a'},o));
const ARI=o=>person(Object.assign({skin:'#e8b890',hair:'#e8e8e8',hs:'short',beard:true,coat:'#f4f0e4',cs:'dress',pants:'#f4f0e4',shoes:'#8a5a34'},o));
// dedo: base (0,0), crece hacia arriba; hi = lado resaltado (-1 izq, 1 der)
function finger(x,y,len,w,rot,hi=0,hc=RED){let g=`<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w/2}" y="${-len}" width="${w}" height="${len+30}" rx="${w/2}" fill="${SK}" ${sw(8)}/><path d="M${-w/2+12} ${-len*.55} h${w-24} M${-w/2+12} ${-len*.25} h${w-24}" stroke="#c89070" stroke-width="5"/><ellipse cx="0" cy="${-len+30}" rx="${w*.28}" ry="${w*.34}" fill="#ffe2d2" ${sw(4)}/>`;
  if(hi)g+=`<path d="M${hi*w/2} ${-len+40} V${-len*.35}" stroke="${hc}" stroke-width="18" stroke-linecap="round" opacity="${.6+.4*Math.sin(T*8)}"/>`;
  return g+'</g>'}
// mano: crossed 0..1 (índice y corazón cruzados). hi: resaltar lados de fuera
function hand(x,y,s,cr,hi=false,rot=0){const ir=lerp(-8,18,cr),mr=lerp(8,-24,cr);
  let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-130" y="-120" width="250" height="230" rx="70" fill="${SK}" ${sw(9)}/>`;
  g+=`<rect x="10" y="-160" width="70" height="110" rx="35" fill="${SK}" ${sw(8)}/><rect x="70" y="-150" width="62" height="96" rx="31" fill="${SK}" ${sw(8)}/>`; // anular y meñique doblados
  g+=`<path d="M-120 30 Q-210 -10 -190 -110 Q-170 -150 -130 -110 L-110 -40Z" fill="${SK}" ${sw(8)}/>`; // pulgar
  const fi=finger(-80,-110,300,78,ir,hi?-1:0),fm=finger(-10,-110,330,80,mr,hi?1:0);
  g+=cr>.5?fi+fm:fm+fi;
  g+=`<rect x="-130" y="90" width="250" height="200" fill="#3ab0a0" ${sw(9)}/>`;
  return g+'</g>'}
function bigFace(x,y,S,o={},noses=1){let g=`<g transform="translate(${x},${y+560*S}) scale(${S})">${head(Object.assign({skin:SK,hair:'#6a3a1a',hs:'wavy'},o))}</g>`;
  if(noses>1){const k=noses-1;g+=`<g transform="translate(${x},${y}) scale(${S})"><ellipse cx="4" cy="30" rx="30" ry="28" fill="${SK}" opacity="${k}"/>`;for(const dx of [-1,1])g+=`<path transform="translate(${dx*52*k},-20) scale(1.5)" d="M-4 6 Q-24 46 -2 52 Q14 54 18 44" fill="#e8a986" ${sw(6)}/>`;g+='</g>'}
  return g}
function brain(x,y,s,glow=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;if(glow)g+=`<circle r="330" fill="#ff9ad0" opacity="${.25*glow}" filter="url(#glow2)"/>`;
  g+=`<path d="M-240 40 Q-290 -60 -220 -140 Q-200 -240 -90 -240 Q-20 -300 60 -250 Q170 -280 220 -180 Q300 -120 260 -10 Q290 90 200 140 Q160 220 60 200 Q-20 250 -100 200 Q-220 210 -240 40Z" fill="#ff9ac0" ${sw(10)}/>`;
  g+=`<path d="M0 -250 Q-30 -100 10 40 Q30 120 0 200 M-200 -100 Q-120 -80 -140 0 Q-160 60 -80 90 M-60 -200 Q-20 -150 -80 -110 M140 -200 Q80 -140 140 -90 Q200 -40 150 30 M80 100 Q140 120 190 90 M-200 60 Q-160 120 -100 120" fill="none" stroke="#c85a8a" stroke-width="10" stroke-linecap="round"/>`;
  return g+'</g>'}
function ball(x,y,r,col='#ff7a5a'){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${sw(8)}/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.25}" fill="#fff" opacity=".5"/>`}
function column(x,y,h){return `<g transform="translate(${x},${y})"><rect x="-60" y="${-h}" width="120" height="${h}" fill="#f4ecd8" ${sw(8)}/>${[-30,0,30].map(d=>`<path d="M${d} ${-h+30} V-30" stroke="#c8bca0" stroke-width="7"/>`).join('')}<rect x="-80" y="${-h-40}" width="160" height="40" fill="#e8dcc0" ${sw(8)}/><rect x="-80" y="0" width="160" height="30" fill="#e8dcc0" ${sw(8)}/></g>`}
function scroll(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-150" width="240" height="300" fill="#f8ecc8" ${sw(8)}/><rect x="-140" y="-170" width="280" height="40" rx="20" fill="#e8d8a8" ${sw(7)}/><rect x="-140" y="130" width="280" height="40" rx="20" fill="#e8d8a8" ${sw(7)}/>${[0,1,2,3,4].map(i=>`<rect x="-90" y="${-100+i*48}" width="${180-(i%2)*50}" height="12" rx="6" fill="#b8a070"/>`).join('')}</g>`}
function room(){return sky('g_wallw')+`<rect x="720" y="980" width="260" height="300" fill="#9fd4ff" ${sw(9)}/><path d="M850 980 V1280 M720 1130 H980" ${sw(7)}/>`+floor(1600,'g_wood')}
const BL=o=>Object.assign({eyes:'closed',noBlink:true},o);

const SCENES=[
 {at:0,cam:[[0,1.15,540,1250],[TW('y')-.1,1.0,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1200,'#fff6c8',.2,16,T*.3);
   return s+hand(540,1700,1.4,eo(cl((lt-.15)/.6)),false,Math.sin(T*2)*3)}},
 {at:TW('y')-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3.2,1.1,540,1100]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1000,'#fff6c8',.15,16,T*.3)+bigFace(540,1000,2.2,BL({smile:.3}));
   s+=hand(lerp(900,775,ease(lt/1)),lerp(1750,1450,ease(lt/1)),1.0,1,false,-30);
   return s+sticker(540,1720,'OJOS CERRADOS',96,YEL,OUT,-3,(lt-(TW('ojos')-TW('y')))/.3)}},
 {at:TW('Notas')-.1,tr:'flash',cam:[[0,1.2,540,1050],[1.4,1.05,540,1050]],draw:(lt)=>{let s=sky('g_night')+rays(540,1050,'#ffc8e8',.18,18,T*.4)+bigFace(540,1000,2.2,{shock:.8,noBlink:true},1+cl((lt-.2)/.3));
   return s+UST(540,1720,'¿2 NARICES?',(lt-.3)/.3,RED,130,-6)}},
 {at:TW('No',1)-.1,tr:'slide',cam:[[0,1.0,540,1250],[1.6,1.08,540,1250]],draw:(lt)=>{let s=room()+YOU({x:540,y:1850,s:.95,smile:1,arms:[20,160],elbows:[10,50]});
   return s+sticker(540,1700,'¡ES NORMAL!',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Le')-.1,tr:'zoom',cam:[[0,1.1,540,1300],[1.8,1.0,540,1300]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.7)+city(1500,'#8a9aaa',4,false,.6)+floor(1600,'g_floor');
   const P=[[F1,170],[F2,400],[YOU,640],[F3,880]];P.forEach(([f,x],i)=>{s+=f({x,y:1820,s:.62,eyes:'closed',noBlink:true,shock:.5,arms:[20,150],elbows:[10,120],look:0});s+=exclaim(x+60,1300,(lt-.2-i*.15)/.3,'?')});
   return s+sticker(540,1720,'A MUCHÍSIMA GENTE',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('y',1)-.1,tr:'iris',cam:[[0,1.05,540,1250],[2.8,1.0,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+sun(820,700,90)+column(130,1600,700)+column(950,1600,700)+floor(1600,'g_sand');
   s+=ARI({x:470,y:1840,s:.85,look:.5,talk:true,arms:[20,120],elbows:[10,50]})+scroll(760,1350,.8);
   return s+sticker(540,780,'ARISTÓTELES',100,YEL,OUT,-3,(lt-(TW('Aristóteles')-TW('y',1)))/.3)+counterBox(540,1700,'+2.000 AÑOS','',cl((lt-(TW('hace')-TW('y',1)))/.3),YEL)}},
 {at:TW('Tu')-.1,tr:'zoom',cam:[[0,1.15,540,1200],[3,1.0,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,3)+brain(540,1530,.75,.8);
   s+=`<ellipse cx="540" cy="1000" rx="300" ry="230" fill="#fff" ${sw(9)}/><circle cx="470" cy="1260" r="34" fill="#fff" ${sw(7)}/><circle cx="500" cy="1320" r="20" fill="#fff" ${sw(6)}/>`+hand(540,1110,.5,0);
   return s+sticker(540,1720,'CREE QUE NO ESTÁN CRUZADOS',62,YEL,OUT,-3,(lt-(TW('dedos',1)-TW('Tu')))/.3)}},
 {at:TW('y',3)-.1,tr:'slide',cam:[[0,1.0,540,1250],[3.6,1.08,540,1250]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,560,.4);
   s+=hand(540,1780,1.2,0,true);s+=ball(300,1280,70,'#4ab0ff')+ball(800,1230,70,'#ffb03a');
   s+=arrow([330,1350],[390,1390],(lt-1)/.3,RED,14)+arrow([770,1300],[710,1360],(lt-1.2)/.3,RED,14);
   return s+sticker(540,780,'LADOS DE FUERA',96,YEL,OUT,-3,(lt-(TW('fuera')-TW('y',3)))/.3)+sticker(540,1690,'= 2 COSAS DISTINTAS',80,'#fff',OUT,3,(lt-(TW('nunca')-TW('y',3)))/.3)}},
 {at:TW('así')-.1,tr:'flash',cam:[[0,1.15,540,1150],[1.6,1.0,540,1150]],draw:(lt)=>{let s=sky('g_night')+rays(540,1050,'#ffc8e8',.18,18,T*.4)+bigFace(540,1000,2.2,{shock:1,noBlink:true},2);
   return s+UST(540,1720,'¡2 NARICES!',(lt-.4)/.3,RED,130,-6)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[1.9,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,smile:1,arms:[20,120],elbows:[10,40],look:-.5})+F3({x:900,y:1820,s:.55,smile:1,arms:[20,120],elbows:[10,40],look:-.5});
   return s+sticker(540,780,'A TU GRUPO DE AMIGOS',76,YEL,OUT,3,(lt-.4)/.3)}},
 {at:TW('y',4)-.1,tr:'flash',cam:[[0,1.1,540,1300],[1.8,1.0,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+floor(1600,'g_wood');
   const P=[[F1,230],[F2,540],[F3,850]];P.forEach(([f,x],i)=>{s+=f({x,y:1850,s:.72,eyes:'closed',noBlink:true,shock:.3+.3*Math.sin(T*3+i),arms:[20,150],elbows:[10,120]})+txt(x,1180+Math.sin(T*4+i)*10,['1','2','¿?'][i],110,YEL,'Anton',16)});
   return s+sticker(540,1720,'¿CUÁNTAS TIENEN?',100,YEL,OUT,-3,(lt-.2)/.3)}},
];
