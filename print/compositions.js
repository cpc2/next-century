// Per prediction: two main subjects, lower silhouettes, upper cutouts, then two smaller accents.
const illustrations = {
  "hof-broderick-1999-retinal-displays-no-work-2025": [
    "monochrome-glasses-portrait", "armored-robot", "green-screen-att-terminal", "mechanical-pencil-hand", "earth-and-rainbow-trails", "mechanical-type-array", "purple-virtual-runner", "vr-interface-board"
  ],
  "eagle-jones-1995-neural-art": [
    "airbrushed-electronic-face", "circuit-board-portrait", "mechanical-pencil-hand", "illustration-on-amiga", "psychedelic-cover-duo", "pyramid-and-sphere", "spiral-eye-figure", "orbital-winged-figure"
  ],
  "sterling-1993-global-net-2015": [
    "earth-face", "neon-profile", "two-cyan-screen-computers", "paired-crt-workstations", "earth-and-rainbow-trails", "painted-space-shuttle", "vr-cover-runner", "digital-wristwatch"
  ],
  "mike-mccormick-1995-dead-internet": [
    "round-lens-portrait", "neon-collar-portrait", "vr-demo-computer", "virtual-silhouette", "magazine-eyes-and-planets", "violet-brain", "oversized-optical-goggles", "blue-translucent-character"
  ],
  "yudkowsky-1997-touchscreen-paper": [
    "hand-to-face-portrait", "computer-with-paper", "handheld-organizer", "mechanical-type-array", "blue-multimedia-clock", "silver-haired-portrait-pair", "purple-virtual-runner", "blue-wire-orbit"
  ],
  "vint-cerf-1999-interplanetary-net-2040": [
    "orange-space-illustration", "earth-and-rainbow-trails", "painted-space-shuttle", "blue-wire-orbit", "glowing-red-orb", "angular-globe", "yellow-orbital-craft", "cartoon-space-traveler"
  ],
  "riscy-business-1999-android-rights-2026": [
    "blue-suited-futurist", "organic-machine-figure", "robotic-egg", "monochrome-meeting-illustration", "gold-wireframe-atom", "red-smoke-figure", "gold-orbital-diagram", "black-and-white-hardware-scene"
  ],
  "schnurr-1994-next-word-winograd": [
    "circuit-board-portrait", "violet-brain", "floating-stone-keyboard", "computer-with-paper", "photocopied-face", "psychedelic-cover-duo", "mechanical-type-array", "triangular-face"
  ],
  "fx-xlif": [
    "immersive-yellow-face", "giant-insect", "zebra-in-twilight", "cartoon-space-traveler", "earth-face", "yellow-orb", "spiral-eye-figure", "eyes-in-dark"
  ],
  "yakwaxx-1997-natural-language-interface": [
    "gold-pop-portrait", "glowing-antenna-head", "mac-se30", "mechanical-pencil-hand", "neon-circuit-shoulder", "yellow-orb", "vr-cover-runner", "handheld-organizer"
  ],
  "hof-comp-ai-1995-can-nn-think-2048": [
    "photocopied-face", "violet-brain", "dinosaur-skeleton", "desktop-duo-on-a-shelf", "gold-wireframe-atom", "gold-orbital-diagram", "miniature-cyber-suit", "retro-robotic-stand"
  ],
  "david-musick-1997-internet-kills-dogma": [
    "digital-fashion-trio", "angular-globe", "desktop-486-set", "silver-haired-portrait-pair", "isometric-color-cubes", "neon-profile", "os2-visor", "vector-figure"
  ],
  "bill-stewart-1998-airpods-wearables": [
    "monochrome-glasses-portrait", "binary-display-visor", "digital-wristwatch", "handheld-organizer", "magazine-eyes-and-planets", "earth-and-rainbow-trails", "neon-circuit-shoulder", "purple-virtual-runner"
  ],
  "hof-hal-finney-1998-y2k-collapse": [
    "red-smoke-figure", "virtual-silhouette", "green-screen-att-terminal", "black-expansion-board", "blue-multimedia-clock", "yellow-orb", "glowing-red-orb", "dinosaur-skeleton"
  ],
  "bradbury-1999-genome-2000-2002": [
    "gold-orbital-diagram", "triangular-face", "ribbed-metal-egg", "retro-robotic-stand", "violet-brain", "gold-wireframe-atom", "giant-insect", "robotic-egg"
  ],
  "fx-stew": [
    "retro-robotic-stand", "spiked-mechanical-fish", "vr-interface-board", "black-expansion-board", "gold-wireframe-atom", "red-and-blue-light-cones", "mechanical-pencil-hand", "giant-insect"
  ],
  "fx-ches": [
    "armored-robot", "portrait-by-amber-window", "circular-blue-game-board", "paired-crt-workstations", "pyramid-and-sphere", "blue-suited-futurist", "blue-computing-award", "binary-display-visor"
  ],
  "fx-gpssa": [
    "earth-and-rainbow-trails", "orange-space-illustration", "handheld-organizer", "yellow-biplane", "blue-wire-orbit", "yellow-orb", "model-aircraft", "painted-space-shuttle"
  ],
  "fx-y2kdth": [
    "red-lapel-portrait", "red-smoke-figure", "stacked-ibm-computers", "blue-multimedia-clock", "glowing-red-orb", "angular-globe", "digital-wristwatch", "beige-disk-drive"
  ],
  "fx-jswins": [
    "mac-se30", "silver-hair-and-circuit", "mechanical-type-array", "computer-with-paper", "binary-display-visor", "vr-interface-board", "neon-circuit-shoulder", "miniature-cyber-suit"
  ],
  "fx-2ghz": [
    "blue-suited-futurist", "black-expansion-board", "blue-computing-award", "stacked-ibm-computers", "red-and-blue-light-cones", "neon-circuit-shoulder", "gold-wireframe-atom", "immersive-yellow-face"
  ],
  "scaramouche-1999-turing-chatbots": [
    "planetary-face", "hand-to-face-portrait", "two-cyan-screen-computers", "green-screen-att-terminal", "virtual-silhouette", "spiral-eye-figure", "handheld-organizer", "hands-on-a-keyboard"
  ],
  "hal-finney-1999-counter-2003": [
    "round-lens-portrait", "black-suited-space-figure", "vr-interface-board", "vr-demo-computer", "vr-software-box", "binary-display-visor", "vr-cover-runner", "blue-wire-orbit"
  ],
  "matthew-gream-1999-multimodal-ai-art": [
    "magenta-machine-portrait", "grand-piano", "illustration-on-amiga", "ribbon-keyboard", "psychedelic-cover-duo", "orbital-winged-figure", "airbrushed-electronic-face", "hands-on-a-keyboard"
  ],
  "mitchell-porter-1997-nanotech-2005": [
    "giant-insect", "robotic-egg", "retro-robotic-stand", "vr-interface-board", "gold-wireframe-atom", "neon-circuit-shoulder", "ribbed-metal-egg", "orange-space-illustration"
  ],
  "ihateeverybody-1999-psychohistory-2005-2035": [
    "magazine-eyes-and-planets", "portrait-by-amber-window", "red-smoke-figure", "two-cyan-screen-computers", "blue-multimedia-clock", "glowing-red-orb", "dinosaur-skeleton", "yellow-orb"
  ],
  "fx-chks": [
    "black-and-white-hardware-scene", "black-suited-space-figure", "isometric-color-cubes", "paired-crt-workstations", "circular-blue-game-board", "pyramid-and-sphere", "armored-robot", "shield-and-hands"
  ],
  "fx-picf": [
    "violet-cyberculture-portrait", "silver-haired-portrait-pair", "paired-crt-workstations", "two-cyan-screen-computers", "angular-globe", "magazine-eyes-and-planets", "handheld-organizer", "vector-figure"
  ],
  "fx-ipv6": [
    "angular-globe", "neon-collar-portrait", "neon-circuit-shoulder", "black-expansion-board", "earth-and-rainbow-trails", "blue-wire-orbit", "vr-interface-board", "miniature-cyber-suit"
  ],
  "fx-appl": [
    "earth-face", "mac-se30", "vr-software-box", "mechanical-type-array", "glowing-red-orb", "floating-stone-keyboard", "dinosaur-skeleton", "blue-computing-award"
  ],
  "comp-ai-nn-1996-parallel-interconnects": [
    "black-expansion-board", "glowing-antenna-head", "computer-and-earth-ad", "paired-crt-workstations", "gold-wireframe-atom", "angular-globe", "neon-circuit-shoulder", "mechanical-pencil-hand"
  ],
  "comp-ai-1997-globenet-cancan-bots-2006": [
    "blue-translucent-character", "armored-robot", "vr-software-box", "vr-demo-computer", "pyramid-and-sphere", "purple-virtual-runner", "miniature-cyber-suit", "vr-cover-runner"
  ],
  "comp-ai-1995-results-before-understanding": [
    "triangular-face", "violet-brain", "black-and-white-hardware-scene", "floating-stone-keyboard", "psychedelic-cover-duo", "oversized-optical-goggles", "robotic-egg", "gold-orbital-diagram"
  ],
  "mikerose-1997-health-monitors-robot-cats-underground-cities": [
    "robotic-egg", "red-lapel-portrait", "digital-wristwatch", "retro-robotic-stand", "gold-orbital-diagram", "ribbed-metal-egg", "giant-insect", "zebra-in-twilight"
  ],
  "yudkowsky-1997-meta-2008": [
    "floating-cyan-portrait", "photocopied-face", "red-and-blue-light-cones", "blue-multimedia-clock", "yellow-orb", "ribbed-metal-egg", "glowing-red-orb", "miniature-cyber-suit"
  ],
  "yudkowsky-1999-jan-8-2008-script": [
    "virtual-silhouette", "blue-suited-futurist", "stacked-ibm-computers", "floating-stone-keyboard", "glowing-red-orb", "yellow-orb", "black-suited-space-figure", "blue-translucent-character"
  ],
  "yudkowsky-1999-multicore-ai-coding": [
    "mechanical-pencil-hand", "glowing-antenna-head", "vr-interface-board", "black-expansion-board", "violet-brain", "gold-wireframe-atom", "handheld-organizer", "blue-computing-award"
  ],
  "comp-ai-nn-1996-zoom-wfh-detox": [
    "silver-hair-and-circuit", "monochrome-glasses-portrait", "two-cyan-screen-computers", "handheld-organizer", "earth-and-rainbow-trails", "model-aircraft", "digital-wristwatch", "yellow-biplane"
  ],
  "comp-ai-1994-mouse-2010-human-2030": [
    "giant-insect", "warm-shadowed-face", "retro-robotic-stand", "robotic-egg", "gold-orbital-diagram", "gold-wireframe-atom", "violet-brain", "zebra-in-twilight"
  ],
  "adam-back-1998-china-bypass-democracy": [
    "angular-globe", "round-lens-portrait", "green-screen-att-terminal", "two-cyan-screen-computers", "blue-wire-orbit", "psychedelic-cover-duo", "beige-disk-drive", "miniature-cyber-suit"
  ],
  "saige-1999-congress-bans-ai-2010-2030": [
    "portrait-by-amber-window", "armored-robot", "black-and-white-hardware-scene", "dinosaur-skeleton", "blue-multimedia-clock", "gold-orbital-diagram", "monochrome-meeting-illustration", "giant-insect"
  ],
  "hal-finney-1999-sliding-timelines-2020": [
    "blue-multimedia-clock", "hand-to-face-portrait", "pyramid-and-sphere", "digital-wristwatch", "yellow-orb", "blue-wire-orbit", "blue-translucent-character", "orbital-winged-figure"
  ],
  "hof-j05h-1999-optic-nerve-2010": [
    "airbrushed-electronic-face", "oversized-optical-goggles", "binary-display-visor", "floating-stone-keyboard", "eyes-in-dark", "violet-brain", "spiral-eye-figure", "os2-visor"
  ],
  "fx-canc": [
    "hand-to-face-portrait", "gold-orbital-diagram", "retro-robotic-stand", "monochrome-meeting-illustration", "glowing-red-orb", "spiral-eye-figure", "ribbed-metal-egg", "blue-translucent-character"
  ],
  "fx-pfol": [
    "gold-wireframe-atom", "triangular-face", "neon-circuit-shoulder", "isometric-color-cubes", "violet-brain", "red-and-blue-light-cones", "giant-insect", "retro-robotic-stand"
  ],
  "fx-port": [
    "purple-virtual-runner", "blue-green-fashion-portrait", "handheld-organizer", "suitcase-computer", "earth-and-rainbow-trails", "binary-display-visor", "digital-wristwatch", "miniature-cyber-suit"
  ],
  "fx-fack": [
    "angular-globe", "black-and-white-hardware-scene", "vr-interface-board", "stacked-ibm-computers", "gold-wireframe-atom", "yellow-orb", "neon-circuit-shoulder", "os2-visor"
  ],
  "fx-cars": [
    "vr-cover-runner", "monochrome-glasses-portrait", "pyramid-and-sphere", "model-aircraft", "blue-wire-orbit", "digital-wristwatch", "miniature-cyber-suit", "black-suited-space-figure"
  ],
  "mike-linksvayer-1998-iot-insecurity": [
    "os2-visor", "round-lens-portrait", "handheld-organizer", "computer-and-earth-ad", "eyes-in-dark", "earth-and-rainbow-trails", "digital-wristwatch", "giant-insect"
  ],
  "hof-riscy-2011-internet-collapse-ipv7": [
    "red-smoke-figure", "earth-face", "black-expansion-board", "green-screen-att-terminal", "glowing-red-orb", "angular-globe", "vr-interface-board", "virtual-silhouette"
  ],
  "jbugden-1996-deepfakes-law": [
    "silver-haired-portrait-pair", "photocopied-face", "os2-visor", "vr-demo-computer", "oversized-optical-goggles", "psychedelic-cover-duo", "mechanical-pencil-hand", "hands-on-a-keyboard"
  ],
  "bradbury-1999-gate-oxide-2012": [
    "black-expansion-board", "blue-suited-futurist", "vr-interface-board", "retro-robotic-stand", "gold-wireframe-atom", "red-and-blue-light-cones", "giant-insect", "blue-computing-award"
  ],
  "billy-brown-1999-realtime-3d-2012": [
    "pyramid-and-sphere", "glowing-antenna-head", "illustration-on-amiga", "isometric-color-cubes", "psychedelic-cover-duo", "ribbed-metal-egg", "purple-virtual-runner", "miniature-cyber-suit"
  ],
  "julietta-1994-smart-tv-surveillance": [
    "eyes-in-dark", "violet-cyberculture-portrait", "vr-demo-computer", "paired-crt-workstations", "magazine-eyes-and-planets", "os2-visor", "virtual-silhouette", "oversized-optical-goggles"
  ],
  "yudkowsky-1999-drexler-2013": [
    "retro-robotic-stand", "robotic-egg", "mechanical-pencil-hand", "vr-interface-board", "gold-wireframe-atom", "ribbed-metal-egg", "black-and-white-hardware-scene", "gold-orbital-diagram"
  ],
  "angus-mcintyre-1994-social-alignment": [
    "blue-green-fashion-portrait", "organic-machine-figure", "monochrome-meeting-illustration", "digital-fashion-trio", "gold-orbital-diagram", "virtual-silhouette", "vector-figure", "robotic-egg"
  ],
  "ian-goddard-1997-ssi-2014": [
    "portrait-by-amber-window", "blue-multimedia-clock", "digital-wristwatch", "stacked-ibm-computers", "earth-face", "yellow-orb", "monochrome-meeting-illustration", "hands-on-a-keyboard"
  ],
  "neil-harding-1995-alignment-bottleneck": [
    "organic-machine-figure", "glowing-antenna-head", "shield-and-hands", "green-screen-att-terminal", "violet-brain", "glowing-red-orb", "armored-robot", "os2-visor"
  ],
  "comp-ai-nn-1996-petaflops-2015": [
    "stacked-ibm-computers", "blue-suited-futurist", "black-expansion-board", "two-cyan-screen-computers", "gold-wireframe-atom", "vr-interface-board", "blue-computing-award", "neon-circuit-shoulder"
  ],
  "sasha-chislenko-1999-reading-poetry-2015": [
    "inked-android", "silver-hair-and-circuit", "computer-with-paper", "mechanical-type-array", "psychedelic-cover-duo", "ribbon-keyboard", "mechanical-pencil-hand", "orbital-winged-figure"
  ],
  "fx-tran": [
    "neon-profile", "planetary-face", "floating-stone-keyboard", "desktop-486-set", "earth-and-rainbow-trails", "magazine-eyes-and-planets", "vector-figure", "hands-on-a-keyboard"
  ],
  "fx-nokb": [
    "hands-on-a-keyboard", "circuit-board-portrait", "mechanical-type-array", "floating-stone-keyboard", "neon-circuit-shoulder", "photocopied-face", "mechanical-pencil-hand", "handheld-organizer"
  ],
  "fx-farm": [
    "gold-orbital-diagram", "violet-brain", "ribbed-metal-egg", "robotic-egg", "glowing-red-orb", "gold-wireframe-atom", "organic-machine-figure", "retro-robotic-stand"
  ],
  "lee-crocker-1996-ai-box": [
    "virtual-silhouette", "immersive-yellow-face", "green-screen-att-terminal", "floating-stone-keyboard", "oversized-optical-goggles", "psychedelic-cover-duo", "shield-and-hands", "blue-translucent-character"
  ],
  "sandberg-1997-walking-offices-2017": [
    "vector-figure", "monochrome-glasses-portrait", "suitcase-computer", "digital-wristwatch", "binary-display-visor", "pyramid-and-sphere", "handheld-organizer", "purple-virtual-runner"
  ],
  "frankie-1999-tech-wealth-concentration": [
    "digital-fashion-trio", "portrait-by-amber-window", "paired-crt-workstations", "isometric-color-cubes", "angular-globe", "neon-circuit-shoulder", "blue-computing-award", "os2-visor"
  ],
  "jorn-barger-1994-ai-idealism": [
    "white-winged-figure", "orbital-winged-figure", "mechanical-pencil-hand", "computer-with-paper", "yellow-orb", "earth-face", "psychedelic-cover-duo", "winged-sculpture"
  ],
  "hof-enry-1999-dragon-dictate": [
    "glowing-antenna-head", "red-lapel-portrait", "desktop-486-set", "mechanical-type-array", "blue-multimedia-clock", "blue-wire-orbit", "giant-insect", "floating-stone-keyboard"
  ],
  "yudkowsky-1996-sole-responsibility": [
    "black-suited-space-figure", "neon-profile", "armored-robot", "shield-and-hands", "yellow-orb", "glowing-red-orb", "vr-cover-runner", "black-and-white-hardware-scene"
  ],
  "yudkowsky-1996-anti-three-laws": [
    "black-and-white-hardware-scene", "magenta-machine-portrait", "robotic-egg", "mechanical-pencil-hand", "violet-brain", "psychedelic-cover-duo", "gold-orbital-diagram", "organic-machine-figure"
  ],
  "lyle-burkhead-1996-copland-vs-agi-2020": [
    "mac-se30", "dinosaur-skeleton", "floating-stone-keyboard", "black-expansion-board", "violet-brain", "earth-face", "blue-multimedia-clock", "blue-computing-award"
  ],
  "hal-finney-1997-go-2020": [
    "round-lens-portrait", "circular-blue-game-board", "two-cyan-screen-computers", "isometric-color-cubes", "red-and-blue-light-cones", "angular-globe", "armored-robot", "os2-visor"
  ],
  "larry-klaes-1999-leo-stagnation-rockets": [
    "orange-space-illustration", "earth-face", "painted-space-shuttle", "earth-and-rainbow-trails", "blue-wire-orbit", "glowing-red-orb", "yellow-orbital-craft", "model-aircraft"
  ],
  "fx-goch": [
    "armored-robot", "triangular-face", "isometric-color-cubes", "green-screen-att-terminal", "circular-blue-game-board", "neon-circuit-shoulder", "black-and-white-hardware-scene", "blue-computing-award"
  ],
  "fx-vbkt": [
    "glowing-antenna-head", "warm-shadowed-face", "floating-stone-keyboard", "grand-piano", "magazine-eyes-and-planets", "floating-cyan-portrait", "mechanical-type-array", "hands-on-a-keyboard"
  ],
  "fx-gdna": [
    "gold-orbital-diagram", "robotic-egg", "retro-robotic-stand", "ribbed-metal-egg", "gold-wireframe-atom", "violet-brain", "giant-insect", "blue-translucent-character"
  ],
  "yudkowsky-1998-flatworm-neural-nets": [
    "violet-brain", "giant-insect", "dinosaur-skeleton", "retro-robotic-stand", "glowing-red-orb", "blue-wire-orbit", "ribbed-metal-egg", "zebra-in-twilight"
  ],
  "yudkowsky-1998-cracks-ai-morality": [
    "hand-to-face-portrait", "organic-machine-figure", "shield-and-hands", "black-and-white-hardware-scene", "violet-brain", "photocopied-face", "virtual-silhouette", "blue-translucent-character"
  ],
  "bostrom-1999-atoms-warning": [
    "black-suited-space-figure", "gold-wireframe-atom", "armored-robot", "black-expansion-board", "ribbed-metal-egg", "yellow-orb", "retro-robotic-stand", "shield-and-hands"
  ],
  "hof-yudkowsky-1999-ebay-portals-doomed": [
    "red-lapel-portrait", "mac-se30", "suitcase-computer", "beige-disk-drive", "blue-multimedia-clock", "pyramid-and-sphere", "os2-visor", "neon-circuit-shoulder"
  ],
  "hof-eugene-leitl-1999-bluetooth-obsolete": [
    "monochrome-glasses-portrait", "binary-display-visor", "handheld-organizer", "neon-circuit-shoulder", "earth-and-rainbow-trails", "blue-wire-orbit", "digital-wristwatch", "purple-virtual-runner"
  ],
  "hof-lucky-green-1996-smime-ubiquitous": [
    "computer-with-paper", "silver-hair-and-circuit", "stacked-ibm-computers", "beige-disk-drive", "angular-globe", "psychedelic-cover-duo", "hands-on-a-keyboard", "painted-space-shuttle"
  ],
  "hof-john-clark-1997-crypto-kills-taxes": [
    "portrait-by-amber-window", "virtual-silhouette", "vr-interface-board", "mac-se30", "glowing-red-orb", "earth-face", "os2-visor", "shield-and-hands"
  ],
  "gburch-1999-music-next-25-years": [
    "psychedelic-standing-figure", "grand-piano", "ribbon-keyboard", "illustration-on-amiga", "blue-multimedia-clock", "psychedelic-cover-duo", "digital-fashion-trio", "feather-costume"
  ],
  "hof-paul-hughes-1998-fuel-cells-holographic-storage": [
    "ribbed-metal-egg", "blue-suited-futurist", "beige-disk-drive", "black-expansion-board", "red-and-blue-light-cones", "neon-circuit-shoulder", "digital-wristwatch", "vr-interface-board"
  ],
  "hof-zdnet-1995-vrml-3d-web": [
    "purple-virtual-runner", "airbrushed-electronic-face", "vr-software-box", "vr-demo-computer", "pyramid-and-sphere", "blue-wire-orbit", "miniature-cyber-suit", "vr-cover-runner"
  ],
  "hof-cyc-faq-1996-no-shortcut": [
    "dinosaur-skeleton", "violet-brain", "green-screen-att-terminal", "mechanical-type-array", "gold-wireframe-atom", "glowing-red-orb", "giant-insect", "immersive-yellow-face"
  ],
  "comp-ai-1997-kurzweil-vs-minsky-2025": [
    "planetary-face", "round-lens-portrait", "mac-se30", "armored-robot", "violet-brain", "blue-multimedia-clock", "gold-orbital-diagram", "organic-machine-figure"
  ],
  "gburch-1999-remote-combat-vehicles": [
    "yellow-biplane", "black-suited-space-figure", "binary-display-visor", "model-aircraft", "earth-and-rainbow-trails", "blue-wire-orbit", "yellow-orbital-craft", "spiked-mechanical-fish"
  ],
  "fx-moon": [
    "blue-wire-orbit", "orange-space-illustration", "cartoon-space-traveler", "painted-space-shuttle", "earth-and-rainbow-trails", "yellow-orb", "yellow-orbital-craft", "black-suited-space-figure"
  ],
  "fx-mdvw": [
    "spiral-eye-figure", "hand-to-face-portrait", "spiked-mechanical-fish", "vr-demo-computer", "violet-brain", "oversized-optical-goggles", "os2-visor", "blue-translucent-character"
  ],
  "fx-fygp": [
    "retro-robotic-stand", "mechanical-pencil-hand", "blue-computing-award", "black-expansion-board", "gold-wireframe-atom", "red-and-blue-light-cones", "robotic-egg", "ribbed-metal-egg"
  ],
  "hof-skepticphilosopher-1999-worldcom-buys-microsoft": [
    "angular-globe", "portrait-by-amber-window", "desktop-duo-on-a-shelf", "vr-interface-board", "earth-and-rainbow-trails", "neon-circuit-shoulder", "beige-disk-drive", "handheld-organizer"
  ],
  "hof-john-young-1995-win95-msn-icon": [
    "gold-pop-portrait", "desktop-486-set", "blue-computing-award", "floating-stone-keyboard", "pyramid-and-sphere", "magazine-eyes-and-planets", "mac-se30", "neon-circuit-shoulder"
  ],
  "hof-yudkowsky-1999-collab-filtering-kills-marketing": [
    "digital-fashion-trio", "neon-profile", "os2-visor", "suitcase-computer", "eyes-in-dark", "blue-multimedia-clock", "beige-disk-drive", "red-lapel-portrait"
  ],
  "hof-john-flynn-1995-terminator-nn": [
    "armored-robot", "virtual-silhouette", "robotic-egg", "green-screen-att-terminal", "glowing-red-orb", "violet-brain", "black-and-white-hardware-scene", "blue-suited-futurist"
  ],
  "alex-tseng-1997-brain-chips-paralysis-2027": [
    "violet-brain", "circuit-board-portrait", "vr-interface-board", "mechanical-pencil-hand", "gold-orbital-diagram", "psychedelic-cover-duo", "robotic-egg", "retro-robotic-stand"
  ],
  "hof-carl-feynman-1997-500mhz-wall": [
    "dinosaur-skeleton", "glowing-antenna-head", "black-expansion-board", "stacked-ibm-computers", "blue-multimedia-clock", "yellow-orb", "blue-computing-award", "gold-wireframe-atom"
  ],
  "mark-1998-asteroid-2028": [
    "earth-and-rainbow-trails", "black-suited-space-figure", "painted-space-shuttle", "orange-space-illustration", "yellow-orb", "glowing-red-orb", "yellow-orbital-craft", "model-aircraft"
  ],
  "phil-goetz-1997-3d-mmos": [
    "purple-virtual-runner", "miniature-cyber-suit", "vr-software-box", "two-cyan-screen-computers", "pyramid-and-sphere", "blue-wire-orbit", "vr-cover-runner", "blue-translucent-character"
  ],
  "kurzweil-bailey-1998-2029": [
    "organic-machine-figure", "immersive-yellow-face", "armored-robot", "computer-with-paper", "violet-brain", "gold-wireframe-atom", "blue-suited-futurist", "virtual-silhouette"
  ],
  "comp-ai-1996-fortnite-concerts": [
    "psychedelic-standing-figure", "feather-costume", "ribbon-keyboard", "grand-piano", "magazine-eyes-and-planets", "psychedelic-cover-duo", "orbital-winged-figure", "purple-virtual-runner"
  ],
  "lorrey-1997-us-china-taiwan-ai-race-2030": [
    "blue-suited-futurist", "angular-globe", "stacked-ibm-computers", "armored-robot", "earth-and-rainbow-trails", "gold-wireframe-atom", "black-expansion-board", "black-suited-space-figure"
  ],
  "slashdot-ac-1999-g10-teraflops": [
    "black-expansion-board", "airbrushed-electronic-face", "stacked-ibm-computers", "computer-and-earth-ad", "neon-circuit-shoulder", "angular-globe", "blue-computing-award", "vr-interface-board"
  ],
  "max-m-1996-indie-3d-movies": [
    "pyramid-and-sphere", "neon-collar-portrait", "illustration-on-amiga", "vr-demo-computer", "psychedelic-cover-duo", "ribbed-metal-egg", "orbital-winged-figure", "miniature-cyber-suit"
  ],
  "tim-may-1993-streaming-impossible": [
    "grand-piano", "inked-android", "blue-multimedia-clock", "ribbon-keyboard", "angular-globe", "glowing-red-orb", "hands-on-a-keyboard", "beige-disk-drive"
  ],
  "max-m-1996-drone-swarm-warfare": [
    "model-aircraft", "monochrome-glasses-portrait", "yellow-orbital-craft", "computer-and-earth-ad", "blue-wire-orbit", "binary-display-visor", "spiked-mechanical-fish", "yellow-biplane"
  ],
  "john-young-1995-cyberpoliticking-misinfo": [
    "monochrome-glasses-portrait", "magazine-eyes-and-planets", "two-cyan-screen-computers", "computer-with-paper", "angular-globe", "oversized-optical-goggles", "os2-visor", "eyes-in-dark"
  ],
  "sandberg-1997-post-ironic-memes": [
    "zebra-in-twilight", "feather-costume", "illustration-on-amiga", "floating-stone-keyboard", "psychedelic-cover-duo", "spiral-eye-figure", "giant-insect", "cartoon-space-traveler"
  ],
  "john-grigg-1999-president-yudkowsky-2035": [
    "portrait-by-amber-window", "cartoon-space-traveler", "digital-fashion-trio", "isometric-color-cubes", "earth-and-rainbow-trails", "glowing-red-orb", "blue-computing-award", "monochrome-meeting-illustration"
  ],
  "fx-cybo": [
    "organic-machine-figure", "gold-orbital-diagram", "robotic-egg", "mechanical-pencil-hand", "gold-wireframe-atom", "violet-brain", "blue-translucent-character", "ribbed-metal-egg"
  ],
  "fx-robbie": [
    "armored-robot", "blue-green-fashion-portrait", "robotic-egg", "retro-robotic-stand", "blue-multimedia-clock", "yellow-orb", "black-and-white-hardware-scene", "mechanical-pencil-hand"
  ],
  "mikerose-1997-bt-brain-2037": [
    "violet-brain", "airbrushed-electronic-face", "vr-interface-board", "computer-with-paper", "gold-orbital-diagram", "psychedelic-cover-duo", "gold-wireframe-atom", "blue-translucent-character"
  ],
  "lorrey-1997-shale-oil-boom": [
    "dinosaur-skeleton", "earth-face", "retro-robotic-stand", "pyramid-and-sphere", "yellow-orb", "glowing-red-orb", "zebra-in-twilight", "orange-space-illustration"
  ],
  "moravec-finney-1999-ai-2040": [
    "blue-suited-futurist", "circuit-board-portrait", "armored-robot", "two-cyan-screen-computers", "blue-multimedia-clock", "violet-brain", "organic-machine-figure", "robotic-egg"
  ],
  "collins-maxmore-1999-lifespan-2040": [
    "winged-sculpture", "gold-orbital-diagram", "ribbed-metal-egg", "retro-robotic-stand", "earth-and-rainbow-trails", "yellow-orb", "white-winged-figure", "blue-translucent-character"
  ],
  "smoondog-1999-rainier-redmond-2040": [
    "red-smoke-figure", "mac-se30", "desktop-486-set", "dinosaur-skeleton", "glowing-red-orb", "earth-face", "virtual-silhouette", "blue-multimedia-clock"
  ],
  "fx-mars": [
    "cartoon-space-traveler", "black-suited-space-figure", "blue-wire-orbit", "painted-space-shuttle", "yellow-orb", "earth-and-rainbow-trails", "orange-space-illustration", "yellow-orbital-craft"
  ],
  "hettinga-1994-demographic-transition": [
    "silver-haired-portrait-pair", "warm-shadowed-face", "vector-figure", "monochrome-meeting-illustration", "gold-orbital-diagram", "blue-multimedia-clock", "digital-fashion-trio", "winged-sculpture"
  ],
  "mike-duvos-1994-35yo-living-with-parents": [
    "monochrome-meeting-illustration", "red-lapel-portrait", "suitcase-computer", "mac-se30", "pyramid-and-sphere", "isometric-color-cubes", "digital-wristwatch", "beige-disk-drive"
  ],
  "tim-may-1994-shor-machine-2045": [
    "black-expansion-board", "glowing-antenna-head", "green-screen-att-terminal", "vr-interface-board", "gold-wireframe-atom", "magazine-eyes-and-planets", "neon-circuit-shoulder", "handheld-organizer"
  ],
  "robin-hanson-1996-telecom-cities": [
    "earth-and-rainbow-trails", "silver-hair-and-circuit", "desktop-duo-on-a-shelf", "pyramid-and-sphere", "blue-wire-orbit", "angular-globe", "yellow-biplane", "vector-figure"
  ],
  "ken-meyering-1998-paid-gps-tracking": [
    "os2-visor", "monochrome-glasses-portrait", "handheld-organizer", "two-cyan-screen-computers", "earth-and-rainbow-trails", "eyes-in-dark", "digital-wristwatch", "binary-display-visor"
  ],
  "yudkowsky-1998-supersaturated-2050": [
    "mechanical-pencil-hand", "triangular-face", "vr-cover-runner", "retro-robotic-stand", "violet-brain", "ribbed-metal-egg", "robotic-egg", "gold-orbital-diagram"
  ],
  "robin-hanson-1998-longevity-2050": [
    "warm-shadowed-face", "white-winged-figure", "blue-multimedia-clock", "digital-wristwatch", "gold-orbital-diagram", "yellow-orb", "winged-sculpture", "blue-translucent-character"
  ],
  "lee-crocker-1999-underground-cities-2050": [
    "earth-face", "isometric-color-cubes", "pyramid-and-sphere", "painted-space-shuttle", "earth-and-rainbow-trails", "yellow-orb", "yellow-biplane", "miniature-cyber-suit"
  ],
  "fx-immo": [
    "winged-sculpture", "organic-machine-figure", "robotic-egg", "grand-piano", "yellow-orb", "gold-orbital-diagram", "white-winged-figure", "ribbed-metal-egg"
  ]
};
