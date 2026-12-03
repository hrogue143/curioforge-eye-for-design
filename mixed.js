window.mixed = (() => {
  const tile = (x, y) => `
    <g transform="translate(${x} ${y})">
      <rect width="80" height="80" fill="#f5efd9"/>
      <path d="M0 0H40A40 40 0 0 1 0 40ZM80 80H40A40 40 0 0 1 80 40Z" fill="#ed6747"/>
      <path d="M80 0V40A40 40 0 0 1 40 0ZM0 80V40A40 40 0 0 1 40 80Z" fill="#304fd5"/>
      <path d="M40 20L60 40L40 60L20 40Z" fill="#172c34"/>
      <circle cx="40" cy="40" r="6" fill="#f5efd9"/>
    </g>`;
  const tilePanel = Array.from({length: 32}, (_, i) => tile(40 + (i % 8) * 80, 60 + Math.floor(i / 8) * 80)).join('');
  const windowBay = x => `
    <g transform="translate(${x} 0)">
      <rect y="187" width="76" height="113" fill="#172c34"/>
      <path d="M7 293V212a31 31 0 0 1 62 0v81Z" fill="#accfcb"/>
      <path d="M38 181v112M7 229h62M7 264h62" stroke="#172c34" stroke-width="5"/>
      <path d="M-5 304H81" stroke="#ed6747" stroke-width="7"/>
    </g>`;
  const pine = (x, y, s, color) => `
    <path transform="translate(${x} ${y}) scale(${s})" fill="${color}"
      d="M0 0L-8-1l5-12h-6l8-18h-5l8-18h-4L3-67l7 18H6l9 18h-5l9 18h-6L20-1H9V7H0Z"/>`;
  return [
    {
      term: 'Form', other: 'Proximity', title: 'On the Plinth',
      clue: 'Look at the rim, the curved sides, and the shadow on the stand.',
      why: 'The elliptical rim reveals a hollow opening, and the shift from light to shadow makes the vase appear to turn away from you. Those cues give a flat illustration the illusion of three-dimensional form.',
      otherWhy: 'Proximity describes how several separate objects appear grouped when they sit close together.',
      alt: 'A single coral vase with an elliptical opening, a rounded shoulder, and a dark right side stands on a low plinth.',
      svg: `<defs>
        <linearGradient id="mix-vase" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stop-color="#c14c36"/><stop offset=".24" stop-color="#ffb178"/><stop offset=".48" stop-color="#f78858"/><stop offset=".72" stop-color="#e56542"/><stop offset="1" stop-color="#97402f"/>
        </linearGradient>
      </defs>
      <rect width="720" height="440" fill="#e3e0ca"/>
      <path d="M52 366V167a155 155 0 0 1 310 0v199Z" fill="#f6f0df"/>
      <path d="M73 357V167a134 134 0 0 1 268 0v190" fill="none" stroke="#d9d5be" stroke-width="2"/>
      <path d="M0 350H720V440H0Z" fill="#acc2ba"/>
      <path d="M183 337L423 303L569 335L320 370Z" fill="#f4e8cf"/>
      <path d="M183 337L320 370V440H183Z" fill="#b6a789"/>
      <path d="M320 370L569 335V440H320Z" fill="#d4c4a5"/>
      <path d="M280 329Q395 292 508 332Q375 355 280 336Z" fill="#aa947a"/>
      <path d="M321 81C322 114 321 132 300 151C265 182 249 199 254 243Q269 294 299 323C318 342 388 345 410 323Q450 285 459 238Q465 194 420 152C396 130 389 121 391 81Z" fill="url(#mix-vase)"/>
      <ellipse cx="356" cy="81" rx="36" ry="11" fill="#ffb98a"/><ellipse cx="356" cy="81" rx="28" ry="6.5" fill="#793d35"/>
      <path d="M299 175Q279 195 277 213" fill="none" stroke="#ffd2a7" stroke-width="7" stroke-linecap="round" opacity=".78"/>
      <path d="M309 325Q355 345 401 326" fill="none" stroke="#ac4c33" stroke-width="3"/>
      `
    },
    {
      term: 'Pattern', other: 'Form', title: 'Courtyard Tile',
      clue: 'Follow one tile across a row and then down a column.',
      why: 'The same coral and blue corner curves surround a small diamond on every tile. Their predictable arrangement across the courtyard creates a pattern.',
      otherWhy: 'Form would give an object the appearance of volume through cues such as shading or visible sides.',
      alt: 'An overhead view of a tiled panel. Every square repeats the same four curved corners and small dark central diamond.',
      svg: `<rect width="720" height="440" fill="#172c34"/>
      <rect x="20" y="40" width="680" height="360" fill="#f5efd9"/>
      <rect x="24" y="44" width="672" height="352" fill="#304fd5"/>
      <rect x="32" y="52" width="656" height="336" fill="#172c34"/>
      ${tilePanel}
      <path d="M22 24H698M22 416H698" stroke="#a3b3ae" stroke-width="2"/>
      <g fill="#ed6747"><circle cx="13" cy="24" r="3"/><circle cx="707" cy="24" r="3"/><circle cx="13" cy="416" r="3"/><circle cx="707" cy="416" r="3"/></g>`
    },
    {
      term: 'Space', other: 'Symmetrical Balance', title: 'Morning Overlook',
      clue: 'Compare the trees nearest you with the ridges on the horizon.',
      why: 'The large, dark foreground trees overlap smaller, paler ridges. These changes in size, contrast, and overlap suggest space stretching far into the distance.',
      otherWhy: 'Symmetrical balance arranges comparable visual weight in mirrored positions across an axis.',
      alt: 'Large dark pines frame the left foreground. Layers of smaller, paler ridges recede toward a low sun at the right.',
      svg: `<rect width="720" height="440" fill="#f5eacb"/>
      <circle cx="522" cy="115" r="47" fill="#f0a261"/>
      <path d="M0 229L93 203L166 219L261 168L296 175L341 146L393 172L436 151L502 189L554 157L589 165L654 130L720 152V440H0Z" fill="#d2ceae"/>
      <path d="M0 225L72 203L146 226L219 214L299 249L377 200L433 184L474 189L539 159L583 179L629 178L720 215V440H0Z" fill="#b3c3ab"/>
      <path d="M0 253Q68 230 141 256T298 267Q335 265 394 237T508 221Q587 225 627 206T720 203V440H0Z" fill="#80a89b"/>
      <path d="M0 345Q84 293 150 316T295 306Q355 286 431 270T572 253Q644 259 720 222V440H0Z" fill="#58877d"/>
      <path d="M0 241Q91 254 171 323T327 376Q435 382 533 342T720 322V440H0Z" fill="#2c5855"/>
      ${pine(56,313,3.15,'#172f37')}${pine(126,341,2.25,'#203e40')}${pine(13,312,1.85,'#233f43')}
      <path d="M0 290Q86 282 170 349T310 412Q386 408 448 419T591 404Q661 382 720 395V440H0Z" fill="#172f37"/>`
    },
    {
      term: 'Closure', other: 'Value', title: 'Trail Badge',
      clue: 'Trace the outside edge of each wheel with your eye.',
      why: 'Each wheel has three breaks in its outline. Your eye completes the missing arcs and reads two whole wheels, an example of closure.',
      otherWhy: 'Value describes lightness and darkness. The interrupted circle outlines are the clue to recognizing the wheels.',
      alt: 'A cream bicycle emblem on dark blue. Each tire is drawn with three curved segments, with visible gaps between them.',
      svg: `<rect width="720" height="440" fill="#243f8d"/>
      <path d="M70 64H650V273Q643 321 588 347L360 407L132 347Q78 321 70 273Z" fill="#172c34"/>
      <path d="M84 78H636V270Q629 308 581 333L360 390L139 333Q92 307 84 270Z" fill="none" stroke="#677770" stroke-width="2"/>
      <g fill="none" stroke="#f5efd9" stroke-width="11" stroke-linecap="round">
      <circle cx="222" cy="247" r="66" pathLength="360" stroke-dasharray="95 25" transform="rotate(-70 222 247)"/>
      <circle cx="491" cy="247" r="66" pathLength="360" stroke-dasharray="95 25" transform="rotate(-70 491 247)"/>
      <path d="M222 247L294 156L347 247ZM294 156L441 156L347 247M441 156L491 247M441 156L428 122H464M294 156L281 131M262 131H303"/>
      </g><circle cx="347" cy="247" r="12" fill="#f5efd9"/>
      <path d="M347 247l12 18h16" stroke="#f5efd9" fill="none" stroke-width="6" stroke-linecap="round"/>`
    },
    {
      term: 'Symmetrical Balance', other: 'Movement', title: 'The Reading Room',
      clue: 'Imagine folding the building along the center of its doorway.',
      why: 'The entrance sits on the centerline. Window bays, steps, and roof edges mirror each other on either side, giving the façade symmetrical balance.',
      otherWhy: 'Movement leads your eye along a visual path. Here, the matching windows hold the composition steady around the doorway.',
      alt: 'A front elevation of a library with a central doorway, matching arched windows on either side, and a stepped roof centered above.',
      svg: `<rect width="720" height="440" fill="#f5efd9"/>
      <rect y="352" width="720" height="88" fill="#d6d3ba"/>
      <path d="M70 407H650M102 419H618" stroke="#8c998b" stroke-width="2"/>
      <path d="M71 361V150H163V130H250V104H286V83H326V66H394V83H434V104H470V130H557V150H649V361Z" fill="#d6b489" stroke="#172c34" stroke-width="4"/>
      <path d="M66 151H168V131H255V106H291V86H330V68H390V86H429V106H465V131H552V151H654" fill="none" stroke="#172c34" stroke-width="10"/>
      <path d="M88 166H254M466 166H632" stroke="#ed6747" stroke-width="5"/>
      ${windowBay(104)}${windowBay(194)}${windowBay(450)}${windowBay(540)}
      <rect x="285" y="151" width="150" height="210" fill="#e5ca9d" stroke="#172c34" stroke-width="4"/>
      <path d="M303 357V233a57 57 0 0 1 114 0v124Z" fill="#172c34"/>
      <path d="M315 351V236a45 45 0 0 1 90 0v115Z" fill="#405a68"/>
      <path d="M360 192v159M315 240h90" stroke="#172c34" stroke-width="6"/>
      <path d="M351 269v28M369 269v28" stroke="#eaca91" stroke-width="4"/>
      <circle cx="360" cy="127" r="15" fill="#ed6747" stroke="#172c34" stroke-width="3"/>
      <path d="M71 351H280M440 351H649" stroke="#172c34" stroke-width="8"/>
      <path d="M280 354H440V364H451V374H462V384H258V374H269V364H280Z" fill="#f5efd9" stroke="#172c34" stroke-width="3"/>
      <path d="M280 364H440M269 374H451" stroke="#172c34" stroke-width="2"/>`
    }
  ];
})();

// Original field-guide illustrations for the 100-card mixed deck.
window.mixed = (() => {
  const cards = window.mixed.map((card, i) => ({...card, topic:['Elements of Art','Principles of Design','Elements of Art','Gestalt Principles','Principles of Design'][i]}));
  const E = 'Elements of Art', D = 'Principles of Design', G = 'Gestalt Principles';
  const palettes = [
    ['#f6ebcd','#173743','#ec624c','#316c91','#dfad4d'],
    ['#eee8d4','#273445','#b94a38','#38776d','#d1a743'],
    ['#f0e9df','#282943','#d95f48','#5363a8','#dbab64'],
    ['#f7edd6','#213b39','#de613d','#307b82','#e3b257'],
    ['#f0e7cf','#282d3c','#ba4750','#456f86','#dbb853']
  ];
  const defs = {
    Line:'Line describes a mark and the path it follows.',
    Shape:'Shape describes a flat area enclosed by an edge.',
    Color:'Color includes the hues you can name, such as blue or orange.',
    Value:'Value describes how light or dark a color appears.',
    Form:'Form concerns volume and three-dimensional structure.',
    Texture:'Texture suggests how a surface would feel.',
    Space:'Space concerns depth and the areas around or between objects.',
    Balance:'Balance concerns the distribution of visual weight across a composition.',
    Emphasis:'Emphasis makes one part stand out as a focal point.',
    Contrast:'Contrast places visibly different qualities side by side.',
    Pattern:'Pattern uses a visual unit that repeats.',
    Proportion:'Proportion compares the relative sizes of parts.',
    Movement:'Movement directs the eye along a visual path.',
    Rhythm:'Rhythm uses a sequence of visual beats.',
    Variety:'Variety introduces differences among the visual elements.',
    Closure:'Closure lets the eye complete a figure across missing parts.',
    Proximity:'Proximity groups marks according to how close they are.',
    Similarity:'Similarity lets shared visual traits group items.',
    Continuation:'Continuation leads the eye through smoothly aligned sections.',
    'Common region':'A common region groups items by enclosing them within a shared boundary.',
    Connectedness:'Connectedness groups elements that are physically joined.',
    'Figure–ground':'Figure–ground perception separates a subject from its surroundings.'
  };
  function range(n, draw) { return Array.from({length:n}, (_,i) => draw(i)).join(''); }
  function path(d,fill,stroke='none',w=1,extra='') {return '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>';}
  function rect(x,y,w,h,c,r=0,stroke='none',sw=1){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';}
  function circle(x,y,r,c,stroke='none',sw=1){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';}
  function group(x,y,s,content,angle=0){return '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+content+'</g>';}
  const motifs = {
    leaf:'M-36 23Q-30-35 37-30Q43 22-36 23Z', shell:'M-34 19Q-48-9-33-28Q-26-41-13-32Q-6-47 3-35Q18-44 23-29Q40-32 40-12Q42 5 8 29Z',
    sail:'M-30 17L0-35V17ZM5-27L30 17H5ZM-39 22H34L23 34H-26Z',
    tulip:'M-32-29L-10-16L0-35L11-16L32-29V-4Q31 20 4 24V39H-4V24Q-32 21-32-4Z',
    moth:'M-2-7Q-29-43-40-33Q-44-6-20 2Q-33 12-27 30Q-16 30-2 14L0 27L3 14Q22 33 29 27Q30 12 18 3Q45-5 39-33Q27-42 3-7Z',
    fish:'M-35 0L-48-19V19ZM-34 0Q1-40 43 0Q7 34-34 0Z',
    star:'M0-39L10-13L38-12L16 5L24 33L0 17L-24 33L-16 5L-38-12L-10-13Z',
    arch:'M-35 32V-2A35 35 0 0 1 35-2V32H15V-2A15 15 0 0 0-15-2V32Z',
    house:'M-37-2L0-34L37-2H27V32H-27V-2Z',
    key:'M-21-18A19 19 0 1 0-21 19A19 19 0 0 0-4 8H16V19H25V8H36V-3H-3A19 19 0 0 0-21-18ZM-21-8A8 8 0 1 1-21 8A8 8 0 1 1-21-8Z',
    cone:'M-31 26L0-36L31 26Z', disk:'M-30 0A30 30 0 1 0 30 0A30 30 0 1 0-30 0Z',
    cross:'M-30-9H-9V-30H9V-9H30V9H9V30H-9V9H-30Z', diamond:'M0-35L29 0L0 35L-29 0Z',
    drop:'M0-41C-8-22-31-5-28 13A28 28 0 0 0 28 13C31-5 8-22 0-41Z',
    cup:'M-28-29H20V-23H34Q52-2 20 6Q16 25-4 25Q-27 25-28-2ZM21-13V-3Q36-7 32-13ZM-37 31H31V37H-37Z',
    boot:'M-24-35H7V0Q14 6 31 7Q44 10 40 28H-30V10Z', bolt:'M5-38L-32 5H-6L-13 38L34-11H7Z'
  };
  const mark=(type,x,y,s,c,angle=0)=>group(x,y,s,path(motifs[type],c,'none',1,'fill-rule="evenodd"'),angle);
  function add(topic, term, rows, draw) {
    rows.forEach(([title,subject,other,...params],i)=>{
      const p=palettes[i%palettes.length];
      const [picture,alt,why] = draw(i,p,subject,...params);
      cards.push({topic,term,other,title,why,otherWhy:defs[other],alt,svg:rect(0,0,720,440,p[0])+picture});
    });
  }
  // Each plate names an observable cue from the particular drawing.
  add(E,'Line',[
    ['The Switchboard','switchboard traces','Texture'],['River Delta','river channels','Form'],['Needle & Thread','sewing stitches','Value'],['Weather Station','wind tracings','Proportion'],['Sound Check','sound waves','Closure']
  ],(i,[paper,ink,red,blue,gold],name)=>{
    const rows = [8,9,6,12,9][i];
    const art=range(rows,j=>{
      const y=70+j*(300/rows), a=j*2;
      const d=[
        'M54 '+y+'H'+(160+a)+'l48 40h120l60-60h'+(95-a)+'l55 55h130',
        'M58 '+(y+60)+'Q220 '+(y-105)+' 335 '+(y+15)+'T670 '+(y-30),
        'M55 '+y+'q65 -55 130 0t130 0t130 0t130 0t100 0',
        'M50 '+(y+25)+'C220 '+(y+50)+' 219 '+(y-92)+' 365 '+(y-30)+'S530 '+(y+88)+' 674 '+(y-28),
        'M40 '+y+'h105l36 -30 32 68 45 -100 48 130 38 -92 35 50 31 -35 30 12h230'
      ][i];
      return path(d,'none',[ink,blue,red][j%3],i===2?4:3,i===2?'stroke-dasharray="11 7"':'');
    });
    return [art,'Rows of '+name+' cross a light field.',[
      'The traces change direction at crisp corners. Follow one colored stroke to see its route across the board.',
      'Long curving marks sweep across the map like river channels. Each stroke has a clear path you can trace.',
      'Short dashes follow a winding route like stitches. Your eye joins the marks into lines.',
      'The wind is drawn with sweeping strokes. A single line bends and changes direction across the field.',
      'Each trace runs sideways, then rises and falls in sharp peaks. Those changes of direction describe the sound.'
    ][i]];
  });
  add(E,'Shape',[
    ['Harbor Stamp','sailboat','Texture','sail'],['Insect Cabinet','moth','Form','moth'],['Bulb Catalog','tulip','Value','tulip'],['Open House','house','Rhythm','house'],['Kitchen Stamp','cup','Movement','cup']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const art=rect(101,56,518,328,paper,24,ink,4)+mark(type,362,220,3.3,[blue,red,ink,blue,red][i]);
    return [art,'A single flat '+name+' silhouette sits inside a rounded stamp frame.','The '+name+' is made from a flat, enclosed silhouette. Its outer edge describes the subject.'];
  });
  add(E,'Color',[
    ['Leaf Ink Proof','leaf','Form','leaf'],['Shell Colorway','shell','Proportion','shell'],['Pennant Editions','sail','Texture','sail'],['Rain Almanac','raindrop','Movement','drop']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const colors=[red,gold,blue], art=range(3,j=>rect(60+204*j,84,190,272,paper,5,ink,2)+mark(type,155+204*j,217,1.8,colors[j])+
      rect(132+204*j,319,47,9,colors[j]));
    return [art,'Three matching '+name+' prints in red, gold, and blue.','The '+name+' keeps the same size and outline in all three proofs. Changing the ink from red to gold to blue changes its hue.'];
  });
  add(E,'Value',[
    ['Night Beacon','lighthouse beam','Closure'],['Under the Overhang','archway','Movement'],['Paper Steps','paper stair','Texture'],['Moon Register','moon study','Proximity'],['Distant Mesas','ridge study','Connectedness']
  ],(i,[paper,ink],name)=>{
    const values=['#e4e4db','#bfbfb7','#969891','#70736d','#454a48','#252d30'];
    const arts=[
      ()=>rect(0,0,720,440,values[5])+range(5,j=>path('M82 234L696 '+(30+j*36)+'V'+(410-j*39)+'Z',values[4-j]))+path('M54 355l13-112h33l14 112zM61 229h45v13H61z',values[1]),
      ()=>range(6,j=>path('M'+(50+j*47)+' 411V210A'+(310-j*47)+' '+(160-j*22)+' 0 0 1 '+(670-j*47)+' 210V411Z',values[j])),
      ()=>range(6,j=>rect(55+95*j,65+38*j,96,300-38*j,values[j])),
      ()=>rect(0,0,720,440,'#111819')+range(6,j=>circle(70+j*115,220,44,values[j])),
      ()=>range(6,j=>path('M0 '+(76+j*48)+'l104 -28 63 7 75 -24 96 36 102 -17 103 -31 82 28 95 -17V440H0Z',values[j]))
    ];
    return [arts[i](),'A grayscale '+name+' with distinctly lighter and darker areas.',[
      'Nested bands of gray lighten toward the middle of the lighthouse beam. Look at the range from near-black sky to pale light.',
      'Each nested archway is a deeper gray than the one outside it. These steps from light to dark describe value.',
      'The stair progresses through six light-to-dark grays. The change in lightness is visible even without a hue change.',
      'Each disk has a different lightness against the dark sky. They form a scale from pale gray to near-black.',
      'Pale ridges at the horizon give way to darker ridges near the bottom. Their lightness varies across the image.'
    ][i]];
  });
  add(E,'Form',[
    ['Packing Crate','crate','Closure','box'],['Kiln Study','ceramic vessel','Pattern','pot'],['Paperweight','sphere','Proximity','sphere'],['Plaster Model','pyramid','Pattern','pyramid'],['Tin Sample','cylinder','Connectedness','can']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const grad='<defs><radialGradient id="mxrad" cx=".3" cy=".25" r=".8"><stop stop-color="#fff1be"/><stop offset=".42" stop-color="'+gold+'"/><stop offset="1" stop-color="'+ink+'"/></radialGradient><linearGradient id="mxcyl"><stop stop-color="'+ink+'"/><stop offset=".3" stop-color="'+blue+'"/><stop offset=".53" stop-color="#b3d4c6"/><stop offset="1" stop-color="'+blue+'"/></linearGradient></defs>';
    const arts={
      box:path('M200 155l140-75 170 65-152 86z',gold)+path('M200 155l158 76v135l-158-76z',red)+path('M358 231l152-86v135l-152 86z',ink),
      pot:path('M300 91h121v40c0 27 79 54 77 126-2 74-60 95-138 95s-134-21-138-95c-2-72 78-99 78-126z','url(#mxcyl)')+'<ellipse cx="361" cy="91" rx="61" ry="12" fill="'+ink+'"/>',
      sphere:circle(359,224,126,'url(#mxrad)'),
      pyramid:path('M353 69L164 300 386 362Z',gold)+path('M353 69L386 362 552 284Z',ink),
      can:rect(247,125,228,173,'url(#mxcyl)')+'<ellipse cx="361" cy="298" rx="114" ry="30" fill="url(#mxcyl)"/><ellipse cx="361" cy="125" rx="114" ry="30" fill="#b3d4c6" stroke="'+ink+'" stroke-width="3"/>'
    };
    return [grad+'<ellipse cx="385" cy="354" rx="175" ry="15" fill="#c6bda4"/>'+arts[type], 'A '+name+' with light and shaded surfaces above a shadow.',[
      'Three differently lit faces meet at the edges of the crate, giving it width, height, and depth.',
      'A highlight wraps down the vessel and its elliptical mouth reveals an opening. Those clues give the pot volume.',
      'A highlight and gradually darkening shadow make this round silhouette read as a solid sphere.',
      'Two triangular faces catch different amounts of light. Their meeting edge makes the pyramid appear solid.',
      'The elliptical top and shaded curved side make the tin look cylindrical.'
    ][i]];
  });
  add(E,'Texture',[
    ['Rubbing Book','tree bark','Proportion'],['Woven Sample','woven cloth','Closure'],['Stone Notebook','pitted stone','Movement'],['Fur Swatch','fine fur','Proximity']
  ],(i,[paper,ink,red,blue,gold],name)=>{
    const plate=rect(97,55,526,330,['#b57c54','#d6b482','#b6ae95','#e1cda4','#c4ad85'][i],14);
    const arts=[
      ()=>range(54,j=>{let x=96+j*10;return path('M'+x+' 54q24 70 4 116t4 116t-2 105','none',j%3?ink:paper,2+j%5);}),
      ()=>range(31,j=>rect(90,54+j*11,542,5,ink))+range(52,j=>range(16,k=>rect(94+j*10,53+k*22+(j%2)*11,6,13,paper))),
      ()=>range(280,j=>{let x=103+(j*113)%514,y=60+(j*73)%319,r=2+j%5;return circle(x,y,r,ink)+circle(x+1,y+2,r*.58,'#d5cfbb');}),
      ()=>range(650,j=>{let x=91+(j*127)%543,y=45+(j*47)%352;return path('M'+x+' '+y+'q2 12 -7 26','none',j%3?ink:paper,1.7);}),
      ()=>range(26,j=>path('M'+(91+j*21)+' 51v336','none','#857a66',9)+path('M'+(98+j*21)+' 51v336','none','#eee4ce',5))
    ];
    const art=plate+'<defs><clipPath id="mxtex"><rect x="97" y="55" width="526" height="330" rx="14"/></clipPath></defs><g clip-path="url(#mxtex)">'+arts[i]()+'</g>';
    return [art,'A close-up print of '+name+'.',[
      'The uneven ridges and narrow furrows suggest rough bark. They describe the feeling of the surface.',
      'The over-and-under marks suggest raised threads. The drawing helps you imagine the feel of the fabric.',
      'Small dark pits with pale edges suggest a grainy, pocked surface.',
      'Hundreds of tapered, slanting marks suggest the soft nap of fur.',
      'The alternating narrow shadows and highlights make the sheet look ridged to the touch.'
    ][i]];
  });
  add(E,'Space',[
    ['Regatta Route','sailboats','Texture','sail'],['Footpath Markers','trail shelters','Closure','house'],['Highland Migration','birds','Color','moth'],['Woodland Track','pine trees','Texture','cone']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const art=rect(0,160,720,280,'#ccd4c0')+path('M0 158Q210 120 378 145T720 118V165H0Z',blue)+
      [[148,313,2.45],[365,233,1.3],[493,196,.76],[560,179,.42],[606,170,.25]].map(([x,y,s])=>mark(type,x,y,s,ink)).join('');
    if (i===2) name='moths';
    return [art,'A series of '+name+' appears progressively smaller and higher toward the horizon.',
      'The nearest '+name+' are large and low in the picture. Smaller silhouettes approach the horizon, making the landscape appear deep.'];
  });
  add(D,'Balance',[
    ['Ferry Gate','harbor','Texture','sail'],['Glasshouse Portal','botanical','Closure','leaf'],['Lantern Hall','lantern','Proximity','drop'],['Butterfly Conservatory','butterfly','Form','moth']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const panel=path('M0 66H83V96H22V328H150V360H0Z',ink)+
      mark(type,79,163,1.07,blue,-20)+mark(type,85,251,.75,red,20)+circle(157,124,10,gold);
    let art=group(103,0,1,panel)+'<g transform="translate(617 0) scale(-1 1)">'+panel+'</g>'+
      rect(330,93,60,264,ink,30)+circle(360,220,16,gold);
    return [art,'A '+name+' gate emblem with matching ornaments on either side of a center post.',
      'Fold the '+name+' emblem along its center post. The pairs of ornaments match in size and placement, distributing visual weight evenly.'];
  });
  add(D,'Emphasis',[
    ['Night Ferry','sailboat','Proportion','sail'],['Collection Highlight','shell','Closure','shell'],['Lost & Found','key','Texture','key'],['Market Bouquet','tulip','Form','tulip']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const hot=[7,8,11,6][i];
    const art=range(15,j=>mark(type,105+j%5*126,106+Math.floor(j/5)*104,.8,j===hot?red:'#a3a59a'));
    return [art,'A single red '+name+' appears among fourteen muted silhouettes of the same kind.',
      'The red '+name+' catches your eye among the muted copies. Its color singles out one focal point.'];
  });
  add(D,'Contrast',[
    ['Light Test','leaf impression','Proportion','leaf'],['Reverse Print','star impression','Texture','star'],['Stencil Counterproof','fish impression','Closure','fish'],['Two Inks','moth impression','Movement','moth']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const art=rect(64,67,296,304,ink)+rect(360,67,296,304,paper,0,ink,2)+
      mark(type,212,219,2.65,paper)+mark(type,508,219,2.65,ink);
    return [art,'A pale '+name+' on a dark panel and a dark '+name+' on a pale panel.',
      'Strong differences in light and dark separate each '+name+' from its panel. The second panel reverses the same pair of values.'];
  });
  add(D,'Pattern',[
    ['Tea Towel','leaf-and-dot','Form','leaf'],['Ticket Lining','diamond-and-dot','Emphasis','diamond'],['Festival Wrapping','star-and-dot','Proportion','star'],['Pond Wallpaper','fish-and-dot','Form','fish']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const art=range(50,j=>{
      let row=Math.floor(j/10), col=j%10, x=-12+col*81+(row%2)*37,y=34+row*88;
      return mark(type,x,y,.68,blue,i===0?-30:0)+circle(x+35,y+26,6,red);
    });
    return [art,'A repeating '+name+' motif laid out across a printed surface.',
      'The '+name+' unit repeats across the surface in evenly offset rows. You can predict what motif should come next.'];
  });
  add(D,'Proportion',[
    ['A Seat for Two','chair','Closure','chair'],['Tiny Teacup','cup','Texture','cup'],['Doorway Study','door','Rhythm','door'],['Giant Toolbox','key','Pattern','key']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const person=circle(179,217,14,ink)+path('M172 235h15l8 57h-12v42h-9v-42h-11z',ink);
    const obj=type==='chair'?rect(308,97,33,219,red)+rect(311,231,218,25,red)+rect(505,251,22,84,red):
      type==='door'?rect(320,60,195,274,blue)+rect(338,76,160,258,gold)+circle(470,217,7,ink):
      type==='key'?mark('key',432,225,3.7,blue,-15):mark('cup',229,310,.32,red);
    return [path('M76 336H649','none',ink,3)+person+obj,'A standing person appears beside a '+name+' for size comparison.',[
      'The chair seat is near the little figure’s shoulders. Comparing chair and person reveals an exaggerated size relationship.',
      'The cup beside the person’s feet is especially tiny. The figure gives its size a reference.',
      'The doorway rises far above the figure. Compare the height of the person with the opening to judge their proportions.',
      'This key is longer than the person is tall. Its unusual size becomes clear through comparison with the figure.'
    ][i]];
  });
  add(D,'Movement',[
    ['Wayfinding Proof','arrow signs','Form','bolt'],['Across the Lagoon','fish','Texture','fish'],['Windfall','leaves','Value','leaf'],['Night Flight','moths','Closure','moth']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const route='M50 321Q230 381 332 214T677 89';
    const arrow=path('M-37-10H3V-24L36 0 3 26V10H-37Z',red);
    const dots=[[71,325,9],[155,331,-4],[233,316,-20],[302,252,-45],[369,157,-48],[461,87,-23],[556,67,2],[646,80,15]];
    return [path(route,'none',gold,3,'stroke-dasharray="6 12"')+
      dots.map(([x,y,a],j)=>type==='bolt'?group(x,y,.7,arrow,a):mark(type,x,y,.58+.03*j,[blue,red,ink][j%3],a)).join(''),
      'A curving diagonal trail of '+name+' rises across the print.',
      'The '+name+' trace a sweeping route from lower left to upper right. Their placement draws your gaze along the curve.'];
  });
  add(D,'Rhythm',[
    ['Percussion Notation','drum strikes','Form','disk'],['Festival Lights','lanterns','Closure','drop'],['Footstep Score','footprints','Color','boot'],['Brass Section','musical pulses','Form','diamond']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const art=path('M45 286H682','none',ink,2)+range(4,k=>
      [[0,1.04],[50,.42],[85,.42]].map(([dx,s])=>mark(type,76+k*156+dx,226,s,blue,i===2?12:0)).join(''));
    return [art,'Groups of one large and two small '+name+' cross the page.',
      'Read the '+name+' from left to right. A strong beat followed by two lighter beats repeats across the row.'];
  });
  add(D,'Variety',[
    ['Botanical Drawer','botanical and field specimens','Closure',['leaf','tulip','shell','drop','moth','fish']],
    ['Found Symbols','signs and marks','Form',['bolt','cross','key','arch','disk','star']],
    ['Print Cabinet','printed objects','Texture',['house','leaf','boot','moth','cup','sail']]
  ],(i,[paper,ink,red,blue,gold],name,types)=>{
    const art=range(6,j=>rect(82+j%3*190,63+Math.floor(j/3)*157,177,145,paper,5,ink,2)+mark(types[j],172+j%3*190,138+Math.floor(j/3)*157,1.14,[red,ink,blue,gold,blue,red][j]));
    return [art,'Six cells contain different '+name+' in several inks.',
      'Each cell introduces a different silhouette and the inks change across the collection. These visual differences add interest to a consistent layout.'];
  });
  add(G,'Proximity',[
    ['Specimen Trays','seeds','Value','drop'],['Harbor Clusters','boats','Texture','sail'],['Rooftop Survey','houses','Closure','house'],['Orchard Map','fruit','Form','disk'],['Stamp Exchange','shells','Connectedness','shell']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const centers=[
      [[175,161],[397,276],[551,119]],
      [[132,249],[350,120],[562,257]],
      [[147,118],[153,302],[444,222],[577,79]],
      [[132,223],[356,223],[574,223]],
      [[171,143],[546,143],[357,318]]
    ][i];
    const offsets=[[-21,-15],[10,-22],[-23,14],[13,12],[38,1]];
    const art=centers.map(([x,y],k)=>offsets.slice(0,4+(k%2)).map(([dx,dy])=>mark(type,x+dx,y+dy,.24,ink)).join('')).join('');
    return [art,centers.length+' clusters of identical '+name+' are separated by open space.',
      'The '+name+' look alike everywhere. The short gaps within each cluster and long gaps between clusters make '+centers.length+' groups visible.'];
  });
  add(G,'Similarity',[
    ['Ferry Timetable','sailboats','Closure','sail','drop'],['Orchard Register','leaves','Connectedness','leaf','disk'],['Weather Ledger','raindrops','Texture','drop','star'],['Night Census','moths','Form','moth','diamond'],['Wayfinding Grid','keys','Closure','key','cross']
  ],(i,[paper,ink,red,blue,gold],name,type,otherType)=>{
    const cols=[1+i%2,4+i%2];
    const art=range(35,j=>{
      let col=j%7, row=Math.floor(j/7), target=cols.includes(col);
      return mark(target?type:otherType,105+col*85,76+row*71,.54,target?red:ink);
    });
    return [art,'An evenly spaced grid includes two columns of red '+name+' among dark symbols.',
      'The red '+name+' group into two columns because their shapes and colors match. The grid spacing stays the same throughout.'];
  });
  add(G,'Closure',[
    ['Reserve Patch','shield','Texture','M203 83H517V230Q517 308 360 368Q203 307 203 230Z'],
    ['Rain Mark','raindrop','Proportion',motifs.drop],['Field Star','star','Form',motifs.star],
    ['Herbarium Seal','leaf','Connectedness',motifs.leaf],['Trail Marker','diamond','Value',motifs.diamond]
  ],(i,[paper,ink,red,blue,gold],name,d)=>{
    // The shield uses full-size coordinates. The four stamp outlines are scaled up below.
    const strokes = ['93 43', '30 14', '37 15', '32 15', '31 15'];
    let art=path(d,'none',blue,i===0?10:2.9,'stroke-dasharray="'+strokes[i]+'"');
    if (i!==0) art=group(360,217,3.65,art);
    return [art,'Separated outline fragments suggest one '+name+' on an otherwise blank field.',
      'You can recognize the '+name+' even though gaps interrupt its outline. Your eye supplies the edges that join the visible pieces.'];
  });
  add(G,'Continuation',[
    ['Interchange Study','roadways','Texture'],['Rail Junction','rail lines','Value'],['Silk Interchange','ribbons','Proximity'],['Watercourse Sheet','channels','Form']
  ],(i,[paper,ink,red,blue,gold],name)=>{
    const a=[
      'M46 331C176 333 248 240 360 220S540 101 674 101',
      'M58 354L658 84',
      'M45 304Q165 126 360 220T678 135',
      'M44 324Q178 371 360 220T682 85'
    ][i];
    const b=[
      'M52 84C190 104 211 180 360 220S554 350 669 338',
      'M58 85L658 355',
      'M47 114Q240 65 360 220T680 308',
      'M42 119Q220 58 360 220T674 324'
    ][i];
    return [path(a,'none',blue,12)+path(b,'none',blue,12), 'Two '+name+' cross near the center, each continuing smoothly past the intersection.',
      'Follow either of the '+name+' through the crossing. Its direction carries your eye onward along the same track.'];
  });
  add(G,'Common region',[
    ['Herbarium Pockets','leaves','Value','leaf'],['Postal Windows','stamps','Texture','star'],['Sampling Wells','droplets','Closure','drop'],['Sound Booths','signals','Proportion','bolt'],['Market Baskets','shells','Form','shell']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    let art='';
    if(i%2===0){
      art=range(3,j=>rect(85+j*183,128,174,184,'#d8dbbc',24,blue,3)+mark(type,112+j*183,220,.42,ink)+mark(type,229+j*183,220,.42,ink));
    }else{
      art=range(3,j=>rect(110,70+j*103,500,94,'#dfd7bb',25,blue,3)+mark(type,221,116+j*103,.47,ink)+mark(type,503,116+j*103,.47,ink));
    }
    return [art,'Three separate outlined compartments each contain two identical '+name+'.',
      'Each enclosure groups the two '+name+' inside it. The repeated boundary tells you which items belong together.'];
  });
  add(G,'Connectedness',[
    ['Repair Schematic','terminals','Closure','disk'],['Festival Rigging','fixtures','Texture','diamond'],['Circuit Notes','contacts','Color','cross'],['Bridge Survey','supports','Form','house']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    // Draw disjoint neighboring pairs so no crossing suggests an unintended connection.
    const vertical = i % 2 === 0;
    const art=range(6,j=>{
      const col=j%3,row=Math.floor(j/3), x=109+col*205,y=103+row*162;
      const tilt=(j+i)%3===1;
      const x2=x+(vertical?49:91), y2=y+(vertical?63:(tilt?42:0));
      return path('M'+x+' '+y+'L'+x2+' '+y2,'none',blue,4)+mark(type,x,y,.44,ink)+mark(type,x2,y2,.44,ink);
    });
    return [art,'Six pairs of '+name+' connected with narrow blue lines.',
      'Each blue line physically joins two '+name+'. The visible connections establish pairs.'];
  });
  add(G,'Figure–ground',[
    ['Canopy Cutout','leaf','Rhythm','leaf'],['Dusk Window','moth','Texture','moth'],['Harbor Seal Print','sailboat','Connectedness','sail'],['Potters’ Mark','cup','Proportion','cup']
  ],(i,[paper,ink,red,blue,gold],name,type)=>{
    const frames=[
      path('M75 189Q121 56 318 72L564 50Q652 95 647 227Q638 374 461 369L205 383Q70 340 75 189Z',blue),
      circle(360,220,172,ink),
      path('M85 100H635V273L530 357H190L85 273Z',blue),
      rect(140,52,440,336,ink,85)
    ];
    const art=frames[i]+mark(type,359,218,2.8,paper);
    return [art,'A paper-colored '+name+' appears as a cutout inside a solid dark emblem.',
      'The light area within the emblem reads as a '+name+'. Its shared edge with the darker ink separates the figure from its ground.'];
  });
  return cards;
})();
