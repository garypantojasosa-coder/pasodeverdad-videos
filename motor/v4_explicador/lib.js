/* Motor v4 «explicador» – curiosidades cotidianas (PASÓ DE VERDAD)
   Motion graphics minimalista blanco y negro: fondo liso, líneas finas que se dibujan, etiqueta «01 · EL DETALLE»,
   frase grande con una palabra resaltada, subtítulos palabra a palabra, un único acento amarillo.
   Cada video define: SCENES=[{at, label, big:[líneas], hi:'PALABRA', dark, draw(p,lt), z:[z0,z1], cx, cy}],
   HOOK={end}, CHIP, SHAKES (para mix.py). */
const W=1080,H=1920,ACC='#ffd23f',INK='#0e0e0e',PAPER='#f3f2ee';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const eo=x=>{x=cl(x);return 1-Math.pow(1-x,3)};
const ease=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const lerp=(a,b,u)=>a+(b-a)*u;
let T=0,FG=INK,BG=PAPER;
let SHAKES=[];
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9ñ ]/g,'')}
function TW(word,nth=0){const w=norm(word);let k=0;for(const x of WORDS){if(norm(x.raw).startsWith(w)){if(k===nth)return x.s;k++}}console.log('NO WORD',word);return 0}
function TE(word,nth=0){const w=norm(word);let k=0;for(const x of WORDS){if(norm(x.raw).startsWith(w)){if(k===nth)return x.e;k++}}return 0}

/* ---------- dibujo ---------- */
// trazo que se dibuja (p 0..1)
function D(d,p,w=7,col,extra=''){if(p<=0)return'';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-cl(p)}" fill="none" stroke="${col||FG}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function C(x,y,r,p,w=7,col){return D(`M${x} ${y-r} A${r} ${r} 0 1 1 ${x-.01} ${y-r}`,p,w,col)}
function R(x,y,w,h,rx,p,sw=7,col){return D(`M${x+rx} ${y} H${x+w-rx} Q${x+w} ${y} ${x+w} ${y+rx} V${y+h-rx} Q${x+w} ${y+h} ${x+w-rx} ${y+h} H${x+rx} Q${x} ${y+h} ${x} ${y+h-rx} V${y+rx} Q${x} ${y} ${x+rx} ${y}Z`,p,sw,col)}
function fillin(svg,p){return p<=0?'':`<g opacity="${cl(p)}">${svg}</g>`}
function tx(x,y,s,size,p=1,col,weight=900,anchor='middle',font='Inter Display',extra=''){if(p<=0)return'';return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${col||FG}" opacity="${cl(p)}" ${extra}>${s}</text>`}
function mono(x,y,s,size,p=1,col,anchor='middle'){return tx(x,y,s,size,p,col,700,anchor,'DejaVu Sans Mono',`letter-spacing="${size*.18}"`)}
function arrow(x1,y1,x2,y2,p,w=7,col){const a=Math.atan2(y2-y1,x2-x1),L=34;const xe=lerp(x1,x2,eo(p)),ye=lerp(y1,y2,eo(p));
  let s=D(`M${x1} ${y1} L${x2} ${y2}`,p,w,col);
  if(p>.9)s+=`<path d="M${xe-L*Math.cos(a-.45)} ${ye-L*Math.sin(a-.45)} L${xe} ${ye} L${xe-L*Math.cos(a+.45)} ${ye-L*Math.sin(a+.45)}" fill="none" stroke="${col||FG}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;return s}
function ring(x,y,r,lt,col=ACC){const k=1+.08*Math.sin(lt*7);return `<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="${col}" stroke-width="10"/><circle cx="${x}" cy="${y}" r="${r*k+26}" fill="none" stroke="${col}" stroke-width="4" opacity="${.5+.4*Math.sin(lt*7)}"/>`}
function rain(lt,n=40,col,op=.5){let s='';for(let i=0;i<n;i++){const x=(i*137.5)%W,sp=900+(i%7)*90,y=((lt*sp+i*211)%(H+200))-100;s+=`<path d="M${x} ${y} l-14 46" stroke="${col||FG}" stroke-width="4" stroke-linecap="round" opacity="${op}"/>`}return s}
function check(x,y,s,p,col=ACC){return D(`M${x-40*s} ${y} L${x-10*s} ${y+30*s} L${x+46*s} ${y-36*s}`,p,14,col)}
function cross(x,y,s,p,col='#ff4a3d'){return D(`M${x-36*s} ${y-36*s} L${x+36*s} ${y+36*s}`,p,14,col)+D(`M${x+36*s} ${y-36*s} L${x-36*s} ${y+36*s}`,cl(p*2-1),14,col)}
function counter(x,y,v,size,col){return tx(x,y,v,size,1,col)}
function btn(x,y,s,p,fill){if(p<=0)return'';const k=back(p);return `<g transform="translate(${x},${y}) scale(${k})"><rect x="-150" y="-80" width="300" height="140" rx="70" fill="${fill?ACC:'none'}" stroke="${fill?ACC:FG}" stroke-width="8"/>${tx(0,24,s,72,1,fill?INK:FG)}</g>`}
function share(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s})">${D('M-160 20 L170 -140 L60 170 L10 60 Z',p,9)}${D('M10 60 L170 -140',cl(p*1.5-.5),9)}</g>`}
function doc(x,y,s,p,lines=6){let g=`<g transform="translate(${x},${y}) scale(${s})">`+R(-210,-280,420,560,24,p,8)+D('M110 -280 L210 -180',p,8);
  for(let i=0;i<lines;i++)g+=D(`M-150 ${-170+i*70} H${i%3==2?60:150}`,cl(p*2-.6-i*.12),7);return g+'</g>'}

/* ---------- capas fijas ---------- */
function chip(){const t=CHIP;const w=t.length*19+60;return `<g transform="translate(40,${H-120})"><rect width="${w}" height="56" rx="28" fill="none" stroke="${FG}" stroke-width="3" opacity=".8"/>${mono(w/2,37,t,24,.85,FG)}</g>`}
function progress(t){return `<rect x="0" y="0" width="${W*cl(t/DUR)}" height="10" fill="${ACC}"/>`}
const _cv=document.createElement('canvas').getContext('2d');const _mc={};
function mw(w,fs,weight=900,font='Inter Display'){const k=w+'|'+fs+weight;if(_mc[k]==null){_cv.font=`${weight} ${fs}px "${font}"`;_mc[k]=_cv.measureText(w).width}return _mc[k]}
// frase grande: líneas, con la palabra hi subrayada en amarillo
function bigText(lines,hi,lt,y0=330,maxfs=118){let s='';let y=y0;
  lines.forEach((l,i)=>{let fs=maxfs;fs=Math.min(fs,fs*960/mw(l,fs));y+=fs*1.06;const p=eo((lt-.08*i)/.35);
    const dx=(1-p)*50;let x=540-mw(l,fs)/2+dx;
    const ws=l.split(' ');ws.forEach(w=>{const ww=mw(w,fs);const isH=hi&&norm(w).replace(/ /g,'')===norm(hi).replace(/ /g,'');
      if(isH){const q=eo((lt-.35)/.4);s+=`<rect x="${x-8}" y="${y-fs*.30}" width="${(ww+16)*q}" height="${fs*.34}" fill="${ACC}" opacity="${p}"/>`}
      s+=tx(x,y,w,fs,p,FG,900,'start');x+=ww+mw(' ',fs)});
  });return s}
function label(s,lt){if(!s)return'';const p=eo(lt/.35);return mono(540,250,s,34,p)+`<rect x="${540-130*p}" y="272" width="${260*p}" height="3" fill="${FG}" opacity=".6"/>`}
function subs(t){
  const c=CHUNKS.find(c=>t>=c.s&&t<c.e);if(!c)return'';
  const fs=62,y=1640;let tot=0;const ws=c.w.map(w=>{const m=mw(w.d,fs,800,'Inter');tot+=m;return m});tot+=(ws.length-1)*mw(' ',fs,800,'Inter');
  let x=540-tot/2,s='';
  c.w.forEach((w,i)=>{const said=t>=w.s,cur=t>=w.s&&t<w.e+.05;
    if(cur)s+=`<rect x="${x-6}" y="${y+12}" width="${ws[i]+12}" height="8" fill="${ACC}"/>`;
    s+=tx(x,y,w.d,fs,said?1:.45,FG,800,'start','Inter');x+=ws[i]+mw(' ',fs,800,'Inter')});
  return s}

/* ---------- render ---------- */
function sceneAt(t){let i=0;for(let k=0;k<SCENES.length;k++)if(t>=SCENES[k].at)i=k;return i}
function frame(t,i,cover){
  const S=SCENES[i];const lt=t-S.at;BG=S.dark?INK:PAPER;FG=S.dark?PAPER:INK;
  const nxt=SCENES[i+1]?SCENES[i+1].at:DUR;const u=cl(lt/Math.max(1,nxt-S.at));
  const z=S.z?lerp(S.z[0],S.z[1],ease(u)):lerp(1,1.05,u);const cx=S.cx||540,cy=S.cy||1050;
  let sh=0;for(const [a,d,amp] of SHAKES){if(t>=a&&t<a+d){sh=Math.sin((t-a)*70)*amp*(1-(t-a)/d)}}
  let s=`<rect width="${W}" height="${H}" fill="${BG}"/>`;
  // rejilla muy suave
  let g='';for(let k=1;k<12;k++)g+=`<path d="M${k*90} 0 V${H}" stroke="${FG}" stroke-width="1" opacity=".045"/>`;for(let k=1;k<22;k++)g+=`<path d="M0 ${k*90} H${W}" stroke="${FG}" stroke-width="1" opacity=".045"/>`;s+=g;
  s+=`<defs><clipPath id="stage"><rect x="0" y="${S.clipTop||520}" width="${W}" height="${(S.clipBot||1560)-(S.clipTop||520)}"/></clipPath></defs><g clip-path="url(#stage)"><g transform="translate(${sh},0) translate(${cx},${cy}) scale(${z}) translate(${-cx},${-cy})">${S.draw?S.draw(cover?1:eo(lt/.9),lt):''}</g></g>`;
  s+=label(S.label,cover?1:lt);
  s+=bigText(S.big||[],S.hi,cover?2:(i===0?lt+1.2:lt),S.y0||330,S.fs||118);
  return s}
function render(t,seed){T=t;const i=sceneAt(t);let s=frame(t,i);
  // transición: barrido de un bloque de color durante 0,22 s en cada corte
  const S=SCENES[i];const lt=t-S.at;
  if(i>0&&lt<.22){const p=lt/.22;s+=`<rect x="${-W+2*W*ease(p)}" y="0" width="${W}" height="${H}" fill="${S.dark?INK:PAPER}" opacity="${1-p}"/>`}
  if(t>=HOOK.end)s+=subs(t);
  s+=chip()+progress(t);
  document.getElementById('root').innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`}
function renderCover(i,big,hi,dy=0){T=2;const o=SCENES[i];const S=Object.assign({},o,{big,hi,label:'PASÓ DE VERDAD · CURIOSIDADES',y0:300,fs:150,clipTop:800,clipBot:1790,draw:(p,lt)=>`<g transform="translate(0,${dy})">${o.draw(p,lt)}</g>`});
  const save=SCENES[i];SCENES[i]=S;let s=frame(S.at+3,i,true);SCENES[i]=save;
  document.getElementById('root').innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`}
