// PV49 · Anatoli Bugorski: la cabeza en el acelerador de partículas
const CHIP='PASÓ DE VERDAD · CASOS INCREÍBLES';
const KEY=['acelerador','sobrevivió','encendida','protones','cabeza','destello','mil','soles','dolor','cientos','mata','Moscú','morirá','globo','tiras','muere','oído','paralizada','cerebro','increíble','doctorado','mismo','Envíaselo','amigo','dura','sí','no'];
const HOOK={end:TW('Rusia')-.05,y:250,lines:[['METIÓ LA CABEZA',WHITE,124],['EN UN ACELERADOR',YEL,124],['...Y SOBREVIVIÓ',WHITE,124]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[TW('rayo'),.6,14],[TW('destello'),.5,18],[TW('globo'),.3,8],[TW('increíble'),.3,10]];
const A=o=>person(Object.assign({skin:'#f2c6a2',hair:'#4a3020',hs:'messy',coat:'#f4f6f2',cs:'labcoat',pants:'#3a4560',shirt:'#e8e8e8'},o));

function pipe(x1,x2,y,r=70,glow=0){return `<rect x="${x1}" y="${y-r}" width="${x2-x1}" height="${r*2}" fill="#6f8a99" ${sw(9)}/><rect x="${x1}" y="${y-r+12}" width="${x2-x1}" height="22" fill="#b9d2de" opacity=".7"/><rect x="${x1}" y="${y+r-30}" width="${x2-x1}" height="18" fill="#3d5563" opacity=".7"/>`+
  Array.from({length:Math.floor((x2-x1)/160)},(_,i)=>`<rect x="${x1+40+i*160}" y="${y-r-14}" width="36" height="${r*2+28}" rx="8" fill="#c0392b" ${sw(7)}/>`).join('')}
function pipeEnd(x,y,r,dir,glow){return `<ellipse cx="${x}" cy="${y}" rx="${r*.35}" ry="${r}" fill="#24323a" ${sw(9)}/>`+(glow?`<ellipse cx="${x}" cy="${y}" rx="${r*.25}" ry="${r*.7}" fill="#9ff" opacity="${glow}" filter="url(#soft)"/>`:'')}
function beam(x1,x2,y,p,w=18){if(p<=0)return'';const xe=x1+(x2-x1)*cl(p);return `<rect x="${Math.min(x1,xe)}" y="${y-w*2.5}" width="${Math.abs(xe-x1)}" height="${w*5}" fill="#7ff7ff" opacity=".35" filter="url(#glow)"/><rect x="${Math.min(x1,xe)}" y="${y-w/2}" width="${Math.abs(xe-x1)}" height="${w}" fill="#eaffff"/><circle cx="${xe}" cy="${y}" r="${w*1.6}" fill="#fff" filter="url(#soft)"/>`}
function labBg(){let s=sky('g_lab');for(let i=0;i<7;i++)s+=`<rect x="${i*170-30}" y="0" width="80" height="${H}" fill="#fff" opacity=".03"/>`;
  s+=`<path d="M-50 360 H1130" stroke="#2a4a55" stroke-width="40"/>`;for(let i=0;i<6;i++){const on=Math.sin(T*6+i*1.7)>0;s+=`<circle cx="${90+i*180}" cy="360" r="20" fill="${on?'#ff4a3a':'#5a1a14'}" ${sw(5)}/>${on?`<circle cx="${90+i*180}" cy="360" r="50" fill="#ff4a3a" opacity=".3" filter="url(#soft)"/>`:''}`}
  s+=floor(1600,'g_floor');for(let i=0;i<8;i++)s+=`<path d="M${540+(i-3.5)*120} 1600 L${540+(i-3.5)*420} ${H}" stroke="#fff" opacity=".06" stroke-width="6"/>`;return s}
function panel(x,y,s,alarm){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-260" width="840" height="520" rx="30" fill="#5b6f6a" ${sw(10)}/><rect x="-380" y="-220" width="300" height="200" rx="16" fill="#0d2a1e" ${sw(7)}/>`;
  let d='M-370 -120';for(let i=0;i<28;i++)d+=` L${-370+i*10} ${-120+Math.sin(T*12+i*.9)*(alarm?70:20)}`;g+=`<path d="${d}" stroke="#4dff8a" stroke-width="6" fill="none"/>`;
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const on=alarm?Math.sin(T*14+i+j*2)>0:(i+j)%2;g+=`<circle cx="${20+i*90}" cy="${-170+j*80}" r="26" fill="${on?(alarm?'#ff3b30':'#ffd23f'):'#3a2a20'}" ${sw(6)}/>`}
  g+=`<g transform="translate(-230,140)"><path d="M-110 0 A110 110 0 0 1 110 0" fill="#fffdf2" ${sw(8)}/><path d="M40 0 A110 110 0 0 1 110 0" fill="none" stroke="#ff3b30" stroke-width="16"/><path d="M0 0 L${Math.cos(Math.PI+(alarm?2.9+Math.sin(T*30)*.08:1.2))*95} ${Math.sin(Math.PI+(alarm?2.9:1.2))*95}" ${sw(9)}/></g>`;
  g+=`<rect x="20" y="70" width="320" height="140" rx="18" fill="${alarm?'#ff3b30':'#3a4a44'}" ${sw(8)}/><text x="180" y="168" text-anchor="middle" font-family="Anton" font-size="90" fill="#fff">ON</text></g>`;return g}
function radGauge(x,y,p){let g=`<g transform="translate(${x},${y})"><circle r="300" fill="#1d2a24" ${sw(12)}/><path d="M-230 80 A240 240 0 0 1 230 80" fill="none" stroke="#3ad66b" stroke-width="44"/><path d="M60 -232 A240 240 0 0 1 230 80" fill="none" stroke="#ff3b30" stroke-width="44"/>`;
  const a=Math.PI*(1.1+p*1.1)+(p>.95?Math.sin(T*40)*.06:0);g+=`<path d="M0 0 L${Math.cos(a)*250} ${Math.sin(a)*250}" stroke="${YEL}" stroke-width="18" stroke-linecap="round"/><circle r="30" fill="${YEL}" ${sw(7)}/>`;
  g+=`<g transform="translate(0,150) scale(.9)"><circle r="70" fill="${YEL}" ${sw(7)}/>${[0,1,2].map(i=>`<path d="M0 0 L${Math.cos(i*2.094-1.57-.5)*64} ${Math.sin(i*2.094-1.57-.5)*64} A64 64 0 0 1 ${Math.cos(i*2.094-1.57+.5)*64} ${Math.sin(i*2.094-1.57+.5)*64}Z" fill="${OUT}"/>`).join('')}<circle r="14" fill="${YEL}" ${sw(5)}/></g></g>`;return g}
function hospital(){let s=sky('g_hosp');s+=windowFrame(640,380,320,380,`<rect x="640" y="380" width="320" height="380" fill="#9fc9ef"/>${snow(18,90,3)}`);s+=floor(1450,'g_floor');
  s+=`<rect x="-40" y="1450" width="1160" height="40" fill="#6f8f88"/>`;return s}
function bed(x,y){return `<g transform="translate(${x},${y})"><rect x="-430" y="-40" width="860" height="90" rx="20" fill="#e9eef2" ${sw(9)}/><rect x="-430" y="40" width="860" height="40" fill="#8aa0a8" ${sw(8)}/><rect x="-450" y="-260" width="40" height="420" rx="10" fill="#9aa8b0" ${sw(8)}/><rect x="410" y="-160" width="40" height="320" rx="10" fill="#9aa8b0" ${sw(8)}/></g>`}
function monitor(x,y,alive){let g=`<g transform="translate(${x},${y})"><rect x="-150" y="-110" width="300" height="220" rx="18" fill="#22303a" ${sw(9)}/><rect x="-125" y="-85" width="250" height="150" fill="#06140e"/>`;let d='M-120 0';const ph=(T*1.2)%1;for(let i=0;i<=24;i++){const u=i/24;const k=Math.abs(u-ph)<.04?(u<ph?-60:50):0;d+=` L${-120+i*10} ${alive?k:0}`}g+=`<path d="${d}" stroke="#4dff8a" stroke-width="6" fill="none"/><rect x="-6" y="110" width="12" height="160" fill="#555"/></g>`;return g}
function brain(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 40 Q-240 -60 -170 -120 Q-150 -200 -60 -190 Q0 -240 70 -195 Q160 -210 185 -120 Q250 -60 200 40 Q210 120 120 130 Q40 170 -40 130 Q-160 150 -200 40Z" fill="#ff9fb4" ${sw(10)}/>`;
  g+=`<path d="M-120 -120 Q-80 -60 -130 -10 M-40 -170 Q-10 -110 -50 -60 Q-20 0 -70 60 M50 -170 Q20 -110 60 -50 Q30 10 80 70 M140 -110 Q100 -50 150 0" fill="none" stroke="#c9577a" stroke-width="9" stroke-linecap="round"/>`;
  [[-110,0],[90,-40]].forEach(([gx,gy],i)=>{let d='';for(let k=0;k<16;k++){const a=k/16*Math.PI*2+T*(i?2:-2),r=k%2?40:54;d+=(k?'L':'M')+(gx+Math.cos(a)*r)+' '+(gy+Math.sin(a)*r)}g+=`<path d="${d}Z" fill="#c9cfd8" ${sw(6)}/><circle cx="${gx}" cy="${gy}" r="14" fill="${OUT}"/>`});
  g+=`</g>`;return g}
function bulb(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="#fff36b" opacity=".45" filter="url(#glow)"/><circle r="70" fill="#fff36b" ${sw(8)}/><rect x="-34" y="60" width="68" height="50" rx="8" fill="#9aa8b0" ${sw(7)}/></g>`}
function building(){let s='';s+=`<rect x="140" y="900" width="800" height="560" fill="#7a6f68" ${sw(10)}/><rect x="140" y="900" width="800" height="50" fill="#5f5650" ${sw(8)}/>`;
  for(let r=0;r<4;r++)for(let c=0;c<6;c++)s+=`<rect x="${190+c*125}" y="${990+r*110}" width="70" height="70" fill="${rnd(r*6+c)>.4?'#ffd98a':'#2a2f45'}" ${sw(5)}/>`;
  s+=`<rect x="420" y="1300" width="240" height="160" fill="#3a2a22" ${sw(8)}/><rect x="320" y="830" width="440" height="80" rx="10" fill="#c0392b" ${sw(8)}/><text x="540" y="890" text-anchor="middle" font-family="Anton" font-size="58" fill="#fff">PROTVINO</text>`;
  s+=`<path d="M780 900 V600 M780 640 L900 700 L780 760" ${sw(8)} fill="#c0392b"/>`;return s}
function ambulance(x,y){return `<g transform="translate(${x},${y})"><rect x="-260" y="-200" width="380" height="200" rx="20" fill="#f4f1e6" ${sw(9)}/><path d="M120 -150 L230 -150 L280 -70 L280 0 L120 0Z" fill="#f4f1e6" ${sw(9)}/><path d="M140 -130 L215 -130 L250 -75 L140 -75Z" fill="#9fd8ff" ${sw(6)}/><rect x="-120" y="-150" width="40" height="110" fill="${RED}"/><rect x="-155" y="-115" width="110" height="40" fill="${RED}"/><rect x="40" y="-235" width="60" height="35" rx="8" fill="${Math.sin(T*16)>0?'#3a8bff':'#ff3b30'}" ${sw(6)}/><circle cx="-160" cy="0" r="52" fill="#2a2a2a" ${sw(8)}/><circle cx="180" cy="0" r="52" fill="#2a2a2a" ${sw(8)}/><circle cx="-160" cy="0" r="18" fill="#aaa"/><circle cx="180" cy="0" r="18" fill="#aaa"/></g>`}
function domes(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;[[-220,1,'#e0473b'],[0,1.4,'#3aa86b'],[220,1,'#3a7bd5']].forEach(([dx,k,c])=>{g+=`<rect x="${dx-60*k}" y="${-160*k}" width="${120*k}" height="${160*k}" fill="#f0e0c0" ${sw(7)}/><path d="M${dx-75*k} ${-160*k} Q${dx-80*k} ${-260*k} ${dx} ${-320*k} Q${dx+80*k} ${-260*k} ${dx+75*k} ${-160*k}Z" fill="${c}" ${sw(7)}/><path d="M${dx} ${-320*k} V${-370*k}" ${sw(6)}/>`});return g+'</g>'}

const SCENES=[
 {at:0,cam:[[0,1.25,560,1060],[4.5,1.12,560,1040]],draw:(lt)=>{let s=labBg();const y=1130;
   s+=pipe(-60,330,y,80)+pipeEnd(330,y,80,1,.9)+pipe(800,1140,y,80)+pipeEnd(800,y,80,-1,.6);
   s+=A({x:560,y:1700,s:1.03,shock:.6+.4*Math.abs(Math.sin(T*3)),arms:[40,40],elbows:[30,30],tilt:-4,noLegs:false,jump:false,sweat:1});
   s+=beam(330,800,y-10,1,22)+`<circle cx="470" cy="${y-10}" r="${120+Math.sin(T*20)*14}" fill="#bff" opacity=".35" filter="url(#glow)"/>`;
   s+=speedLines(560,y,22,'#cfffff',.25);return s}},
 {at:TW('Rusia'),tr:'iris',cam:[[0,1,540,1000],[3,1.08,540,1020]],draw:(lt)=>{let s=sky('g_night')+stars(90,800)+moon(820,420,90);s+=city(1460,'#2a2c4a',4,true,.6);s+=building();s+=`<rect x="-100" y="1450" width="1300" height="600" fill="#e8f1ff" ${sw(8)}/>`+snow(80,160);
   s+=sticker(540,700+(1-eo(lt/.4))*-60,'1978',150,YEL,OUT,-5,(lt-.5)/.35,420);return s}},
 {at:TW('Anatoli'),tr:'slide',cam:[[0,1.3,540,1100],[2.8,1.15,540,1150]],draw:(lt)=>{let s=labBg()+rays(540,1000,'#7ff7ff',.07,14,T*.1);
   s+=A({x:540,y:1760,s:1.15,smile:.6,arms:[15,70],elbows:[10,100],talk:false,handR:`<g transform="translate(0,134) rotate(-20)"><rect x="-14" y="-90" width="28" height="110" rx="8" fill="#9aa8b0" ${sw(6)}/><circle cx="0" cy="-100" r="30" fill="none" stroke="#9aa8b0" stroke-width="18"/></g>`});
   s+=sticker(540,1580,'ANATOLI BUGORSKI',78,YEL,OUT,-3,(lt-.2)/.3,720)+sticker(540,1720,'FÍSICO · 36 AÑOS',62,'#fff',OUT,2,(lt-1.1)/.3,560);return s}},
 {at:TW('asoma'),cam:[[0,1,540,960],[3.5,1.12,620,1060]],draw:(lt)=>{let s=labBg();
   // anillo del acelerador en perspectiva
   s+=`<path d="M-200 1250 Q540 700 1280 1250" fill="none" stroke="${OUT}" stroke-width="190"/><path d="M-200 1250 Q540 700 1280 1250" fill="none" stroke="#6f8a99" stroke-width="170"/><path d="M-200 1220 Q540 670 1280 1220" fill="none" stroke="#b9d2de" stroke-width="26" opacity=".7"/>`;
   for(let i=0;i<9;i++){const u=i/8,x=-200+u*1480,y=1250-Math.sin(u*Math.PI)*275;s+=`<rect x="${x-20}" y="${y-110}" width="40" height="220" rx="8" fill="#c0392b" ${sw(6)}/>`}
   const sp=Math.sin(T*25)>.3;if(sp)for(let i=0;i<8;i++){const a=rnd(i+Math.floor(T*25))*6.28;s+=`<path d="M700 980 l${Math.cos(a)*60} ${Math.sin(a)*60}" stroke="#fff36b" stroke-width="7"/>`}
   s+=sticker(700,860,'AVERIADA',60,RED,'#fff',8,(lt-.8)/.3,330);
   s+=A({x:260+eo(lt/1.5)*180,y:1800,s:.95,walk:lt<1.5?lt*10:null,arms:[15,40],look:1});return s}},
 {at:TW('Pero',0),tr:'flash',cam:[[0,1,540,1000],[2,1.25,540,1080]],draw:(lt)=>{let s=labBg();s+=`<rect x="-50" y="0" width="1200" height="${H}" fill="#ff2a1a" opacity="${.15+.15*Math.sin(T*14)}"/>`;
   s+=panel(540,1150,1.1,true);s+=sticker(540,1650,'¡ENCENDIDA!',110,RED,'#fff',-4,(lt-.4)/.3,640);s+=exclaim(900,820,(lt-.2)/.3);return s}},
 {at:TW('rayo',0),tr:'flash',cam:[[0,1.05,540,1000],[1.2,1.05,540,1000],[2.4,1.3,520,1110]],draw:(lt)=>{let s=labBg();const y=1130;
   s+=pipe(-60,330,y,80)+pipeEnd(330,y,80,1,.9)+pipe(800,1140,y,80)+pipeEnd(800,y,80,-1,.6);
   const p=eo((lt-.3)/.5);
   s+=A({x:560,y:1700,s:1.03,shock:p,arms:[40+p*60,40+p*60],elbows:[30,30],tilt:-4,tremble:p,jump:false});
   s+=beam(330,800,y-10,p,22);if(p>.9)s+=`<circle cx="560" cy="${y}" r="${200+Math.sin(T*30)*30}" fill="#dff" opacity=".35" filter="url(#glow2)"/>`;
   s+=sticker(540,1560,'RAYO DE PROTONES',76,'#7ff7ff',OUT,-3,(lt-.6)/.3,640);return s}},
 {at:TW('entra'),tr:'zoom',cam:[[0,1,540,960],[3,1.05,540,1000]],draw:(lt)=>{let s=sky('g_lab')+`<g opacity=".25">`;for(let i=0;i<20;i++)s+=`<path d="M0 ${i*100} H1080" stroke="#7ff7ff" stroke-width="2"/><path d="M${i*60} 0 V1920" stroke="#7ff7ff" stroke-width="2"/>`;s+='</g>';
   // cabeza de perfil tipo rayos X
   s+=`<g transform="translate(540,1150)"><path d="M-260 -40 Q-280 -300 -20 -320 Q240 -320 260 -80 L300 20 L250 40 Q260 120 220 150 L240 210 Q200 260 120 250 L60 330 L-200 330 Q-150 200 -240 120 Q-270 60 -260 -40Z" fill="#9ad7ff" fill-opacity=".35" stroke="#bdf3ff" stroke-width="12"/>`;
   s+=`<path d="M-200 -60 Q-200 -250 0 -250 Q190 -250 190 -60 Q160 60 0 80 Q-170 70 -200 -60Z" fill="#ff9fb4" fill-opacity=".35" stroke="#ffb3c8" stroke-width="8"/><ellipse cx="160" cy="-60" rx="26" ry="18" fill="#fff" opacity=".7"/></g>`;
   const p=eo((lt-.2)/1.4);s+=arrow([230,1060],[230+p*590,1060+p*130],p,YEL,30);
   s+=sticker(260,880,'NUCA',70,YEL,OUT,-6,(lt-.2)/.3,230)+sticker(840,1430,'NARIZ',70,YEL,OUT,5,(TW('nariz')-TW('entra')-lt)*-1/.3,250);return s}},
 {at:TW('destello'),tr:'flash',cam:[[0,1.15,540,1050],[3,1.3,540,1050]],draw:(lt)=>{let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#fffbe0"/>`+rays(540,1050,'#ffd23f',.35,22,T*.4);
   s+=`<circle cx="540" cy="1050" r="${300+Math.sin(T*8)*20}" fill="#fff" filter="url(#glow2)"/>`;
   for(let i=0;i<9;i++){const a=i/9*6.28+T*.6,r=430;s+=sun(540+Math.cos(a)*r,1050+Math.sin(a)*r*1.1,34+8*Math.sin(T*4+i),'#ffe066')}
   s+=A({x:540,y:1820,s:1.05,shock:1,eyes:'open',arms:[150,150],elbows:[20,20],jump:false});
   s+=sticker(540,700,'×1.000 SOLES',110,OUT,YEL,-4,(lt-1.4)/.3,640);return s}},
 {at:TW('siente'),tr:'iris',cam:[[0,1.25,540,1180],[2,1.15,540,1150]],draw:(lt)=>{let s=labBg();s+=A({x:540,y:1820,s:1.15,smile:.4,arms:[60,60],elbows:[-60,-60],look:-.6});
   s+=sticker(540,1580,'0 DOLOR',120,'#3ad66b',OUT,-4,(lt-.1)/.3,460);s+=`<text x="820" y="900" font-family="Anton" font-size="140" fill="#fff" stroke="${OUT}" stroke-width="8">?</text>`;return s}},
 {at:TW('Acaba'),tr:'slide',cam:[[0,1,540,1000],[4,1.1,540,1050]],draw:(lt)=>{let s=sky('g_lab')+rays(540,1100,'#3ad66b',.06,14,T*.2);s+=radGauge(540,1080,eo(lt/1.8));
   s+=sticker(540,1560,'CIENTOS DE VECES',86,RED,'#fff',-3,(lt-.6)/.3,700)+sticker(540,1720,'LA DOSIS MORTAL',72,YEL,OUT,3,(lt-1.5)/.3,620);return s}},
 {at:TW('médicos'),tr:'iris',cam:[[0,1,540,1000],[3.6,1.06,560,1020]],draw:(lt)=>{let s=sky('g_night')+stars(60,700,8)+domes(780,1180,1.2)+city(1260,'#22243e',9,true,.45);
   s+=`<rect x="-100" y="1250" width="1300" height="700" fill="#dfe9f7" ${sw(8)}/><path d="M-100 1500 L1200 1430 L1200 1560 L-100 1640Z" fill="#7d8796"/>`;
   s+=ambulance(-200+eo(lt/2.5)*640,1560)+snow(60,170,4);s+=sticker(760,760,'MOSCÚ',100,YEL,OUT,4,(lt-1.1)/.3,360);return s}},
 {at:TW('morirá'),tr:'flash',cam:[[0,1.05,540,1050],[2,1.12,540,1080]],draw:(lt)=>{let s=hospital();s+=bed(540,1500);
   s+=lying(680,1440,1,{skin:'#f2c6a2',hair:'#4a3020',hs:'messy',eyes:'closed',noBlink:true,sad:1});
   s+=person({x:130,y:1820,s:.8,skin:'#f0c09a',hair:'#d8d8d8',hs:'bald',coat:'#fff',cs:'labcoat',glasses:1,sad:1,must:'#bbb'});
   s+=person({x:880,y:1800,s:.85,skin:'#e9b48c',hair:'#6a3a20',hs:'bun',fem:1,coat:'#fff',cs:'labcoat',sad:1});
   s+=calendarPages(800,820,['7','5','3','1'][Math.min(3,Math.floor(lt*1.8))]);s+=sticker(800,1030,'DÍAS DE VIDA',58,'#fff',OUT,-3,(lt-.3)/.3,420);return s}},
 {at:TW('mitad',0),tr:'zoom',cam:[[0,1.5,540,1060],[2.8,1.35,560,1060]],draw:(lt)=>{let s=hospital();
   s+=A({x:540,y:1900,s:1.25,swell:eo(lt/1.6),sad:1,sweat:1});
   const k=.6+eo(lt/1.6)*.6;s+=`<g transform="translate(860,${780-lt*30}) scale(${k})"><ellipse rx="90" ry="110" fill="#ff5a7a" ${sw(8)}/><path d="M0 110 q-10 30 10 60" ${sw(5)} fill="none"/><ellipse cx="-30" cy="-40" rx="20" ry="30" fill="#fff" opacity=".5"/></g>`;return s}},
 {at:TW('Después'),tr:'iris',cam:[[0,1.45,540,1060],[2.5,1.3,540,1080]],draw:(lt)=>{let s=hospital();
   s+=A({x:540,y:1900,s:1.25,swell:.5,patches:lt>.6,sad:1});
   if(lt<1.2)for(let i=0;i<6;i++){const u=cl((lt-i*.12)/.8);s+=`<path d="M${660+i*14} ${980+i*30+u*400} q30 10 50 -6" stroke="#ffd0c0" stroke-width="12" fill="none" opacity="${1-u}" stroke-linecap="round"/>`}
   s+=person({x:150+eo(lt/.8)*80,y:1900,s:.9,skin:'#e9b48c',hair:'#6a3a20',hs:'bun',fem:1,coat:'#fff',cs:'labcoat',arms:[20,110],elbows:[10,40],handR:`<g transform="translate(0,140)"><rect x="-40" y="-20" width="80" height="50" rx="10" fill="#fff" ${sw(6)}/><path d="M-10 5 H10 M0 -5 V15" stroke="${RED}" stroke-width="6"/></g>`});return s}},
 {at:TW('muere'),tr:'flash',cam:[[0,1.1,540,1100],[2,1.18,540,1100]],draw:(lt)=>{let s=hospital()+rays(540,1100,'#fff6c8',.18,16,T*.3);s+=bed(540,1500);
   s+=lying(560,1440,1,{skin:'#f2c6a2',hair:'#4a3020',hs:'messy',patches:true,smile:.9});s+=monitor(900,1040,true);
   s+=sticker(400,780,'¡SIGUE VIVO!',110,'#3ad66b',OUT,-5,(lt-.2)/.3,560);return s}},
 {at:TW('Pierde'),cam:[[0,1.6,600,1000],[1.6,1.6,600,1000],[2.4,1.25,540,1050]],draw:(lt)=>{let s=hospital();
   const dr=lt>TW('media')-TW('Pierde');
   s+=A({x:540,y:1900,s:1.25,droop:dr,patches:false,sad:!dr,look:dr?0:-.5});
   if(!dr){for(let i=0;i<3;i++)s+=`<path d="M${770+i*50} ${930-i*40} Q${820+i*60} ${1000} ${770+i*50} ${1070+i*40}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;s+=`<path d="M740 880 L940 1120 M940 880 L740 1120" stroke="${RED}" stroke-width="28" stroke-linecap="round"/>`;s+=sticker(560,1340,'SORDO DEL OÍDO IZQUIERDO',58,'#fff',OUT,-2,(lt-.3)/.3,780)}
   else s+=sticker(540,1450,'MEDIA CARA PARALIZADA',66,YEL,OUT,-2,(lt-(TW('media')-TW('Pierde'))-.2)/.3,780);return s}},
 {at:TW('cerebro'),tr:'zoom',cam:[[0,1,540,1000],[2,1.08,540,1000]],draw:(lt)=>{let s=sky('g_night')+rays(540,1000,'#ff9fb4',.12,18,T*.3);s+=brain(540,1050,1.6+Math.sin(T*6)*.03);s+=bulb(540,610,(back((lt-.2)/.4)));
   s+=sticker(540,1500,'¡FUNCIONA!',120,'#3ad66b',OUT,-4,(lt-.6)/.3,520);return s}},
 {at:TW('increíble'),tr:'flash',cam:[[0,1.2,540,1050],[1,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1050,'#fff',.2,20,T*.5);s+=burst(540,1050,380+Math.sin(T*8)*20,YEL,16,T*.5);
   s+=`<text x="540" y="1180" text-anchor="middle" font-family="Anton" font-size="420" fill="${OUT}">?</text>`;return s}},
 {at:TW('Termina'),tr:'iris',cam:[[0,1.2,540,1150],[1.6,1.05,540,1050]],draw:(lt)=>{let s=sky('g_day')+clouds(400,'#fff',.8,5,20)+`<rect x="-100" y="1500" width="1300" height="600" fill="#7cc06a" ${sw(8)}/>`;
   for(let i=0;i<40;i++){const x=rnd(i)*W,y=((rnd(i+5)*H)+T*300*(0.5+rnd(i)))%H;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ff4a6a','#ffd23f','#3ad6ff','#7cff6a'][i%4]}" transform="rotate(${T*200+i*40} ${x} ${y})"/>`}
   s+=A({x:540,y:1820,s:1.15,smile:1,droop:true,hat:'cap',hatc:'#1a1a2a',arms:[160,20],elbows:[10,10],handL:`<g transform="translate(0,150) rotate(-90)"><rect x="-90" y="-26" width="180" height="52" rx="26" fill="#fff8e0" ${sw(6)}/><rect x="-14" y="-28" width="28" height="56" fill="${RED}"/></g>`});
   s+=sticker(540,880,'DOCTORADO',120,YEL,OUT,-4,(lt-.2)/.3,560);return s}},
 {at:TW('vuelve'),tr:'slide',cam:[[0,1,540,1000],[2.6,1.12,540,1080]],draw:(lt)=>{let s=labBg();const y=1130;s+=pipe(-60,1140,y,80);
   s+=A({x:540,y:1820,s:1.05,smile:1,droop:true,arms:[20,150],elbows:[10,20],handR:`<g transform="translate(0,134) rotate(-20)"><rect x="-14" y="-90" width="28" height="110" rx="8" fill="#9aa8b0" ${sw(6)}/><circle cx="0" cy="-100" r="30" fill="none" stroke="#9aa8b0" stroke-width="18"/></g>`});
   s+=sticker(540,760,'EL MISMO ACELERADOR',82,RED,'#fff',-3,(lt-.9)/.3,760);return s}},
 {at:TW('Envíaselo'),tr:'iris',cam:[[0,1,540,1000],[2.8,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(330,1160,.95,(lt)/.35);
   s+=person({x:800,y:1820,s:.85,skin:'#e8b28c',hair:'#2a2a2a',hs:'short',coat:'#3aa0ff',cs:'sweater',hat:'helmet',hatc:YEL,smile:.8,arms:[20,150],elbows:[10,30]});
   s+=sticker(800,820,'CABEZA DURA',70,YEL,OUT,4,(lt-1.4)/.3,420);return s}},
 {at:TW('Tú',0),tr:'flash',cam:[[0,1,540,1000],[2.5,1.06,540,1000]],draw:(lt)=>{let s=labBg();s+=A({x:540,y:1820,s:1,smile:.8,droop:true,arms:[30,30]});s+=yesno(540,860,(lt-1.2)/.3);return s}},
];
