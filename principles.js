window.principles = (() => {
  'use strict';
  const original = (() => {
  const ink = '#172c34', cream = '#f5efd9', cobalt = '#304fd5', orange = '#ed6747';
  const teal = '#4d928b', sand = '#e4d5ae', gold = '#e6b74d';
  const ground = color => `<rect width="720" height="440" fill="${color}"/>`;
  const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const path = (d, color) => `<path d="${d}" fill="${color}"/>`;
  const stroke = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
  const repeat = (length, make) => Array.from({length}, (_, i) => make(i)).join('');

  // A deliberately mirrored composition, with the beaks framing the sun.
  const heron = [
    stroke('M191 249l-7 52 20 33m-6-86 9 44-5 43', ink, 4),
    stroke('M204 334l-18 2m16-1 13 2', ink, 3),
    path('M70 227c45 7 64-32 115-32 24 0 40 9 47 16 12-19 5-34-1-49-9-24-6-49 13-67 14-13 36-15 48-3l23 9-25 7c-7 5-18 4-25 1-16 13-15 27-7 45 14 33 23 61-5 83-11 9-31 15-55 15-42 0-78-17-128-25z', ink),
    path('M75 227c44 1 69-30 108-26 17 2 29 8 45 20-27 17-58 18-89 14z', cobalt),
    path('M101 225c45-1 59-22 93-13-28 0-41 18-70 18z', teal),
    path('M286 97l40 5-38 5z', orange),
    circle(282, 96, 2.2, cream)
  ].join('');
  const water = repeat(4, i => {
    const y = 346 + 19*i;
    return stroke(`M0 ${y}q45 -10 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0`, i === 0 ? teal : '#8cb5a6', 2.5);
  });
  const balanceArt = ground(cream) + circle(360,142,72,orange) +
    path('M0 316q91-20 180 0t180 0t180 0t180 0v124H0z','#d6e1c9') +
    water + heron + group('translate(720 0) scale(-1 1)',heron);

  // The same silhouette changes ink only where it crosses the dividing line.
  const branches = [
    'M124 440C188 353 231 326 316 278c75-43 129-69 206-141',
    'M246 319c17-62 27-99 22-160',
    'M322 272c52 1 100 8 149 25',
    'M414 215c-6-36-7-68-1-104'
  ].map((d,i) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${10-i*2}" stroke-linecap="round"/>`).join('');
  const leaves = [[223,350,-75],[252,295,-110],[264,245,-135],[266,209,-107],[267,182,-47],[271,255,-38],[278,292,-40],[345,274,49],[387,279,-26],[422,286,52],[453,292,-14],[410,185,-132],[408,146,-124],[410,157,-53],[445,193,-12],[473,168,-53],[502,149,-17],[522,136,-35]];
  const twig = branches + leaves.map(([x,y,a]) => group(`translate(${x} ${y}) rotate(${a})`, path('M0 0Q12-21 44-11 32 6 0 0z','currentColor'))).join('');
  const contrastArt = ground(cream) + `<defs><clipPath id="nightInkHalf"><rect x="360" width="360" height="440"/></clipPath></defs>` +
    `<rect x="360" width="360" height="440" fill="${ink}"/><g color="${ink}">${twig}</g><g color="${cream}" clip-path="url(#nightInkHalf)">${twig}</g>`;

  const bloom = (x,y,scale,petal,center) => group(`translate(${x} ${y}) scale(${scale})`,
    repeat(8,i=>group(`rotate(${45*i})`,path('M0 0C-6-4-12-14-8-21-2-29 7-24 9-17 10-11 4-3 0 0z',petal))) +
    circle(0,0,6,center));
  const field = repeat(5,row=>repeat(9,col=>{
    if(row===2 && col===5) return '';
    return bloom(37+col*80,57+row*82,.86,'#c8c6ad','#b2b49e');
  }));
  const emphasisArt = ground(cream) + field + bloom(437,221,1.16,orange,ink);

  const wings = path('M-38 5q16-20 39-8 10-17 34-18Q15-10 4 7l-7 3C-13-1-25-3-38 5z',ink);
  const flightArt = ground(cream) +
    circle(530,148,81,gold) +
    path('M-30 409C115 371 142 252 251 239 351 227 418 298 514 215c60-52 90-141 235-178C610 93 590 178 528 235 433 322 351 252 253 259 154 267 126 384-30 440z',teal) +
    path('M-20 428C117 388 158 278 254 270 350 262 435 322 511 263c-76 69-162 12-257 18C162 288 125 398-20 438z',orange) +
    [[94,320,1.13,-28],[168,251,.94,-19],[237,210,.82,7],[305,214,.72,12],[380,233,.68,4],[448,216,.63,-18],[499,187,.58,-29],[559,119,.56,-33],[609,78,.48,-24],[662,52,.40,-18]].map(([x,y,s,r])=>group(`translate(${x} ${y}) rotate(${r}) scale(${s})`,wings)).join('');

  const tile = [
    path('M0-40L48 0 0 40-48 0z',cobalt),
    path('M0-27L33 0 0 27-33 0z',cream),
    path('M0-20L24 0 0 20-24 0z',orange),
    circle(0,0,5,ink)
  ].join('');
  const patternArt = ground(teal) + repeat(8,row=>repeat(10,col=>group(`translate(${col*96+(row%2)*48-48} ${row*64-2})`,tile)));

  const pear = [
    path('M352 107c-25 2-37 32-46 60-10 31-46 49-58 87-17 53 15 98 77 105 27 3 40-7 59-4 42 6 83-10 94-52 14-54-14-90-46-119-25-24-24-73-60-77z',gold),
    path('M370 109c27 5 25 54 49 81 28 33 48 61 34 105-9 29-32 49-56 60 39 3 71-15 81-52 14-54-14-90-46-119-25-24-24-73-60-77z','#ca812d'),
    stroke('M359 109q4-31 23-53',ink,9),
    path('M368 76q-47 0-67-37c33-5 61 9 67 37z',teal),
    stroke('M316 48q24 12 42 22',ink,2),
    repeat(16,i=>circle(281 + (i*19)%45,247+(i*29)%60,i%3===0?1.8:1.2,'#ad722f'))
  ].join('');
  const figure = [
    circle(548,297,7.5,ink),
    path('M541 308q8-7 14 0l5 24-20 1z',orange),
    stroke('M543 332l-3 23-4 3m17-26 5 23 5 3',ink,4),
    stroke('M544 311l-13 8-10-8m31 0 8 13',ink,3)
  ].join('');
  const proportionArt = ground(cream) +
    path('M0 354h720v86H0z','#aac8b4') + `<ellipse cx="358" cy="360" rx="153" ry="10" fill="#83ab9e"/>` +
    pear + figure;

  const pulse = [
    path('M0 105h57v229H0z',orange),
    path('M72 158h19v123H72z',gold),
    path('M102 158h19v123h-19z',gold)
  ].join('');
  const rhythmArt = ground(ink) +
    path('M0 219h720v2H0z','#8aaba1') +
    repeat(4,i=>group(`translate(${50+i*166} 0)`,pulse)) +
    repeat(4,i=>circle(78+i*166,365,4,cream));

  return [
    {term:'Balance', other:'Texture', title:'The Watchers', clue:'Compare the two halves of the scene.',
      why:'Each heron has a mirror partner of equal size and visual weight. The sun sits on the dividing line, giving the scene symmetrical balance.',
      otherWhy:'Texture describes how a surface feels or appears to feel. The matching placement of the birds is the clearer clue here.',
      alt:'Two matching blue-winged herons face a centered orange sun across still water. Their bodies, beaks, legs, and wings mirror each other.', svg:balanceArt},
    {term:'Contrast', other:'Proportion', title:'Dusk Cutting', clue:'Follow the branch across the middle.',
      why:'The dark branch switches to pale cream as it crosses onto the dark half. The dramatic light–dark difference keeps the silhouette clear on both sides.',
      otherWhy:'Proportion concerns relative size. The branch keeps its scale as it crosses the divide.',
      alt:'A single leafy branch crosses two vertical panels. It appears nearly black on the cream panel and cream on the nearly black panel.', svg:contrastArt},
    {term:'Emphasis', other:'Form', title:'Wildflower', clue:'Which part catches your eye first?',
      why:'One orange flower stands out among the muted flowers. Its stronger color and slightly larger size give the eye a clear focal point.',
      otherWhy:'Form describes three-dimensional volume. Each flower is shown as a flat silhouette.',
      alt:'A field of muted beige flowers surrounds one larger orange flower just to the right of center.', svg:emphasisArt},
    {term:'Movement', other:'Texture', title:'On the Wing', clue:'Trace the route your eye takes.',
      why:'The swooping ribbons and the angled birds lead the eye from the lower left toward the upper right. That guided visual route creates movement.',
      otherWhy:'Texture draws attention to surface qualities. Here the flight path carries the eye across the picture.',
      alt:'A flock follows an S-shaped ribbon. The birds climb from the lower left, dip slightly, then rise past a golden sun toward the upper right.', svg:flightArt},
    {term:'Pattern', other:'Emphasis', title:'Tile Market', clue:'Scan from one edge to the other.',
      why:'The same nested diamond appears at regular intervals in staggered rows. You can predict which motif comes next.',
      otherWhy:'Emphasis usually sets one part apart. Every tile here receives the same color, size, and treatment.',
      alt:'Rows of identical cobalt diamonds with cream and orange diamond centers cover a teal field. Every second row is offset.', svg:patternArt},
    {term:'Proportion', other:'Pattern', title:'Orchard Giant', clue:'Use the person as a point of reference.',
      why:'The pear towers over the person standing beside it. Comparing the sizes of these familiar subjects reveals the deliberately exaggerated proportion.',
      otherWhy:'Pattern relies on a recurring motif. This scene presents a single pear beside a single figure.',
      alt:'A golden pear with a green leaf stands several times taller than a person beside it on the same ground line.', svg:proportionArt},
    {term:'Rhythm', other:'Space', title:'Backbeat', clue:'Try tapping along from left to right.',
      why:'A tall, wide bar is followed by two shorter, narrow bars. Reading the sequence from left to right gives the picture a recurring long–short–short beat.',
      otherWhy:'Space includes the intervals around the bars. The recurring change in their widths and heights supplies the beat.',
      alt:'Four groups cross a dark field. Each group contains one wide, tall orange bar followed by two shorter, narrow yellow bars.', svg:rhythmArt}
  ];
})();

  const ink = '#172c34', paper = '#f5efd9', blue = '#304fd5', rust = '#c74c32', teal = '#166e69', gold = '#e9ad48';
  const palettes = [
    [paper,ink,blue,rust], ['#edead8','#19413e','#157e75','#d56841'],
    ['#fde7cc','#413041','#a03764','#197a78'], ['#e5ecf3','#242e53','#3852a0','#b84d30'],
    ['#f1e2cf','#4c2d3f','#923956','#287b7f'], ['#ece9db','#213536','#a64328','#28636a'],
    ['#efe6f2','#2c2c46','#6e439a','#277062'], ['#f8ecce','#373029','#22737b','#ae452f'],
    ['#ddefe6','#25423d','#346393','#ad4d35'], ['#f4e5db','#302b41','#864363','#287071']
  ];
  const circle = (x,y,r,fill) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const rect = (x,y,w,h,fill,rx=0) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'"/>';
  const path = (d,fill,stroke='none',width=1) => '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const group = (transform,body) => '<g transform="'+transform+'">'+body+'</g>';
  const repeat = (count,fn) => Array.from({length:count},(_,i)=>fn(i)).join('');
  const text = (x,y,txt,size,color,anchor='start',weight=750) => '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="'+weight+'">'+txt+'</text>';
  const base = color => rect(0,0,720,440,color);
  const motifs = {
    leaf:(c,b)=>path('M-39 24Q-31-27 42-35Q41 27-21 34Z',c)+path('M-43 37L27-20M-20 17L-21-2M-5 5L18 5','none',b,3),
    fish:(c,b)=>path('M-45 0Q-18-38 20-18L45-31 36 0 45 29 20 17Q-13 37-45 0Z',c)+circle(-25,-4,3,b)+path('M-13-17Q-4 0-13 17','none',b,2),
    fan:(c,b)=>path('M0 37-43-9Q-27-39 0-40Q29-39 43-9Z',c)+[-29,-14,0,14,29].map(a=>path('M0 33L'+a+' '+(-33+Math.abs(a)*.4),'none',b,2)).join(''),
    shell:(c,b)=>path('M-40 6Q-44-12-28-20Q-23-35-8-34Q0-44 13-34Q30-36 32-19Q48-10 38 8L11 32H-11Z',c)+[-27,-12,0,13,28].map(a=>path('M0 28L'+a+' '+(-29+Math.abs(a)*.55),'none',b,2)).join(''),
    bird:(c,b)=>path('M-43 9Q-18 6-7-27Q8-19 13-6Q28-17 35-10L44-7 36-3Q29 24 2 23Q-15 23-43 9Z',c)+path('M-23 12Q-3 11 7-7','none',b,2)+circle(29,-6,2,b),
    kite:(c,b)=>path('M0-41 31-8 0 25-31-8Z',c)+path('M-27-8H27M0-33V20','none',b,2)+path('M0 24Q15 32 5 41','none',c,3),
    flower:(c,b)=>repeat(6,i=>group('rotate('+(i*60)+')','<ellipse cx="0" cy="-19" rx="12" ry="21" fill="'+c+'"/>'))+circle(0,0,10,b)+circle(0,0,4,c),
    pine:(c,b)=>path('M0-42-22-13H-14L-32 7H-20L-40 29H-5V40H5V29H40L20 7H32L14-13H22Z',c)+path('M0 20V-13','none',b,2),
    lantern:(c,b)=>path('M-17-22Q-17-44 0-44Q17-44 17-22','none',c,4)+path('M-30-17H30L22-25H-22ZM-24-13H24L20 25H-20ZM-23 28H23L29 35H-29Z',c)+path('M0-7V19M-16 6H16','none',b,2),
    cup:(c,b)=>path('M-37-23H18V5Q17 26-7 27Q-33 26-35 7Z',c)+path('M18-18H29Q45-9 30 5H17','none',c,6)+path('M-40 32H30','none',c,4)+path('M-25-13H6','none',b,2),
    bottle:(c,b)=>path('M-8-40H8V-25Q8-13 18-7Q23-3 23 5V35Q22 39 17 39H-17Q-23 39-23 35V5Q-23-2-18-7Q-8-14-8-25Z',c)+rect(-18,5,36,15,b,1)+path('M-7-32H7','none',b,2),
    pear:(c,b)=>path('M0-25Q-12-30-16-10Q-18 1-30 12Q-39 31-17 37Q0 42 19 35Q36 25 26 9Q13-4 12-15Q9-26 0-25Z',c)+path('M0-23Q-2-34 8-39','none',c,4)+path('M5-34Q17-48 29-38Q23-28 5-34Z',c)+path('M-22 20Q-25 27-17 30','none',b,2),
    orange:(c,b)=>circle(0,1,35,c)+circle(0,1,29,b)+circle(0,1,26,c)+repeat(8,i=>group('rotate('+(i*45)+' 0 1)',path('M0 1V-26','none',b,2)))+circle(0,1,3,b),
    moth:(c,b)=>path('M0-7Q-20-39-44-27Q-44-3-20 8Q-30 16-25 33Q-9 32 0 13Q9 32 25 33Q30 16 20 8Q44-3 44-27Q20-39 0-7Z',c)+path('M0-9V18M-34-16-15-7M34-16 15-7','none',b,3)+path('M0-9-7-19M0-9 7-19','none',c,2),
    house:(c,b)=>path('M-42-4 0-39 42-4H32V36H-32V-4Z',c)+rect(-6,11,12,25,b)+rect(-21,0,9,10,b)+rect(13,0,9,10,b),
    tower:(c,b)=>path('M-19 38-11-20H11L19 38ZM-17-21V-33H17V-21ZM-20-34 0-44 20-34Z',c)+path('M-10 4H10M-12 18H12','none',b,5),
    boat:(c,b)=>path('M-43 20H43L28 34H-25Z M-3-38V14H-35Z M3-28 31 14H3Z',c)+path('M-27 26H25','none',b,2),
    chair:(c,b)=>path('M-28-39H14V-4H-24ZM-26 0H35V12H-26Z',c)+path('M-22 11-25 38M28 11 32 38','none',c,5)+path('M-18-25H4M-18-15H4','none',b,3),
    star:(c,b)=>path('M0-40 10-13 40-12 17 7 24 37 0 20-24 37-17 7-40-12-10-13Z',c)+circle(0,1,4,b),
    spool:(c,b)=>path('M-24-34H24L29-25H21V25H28L24 34H-24L-29 25H-21V-25H-29Z',c)+repeat(6,i=>path('M-18 '+(-18+7*i)+'l36 -4','none',b,2)),
    spoon:(c,b)=>path('M0-40C-29-40-27-4-5-4L-4 34Q0 43 4 34L5-4C27-4 29-40 0-40Z',c)+path('M-11-27Q-14-17-10-13','none',b,2),
    lamp:(c,b)=>path('M-19-37H19L35-7H-35Z M-4-5H4V27L24 34H-24L-4 27Z',c)+path('M-18-14H19','none',b,2),
    mountain:(c,b)=>path('M-45 31-6-38 13-6 22-20 45 31Z',c)+path('M-18-13-6-31 3-15-3-18-8-11-11-17Z',b),
    feather:(c,b)=>path('M-30 31Q-38-6-8-30Q13-43 36-41Q36-9 9 13Q-6 25-30 31Z',c)+path('M-37 39 26-29M-18 17-16 1M-4 3 13 1','none',b,2)
  };
  function stamp(kind,x,y,size,color,cut,angle=0,flip=false) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+(flip?-size:size)+' '+size+')',motifs[kind](color,cut));
  }
  const cards=[];
  function add(term,other,title,why,otherWhy,alt,svg){cards.push({term,other,title,why,otherWhy,alt,svg});}
  const bal=[
    ['The Porch Lights','lantern','lanterns','house','front door'],['Harbor Guard','bird','birds','tower','lighthouse'],
    ['Orchard Gate','pear','pears','flower','flower'],['Tea for Two','cup','cups','bottle','bottle'],
    ['The Ridge Lookout','pine','trees','mountain','mountain'],['Quiet Water','fish','fish','shell','shell'],
    ['Butterfly House','moth','moths','leaf','leaf'],['The Reading Nook','chair','chairs','lamp','lamp'],
    ['Sailors Return','boat','boats','tower','lighthouse'],['Thread Cabinet','spool','spools','star','star']
  ];
  bal.forEach(([title,m,pair,mid,center],i)=>{
    const [bg,dark,accent,warm]=palettes[i], y=212+(i%3)*12, gap=149+(i%4)*11;
    let s=base(bg);
    if(i%3===0) s+=path('M75 343V182Q75 73 192 73H528Q645 73 645 182V343Z','none',dark,3);
    if(i%3===1) s+=circle(360,216,146,warm)+circle(360,216,135,bg);
    if(i%3===2) s+=rect(39,57,642,326,dark,86)+rect(46,64,628,312,bg,79);
    s+=path('M78 322H642','none',dark,3)+stamp(mid,360,y-24,1.38,warm,bg)
      +stamp(m,360-gap,y,1.44,accent,bg,0,false)+stamp(m,360+gap,y,1.44,accent,bg,0,true);
    add('Balance','Movement',title,'The two '+pair+' have equal visual weight and sit the same distance from the central '+center+'. Their placement balances the composition around its middle.','Movement leads the eye along a directional route. Here, matching forms anchor the two sides.','Two matching '+pair+' face across a central '+center+' on a shared baseline.',s);
  });
  const contrasts=[
    ['Night Crossing','boat','sailboat'],['Against the Glass','leaf','leaf'],['The Last Lantern','lantern','lantern'],['Noon Flight','bird','bird'],['Blue Pitcher','bottle','bottle'],
    ['Light Keeper','tower','lighthouse'],['Against the Ridge','mountain','mountain'],['Moon Shell','shell','shell'],['After the Concert','fan','fan'],['Moon Garden','moth','moth']
  ];
  contrasts.forEach(([title,m,obj],i)=>{
    const [bg,dark]=palettes[i];
    const edges=['M0 0H360V440H0Z','M0 0H505L221 440H0Z','M0 0H360Q140 110 360 220Q580 330 360 440H0Z',
      'M0 0H440L290 145 430 292 300 440H0Z','M0 0H310V102H379V210H320V316H395V440H0Z'];
    const d=edges[i%5]; const img=stamp(m,360,220,3.8,dark,bg,(i%3-1)*9);
    const invert=stamp(m,360,220,3.8,bg,dark,(i%3-1)*9);
    let s=base(bg)+path(d,dark)+'<defs><clipPath id="contrastMask'+i+'">'+path(d,ink)+'</clipPath></defs>'+img+'<g clip-path="url(#contrastMask'+i+')">'+invert+'</g>';
    add('Contrast','Rhythm',title,'The '+obj+' switches from pale on dark to dark on pale at the dividing edge. That jump between extremely different lightness values makes its silhouette stand out.','Rhythm needs a sequence of visual beats. Here the eye meets a single strong light–dark change.','A single '+obj+' crosses a two-tone ground. Its dark and pale halves reverse the background colors.',s);
  });
  const emph=[
    ['One at the Dock','boat','sailboats'],['In the Branches','leaf','leaves'],['New Bloom','flower','flowers'],['Among the Pines','pine','trees'],['Fish Market','fish','fish'],
    ['On the Mantel','lamp','lamps'],['Kitchen Shelf','cup','cups'],['Spice Stall','bottle','bottles'],['The Butterfly Count','moth','moths'],['Updraft','kite','kites']
  ];
  emph.forEach(([title,m,n],i)=>{
    const [bg,dark,accent,warm]=palettes[i]; const spot=[6,2,8,3,7,4,10,1,5,9][i]; let s=base(bg);
    const coordinates=Array.from({length:12},(_,j)=>{
      const col=j%4, row=Math.floor(j/4);
      if(i%3===0) return [105+col*164+(row%2)*10,93+row*126];
      if(i%3===1) {const a=j*Math.PI/6;return [360+245*Math.cos(a),220+153*Math.sin(a)];}
      return [96+col*164+(row%2)*25,86+row*123+((col+i)%2)*21];
    });
    coordinates.forEach(([x,y],j)=>{if(j!==spot)s+=stamp(m,x,y,.57,'#b3b2a9',bg,(j%3-1)*6);});
    const [x,y]=coordinates[spot];s+=circle(x,y,53,warm)+circle(x,y,48,bg)+stamp(m,x,y,.97,accent,bg);
    add('Emphasis','Proportion',title,'One of the '+n+' is larger, saturated, and circled. The three cues work together to give that single subject priority.','Proportion compares sizes among related parts. Color and the surrounding ring also direct attention to one subject here.','One colorful, encircled subject stands out from eleven muted '+n+'.',s);
  });
  const moves=[
    ['Flight Path','bird','birds'],['Under the Bridge','fish','fish'],['Up Into Wind','kite','kites'],['Fall Current','leaf','leaves'],['The Boat Parade','boat','boats'],
    ['Hillside Seeds','feather','feathers'],['See the Moths Fly','moth','moths'],['Rolling Fruit','orange','orange slices'],['Sky Lantern Walk','lantern','lanterns'],['Petal Drift','flower','flowers']
  ];
  moves.forEach(([title,m,n],i)=>{
    const [bg,dark,accent,warm]=palettes[i];let s=base(bg);
    const routes=[
      [[45,350],[125,315],[208,260],[248,182],[320,120],[419,116],[491,162],[588,154],[674,80]],
      [[48,87],[112,140],[205,169],[309,128],[400,118],[478,166],[505,254],[571,307],[672,333]],
      [[47,309],[119,240],[201,183],[285,178],[367,220],[443,264],[535,246],[606,176],[665,88]],
      [[40,118],[123,175],[202,214],[277,277],[363,290],[447,253],[513,185],[593,154],[676,171]],
      [[42,335],[131,349],[222,318],[288,264],[362,209],[440,154],[510,109],[588,88],[679,82]]
    ];
    const coords=routes[i%5];const p=coords.map(([x,y],j)=>(j?'L':'M')+x+' '+y).join(' ');
    s+=path(p,'none',warm,3);
    coords.forEach(([x,y],j)=>{const next=coords[Math.min(coords.length-1,j+1)],prev=coords[Math.max(0,j-1)]; const a=Math.atan2(next[1]-prev[1],next[0]-prev[0])*180/Math.PI;
      s+=circle(x,y,20+j*1.4,bg)+stamp(m,x,y,.30+j*.065,j>5?accent:dark,bg,a+(m==='fish'?180:0));
    });
    add('Movement','Symmetrical Balance',title,'The '+n+' follow a bending trail and grow as the trail advances. Their alignment draws the eye through the picture from left to right.','Symmetrical balance would distribute matching visual weight across an axis. The winding route changes height and direction.','Nine '+n+' trace a changing path from left to right, growing in size along the way.',s);
  });
  const patterns=[
    ['Citrus Linen','orange','citrus slice'],['Fisherman’s Wallpaper','fish','fish'],['The Fern Tile','leaf','leaf'],['Sunflower Wrap','flower','flower'],['Mountain Quilt','mountain','mountain'],
    ['Teacup Cotton','cup','cup'],['Marina Mosaic','boat','boat'],['Winter Wrapping','pine','pine tree'],['At the Shell Shop','shell','shell'],['Starbound Fabric','star','star']
  ];
  patterns.forEach(([title,m,obj],i)=>{
    const [bg,dark,accent,warm]=palettes[i];let s=base(bg);
    for(let row=-1;row<5;row++)for(let col=-1;col<8;col++){
      const x=col*118+36+(i%2?(row%2)*59:0),y=row*102+48;
      if(i%3===0) s+=path('M'+x+' '+(y-48)+'l54 48-54 48-54-48Z','none',warm,2);
      if(i%3===1) s+=circle(x,y,43,'none')+path('M'+(x-52)+' '+(y+45)+'h104','none',warm,2);
      if(i%3===2) s+=rect(x-50,y-42,100,84,(row+col)%2?bg:'#dfd6c6',10);
      s+=stamp(m,x,y,.73,(row+col)%2?accent:dark,bg,i%2?((col%2)?18:-18):0);
    }
    add('Pattern','Emphasis',title,'The same '+obj+' returns in regularly spaced rows. You can use the spacing to predict where the next unit would appear beyond the edge.','Emphasis makes one part especially prominent. Similar sizes and recurring positions spread attention across this surface.','A repeating '+obj+' motif fills the sheet in organized rows.',s);
  });
  const proportions=[
    ['The Giant Teacup','cup','teacup'],['Bottle Pavilion','bottle','bottle'],['The Great Pear','pear','pear'],['Lantern Tower','lantern','lantern'],['In the Spoon Garden','spoon','spoon'],
    ['A Chair for a Giant','chair','chair'],['In the Spool Yard','spool','thread spool'],['Under the Shell','shell','shell'],['The Enormous Feather','feather','feather'],['Beside the Orange','orange','orange slice']
  ];
  function walker(x,y,color,scale=1){
    return group('translate('+x+' '+y+') scale('+scale+')',circle(0,-24,4,color)+path('M0-17L-1-7M-1-13L-6-8M-1-13L5-9M-1-7L-5 0M-1-7L4 0','none',color,3.3));
  }
  proportions.forEach(([title,m,obj],i)=>{
    const [bg,dark,accent,warm]=palettes[i];let s=base(bg)+rect(0,334,720,106,warm);
    const ox=i%2?300:424, personX=i%2?505:200, size=2.55+(i%3)*.37;
    s+=path('M30 334H690','none',dark,3);
    s+=stamp(m,ox,334-size*39,size,accent,bg,(m==='feather'?-10:0))+walker(personX,334,dark,1.55);
    if(i%3===1) s+=walker(personX+25,334,dark,1.26);
    if(i%3===2) s+=group('translate('+(personX-26)+' 334)',path('M0 0V-49m0 6h26l-7-6 7-6H0','none',dark,2));
    add('Proportion','Rhythm',title,'The '+obj+' towers over the nearby person. Comparing their heights reveals how far the designer changed their usual size relationship.','Rhythm would use a recurring beat. Here the important comparison is the height of a familiar object relative to a human figure.','An enormous '+obj+' stands on the same baseline as a tiny person.',s);
  });
  const beats=[
    ['Shell Cadence','shell','shells'],['Waltzing Spoons','spoon','spoons'],['Signal at Sea','boat','boats'],['The Chorus Line','bird','birds'],['Festival Lamps','lantern','lanterns'],
    ['Beats in Bloom','flower','flowers'],['Stitched Measures','spool','spools'],['Moth Waltz','moth','moths'],['Running Leaves','leaf','leaves'],['Bellows Beat','fan','fans']
  ];
  beats.forEach(([title,m,n],i)=>{
    const [bg,dark,accent,warm]=palettes[i];let s=base(bg);
    const baseY=234; s+=path('M29 '+(baseY+51)+'H691','none',dark,2);
    const count=i%2===0?3:4, phrase=count===3?[1.04,.48,.48]:[1.04,.68,.36,.36];
    for(let bar=0;bar<3;bar++){
      const origin=43+bar*220;
      s+=path('M'+origin+' 333h181','none',warm,4)+path('M'+origin+' 323v19','none',warm,2);
      phrase.forEach((size,j)=>{
        const x=origin+39+j*(count===3?55:43), y=baseY+(i%3===0?(j?18:-12):i%3===1?(j*9-12):0);
        s+=stamp(m,x,y,size,j===0?accent:dark,bg,(i%2?0:-12)+j*5);
      });
    }
    const description=count===3?'large, small, small':'large, medium, small, small';
    add('Rhythm','Symmetrical Balance',title,'Read the '+n+' from left to right. The '+description+' sequence repeats three times, producing a visual beat you could tap.','Symmetrical balance would mirror forms across a centerline. The size sequence restarts in the same direction each time.','Three groups of '+n+' repeat the same '+description+' size sequence.',s);
  });
  const collections=[
    ['Field Notes',['leaf','feather','moth','flower'],'nature specimens'],['At the Table',['cup','bottle','spoon','orange'],'tableware and fruit'],
    ['Night Market',['lantern','fan','star','cup'],'market objects'],['Mountain Post',['mountain','pine','house','bird'],'mountain subjects'],
    ['Beachcomber',['shell','fish','boat','feather'],'shoreline subjects'],['Orchard Almanac',['pear','orange','leaf','flower'],'orchard subjects'],
    ['The Sewing Room',['spool','moth','flower','feather'],'sewing-card emblems'],['Summer Skies',['moth','kite','bird','star'],'airborne subjects'],
    ['Reading Hour',['lamp','chair','cup','house'],'reading-room emblems'],['Harbor Almanac',['tower','boat','fish','shell'],'harbor subjects']
  ];
  collections.forEach(([title,ms,n],i)=>{
    const [bg,dark,accent]=palettes[i];let s=base(bg);const points=i%2?[[155,127],[405,127],[295,310],[545,310]]:[[160,143],[388,123],[335,305],[562,282]];
    ms.forEach((m,j)=>{
      const [x,y]=points[j];
      let panel='';
      if(i%3===0)panel=rect(-77,-70,154,140,accent,17)+rect(-70,-63,140,126,bg,11);
      if(i%3===1)panel=circle(0,0,70,accent)+circle(0,0,64,bg);
      if(i%3===2)panel=path('M-73-43 0-70 73-43V39L0 70-73 39Z',accent)+path('M-67-40 0-63 67-40V35L0 63-67 35Z',bg);
      s+=group('translate('+x+' '+y+')',panel+stamp(m,0,0,1.08,dark,bg));
    });
    add('Unity','Proportion',title,'The four '+n+' share a matching frame, ink color, and flat illustration style. Those choices make different subjects feel like one designed set.','Proportion compares size relationships. Matching visual treatments explain why these four pieces belong together.','Four different '+n+' appear inside matching frames in a coordinated two-color print.',s);
  });
  const varieties=[
    ['Found on the Shore',['shell','fish','feather','boat'],'a shell, a fish, a feather, and a sailboat'],['The Worktable',['spool','spoon','lamp','fan'],'a spool, a spoon, a lamp, and a fan'],
    ['Seed Library',['leaf','flower','pear','orange'],'a leaf, a flower, a pear, and an orange slice'],['The Evening Walk',['tower','pine','moth','house'],'a lighthouse, a tree, a moth, and a house'],
    ['The Souvenir Drawer',['kite','shell','star','cup'],'a kite, a shell, a star, and a cup'],['Picnic Objects',['bottle','pear','spoon','cup'],'a bottle, a pear, a spoon, and a cup'],
    ['Up in the Air',['kite','bird','moth','feather'],'a kite, a bird, a moth, and a feather'],['Window Displays',['chair','fan','lamp','orange'],'a chair, a fan, a lamp, and an orange slice'],
    ['Across the Valley',['mountain','pine','house','bird'],'a mountain, a pine, a house, and a bird'],['Harbor Finds',['fish','boat','shell','tower'],'a fish, a sailboat, a shell, and a lighthouse']
  ];
  varieties.forEach(([title,ms,list],i)=>{
    const [bg,dark,accent,warm]=palettes[i];const colors=[accent,warm,dark,teal];let s=base(bg);
    const arr=[
      [[136,140,1.56,-15],[330,295,1.85,9],[460,111,1.14,-18],[602,281,1.25,19]],
      [[137,305,1.25,21],[268,112,1.56,-16],[460,257,1.9,11],[625,131,1.12,-8]],
      [[107,140,1.04,-15],[265,300,1.41,22],[433,143,1.94,-5],[612,279,1.34,17]]
    ][i%3];
    arr.forEach(([x,y,size,a],j)=>{s+=stamp(ms[j],x,y,size,colors[j],bg,a);});
    add('Variety','Pattern',title,'Compare the silhouettes of '+list+'. Changes in outline, size, tilt, and color give the eye several different kinds of forms to explore.','A pattern repeats an identifiable unit. Each object here introduces a different silhouette.','An asymmetrical arrangement of '+list+', each drawn at a different size and angle.',s);
  });
  const posters=[
    ['Alpine Weekend','RIDGE','GUIDED WALK','SATURDAY  09.00','mountain'],['Marina Open Day','PORT','OPEN HARBOR','PIER TWO  11.00','boat'],
    ['Seed Exchange Poster','SEED','GARDEN SWAP','SUNDAY  10.00','leaf'],['Ceramics Club Poster','CLAY','STUDIO NIGHT','FRIDAY  18.00','cup'],
    ['The Wing Survey','WING','BIRD COUNT','NORTH GATE  07.00','bird'],['Pear Fair Poster','PEAR','HARVEST FAIR','MAIN GREEN  12.00','pear'],
    ['Night Sky Event','NOVA','STAR WATCH','EAST FIELD  20.00','star'],['The Textile Show','LOOM','WEAVING SHOW','GALLERY B  15.00','spool'],
    ['Cove Concert Poster','COVE','HARBOR MUSIC','QUAY STAGE  16.00','shell'],['Light Walk Poster','GLOW','LANTERN WALK','SOUTH GATE  19.00','lantern']
  ];
  posters.forEach(([title,word,sub,detail,m],i)=>{
    const [bg,dark,accent,warm]=palettes[i];let s=base(bg);
    if(i%3===0){
      s+=rect(45,42,630,356,dark,8)+text(80,189,word,116,bg)+text(83,256,sub,32,bg)+text(85,292,detail,15,bg)
        +stamp(m,556,286,1.02,gold,dark)+path('M83 213H635','none',warm,3);
    } else if(i%3===1) {
      s+=rect(0,0,180,440,accent)+stamp(m,90,219,1.45,bg,accent)+text(211,208,word,108,dark)
        +text(215,263,sub,29,accent)+text(215,299,detail,15,dark);
    } else {
      s+=circle(360,117,55,accent)+stamp(m,360,117,.85,bg,accent)+text(360,270,word,109,dark,'middle')
        +text(360,319,sub,30,accent,'middle')+text(360,350,detail,15,dark,'middle');
    }
    add('Hierarchy','Rhythm',title,'“'+word+'” is the biggest type on the poster. The smaller event name comes next, followed by the fine-print details. The type sizes establish an order for reading.','Rhythm repeats visual beats. These three different text sizes instead rank the information by importance.','A poster features the headline “'+word+'”, the smaller words “'+sub+'”, and the smallest line “'+detail+'”.',s);
  });
  // Keep the original seven artworks in their established positions,
  // then balance all ten terms at ten cards apiece.
  const seen = new Map();
  const retained = cards.filter(card=>{
    const count=seen.get(card.term)||0; seen.set(card.term,count+1);
    return count < (['Unity','Variety','Hierarchy'].includes(card.term)?10:9);
  });
  const alternates={
    Balance:[['Closure','Closure asks the eye to complete missing edges. Here the complete silhouettes counterweight one another.'],['Proportion','The two outer subjects have matching sizes. Their placement on opposite sides explains the steady arrangement.']],
    Contrast:[['Texture','Texture describes a surface quality. The change at the dividing edge is a switch in lightness.'],['Form','Form describes three-dimensional volume. Here the flat silhouette changes value as it crosses the edge.']],
    Emphasis:[['Closure','Closure completes an interrupted outline. Here a colored ring draws attention to one complete object.'],['Texture','Texture describes the feel or appearance of a surface. This subject attracts attention through its size, saturated color, and surrounding ring.']],
    Movement:[['Closure','Closure lets you perceive an incomplete shape. Here the connected trail leads the gaze across the page.'],['Form','Form describes volume. The changing positions of these flat silhouettes direct the gaze.']],
    Pattern:[['Proportion','Proportion compares sizes among related parts. Here the recognizable unit returns across the whole surface.'],['Closure','Closure invites the eye to fill gaps in an outline. The regular spacing here repeats complete units.']],
    Proportion:[['Symmetrical Balance','Symmetrical balance reflects equal visual weight around a centerline. These unlike subjects sit side by side for a comparison of heights.'],['Pattern','A pattern would repeat a unit. The single oversized subject provides a size comparison with a person.']],
    Rhythm:[['Form','Form suggests volume. The grouped changes in size produce the beat here.'],['Closure','Closure fills gaps in an outline. The repeated big-to-small groups establish a visual beat.']],
    Unity:[['Movement','Movement directs the eye along a route. Here a consistent illustration style connects different objects.'],['Texture','Texture describes a surface quality. Here the shared frames and ink treatment tie the set together.']],
    Variety:[['Symmetrical Balance','Symmetrical balance relies on matching visual weights across a centerline. These unlike silhouettes encourage comparison across the page.'],['Closure','Closure completes a partial outline. Each fully drawn object here adds a different shape to the composition.']],
    Hierarchy:[['Texture','Texture describes the apparent quality of a surface. The changing type size sets the reading order here.'],['Closure','Closure lets the eye fill missing outlines. These fully formed words use size to rank information.']]
  };
  const nByTerm=new Map();
  retained.forEach(card=>{
    const n=nByTerm.get(card.term)||0; nByTerm.set(card.term,n+1);
    if(card.term==='Emphasis'||n%3!==0){
      const [other,otherWhy]=alternates[card.term][n%3===1?1:0];
      card.other=other;card.otherWhy=otherWhy;
    }
  });
  return original.concat(retained);
})();
