// Figura «Mi mujer y mi suegra» (W. E. Hill, Puck, 1915), redibujada: coords locales 0..800 x -100..1000.
// mode 0 neutra; 1 marca la chica (oreja, barbilla, collar); 2 marca la anciana (ojo, nariz, boca); hi = resaltar 'oreja'|'barbilla'|'collar'
const SKINP='M300 250 C272 296 244 326 234 348 C222 366 204 382 194 394 C206 400 214 404 216 412 C172 452 128 500 146 546 C160 578 212 592 244 602 C252 616 246 632 248 650 L250 694 C240 722 222 746 232 772 L560 800 L560 560 C520 470 470 360 430 290 Z';
function hillFig(x,y,s,mode=0,hi=''){const SK2='#f3dcc4',HAIR='#3a2418',COAT='#2a1c14';
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<path d="${SKINP}" fill="${SK2}" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>`;
  // oreja (= ojo de la anciana)
  g+=`<ellipse cx="438" cy="476" rx="26" ry="38" fill="${SK2}" ${sw(7)}/><path d="M428 450 Q416 476 430 500" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>`;
  // pestaña y naricita de la chica
  g+=`<path d="M236 338 l-24 -10 M238 346 l-28 -2 M241 354 l-24 8" ${sw(5)}/>`;
  // collar (= boca)
  g+=`<path d="M244 650 C320 662 420 660 548 642 L548 680 C420 700 320 700 248 692 Z" fill="${OUT}"/>`;
  // pelo (= pañuelo de la anciana)
  g+=`<path d="M250 260 C220 180 300 90 420 70 C560 50 720 90 790 200 C830 300 820 480 790 620 C760 700 640 700 560 640 L560 560 C520 470 470 360 430 290 C400 250 340 240 300 250 Z" fill="${HAIR}" ${sw(8)}/>`;
  g+=`<path d="M330 150 C400 110 520 100 600 140 M300 210 C380 170 500 170 640 210 M620 300 C680 360 700 460 690 560" fill="none" stroke="#5a3a28" stroke-width="10" stroke-linecap="round"/>`;
  // pluma
  g+=`<path d="M430 90 C360 0 260 -60 150 -70 C230 -30 300 20 340 90 C300 40 230 10 170 0 C250 40 320 90 380 120 Z" fill="#efe6d6" ${sw(7)}/><path d="M420 96 C340 10 250 -40 160 -66" fill="none" ${sw(4)}/>`;
  // abrigo de piel
  g+=`<path d="M100 1000 L110 820 C120 780 180 760 232 772 C330 790 450 790 560 760 C640 720 760 700 820 760 L860 1000 Z" fill="${COAT}" ${sw(8)}/>`;
  for(let i=0;i<14;i++){const xx=130+i*52,yy=790+((i*37)%5)*20;g+=`<path d="M${xx} ${yy} q10 30 -4 60" fill="none" stroke="#4a3426" stroke-width="7" stroke-linecap="round"/>`}
  const glow=(d,on)=>on?`<path d="${d}" fill="none" stroke="#ffd23f" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity="${.65+.35*Math.sin(T*8)}"/>`:'';
  if(mode===2){g+=`<circle cx="430" cy="478" r="11" fill="${OUT}"/><path d="M404 448 Q440 430 470 452" fill="none" ${sw(6)}/>`;
    g+=`<path d="M150 470 q14 20 4 40 M180 590 q30 8 56 6" fill="none" stroke="#c99a7a" stroke-width="6" stroke-linecap="round"/>`}
  if(mode===1){g+=`<ellipse cx="250" cy="510" rx="46" ry="30" fill="#ff8a8a" opacity=".45"/><path d="M232 336 l-30 -16 M235 346 l-34 -6 M239 356 l-30 10" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/><circle cx="444" cy="526" r="12" fill="#ffd23f" ${sw(5)}/>`}
  g+=glow('M412 438 Q470 430 470 476 Q470 520 420 516',hi==='oreja');
  g+=glow('M216 412 C172 452 128 500 146 546 C160 578 212 592 244 602',hi==='barbilla');
  g+=glow('M244 650 C320 662 420 660 548 642 L548 680 C420 700 320 700 248 692 Z',hi==='collar');
  return g+'</g>'}
