/* Motor v3 «toon» – librería común (PASÓ DE VERDAD)
   Caricatura plana: contorno grueso, colores saturados, degradados de luz, viñeta.
   Cada video define: SCENES=[{at, draw(lt,t,d), cam:[[lt,z,cx,cy],...], tr:'iris'|'flash'|'slide'|'cut'}],
   HOOK={end, lines:[[texto,color],...]}, KEY=[palabras resaltadas], CHIP, FINALE={bubble, stamp}. */
const W=1080,H=1920,OUT='#1a1424',YEL='#ffd23f',RED='#e2393b',WHITE='#fffdf6';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const eo=x=>{x=cl(x);return 1-Math.pow(1-x,3)};
const ei=x=>{x=cl(x);return x*x*x};
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const lerp=(a,b,u)=>a+(b-a)*u;
function rnd(i){const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
const sw=(w=8)=>`stroke="${OUT}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
let T=0; // tiempo global

/* ---------- palabras ---------- */
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9ñ ]/g,'')}
function TW(word,nth=0){ // inicio de la palabra (n-ésima aparición)
  const w=norm(word);let k=0;
  for(const x of WORDS){if(norm(x.raw).startsWith(w)){if(k===nth)return x.s;k++}}
  console.log('NO WORD',word);return 0;
}
function TE(word,nth=0){const w=norm(word);let k=0;for(const x of WORDS){if(norm(x.raw).startsWith(w)){if(k===nth)return x.e;k++}}return 0}

/* ---------- defs ---------- */
const DEFS=`<defs>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="glow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<radialGradient id="vig" cx="50%" cy="48%" r="75%"><stop offset="58%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#05020a" stop-opacity=".72"/></radialGradient>
<linearGradient id="g_night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f2e"/><stop offset=".55" stop-color="#2a2160"/><stop offset="1" stop-color="#5b3a78"/></linearGradient>
<linearGradient id="g_polar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4f86"/><stop offset=".5" stop-color="#8fb6e0"/><stop offset=".8" stop-color="#f3c9a8"/><stop offset="1" stop-color="#ffe2b8"/></linearGradient>
<linearGradient id="g_storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2433"/><stop offset=".6" stop-color="#3d4a5f"/><stop offset="1" stop-color="#6a7486"/></linearGradient>
<linearGradient id="g_dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a6b"/><stop offset=".35" stop-color="#c2507a"/><stop offset=".62" stop-color="#ff9a5a"/><stop offset=".8" stop-color="#ffd68a"/></linearGradient>
<linearGradient id="g_day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fe0"/><stop offset=".7" stop-color="#9fd4ff"/><stop offset="1" stop-color="#dff2ff"/></linearGradient>
<linearGradient id="g_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a6e"/><stop offset="1" stop-color="#071230"/></linearGradient>
<linearGradient id="g_ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#d7ecff"/><stop offset="1" stop-color="#9cc6ee"/></linearGradient>
<linearGradient id="g_iceside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb4e6"/><stop offset="1" stop-color="#2f6fb0"/></linearGradient>
<linearGradient id="g_lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16303a"/><stop offset="1" stop-color="#0b1a20"/></linearGradient>
<linearGradient id="g_wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2f45"/><stop offset="1" stop-color="#1f1828"/></linearGradient>
<linearGradient id="g_wallw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a3a"/><stop offset="1" stop-color="#2e241c"/></linearGradient>
<linearGradient id="g_hosp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6e0"/><stop offset="1" stop-color="#8fb3ab"/></linearGradient>
<linearGradient id="g_floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3040"/><stop offset="1" stop-color="#1a1424"/></linearGradient>
<linearGradient id="g_sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b878"/><stop offset="1" stop-color="#b07a4a"/></linearGradient>
<linearGradient id="g_wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#5a3a22"/></linearGradient>
<linearGradient id="g_beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7ff7ff" stop-opacity="0"/><stop offset=".5" stop-color="#e8ffff"/><stop offset="1" stop-color="#7ff7ff" stop-opacity="0"/></linearGradient>
<radialGradient id="g_lamp" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".8"/><stop offset=".6" stop-color="#ffb35a" stop-opacity=".22"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
<radialGradient id="g_spot" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient>
<radialGradient id="g_moon"><stop offset="0" stop-color="#fffbe6"/><stop offset=".7" stop-color="#f3e6b0"/><stop offset="1" stop-color="#d8c27e"/></radialGradient>
<radialGradient id="g_fire" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ffb347"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
<pattern id="p_paper" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#f0e2c0"/><circle cx="2" cy="3" r=".7" fill="#d9c79f"/></pattern>
<pattern id="p_stripes" width="44" height="10" patternUnits="userSpaceOnUse"><rect width="44" height="10" fill="#d9dde6"/><rect width="20" height="10" fill="#4a5a7a"/></pattern>
<pattern id="p_brick" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#7a4a3a"/><path d="M0 30H120M60 0V30M0 30V60M120 30V60" stroke="#4e2e24" stroke-width="5"/></pattern>
</defs>`;

/* ---------- fondos ---------- */
function sky(id){return `<rect x="-200" y="-200" width="${W+400}" height="${H+400}" fill="url(#${id})"/>`}
function stars(n=80,ymax=900,seed=1){let s='';for(let i=0;i<n;i++){const x=rnd(i+seed)*W,y=rnd(i+seed+99)*ymax,r=1+rnd(i+seed+7)*3,tw=.35+.65*Math.abs(Math.sin(T*2+i));s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${tw}"/>`}return s}
function moon(x,y,r=110){return `<circle cx="${x}" cy="${y}" r="${r*1.8}" fill="#fff3c4" opacity=".3" filter="url(#glow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#g_moon)" ${sw(8)}/><circle cx="${x-r*.3}" cy="${y-r*.2}" r="${r*.18}" fill="#d8c27e" opacity=".6"/><circle cx="${x+r*.35}" cy="${y+r*.3}" r="${r*.12}" fill="#d8c27e" opacity=".6"/>`}
function sun(x,y,r=120,col='#fff0b8'){return `<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="#ffd68a" opacity=".5" filter="url(#glow2)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`}
function clouds(y,col,op,n=5,sp=18,seed=3){let s='';for(let i=0;i<n;i++){const x=((i*290+T*sp+rnd(i+seed)*300)%1500)-250,yy=y+rnd(i+seed+5)*160,k=.7+rnd(i+seed)*.8;s+=`<g transform="translate(${x},${yy}) scale(${k})"><path d="M0 0 q40 -55 100 -25 q45 -60 110 -10 q60 -20 70 30 q10 35 -40 35 h-210 q-55 -5 -30 -30Z" fill="${col}" opacity="${op}"/></g>`}return s}
function snow(n=70,speed=140,seed=5,col='#fff'){let s='';for(let i=0;i<n;i++){const x=(rnd(i+seed)*W+Math.sin(T*1.3+i)*40+T*30)%W,y=(rnd(i+seed+50)*H+T*speed*(.6+rnd(i)*.8))%H,r=2+rnd(i+seed+9)*5;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${.5+rnd(i)*.5}"/>`}return s}
function rain(n=90,seed=7){let s='';for(let i=0;i<n;i++){const x=(rnd(i+seed)*W*1.2+T*-200)%W+100,y=(rnd(i+seed+3)*H+T*1600)%H;s+=`<path d="M${x} ${y} l-14 46" stroke="#b9d3ff" stroke-width="3" opacity=".45"/>`}return s}
function dust(n=40,seed=11,col='#ffe9a8'){let s='';for(let i=0;i<n;i++){const x=(rnd(i+seed)*W+Math.sin(T*.7+i)*30)%W,y=(rnd(i+seed+4)*H-T*25*(.5+rnd(i)))%H;s+=`<circle cx="${x}" cy="${(y+H)%H}" r="${1.5+rnd(i+2)*3}" fill="${col}" opacity="${.25+.35*Math.abs(Math.sin(T+i))}"/>`}return s}
function waves(y0,amp,freq,speed,fill,op=1,phase=0){let d=`M-40 ${H+40} L-40 ${y0}`;for(let x=-40;x<=W+60;x+=24){d+=` L${x} ${y0+Math.sin(x*freq+T*speed+phase)*amp+Math.sin(x*freq*2.3-T*speed*.7)*amp*.4}`}return `<path d="${d} L${W+60} ${H+40}Z" fill="${fill}" opacity="${op}"/>`}
function city(y,col,seed=1,lit=true,h=1){let s='';let x=-40;let i=0;while(x<W+40){const w=90+rnd(i+seed)*110,hh=(180+rnd(i+seed+3)*320)*h;s+=`<rect x="${x}" y="${y-hh}" width="${w}" height="${hh+400}" fill="${col}" ${sw(6)}/>`;
  if(rnd(i+seed)>.6)s+=`<path d="M${x+10} ${y-hh} L${x+w/2} ${y-hh-60} L${x+w-10} ${y-hh}Z" fill="${col}" ${sw(6)}/>`;
  if(lit)for(let r=0;r<hh/70-1;r++)for(let c=0;c<w/45-1;c++){if(rnd(i*31+r*7+c+seed)>.55)s+=`<rect x="${x+16+c*42}" y="${y-hh+30+r*68}" width="22" height="32" fill="#ffd98a" opacity="${.7+.3*Math.sin(T*2+r+c)}"/>`}
  x+=w+6;i++}return s}
function floor(y,id='g_floor'){return `<rect x="-200" y="${y}" width="${W+400}" height="${H-y+300}" fill="url(#${id})" ${sw(8)}/>`}
function lampCone(x,y,w=480,op=.85){return `<path d="M${x-60} ${y} L${x+60} ${y} L${x+w} ${H+100} L${x-w} ${H+100}Z" fill="url(#g_lamp)" opacity="${op*(.92+.08*Math.sin(T*13))}"/><path d="M${x} -50 L${x} ${y-70}" ${sw(7)}/><path d="M${x-90} ${y} L${x+90} ${y} L${x+60} ${y-70} L${x-60} ${y-70}Z" fill="#2e5a3a" ${sw(8)}/>`}
function windowFrame(x,y,w,h,inner){return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0e1430" ${sw(10)}/>${inner||''}<path d="M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}" ${sw(10)}/><rect x="${x-14}" y="${y+h}" width="${w+28}" height="22" fill="#5a3a26" ${sw(7)}/></g>`}
function speedLines(cx,cy,n=26,col='#fff',op=.6){let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(i)*.2,r1=380+rnd(i+3)*200,r2=r1+300+rnd(i+5)*400,ph=(T*3+rnd(i))%1;s+=`<path d="M${cx+Math.cos(a)*(r1+ph*120)} ${cy+Math.sin(a)*(r1+ph*120)} L${cx+Math.cos(a)*r2} ${cy+Math.sin(a)*r2}" stroke="${col}" stroke-width="${6+rnd(i)*10}" opacity="${op}" stroke-linecap="round"/>`}return s}
function burst(cx,cy,r,col=YEL,n=14,rot=0){let d='';for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2+rot,rr=i%2?r*.62:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr)+' '+(cy+Math.sin(a)*rr)}return `<path d="${d}Z" fill="${col}" ${sw(9)}/>`}
function rays(cx,cy,col='#fff6c8',op=.35,n=16,rot=0){let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rot;s+=`<path d="M${cx} ${cy} L${cx+Math.cos(a-.07)*2200} ${cy+Math.sin(a-.07)*2200} L${cx+Math.cos(a+.07)*2200} ${cy+Math.sin(a+.07)*2200}Z" fill="${col}" opacity="${op}"/>`}return s}

/* ---------- texto y carteles ---------- */
function txt(x,y,s,size,col=WHITE,font='Anton',stroke=16,anchor='middle',extra=''){return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" fill="${OUT}" stroke="${OUT}" stroke-width="${stroke}" stroke-linejoin="round" ${extra}>${s}</text><text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" fill="${col}" ${extra}>${s}</text>`}
let UIBUF=[];let UIMODE=false;
function sticker(x,y,s,size=90,bg=YEL,fg=OUT,rot=-4,p=1,w=null){ // cartel que aparece con rebote (en pantalla, fuera de la cámara)
  if(p<=0)return'';if(UIMODE){UIMODE=false;const r=sticker(x,Math.max(700,y),s,size,bg,fg,rot,p,w);UIMODE=true;UIBUF.push(r);return''}const ww=w||mw(s,size,'Anton')+90;const k=back(p);
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})"><rect x="${-ww/2+10}" y="${-size*.95+12}" width="${ww}" height="${size*1.35}" rx="22" fill="${OUT}"/><rect x="${-ww/2}" y="${-size*.95}" width="${ww}" height="${size*1.35}" rx="22" fill="${bg}" ${sw(9)}/><text x="0" y="${size*.12}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${fg}">${s}</text></g>`}
function stamp(x,y,s,p,col=RED,size=96,rot=-12){if(p<=0)return'';const k=p<1?2.4-1.4*eo(p):1;const ww=s.length*size*.5+70;return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})" opacity="${cl(p*3)}"><rect x="${-ww/2}" y="${-size*.85}" width="${ww}" height="${size*1.25}" rx="14" fill="none" stroke="${col}" stroke-width="12"/><text x="0" y="${size*.15}" text-anchor="middle" font-family="Anton" font-size="${size}" fill="${col}">${s}</text></g>`}
function counter(x,y,v,size=180,col=YEL){return txt(x,y,v,size,col,'Anton',22)}
function bubble(x,y,s,p,size=62,tail='left',bg='#fff'){if(p<=0)return'';const k=back(p);const ww=Math.max(260,s.length*size*.5+70),hh=size*1.6;const tx=tail==='left'?-ww/2+70:ww/2-70;
  return `<g transform="translate(${x},${y}) scale(${k})"><path d="M${-ww/2} ${-hh/2} H${ww/2} Q${ww/2+20} ${-hh/2} ${ww/2+20} ${-hh/2+20} V${hh/2-20} Q${ww/2+20} ${hh/2} ${ww/2} ${hh/2} H${tx+30} L${tx-10} ${hh/2+60} L${tx-10} ${hh/2} H${-ww/2} Q${-ww/2-20} ${hh/2} ${-ww/2-20} ${hh/2-20} V${-hh/2+20} Q${-ww/2-20} ${-hh/2} ${-ww/2} ${-hh/2}Z" fill="${bg}" ${sw(8)}/><text x="0" y="${size*.35}" text-anchor="middle" font-family="Archivo Black" font-size="${size}" fill="${OUT}">${s}</text></g>`}
function exclaim(x,y,p,s='!'){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${back(p)}) rotate(${Math.sin(T*9)*6})">${burst(0,0,90,'#fff36b',10)}<text x="0" y="34" text-anchor="middle" font-family="Anton" font-size="100" fill="${OUT}">${s}</text></g>`}
function paper(x,y,w,h,rot,lines,title,tcol=RED,p=1){if(p<=0)return'';const k=back(p);let s=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})"><rect x="${-w/2+10}" y="${-h/2+12}" width="${w}" height="${h}" fill="#000" opacity=".25"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="url(#p_paper)" ${sw(8)}/>`;
  if(title)s+=`<text x="0" y="${-h/2+80}" text-anchor="middle" font-family="Anton" font-size="62" fill="${tcol}">${title}</text>`;
  (lines||[]).forEach((l,i)=>{if(typeof l==='string')s+=`<text x="0" y="${-h/2+170+i*80}" text-anchor="middle" font-family="Anton" font-size="60" fill="${OUT}">${l}</text>`;else s+=`<rect x="${-w/2+40}" y="${-h/2+130+i*44}" width="${(w-80)*l}" height="12" fill="#8a7a62"/>`});
  return s+'</g>'}

/* ---------- personajes ---------- */
// o: x,y,s, skin, hair, hs (short|long|bun|bald|wavy|messy), hat (cap|beanie|beret|officer|fedora|hood|helmet|none), hatc, coat, cs(coat style), pants,
// beard, must, glasses, shock(0..1), smile, talk(bool), eyes('open'|'closed'|'squint'), look(-1..1), sweat, arms:[l,r] grados, elbows:[l,r], walk(fase), swell, droop, tear, fem
function person(o){
  const s=o.s||1,sk=o.skin||'#f1c4a0',sh=o.shock||0,sm=o.smile||0,lk=(o.look||0)*10;
  const fem=o.fem;
  const walk=o.walk!=null?o.walk:null;
  const bob=walk!=null?Math.abs(Math.sin(walk))*-10:Math.sin(T*2.2+(o.x||0))*3;
  const jump=sh>.5&&o.jump!==false?-Math.abs(Math.sin(T*12))*14*sh:0;
  const shake=(o.tremble||0)*Math.sin(T*55)*4;
  const coat=o.coat||'#4a6fa5',pants=o.pants||'#2c3550';
  const aL=(o.arms?o.arms[0]:12)+Math.sin(T*2+1)*3,aR=(o.arms?o.arms[1]:12)+Math.sin(T*2.3)*3;
  const eL=o.elbows?o.elbows[0]:10,eR=o.elbows?o.elbows[1]:10;
  let g=`<g transform="translate(${(o.x||0)+shake},${(o.y||0)+jump}) scale(${(o.flip?-1:1)*s},${s})">`;
  g+=`<ellipse cx="0" cy="6" rx="150" ry="22" fill="#000" opacity=".22"/>`;
  // piernas
  if(!o.noLegs){const l1=walk!=null?Math.sin(walk)*24:0;
    g+=`<g transform="translate(0,${bob})">`;
    g+=`<g transform="rotate(${l1} -42 -205)"><path d="M-75 -210 L-68 -18 L-18 -18 L-12 -210Z" fill="${pants}" ${sw(8)}/><path d="M-82 -22 Q-80 -50 -40 -42 L-6 -40 Q12 -38 10 -4 L-84 -4Z" fill="${o.shoes||'#2a1d18'}" ${sw(7)}/></g>`;
    g+=`<g transform="rotate(${-l1} 42 -205)"><path d="M75 -210 L68 -18 L18 -18 L12 -210Z" fill="${pants}" ${sw(8)}/><path d="M82 -22 Q80 -50 40 -42 L6 -40 Q-12 -38 -10 -4 L84 -4Z" fill="${o.shoes||'#2a1d18'}" ${sw(7)}/></g></g>`;}
  g+=`<g transform="translate(0,${bob})">`;
  // brazo trasero (izq)
  const arm=(side,a,e)=>{const sx=side*92,col=coat;const hx=0,hy=0;
    return `<g transform="translate(${sx},-392) rotate(${-side*a})"><path d="M-26 -6 L26 -6 L22 140 L-22 140Z" fill="${col}" ${sw(8)}/><g transform="translate(0,132) rotate(${-side*e})"><path d="M-22 0 L22 0 L18 118 L-18 118Z" fill="${col}" ${sw(8)}/>${o.cs==='stripes'?'':''}<circle cx="0" cy="134" r="27" fill="${sk}" ${sw(7)}/>${side===1&&o.handR?o.handR:''}${side===-1&&o.handL?o.handL:''}</g></g>`};
  g+=arm(-1,aL,eL);
  // torso
  const tfill=o.cs==='stripes'?'url(#p_stripes)':coat;
  g+=`<path d="M-108 -412 Q0 -440 108 -412 L96 -196 Q0 -180 -96 -196Z" fill="${tfill}" ${sw(9)}/>`;
  if(fem&&o.cs==='dress')g+=`<path d="M-96 -230 L-140 -90 Q0 -60 140 -90 L96 -230Z" fill="${coat}" ${sw(9)}/>`;
  if(o.cs==='labcoat')g+=`<path d="M-30 -425 L0 -330 L30 -425" fill="none" ${sw(7)}/><path d="M0 -330 V-196" ${sw(6)}/><rect x="40" y="-360" width="40" height="46" fill="#dfe8ee" ${sw(5)}/><path d="M46 -364 v-18 M58 -364 v-22" stroke="#3a7bd5" stroke-width="7"/>`;
  if(o.cs==='suit'||o.cs==='uniform')g+=`<path d="M-34 -428 L0 -360 L34 -428Z" fill="${o.shirt||'#f2f2f2'}" ${sw(6)}/>${o.cs==='suit'?`<path d="M-12 -398 L12 -398 L8 -300 L0 -284 L-8 -300Z" fill="${o.tie||RED}" ${sw(5)}/>`:''}<path d="M-34 -428 L-6 -270 M34 -428 L6 -270" ${sw(6)} fill="none"/>`;
  if(o.cs==='uniform')g+=`<rect x="-98" y="-236" width="196" height="26" fill="#2a2420" ${sw(6)}/><rect x="-16" y="-240" width="32" height="34" fill="#c9a23a" ${sw(5)}/><circle cx="0" cy="-330" r="7" fill="#c9a23a" ${sw(3)}/><circle cx="0" cy="-290" r="7" fill="#c9a23a" ${sw(3)}/><rect x="-112" y="-430" width="44" height="18" fill="${o.epaulet||'#2e3530'}" ${sw(5)}/><rect x="68" y="-430" width="44" height="18" fill="${o.epaulet||'#2e3530'}" ${sw(5)}/>`;
  if(o.cs==='coat'||o.cs==='trench')g+=`<path d="M-40 -430 L0 -330 L40 -430" fill="${o.shirt||'#f2f2f2'}" ${sw(6)}/><rect x="-100" y="-262" width="200" height="22" fill="${o.belt||'#8a5a20'}" ${sw(6)}/><circle cx="-36" cy="-310" r="8" fill="${OUT}"/><circle cx="-36" cy="-210" r="8" fill="${OUT}"/><path d="M0 -330 V-196" ${sw(5)}/>`;
  if(o.cs==='parka')g+=`<path d="M-108 -412 Q0 -440 108 -412" fill="none" stroke="#f3ead8" stroke-width="40" stroke-linecap="round"/><path d="M-100 -340 H100 M-98 -280 H98" stroke="${OUT}" stroke-width="5" opacity=".5"/><path d="M0 -420 V-196" ${sw(6)}/>`;
  if(o.cs==='stripes'&&o.number)g+=`<rect x="-6" y="-384" width="104" height="44" fill="#fff" ${sw(5)}/><text x="46" y="-351" text-anchor="middle" font-family="Anton" font-size="34" fill="${OUT}">${o.number}</text>`;
  if(o.cs==='sweater')g+=`<path d="M-100 -230 H100 M-104 -250 H104" stroke="${OUT}" stroke-width="5" opacity=".45"/><path d="M-60 -432 Q0 -400 60 -432" fill="none" ${sw(7)}/>`;
  // cuello y cabeza
  g+=`<rect x="-30" y="-462" width="60" height="50" fill="${sk}" ${sw(7)}/>`;
  g+=arm(1,aR,eR);
  g+=head(o);
  g+=`</g></g>`;
  return g;
}
function head(o){
  const sk=o.skin||'#f1c4a0',sh=o.shock||0,sm=o.smile||0,lk=(o.look||0)*10,fem=o.fem;
  const hy=-560+(o.headDy||0);const tilt=(o.tilt||0)+Math.sin(T*1.7+(o.x||0)*.01)*2;
  let g=`<g transform="translate(0,${hy}) rotate(${tilt})">`;
  const hair=o.hair||'#3b2a22';
  // pelo trasero
  if(o.hs==='long'||o.hs==='bun'||o.hs==='wavy')g+=`<path d="M-118 -30 Q-130 ${o.hs==='long'?150:80} -80 ${o.hs==='long'?175:110} L80 ${o.hs==='long'?175:110} Q130 ${o.hs==='long'?150:80} 118 -30 Q100 -140 0 -142 Q-100 -140 -118 -30Z" fill="${hair}" ${sw(8)}/>`;
  if(o.hs==='bun')g+=`<circle cx="0" cy="-140" r="52" fill="${hair}" ${sw(8)}/>`;
  // orejas
  g+=`<ellipse cx="-110" cy="6" rx="24" ry="32" fill="${sk}" ${sw(7)}/><ellipse cx="110" cy="6" rx="24" ry="32" fill="${sk}" ${sw(7)}/>`;
  // cara
  const sx=1+(o.swell||0)*.0;
  if(o.swell){const w=o.swell;g+=`<ellipse cx="${50+w*20}" cy="10" rx="${70+w*60}" ry="${100+w*30}" fill="${sk}" ${sw(9)}/>`}
  g+=`<path d="M-108 -40 Q-112 70 -60 105 Q0 135 60 105 Q112 70 108 -40 Q100 -128 0 -130 Q-100 -128 -108 -40Z" fill="${sk}" ${sw(9)}/>`;
  if(o.swell){const w=o.swell;g+=`<ellipse cx="${50+w*20}" cy="10" rx="${70+w*60-8}" ry="${100+w*30-8}" fill="${sk}"/><ellipse cx="${80+w*40}" cy="30" rx="${40+w*40}" ry="${30+w*30}" fill="#ff7a6a" opacity="${.4*w}"/>`}
  
  if(o.patches){g+=`<path d="M40 -80 l40 10 l-8 40 l-40 -8Z M60 40 l50 6 l-6 34 l-50 -6Z" fill="#fff4f0" ${sw(5)}/><path d="M45 -60 l30 6 M66 56 l36 4" stroke="#e0b0a8" stroke-width="4"/>`}
  // mejillas
  g+=`<circle cx="-70" cy="40" r="20" fill="#ff7a7a" opacity="${.35+sm*.2}"/><circle cx="70" cy="40" r="20" fill="#ff7a7a" opacity="${(.35+sm*.2)*(o.droop?.3:1)}"/>`;
  // ojos
  const blink=(o.eyes==='closed')||(!o.noBlink&&((T*0.9+(o.x||0)*.003)%3.1)<.09);
  const er=16+sh*12, ery=20+sh*16;
  const eye=(cx,side)=>{
    if(blink)return `<path d="M${cx-20} -8 Q${cx} 4 ${cx+20} -8" fill="none" ${sw(7)}/>`;
    if(o.eyes==='squint')return `<path d="M${cx-22} -4 Q${cx} -18 ${cx+22} -4" fill="none" ${sw(8)}/>`;
    if(o.droop&&side===1)return `<ellipse cx="${cx}" cy="0" rx="${er}" ry="${ery*.55}" fill="#fff" ${sw(6)}/><circle cx="${cx+lk}" cy="3" r="${6}" fill="${OUT}"/><path d="M${cx-er-4} -8 Q${cx} -14 ${cx+er+4} -2" ${sw(7)} fill="${sk}"/>`;
    return `<ellipse cx="${cx}" cy="-6" rx="${er}" ry="${ery}" fill="#fff" ${sw(6)}/><circle cx="${cx+lk}" cy="${-4+sh*2}" r="${Math.max(4,9-sh*4)}" fill="${OUT}"/><circle cx="${cx+lk+3}" cy="-10" r="3" fill="#fff"/>`};
  g+=eye(-40,-1)+eye(40,1);
  // cejas
  const by=-48-sh*22-(o.angry?-10:0);
  const ang=o.angry?-14:(o.sad?12:0);
  g+=`<path d="M-66 ${by+ang} L-18 ${by-ang*.4}" ${sw(10)}/><path d="M66 ${by+ang} L18 ${by-ang*.4}" ${sw(10)}/>`;
  // gafas
  if(o.glasses)g+=`<circle cx="-40" cy="-6" r="34" fill="#cfe8ff" fill-opacity=".25" ${sw(7)}/><circle cx="40" cy="-6" r="34" fill="#cfe8ff" fill-opacity=".25" ${sw(7)}/><path d="M-6 -8 H6" ${sw(6)}/>`;
  // nariz
  g+=`<path d="M-4 6 Q-24 46 -2 52 Q14 54 18 44" fill="${o.nose||'#e8a986'}" ${sw(6)}/>`;
  // bigote/barba
  if(o.beard)g+=`<path d="M-96 30 Q-90 120 0 132 Q90 120 96 30 Q70 90 0 96 Q-70 90 -96 30Z" fill="${o.beard}" ${sw(7)}/>`;
  // boca
  const talk=o.talk?Math.abs(Math.sin(T*15))*.8+.2:0;
  if(sh>.35)g+=`<ellipse cx="0" cy="${82+sh*6}" rx="${18+sh*12}" ry="${10+sh*24}" fill="#5a1a2a" ${sw(6)}/>`;
  else if(talk>0)g+=`<path d="M-30 74 Q0 ${80+talk*36} 30 74 Q0 ${70+talk*6} -30 74Z" fill="#5a1a2a" ${sw(6)}/>`;
  else if(o.droop)g+=`<path d="M-34 78 Q-10 92 14 86 Q28 92 36 100" fill="none" ${sw(7)}/>`;
  else if(o.sad)g+=`<path d="M-28 90 Q0 72 28 90" fill="none" ${sw(7)}/>`;
  else if(o.grit)g+=`<rect x="-34" y="70" width="68" height="26" rx="8" fill="#fff" ${sw(6)}/><path d="M-34 83 H34 M-12 70 V96 M12 70 V96" stroke="${OUT}" stroke-width="3"/>`;
  else g+=`<path d="M-30 ${76-sm*4} Q0 ${86+sm*22} 30 ${76-sm*4}" fill="${sm>.5?'#5a1a2a':'none'}" ${sw(7)}/>`;
  if(o.must)g+=`<path d="M-48 64 Q-24 48 0 60 Q24 48 48 64 Q24 74 0 68 Q-24 74 -48 64Z" fill="${o.must}" ${sw(5)}/>`;
  // pelo delantero
  if(o.hs!=='bald'&&!o.hat||o.hat==='beret'){
    if(o.hs==='long'||o.hs==='wavy'||o.hs==='bun')g+=`<path d="M-112 -30 Q-110 -138 0 -138 Q110 -138 112 -30 Q80 -96 20 -100 Q-20 -60 -112 -30Z" fill="${hair}" ${sw(8)}/>`;
    else if(o.hs==='messy')g+=`<path d="M-112 -20 Q-130 -100 -80 -128 Q-60 -170 -10 -140 Q30 -175 70 -135 Q125 -130 112 -20 Q96 -80 60 -86 Q20 -70 -10 -92 Q-60 -70 -112 -20Z" fill="${hair}" ${sw(8)}/>`;
    else g+=`<path d="M-112 -24 Q-118 -140 0 -140 Q118 -140 112 -24 Q100 -84 40 -92 Q-20 -96 -60 -80 Q-100 -70 -112 -24Z" fill="${hair}" ${sw(8)}/>`;
  } else if(o.hs==='bald'&&!o.hat){g+=`<path d="M-112 -10 Q-118 -60 -100 -70 M112 -10 Q118 -60 100 -70" stroke="${hair}" stroke-width="22" stroke-linecap="round" fill="none"/><ellipse cx="-30" cy="-100" rx="30" ry="12" fill="#fff" opacity=".35"/>`}
  // sombreros
  const hc=o.hatc||'#3a3a3a';
  if(o.hat==='cap')g+=`<path d="M-112 -60 Q-110 -150 0 -150 Q110 -150 112 -60Z" fill="${hc}" ${sw(8)}/><path d="M-120 -62 Q0 -40 150 -66 L150 -48 Q0 -22 -120 -44Z" fill="${hc}" ${sw(7)}/>`;
  if(o.hat==='beanie')g+=`<path d="M-116 -40 Q-116 -170 0 -170 Q116 -170 116 -40Z" fill="${hc}" ${sw(8)}/><rect x="-122" y="-62" width="244" height="40" rx="14" fill="${o.hatc2||'#e8e1d0'}" ${sw(7)}/><circle cx="0" cy="-176" r="22" fill="${o.hatc2||'#e8e1d0'}" ${sw(6)}/>`;
  if(o.hat==='beret')g+=`<path d="M-120 -70 Q-130 -150 10 -160 Q140 -150 116 -76 Q0 -50 -120 -70Z" fill="${hc}" ${sw(8)}/><path d="M6 -160 l4 -24" ${sw(8)}/>`;
  if(o.hat==='officer')g+=`<path d="M-140 -92 Q0 -230 150 -100 Q160 -76 120 -80 L-110 -80 Q-150 -76 -140 -92Z" fill="${hc}" ${sw(8)}/><rect x="-112" y="-84" width="224" height="30" fill="#222" ${sw(7)}/><path d="M-110 -54 Q0 -16 110 -54 L96 -46 Q0 -26 -96 -46Z" fill="#111" ${sw(5)}/><circle cx="0" cy="-118" r="13" fill="#b9b9b9" ${sw(4)}/>`;
  if(o.hat==='fedora')g+=`<path d="M-170 -58 Q0 -10 170 -58 Q150 -30 0 -26 Q-150 -30 -170 -58Z" fill="${hc}" ${sw(8)}/><path d="M-100 -54 Q-104 -170 -20 -150 Q0 -170 20 -150 Q104 -170 100 -54Z" fill="${hc}" ${sw(8)}/><path d="M-100 -76 Q0 -60 100 -76 L100 -56 Q0 -40 -100 -56Z" fill="${o.band||'#2a1a14'}" ${sw(5)}/>`;
  if(o.hat==='hood')g+=`<path d="M-150 40 Q-170 -190 0 -196 Q170 -190 150 40 Q130 -110 0 -118 Q-130 -110 -150 40Z" fill="${hc}" ${sw(8)}/><path d="M-150 40 Q-160 -170 0 -178 Q160 -170 150 40" fill="none" stroke="#f3ead8" stroke-width="26" stroke-linecap="round"/>`;
  if(o.hat==='helmet')g+=`<path d="M-130 -40 Q-130 -175 0 -175 Q130 -175 130 -40 L150 -30 L-150 -30Z" fill="${hc}" ${sw(8)}/>`;
  // sudor y lágrimas
  if(o.sweat){const d1=((T*1.4)%1)*80;g+=`<path d="M100 ${-80+d1} q14 26 0 34 q-14 -8 0 -34Z" fill="#9fd8ff" ${sw(5)}/><path d="M-104 ${-50+((T*1.4+.5)%1)*80} q12 22 0 30 q-12 -8 0 -30Z" fill="#9fd8ff" ${sw(5)}/>`}
  if(o.tear){const d1=((T*1)%1)*70;g+=`<path d="M-40 ${20+d1} q10 18 0 26 q-10 -8 0 -26Z" fill="#9fd8ff" ${sw(4)}/>`}
  if(o.zzz)g+=`<text x="120" y="${-150-((T*40)%60)}" font-family="Anton" font-size="60" fill="#fff" stroke="${OUT}" stroke-width="5" opacity="${1-((T*40)%60)/60}">Z</text>`;
  g+=`</g>`;return g;
}
function lying(x,y,s,o,blanket='#7fa8d8'){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="-260" cy="0" rx="150" ry="60" fill="#fff" ${sw(8)}/><g transform="translate(-250,-30) rotate(-90) translate(0,560)">${head(o)}</g><path d="M-160 -60 Q120 -110 380 -60 L400 60 L-170 60Z" fill="${blanket}" ${sw(9)}/><path d="M-160 -50 Q120 -100 380 -50" fill="none" stroke="#fff" stroke-width="16" opacity=".5"/></g>`}
/* PEPE VERDAD: detective, gabardina amarilla */
function pepe(x,y,s,o={}){return person(Object.assign({x,y,s,skin:'#f6c9a2',hair:'#3b2a22',hat:'fedora',hatc:'#7a4a28',band:'#2a1a14',coat:'#f5b800',cs:'trench',belt:'#b37b00',pants:'#3a3550',must:'#3b2a22',smile:.8,shirt:'#ffffff'},o))}
function magnifier(rot=0){return `<g transform="rotate(${rot})"><path d="M0 0 L0 90" stroke="#5a3a22" stroke-width="22" stroke-linecap="round"/><circle cx="0" cy="-60" r="62" fill="#bfe6ff" fill-opacity=".45" ${sw(12)}/><path d="M-26 -84 Q-6 -100 14 -90" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>`}
function stampTool(){return `<g><rect x="-18" y="-80" width="36" height="70" rx="10" fill="#8a5a34" ${sw(7)}/><rect x="-46" y="-14" width="92" height="34" rx="8" fill="${RED}" ${sw(7)}/></g>`}

/* ---------- objetos comunes ---------- */
function phone(x,y,s,p,label='ENVIAR'){ // CTA compartir
  const k=back(p);let g=`<g transform="translate(${x},${y}) scale(${s*k}) rotate(${Math.sin(T*3)*3})"><rect x="-170" y="-300" width="340" height="600" rx="46" fill="#1d1f2a" ${sw(10)}/><rect x="-148" y="-260" width="296" height="500" rx="20" fill="#e9f1ff"/>`;
  for(let i=0;i<3;i++){const on=cl((T*1.5-i*.3)%3);g+=`<g transform="translate(0,${-170+i*130})"><circle cx="-90" cy="0" r="40" fill="${['#ff9a5a','#5ac8fa','#9b6bff'][i]}" ${sw(6)}/><rect x="-36" y="-26" width="150" height="20" rx="10" fill="#9aa6bd"/><rect x="-36" y="8" width="100" height="16" rx="8" fill="#c3cbdb"/></g>`}
  g+=`<rect x="-120" y="150" width="240" height="72" rx="36" fill="#2f80ff" ${sw(6)}/><text x="0" y="200" text-anchor="middle" font-family="Anton" font-size="48" fill="#fff">${label}</text>`;
  g+=`<g transform="translate(${60+Math.sin(T*4)*8},${250+Math.abs(Math.sin(T*4))*-24})"><path d="M0 0 q-10 -60 6 -64 q14 -2 16 30 l6 -6 q16 -6 18 12 l4 -4 q16 -4 16 14 l2 40 q0 50 -40 56 q-36 4 -56 -30 l-26 -46 q-6 -18 10 -18 q10 0 20 14Z" fill="#f1c4a0" ${sw(6)}/></g>`;
  return g+'</g>'}
function yesno(x,y,p){if(p<=0)return'';return sticker(x-210,y,'SÍ',120,'#3ad66b',OUT,-6,p,250)+sticker(x+210,y,'NO',120,RED,'#fff',6,cl(p-.2),250)}
function clockFace(x,y,r,h,m){let g=`<g transform="translate(${x},${y})"><circle r="${r}" fill="#fffdf2" ${sw(12)}/>`;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g+=`<path d="M${Math.sin(a)*r*.78} ${-Math.cos(a)*r*.78} L${Math.sin(a)*r*.9} ${-Math.cos(a)*r*.9}" ${sw(i%3?5:10)}/>`}
  g+=`<path d="M0 0 L${Math.sin(h)*r*.5} ${-Math.cos(h)*r*.5}" ${sw(16)}/><path d="M0 0 L${Math.sin(m)*r*.75} ${-Math.cos(m)*r*.75}" ${sw(10)}/><circle r="14" fill="${RED}" ${sw(5)}/></g>`;return g}
function calendarPages(x,y,n,col=RED){let g=`<g transform="translate(${x},${y})"><rect x="-170" y="-150" width="340" height="320" rx="20" fill="#fff" ${sw(10)}/><rect x="-170" y="-150" width="340" height="90" rx="20" fill="${col}" ${sw(10)}/><circle cx="-90" cy="-150" r="14" fill="#555" ${sw(5)}/><circle cx="90" cy="-150" r="14" fill="#555" ${sw(5)}/><text x="0" y="110" text-anchor="middle" font-family="Anton" font-size="170" fill="${OUT}">${n}</text></g>`;return g}
function arrow(a,b,p,col=RED,w=26){const [x1,y1]=a,[x2,y2]=b,mx=(x1+x2)/2+(y2-y1)*.25,my=(y1+y2)/2-(x2-x1)*.25;const pt=u=>[(1-u)*(1-u)*x1+2*(1-u)*u*mx+u*u*x2,(1-u)*(1-u)*y1+2*(1-u)*u*my+u*u*y2];const n=30,pts=[];for(let i=0;i<=n*cl(p);i++)pts.push(pt(i/n));if(pts.length<2)return'';const e=pts[pts.length-1],q=pts[pts.length-2],ang=Math.atan2(e[1]-q[1],e[0]-q[0])*180/Math.PI;const d='M'+pts.map(v=>v.join(' ')).join(' L');
  return `<path d="${d}" stroke="${OUT}" stroke-width="${w+14}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/><g transform="translate(${e[0]},${e[1]}) rotate(${ang})"><path d="M-10 -${w*1.6} L${w*2.2} 0 L-10 ${w*1.6}Z" fill="${col}" ${sw(8)}/></g>`}

/* ---------- subtítulos ---------- */
const _cv=document.createElement('canvas').getContext('2d');const _mc={};
function mw(w,fs,font='Archivo Black'){const k=w+'|'+fs+font;if(_mc[k]==null){_cv.font=`${fs}px "${font}"`;_mc[k]=_cv.measureText(w).width}return _mc[k]}
function isKey(raw){const n=norm(raw);return KEY.some(k=>n.startsWith(norm(k)))||/[0-9]/.test(raw)}
function captions(t){
  if(t<HOOK.end)return'';
  const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return'';
  // reparto en líneas
  const lines=[[]];let len=0;
  let s='';let fs=92;c.w.forEach(w=>{const L=mw(w.d,fs)+fs*.42;if(len+L>930&&lines[lines.length-1].length){lines.push([]);len=0}lines[lines.length-1].push(w);len+=L});
  if(lines.length>2)fs=80;let y=CAPY+(lines.length>2?0:20);
  lines.forEach((ln,li)=>{const y0=y+li*fs*1.12;
    const total=ln.reduce((a,w)=>a+mw(w.d,fs)+fs*.42,0)-fs*.42;let x=540-total/2;
    ln.forEach(w=>{const ww=mw(w.d,fs);const ap=back((t-c.s)/.16);const said=t>=w.s;const key=isKey(w.raw);
      if(ap>0){const cx=x+ww/2;const cur=t>=w.s&&t<w.e+.08;
        s+=`<g transform="translate(${cx},${y0}) scale(${ap*(cur?1.1:1)})" opacity="${said?1:.92}"><text text-anchor="middle" font-family="Archivo Black" font-size="${fs}" fill="${OUT}" stroke="${OUT}" stroke-width="22" stroke-linejoin="round">${w.d}</text><text text-anchor="middle" font-family="Archivo Black" font-size="${fs}" fill="${key?YEL:WHITE}">${w.d}</text></g>`}
      x+=ww+fs*.42});});
  return s;
}
let CAPY=330;
function hookText(t){
  if(t>=HOOK.end)return'';let s='';let y=HOOK.y||300;
  HOOK.lines.forEach((l,i)=>{const [tx,col,size]=l;const fs=size||118;const p=1+.025*Math.sin(t*6+i);y+=fs*1.08;
    s+=`<g transform="translate(540,${y}) scale(${p}) rotate(${i%2?1.5:-1.5})"><text text-anchor="middle" font-family="Anton" font-size="${fs}" fill="${OUT}" stroke="${OUT}" stroke-width="26" stroke-linejoin="round">${tx}</text><text text-anchor="middle" font-family="Anton" font-size="${fs}" fill="${col||WHITE}">${tx}</text></g>`});
  return s;
}
function chip(){const w=CHIP.length*21+70;return `<g transform="translate(36,${H-150})"><rect x="6" y="8" width="${w}" height="66" rx="33" fill="${OUT}"/><rect width="${w}" height="66" rx="33" fill="${YEL}" ${sw(6)}/><text x="${w/2}" y="46" text-anchor="middle" font-family="Anton" font-size="36" fill="${OUT}">${CHIP}</text></g>`}

/* ---------- cierre con Pepe ---------- */
function finale(lt,d){
  let s=sky('g_night')+rays(540,1100,'#ffe9a8',.12,18,T*.15)+stars(60,1900,3);
  s+=`<circle cx="540" cy="1150" r="520" fill="#ffd23f" opacity=".18" filter="url(#glow2)"/>`;
  s+=floor(1500,'g_floor');
  const inP=eo(lt/.5);
  s+=pepe(540+(1-inP)*700,1540,1.25,{walk:lt<.5?lt*14:null,arms:[12,lt>.9?150:20],elbows:[10,lt>.9?40:10],handR:lt>.9?`<g transform="translate(0,140)">${stampTool()}</g>`:'',smile:1,talk:lt>.4&&lt<1.6});
  s+=bubble(560,560,FINALE.bubble||'¡Sígueme para más!',(lt-.4)/.3,66,'left');
  s+=stamp(540,1660,FINALE.stamp||'VERIFICADO',(lt-1.0)/.3,RED,96,-10);
  s+=txt(540,330,'PASÓ DE VERDAD',112,YEL,'Anton',24);
  return s;
}

/* ---------- render ---------- */
function camAt(sc,lt,d){const k=sc.cam||[[0,1,540,960],[d,1.07,540,980]];
  if(lt<=k[0][0])return k[0];for(let i=0;i<k.length-1;i++){if(lt>=k[i][0]&&lt<=k[i+1][0]){const u=(lt-k[i][0])/Math.max(.001,k[i+1][0]-k[i][0]);const e=k[i+1][4]==='cut'?(u<1?0:1):ease(u);return [lt,lerp(k[i][1],k[i+1][1],e),lerp(k[i][2],k[i+1][2],e),lerp(k[i][3],k[i+1][3],e)]}}return k[k.length-1]}
function render(t,seed){
  T=t;const VEND=WORDS[WORDS.length-1].e+.25;
  let body='',tr='',shake=SHAKE(t);
  if(t>=VEND){body=finale(t-VEND,DUR-VEND)}
  else{let i=SCENES.length-1;while(i>0&&t<SCENES[i].at)i--;const sc=SCENES[i];const end=i+1<SCENES.length?SCENES[i+1].at:VEND;const lt=t-sc.at,d=end-sc.at;
    const c=camAt(sc,lt,d);UIBUF=[];UIMODE=true;const dr=sc.draw(lt,t,d);UIMODE=false;body=`<g transform="translate(${W/2},${H/2}) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('');}
  const cuts=SCENES.slice(1).map((s,i)=>[s.at,s.tr||['iris','flash','slide','iris','zoom'][i%5]]).concat((typeof LOOPFIN!=='undefined'&&LOOPFIN)?[]:[[VEND,'iris']]);
  for(const [c,kind] of cuts){const dd=t-c;
    if(kind==='iris'&&dd>-.16&&dd<.2){const r=dd<0?(-dd/.16)*1300:(dd/.2)*1300;tr=`<mask id="iris"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="540" cy="1000" r="${Math.max(0,r)}" fill="#000"/></mask><rect width="${W}" height="${H}" fill="#120c1c" mask="url(#iris)"/>`}
    if(kind==='flash'&&dd>=0&&dd<.22){tr=`<rect width="${W}" height="${H}" fill="#fff" opacity="${1-dd/.22}"/>`}
    if(kind==='slide'&&dd>=0&&dd<.25){const u=1-eo(dd/.25);body=`<g transform="translate(${u*W*.9},0)">${body}</g><rect x="${-W*.1+u*W*.9-40}" y="0" width="60" height="${H}" fill="${YEL}" ${sw(10)}/>`}
    if(kind==='zoom'&&dd>=0&&dd<.25){const u=1-eo(dd/.25);body=`<g transform="translate(540,960) scale(${1+u*.5}) translate(-540,-960)" opacity="${1-u*.6}">${body}</g>`}
  }
  const prog=t/DUR;
  document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}
  <g transform="translate(${shake[0]},${shake[1]})">${body}</g>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  ${tr}${t<VEND?hookText(t)+captions(t)+chip():''}
  <rect x="0" y="${H-12}" width="${W*prog}" height="12" fill="${YEL}"/></svg>`;
}
let SHAKES=[];function SHAKE(t){let x=0,y=0;for(const [a,d,m] of SHAKES){if(t>=a&&t<a+d){const u=1-(t-a)/d;x+=Math.sin(t*90)*m*u;y+=Math.cos(t*77)*m*u*.7}}return [x,y]}

/* ---------- portada ---------- */
function renderCover(t,lines){
  T=t;let i=SCENES.length-1;while(i>0&&t<SCENES[i].at)i--;const sc=SCENES[i];const lt=t-sc.at;const c=camAt(sc,lt,3);
  UIBUF=[];UIMODE=true;const dr=sc.draw(lt,t,3);UIMODE=false;
  let s=`<g transform="translate(${W/2},${H/2+260}) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`;
  s+=`<rect width="${W}" height="900" fill="url(#cvtop)"/>`;
  let y=170;lines.forEach(([tx,col,size],k)=>{let fs=size||150;fs=Math.min(fs,fs*930/mw(tx,fs,'Anton'));y+=fs*1.02;s+=`<g transform="translate(540,${y}) rotate(${k%2?1.5:-1.5})"><text text-anchor="middle" font-family="Anton" font-size="${fs}" fill="${OUT}" stroke="${OUT}" stroke-width="30" stroke-linejoin="round">${tx}</text><text text-anchor="middle" font-family="Anton" font-size="${fs}" fill="${col||WHITE}">${tx}</text></g>`});
  const w=CHIP.length*24+80;s+=`<g transform="translate(${540-w/2},70)"><rect x="6" y="8" width="${w}" height="76" rx="38" fill="${OUT}"/><rect width="${w}" height="76" rx="38" fill="${YEL}" ${sw(7)}/><text x="${w/2}" y="54" text-anchor="middle" font-family="Anton" font-size="42" fill="${OUT}">${CHIP}</text></g>`;
  s+=`<g transform="translate(0,0)">${pepe(900,1960,.62,{arms:[12,150],elbows:[10,30],smile:1,handR:`<g transform="translate(0,140) scale(1.2)">${magnifier(180)}</g>`})}</g>`;
  document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS.replace('</defs>','<linearGradient id="cvtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0612" stop-opacity=".85"/><stop offset=".7" stop-color="#0a0612" stop-opacity=".35"/><stop offset="1" stop-color="#0a0612" stop-opacity="0"/></linearGradient></defs>')}${s}<rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
}

/* ---------- ampliación 05-12 (escenarios con más capas) ---------- */
function mountains(y,col,snowcap=true,seed=1,h=1,op=1){let d=`M-200 ${H+200} L-200 ${y}`;let x=-200,i=0,pk=[];while(x<W+200){const w=180+rnd(i+seed)*220,hh=(220+rnd(i+seed+5)*380)*h;d+=` L${x+w/2} ${y-hh} L${x+w} ${y}`;pk.push([x+w/2,y-hh,w]);x+=w;i++}
  let s=`<path d="${d} L${W+200} ${H+200}Z" fill="${col}" opacity="${op}" ${sw(8)}/>`;
  if(snowcap)pk.forEach(([px,py,w])=>{s+=`<path d="M${px} ${py} L${px+w*.17} ${py+w*.28} L${px+w*.06} ${py+w*.22} L${px-w*.02} ${py+w*.3} L${px-w*.1} ${py+w*.2} L${px-w*.17} ${py+w*.28}Z" fill="#fff" ${sw(5)}/>`});return s}
function pine(x,y,s=1,col='#1f5a3a',snowy=false){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-14" y="-40" width="28" height="60" fill="#5a3a22" ${sw(6)}/>`;
  for(let k=0;k<3;k++){const yy=-40-k*90,w=150-k*35;g+=`<path d="M${-w} ${yy} L0 ${yy-170} L${w} ${yy}Z" fill="${col}" ${sw(7)}/>`;if(snowy)g+=`<path d="M${-w*.55} ${yy-60} L0 ${yy-170} L${w*.55} ${yy-60} Q${w*.2} ${yy-48} 0 ${yy-66} Q${-w*.2} ${yy-48} ${-w*.55} ${yy-60}Z" fill="#fff"/>`}
  return g+'</g>'}
function flames(x,y,s=1,seed=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-60" r="120" fill="#ff8a2a" opacity=".35" filter="url(#glow)"/>`;
  for(let i=0;i<5;i++){const fx=(i-2)*34,fh=120+60*Math.sin(T*9+i*2+seed),fw=40+10*Math.sin(T*7+i);g+=`<path d="M${fx-fw} 0 Q${fx-fw*.6} ${-fh*.5} ${fx+Math.sin(T*11+i)*12} ${-fh} Q${fx+fw*.6} ${-fh*.5} ${fx+fw} 0Z" fill="${i%2?'#ffb347':'#ff5a1f'}" ${sw(5)}/>`}
  g+=`<path d="M-50 0 Q-30 -70 ${Math.sin(T*13)*8} -100 Q30 -70 50 0Z" fill="#fff3b0"/>`;return g+'</g>'}
function smoke(x,y,n=6,seed=0,col='#3a3440'){let s='';for(let i=0;i<n;i++){const u=((T*.5+i/n+rnd(i+seed))%1);s+=`<circle cx="${x+Math.sin(i*2+T)*30+u*60}" cy="${y-u*500}" r="${40+u*90}" fill="${col}" opacity="${.55*(1-u)}"/>`}return s}
function bubblesUp(x0,x1,y0,y1,n=20,seed=0){let s='';for(let i=0;i<n;i++){const u=((T*.35+rnd(i+seed))%1),x=x0+rnd(i+seed+3)*(x1-x0)+Math.sin(T*3+i)*10,y=y1-(y1-y0)*u;s+=`<circle cx="${x}" cy="${y}" r="${5+rnd(i)*12}" fill="#dff6ff" fill-opacity=".25" stroke="#e8fbff" stroke-width="3" opacity="${1-u*.6}"/>`}return s}
function skis(x,y,s=1,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-200 0 H190 Q230 0 236 -26" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M-200 0 H190 Q230 0 236 -26" fill="none" stroke="#e2393b" stroke-width="16" stroke-linecap="round"/><path d="M-180 46 H200 Q240 46 246 20" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M-180 46 H200 Q240 46 246 20" fill="none" stroke="#e2393b" stroke-width="16" stroke-linecap="round"/></g>`}
function thermo(x,y,s,frac,label,col='#3aa0ff'){const h=520;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-46" y="${-h}" width="92" height="${h}" rx="46" fill="#fff" ${sw(10)}/><circle cx="0" cy="40" r="80" fill="${col}" ${sw(10)}/><rect x="-22" y="${-h*frac}" width="44" height="${h*frac+20}" fill="${col}"/>${[0,1,2,3,4].map(i=>`<path d="M46 ${-60-i*100} h40" ${sw(6)}/>`).join('')}${label?txt(150,-h*frac+20,label,90,YEL,'Anton',16,'start'):''}</g>`}
function heartMon(x,y,s,mode,lab=''){ // mode 0 plano, 1 latido
  let d='M-300 0';for(let i=0;i<=60;i++){const xx=-300+i*10,ph=((i/60)*3-T*1.2)%1,pk=mode?(Math.abs(ph-.5)<.03?-150:(Math.abs(ph-.53)<.02?80:0)):0;d+=` L${xx} ${pk}`}
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-340" y="-230" width="680" height="430" rx="34" fill="#1d2430" ${sw(12)}/><rect x="-310" y="-200" width="620" height="330" rx="16" fill="#08140e"/><path d="${d}" fill="none" stroke="${mode?'#4cff8a':'#ff5a5a'}" stroke-width="10" stroke-linejoin="round"/>${mode?`<path d="M180 -150 c-20 -30 -60 -10 -40 20 l40 40 l40 -40 c20 -30 -20 -50 -40 -20Z" fill="#ff4d6a" transform="scale(${1+.15*Math.max(0,Math.sin(T*8))})" transform-origin="180 -130"/>`:''}<text x="0" y="175" text-anchor="middle" font-family="Anton" font-size="44" fill="#9fb3c8">${lab}</text></g>`}
function bomber(x,y,s,rot=0,fire=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  g+=`<path d="M-420 -10 L-60 -40 L40 -330 L130 -330 L120 -40 L380 -30 L420 0 L380 30 L120 40 L130 330 L40 330 L-60 40 L-420 10Z" fill="#3e4636" ${sw(9)}/>`;
  g+=`<path d="M-430 -150 L-380 -150 L-360 -10 L-360 10 L-380 150 L-430 150Z" fill="#3e4636" ${sw(8)}/><ellipse cx="380" cy="0" rx="50" ry="36" fill="#bfe6ff" ${sw(7)}/>`;
  [[-170],[-90],[90],[170]].forEach(([oy],i)=>{const ex=20+(i%3?20:0);g+=`<rect x="${ex}" y="${oy-28}" width="140" height="56" rx="20" fill="#2c3228" ${sw(7)}/><ellipse cx="${ex+150}" cy="${oy}" rx="10" ry="${70*Math.abs(Math.sin(T*40+i))+8}" fill="#cfd6dd" opacity=".7"/>`});
  g+=`<circle cx="60" cy="0" r="34" fill="#e2393b" ${sw(6)}/><circle cx="60" cy="0" r="18" fill="#fff"/><circle cx="60" cy="0" r="8" fill="#2a4fa0"/><ellipse cx="-440" cy="0" rx="34" ry="30" fill="#bfe6ff" ${sw(7)}/>`;
  if(fire>0)g+=`<g transform="rotate(${-rot})">${flames(90,-120,fire,1)}${flames(90,140,fire*.8,3)}</g>`;
  return g+'</g>'}
function fighter(x,y,s,rot=0,shoot=false){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-260 -10 L-40 -24 L10 -220 L70 -220 L60 -24 L230 -16 L260 0 L230 16 L60 24 L70 220 L10 220 L-40 24 L-260 10Z" fill="#6a7078" ${sw(8)}/><path d="M-270 -90 L-240 -90 L-220 0 L-240 90 L-270 90Z" fill="#6a7078" ${sw(7)}/><ellipse cx="150" cy="0" rx="46" ry="26" fill="#bfe6ff" ${sw(6)}/>`;
  if(shoot)for(let i=0;i<5;i++){const u=((T*4+i/5)%1);g+=`<path d="M${280+u*700} ${-8+i%2*16} l70 0" stroke="#fff36b" stroke-width="10" stroke-linecap="round" opacity="${1-u*.5}"/>`}
  return g+'</g>'}
function lifeboat(x,y,s,rot=0,crew=6,iced=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  const hd=(i)=>{const hx=-190+i*76;return `<g transform="translate(${hx},-70) scale(.32)"><g transform="translate(0,560)">${head({skin:['#f0c4a0','#e9b48c','#f3cfb0'][i%3],hat:i%2?'beanie':'hood',hatc:['#8a2a2a','#2a4a6a','#5a5a3a'][i%3],hatc2:'#e8e1d0',beard:i%2?'#5a3a22':'#3a2a1a',sad:1,shock:.2,x:i*90,noBlink:false})}</g></g>`};
  g+=`<path d="M-200 -90 L180 -150 L160 -1100" stroke="${OUT}" stroke-width="12" fill="none" opacity="0"/>`;
  g+=`<path d="M60 -80 L60 -460" ${sw(14)}/><path d="M70 -450 Q240 -300 70 -110Z" fill="#e8dcc0" ${sw(8)}/><path d="M50 -420 Q-80 -300 50 -140Z" fill="#d8ccb0" ${sw(8)}/>`;
  for(let i=0;i<crew;i++)g+=hd(i);
  g+=`<path d="M-330 -80 L320 -80 Q300 40 200 70 L-220 70 Q-320 40 -330 -80Z" fill="#8a5a34" ${sw(10)}/><path d="M-320 -40 H310 M-300 10 H290" stroke="#5a3a22" stroke-width="7"/>`;
  if(iced>0)g+=`<path d="M-330 -80 L320 -80 Q300 -30 280 -60 Q240 -20 200 -60 Q150 -10 100 -60 Q40 -20 -20 -60 Q-80 -10 -140 -60 Q-200 -20 -260 -60 Q-300 -20 -330 -80Z" fill="#e8fbff" opacity="${iced}" ${sw(5)}/>`+[...Array(7)].map((_,i)=>`<path d="M${-280+i*90} -50 l12 ${40+rnd(i)*40} l12 ${-40-rnd(i)*40}Z" fill="#dff6ff" opacity="${iced}" ${sw(4)}/>`).join('');
  return g+'</g>'}
function bigWave(x,y,s,ph=0){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-700 400 Q-500 ${-200+Math.sin(T*1.5+ph)*40} -100 -360 Q200 -500 330 -300 Q260 -330 210 -270 Q300 -260 330 -200 Q100 -120 120 400Z" fill="#2f6fb0" ${sw(10)}/><path d="M-100 -360 Q200 -500 330 -300 Q260 -330 210 -270 Q300 -260 330 -200" fill="none" stroke="#e8fbff" stroke-width="26" stroke-linecap="round"/></g>`}
function steamer(x,y,s,col='#3a4a5a'){return `<g transform="translate(${x},${y}) scale(${s})">${smoke(40,-330,6,7,'#4a4450')}<path d="M-420 -60 L400 -60 L340 80 L-360 80Z" fill="${col}" ${sw(10)}/><rect x="-200" y="-170" width="300" height="110" fill="#e8e1d0" ${sw(8)}/><rect x="10" y="-330" width="70" height="170" fill="#c0392b" ${sw(8)}/><rect x="10" y="-300" width="70" height="26" fill="${OUT}"/><path d="M-300 -60 L-300 -330 M260 -60 L260 -280" ${sw(9)}/>${[0,1,2].map(i=>`<circle cx="${-150+i*90}" cy="-115" r="18" fill="#9fd4ff" ${sw(5)}/>`).join('')}<text x="-10" y="40" text-anchor="middle" font-family="Anton" font-size="56" fill="#fff">YELCHO</text></g>`}
function safeBox(x,y,s,open=0){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-220" y="-260" width="440" height="480" rx="24" fill="#5a6470" ${sw(12)}/><rect x="-190" y="-230" width="380" height="420" rx="14" fill="#2a2f38"/>${open>0?`<rect x="-180" y="-220" width="360" height="400" fill="#141820"/>${[0,1,2].map(i=>`<rect x="${-140+i*100}" y="-60" width="80" height="230" fill="${['#c0392b','#2a6ab0','#2a8a4a'][i]}" ${sw(6)}/><text x="${-100+i*100}" y="80" text-anchor="middle" font-family="Anton" font-size="40" fill="#fff" transform="rotate(-90 ${-100+i*100} 70)">CÓDIGOS</text>`).join('')}`:''}<g transform="translate(${-190+0},0) scale(${1-open*.85},1) translate(190,0)"><rect x="-190" y="-230" width="380" height="420" rx="14" fill="#6e7a88" ${sw(10)}/><circle cx="0" cy="-20" r="90" fill="#b9c3cf" ${sw(9)}/><g transform="rotate(${T*60})"><path d="M0 -70 V70 M-70 0 H70" ${sw(8)}/></g><circle cx="0" cy="-20" r="26" fill="#3a3f48" ${sw(6)}/><rect x="110" y="-30" width="40" height="110" rx="12" fill="#c9a23a" ${sw(6)}/></g></g>`}
function flashBeam(x,y,ang,len=900,op=.55){return `<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0 -20 L${len} -260 L${len} 260 L0 20Z" fill="#fff6c8" opacity="${op}"/></g>`}

/* ---------- ampliación 06-12 (dilema A/B, armas y objetos de época) ---------- */
function choice(x,y,a,b,p,sz=86){if(p<=0)return'';const wa=Math.max(300,mw(a,sz,'Anton')+80),wb=Math.max(300,mw(b,sz,'Anton')+80);
  return sticker(x,y,a,sz,'#3aa0ff','#fff',-5,p,wa)+sticker(x,y+150,'¿O…?',56,OUT,YEL,0,cl(p-.12),190)+sticker(x,y+300,b,sz,RED,'#fff',4,cl(p-.25),wb)}
function sword(len=420,glint=0){return `<g><rect x="-11" y="0" width="22" height="70" rx="6" fill="#5a3a22" ${sw(6)}/><circle cx="0" cy="-6" r="16" fill="#c9a23a" ${sw(5)}/><path d="M-70 70 L70 70 L60 92 L-60 92Z" fill="#c9a23a" ${sw(6)}/><path d="M-60 80 L-86 62 M60 80 L86 62" ${sw(8)}/><path d="M-20 92 L20 92 L14 ${92+len} L0 ${120+len} L-14 ${92+len}Z" fill="#e6edf5" ${sw(7)}/><path d="M0 100 V${100+len}" stroke="#a9b6c6" stroke-width="6"/>${glint?`<path d="M0 ${200+((T*300)%len)} l-18 -10 l18 -40 l18 40Z" fill="#fff" opacity=".9"/>`:''}</g>`}
function longbow(pull=0){const px=-40-pull*120;return `<g><path d="M0 -330 Q150 0 0 330" fill="none" stroke="${OUT}" stroke-width="26" stroke-linecap="round"/><path d="M0 -330 Q150 0 0 330" fill="none" stroke="#8a5a34" stroke-width="14" stroke-linecap="round"/><path d="M0 -330 L${px} 0 L0 330" fill="none" stroke="#efe6d0" stroke-width="4"/>${pull>0?`<path d="M${px} 0 H${px+300}" ${sw(7)}/><path d="M${px+300} 0 l-30 -14 v28Z" fill="#c0c8d0" ${sw(4)}/><path d="M${px} 0 l20 -16 h30 l-20 16 l20 16 h-30Z" fill="${RED}" ${sw(3)}/>`:''}</g>`}
function bagpipes(){return `<g><ellipse cx="0" cy="0" rx="90" ry="70" fill="#3a6a3a" ${sw(7)}/><path d="M-80 -20 l-20 10 M-60 -50 L-40 -50" ${sw(5)}/>${[0,1,2].map(i=>`<rect x="${-40+i*40}" y="${-260+i*30}" width="16" height="${220-i*30}" fill="#2a1d18" ${sw(4)} transform="rotate(${-20+i*12} ${-32+i*40} 0)"/>`).join('')}<path d="M40 40 L60 200" stroke="#2a1d18" stroke-width="18" stroke-linecap="round"/><path d="M-90 -10 q-40 -10 -50 30" fill="none" stroke="#c0392b" stroke-width="10"/></g>`}
function notes(x,y,n=5,seed=0){let s='';for(let i=0;i<n;i++){const u=((T*.6+i/n+rnd(i+seed))%1);s+=`<g transform="translate(${x+Math.sin(T*2+i)*60+i*40-80},${y-u*500}) scale(${1-u*.3})" opacity="${1-u}"><path d="M0 0 V-60 L40 -70 V-12" ${sw(6)} fill="none"/><ellipse cx="-8" cy="2" rx="14" ry="10" fill="${OUT}"/><ellipse cx="32" cy="-10" rx="14" ry="10" fill="${OUT}"/></g>`}return s}
function barbed(y,col='#6a6a72'){let s=`<path d="M-200 ${y} H1300 M-200 ${y+60} H1300 M-200 ${y+120} H1300" stroke="${col}" stroke-width="6"/>`;for(let i=0;i<30;i++){for(let r=0;r<3;r++)s+=`<path d="M${-180+i*50+r*20} ${y+r*60-12} l16 24 M${-164+i*50+r*20} ${y+r*60-12} l-16 24" stroke="${col}" stroke-width="5"/>`}for(let i=0;i<6;i++)s+=`<rect x="${-100+i*240}" y="${y-60}" width="26" height="260" fill="#5a4a3a" ${sw(5)}/>`;return s}
function searchlight(x,y,ang,len=1400,op=.4){return `<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0 -14 L${len} -200 L${len} 200 L0 14Z" fill="#fff6c8" opacity="${op}"/></g><circle cx="${x}" cy="${y}" r="34" fill="#fff6c8" ${sw(6)}/>`}
function counterBox(x,y,v,label,p=1,col=YEL){if(p<=0)return'';return `<g transform="translate(${x},${y}) scale(${back(p)})">${txt(0,0,v,200,col,'Anton',26)}${label?txt(0,90,label,64,'#fff','Anton',14):''}</g>`}
