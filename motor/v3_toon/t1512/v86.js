// PV86 · ¿Qué pasaría si la Tierra dejara de girar un segundo? La superficie gira a ~1.670 km/h en el ecuador (más de 1.000 km/h en España y casi toda América);
// si el suelo frenara, lo que no está anclado (personas, aire, mar) seguiría hacia el este a esa velocidad. Los polos casi no giran. En un día recorres >20.000 km (40.075 km × cos(latitud) por debajo de ~56°).
// Fuentes: Live Science (What would happen if Earth suddenly stopped spinning?), Space.com (What if Earth stopped spinning), NASA (rotación terrestre, 1.670 km/h en el ecuador)
const CHIP='PASÓ DE VERDAD · ¿QUÉ PASARÍA SI…?';
const KEY=['Tierra','girar','segundo','notarlo','mil','kilómetros','hora','frenara','golpe','frenarías','aire','mar','disparado','este','avión','viento','ciudades','polos','mejor','sofá','recorrido','veinte','Mándaselo','nada'];
const HOOK={end:TW('Sin')-.05,y:110,lines:[['¿Y SI LA TIERRA',WHITE,112],['DEJARA DE GIRAR',YEL,120],['1 SEGUNDO?',YEL,140]]};
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,6],[TW('golpe'),.5,14],[TW('Saldrías'),.4,10],[TW('viento'),.6,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const YOU=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',coat:'#e2393b',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const PAL=o=>person(Object.assign({skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3a8ad8',cs:'sweater',pants:'#3a3a4a',shoes:'#222'},o));
function rotP(P,x,y,rot,s,o){return `<g transform="translate(${x},${y}) rotate(${rot})"><g transform="translate(0,${300*s})">${P(Object.assign({s},o))}</g></g>`}
// globo terráqueo que gira: rot en "grados" de desplazamiento de los continentes
function globe(x,y,r,rot,o={}){const id='gc'+Math.round(r);let g=`<g transform="translate(${x},${y})"><defs><clipPath id="${id}"><circle r="${r}"/></clipPath></defs>`;
  g+=`<circle r="${r+40}" fill="#4ab0ff" opacity=".25" filter="url(#glow)"/><circle r="${r}" fill="#2a7ad8" ${sw(10)}/><g clip-path="url(#${id})">`;
  const C=[[-.5,-.35,.32,.22],[.1,-.45,.22,.18],[.35,.1,.28,.36],[-.3,.3,.2,.3],[.75,-.2,.2,.15],[-.85,0,.18,.25]];
  for(let k=-1;k<=1;k++)for(const [cx,cy,rx,ry] of C){const xx=((cx+rot/180+k*2+3)%2-1)*r*1.4;g+=`<ellipse cx="${xx}" cy="${cy*r}" rx="${rx*r}" ry="${ry*r}" fill="#4ab84a" ${sw(7)}/>`}
  if(o.poles!=null)g+=`<ellipse cy="${-r}" rx="${r*.7}" ry="${r*.28}" fill="#fff" ${sw(7)}/><ellipse cy="${r}" rx="${r*.7}" ry="${r*.28}" fill="#fff" ${sw(7)}/>`;
  g+=`<ellipse cx="${-r*.35}" cy="${-r*.4}" rx="${r*.35}" ry="${r*.2}" fill="#fff" opacity=".18"/></g>`;
  if(o.poles)g+=`<circle cy="${-r}" r="${90+10*Math.sin(T*6)}" fill="#fff6a0" opacity="${.5*o.poles}" filter="url(#glow)"/><circle cy="${r}" r="${90+10*Math.sin(T*6)}" fill="#fff6a0" opacity="${.5*o.poles}" filter="url(#glow)"/>`;
  if(o.path!=null){const p=o.path;g+=`<ellipse rx="${r+70}" ry="${r*.35}" fill="none" stroke="${YEL}" stroke-width="12" stroke-dasharray="${p*2*Math.PI*(r+40)} 9999"/>`}
  return g+`<circle r="${r}" fill="none" ${sw(10)}/></g>`}
function sofa(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-260" y="-160" width="520" height="170" rx="40" fill="#8a4ab8" ${sw(9)}/><rect x="-300" y="-60" width="600" height="110" rx="30" fill="#a05ad0" ${sw(9)}/><rect x="-320" y="-120" width="80" height="170" rx="30" fill="#8a4ab8" ${sw(9)}/><rect x="240" y="-120" width="80" height="170" rx="30" fill="#8a4ab8" ${sw(9)}/><rect x="-270" y="50" width="30" height="40" fill="${OUT}"/><rect x="240" y="50" width="30" height="40" fill="${OUT}"/></g>`}
function plane(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-300 0 Q-300 -50 -240 -50 L220 -50 Q320 -40 330 0 Q320 40 220 40 L-240 40 Q-300 40 -300 0Z" fill="#f4f4f4" ${sw(9)}/><path d="M-220 -50 L-280 -170 L-200 -170 L-130 -50Z" fill="${RED}" ${sw(8)}/><path d="M-20 10 L-140 150 L-60 150 L80 10Z" fill="#c8ccd4" ${sw(8)}/>`+[0,1,2,3,4,5].map(i=>`<circle cx="${-150+i*60}" cy="-10" r="14" fill="#7ac8ff" ${sw(5)}/>`).join('')+`<path d="M250 -30 Q300 -20 310 0 L250 0Z" fill="#2a3a5a" ${sw(5)}/></g>`}
function building(x,y,w,h,col,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${col}" ${sw(8)}/>`;
  for(let r=0;r<Math.floor(h/90);r++)for(let c=0;c<Math.floor(w/70);c++)g+=`<rect x="${-w/2+20+c*70}" y="${-h+30+r*90}" width="36" height="46" fill="#ffe9a0" ${sw(4)}/>`;return g+'</g>'}
function windLines(n,seed,y0,y1,speed,col='#fff',op=.7){let s='';for(let i=0;i<n;i++){const yy=y0+rnd(i+seed)*(y1-y0),u=((T*speed/1500+rnd(i+seed+7))%1);s+=`<path d="M${-300+u*1800} ${yy} h${200+rnd(i)*260}" stroke="${col}" stroke-width="${8+rnd(i+3)*10}" opacity="${op}" stroke-linecap="round"/>`}return s}
function spaceBG(){return sky('g_night')+stars(140,1920,2)}
function speedo(x,y,s,v,lab){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-220 40 A230 230 0 0 1 220 40" fill="none" stroke="#2a2a36" stroke-width="60"/><path d="M-220 40 A230 230 0 0 1 220 40" fill="none" stroke="${RED}" stroke-width="40" stroke-dasharray="${v*720} 999"/><path d="M-220 40 A230 230 0 0 1 220 40" fill="none" ${sw(8)}/>${txt(0,10,lab,110,YEL,'Anton',18)}</g>`}

const SCENES=[
 {at:0,cam:[[0,1.12,540,1300],[TW('Sin')-.1,1.0,540,1300]],draw:(lt)=>{let s=spaceBG()+globe(540,1650,340,T*60);
   s+=rotP(YOU,540,1650-340-126,Math.sin(T*2)*6,.42,{shock:.6,noBlink:true,arms:[150,150],elbows:[10,10]});
   return s+speedLines(540,1650,20,'#fff',.25)}},
 {at:TW('Sin')-.08,tr:'zoom',cam:[[0,1.0,540,1050],[3,1.08,540,1050]],draw:(lt)=>{let s=sky('g_day')+clouds(800,'#fff',.8)+`<ellipse cx="540" cy="2600" rx="1600" ry="1200" fill="#4ab84a" ${sw(10)}/>`;
   s+=YOU({x:420,y:1500,s:.8,smile:.6,look:.4,arms:[20,20],elbows:[10,10]})+windLines(8,3,900,1400,900,'#fff',.35);
   return s+UST(540,1720,'+1.000 KM/H',(lt-(TW('mil')-TW('Sin')))/.3,RED,110,-6)+sticker(540,1560,'Y NO LO NOTAS',90,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Si',2)-.1,tr:'flash',cam:[[0,1.1,540,1080],[1.6,1.0,540,1080]],draw:(lt)=>{let s=sky('g_day')+`<ellipse cx="540" cy="2600" rx="1600" ry="1200" fill="#4ab84a" ${sw(10)}/>`;
   s+=`<g transform="translate(780,1450)"><rect x="-12" y="0" width="24" height="200" fill="#c8ccd4" ${sw(6)}/><path d="M-90 -40 L-40 -90 L40 -90 L90 -40 L90 40 L40 90 L-40 90 L-90 40Z" transform="translate(0,-60) scale(${back(cl(lt/.3))})" fill="${RED}" ${sw(8)}/>${txt(0,-40,'STOP',64,'#fff','Anton',0)}</g>`;
   s+=YOU({x:360,y:1500,s:.8,shock:cl((lt-.6)/.3),noBlink:true,arms:[20,20],elbows:[10,10]});
   return s+sticker(540,1700,'¡EL SUELO FRENA!',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('tú')-.1,tr:'zoom',cam:[[0,1.05,540,1250],[1.3,1.15,640,1250]],draw:(lt)=>{let s=sky('g_day')+`<ellipse cx="540" cy="2600" rx="1600" ry="1200" fill="#4ab84a" ${sw(10)}/>`+windLines(14,5,700,1600,2600,'#fff',.6);
   s+=rotP(YOU,lerp(300,820,ease(lt/1.2)),1250,80,.75,{shock:1,sweat:1,noBlink:true,arms:[170,170],elbows:[0,0]});
   return s+sticker(540,1720,'TÚ NO FRENAS',100,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Ni')-.1,tr:'slide',cam:[[0,1.0,540,1200],[1.8,1.06,560,1200]],draw:(lt)=>{let s=sky('g_storm')+windLines(22,9,500,1300,3000,'#fff',.55);
   for(let i=0;i<4;i++){const xx=((T*900+i*420)%1700)-300;s+=`<g transform="translate(${xx},${800+i*90}) skewX(-20)">${clouds(0,'#e8ecf4',.9,2,0,i)}</g>`}
   s+=waves(1500,60,3,14,'#1a5ab8',1)+waves(1580,50,4,18,'#2a7ad8',1,1.3)+windLines(10,13,1450,1800,3200,'#cfeaff',.8);
   return s+sticker(320,1720,'EL AIRE',90,'#fff',OUT,-4,(lt-.1)/.3)+sticker(760,1720,'EL MAR',90,YEL,OUT,4,(lt-(TW('mar')-TW('Ni')))/.3)}},
 {at:TW('Saldrías')-.1,tr:'flash',cam:[[0,1.0,540,1250],[2.6,1.05,540,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(1500,'#fff',.6,5,600);
   s+=plane(lerp(700,300,ease((lt-1.4)/1.6)),1500,.9);
   s+=rotP(YOU,lerp(-200,760,ease(lt/1.4)),1150,85,.7,{shock:1,noBlink:true,arms:[170,170],elbows:[0,0]})+speedLines(760,1150,18,'#fff',.4);
   return s+sticker(540,800,'HACIA EL ESTE →',90,YEL,OUT,-3,(lt-.3)/.3)+sticker(540,1690,'MÁS RÁPIDO QUE UN AVIÓN',66,'#fff',OUT,3,(lt-(TW('rápido')-TW('Saldrías')))/.3)}},
 {at:TW('con')-.1,tr:'zoom',cam:[[0,1.15,540,1300],[1.8,1.0,540,1300]],draw:(lt)=>{let s=sky('g_storm');const k=ease((lt-.4)/1.4);
   s+=building(200,1700,200,700,'#7a8aa0',-k*25)+building(470,1700,180,520,'#a08a6a',-k*35)+building(740,1700,220,820,'#6a7a8a',-k*18)+building(980,1700,160,460,'#8a6a7a',-k*40);
   for(let i=0;i<8;i++){const u=((T*1.4+rnd(i))%1);s+=`<rect x="${-100+u*1400}" y="${900+rnd(i+2)*600-u*200}" width="${40+rnd(i)*40}" height="${30+rnd(i+1)*30}" fill="#c8a878" ${sw(5)} transform="rotate(${u*700} ${-100+u*1400} ${900+rnd(i+2)*600})"/>`}
   s+=windLines(20,21,800,1700,3400,'#fff',.6)+`<rect x="-200" y="1700" width="1500" height="400" fill="#5a5a66" ${sw(9)}/>`;
   return s+sticker(540,800,'ARRASARÍA CIUDADES',90,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Solo',1)-.1,tr:'iris',cam:[[0,1.0,540,1250],[2,1.08,540,1250]],draw:(lt)=>{let s=spaceBG()+globe(540,1180,400,0,{poles:cl((lt-.4)/.4)});
   s+=arrow([180,800],[440,860],(lt-.5)/.4,YEL,18)+arrow([900,1720],[650,1650],(lt-.6)/.4,YEL,18);
   return s+sticker(540,1700,'SOLO LOS POLOS',90,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Y',0)-.1,tr:'slide',cam:[[0,1.12,540,1150],[2.8,1.0,540,1150]],draw:(lt)=>{let s=sky('g_wallw')+`<rect x="720" y="900" width="260" height="300" fill="#9fd4ff" ${sw(9)}/>`+floor(1600,'g_wood')+sofa(540,1560,1.1);
   s+=YOU({x:540,y:1640,s:.78,smile:.8,look:.3,eyes:'closed',arms:[30,40],elbows:[60,60]});
   return s+sticker(540,800,'¡LO MEJOR!',110,YEL,OUT,-3,(lt-.1)/.3)+sticker(540,1720,'SIN MOVERTE DEL SOFÁ',72,'#fff',OUT,3,(lt-(TW('sofá')-TW('Y',0)))/.3)}},
 {at:TW('ya')-.1,tr:'zoom',cam:[[0,1.0,540,1250],[2.6,1.05,540,1250]],draw:(lt)=>{let s=spaceBG()+globe(540,1180,380,T*40,{path:cl(lt/2.2)});
   s+=sofa(540+Math.cos(-T*2)*460,1180+Math.sin(-T*2)*150,.25);
   return s+counterBox(540,1720,Math.round(20000*eo(cl((lt-.6)/1.2))).toLocaleString('es-ES')+' KM','CADA DÍA',cl((lt-.4)/.3),YEL)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=sofa(780,1760,.55)+PAL({x:780,y:1800,s:.72,smile:.4,eyes:'closed',arms:[30,40],elbows:[60,60],look:-.3});
   return s+sticker(540,780,'AL QUE "NO HA HECHO NADA"',66,YEL,OUT,3,(lt-.4)/.3)}},
];
