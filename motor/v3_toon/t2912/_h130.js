const FL=1700, WX=230;
function room(wall=true){let s=`<rect x="-900" y="-900" width="2900" height="3800" fill="#f3e2c4"/>`;for(let i=0;i<10;i++)s+=`<rect x="${-200+i*180}" y="-900" width="80" height="2600" fill="#ecd6b2"/>`;
  s+=`<rect x="-900" y="${FL}" width="2900" height="900" fill="#b9824e"/><path d="M-900 ${FL} H2000" ${sw(12)}/>`;
  if(wall){s+=`<rect x="-900" y="-900" width="${WX+900}" height="${FL+900}" fill="#c9563c" ${sw(12)}/>`;for(let r=0;r<40;r++){const y=FL-60*r;s+=`<path d="M-900 ${y} H${WX}" stroke="#8e3424" stroke-width="7"/>`;for(let c=0;c<8;c++){const x=WX-((r%2)*60)-c*120;if(x<WX&&x>-900)s+=`<path d="M${x} ${y} V${y-60}" stroke="#8e3424" stroke-width="7"/>`}}}
  return s}
function bill(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-22" width="160" height="40" rx="6" fill="#7fc47a" ${sw(6)}/><circle cx="0" cy="-2" r="13" fill="#4a9a4a" ${sw(4)}/>${txt(-52,10,'50',26,'#2a6a2a','Anton',0)}</g>`}
// persona de perfil mirando a la derecha. hx = x de la cadera, b = flexión del tronco (grados), tip = caída (grados) alrededor de la punta del pie
function side(hx,b,tip,o={}){const hipY=FL-390,bb=b*Math.PI/180;const dx=Math.sin(bb),dy=-Math.cos(bb);
  const heel=o.heel!=null?o.heel:WX+8,toe=heel+150;const sx=hx+dx*330,sy=hipY+dy*330;const hdx=hx+dx*440,hdy=hipY+dy*440;
  const ax=sx+dx*10+(o.reach||0)*Math.sin(T*9)*0,ay=sy;const armA=o.armA!=null?o.armA:0;const aa=armA*Math.PI/180;const ex=ax+Math.sin(aa)*320,ey=ay+Math.cos(aa)*320;
  const coat=o.coat||'#2a8a4a',pants=o.pants||'#2c3550',skin=o.skin||'#f1c4a0';
  const L=(x1,y1,x2,y2,c,w)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${OUT}" stroke-width="${w+16}" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  let g=`<g transform="rotate(${tip} ${toe} ${FL})">`;
  g+=`<ellipse cx="${(heel+toe)/2}" cy="${FL+6}" rx="120" ry="16" fill="#000" opacity=".2"/>`;
  g+=`<path d="M${heel} ${FL} L${heel} ${FL-50} L${heel+60} ${FL-50} Q${toe+10} ${FL-40} ${toe} ${FL}Z" fill="#2a1d18" ${sw(7)}/>`;
  const kx=(heel+40+hx)/2+(o.knee||0),ky=(FL-50+hipY)/2;
  g+=L(heel+40,FL-50,kx,ky,pants,70)+L(kx,ky,hx,hipY,pants,74);
  g+=L(hx,hipY,sx,sy,coat,120);
  g+=L(ax,ay,ex,ey,coat,46)+`<circle cx="${ex}" cy="${ey}" r="30" fill="${skin}" ${sw(7)}/>`;
  g+=`<g transform="translate(${hdx},${hdy}) rotate(${b*.7})"><circle r="78" fill="${skin}" ${sw(9)}/><path d="M-78 -10 Q-80 -86 0 -86 Q60 -86 76 -40 Q20 -60 -20 -30 Q-40 -10 -78 -10Z" fill="${o.hair||'#5a3a1a'}" ${sw(7)}/><circle cx="40" cy="-8" r="${o.shock?13:9}" fill="${OUT}"/>${o.shock?`<ellipse cx="50" cy="38" rx="14" ry="18" fill="${OUT}"/>`:`<path d="M30 36 Q48 46 62 32" fill="none" ${sw(6)}/>`}</g>`;
  g+='</g>';return g}
// centro de masas aproximado
function comX(hx,b){return hx+Math.sin(b*Math.PI/180)*190}
function cog(x,y,ok,p){if(p<=0)return'';const col=ok?'#3ad66b':RED;return `<g transform="translate(${x},${y}) scale(${back(p)})"><circle r="40" fill="${col}" ${sw(8)}/><path d="M0 -40 V40 M-40 0 H40" stroke="${OUT}" stroke-width="6"/></g><path d="M${x} ${y+40} V${FL-10}" stroke="${col}" stroke-width="8" stroke-dasharray="18 14"/>`}
function base(heel,p){if(p<=0)return'';return `<rect x="${heel}" y="${FL+8}" width="150" height="26" rx="10" fill="#3ad66b" ${sw(6)} opacity="${cl(p)}"/>`}
