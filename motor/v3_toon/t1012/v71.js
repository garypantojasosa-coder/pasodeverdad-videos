// PV71 · El incidente del Laconia (12–16 de septiembre de 1942): el U-156 de Hartenstein hunde el barco y rescata a los náufragos
const CHIP='SUPERVIVENCIA · GUERRA';
const KEY=['alemán','hundió','rescató','náufragos','Septiembre','Atlántico','Vérner','Hártenstain','torpedea','Lacónia','gritos','italiano','dos','mil','prisioneros','aliados','mujeres','niños','ningún','superficie','rescatar','Doscientas','cubierta','cuatro','botes','mensaje','cifrar','inglés','atacaré','Cruz','Roja','Otros','cuarto','bombardero','americano','ataca','Mándaselo','creer','franceses','salvaron','Dénits','prohibió','nadie','nunca','rescatarlos','irte'];
const HOOK={end:TW('Septiembre')-.05,y:170,lines:[['UN SUBMARINO ALEMÁN',WHITE,96],['HUNDIÓ ESTE BARCO…',WHITE,100],['¡Y LUEGO RESCATÓ',YEL,112],['A LOS NÁUFRAGOS!',YEL,112]]};
const FINALE={bubble:'¡Sígueme para más!',stamp:'VERIFICADO'};
SHAKES=[[0.05,.3,8],[TW('torpedea')+.6,.6,14],[TW('ataca',1),.6,14]];

const HART=o=>person(Object.assign({skin:'#f0c4a0',hair:'#8a6a3a',hs:'short',hat:'officer',hatc:'#f2f2ee',coat:'#3a3a40',cs:'coat',belt:'#2a2a22',shirt:'#e8e8e8',pants:'#2a2a30'},o));
const CREW=o=>person(Object.assign({skin:'#f0c8a8',hair:'#5a3a22',hs:'short',hat:'beanie',hatc:'#3a3a40',hatc2:'#e8e1d0',coat:'#4a4a52',cs:'sweater',pants:'#2a2a30'},o));
const SURV=(i,o)=>person(Object.assign({skin:['#f2cfae','#e3b48e','#f0c4a0'][i%3],hair:['#2a1a12','#7a5a32','#c98a3a'][i%3],hs:i%3===2?'wavy':'messy',fem:i%3===2,coat:['#8a7a5a','#6a7a8a','#a04a4a'][i%3],cs:'sweater',pants:'#3a3a3a'},o));
function uboat(x,y,s,rot=0,o={}){let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;
  g+=`<path d="M-470 10 Q-430 -55 -300 -62 L330 -62 Q450 -50 500 0 Q450 50 330 60 L-300 60 Q-430 55 -470 10Z" fill="#5d6670" ${sw(10)}/><path d="M-440 -8 Q-300 -50 330 -52 Q430 -40 480 -6" stroke="#8a949f" stroke-width="10" fill="none" opacity=".8"/>`;
  g+=`<path d="M-90 -62 L-70 -190 L110 -190 L150 -62Z" fill="#69727d" ${sw(9)}/><path d="M-80 -190 L-70 -215 L100 -215 L110 -190Z" fill="#4e565f" ${sw(7)}/><rect x="20" y="-300" width="12" height="90" fill="#4e565f" ${sw(5)}/>`;
  g+=`<text x="20" y="-115" text-anchor="middle" font-family="Anton" font-size="52" fill="#d8dde2">${o.num||'U-156'}</text>`;
  if(o.flag){const wv=Math.sin(T*5)*10;g+=`<path d="M32 -300 L32 -420" ${sw(7)}/><path d="M32 -420 Q120 ${-430+wv} 220 -420 L220 -300 Q120 ${-310+wv} 32 -300Z" fill="#fff" ${sw(7)}/><path d="M110 -400 h30 v30 h30 v30 h-30 v30 h-30 v-30 h-30 v-30 h30Z" fill="${RED}"/>`}
  if(o.deck)for(let i=0;i<o.deck;i++){const px=-360+i*(720/o.deck);g+=`<g transform="translate(${px},-62)">${SURV(i,{x:0,y:0,s:.2,noLegs:false,sad:i%2,smile:i%2?0:.4})}</g>`}
  return g+'</g>'}
function liner(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) rotate(${o.tilt||0}) scale(${s})">`;
  g+=`<path d="M-520 -80 L520 -80 L440 120 L-460 120Z" fill="#2a2a30" ${sw(10)}/><path d="M-500 -40 H500" stroke="${RED}" stroke-width="16"/>`;
  g+=`<rect x="-380" y="-200" width="700" height="120" fill="#efe9d8" ${sw(8)}/>${[...Array(12)].map((_,i)=>`<circle cx="${-340+i*56}" cy="-140" r="14" fill="${o.lit?'#ffe08a':'#5a6a7a'}" ${sw(4)}/>`).join('')}`;
  g+=`<rect x="-260" y="-270" width="440" height="70" fill="#efe9d8" ${sw(7)}/>`;
  [-160,40].forEach(fx=>{g+=`<rect x="${fx}" y="-420" width="90" height="150" fill="#c86a2a" ${sw(8)}/><rect x="${fx}" y="-420" width="90" height="30" fill="#2a2a30" ${sw(6)}/>`});
  g+=`<text x="-60" y="60" text-anchor="middle" font-family="Anton" font-size="64" fill="#efe9d8">LACONIA</text>`;
  if(o.fire){g+=flames(150,-80,1.3*o.fire,1)+flames(-200,-60,1*o.fire,3)+smoke(0,-420,6,4,'#3a3440')}
  return g+'</g>'}
function seaSurface(y,night=0){return `<rect x="-200" y="${y}" width="1500" height="${2400-y}" fill="${night?'#0b1f3e':'url(#g_sea)'}"/>`+waves(y,14,.018,1.6,night?'#16305a':'#3a6aa8',.9)+waves(y+30,10,.024,-1.2,night?'#0f2648':'#2d5a96',.8,1)}
function swimmer(x,y,s,i){return `<g transform="translate(${x},${y+Math.sin(T*3+i)*8})">${SURV(i,{x:0,y:200*s,s:s*.5,noLegs:true,shock:.8,sweat:1,noBlink:true,arms:[150+Math.sin(T*6+i)*20,150],elbows:[20,20]})}</g><ellipse cx="${x}" cy="${y+8}" rx="${70*s}" ry="${14*s}" fill="none" stroke="#e8f6ff" stroke-width="5" opacity=".7"/>`}
function boat(x,y,s,n=4,rot=0){let g=`<g transform="translate(${x},${y}) rotate(${rot+Math.sin(T*2+x)*3}) scale(${s})">`;
  for(let i=0;i<n;i++)g+=`<g transform="translate(${-150+i*(300/(n-1||1))},0)">${SURV(i,{x:0,y:80,s:.34,noLegs:true,sad:i%2,arms:[30,30]})}</g>`;
  g+=`<path d="M-260 -10 L260 -10 L210 60 L-210 60Z" fill="#e8e1d0" ${sw(9)}/><path d="M-250 5 H250" stroke="#d08a1a" stroke-width="10"/>`;return g+'</g>'}
function usStar(x,y,r){let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;p+=(i?'L':'M')+(x+Math.cos(a)*rr)+' '+(y+Math.sin(a)*rr)}return `<circle cx="${x}" cy="${y}" r="${r*1.25}" fill="#1a3a8a" ${sw(5)}/><path d="${p}Z" fill="#fff"/>`}
function b24(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${bomber(0,0,1,0,0)}${usStar(85,-230,40)}${usStar(85,230,40)}</g>`}
function bombFall(x,y0,y1,p){if(p<=0||p>=1)return'';const y=y0+(y1-y0)*ei(p);return `<g transform="translate(${x},${y}) rotate(90)"><path d="M-40 -16 L30 -16 Q50 0 30 16 L-40 16Z" fill="#3a3a40" ${sw(5)}/><path d="M-40 -16 L-60 -30 L-60 30 L-40 16" fill="#5a5a60" ${sw(4)}/></g>`}
function splashUp(x,y,p,s=1){if(p<=0||p>=1)return'';return `<path d="M${x-80*s} ${y} Q${x-40*s} ${y-400*s*Math.sin(p*Math.PI)} ${x} ${y-460*s*Math.sin(p*Math.PI)} Q${x+40*s} ${y-400*s*Math.sin(p*Math.PI)} ${x+80*s} ${y}Z" fill="#e8f6ff" opacity="${1-p*.6}" ${sw(5)}/>`}
function frShip(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-380 -50 L380 -50 L320 70 L-330 70Z" fill="#7a8a9a" ${sw(9)}/><rect x="-140" y="-170" width="260" height="120" fill="#9aa8b6" ${sw(7)}/><rect x="0" y="-280" width="50" height="110" fill="#5a6a7a" ${sw(6)}/><g transform="translate(-330,-200)"><path d="M0 0 V150" ${sw(6)}/><rect x="0" y="0" width="120" height="80" fill="#fff" ${sw(5)}/><rect x="0" y="0" width="40" height="80" fill="#1a3a8a"/><rect x="80" y="0" width="40" height="80" fill="${RED}"/></g></g>`}

const SCENES=[
 {at:0,cam:[[0,1.2,540,1380],[2.2,1.08,540,1340],[4.4,1.15,540,1360]],draw:(lt)=>{let s=sky('g_dawn')+sun(820,1060,90)+seaSurface(1180)+liner(230,1170,.55,{tilt:-12,fire:.7});
   s+=uboat(600,1440,.95,0,{flag:1,deck:5});
   s+=CREW({x:880,y:1560,s:.55,arms:[150,150],elbows:[40,40]})+swimmer(760,1600,.9,1)+swimmer(440,1700,.9,2)+boat(260,1660,.55,3,-5);
   return s}},
 {at:TW('Septiembre')-.08,tr:'iris',cam:[[0,1.0,540,1150],[3.2,1.08,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(90,1000,2)+moon(820,560,70)+seaSurface(1300,1)+liner(1100-lt*120,1300,.7,{lit:1});
   return s+sticker(540,780,'SEPTIEMBRE DE 1942',96,YEL,OUT,-3,(lt-.2)/.3)+sticker(540,940,'OCÉANO ATLÁNTICO',70,'#fff',OUT,3,(lt-(TW('Atlántico')-TW('Septiembre')))/.3)}},
 {at:TW('capitán')-.25,tr:'zoom',cam:[[0,1.25,540,1300],[1.8,1.1,540,1280]],draw:(lt)=>{let s=sky('g_wall')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+`<rect x="460" y="300" width="60" height="900" fill="#4e565f" ${sw(8)}/>`;
   s+=HART({x:540,y:1900,s:1.0,eyes:'squint',arms:[160,160],elbows:[130,130]})+`<rect x="400" y="1260" width="280" height="80" rx="20" fill="#3a3a40" ${sw(7)}/>`;
   return s+sticker(540,1660,'WERNER HARTENSTEIN',84,YEL,OUT,-3,(lt-.4)/.3)}},
 {at:TW('torpedea')-.15,tr:'flash',cam:[[0,1.0,540,1200],[1.2,1.1,600,1200],[2.6,1.0,540,1200]],draw:(lt)=>{let s=sky('g_night')+stars(60,1000,4)+seaSurface(1260,1);
   const hit=1.0;s+=liner(640,1270,.75,{lit:1,fire:lt>hit?eo((lt-hit)/.6):0,tilt:lt>hit?-eo((lt-hit)/2)*6:0});
   if(lt<hit){const tx=-100+lt/hit*620;s+=`<path d="M-100 1420 L${tx} 1380" stroke="#e8f6ff" stroke-width="10" stroke-dasharray="20 12"/><rect x="${tx-60}" y="1366" width="90" height="28" rx="14" fill="#4a4a52" ${sw(5)}/>`}
   else s+=burst(520,1250,260*eo((lt-hit)/.4),'#ffb040',16,T)+`<circle cx="520" cy="1250" r="${200*eo((lt-hit)/.4)}" fill="#fff36b" opacity="${1-cl((lt-hit)/.8)}"/>`;
   return s+stamp(540,1660,'¡TORPEDO!',(lt-hit)/.3,RED,110,-6)}},
 {at:TW('Pero')-.1,tr:'iris',cam:[[0,1.0,540,1250],[2,1.12,540,1350],[3.2,1.12,540,1350]],draw:(lt)=>{let s=sky('g_night')+stars(60,900,5)+seaSurface(1180,1)+uboat(760,1200,.6,0);
   s+=`<g transform="translate(800,1060)">${head({skin:'#f0c4a0',hat:'officer',hatc:'#f2f2ee',shock:.5,noBlink:true})}</g>`.replace('translate(800,1060)','translate(800,1150) scale(.3)');
   for(let i=0;i<4;i++)s+=swimmer(150+i*150,1450+(i%2)*120,.85,i);
   const g=TW('gritos')-TW('Pero')+.1;s+=bubble(260,1180,'¡AIUTO!',(lt-g)/.3,66,'left')+bubble(560,1320,'¡AIUTO!',(lt-g-.3)/.3,56,'left');
   return s+sticker(540,1700,'GRITOS EN ITALIANO',84,YEL,OUT,-3,(lt-(TW('italiano')-TW('Pero')+.1))/.3)}},
 {at:TW('bordo')-.25,tr:'slide',cam:[[0,1.0,540,1250],[3,1.06,540,1280]],draw:(lt)=>{let s=sky('g_storm')+`<rect x="-200" y="900" width="1500" height="1500" fill="#3a3a44"/>`+floor(1620,'g_wood');
   for(let i=0;i<5;i++)s+=SURV(i%2,{x:120+i*210,y:1880,s:.55,sad:1,coat:'#8a7a5a',arms:[20,20]});
   const a=TW('Sus')-TW('bordo')+.25;
   return s+counterBox(540,1120,(v=>v>=1000?Math.floor(v/1000)+'.'+String(v%1000).padStart(3,'0'):String(v))(Math.round(eo((lt-.2)/1)*2000)),'PRISIONEROS ITALIANOS',cl(lt/.3))+sticker(540,1660,'¡SUS PROPIOS ALIADOS!',84,RED,'#fff',-3,(lt-a)/.3)}},
 {at:TW('también')-.25,tr:'iris',cam:[[0,1.15,540,1450],[2,1.05,540,1400]],draw:(lt)=>{let s=sky('g_night')+stars(60,900,7)+seaSurface(1300,1)+boat(540,1500,1.9,3,0);
   s+=person({x:880,y:1560,s:.6,skin:'#f2cfae',hair:'#5a3a22',hs:'long',fem:1,coat:'#3a6ad0',cs:'sweater',noLegs:true,sad:1,arms:[30,30]});
   return s+sticker(540,820,'MUJERES Y NIÑOS',100,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('Así')-.15,tr:'zoom',cam:[[0,1.3,540,1300],[2.4,1.05,540,1250],[4.4,1.0,540,1150]],draw:(lt)=>{const up=TW('sale')-TW('Así')+.15;let s;
   if(lt<up){s=sky('g_wall')+`<circle cx="540" cy="1250" r="560" fill="url(#g_spot)"/>`+HART({x:540,y:1900,s:1.0,grit:1,arms:[20,20]});return s+stamp(540,1660,'ALGO QUE NADIE HACE',(lt-.6)/.3,'#2a9a4a',80,-6)}
   const u=eo((lt-up)/1.6);s=sky('g_dawn')+sun(820,1000,90)+seaSurface(1160)+`<g transform="translate(0,${(1-u)*300})">${uboat(540,1200,.85,0)}</g>`+bubblesUp(200,900,1150,1500,16,3);
   return s+sticker(540,820,'¡SALE A LA SUPERFICIE!',84,YEL,OUT,-3,(lt-up-.2)/.3)}},
 {at:TW('Doscientas')-.15,tr:'flash',cam:[[0,1.15,540,1250],[1.8,.92,600,1250],[3.6,.95,600,1250]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.8,4,14,3)+seaSurface(1240)+uboat(420,1280,.9,0,{deck:9});
   const r=TW('cuatro')-TW('Doscientas')+.15;for(let k=0;k<4;k++){if(lt>r+k*.15)s+=`<path d="M${-30} 1290 L${-110-k*0} ${1390+k*90}" stroke="#d8c8a0" stroke-width="5"/>`}
   if(lt>r)for(let k=0;k<4;k++)s+=boat(1000-k*0+ (k%2)*150,1420+k*100,.5,3,0);
   return s+counterBox(540,980,'200','EN LA CUBIERTA',cl((lt-.2)/.3))+sticker(540,1700,'+ 4 BOTES REMOLCADOS',76,YEL,OUT,-3,(lt-r)/.3)}},
 {at:TW('Manda')-.2,tr:'slide',cam:[[0,1.1,540,1300],[3.6,1.0,540,1250]],draw:(lt)=>{let s=sky('g_wall')+lampCone(540,240,560,.6)+floor(1620,'g_wood');
   s+=`<rect x="140" y="1260" width="360" height="300" rx="16" fill="#5a5a50" ${sw(8)}/>${[0,1,2].map(i=>`<circle cx="${220+i*100}" cy="1330" r="30" fill="#2a2a2a" ${sw(5)}/>`).join('')}<rect x="180" y="1420" width="280" height="80" fill="#1a3a2a" ${sw(5)}/>`;
   s+=CREW({x:330,y:1900,s:.7,hat:'cap',arms:[40,90],elbows:[60,60]});
   s+=paper(780,1250,420,420,4,[.9,.8,.9,.7],'SIN CIFRAR',RED,1)+txt(780,1330,'I WILL NOT',52,OUT,'Anton',0)+txt(780,1400,'ATTACK...',52,OUT,'Anton',0);
   for(let i=0;i<3;i++){const u=((T*.8+i/3)%1);s+=`<circle cx="330" cy="1000" r="${60+u*400}" fill="none" stroke="#fff36b" stroke-width="8" opacity="${1-u}"/>`}
   return s+sticker(540,820,'MENSAJE EN INGLÉS',96,YEL,OUT,-3,(lt-(TW('inglés')-TW('Manda')+.2))/.3)}},
 {at:TW('cuelga')-.4,tr:'zoom',cam:[[0,1.4,640,1050],[1.6,1.0,540,1150]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.8,4,14,5)+seaSurface(1300)+uboat(540,1340,1.1,0,{flag:1,deck:6});
   return s+sticker(540,1700,'BANDERA DE LA CRUZ ROJA',72,'#fff',RED,-3,(lt-.6)/.3)}},
 {at:TW('Otros')-.15,tr:'slide',cam:[[0,1.0,540,1200],[1.8,1.05,540,1220]],draw:(lt)=>{let s=sky('g_day')+clouds(300,'#fff',.8,4,14,7)+seaSurface(1200);
   s+=uboat(300,1300,.5,0,{flag:1,deck:4})+uboat(820,1380,.45,0,{num:'U-506',deck:3})+uboat(480,1560,.5,0,{num:'U-507',deck:4})+boat(900,1640,.45,3,4);
   return s+sticker(540,820,'MÁS SUBMARINOS AYUDAN',80,YEL,OUT,-3,(lt-.3)/.3)}},
 {at:TW('cuarto')-.35,tr:'iris',cam:[[0,1.0,540,1100],[2.6,1.06,540,1150]],draw:(lt)=>{let s=sky('g_day')+clouds(320,'#fff',.8,5,30,9)+seaSurface(1400)+uboat(540,1460,.6,0,{flag:1,deck:5});
   const u=eo(lt/2.4);s+=b24(1300-u*900,620+u*200,.55,-8);
   return s+sticker(540,1700,'BOMBARDERO AMERICANO',80,'#1a3a8a','#fff',-3,(lt-(TW('bombardero')-TW('cuarto')+.35))/.3)+sticker(240,820,'DÍA 4',100,YEL,OUT,4,(lt-.2)/.3)}},
 {at:TW('La')-.15>TW('cuarto')?TW('La')-.15:TW('Cruz',1)-.3,tr:'flash',cam:[[0,1.0,540,1150],[1.4,1.1,540,1250],[2.6,1.0,540,1200]],draw:(lt)=>{let s=sky('g_storm')+seaSurface(1300)+uboat(560,1360,.7,0,{flag:1,deck:5})+boat(220,1560,.5,3,-4)+boat(880,1600,.5,3,4);
   s+=b24(540-lt*200,560,.5,0);const a=TW('ataca',1)-TW('Cruz',1)+.3-.4;
   for(let k=0;k<3;k++){s+=bombFall(380+k*180,700,1380,(lt-a-k*.2)/.6)+splashUp(380+k*180,1380,(lt-a-.6-k*.2)/1.0,.8)}
   return s+stamp(540,1700,'¡Y AUN ASÍ ATACA!',(lt-a-.3)/.3,RED,92,-6)}},
 {at:TW('Mándaselo')-.1,tr:'iris',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_dawn')+rays(540,1100,'#fff',.15,16,T*.3);s+=phone(320,1180,.95,lt/.35,'ENVIAR');
   s+=person({x:800,y:1820,s:.85,skin:'#e3b48e',hair:'#2a1a12',hs:'long',fem:1,coat:'#6a3ad0',cs:'sweater',shock:1,arms:[150,150],elbows:[20,20],noBlink:true});
   return s+sticker(800,830,'NO SE LO VA A CREER',60,YEL,OUT,4,(lt-.5)/.3)}},
 {at:TW('Llegaron')-.15,tr:'slide',cam:[[0,1.0,540,1200],[3,1.06,540,1220]],draw:(lt)=>{let s=sky('g_dawn')+sun(540,1150,110)+rays(540,1150,'#fff',.15,16,T*.2)+seaSurface(1300)+frShip(700-lt*40,1330,.85)+boat(240,1520,.5,4,-3)+boat(560,1640,.45,3,3);
   return s+counterBox(540,1020,'+'+(v=>v>=1000?'1.000':String(v))(Math.round(eo((lt-.4)/1.2)*1000)),'SE SALVARON',cl((lt-(TW('mil',1)-TW('Llegaron')))/.3))+sticker(540,1720,'BARCOS FRANCESES',84,'#fff',OUT,-3,(lt-.2)/.3)}},
 {at:TW('desde')-.4,tr:'zoom',cam:[[0,1.15,540,1300],[3.6,1.05,540,1260]],draw:(lt)=>{let s=sky('g_wallw')+lampCone(540,240,560,.6)+`<rect x="-200" y="1500" width="1500" height="900" fill="#5a3a26" ${sw(10)}/>`;
   s+=person({x:540,y:1560,s:.9,skin:'#f0c8a8',hair:'#c8c8c8',hs:'short',hat:'officer',hatc:'#2a2a32',coat:'#2a2a32',cs:'uniform',shirt:'#e8e8e8',pants:'#2a2a32',angry:1,arms:[20,110],elbows:[10,60],handR:`<g transform="translate(0,140)">${stampTool()}</g>`});
   s+=paper(540,1720,460,240,-2,[.9,.7],'ORDEN',RED,1);
   return s+sticker(540,820,'ALMIRANTE DÖNITZ',96,YEL,OUT,-3,(lt-(TW('almirante')-TW('desde')+.4))/.3)+stamp(540,1700,'PROHIBIDO RESCATAR',(lt-(TW('prohibió')-TW('desde')+.4))/.3,RED,72,-6)}},
 {at:TW('habrías')-.45,tr:'flash',cam:[[0,1,540,1000],[2,1.05,540,1000]],draw:(lt)=>{let s=sky('g_night')+stars(60,1300,4)+seaSurface(1700,1)+uboat(540,1740,.5,0,{flag:1});s+=choice(540,760,'RESCATARLOS','IRTE',(lt-.3)/.3,96);return s}},
];
