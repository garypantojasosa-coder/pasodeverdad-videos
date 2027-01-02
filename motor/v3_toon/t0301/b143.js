// PV143 · ¿Aguantas 10 segundos a la pata coja? Araujo, Myers et al., «Successful 10-second one-legged stance performance predicts survival
// in middle-aged and older individuals», Br J Sports Med 2022;56:975-980 (1.702 personas de 51 a 75 años, CLINIMEX, Brasil): 20,5 % no lo consiguió;
// 54 % entre 71 y 75 años (~37 % de 66 a 70); seguimiento medio 7 años, riesgo de muerte por cualquier causa +84 % ajustado por edad, sexo y enfermedades.
// Estudio observacional: no demuestra causa. Protocolo: pie libre apoyado detrás de la otra pierna, brazos a los lados, mirada al frente. Universidad de Bristol (nota de prensa 2022), AARP.
const CHIP='PASÓ DE VERDAD · RETO';
const KEY=['10','segundos','pata','coja?','pie','detrás','brazos','mirada','¡ya!','1.700','50','75','1','5','llegó.','70,','mitad.','¡10!','¿Has','llegado?','doble','riesgo','Mándaselo','padres…','hoy.','¿Tú','llegas?','Otra','vez.'];
const HOOK={end:A(7)-.05,y:90,lines:[['¿AGUANTAS 10 SEGUNDOS',WHITE,96],['A LA PATA COJA?',YEL,132]]};
SHAKES=[[A(20),.3,10],[A(46),.35,12]];
const T0=WORDS[20].e, T10=WORDS[46].s;
// persona a la pata coja (de frente): wob = tambaleo 0..1, fall = se cae (0..1)
function oneLeg(x,y,s,o={}){const wb=(o.wob||0)*(Math.sin(T*3.1+x)*6+Math.sin(T*7.3)*2.5),fl=(o.fall||0);const rot=wb+fl*28;
  const pants=o.pants||'#2c3550',sk=o.skin||'#f1c4a0';
  let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="-40" cy="6" rx="110" ry="20" fill="#000" opacity=".22"/><g transform="rotate(${rot} -42 0)">`;
  // pierna levantada (detrás): muslo hacia el lado, espinilla cruzando por detrás
  g+=`<path d="M20 -205 L70 -112 L104 -120 L58 -214Z" fill="${pants}" ${sw(8)}/><path d="M70 -112 L-18 -70 L-8 -40 L96 -96Z" fill="${pants}" ${sw(8)}/><path d="M-30 -86 Q-52 -74 -40 -48 L-4 -56Z" fill="${o.shoes||'#2a1d18'}" ${sw(7)}/>`;
  // pierna de apoyo
  g+=`<path d="M-75 -210 L-68 -18 L-18 -18 L-12 -210Z" fill="${pants}" ${sw(8)}/><path d="M-82 -22 Q-80 -50 -40 -42 L-6 -40 Q12 -38 10 -4 L-84 -4Z" fill="${o.shoes||'#2a1d18'}" ${sw(7)}/>`;
  g+=person(Object.assign({},o,{x:0,y:0,s:1,noLegs:true,arms:o.arms||[6,6],elbows:[4,4],shock:o.shock||0,jump:false}));
  return g+'</g></g>'}
// cronómetro: sec 0..10
function stopw(x,y,s,sec,lab=true){const u=cl(sec/10);const r=150;const a=u*Math.PI*2;const ex=Math.sin(a)*r,ey=-Math.cos(a)*r;const done=sec>=10;
  let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-34" y="-232" width="68" height="60" rx="12" fill="#9aa6bd" ${sw(8)}/><circle cx="0" cy="0" r="200" fill="${done?'#2a9a4a':'#fffdf6'}" ${sw(12)}/><circle cx="0" cy="0" r="${r}" fill="none" stroke="#e5e0d0" stroke-width="40"/>`;
  if(u>0.001)g+=`<path d="M0 ${-r} A${r} ${r} 0 ${u>.5?1:0} 1 ${u>=.999?-0.1:ex} ${u>=.999?-r:ey}" fill="none" stroke="${done?'#fff36b':RED}" stroke-width="40" stroke-linecap="round"/>`;
  g+=txt(0,58,String(Math.min(10,Math.floor(sec))),170,done?'#fff':OUT,'Anton',0);
  return g+'</g>'}
const el=()=>cl(T-T0,0,10);
const TIMER=(x=870,y=1500,s=.62)=>T>T0-.05?stopw(x,y,s,el()):'';
function crowd(lt,fallers,n=20,cols=5){let s='';const SK=['#f1c4a0','#c98a5a','#e9b48c','#8a5a3a'],CO=['#3aa0ff','#9b6bff','#2a8a4a','#ff9a5a','#e8443a'];
  for(let i=0;i<n;i++){const x=150+(i%cols)*195,y=1300+Math.floor(i/cols)*225;const f=fallers.includes(i)?cl(lt):0;
    if(f>0)s+=`<circle cx="${x-10}" cy="${y-120}" r="92" fill="${RED}" opacity="${.35*f}"/>`;
    s+=oneLeg(x,y,.36,{skin:SK[i%4],coat:CO[i%5],hair:['#3b2a22','#1a1a1a','#e8e8e8','#d8b04a'][(i+1)%4],fem:i%2,wob:1,fall:f})}return s}
const HOOKSC=(lt)=>bg('#2a4a7a')+rays(540,1250,'#fff6c8',.12,16,T*.2)+floor(1640)+oneLeg(470,1640,1.35,Object.assign({},ME,{wob:1,arms:[8,8],noBlink:true}))+stopw(860,1180,.62,lt<.9?lt*11:10);
const SCENES=[
 {at:0,cam:[[0,1.0,540,1150],[A(7)-.2,1.05,540,1170]],draw:(lt)=>HOOKSC(lt)},
 // Un pie detrás de la otra pierna, brazos abajo, mirada al frente.
 {at:A(7)-.08,tr:'zoom',cam:[[0,1.0,540,1150],[A(19)-A(7),1.06,540,1200]],draw:(lt)=>{let s=bg('#24364a')+floor(1640);
   s+=oneLeg(540,1640,1.35,{skin:'#c98a5a',hair:'#1a1a1a',coat:'#9b6bff',fem:1,wob:.4});
   s+=arrow([860,1380],[620,1520],cl(lt/.3))+tag(830,1330,'PIE DETRÁS',70,YEL,-5,lt/.3);
   const l2=lt-(A(14)-A(7)),l3=lt-(A(16)-A(7));
   s+=tag(250,1120,'BRAZOS ABAJO',62,WHITE,4,l2/.3)+tag(540,760,'MIRADA AL FRENTE',80,YEL,-3,l3/.3);
   if(l3>0)s+=`<path d="M600 730 H980" stroke="${YEL}" stroke-width="0"/>`;
   return s}},
 // Empieza… ¡ya!
 {at:A(19)-.08,tr:'flash',cam:[[0,1.15,540,1200],[A(21)-A(19),1.0,540,1150]],draw:(lt)=>{let s=bg('#3a2a5a')+rays(540,1150,'#fff6c8',.16,18,T*.5)+floor(1640);
   s+=oneLeg(330,1640,1.1,Object.assign({},ME,{wob:1}))+stopw(780,1200,.9,Math.max(0,T-T0));
   return s+(T>T0-.35?UST(540,1720,'¡YA!',cl((T-T0+.35)/.2),RED,170,-8):'')}},
 // Mientras aguantas: en un estudio con 1.700 personas de 50 a 75 años, 1 de cada 5 no llegó.
 {at:A(21)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(40)-A(21),1.05,540,1160]],draw:(lt)=>{let s=bg('#1d2a4a');
   const lf=lt-(A(38)-A(21));s+=crowd(lf/.5,[2,6,13],15);
   s+=sticker(540,780,'1.700 PERSONAS · 50-75 AÑOS',70,YEL,OUT,-3,(lt-(A(27)-A(21)))/.3);
   s+=lf>-.6?UST(540,1370,'1 DE CADA 5 NO LLEGÓ',cl((lf+.6)/.25),RED,84,-4):'';
   return s+TIMER(910,1790,.36)}},
 // Con más de 70, la mitad.
 {at:A(40)-.08,tr:'zoom',cam:[[0,1.08,540,1200],[A(46)-A(40),1.0,540,1150]],draw:(lt)=>{let s=bg('#3a1a2a')+floor(1640);
   const f=cl((lt-(A(44)-A(40)))/.5);
   s+=oneLeg(300,1770,.82,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1,wob:1});
   s+=oneLeg(720,1770,.82,{skin:'#c98a5a',hair:'#e8e8e8',coat:'#ff9a5a',fem:1,grey:1,wob:1,fall:f,shock:f});
   s+=sticker(540,770,'+70 AÑOS',100,YEL,OUT,-4,lt/.3)+tag(540,930,'¡LA MITAD!',90,WHITE,4,(lt-(A(44)-A(40)))/.3);
   return s+TIMER(930,1040,.42)}},
 // ¡10! ¿Has llegado?
 {at:A(46)-.08,tr:'flash',cam:[[0,1.2,540,1200],[A(49)-A(46),1.0,540,1150]],draw:(lt)=>{let s=bg('#2a6a3a')+rays(540,1150,'#fff6c8',.2,18,T*.6)+floor(1640);
   s+=stopw(540,870,.62,10)+oneLeg(540,1790,.55,Object.assign({},ME,{wob:.3,arms:[120,120]}));
   const pc=(lt-(A(47)-A(46)))/.3;return s+sticker(320,1170,'SÍ',110,'#3aa0ff','#fff',-6,pc,240)+sticker(760,1170,'NO',110,RED,'#fff',5,cl(pc-.2),240)}},
 // Los que no aguantaban tenían casi el doble de riesgo de morir en los años siguientes.
 {at:A(49)-.08,tr:'slide',cam:[[0,1.0,540,1150],[A(65)-A(49),1.05,540,1150]],draw:(lt)=>{let s=bg('#24364a');
   const g=eo(cl((lt-(A(54)-A(49)))/.8));const base=1620,h1=300,h2=300+g*252;
   s+=`<rect x="200" y="${base-h1}" width="260" height="${h1}" rx="14" fill="#3aa0ff" ${sw(9)}/><rect x="620" y="${base-h2}" width="260" height="${h2}" rx="14" fill="${RED}" ${sw(9)}/><path d="M120 ${base} H960" ${sw(12)}/>`;
   s+=txt(330,base+80,'AGUANTAN',54,WHITE,'Anton',12)+txt(750,base+80,'NO AGUANTAN',54,WHITE,'Anton',12);
   s+=oneLeg(330,base-h1-10,.32,{wob:.2,coat:'#3aa0ff'})+oneLeg(750,base-h2-10,.32,{wob:1,fall:.5,coat:'#ff9a5a'});
   s+=sticker(540,800,'CASI EL DOBLE DE RIESGO',78,YEL,OUT,-3,(lt-(A(55)-A(49)))/.3);
   return s+txt(540,1780,'ESTUDIO OBSERVACIONAL (BR J SPORTS MED 2022)',30,'#cfd6e6','Archivo Black',0)+txt(540,1825,'NO ES UN DIAGNÓSTICO',30,'#cfd6e6','Archivo Black',0)}},
 // Mándaselo a tus padres… y que lo prueben hoy.
 {at:A(65)-.08,tr:'iris',cam:[[0,1,540,1200],[A(74)-A(65),1.04,540,1200]],draw:(lt)=>{let s=bg('#1d1830')+stars(40,700,6);
   s+=phone(540,980,.62,lt/.35,'ENVIAR');
   s+=efc(300,1500,.55,{skin:'#e9b48c',hair:'#e8e8e8',coat:'#2a8a4a',grey:1,m:'smile'})+efc(780,1500,.55,{skin:'#e9b48c',hair:'#b0b0b0',coat:'#e8443a',fem:1,grey:1,m:'o'});
   return s+sticker(540,1760,'A TUS PADRES',96,YEL,OUT,-3,(lt-(A(67)-A(65)))/.3)+tag(540,760,'¡QUE LO PRUEBEN HOY!',70,WHITE,3,(lt-(A(72)-A(65)))/.3)}},
 // ¿Tú llegas? Otra vez. → bucle
 {at:A(74)-.06,tr:'zoom',cam:[[0,1.0,540,1150],[4,1.04,540,1160]],draw:(lt)=>HOOKSC(lt)+UST(540,1770,'¡OTRA VEZ!',cl((lt-(A(76)-A(74)))/.3),RED,110,-6)},
];
