// PV98 · El agujerito de la ventanilla del avión (objeto_cotidiano).
// Las ventanillas tienen 3 paneles de acrílico: interior (antiarañazos), exterior (soporta la diferencia de presión) y central (de reserva).
// El «bleed/breather hole» está en el panel central: iguala la presión entre la cabina y el hueco entre paneles para que la carga la soporte el exterior
// y el central quede como respaldo; además deja circular el aire y evita que se empañe/condense entre paneles.
// Fuentes: Mental Floss, AFAR, blog de KLM («There is a hole in the window»), Fortune 2015.
const CHIP='PASÓ DE VERDAD · OBJETOS';
const A=i=>WORDS[i].s;
const KEY=['ventanilla…','agujerito','cristal.','fallo.','propósito.','tres.','dentro,','arañazos.','fuera','fuerte:','presión','helado','medio','repuesto…','fallara.','medio.','aire,','fuerza','listo.','regalo,','empañe','Mándaselo','ventanilla…','viaje.'];
const HOOK={end:A(12)-.05,y:110,lines:[['ESE AGUJERITO DE LA',WHITE,104],['VENTANILLA DEL AVIÓN',YEL,110]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(75),.35,12]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const CAB='#e9e4da';
function cabinWall(){return `<rect x="-200" y="-200" width="1480" height="2320" fill="${CAB}"/>`+[0,1,2].map(i=>`<path d="M-200 ${400+i*620} H1280" stroke="#cfc8ba" stroke-width="10"/>`).join('')}
// ventanilla vista de frente. o: hole(0..1 brillo), fog(0..1), point(p), crack
function windowFront(cx,cy,s,o={}){const w=300,h=420;let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  g+=`<rect x="${-w-60}" y="${-h-70}" width="${2*w+120}" height="${2*h+140}" rx="${w}" fill="#f6f2ea" ${sw(10)}/>`;
  g+=`<clipPath id="wc"><rect x="${-w}" y="${-h}" width="${2*w}" height="${2*h}" rx="${w*.9}"/></clipPath>`;
  g+=`<g clip-path="url(#wc)"><rect x="${-w}" y="${-h}" width="${2*w}" height="${2*h}" fill="url(#g_day)"/>`;
  for(let i=0;i<4;i++){const x=((i*260-T*220)%900+900)%900-450,y=-200+i*120;g+=`<g transform="translate(${x},${y}) scale(.8)"><path d="M0 0 q40 -55 100 -25 q45 -60 110 -10 q60 -20 70 30 q10 35 -40 35 h-210 q-55 -5 -30 -30Z" fill="#fff" opacity=".9"/></g>`}
  g+=`<path d="M${-w} 260 Q0 180 ${w} 260 L${w} ${h} L${-w} ${h}Z" fill="#5a8a4a" opacity=".7"/>`;
  g+=`<path d="M${-w*.6} ${-h*.7} L${-w*.2} ${-h*.9}" stroke="#fff" stroke-width="18" opacity=".6" stroke-linecap="round"/>`;
  if(o.fog)g+=`<rect x="${-w}" y="${-h}" width="${2*w}" height="${2*h}" fill="#f4f8fb" opacity="${.85*o.fog}"/>`;
  if(o.crack)g+=`<path d="M60 -120 L20 -40 L90 20 L40 120 M20 -40 L-60 -10 M90 20 L170 40" stroke="#fff" stroke-width="8" fill="none" opacity="${o.crack}"/>`;
  g+=`</g><rect x="${-w}" y="${-h}" width="${2*w}" height="${2*h}" rx="${w*.9}" fill="none" ${sw(12)}/>`;
  // agujerito
  const hy=h-90;if(o.hole)g+=`<circle cx="0" cy="${hy}" r="${40+8*Math.sin(T*8)}" fill="none" stroke="${RED}" stroke-width="8" opacity="${o.hole}"/><circle cx="0" cy="${hy}" r="${46+12*Math.sin(T*8)}" fill="${YEL}" opacity="${.5*o.hole}" filter="url(#glow)"/>`;
  g+=`<circle cx="0" cy="${hy}" r="14" fill="${OUT}"/><circle cx="-3" cy="${hy-3}" r="3" fill="#fff"/>`;
  // persiana
  g+=`<rect x="${-w+20}" y="${-h-40}" width="${2*w-40}" height="40" rx="10" fill="#f6f2ea" ${sw(7)}/>`;
  if(o.point)g+=arrow([260,hy+260],[40,hy+30],cl(o.point),RED,22);
  return g+'</g>'}
// vista lateral de los 3 paneles: o.sel('in'|'mid'|'out'|null), spread(0..1), air(0..1), push(0..1), crack, ok
function panes(cx,cy,s,o={}){const sp=lerp(70,200,o.spread==null?1:o.spread);let g=`<g transform="translate(${cx},${cy}) scale(${s})">`;
  g+=`<rect x="-800" y="-700" width="${800-sp*1.5}" height="1400" fill="#f3d9b8" opacity=".55"/><rect x="${sp*1.5}" y="-700" width="800" height="1400" fill="#9fd4ff" opacity=".7"/>`;
  g+=snowSide(sp*1.5+40,o.cold||0);
  const P=[['in',-sp,'#dff3ff'],['mid',0,'#cfeaff'],['out',sp,'#bfe2ff']];
  P.forEach(([k,x,c])=>{const sel=o.sel===k,th=k==='out'?110:k==='mid'?84:60;
    if(sel)g+=`<rect x="${x-th/2-24}" y="-560" width="${th+48}" height="1120" rx="30" fill="${YEL}" opacity="${.5+.2*Math.sin(T*6)}" filter="url(#glow)"/>`;
    g+=`<rect x="${x-th/2}" y="-520" width="${th}" height="1040" rx="${th/2}" fill="${c}" ${sw(8)}/>`;
    if(k==='mid'){g+=`<circle cx="0" cy="380" r="22" fill="${OUT}"/>`;}
    if(k==='out'&&o.crack)g+=`<path d="M${x-10} -200 L${x+14} -120 L${x-12} -40 L${x+10} 40" stroke="${RED}" stroke-width="8" fill="none" opacity="${o.crack}"/>`;
  });
  if(o.air){for(let i=0;i<10;i++){const u=((T*.8+i/10)%1);const px=lerp(-sp-120,sp-40,u),py=380+(u>.4&&u<.6?0:Math.sin(i)*60*(1-Math.abs(u-.5)*2))*0;g+=`<circle cx="${px}" cy="${380+Math.sin(T*3+i)*(u<.45||u>.55?50:4)}" r="12" fill="#fff" ${sw(4)} opacity="${o.air}"/>`}}
  if(o.push)[-300,-100,100,300].forEach((y,i)=>{g+=arrow([-sp-260,y],[sp-50,y],cl(o.push-i*.08),RED,18)});
  if(o.lab){g+=`<text x="-${sp}" y="640" text-anchor="middle" font-family="Anton" font-size="56" fill="${OUT}">1</text><text x="0" y="640" text-anchor="middle" font-family="Anton" font-size="56" fill="${OUT}">2</text><text x="${sp}" y="640" text-anchor="middle" font-family="Anton" font-size="56" fill="${OUT}">3</text>`;
    g+=`<text x="-400" y="-600" text-anchor="middle" font-family="Anton" font-size="60" fill="#8a5a34">CABINA</text><text x="400" y="-600" text-anchor="middle" font-family="Anton" font-size="60" fill="#1d4a7a">FUERA</text>`}
  return g+'</g>'}
function snowSide(x0,c){if(!c)return'';let s='';for(let i=0;i<24;i++){const x=x0+rnd(i)*560,y=((rnd(i+4)*1400+T*260)%1400)-700;s+=`<text x="${x}" y="${y}" font-size="44" fill="#fff" opacity="${c}">❄</text>`}return s}
const PAX=o=>person(Object.assign({skin:'#e9b48c',hair:'#2a1a12',hs:'short',coat:'#e8892e',cs:'sweater',pants:'#2a3550'},o));
const FRI=o=>person(Object.assign({skin:'#f3d0b0',hair:'#d8a040',hs:'long',fem:true,coat:'#3a8ad8',cs:'sweater',pants:'#2a3550'},o));
const HOOKSC=(lt)=>cabinWall()+windowFront(540,1180,1.25,{hole:1,point:cl(.35+lt/.5)})+exclaim(820,820,(lt-.6)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.25,540,1550],[A(12)-.2,1.05,540,1300]],draw:(lt)=>HOOKSC(lt)},
 {at:A(12)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[3.2,1.06,540,1150]],draw:(lt)=>{let s=cabinWall()+windowFront(760,1000,.75,{hole:1});
   s+=PAX({x:330,y:1950,s:1.0,shock:lt<(A(17)-A(12))?.9:.2,smile:lt>(A(17)-A(12))?.8:0,look:1});
   return s+UST(540,820,'NO ES UN FALLO',(lt-.2)/.3,RED,100,-6)+sticker(540,1660,'¡A PROPÓSITO!',110,YEL,OUT,3,(lt-(A(19)-A(12)))/.3)}},
 {at:A(21)-.1,tr:'flash',cam:[[0,1.0,540,1150],[3.5,1.05,540,1150]],draw:(lt)=>{const sp=eo(cl((lt-(A(29)-A(21)))/.6));
   return sky('g_lab')+panes(540,1200,.85,{spread:sp,lab:sp>.5})+counterBox(540,620,'3','CRISTALES',(lt-(A(30)-A(21)))/.3)}},
 {at:A(32)-.1,tr:'slide',cam:[[0,1.0,540,1150],[3.4,1.15,420,1200]],draw:(lt)=>{let s=sky('g_lab')+panes(540,1200,.85,{sel:'in',lab:1});
   const u=lt*3;s+=`<g transform="translate(${260+Math.sin(u)*30},${1100+lt*40}) rotate(-20)"><rect x="-40" y="-20" width="80" height="220" rx="40" fill="#f1c4a0" ${sw(7)}/><rect x="-26" y="-10" width="52" height="46" rx="18" fill="#ffe3d0" ${sw(4)}/></g>`;
   return s+sticker(540,1700,'ANTIARAÑAZOS',100,YEL,OUT,-3,(lt-(A(42)-A(32)))/.3)}},
 {at:A(44)-.1,tr:'flash',cam:[[0,1.0,560,1150],[4.8,1.1,640,1150]],draw:(lt)=>{let s=sky('g_lab')+panes(540,1200,.85,{sel:'out',lab:1,push:cl((lt-(A(50)-A(44)))/.8),cold:cl((lt-(A(57)-A(44)))/.4)});
   return s+sticker(540,1700,'EL FUERTE',110,YEL,OUT,-3,(lt-(A(47)-A(44)))/.3)+(lt>A(57)-A(44)?sticker(800,820,'−50 °C',80,'#3aa0ff','#fff',4,(lt-(A(57)-A(44)))/.3):'')}},
 {at:A(63)-.1,tr:'zoom',cam:[[0,1.05,540,1150],[3.6,1.12,540,1150]],draw:(lt)=>{const cr=cl((lt-(A(72)-A(63)))/.4);
   return sky('g_lab')+panes(540,1200,.85,{sel:'mid',lab:1,crack:cr})+sticker(540,1700,'DE REPUESTO',110,YEL,OUT,3,(lt-(A(68)-A(63)))/.3)+(cr>0?UST(800,850,'¿Y SI FALLA?',cr,RED,80,8):'')}},
 {at:A(76)-.1,tr:'iris',cam:[[0,1.0,540,1150],[1.5,1.8,540,1480],[3.5,1.9,540,1480]],draw:(lt)=>{let s=sky('g_lab')+panes(540,1200,.85,{sel:'mid',air:cl((lt-(A(83)-A(76)))/.3)});
   s+=lt<1.5?'':`<circle cx="540" cy="1523" r="${40+10*Math.sin(T*8)}" fill="none" stroke="${YEL}" stroke-width="10"/>`;
   return s+sticker(540,1700,lt<A(83)-A(76)?'AQUÍ ESTÁ':'DEJA PASAR EL AIRE',96,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:A(87)-.1,tr:'flash',cam:[[0,1.0,540,1150],[4,1.06,540,1150]],draw:(lt)=>{let s=sky('g_lab')+panes(540,1200,.85,{sel:'out',lab:1,push:cl(lt/.8),air:.6});
   const okp=(lt-(A(101)-A(87)))/.3;if(okp>0)s+=`<g transform="translate(540,620) scale(${back(okp)})"><circle r="70" fill="#3ad66b" ${sw(8)}/><path d="M-30 2 L-8 28 L32 -24" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`;
   return s+sticker(540,1700,okp>0?'REPUESTO LISTO':'TODA LA FUERZA, FUERA',okp>0?96:80,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(104)-.1,tr:'slide',cam:[[0,1.15,540,1250],[2.8,1.0,540,1200]],draw:(lt)=>{const f=1-cl((lt-(A(108)-A(104)))/1.2);
   return cabinWall()+windowFront(540,1180,1.2,{fog:f,hole:1-f})+sticker(540,1720,'SIN VAHO',120,YEL,OUT,-3,(lt-(A(112)-A(104)))/.3)+sticker(540,820,'DE REGALO',90,'#3ad66b',OUT,4,(lt-.2)/.3)}},
 {at:A(115)-.1,tr:'zoom',cam:[[0,1,540,1000],[2.4,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(330,1180,.95,lt/.35,'ENVIAR');
   s+=`<g transform="translate(800,1100) scale(.45)">${windowFront(0,0,1,{})}</g>`+FRI({x:800,y:1860,s:.6,smile:1,look:-.5});
   return s+sticker(540,800,'AL QUE PIDE VENTANILLA',78,YEL,OUT,3,(lt-.3)/.3)}},
 {at:A(123)-.08,tr:'flash',cam:[[0,1.05,540,1300],[3,1.2,540,1500]],draw:(lt)=>HOOKSC(lt+1)+sticker(540,1700,'¡BÚSCALO!',120,YEL,OUT,-3,(lt-.4)/.3)},
];
