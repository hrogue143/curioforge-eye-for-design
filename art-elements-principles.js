// Applied-design studies for the existing Elements and Principles cards.
// Each scene uses the same 720 × 440 artboard as the original illustrations.
(() => {
  'use strict';

  const paper = '#f6efdc', navy = '#172d42', red = '#c74435', teal = '#14776e';
  const gold = '#e7ac34', black = '#221f24', lilac = '#c7bde7', white = '#fffaf0';
  const plate = fill => rect(0, 0, 720, 440, fill);
  const repeat = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('');
  const rect = (x,y,w,h,fill,r=0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const dot = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const oval = (x,y,rx,ry,fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const shape = (d,fill,stroke='none',sw=1) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d,color,width=2) => shape(d,'none',color,width);
  const group = (transform,art) => `<g transform="${transform}">${art}</g>`;
  const type = (x,y,str,size,color,options={}) => {
    const {serif=false, weight=700, anchor='start', track=0, italic=false} = options;
    const text = str.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    return `<text x="${x}" y="${y}" fill="${color}" font-family="${serif?'Georgia, serif':'Arial, sans-serif'}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" letter-spacing="${track}" font-style="${italic?'italic':'normal'}">${text}</text>`;
  };
  const folio = (x,y,str,color) => type(x,y,str,13,color,{weight:700,track:1.8});
  const copy = (x,y,width,rows,color,step=10) =>
    repeat(rows,i=>rect(x,y+i*step,width*[1,.91,.98,.71,.96][i%5],2.4,color));
  const put = (deck,index,title,svg,alt,why,otherWhy) => Object.assign(deck[index],{title,svg,alt,why,otherWhy});
  const E = (...args) => put(window.elements,...args);
  const P = (...args) => put(window.principles,...args);

  // ELEMENTS OF ART
  E(10,'Overhead / Underfoot',
    plate('#192f3b') + folio(36,40,'MUNICIPAL TRANSIT   /   FIELD GUIDE',paper) +
    repeat(3,i=>line(['M-30 341H130Q165 341 188 318L342 164Q365 141 397 141H758','M-20 190H142Q170 190 192 211L302 315Q327 338 361 338H494Q525 338 547 316L741 123','M90 465V289Q90 257 112 235L256 91Q278 69 315 69H756'][i],['#f6b958','#e58883','#8bd3bd'][i],10)) +
    [[90,341],[182,324],[244,262],[316,190],[395,141],[449,338],[565,297],[318,69],[488,69]].map(([x,y])=>dot(x,y,6,paper)).join('') +
    type(408,402,'West Quay',39,paper,{serif:true}) + folio(411,423,'TRANSFER MAP   /   06',paper),
    'Three colored routes cross a dark transit map. Each stroke turns at stations and changes direction to join another route.',
    'The continuous strokes carry each transit route from station to station. You can follow every bend with a finger.',
    'The map records routes on a flat plane. There is no shading or modeling to give the routes solid volume.');

  E(13,'Soundings, North Inlet',
    plate('#e9ecd9') + shape('M0 145Q130 137 231 240T378 354Q477 396 720 378V440H0Z','#bacabb') +
    repeat(12,i=>line(`M${-58+i*8} ${109+i*7}Q${107+i*4} ${74+i*7} ${241+i*4} ${212+i*5}T${492+i*2} ${288+i*8}Q633 ${347+i*6} 753 ${242+i*8}`,'#32564f',i%4===0?3:1.2)) +
    type(37,64,'North Inlet',44,navy,{serif:true}) + folio(40,89,'PILOT CHART  /  SOUNDINGS',navy) +
    line('M588 72H662M625 35V109',navy,2) + shape('M625 33L631 58 625 53 619 58Z',navy) +
    folio(646,144,'N',navy) + repeat(5,i=>rect(44+i*21,387,21,5,i%2?white:navy)) + folio(43,416,'ESTUARY PRESS',navy),
    'Fine dark curves fan across a pale inlet chart. Every fourth curve is heavier, and a small compass sits above the curves.',
    'The chart records the inlet with contour lines. Their paths bend and bunch together where the water depth changes quickly.',
    'One dark ink carries all the contour information. The directions and spacing of its strokes do more work than differences in hue.');

  E(19,'Before the First Note',
    plate('#efdbc8') + type(38,76,'Rehearsal',61,black,{serif:true,italic:true}) + folio(42,108,'STUDIO ORCHESTRA    /    OPEN SESSION',black) +
    group('translate(24 143)',repeat(5,i=>line(`M0 ${i*28+41}H659`,'#b5a697',1.5)) +
      line('M4 128C66 124 91 18 144 24S178 154 227 143S262 18 300 30S329 201 365 166S369 -11 414 6S449 174 499 126S563 2 642 24',red,6)) +
    line('M38 357H681',black,2) + folio(40,392,'A CONDUCTOR’S NOTEBOOK',black),
    'A vermilion mark sweeps above and below five faint staff lines on an orchestra program. The mark makes long loops and sharp turns.',
    'The continuous red stroke changes direction, length and curvature. Its gesture gives the rehearsal drawing its expressive character.',
    'The page and staff are smooth. There are no small surface marks suggesting roughness or grain.');

  E(22,'Rookery Theater',
    plate('#132e39') + rect(33,31,654,378,'#efd68f') + rect(49,47,622,346,'#296b69') +
    dot(491,170,89,'#ef9c65') + shape('M160 248L282 125 367 180 307 237Z',paper) +
    shape('M277 135L390 171 335 222Z','#182f3a') + shape('M297 234L366 180 450 180 375 212Z',paper) +
    shape('M414 187L454 107 473 126 451 181Z',paper) + shape('M454 108L485 107 505 124 462 132Z',paper) +
    shape('M498 118L569 125 505 131Z',navy) + shape('M335 227L334 280 304 297 326 273Z',navy) +
    type(81,342,'Rookery',66,paper,{serif:true}) + folio(443,354,'SUMMER THEATER',paper),
    'A heron on a theater poster is assembled from pale angular pieces, a dark triangle, and a pointed bill in front of a flat round sun.',
    'The bird is recognizable from the enclosed, flat shapes that make its body, folded wing and pointed beak.',
    'The areas of ink are even and smooth. The bird is built from silhouettes rather than marks that imitate a surface.');

  E(27,'Little Harbor Stamps',
    plate('#d4e0da') + folio(37,42,'POSTAL ARCHIVE   /   COASTAL ISSUE',navy) +
    group('translate(73 82) rotate(-6 135 127)',rect(0,0,272,255,paper) + rect(15,15,242,226,'#e6a15a') +
      shape('M32 174L239 174 207 202 69 202Z',navy) + shape('M134 50L134 165H43Z',white) + shape('M146 85V165H208Z',red) + type(28,49,'12',23,navy)) +
    group('translate(372 98) rotate(7 133 125)',rect(0,0,268,252,paper) + rect(15,15,238,222,teal) +
      shape('M38 189L88 161 202 161 232 189Z',navy) + shape('M100 163L114 85H160L174 163Z',white) +
      rect(112,71,49,16,navy) + shape('M103 71L137 45 169 71Z',red) + type(30,49,'24',23,white)) +
    folio(43,403,'FERRY MAIL    •    HARBOR LIGHT',navy),
    'Two postage stamps display a sailboat and a lighthouse. Triangles make the sails and roof, and solid quadrilaterals make the hull and tower.',
    'Simple enclosed silhouettes describe both harbor symbols. The sails read as triangles and the tapering tower reads as a four-sided shape.',
    'The stamps present flat emblems. Their subjects are recognized through the shapes themselves, with no clues about distance.');

  E(33,'Midnight Cuttings',
    plate('#efa989') + rect(27,25,666,390,'#332d47') + folio(54,61,'AFTER HOURS   /   PAPER THEATER',paper) +
    shape('M88 298Q115 276 147 285Q154 224 204 214Q252 184 292 231Q284 174 313 132L349 170 405 165 444 137 452 187Q476 213 454 250Q439 277 397 279L384 320H332L330 281H269L248 320H192L197 283Q156 311 118 307Z','#eeb092') +
    dot(413,206,5,'#332d47') + shape('M441 216L462 213 451 222Z','#332d47') + dot(529,150,42,'#f6cc6c') +
    type(57,370,'Midnight Cuttings',42,paper,{serif:true}) + folio(527,380,'STAGE 03',paper),
    'A stage flyer shows a single peach-colored cat silhouette with two pointed ears and a curling tail beneath a round yellow moon.',
    'The cut-paper outline encloses a single flat cat shape. Ears and tail make the animal recognizable even with almost no internal detail.',
    'The cat and moon have uninterrupted fills. The illustration depends on their outlines rather than on visible surface qualities.');

  E(36,'Two Tides / Screenprint Proof',
    plate('#f5e7c9') + folio(41,39,'COASTAL PRINTMAKERS   /   PROOF SHEET',navy) +
    ['#d7664f','#398893'].map((sky,i)=>group('translate('+(40+i*332)+' 64)',rect(0,0,304,269,sky)+dot(221,77,38,i?'#c1dec6':'#f6c869')+
      shape('M0 183L72 143 134 175 212 119 304 146V269H0Z',i?'#29636d':'#be553e')+
      shape('M0 228Q74 201 144 220T304 212V269H0Z',i?'#253f65':'#793d50')+shape('M104 180L158 180 146 191 114 191Z',paper)+shape('M134 148V178H112Z',paper))).join('') +
    type(40,386,'Two Tides',38,navy,{serif:true})+folio(459,381,'EDITION  /  A + B',navy),
    'Two screenprints repeat the same sailboat, hills and sun. One uses rust and golden yellow. The other uses sea green and blue.',
    'The two impressions keep the artwork in the same positions while changing its hues. Warm and cool inks give the same harbor two moods.',
    'The sun, boat and hills occupy identical positions in both impressions. Their color changes create the difference.');

  E(41,'Night Bloom',
    plate('#252545') + group('translate(238 217)',repeat(8,i=>group('rotate('+i*45+')',oval(0,-84,37,70,'#ed7795')))+
      repeat(7,i=>group('rotate('+(i*360/7+12)+')',oval(0,-48,23,48,'#ffb449')))+dot(0,0,27,'#762b64')) +
    type(438,151,'NIGHT',46,'#ffc567')+type(435,210,'BLOOM',58,'#ed7795')+line('M439 239H647','#c98ebc',2)+folio(440,276,'GARDEN SERIES',paper)+folio(440,301,'EVENING NO. 3',paper),
    'A flower on a deep violet poster has broad pink outer petals, orange inner petals and a plum center. The lettering repeats pink and gold.',
    'The saturated pinks and oranges glow against the cool violet field. Related hues also connect the type and the flower.',
    'Each petal has a uniform fill. The warm and cool inks create the effect while the surfaces remain smooth.');

  E(46,'Café Sola / Blend Bands',
    plate('#ebe4d7') + folio(37,42,'PACKAGING DESK   /   LABEL STUDY',navy) +
    ['#f6b849','#9fbed6','#d995bd'].map((c,i)=>group('translate('+(68+203*i)+' 78)',rect(0,0,178,286,white,7)+rect(0,0,178,47,c,6)+
      rect(0,42,178,19,c)+dot(89,122,41,c)+shape('M71 131Q90 88 110 112Q99 143 75 145Z',navy)+
      type(89,202,'SOLA',33,navy,{anchor:'middle',track:2})+type(89,239,['Dawn','Mist','Dusk'][i],22,navy,{serif:true,anchor:'middle'})+rect(0,268,178,18,c))).join('')+
    folio(42,405,'ROASTERS’ EDITIONS     /     NOS. 1–3',navy),
    'Three matching café labels have identical bean marks and type. Golden yellow marks Dawn, blue marks Mist, and mauve marks Dusk.',
    'Different hues identify the three blends. Repeating each hue on the band and seal makes the packaging easy to distinguish.',
    'All three labels have the same smooth finish. It is the changing ink color that identifies each blend.');

  E(48,'The House Goes Dark',
    plate('#e7e6df') + folio(36,44,'BACKSTAGE NOTES   /   CUE SHEET',black) +
    ['#ecebe4','#b2b2ad','#777774','#323232'].map((bg,i)=>group('translate('+(37+163*i)+' 96)',rect(0,0,152,184,'#242424')+
      rect(7,7,138,170,bg)+shape('M7 134L76 61 145 134V177H7Z',['#c0bfba','#92928f','#525250','#202020'][i])+
      rect(60,104,31,73,['#999995','#656562','#333332','#111111'][i])+
      type(0,216,'0'+(i+1),21,black))).join('') +
    type(39,369,'The house goes dark.',42,black,{serif:true})+line('M39 397H680',black,2),
    'Four stage diagrams show exactly the same house as gray panels progress from pale light to near black. The doorway remains visible in each.',
    'The same scenery passes through successive degrees of lightness. Compare the roof or door across all four lighting cues.',
    'All four panels have smooth, unbroken fills. The cue changes are shifts in value, with no new surface marks.');

  E(53,'Frostline',
    plate('#212324') + rect(28,25,664,390,'#dcdcd6') +
    dot(535,114,50,'#f5f4ed') + shape('M28 240L128 173 183 185 296 114 400 183 440 158 540 176 692 119V415H28Z','#adada9') +
    shape('M28 293L146 239 211 250 319 194 427 237 509 197 692 224V415H28Z','#747573') +
    shape('M28 348L152 296 263 325 354 265 490 306 692 250V415H28Z','#464747') +
    shape('M28 390L169 345 325 376 450 326 692 361V415H28Z','#262828') +
    type(49,98,'Frostline',57,black,{serif:true}) + folio(52,124,'RIDGE JOURNAL    •    WINTER',black),
    'A monochrome journal cover shows four mountain ridges. Very pale gray peaks sit near the moon and almost-black slopes cross the bottom.',
    'The ridges are distinguished by their steps from light gray to near black. Your eye can trace each silhouette by its lightness.',
    'The ridge edges are clean and the fills are even. No marks imitate the grain or feel of stone.');

  E(57,'Midnight Matinée',
    plate('#17181c') + shape('M87 78L163 75 598 332 497 386Z','#565758')+
    shape('M96 82L146 79 557 347 519 364Z','#999a96') + shape('M105 84L131 84 542 346 529 353Z','#e6e5dc') +
    rect(54,49,108,48,'#7e7e7c',9)+dot(82,55,23,'#c1c1ba')+dot(132,51,19,'#a5a6a1')+
    type(317,99,'Midnight',46,'#efeee6',{serif:true})+type(368,144,'Matinée',48,'#efeee6',{serif:true,italic:true}) +
    folio(43,405,'LANTERN CINEMA   /   SILENT FILM SERIES','#d6d6d0'),
    'A gray film projector casts a fan of dark, medium and pale gray light across a nearly black cinema poster.',
    'Progressively lighter grays give the beam a bright core. The almost-white strip stands out against the near-black background.',
    'The beam is rendered in smooth bands. The illusion of light comes from changes in brightness rather than surface detail.');

  E(62,'Fold No. 6',
    plate('#eee9db') + rect(32,30,163,380,'#293e43') + folio(46,66,'OBJECT FILE',white) + type(46,155,'06',70,'#e9bf77') +
    group('translate(221 59)',oval(226,282,180,20,'#d7cdb7') + shape('M42 158L228 69 402 140 219 237Z','#f3c983') +
      shape('M42 158L219 237V273L42 196Z','#af7642') + shape('M219 237L402 140V176L219 273Z','#785039') +
      shape('M95 139L218 34 360 93 233 164Z','#fff1c3') + shape('M95 139L233 164 191 184Z','#ce975b') +
      shape('M233 164L360 93 310 138 191 184Z','#9d633d')) + type(232,394,'Folded stock, study no. 6',25,navy,{serif:true}),
    'An object catalog shows a folded board on a thick plinth. The top is cream, the front face is ocher, and the side face is brown.',
    'The planes meet along shared edges and have different lighting. Together with the cast shadow they make the flat illustration read as a solid object.',
    'The drawing omits paper grain. Light and dark faces describe the object’s thickness rather than its surface finish.');

  E(68,'After the Kiln',
    plate('#e4d9c4') + rect(31,28,658,383,'#f2e6d0') + oval(365,339,156,17,'#c3b599') +
    '<defs><linearGradient id="ep-cup-round"><stop stop-color="#613c35"/><stop offset=".26" stop-color="#ab6244"/><stop offset=".47" stop-color="#e4a775"/><stop offset=".72" stop-color="#bd7554"/><stop offset="1" stop-color="#724439"/></linearGradient></defs>' +
    shape('M443 169C546 125 571 258 474 280L461 250C517 238 528 175 458 204Z','#ab694d') +
    shape('M222 153Q235 319 319 335H379Q445 317 459 153Z','url(#ep-cup-round)') + oval(340,155,119,31,'#edbd8a')+
    oval(339,156,103,22,'#734638')+shape('M242 152Q321 111 434 151Q363 129 277 155Z','#a86345') +
    type(48,76,'After the kiln',35,navy,{serif:true})+folio(467,382,'WORKSHOP  /  12',navy),
    'A catalog image shows a terra-cotta cup with an elliptical lip, a shadowed hollow, and a rounded side that catches light on the left.',
    'The visible opening, curved bands of light and cast shadow describe a hollow vessel with width, height and depth.',
    'The glaze is shown with smooth fills. Its lighting reveals the round volume without a drawn surface grain.');

  E(72,'The Letterpress Block',
    plate('#dce7dd') + folio(40,41,'SHOP MANUAL   /   BENCH OBJECTS',navy) +
    shape('M119 287L352 199 601 270 378 374Z','#b8c8b6') + shape('M128 194L352 109 579 184 351 281Z','#f1b879') +
    shape('M128 194L351 281V333L128 244Z','#aa6b42') + shape('M351 281L579 184V230L351 333Z','#76513b') +
    group('matrix(.9 .32 -.8 .32 389 141)',shape('M-55 32H16Q86 32 86 86Q86 121 41 132L99 185H57L-1 132H-17V185H-55ZM-17 63V105H9Q47 105 47 82Q47 63 12 63Z','#3b4d46',navy,3)) +
    type(38,402,'The letterpress block',34,navy,{serif:true}),
    'A printer’s letter sits on an angled rectangular block. The light top and two darker side faces meet at the front corner and cast a shadow.',
    'Three visible planes share edges at the corner. Their angles and different lighting give the printing block depth.',
    'The block has no grain or dents. Its side faces and cast shadow supply the strongest visual information.');

  E(75,'At the Bindery',
    plate('#eadcc9') + rect(28,26,664,387,white) + line('M354 49V383','#cbbda9',4) +
    type(51,92,'At the',37,navy,{serif:true,italic:true})+type(50,137,'bindery',48,navy,{serif:true})+
    folio(52,176,'SWATCH BOOK    /    LINEN',navy) + copy(53,211,232,6,'#a4917d') +
    rect(385,63,266,285,'#b78e61') +
    repeat(39,i=>line(`M${385+i*6.8} 64q-3 38 0 65t0 69t0 70v79`,i%3?'#775e49':'#e9c494',i%3?2:3))+
    repeat(46,i=>line(`M385 ${65+i*6.1}q28 3 53 0t53 0t53 0t53 0h53`,i%3?'#cda77a':'#83694f',2))+
    folio(391,377,'FIG. 04     CLOTH ON BOARD',navy),
    'A bindery field guide pairs a page of type with a flat linen sample. Fine threads run vertically and cross narrow irregular horizontal strands.',
    'Crossing thread marks imitate the coarse woven surface of book cloth. The swatch suggests how the cover would feel under a fingertip.',
    'The swatch is presented flat, without modeled sides or a cast shadow. Its structure comes from the surface weave.');

  E(78,'Drypoint Workshop',
    plate('#eee5d1') + folio(37,42,'PRINT ROOM   /   SATURDAY WORKSHOP',black) +
    rect(38,67,644,245,'#ded0ad') + shape('M72 267L103 200 157 165 222 180 255 144 340 130 405 97 513 112 603 158 646 264Z','#55483e') +
    repeat(58,i=>{const x=83+i*9.3, y=237-Math.sin((i/57)*Math.PI)*65;return line(`M${x} ${y+Math.sin(i*1.9)*14}q8 -15 14 -19m-5 33l14 -16`,i%3?'#d1bc99':'#9b8870',1.7)})+
    type(38,373,'Drypoint',52,black,{serif:true})+folio(405,376,'COPPER PLATE   /   PROOF 02',black),
    'A printmaking poster contains a dark rock face scratched with clusters of broken pale lines. The marks catch densely in some patches and break in others.',
    'Short uneven scratches imitate the rough surface of stone and the burr of a worked printing plate.',
    'The poster presents one swatch-like rock face. Its tactile character comes from the broken marks rather than distance between objects.');

  E(82,'The Rubbing Drawer',
    plate('#343b37') + folio(37,43,'ARCHIVE DRAWER    /    SURFACE SAMPLES',paper) +
    group('translate(67 86) rotate(-4 267 123)',rect(0,0,563,259,'#dec898')+
      repeat(42,i=>{const x=5+i*13.1;return line(`M${x} 14q-12 22 -1 41t-2 47t3 44t-1 49t1 47`,i%4===0?'#725c40':'#a99066',i%4===0?4:2)})+
      repeat(6,i=>line(`M${64+i*69} ${40+i%3*41}q16 -37 21 -6q-2 28 -13 42q4 -25 -8 -36`,'#725c40',2.5))) +
    type(39,401,'Rubbing no. 14',32,paper,{serif:true})+folio(513,397,'ELM   /   EAST LOT',paper),
    'A tan paper rubbing lies on a dark archive board. Long uneven charcoal trails split around the knots of a rough plank.',
    'Interrupted rub marks catch the ridges and skip the hollows of wood grain. They suggest a surface you could feel.',
    'The image concentrates on one flat sample. The network of grain marks carries more information than the space around the sheet.');

  E(87,'Platform Nine',
    plate('#e4e7df') + rect(32,28,656,328,'#cad6d0') +
    shape('M32 28H688L409 186H318Z','#e9eade') + shape('M32 356L318 186H409L688 356Z','#aab9af') +
    line('M32 356L355 178 688 356','#677c74',3) +
    [0,1,2,3,4].map(i=>{const k=[1,.62,.38,.22,.13][i];return group('translate(356 178) scale('+k+')',rect(-292,-139,18,286,'#41564e')+
      rect(274,-139,18,286,'#41564e')+line('M-284 -130H284','#41564e',10))}).join('')+
    type(37,407,'Platform Nine',37,navy,{serif:true}) + folio(493,405,'STATION STUDIES',navy),
    'Station posts get smaller and closer together toward a single point at the back of a platform. Floor edges converge on the same point.',
    'Converging lines and shrinking posts make the flat image appear to extend far behind the page.',
    'The posts have smooth, solid fills. Perspective and size changes establish the station’s depth.');

  E(89,'One Last Orbit',
    plate('#20283d') + dot(554,110,58,'#f8b679') + dot(397,177,20,'#f4c28c') + dot(285,224,10,'#e8c091') +
    shape('M0 326Q127 206 296 285Q148 252 72 417L0 440Z','#999bb0')+
    shape('M0 366Q134 229 296 285Q132 264 88 440H0Z','#6a718b')+
    shape('M0 440Q100 268 296 285Q156 277 117 440Z','#484e67') +
    group('translate(475 292) rotate(-15)',shape('M-38 5L4 -10 41 -3 7 8Z',white)+shape('M-10 0L-22 -22 5 -9Z','#bcc1d4')) +
    type(337,377,'One Last Orbit',40,white,{serif:true}) + folio(343,403,'POCKET SCIENCE FICTION',white),
    'A sweeping planetary rim fills the near lower-left corner. Three distant discs float in open sky behind it and a small shuttle crosses the gap.',
    'The cropped foreground, much smaller distant bodies and broad interval of sky suggest a vast distance between the viewer and the planets.',
    'The moons use related warm hues. The scale difference and foreground edge do the work of describing distance.');

  // PRINCIPLES OF DESIGN
  P(8,'Between the Stacks',
    plate('#233832') + rect(27,27,666,386,'#e8dabb') + line('M360 55V373','#a79976',2) +
    [[80,185,21,109,'#457669'],[107,145,29,149,red],[142,174,38,120,'#738277'],[185,130,22,164,navy],
     [512,130,24,164,navy],[541,174,36,120,'#738277'],[584,145,27,149,red],[618,185,21,109,'#457669']].map(([x,y,w,h,c])=>rect(x,y,w,h,c)+rect(x+3,y+13,w-6,3,paper)).join('') +
    rect(64,294,592,8,'#504437') + type(360,95,'BOOKENDS',41,navy,{anchor:'middle',track:3}) +
    folio(79,365,'THE READING ROOM',navy) + type(638,365,'AUTUMN',13,navy,{anchor:'end',track:2}),
    'A library announcement places two equal stacks of upright books on opposite ends of a long shelf. Tall spines face the empty center.',
    'The book stacks have comparable visual weight and nearly mirrored placements. Each end of the shelf counterweights the other.',
    'The book heights vary a little, but comparing their sizes does less to explain the composition than their equal weight on opposite sides.');

  P(12,'Seal of the Night Ferry',
    plate('#234644') + rect(26,26,668,388,'#163534',10) + dot(360,209,151,'#dbb572') + dot(360,209,144,'#173e3b') +
    group('translate(360 205)',shape('M-112 54Q-83 29 -70 -42L-56 -21 0 12 56 -21 70 -42Q83 29 112 54Q56 37 0 52Q-56 37 -112 54Z','#ebce98')+
      shape('M0 -83L23 -19 0 6 -23 -19Z','#e4a363') +
      line('M-128 65Q-64 45 0 61Q64 45 128 65','#ebce98',3)) +
    type(360,399,'THE NIGHT FERRY',23,'#f2d7a8',{anchor:'middle',track:5}),
    'A round ferry insignia contains a central lantern shape above a boat. The cream hull and cabin rise to matching points on the left and right.',
    'The right half of the ferry emblem answers the left at equal distances from the center. The result feels steady around its vertical axis.',
    'The emblem consists of complete silhouettes. Its stability depends on paired visual weights, rather than filling in an incomplete contour.');

  P(16,'Last Train',
    plate('#101418') + shape('M0 0H720V73L0 338Z','#eee8d6') +
    shape('M129 171L172 122 419 88 456 101 475 128 454 145 140 226Z','#101418') +
    repeat(7,i=>shape(`M${179+i*32} ${138-i*4.5}l18 -3 2 15-22 5Z`,'#eee8d6')) +
    line('M0 267L720 57','#101418',4)+type(42,391,'LAST TRAIN',75,'#eee8d6',{track:1})+folio(462,416,'MIDNIGHT FILM CLUB','#eee8d6'),
    'On a near-black film poster, a cream diagonal cuts through the image. A dark train silhouette and its pale windows switch sharply at the boundary.',
    'Pale cream and near-black meet edge to edge, cutting out the speeding train. The difference in lightness makes its silhouette immediately visible.',
    'The small windows repeat, but the strongest visual event is the sharp change from light to dark across the diagonal.');

  P(21,'A Moth After Dark',
    plate('#f2ede0')+rect(360,0,360,440,'#202628')+
    group('translate(360 198)',shape('M0 -8Q-60 -91 -170 -105Q-192 -34 -111 25Q-144 57 -148 101Q-50 101 0 29Z','#202628')+
      shape('M0 -8Q60 -91 170 -105Q192 -34 111 25Q144 57 148 101Q50 101 0 29Z','#f2ede0')+
      line('M0 -1Q-9 -28 -24 -43','#202628',4)+line('M0 -1Q9 -28 24 -43','#f2ede0',4)) +
    type(39,381,'Luna',56,navy,{serif:true})+type(681,379,'Naturalist Notes',22,paper,{serif:true,anchor:'end'})+folio(39,410,'PLATE 07',navy),
    'A moth illustration straddles two fields. Its left wing is black on cream, and its right wing reverses to cream on black.',
    'The ink reverses at the center of the moth. The abrupt value contrast makes each wing stand out clearly from its background.',
    'The wings have smooth, flat ink coverage. There are no scales or marks suggesting how their surfaces feel.');

  P(26,'One Night Only',
    plate('#222832') + folio(38,42,'BRASS CLUB   /   CONCERT SERIES',paper) +
    repeat(5,r=>repeat(9,c=>{const x=62+c*73,y=83+r*41;return c===6&&r===2?
      dot(x,y,21,'#ffd85c')+dot(x,y,6,'#222832'):dot(x,y,9,'#71808b')+dot(x,y,3,'#222832')})) +
    type(41,355,'One night only.',60,white,{serif:true,italic:true})+line('M42 380H677','#617281',2)+folio(43,410,'BRASS AFTER DARK    /    FRIDAY',paper),
    'A concert poster uses rows of muted gray record-like discs. One larger gold disc stands out near the upper right.',
    'A single gold disc breaks the field of small gray ones. Its unique color and size draw attention to that one spot.',
    'Every disc is smooth. The gold disc becomes a focal point through color and scale rather than its surface.');

  P(31,'Night Desk',
    plate('#293843') + rect(35,38,650,352,'#101e2c') + folio(58,75,'THE LATE EDITION',paper) +
    repeat(4,r=>repeat(7,c=>{const x=148+c*62,y=105+r*51;return c===4&&r===2?
      rect(x-9,y-9,53,49,'#746044')+rect(x,y,35,31,'#ffd46d')+line(`M${x+17} ${y}v31`,'#775d3b',2):
      rect(x,y,35,31,'#324451')+line(`M${x+17} ${y}v31`,'#172732',2)})) +
    type(59,357,'Night desk',38,paper,{serif:true}) + folio(516,356,'CITY COLUMN',paper),
    'On a nighttime city column illustration, one window shines amber among rows of blue-gray, unlit windows.',
    'A single lit window interrupts the dark grid and attracts the eye first. It establishes the focal point of the night scene.',
    'The windows are fully drawn rectangles. Recognizing them requires no mental completion of missing edges.');

  P(35,'The River Arrives',
    plate('#e9e3c7') + rect(31,28,658,383,'#dde2bd') +
    shape('M88 402Q35 277 137 238Q202 215 258 249T358 255Q397 228 357 189Q311 131 408 107Q474 82 607 91L624 116Q498 109 425 134Q376 149 396 181Q454 252 381 288Q320 325 241 289Q161 254 128 294Q95 332 148 402Z','#48929a') +
    line('M100 396Q67 304 127 266T251 268T368 273Q414 245 374 191T404 120Q474 95 612 103',white,3) +
    shape('M621 103l-23 -12 4 12-4 12Z',white) +
    type(48,89,'The river',39,navy,{serif:true})+type(48,130,'arrives.',39,navy,{serif:true})+folio(467,376,'WATER REPORT  /  8',navy),
    'A broad blue river enters at the lower-left corner of a watershed report, curves around two bends, and narrows toward a pale arrow at the upper right.',
    'The uninterrupted curve changes direction several times and leads your gaze from the lower-left margin to the arrow at the outlet.',
    'The report uses flat fills with no shaded planes. The important effect is the route your eye follows across the page.');

  P(40,'Switchback / Hill Run',
    plate('#293b41') + shape('M0 323L207 209 297 225 550 39 720 79V440H0Z','#d3be8c') +
    shape('M0 380L202 287 326 300 587 131 720 157V440H0Z','#a5b69a') +
    line('M59 400L333 295Q370 280 336 262L260 230Q238 217 272 204L484 135Q528 123 508 106L464 82 607 42','#be4133',10) +
    shape('M611 41l-28 -5 8 11-1 13Z','#be4133')+
    type(39,74,'Switchback',41,paper,{serif:true})+folio(40,102,'HILL RUN    /    12 KM',paper)+folio(482,397,'RIDGE TRAIL CLUB',navy),
    'A hill-run route bends sharply back and forth across diagonal hills. The marked trail climbs from the lower left to an arrow near the upper right.',
    'The red switchback steers the eye up the page through distinct turns, each pointing toward the next stretch of trail.',
    'The route and hillside are different on the two sides of the page. No mirrored centerline accounts for the uphill sweep.');

  P(44,'Sunday Parcel',
    plate('#b9bbaf') + group('translate(81 46) rotate(-4 270 150)',
      rect(0,0,559,335,'#f7e7c9') +
      repeat(5,r=>repeat(8,c=>group(`translate(${31+c*70+(r%2?14:0)} ${35+r*61})`,
        shape('M-13 1Q-14 -17 2 -17Q19 -16 17 1Q16 17 2 20Q-10 17 -13 1Z','#d56e41')+
        shape('M0 -16Q5 -29 17 -25Q12 -15 0 -16Z','#356454')))) +
      rect(0,148,559,34,'#d6a274') + rect(270,0,32,335,'#d6a274') +
      line('M285 163Q245 106 232 128Q218 156 285 163Q344 95 348 132Q354 160 285 163','#744a35',4)) +
    folio(41,414,'FARM SHOP   /   GIFT WRAP',navy),
    'A sheet of cream gift wrap repeats a complete orange fruit-and-leaf motif in offset rows. A plain tan ribbon crosses the parcel.',
    'One two-part motif repeats at regular horizontal and vertical intervals across the wrapping. You could extend the pattern past the parcel edges.',
    'Each fruit and leaf is fully drawn. Reading the wrap depends on recognizing the repeating unit, rather than completing missing outlines.');

  P(49,'Bluefin Canteen',
    plate('#e7d4ad') + rect(34,31,652,318,'#2e6c76') +
    repeat(4,r=>repeat(7,c=>group(`translate(${77+c*94} ${75+r*72})`,shape('M-28 1Q-8 -25 19 0Q-5 25 -28 1ZM18 0L37 -14V14Z',r%2?'#e7b66b':'#dbeacf')+dot(-14,-2,2.5,navy))))+
    type(37,407,'Bluefin Canteen',43,navy,{serif:true})+folio(504,404,'WALL TILE  /  2',navy),
    'A restaurant tile panel repeats the same small fish silhouette in four evenly spaced rows. The fish fill the panel without a single dominant one.',
    'A fish of the same size and orientation returns across each row. The regular unit defines the tile pattern.',
    'No single fish receives special placement or scale. Each contributes equally to the repeated surface design.');

  P(53,'Under the Task Lamp',
    plate('#e1ddd1') + rect(39,40,643,304,'#f0e9d6') + line('M53 307H665','#9b9078',2) +
    shape('M247 302L276 283H432L461 302Z',navy) + line('M345 287L288 195 418 91','#c24d3b',16) +
    dot(287,195,12,navy)+dot(417,91,10,navy) + shape('M411 97Q455 77 478 104L526 150 447 192 429 130Z','#d2a149') +
    group('translate(517 297)',dot(0,-36,5,navy)+line('M0 -30V-14M0 -26L-8 -18M0 -26L8 -20M0 -14L-7 1M0 -14L7 1',navy,4)) +
    type(40,395,'Under the task lamp',36,navy,{serif:true})+folio(493,398,'PUBLIC ART   /   3',navy),
    'A public art proposal shows one articulated desk lamp and one standing visitor on the same ground line. The giant lampshade towers above the visitor.',
    'The visitor supplies a familiar human measure. Comparing their heights reveals how oversized the sculptural lamp is.',
    'The composition uses one lamp and one visitor, so there is no motif repeated across a field.');

  P(57,'Letters You Can Walk Through',
    plate('#d9e4da') + rect(31,28,657,308,'#c8d9d1') + shape('M31 275L688 226V336H31Z','#a0b0a0') +
    shape('M126 281L229 65H291L380 281H310L294 238H207L189 281ZM223 197H278L250 123Z','#b94f39') +
    shape('M380 281L406 266 328 55 291 65Z','#863c32')+
    group('translate(421 281)',dot(0,-42,6,navy)+line('M0 -33V-16M0 -27L-11 -15M0 -26L12 -20M0 -16L-8 0M0 -16L8 0',navy,5)) +
    type(39,388,'Letters you can walk through',33,navy,{serif:true}) + folio(41,414,'ART ON THE GREEN',navy),
    'A proposal drawing places a giant freestanding letter A beside a visitor. The person is short enough to stand under the letter’s crossbar.',
    'The visitor establishes human scale. Comparing the figure with the crossbar tells you how monumental the letter would be in the park.',
    'The letter and person occupy different sides and have very different visual weights. Their relative heights explain the effect.');

  P(61,'Blue Room Sessions',
    plate('#15283d')+rect(27,26,667,387,'#1e3550')+folio(51,66,'LIVE REVIEW    /    ISSUE 04','#c1d5d9') +
    type(47,129,'Blue Room',54,white,{serif:true})+type(444,122,'Sessions',30,'#f1b758',{serif:true,italic:true})+
    repeat(4,i=>group('translate('+(58+i*156)+' 246)',shape('M0 0Q17 -85 33 -11Q43 31 54 0Q64 -46 77 -2Q86 22 97 0Q106 -22 117 0H144','none',i%2?'#f2af71':'#a0cfce',5)))+
    line('M51 283H662','#769599',1)+copy(52,310,175,5,'#adbec4')+copy(249,310,175,5,'#adbec4')+copy(447,310,175,5,'#adbec4'),
    'Across a jazz review, a line repeats a tall crest, a middle crest and a short crest, then pauses. Four such groups span the spread above three columns.',
    'The recurring tall–medium–short sequence makes accented groups with a pause between them. Your eye follows the visual beat across the page.',
    'The peaks run in one direction with unequal heights. The beat comes from repeating a sequence, not reflecting equal weights on either side.');

  P(66,'Set in Motion',
    plate('#eddac2')+rect(29,28,662,383,'#f4e6d0') + folio(47,66,'DANCE STUDIO    /    SPRING PROGRAM',black) +
    repeat(4,i=>group('translate('+(68+156*i)+' 119)',shape('M0 142Q18 15 46 0Q60 -5 62 8Q31 50 26 146Z','#c44938')+
      shape('M48 151Q60 72 86 53Q97 48 97 59Q82 90 69 154Z','#58415e')+
      shape('M89 155Q102 116 121 107Q131 103 126 116L107 157Z','#d69a41'))) +
    line('M46 293H668','#78685c',1.4)+type(45,367,'Set in motion',51,black,{serif:true,italic:true}),
    'A dance program repeats groups of three rising brush marks. One tall red mark starts each group, followed by a medium violet mark and a short gold one.',
    'The recurring long–medium–short accents establish a three-part visual beat across the program.',
    'The marks are flat and have no illuminated faces or cast shadows. The strongest effect comes from the repeated accents.');

  P(70,'Three Rooms / One Museum',
    plate('#e9e2cf') + folio(36,42,'VISITOR SERVICES   /   WAYFINDING SYSTEM',navy) +
    ['DESK','GARDEN','CAFÉ'].map((v,i)=>group('translate('+(46+i*214)+' 83)',rect(0,0,197,256,'#284b50',10)+
      (i===0?line('M53 113H144M67 113V145M130 113V145M81 80H115V106',paper,7):
       i===1?line('M98 148V98M97 119Q61 119 61 82Q93 82 98 115M98 107Q97 70 135 64Q138 97 98 107',paper,7):
       line('M64 78H125V122Q123 144 98 144Q65 144 64 122ZM126 84Q156 78 146 105Q141 115 126 114M56 153H138',paper,7))+
      rect(19,177,158,2,'#a5bbb2')+type(99,214,v,22,paper,{anchor:'middle',track:2}))).join('')+
    folio(46,400,'LARCH MUSEUM    /    PUBLIC ROOMS',navy),
    'Three museum signs show a desk, a plant and a cup. Each uses the same cream rounded strokes, green panel, dividing rule and uppercase label.',
    'Shared line treatment, color and label placement make different destinations feel like parts of one museum system.',
    'The icons use similar space inside their panels. Comparing their sizes does less to explain the family resemblance than the shared design rules.');

  P(74,'The Saturday Supplement',
    plate('#b9c7b9')+rect(31,25,658,386,'#f1ead7')+line('M360 36V398','#b5ae9a',3)+
    folio(47,57,'THE SATURDAY SUPPLEMENT',navy)+folio(382,57,'ARTS AND LETTERS   /   14',navy)+line('M48 71H333M383 71H664',teal,4)+
    type(48,117,'Field notes',35,navy,{serif:true})+type(383,117,'Book notes',35,navy,{serif:true})+
    rect(48,140,282,112,'#a7bdac')+line('M67 231L122 164 169 194 229 149 308 229',navy,4)+
    rect(383,140,280,112,'#a7bdac')+line('M408 225L441 166 521 180 574 162 633 182 612 232 536 214 471 231Z M521 180L536 214',navy,4)+
    copy(49,273,125,7,'#817e6d')+copy(195,273,124,7,'#817e6d')+copy(384,273,124,7,'#817e6d')+copy(527,273,124,7,'#817e6d')+
    folio(49,383,'12   /   OUTDOORS',navy)+folio(383,383,'13   /   READING',navy),
    'Facing newsletter pages cover a landscape and a book. Both use the same masthead, green rule, serif headline, duotone illustration and two-column text grid.',
    'The repeated type, rules, illustration palette and grid give two different articles the same publication identity.',
    'The pages use smooth ink areas. Their visual agreement comes from recurring layout choices rather than a shared depicted surface.');

  P(80,'Box of Field Finds',
    plate('#1f3e3f')+rect(25,24,670,391,'#e7ddc4')+folio(50,61,'THE CABINET   /   FIELD COLLECTION',navy)+
    group('translate(122 205) rotate(-17)',shape('M-39 53Q-48 -17 27 -61Q50 9 -18 49Z','#759251')+line('M-29 53L25 -51',navy,2))+
    group('translate(295 207)',shape('M-50 37L-60 -7 -14 -52 34 -43 49 -1 16 43Z','#b6836e')+shape('M-14 -52L5 10 34 -43Z','#dba087'))+
    group('translate(463 210) rotate(16)',shape('M-41 29Q-62 -11 -25 -48Q8 -78 42 -34Q62 1 16 43Z','#e2b07f')+
      repeat(6,i=>line(`M6 36Q${-46+i*15} ${-5-i} ${-37+i*13} ${-27-Math.sin(i*.65)*18}`,'#945c48',2.2)))+
    group('translate(589 211)',line('M-26 56L17 -49M-8 12L-35 -25M-4 1L26 -10M5 -21L-6 -43','#705142',7))+
    type(48,374,'Box of field finds',39,navy,{serif:true}),
    'An open collecting tray holds a smooth leaf, an angular stone, a ribbed shell and a forked twig. Each has a distinct outline, material and color.',
    'The differences between the specimens invite comparison. Angular beside curved, muted beside bright, and smooth beside ridged add visual variety.',
    'There is no repeated unit. The specimens change in outline and structure from one position to the next.');

  P(85,'Open Studios / Contents',
    plate('#f7dfbb')+rect(28,27,664,385,'#f8ebd5')+type(47,92,'Open studios',48,black,{serif:true})+folio(49,121,'MAKERS’ WEEKEND   /   CONTENTS',black)+
    group('translate(43 152)',rect(0,0,214,164,'#d59c9f')+shape('M45 132Q58 83 88 49L121 36 166 51 165 78 134 69 106 79 77 139Z','#583e47')+
      dot(160,44,10,white))+
    group('translate(275 151)',rect(0,0,157,166,'#e7b459')+shape('M33 54H118L108 129H46Z','#ae4c42')+oval(76,54,43,10,white)+line('M119 67Q152 58 139 93Q137 101 118 105','#ae4c42',8))+
    group('translate(449 151)',rect(0,0,216,166,'#8ca8a5')+repeat(6,i=>line(`M${16+i*28} 134q17 -65 54 -101`,'#29484b',3.5)))+
    folio(46,352,'01  CARVING',navy)+folio(275,352,'02  CLAY',navy)+folio(449,352,'03  FIBER',navy),
    'A makers’ weekend contents page mixes an irregular carved silhouette, a red ceramic cup and a group of sweeping fibers. The panels differ in width and color.',
    'Changing the medium, outline, width and palette gives each maker’s feature a distinct personality across one contents page.',
    'The left and right panels contain different subjects, marks and weights. They do not mirror one another around the page center.');

  P(91,'North Pier Print Fair',
    plate('#202d47') + rect(32,29,656,383,'#ecd9b2') + folio(51,60,'NORTH PIER ARTS COLLECTIVE',navy) +
    type(44,174,'PRINT',120,navy,{track:-3})+type(45,278,'FAIR',120,navy,{track:-3})+
    group('translate(509 171) rotate(-12)',repeat(4,i=>rect(i*5,-i*5,117,138,['#af5b46','#e5b86b','#384e61','#c05d4c'][i]))+line('M31 31H104M31 40H104M31 49H90',paper,2))+
    line('M50 306H658',navy,3)+type(50,348,'Saturday, May 16',29,navy,{serif:true})+folio(51,382,'WAREHOUSE B    /    10 AM–4 PM',navy),
    'Huge stacked words PRINT FAIR dominate a poster. A medium-sized date sits below a rule, followed by a much smaller venue and time.',
    'The event name catches your eye first, the date follows, and the venue and time come last. Changes in type size establish that reading order.',
    'The printed letters and information are complete. You can read their order from size and placement without completing missing shapes.');

  P(95,'The Morning Circular',
    plate('#c2c9bd')+rect(30,23,660,393,'#f7f2df')+type(359,64,'The Morning Circular',30,navy,{serif:true,anchor:'middle'})+
    line('M49 78H669',navy,4)+folio(51,101,'CITY DESK   /   THURSDAY',navy)+
    type(46,174,'The pier reopens',57,navy,{serif:true})+type(50,211,'Ferries return to the east bank this spring.',24,navy,{serif:true,weight:400})+
    rect(50,234,296,119,'#aac2be')+shape('M50 325L98 307H176V290H203V310L271 318 303 307 346 318V353H50Z','#486871')+
    line('M77 310L103 270H161L184 301','#f2e8cd',5)+copy(365,245,130,9,'#928e7b')+copy(514,245,130,9,'#928e7b')+
    type(51,378,'The first ferry at East Pier.',15,navy,{serif:true,italic:true}),
    'A newspaper page carries a large story headline, a smaller explanation, columns of fine text and a small italic caption under a ferry drawing.',
    'The headline, deck, body type and caption form distinct levels of importance. Their relative sizes tell a reader where to enter the article and what to read next.',
    'All text is printed on the same smooth field. Type size and placement, rather than surface texture, determine the order of attention.');

  const formats = [
    [window.elements, {
      10:'Transit map',13:'Nautical chart',19:'Orchestra program',22:'Theater poster',
      27:'Postage stamp series',33:'Theater flyer',36:'Screenprint proof',41:'Garden event poster',
      46:'Packaging',48:'Theater cue sheet',53:'Journal cover',57:'Film poster',
      62:'Object catalog',68:'Ceramics catalog',72:'Workshop manual',75:'Bookbinding field guide',
      78:'Workshop poster',82:'Archive specimen sheet',87:'Architectural illustration',89:'Book cover'
    }],
    [window.principles, {
      8:'Library announcement',12:'Ferry insignia',16:'Film poster',21:'Naturalist journal cover',
      26:'Concert poster',31:'Newspaper column illustration',35:'Watershed report',40:'Trail map',
      44:'Gift packaging',49:'Restaurant wall tile',53:'Public art proposal',57:'Sculpture proposal',
      61:'Music review layout',66:'Dance program',70:'Wayfinding signs',74:'Newsletter spread',
      80:'Collection catalog',85:'Magazine contents page',91:'Print fair poster',95:'Newspaper front page'
    }]
  ];
  for (const [deck,labels] of formats) {
    for (const [index,label] of Object.entries(labels)) deck[index].format = label;
  }
})();
