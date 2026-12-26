// PV124 · «Lilac chaser» (Jeremy Hinton, ~2005; nombre de Michael Bach): 12 discos lilas borrosos en círculo, se apaga uno tras otro (~8 por segundo).
// Mirando la cruz fija: (1) hueco que gira (fenómeno phi), (2) disco VERDE que gira = post-imagen del color complementario (proceso oponente),
// (3) los discos lilas desaparecen (desvanecimiento de Troxler: lo borroso y quieto en la periferia se deja de ver si no mueves los ojos).
// Fuentes: Wikipedia «Lilac chaser»; Michael Bach, «Optical Illusions & Visual Phenomena» (michaelbach.de/ot/col-lilacChaser); Live Science «The most amazing optical illusions».
const CHIP='PASÓ DE VERDAD · TU CEREBRO';
const A=i=>WORDS[i].s;
const KEY=['nada','verde.','cruz','centro…','muevas','ojos.','mirando.','punto','verde','vueltas?','rosas','desaparecer…','existe.','apaga,','cansado','contrario.','borroso,','cerebro','ver.','niños…','color'];
const HOOK={end:A(7)-.05,y:90,lines:[['AQUÍ NO HAY',WHITE,110],['NADA VERDE',YEL,150]]};
var LOOPFIN=true;
const FINALE={bubble:'¡Sígueme!',stamp:'VERIFICADO'};
SHAKES=[];
function finale(lt){const sc=SCENES[SCENES.length-1];const V=WORDS[WORDS.length-1].e+.25;const l=V-sc.at+lt;const c=camAt(sc,l,3);UIBUF=[];UIMODE=true;const dr=sc.draw(l);UIMODE=false;return `<g transform="translate(540,960) scale(${c[1]}) translate(${-c[2]},${-c[3]})">${dr}</g>`+UIBUF.join('')}
function UST(x,y,t,p,col,size,rot){UIBUF.push(stamp(x,y,t,p,col,size,rot));return ''}
const FX=540,FY=1150,R=330;
function lilac(t){let s=`<defs><filter id="lb" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="22"/></filter></defs>`;
  s+=`<rect x="-300" y="-300" width="1680" height="2520" fill="#c4c4c4"/>`;
  const off=Math.floor(t*8)%12;
  for(let i=0;i<12;i++){if(i===off)continue;const a=i/12*Math.PI*2-Math.PI/2;s+=`<circle cx="${FX+Math.cos(a)*R}" cy="${FY+Math.sin(a)*R}" r="62" fill="#e07fe6" filter="url(#lb)"/>`}
  s+=`<path d="M${FX-26} ${FY} H${FX+26} M${FX} ${FY-26} V${FY+26}" stroke="#111" stroke-width="9" stroke-linecap="square"/>`;
  return s}
// carteles abajo, lejos de la cruz
function low(t){let s='';const at=(i)=>A(i);
  if(t>at(7)&&t<at(17))s+=sticker(540,1700,'MIRA LA CRUZ +',84,YEL,OUT,-3,(t-at(7))/.3);
  if(t>at(19)&&t<at(30))s+=sticker(540,1700,'¿VES EL VERDE?',84,'#3ad66b',OUT,3,(t-at(19))/.3);
  if(t>at(30)&&t<at(41))s+=sticker(540,1700,'NO MUEVAS LOS OJOS',72,YEL,OUT,-3,(t-at(30))/.3);
  if(t>at(41)&&t<at(46))s+=UST(540,1700,'¡NO EXISTE!',cl((t-at(44))/.3),RED,96,-6);
  if(t>at(46)&&t<at(61)){const p=cl((t-at(49))/.3);if(p>0)s+=`<g transform="translate(540,1700) scale(${back(p)})"><rect x="-330" y="-80" width="660" height="150" rx="30" fill="#fff" ${sw(9)}/><circle cx="-200" cy="-5" r="52" fill="#e07fe6" ${sw(7)}/>${txt(0,22,'→',90,OUT,'Anton',0)}<circle cx="200" cy="-5" r="52" fill="#3ad66b" ${sw(7)}/></g>`;
}
  if(t>at(61)&&t<at(75))s+=sticker(540,1700,'BORROSO = INVISIBLE',70,YEL,OUT,-3,(t-at(63))/.3);
  if(t>at(75))s+=phone(870,1640,.45,(t-at(75))/.3,'ENVIAR')+sticker(380,1700,'¿DE QUÉ COLOR?',72,'#3ad66b',OUT,-3,(t-at(80))/.3);
  return s}
const SCENES=[
 {at:0,cam:[[0,1,540,960]],draw:(lt)=>lilac(T)+low(T)},
];
