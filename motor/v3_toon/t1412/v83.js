// PV83 · Victor Lustig vendió la torre Eiffel (1925) como chatarra a André Poisson; Poisson no lo denunció por vergüenza; Lustig volvió para intentarlo otra vez
// Fuentes: Smithsonian Magazine (The Smoothest Con Man That Ever Lived), Tour Eiffel oficial (Who sold the Eiffel Tower?)
const CHIP='PASÓ DE VERDAD · ENGAÑOS';
const KEY=['vendió','Éifel','Eiffel','suya','Lústig','Lustig','funcionario','falso','hotel','chatarreros','secreto','desmontar','toneladas','hierro','Puasón','Poisson','fortuna','desaparece','dinero','denuncia','vergüenza','Mándaselo','todo','volvió','otra','vez'];
const HOOK={end:TW('Mil')-.05,y:120,lines:[['VENDIÓ LA',WHITE,110],['TORRE EIFFEL…',WHITE,120],['¡Y NO ERA SUYA!',YEL,128]]};
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('desaparece'),.3,6],[TW('vender'),.35,8]];
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
// sin cierre de Pepe: el final sigue en la última escena para que el video se repita en bucle
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}

const LUSTIG=o=>person(Object.assign({skin:'#f0caa6',hair:'#2a1d14',hs:'short',coat:'#2a2a36',cs:'suit',shirt:'#f4f4f4',tie:'#b8312f',pants:'#22222c',shoes:'#111',hat:'fedora',hatc:'#1e1e26',must:true},o));
const POISSON=o=>person(Object.assign({skin:'#f3d0b0',hair:'#8a6a4a',hs:'bald',coat:'#6a5a44',cs:'coat',shirt:'#e8e2d2',belt:'#3a2a1a',pants:'#4a3e30',glasses:true,beard:false},o));
const DEALER=(c,h,o)=>person(Object.assign({skin:'#efc8a4',hair:h,hs:'short',coat:c,cs:'suit',shirt:'#eee',tie:'#3a4a6a',pants:'#2a2a30'},o));

function eiffel(x,y,s,o={}){// base en (x,y)
  const col=o.col||'#8a5a3a',lc=o.lc||'#5a3a26';let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  const legL='M-300 0 Q-200 -220 -120 -420 L-70 -420 Q-110 -200 -150 0Z',legR='M300 0 Q200 -220 120 -420 L70 -420 Q110 -200 150 0Z';
  g+=`<path d="${legL}" fill="${col}" ${sw(8)}/><path d="${legR}" fill="${col}" ${sw(8)}/>`;
  g+=`<path d="M-150 0 Q0 -200 150 0" fill="none" ${sw(8)}/><path d="M-150 0 Q0 -190 150 0" fill="none" stroke="${col}" stroke-width="14"/>`;
  for(let i=0;i<7;i++){const yy=-30-i*55;g+=`<path d="M${-280+i*24} ${yy} L${-140+i*10} ${yy-50} M${280-i*24} ${yy} L${140-i*10} ${yy-50}" stroke="${lc}" stroke-width="6"/>`}
  g+=`<rect x="-150" y="-440" width="300" height="30" fill="${col}" ${sw(7)}/>`;
  g+=`<path d="M-110 -410 L-60 -760 L60 -760 L110 -410Z" fill="${col}" ${sw(8)}/>`;
  for(let i=0;i<6;i++){const yy=-430-i*55;g+=`<path d="M${-100+i*8} ${yy} L${90-i*8} ${yy-50} M${100-i*8} ${yy} L${-90+i*8} ${yy-50}" stroke="${lc}" stroke-width="5"/>`}
  g+=`<rect x="-80" y="-780" width="160" height="24" fill="${col}" ${sw(7)}/>`;
  g+=`<path d="M-55 -760 L-14 -1180 L14 -1180 L55 -760Z" fill="${col}" ${sw(8)}/>`;
  for(let i=0;i<7;i++){const yy=-780-i*55;g+=`<path d="M${-48+i*5} ${yy} L${44-i*5} ${yy-50}" stroke="${lc}" stroke-width="4"/>`}
  g+=`<rect x="-24" y="-1200" width="48" height="30" fill="${col}" ${sw(6)}/><path d="M0 -1200 V-1300" ${sw(8)}/>`;
  if(o.sign)g+=`<g transform="translate(0,-560) rotate(${-6+Math.sin(T*3)*2}) scale(${o.sign})"><rect x="-230" y="-70" width="460" height="140" rx="12" fill="#fff6d8" ${sw(9)}/><text x="0" y="34" text-anchor="middle" font-family="Anton" font-size="96" fill="${RED}">${o.signTxt||'SE VENDE'}</text></g>`;
  return g+'</g>'}
function parisBG(night){let s=sky(night?'g_night':'g_dawn');if(night)s+=stars(60,800,4)+moon(860,420,60);else s+=sun(820,520,90);
  s+=city(1500,night?'#1a2238':'#5a3a5a',7,night,.8);return s}
function chandelier(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -200 V0" ${sw(6)}/><path d="M-200 0 Q0 90 200 0" fill="none" stroke="#c9a23a" stroke-width="16"/><path d="M-200 0 Q0 90 200 0" fill="none" ${sw(4)}/>`;
  for(let i=0;i<5;i++){const xx=-200+i*100;g+=`<circle cx="${xx}" cy="${i%4?40:0}" r="60" fill="#ffe9a8" opacity=".35" filter="url(#glow)"/><rect x="${xx-8}" y="${(i%4?40:0)-40}" width="16" height="40" fill="#fff6d8" ${sw(4)}/>`}
  return g+'</g>'}
function lobby(){let s=sky('g_wallw')+`<rect x="-200" y="600" width="1500" height="40" fill="#c9a23a" ${sw(6)}/>`;
  for(let i=0;i<5;i++)s+=`<rect x="${-40+i*260}" y="640" width="60" height="1000" fill="#7a5a3a" ${sw(7)}/>`;
  s+=floor(1600,'g_wood')+chandelier(540,560,1.1);return s}
function table(y){return `<path d="M60 ${y} H1020 L980 ${y+60} H100Z" fill="#6a3a22" ${sw(9)}/><rect x="60" y="${y-20}" width="960" height="30" fill="#f4ead2" ${sw(6)}/>`}
function doc(x,y,s,rot,title,p=1){if(p<=0)return'';return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s*back(p)})"><rect x="-150" y="-200" width="300" height="400" fill="#fffdf2" ${sw(8)}/><text x="0" y="-130" text-anchor="middle" font-family="Anton" font-size="44" fill="${OUT}">${title}</text>${[0,1,2,3,4].map(i=>`<rect x="-110" y="${-80+i*50}" width="${200-(i%2)*60}" height="14" rx="7" fill="#b8b0a0"/>`).join('')}<circle cx="70" cy="140" r="44" fill="none" stroke="${RED}" stroke-width="9"/><text x="70" y="152" text-anchor="middle" font-family="Anton" font-size="30" fill="${RED}">RF</text></g>`}
function case_(x,y,s,open=0,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-170" y="-110" width="340" height="220" rx="18" fill="#6a3a22" ${sw(9)}/><path d="M-50 -110 V-150 H50 V-110" fill="none" ${sw(10)}/>`;
  if(open)for(let i=0;i<6;i++)g+=`<g transform="translate(${-110+i*44},${-120-open*(40+rnd(i)*60)}) rotate(${(rnd(i+3)-.5)*40})"><rect x="-40" y="-22" width="80" height="44" rx="4" fill="#7ac47a" ${sw(5)}/><circle r="12" fill="#4a944a"/></g>`;
  g+=`<rect x="-20" y="-10" width="40" height="24" fill="#c9a23a" ${sw(5)}/></g>`;return g}
function train(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`+smoke(-260,-260,6,3,'#5a5a66');
  g+=`<rect x="-300" y="-200" width="440" height="200" rx="20" fill="#2a3a5a" ${sw(9)}/><rect x="140" y="-150" width="200" height="150" fill="#3a4a6a" ${sw(9)}/><rect x="-280" y="-280" width="70" height="90" fill="#2a2a30" ${sw(8)}/>`;
  for(let i=0;i<3;i++)g+=`<rect x="${-220+i*110}" y="-170" width="80" height="70" fill="#ffd98a" ${sw(6)}/>`;
  for(let i=0;i<4;i++)g+=`<g transform="translate(${-230+i*150},10) rotate(${-T*400})"><circle r="48" fill="#3a3a44" ${sw(8)}/><path d="M-40 0 H40 M0 -40 V40" ${sw(5)}/></g>`;
  return g+'</g>'}

const SCENES=[
 {at:0,cam:[[0,1.18,480,1380],[3.4,1.08,520,1330]],draw:(lt)=>{let s=parisBG(false)+floor(1640,'g_floor')+eiffel(700,1640,.82,{sign:1,signTxt:'VENDIDA'});
   s+=LUSTIG({x:280,y:1880,s:.82,smile:1,noBlink:true,look:.6,arms:[20,120],elbows:[10,60]});
   return s+rays(700,1000,'#fff6c8',.12,12,T*.4)}},
 {at:TW('Mil')-.08,tr:'iris',cam:[[0,1.15,540,1250],[2,1.0,540,1200]],draw:(lt)=>{let s=parisBG(false)+eiffel(540,1560,.95)+floor(1560,'g_floor');
   return s+sticker(540,1720,'PARÍS · 1925',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Víctor')-.1,tr:'zoom',cam:[[0,1.35,540,1200],[1.6,1.15,540,1260]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,200,560,.6)+floor(1640,'g_wood');
   s+=LUSTIG({x:540,y:1920,s:1.05,smile:.8,look:.3,arms:[14,30],elbows:[10,40]});
   return s+sticker(540,820,'VICTOR LUSTIG',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('pasar')-.15,tr:'slide',cam:[[0,1.0,540,1300],[2.4,1.12,600,1300]],draw:(lt)=>{let s=sky('g_lab')+lampCone(540,200,520,.6)+floor(1640,'g_wood');
   s+=LUSTIG({x:300,y:1900,s:.8,smile:.6,look:.8,arms:[20,80],elbows:[10,50]})+doc(760,1250,1.05,6,'GOBIERNO',(lt-.2)/.3);
   return s+sticker(540,820,'FALSO FUNCIONARIO',96,YEL,OUT,-3,(lt-.5)/.3)}},
 {at:TW('reúne')-.15,tr:'iris',cam:[[0,1.0,540,1250],[3,1.08,540,1300]],draw:(lt)=>{let s=lobby();
   s+=DEALER('#4a5a3a','#5a4a3a',{x:180,y:1820,s:.62,look:.5})+DEALER('#5a3a3a','#2a2a2a',{x:400,y:1800,s:.6,look:.3,hs:'bald'})+POISSON({x:640,y:1800,s:.6,look:.2});
   s+=LUSTIG({x:890,y:1830,s:.66,smile:.7,look:-.8,arms:[20,110],elbows:[10,40],flip:true})+table(1600);
   return s+sticker(540,820,'HOTEL DE LUJO',100,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'+ CHATARREROS',80,'#fff',OUT,3,(lt-(TW('chatarreros')-TW('reúne')+.15))/.3)}},
 {at:TW('Les')-.1,tr:'zoom',cam:[[0,1.3,540,1250],[2,1.15,540,1250]],draw:(lt)=>{let s=lobby();
   s+=POISSON({x:330,y:1860,s:.85,shock:.5,look:.6,noBlink:true});
   s+=LUSTIG({x:760,y:1860,s:.85,smile:.5,look:-.8,flip:true,arms:[20,130],elbows:[10,120],talk:true});
   return s+UST(540,820,'SECRETO',(lt-.3)/.3,RED,120,-8)}},
 {at:TW('desmontar')-.3,tr:'flash',cam:[[0,1.0,540,1150],[3,1.1,540,1200]],draw:(lt)=>{let s=parisBG(false)+floor(1640,'g_floor');
   s+=eiffel(540,1640,.85);
   for(let i=0;i<7;i++){const u=((lt*.7+rnd(i))%1);s+=`<g transform="translate(${300+rnd(i+5)*480},${900+u*700}) rotate(${u*300+i*40})"><rect x="-60" y="-12" width="120" height="24" fill="#8a5a3a" ${sw(6)}/></g>`}
   const k=TW('siete')-TW('desmontar')+.3;s+=counterBox(540,1450,(lt>k?Math.min(7000,Math.floor((lt-k)*7000)):0).toLocaleString('es-ES'),'TONELADAS DE HIERRO',cl((lt-k+.2)/.3),YEL);
   return s+sticker(540,820,'¡SE DESMONTA!',110,YEL,OUT,-3,(lt-.1)/.3)}},
 {at:TW('André')-.1,tr:'iris',cam:[[0,1.15,540,1300],[2.4,1.0,540,1300]],draw:(lt)=>{let s=lobby();
   s+=POISSON({x:300,y:1880,s:.85,smile:.5,look:.7,arms:[20,70],elbows:[10,20]})+LUSTIG({x:800,y:1880,s:.85,smile:1,look:-.8,flip:true,arms:[20,60],elbows:[10,30]});
   s+=case_(560-lt*30,1420,.7,cl((lt-.6)/.5));
   return s+sticker(540,820,'ANDRÉ POISSON',100,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,980,'PAGA UNA FORTUNA',72,'#fff',OUT,3,(lt-(TW('paga')-TW('André')+.1))/.3)}},
 {at:TW('desaparece')-.15,tr:'slide',cam:[[0,1.0,540,1300],[2,1.08,640,1300]],draw:(lt)=>{let s=parisBG(true)+floor(1640,'g_floor')+speedLines(540,1300,22,'#fff',.35);
   s+=train(1300-lt*420,1600,.9)+LUSTIG({x:620-lt*80,y:1880,s:.75,walk:T*12,smile:1,look:-.8,flip:true,arms:[40,20],elbows:[20,10],handL:`<g transform="translate(0,150)">${case_(0,0,.4)}</g>`});
   return s+sticker(540,820,'¡DESAPARECE!',110,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('Puasón',1)-.4,tr:'iris',cam:[[0,1.3,540,1150],[2.2,1.1,540,1200]],draw:(lt)=>{let s=lobby();
   s+=POISSON({x:540,y:1900,s:1.0,sad:1,sweat:1,tremble:.4,swell:0,arms:[100,100],elbows:[150,150],look:-.2});
   s+=`<circle cx="470" cy="1240" r="40" fill="#ff7a7a" opacity=".55"/><circle cx="610" cy="1240" r="40" fill="#ff7a7a" opacity=".55"/>`;
   return s+UST(540,830,'NO LO DENUNCIA',(lt-.4)/.3,RED,90,-6)+sticker(540,1000,'¡POR VERGÜENZA!',80,YEL,OUT,3,(lt-(TW('vergüenza')-TW('Puasón',1)+.4))/.3)}},
 {at:TW('Mándaselo')-.1,tr:'flash',cam:[[0,1,540,1000],[1.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3)+phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#f1c4a0',hair:'#3a2a1a',hs:'messy',coat:'#2a6ad0',cs:'sweater',smile:1,arms:[20,120],elbows:[10,40],look:-.5});
   return s+sticker(540,780,'AL QUE SE LO CREE TODO',70,YEL,OUT,3,(lt-.4)/.3)}},
 {at:TW('porque')-.05,tr:'iris',cam:[[0,1.0,540,1300],[1.4,1.05,540,1300]],draw:(lt)=>{let s=parisBG(false)+floor(1640,'g_floor')+train(-260+lt*300,1600,.9);
   s+=LUSTIG({x:820,y:1880,s:.75,smile:1,look:-.6,flip:true,walk:T*9,handL:`<g transform="translate(0,150)">${case_(0,0,.4)}</g>`});
   return s+sticker(540,820,'¡VUELVE A PARÍS!',100,YEL,OUT,-3,(lt-.2)/.3)}},
 {at:TW('vender')-.15,tr:'flash',cam:[[0,1.15,540,1200],[2,1.0,540,1250]],draw:(lt)=>{let s=parisBG(false)+floor(1640,'g_floor')+eiffel(700,1640,.82,{sign:back((lt-.1)/.3)});
   s+=LUSTIG({x:280,y:1880,s:.82,smile:1,noBlink:true,look:.6,arms:[20,120],elbows:[10,60]});
   return s+UST(560,760,'¡OTRA VEZ!',(lt-.7)/.3,RED,120,-8)}},
];
