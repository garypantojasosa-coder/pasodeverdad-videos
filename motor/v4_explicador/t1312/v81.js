// PV81 · La rejilla de la puerta del microondas (jaula de Faraday: ondas de ~12 cm, agujeros de 1–2 mm; la luz pasa; misma banda que el wifi de 2,4 GHz)
const CHIP='PASÓ DE VERDAD · CURIOSIDADES';
const HOOK={end:TW('escudo')-.35};
SHAKES=[[TW('escudo')-.3,.35,10],[TW('caben'),.3,8],[TW('lento'),.35,8]];
const RED_='#ff4a3d';

function meshDots(x,y,w,h,step,r,col){let s='';for(let yy=y+step/2;yy<y+h;yy+=step)for(let xx=x+step/2+((Math.round((yy-y)/step))%2)*step/2;xx<x+w;xx+=step)s+=`<circle cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" r="${r}" fill="${col}"/>`;return s}
// microondas de frente
function micro(x,y,s,p,lt,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=fillin(`<rect x="-420" y="-260" width="840" height="520" rx="34" fill="${PAPER}"/>`,p)+R(-420,-260,840,520,34,p,9);
  g+=R(-380,-220,560,440,20,p,8);
  const lit=o.on?`<rect x="-360" y="-200" width="520" height="400" rx="12" fill="${ACC}" opacity="${.35+.1*Math.sin(lt*8)}"/>`:'';
  g+=fillin(`<rect x="-360" y="-200" width="520" height="400" rx="12" fill="#2a2a2a"/>${lit}${o.cup?cup(-100,90,.8,lt,o.steam):''}<g opacity=".9">${meshDots(-360,-200,520,400,o.big?22:16,o.big?6:4.2,'#111')}</g>`,cl(p*1.5-.3));
  g+=R(-360,-200,520,400,12,cl(p*1.5-.3),5);
  g+=R(220,-200,160,90,12,cl(p*1.4-.4),6)+tx(300,-138,o.timer||'0:30',40,cl(p*1.4-.4),FG,800,'middle','DejaVu Sans Mono');
  for(let i=0;i<3;i++)g+=C(300,-30+i*90,30,cl(p*1.4-.5-i*.1),6);
  if(o.bounce){for(let i=0;i<3;i++){const u=((lt*.8+i/3)%1);g+=wave(-340+u*480,-120+i*110,-340+u*480+140,24,46,lt*8,ACC,7)}}
  return g+'</g>'}
function wave(x1,y,x2,amp,wl,ph,col,w=8,op=1){let d='';const n=Math.max(8,Math.floor((x2-x1)/6));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+(y+Math.sin((x-x1)/wl*Math.PI*2-ph)*amp).toFixed(1)}return `<path d="${d}" fill="none" stroke="${col||FG}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`}
function cup(x,y,s,lt,steam){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-80 -80 L80 -80 L66 60 Q0 80 -66 60Z" fill="${PAPER}" stroke="${INK}" stroke-width="8"/><path d="M80 -50 Q130 -40 120 0 Q110 30 72 30" fill="none" stroke="${INK}" stroke-width="8"/>`;
  if(steam)for(let i=0;i<3;i++){const u=((lt*.7+i/3)%1);g+=`<path d="M${-40+i*40} ${-100-u*120} q16 -22 0 -44 q-16 -22 0 -44" fill="none" stroke="${ACC}" stroke-width="8" opacity="${1-u}"/>`}
  return g+'</g>'}
function molecule(x,y,s,lt,amp=1){const j=Math.sin(lt*40)*14*amp,k=Math.cos(lt*37)*12*amp;let g=`<g transform="translate(${x+j},${y+k}) scale(${s}) rotate(${Math.sin(lt*30)*18*amp})">`;
  g+=`<line x1="0" y1="0" x2="-110" y2="80" stroke="${FG}" stroke-width="10"/><line x1="0" y1="0" x2="110" y2="80" stroke="${FG}" stroke-width="10"/>`;
  g+=`<circle r="80" fill="${PAPER}" stroke="${INK}" stroke-width="8"/>${tx(0,24,'O',70,1,INK)}<circle cx="-110" cy="80" r="46" fill="${ACC}" stroke="${INK}" stroke-width="7"/>${tx(-110,96,'H',44,1,INK)}<circle cx="110" cy="80" r="46" fill="${ACC}" stroke="${INK}" stroke-width="7"/>${tx(110,96,'H',44,1,INK)}`;
  if(amp>0)g+=`<path d="M-170 -40 l-40 0 M-170 0 l-60 0 M170 -40 l40 0 M170 0 l60 0" stroke="${FG}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
  return g+'</g>'}
function bracket(x1,x2,y,lab,p,col){return D(`M${x1} ${y-20} V${y} H${x2} V${y-20}`,p,6,col)+mono((x1+x2)/2,y+50,lab,34,cl(p*2-1),col)}
function magnif(x,y,r,p,inner){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${k})"><defs><clipPath id="mg81"><circle r="${r}"/></clipPath></defs><circle r="${r}" fill="#2a2a2a"/><g clip-path="url(#mg81)">${inner}</g><circle r="${r}" fill="none" stroke="${FG}" stroke-width="12"/><path d="M${r*.72} ${r*.72} L${r*1.2} ${r*1.2}" stroke="${FG}" stroke-width="30" stroke-linecap="round"/></g>`}
function shieldIcon(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s*back(p)})"><path d="M0 -150 L130 -100 Q130 60 0 150 Q-130 60 -130 -100Z" fill="${ACC}" stroke="${INK}" stroke-width="10"/>${D('M-50 0 L-10 40 L60 -40',1,14,INK)}</g>`}
function eye(x,y,s,lt){const bl=(Math.sin(lt*2.1)>.96)?.1:1;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120 0 Q0 ${-90*bl} 120 0 Q0 ${90*bl} -120 0Z" fill="${PAPER}" stroke="${FG}" stroke-width="8"/><circle r="${40*bl}" fill="${INK}"/></g>`}
function router(x,y,s,lt,p=1){let g=`<g transform="translate(${x},${y}) scale(${s})">`+fillin(`<rect x="-150" y="-50" width="300" height="100" rx="20" fill="${PAPER}"/>`,p)+R(-150,-50,300,100,20,p,8)+D('M-90 -50 L-110 -170 M90 -50 L110 -170',p,8);
  for(let i=0;i<3;i++){const u=((lt*.9+i/3)%1);const r=60+u*140;g+=`<path d="M${-r*.7} ${-80-r*.7} A${r} ${r} 0 0 1 ${r*.7} ${-80-r*.7}" fill="none" stroke="${ACC}" stroke-width="10" opacity="${(1-u)*p}" stroke-linecap="round"/>`}
  for(let i=0;i<3;i++)g+=`<circle cx="${-80+i*40}" cy="10" r="9" fill="${ACC}" opacity="${p}"/>`;return g+'</g>'}
function phone(x,y,s,lt,bars,spin){let g=`<g transform="translate(${x},${y}) scale(${s})">`+`<rect x="-150" y="-280" width="300" height="560" rx="44" fill="${PAPER}" stroke="${FG}" stroke-width="9"/><rect x="-120" y="-230" width="240" height="440" rx="16" fill="${BG}" stroke="${FG}" stroke-width="4"/>`;
  for(let i=0;i<4;i++){const on=i<bars;g+=`<path d="M${-60} ${-150} m${0} 0" />`+`<path d="M${-r4(i)} ${-120-i*0} A${r4(i)} ${r4(i)} 0 0 1 ${r4(i)} -120" transform="translate(0,${-30+i*0})" fill="none" stroke="${on?ACC:FG}" stroke-width="10" opacity="${on?1:.25}" stroke-linecap="round"/>`}
  g+=`<circle cx="0" cy="-118" r="8" fill="${bars>0?ACC:FG}"/>`;
  if(spin){const a=lt*360;g+=`<g transform="translate(0,80) rotate(${a})"><path d="M0 -60 A60 60 0 1 1 -52 30" fill="none" stroke="${FG}" stroke-width="12" stroke-linecap="round"/></g>`}
  return g+'</g>'}
function r4(i){return 30+i*28}

SCENES=[
 {at:0,big:['ESTA REJILLA','NO ES PARA MIRAR'],hi:'MIRAR',z:[1.35,1.15],cx:470,cy:1060,clipTop:620,draw:(p,lt)=>micro(540,1060,1,1,lt,{cup:1})+ring(420,1060,90,lt)},
 {at:TW('escudo')-.35,big:['…ES UN','ESCUDO'],hi:'ESCUDO',dark:true,z:[1,1.06],draw:(p,lt)=>micro(540,1080,.95,1,lt,{on:1,bounce:1})+shieldIcon(820,1340,.8,cl((lt-.2)/.4))},
 {at:TW('Fíjate')-.1,label:'01 · EL DETALLE',big:['LLENA DE','AGUJERITOS'],hi:'AGUJERITOS',draw:(p,lt)=>micro(540,1150,.75,1,lt,{})+magnif(400,960,230,cl(lt/.5),`<rect x="-260" y="-260" width="520" height="520" fill="#111"/>${meshDots(-260,-260,520,520,56,17,'#3a3a3a').replace(/#3a3a3a/g,'#e8e6e0')}`)},
 {at:TW('Dentro')-.1,label:'02 · CÓMO CALIENTA',big:['LANZA','ONDAS'],hi:'ONDAS',dark:true,draw:(p,lt)=>{let s=R(130,780,820,560,30,p,9)+R(150,820,150,180,14,p,7)+mono(225,1040,'EMISOR',22,cl(p*2-1));for(let i=0;i<4;i++){const u=((lt*.6+i/4)%1);s+=wave(300,880+i*20+u*300,300+u*620,30,90,lt*9,ACC,8,1-u*.4)}return s+cup(700,1240,.9,lt,lt>1.5)}},
 {at:TW('vibrar')-.45,label:'02 · CÓMO CALIENTA',big:['HACEN VIBRAR','EL AGUA'],hi:'VIBRAR',z:[1,1.08],draw:(p,lt)=>molecule(540,1020,1.3,lt,cl(lt/.8))+mono(540,1330,'AGUA DE LA COMIDA',28,cl((lt-.4)/.4))+cup(540,1480,.0001,lt,0)},
 {at:TW('calienta')-.35,label:'02 · CÓMO CALIENTA',big:['…Y ASÍ SE','CALIENTA'],hi:'CALIENTA',draw:(p,lt)=>cup(540,1180,2,lt,true)+molecule(300,880,.5,lt)+molecule(800,900,.5,lt+1)},
 {at:TW('Esas')-.1,label:'03 · EL TRUCO',big:['CADA ONDA MIDE','12 CM'],hi:'12',draw:(p,lt)=>wave(80,1050,1000,90,460,lt*2,ACC,12)+bracket(310,770,1260,'12 CM',cl((lt-.8)/.5),FG)},
 {at:TW('agujeros')-.35,label:'03 · EL TRUCO',big:['LOS AGUJEROS:','1 O 2 MM'],hi:'MM',draw:(p,lt)=>magnif(540,1040,300,cl(lt/.4),`<rect x="-320" y="-320" width="640" height="640" fill="#111"/>${meshDots(-320,-320,640,640,70,22,'#e8e6e0')}`)+bracket(470,612,1440,'1–2 MM',cl((lt-1)/.4),FG)},
 {at:TW('caben')-.75,label:'03 · EL TRUCO',big:['LAS ONDAS','NO CABEN'],hi:'CABEN',dark:true,draw:(p,lt)=>{const u=cl(lt/1.2);let s=`<rect x="680" y="760" width="40" height="600" fill="${PAPER}"/>`+meshDots(680,760,40,600,40,7,INK);
   if(u<1)s+=wave(80,1060,80+u*600,80,300,lt*6,ACC,12);else{const v=cl((lt-1.2)/1);s+=wave(680-v*600,1060,680,80,300,-lt*6,ACC,12)}
   return s+arrow(560,1240,240,1240,cl((lt-1.3)/.4),8,ACC)+mono(400,1310,'REBOTAN',28,cl((lt-1.5)/.4))}},
 {at:TW('luz')-.45,label:'03 · EL TRUCO',big:['LA LUZ ES','MUCHO MÁS PEQUEÑA'],hi:'PEQUEÑA',draw:(p,lt)=>{let s=`<rect x="680" y="760" width="40" height="600" fill="${INK}"/>`+meshDots(680,760,40,600,40,7,PAPER);
   for(let i=0;i<5;i++){const u=((lt*.7+i/5)%1);const x=80+u*920;s+=wave(x-90,860+i*100,x,10,22,lt*20,FG,6,1-Math.max(0,u-.8)*5)}return s+check(860,1450,1,cl((lt-1)/.4))+mono(400,1440,'LA LUZ PASA',28,cl((lt-.8)/.4))}},
 {at:TW('puedes')-.6,label:'03 · EL TRUCO',big:['VES LA COMIDA…','Y LAS ONDAS','NO SALEN'],hi:'VES',y0:300,fs:104,draw:(p,lt)=>micro(540,1180,.8,1,lt,{on:1,cup:1,bounce:1})+eye(860,860,.7,lt)+D('M790 900 L560 1080',cl(lt/.5),5,FG,'stroke-dasharray="14 12"')},
 {at:TW('curioso')-.8,label:'04 · EL GIRO',big:['Y AQUÍ VIENE','LO CURIOSO'],hi:'CURIOSO',dark:true,draw:(p,lt)=>ring(540,1060,120,lt)+wave(140,1060,400,30,80,lt*8,ACC,8)+wave(680,1060,940,30,80,lt*8,ACC,8)},
 {at:TW('iguales')-.55,label:'04 · EL GIRO',big:['CASI IGUALES','QUE LAS DEL WIFI'],hi:'WIFI',draw:(p,lt)=>micro(300,1000,.42,1,lt,{on:1})+router(780,1060,.9,lt,cl((lt-.4)/.4))+mono(300,1210,'2,45 GHZ',30,cl((lt-.6)/.4))+mono(780,1210,'2,4 GHZ',30,cl((lt-.9)/.4))+tx(540,1020,'≈',110,cl((lt-1.1)/.3),FG)},
 {at:TW('calientas')-.75,label:'04 · EL GIRO',big:['CALIENTAS','LA LECHE…'],hi:'LECHE…',draw:(p,lt)=>micro(540,1100,.9,1,lt,{on:1,cup:1,steam:1,timer:'0:'+String(59-Math.floor(lt*3)%60).padStart(2,'0')})},
 {at:TW('wifi',1)-.25,label:'04 · EL GIRO',big:['…Y EL WIFI','VA MÁS LENTO'],hi:'LENTO',dark:true,draw:(p,lt)=>micro(290,1180,.45,1,lt,{on:1,bounce:1})+router(290,860,.55,lt,1)+phone(770,1080,.95,lt,Math.max(0,3-Math.floor(lt*2.2)),lt>.9)+wave(430,1100,620,14,40,lt*10,ACC,5,.7)},
 {at:TW('Mándaselo')-.05,label:'COMPÁRTELO',big:['MÁNDASELO A','QUIEN SE QUEDA','MIRANDO EL MICRO'],hi:'MÁNDASELO',y0:300,fs:100,draw:(p,lt)=>share(540,1230,1.2,p)},
 {at:TW('sabías')-.3,label:'TU TURNO',big:['¿LO','SABÍAS?'],hi:'SABÍAS?',dark:true,draw:(p,lt)=>micro(540,990,.42,1,lt,{on:1})+btn(330,1380,'SÍ',cl((lt-.7)/.4),true)+btn(750,1380,'NO',cl((lt-1.1)/.4),false)},
];
