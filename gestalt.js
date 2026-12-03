window.gestalt = (() => {
  const paper = '#f5efd9';
  const ink = '#172c34';
  const blue = '#304fd5';
  const orange = '#ed6747';
  const teal = '#247970';

  const circle = (x, y, r, fill) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const path = (d, attributes) => `<path d="${d}" ${attributes}/>`;
  const sheet = (background, inner) =>
    `<rect width="720" height="440" fill="${background}"/>${inner}`;

  // The three clusters all use the same mark, orientation, and size.
  const seeds = [[140,146], [190,146], [165,190], [115,190], [215,190], [140,234], [190,234],
                 [376,70], [426,70], [351,114], [401,114], [451,114], [376,158], [426,158],
                 [520,270], [570,270], [495,314], [545,314], [595,314], [520,358], [570,358]];
  const seedMarks = seeds.map(([x,y]) =>
    `<g transform="translate(${x} ${y}) rotate(-26)"><ellipse rx="18" ry="21" fill="${ink}"/>
    <path d="M0 -13 C-8 -3 6 5 0 13" fill="none" stroke="${paper}" stroke-width="2.5"/></g>`).join('');

  // Both dimensions have the same pitch, so there are no closer horizontal or vertical neighbors.
  const tokens = [];
  for (let row = 0; row < 5; row++) {
    for (let column = 0; column < 8; column++) {
      const x = 115 + 70 * column;
      const y = 80 + 70 * row;
      if (column === 2 || column === 5) {
        tokens.push(path(`M${x} ${y-22} l22 22 -22 22 -22 -22 Z`, `fill="${orange}"`));
      } else {
        tokens.push(circle(x, y, 17, paper));
      }
    }
  }

  // Only small open corners are drawn. The missing edges belong to the viewer.
  const openStar = path(
    'M334 119 L360 48 L386 119 M445 147 L540 151 L475 213 M453 276 L473 369 L392 322 M328 322 L247 369 L267 276 M245 213 L180 151 L275 147',
    `fill="none" stroke="${blue}" stroke-width="17" stroke-linecap="square" stroke-linejoin="miter"`
  );

  // One visible tangent through the intersection supports each uninterrupted trajectory.
  const sweeps = path('M-35 356 C119 367 245 350 360 220 C468 99 568 62 755 77',
                       `fill="none" stroke="${paper}" stroke-width="20"`) +
                 path('M-35 78 C119 60 245 95 360 220 C478 348 570 368 755 356',
                      `fill="none" stroke="${paper}" stroke-width="20"`);

  // Mirror the live edge exactly. Nose and chin belong to the adjacent dark field.
  const profile = 'M200 39 L520 39 C511 53 492 60 488 76 C485 94 497 107 486 122 Q483 128 476 132 Q482 144 468 159 L444 178 Q440 183 453 187 L460 190 Q463 194 457 199 L449 204 Q457 207 454 212 L448 216 Q455 228 442 239 C429 246 413 241 404 252 C379 281 385 318 406 340 C422 357 461 364 477 385 L482 400 L238 400 L243 385 C259 364 298 357 314 340 C335 318 341 281 316 252 C307 241 291 246 278 239 Q265 228 272 216 L266 212 Q263 207 271 204 L263 199 Q257 194 260 190 L267 187 Q280 183 276 178 L252 159 Q238 144 244 132 Q237 128 234 122 C223 107 235 94 232 76 C228 60 209 53 200 39 Z';

  // At each internal border the nearest two dots belong to different regions.
  const islands = [64, 266, 468].map(x =>
    `<rect x="${x}" y="111" width="188" height="218" rx="88" fill="${paper}" stroke="${ink}" stroke-width="5"/>
     ${[x+34, x+154].map(cx => circle(cx, 220, 17, ink)).join('')}`).join('');

  return [
    {term:'Proximity', other:'Closure', title:'Seed colonies',
     clue:'How many groups do you see at first glance?',
     why:'The little seed marks sit close together in three clusters. The much larger gaps between clusters tell your eye where each group ends.',
     otherWhy:'Closure would invite you to fill in a missing outline.',
     alt:'Twenty-one identical dark seed marks on a cream field form three separate clusters of seven. Wide gaps separate the clusters.',
     svg:sheet(paper,seedMarks)},
    {term:'Similarity', other:'Closure', title:'Signal flags',
     clue:'Which marks seem to belong together across the grid?',
     why:'The orange diamonds form two visible columns because they share a shape and color. Every mark sits on the same evenly spaced grid.',
     otherWhy:'Closure would ask your eye to complete a partly drawn shape.',
     alt:'Five rows of evenly spaced cream circles on dark blue. Orange diamonds replace the circles in the third and sixth columns.',
     svg:sheet(ink,tokens.join(''))},
    {term:'Closure', other:'Texture', title:'A borrowed constellation',
     clue:'What whole shape can you see in these separate marks?',
     why:'Five disconnected blue corners suggest a complete star. Your eye supplies the missing edges across the cream gaps.',
     otherWhy:'Texture describes a surface quality, such as roughness or smoothness.',
     alt:'Five separated angular blue strokes on cream mark the tips of a five-pointed star. Large gaps interrupt its outline.',
     svg:sheet(paper,openStar)},
    {term:'Continuation', other:'Proximity', title:'Crossing tides',
     clue:'Start at the lower left. Where does your eye go after the crossing?',
     why:'Your eye follows the same smooth curve through the crossing and out at the upper right. The aligned sections appear to belong to one path.',
     otherWhy:'Proximity groups separate objects according to how close together they sit.',
     alt:'Two broad cream curves cross in the center of a teal field. One sweeps from the lower left to the upper right and the other from the upper left to the lower right.',
     svg:sheet(teal,sweeps)},
    {term:'Figure–ground', other:'Rhythm', title:'Two at the table',
     clue:'Look first at the cream area, then at the dark edges.',
     why:'The cream center reads as a vase. When the dark shapes become the figures, their shared edges reveal two faces looking at each other.',
     otherWhy:'Rhythm uses a sequence of repeated visual beats to move your eye.',
     alt:'A cream vase silhouette stands against a dark field. Its sides also trace the foreheads, noses, lips, and chins of two inward-facing dark profiles.',
     svg:sheet(ink,path(profile,`fill="${paper}"`))},
    {term:'Common region', other:'Texture', title:'Compartments',
     clue:'Which two dots would you put in each set?',
     why:'Each cream enclosure holds a pair of dark dots. The boundary groups its two dots even where a dot in the next enclosure is closer.',
     otherWhy:'Texture describes how a surface looks or feels.',
     alt:'Three cream capsules sit side by side on orange. Each capsule encloses two dark dots near its opposite edges. Dots across adjacent borders are closer together than the two dots inside one capsule.',
     svg:sheet(orange,islands)}
  ];
})();

// Original studies of visual grouping, drawn in a 720 by 440 print frame.
(() => {
  const cards = [];
  const themes = [
    ['#f5efd9','#172c34','#344cc1','#e16749'], ['#ecebdc','#203c45','#168377','#d2674e'],
    ['#f7e8d4','#323042','#a54155','#376595'], ['#e9eddf','#183c3d','#2e648c','#cb6840'],
    ['#f5ecde','#2c343f','#79518b','#b95239'], ['#e3eced','#223643','#3659aa','#bc563b']
  ];
  const path = (d, attrs) => '<path d="'+d+'" '+attrs+'/>';
  const circle = (x,y,r,fill) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const rect = (x,y,w,h,fill,rx=0) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
  const group = (x,y,markup,scale=1,rotation=0) => '<g transform="translate('+x+' '+y+') rotate('+rotation+') scale('+scale+')">'+markup+'</g>';
  const n = (length, fn) => Array.from({length},(_,i)=>fn(i)).join('');
  const num = ['zero','one','two','three','four','five','six','seven','eight'];
  const wrong = {
    'Closure':'Closure is most evident when gaps invite the eye to complete a missing edge.',
    'Figure–ground':'Figure–ground centers on deciding which area reads as the subject and which recedes as its background.',
    'Proximity':'Proximity groups marks through the short distances between them.',
    'Common region':'Common region groups items that lie inside the same boundary.',
    'Connectedness':'Connectedness groups separate items when a visible connector joins them.',
    'Similarity':'Similarity groups marks through shared features such as shape, color, or orientation.',
    'Texture':'Texture describes how rough, smooth, or otherwise tactile a surface appears.',
    'Form':'Form concerns three-dimensional volume, often suggested by shading or visible planes.'
  };
  function add(term,other,title,why,alt,art,theme) {
    cards.push({term,other,title,why,otherWhy:wrong[other],alt,svg:rect(0,0,720,440,theme[0])+art});
  }
  const icons = {
    sprout:'M0 13Q-20 2-16-12Q-1-14 0 3Q6-15 19-13Q20 4 3 9L2 16Z',
    bee:'M-16-3Q-13-13-6-4Q-4-17 2-14Q8-10 4-4Q15-9 17-2Q18 5 8 8Q0 14-10 7Z',
    star:'M0-17L4-5 16-5 6 3 10 16 0 8-10 16-6 3-16-5-4-5Z',
    pebble:'M-17-3Q-13-14 1-13Q15-14 18 1Q19 10 5 13Q-11 16-17 7Z',
    fish:'M-20-10L-10-3Q4-17 19 0Q4 15-10 3L-20 10Z',
    leaf:'M-16 10Q-16-14 17-14Q18 11-10 15Z',
    kite:'M0-18L14-4 0 18-14-4Z',
    shell:'M-18 4Q-22-8-13-10Q-11-19-2-14Q7-22 11-12Q23-13 18 1L4 13H-3Z',
    berry:'M0-8Q12-15 15-4Q19 4 8 14L0 17Q-18 7-15-4Q-13-15 0-8Z',
    bird:'M-20-7Q-9-6 0 1Q12-11 20-8Q10-4 0 10Q-12-2-20-7Z',
    petal:'M0-18Q19-8 11 5Q7 13 0 16Q-17 6-12-4Q-9-13 0-18Z',
    dome:'M-17 10Q-15-15 0-15Q16-14 17 10Z',
    pin:'M0-16Q13-16 13-4Q13 4 0 18Q-14 4-13-4Q-13-15 0-16Z',
    chevron:'M-17-9L0-1 17-9 17 0 0 10-17 0Z',
    disc:'M0-13A13 13 0 1 1-.1-13Z',
    square:'M-12-12H12V12H-12Z',
    cross:'M-5-15H5V-5H15V5H5V15H-5V5H-15V-5H-5Z',
    triangle:'M0-16L16 12H-16Z',
    crescent:'M9-14A16 16 0 1 0 9 14Q-8 6 0-7Z',
    bar:'M-16-4H16V4H-16Z'
  };
  const mark = (name,x,y,fill,s=1,r=0) => group(x,y,path(icons[name],'fill="'+fill+'"'),s,r);
  const layouts = [
    [[145,135],[380,285],[585,108]], [[160,204],[397,110],[562,300]],
    [[105,130],[315,130],[545,130],[420,316]], [[190,116],[480,104],[175,308],[501,310]],
    [[119,232],[348,236],[578,232]], [[173,113],[330,292],[534,147]],
    [[124,107],[315,244],[530,319]], [[185,111],[504,111],[343,307]]
  ];
  const formations = [
    [[-16,-17],[18,-16],[-24,14],[10,11],[40,13]],
    [[-36,10],[-13,-11],[12,-23],[34,-41]],
    [[-32,-18],[1,-17],[35,-17],[-16,11],[18,11],[2,41]],
    [[-39,-11],[-13,-2],[14,6],[38,16]],
    [[-30,-16],[1,-31],[33,-13],[23,18],[-12,24]],
    [[-29,-20],[1,-19],[29,-20],[-29,11],[2,11],[29,11]]
  ];
  const prox = [
    ['Seed Islands','sprout','sprouts'],['Visitors at the Apiary','bee','bees'],['Night Almanac','star','stars'],
    ['Creek Bed','pebble','pebbles'],['Reef Census','fish','fish'],['Orchard Floor','leaf','leaves'],
    ['Festival Sky','kite','kites'],['Tide Pool Survey','shell','shells'],['Harvest Trays','berry','berries'],
    ['Dawn Flocks','bird','birds'],['Petal Drift','petal','petals'],['Hillside Camp','dome','tents'],
    ['Survey Pins','pin','map pins'],['Harbor Pennants','chevron','pennants'],['Counter Collection','disc','counters'],
    ['Mosaic Fragments','square','tiles']
  ];
  prox.forEach(([title,icon,noun],i)=>{
    const t=themes[i%6], centers=layouts[i%8];
    const art=centers.map(([x,y],j)=>formations[(i+j)%6].map(([dx,dy])=>mark(icon,x+dx,y+dy,t[2],.66)).join('')).join('');
    add('Proximity',i%2?'Closure':'Connectedness',title,'The '+noun+' form '+num[centers.length]+' groups. Gaps inside each group are much smaller than the stretches of empty paper between groups.',
      'Identical printed '+noun+' arranged in '+num[centers.length]+' separated clusters.',art,t);
  });
  const similar=[
    ['A Field of Signals','disc','kite',0,'a descending diagonal'],['Aster Calendar','square','star',1,'the two middle columns'],
    ['The Twin Reeds','leaf','leaf',2,'two vertical bands'],['Arrow Weather','chevron','chevron',3,'a rising diagonal'],
    ['The Orchard Ledger','berry','petal',4,'the middle row'],['Above the Cove','fish','fish',5,'the left and right columns'],
    ['Wayfinder','triangle','cross',6,'a narrow upright cross'],['Nocturne','disc','crescent',7,'a rectangular border'],
    ['Counter Weights','bar','bar',0,'a descending diagonal'],['Tide Calendar','shell','shell',4,'the middle row'],
    ['Quilt Index','kite','square',3,'a rising diagonal'],['Porch Light','dome','dome',2,'two vertical bands'],
    ['Wing Register','bird','pin',5,'the left and right columns'],['Pebble Archive','pebble','pebble',1,'the two middle columns']
  ];
  const select=(p,r,c)=>[r===c-1,c===3||c===4,c===2||c===5,r===6-c,r===2,c===0||c===7,(r===2&&c>=2&&c<=5)||(c===4&&r>0&&r<4),(r===0||r===4)?(c>=1&&c<=6):(c===1||c===6)][p];
  similar.forEach(([title,base,accent,pattern,location],i)=>{
    const t=themes[(i+1)%6];
    const cue=base!==accent?'shape':(i%2?'tilt':'color');
    const names={disc:'circles',kite:'diamonds',square:'squares',star:'stars',leaf:'leaves',chevron:'chevrons',petal:'petals',berry:'berries',fish:'fish',triangle:'triangles',cross:'crosses',crescent:'crescents',bar:'bars',shell:'shells',dome:'domes',bird:'birds',pin:'pins',pebble:'pebbles'};
    const detail = cue==='shape' ? 'Look for the '+names[accent]+' among the '+names[base]+'.' :
      cue==='tilt' ? 'Look for the '+names[base]+' turned at a different angle from their neighbors.' :
      'Look for the '+names[base]+' printed in the accent color.';
    const art=n(5,r=>n(8,c=>{
      const hit=select(pattern,r,c), rotated=cue==='tilt'&&hit,
        color=cue==='color'&&hit?t[3]:t[1];
      return mark(hit?accent:base,90+77*c,64+74*r,color,1.12,rotated?70:0);
    }));
    add('Similarity',i%2?'Common region':'Connectedness',title,detail+' Their shared '+cue+' makes them stand out in a group that traces '+location+'.',
      'An evenly spaced grid of '+names[base]+'. '+(cue==='shape'?'A second set of '+names[accent]+' traces ':'Marks with a different '+cue+' trace ')+location+'.',art,t);
  });
  // Each outline is a separate observational prompt, broken into a handful of visible strokes.
  const article = noun => (/^[aeiou]/i.test(noun) ? 'an ' : 'a ') + noun;
  const objects=[
    ['Night Lantern','lantern','M-47-78Q-47-128 0-128Q47-128 47-78L77-50 58 69 82 90H-82L-58 69-77-50Z'],
    ['First Light','sun','M0-105A105 105 0 1 1-.1-105Z'],
    ['Harbor Marker','anchor','M-12-106Q0-127 12-106L13-74 46-74 46-56 13-56 13 64Q53 59 78 26L58 26 85-12 111 28 96 27Q76 94 0 108Q-75 95-96 27L-112 28-85-12-60 26-77 26Q-55 58-13 64V-56H-46V-74H-13Z'],
    ['Open Air','balloon','M-4 97Q-90 20-90-40Q-89-116 0-115Q90-114 90-40Q89 18 8 96L17 111H-16Z'],
    ['Paper Runway','paper airplane','M-137-41L137-90 48 104 0 25-56 77-44-3Z'],
    ['Morning Cup','cup','M-105-74H51V-48Q133-62 125-6Q119 44 45 34Q23 101-31 99Q-96 97-105 16Z'],
    ['Mountain Mail','envelope','M-126-76H126V76H-126Z','M-123-73L0 15 123-73'],
    ['North Window','star','M0-111L26-39 102-38 42 10 64 87 0 43-64 87-42 10-102-38-26-39Z'],
    ['Under the Pier','fish','M-134-73L-74-25Q18-120 125-2Q26 104-74 28L-134 72Z'],
    ['Riverbank Leaf','leaf','M-109 77Q-136-80 111-100Q142 80-109 77Z','M-106 77Q3 4 87-69'],
    ['Studio Key','key','M-53-31A50 50 0 1 0-52 28H15V58H44V28H64V48H95V26H120V-6H-42Z'],
    ['The Little House','house','M-120-8L0-108 120-8 100-7 100 100H20V37H-25V100H-99V-7Z'],
    ['Botanical Specimen','tulip','M-86-78Q-57-67-43-40L0-105 41-40Q65-73 87-78Q100 3 28 42L10 46V113H-10V46Q-103 21-86-78Z'],
    ['Alpine Gate','mountain','M-142 85L-35-93 3-24 40-75 141 85Z'],
    ['Late Harvest','pear','M-7-105Q-11-132 12-141M-5-102Q33-110 38-69Q41-29 80 17Q124 97 22 108Q-91 127-91 56Q-94 27-58-14Q-41-34-39-68Q-33-100-5-102Z'],
    ['Waystation','arrow','M-130-31H16V-83L132 0 16 83V31H-130Z']
  ];
  objects.forEach(([title,noun,d,detail],i)=>{
    const edges=['arched handle and wide base','rounded rim','central shaft and curved flukes','rounded top and tied end','pointed nose and tilted wings','rounded bowl and loop handle','rectangular edge and folded flap','five pointed tips','tail and rounded body','tapered outer edge and center vein','round bow and toothed shaft','pitched roof and recessed doorway','petals and short stem','peaks and sloping sides','rounded base and narrow stem','straight shaft and pointed tip'];
    const t=themes[(i+2)%6], gaps=['80 38','69 34','92 40','76 37'][i%4],
      stroke='fill="none" stroke="'+t[2]+'" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"';
    const art=group(360,223,path(d,stroke+' stroke-dasharray="'+gaps+'"')+(detail?path(detail,'fill="none" stroke="'+t[1]+'" stroke-width="4"'):''),1.18,i%3===0?-4:0);
    add('Closure',i%2?'Common region':'Form',title,'The broken outline still reads as '+article(noun)+'. You can pick out the '+edges[i]+' and fill in the missing parts between strokes.',
      'An incomplete '+noun+' outline printed in thick strokes with gaps between them.',art,t);
  });
  // Two continuously turning traces cross; both remain visible on either side.
  const routes=[
    ['Confluence','M-240 104C-94 112-45 14 0 0S130-79 240-103','M-240-106C-103-108-49-21 0 0S105 101 240 95','lower left','upper right'],
    ['Overpass','M-240 14C-108 43-60 14 0 0S163-44 240-13','M-102-138C-90-57-28-22 0 0S103 64 125 132','left','right'],
    ['Ribbon Crossing','M-213 131Q-106 105 0 0T214-121','M-238-25Q-135-83 0 0T236 30','lower left','upper right'],
    ['Side Street','M-149-135C-61-103-34-28 0 0S109 67 147 134','M-235 63C-98 60-85 24 0 0S143-30 239-70','upper left','lower right'],
    ['Canal Bend','M-226 99Q-120 99 0 0T226-100','M-210-84Q-102-79 0 0T199 101','lower left','upper right'],
    ['String Duet','M-230-102C-95-135-64-41 0 0S159 86 230 120','M-244 81C-138 48-61 19 0 0S119-69 232-37','upper left','lower right'],
    ['Flyway','M-240 56C-140 109-64 27 0 0S109-113 238-70','M-176-120C-93-108-49-46 0 0S93 104 208 109','lower left','upper right']
  ];
  routes.forEach(([title,a,b,from,to],i)=>{
    const t=themes[i%6], line=(d,c,w)=>path(d,'fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"');
    const art=group(360,220,line(b,t[2],12)+line(a,t[2],12),1.22);
    add('Continuation','Common region',title,'Starting at the '+from+', the gradual bend carries your eye to the '+to+'. At the intersection, following the smooth path takes less of a turn than switching branches.',
      'Two same-color curved strokes cross. One trajectory leads from the '+from+' to the '+to+'.',art,t);
  });
  const traces=[
    ['Across the Courtyard',0,42],['Quayside Stripe',-12,18],['Along the Fold',12,36],['Eastbound',0,17],['Night Cable',10,24],['Turn of the River',-10,50],['Downhill Run',14,16]
  ];
  traces.forEach(([title,angle,amplitude],i)=>{
    const t=themes[(i+2)%6], pos=Array.from({length:3},(_,j)=>-67+67*j);
    let art=pos.map((y,j)=>path('M-290 '+y+' Q-145 '+(y-amplitude*2)+' 0 '+y+' T290 '+y,'fill="none" stroke="'+t[2]+'" stroke-width="'+(j===1?14:5)+'"')).join('');
    art+=rect(-30,-166,60,332,t[0])+path('M-28-164V164M28-164V164','stroke="'+t[3]+'" stroke-width="2"');
    art=group(360,220,art,1,angle);
    add('Continuation','Texture',title,'Follow the thick middle band up to the gap. On the far side a band of the same width picks up its curve, so your eye connects the two stretches.',
      'Three curving parallel traces interrupted by a narrow gap. The center trace is thickest on both sides.',art,t);
  });
  const windows=[
    ['Cabinet Drawers','square','square tiles',0],['Portholes','fish','fish',1],['Nursery Plots','sprout','sprouts',2],
    ['Post Office Slots','pin','markers',3],['Keepsake Cases','shell','shells',4],['Garden Gates','leaf','leaves',5],
    ['Pie Tins','berry','berries',1],['Star Charts','star','stars',3],['Petal Compartments','petal','petals',4],
    ['Port of Call','kite','diamond flags',2],['Specimen Slides','pebble','pebbles',0],['Trading Tokens','disc','tokens',5],
    ['Seabird Rookery','bird','birds',3],['Lantern Cases','dome','dome shapes',1]
  ];
  const enclosures=[
    [[220,130,252,108],[475,130,232,108],[340,288,358,112]],
    [[175,212,164,154],[356,210,164,154],[535,209,164,154]],
    [[225,152,210,110],[445,152,210,110],[190,294,200,110],[438,294,270,110]],
    [[225,208,158,196],[390,150,158,87],[390,248,158,87],[552,204,154,194]],
    [[180,143,166,106],[420,143,290,106],[254,290,310,113],[502,290,160,113]],
    [[229,134,185,95],[430,134,185,95],[200,280,162,150],[410,280,235,150]]
  ];
  windows.forEach(([title,icon,noun,layout],i)=>{
    const t=themes[(i+1)%6], sites=enclosures[layout];
    const art=sites.map(([cx,cy,w,h],j)=>{
      const rounded=layout===1;
      const frame=rounded?'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+w/2+'" ry="'+h/2+'" fill="none" stroke="'+t[2]+'" stroke-width="4"/>':
        '<rect x="'+(cx-w/2)+'" y="'+(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="'+(layout===4?24:4)+'" fill="none" stroke="'+t[2]+'" stroke-width="4"/>';
      const k=(j+i)%3+2;
      return frame+n(k,a=>{
        const x=cx+(a/(k-1)-.5)*(w-(rounded?39:42)), y=cy+((j+a)%2?1:-1)*Math.min(10,h*.08);
        return mark(icon,x,y,t[1],.8);
      });
    }).join('');
    add('Common region',i%2?'Connectedness':'Closure',title,'Each of the '+num[sites.length]+' outlines encloses its own set of '+noun+'. Each boundary groups the marks inside it, even where two compartments sit close together.',
      'Matching '+noun+' inside '+num[sites.length]+' separate outlined compartments.',art,t);
  });
  // A light silhouette is a literal opening through the dark ink field.
  const silhouettes=[
    ['Pine Pass','fir tree','M0-121L55-30H31L78 27H47L90 76H18V112H-18V76H-90L-47 27H-78L-31-30H-55Z'],
    ['Harbor at Dusk','sailboat','M3-116L76 31H3Z M-11-90L-12 31H-80Z M-105 45H103L71 83H-62Z'],
    ['Moon Watch','crescent moon','M44-110A112 112 0 1 0 78 88Q-59 58-50-32Q-44-91 44-110Z'],
    ['Courtyard Gate','arched doorway','M-66 105V-25A66 66 0 0 1 66-25V105Z'],
    ['Paper Wings','butterfly','M0-8Q-70-128-117-75Q-147-25-62 13Q-107 46-76 84Q-41 115-2 32Q39 112 77 84Q109 49 62 12Q140-26 115-75Q70-124 0-8Z'],
    ['Tea Break','teacup','M-99-52H48V-32Q123-46 124 11Q121 58 42 49Q28 96-23 96Q-94 95-99 24Z M53-10Q95-23 98 8Q100 27 51 27Z'],
    ['Northbound','upward arrow','M-93 8L0-100 93 8H34V103H-34V8Z'],
    ['Market Stall','apple','M0-52Q-67-98-91-37Q-108 35-47 92Q-17 112 1 98Q29 113 55 88Q106 30 85-35Q69-85 11-58Q25-82 57-86Q52-125 16-102Q0-89 0-52Z'],
    ['Winter Mitt','mitten','M-57 105L-68 64Q-95 32-89-9Q-87-30-72-30Q-57-32-42-5L-36-79Q-31-119 8-120Q64-121 67-72L67 43Q68 64 55 79L51 105Z'],
    ['Doorstep Visitor',"cat’s head",'M-95-79L-40-45Q0-61 40-45L95-79 86-7Q100 64 37 83Q-57 108-88 39Q-95 19-85-7Z'],
    ['The Last Tile','jigsaw piece','M-78-67H-16Q-44-113 0-115Q41-116 18-67H79V-10Q35-33 34 5Q33 44 79 24V81H-78V25Q-38 45-37 9Q-36-31-78-10Z'],
    ['Bird on the Wind','flying bird','M-113-54Q-40-57 0 5Q49-72 114-66Q59-29 13 53L1 78-17 51Q-62-19-113-54Z'],
    ['Studio Shelf','bottle','M-24-114H24V-64Q24-40 57-21Q74-11 74 18V107H-74V18Q-74-11-57-21Q-24-40-24-64Z'],
    ['Stone Span','bridge arch','M-100 98V23A100 100 0 0 1 100 23V98Z']
  ];
  silhouettes.forEach(([title,noun,d],i)=>{
    const t=themes[(i+3)%6], f=[245,230,208,245,202,234,219][i%7];
    const outer=i%3===0?'M-'+f+'-150Q0-184 '+f+'-150V156H-'+f+'Z':
      i%3===1?'M-'+f+'-133L-'+(f-26)+'-152H'+f+'V129L'+(f-26)+' 152H-'+f+'Z':
      'M-'+(f-16)+'-151H'+(f-16)+'Q'+f+'-151 '+f+'-135V135Q'+f+' 151 '+(f-16)+' 151H-'+(f-16)+'Q-'+f+' 151 -'+f+' 135V-135Q-'+f+'-151 -'+(f-16)+'-151Z';
    const art=group(360,221,path(outer+' '+d,'fill="'+t[1]+'" fill-rule="evenodd"'),1.16);
    add('Figure–ground',i%2?'Connectedness':'Similarity',title,'Look at the light area inside the ink. It becomes the figure when you recognize '+article(noun)+', and the darker area becomes the background.',
      'A solid field of ink with an unprinted opening in the shape of '+article(noun)+'.',art,t);
  });
  const connections=[
    ['Train Yard','disc','stations',[[0,5],[1,6],[2,7],[3,4]]],
    ['Relay Board','square','pads',[[0,1,5],[2,6],[3,7],[4,8]]],
    ['Stellar Atlas','star','stars',[[0,1,4,8],[2,3,7],[5,6]]],
    ['Behind the Switches','disc','terminals',[[0,4,5],[1,2,3],[6,7,8]]],
    ['Trail Network','pin','stops',[[0,4,8],[1,2,3],[5,6,7]]],
    ['Service Lines','square','ports',[[0,4],[1,5],[2,6],[3,7]]],
    ['Charm Bracelets','kite','charms',[[0,1,2],[3,7],[4,5,6]]],
    ['Garden Hoses','sprout','sprouts',[[0,1,2,3],[4,5,6,7]]],
    ['Wire Flowers','petal','petals',[[0,3,6],[1,4,7],[2,5,8]]],
    ['Beacon Routes','dome','beacons',[[0,1,5],[2,6,7],[3,4,8]]],
    ['Ribbon Tags','kite','tags',[[0,4,8],[1,5],[2,6],[3,7]]],
    ['Workshop Loom','square','posts',[[0,4],[1,5],[2,6],[3,7],[8,9]]]
  ];
  connections.forEach(([title,icon,noun,subsets],i)=>{
    const t=themes[(i+4)%6], count=Math.max(...subsets.flat())+1;
    const cols=count<=8?4:count===9?3:5, rows=Math.ceil(count/cols);
    const dx=480/(cols-1),dy=208/(rows-1);
    const pts=Array.from({length:count},(_,k)=>[120+(k%cols)*dx+Math.sin((k+i)*.9)*13,110+Math.floor(k/cols)*dy+Math.cos((k+i)*1.4)*15]);
    // Each network has its own stroke hue so accidental overlaps remain readable.
    const hues=[t[2],t[3],t[1],'#62745d','#974f66'];
    const links=subsets.map((chain,j)=>{
      const d=chain.map((k,a)=>(a?'L':'M')+pts[k].join(' ')).join(' ');
      return path(d,'fill="none" stroke="'+t[0]+'" stroke-width="12" stroke-linejoin="round"')+path(d,'fill="none" stroke="'+hues[j]+'" stroke-width="5" stroke-linejoin="round"');
    }).join('');
    const pins=pts.map(([x,y])=>circle(x,y,20,t[0])+mark(icon,x,y,t[1],1.05)).join('');
    add('Connectedness',i%2?'Common region':'Closure',title,'Follow a connector from one symbol to the next. The lines join the '+noun+' into '+num[subsets.length]+' sets, even where other symbols sit nearby.',
      'Identical '+noun+' on paper, with colored strokes linking them into '+num[subsets.length]+' sets.',links+pins,t);
  });
  // The original six studies stay at their established positions for saved sessions.
  const omitted = new Set(['Counter Collection','Counter Weights','First Light','Eastbound','Trading Tokens','Stone Span']);
  window.gestalt = window.gestalt.concat(cards.filter(card => !omitted.has(card.title)));
})();
