// Coordinates are [file, centre x, centre y, width, height, rotation, mask].
// Files are concatenated in story order from print/issue.js. Keep each pair adjacent.
const pasteups = [
  {
    name:'ghost', stories:["eagle-jones-1995-neural-art","mike-mccormick-1995-dead-internet"],
    pieces:[
      [7,50,50,115,132,0,"bleed"],
      [4,13,77,36,62,-12,"rip"],
      [8,18,24,32,54,-6,"rip"],
      [1,86,26,29,39,0,"disc"],
      [0,74,74,35,67,12],
      [10,8,68,27,34,-7,"rip"],
      [3,55,22,34,51,17],
      [2,40,83,29,48,-15,"rip"],
      [6,49,54,43,83,-4],
      [9,48,43,20,34,-4,"strip"],
      [5,91,78,16,38,-6,"rip"],
      [12,51,13,24,31,5,"rip"],
      [11,35,28,18,38,-8]
    ]
  },
  {
    name:'pocket', stories:["hof-eugene-leitl-1999-bluetooth-obsolete","byte-1998-01-66-dick"],
    pieces:[
      [8,50,50,115,132,0,"bleed"],
      [6,85,20,40,61,5],
      [7,8,79,38,64,-8,"rip"],
      [4,81,81,28,55,-18],
      [3,16,46,38,60,10],
      [5,54,52,38,72,7],
      [0,38,22,23,41,-14],
      [2,48,78,31,50,-6],
      [1,65,67,17,40,14]
    ]
  },
  {
    name:'ballot', stories:["john-young-1995-cyberpoliticking-misinfo","david-musick-1997-internet-kills-dogma"],
    pieces:[
      [4,50,50,115,132,0,"bleed"],
      [2,12,14,23,70,-13,"rip"],
      [9,77,74,63,74,8,"rip"],
      [0,19,84,38,56,-6,"rip"],
      [7,91,18,30,50,12,"rip"],
      [8,50,44,37,89,0,"arch"],
      [1,53,75,31,47,-8,"rip"],
      [6,31,72,17,53,-12],
      [3,52,44,24,15,1,"strip"],
      [5,69,31,24,42,16]
    ]
  },
  {
    name:'requiem', stories:["byte-1995-11-312-netscape","fx-appl"],
    pieces:[
      [8,50,50,115,132,0,"bleed"],
      [2,16,76,45,56,-9,"rip"],
      [7,86,16,31,42,9],
      [5,73,22,33,49,-6,"rip"],
      [3,55,82,65,44,4,"rip"],
      [6,94,54,28,54,8,"disc"],
      [0,25,74,24,56,-13],
      [1,54,35,31,45,8,"rip"],
      [4,48,52,42,84,-6],
      [9,59,74,20,43,12]
    ]
  },
  {
    name:'midnight', stories:["hof-hal-finney-1998-y2k-collapse","fx-y2kdth"],
    pieces:[
      [6,50,50,115,132,0,"bleed"],
      [3,13,74,40,55,-8,"rip"],
      [2,87,28,37,62,10,"rip"],
      [0,33,25,28,40,-11,"rip"],
      [5,69,80,40,46,7,"rip"],
      [7,44,45,44,81,0,"disc"],
      [4,82,30,33,49,-8,"disc"],
      [9,12,22,24,46,7,"rip"],
      [8,67,47,15,73,13,"rip"],
      [1,50,62,33,86,0]
    ]
  },
  {
    name:'silicon', stories:["fx-2ghz","comp-ai-nn-1996-parallel-interconnects"],
    pieces:[
      [4,50,50,115,132,0,"bleed"],
      [7,24,73,46,79,-12,"rip"],
      [5,83,18,41,44,10,"rip"],
      [3,49,44,55,86,-5,"disc"],
      [6,79,80,29,66,9,"rip"],
      [9,9,34,30,67,6,"strip"],
      [8,50,46,36,73,0,"disc"],
      [1,50,55,50,78,-27],
      [0,21,84,21,35,6,"rip"],
      [2,48,50,31,55,15]
    ]
  },
  {
    name:'mirror', stories:["byte-1996-12-86-andreessen","hal-finney-1999-counter-2003"],
    pieces:[
      [6,50,50,115,132,0,"bleed"],
      [2,12,75,40,70,-10,"rip"],
      [3,87,25,31,57,6,"rip"],
      [7,87,92,40,45,8,"rip"],
      [4,25,15,37,38,6,"rip"],
      [8,61,72,34,36,-18,"rip"],
      [5,30,71,27,51,-17],
      [0,50,48,43,95,0],
      [1,61,76,31,39,14]
    ]
  },
  {
    name:'standin', stories:["byte-1996-12-86-chaum","comp-ai-1997-globenet-cancan-bots-2006"],
    pieces:[
      [3,50,50,115,132,0,"bleed"],
      [8,15,82,36,67,-6,"rip"],
      [5,88,23,40,62,14,"rip"],
      [0,85,76,36,61,7,"rip"],
      [7,19,16,35,55,-6,"disc"],
      [1,47,49,49,88,-7,"disc"],
      [2,52,28,49,63,-4],
      [4,51,53,32,79,9],
      [6,69,85,30,46,3]
    ]
  },
  {
    name:'ladder', stories:["comp-ai-1994-mouse-2010-human-2030","hal-finney-1999-sliding-timelines-2020"],
    pieces:[
      [2,50,50,115,132,0,"bleed"],
      [4,89,30,30,67,-6,"rip"],
      [5,18,84,39,53,10,"rip"],
      [6,68,86,38,45,-10,"rip"],
      [8,10,22,35,37,7,"rip"],
      [7,54,38,37,77,0,"disc"],
      [0,49,46,31,82,-5,"arch"],
      [9,56,33,21,33,-12,"disc"],
      [3,70,31,20,48,6],
      [1,44,76,32,55,-7]
    ]
  },
  {
    name:'clinic', stories:["fx-canc","fx-pfol"],
    pieces:[
      [3,50,50,115,132,0,"bleed"],
      [7,16,76,38,50,11,"rip"],
      [4,91,25,26,65,-9,"rip"],
      [8,21,20,29,54,-11,"disc"],
      [5,52,52,48,98,7,"paperheart"],
      [2,74,26,22,48,5],
      [6,31,27,20,46,-14],
      [0,50,48,25,64,-13],
      [9,63,74,19,43,14],
      [1,39,76,16,36,-12]
    ]
  },
  {
    name:'roam', stories:["fx-port","sandberg-1997-walking-offices-2017"],
    pieces:[
      [6,50,50,115,132,0,"bleed"],
      [2,18,86,50,73,-7,"rip"],
      [7,85,20,46,59,-8,"rip"],
      [1,37,21,29,51,-12,"rip"],
      [3,68,53,37,65,7,"disc"],
      [8,13,31,33,58,-8,"disc"],
      [4,66,19,28,56,17],
      [0,50,52,36,82,0],
      [5,40,80,24,42,-6]
    ]
  },
  {
    name:'blackout', stories:["hof-riscy-2011-internet-collapse-ipv7","sterling-1993-global-net-2015"],
    pieces:[
      [9,50,50,115,132,0,"bleed"],
      [4,10,36,46,64,-7,"rip"],
      [2,83,76,43,66,6,"rip"],
      [8,75,17,48,42,-6,"rip"],
      [1,27,74,31,64,14,"disc"],
      [7,49,51,39,87,0,"disc"],
      [6,17,80,30,53,-8],
      [3,69,23,29,45,13,"disc"],
      [5,50,50,36,72,-12],
      [0,50,50,42,94,11]
    ]
  },
  {
    name:'outpost', stories:["larry-klaes-1999-leo-stagnation-rockets","fx-moon"],
    pieces:[
      [7,50,50,115,132,0,"bleed"],
      [1,10,72,36,63,-9,"rip"],
      [4,86,24,35,55,12,"rip"],
      [8,49,75,106,60,0,"ground"],
      [9,49,49,33,73,0,"arch"],
      [3,82,78,39,49,-15,"disc"],
      [6,22,23,34,49,10,"rip"],
      [2,31,71,14,72,-12],
      [0,52,35,43,59,7],
      [5,55,60,25,70,3]
    ]
  },
  {
    name:'oracle', stories:["hof-cyc-faq-1996-no-shortcut","comp-ai-1995-results-before-understanding"],
    pieces:[
      [6,50,50,115,132,0,"bleed"],
      [7,13,74,44,75,-11,"rip"],
      [5,85,22,38,57,6,"rip"],
      [1,51,43,40,79,-8,"disc"],
      [0,66,58,24,86,6],
      [3,36,64,25,81,-7],
      [4,50,62,35,80,0],
      [2,50,24,25,45,0,"disc"]
    ]
  },
  {
    name:'impostor', stories:["kurzweil-bailey-1998-2029","scaramouche-1999-turing-chatbots"],
    pieces:[
      [7,50,50,115,132,0,"bleed"],
      [3,11,73,34,64,12,"rip"],
      [5,80,24,39,66,-11,"rip"],
      [4,86,80,37,55,9,"rip"],
      [6,36,25,36,62,9,"disc"],
      [2,49,44,51,85,-12,"disc"],
      [0,50,50,39,95,0],
      [1,50,50,39,95,0,"split"]
    ]
  },
  {
    name:'conscience', stories:["angus-mcintyre-1994-social-alignment","lee-crocker-1996-ai-box"],
    pieces:[
      [4,50,50,115,132,0,"bleed"],
      [3,19,73,40,64,-10,"rip"],
      [6,86,29,29,65,7,"rip"],
      [2,68,78,34,60,-8,"rip"],
      [7,20,24,38,62,8,"disc"],
      [1,53,46,34,85,3],
      [0,48,62,35,74,-4],
      [5,50,34,30,40,0],
      [8,84,78,30,48,6,"rip"]
    ]
  },
  {
    name:'trunk', stories:["vint-cerf-1999-interplanetary-net-2040","fx-mars"],
    pieces:[
      [3,50,50,115,132,0,"bleed"],
      [1,16,76,42,54,0,"rip"],
      [7,81,21,42,65,-4,"rip"],
      [4,71,83,63,45,0,"ground"],
      [6,21,75,44,48,-8,"rip"],
      [2,10,22,22,56,-8,"disc"],
      [0,40,31,36,61,9],
      [8,61,66,29,61,-12,"disc"],
      [5,52,52,21,34,17]
    ]
  },
  {
    name:'thinkers', stories:["moravec-finney-1999-ai-2040","hof-comp-ai-1995-can-nn-think-2048"],
    pieces:[
      [3,50,50,115,132,0,"bleed"],
      [5,78,18,52,59,-7,"rip"],
      [7,15,84,35,57,-9,"rip"],
      [2,48,51,44,104,0,"arch"],
      [0,24,61,25,46,12],
      [6,68,30,20,41,-7,"disc"],
      [1,49,46,37,93,0],
      [4,49,67,26,52,0,"lower"]
    ]
  },
  {
    name:'eternity', stories:["fx-immo","yudkowsky-1996-anti-three-laws"],
    pieces:[
      [2,50,50,115,132,0,"bleed"],
      [3,16,80,49,72,-8,"rip"],
      [5,84,15,41,55,9,"rip"],
      [8,72,77,34,79,0,"rip"],
      [7,21,27,34,64,-15,"disc"],
      [9,51,44,40,83,0,"disc"],
      [6,31,81,25,54,-12],
      [4,69,27,32,52,13],
      [1,44,24,23,33,-16],
      [0,51,70,28,61,3]
    ]
  },
  {
    name:'law', stories:["yudkowsky-1996-sole-responsibility","bostrom-1999-atoms-warning"],
    pieces:[
      [1,50,50,115,132,0,"bleed"],
      [3,17,73,37,65,7,"rip"],
      [6,79,20,45,69,-7,"rip"],
      [2,85,76,32,64,11,"rip"],
      [7,25,29,35,55,-8,"disc"],
      [5,50,51,39,86,0,"disc"],
      [0,62,63,25,49,-24],
      [4,48,44,54,94,6]
    ]
  },
  {
    name:'calendar', stories:["lyle-burkhead-1996-copland-vs-agi-2020","comp-ai-1997-kurzweil-vs-minsky-2025"],
    pieces:[
      [3,50,50,115,132,0,"bleed"],
      [2,12,80,38,55,-8,"rip"],
      [4,29,31,30,64,12,"disc"],
      [8,90,24,38,61,5,"rip"],
      [6,73,27,26,48,6],
      [1,30,78,28,54,-6],
      [0,50,51,36,83,0],
      [5,50,51,36,83,0,"split"],
      [7,48,79,18,31,4,"disc"]
    ]
  }
];

// Pull fragments are taken directly from the adjacent letter.
const pulls = {
  midnight:[0,'no power, no transportation, no food.'],
  ladder:[1,'20-30 years away'],
  blackout:[1,'like trying to live without electricity.'],
  outpost:[0,'float around and look busy'],
  impostor:[0,'Machines claim to be human.'],
  eternity:[1,'backfire HORRIBLY!']
};

function finishPasteup(layer,scene) {
  function scrap(text,kind) {
    const node=document.createElement('span');
    node.className=kind;
    node.textContent=text;
    layer.append(node);
  }
  if(pulls[scene.name]){
    const [side,phrase]=pulls[scene.name];
    const letter=byId.get(scene.stories[side]);
    if(letter.quote.includes(phrase)) scrap('“'+phrase+'”','pull');
  }
  if(scene.name==='requiem') {
    const mac=layer.querySelector('[data-piece="4"]');
    const computer=document.createElement('span');
    computer.className='macintosh';
    mac.replaceWith(computer);
    computer.append(mac);
    computer.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 96 64">
      <path fill="#d5e0d0" fill-rule="evenodd" d="M29 9H67V43H29Z M32 12V40H64V12Z M39 18H42V23H39Z M54 18H57V23H54Z M42 29H54V32H42Z M39 32H42V35H39Z M54 32H57V35H54Z"/>
      <text x="48" y="55" text-anchor="middle" fill="#d5e0d0" font-size="7" font-family="monospace">SYSTEM ERROR</text></svg>`);
    scrap('In Memoriam','obit');
  }
  if(scene.name==='trunk'){
    // A coiled telephone cord draped between the two planets.
    const wire=document.createElementNS('http://www.w3.org/2000/svg','svg');
    wire.setAttribute('viewBox','0 0 640 400');
    wire.setAttribute('preserveAspectRatio','none');
    wire.setAttribute('class','cord');
    let d='M208 104 Q144 196 218 206';
    for(let i=0;i<18;i++) d+=' c22 -21 29 24 11 8 c-17 -15 -3 -20 2 -6';
    d+=' Q510 242 422 309';
    for(const [color,w] of [['#140e24',10],['#f5e4bd',5],['#995877',2]]){
      const path=document.createElementNS(wire.namespaceURI,'path');
      path.setAttribute('fill','none');
      path.setAttribute('stroke',color);
      path.setAttribute('stroke-width',w);
      path.setAttribute('d',d);
      wire.append(path);
    }
    layer.append(wire);
  }
}