// cabecera común de la tanda t0301
const A=i=>WORDS[i].s;
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
const ME={skin:'#f1c4a0',hair:'#a05a2a',coat:'#e8443a'};
// nube de pensamiento
function thought(x,y,rx,ry,inner='',p=1,fx=null,fy=null){if(p<=0)return'';const k=back(p);let s=`<g transform="translate(${x},${y}) scale(${k})">`;
  let d='';const n=10;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;d+=`<circle cx="${Math.cos(a)*rx*.86}" cy="${Math.sin(a)*ry*.82}" r="${ry*.42}"/>`}
  s+=`<g fill="#fff" ${sw(10)}>${d}</g><g fill="#fff">${d.replace(/r="[\d.]+"/g,m=>'r="'+(parseFloat(m.slice(3))-6)+'"')}</g><ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#fff"/>`+inner+`</g>`;
  if(fx!==null){s+=`<circle cx="${fx}" cy="${fy}" r="20" fill="#fff" ${sw(6)}/><circle cx="${(fx+x)/2}" cy="${(fy+y+ry)/2}" r="32" fill="#fff" ${sw(6)}/>`}
  return s}
