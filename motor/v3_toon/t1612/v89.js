// PV89 · ¿Qué pasaría si los 8.000 millones de personas saltáramos a la vez? La Tierra retrocede una distancia minúscula (Rhett Allain: ~2,6·10⁻¹³ m/s,
// una centésima del radio de un átomo de hidrógeno) y vuelve a su sitio al aterrizar (gravedad = muelle). Ningún terremoto. Lo difícil: juntarnos y volver (xkcd What If #8).
// Fuentes: Live Science (What If Everyone On Earth Jumped at Once?), xkcd What If #8 (Everybody Jump), HowStuffWorks (What if everyone on Earth jumped at the same time?)
const CHIP='PASÓ DE VERDAD · ¿QUÉ PASARÍA SI…?';
const A=i=>WORDS[i].s;
const KEY=['8.000','millones','saltáramos','vez','Todos','juntos','mismo','lado','tres','Tierra','movería','menos','ancho','átomo','caer','sitio','terremotos','nada','imposible','casa','mayor','atasco','historia','Mándaselo','grupo','saltad','planeta'];
const HOOK={end:A(11)-.05,y:110,lines:[['¿Y SI 8.000 MILLONES',WHITE,98],['SALTÁRAMOS',YEL,140],['A LA VEZ?',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,6],[A(23),.5,8],[A(36)+.3,.4,10]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
const YOU=o=>person(Object.assign({skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',coat:'#e2393b',cs:'sweater',pants:'#2a3550',shoes:'#f4f4f4'},o));
const COLS=['#e2393b','#3a8ad8','#2fb36a','#f2a33a','#8a4ab8','#ff7ab8','#3ac8c8','#e8d040'];
const SKINS=['#f1c4a0','#c98a5a','#8a5a3a','#f0d0b0','#a86a42'];
const P=(i,o)=>person(Object.assign({skin:SKINS[i%5],hair:['#3a2a1a','#1a1a1a','#c88a3a','#6a3a1a'][i%4],hs:['messy','short','long','bun','wavy','bald'][i%6],fem:i%3===1,coat:COLS[i%8],cs:'sweater',pants:'#2a3550',shoes:'#222'},o));
function rotP(P,x,y,rot,s,o){return `<g transform="translate(${x},${y}) rotate(${rot})"><g transform="translate(0,${300*s})">${P(Object.assign({s},o))}</g></g>`}
function globe(x,y,r,rot,o={}){const id='gc'+Math.round(r);let g=`<g transform="translate(${x},${y})"><defs><clipPath id="${id}"><circle r="${r}"/></clipPath></defs>`;
  g+=`<circle r="${r+40}" fill="#4ab0ff" opacity=".25" filter="url(#glow)"/><circle r="${r}" fill="#2a7ad8" ${sw(10)}/><g clip-path="url(#${id})">`;
  const C=[[-.5,-.35,.32,.22],[.1,-.45,.22,.18],[.35,.1,.28,.36],[-.3,.3,.2,.3],[.75,-.2,.2,.15],[-.85,0,.18,.25]];
  for(let k=-1;k<=1;k++)for(const [cx,cy,rx,ry] of C){const xx=((cx+rot/180+k*2+3)%2-1)*r*1.4;g+=`<ellipse cx="${xx}" cy="${cy*r}" rx="${rx*r}" ry="${ry*r}" fill="#4ab84a" ${sw(7)}/>`}
  if(o.poles!=null)g+=`<ellipse cy="${-r}" rx="${r*.7}" ry="${r*.28}" fill="#fff" ${sw(7)}/><ellipse cy="${r}" rx="${r*.7}" ry="${r*.28}" fill="#fff" ${sw(7)}/>`;
  g+=`<ellipse cx="${-r*.35}" cy="${-r*.4}" rx="${r*.35}" ry="${r*.2}" fill="#fff" opacity=".18"/></g>`;
  if(o.poles)g+=`<circle cy="${-r}" r="${90+10*Math.sin(T*6)}" fill="#fff6a0" opacity="${.5*o.poles}" filter="url(#glow)"/><circle cy="${r}" r="${90+10*Math.sin(T*6)}" fill="#fff6a0" opacity="${.5*o.poles}" filter="url(#glow)"/>`;
  if(o.path!=null){const p=o.path;g+=`<ellipse rx="${r+70}" ry="${r*.35}" fill="none" stroke="${YEL}" stroke-width="12" stroke-dasharray="${p*2*Math.PI*(r+40)} 9999"/>`}
  return g+`<circle r="${r}" fill="none" ${sw(10)}/></g>`}
function spaceBG(){return sky('g_night')+stars(140,1920,2)}
function car(x,y,s,o={}){const sp=o.speed||0;let g=`<g transform="translate(${x},${y}) scale(${(o.flip?-1:1)*s},${s})">`;
  g+=`<ellipse cx="0" cy="10" rx="440" ry="30" fill="#000" opacity=".3"/>`;
  if(sp>0)for(let i=0;i<6;i++){const u=((T*3+i/6)%1);g+=`<path d="M${-470-u*300} ${-60-i*30} h-${120+u*80}" stroke="#fff" stroke-width="10" opacity="${.5*(1-u)}" stroke-linecap="round"/>`}
  g+=`<path d="M-430 -60 Q-430 -130 -360 -140 L-180 -150 L-120 -290 Q-100 -320 -60 -320 L170 -320 Q220 -320 240 -280 L300 -160 L400 -150 Q450 -140 450 -80 L450 -40 L-430 -40Z" fill="${o.col||'#2a2a30'}" ${sw(10)}/>`;
  g+=`<path d="M-100 -280 L-40 -280 L-40 -170 L-160 -170Z" fill="#9fc4e8" ${sw(6)}/><path d="M-10 -290 L150 -290 Q190 -290 205 -260 L250 -170 L-10 -170Z" fill="#9fc4e8" ${sw(6)}/>`;
  if(o.heads)o.heads.forEach(([hx,ho])=>{g+=`<g transform="translate(${hx},-170) scale(.34)"><g transform="translate(0,560)">${head(ho)}</g></g>`});
  g+=`<path d="M-100 -280 L-40 -280 L-40 -170 L-160 -170Z M-10 -290 L150 -290 Q190 -290 205 -260 L250 -170 L-10 -170Z" fill="none" ${sw(7)}/>`;
  g+=`<path d="M-440 -40 Q-430 -140 -280 -120 Q-200 -110 -190 -40Z M180 -40 Q190 -130 320 -120 Q450 -110 460 -40Z" fill="${o.col2||'#1a1a20'}" ${sw(8)}/>`;
  g+=`<rect x="-120" y="-160" width="10" height="110" fill="${OUT}"/><circle cx="440" cy="-100" r="26" fill="#fff6c8" ${sw(6)}/>`+(o.lights?`<path d="M460 -100 L1100 -260 L1100 60Z" fill="#fff6c8" opacity=".25"/>`:'');
  [-300,330].forEach(wx=>{g+=`<g transform="translate(${wx},-20) rotate(${T*sp*400})"><circle r="78" fill="#1a1414" ${sw(8)}/><circle r="38" fill="#9a9aa0" ${sw(6)}/><path d="M-38 0 H38 M0 -38 V38" ${sw(5)}/></g>`});
  if(o.lean)g+=`<g transform="translate(-40,-260) scale(.5)"><g transform="translate(0,560)">${head(o.lean)}</g></g>`;
  return g+'</g>'}
// salto: altura según fase (0..1 por salto); crouch antes
function jh(t){const u=((t%1.2)+1.2)%1.2/1.2;return u<.25?0:Math.sin((u-.25)/.75*Math.PI)*1}
// multitud sobre el globo (arco superior)
function crowdOnGlobe(cx,cy,r,n,span,jump,sc=.12){let s='';for(let i=0;i<n;i++){const a=-90+(i-(n-1)/2)*span/n;const rad=a*Math.PI/180;const h=jump*jh(T*1+i*.03)*60;
  const x=cx+Math.cos(rad)*(r+h),y=cy+Math.sin(rad)*(r+h);s+=`<g transform="translate(${x},${y}) rotate(${a+90}) scale(${sc})">${P(i,{noBlink:false,smile:.8,arms:[150,150],elbows:[10,10]})}</g>`}return s}
function crowdRow(y,n,jump,s=.36,seed=0,x0=60,x1=1020){let g='';for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1)+(rnd(i+seed)-.5)*30;const h=jump?jh(T+rnd(i+seed)*.08)*160:0;
  g+=P(i+seed,{x,y:y-h,s:s*(.9+rnd(i+seed+3)*.2),smile:.9,arms:jump&&h>20?[160,160]:[20,20],elbows:[10,10],shock:0})}return g}
function atom(x,y,s,rot){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let k=0;k<3;k++)g+=`<ellipse rx="260" ry="90" fill="none" stroke="#7ac8ff" stroke-width="12" transform="rotate(${k*60+rot})"/>`;
  for(let k=0;k<3;k++){const a=T*3+k*2.1;g+=`<circle cx="${Math.cos(a)*260}" cy="${Math.sin(a)*90}" r="20" fill="#ffd23f" ${sw(5)} transform="rotate(${k*60+rot})"/>`}
  return g+`<circle r="50" fill="${RED}" ${sw(8)}/></g>`}
function seismo(x,y,w,amp){let d=`M${x} ${y}`;for(let i=0;i<=60;i++){const xx=x+w*i/60;d+=` L${xx} ${y+(amp*Math.sin(i*1.7+T*9)*(rnd(i)*.6+.4))}`}
  return `<rect x="${x-40}" y="${y-260}" width="${w+80}" height="520" rx="24" fill="#f4f4f4" ${sw(10)}/>`+[1,2,3].map(k=>`<path d="M${x} ${y-260+k*130} H${x+w}" stroke="#c8d8e8" stroke-width="4"/>`).join('')+`<path d="${d}" fill="none" stroke="${RED}" stroke-width="10"/>`}
const SCENES=[
 // 0 gancho: multitud saltando sobre el planeta
 {at:0,cam:[[0,1.15,540,1350],[A(11),1.0,540,1300]],draw:(lt)=>{let s=spaceBG()+globe(540,1950,700,T*10);
   s+=crowdOnGlobe(540,1950,700,26,80,1,.14);
   return s+crowdRow(1700,5,true,.5,3,200,880)}},
 // 1 todos juntos en el mismo lado
 {at:A(11)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(19)-A(11),1.08,540,1150]],draw:(lt)=>{let s=spaceBG()+globe(540,1250,380,0);
   const k=ease(cl(lt/1.2));s+=crowdOnGlobe(540,1250,380,30,lerp(300,70,k),0,.1);
   return s+arrow([200,760],[420,860],(lt-.4)/.4,YEL,18)+sticker(540,1720,'¡TODOS EN EL MISMO LADO!',70,YEL,OUT,-3,(lt-(A(15)-A(11)))/.3)}},
 // 2 a la de tres
 {at:A(19)-.1,tr:'flash',cam:[[0,1.0,540,1150],[1,1.06,540,1150]],draw:(lt)=>{let s=sky('g_day')+clouds(600,'#fff',.8)+`<rect x="-100" y="1500" width="1300" height="600" fill="#4ab84a" ${sw(10)}/>`;
   const n=Math.min(3,1+Math.floor(lt/.33));s+=crowdRow(1560,6,false,.42,1,120,960)+crowdRow(1760,5,false,.5,7,180,900);
   return s+txt(540,1000,String(n),300,YEL,'Anton',22)}},
 // 3 La Tierra sí se movería
 {at:A(23)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[A(28)-A(23),1.1,540,1150]],draw:(lt)=>{let s=spaceBG();const dy=Math.sin(T*30)*4*cl(lt/.5);
   s+=globe(540,1150+dy,420,T*10)+crowdOnGlobe(540,1150+dy,420,20,60,1,.07);
   s+=arrow([540,1660],[540,1800],(lt-.3)/.4,RED,22);
   return s+sticker(540,640,'SÍ SE MUEVE…',100,YEL,OUT,-3,(lt-.2)/.3)}},
 // 4 menos que el ancho de un átomo
 {at:A(28)-.1,tr:'iris',cam:[[0,1.2,540,1150],[A(36)-A(28),1.0,540,1150]],draw:(lt)=>{let s=sky('g_lab')+rays(540,1150,'#fff',.12,16,T*.2);
   s+=atom(540,1120,1.7,T*20);
   return s+sticker(540,1700,'MENOS QUE UN ÁTOMO',90,YEL,OUT,-3,(lt-(A(31)-A(28)))/.3)}},
 // 5 y al caer volvería a su sitio
 {at:A(36)-.1,tr:'slide',cam:[[0,1.0,540,1200],[2,1.05,540,1200]],draw:(lt)=>{let s=sky('g_day')+clouds(600,'#fff',.8)+`<rect x="-100" y="1500" width="1300" height="600" fill="#4ab84a" ${sw(10)}/>`;
   const land=lt<.5?(1-lt/.5)*200:0;let g='';for(let i=0;i<6;i++)g+=P(i+2,{x:120+i*168,y:1600-land,s:.42,smile:.9,arms:land>0?[160,160]:[30,30],elbows:[10,10]});
   s+=g+(lt>.5?dust(20,4,'#c8b080'):'');
   return s+sticker(540,820,'¡TODO VUELVE A SU SITIO!',72,YEL,OUT,-3,(lt-(A(41)-A(36)))/.3)}},
 // 6 ni terremotos ni nada
 {at:A(43)-.1,tr:'zoom',cam:[[0,1.0,540,1150],[1.6,1.06,540,1150]],draw:(lt)=>{let s=sky('g_wallw')+seismo(140,1150,800,lt<.4?60:3);
   return s+UST(540,1640,'0 TERREMOTOS',(lt-(A(44)-A(43)))/.3,RED,110,-8)}},
 // 7 volver a casa: el mayor atasco de la historia
 {at:A(47)-.1,tr:'flash',cam:[[0,1.0,540,1200],[A(61)-A(47),1.15,540,1250]],draw:(lt)=>{let s=sky('g_dawn')+city(1100,'#7a8aa0',4,false,.9)+`<rect x="-100" y="1100" width="1300" height="1000" fill="#5a5a66" ${sw(9)}/>`;
   const cols=['#e2393b','#3a8ad8','#e8d040','#2fb36a','#f2a33a','#f4f4f4'];
   for(let r=0;r<5;r++)for(let c=0;c<5;c++){const xx=-80+c*290+(r%2)*140+Math.sin(T*2+r+c)*3,yy=1200+r*190;s+=car(xx,yy,.36,{col:cols[(r*5+c)%6],col2:'#1a1a20'})}
   for(let r=0;r<4;r++)s+=`<g transform="translate(${100+r*270},${1260+r*120})">${exclaim(0,0,cl((lt-.8-r*.2)/.3),'!')}</g>`;
   return s+sticker(540,760,'VOLVER A CASA…',96,'#fff',OUT,3,(lt-(A(52)-A(47)))/.3)+sticker(540,920,'EL MAYOR ATASCO DE LA HISTORIA',58,YEL,OUT,-3,(lt-(A(55)-A(47)))/.3)}},
 // 8 mándaselo a tu grupo y saltad
 {at:A(61)-.1,tr:'iris',cam:[[0,1,540,1050],[2,1.05,540,1050]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(300,1150,.9,lt/.35,'ENVIAR');
   s+=crowdRow(1820,3,lt>1.2,.45,11,620,980);
   return s+sticker(540,720,'¡SALTAD A LA VEZ!',90,YEL,OUT,3,(lt-(A(66)-A(61)))/.3)}},
 // 9 a la de tres (bucle con el gancho)
 {at:A(76)-.1,tr:'zoom',cam:[[0,1.0,540,1300],[1.4,1.12,540,1350]],draw:(lt)=>{let s=spaceBG()+globe(540,1950,700,T*10)+crowdOnGlobe(540,1950,700,26,80,0,.14);
   return s+txt(540,1250,'3',360,YEL,'Anton',22)}},
];
