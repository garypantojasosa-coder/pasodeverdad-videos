// PV118 · Efecto bouba/kiki: casi todo el mundo llama «Kiki» a la forma de pinchos y «Bouba» a la redonda.
// Ramachandran y Hubbard (2001): 95 % eligió igual. Ćwiek et al. (2022, Phil. Trans. R. Soc. B): 917 hablantes de 25 idiomas y 10 sistemas de escritura; ~72 % de coincidencia (mayoría).
// Maurer, Pathman y Mondloch (2006): niños de dos años y medio ya muestran la preferencia.
// Fuentes: Ćwiek et al. 2022 «The bouba/kiki effect is robust across cultures and writing systems» (PMC8591387); Technology Networks (2021); Wikipedia «Bouba/kiki effect» (Ramachandran y Hubbard 2001; Köhler 1929).
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['Bouba,','Kiki.','Kiki?','ya.','pinchos,','mundo.','2001,','95 %','igual.','2022','25','idiomas,','mayoría','niños','pequeños','I,','aguda','cortante,','pinchos.','U,','redonda…','redondo.','grupo','distinto.'];
const HOOK={end:A(12)-.05,y:110,lines:[['UNA SE LLAMA BOUBA Y OTRA KIKI',WHITE,80],['¿CUÁL ES KIKI?',YEL,140]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.25,6],[A(22),.3,10],[A(35),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const PUR='#9b6bff',ORA='#ff8a3a';
function bouba(x,y,r,col=PUR){let d='';const n=72;for(let i=0;i<=n;i++){const a=i/n*6.283;const rr=r*(1+.16*Math.sin(5*a+T*1.5)+.06*Math.sin(3*a));d+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}
  return `<path d="${d}Z" fill="${col}" stroke="${OUT}" stroke-width="16" stroke-linejoin="round"/><ellipse cx="${x-r*.3}" cy="${y-r*.35}" rx="${r*.22}" ry="${r*.12}" fill="#fff" opacity=".5"/>`}
function kiki(x,y,r,col=ORA){let d='';const n=18;for(let i=0;i<n;i++){const a=i/n*6.283+Math.sin(T*1.2)*.03;const rr=i%2?r*.42:r*(1+.12*Math.sin(i*2.3));d+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}
  return `<path d="${d}Z" fill="${col}" stroke="${OUT}" stroke-width="16" stroke-linejoin="miter"/>`}
function pair(y,r,lab=0,p=1){let s=kiki(300,y,r)+bouba(790,y,r*.9);
  if(lab===1)s+=txt(300,y+r+130,'A',120,WHITE,'Anton',16)+txt(790,y+r+130,'B',120,WHITE,'Anton',16);
  if(lab===2)s+=UST(300,y+r+120,'KIKI',p,ORA,130,-8)+UST(790,y+r+120,'BOUBA',cl(p-.3),PUR,130,8);
  return s}
function earth(x,y,r){let s=`<circle cx="${x}" cy="${y}" r="${r}" fill="#3aa0ff" ${sw(14)}/>`;
  s+=`<path d="M${x-r*.6} ${y-r*.5} q${r*.3} -${r*.2} ${r*.5} ${r*.1} q${r*.1} ${r*.4} -${r*.3} ${r*.5} q-${r*.3} ${r*.1} -${r*.3} -${r*.6}Z" fill="#3ad66b" ${sw(8)}/>`;
  s+=`<path d="M${x+r*.1} ${y-r*.2} q${r*.4} -${r*.3} ${r*.6} ${r*.1} q0 ${r*.5} -${r*.3} ${r*.7} q-${r*.4} -${r*.2} -${r*.3} -${r*.8}Z" fill="#3ad66b" ${sw(8)}/>`;
  return s}
function crowd(y,n,p){let s='';for(let i=0;i<n;i++){const x=90+(i%6)*180,yy=y+Math.floor(i/6)*230;const odd=i===n-3;const k=cl(p*n-i*.6);if(k<=0)continue;
  s+=`<g transform="translate(${x},${yy}) scale(${back(k)})"><circle cx="0" cy="0" r="56" fill="${['#f1c4a0','#c98a5a','#8a5a3a','#f6d2b8'][i%4]}" ${sw(8)}/><circle cx="-18" cy="-6" r="7" fill="${OUT}"/><circle cx="18" cy="-6" r="7" fill="${OUT}"/><rect x="-60" y="60" width="120" height="100" rx="30" fill="${['#3aa0ff','#e8443a','#2a8a4a','#ffd23f'][i%4]}" ${sw(8)}/>`+
  `<path d="M40 40 L60 -60" ${sw(8)}/><g transform="translate(62,-110) scale(.28)">${odd?bouba(0,0,120):kiki(0,0,120)}</g></g>`}
  return s}
function hd(x,y,s,o){return `<g transform="translate(${x},${y}) scale(${s})"><g transform="translate(0,560)">${head(o)}</g></g>`}
const HOOKSC=(lt)=>sky('g_spot')+rays(540,1200,'#fff6c8',.2,16,T*.15)+pair(1200,230,1)+exclaim(540,820,(lt-.4)/.3,'?');

const SCENES=[
 {at:0,cam:[[0,1.08,540,1250],[A(12)-.2,1.0,540,1250]],draw:(lt)=>HOOKSC(lt)},
 {at:A(12)-.08,tr:'zoom',cam:[[0,1.0,540,1200],[A(17)-A(12),1.08,540,1200]],draw:(lt)=>{let s=sky('g_spot')+pair(1150,230,1);
   const k=Math.max(0,3-Math.floor((lt-(A(15)-A(12)))/.35));
   return s+(lt>A(15)-A(12)?UST(540,1650,k>0?String(k):'¡YA!',1,RED,180,-6):sticker(540,1650,'¿CUÁL ES KIKI?',110,YEL,OUT,-3,lt/.3))}},
 {at:A(17)-.1,tr:'flash',cam:[[0,1.0,540,1200],[A(32)-A(17),1.06,540,1200]],draw:(lt)=>{let s=sky('g_spot')+rays(300,1150,ORA,.25,16,T*.3)+pair(1150,230,2,cl((lt-.2)/.3));
   return s+sticker(540,760,'COMO CASI TODO EL MUNDO',80,YEL,OUT,3,(lt-(A(28)-A(17)))/.3)}},
 {at:A(32)-.1,tr:'slide',cam:[[0,1.0,540,1150],[A(38)-A(32),1.05,540,1150]],draw:(lt)=>{let s=sky('g_lab')+crowd(1100,12,cl(lt/1.4));
   s+=UST(540,760,'2001',cl((lt-(A(33)-A(32)))/.3),RED,130,-6);
   return s+counterBox(540,1720,Math.round(95*cl((lt-(A(35)-A(32)))/.8))+' %','ELIGIÓ IGUAL',cl((lt-(A(35)-A(32)))/.3))}},
 {at:A(38)-.1,tr:'iris',cam:[[0,1.0,540,1200],[A(54)-A(38),1.07,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(60,1900,4)+earth(540,1180,360);
   for(let i=0;i<25;i++){const a=i/25*6.283+T*.2,k=cl((lt-.3-i*.05)/.3);if(k>0)s+=`<g transform="translate(${540+Math.cos(a)*460},${1180+Math.sin(a)*460}) scale(${back(k)*.22})">${i%2?kiki(0,0,120):bouba(0,0,110)}</g>`}
   s+=UST(540,760,'2022',cl((lt-(A(39)-A(38)))/.3),RED,120,-6);
   return s+sticker(540,1180,'25 IDIOMAS',120,YEL,OUT,-3,(lt-(A(45)-A(38)))/.3)+sticker(540,1660,'LA MAYORÍA, IGUAL',90,'#3ad66b',OUT,3,(lt-(A(49)-A(38)))/.3)}},
 {at:A(54)-.1,tr:'zoom',cam:[[0,1.0,540,1250],[A(60)-A(54),1.06,540,1250]],draw:(lt)=>{let s=sky('g_day')+floor(1700)+kiki(820,1180,150);
   s+=person({x:360,y:1720,s:.85,skin:'#f6d2b8',hair:'#e8a03a',hs:'messy',coat:'#ff7ab8',cs:'sweater',pants:'#3aa0ff',smile:1,arms:[14,120],elbows:[0,-10],look:.5});
   return s+sticker(540,640,'HASTA LOS NIÑOS',100,YEL,OUT,-3,(lt-(A(55)-A(54)))/.3)+UST(820,1420,'KIKI',cl((lt-.6)/.3),ORA,110,-6)}},
 {at:A(60)-.1,tr:'flash',cam:[[0,1.0,540,1200],[A(74)-A(60),1.05,540,1200]],draw:(lt)=>{const p=cl((lt-(A(64)-A(60)))/.6);let s=sky('g_lab')+hd(230,1250,1.6,{skin:'#f1c4a0',hair:'#5a3a1a',hs:'short',shock:.3,look:.8});
   let d='M330 1250';for(let i=1;i<=12*p;i++)d+=` L${330+i*36} ${1250+(i%2?-70:70)}`;
   s+=`<path d="${d}" fill="none" stroke="${OUT}" stroke-width="30" stroke-linejoin="miter"/><path d="${d}" fill="none" stroke="${ORA}" stroke-width="16" stroke-linejoin="miter"/>`;
   s+=txt(330,1000,'¡IIII!',130,ORA,'Anton',16)+(p>.9?kiki(880,1250,150):'');
   return s+sticker(540,1720,'AGUDA Y CORTANTE',96,YEL,OUT,3,(lt-(A(65)-A(60)))/.3)}},
 {at:A(74)-.1,tr:'slide',cam:[[0,1.0,540,1200],[A(80)-A(74),1.05,540,1200]],draw:(lt)=>{const p=cl((lt-.3)/.8);let s=sky('g_lab')+hd(230,1250,1.6,{skin:'#f1c4a0',hair:'#5a3a1a',hs:'short',smile:.4,look:.8});
   let d='M330 1250';for(let i=1;i<=24*p;i++)d+=` L${330+i*18} ${1250+Math.sin(i/24*6.283*2.2)*70}`;
   s+=`<path d="${d}" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${PUR}" stroke-width="16" stroke-linecap="round"/>`;
   s+=txt(330,1000,'¡UUUU!',130,PUR,'Anton',16)+(p>.9?bouba(880,1250,140):'');
   return s+sticker(540,1720,'REDONDA',110,YEL,OUT,-3,(lt-(A(76)-A(74)))/.3)}},
 {at:A(80)-.1,tr:'zoom',cam:[[0,1,540,1200],[A(89)-A(80),1.05,540,1200]],draw:(lt)=>{let s=sky('g_day')+floor(1700)+phone(540,1120,.75,lt/.35,'ENVIAR');
   s+=person({x:170,y:1760,s:.6,skin:'#c98a5a',hair:'#1a1a1a',hs:'short',coat:'#3aa0ff',cs:'sweater',smile:.8});
   s+=person({x:910,y:1760,s:.6,skin:'#f6d2b8',hair:'#e8c66a',hs:'long',fem:true,coat:'#2a8a4a',cs:'sweater',smile:.8,flip:true});
   s+=`<g transform="translate(170,1160) scale(.4)">${kiki(0,0,120)}</g><g transform="translate(910,1160) scale(.4)">${bouba(0,0,110)}</g>`+UST(910,1310,'¿?',cl((lt-(A(86)-A(80)))/.3),RED,80,8);
   return s+sticker(540,700,'¿QUIÉN ELIGE DISTINTO?',86,YEL,OUT,3,(lt-(A(85)-A(80)))/.3)}},
 {at:A(89)-.08,tr:'zoom',cam:[[0,1.0,540,1250],[3,1.1,540,1250]],draw:(lt)=>HOOKSC(lt+.6)},
];
