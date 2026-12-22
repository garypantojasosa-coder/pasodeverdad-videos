// PV110 · Los tres cuencos de agua (adaptación térmica).
// Una mano en agua caliente y otra en fría ~1 minuto; luego las dos en agua templada: la que venía del frío la nota caliente y la del calor, fría.
// Los termorreceptores se adaptan y responden a si la piel gana o pierde calor. Descrito por John Locke, «Ensayo sobre el entendimiento humano» (1690), libro II, cap. 8.
// Fuentes: Scientific American / Science Buddies («Cold or warm? Can we really tell?»), Franklin Institute («When Hot Is Not»), Let's Talk Science («Sensory adaptation»).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['caliente,','queme,','fría…','minuto.','vez','grifo.','caliente','fría!','misma','agua.','temperatura:','gana','pierde','calor,','distinto.','John Locke','300','niños','¿fría','caliente?'];
const HOOK={end:A(17)-.05,y:110,lines:[['LA MISMA AGUA',WHITE,124],['CALIENTE Y FRÍA',YEL,124]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(27),.3,10],[A(39),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const SK='#f1c4a0',HOT='#ff7a52',COLD='#6cc8ff',MID='#a8dcef';
function kitchen(){let s=`<rect x="-200" y="-200" width="1480" height="2320" fill="#e8f0e8"/>`;
  for(let y=-200;y<1500;y+=120)for(let x=-200;x<1300;x+=120)s+=`<rect x="${x+4}" y="${y+4}" width="112" height="112" fill="#f6fbf6" stroke="#cfdccf" stroke-width="4"/>`;
  return s+`<rect x="-200" y="1500" width="1480" height="800" fill="#b8865a" ${sw(9)}/><rect x="-200" y="1500" width="1480" height="40" fill="#d8a878" ${sw(6)}/>`}
// cuenco: parte de atrás + agua; front() dibuja el frente (tapa la mano)
function bowlBack(x,y,s,kind){const c=kind==='hot'?HOT:kind==='cold'?COLD:MID;let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="200" ry="56" fill="#e4e8f0" ${sw(9)}/><ellipse cx="0" cy="10" rx="176" ry="42" fill="${c}"/>`;
  if(kind==='hot')for(let i=0;i<3;i++){const k=(T*.6+i/3)%1;g+=`<path d="M${-90+i*90} ${-20-k*260} q30 -40 0 -80 q-30 -40 0 -80" fill="none" stroke="#ff9a7a" stroke-width="16" stroke-linecap="round" opacity="${(1-k)*.9}"/>`}
  return g+'</g>'}
function bowlFront(x,y,s,kind){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 0 Q-190 220 0 230 Q190 220 200 0 Q180 52 0 56 Q-180 52 -200 0Z" fill="${kind==='hot'?'#e8443a':kind==='cold'?'#2f80ff':'#f2f2f2'}" ${sw(10)}/>`;
  if(kind==='cold')g+=[[-110,10],[70,22],[-10,30]].map(([a,b],i)=>`<rect x="${a}" y="${b-60}" width="60" height="56" rx="10" fill="#e8f8ff" ${sw(6)} transform="rotate(${i*17-10},${a+30},${b-30})"/>`).join('');
  return g+'</g>'}
// brazo que entra desde arriba con la mano metida en el agua
function arm(x,y,s,col,dip){const d=dip*60;return `<g transform="translate(${x},${y+d}) scale(${s})"><rect x="-70" y="-640" width="140" height="500" fill="${col}" ${sw(10)}/><rect x="-80" y="-180" width="160" height="200" rx="60" fill="${SK}" ${sw(10)}/>${[0,1,2,3].map(i=>`<rect x="${-72+i*38}" y="-20" width="34" height="110" rx="17" fill="${SK}" ${sw(7)}/>`).join('')}</g>`}
function pair(kL,kR,o={}){const y=o.y||1330,sp=o.sp||250,s=o.s||1;let g='';
  const xl=540-sp,xr=540+sp;
  if(o.one){g+=bowlBack(540,y,s*1.5,'mid')+arm(470,y+10,s,'#3a7bd5',1)+arm(610,y+10,s,'#e8892e',1)+bowlFront(540,y,s*1.5,'mid')}
  else{g+=bowlBack(xl,y,s,kL)+bowlBack(xr,y,s,kR)+arm(xl,y+10,s,'#3a7bd5',1)+arm(xr,y+10,s,'#e8892e',1)+bowlFront(xl,y,s,kL)+bowlFront(xr,y,s,kR)}
  return g}
function faucet(x,y){const k=(T*3)%1;return `<g transform="translate(${x},${y})"><path d="M-40 -260 H40 V-140 H140 Q200 -140 200 -80 V-40 H140 V-80 H-40Z" fill="#c8ccd6" ${sw(9)}/><rect x="152" y="-40" width="36" height="${140}" fill="#bfe8ff" opacity=".8"/></g>`}
const PHIL=o=>person(Object.assign({skin:'#f1c4a0',hair:'#e8e8e8',hs:'long',coat:'#5a3a6a',cs:'suit',pants:'#2a2a3a'},o));
const K1=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#2a8a4a',cs:'sweater',pants:'#3a3a4a'},o));
const K2=o=>person(Object.assign({skin:'#f1c4a0',hair:'#d8a040',hs:'long',fem:true,coat:'#e8443a',cs:'sweater',pants:'#2a2a3a'},o));
const HOOKSC=(lt)=>kitchen()+pair('hot','cold')+txt(290,1700,'CALIENTE',70,HOT,'Anton',12)+txt(790,1700,'FRÍA',70,COLD,'Anton',12)+exclaim(860,760,(lt-.5)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.1,540,1150],[A(6)-.2,1.0,540,1150]],draw:(lt)=>HOOKSC(lt)},
 {at:A(6)-.08,tr:'zoom',cam:[[0,1.35,330,1200],[A(15)-A(6),1.25,450,1200]],draw:(lt)=>kitchen()+pair('hot','cold')+sticker(330,1650,'QUE NO QUEME',90,YEL,OUT,-4,(lt-.1)/.3)},
 {at:A(15)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(17)-A(15),1.05,540,1150]],draw:(lt)=>kitchen()+pair('hot','cold',{s:.85,y:1380})+clockFace(540,820,120,(T*12)%12,(T*360)%60)+sticker(540,1720,'1 MINUTO',110,YEL,OUT,3,(lt-.1)/.3)},
 {at:A(17)-.1,tr:'flash',cam:[[0,1.0,540,1150],[A(27)-A(17),1.08,540,1200]],draw:(lt)=>{let s=kitchen()+faucet(380,1100);
   s+=pair('mid','mid',{one:true,y:1380,s:.9});
   return s+sticker(540,1720,'LAS DOS A LA VEZ',100,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:A(27)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(39)-A(27),1.06,540,1150]],draw:(lt)=>{let s=kitchen()+pair('mid','mid',{one:true,y:1420,s:.9});
   const p1=cl(lt/.4),p2=cl((lt-(A(33)-A(27)))/.4);
   s+=thermo(930,1250,.75,lerp(.4,.85,eo(p1)),'',HOT)+thermo(150,1250,.75,lerp(.6,.18,eo(p2)),'',COLD);
   return s+UST(780,1610,'¡CALIENTE!',p1,HOT,90,8)+UST(300,1610,'¡FRÍA!',p2,COLD,100,-8)}},
 {at:A(39)-.1,tr:'flash',cam:[[0,1.1,540,1250],[A(44)-A(39),1.0,540,1250]],draw:(lt)=>kitchen()+bowlBack(540,1320,1.7,'mid')+bowlFront(540,1320,1.7,'mid')+UST(540,950,'¡LA MISMA!',cl((lt-(A(42)-A(39)))/.3),RED,130,-6)},
 {at:A(44)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(56)-A(44),1.06,540,1200]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,120,640,.2);const late=lt>A(50)-A(44)-.1;
   s+=`<g transform="translate(540,1230) scale(1.5)">${arm(0,200,1,'#3a7bd5',0)}</g>`;
   if(!late)s+=txt(540,1000,'°C ?',140,'#9aa6bd','Anton',14)+`<path d="M330 930 L750 1070 M750 930 L330 1070" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`;
   else{const k=(T*1.2)%1;s+=arrow([180,1100+k*20],[400,1180],1,HOT,24)+arrow([680,1180],[900,1100-k*20],1,COLD,24)+txt(260,1020,'GANA',72,HOT,'Anton',12)+txt(820,1020,'PIERDE',72,COLD,'Anton',12)}
   return s+sticker(540,1720,late?'CALOR QUE ENTRA O SALE':'NO MIDE GRADOS',92,YEL,OUT,3,(lt-.1)/.3)}},
 {at:A(56)-.1,tr:'zoom',cam:[[0,1.0,540,1200],[A(65)-A(56),1.06,540,1200]],draw:(lt)=>{let s=kitchen()+pair('hot','cold',{s:.85,y:1380});
   s+=sun(290,820,90,'#ffb347')+snow(40,120,5)+txt(790,860,'❄',150,'#fff','Archivo Black',10);
   return s+sticker(540,1720,'CADA UNA SE ACOSTUMBRA',86,YEL,OUT,-3,(lt-(A(60)-A(56)))/.3)}},
 {at:A(65)-.1,tr:'iris',cam:[[0,1.0,540,1250],[A(75)-A(65),1.08,540,1250]],draw:(lt)=>{let s=sky('g_lamp')+lampCone(540,120,640,.3);
   s+=PHIL({x:400,y:1820,s:.95,talk:1,arms:[150,12],elbows:[-60,5],look:.4});
   s+=paper(790,1150,320,420,6,[.8,.6,.9,.5,.7],'1690',RED,cl((lt-.3)/.4));
   return s+sticker(540,1720,'JOHN LOCKE',110,YEL,OUT,-3,(lt-(A(69)-A(65)))/.3)}},
 {at:A(75)-.1,tr:'slide',cam:[[0,1,540,1150],[A(84)-A(75),1.05,540,1150]],draw:(lt)=>{let s=kitchen()+phone(300,1000,.8,lt/.35,'ENVIAR');
   s+=K1({x:700,y:1820,s:.55,smile:1,look:.5})+K2({x:900,y:1820,s:.5,smile:1,look:-.5,flip:true});
   return s+sticker(540,780,'CON LOS NIÑOS',110,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(84)-.1,tr:'zoom',cam:[[0,1,540,1150],[A(87)-A(84),1.05,540,1150]],draw:(lt)=>kitchen()+pair('mid','mid',{one:true,y:1450,s:.8})+choice(540,880,'FRÍA','CALIENTE',cl(lt/.4))},
 {at:A(87)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.1,540,1150]],draw:(lt)=>HOOKSC(lt+.6)},
];
