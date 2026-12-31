// PV138 · ¿Chica joven o anciana? «My Wife and My Mother-in-Law», W. E. Hill, revista Puck, 6-11-1915 (figura ambigua).
// Nicholls, Churches y Loetscher 2018, Scientific Reports 8:13837 (Flinders University): ~400 adultos; los jóvenes tendían a ver antes a la joven y los mayores a la anciana
// (sesgo de edad propio). Matiz posterior: Manea et al. 2021, Sci. Rep. 11:8909 (el sesgo afecta al juicio de la edad).
const CHIP='PASÓ DE VERDAD · TEST';
const A=i=>WORDS[i].s;
const KEY=['joven…','anciana?','Decídelo','ya.','mismo','dibujo.','oreja','ojo','barbilla,','nariz.','collar,','boca.','William Hill','1915.','2018,','400','curioso:','jóvenes','chica…','mayores,','anciana.','Mándaselo','grupo','familia…','qué','primero.'];
const HOOK={end:A(8)-.05,y:90,lines:[['¿UNA CHICA JOVEN',WHITE,104],['O UNA ANCIANA?',YEL,116]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[[A(10),.3,10],[A(53),.3,8]];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
function bg(c='#2a2140'){return `<rect x="-900" y="-900" width="2900" height="3800" fill="${c}"/>`}
function tag(x,y,t,size=74,col=YEL,rot=-6,p=1){return sticker(x,y,t,size,col,OUT,rot,p)}
function card(x,y,s,mode=0,hi=''){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-590" width="840" height="1180" rx="30" fill="#f6efe0" ${sw(12)}/>${hillFig(-390,-460,1.0,mode,hi)}</g>`}
const BIG=(mode=0,hi='')=>card(540,1150,1,mode,hi);
const HOOKSC=(lt)=>bg('#183a5c')+rays(540,1150,'#fff6c8',.08,16,T*.15)+card(540,1180,.92,0,'');
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(8)-.2,1.04,540,1150]],draw:(lt)=>HOOKSC(lt)},
 // Decídelo ya.
 {at:A(8)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(10)-A(8),1.03,540,1150]],draw:(lt)=>bg('#2a2140')+card(540,1080,.86,0,'')+sticker(280,1720,'JOVEN',92,'#3aa0ff','#fff',-6,lt/.25)+sticker(800,1720,'ANCIANA',92,RED,'#fff',6,(lt-.15)/.25)},
 // Es el mismo dibujo.
 {at:A(10)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(14)-A(10),1.04,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.1,16,T*.2);
   s+=card(285,1120,.56,1,'')+card(795,1120,.56,2,'');
   s+=tag(285,1450,'JOVEN',76,'#3aa0ff',-4,(lt-.1)/.3)+tag(795,1450,'ANCIANA',76,'#ff8a8a',4,(lt-.3)/.3);
   return s+UST(540,1620,'¡EL MISMO!',cl((lt-(A(12)-A(10)))/.3),RED,110,-6)}},
 // La oreja de la chica es el ojo de la anciana.
 {at:A(14)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[.6,1.7,600,1150],[A(25)-A(14),1.75,600,1150]],draw:(lt)=>{const old=lt>A(21)-A(14);let s=bg('#183a5c')+BIG(old?2:1,'oreja');
   return s+(old?tag(780,1000,'OJO',74,'#ff8a8a',6,(lt-(A(21)-A(14)))/.25):tag(780,1000,'OREJA',74,'#3aa0ff',-6,(lt-(A(15)-A(14)))/.25))}},
 // Su barbilla, la nariz.
 {at:A(25)-.08,tr:'slide',cam:[[0,1.6,380,1180],[A(29)-A(25),1.65,380,1180]],draw:(lt)=>{const old=lt>A(28)-A(25);let s=bg('#2a2140')+BIG(old?2:1,'barbilla');
   return s+(old?tag(300,1440,'NARIZ',74,'#ff8a8a',6,(lt-(A(28)-A(25)))/.25):tag(300,1440,'BARBILLA',70,'#3aa0ff',-6,(lt-(A(26)-A(25)))/.25))}},
 // Y su collar, la boca.
 {at:A(29)-.08,tr:'slide',cam:[[0,1.6,520,1300],[A(34)-A(29),1.65,520,1300]],draw:(lt)=>{const old=lt>A(32)-A(29);let s=bg('#3a2a5a')+BIG(old?2:1,'collar');
   return s+(old?tag(560,1520,'BOCA',74,'#ff8a8a',6,(lt-(A(32)-A(29)))/.25):tag(560,1520,'COLLAR',74,'#3aa0ff',-6,(lt-(A(30)-A(29)))/.25))}},
 // Lo publicó el dibujante William Hill en 1915.
 {at:A(34)-.08,tr:'iris',cam:[[0,1.0,540,1150],[A(41)-A(34),1.05,540,1150]],draw:(lt)=>{let s=bg('#7a5a3a');
   s+=`<g transform="rotate(-3 540 1150)"><rect x="150" y="640" width="780" height="1060" fill="#f6efe0" ${sw(10)}/>${txt(540,760,'PUCK',110,RED,'Anton',0)}<path d="M190 790 H890" ${sw(6)}/>${txt(540,1640,'MY WIFE AND MY MOTHER-IN-LAW',40,OUT,'Anton',0)}</g>`;
   s+=card(540,1200,.62,0,'');
   return s+counterBox(540,1860,'1915','',cl((lt-(A(40)-A(34)))/.3),YEL)+tag(540,560,'W. E. HILL',70,YEL,-4,(lt-(A(37)-A(34)))/.3)}},
 // Y en 2018, un estudio con casi 400 personas vio algo curioso:
 {at:A(41)-.08,tr:'flash',cam:[[0,1.0,540,1150],[A(53)-A(41),1.05,540,1150]],draw:(lt)=>{let s=bg('#183a5c');
   const C=['#f1c4a0','#c98a5a','#e9b48c','#8a5a3a','#f1c4a0','#e9b48c','#c98a5a','#f1c4a0','#8a5a3a'],H=['#3b2a22','#1a1a1a','#e8e8e8','#1a1a1a','#d8b04a','#a05a2a','#e8e8e8','#1a1a1a','#3b2a22'];
   for(let i=0;i<9;i++){const x=220+(i%3)*320,y=1060+Math.floor(i/3)*250;s+=efc(x,y,.48,{skin:C[i],hair:H[i],coat:['#3aa0ff','#9b6bff','#2a8a4a','#ff9a5a','#e8443a'][i%5],fem:i%2,grey:H[i]==='#e8e8e8',m:'o'})}
   s+=sticker(540,740,'2018',110,WHITE,OUT,-5,(lt-.2)/.3);
   return s+counterBox(540,1760,'400','PERSONAS',cl((lt-(A(48)-A(41)))/.3),YEL)}},
 // los más jóvenes tendían a ver primero a la chica… y los mayores, a la anciana.
 {at:A(53)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(69)-A(53),1.04,540,1150]],draw:(lt)=>{let s=bg('#2a2140')+`<path d="M540 640 V1800" stroke="#fff" stroke-width="8" stroke-dasharray="30 20" opacity=".4"/>`;
   s+=efc(280,1480,.75,{skin:'#f1c4a0',hair:'#d8b04a',coat:'#3aa0ff',fem:1,m:'smile'})+card(280,900,.42,lt>A(58)-A(53)?1:0,'');
   const on=lt>A(64)-A(53);s+=efc(800,1480,.75,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1,m:on?'smile':'flat'})+card(800,900,.42,on?2:0,'');
   s+=tag(280,1690,'JÓVENES',70,'#3aa0ff',-4,(lt-(A(55)-A(53)))/.3)+tag(800,1690,'MAYORES',70,'#ff8a8a',4,(lt-(A(65)-A(53)))/.3);
   return s}},
 // Mándaselo al grupo de la familia… y que cada uno diga qué ve primero.
 {at:A(69)-.08,tr:'iris',cam:[[0,1,540,1200],[A(80)-A(69),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   const F=[{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1},{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1},{skin:'#f1c4a0',hair:'#a05a2a',coat:'#e8443a'}];
   F.forEach((f,i)=>{s+=efc(200+i*340,1440,.78,Object.assign({},f,{m:lt>A(77)-A(69)?'o':'smile'}))});
   s+=sticker(540,1820,'¿QUÉ VES PRIMERO?',76,YEL,OUT,-3,(lt-(A(76)-A(69)))/.3);
   return s+phone(540,880,.55,lt/.35,'ENVIAR')}},
 // qué ve primero → bucle
 {at:A(80)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[3,1.03,540,1150]],draw:(lt)=>HOOKSC(lt)},
];
