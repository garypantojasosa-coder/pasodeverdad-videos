// PV79 · Las rayitas del canto de las monedas (contra el limado/«clipping»; Newton en la Casa de la Moneda; bordes del euro para personas ciegas)
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const HOOK={end:TW('trampa')-.45};
SHAKES=[[TW('trampa')-.4,.35,10],[TW('limado'),.3,8],[TW('ciega'),.35,8]];
const RED_='#ff4a3d',SIL='#cfd3d8',SIL2='#9aa1a8';

// moneda de frente: edge = smooth|milled|flower|interrupted|scallop|clipped
function coin(x,y,r,p,o={}){if(p<=0)return'';const k=o.pop?back(p):1;const fill=o.fill||ACC;let g=`<g transform="translate(${x},${y}) scale(${k}) rotate(${o.rot||0})">`;
  const e=o.edge||'smooth';
  if(e==='clipped'){let pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const rr=r*(.86+.08*Math.sin(i*2.7)+.05*Math.cos(i*5.1));pts.push(`${(Math.cos(a)*rr).toFixed(1)} ${(Math.sin(a)*rr).toFixed(1)}`)}
    g+=`<path d="M${pts.join(' L')}Z" fill="${fill}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`}
  else if(e==='flower'){let d='';const n=7;for(let i=0;i<=360;i+=2){const a=i*Math.PI/180;let rr=r;for(let j=0;j<n;j++){const da=Math.abs(((a-j/n*Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);if(da<.16)rr=r-26*Math.cos(da/.16*Math.PI/2)}d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)}
    g+=`<path d="${d}Z" fill="${fill}" stroke="${INK}" stroke-width="8"/>`}
  else if(e==='scallop'){let d='';for(let i=0;i<=360;i+=1.5){const a=i*Math.PI/180;const rr=r-6*Math.abs(Math.sin(a*30));d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)}g+=`<path d="${d}Z" fill="${fill}" stroke="${INK}" stroke-width="7"/>`}
  else g+=`<circle r="${r}" fill="${fill}" stroke="${INK}" stroke-width="8"/>`;
  if(o.bi)g+=`<circle r="${r*.68}" fill="${o.bi}" stroke="${INK}" stroke-width="6"/>`;
  g+=`<circle r="${r*.82}" fill="none" stroke="${INK}" stroke-width="4" opacity=".55"/>`;
  if(e==='milled'||e==='interrupted'){const n=90;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(e==='interrupted'){const s=(a/(Math.PI*2))*3%1;if(s<.22)continue}
    const q=o.mill==null?1:cl(o.mill*n-i);if(q<=0)continue;g+=`<path d="M${(Math.cos(a)*(r-2)).toFixed(1)} ${(Math.sin(a)*(r-2)).toFixed(1)} L${(Math.cos(a)*(r-16)).toFixed(1)} ${(Math.sin(a)*(r-16)).toFixed(1)}" stroke="${INK}" stroke-width="4" opacity="${q}"/>`}}
  if(o.val)g+=`<text x="0" y="${r*.22}" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="${r*.62}" fill="${INK}">${o.val}</text>`;
  if(o.shine){const u=(T*.6)%1;g+=`<path d="M${-r*.5+u*r} ${-r*.6} L${-r*.2+u*r} ${-r*.6} L${-r*.6+u*r} ${r*.6} L${-r*.9+u*r} ${r*.6}Z" fill="#fff" opacity=".35"/>`}
  return g+'</g>'}
// moneda de canto (vista lateral): ridges 0..1 = rayitas dibujadas; gap = tramo limado
function edgeOn(x,y,w,h,p,o={}){let g=`<g transform="translate(${x},${y})">`+fillin(`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2.4}" fill="${o.fill||ACC}"/>`,p)+R(-w/2,-h/2,w,h,h/2.4,p,8);
  const n=Math.floor(w/26);for(let i=1;i<n;i++){const xx=-w/2+i*w/n;if(o.gap&&xx>o.gap[0]&&xx<o.gap[1])continue;const q=o.ridges==null?1:cl(o.ridges*n-i);if(q>0)g+=`<path d="M${xx} ${-h/2+10} V${h/2-10}" stroke="${INK}" stroke-width="6" opacity="${q}" stroke-linecap="round"/>`}
  if(o.gap)g+=`<path d="M${o.gap[0]} ${-h/2} Q${(o.gap[0]+o.gap[1])/2} ${-h/2+30} ${o.gap[1]} ${-h/2}" fill="none" stroke="${RED_}" stroke-width="8"/>`;
  return g+'</g>'}
function file(x,y,ang){return `<g transform="translate(${x},${y}) rotate(${ang})"><rect x="-200" y="-22" width="300" height="44" rx="6" fill="${SIL}" stroke="${INK}" stroke-width="7"/>${[...Array(12)].map((_,i)=>`<path d="M${-185+i*24} -18 l12 36" stroke="${INK}" stroke-width="3"/>`).join('')}<rect x="100" y="-16" width="160" height="32" rx="14" fill="${INK}"/></g>`}
function filings(x,y,lt,n=18,col=ACC){let s='';for(let i=0;i<n;i++){const u=((lt*1.4+i/n)%1);s+=`<rect x="${x+(i*37%80)-40+Math.sin(i)*20}" y="${y+u*260}" width="8" height="8" fill="${col}" stroke="${INK}" stroke-width="2" opacity="${1-u*.6}"/>`}return s}
function heap(x,y,s,col=ACC){if(s<=0)return'';return `<path d="M${x-120*s} ${y} Q${x} ${y-120*s} ${x+120*s} ${y}Z" fill="${col}" stroke="${INK}" stroke-width="6"/>`}
function bag(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s*back(p)})"><path d="M-90 -60 Q-140 120 0 130 Q140 120 90 -60 Z" fill="${PAPER}" stroke="${INK}" stroke-width="8"/><path d="M-60 -70 Q0 -110 60 -70" fill="none" stroke="${INK}" stroke-width="8"/>${tx(0,60,'$',90,1,INK)}</g>`}
function balance(x,y,tilt,p,left,right){const a=tilt*12;let g=`<g transform="translate(${x},${y})">`+D('M0 0 V320 M-120 320 H120',p,9);
  g+=`<g transform="rotate(${a})">`+D('M-300 0 H300',p,9)+`</g>`;const lx=-300*Math.cos(a*Math.PI/180),ly=-300*Math.sin(a*Math.PI/180),rx=-lx,ry=-ly;
  g+=D(`M${lx} ${ly} L${lx-80} ${ly+140} M${lx} ${ly} L${lx+80} ${ly+140} M${lx-110} ${ly+140} H${lx+110}`,p,6)+D(`M${rx} ${ry} L${rx-80} ${ry+140} M${rx} ${ry} L${rx+80} ${ry+140} M${rx-110} ${ry+140} H${rx+110}`,p,6);
  return g+`<g transform="translate(${lx},${ly+80})">${left}</g><g transform="translate(${rx},${ry+80})">${right}</g></g>`}
function newton(x,y,s,lt,p){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  // peluca de rizos
  for(let i=0;i<9;i++){const side=i<4?-1:1;const k=i%4;if(i===8){g+=fillin(`<circle cx="0" cy="-150" r="60" fill="${PAPER}" stroke="${FG}" stroke-width="7"/>`,p);continue}
    g+=fillin(`<circle cx="${side*(120+k*8)}" cy="${-90+k*70}" r="${58-k*4}" fill="${PAPER}" stroke="${FG}" stroke-width="7"/>`,cl(p*2-k*.2))}
  g+=fillin(`<ellipse cx="0" cy="-20" rx="110" ry="135" fill="${PAPER}" stroke="${FG}" stroke-width="8"/>`,p);
  g+=fillin(`<circle cx="-110" cy="-150" r="56" fill="${PAPER}" stroke="${FG}" stroke-width="7"/><circle cx="110" cy="-150" r="56" fill="${PAPER}" stroke="${FG}" stroke-width="7"/><circle cx="0" cy="-160" r="66" fill="${PAPER}" stroke="${FG}" stroke-width="7"/>`,p);
  const bl=(Math.sin(lt*2.3)>.97)?2:14;g+=`<ellipse cx="-40" cy="-20" rx="10" ry="${bl/2}" fill="${INK}"/><ellipse cx="40" cy="-20" rx="10" ry="${bl/2}" fill="${INK}"/>`;
  g+=D('M0 -5 Q-12 35 6 40',p,6,INK)+D('M-40 75 Q0 92 40 75',p,6,INK);
  g+=D('M-150 150 Q-100 120 -40 130 L0 175 L40 130 Q100 120 150 150 L190 300 H-190Z',p,8);
  return g+'</g>'}
function apple(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -40 Q-70 -80 -80 0 Q-70 70 0 60 Q70 70 80 0 Q70 -80 0 -40Z" fill="${ACC}" stroke="${INK}" stroke-width="7"/><path d="M0 -40 Q4 -70 20 -80" fill="none" stroke="${INK}" stroke-width="7"/><path d="M8 -62 Q40 -90 56 -60 Q30 -50 8 -62Z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/></g>`}
function mint(x,y,s,p){let g=`<g transform="translate(${x},${y}) scale(${s})">`+D('M-400 -260 L0 -440 L400 -260 Z',p,9)+D('M-420 -260 H420 M-420 -230 H420',p,8);
  for(let i=0;i<6;i++){const cx=-330+i*132;g+=D(`M${cx-26} -220 V120 M${cx+26} -220 V120`,cl(p*1.6-.3-i*.08),7)}
  g+=D('M-460 120 H460 M-480 170 H480',cl(p*1.5-.4),9);g+=coin(0,-330,46,cl(p*2-1),{fill:ACC,edge:'milled'});return g+'</g>'}
function finger(x,y,s,ang=0){return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})"><path d="M-46 300 L-46 40 Q-46 -10 0 -10 Q46 -10 46 40 L46 300" fill="${PAPER}" stroke="${FG}" stroke-width="8" stroke-linejoin="round"/><path d="M-26 20 Q0 6 26 20 L26 70 Q0 82 -26 70Z" fill="none" stroke="${FG}" stroke-width="5"/><path d="M-30 130 Q0 140 30 130 M-30 210 Q0 220 30 210" fill="none" stroke="${FG}" stroke-width="5"/></g>`}
function ripples(x,y,lt,col=ACC){let s='';for(let i=0;i<3;i++){const u=(lt*.9+i/3)%1;s+=`<circle cx="${x}" cy="${y}" r="${30+u*130}" fill="none" stroke="${col}" stroke-width="${8*(1-u)+2}" opacity="${1-u}"/>`}return s}
function qmark(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s})">${D('M-100 -120 Q-100 -240 0 -240 Q110 -240 110 -130 Q110 -50 20 -20 Q0 -10 0 60',p,22)}${fillin(`<circle cx="0" cy="160" r="22" fill="${FG}"/>`,cl(p*2-1))}</g>`}

SCENES=[
 {at:0,big:['ESTAS RAYITAS','NO SON PARA','AGARRARLA'],hi:'RAYITAS',z:[1.25,1.05],cx:540,cy:1080,clipTop:620,draw:(p,lt)=>edgeOn(540,1080,700,170,1,{})+ring(540,1080,170,lt)+coin(860,1380,110,1,{fill:SIL,bi:ACC,edge:'interrupted',val:'1',rot:-8})},
 {at:TW('trampa')-.45,big:['…SON UNA TRAMPA','PARA LADRONES'],hi:'TRAMPA',dark:true,z:[1,1.08],draw:(p,lt)=>coin(540,1060,230,1,{fill:ACC,edge:'milled',shine:1,pop:1})+`<g transform="translate(540,1060)">${D('M-250 -250 L250 250 M250 -250 L-250 250',0,1)}</g>`+file(760,1300+Math.sin(lt*8)*10,-25)+cross(780,1300,1.3,cl((lt-.5)/.4))},
 {at:TW('Hace')-.1,label:'01 · HACE SIGLOS',big:['ERAN DE','PLATA Y ORO'],hi:'ORO',z:[1,1.06],draw:(p,lt)=>coin(360,1060,170,cl(lt/.4),{fill:SIL,edge:'smooth',shine:1,pop:1})+coin(720,1100,170,cl((lt-.6)/.4),{fill:ACC,edge:'smooth',shine:1,pop:1})+mono(360,1300,'PLATA',30,cl((lt-.3)/.4))+mono(720,1340,'ORO',30,cl((lt-.9)/.4))},
 {at:TW('listillos')-.4,label:'01 · EL TRUCO',big:['LIMABAN','EL BORDE'],hi:'LIMABAN',z:[1.1,1.25],cx:540,cy:1000,clipTop:620,draw:(p,lt)=>{const u=Math.sin(lt*9);return coin(540,1000,220,1,{fill:SIL,edge:lt>1.2?'clipped':'smooth'})+file(560+u*90,760,-8)+filings(540,800,lt,16,SIL)}},
 {at:TW('quedaban')-.25,label:'01 · EL TRUCO',big:['…Y SE QUEDABAN','EL METAL'],hi:'METAL',draw:(p,lt)=>coin(330,980,150,1,{fill:SIL,edge:'clipped'})+filings(330,1000,lt,10,SIL)+heap(330,1380,cl(lt/1.2),SIL)+arrow(480,1300,700,1300,cl((lt-.6)/.4),8,ACC)+bag(820,1260,1,cl((lt-.9)/.4))},
 {at:TW('parecía')-.35,label:'01 · EL TRUCO',big:['PARECÍA BUENA…','VALÍA MENOS'],hi:'MENOS',draw:(p,lt)=>{const t=cl((lt-1.2)/.6);return balance(540,900,-t,p,coin(0,0,80,1,{fill:SIL,edge:'smooth'}),coin(0,0,80,1,{fill:SIL,edge:'clipped'}))+mono(240,1420,'BUENA',26,cl((lt-.5)/.4))+mono(840,1420,'LIMADA',26,cl((lt-.8)/.4),RED_)}},
 {at:TW('solución')-.3,label:'02 · LA SOLUCIÓN',big:['¿LA','SOLUCIÓN?'],hi:'SOLUCIÓN?',dark:true,draw:(p,lt)=>qmark(540,1060,1.2,p)},
 {at:TW('Rayitas',1)-.1,label:'02 · LA SOLUCIÓN',big:['RAYITAS','EN EL CANTO'],hi:'RAYITAS',z:[1.15,1],draw:(p,lt)=>edgeOn(540,1040,880,200,1,{fill:SIL,ridges:cl(lt/1.2)})+arrow(540,1400,540,1180,cl((lt-1.1)/.4),8,ACC)},
 {at:TW('faltaban')-.4,label:'02 · LA SOLUCIÓN',big:['SI FALTABAN…','¡LIMADA!'],hi:'¡LIMADA!',draw:(p,lt)=>edgeOn(540,1040,880,200,1,{fill:SIL,gap:[60,340]})+`<g>${R(580,900,320,280,30,cl((lt-.4)/.4),9,RED_)}</g>`+cross(740,1330,1,cl((lt-1)/.4))},
 {at:TW('sabes')-.3,label:'03 · EL DETECTIVE',big:['¿QUIÉN LOS','PERSIGUIÓ?'],hi:'PERSIGUIÓ?',dark:true,draw:(p,lt)=>{let s='';for(let i=0;i<3;i++){const x=200+i*340,b=Math.sin(lt*6+i)*8;s+=`<g transform="translate(${x},${1150+b})">${C(0,-120,60,p,8)}${D('M-90 160 Q-90 -40 0 -40 Q90 -40 90 160',p,8)}${file(10,60,-30)}</g>`}return s+tx(540,1450,'INGLATERRA · AÑOS 1690',36,cl((lt-.6)/.4),FG,700,'middle','DejaVu Sans Mono')}},
 {at:TW('Isaac')-.1,label:'03 · EL DETECTIVE',big:['ISAAC','NEWTON'],hi:'NEWTON',z:[1.08,1],draw:(p,lt)=>{const ay=lt<1.3?lerp(560,760,eo(lt/1.3)):760-Math.abs(Math.sin((lt-1.3)*6))*60*Math.exp(-(lt-1.3)*2);return newton(540,1150,1,lt,cl(lt/.6))+apple(lt<1.3?540:540+Math.min((lt-1.3)*260,320),ay,.8)}},
 {at:TW('dirigía')-.15,label:'03 · EL DETECTIVE',big:['DIRIGÍA LA CASA','DE LA MONEDA'],hi:'MONEDA',draw:(p,lt)=>mint(540,1240,1,cl(lt/.8))+mono(540,1480,'LONDRES · DESDE 1696',28,cl((lt-.8)/.4))},
 {at:TW('aquí')-.3,label:'04 · EL GIRO',big:['AQUÍ VIENE','LO MEJOR'],hi:'MEJOR',dark:true,draw:(p,lt)=>ring(540,1060,120,lt)+arrow(140,1060,380,1060,cl(lt/.4),9,ACC)+arrow(940,1060,700,1060,cl(lt/.4),9,ACC)},
 {at:TW('Hoy')-.1,label:'04 · EL GIRO',big:['HOY YA NO SON','DE PLATA…'],hi:'PLATA…',draw:(p,lt)=>coin(360,1060,160,1,{fill:SIL,edge:'smooth'})+cross(360,1060,1.6,cl((lt-.4)/.4))+coin(740,1060,160,cl((lt-.8)/.4),{fill:SIL,bi:ACC,edge:'interrupted',val:'1',pop:1})+mono(740,1290,'NÍQUEL Y LATÓN',24,cl((lt-1.1)/.4))},
 {at:TW('siguen')-.45,label:'04 · EL GIRO',big:['¿POR QUÉ','SIGUEN AHÍ?'],hi:'SIGUEN',z:[1,1.2],draw:(p,lt)=>edgeOn(540,1060,820,180,1,{fill:SIL})+qmark(880,860,.45,cl(lt/.5))},
 {at:TW('Toca')-.1,label:'04 · EL GIRO',big:['TOCA EL CANTO','DE TUS EUROS'],hi:'TOCA',z:[1.05,1.15],cx:540,cy:1100,draw:(p,lt)=>{const u=Math.sin(lt*3)*.5+.5;return coin(540,1000,220,1,{fill:SIL,bi:ACC,edge:'interrupted',val:'1',rot:lt*20})+finger(540+220+12,1000-40+u*80,1.3,-90)+ripples(760,1000,lt)}},
 {at:TW('Cada',1)-.1,label:'05 · UN BORDE PARA CADA UNA',big:['CADA MONEDA,','UN BORDE'],hi:'BORDE',draw:(p,lt)=>{const L=[['2€','milled',SIL,ACC],['1€','interrupted',ACC,SIL],['50','scallop',ACC],['20','flower',ACC],['5','smooth','#e0a070']];let s='';L.forEach((c,i)=>{const x=150+(i%3)*390,y=i<3?900:1250;s+=coin(i<3?x:345+(i-3)*390,y,120,cl((lt-i*.18)/.4),{fill:c[2],bi:c[3],edge:c[1],val:c[0],pop:1})});return s}},
 {at:TW('veinte')-.15,label:'05 · UN BORDE PARA CADA UNA',big:['20 CÉNTIMOS:','7 MUESCAS'],hi:'7',z:[1,1.12],draw:(p,lt)=>{let s=coin(540,1060,260,1,{fill:ACC,edge:'flower',val:'20'});const k=Math.floor(cl((lt-.6)/1.4)*7.99);for(let j=0;j<k;j++){const a=j/7*Math.PI*2;s+=`<circle cx="${540+Math.cos(a)*300}" cy="${1060+Math.sin(a)*300}" r="26" fill="${INK}"/>`+tx(540+Math.cos(a)*300,1060+Math.sin(a)*300+12,j+1,32,1,PAPER)}return s}},
 {at:TW('un euro')-.15,label:'05 · UN BORDE PARA CADA UNA',big:['1 EURO: RAYAS','Y 3 HUECOS LISOS'],hi:'LISOS',z:[1,1.1],draw:(p,lt)=>{let s=coin(540,1060,260,1,{fill:SIL,bi:ACC,edge:'interrupted',val:'1',mill:cl(lt/1)});for(let j=0;j<3;j++){const a=(j/3+.11/3)*Math.PI*2;s+=`<circle cx="${540+Math.cos(a)*300}" cy="${1060+Math.sin(a)*300}" r="30" fill="none" stroke="${ACC}" stroke-width="9" opacity="${cl((lt-1-j*.25)/.3)}"/>`}return s}},
 {at:TW('persona')-.45,label:'06 · EL MOTIVO',big:['UNA PERSONA CIEGA','SABE CUÁL ES'],hi:'CIEGA',dark:true,draw:(p,lt)=>coin(380,1080,170,1,{fill:SIL,bi:ACC,edge:'interrupted',val:'1'})+coin(760,1080,140,cl((lt-.6)/.4),{fill:ACC,edge:'flower',val:'20',pop:1})+finger(380,1080-170-300+30,.9,0)+ripples(380,915,lt)+tx(540,1440,'SIN MIRARLA',44,cl((lt-1)/.4),ACC,900)},
 {at:TW('Mándaselo')-.05,label:'COMPÁRTELO',big:['MÁNDASELO A','QUIEN SIEMPRE','PAGA CON MONEDAS'],hi:'MÁNDASELO',y0:300,fs:100,draw:(p,lt)=>share(540,1230,1.2,p)+coin(860,1420,70,cl((lt-.5)/.4),{fill:ACC,edge:'milled',pop:1})},
 {at:TW('sabías')-.3,label:'TU TURNO',big:['¿LO','SABÍAS?'],hi:'SABÍAS?',dark:true,draw:(p,lt)=>coin(540,990,130,1,{fill:SIL,bi:ACC,edge:'interrupted',val:'1',rot:lt*30})+btn(330,1380,'SÍ',cl((lt-.7)/.4),true)+btn(750,1380,'NO',cl((lt-1.1)/.4),false)},
];
