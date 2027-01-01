// cara de frente con orejas que se mueven (wig 0..1), esfuerzo (strain), boca: 'smile'|'o'|'flat'|'yawn' (yawn 0..1), ojos cerrados (shut 0..1), oreja que gira hacia un lado (turn -1..1)
function efc(x,y,s,o={}){const sk=o.skin||'#f1c4a0',hair=o.hair||'#a05a2a';const w=(o.wig||0)*Math.sin(T*16),tw=(o.twitch||0);
  const yw=o.yawn||0,shut=Math.max(o.shut||0,yw*.9);
  let g=`<g transform="translate(${x},${y}) scale(${s}) rotate(${(o.tilt||0)+Math.sin(T*2+x)*1.5-yw*6})">`;
  g+=`<path d="M-160 300 Q-160 170 -80 160 L80 160 Q160 170 160 300Z" fill="${o.coat||'#e8443a'}" ${sw(9)}/><rect x="-40" y="120" width="80" height="60" fill="${sk}" ${sw(7)}/>`;
  [-1,1].forEach(k=>{const lift=-Math.abs(w)*18-(k===-1?tw:0)*14,rot=k*(w*10+(o.turn||0)*k*14+(k===-1?tw*-12:0));
    g+=`<g transform="translate(${k*168},${-10+lift}) rotate(${rot})"><ellipse cx="${k*22}" cy="0" rx="46" ry="74" fill="${sk}" ${sw(9)}/><path d="M${k*12} -36 Q${k*42} -10 ${k*14} 34" fill="none" stroke="#c98a6a" stroke-width="9" stroke-linecap="round"/></g>`;
    if(o.muscle)g+=`<g opacity="${o.muscle}"><path d="M${k*150} -90 Q${k*200} -150 ${k*250} -110 L${k*205} -50Z" fill="#ff6b6b" ${sw(6)}/><path d="M${k*195} 40 Q${k*260} 50 ${k*262} 10 L${k*205} 0Z" fill="#ff6b6b" ${sw(6)}/></g>`});
  g+=`<ellipse cx="0" cy="0" rx="172" ry="202" fill="${sk}" ${sw(10)}/>`;
  g+=o.fem?`<path d="M-176 40 Q-196 -220 0 -214 Q196 -220 176 40 Q160 -120 60 -150 Q-40 -110 -176 40Z" fill="${hair}" ${sw(8)}/>`:`<path d="M-172 -30 Q-192 -212 0 -212 Q192 -212 172 -30 Q140 -132 40 -152 Q-60 -122 -172 -30Z" fill="${hair}" ${sw(8)}/>`;
  if(o.grey)g+=`<path d="M-140 60 Q-160 -20 -150 -40 M140 60 Q160 -20 150 -40" fill="none" stroke="#ddd" stroke-width="14"/>`;
  const by=-88-(o.strain||0)*18-Math.abs(w)*14;
  if(shut>.5){g+=`<path d="M-92 -38 Q-62 ${-30+shut*14} -32 -38 M32 -38 Q62 ${-30+shut*14} 92 -38" fill="none" ${sw(9)}/>`}
  else{const r=o.shock?30:24;g+=`<circle cx="-62" cy="-40" r="${r}" fill="#fff" ${sw(6)}/><circle cx="62" cy="-40" r="${r}" fill="#fff" ${sw(6)}/><circle cx="${-60+(o.look||0)*10}" cy="-36" r="11" fill="${OUT}"/><circle cx="${64+(o.look||0)*10}" cy="-36" r="11" fill="${OUT}"/>`}
  g+=`<path d="M-95 ${by} Q-62 ${by-16} -30 ${by+2} M30 ${by+2} Q62 ${by-16} 95 ${by}" fill="none" ${sw(8)}/>`;
  g+=`<path d="M-8 -14 Q-26 36 -20 50 Q0 60 22 50" fill="${sk}" ${sw(7)}/>`;
  const m=o.m||'smile';
  if(yw>0.05){const h=20+yw*130;g+=`<ellipse cx="0" cy="${96+h*.35}" rx="${50+yw*22}" ry="${h/2}" fill="#5a1222" ${sw(8)}/><ellipse cx="0" cy="${96+h*.6}" rx="${30+yw*12}" ry="${h/6}" fill="#e06a7a"/>`}
  else if(m==='o')g+=`<ellipse cx="0" cy="110" rx="30" ry="36" fill="#5a1222" ${sw(7)}/>`;
  else if(m==='flat')g+=`<path d="M-50 110 Q0 ${100+(o.strain||0)*-10} 50 110" fill="none" ${sw(9)}/>`;
  else g+=`<path d="M-70 96 Q0 160 70 96 Q0 120 -70 96Z" fill="#5a1222" ${sw(8)}/>`;
  g+=`<circle cx="-110" cy="50" r="22" fill="#ff8a8a" opacity=".35"/><circle cx="110" cy="50" r="22" fill="#ff8a8a" opacity=".35"/>`;
  if(o.strain>.5)g+=`<path d="M190 -140 q14 26 0 40 q-14 -14 0 -40Z" fill="#7fd0ff" ${sw(5)}/>`;
  return g+'</g>'}
function sound(x,y,dir,p=1){let s='';for(let i=0;i<3;i++){const u=((T*1.6+i/3)%1);const r=40+u*170;s+=`<path d="M${x+dir*r*Math.cos(.7)} ${y-r*Math.sin(.7)} A${r} ${r} 0 0 ${dir>0?1:0} ${x+dir*r*Math.cos(.7)} ${y+r*Math.sin(.7)}" fill="none" stroke="#ffd23f" stroke-width="16" stroke-linecap="round" opacity="${(1-u)*p}"/>`}return s}
