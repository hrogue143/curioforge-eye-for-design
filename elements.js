window.elements = (() => {
  const paper = '#f5efd9', ink = '#172c34', blue = '#304fd5', coral = '#ed6747', teal = '#27877e';
  const ground = (color = paper) => '<rect width="720" height="440" fill="' + color + '"/>';
  const lines = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
  const wave = lines(47, i => {
    const v = i * 7.8 - 72;
    const color = i < 16 ? ink : i < 32 ? blue : coral;
    return '<path d="M -22 ' + (v + 148) + ' C 68 ' + (v + 164) + ' 118 ' + (v + 17 - i * .5) + ' 236 ' + (v + 46) + ' S 359 ' + (v + 221 + i * .9) + ' 484 ' + (v + 103) + ' S 627 ' + (v - 17 + i * .5) + ' 742 ' + (v + 28) + '" fill="none" stroke="' + color + '" stroke-width="' + (i % 8 === 0 ? 3.4 : 2.4) + '"/>';
  });
  const shapeBird = `
    <ellipse cx="380" cy="366" rx="227" ry="14" fill="#dad9c4"/>
    <path d="M67 315L153 204 137 311Z" fill="#d9ba56"/>
    <path d="M92 317L49 246 129 293Z" fill="${teal}"/>
    <path d="M127 315L183 261 170 315Z" fill="${blue}"/>
    <path d="M307 274L322 274 319 354 279 366 307 348Z M367 269L383 266 388 350 427 358 377 358Z" fill="${ink}"/>
    <path d="M124 192L229 199 276 253Z" fill="${coral}"/>
    <path d="M175 174L319 200 300 259Z" fill="#dfb64c"/>
    <path d="M196 207L459 182 366 293 280 280Z" fill="${blue}"/>
    <path d="M215 205L418 192 309 253Z" fill="${teal}"/>
    <path d="M368 291L430 154 480 192Z" fill="${ink}"/>
    <path d="M428 156L486 93 510 117 479 193Z" fill="${coral}"/>
    <circle cx="505" cy="99" r="35" fill="#dfb64c"/>
    <path d="M532 83L631 95 535 108Z" fill="${ink}"/>
    <circle cx="519" cy="91" r="4" fill="${ink}"/>
  `;
  const fruit = (x, y, angle, dark, light, flesh) => `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M-77 5C-86-35-56-74-7-76C44-77 81-43 81 4C84 49 44 78-3 77C-44 78-75 54-77 5Z" fill="${dark}"/><ellipse rx="66" ry="64" fill="${light}"/>${lines(8, i => '<path transform="rotate(' + (i * 45 + 5) + ')" d="M5 -8 Q12 -31 19 -54 Q43 -44 51 -24 L12 -6Z" fill="' + flesh + '"/>')}<circle r="7" fill="${light}"/></g>`;
  const valueCuts = lines(7, i => {
    const gray = ['#e5e4e0','#c9cac6','#aeafac','#90918f','#707270','#4f514f','#30312f'][i];
    return '<path d="M-30 ' + (172 + i * 38) + ' Q 105 ' + (82 + i * 36) + ' 224 ' + (157 + i * 37) + ' T 453 ' + (157 + i * 33) + ' T 744 ' + (76 + i * 36) + ' L744 446 H-30Z" fill="' + gray + '"/>';
  });
  const textured = lines(48, i => {
    const x = i * 15 - 5, delta = Math.sin(i*3.7)*17;
    return '<path d="M ' + x + ' 5 q -18 43 ' + delta.toFixed(1) + ' 75 t -3 68 t 4 65 t -6 82 t 6 78 l -3 39" fill="none" stroke="' + (i%4===0?'#e4bd77':'#854c3e') + '" stroke-width="' + (2+i%4) + '"/>';
  });
  const rings = lines(28, i => {
    const r = 9 + 6.7*i;
    const coords = Array.from({length: 100}, (_, k) => {
      const a = (k/100)*Math.PI*2, wiggle = 1 + .031*Math.cos(a*7+i/12) + .048*Math.sin(a*3+.3);
      return [(r*wiggle*Math.cos(a)+6*Math.sin(i/9)).toFixed(1),(r*wiggle*Math.sin(a)*.91).toFixed(1)].join(' ');
    }).join(' L');
    return '<path d="M' + coords + 'Z" fill="none" stroke="' + (i%5===0?'#633e32':'#ad6249') + '" stroke-width="' + (i%5===0?3.1:1.5) + '"/>';
  });
  const boat = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-39 4L44 0 25 16-22 19Z" fill="${ink}"/><path d="M2 -65L1 0-31 2Z" fill="${coral}"/><path d="M7 -55L8 0 31 -1Z" fill="${paper}"/></g>`;
  return [
    {
      term: 'Line', other: 'Form', title: 'Tidal Signal',
      clue: 'Trace one mark with your eyes from edge to edge.',
      why: 'Each long stroke leaves a path your eye can follow. The bends and changes of direction build the rolling ridges.',
      otherWhy: 'Form describes three-dimensional volume, often shown with distinct planes or modeled light and shadow.',
      alt: 'Dozens of thin ink, cobalt, and orange strokes rise, dip, and bend across cream paper.', svg: ground() + wave
    },
    {
      term: 'Shape', other: 'Texture', title: 'Marsh Visitor',
      clue: 'Look at how the artist assembled the bird.',
      why: 'Flat triangles, a circle, and other enclosed pieces fit together to make the heron. You can trace the boundary of each piece.',
      otherWhy: 'Texture describes a surface quality such as roughness or softness. The pieces here have smooth, solid fills.',
      alt: 'A wading bird built from crisp, flat colored pieces, with a round head and a long triangular beak.', svg: ground() + shapeBird
    },
    {
      term: 'Color', other: 'Movement', title: 'Citrus Press',
      clue: 'Compare the three prints of the same slice.',
      why: 'The citrus outline stays the same while the hues change from orange to teal to violet. Hue is the part of color we name with words like orange and violet.',
      otherWhy: 'Movement directs the eye along a path. Here the three equally spaced slices invite a side-by-side comparison of their hues.',
      alt: 'Three identical citrus cross sections printed side by side in orange, teal, and violet on cream.', svg: ground() + fruit(130,220,0,'#ae422c','#ffdda3','#ec7239') + fruit(360,220,0,'#185c5b','#cce1bc','#339486') + fruit(590,220,0,'#483e82','#e7d8ec','#8874ba')
    },
    {
      term: 'Value', other: 'Closure', title: 'After Sundown',
      clue: 'Compare the nearest ridge with the most distant one.',
      why: 'The ridges progress from pale gray in the distance to charcoal in front. Value is how light or dark a color appears.',
      otherWhy: 'Closure happens when your eye completes a shape across missing parts. The ridges already have continuous edges.',
      alt: 'A pale sun hangs over layered ridgelines that grow steadily darker gray toward the bottom.', svg: ground('#f4f3ef') + '<circle cx="517" cy="77" r="37" fill="#d8d9d6"/>' + valueCuts
    },
    {
      term: 'Form', other: 'Pattern', title: 'Studio Solids',
      clue: 'Imagine picking up each object.',
      why: 'A highlight rolls across the sphere, and the cube shows three differently lit faces. Those light changes give a flat illustration the appearance of solid volume.',
      otherWhy: 'Pattern organizes a repeating visual unit. Each solid in this still life has a different structure.',
      alt: 'A shaded coral sphere and a blue cube with three differently lit faces sit beside a green cylinder and cast shadows.',
      svg: ground() + `<defs><radialGradient id="el-sphere" cx=".32" cy=".23" r=".86"><stop stop-color="#ffe6ae"/><stop offset=".31" stop-color="#f29b64"/><stop offset=".66" stop-color="#d75d44"/><stop offset=".88" stop-color="#813f3b"/><stop offset="1" stop-color="#a85349"/></radialGradient><linearGradient id="el-tube"><stop stop-color="#276e68"/><stop offset=".26" stop-color="#63a99a"/><stop offset=".68" stop-color="#367f75"/><stop offset="1" stop-color="#204d4b"/></linearGradient></defs><path d="M0 281L720 236V440H0Z" fill="#e7d9ba"/><g fill="#c4b599"><ellipse cx="251" cy="335" rx="112" ry="19"/><ellipse cx="529" cy="276" rx="102" ry="15"/><path d="M329 333L438 370 565 332 442 300Z"/></g><path d="M454 135H560V254C560 284 454 284 454 254Z" fill="url(#el-tube)"/><ellipse cx="507" cy="135" rx="53" ry="17" fill="#91c0aa"/><path d="M300 238L376 197 458 232 381 278Z" fill="#8a9fe6"/><path d="M300 238L381 278V359L300 318Z" fill="#405ebc"/><path d="M381 278L458 232V312L381 359Z" fill="#25396f"/><circle cx="210" cy="249" r="85" fill="url(#el-sphere)"/>`
    },
    {
      term: 'Texture', other: 'Proportion', title: 'Tree Diary',
      clue: 'Imagine running your fingertip across the wood.',
      why: 'Uneven grain lines, narrow splits, and a jagged bark edge suggest a ridged wood surface. These marks create implied texture on a smooth screen.',
      otherWhy: 'Proportion compares the sizes of related parts. Here the marks describe what the material might feel like.',
      alt: 'A large cut branch cross section with many irregular rings and cracks lies over ridged brown wood grain.',
      svg: ground('#a7664b') + textured + '<g transform="translate(370 222) rotate(-10)"><path d="M-192 -44Q-166-169-62-179Q14-207 91-164Q178-137 193-51Q224 31 179 111Q130 175 42 182Q-69 201-146 132Q-218 73-192-44Z" fill="#694633" stroke="#493d33" stroke-width="7"/><path d="M-184-43Q-160-151-71-173Q24-192 94-155Q171-121 183-48Q205 36 166 103Q124 164 40 172Q-61 185-136 122Q-203 65-184-43Z" fill="#e3b278"/>' + rings + '<path d="M-177-72L-112-57-76-22-115-48Z M177 64L131 49 105 51 135 45Z M-49 173L-44 122-37 102-39 145Z" fill="#6d4837"/></g>'
    },
    {
      term: 'Space', other: 'Texture', title: 'The Far Shore',
      clue: 'Which sailboat feels closest to you?',
      why: 'The large sailboat sits low in the picture, while the tiny boats sit nearer the horizon. Their changing size and placement suggest distance across the bay.',
      otherWhy: 'Texture describes a surface. These smooth, flat silhouettes give us distance cues through placement and scale.',
      alt: 'A large sailboat fills the foreground of a bay. Two progressively smaller sailboats float higher in the image near the far shore.',
      svg: ground() + '<circle cx="554" cy="72" r="31" fill="#e5b76a"/><path d="M0 151Q95 124 177 134Q221 135 272 119Q339 93 431 120Q499 135 536 115Q628 84 720 103V192H0Z" fill="#a5bdb2"/><path d="M0 154Q125 143 202 163T437 154Q562 128 720 147V212H0Z" fill="#648f87"/><path d="M0 178H720V440H0Z" fill="#99c3b5"/><path d="M0 277Q171 251 314 272T720 229V440H0Z" fill="#77ab9e"/><path d="M0 372Q260 321 479 349T720 296V440H0Z" fill="#57968d"/>' + boat(580,188,.37) + boat(413,241,.85) + boat(204,349,2.08)
    }
  ];
})();

// Self-contained original illustrations for the Elements of Art review.
window.elements = (() => {
  'use strict';
  const paper = '#f3ecd8', ink = '#182e39', blue = '#354fc6', jade = '#26897f', coral = '#e96b4c', gold = '#e6b449', plum = '#745281';
  const palette = [blue, coral, jade, gold, plum, ink];
  const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('');
  const rect = (x,y,w,h,c,r=0) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const bg = c => rect(0,0,720,440,c);
  const circle = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const ellipse = (x,y,rx,ry,c) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
  const path = (d,c,stroke='none',w=0) => '<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const line = (d,c,w) => path(d,'none',c,w);
  const group = (x,y,scale,art) => '<g transform="translate('+x+' '+y+') scale('+scale+')">'+art+'</g>';
  const rotate = (a,x,y,art) => '<g transform="rotate('+a+' '+x+' '+y+')">'+art+'</g>';
  const cards=[];
  const distinction = {
    Texture:'Texture describes how a surface feels or appears to feel.',
    Form:'Form gives an object three-dimensional volume.',
    Space:'Space concerns depth, distance, or the areas around and between objects.',
    Color:'Color includes the hues found in a work, such as red, yellow, and blue.',
    Value:'Value describes the lightness or darkness of a color.',
    Shape:'A shape is a flat area bounded by an edge.',
    Line:'A line is a mark with length and direction.'
  };
  function add(term, other, title, why, alt, svg){cards.push({term,other,title,why,otherWhy:distinction[other],alt,svg});}
  // Each trajectory uses a different drawing, along with smaller offset echoes.
  const tracks=[
    ['Switchback Pass','Sharp turns send the ink stroke back and forth across the page. Follow its bends to trace the switchback.','M-25 290 L144 176 230 256 333 91 432 200 556 107 748 184'],
    ['Ribbon in a Draft','The sweeping stroke loops over itself twice. Your eye follows its direction through each crossing.','M-30 259 C54 256 113 94 224 114 C330 135 206 283 167 229 C117 159 372 125 454 222 C534 329 338 309 411 164 C478 44 607 238 753 166'],
    ['River Meander','The stroke twists from bank to bank in long rounded bends. Those changes of direction describe the river’s route.','M-30 143 C88 70 237 68 246 145 C254 219 75 204 91 266 C123 350 371 272 389 183 C406 91 514 71 562 121 C611 176 495 258 563 282 Q633 316 752 233']
  ];
  tracks.forEach(([title,why,d],j)=>{
    const art=bg(paper)+repeat(13,i=>group(0,(i-6)*7,1,line(d,i===6?coral:i>6?blue:ink,i===6?4:1.8)));
    add('Line','Texture',title,why,'A family of thin strokes echoes the path of a highlighted stroke with multiple bends.',art);
  });
  const arcs=[
    ['Echo Fan','The fine marks spread outward from a small starting area. Follow one mark to see its change of direction.',i=>'M94 352 Q'+(120+i*10)+' '+(344-i*7)+' '+(185+i*13)+' '+(44+i*3)],
    ['Harp Strings','Separate slanting strokes stretch between two edges. Each one has its own clear direction and length.',i=>'M'+(115+i*12)+' '+(63+i*1.8)+' L'+(186+i*8)+' '+(340-2*i)],
    ['Turning Pages','Each fine stroke bends before it reaches the opposite margin. The bundle describes the curl of a page.',i=>'M'+(70+i*4)+' 367 C'+(70+i*4)+' '+(237-i*4)+' '+(365+i*3)+' '+(390-i*2)+' '+(287+i*8)+' '+(53+i*2)]
  ];
  arcs.forEach(([t,why,d],j)=>add('Line','Form',t,why,'Fine separate directional strokes in cream and amber on a dark field.',bg(ink)+repeat(38,i=>line(d(i),i%7===0?gold:paper,i%7===0?3:1.6))));
  const contours=[
    ['Ridgeline Survey','Nested curving strokes trace the edges of an imagined hill. Each contour records a separate path across the map.',3,5,0],
    ['Island Soundings','Successive loops trace the imagined coastline. The narrow gaps let you see each separate contour.',5,3,37],
    ['Fingerprint Study','The long curving ridges bend around a shared center. The direction of each mark gives the print its character.',2,4,79]
  ];
  contours.forEach(([t,why,k,m,offset],j)=>{
    const contours=repeat(27,i=>{
      const r=8+i*7;
      const coords=Array.from({length:139},(_,h)=>{
        const a=h/138*Math.PI*2, v=r*(1+.11*Math.sin(k*a+offset)+.07*Math.cos(m*a+i*.023));
        return (350+1.64*v*Math.cos(a)).toFixed(1)+' '+(222+v*Math.sin(a)).toFixed(1);
      });
      return line('M'+coords.join('L')+'Z',i%5===0?coral:j%2?blue:ink,i%5===0?3.2:1.4);
    });
    add('Line','Color',t,why,'Many separately drawn loops follow a complex central outline, like contour marks on a map.',bg(paper)+contours);
  });
  const notes=[
    ['Wind Notation','The short strokes tilt in a changing direction across the field. Each mark records the local direction of the imaginary wind.',0],
    ['Magnetic Field','Straight dashes turn as they surround an invisible center. Their changing orientations describe the field.',1],
    ['Crosscurrent Study','The little strokes form waves of direction. Compare the tilt of a dash on one side with a dash on the other.',2]
  ];
  notes.forEach(([t,why,j])=>{
    const print=repeat(180,i=>{
      const x=36+(i%20)*34,y=48+Math.floor(i/20)*43, a=j===0?34*Math.sin(x*.009+y*.006):j===1?90+Math.atan2(y-220,x-360)*180/Math.PI:60*Math.sin((x+y)*.012);
      return rotate(a,x,y,line('M'+(x-12)+' '+y+'h24',j===1?paper:(i%20<10?blue:ink),i%4===0?4:2));
    });
    add('Line','Form',t,why,'Rows of small straight strokes tilt in varying directions across the print.',bg(j===1?ink:paper)+print);
  });
  const gestures=[
    ['Reed Pen','One swelling ink stroke tapers back to a point. The change in its width suggests the pressure of a moving pen.','M70 332Q161 263 190 162C238 11 390 62 352 154C296 284 531 239 648 97C590 250 344 316 311 186Q303 95 261 113Q220 130 204 192Q170 296 70 332Z'],
    ['Skater’s Signature','The thin trail circles through broad loops. Trace the continuous mark to follow the skater’s route.','M37 282C135 201 124 92 224 86C360 64 271 297 173 255C100 224 269 144 380 168C558 193 544 341 444 328C327 310 485 148 690 148'],
    ['Seismograph','A straight trace erupts into narrow peaks, then settles again. The jumps in the line record changing intensity.','M18 228H121l10-12 9 23 10-11h36l11-53 12 96 12-201 11 281 14-242 11 175 15-114 14 63 15-28 12 27h78l13-26 14 51 12-77 12 70 16-28h171']
  ];
  gestures.forEach(([t,why,d],j)=>{
    let art=bg(j===0?gold:paper);
    if(j===2)art+=repeat(22,i=>line('M'+(i*35)+' 0v440','#dad2bd',1))+repeat(14,i=>line('M0 '+i*34+'h720','#dad2bd',1));
    art+=j===0?path(d,ink):line(d,j===1?blue:ink,j===1?6:4);
    if(j===1)art+=group(4,12,1,line(d,jade,1.4));
    add('Line',j===0?'Space':'Texture',t,why,'A bold ink trail travels across the picture in a distinctive gesture.',art);
  });
  // Flat paper-cut icons use independent silhouettes and enclosed pieces.
  const icons={
    fox:path('M-94 -71L-25 -45Q0 -53 25 -45L94 -71L70 24L0 82L-69 27Z',coral)+path('M-90 -65L-27 -29L-73 -8Z M89 -65L71 -9L25 -31Z',ink)+path('M-69 16L-7 40L0 72Z M66 15L8 40L0 72Z',paper)+path('M-11 49H11L0 62Z',ink),
    heron:path('M-92 8L47 -6L-8 57Z',blue)+path('M0 34L39 -64L68 -40Z',jade)+circle(56,-60,18,gold)+path('M69 -65L113 -59L72 -55Z',ink)+path('M-39 45h5v47h-5zM-16 47h5v45h-5z',ink),
    fish:path('M-88 -52L-31 -8L-88 47Z',coral)+path('M-48 0Q19 -84 89 -1Q20 80 -48 0Z',jade)+path('M-7 -29L28 -63L30 -32Z',blue)+circle(55,-7,7,ink),
    camera:rect(-86,-41,172,99,ink,10)+path('M-42 -40L-27 -61H17L31 -41Z',blue)+circle(0,8,40,jade)+circle(0,8,23,paper)+rect(49,-28,20,11,gold,2),
    sailboat:path('M-90 39H96L63 66H-55Z',ink)+path('M-4 -85V29H-77Z',coral)+path('M6 -64L68 29H6Z',blue),
    train:rect(-73,-14,143,61,coral,3)+rect(-56,-60,54,56,blue,4)+rect(-43,-48,29,24,paper)+rect(38,-42,15,29,ink)+path('M44 46L104 46L65 9Z',jade)+circle(-38,49,18,ink)+circle(39,49,18,ink),
    fern:repeat(7,i=>path('M0 '+(62-i*17)+' Q'+(-71+i*8)+' '+(60-i*19)+' '+(-68+i*8)+' '+(26-i*14)+' Q-8 '+(29-i*13)+' 0 '+(62-i*17)+'Z',i%2?jade:ink)+path('M0 '+(51-i*16)+' Q'+(63-i*7)+' '+(51-i*17)+' '+(66-i*8)+' '+(13-i*12)+' Q7 '+(22-i*14)+' 0 '+(51-i*16)+'Z',jade))+rect(-2,-75,4,169,ink),
    maple:path('M-6 45L-64 52L-52 28L-98 -4L-66 -8L-76 -42L-39 -28L-34 -62L-13 -34L0 -88L18 -35L40 -65L44 -29L75 -45L68 -14L96 -4L52 30L62 54L5 43L5 78H-5Z',coral),
    clover:circle(-33,-12,39,jade)+circle(29,-12,39,jade)+circle(0,-48,40,jade)+path('M-5 0Q9 58 -48 78Q5 81 11 12Z',ink),
    sunrise:path('M-92 22 A92 92 0 0 1 92 22Z',coral)+rect(-98,31,196,12,jade)+rect(-74,54,148,9,blue)+rect(-41,75,82,6,ink),
    cloud:path('M-72 41C-120 31-106-22-70-22C-65-62-20-77 11-51C47-66 73-48 79-21C122-7 113 41 72 41Z',blue)+circle(45,-42,32,gold),
    crescent:path('M46 -77A84 84 0 1 0 68 64C-11 66-35-27 46-77Z',gold)+path('M50 -17l6 13 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2Z',blue),
    tower:path('M-49 71L-28 -40H28L49 71Z',paper)+path('M-43 35L34 3L40 33L-48 64Z',coral)+rect(-31,-63,62,22,blue)+path('M-45 -63L0 -86L45 -63Z',coral)+rect(-63,71,126,11,ink),
    terrace:rect(-89,-17,63,86,coral)+rect(-23,-47,64,116,jade)+rect(44,-4,50,73,gold)+path('M-98 -17L-58 -52L-17 -17Z M-33 -47L9 -79L50 -47Z M36 -4L69 -35L101 -4Z',ink)+rect(-68,37,19,32,ink)+rect(-4,37,18,32,ink)+rect(62,37,16,32,ink),
    mill:path('M-47 74L-24 -33H24L47 74Z',gold)+repeat(4,i=>rotate(i*90,0,-25,path('M0 -25L15 -94L37 -83L11 -28Z',paper)))+circle(0,-25,9,coral)+path('M-11 74V47Q0 33 11 47V74Z',ink)
  };
  const cutouts=[
    ['fox','Folded Fox','The face is an enclosed pointed shape. Two triangular ears and two cream cheek pieces finish the fox.'],
    ['heron','Wetland Cutout','Separate flat triangles build the wing, beak, and neck. A small circle completes the head.'],
    ['fish','Minnow Stamp','A pointed oval makes the fish’s body, and separate triangles form its fins.'],
    ['camera','Pocket Camera','Nested circles form the lens inside the camera’s rectangular body. Each part has a clear enclosed boundary.'],
    ['sailboat','Harbor Cut Paper','Two triangular sails and a four-sided hull build the boat out of flat pieces.'],
    ['train','Little Freight Engine','Flat blocks form the engine, and separate circles make its two wheels.'],
    ['fern','Fern Pressing','Each leaflet is a flat enclosed silhouette. Look at its edges to see where one leaflet ends.'],
    ['maple','Autumn Specimen','A single jagged perimeter encloses the entire maple leaf. Its silhouette makes the subject recognizable.'],
    ['clover','Clover Seal','Rounded lobes join to make one flat clover silhouette. You can trace the outside edge in one sweep.'],
    ['sunrise','Daybreak Emblem','A semicircle forms the sun, and flat rectangles make the water marks below it.'],
    ['cloud','Cloud Badge','Curved edges enclose the blue cloud and the round patch of sun. These simple areas read as a weather symbol.'],
    ['crescent','Night Shift','The curved crescent and pointed star are separate enclosed silhouettes.'],
    ['tower','Headland Beacon','A tapering quadrilateral forms the lighthouse tower. The roof is a flat triangle.'],
    ['terrace','Market Row','Rectangular walls sit under triangular roofs in this cut-paper street.'],
    ['mill','Meadow Mill','Four flat blades meet at a small circle. A tapering flat piece makes the base of the mill.']
  ];
  cutouts.forEach(([k,t,why],i)=>{
    const field=['#e9d7aa','#f4eddb','#c6dfd0','#e9dac9'][i%4], backdrop=i===12||i===14?'#95bbb6':field;
    const art=bg(paper)+rect(38,31,644,378,backdrop,4)+group(360,222,1.92,icons[k]);
    add('Shape',i%3?'Texture':'Space',t,why,'A large, flat cut-paper '+k+' built from sharply bounded pieces.',art);
  });
  // Reuse the printing block in a triptych so that the variable on display is hue.
  function recolor(art, set) {
    const colors=[ink,paper,coral,jade,blue,gold];
    return art.replace(/#[\da-f]{6}/gi,hex=>set[Math.max(0,colors.indexOf(hex))%set.length]);
  }
  const editions=[
    ['fox','Fox in Three Inks',['#be4833','#3f7e8b','#8c56a6'],['red','blue-green','violet']],
    ['sailboat','Regatta Color Proof',['#ae5038','#deab35','#455caa'],['rust red','gold','blue']],
    ['fern','Botanical Ink Test',['#238679','#b74e77','#7c5ac2'],['green','rose','violet']],
    ['train','Freight Stamp Editions',['#bc563c','#3c6dba','#678640'],['brick red','blue','green']],
    ['camera','Camera Club Prints',['#a9426b','#c68a30','#3657bd'],['magenta','ochre','blue']]
  ];
  editions.forEach(([k,t,hues,names])=>{
    const art=bg(ink)+hues.map((c,i)=>rect(17+i*235,47,215,346,paper,3)+group(124+i*235,225,.98,recolor(icons[k],[c,c,c,c,c,c]))).join('');
    add('Color','Space',t,'The same '+k+' silhouette is printed in '+names.join(', then ')+'. Changing the hue gives each edition its own identity.','Three equal prints show the same '+k+' silhouette in different ink colors.',art);
  });
  const colorFields=[
    ['orchard','Citrus Wheel','A wheel of wedge-shaped segments carries a sequence of yellow, orange, and red hues.',repeat(12,i=>rotate(i*30,360,220,path('M360 208L360 62A158 158 0 0 1 435 81Z',['#f5ce4d','#f4b842','#ed9f3c','#ef8b3f','#e97739','#d95c38','#bd4837','#cc5136','#da753c','#e88d3b','#efaa41','#eeb947'][i]))),gold],
    ['meadow','Cool Meadow','The hills share blue, teal, and green hues. These neighboring cool colors give the whole meadow its palette.',path('M0 250Q190 90 400 215T720 155V440H0Z','#789ebc')+path('M0 254Q209 327 395 210T720 291V440H0Z','#438f9d')+path('M0 343Q259 230 469 323T720 313V440H0Z','#347c76'),'#bddcda'],
    ['lantern','Lantern Festival','Red, orange, and gold repeat across the hanging lanterns. Their warm hues make the palette easy to identify.',repeat(7,i=>{const x=55+i*100,y=100+(i%3)*45;return line('M'+x+' 0v'+y,ink,2)+rect(x-30,y,60,78,['#d55032','#e99038','#eeb440'][i%3],24)+rect(x-17,y-5,34,8,ink)+rect(x-17,y+73,34,8,ink) }),'#f6dfb5'],
    ['tiles','Cool Window Glass','The panes repeat blue-green, blue, and violet hues. Together those hues give the glass a cool palette.',repeat(12,i=>{const x=84+(i%6)*92,y=95+Math.floor(i/6)*125;return rect(x,y,82,117,['#336c8a','#548aaf','#438d95','#7b72af'][(i*7+Math.floor(i/6))%4])}),ink]
  ];
  colorFields.forEach(([k,t,why,art,c])=>add('Color','Texture',t,k==='orchard'?'The wedge sequence shifts from yellow through orange to red. The changing hue makes the wheel read as a tour of warm colors.':why,'Flat areas of coordinated hues fill a graphic '+k+' composition.',bg(c)+art));

  const pairColors=[
    ['Parasol Pair','Two umbrella canopies repeat alternating blue and orange panels. The blue–orange hue pairing is the focus.',()=>repeat(2,i=>group(205+i*305,235-i*38,1,path('M-113 0Q-90-93 0-91Q92-93 112 0Q77-13 57 1Q27-14 0 1Q-31-15-56 2Q-86-13-113 0Z',i?coral:blue)+path('M-55 0Q-44-70 0-91Q43-60 56 0Q28-15 0 1Q-27-14-55 0Z',i?blue:coral)+line('M0 0V79Q0 116 33 95',ink,5)))],
    ['Plum and Lemon','Violet and yellow alternate between the fruit and its surrounding field. Hue ties the two halves of the print together.',()=>rect(0,0,360,440,'#f0c846')+rect(360,0,360,440,'#8860a1')+group(180,222,1,ellipse(0,0,74,86,'#8860a1')+path('M0-75Q-12-121 23-124L24-111Q5-103 9-69Z',ink))+group(540,222,1,rotate(-28,0,0,ellipse(0,0,92,56,'#f0c846')))],
    ['Garden Pepper Press','Red peppers stand out against green panels. The red and green hues are the defining choice in the print.',()=>repeat(3,i=>rect(i*240+6,14,228,412,['#bad4b4','#93bf9d','#b6d4ba'][i])+group(120+i*240,217,1.12,rotate(i*16-18,0,0,path('M0-60Q-37-83-60-48Q-82-13-60 32Q-32 75 6 90Q54 54 60 19Q80-37 49-60Q28-75 0-60Z','#ce5040')+path('M-4-52Q11-77-11-101L1-112Q32-83 11-52Z',jade))))],
    ['Kite Dye Lot','The same kite outline carries a cycle of orange, violet, and green panels. Compare the dyes in adjacent diamonds.',()=>repeat(3,i=>group(120+240*i,182+(i%2)*38,1,path('M0-77L74 0L0 98L-74 0Z',[coral,plum,jade][i])+path('M0-77L74 0L0 98Z',[plum,jade,coral][i])+line('M0 99Q-35 127 9 151T12 195',ink,2)))],
    ['Dusk Palette','The sunset bands shift from gold to orange to crimson to violet. This sequence of hues sets the mood of the sky.',()=>['#f1c85c','#e99654','#d96756','#a84e66','#754d86'].map((c,i)=>rect(0,352-i*88,720,89,c)).join('')+circle(500,305,34,'#ffdf92')]
  ];
  pairColors.forEach(([t,why,draw])=>add('Color','Texture',t,why,why,bg(paper)+draw()));

  const grays=['#f1f0e8','#d9d9d2','#bdbdb8','#9d9e9c','#787c7c','#565c5d','#393e40','#22292d'];
  const landscapes=[
    ['Fog Bank Prints','Bands of hills change from nearly white to dark charcoal. Compare their relative lightness to read the value range.',i=>'M0 '+(116+44*i)+'Q170 '+(55+37*i)+' 339 '+(123+42*i)+'T720 '+(94+42*i)+'V440H0Z'],
    ['Dune at Daybreak','The dune bands step through pale, middle, and dark gray. The nearest ridge contains the darkest value.',i=>'M0 '+(118+53*i)+'Q'+(264+27*i)+' '+(258+32*i)+' 720 '+(38+50*i)+'V440H0Z'],
    ['Mountain Silvers','Each mountain layer is darker than the layer behind it. The light-to-dark steps distinguish the ridges.',i=>'M0 '+(202+31*i)+'L'+(120+53*i)+' '+(65+40*i)+'L'+(253+45*i)+' '+(158+38*i)+'L'+(401+24*i)+' '+(40+47*i)+'L720 '+(197+38*i)+'V440H0Z'],
    ['Graywater Marsh','The bands across the marsh range from pale silver to charcoal. The strongest change in lightness is between the top and bottom bands.',i=>'M0 '+(90+i*51)+'Q'+(100+i*31)+' '+(54+i*58)+' 273 '+(89+i*55)+'T519 '+(100+i*48)+'T720 '+(82+i*54)+'V440H0Z']
  ];
  landscapes.forEach(([t,why,d],j)=>add('Value','Texture',t,why,'Layered grayscale silhouettes step from light gray at the top to dark charcoal below.',bg(grays[0])+circle(575-j*90,64,31,'#fffef5')+repeat(7,i=>path(d(i),grays[i+1]))));
  const grayMarks=[
    ['Seven Ceramic Cups','The cup silhouettes keep the same outline as they change from light to dark. Compare their gray values.',path('M-34-29H34L27 33H-24Z',ink)+line('M30-21Q63-26 51-1Q47 9 30 10',ink,6)],
    ['Paper Boat Proof','The paper boats progress from pale gray to near black. Their outlines stay constant while the ink value changes.',path('M-46-4H44L24 28H-25Z M-31-10L-3-38L25-10Z',ink)],
    ['Ink Drop Scale','Every drop has the same outline. Increasing darkness across the row makes a value scale.',path('M0-47Q33-7 33 11A33 33 0 0 1-33 11Q-32-6 0-47Z',ink)],
    ['Stepped Key Print','The keys become darker from left to right. Each step changes the lightness of the printed ink.',circle(-15,-13,15,ink)+rect(-5,-17,52,9,ink)+rect(28,-15,7,20,ink)+rect(38,-14,7,14,ink)]
  ];
  grayMarks.forEach(([t,why,mark],j)=>{
    const art=repeat(7,i=>{const x=64+i*98;return group(x,206+(j%2?i*5:0),.93,recolor(mark,[grays[i+1]]))+rect(x-36,304+(j%2?0:i*1.5),72,7,grays[i+1]);});
    add('Value','Texture',t,why,'A series of seven repeated silhouettes progresses from pale gray to near black.',bg('#fffef7')+art);
  });
  const windows=[
    ['Window at Midnight','The bright window catches your eye because its value is so much lighter than the surrounding night.',bg(grays[7])+repeat(18,i=>rect(111+(i%6)*83,94+Math.floor(i/6)*85,48,61,i===10?grays[0]:grays[i%3+4]))],
    ['Moon Exposure','The moon is the lightest shape against a dark sky. The gray clouds sit between these two value extremes.',bg(grays[7])+circle(469,149,78,grays[0])+path('M0 185Q146 99 245 200T540 215T720 201V280H0Z',grays[4])+path('M0 314Q158 225 302 298T720 291V440H0Z',grays[6])],
    ['The Lit Stairwell','The successive bands shift from a light entrance to a dark center. Changes of value mark the depth of the stairwell.',bg(grays[0])+repeat(7,i=>rect(47+i*38,26+i*21,626-i*76,388-i*42,grays[i+1],4))],
    ['Midnight Blossoms','The nearly white petals carry the lightest value. The dark background makes that difference in lightness easy to see.',bg(grays[7])+repeat(3,i=>group(162+i*200,200+(i%2)*65,.75,repeat(7,k=>rotate(k*360/7,0,0,ellipse(0,-47,18,50,grays[i+1])))+circle(0,0,22,grays[5])))]
  ];
  windows.forEach(([t,why,art])=>add('Value','Texture',t,why,why,art));
  const inkStudies=[
    ['Charcoal Shutters','The alternating shutters have light, middle, and dark gray slats. Their differences in lightness create the bands.',bg(grays[6])+repeat(24,i=>path('M52 '+(38+i*15)+'L668 '+(25+i*15)+'v12L52 '+(50+i*15)+'Z',grays[1+(i%6)]))],
    ['Spotlight Paper','The overlapping bands move from pale gray at the center to charcoal at the edge. Value creates the glow.',bg(grays[7])+repeat(7,i=>ellipse(360,220,277-i*34,169-i*20,grays[6-i]))]
  ];
  inkStudies.forEach(([t,why,art])=>add('Value','Texture',t,why,why,art));
  const solids={
    cube:path('M-72-21L-1-65L72-24L2 20Z','#f5cb78')+path('M-72-21L2 20V94L-72 51Z','#d68952')+path('M2 20L72-24V50L2 94Z','#935243'),
    pyramid:path('M0-93L-82 58L17 90Z','#ebb86c')+path('M0-93L17 90L85 49Z','#9a654e'),
    cylinder:rect(-57,-48,114,114,'url(#roll)')+ellipse(0,66,57,20,'url(#roll)')+ellipse(0,-48,57,20,'#f4d596'),
    sphere:circle(0,0,72,'url(#ball)'),
    cone:path('M0-100L-67 55Q0 98 67 55Z','url(#roll)')+path('M0-100L-25 67Q-49 65-67 55Z','#e7b673'),
    barrel:ellipse(0,62,57,20,'url(#roll)')+path('M-52-55Q-76 0-57 62Q0 94 57 62Q76 0 52-55Z','url(#roll)')+ellipse(0,-55,52,17,'#eec784')+line('M-62-18Q2 12 62-18M-62 28Q0 59 62 28','#754f48',7),
    arch:path('M-87 74V-35L-65-68H68L85-40V74H40V8Q0-42-40 8V74Z','#cc975e')+path('M-87-35L-66-68H68L46-42Z','#f5d397')+path('M46-42L68-68L85-40V74H46Z','#88594a')+path('M-40 8Q0-42 40 8V32Q5-16-22 13V74H-40Z','#95684e'),
    bowl:path('M-81-17Q-70 67 0 74Q71 68 81-17Z','url(#roll)')+ellipse(0,-17,81,24,'#815443')+ellipse(0,-12,69,13,'#c39364'),
    pot:path('M-46-63H46L38-33Q76 0 62 49Q50 79 0 82Q-50 79-62 49Q-76 0-38-33Z','url(#roll)')+ellipse(0,-63,46,13,'#f1ce92')+ellipse(0,-63,33,7,'#875b49'),
    spool:path('M-45-49H45V53H-45Z','url(#roll)')+ellipse(0,57,66,19,'#9e6852')+ellipse(0,49,66,17,'#d8a16a')+ellipse(0,-49,66,19,'#e8be81')+ellipse(0,-52,15,4,'#7d584b')+repeat(11,i=>line('M-45 '+(-35+i*7)+'Q0 '+(-22+i*7)+' 45 '+(-35+i*7),'#a77453',2)),
    box:path('M-89-25L4-68L86-34L-6 10Z','#efce94')+path('M-89-25L-6 10V69L-89 36Z','#c89760')+path('M-6 10L86-34V26L-6 69Z','#865e53')+line('M-44-47L41-13V8','#7f5a4e',6),
    ring:'<ellipse cx="0" cy="14" rx="63" ry="46" fill="none" stroke="#935f4d" stroke-width="33"/><ellipse rx="63" ry="46" fill="none" stroke="url(#roll)" stroke-width="33"/>',
    prism:path('M-84 49L-44-58L-2 48Z','#f0c581')+path('M-44-58L38-82L82 23L-2 48Z','#c89064')+path('M-2 48L82 23L-2 59L-84 49Z','#845d50'),
    domed:path('M-76 38A76 76 0 0 1 76 38Z','url(#ball)')+path('M-76 38Q0 75 76 38V58Q0 99-76 58Z','url(#roll)')+ellipse(0,-44,8,8,'#d6b07e')
  };
  const light='<defs><linearGradient id="roll"><stop stop-color="#c18a5e"/><stop offset=".29" stop-color="#f4d7a0"/><stop offset=".56" stop-color="#e6b67c"/><stop offset="1" stop-color="#875b4e"/></linearGradient><radialGradient id="ball" cx=".31" cy=".26" r=".75"><stop stop-color="#ffe7b2"/><stop offset=".32" stop-color="#eec38a"/><stop offset=".73" stop-color="#c58b63"/><stop offset="1" stop-color="#8c6052"/></radialGradient></defs>';
  const objects=[
    ['cube','Joiner’s Block','Three differently lit planes meet at one corner. The visible top and sides give the block volume.'],
    ['pyramid','Stone Marker','Two triangular faces meet along a ridge. Their different lighting makes the marker look solid.'],
    ['cylinder','Studio Canister','The top appears as an ellipse. Light and shadow curve across the side, making the canister look round.'],
    ['sphere','Clay Marble','A pale highlight rolls into darker shadow along the edge. That continuous shading makes the marble read as a sphere.'],
    ['cone','Foundry Pattern','The silhouette widens toward a curved base, and the lit side turns into shadow. These clues describe a cone.'],
    ['barrel','Cooper’s Sample','The curved hoops wrap around the bulging sides. The visible elliptical top adds another clue to the barrel’s volume.'],
    ['arch','Mason’s Model','The front, top, and inner surfaces catch different amounts of light. Those visible planes give the arch thickness.'],
    ['bowl','Potter’s Bowl','The elliptical opening reveals an inside surface. Shading on the outside curves around the rounded bowl.'],
    ['pot','Kiln Sample','The mouth has an elliptical opening, and shading wraps around the belly of the pot. Together they describe a hollow vessel.'],
    ['spool','Weaver’s Spool','The round ends appear elliptical, and the thread lines curve around the central cylinder. The spool reads as an object with volume.'],
    ['box','Shipping Crate','You can see the top and two faces of the crate. Changes of light across those planes make it appear three-dimensional.'],
    ['ring','Wheel Casting','The ring has a visible lower edge and a lit upper surface. Those surfaces give the casting thickness.'],
    ['prism','Survey Prism','A triangular end meets a long side face. The change in lighting where they meet gives the prism volume.'],
    ['domed','Covered Dish','Shading curves over the domed lid. The thick rim beneath it gives a second clue to the cover’s three-dimensional form.']
  ];
  objects.forEach(([k,t,why],j)=>{
    const back=['#c3d2c7','#d7d3bf','#c9c6d3','#b5cbcb'][j%4], ground=['#8b9d91','#b2a997','#aaa5b4','#91a9a6'][j%4];
    const y=298+(j%3)*8;
    const art=bg(back)+light+rect(0,y,720,440-y,ground)+ellipse(391,343,128,19,'#56666066')+group(350,222,1.5,solids[k]);
    add('Form','Texture',t,why,'A lit three-dimensional '+k+' study on a studio surface with a cast shadow.',art);
  });

  const surfaces=[
    ['Timber Sample','Long streaks bend around a knot. Those irregular marks suggest the grain of wood.', '#c59665',()=>repeat(38,i=>{const y=i*12;return line('M-9 '+y+'Q118 '+(y-18*Math.sin(i*.42))+' 220 '+y+'T350 '+(y-18*Math.sin(i*.4))+'Q407 '+(y-62*Math.exp(-Math.abs(i-19)/5))+' 468 '+(y-12)+'T735 '+(y+4),i%3===0?'#714e3e':'#956d4e',i%6===0?3.4:1.7)})+repeat(5,i=>'<ellipse cx="430" cy="232" rx="'+(8+i*7)+'" ry="'+(4+i*3.7)+'" fill="none" stroke="#79543e" stroke-width="2"/>')],
    ['Cable Knit','Interlocking, rounded V marks resemble knitted stitches. Their overlapping edges suggest a thick yarn surface.', '#614e65',()=>repeat(120,i=>{const x=(i%15)*50,y=Math.floor(i/15)*61;return line('M'+(x-14)+' '+(y-12)+'q4 26 25 43q20-16 21-44','#41364b',12)+line('M'+(x-14)+' '+(y-15)+'q4 26 25 43q20-16 21-44','#c4a3b0',8)})],
    ['Slate Flakes','Jagged chips overlap at uneven angles. Their highlighted edges suggest a brittle, layered surface.', '#727e80',()=>repeat(102,i=>{const x=(i%12)*65+17*Math.sin(i*7),y=Math.floor(i/12)*55+7*Math.sin(i*9);return group(x,y,1,path('M-12-15L25-25L55-7L48 12L12 27L-8 11Z',['#657378','#78878a','#919c9c'][i%3])+line('M-12-15L25-25L55-7','#b2b9b5',2))})],
    ['Fish Leather','Overlapping arcs and highlights resemble scales. Your eye reads a ridged surface from those repeated edges.', '#368985',()=>repeat(112,i=>{const row=Math.floor(i/16),x=(i%16)*51+(row%2)*26-29,y=row*59;return group(x,y,1,path('M-27 0Q0 64 27 0Z',['#50a69c','#40978f','#33847f'][i%3],'#286962',2)+line('M-16 9Q-5 27 4 26','#b5d6b6',2))})],
    ['Cork Sheet','Tiny irregular flecks and pinholes cover the sheet. They suggest a porous, grainy material.', '#c49c77',()=>repeat(1800,i=>{const x=720*noise(i,3),y=440*noise(i,7),w=1+noise(i,9)*5;return path('M'+x+' '+y+'l'+w+' -1 2 3 -4 1Z',['#a77c61','#e6c7a1','#855e4c'][i%3])})],
    ['Basket Strip','Narrow strips cross over and under one another. Highlight and shadow at each crossing suggest the raised surface of wicker.', '#876747',()=>repeat(120,i=>{const x=(i%15)*48,y=Math.floor(i/15)*56;return rect(x+2,y+2,43,51,'#aa865d')+((i+Math.floor(i/15))%2?rect(x+2,y+5,45,42,'#ddbb86')+line('M'+x+' '+(y+17)+'h46','#b99367',2):rect(x+6,y,34,55,'#caa371')+line('M'+(x+15)+' '+y+'v54','#ebcc97',2))})],
    ['Pumice Study','Clusters of dark pits with bright lower rims resemble small holes. They make the rock surface look porous.', '#b6ac99',()=>repeat(360,i=>{const x=noise(i,9)*720,y=noise(i,7)*440,r=1+noise(i,6)*5;return ellipse(x,y+1.7,r*1.4,r,'#dacdb2')+ellipse(x,y,r*1.4,r,'#736e67')})],
    ['Brushed Metal','Fine horizontal scratches catch the light across the panel. The marks suggest a brushed metal finish.', '#9da9ac',()=>repeat(640,i=>{const x=noise(i,3)*720,y=noise(i,5)*440;return line('M'+x+' '+y+'h'+(8+noise(i,12)*120),i%2?'#c6ced0':'#829194',.7+noise(i,8))})],
    ['Pine Bark Rubbing','Deep branching cracks split the surface into uneven strips. Their dark edges suggest rough bark.', '#987358',()=>repeat(52,i=>{const x=(i%13)*61+(Math.floor(i/13)%2)*20,y=Math.floor(i/13)*116;return group(x,y,1,path('M0-10L16 13L9 57L24 93L2 133L-13 98L-6 48L-18 22Z',['#5d5048','#705c4c','#785c48'][i%3])+line('M13 17L6 56L19 89','#c09a73',3))})],
    ['Suede Nap','A dense field of short, soft-looking strokes leans across the material. It suggests fine raised fibers.', '#b57766',()=>repeat(2100,i=>{const x=noise(i,2)*720,y=noise(i,9)*440;return line('M'+x+' '+y+'l'+(2+noise(i,4)*4)+' -5',i%2?'#d7a28c':'#9b6358',1.2)})],
    ['Mosaic Bed','Irregular gaps separate the small tesserae. Chipped corners and uneven edges suggest a tiled surface.', '#665952',()=>repeat(180,i=>{const x=(i%18)*41,y=Math.floor(i/18)*46;return group(x,y,1,path('M3 4L32 2L39 8L37 39L32 44L4 41Z',['#c8aa91','#b0957e','#d8bfa4','#c1aa98'][Math.floor(noise(i,2)*4)]) )})],
    ['Potter’s Tool Marks','Broken rings score the clay in shallow grooves. The alternating light and dark edges suggest marks left by a tool.', '#bf8868',()=>repeat(42,i=>{const r=8+i*8;return '<g fill="none" stroke-width="2"><circle cx="357" cy="220" r="'+r+'" stroke="#88614e" stroke-dasharray="110 7 43 4"/><circle cx="357" cy="221" r="'+(r+2)+'" stroke="#dba787" stroke-dasharray="96 7 48 4"/></g>'})],
    ['Traveling Sand','Tiny grains collect along curved ripple marks. The mix of dots and ridges suggests a sandy surface.', '#dbc598',()=>repeat(19,i=>line('M-20 '+i*26+'Q160 '+(i*26-37)+' 320 '+i*26+'T745 '+(i*26-12),'#bba77e',3))+repeat(850,i=>circle(noise(i,8)*720,noise(i,9)*440,.8+noise(i,6),'#a28a65'))],
    ['Frosted Pane','Clusters of branching crystal marks spread across the pane. Their fine spiky edges suggest an icy surface.', '#73969d',()=>repeat(47,i=>{const flake=repeat(6,k=>rotate(k*60,0,0,line('M0 0V-36M0-18L-10-29M0-18L10-29M0-28L-6-34M0-28L6-34','#dce7da',1.7)));return group(noise(i,2)*720,noise(i,5)*440,.55+noise(i,7),flake)})]
  ];
  function noise(i,seed){const x=Math.sin((i+1)*12.9898+seed*78.233)*43758.5453;return x-Math.floor(x);}
  surfaces.forEach(([t,why,back,draw],j)=>add('Texture',j%2?'Form':'Space',t,why,why,bg(paper)+ '<svg x="32" y="28" width="656" height="384" viewBox="0 0 720 440" preserveAspectRatio="none">'+bg(back)+draw()+'</svg>'));
  // Repeated size, converging edges, and overlap give independent cues to depth.
  const depthPrints=[
    ['Pine Distance','The large, low pines seem closest. Smaller trees rise toward the horizon, making the forest recede into depth.',bg('#dfdebf')+path('M0 206Q241 102 502 195T720 149V440H0Z','#9cb5a0')+path('M0 256Q194 182 430 233T720 202V440H0Z','#6c9584')+[[600,219,.24],[513,229,.34],[400,257,.6],[275,287,.9],[102,353,1.7]].map(([x,y,s],j)=>group(x,y,s,rect(-5,-7,10,40,ink)+path('M0-97L41 0H-40Z M0-69L53 17H-51Z',j<2?'#59837c':ink))).join('')],
    ['Lanterns Down the Lane','The closest lantern is large and low. Successively smaller lanterns lead toward a point farther along the lane.',bg('#c4d4c9')+path('M0 440L546 160H587L720 440Z','#d7bc90')+[[100,352,1.5],[277,288,1.05],[391,235,.67],[470,203,.4],[519,183,.23]].map(([x,y,s])=>group(x,y,s,rect(-4,-111,8,126,ink)+path('M-17-151H17L13-114H-13Z',gold,ink,3)+path('M-22-151L0-167L22-151Z',ink))).join('')],
    ['Buoy Channel','The near buoy looms in front while the distant buoys shrink toward the horizon. Repeated size changes make the channel feel deep.',bg('#e3dfcb')+rect(0,168,720,272,'#80b4a9')+[[111,345,1.75],[287,269,1.05],[402,224,.68],[481,197,.42],[534,181,.24]].map(([x,y,s])=>group(x,y,s,ellipse(4,9,36,5,'#558e87')+path('M-16 4L-6-40H6L16 4Z',coral)+rect(-8,-24,16,7,paper))).join('')],
    ['Orchard Road','The sides of the road converge toward a distant point. Trees farther up the road grow smaller, giving the flat print depth.',bg('#e1dbbb')+rect(0,170,720,270,'#9cb996')+path('M26 440L415 164L438 164L704 440Z','#cbaf87')+[[79,331,1.28],[219,268,.83],[313,217,.48],[363,189,.29],[392,177,.17]].map(([x,y,s])=>group(x,y,s,rect(-6,-55,12,62,ink)+circle(0,-70,44,jade))).join('')],
    ['Hallway Light','The floor and ceiling edges converge toward the far doorway. The receding frame openings make the hall appear deep.',bg('#b7c6c1')+path('M0 0H720L432 160H292Z','#e4dfc6')+path('M0 440H720L432 275H292Z','#ae9681')+repeat(5,i=>{const s=Math.pow(.66,i);return group(360,220,s,line('M-344 175V-184H344V175','#54736f',7))})+rect(316,172,88,106,ink)],
    ['Gallery Floor','Rows of grout lines get closer together near the far wall. The other tile edges converge toward one point, describing receding floor space.',bg('#d7d3bd')+rect(0,145,720,295,'#bdad98')+repeat(11,i=>line('M360 104L'+(-650+i*200)+' 440','#736e63',2))+[162,183,210,249,303,374].map(y=>line('M0 '+y+'h720','#736e63',2)).join('')+rect(52,40,93,68,'#8caa9e')+rect(570,43,99,65,'#ac8f75')],
    ['Rail to the Dunes','The rails appear to meet at the horizon. The ties grow closer together as they recede, giving the track a sense of depth.',bg('#d4d4b9')+path('M0 161Q138 113 280 159T720 153V440H0Z','#b0bfa0')+path('M62 440L425 149H441L625 440Z','#bcaa8c')+[170,185,208,238,280,338,418].map(y=>{const s=(y-149)/291;return line('M'+(428-s*352)+' '+y+'L'+(437+s*183)+' '+y,ink,Math.max(1,s*10))}).join('')+line('M102 440L428 149M593 440L437 149',ink,4)],
    ['Canal Walk','The two canal walls narrow toward the distant bend. Their converging edges carry your eye back into space.',bg('#dcdcc4')+rect(0,147,720,293,'#a7b596')+path('M-127 440L464 145H491L695 440Z','#559c9b')+path('M0 393L462 143H474L0 438Z','#d1b18b')+path('M489 143L507 143L720 399V440Z','#d1b18b')+circle(199,95,35,'#e2ac65')],
    ['Stack of Envelopes','The peach envelope covers part of the blue one, which covers part of the green one. Overlap establishes which is in front.',bg(paper)+[[231,171,jade],[339,218,blue],[437,268,coral]].map(([x,y,c],i)=>group(x,y,1,rotate(i*8-11,0,0,rect(-124,-72,248,144,c,4)+line('M-117-62L0 20L117-63',paper,3)))).join('')],
    ['Behind the Curtain','The foreground curtain hides part of the window and its view. Overlap separates the near fabric from the distant landscape.',bg('#dacab4')+rect(137,47,432,318,ink)+rect(148,58,410,296,'#b6d3cf')+path('M148 240Q225 150 341 235T558 202V354H148Z','#699485')+rect(344,58,8,295,ink)+path('M0 0H283Q295 91 224 169Q157 272 197 440H0Z',coral)+line('M100 0Q126 162 71 314', '#bd5647',4)],
    ['Potting Bench','The front pot hides part of the middle one, which partly hides the rear pot. Their overlapping edges show front-to-back order.',bg('#c1d2c4')+rect(0,309,720,131,'#b89777')+[[240,215,1.02,jade],[346,245,1.13,blue],[458,258,1.38,coral]].map(([x,y,s,c])=>group(x,y,s,path('M-81-37H81L58 73H-57Z',c)+rect(-86,-45,172,21,c,4)+line('M-78-22H78',ink,2))).join('')],
    ['Bridge Viewfinder','The dark arch frames a small distant boat. The opening separates the near bridge from the water and horizon beyond it.',bg('#dce0cf')+rect(0,197,720,243,'#7da69e')+group(414,259,.3,icons.sailboat)+path('M0 0H720V440H613V294C613 57 108 57 108 294V440H0Z',ink)],
    ['Room for the Swallow','The small bird occupies one corner and leaves a large open field ahead of it. The surrounding empty area is the main feature.',bg('#d1dccc')+group(171,247,.83,path('M-81-42Q-18-24 8 0Q20-46 63-68Q36-20 37-1L75-5L45 11Q18 31-23 6L-67 18L-48-3Z',ink))],
    ['Bottles Apart','Wide gaps separate the bottles across the shelf. The open intervals are negative space around the solid silhouettes.',bg(paper)+rect(0,344,720,10,ink)+[[124,1.16],[387,.88],[619,1.04]].map(([x,s],i)=>group(x,343,s,path('M-24 0V-75Q-24-89-8-108V-138H8V-108Q24-89 24-75V0Z',[jade,coral,blue][i]))).join('')]
  ];
  depthPrints.forEach(([t,why,art],j)=>add('Space',j%3===0?'Texture':'Color',t,why,why,art));
  const descriptions = {
    'Parasol Pair':'Two umbrellas made of alternating blue and orange panels hang side by side.',
    'Plum and Lemon':'A violet oval fruit fills the yellow panel on the left. A yellow lemon fills the violet panel on the right.',
    'Garden Pepper Press':'Three brick-red peppers have curved green stems. Each one sits on its own green panel.',
    'Kite Dye Lot':'Three diamond kites carry different pairs of orange, violet, and green panels. Each has a thin trailing string.',
    'Dusk Palette':'Five broad bands span the picture from violet at the top to gold at the bottom, with a small pale sun.',
    'Window at Midnight':'Rows of dark and middle-gray windows cross a black wall. One window glows nearly white.',
    'Moon Exposure':'A pale circular moon sits behind a medium-gray cloud band above a charcoal ridge.',
    'The Lit Stairwell':'A series of nested gray rectangles changes from near white at the outside to charcoal at the center.',
    'Midnight Blossoms':'Three silver and pale-gray flowers with dark centers stand against a charcoal ground.',
    'Charcoal Shutters':'Slightly slanted horizontal slats alternate between pale silver, mid-gray, and charcoal.',
    'Spotlight Paper':'Nested gray ellipses surround a bright center on a charcoal ground.',
    'Timber Sample':'Brown wavy streaks flow across tan wood and curve around an oval knot.',
    'Cable Knit':'Rows of rounded mauve V-shaped stitches interlock, each edged by a darker shadow.',
    'Slate Flakes':'Blue-gray angular chips overlap. Thin light edges run alongside the deeper gray cracks.',
    'Fish Leather':'Rows of teal scallops overlap in offset rows, with a light stroke just inside each raised edge.',
    'Cork Sheet':'Small brown, caramel, and cream flecks cover a tan rectangular sample.',
    'Basket Strip':'Golden narrow strips weave over and under one another in a square grid.',
    'Pumice Study':'Dark oval pits of different sizes cluster on a gray-tan slab. A pale crescent edges each pit.',
    'Brushed Metal':'Fine silver-gray scratches of many lengths run horizontally across a blue-gray panel.',
    'Pine Bark Rubbing':'Irregular brown strips run vertically with pointed cracks and light marks along one edge.',
    'Suede Nap':'Thousands of short reddish-tan and pale strokes lean in the same direction on a russet sample.',
    'Mosaic Bed':'Small muted stone tiles with irregular cut corners sit in a grid separated by dark grout.',
    'Potter’s Tool Marks':'Broken brown and tan rings circle a terracotta surface. Each groove has a lighter edge.',
    'Traveling Sand':'Fine brown speckles dot pale sand crossed by low, curved ripple bands.',
    'Frosted Pane':'Pale branching six-armed crystals of different sizes cover a blue-gray pane.',
    'Pine Distance':'A large dark pine sits low on the left. Smaller and smaller pines extend toward distant hills on the right.',
    'Lanterns Down the Lane':'A tall lantern post stands low on the page. Four smaller posts recede beside a narrowing ochre lane.',
    'Buoy Channel':'Five orange buoys dot the green water. Each one is smaller and closer to the horizon than the one before.',
    'Orchard Road':'A pale road narrows into the distance. Rounded green trees line its left edge and shrink toward the far end.',
    'Hallway Light':'A tiled corridor narrows toward a small dark doorway. Smaller frame openings surround the middle of the view.',
    'Gallery Floor':'Dark lines fan out across an ochre tiled floor. Rows of tiles near the far wall appear shorter.',
    'Rail to the Dunes':'Two dark rails narrow toward a far dune. The distance between neighboring ties shrinks toward the horizon.',
    'Canal Walk':'A green-blue canal fills much of the foreground and narrows toward a distant bank. Pale towpaths line its sides.',
    'Stack of Envelopes':'A coral envelope covers the lower right of a blue envelope. A green envelope peeks out behind both.',
    'Behind the Curtain':'A coral curtain covers the left side of a framed window. Low green hills are visible through its open side.',
    'Potting Bench':'A coral flowerpot crosses the edge of a blue pot, with a third green pot partly visible at the back.',
    'Bridge Viewfinder':'A dark arch spans the foreground and frames a stretch of water with a single tiny sailboat.',
    'Room for the Swallow':'A small dark bird points right from the lower left of a wide pale green field.',
    'Bottles Apart':'Three narrow bottle silhouettes stand far apart on a horizontal shelf.'
  };
  for (const card of cards) {
    if (descriptions[card.title]) card.alt=descriptions[card.title];
  }
  // Seven familiar prints open this collection, with new examples balanced across all seven terms.
  const omit=new Set(['Echo Fan','Cloud Badge','Citrus Wheel','Spotlight Paper','Wheel Casting','Frosted Pane','Bottles Apart']);
  return window.elements.concat(cards.filter(card=>!omit.has(card.title)));
})();
