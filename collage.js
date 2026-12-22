// Positions are fixed for a given story, including when revisiting a permalink.
function layoutSpread(spread,item) {
  const index = placementSeeds[item.id];
  const offset = index ? 12 + Math.sin(index*3.71)*4.5 : 14;
  spread.classList.add(index%2 ? 'east':'west');
  const [lead,side] = issue[item.decade][item.id];
  if(heroArt.has(lead)) {
    spread.classList.add('feature-photo');
    if(torso.test(lead)) spread.classList.add('bust');
  }
  if (portrait(lead)) spread.classList.add('portrait');
  spread.style.setProperty('--inset',(portrait(side) ? Math.max(15,offset) : offset)+'%');
  spread.style.setProperty('--overlap',(-104 + Math.cos(index*4.2)*23)+'px');
  spread.style.setProperty('--phone-shift',(index%2 ? 1 : -1)*(2+Math.cos(index*5.7))+'vw');
}

// Keep faces inside the gap between the bases of neighbouring windows.
function portrait(path) {
  return /subjects\/N[348]|kids|robots|concert|pals|shades|portrait|face|silver-hair|blue-translucent|virtual-silhouette|eyes-and-planets|virtual-runner|fashion-trio|android|armored-robot|blue-suited-futurist|neon-profile|spiral-eye|glowing-antenna|standing-figure|winged-figure|\/(120|121|123|128|135|136|140|155|170|174|207|214|222|226|253|290|308|334|430|478|491|500|506|518|530|536|538|539|541|547|553|585|591|373|510|1301|2120|2319|2024|2030|2179|2380|2225|2226|2330|2360|N3|N4|N8|N90)\./.test(path);
}

// Portraits with a straight bottom edge tuck under the adjoining window.
const torso=/portrait|face|shades|silver-hair|blue-suited|neon-profile|antenna|\/(N[348]|478|1301|174|820|2354|373|585|1242|123|334|518|136|866|163|109|158|110|140|2319|226)\./;
const circle = new Set([51,128,134,156,160,164,267,313,436,444,460,573,630,846,937,1143,1211,1306]);
const edges = {
  23:'0 0 100 0 100 100 0 100 0 71 19 63 17 50',
  110:'39 0 62 0 62 19 90 23 90 100 19 100 19 31 39 21',
  109:'35 0 73 0 73 29 85 48 78 55 100 62 100 100 0 100 0 64 26 54 28 24',
  111:'0 0 100 0 100 82 62 70 40 53 0 61',
  121:'0 0 51 0 58 51 90 52 100 60 100 100 0 100',
  142:'30 0 100 0 100 100 28 100',
  155:'22 0 100 0 100 100 22 100',
  163:'0 12 100 12 100 100 0 100',
  373:'0 0 82 0 83 11 91 19 100 20 100 100 0 100',
  444:'50 9 77 17 92 42 100 50 86 55 72 69 60 93 45 93 26 72 6 62 8 44 28 16',
  541:'10 0 100 0 100 100 10 100',
  585:'32 0 65 0 65 33 76 41 61 48 62 68 75 78 100 78 100 100 23 100 27 60 43 48',
  1137:'0 0 100 0 100 80 37 74 0 63',
  45:'14 51 49 29 62 19 96 69 47 100',
  59:'20 11 32 1 98 0 100 100 22 100 23 48 18 46',
  94:'36 0 100 0 100 100 32 100',
  253:'3 1 95 0 94 68 55 65 1 69',
  350:'0 0 100 0 99 72 51 75 4 73',
  539:'2 0 83 0 84 41 61 47 70 100 5 98',
  572:'4 55 10 43 16 39 17 35 24 32 34 26 45 23 50 25 79 22 86 23 88 34 87 46 88 65 80 82 73 91 67 95 61 94 52 96 36 96 20 89 12 81 9 74 5 71',
  706:'0 0 38 0 39 5 54 16 56 31 100 43 96 67 83 72 75 100 0 100',
  803:'0 0 100 0 100 90 0 90',
  1302:'0 1 84 6 100 76 63 77 84 100 14 100 29 78 9 75',
  2115:'0 0 57 0 55 51 74 57 75 54 100 63 100 75 48 100 40 100 0 80',
  2119:'0 0 100 0 100 91 0 91',
  2128:'12 0 77 0 77 60 66 61 80 66 80 82 100 87 100 99 0 100 0 65 21 62 12 60',
  2330:'0 0 100 0 100 89 0 89',
  2345:'13 0 100 0 100 100 13 100',
  1303:'0 0 84 9 100 98 0 97 13 76'
};
const torn = [
 '1 8 21 3 28 7 68 0 72 4 99 1 96 45 100 51 98 92 57 99 53 95 22 100 0 91',
 '0 3 99 1 95 20 100 24 92 66 96 70 81 99 55 93 51 97 1 100',
 '1 24 11 22 14 17 80 0 99 7 93 96 65 100 60 97 55 98 3 94',
 '0 0 97 5 100 89 68 92 66 96 42 93 21 99 4 95 6 43 1 36'
];
function polygon(points) {
  return 'polygon('+points.match(/\d+ \d+/g).map(pair=>pair.replace(' ','% ')+'%').join(',')+')';
}

function composeSpread(item,spread) {
  const images = issue[item.decade][item.id];
  const index = placementSeeds[item.id];
  const layer = spread.querySelector('.collage');
  if(item.decade==='2100'){
    const horizon=new Image();
    horizon.alt='';
    horizon.src='print/'+images[0];
    horizon.className='horizon';
    layer.append(horizon);
    layScraps(layer,item.id);
    return;
  }
  const cover = index === 0;
  let seed = 375 + index*675;
  const jitter = amount => {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return amount*(seed/2147483648-1);
  };

  // Each position is [center x, center y, width, height, rotation], relative
  // to the current row. A separate composition runs between windows on phones.
  function put(node,desktop,phone,z) {
    for(const [key,box] of [['',desktop],['m',phone]]) {
      const [x,y,w,h,angle] = box;
      node.style.setProperty('--'+key+'x',x+'%');
      node.style.setProperty('--'+key+'y',y+'%');
      node.style.setProperty('--'+key+'w',w+'%');
      node.style.setProperty('--'+key+'h',h+'%');
      node.style.setProperty('--'+key+'a',angle+'deg');
    }
    node.style.zIndex = z;
    layer.append(node);
  }
  // Torn pages from the same magazines cover the paper between the pictures.
  layScraps(layer,item.id);

  const coverArt = [
    [69,31,32,118,-9],[89,-7,26,131,7],[6,9,38,127,-14],
    [84,-49,30,111,8],[55,52,16,51,7],[17,-5,32,118,-13],
    [14,-50,34,90,-9],[54,34,43,119,21],[96,53,20,81,12]
  ];
  const inward = x => index%2 ? 100-x : x;
  const positions = [
    [77+jitter(5),48,37+jitter(4),110],
    [6+jitter(3),53,22+jitter(4),104],
    [56+jitter(7),43,35,102],
    [90+jitter(8),21,31,88],
    [16+jitter(9),21,29,89],
    [49,62,20,71],
    [23,72,25,60]
  ];
  const narrow = [[26,13,57,51],[76,15,53,49],[42,13,68,55],[97,38,51,82],
    [6,49,48,88],[55,15,30,30],[88,15,31,36],[6,10,42,39],[65,14,24,27]];
  // Print the eye across the cut edge of the chrome mask on the GDNA page.
  if(item.id==='fx-gdna') {
    const head=document.createElement('div');
    head.className='mind';
    for(const src of images.slice(0,2)) {
      const part=new Image();
      part.src='print/'+src;
      part.alt='';
      head.append(part);
    }
    put(head,[74,53,36,90,3],[35,19,58,40,-3],11);
  }
  images.forEach((path,i) => {
    if(item.id==='fx-gdna' && i<2) return;
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    const masked = /^(subjects|clippings|silhouettes)\//.test(path) || (path.startsWith('special/') && /^(palm|shades|station|keys|robots|robot|orbit86|portal)\./.test(path.slice(8)));
    const number = parseInt(path.split('/')[1],10);
    img.className = masked ? 'cutout' : 'fragment';
    let z = masked ? (i<2?8:7) : (i<2?4:2);
    let box;
    if (cover) {
      box = coverArt[i];
      if(i===1 || i===3 || i===5 || i===6) img.classList.add('cover-top','cover-'+i);
      else if(i===0 || i===4) img.classList.add('cover-'+i);
      z = [8,7,3,4,10,6,3,2,9][i];
    } else {
      const [x,y,w,h] = positions[i];
      box=[inward(x),y+jitter(8),w,h,jitter(i<2?11:24)];
      if(i===1 && masked) box[0]=inward(9);
      if(i>1 && masked) box=[inward(i%2?94:53),52+jitter(13),20,73,jitter(15)];
      if(i<2 && portrait(path)) {
        img.classList.add('portrait-art');
        box=i===0 ? [inward(74+jitter(4)),50,30,77,jitter(6)] :
          [inward(8.5),50,16,75,jitter(6)];
        z=11;
      }
      if(i===0 && !masked && !portrait(path)) box=[inward(75),51,40,98,box[4]];
      if(i===1 && !masked && !portrait(path)) box=[inward(9),51,25,95,box[4]];
      if(number===290) box=[inward(79),52,19,57,-5];
      if(number===803) box=[inward(47),61,13,49,7];
      if(number===1301) box=[inward(76),49,30,69,4];
      if(path==='clippings/circular-blue-game-board.avif') box=[29,51,26,78,4];
    }
    // Keep the full photograph within its paper shape. Only abstract patterns
    // and landscapes may bleed to fill a rectangular gap.
    if (!masked && !circle.has(number) && !/\/(749|2427|N19|N114|N174|N177|N183|N186|N190)\./.test(path)) {
      img.classList.add('whole');
    }
    if(path==='special/station.avif') img.style.clipPath=polygon('0 0 100 0 100 53 24 83 0 76');
    else if(path==='special/shades.avif') img.style.clipPath=polygon('22 0 100 0 100 100 17 100 24 77 17 42');
    else if (!masked && circle.has(number)) img.classList.add('circle');
    else if (edges[number]) img.style.clipPath = polygon(edges[number]);
    else if (!masked && img.classList.contains('portrait-art')) {
      img.style.clipPath = polygon('1 1 98 0 100 96 63 100 0 98');
    } else if (!masked) img.style.clipPath = polygon(torn[(index+i)%torn.length]);
    let mobile = cover && i===8 ? [93,19,25,27] : narrow[i];
    if(!cover && i<2 && portrait(path)) mobile=[i===0?26:75,15,51,33];
    if(number===2436) {
      box=[52,46,33,89,-8];
      mobile=[71,14,54,31];
      img.classList.add('checkers');
    }
    if(number===350) mobile=[94,34,41,38];
    // The visors carry the composition. Anchor the cut edge of the torso
    // under the next clipping, keeping the face and gloves in the clear.
    const featured=heroArt.has(path);
    if(featured) {
      img.classList.remove('portrait-art');
      img.classList.add('subject');
      if(edges[number]) img.classList.add('trimmed');
      const head=spread.classList.contains('bust');
      const center=73+jitter(4);
      box=[inward(center),head?55:50,head?35:39,98,jitter(head?3:8)];
      if(number===258) box=[64,51,42,102,3];
      if(number===174) box=[10,51,26,105,0];
      if(number===478) box=[64,51,33,100,0];
      if(number===123) box=[inward(73),54,39,99,2];
      if(number===373) box=[inward(69),54,38,100,0];
      if(number===155) box=[inward(69),50,42,99,-8];
      if(number===1242) box=[inward(69),54,32,96,0];
      mobile=[32,15,62,48];
      z=11;
    } else if(path.startsWith('subjects/')) {
      if(number===2169) {
        box=[inward(61.5),53,30,83,4];
        mobile=[40,14,57,38];
      }
      if(path==='subjects/N130.avif') {box=[inward(87),51,25,79,-8];mobile=[78,16,50,45];z=11}
      if(number===2359) {box=[inward(89),53,22,82,4];mobile=[78,15,44,40]}
      if(number===2201) {box=[inward(90),54,24,76,-16];z=10}
      if(number===541) {box=[7,50,16,67,0];mobile=[78,14,44,41]}
      if(number===1137) {box=[inward(91),48,25,82,8];mobile=[77,18,47,45]}
    }
    put(img,box,[...mobile,jitter(featured?4:14)],z);
    img.src='print/'+path;
  });
  tuckPieces(layer,item.id);
}
