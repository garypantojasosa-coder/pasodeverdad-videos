// PV92 · Efecto Stroop: decir el color de la tinta cuando la palabra nombra otro color cuesta más y provoca errores, porque leer es automático
// y el cerebro tiene que frenar la palabra. J. Ridley Stroop, «Studies of interference in serial verbal reactions», Journal of Experimental Psychology, 1935.
// Fuentes: Britannica (Stroop effect), APA Dictionary of Psychology (Stroop effect), Wikipedia (Stroop effect), MacLeod 1991 (Psychological Bulletin)
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['color','palabra…','pone.','rápido,','final.','trabado?','lento.','cerebro','solo,','permiso…','frenar','Stroop,','1935.','Mándaselo','grupo','alta.','Gana','trabe.'];
const HOOK={end:A(13)-.05,y:110,lines:[['DI EL COLOR…',YEL,132],['¡NO LA PALABRA!',WHITE,112]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(24),.4,12],[A(40),.4,10]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const C={rojo:'#ff3b3b',azul:'#3a8bff',verde:'#2fd160',amarillo:'#ffd23f',morado:'#b45cff',naranja:'#ff9020'};
const LIST=[['AZUL','rojo'],['ROJO','verde'],['VERDE','morado'],['AMARILLO','azul'],['MORADO','naranja'],['NARANJA','amarillo']];
// tablero de palabras: cur = índice resaltado (-1 ninguno)
function board(cx,cy,s,cur=-1,list=LIST){let g=`<g transform="translate(${cx},${cy}) scale(${s})"><rect x="-470" y="-430" width="940" height="860" rx="50" fill="#141826" ${sw(12)}/><rect x="-440" y="-400" width="880" height="800" rx="34" fill="#1c2236"/>`;
  list.forEach(([w,c],i)=>{const col=i%2,row=Math.floor(i/2),x=col?220:-220,y=-260+row*260;const on=i===cur;
    if(on)g+=`<rect x="${x-215}" y="${y-110}" width="430" height="190" rx="30" fill="#fff" opacity=".14" stroke="${YEL}" stroke-width="10"/>`;
    g+=`<g transform="translate(${x},${y}) scale(${on?1.12:1})"><text x="0" y="40" text-anchor="middle" font-family="Anton" font-size="${w.length>6?112:140}" fill="${C[c]}" stroke="#0a0c14" stroke-width="10" paint-order="stroke">${w}</text></g>`});
  return g+'</g>'}
function brain(x,y,s,glow=0){let g=`<g transform="translate(${x},${y}) scale(${s})">`;if(glow)g+=`<circle r="330" fill="#ff9ad0" opacity="${.25*glow}" filter="url(#glow2)"/>`;
  g+=`<path d="M-240 40 Q-290 -60 -220 -140 Q-200 -240 -90 -240 Q-20 -300 60 -250 Q170 -280 220 -180 Q300 -120 260 -10 Q290 90 200 140 Q160 220 60 200 Q-20 250 -100 200 Q-220 210 -240 40Z" fill="#ff9ac0" ${sw(10)}/>`;
  g+=`<path d="M0 -250 Q-30 -100 10 40 Q30 120 0 200 M-200 -100 Q-120 -80 -140 0 Q-160 60 -80 90 M-60 -200 Q-20 -150 -80 -110 M140 -200 Q80 -140 140 -90 Q200 -40 150 30 M80 100 Q140 120 190 90 M-200 60 Q-160 120 -100 120" fill="none" stroke="#c85a8a" stroke-width="10" stroke-linecap="round"/>`;
  return g+'</g>'}
function stopSign(x,y,s,p=1){if(p<=0)return'';const k=back(p);let d='';for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2;d+=(i?'L':'M')+(Math.cos(a)*120).toFixed(1)+' '+(Math.sin(a)*120).toFixed(1)}
  return `<g transform="translate(${x},${y}) scale(${s*k}) rotate(${Math.sin(T*5)*4})"><rect x="-10" y="100" width="20" height="200" fill="#9aa0aa" ${sw(6)}/><path d="${d}Z" fill="${RED}" ${sw(10)}/><text x="0" y="26" text-anchor="middle" font-family="Anton" font-size="78" fill="#fff">STOP</text></g>`}
const SK='#f1c4a0';
const YOU=o=>person(Object.assign({skin:SK,hair:'#6a3a1a',hs:'wavy',coat:'#3ab0a0',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const F1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#3a3a4a'},o));
const F2=o=>person(Object.assign({skin:'#8a5a3a',hair:'#1a1a1a',hs:'bun',fem:true,coat:'#8a4ab8',cs:'sweater',pants:'#2a2a3a'},o));
const F3=o=>person(Object.assign({skin:'#f3d0b0',hair:'#d8a040',hs:'long',fem:true,coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a'},o));
const STR=o=>person(Object.assign({skin:'#f0c8a8',hair:'#3a2a1a',hs:'short',coat:'#f4f4f4',cs:'labcoat',pants:'#3a3a4a',glasses:true,tie:true},o));
const BG=()=>sky('g_night')+rays(540,1150,'#8ab4ff',.12,16,T*.25);
const cursor=(t0,lt,step=.55)=>Math.floor(Math.max(0,lt-t0)/step)%6;

const SCENES=[
 {at:0,cam:[[0,1.08,540,1180],[A(13)-.2,1.0,540,1180]],draw:(lt)=>BG()+board(540,1200,1.0,-1)},
 {at:A(13)-.08,tr:'zoom',cam:[[0,1.0,540,1180],[3.6,1.06,540,1180]],draw:(lt)=>{let s=BG()+board(540,1200,1.0,cursor(.2,lt));
   const w=cl((lt-.2)/3.4);s+=`<rect x="140" y="1600" width="800" height="34" rx="17" fill="#2a3048" ${sw(6)}/><rect x="146" y="1606" width="${788*w}" height="22" rx="11" fill="${w>.8?RED:YEL}"/>`;
   return s+sticker(540,1660,'¡SIN PARAR!',96,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:A(20)-.1,tr:'flash',cam:[[0,1.15,540,1250],[1.6,1.0,540,1250]],draw:(lt)=>{let s=sky('g_wallw')+floor(1650,'g_wood')+YOU({x:540,y:1880,s:1.0,shock:.9,arms:[20,160],elbows:[10,60],talk:true});
   s+=bubble(300,980,'AZ… ¡ROJ…!',(lt-.15)/.3,70,'right')+exclaim(840,1000,(lt-.5)/.3,'?');
   return s+sticker(540,1720,'¿TE HAS TRABADO?',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:A(25)-.1,tr:'slide',cam:[[0,1.0,540,1250],[1.6,1.08,540,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(900,'#fff',.7)+floor(1650,'g_floor')+YOU({x:540,y:1880,s:1.0,smile:1,arms:[20,160],elbows:[10,50]});
   return s+sticker(540,1720,'NO ERES LENTO',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:A(30)-.1,tr:'zoom',cam:[[0,1.15,540,1250],[2.8,1.0,540,1250]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,3)+brain(540,1300,.9,.6+.4*Math.sin(T*6));
   const u=cl((lt-.3)/1.2);s+=txt(lerp(140,470,eo(u)),lerp(980,1250,eo(u)),'ROJO',lerp(150,70,u),C.verde,'Anton',12);
   s+=txt(lerp(940,610,eo(cl((lt-1)/1.2))),lerp(980,1250,eo(cl((lt-1)/1.2))),'AZUL',lerp(150,70,cl((lt-1)/1.2)),C.amarillo,'Anton',12);
   return s+sticker(540,1720,'LEE SOLO',120,YEL,OUT,-3,(lt-(A(32)-A(30)))/.3)+UST(540,800,'¡SIN PERMISO!',(lt-(A(35)-A(30)))/.3,RED,90,-6)}},
 {at:A(37)-.1,tr:'flash',cam:[[0,1.0,540,1250],[2.6,1.08,540,1250]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,600,.35)+brain(700,1350,.7,.4);
   const u=cl((lt-.2)/.8);s+=txt(lerp(-100,260,eo(u)),1180,'ROJO',150,C.verde,'Anton',14)+stopSign(330,1430,.9,(lt-.6)/.3);
   const v=cl((lt-1.6)/1);s+=`<circle cx="${lerp(120,560,eo(v))}" cy="${lerp(1500,1350,eo(v))}" r="${60}" fill="${C.verde}" ${sw(8)} opacity="${v>0?1:0}"/>`;
   return s+sticker(540,1700,'FRENA LA PALABRA',96,YEL,OUT,-3,(lt-.4)/.3)+sticker(540,800,'Y LUEGO DICE EL COLOR',70,'#fff',OUT,3,(lt-(A(45)-A(37)))/.3)}},
 {at:A(48)-.1,tr:'iris',cam:[[0,1.05,540,1250],[2.8,1.0,540,1250]],draw:(lt)=>{let s=sky('g_wall')+floor(1650,'g_wood')+STR({x:380,y:1860,s:.9,talk:true,arms:[20,120],elbows:[10,60],look:.5});
   s+=paper(780,1250,330,420,4,[.9,.7,.8,.6,.85],'STROOP',RED,(lt-.2)/.3);
   return s+sticker(540,800,'EFECTO STROOP',110,YEL,OUT,-3,(lt-(A(51)-A(48)))/.3)+counterBox(540,1680,'1935','',cl((lt-(A(56)-A(48)))/.3),YEL)}},
 {at:A(57)-.1,tr:'slide',cam:[[0,1,540,1000],[1.9,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=F1({x:700,y:1820,s:.55,smile:1,arms:[20,120],elbows:[10,40],look:-.5})+F3({x:900,y:1820,s:.55,smile:1,arms:[20,120],elbows:[10,40],look:-.5});
   return s+sticker(540,800,'A TU GRUPO DE AMIGOS',76,YEL,OUT,3,(lt-.4)/.3)}},
 {at:A(63)-.1,tr:'flash',cam:[[0,1.1,540,1300],[2.4,1.0,540,1300]],draw:(lt)=>{let s=sky('g_wallw')+floor(1650,'g_wood');
   const P=[[F1,230,'¡VER… MORADO!'],[F2,540,'¡ROJO!'],[F3,850,'¡AZ…!']];P.forEach(([f,x,b],i)=>{s+=f({x,y:1870,s:.72,talk:true,shock:i===1?0:.6,smile:i===1?1:0,arms:[20,150],elbows:[10,120]})});
   s+=txt(540,1130+Math.sin(T*4)*8,'VERDE',150,C.morado,'Anton',14);
   if(lt>A(70)-A(63))s+=`<g transform="translate(540,1160) scale(${back(cl((lt-(A(70)-A(63)))/.3))})"><path d="M-70 0 L-50 -70 L-20 -20 L0 -90 L20 -20 L50 -70 L70 0Z" fill="${YEL}" ${sw(7)}/></g>`;
   return s+sticker(540,1700,'GANA EL QUE NO SE TRABE',72,YEL,OUT,-3,(lt-(A(70)-A(63)))/.3)}},
 {at:A(76)-.08,tr:'zoom',cam:[[0,1.0,540,1180],[2.5,1.08,540,1180]],draw:(lt)=>BG()+board(540,1200,1.0,-1)+sticker(540,1690,'DI EL COLOR',110,YEL,OUT,-3,(lt-(A(79)-A(76)))/.3)},
];
