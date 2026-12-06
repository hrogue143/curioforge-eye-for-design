/* Original print and environmental graphics for the Gestalt and Mixed Review decks. */
(() => {
  'use strict';
  const ink = '#1b2130', cream = '#f7f1df', red = '#d94332', navy = '#1c3159';
  const serif = { family: 'Georgia,serif' }, bold = { weight: 800 };
  const mono = { family: 'monospace', weight: 600, spacing: 1 };
  const center = { anchor: 'middle' };
  const escape = v => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  const rect = (x,y,w,h,fill,rx=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const circ = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const shape = (d,fill,stroke='none',width=0) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const rule = (d,stroke,width=2) => shape(d,'none',stroke,width);
  function tx(x,y,value,size,fill,o={}) {
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="${o.family || 'Arial,Helvetica,sans-serif'}" font-weight="${o.weight || 400}" font-style="${o.italic ? 'italic' : 'normal'}" letter-spacing="${o.spacing || 0}" text-anchor="${o.anchor || 'start'}">${escape(value)}</text>`;
  }
  const lines = (x,y,words,size,leading,fill,o={}) => words.map((w,i)=>tx(x,y+i*leading,w,size,fill,o)).join('');
  const plate = (bg,art) => rect(0,0,720,440,bg)+art;
  const seq = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
  const group = (transform,art) => `<g transform="${transform}">${art}</g>`;
  const star = (x,y,r,fill) => {
    const pts=Array.from({length:10},(_,i)=>{
      const a = Math.PI*i/5-Math.PI/2, radius = i%2 ? r*.42 : r;
      return [x+Math.cos(a)*radius,y+Math.sin(a)*radius].join(' ');
    });
    return shape('M'+pts.join('L')+'Z',fill);
  };
  function card(deck,index,title,clue,why,otherWhy,alt,svg) {
    Object.assign(window[deck][index], {title,clue,why,otherWhy,alt,svg});
  }

  // Grouping by spacing in menus, concert programs and museum labels.
  card('gestalt',6,'The brass room','Which words would you read together when ordering?',
    'Each dish sits just above its description. The taller gaps between entries tell you which ingredients go with which dish.',
    'The menu has no line or bracket linking a dish to its ingredients. The small vertical gap makes the association.',
    'A persimmon panel reads The Brass Room. On the facing cream menu, three dish names sit just above their ingredient lists, with generous space between dishes.',
    plate('#ed6346',tx(35,53,'NIGHT MENU',17,ink,mono)+lines(33,175,['The','Brass','Room'],76,72,ink,{...serif,italic:true})+
      rect(302,0,418,440,cream)+tx(334,55,'FROM THE KITCHEN',17,ink,mono)+
      [['Roasted squash','Brown butter, sage and hazelnuts'],['Pearl couscous','Lemon, peas and wild mint'],['Plum tart','Almond cream and black tea']].map(([a,b],i)=>tx(334,120+119*i,a,32,ink,serif)+tx(336,148+119*i,b,16,ink)).join('')));
  card('gestalt',13,'Side B, live','Which band is listed for each date?',
    'Each date sits immediately above its two performers. The blank space between the three listings separates one night’s lineup from the next.',
    'All of the letters are fully drawn. Reading the schedule depends on the spacing between entries.',
    'A purple gig program shows three dates and their performers in distinct, unboxed stacks. A yellow record illustration fills the right-hand side.',
    plate('#472481',tx(35,57,'SIDE B / LIVE',38,'#ffe686',bold)+
      [['MAY 02','Aster Bell','Paper Dial'],['MAY 09','Juno Park','The Doves'],['MAY 16','Dust Choir','Night Fern']].map(([d,a,b],i)=>tx(38,106+112*i,d,16,'#ffe686',mono)+lines(38,135+112*i,[a,b],23,24,'#fff9ee',bold)).join('')+
      circ(548,226,141,'#ffe686')+seq(8,i=>`<circle cx="548" cy="226" r="${60+9*i}" fill="none" stroke="#472481" stroke-width="1.5"/>`)+circ(548,226,41,'#ed82a1')+circ(548,226,7,'#472481')));
  card('gestalt',19,'Field drawers','Which caption belongs to each specimen?',
    'Each shell has a caption tucked immediately beneath it. The wide gaps from one specimen to the next keep each object and its caption together.',
    'The shells and letters have complete outlines. You can match the labels by how near they are to the specimens.',
    'An ivory specimen plate presents three different shells, each sitting close above its own two-line label, with open space between specimens.',
    plate('#eee4cd',tx(32,47,'THE LITTORAL CABINET',27,navy,{...serif,weight:700})+rule('M32 63H688',navy)+
      shape('M53 233 Q70 175 127 139 Q172 178 174 226 Q135 263 53 233Z','#e09a6c',navy,3)+seq(7,i=>rule('M127 147Q'+(94+10*i)+' 194 '+(62+17*i)+' 231',navy,2))+
      shape('M294 231C270 188 321 154 363 169C408 185 408 238 369 252Q328 269 294 231Z','#e6ad95',navy,3)+rule('M329 210C330 179 376 185 382 210C392 243 343 252 327 230Q312 204 345 199Q365 199 361 217Q355 224 350 218',navy,4)+
      shape('M520 238Q550 216 571 157L583 172L594 167L596 181L608 179L607 194L622 195Q614 244 534 258Z','#d8b15c',navy,3)+seq(5,i=>rule('M'+(550+i*10)+' '+(228-i*11)+'q23 3 38 15',navy,2))+
      [['Fan scallop','LOT 18'],['Moon snail','LOT 23'],['Crown conch','LOT 47']].map(([a,b],i)=>tx(117+229*i,293,a,26,navy,{...serif,...center})+tx(117+229*i,319,b,14,navy,{...mono,...center})).join('')+tx(34,404,'ESTUARY COLLECTION   /   PLATE VII',14,navy,mono)));
  card('gestalt',22,'Switchboard nights','Which windows catch your eye as one group?',
    'The glowing yellow windows read together across an otherwise even grid. Matching color distinguishes them despite their scattered positions.',
    'The yellow windows have empty gaps between them. There is no line or bridge connecting them.',
    'A midnight-blue cover reads After Hours. A regular grid of apartment windows fills the right page. Scattered yellow windows stand out among slate-blue windows.',
    plate('#111e38',rect(297,28,396,385,'#233554')+seq(42,i=>{const x=312+(i%6)*62,y=41+Math.floor(i/6)*52;return rect(x,y,48,39,[1,8,10,15,24,28,32,39].includes(i)?'#ffd65a':'#6b7c97')+rect(x+22,y,3,39,'#233554');})+
      tx(28,52,'A CITY JOURNAL',15,'#f3d98b',mono)+lines(25,178,['After','Hours'],66,68,'#fff9e6',serif)+lines(29,337,['Who keeps the lights on','when a city goes to sleep?'],16,24,'#d9dfeb')+tx(29,405,'ISSUE 06',14,'#f3d98b',mono)));
  card('gestalt',28,'The dockside press','Which symbols belong to the same dispatch?',
    'The rust-colored pennants stand out as a family among the blue anchors. Their matching silhouette and color group them across the masthead panel.',
    'The symbols share the same uninterrupted paper. There are no individual boxes separating one family from the other.',
    'A cream maritime newspaper cover shows evenly spaced rust pennants and blue anchors mixed across one open grid.',
    plate('#f1ead9',tx(30,58,'Dockside Dispatch',51,navy,{...serif,weight:700})+tx(33,91,'PORT REPORTS     /     MORNING EDITION',15,navy,mono)+rule('M32 106H688',navy,5)+
      seq(28,i=>{const x=70+(i%7)*94,y=158+Math.floor(i/7)*72;return group('translate('+x+' '+y+')',[1,4,9,13,17,21,26].includes(i)?rule('M-12 22V-25',red,4)+shape('M-10 -25L27 -13L-10 0Z',red):rule('M0 -15V18M-10 -7H10M-19 2Q-17 15 0 20Q16 15 19 2',navy,4)+`<circle cy="-19" r="5" fill="none" stroke="${navy}" stroke-width="3"/>`);}) ));
  card('gestalt',32,'The shuttle calendar','Which dates offer the late service?',
    'The late departures all use the same dark lozenge and white numbers. The shared graphic treatment makes those dates easy to find across the grid.',
    'Every date uses the same calendar field. Its position inside a different box does not indicate late service.',
    'A yellow transit calendar lists dates in five evenly spaced rows. Several date numbers are white inside dark lozenges matching the late-service symbol in the key.',
    plate('#f5d75e',tx(32,60,'Last shuttle',50,ink,bold)+rect(34,84,41,20,ink,10)+tx(84,101,'LATE SERVICE',15,ink,mono)+tx(509,55,'NOVEMBER',21,ink,mono)+
      seq(30,i=>{const x=66+(i%6)*114,y=159+Math.floor(i/6)*59,late=[1,8,12,17,21,29].includes(i);return(late?rect(x-31,y-27,62,38,ink,19):'')+tx(x,y,String(i+1),26,late?'#fff5d7':ink,{...bold,...center});})));
  // Implied silhouettes: the missing contours contribute actual information.
  card('gestalt',35,'The midnight tent','What structure do the pieces suggest?',
    'Short strips establish the peak, lower corners and opening of a circus tent. Your eye completes the sloping canvas between them.',
    'There is no shading or change of plane. The tent becomes recognizable from a broken outline.',
    'A red circus poster has cream line fragments marking a tent peak, both eaves, its lower corners and an arched door. Long stretches of canvas outline are absent.',
    plate('#b52f29',tx(360,58,'MIDNIGHT MATINÉE',36,'#fff1bf',{...bold,...center,spacing:2})+
      rule('M330 127L360 96L391 127 M197 185L152 211H196 M523 185L568 211H524 M167 232L180 305H219 M553 232L540 305H501 M301 307Q309 260 328 245 M392 245Q410 260 419 307',cream,12)+
      shape('M359 95V66L394 74L359 83Z','#ffcb51')+tx(360,377,'ONE NIGHT ONLY',26,cream,{...serif,...center,italic:true})+tx(360,409,'THE NORTHFIELD CIRCUS',14,'#ffce68',{...mono,...center})));
  card('gestalt',41,'Chamber of strings','What instrument appears in the empty intervals?',
    'The bridge, sound holes and separated pieces of the curving sides let you complete the outline of a cello.',
    'The poster uses flat ink throughout. Its instrument is suggested by missing contours rather than by modeled volume.',
    'A black chamber-music poster has isolated gold curves suggesting the two shoulders, narrow waist and round base of a cello. Four thin strings run down the middle.',
    plate('#151e25',tx(32,53,'EMBER / ENSEMBLE',16,'#f8c566',mono)+lines(32,151,['Low','strings'],58,57,cream,serif)+tx(34,342,'An evening for cello',20,cream,{...serif,italic:true})+tx(34,386,'STUDIO 04  /  8 PM',15,'#f8c566',mono)+
      rule('M482 157Q440 144 421 172 M546 157Q586 143 605 172 M420 202Q432 221 446 225Q432 240 423 253 M606 202Q593 221 580 225Q593 240 603 253 M419 288Q416 332 453 350 M606 288Q612 330 575 350 M476 361Q513 372 552 361', '#efbd65',8)+
      rect(502,76,22,85,'#efbd65')+circ(513,73,16,'#efbd65')+rule('M505 95V332M510 95V332M515 95V332M520 95V332','#bca47d',1.6)+rule('M480 276Q486 256 481 245Q477 236 484 230 M541 276Q547 256 542 245Q538 236 545 230','#efbd65',4)+rule('M494 280Q512 273 531 280','#efbd65',5)));
  card('gestalt',47,'Corner store coffee','What object do the broken strokes bring to mind?',
    'Short rim and base strokes, two side fragments and an open handle establish a coffee mug. Your eye supplies the long missing intervals.',
    'The printed mark is flat and evenly inked. Shading and perspective play no part in completing the mug.',
    'A mint coffee label pairs bold type with a navy mug logo drawn in widely separated contour fragments. The handle and base are incomplete.',
    plate('#bfdec9',rect(24,24,672,392,'#bfdec9',4)+rule('M33 54H687M33 389H687',navy,2)+
      rule('M80 171V153H129 M239 153H279V179 M80 215V239 M279 214V240 M84 278Q94 301 118 301H143 M213 301H239Q262 301 273 281 M294 179Q336 172 339 209 M337 230Q330 252 296 255',navy,12)+
      lines(374,183,['Corner','Store'],57,59,navy,bold)+tx(378,302,'COFFEE ROASTERS',19,navy,mono)+tx(36,370,'HOUSE BLEND',14,navy,mono)+tx(684,370,'WHOLE BEAN',14,navy,{...mono,anchor:'end'})));
  card('gestalt',50,'Downriver','Trace the blue route on either side of the headline.',
    'The blue river approaches and leaves the type strip with the same direction and curvature. The eye follows one course behind the headline.',
    'The headline covers part of the river. It does not enclose the two blue sections as a group.',
    'A cream magazine cover has a broad blue river sweeping from the lower left to the upper right, interrupted by a wide orange title strip.',
    plate('#f3ebd8',tx(32,51,'COMMON WATER',33,navy,{...serif,weight:700})+tx(680,47,'JOURNAL 08',14,navy,{...mono,anchor:'end'})+
      rule('M-50 460C114 438 148 290 273 283S402 285 468 180S610 96 768 71','#91ae99',100)+rule('M-50 460C114 438 148 290 273 283S402 285 468 180S610 96 768 71','#216a92',68)+
      rect(0,168,720,100,'#f5a266')+tx(32,246,'Downriver',85,navy,{...serif,italic:true})+tx(683,241,'FIELD NOTES',16,navy,{...mono,anchor:'end'})+
      tx(682,390,'A walk from lock to estuary',20,navy,{...serif,anchor:'end'})+tx(682,414,'WORDS BY ELLIS WREN',13,navy,{...mono,anchor:'end'})));
  card('gestalt',55,'The north loop','How do you read the two paths at their crossing?',
    'Each trail keeps a smooth direction through the intersection. Your eye follows its curve instead of taking a sharp turn onto the other trail.',
    'The paths are unboxed. Their course through the crossing comes from the direction of the lines.',
    'A dark park trail sign shows two cream paths crossing diagonally. One sweeps from Birch to Cove, the other from Mill to South Gate.',
    plate('#173f39',tx(30,56,'THE NORTH LOOP',32,'#ffe8a1',bold)+tx(31,85,'MARSH RESERVE / WALKING GUIDE',14,'#f4e9ca',mono)+
      rule('M88 322C212 324 288 271 367 220S533 146 632 150 M89 143C237 137 299 173 367 220S501 334 631 328','#f8ebbf',8)+
      [[88,322,'BIRCH'],[89,143,'MILL'],[632,150,'COVE'],[631,328,'SOUTH GATE']].map(([x,y,l])=>circ(x,y,9,'#ffad6d')+tx(x,y+(y<200?-19:34),l,15,'#f8ebbf',{...mono,...center})).join('')+
      tx(32,410,'TRAILHEAD MAP',13,'#ffad6d',mono)+tx(683,410,'OPEN DAWN TO DUSK',13,'#f4e9ca',{...mono,anchor:'end'})));
  card('gestalt',60,'The sound travels','How does the ribbon lead you between the pages?',
    'The ribbon exits the left panel and enters the right at the same height and angle. You follow a single sweep across the white gutter.',
    'The broad ribbon is smooth throughout. Its path across the break supplies the strongest clue.',
    'A double-page music feature carries a red sweeping ribbon across both cream pages. A white book gutter briefly interrupts it.',
    plate('#f3ecd9',tx(27,46,'SIGNAL / AUDIO QUARTERLY',14,ink,mono)+tx(386,46,'LISTENING ROOM',14,ink,mono)+
      rule('M-28 331C114 380 137 120 300 161S539 364 749 167','#b6413a',28)+
      rect(351,0,18,440,'#fffdf4')+lines(28,108,['Sound in','transit'],40,39,ink,{...serif,italic:true})+lines(431,77,['A field recording begins at the platform.','It ends two stations past the river.'],14,19,ink,serif)+
      tx(27,405,'16',14,ink,mono)+tx(686,405,'17',14,ink,{...mono,anchor:'end'})));
  card('gestalt',63,'Matinée / midnight','Which short films play at the same screening?',
    'Each pair of film titles sits inside one colored ticket. A title near the middle belongs with the other title on its ticket, even when another sits nearby on the adjacent ticket.',
    'No line joins one film title to another. The ticket boundary tells you which films share a screening.',
    'Two cinema tickets sit side by side, blue and orange, each containing a screening time and two film titles. The titles are positioned near the ticket ends.',
    plate('#25292d',tx(29,59,'PAVILION PICTURES',30,'#fff8dc',bold)+tx(31,88,'TWO SHORTS WITH EVERY TICKET',14,'#d3d3c9',mono)+
      [[26,'#a9c9ec','14:00','Little Lake','Shorebirds'],[365,'#f2a480','23:00','First Frost','Half Moon']].map(([x,b,t,a,z])=>rect(x,132,329,209,b,12)+
        tx(x+17,169,t,20,ink,mono)+tx(x+17,202,'DOUBLE FEATURE',13,ink,mono)+tx(x+17,271,a,26,ink,serif)+tx(x+310,305,z,26,ink,{...serif,anchor:'end'})+
        circ(x,236,9,'#25292d')+circ(x+329,236,9,'#25292d')).join('')+tx(31,403,'ADMIT ONE  /  RIVERSIDE HALL',15,'#fff8dc',mono)));
  card('gestalt',68,'Weather desk','Which readings belong to the same station?',
    'Temperature and wind are paired by the pale panel surrounding each station. The two readings need no connecting arrows or matching units.',
    'All three station panels have complete boundaries. No missing outline has to be filled in.',
    'A green field report contains three cream weather panels, each with a station name, a large temperature at left and a wind reading near its right edge.',
    plate('#204e49',tx(32,54,'Weather desk',42,cream,serif)+tx(685,52,'COASTAL OBSERVATORY',15,cream,{...mono,anchor:'end'})+
      [['BAY POINT','18°','NE 12'],['WEST LIGHT','15°','S 08'],['GULL BANK','17°','NW 14']].map(([n,t,w],i)=>rect(32,87+i*107,656,93,'#f0eed5',6)+
        tx(51,115+i*107,n,15,navy,mono)+tx(50,161+i*107,t,39,navy,bold)+tx(659,150+i*107,w,26,navy,{...mono,anchor:'end'})).join('')));
  card('gestalt',73,'Two boxes of tea','What makes each ingredient list belong to a blend?',
    'Every tin label has its own broad colored field. The ingredients at the edge of one label belong to the blend inside that same boundary.',
    'Each label is a complete rectangle with visible edges. There are no missing pieces to infer.',
    'Two adjacent rectangular tea labels in deep plum and light yellow each contain a different blend name and ingredient list. A plum illustration and citrus slice decorate the labels.',
    plate('#d8cebc',rect(28,45,327,349,'#5c314d',9)+rect(365,45,327,349,'#f4db81',9)+
      tx(48,79,'HEARTH / TEA WORKS',13,cream,mono)+tx(386,79,'HEARTH / TEA WORKS',13,ink,mono)+
      circ(125,177,48,'#c682a1')+circ(185,194,39,'#97627f')+rule('M132 133Q136 111 154 107 M179 158Q185 132 199 132','#d8dc92',5)+
      circ(523,184,59,'#f19a40')+circ(523,184,47,'#f9e09b')+seq(8,i=>group('rotate('+i*45+' 523 184)',rule('M523 184V142','#e77839',3)))+
      tx(46,289,'Orchard dusk',37,cream,serif)+tx(386,289,'Golden peel',37,ink,serif)+tx(48,344,'Plum • Assam • rose',17,cream)+tx(386,344,'Orange • ginger • fennel',17,ink)));
  card('gestalt',76,'The pass between','What symbol appears between the two dark blocks?',
    'The light gap between the navy masses takes on the shape of a right-pointing arrow. You can read the same edges as parts of either the arrow or the blocks.',
    'There are no paired or linked symbols here. The arrow emerges from the unprinted space between the dark pieces.',
    'A cream wayfinding poster has two navy land masses fitted close together. The cream gap widens into a triangular arrowhead pointing to the right.',
    plate('#f5eac8',tx(33,57,'EAST PASS',36,navy,bold)+tx(681,54,'RIDGE WAY / 02',15,navy,{...mono,anchor:'end'})+
      shape('M36 101H684V211H568L431 146V199H36Z',navy)+shape('M36 264H431V317L568 237H684V356H36Z',navy)+
      tx(35,402,'FOOTPATH TO THE OUTLOOK',17,navy,mono)+tx(683,402,'2.4 KM',17,navy,{...mono,anchor:'end'})));
  card('gestalt',82,'Open to the night','What can you see if you look at the cream shape first?',
    'The cream edge describes a crescent moon and also the brow, nose and chin of a dark face. Your attention changes which side of the shared edge seems to be the subject.',
    'No line joins a face to a separate moon. One boundary participates in both readings.',
    'A navy poetry jacket shows a cream crescent whose inside edge forms the profile of a face, with a brow, projected nose, lips and chin.',
    plate('#192741',tx(35,55,'NIGHT SHELF  /  POETRY',15,'#e5c771',mono)+
      shape('M550 71C390 72 324 209 375 329Q424 419 555 383Q481 377 462 333Q451 310 464 295Q477 290 488 287Q499 280 491 272L481 266Q497 263 489 254L481 250Q486 245 501 243Q515 239 505 230L474 207Q469 199 480 187Q488 179 480 161Q466 137 488 112Q512 87 550 71Z','#f5e8b9')+
      lines(35,165,['Open to','the night'],46,54,cream,{...serif,italic:true})+tx(37,346,'Selected poems',20,cream,serif)+tx(35,389,'N. MARLOW',16,'#e5c771',mono)));
  card('gestalt',87,'The hidden fir','Which silhouette appears between the cliff walls?',
    'Two green cliff faces share their stepped edges with a pale fir tree. Looking at the pale space turns the background into the subject.',
    'The scene contains a single central tree silhouette. No group of matching marks needs to be sorted.',
    'Two dark green cliffs flank a cream opening shaped like a pine tree, with stepped branches and a short trunk. Pine Gap is printed below.',
    plate('#e8e0bd',shape('M40 41H345V96L320 133H337L301 184H327L274 243H312L247 302H338V345H40Z','#264a42')+
      shape('M680 41H375V96L400 133H383L419 184H393L446 243H408L473 302H382V345H680Z','#264a42')+
      shape('M40 41H360L345 96H40Z','#264a42')+shape('M680 41H360L375 96H680Z','#264a42')+
      tx(40,403,'Pine Gap',48,'#264a42',{...serif,weight:700})+tx(682,401,'WOODLAND RESERVE',17,'#264a42',{...mono,anchor:'end'})));
  card('gestalt',91,'Patch bay','How do you know which input feeds each output?',
    'Each cable physically joins one jack on the left to one on the right. You can follow an exact pair even where two cables cross.',
    'The jacks all sit on one faceplate. An enclosure cannot tell you which particular two form a pair.',
    'A lilac recording-studio panel has three labeled inputs and three outputs. Pink, yellow and teal cables physically connect individual input-output pairs.',
    plate('#c4b7ce',tx(34,59,'CHANNEL WORKS',35,ink,bold)+tx(683,56,'STUDIO 03',14,ink,{...mono,anchor:'end'})+
      rect(32,90,656,309,'#282d37',14)+tx(68,133,'INPUT',15,cream,mono)+tx(656,133,'OUTPUT',15,cream,{...mono,anchor:'end'})+
      [['A','VOX',172],['B','KEYS',253],['C','BASS',332]].map(([n,l,y])=>tx(66,y+6,n,20,cream,mono)+tx(658,y+6,l,18,cream,{...mono,anchor:'end'})+circ(150,y,13,'#a8a2a5')+circ(545,y,13,'#a8a2a5')).join('')+
      rule('M150 172C291 172 392 252 545 253','#f5b2c7',8)+rule('M150 253C261 253 398 332 545 332','#f7d77b',8)+rule('M150 332C296 333 385 172 545 172','#8cdbd3',8)));
  card('gestalt',97,'One object, one tag','Which tag identifies the tall bottle?',
    'A visible string runs all the way from each bottle neck to its paper tag. You can trace the tall bottle’s string to the Amber tag even though another tag is closer.',
    'All objects share one open field. The outline of a label contains its text, but the string tells you which object it names.',
    'An auction catalog shows a tall blue bottle and a shorter green one; crossing strings lead from their necks to tags reading Sea glass and Amber.',
    plate('#f3e6ce',tx(30,55,'FOUND OBJECTS',29,ink,bold)+tx(682,53,'SALE CATALOGUE',15,ink,{...mono,anchor:'end'})+rule('M32 71H688',ink,1.5)+
      shape('M111 118H153V169Q182 190 186 209V321H80V211Q83 193 111 169Z','#63869a',navy,3)+rect(108,110,48,14,navy,3)+
      shape('M251 186H280V209Q305 225 307 244V321H225V244Q226 228 251 209Z','#8bab83',navy,3)+rect(248,178,35,12,navy,2)+
      rect(499,108,170,68,'#e1ceab',5)+rect(499,257,170,68,'#e1ceab',5)+
      rule('M150 138C225 143 359 321 515 287 M280 200C367 216 410 145 515 139','#533e31',3)+
      circ(515,139,4,'#533e31')+circ(515,287,4,'#533e31')+tx(535,149,'Sea glass',24,ink,serif)+tx(535,300,'Amber',24,ink,serif)+tx(32,395,'GLASS FROM THE RIVER MARKET',15,ink,mono)));

  // Applied examples from publishing, packaging, signs and posters.
  card('mixed',7,'Greenhouse survey','What carries the construction of the glasshouse?',
    'Thin ruled strokes describe the mullions, roof trusses and door. The drawing conveys the structure almost entirely through those marks.',
    'The glass panels share one paper tone. The building is not described by a scale from light to dark.',
    'A pale blue architecture plate uses uniform navy lines to draw a long glasshouse with a peaked roof and repeating window frames.',
    plate('#e2eded',tx(32,48,'BUILT / FIELD MEASURE',16,navy,mono)+tx(32,98,'Under glass',43,navy,serif)+
      rule('M70 331H650V180L565 126H171L70 186ZM70 186H515L565 126M515 186V331M515 186L579 143L650 180M70 217H515M70 276H515M515 217H650M515 276H650',navy,3)+
      seq(8,i=>rule('M'+(112+i*52)+' 330V186L'+(202+i*49)+' 129',navy,2))+
      rule('M537 330V215Q580 151 624 215V330M580 191V330M35 349H682',navy,2)+
      tx(33,402,'NORTH ELEVATION',15,navy,mono)+tx(687,402,'PLATE 14',15,navy,{...mono,anchor:'end'})));
  card('mixed',12,'Paper instruments','Which feature distinguishes the three objects?',
    'A triangle, a curved cutout and a blocky cross each have a distinct flat silhouette. Their contours carry the design.',
    'The three pieces use the same blue ink. There is little light–dark variation among them.',
    'An orange record sleeve displays a navy triangle, a winding cut-paper ribbon and a stepped cross. Each is printed in the same solid ink.',
    plate('#ff9b5a',tx(35,60,'PAPER INSTRUMENTS',34,navy,bold)+tx(35,90,'SIDE A  /  FIELD TRIO',15,navy,mono)+
      shape('M47 313L132 144L213 313Z',navy)+shape('M238 146C366 118 414 192 367 240Q332 274 400 292L384 323C270 297 272 245 311 209Q338 179 240 187Z',navy)+
      shape('M501 143H575V194H642V259H575V322H501V259H441V194H501Z',navy)+
      rule('M33 353H687',navy)+tx(34,402,'Three studies for prepared piano',23,navy,{...serif,italic:true})));
  card('mixed',16,'Sunroom / cellar','What sets the two moods in this pair of covers?',
    'The same scene uses warm orange and pink on the left and cooler teal and blue on the right. The change in hue shifts its mood.',
    'The windows, bowls and shadows keep the same relative sizes on both covers.',
    'Two same-size magazine covers show the same window and bowl. One uses peach, orange and red, while the other uses turquoise, indigo and green.',
    plate('#e5dfd3',[[24,'#f8b290','#ed6556','#ba4238','#fedc81','SUNROOM'],[369,'#9bd1c9','#448a9f','#294a78','#b8dcbd','CELLAR']].map(([x,b,a,d,l,name])=>rect(x,24,326,392,b)+
      tx(x+18,70,name,33,d,bold)+tx(x+19,95,'A TABLE JOURNAL',13,d,mono)+rect(x+45,127,236,156,a)+
      circ(x+216,176,29,l)+rect(x+157,127,6,156,b)+rect(x+45,203,236,5,b)+
      shape('M'+(x+16)+' 340L'+(x+267)+' 278L'+(x+307)+' 304L'+(x+60)+' 379Z',d)+
      shape('M'+(x+73)+' 267H'+(x+255)+'Q'+(x+238)+' 333 '+(x+164)+' 333Q'+(x+99)+' 332 '+(x+73)+' 267Z',l)+
      tx(x+17,394,'ISSUE ONE',13,d,mono)).join('')));
  card('mixed',21,'Before daylight','How does the illustration separate the ridgelines?',
    'The silhouettes step from pale gray at the horizon to charcoal in front. Those changes in lightness separate the layers of the landscape.',
    'The slopes have smooth, equally flat surfaces. Differences in grain or surface marks do not separate them.',
    'A monochrome travel feature layers four smooth mountain ranges in progressively darker gray. A pale circular moon sits above the horizon.',
    plate('#ecebe6',tx(30,45,'CROSS COUNTRY',15,ink,mono)+tx(29,105,'Before daylight',49,ink,{...serif,italic:true})+
      circ(556,141,42,'#f9f8f3')+shape('M0 248L90 223L172 232L282 179L335 194L443 148L520 188L605 156L720 201V440H0Z','#b6b8b5')+
      shape('M0 271L128 219L209 247L279 219L368 269L477 199L601 237L720 184V440H0Z','#888c89')+
      shape('M0 292L84 256L172 281L285 249L400 290L525 253L624 289L720 247V440H0Z','#5d6260')+
      shape('M0 365L121 332L208 347L325 299L495 355L594 328L720 351V440H0Z','#303636')+tx(33,405,'HILL COUNTRY / A WALKING ESSAY',15,'#f8f7ed',mono)));
  card('mixed',26,'Folded stool','What makes the object look solid?',
    'Three faces meet at the seat corner and take different amounts of light. The open space beneath the stool and its cast shadow reinforce its depth.',
    'A single stool fills the product study. The important visual information is how its faces turn in space.',
    'A catalog spread shows one coral folded-metal stool with a bright top, dark side, open bottom and cast shadow. A small product note sits on the left.',
    plate('#eee6d8',tx(33,49,'OBJECT INDEX',17,ink,mono)+lines(31,149,['Folded','stool'],55,56,ink,serif)+
      lines(34,299,['A single sheet of steel,','creased twice to stand.'],18,25,ink,serif)+tx(34,389,'WORKSHOP EDITION',14,ink,mono)+
      shape('M301 332L497 381L674 310L505 281Z','#cdc0ab')+shape('M308 172L465 109L625 157L466 224Z','#ffab7d')+
      shape('M308 172L466 224V376L432 364V246L341 217V330L308 319Z','#df6750')+
      shape('M466 224L625 157V302L596 315V201L499 242V360L466 376Z','#a83838')+rule('M310 172L466 224L624 158','#f89c7b',3)));
  card('mixed',31,'The rubbing table','What makes the three printed samples feel different?',
    'Close parallel wood grain, woven over-and-under marks and speckled aggregate suggest three different surfaces.',
    'The samples are stationary blocks. The marks invite you to imagine touch rather than follow a route through the page.',
    'A material-library sheet displays three rubbings labeled Ash, Linen and Stone. The first has wavy grain loops, the second a woven grid and the third fine irregular flecks.',
    plate('#e6dfc8',tx(32,58,'The rubbing table',44,ink,serif)+tx(32,88,'MATERIAL LIBRARY / SURFACE RECORDS',14,ink,mono)+
      rect(31,119,205,216,'#bba78a')+rect(257,119,205,216,'#d2c59e')+rect(483,119,205,216,'#bbb6a2')+
      rect(36,123,196,208,'url(#gm-wood)')+
      `<defs><pattern id="gm-wood" width="73" height="120" patternUnits="userSpaceOnUse"><path d="M4 -8C-3 22 24 36 9 64S4 100 8 128M17 -8C10 32 42 38 24 75S20 99 22 127M36 -8C27 24 59 47 42 74S35 100 38 128M54 -8C46 25 76 48 60 70S52 102 59 128M69 -8C63 18 92 48 75 74" fill="none" stroke="#6c5946" stroke-width="2"/></pattern></defs>`+
      seq(20,i=>rule('M'+(264+10*i)+' 124v206','#826d4e',3))+seq(19,i=>rule('M261 '+(126+11*i)+'h197','#a59470',4))+
      seq(19,i=>seq(10,j=>rect(263+j*20+(i%2)*10,124+i*11,3,6,'#705f49')))+
      seq(168,i=>{const x=490+((i*71+i*i*13)%193), y=126+((i*47+i*i*19)%199);return shape('M'+x+' '+y+'l'+(2+i%5)+' -2 2 4 -4 2Z',i%3?'#68695b':'#e1ddca');})+
      ['Ash','Linen','Stone'].map((n,i)=>tx(32+226*i,377,n,28,ink,serif)).join('')+tx(687,414,'SHEET 03',13,ink,{...mono,anchor:'end'})));
  card('mixed',35,'The long arcade','Which detail makes the arcade seem to recede?',
    'The openings shrink toward a common point and their intervals narrow into the distance. The paving edges converge there as well.',
    'The illustration stays within a small range of blue-gray tones. Its depth comes from converging edges and scale.',
    'An architecture illustration shows a row of open arches growing steadily smaller toward a distant point. Floor seams approach the same point.',
    plate('#dce3df',tx(30,48,'PASSAGE / ARCHITECTURE',16,navy,mono)+tx(32,98,'The long arcade',46,navy,serif)+
      shape('M30 369L687 226V385H30Z','#aebbbd')+rule('M35 387L674 226M288 387L674 226M518 387L674 226','#758b97',2)+
      [[526,193,55,62],[466,183,77,87],[389,166,102,119],[285,141,133,159],[138,107,184,219],[20,114,193,235]].map(([x,y,w,h])=>shape('M'+x+' '+(y+h)+'V'+y+'l'+w+' '+(h*.23)+'v'+(h*.58)+'l-'+(w*.12)+' '+(h*.035)+'v-'+(h*.28)+'q-'+(w*.35)+' -'+(h*.43)+' -'+(w*.66)+' -'+(h*.04)+'v'+(h*.48)+'Z','#536d80')).join('')+
      tx(684,413,'PORTICO STUDIES',14,navy,{...mono,anchor:'end'})));
  card('mixed',38,'A little on either side','How do the facing pages hold each other in check?',
    'The large quiet circle on the left carries weight through its area. The smaller, densely set headline and dark square on the right counter it across the fold.',
    'All the shapes and letters are complete. The relationship is between their visual weights across the spread.',
    'A cream art-journal spread pairs a large pale green circle on the left with a compact dark square and a dense three-line title on the right.',
    plate('#f2ebd7',circ(183,225,122,'#89a893')+rect(354,0,6,440,'#e3dbc6')+
      tx(27,42,'STUDIO LETTER',13,ink,mono)+tx(689,42,'ESSAY / 04',13,ink,{...mono,anchor:'end'})+
      rect(419,116,57,57,ink)+lines(421,217,['Weight','of a','word'],46,43,ink,bold)+tx(425,339,'A note on the printed page.',17,ink,serif)+
      tx(31,408,'08',14,ink,mono)+tx(689,408,'09',14,ink,{...mono,anchor:'end'})));
  card('mixed',42,'The last seat','Where does your eye land before reading the words?',
    'A single scarlet seat interrupts the orderly rows of blue seats. The isolated change in color gives it immediate attention.',
    'Every seat has a complete outline. You notice the scarlet one immediately without filling in any missing edges.',
    'A midnight-blue theater poster reads The last seat. In neat rows of identical blue theater seats, just one seat near the middle is bright scarlet.',
    plate('#162640',tx(35,52,'FRIDAY / PAVILION THEATRE',16,'#d1e0e7',mono)+lines(34,175,['The','last','seat.'],72,66,'#fff1d7',{...serif,weight:700})+
      tx(36,388,'A ONE-ACT PLAY',14,'#ffc4b3',mono)+seq(35,i=>{const x=280+(i%7)*59,y=68+Math.floor(i/7)*66,fill=i===17?'#ff6854':'#6a87aa';return rect(x,y,40,31,fill,7)+rect(x-3,y+33,46,8,fill,3)+rect(x+2,y+42,5,6,fill)+rect(x+32,y+42,5,6,fill);})));
  card('mixed',46,'Soft / loud','What makes the two announcements feel so different?',
    'Heavy upright letters on a dark panel sit against fine italic letters on a pale panel. The opposition of weight and lightness makes the two voices distinct.',
    'Both panels have smooth, unmarked surfaces. The difference comes from typography and lightness.',
    'Two equal panels announce morning and evening music. Morning uses thin black serif italics on cream; Evening uses heavy cream capitals on navy.',
    plate(cream,rect(360,0,360,440,navy)+tx(27,43,'HALL PROGRAM',14,navy,mono)+tx(388,43,'HALL PROGRAM',14,cream,mono)+
      lines(28,178,['Morning','airs'],44,54,navy,{...serif,italic:true})+lines(382,178,['EVENING','DRUMS'],47,54,cream,bold)+
      tx(30,354,'08:00  /  Courtyard',20,navy,serif)+tx(386,354,'20:00  /  MAIN HALL',19,cream,bold)+
      rule('M28 379H324',navy,1)+rule('M385 379H682',cream,8)));
  card('mixed',51,'Fennel & fig','Can you identify the repeat unit on the wrapping?',
    'One leaf, a stem and two fig seeds repeat in regularly spaced rows. Turning every other unit makes a continuous wrapping-paper design.',
    'Each unit stays the same size from edge to edge. Its recurrence, rather than a change in size relationships, organizes the sheet.',
    'A cream belly band labeled Fennel & Fig crosses wrapping paper printed with rows of matching navy leaves and green fig seeds, alternately rotated.',
    plate('#d8aa88',`<defs><pattern id="gm-figpaper" width="132" height="88" patternUnits="userSpaceOnUse">${[0,1].map((flip)=>group('translate('+(flip?102:32)+' 44) rotate('+(flip?188:8)+')',
      shape('M-21 21Q-34 -11 13 -31Q32 4 -21 21Z',navy)+rule('M-23 26L12 -25','#dfb99c',2)+circ(18,15,7,'#4b704f')+circ(27,25,5,'#4b704f'))).join('')}</pattern></defs>`+
      rect(0,0,720,440,'url(#gm-figpaper)')+rect(0,154,720,132,cream)+tx(360,214,'Fennel & Fig',53,navy,{...serif,...center,italic:true})+tx(360,255,'PANTRY GOODS / SMALL BATCH',16,navy,{...mono,...center})));
  card('mixed',55,'The whale and the diver','What does the tiny diver tell you about the whale?',
    'Putting a familiar human body beside the whale gives a reference for its extraordinary size. Their relative dimensions carry the message.',
    'There is one whale and one diver. The poster gains its effect without a repeating beat of objects.',
    'A natural-history poster places the enormous blue profile of a whale next to a tiny diver, drawn against the same pale water.',
    plate('#d5e7df',tx(31,52,'OCEAN ATLAS',28,navy,bold)+tx(685,49,'NATURAL HISTORY / PLATE 05',14,navy,{...mono,anchor:'end'})+
      shape('M48 233C65 175 195 144 319 173C385 184 422 216 480 225Q494 201 520 187Q529 207 513 230Q548 217 573 228Q553 255 513 259Q482 291 428 278C334 290 282 314 164 301Q73 290 48 246Z','#396782')+
      shape('M186 275Q199 314 278 327Q260 299 231 278Z','#274e6b')+rule('M50 244Q109 273 172 263','#24465c',3)+circ(142,225,5,'#152e40')+
      circ(604,229,4,navy)+rule('M609 231l13 7 10 -4m-14 1 7 8m-17 -10 3 7',navy,3)+shape('M631 233l8 -4 -3 8Z',navy)+
      tx(32,379,'In the company of giants',39,navy,{...serif,italic:true})+tx(34,409,'A BLUE WHALE BESIDE A HUMAN DIVER',13,navy,mono)));
  card('mixed',59,'The final bend','Where does the sweep of the track take your eye?',
    'The lane markings enter at the lower left, bend together, and sweep up toward the finish. Their direction carries the eye across the poster.',
    'Several inks are used, but a progression from light to dark does not trace this route. The bend of the lanes does.',
    'An orange cycling poster has several long white and navy track lines rising from the lower left and turning toward a checkered finish in the upper right.',
    plate('#e97743',tx(29,54,'THE FINAL BEND',37,ink,bold)+tx(31,83,'CITY VELODROME / SATURDAY',14,ink,mono)+
      seq(5,i=>rule('M'+(-130+i*45)+' 470Q'+(210+i*25)+' '+(434-i*19)+' '+(348+i*23)+' '+(277-i*14)+'T'+(635+i*18)+' '+(104-i*12),i%2?cream:navy,i===2?14:5))+
      group('translate(566 90) rotate(-24)',seq(16,i=>rect((i%8)*12,Math.floor(i/8)*12,12,12,(i+Math.floor(i/8))%2?cream:ink)))+
      tx(686,409,'TRACK SERIES  /  ROUND THREE',14,ink,{...mono,anchor:'end'})));
  card('mixed',63,'Late shift percussion','How does the spacing create a musical beat?',
    'Tall and short strokes alternate in repeating bursts, followed by a wider pause. The eye reads a phrase, a rest, then the phrase again.',
    'Every graphic stroke uses the same dark ink. Changes of hue do not produce the beat.',
    'A cream percussion poster pairs four bursts of alternating tall and short black strokes with generous gaps between bursts.',
    plate('#f5e9c7',tx(32,50,'THE FOUNDRY PRESENTS',15,ink,mono)+tx(30,121,'Late shift',62,ink,{...serif,italic:true})+tx(682,107,'PERCUSSION',18,ink,{...mono,anchor:'end'})+
      seq(4,g=>[121,44,85,44,121].map((h,j)=>rect(44+g*171+j*22,261-h/2,10,h,ink,3)).join(''))+
      rule('M34 349H686',ink)+tx(32,390,'Tomas Reed / live',23,ink,serif)+tx(687,390,'09 NOV  /  21:00',14,ink,{...mono,anchor:'end'})));
  card('mixed',67,'The seed exchange','What keeps this set of objects interesting?',
    'The five seed packets change silhouette, color, lettering and illustration. Those differences give the spread visual range within one subject.',
    'The packets use flat, smooth inks. Their differences in shape and graphic treatment matter more than surface grain.',
    'An exhibition poster shows five dissimilar seed packets. Their designs include a radial sunflower, long beans, an angular corn ear, a spotted pea pod and a round tomato.',
    plate('#2f4744',tx(34,55,'The seed exchange',43,cream,serif)+tx(36,85,'COMMUNITY PRINT COLLECTION',14,'#d9d2a9',mono)+
      group('translate(34 165) rotate(-8)',rect(0,0,115,141,'#f4ca75')+seq(10,i=>group('rotate('+i*36+' 57 60)',`<ellipse cx="57" cy="37" rx="11" ry="23" fill="#e77744"/>`))+circ(57,60,20,'#593d35')+tx(9,123,'SUNFLOWER',15,ink,bold))+
      group('translate(151 132) rotate(4)',shape('M0 15L15 0H114V173H0Z','#d0dba7')+rule('M21 113Q43 18 89 29Q67 62 45 126M42 109Q98 87 93 55','#46694c',9)+tx(12,153,'Bean',21,ink,serif))+
      group('translate(289 169) rotate(-3)',rect(0,0,113,138,'#dfa384',9)+shape('M18 91L69 22L93 25L91 47L48 111Z','#f6d37e')+rule('M38 113Q45 68 70 56Q62 104 38 113','#506344',9)+tx(13,125,'CORN',16,ink,mono))+
      group('translate(425 138) rotate(7)',rect(0,0,107,171,'#dbbcc9')+shape('M12 98Q44 44 94 44Q68 94 12 98Z','#426c52')+seq(4,i=>circ(31+i*15,85-i*9,6,'#9ab57d'))+tx(11,145,'peas',24,ink,serif))+
      group('translate(565 161) rotate(-5)',rect(0,0,114,148,'#e9cfad')+circ(55,70,39,'#ba453b')+star(55,42,19,'#3d684b')+tx(14,128,'TOMATO',16,ink,bold))+
      tx(33,403,'FIVE GROWERS / ONE SPRING',15,cream,mono)));
  card('mixed',72,'Platform notices','Which departure time goes with which destination?',
    'Each time and destination sit nearly together, followed by a much larger gap before the next service. The spacing lets you read each pair quickly.',
    'No line joins a time to its destination. Nearness is the visual cue.',
    'A navy station sign lists three departures across its width. Each lime time sits just above a cream destination, with broad gaps between pairs.',
    plate('#192a43',tx(34,63,'Departures',50,cream,bold)+tx(682,59,'PLATFORM HALL',15,'#c2da8e',{...mono,anchor:'end'})+
      [['08:14','Marsh Pier'],['08:32','North Mill'],['09:05','Holly Bay']].map(([a,b],i)=>tx(35+i*236,211,a,45,'#cbe88a',mono)+tx(36+i*236,253,b,26,cream,bold)).join('')+
      tx(35,393,'LOCAL SERVICES  /  MORNING BOARD',16,'#c1cccf',mono)));
  card('mixed',75,'Ferry almanac','Which sailings use the same kind of vessel?',
    'A diamond consistently marks the fast boat across different times and routes. Its repeated shape makes those departures read as one category.',
    'Every mark has the same smooth printed surface. The key depends on a matching silhouette.',
    'A ferry timetable shows alternating circular and diamond symbols beside departure times, with a key for the fast boat and the regular ferry.',
    plate('#f4ead1',tx(30,56,'Ferry almanac',44,navy,{...serif,weight:700})+tx(32,85,'HARBOR WINTER SCHEDULE',14,navy,mono)+
      shape('M43 130l10 -10 10 10 -10 10Z',red)+tx(72,135,'Fast boat',17,navy)+circ(214,130,9,navy)+tx(233,135,'Regular ferry',17,navy)+
      ['East Quay','Harbor End','North Point'].map((n,i)=>tx(34+i*231,190,n,23,navy,serif)).join('')+
      seq(12,i=>{const x=42+Math.floor(i/4)*231,y=231+i%4*45;return ([0,3,5,7,8,10].includes(i)?shape('M'+x+' '+y+'l10 -10 10 10 -10 10Z',red):circ(x+10,y,9,navy))+tx(x+38,y+6,['08:25','10:40','12:15','15:50'][i%4],20,navy,mono);}) ));
  card('mixed',79,'The old light','What building appears from the separated pieces?',
    'The tiny lantern room, sloping wall fragments and base corners suggest a lighthouse. Your eye joins the pieces across the unprinted stretches.',
    'The building is recognizable through implied edges. There is no second object serving as a size reference.',
    'A coastal festival poster shows a white lantern room, separated sloping wall strokes and two bottom corners against navy. They imply a lighthouse.',
    plate('#213858',shape('M488 101L529 74L570 101Z','#fad583')+rect(502,111,55,22,'#fad583')+
      rule('M480 146H582 M509 164L501 196 M548 164L555 197 M490 241L484 275 M566 241L573 275 M477 314L472 337H496 M580 314L586 337H561','#faf0d4',9)+
      lines(31,132,['The','old light'],56,61,cream,{...serif,italic:true})+tx(34,269,'LIGHTHOUSE WEEKEND',17,'#fad583',mono)+
      lines(34,319,['Walk the sea wall.','Meet the keepers.'],18,25,cream,serif)+tx(33,399,'COASTAL ARCHIVE / 11–12 MAY',14,cream,mono)));
  card('mixed',87,'Market hall','Which vendors belong to the same room?',
    'Each pair of stalls sits inside its room’s outlined panel. Even the names beside the central divider belong to different rooms because of the boundary.',
    'The panels, lettering and background use the same lightness on both sides. Differences in tone do not sort the vendors.',
    'A market-hall directory shows two outlined room panels on one cream background. Each contains a room number and two stall listings.',
    plate('#f0e6d4',tx(32,62,'Market hall',46,ink,serif)+tx(682,59,'SATURDAY DIRECTORY',15,ink,{...mono,anchor:'end'})+
      [[30,'01','East Hall','Mill Bakery','Rowan Books'],[369,'02','West Hall','Iris Studio','Old Mill Clay']].map(([x,n,h,a,b])=>
        rule('M'+x+' 112h320v230h-320Z',ink,4)+tx(x+16,148,'ROOM '+n,15,ink,mono)+tx(x+16,202,h,33,ink,{...serif,italic:true})+
        tx(x+16,261,a,21,ink,bold)+tx(x+302,310,b,21,ink,{anchor:'end',weight:700})).join('')+
      tx(33,401,'RIVER STREET ENTRANCE',15,ink,mono)));
  card('mixed',98,'The spare key','Which object appears when you read the pale space?',
    'The cream channel between the two blue areas widens to a round bow and narrows to a toothed shaft. Seeing the channel as a key reverses what counts as background.',
    'The image depends on reading a shared contour. No connector links a key to another object.',
    'A mystery-book jacket uses two dark blue blocks whose cream gap forms a horizontal old-fashioned key with a circular bow and teeth.',
    plate('#f4dda2',tx(30,59,'The spare key',46,navy,{...serif,weight:700})+tx(681,51,'A MYSTERY',15,navy,{...mono,anchor:'end'})+
      shape('M31 91H689V187H572V210H282C260 175 245 154 204 154C165 154 141 180 134 210H31Z',navy)+
      shape('M31 231H134C141 267 167 292 204 292C246 292 266 270 284 234H468V262H493V237H523V255H549V231H572V213H689V350H31Z',navy)+
      circ(205,223,30,navy)+tx(32,401,'LINA MORROW',23,navy,bold)+tx(681,399,'HARBOR HOUSE / FICTION',13,navy,{...mono,anchor:'end'})));

  const formats = {
    gestalt: {
      6:'Restaurant menu',13:'Concert program',19:'Museum catalog',22:'Magazine cover',
      28:'Newspaper cover',32:'Transit calendar',35:'Circus poster',41:'Concert poster',
      47:'Coffee label',50:'Journal cover',55:'Wayfinding map',60:'Article spread',
      63:'Cinema tickets',68:'Weather bulletin',73:'Tea packaging',76:'Trail sign',
      82:'Book jacket',87:'Park identity poster',91:'Studio control panel',97:'Auction catalog'
    },
    mixed: {
      7:'Architecture plate',12:'Record sleeve',16:'Magazine covers',21:'Travel feature',
      26:'Product catalog',31:'Material sample sheet',35:'Architecture feature',38:'Magazine spread',
      42:'Theatre poster',46:'Music program',51:'Gift packaging',55:'Natural history poster',
      59:'Cycling poster',63:'Concert poster',67:'Exhibition poster',72:'Station sign',
      75:'Ferry timetable',79:'Festival poster',87:'Market directory',98:'Book jacket'
    }
  };
  for (const [deck, entries] of Object.entries(formats)) {
    for (const [index, format] of Object.entries(entries)) window[deck][index].format = format;
  }
})();
