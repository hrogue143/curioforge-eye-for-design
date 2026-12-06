// Local photos, collection credits, and the designs that use them.
(() => {
  'use strict';
  const photographs = {
    "boardwalk": {
      "file": "photos/boardwalk.jpg",
      "credit": "Photo: National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/6697d8d3-80a5-4c87-8624-697c3c21ce72"
    },
    "reflection": {
      "file": "photos/reflection.jpg",
      "credit": "Photo: Tim Rains, National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/2d26d223-1dd8-b71c-07c9-23f9b774bbb9"
    },
    "ripples": {
      "file": "photos/ripples.jpg",
      "credit": "Photo: National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/fea4a9f4-155d-451f-677f-79d82b5e112e"
    },
    "night-arch": {
      "file": "photos/night-arch.jpg",
      "credit": "Photo: U.S. National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/442ba6e6-a681-438c-a821-d0d4532a8c06"
    },
    "trail": {
      "file": "photos/trail.jpg",
      "credit": "Photo: National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/115961ed-62c8-440f-84c7-42ee1537c027"
    },
    "cranes": {
      "file": "photos/cranes.jpg",
      "credit": "Photo: U.S. National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/96db3297a1f14d1289cf23bfbb35a219"
    },
    "lighthouse": {
      "file": "photos/lighthouse.jpg",
      "credit": "Photo: M. Woodbridge Williams / National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/a8f194299906415c9fadc88a90df4356"
    },
    "maples": {
      "file": "photos/maples.jpg",
      "credit": "Photo: National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/3c7eb807-9c89-46d8-8970-ea795f2f91a9"
    },
    "coffee": {
      "file": "photos/coffee.jpg",
      "credit": "Photo: Rachel Michetti, courtesy of Pikolo Espresso Bar",
      "source": "https://scikit-image.org/docs/0.25.x/api/skimage.data.html#skimage.data.coffee"
    },
    "cameraperson": {
      "file": "photos/cameraperson.jpg",
      "credit": "Photo: Lav Varshney",
      "source": "https://scikit-image.org/docs/0.25.x/api/skimage.data.html#skimage.data.camera"
    },
    "typewriter": {
      "file": "photos/typewriter.jpg",
      "credit": "Photo: National Museum of African American History and Culture / Smithsonian Institution",
      "source": "https://nmaahc.si.edu/object/nmaahc_2012.123.1ab"
    },
    "spiral-model": {
      "file": "photos/spiral-model.jpg",
      "credit": "Photo: Cooper Hewitt, Smithsonian Design Museum / Smithsonian Institution",
      "source": "https://collection.cooperhewitt.org/view/objects/asitem/id/227508"
    },
    "basket": {
      "file": "photos/basket.jpg",
      "credit": "Photo: Anacostia Community Museum / Smithsonian Institution",
      "source": "https://n2t.net/ark:/65665/dl8f5cfe0ba-9064-418f-b42f-08dc2260b727"
    },
    "orchid": {
      "file": "photos/orchid.jpg",
      "credit": "Photo: U.S. National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/fd193493-155d-451f-6719-76ccfe2237ab"
    },
    "press": {
      "file": "photos/press.jpg",
      "credit": "Photo: National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/3de3dcae-155d-451f-6790-9f06d701dd35"
    },
    "fort": {
      "file": "photos/fort.jpg",
      "credit": "Photo: U.S. National Park Service",
      "source": "https://npgallery.nps.gov/AssetDetail/0aa401b6-1a06-4a76-b8cc-72be62f40c79"
    }
  };

  const image = (photo, x, y, w, h, fit = 'slice') =>
    `<image href="${photo.file}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid ${fit}"/>`;
  const box = (x, y, width, height, color) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"/>`;
  const label = (x, y, words, size, options = {}) => {
    const {fill = '#22231c', family = 'Arial, sans-serif', weight = 500, tracking = 0} = options;
    return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${tracking}" fill="${fill}">${words}</text>`;
  };
  const paper = '#f6f1e7', ink = '#22231c', serif = 'Georgia, serif';

  function install(deck, index, photoId, title, format, why, otherWhy, alt, compose) {
    const photo = photographs[photoId];
    const original = window[deck][index];
    const svg = compose ? compose(photo) : box(0, 0, 720, 440, '#222326') + image(photo, 0, 0, 720, 440, 'meet');
    window[deck][index] = {...original, title, format, why, otherWhy, alt, svg, credit: photo.credit, source: photo.source};
  }
  function photograph(deck, index, id, title, why, otherWhy, alt) {
    install(deck, index, id, title, 'Photograph', why, otherWhy, alt);
  }

  photograph('elements', 9, 'press', 'Timber and Iron',
    'Trace the long upright posts, crossbars, and diagonal braces. Their edges form a network of lines that carries your eye through the workshop.',
    'The timber has a surface texture, but you can follow the structure even where the grain is too small to see.',
    'Large wooden presses and beams fill a brick workshop. Vertical posts intersect long rails and diagonal supports.');
  photograph('elements', 24, 'coffee', 'Cup, Rim, Saucer',
    'Look at the warm oval of espresso, the pale rim around it, and the wider saucer. Their nested outlines simplify the objects into readable shapes.',
    'The tabletop gives the objects a setting, but the nested contours are the strongest clue.',
    'The cream-colored inside of a coffee cup is seen above the red-brown oval of a saucer, with a metal spoon on a wooden counter.');
  photograph('elements', 39, 'maples', 'The Turning Hillside',
    'The hillside is divided into patches of rust, gold, and green. Your eye distinguishes one band of trees from the next by its hue.',
    'The hillside recedes, but its changing hues draw attention even between trees at similar distances.',
    'Autumn woodland shows a band of scarlet, rusty orange, and golden yellow leaves beside dark green foliage.');
  photograph('elements', 84, 'ripples', 'Wind Marks',
    'Low light catches the tops of tiny ridges. The alternating bright and shadowed grooves let you imagine how the sand would feel.',
    'There is depth toward the horizon, but the small ridges describe the surface immediately in front of you.',
    'Wind-rippled white sand fills the foreground, each ridge casting a small shadow. Low mountains and clouds sit beyond it.');

  photograph('principles', 9, 'reflection', 'Still Water',
    'The shoreline acts like a hinge. The mountain, tree line, and their reflection hold similar visual weight above and below it.',
    'Almost every contour is visible. You do not have to mentally fill a missing section to read the scene.',
    'A snow-covered mountain and orange tree line reflect in still water beneath a level shoreline.');
  photograph('principles', 29, 'orchid', 'One Bloom',
    'One pink orchid stands out against a field of green. The isolated color gives your eye a clear first stop.',
    'Petal and grass surfaces differ, but the bloom would still stand out if their surface detail were softened.',
    'A single pink-magenta orchid blooms among upright green grass blades.');
  photograph('principles', 39, 'spiral-model', 'Around the Newel',
    'Start at one wooden step and follow the next. The rising arc turns your gaze around the center post.',
    'The stair edges are visible. The effect comes from following their direction rather than filling a missing outline.',
    'Curving wooden treads sweep upward around the central post of a spiral staircase model.');
  photograph('principles', 54, 'trail', 'At the Canyon Rim',
    'Use the hiker as a familiar measure. The comparison between the person and the broad sloping canyon walls makes the landscape feel immense.',
    'The open canyon and the hiker are arranged unequally on either side of the image.',
    'A hiker stands on a sandstone rim above a broad sunlit canyon under a blue sky.');

  photograph('gestalt', 24, 'cranes', 'A Gathering of Cranes',
    'The gray plumage, long necks, and similar silhouettes make the birds read as a flock, even where open ground separates them.',
    'There are no frames or borders that divide the photograph into groups.',
    'Several gray cranes with long necks and reddish crowns stand separately in a straw-colored field.');
  photograph('gestalt', 54, 'boardwalk', 'Into the Trees',
    'Both edges of the boardwalk curve in the same direction. Your eye follows the route as it narrows and disappears into the trees.',
    'The picture invites you to follow a path, rather than sort items into separate enclosed areas.',
    'A pale wooden walkway winds between green trees, narrowing as it curves into the forest.');
  photograph('gestalt', 67, 'fort', 'Inside the Walls',
    'The angled wall encloses the green interior. Features inside it read as one courtyard because they share a bounded area.',
    'Individual trees and paths can belong to the courtyard without a line joining each one to the others.',
    'An aerial view of a brick fort on an island. Its angled perimeter encloses a green courtyard surrounded by blue water.');
  photograph('gestalt', 84, 'night-arch', 'A Window of Stars',
    'The dark rock reads as the foreground silhouette. Inside the opening, the bright star field takes on its own distinct shape.',
    'No connecting strokes link separate objects. The clue is the shared boundary between rock and sky.',
    'A nearly black stone arch frames a bright patch of star-filled sky and the glow near the horizon.');

  photograph('mixed', 19, 'cameraperson', 'In Monochrome',
    'Without hue, the dark coat and tripod, middle-gray landscape, and pale sky remain easy to distinguish by lightness.',
    'The figure and camera are visible through their tonal shapes. No missing contour has to be completed.',
    'Black-and-white photograph of a dark-clad person beside a camera and tripod against lighter ground and sky.');
  photograph('mixed', 24, 'basket', 'The Woven Loop',
    'The handle curves around open air, the body bulges toward the light, and a shadow falls below it. Those clues give the basket volume.',
    'The outline is continuous enough to read directly. Mentally completing a broken outline is not the main task.',
    'A tan woven basket with a curved handle stands against a plain background, casting a shadow.');
  photograph('mixed', 41, 'lighthouse', 'After the Last Light',
    'A solitary dark tower breaks the open sky. Its distinct silhouette gives the composition one focal point.',
    'The tower draws attention through isolation against the sky. You do not need another tower for a size comparison.',
    'A lone dark lighthouse rises above sand dunes against a soft violet evening sky.');
  photograph('mixed', 74, 'typewriter', 'Rows of Keys',
    'Although the letters differ, the repeated round keytops have matching size, color, and outline. You see them as one family of controls.',
    'The key faces read as a group without a visible line connecting one face to the next.',
    'A black typewriter has staggered rows of round dark keytops on a gray background.');

  install('elements', 54, 'cameraperson', 'Contact Sheet No. 8', 'Photography journal cover',
    'The cover moves from a nearly black figure through a gray landscape to a pale sky. The five gray printer’s patches repeat that range explicitly.',
    'At this scale you can read the tonal sequence without seeing the grain of the print.',
    'A monochrome photo-journal cover pairs the dark figure of a photographer with five gray swatches running from black to white.',
    p => box(0,0,720,440,paper) + label(24,35,'CONTACT SHEET',32,{weight:900,tracking:2}) + label(556,31,'ISSUE 08   /   FIELD',14) +
      box(24,44,672,3,ink) + image(p,24,59,430,338) + label(474,116,'Available',36,{family:serif}) + label(474,155,'light',42,{family:serif}) +
      label(474,209,'A field notebook on',18) + label(474,235,'working in daylight.',18) +
      ['#171717','#494949','#7b7b7b','#b0b0b0','#e3e3e3'].map((c,i)=>box(474+i*41,308,39,52,c)).join('') +
      label(474,385,'PRINT PROOF   /   01–05',13,{tracking:1}) + box(24,411,672,2,ink));
  install('elements', 94, 'boardwalk', 'The Long Walk', 'Travel article',
    'Follow the boardwalk from its broad near edge toward the narrow bend. Converging edges, overlap, and shrinking details suggest distance on a flat page.',
    'Greens and browns recur throughout. The sense of distance survives even in grayscale.',
    'A travel article pairs a narrow column of text with a large woodland photograph; a broad boardwalk in the foreground tapers toward a distant bend.',
    p => box(0,0,720,440,'#f6f4e9') + label(25,32,'FIELD NOTES',15,{weight:800,tracking:2}) + box(25,48,670,2,ink) +
      label(25,115,'The long',44,{family:serif}) + label(25,168,'walk',58,{family:serif}) +
      label(27,231,'The wooden path slips',17) + label(27,254,'between the trunks.',17) +
      label(27,292,'Around the bend, the',17) + label(27,315,'forest closes in again.',17) +
      label(26,404,'WALKING JOURNAL  /  24',12,{weight:700,tracking:1}) + image(p,253,65,442,342));

  install('principles', 24, 'night-arch', 'Night Shift', 'Night-sky event poster',
    'Large cream letters stand on near-black paper; inside the photograph the bright sky meets the nearly black rock. Both pairs create a strong light–dark difference.',
    'The stars add detail, but the light and dark masses stay distinct when you view the poster from a distance.',
    'A near-black poster places pale oversized NIGHT SHIFT lettering beside a photograph of a silhouetted rock arch filled with stars.',
    p => box(0,0,720,440,'#111517') + image(p,315,0,405,440) + label(24,45,'AFTER HOURS  /  FIELD SERIES',14,{fill:'#f6ebcf',tracking:1}) +
      label(19,168,'NIGHT',80,{fill:'#f6ebcf',weight:900}) + label(19,241,'SHIFT',80,{fill:'#f6ebcf',weight:900}) +
      box(24,273,256,3,'#f6ebcf') + label(24,320,'An evening under the stars',18,{fill:'#f6ebcf'}) + label(24,399,'SATURDAY    /    9 PM',16,{fill:'#f6ebcf',weight:700,tracking:1}));
  install('principles', 99, 'maples', 'The Weekend Edition', 'Newspaper front page',
    'The headline dominates, the deck adds context, and the smaller story text and photo caption come last. The changes of size and weight establish a reading order.',
    'Repeated lines of type create a slight beat, but they do not explain why the headline is read first.',
    'A weekend newspaper pairs a large two-line headline, a smaller deck, an autumn woodland photo, and a compact caption.',
    p => box(0,0,720,440,paper) + label(24,36,'The Weekend Edition',28,{family:serif,weight:700}) + label(589,33,'SATURDAY',13,{weight:700}) +
      box(24,48,672,4,ink) + label(21,126,'When the',69,{family:serif,weight:700}) + label(21,198,'hills turn',69,{family:serif,weight:700}) +
      label(25,245,'A season seen one slope at a time.',18,{weight:700}) + box(25,269,325,1,ink) +
      label(25,302,'Walk the valley early. At first,',17,{family:serif}) + label(25,326,'only a few crowns catch fire.',17,{family:serif}) +
      label(25,350,'Then the whole hillside changes.',17,{family:serif}) + image(p,379,78,317,270) +
      label(379,372,'Autumn colors along the wooded ridge.',14,{family:serif}) + box(24,401,672,1,ink) + label(24,423,'WEEKEND   /   OUTDOORS',12,{tracking:2}));

  install('gestalt', 9, 'cranes', 'Flock Watch Bulletin', 'Field bulletin',
    'Each bold time sits close to its own activity and stop name. The wider gaps between columns separate the three events without borders.',
    'All the printed information is visible. You can recognize each time and activity pair without filling in missing parts.',
    'A crane photograph spans the top of a cream bulletin. Below it, three unboxed clusters each pair a time, an event, and its meeting place.',
    p => box(0,0,720,440,'#f7f0dd') + label(26,42,'FLOCK WATCH',36,{weight:900,tracking:1}) + label(557,37,'FIELD BULLETIN',14,{weight:700}) +
      image(p,25,61,670,202) + [['06:15','Dawn count','South meadow'],['09:30','Field sketch','Observation blind'],['12:00','Listening walk','River path']].map(([t,a,d],i)=>{
        const x=28+i*233;return label(x,320,t,35,{weight:800})+label(x,349,a,21,{weight:700})+label(x,373,d,16);
      }).join('') + box(26,402,670,2,ink));
  install('gestalt', 94, 'typewriter', 'At the Writing Desk', 'Museum guide',
    'Trace each red leader from a caption into the photograph. The visible connection tells you which control the caption describes, even across a wide gap.',
    'The parts and captions are complete. Nothing depends on recognizing a partly missing shape.',
    'A museum guide shows a black typewriter beside two printed captions. Red leaders extend from the captions into the machine.',
    p => box(0,0,720,440,'#edece6') + label(25,36,'OBJECT FILE  /  17',14,{weight:700,tracking:2}) + label(23,90,'At the writing desk',44,{family:serif}) +
      image(p,24,108,412,276,'meet') + '<g stroke="#ac3027" stroke-width="3" fill="none"><path d="M237 177h108l59-34h61"/><path d="M209 295h126l69 14h61"/></g>'+
      '<g fill="#ac3027"><circle cx="237" cy="177" r="5"/><circle cx="209" cy="295" r="5"/></g>' +
      label(476,148,'Paper carriage',21,{weight:700}) + label(476,177,'Carries the sheet',16) + label(476,199,'across the machine.',16) +
      label(476,312,'Keyboard',21,{weight:700}) + label(476,341,'Press letter keys',16) + label(476,363,'to print on the page.',16) + box(24,410,672,2,ink));

  install('mixed', 56, 'trail', 'One Person, Long Horizon', 'Outdoor magazine feature',
    'A person of familiar size stands against a much larger canyon. The human figure gives the reader a reference for the scale of the landscape.',
    'The story does not rely on a repeating decorative unit. Compare the sizes of the person and the terrain.',
    'A landscape feature gives most of the page to a foreground hiker overlooking broad sandstone slopes, with a short article in the bottom margin.',
    p => box(0,0,720,440,paper) + image(p,0,0,720,272) + box(0,272,720,168,'#eee7d0') +
      label(22,309,'TRAIL JOURNAL    /    PLATE 07',13,{weight:700,tracking:2}) +
      label(21,361,'One person,',41,{family:serif,weight:700}) + label(21,406,'long horizon',41,{family:serif,weight:700}) +
      box(317,301,2,106,ink) + label(337,336,'On the rim, the trail seems narrow.',18,{family:serif}) +
      label(337,364,'Across the canyon, the sandstone',18,{family:serif}) + label(337,392,'stretches beyond one day’s walk.',18,{family:serif}));
  install('mixed', 83, 'boardwalk', 'Follow the Bend', 'Photo essay',
    'The boardwalk edges stop at the white gap and resume along the same course in the panel above. Your eye bridges the break and keeps following the bend.',
    'The wood has grain, but surface detail does not explain why the route reads continuously across the gutter.',
    'Two stacked photo panels show a boardwalk curving into the trees. A white horizontal gutter cuts through both edges of the path, which line up across the gap.',
    p => box(0,0,720,440,'#f9f7ee') + label(22,34,'WALKING ATLAS',15,{weight:800,tracking:2}) + label(587,32,'ESSAY   /   06',12,{weight:700}) +
      image(p,22,53,676,298) + box(22,261,676,8,'#faf9f2') + label(20,404,'Follow the bend',41,{family:serif}) +
      label(463,393,'Across the forest floor.',18,{family:serif}));
})();
