// The gatefolds use physical clippings and separately typeset headlines.
// Each plate is drawn at 1500 × 400. Phone layouts keep its central subject.
const plates = (() => {
  const cream='#f9edca',black='#14121b';
  const cutouts = new Set('keyboard wire silicon chip orbit38 orbit52 bio touch chrome mask orbit10 orbit42 orbit15 orbit103 goldfish orbit11'.split(' '));
  // Set display type in the same coordinate system as the print artwork.
  // Each line specifies its own baseline and measure, like a pasted-up headline.
  const layouts = {
    2000:[
      ['Life After',6,185,531,168,'life'],
      ['the',11,281,115,91,'life'],
      ['Pentium',148,346,538,180,'intel']
    ],
    2010:[
      ['The Net',42,161,556,130,'roman'],
      ['Knows',104,262,460,130,'roman'],
      ['Your Name',-4,365,679,119,'script']
    ],
    2020:[
      ['Spare Parts',0,163,675,133,'light'],
      ['for the',15,261,175,73,'script'],
      ['Soul',196,326,474,217,'high']
    ],
    2030:[
      ['Do Robots',0,141,600,125,'block'],
      ['Know Right',3,248,652,128,'block'],
      ['from Wrong?',0,357,664,139,'block last']
    ],
    2040:[
      ['E-Mail',6,156,631,130,'air'],
      ['from',12,219,145,73,'script'],
      ['Mars',158,343,530,169,'air mars']
    ],
    2050:[
      ['How to Live',49,165,577,90,'roman'],
      ['Forever',-6,311,685,184,'script']
    ]
  };
  const titles = Object.fromEntries(Object.entries(layouts).map(([year,lines])=>
    [year,lines.map(line=>line[0]).join(' ')]));
  const path=(d,fill=cream,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const ground=fill=>rect(0,-90,1500,580,fill);
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const disc=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const group=(attr,content)=>`<g ${attr}>${content}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rings=(x,y,r,space,count,color=cream)=>repeat(count,i=>disc(x,y,r+i*space,'none',color,1.3));
  // The printed tone of the photographs, for the flat colours between them:
  // contrast 1.09, sepia .17, saturation .95, brightness .92.
  const clip=n=>Math.max(0,Math.min(1,n));
  const mix=(rows,c)=>rows.map(row=>row[0]*c[0]+row[1]*c[1]+row[2]*c[2]);
  const toned=markup=>markup.replace(/#[0-9a-f]{3,8}(?=["\s])/gi,hex=>{
    let x=hex.slice(1);
    if(x.length<5)x=[...x].map(n=>n+n).join('');
    let c=[0,2,4].map(i=>(parseInt(x.slice(i,i+2),16)/255-.5)*1.09+.5);
    c=mix([[0.8968,0.1307,0.0321],[0.0593,0.9466,0.0286],[0.0462,0.0908,0.8523]],c);
    c=mix([[0.9607,0.0358,0.0036],[0.0107,0.9857,0.0036],[0.0107,0.0358,0.9536]],c);
    return '#'+c.map(n=>Math.round(clip(n*.92)*255).toString(16).padStart(2,'0')).join('')+x.slice(6);
  });
  function draw(year) {
    let count=0;
    const prefix='plate'+year;
    const paint=id=>'url(#'+prefix+id+')';
    function photo(name,x,y,w,h,angle=0,clip='',attrs=''){
      const id=prefix+'c'+count++;
      const mask=cutouts.has(name);
      const points=clip==='disc' ? disc(50,50,49,black) :
        clip ? path(clip) : mask?'':path('M0 1L41 2 43 0 100 1 98 84 100 95 96 100 32 98 30 100 0 99Z');
      const crop=points ? `<clipPath id="${id}" transform="scale(${w/100} ${h/100})">${points}</clipPath>`:'';
      // The file is larger than the picture by the room its printed shadow needs.
      const [,,padX=1,padY=1]=inked[`small/${name}.avif`],iw=w*padX,ih=h*padY;
      return group(`transform="translate(${x} ${y}) rotate(${angle} ${w/2} ${h/2})" ${attrs}`,crop+
        `<image href="print/inked/small/${name}.avif" x="${(w-iw)/2}" y="${(h-ih)/2}" width="${iw}" height="${ih}" preserveAspectRatio="${mask?'none':'xMidYMid slice'}" ${points?'clip-path="url(#'+id+')"':''}/>`);
    }
    const grid=paint('grid'),dots=paint('dots'),rib=paint('rib');
    const defs=`<defs>
      <pattern id="${prefix}grid" width="21" height="21" patternUnits="userSpaceOnUse">${path('M0 21V0H21','none','#fffcdf',1.6)}</pattern>
      <pattern id="${prefix}dots" width="8" height="8" patternUnits="userSpaceOnUse">${disc(4,4,2.4,'#10101b')}</pattern>
      <pattern id="${prefix}rib" width="5" height="5" patternUnits="userSpaceOnUse">${rect(0,0,5,1.6,'#110f2388')}</pattern>
    </defs>`;
    let art='',foreground='';
    switch(year){
    case '2000':
      art=ground('#12a8af') + ground(grid) +
        photo('net',-61,-70,500,425,-11)+photo('tunnel',432,-21,840,466,0,'M0 0H100V100H16V73H0Z')+
        path('M0 260L723 6 814 147 496 400H0Z','#173869')+
        path('M0 262L718 0H959L384 400H0Z',dots)+
        disc(1150,172,332,'#d7f550')+rings(1140,176,226,11,11,black)+
        photo('orbit95',1242,-80,354,596,13)+photo('wire',1244,56,303,275,-25)+
        photo('chip',-42,180,302,236,-12)+
        photo('silicon',600,-45,361,347,-16,'M0 15L19 17 20 8 100 26 100 100H0Z')+
        group('transform="rotate(4 1030 192)"',
          rect(842,21,461,334,black,20)+rect(825,8,454,337,'#b4aba2',20)+
          rect(828,6,424,332,'#ede6cf',19)+rect(852,25,373,265,'#8a877d',29)+
          rect(857,30,363,255,black,27)+photo('town',866,38,345,240,0,'M2 5Q50 -2 98 5Q102 50 98 95Q50 102 2 95Q-2 50 2 5')+
          rect(866,38,345,240,rib,21)+repeat(18,i=>rect(864+8*i,301,4,17,'#524e4b',2))+
          disc(1151,311,5,'#21b55b')+rect(1181,299,32,18,'#8e8a79',3)+
          rect(1180,299,29,14,'#cbc6b4',3));
      foreground=photo('keyboard',790,206,436,308,13);
      break;
    case '2010':
      art=ground('#d13a78')+ground(dots)+
        photo('orbit49',1023,-48,535,426,8)+photo('lights',635,-179,480,598,-17)+
        path('M0 0H654L138 400H0Z','#232747')+
        group('opacity=".75"',rect(0,0,740,400,grid))+
        disc(440,209,321,'#e54477')+rings(440,209,245,8,10)+
        photo('iris',87,-143,840,548,-7,'M1 49L16 17 69 0 98 40 77 81 53 89 19 89Z')+
        photo('orbit91',326,121,195,195,0,'disc','opacity=".45" style="mix-blend-mode:screen"')+
        rings(421,222,127,7,3)+disc(421,222,99,'none','#23f0e2',3)+
        path('M421 49V156M421 295V383M205 222H329M500 222H670L805 91H1480','none',cream,2)+
        [205,670].map(x=>disc(x,222,7,cream)).join('')+
        photo('skyline',-7,44,260,399,-9)+
        photo('orbit52',1223,200,321,206,-24);
      foreground=photo('orbit38',535,205,252,234,20);
      break;
    case '2020':
      art=ground('#38277e')+photo('plasma',-48,-158,690,638,8)+
        photo('beam',440,-56,528,490,0,'M0 21L100 10V97H0Z')+
        disc(1059,212,372,'#a698ee')+disc(1059,212,361,dots)+
        photo('orbit84',1218,-30,378,556,11)+photo('hex',1343,-28,320,498,-21)+
        rings(1027,192,226,15,7)+
        photo('bio',799,-17,471,465,0,'M0 16L26 8 40 13 54 4 87 8 98 25 99 99H0Z')+
        photo('micro',893,105,159,159,0,'disc')+rings(972,184,81,5,3,black)+
        path('M968 192H1123L1215 167H1500','none','#d5fff4',3)+
        disc(968,192,10,'#57fbde')+photo('touch',-64,58,385,402,-12,'M1 100V74L24 52 41 36 42 17 63 0H96L64 32 41 55 48 73 25 100Z');
      break;
    case '2030':
      art=ground('#113a35')+ground(rib)+
        photo('orbit87',753,-55,770,543,5)+photo('cube',-24,-36,500,529,-10)+
        path('M606 0H1126L662 400H235Z','#4ee390')+path('M606 0H1126L662 400H235Z',grid)+
        disc(451,186,258,black)+rings(451,186,218,8,7,'#96fac6')+
        photo('orbit79',192,0,501,410,-15,'M12 0H98L87 79 4 99Z')+
        photo('chrome',283,44,339,518,0,'M0 10L32 2 98 3V100H0Z')+
        photo('mask',260,-50,403,475,0,'M46 15L98 8V100H46L54 81 46 62 52 47Z')+
        path('M490 0L445 76 471 176 445 249 478 340 444 400','none',cream,3)+
        photo('skull',39,72,230,230,-14,'disc')+
        photo('friend',1235,-5,328,439,8,'M15 16L100 0V100H0Z');
      break;
    case '2040':
      art=ground('#100d20')+
        photo('orbit100',-183,-214,913,787,-16)+photo('orbit36',554,-135,596,590,11)+
        photo('orbit56',1080,-45,499,435,10)+
        rings(1030,210,293,18,8,'#ffec96')+disc(1027,218,290,'#e9c557')+
        disc(1027,218,287,dots)+photo('orbit118',-36,192,1580,474,-4)+
        photo('orbit10',643,-14,786,503,-6)+
        group('transform="rotate(-6 1036 219)"',
          disc(1036,219,140,black,'#e7d59b',5)+photo('orbit42',927,101,218,240,-18)+
          path('M926 165Q970 80 1106 114L1091 145Q992 119 926 165Z','#fffcdc8c'))+
        photo('orbit15',-28,115,262,311,-12);
      foreground=photo('orbit103',1233,-57,292,200,-10);
      break;
    case '2050':
      art=ground('#241739')+photo('sunset',-4,-28,814,485,0,'M0 0H100V85H0Z')+
        photo('sea',665,-140,888,661,0,'M0 27H100V100H0Z')+
        disc(431,173,256,'#4ef5f3')+rings(431,173,271,17,6,'#8df1ec')+
        photo('door',136,-8,604,459,0,'M0 0H90L89 83 48 100 8 84Z')+
        photo('city',228,60,277,149,-15,'M24 0H72L74 57 49 81 21 59Z')+
        photo('orbit107',1120,76,596,362,-9,'M13 13H86V89H13Z')+
        photo('trees',-95,54,470,565,-5,'M0 54L18 57 23 43 29 28 39 15 44 6 46 0 51 9 54 16 59 20 57 25 61 39 58 54 72 59 100 63 100 100 0 100Z')+
        photo('orbit115',683,-42,875,731,-3,'M0 45L51 40 99 44V99H0Z')+
        photo('goldfish',-9,15,219,190,16);
      foreground=photo('orbit11',491,126,204,313,8);
      break;
    }
    const layer=content=>`<svg viewBox="0 0 1500 400" aria-hidden="true" focusable="false">${content}</svg>`;
    return [layer(toned(defs+art)),foreground ? layer(foreground) : ''];
  }

  // Clippings crossing the top and bottom of the printed sheet. For each
  // viewport, coordinates give the centre and width relative to the header.
  const crossings={
    2000:[
      ['clippings/blue-computing-award',[53,4,8],[50,5,14],-19,'ribbon'],
      ['silhouettes/780',[6,112,10],[10,105,17],-14]
    ],
    2010:[
      ['silhouettes/502',[46,-5,18],[45,3,27],9,'visor'],
      ['clippings/oversized-optical-goggles',[85,105,19],[83,95,28],-12]
    ],
    2020:[
      ['clippings/gold-pop-portrait',[54,98,15],[56,98,23],5,'pop']
    ],
    2030:[
      ['clippings/shield-and-hands',[53,110,26],[46,102,39],-8],
      ['clippings/black-and-white-hardware-scene',[94,1,16],[91,6,24],12,'hardware']
    ],
    2040:[
      ['silhouettes/167',[46,1,22],[45,6,31],-12,'starship']
    ],
    2050:[
      ['clippings/yellow-orb',[54,0,20],[45,5,27],-15],
      ['clippings/winged-sculpture',[92,104,14],[90,100,22],5]
    ]
  };
  function bridges(year){
    return crossings[year].map(([file,wide,phone,angle,cut])=>{
      const img=new Image();
      dress(img,file+'.avif');
      img.alt='';
      img.className='overhang '+(cut||'');
      img.style.setProperty('--tilt',angle+'deg');
      for(const [name,[x,y,w]] of [['',wide],['phone-',phone]]){
        img.style.setProperty('--'+name+'x',x+'%');
        img.style.setProperty('--'+name+'y',y+'%');
        img.style.setProperty('--'+name+'w',w+'%');
      }
      return img;
    });
  }

  const mount=watchArt(canvas=>{
    if(canvas.hasChildNodes())return;
    const overlay=canvas.parentElement.nextElementSibling;
    const [paper,foreground]=draw(canvas.dataset.plate);
    canvas.innerHTML=paper;
    overlay.innerHTML=foreground;
    overlay.nextElementSibling.append(...bridges(canvas.dataset.plate));
  },canvas=>{
    if(!canvas.hasChildNodes())return;
    const overlay=canvas.parentElement.nextElementSibling;
    canvas.replaceChildren();
    overlay.replaceChildren();
    overlay.nextElementSibling.replaceChildren();
  });
  function opener(year,heading) {
    const leaf=element('header','','gatefold');
    if((Number(year)/10)%2) leaf.classList.add('reverse');
    const canvas=element('div','','canvas');
    canvas.dataset.plate=year;
    heading.className='display';
    heading.setAttribute('aria-label',year+'s: '+titles[year]);
    const type=layouts[year].map(([words,x,y,w,size,style])=>
      `<text class="${style}" x="${x}" y="${y}" textLength="${w}" lengthAdjust="spacingAndGlyphs" font-size="${size}">${words}</text>`).join('');
    const [x,y]=({2000:[11,43],2010:[238,45],2020:[247,40],
      2030:[9,38],2040:[200,46],2050:[250,65]})[year];
    const yearMark=group(`transform="translate(${x} ${y})"`,
      `<text class="date" x="0" y="0" font-size="32" textLength="148" lengthAdjust="spacingAndGlyphs">${year}s</text>`);
    heading.innerHTML=`<svg viewBox="0 0 700 400" aria-hidden="true">${type}${yearMark}</svg>`;
    const print=element('div','','print-layer');
    print.append(canvas);
    const overlay=element('div','','canvas foreground');
    const cutouts=element('div','','crossings');
    cutouts.setAttribute('aria-hidden','true');
    leaf.append(print,overlay,cutouts,heading);
    mount.observe(canvas);
    return leaf;
  }
  return {opener,titles};
})();