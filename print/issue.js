// The page reference is the printed folio. Scan is the one-based PDF page.
const printForecasts = [
  {
    "id": "omni-1995-01-12-gregg",
    "source": "omni",
    "kind": "print",
    "author": "Gregg Keizer",
    "subject": "Electronic Evolution",
    "quote": "As the first generation of videogame players starts to worry about turning 30 (or even 40), we’ll see a crowd of face-lifted games of yesteryear appear.",
    "target_year": null,
    "date_written": "1995-01",
    "page": 12,
    "scan": 6
  },
  {
    "id": "byte-1998-01-66-dick",
    "source": "byte",
    "kind": "print",
    "author": "Dick Pountain",
    "subject": "MultiWin Gets Its Audition",
    "quote": "Expect the technology to also turn up in special-purpose terminals, from street kiosks to pocketable PDAs.",
    "target_year": null,
    "date_written": "1998-01",
    "page": 66,
    "scan": 70
  },
  {
    "id": "byte-1995-11-312-netscape",
    "source": "byte",
    "kind": "print",
    "author": "Ted Nelson",
    "subject": "Things to Come",
    "quote": "Microsoft has peaked. By 2000, it should be second to Netscape. Silicon Graphics will live on. So will Sun. Thinking Machines will make a comeback. Apple will be acquired by Wal-Mart.",
    "target_year": 2000,
    "date_written": "1995-11",
    "page": 312,
    "scan": 348
  },
  {
    "id": "byte-1998-01-26-ed",
    "source": "byte",
    "kind": "print",
    "author": "Ed Buckingham",
    "subject": "Big LCDs Plentiful, but Still Pricey",
    "quote": "The bottom line is they are still too expensive to take much more than maybe 5 percent of the market by the year 2000.",
    "target_year": 2000,
    "date_written": "1998-01",
    "page": 26,
    "scan": 30
  },
  {
    "id": "byte-1996-04-46-john",
    "source": "byte",
    "kind": "print",
    "author": "John E. Kelly III",
    "subject": "When Silicon Hits Its Limits, What’s Next?",
    "quote": "With CMOS technology and a lot of hard work, in a decade we’ll use X-ray lithography and other techniques to deliver a processor that has 50 million to 100 million transistors and operates at 1 GHz.",
    "target_year": 2006,
    "date_written": "1996-04",
    "page": 46,
    "scan": 52
  },
  {
    "id": "byte-1996-04-46-tom",
    "source": "byte",
    "kind": "print",
    "author": "Tom Thompson",
    "subject": "When Silicon Hits Its Limits, What’s Next?",
    "quote": "Still, future computers will routinely handle hundreds of gigabytes or terabytes of information—orders of magnitude larger than the capacity of any existing CD-ROM or disk drive.",
    "target_year": null,
    "date_written": "1996-04",
    "page": 46,
    "scan": 52
  },
  {
    "id": "omni-1995-01-9-steve",
    "source": "omni",
    "kind": "print",
    "author": "Steve Nadis",
    "subject": "Fantastic Voyage",
    "quote": "Cubic millimeter-sized “gnat” robots, the ultimate goal, could wander about anywhere in the digestive tract, plus the ears, bronchial tubes, and bloodstream.",
    "target_year": null,
    "date_written": "1995-01",
    "page": 9,
    "scan": 5
  },
  {
    "id": "byte-1995-11-312-2100",
    "source": "byte",
    "kind": "print",
    "author": "Ted Nelson",
    "subject": "Things to Come",
    "quote": "But I find it hard to believe that the human race will survive to the year 2100.",
    "target_year": 2100,
    "date_written": "1995-11",
    "page": 312,
    "scan": 348
  },
  {
    "id": "byte-1996-12-87-grove",
    "source": "byte",
    "kind": "print",
    "author": "Andrew S. Grove",
    "subject": "The Future of Microcomputing",
    "quote": "In five years, you’ll play games on a PC instead of a TV, do homework on a PC instead of on paper, and communicate via your home PC.",
    "target_year": 2001,
    "date_written": "1996-12",
    "page": 87,
    "scan": 91
  },
  {
    "id": "byte-1996-12-86-chaum",
    "source": "byte",
    "kind": "print",
    "author": "David Chaum",
    "subject": "The Future of Microcomputing",
    "quote": "Many people will be able to communicate verbally with a portable digital “representative”: an on-line business agent and personal secretary. Some representatives will be at home in 3-D virtual worlds.",
    "target_year": 2006,
    "date_written": "1996-12",
    "page": 86,
    "scan": 90
  },
  {
    "id": "byte-1996-12-86-andreessen",
    "source": "byte",
    "kind": "print",
    "author": "Marc Andreessen",
    "subject": "The Future of Microcomputing",
    "quote": "People will wear computers tied to lightweight “mirror shades”-style displays.",
    "target_year": 2006,
    "date_written": "1996-12",
    "page": 86,
    "scan": 90
  },
  {
    "id": "omni-1987-01-38-gates",
    "source": "omni",
    "kind": "print",
    "author": "Bill Gates",
    "subject": "The Seers’ Catalog",
    "quote": "But in 20 years you’ll literally construct your own images and scenes. You will have stored very high-level representations of what the sun looks like or how the wind blows. If you want a certain movie star to be sitting on a beach kind of being lazy, believe me, you’ll be able to do that.",
    "target_year": 2007,
    "date_written": "1987-01",
    "page": 38,
    "scan": 21
  },
  {
    "id": "omni-1987-01-40-verna",
    "source": "omni",
    "kind": "print",
    "author": "Tony Verna",
    "subject": "The Seers’ Catalog",
    "quote": "In 2007 Mick Jagger will be onstage and when Mick feels heat, you’ll feel heat. If a spray of water hits Tina on the back, you’ll feel that, or you’ll switch to the stands and smell what people are smoking.",
    "target_year": 2007,
    "date_written": "1987-01",
    "page": 40,
    "scan": 22
  },
  {
    "id": "omni-1987-01-40-leary",
    "source": "omni",
    "kind": "print",
    "author": "Timothy Leary",
    "subject": "The Seers’ Catalog",
    "quote": "By 2007 the problem of scarcity will be solved. Because most work will be done by robots and computers, you won’t have to work.",
    "target_year": 2007,
    "date_written": "1987-01",
    "page": 40,
    "scan": 22
  },
  {
    "id": "byte-1996-12-87-faggin",
    "source": "byte",
    "kind": "print",
    "author": "Federico Faggin",
    "subject": "The Future of Microcomputing",
    "quote": "Our homes will enjoy on-demand entertainment, virtual reality games, and a critical mass of multimedia and interactive education software with the associated social impact.",
    "target_year": 2006,
    "date_written": "1996-12",
    "page": 87,
    "scan": 91
  },
  {
    "id": "omni-1987-01-40-stats",
    "source": "omni",
    "kind": "print",
    "author": "Timothy Leary",
    "subject": "The Seers’ Catalog",
    "quote": "And everyone will learn how to chart his thoughts and his mental performance—like a baseball player’s stats. Even kids will plot their thoughts like they plot their batting average.",
    "target_year": 2007,
    "date_written": "1987-01",
    "page": 40,
    "scan": 22
  },
  {
    "id": "omni-1987-01-94-byrne",
    "source": "omni",
    "kind": "print",
    "author": "David Byrne",
    "subject": "The Seers’ Catalog",
    "quote": "I don’t think computers will have any important effect on the arts in 2007. When it comes to the arts they’re just big or small adding machines.",
    "target_year": 2007,
    "date_written": "1987-01",
    "page": 94,
    "scan": 52
  },
  {
    "id": "omni-1987-01-94-selzer",
    "source": "omni",
    "kind": "print",
    "author": "Richard Selzer",
    "subject": "The Seers’ Catalog",
    "quote": "Boredom will be the major medical problem of the future. B-O-R-E-D-O-M! As leisure time increases, as life gets more and more mechanized, people become bored, and that creates a dangerous situation.",
    "target_year": 2007,
    "date_written": "1987-01",
    "page": 94,
    "scan": 52
  },
  {
    "id": "omni-1989-10-60-hare",
    "source": "omni",
    "kind": "print",
    "author": "David Hare",
    "subject": "Cityscripts • London",
    "quote": "The high wages paid to teachers make it a glamorous job.",
    "target_year": 2040,
    "date_written": "1989-10",
    "page": 60,
    "scan": 33
  },
  {
    "id": "omni-1989-10-58-salisbury",
    "source": "omni",
    "kind": "print",
    "author": "Harrison Salisbury",
    "subject": "Cityscripts • Moscow",
    "quote": "Housing is self-cleaning. The people eat sausage stuffed with vitamins and nutrients. A hunk of sausage in the morning would last all day.",
    "target_year": 2040,
    "date_written": "1989-10",
    "page": 58,
    "scan": 32
  },
  {
    "id": "omni-1989-10-60-fisher",
    "source": "omni",
    "kind": "print",
    "author": "M.F.K. Fisher",
    "subject": "Cityscripts • Los Angeles",
    "quote": "Kitchens as we knew them are no longer built in houses. They are forbidden by the government, particularly during political crises. People eat in communal kitchens, great public kitchens open all the time for everybody but the rich, who eat in small restaurants.",
    "target_year": 2040,
    "date_written": "1989-10",
    "page": 60,
    "scan": 33
  },
  {
    "id": "omni-1989-10-60-white",
    "source": "omni",
    "kind": "print",
    "author": "Edmund White",
    "subject": "Cityscripts • Paris",
    "quote": "The combination of conservatism and high technology has produced wild innovations—from robots in four-star restaurants to holograms next to the masters in the Louvre.",
    "target_year": 2040,
    "date_written": "1989-10",
    "page": 60,
    "scan": 33
  },
  {
    "id": "bowie-1999-alien-life-form",
    "source": "bbc",
    "kind": "print",
    "author": "David Bowie",
    "subject": "BBC Newsnight interview with Jeremy Paxman",
    "quote": "I don’t think we’ve even seen the tip of the iceberg. I think the potential of what the internet is going to do to society—both good and bad—is unimaginable. I think we’re actually on the cusp of something exhilarating and terrifying. … No, it’s an alien life form.",
    "target_year": null,
    "date_written": "1999-12"
  },
  {
    "id": "carmack-1997-multicore-plan",
    "source": "plan",
    "kind": "plan",
    "author": "John Carmack <johnc@…>",
    "subject": ".plan",
    "quote": "Eventually people are going to start sticking multiple cpus (or multiple thread issue systems sharing resources) on a single chip, and it will become a consumer level item. I'm looking forward to it.",
    "target_year": null,
    "date_written": "1997-01-12"
  },
  {
    "id": "wei-dai-1998-bmoney",
    "source": "cypherpunks",
    "kind": "mail",
    "author": "Wei Dai <weidai@…>",
    "subject": "b-money",
    "quote": "I am fascinated by Tim May's crypto-anarchy. Unlike the communities traditionally associated with the word \"anarchy\", in a crypto-anarchy the government is not temporarily destroyed but permanently forbidden and permanently unnecessary. It's a community where the threat of violence is impotent because violence is impossible, and violence is impossible because its participants cannot be linked to their true names or physical locations.",
    "target_year": null,
    "date_written": "1998-11-26"
  },
  {
    "id": "guido-1999-cp4e",
    "source": "darpa",
    "kind": "print",
    "author": "Guido van Rossum",
    "subject": "Computer Programming for Everybody",
    "quote": "We believe that the next step, having millions (or billions) of programmers, will cause a change of a different quality—the abundant availability of personalized software.",
    "target_year": 2005,
    "date_written": "1999-01"
  },
  {
    "id": "collins-1999-genomics-2010",
    "source": "nejm",
    "kind": "print",
    "author": "Francis S. Collins",
    "subject": "Shattuck Lecture · Predictions for 2010",
    "quote": "Predictive genetic tests will be available for a dozen conditions. Interventions to reduce risk will be available for several of these. Many primary-care providers will begin to practise genetic medicine. Preimplantation genetic diagnosis will be widely available, and its limits will be fiercely debated. A ban on genetic discrimination will be in place in the United States. Access to genetic medicine will remain inequitable, especially in the United States.",
    "target_year": 2010,
    "date_written": "1999-07"
  },
  {
    "id": "lecun-bengio-1998-learning",
    "source": "ieee",
    "kind": "print",
    "author": "Yann LeCun, Léon Bottou, Yoshua Bengio & Patrick Haffner",
    "subject": "Gradient-Based Learning Applied to Document Recognition",
    "quote": "Graph Transformer Networks have been shown to reduce the need for hand-crafted heuristics, manual labeling, and manual parameter tuning in document recognition systems. As training data becomes plentiful, as computers get faster, as our understanding of learning algorithms improves, recognition systems will rely more and more on learning, and their performance will improve.",
    "target_year": 2015,
    "date_written": "1998-11"
  },
  {
    "id": "marcus-1998-eliminative-connectionism",
    "source": "cogpsych",
    "kind": "print",
    "author": "Gary F. Marcus",
    "subject": "Rethinking Eliminative Connectionism",
    "quote": "If these models, as currently conceived, were to extend universals to arbitrary instances, they would have to generalize outside the space of training examples. Next, it is shown that the class of eliminative connectionist models that is currently popular cannot learn to extend universals outside the training space. This limitation might be avoided through the use of an architecture that implements symbol manipulation.",
    "target_year": 2015,
    "date_written": "1998-11"
  },
  {
    "id": "myhrvold-1997-petabytes-2010",
    "source": "acm",
    "kind": "print",
    "author": "Nathan Myhrvold",
    "subject": "ACM ’97 · The Next Fifty Years of Computing",
    "quote": "Software is a gas. It expands to fit the container it’s in. — On single-electron storage at ACM ’97, Microsoft’s CTO noted that by 2010 we could get two and a half petabytes on a chip, which would accelerate Moore’s law by 30 years.",
    "target_year": 2010,
    "date_written": "1997-03"
  },
  {
    "id": "negroponte-1995-being-digital-2020",
    "source": "wired",
    "kind": "print",
    "author": "Nicholas Negroponte",
    "subject": "Being Digital",
    "quote": "By the year 2020 the largest employer in the developed world will be the self.",
    "target_year": 2020,
    "date_written": "1995-02"
  },
  {
    "id": "kelly-sale-1995-wired-2020",
    "source": "wired",
    "kind": "print",
    "author": "Kevin Kelly",
    "subject": "Interview with the Luddite · $1,000 Bet with Kirkpatrick Sale",
    "quote": "I bet you US$1,000 that in the year 2020, we’re not even close to the kind of disaster you describe—a convergence of three disasters: global currency collapse, significant warfare between rich and poor, and environmental disasters of some significant size.",
    "target_year": 2020,
    "date_written": "1995-06"
  }
];

// Each array is ordered by the visual importance of its clippings.
const issue = {
  "1990": {
    "bowie-1999-alien-life-form": [
      "clippings/handheld-organizer.avif",
      "clippings/circuit-board-portrait.avif",
      "silhouettes/2128.avif",
      "silhouettes/175.avif",
      "clippings/digital-wristwatch.avif",
      "silhouettes/706.avif",
      "silhouettes/716.avif",
      "inserts/749.avif",
      "silhouettes/715.avif"
    ],
    "eagle-jones-1995-neural-art": [
      "clippings/illustration-on-amiga.avif",
      "decades/191.avif",
      "plates/2029.avif",
      "silhouettes/733.avif",
      "inserts/1153.avif"
    ],
    "mike-mccormick-1995-dead-internet": [
      "decades/290.avif",
      "clippings/green-screen-att-terminal.avif",
      "plates/2351.avif",
      "nasa/N5.avif",
      "inserts/726.avif",
      "inserts/1127.avif",
      "silhouettes/187.avif",
      "inserts/865.avif"
    ],
    "jorn-barger-1994-ai-idealism": [
      "clippings/violet-cyberculture-portrait.avif",
      "silhouettes/450.avif",
      "details/columns.avif",
      "inserts/1272.avif"
    ],
    "omni-1995-01-12-gregg": [
      "subjects/2034.avif",
      "silhouettes/2011.avif",
      "inserts/719.avif",
      "plates/2031.avif"
    ],
    "carmack-1997-multicore-plan": [
      "silhouettes/19.avif",
      "silhouettes/21.avif",
      "subjects/2155.avif",
      "plates/2054.avif",
      "plates/2165.avif"
    ],
    "yakwaxx-1997-natural-language-interface": [
      "plates/2213.avif",
      "plates/2223.avif",
      "decades/104.avif",
      "decades/147.avif",
      "decades/161.avif"
    ],
    "wei-dai-1998-bmoney": [
      "decades/173.avif",
      "decades/195.avif",
      "decades/209.avif",
      "decades/229.avif",
      "decades/239.avif"
    ],
    "john-young-1995-cyberpoliticking-misinfo": [
      "decades/214.avif",
      "decades/253.avif",
      "plates/2112.avif",
      "inserts/775.avif",
      "plates/2174.avif"
    ],
    "david-musick-1997-internet-kills-dogma": [
      "clippings/feather-costume.avif",
      "subjects/226.avif",
      "decades/85.avif",
      "inserts/1203.avif",
      "plates/2427.avif"
    ],
    "hof-lucky-green-1996-smime-ubiquitous": [
      "plates/2179.avif",
      "clippings/hands-on-a-keyboard.avif",
      "decades/90.avif",
      "plates/2316.avif",
      "nasa/N74.avif"
    ],
    "hof-yudkowsky-1999-ebay-portals-doomed": [
      "clippings/portrait-by-amber-window.avif",
      "silhouettes/82.avif",
      "decades/248.avif",
      "inserts/804.avif"
    ],
    "hof-eugene-leitl-1999-bluetooth-obsolete": [
      "silhouettes/17.avif",
      "silhouettes/479.avif",
      "silhouettes/2115.avif",
      "silhouettes/717.avif",
      "subjects/2441.avif"
    ],
    "byte-1998-01-66-dick": [
      "silhouettes/2139.avif",
      "inserts/740.avif",
      "subjects/N36.avif",
      "nasa/N7.avif"
    ],
    "hof-carl-feynman-1997-500mhz-wall": [
      "silhouettes/45.avif",
      "decades/200.avif",
      "nasa/N81.avif",
      "inserts/729.avif",
      "nasa/N15.avif"
    ],
    "julietta-1994-smart-tv-surveillance": [
      "clippings/paired-crt-workstations.avif",
      "nasa/N93.avif",
      "silhouettes/1123.avif",
      "inserts/741.avif"
    ],
    "hof-zdnet-1995-vrml-3d-web": [
      "plates/2435.avif",
      "clippings/vr-software-box.avif",
      "decades/611.avif",
      "plates/2001.avif",
      "plates/2027.avif"
    ],
    "tim-may-1993-streaming-impossible": [
      "subjects/572.avif",
      "clippings/beige-disk-drive.avif",
      "decades/549.avif",
      "inserts/711.avif",
      "plates/2252.avif",
      "decades/10.avif"
    ],
    "mike-duvos-1994-35yo-living-with-parents": [
      "subjects/478.avif",
      "plates/2024.avif",
      "decades/188.avif",
      "inserts/772.avif",
      "inserts/1144.avif"
    ],
    "robin-hanson-1996-telecom-cities": [
      "nasa/N77.avif",
      "clippings/suitcase-computer.avif",
      "decades/254.avif",
      "inserts/806.avif",
      "inserts/1134.avif"
    ]
  },
  "2000": {
    "bill-stewart-1998-airpods-wearables": [
      "clippings/round-lens-portrait.avif",
      "silhouettes/59.avif",
      "silhouettes/480.avif",
      "decades/52.avif",
      "subjects/2201.avif",
      "silhouettes/805.avif"
    ],
    "byte-1995-11-312-netscape": [
      "subjects/1301.avif",
      "plates/2069.avif",
      "plates/2345.avif",
      "plates/2147.avif"
    ],
    "fx-appl": [
      "clippings/mac-se30.avif",
      "decades/172.avif",
      "decades/102.avif",
      "silhouettes/872.avif",
      "nasa/N35.avif",
      "subjects/444.avif"
    ],
    "hof-hal-finney-1998-y2k-collapse": [
      "decades/107.avif",
      "details/operator.avif",
      "decades/231.avif",
      "nasa/N73.avif",
      "inserts/861.avif"
    ],
    "fx-y2kdth": [
      "decades/20.avif",
      "nasa/N72.avif",
      "decades/145.avif",
      "plates/2038.avif",
      "inserts/704.avif"
    ],
    "bradbury-1999-genome-2000-2002": [
      "decades/427.avif",
      "decades/252.avif",
      "nasa/N82.avif",
      "inserts/1046.avif",
      "decades/133.avif",
      "plates/2334.avif"
    ],
    "fx-stew": [
      "subjects/2309.avif",
      "decades/203.avif",
      "details/keybars.avif",
      "silhouettes/1124.avif",
      "clippings/retro-robotic-stand.avif"
    ],
    "byte-1998-01-26-ed": [
      "subjects/1302.avif",
      "inserts/1303.avif",
      "subjects/2169.avif",
      "nasa/N48.avif"
    ],
    "fx-ches": [
      "decades/39.avif",
      "plates/2234.avif",
      "decades/92.avif",
      "inserts/1031.avif",
      "inserts/1055.avif"
    ],
    "fx-gpssa": [
      "subjects/N153.avif",
      "decades/179.avif",
      "decades/176.avif",
      "inserts/812.avif"
    ],
    "byte-1996-12-87-grove": [
      "special/kids.avif",
      "special/palm.avif",
      "special/mesh.avif",
      "special/orbit80.avif"
    ],
    "fx-jswins": [
      "decades/87.avif",
      "silhouettes/89.avif",
      "decades/1.avif",
      "plates/2166.avif",
      "nasa/N75.avif"
    ],
    "fx-2ghz": [
      "decades/68.avif",
      "clippings/black-expansion-board.avif",
      "silhouettes/75.avif",
      "plates/2428.avif",
      "nasa/N12.avif"
    ],
    "comp-ai-nn-1996-parallel-interconnects": [
      "decades/33.avif",
      "nasa/N10.avif",
      "plates/2003.avif",
      "plates/2426.avif",
      "plates/2425.avif"
    ],
    "byte-1996-12-87-faggin": [
      "special/mac.avif",
      "special/turboface.avif",
      "special/link.avif"
    ],
    "omni-1987-01-40-stats": [
      "special/orbit67.avif",
      "special/pig.avif",
      "special/orbit40.avif"
    ],
    "byte-1996-12-86-andreessen": [
      "special/shades.avif",
      "special/station.avif",
      "special/orbit83.avif",
      "special/orbit85.avif"
    ],
    "hal-finney-1999-counter-2003": [
      "plates/2472.avif",
      "clippings/computer-with-paper.avif",
      "decades/237.avif",
      "inserts/745.avif",
      "inserts/723.avif"
    ],
    "mitchell-porter-1997-nanotech-2005": [
      "clippings/gold-wireframe-atom.avif",
      "decades/30.avif",
      "nasa/N80.avif",
      "inserts/750.avif",
      "silhouettes/846.avif"
    ],
    "fx-chks": [
      "silhouettes/2203.avif",
      "decades/350.avif",
      "plates/2436.avif",
      "inserts/933.avif",
      "clippings/circular-blue-game-board.avif"
    ],
    "ihateeverybody-1999-psychohistory-2005-2035": [
      "subjects/2380.avif",
      "clippings/photocopied-face.avif",
      "plates/2017.avif",
      "plates/2229.avif",
      "plates/2326.avif"
    ],
    "fx-picf": [
      "silhouettes/866.avif",
      "decades/222.avif",
      "silhouettes/221.avif",
      "silhouettes/871.avif",
      "decades/29.avif"
    ],
    "byte-1996-12-86-chaum": [
      "special/pals.avif",
      "special/ear.avif",
      "special/keys.avif",
      "special/orbit92.avif"
    ],
    "comp-ai-1997-globenet-cancan-bots-2006": [
      "clippings/purple-virtual-runner.avif",
      "plates/2333.avif",
      "subjects/272.avif",
      "inserts/1128.avif",
      "inserts/1111.avif"
    ],
    "fx-ipv6": [
      "silhouettes/15.avif",
      "details/globe.avif",
      "nasa/N79.avif",
      "nasa/N114.avif",
      "inserts/763.avif"
    ],
    "phil-goetz-1997-3d-mmos": [
      "subjects/N3.avif",
      "clippings/blue-multimedia-clock.avif",
      "decades/568.avif",
      "inserts/1225.avif",
      "inserts/913.avif"
    ],
    "hof-paul-hughes-1998-fuel-cells-holographic-storage": [
      "subjects/23.avif",
      "clippings/stacked-ibm-computers.avif",
      "decades/11.avif",
      "nasa/N46.avif",
      "plates/2437.avif"
    ],
    "byte-1996-04-46-john": [
      "silhouettes/2170.avif",
      "nasa/N84.avif",
      "inserts/765.avif",
      "plates/2173.avif"
    ],
    "omni-1987-01-38-gates": [
      "special/villa.avif",
      "special/grid.avif",
      "special/flying.avif",
      "special/orbit73.avif"
    ],
    "omni-1987-01-94-byrne": [
      "special/lips.avif",
      "special/japan.avif",
      "special/orbit13.avif"
    ],
    "mikerose-1997-health-monitors-robot-cats-underground-cities": [
      "silhouettes/308.avif",
      "clippings/two-cyan-screen-computers.avif",
      "silhouettes/2253.avif",
      "inserts/929.avif",
      "silhouettes/721.avif"
    ],
    "omni-1987-01-40-verna": [
      "special/concert.avif",
      "special/spark.avif",
      "special/radio.avif",
      "special/orbit90.avif"
    ],
    "omni-1987-01-40-leary": [
      "special/robots.avif",
      "special/coach.avif",
      "special/factory.avif",
      "special/transit.avif"
    ],
    "frankie-1999-tech-wealth-concentration": [
      "special/robot.avif",
      "special/orbit60.avif",
      "special/walk.avif"
    ],
    "guido-1999-cp4e": [
      "decades/540.avif",
      "decades/566.avif",
      "decades/576.avif",
      "inserts/942.avif",
      "plates/2369.avif",
      "plates/2132.avif",
      "plates/2180.avif"
    ],
    "omni-1987-01-94-selzer": [
      "subjects/820.avif",
      "nasa/N28.avif",
      "decades/36.avif",
      "decades/84.avif",
      "inserts/761.avif",
      "plates/2144.avif"
    ],
    "yudkowsky-1999-jan-8-2008-script": [
      "subjects/174.avif",
      "clippings/silver-hair-and-circuit.avif",
      "decades/74.avif",
      "inserts/753.avif",
      "inserts/1206.avif"
    ],
    "comp-ai-nn-1996-zoom-wfh-detox": [
      "decades/67.avif",
      "decades/465.avif",
      "nasa/N31.avif",
      "nasa/N60.avif",
      "inserts/858.avif"
    ],
    "yudkowsky-1999-multicore-ai-coding": [
      "silhouettes/22.avif",
      "silhouettes/193.avif",
      "decades/48.avif",
      "nasa/N33.avif"
    ]
  },
  "2010": {
    "comp-ai-1994-mouse-2010-human-2030": [
      "decades/149.avif",
      "silhouettes/2125.avif",
      "nasa/N94.avif",
      "silhouettes/1006.avif",
      "inserts/907.avif"
    ],
    "hal-finney-1999-sliding-timelines-2020": [
      "decades/72.avif",
      "decades/49.avif",
      "plates/2308.avif",
      "inserts/1027.avif",
      "nasa/N2.avif"
    ],
    "adam-back-1998-china-bypass-democracy": [
      "plates/2120.avif",
      "silhouettes/94.avif",
      "silhouettes/16.avif",
      "inserts/1218.avif",
      "decades/103.avif",
      "plates/2103.avif"
    ],
    "saige-1999-congress-bans-ai-2010-2030": [
      "clippings/black-suited-space-figure.avif",
      "decades/620.avif",
      "plates/2370.avif",
      "subjects/1137.avif"
    ],
    "hof-j05h-1999-optic-nerve-2010": [
      "silhouettes/137.avif",
      "clippings/binary-display-visor.avif",
      "silhouettes/285.avif",
      "inserts/920.avif",
      "nasa/N51.avif"
    ],
    "fx-canc": [
      "silhouettes/310.avif",
      "clippings/robotic-egg.avif",
      "subjects/110.avif",
      "inserts/912.avif",
      "inserts/1045.avif"
    ],
    "fx-pfol": [
      "pasteup/heart.avif",
      "subjects/111.avif",
      "details/green.avif",
      "inserts/937.avif",
      "silhouettes/1133.avif"
    ],
    "mike-linksvayer-1998-iot-insecurity": [
      "decades/520.avif",
      "decades/9.avif",
      "details/grid.avif",
      "nasa/N24.avif"
    ],
    "fx-port": [
      "clippings/digital-fashion-trio.avif",
      "decades/14.avif",
      "decades/201.avif",
      "plates/2033.avif"
    ],
    "sandberg-1997-walking-offices-2017": [
      "clippings/blue-translucent-character.avif",
      "silhouettes/547.avif",
      "decades/428.avif",
      "inserts/1132.avif",
      "plates/2379.avif"
    ],
    "fx-fack": [
      "clippings/os2-visor.avif",
      "nasa/N90.avif",
      "plates/2238.avif",
      "plates/2233.avif",
      "inserts/1102.avif"
    ],
    "bradbury-1999-gate-oxide-2012": [
      "subjects/2032.avif",
      "clippings/vr-interface-board.avif",
      "decades/12.avif",
      "nasa/N56.avif",
      "plates/2236.avif"
    ],
    "fx-cars": [
      "subjects/258.avif",
      "details/race.avif",
      "silhouettes/28.avif",
      "silhouettes/1138.avif",
      "inserts/736.avif",
      "plates/2413.avif"
    ],
    "hof-riscy-2011-internet-collapse-ipv7": [
      "clippings/angular-globe.avif",
      "decades/496.avif",
      "nasa/N62.avif",
      "inserts/1211.avif",
      "nasa/N55.avif"
    ],
    "sterling-1993-global-net-2015": [
      "subjects/460.avif",
      "clippings/desktop-duo-on-a-shelf.avif",
      "plates/2414.avif",
      "inserts/910.avif",
      "nasa/N161.avif"
    ],
    "billy-brown-1999-realtime-3d-2012": [
      "decades/513.avif",
      "clippings/isometric-color-cubes.avif",
      "decades/612.avif",
      "inserts/1151.avif"
    ],
    "max-m-1996-indie-3d-movies": [
      "plates/2440.avif",
      "clippings/zebra-in-twilight.avif",
      "details/thermal.avif",
      "plates/2461.avif",
      "inserts/1152.avif"
    ],
    "collins-1999-genomics-2010": [
      "clippings/mechanical-pencil-hand.avif",
      "decades/276.avif",
      "nasa/N89.avif",
      "nasa/N92.avif",
      "decades/241.avif"
    ],
    "lecun-bengio-1998-learning": [
      "clippings/warm-shadowed-face.avif",
      "decades/532.avif",
      "details/virtual.avif",
      "inserts/1273.avif",
      "decades/311.avif"
    ],
    "marcus-1998-eliminative-connectionism": [
      "decades/330.avif",
      "decades/35.avif",
      "decades/384.avif",
      "decades/392.avif",
      "decades/40.avif"
    ],
    "ian-goddard-1997-ssi-2014": [
      "subjects/539.avif",
      "clippings/monochrome-meeting-illustration.avif",
      "silhouettes/301.avif",
      "inserts/1048.avif"
    ],
    "comp-ai-nn-1996-petaflops-2015": [
      "silhouettes/69.avif",
      "decades/561.avif",
      "details/blue-ad.avif",
      "nasa/N21.avif",
      "nasa/N59.avif"
    ],
    "byte-1996-04-46-tom": [
      "subjects/N96.avif",
      "plates/2458.avif",
      "plates/2429.avif",
      "inserts/1024.avif"
    ],
    "sasha-chislenko-1999-reading-poetry-2015": [
      "silhouettes/122.avif",
      "decades/286.avif",
      "plates/2214.avif",
      "inserts/1139.avif",
      "plates/2127.avif"
    ],
    "myhrvold-1997-petabytes-2010": [
      "decades/243.avif",
      "decades/259.avif",
      "decades/263.avif",
      "decades/264.avif",
      "decades/31.avif"
    ],
    "fx-tran": [
      "subjects/2329.avif",
      "decades/267.avif",
      "plates/2028.avif",
      "plates/2030.avif"
    ],
    "fx-nokb": [
      "subjects/N4.avif",
      "clippings/ribbon-keyboard.avif",
      "plates/2375.avif",
      "plates/2325.avif"
    ],
    "fx-farm": [
      "silhouettes/334.avif",
      "decades/430.avif",
      "details/lab.avif",
      "silhouettes/932.avif",
      "decades/120.avif",
      "plates/2055.avif"
    ],
    "hof-skepticphilosopher-1999-worldcom-buys-microsoft": [
      "plates/2137.avif",
      "plates/2349.avif",
      "silhouettes/2119.avif",
      "inserts/863.avif"
    ],
    "hof-yudkowsky-1999-collab-filtering-kills-marketing": [
      "silhouettes/518.avif",
      "decades/500.avif",
      "nasa/N68.avif",
      "plates/2337.avif",
      "plates/2401.avif"
    ],
    "hof-enry-1999-dragon-dictate": [
      "clippings/floating-cyan-portrait.avif",
      "decades/207.avif",
      "details/doors.avif",
      "inserts/1032.avif",
      "plates/2104.avif",
      "silhouettes/803.avif"
    ]
  },
  "2020": {
    "lyle-burkhead-1996-copland-vs-agi-2020": [
      "subjects/2354.avif",
      "subjects/135.avif",
      "decades/79.avif",
      "nasa/N45.avif",
      "inserts/1209.avif"
    ],
    "comp-ai-1997-kurzweil-vs-minsky-2025": [
      "subjects/373.avif",
      "clippings/monochrome-glasses-portrait.avif",
      "plates/2319.avif",
      "plates/2209.avif"
    ],
    "fx-goch": [
      "subjects/123.avif",
      "clippings/floating-stone-keyboard.avif",
      "decades/542.avif",
      "inserts/1116.avif"
    ],
    "fx-vbkt": [
      "subjects/155.avif",
      "clippings/mechanical-type-array.avif",
      "plates/2346.avif",
      "inserts/1208.avif",
      "inserts/1248.avif"
    ],
    "larry-klaes-1999-leo-stagnation-rockets": [
      "clippings/painted-space-shuttle.avif",
      "decades/119.avif",
      "silhouettes/368.avif",
      "inserts/1136.avif",
      "inserts/1012.avif"
    ],
    "fx-moon": [
      "clippings/orange-space-illustration.avif",
      "decades/139.avif",
      "decades/426.avif",
      "nasa/N135.avif",
      "inserts/1140.avif"
    ],
    "fx-gdna": [
      "subjects/140.avif",
      "special/orb.avif",
      "decades/456.avif",
      "inserts/1228.avif",
      "decades/171.avif",
      "plates/2249.avif"
    ],
    "omni-1995-01-9-steve": [
      "silhouettes/905.avif",
      "plates/2228.avif",
      "inserts/1040.avif",
      "inserts/1306.avif",
      "plates/2216.avif",
      "special/circuit.avif"
    ],
    "gburch-1999-music-next-25-years": [
      "clippings/grand-piano.avif",
      "silhouettes/553.avif",
      "decades/559.avif",
      "inserts/1023.avif",
      "silhouettes/1114.avif",
      "plates/2218.avif",
      "silhouettes/562.avif"
    ],
    "negroponte-1995-being-digital-2020": [
      "decades/42.avif",
      "decades/436.avif",
      "decades/441.avif",
      "decades/454.avif",
      "decades/46.avif"
    ],
    "kelly-sale-1995-wired-2020": [
      "decades/490.avif",
      "decades/538.avif",
      "decades/545.avif",
      "decades/55.avif",
      "decades/556.avif"
    ],
    "comp-ai-1996-fortnite-concerts": [
      "subjects/1242.avif",
      "decades/491.avif",
      "decades/548.avif",
      "inserts/1227.avif",
      "clippings/psychedelic-standing-figure.avif"
    ],
    "jbugden-1996-deepfakes-law": [
      "clippings/bowie-sound-and-vision.avif",
      "silhouettes/506.avif",
      "inserts/1229.avif",
      "clippings/max-headroom.avif"
    ],
    "sandberg-1997-post-ironic-memes": [
      "clippings/magenta-machine-portrait.avif",
      "plates/2314.avif",
      "nasa/N19.avif",
      "plates/2438.avif",
      "plates/2060.avif",
      "plates/2332.avif"
    ],
    "ken-meyering-1998-paid-gps-tracking": [
      "clippings/vr-demo-computer.avif",
      "decades/510.avif",
      "details/glove.avif",
      "plates/2135.avif"
    ],
    "hof-cyc-faq-1996-no-shortcut": [
      "subjects/585.avif",
      "plates/2330.avif",
      "plates/2305.avif",
      "subjects/2359.avif"
    ],
    "comp-ai-1995-results-before-understanding": [
      "clippings/hand-to-face-portrait.avif",
      "decades/225.avif",
      "details/wave.avif",
      "inserts/1278.avif"
    ],
    "hof-broderick-1999-retinal-displays-no-work-2025": [
      "subjects/142.avif",
      "clippings/immersive-yellow-face.avif",
      "decades/205.avif",
      "inserts/1222.avif",
      "decades/157.avif",
      "plates/2035.avif"
    ],
    "gburch-1999-remote-combat-vehicles": [
      "decades/143.avif",
      "clippings/model-aircraft.avif",
      "decades/289.avif",
      "silhouettes/1015.avif"
    ],
    "fx-mdvw": [
      "subjects/N104.avif",
      "plates/2225.avif",
      "details/terminal.avif",
      "inserts/916.avif"
    ],
    "alex-tseng-1997-brain-chips-paralysis-2027": [
      "clippings/airbrushed-electronic-face.avif",
      "plates/2226.avif",
      "details/steel.avif",
      "inserts/1265.avif"
    ],
    "fx-fygp": [
      "silhouettes/448.avif",
      "clippings/gold-orbital-diagram.avif",
      "details/console.avif",
      "inserts/915.avif"
    ],
    "riscy-business-1999-android-rights-2026": [
      "clippings/blue-suited-futurist.avif",
      "decades/126.avif",
      "decades/555.avif",
      "inserts/911.avif",
      "inserts/1130.avif"
    ],
    "mark-1998-asteroid-2028": [
      "decades/160.avif",
      "clippings/dinosaur-skeleton.avif",
      "details/volcanic.avif",
      "inserts/902.avif"
    ],
    "kurzweil-bailey-1998-2029": [
      "silhouettes/136.avif",
      "clippings/glowing-antenna-head.avif",
      "decades/326.avif",
      "inserts/1129.avif"
    ],
    "scaramouche-1999-turing-chatbots": [
      "decades/530.avif",
      "decades/117.avif",
      "plates/2376.avif",
      "inserts/1276.avif"
    ],
    "matthew-gream-1999-multimodal-ai-art": [
      "clippings/neon-collar-portrait.avif",
      "subjects/121.avif",
      "decades/153.avif",
      "inserts/1274.avif"
    ],
    "schnurr-1994-next-word-winograd": [
      "clippings/miniature-cyber-suit.avif",
      "decades/443.avif",
      "plates/2471.avif",
      "inserts/919.avif",
      "nasa/N58.avif"
    ]
  },
  "2030": {
    "lorrey-1997-us-china-taiwan-ai-race-2030": [
      "decades/320.avif",
      "decades/591.avif",
      "decades/144.avif",
      "inserts/947.avif",
      "inserts/1135.avif"
    ],
    "slashdot-ac-1999-g10-teraflops": [
      "clippings/neon-circuit-shoulder.avif",
      "clippings/computer-and-earth-ad.avif",
      "details/tunnel.avif",
      "nasa/N128.avif",
      "subjects/N130.avif"
    ],
    "max-m-1996-drone-swarm-warfare": [
      "subjects/N8.avif",
      "clippings/virtual-silhouette.avif",
      "nasa/N147.avif",
      "inserts/917.avif",
      "plates/2447.avif",
      "decades/141.avif"
    ],
    "john-grigg-1999-president-yudkowsky-2035": [
      "clippings/silver-haired-portrait-pair.avif",
      "subjects/541.avif",
      "decades/125.avif",
      "plates/2366.avif",
      "decades/108.avif",
      "plates/2145.avif"
    ],
    "fx-cybo": [
      "clippings/inked-android.avif",
      "decades/158.avif",
      "details/smoke.avif",
      "inserts/1275.avif"
    ],
    "fx-robbie": [
      "clippings/armored-robot.avif",
      "clippings/organic-machine-figure.avif",
      "details/station.avif",
      "inserts/1016.avif"
    ],
    "mikerose-1997-bt-brain-2037": [
      "decades/536.avif",
      "clippings/triangular-face.avif",
      "details/sunset.avif",
      "special/orbit114.avif",
      "decades/128.avif",
      "decades/154.avif"
    ],
    "angus-mcintyre-1994-social-alignment": [
      "plates/2360.avif",
      "clippings/ribbed-metal-egg.avif",
      "plates/2402.avif",
      "inserts/1103.avif"
    ],
    "lee-crocker-1996-ai-box": [
      "nasa/N186.avif",
      "clippings/eyes-in-dark.avif",
      "decades/595.avif",
      "inserts/939.avif",
      "inserts/1019.avif"
    ],
    "neil-harding-1995-alignment-bottleneck": [
      "clippings/spiral-eye-figure.avif",
      "clippings/red-smoke-figure.avif",
      "details/vortex.avif",
      "nasa/N103.avif"
    ],
    "yudkowsky-1998-flatworm-neural-nets": [
      "clippings/glowing-red-orb.avif",
      "decades/533.avif",
      "decades/434.avif",
      "inserts/767.avif"
    ],
    "hof-john-flynn-1995-terminator-nn": [
      "clippings/giant-insect.avif",
      "clippings/spiked-mechanical-fish.avif",
      "details/blue-moon.avif",
      "inserts/1044.avif"
    ]
  },
  "2040": {
    "vint-cerf-1999-interplanetary-net-2040": [
      "clippings/earth-and-rainbow-trails.avif",
      "decades/150.avif",
      "decades/610.avif",
      "inserts/944.avif"
    ],
    "fx-mars": [
      "nasa/N119.avif",
      "clippings/yellow-biplane.avif",
      "nasa/N97.avif",
      "inserts/927.avif",
      "pasteup/mars.avif"
    ],
    "moravec-finney-1999-ai-2040": [
      "subjects/163.avif",
      "clippings/magazine-eyes-and-planets.avif",
      "details/infinity.avif",
      "nasa/N106.avif"
    ],
    "hof-comp-ai-1995-can-nn-think-2048": [
      "clippings/earth-face.avif",
      "nasa/N121.avif",
      "decades/164.avif",
      "inserts/1268.avif"
    ],
    "collins-maxmore-1999-lifespan-2040": [
      "clippings/red-lapel-portrait.avif",
      "silhouettes/116.avif",
      "details/mountains.avif",
      "inserts/1131.avif"
    ],
    "omni-1989-10-60-hare": [
      "special/rail.avif",
      "special/westminster.avif",
      "special/orbit55.avif"
    ],
    "omni-1989-10-58-salisbury": [
      "special/pod.avif",
      "special/moscow.avif",
      "special/fly.avif",
      "special/orbit86.avif"
    ],
    "smoondog-1999-rainier-redmond-2040": [
      "decades/435.avif",
      "details/tower.avif",
      "decades/313.avif",
      "inserts/931.avif",
      "decades/148.avif",
      "plates/2231.avif"
    ],
    "omni-1989-10-60-fisher": [
      "special/habitat.avif",
      "special/bridge.avif",
      "special/orbit62.avif"
    ],
    "omni-1989-10-60-white": [
      "special/mirage.avif",
      "special/portal.avif",
      "special/toy.avif",
      "special/orbit105.avif"
    ],
    "tim-may-1994-shor-machine-2045": [
      "clippings/planetary-face.avif",
      "clippings/blue-wire-orbit.avif",
      "decades/156.avif",
      "inserts/1158.avif",
      "decades/169.avif",
      "decades/100.avif"
    ],
    "hof-john-clark-1997-crypto-kills-taxes": [
      "clippings/neon-profile.avif",
      "decades/130.avif",
      "nasa/N174.avif",
      "inserts/1009.avif"
    ],
    "lorrey-1997-shale-oil-boom": [
      "subjects/109.avif",
      "decades/124.avif",
      "details/surface.avif",
      "inserts/1141.avif"
    ],
    "hettinga-1994-demographic-transition": [
      "clippings/vector-figure.avif",
      "decades/151.avif",
      "decades/152.avif",
      "inserts/1036.avif"
    ]
  },
  "2050": {
    "yudkowsky-1998-supersaturated-2050": [
      "clippings/orbital-winged-figure.avif",
      "decades/162.avif",
      "nasa/N101.avif",
      "nasa/N184.avif",
      "nasa/N113.avif"
    ],
    "robin-hanson-1998-longevity-2050": [
      "nasa/N111.avif",
      "details/ocean.avif"
    ],
    "lee-crocker-1999-underground-cities-2050": [
      "decades/168.avif",
      "decades/609.avif",
      "nasa/N117.avif",
      "inserts/1018.avif"
    ],
    "yudkowsky-1996-sole-responsibility": [
      "clippings/yellow-orbital-craft.avif",
      "nasa/N183.avif",
      "decades/543.avif",
      "inserts/1005.avif"
    ],
    "bostrom-1999-atoms-warning": [
      "clippings/psychedelic-cover-duo.avif",
      "nasa/N43.avif",
      "nasa/N132.avif",
      "inserts/1254.avif"
    ],
    "fx-immo": [
      "clippings/white-winged-figure.avif",
      "silhouettes/165.avif",
      "details/nebula.avif",
      "nasa/N107.avif"
    ],
    "yudkowsky-1996-anti-three-laws": [
      "subjects/N109.avif",
      "nasa/N124.avif",
      "clippings/pyramid-and-sphere.avif",
      "clippings/red-and-blue-light-cones.avif",
      "plates/2403.avif",
      "pasteup/venus.avif"
    ],
    "fx-xlif": [
      "clippings/cartoon-space-traveler.avif",
      "decades/159.avif",
      "decades/114.avif",
      "nasa/N190.avif",
      "nasa/N137.avif",
      "nasa/N170.avif"
    ]
  },
  "2100": {
    "byte-1995-11-312-2100": [
      "nasa/N177.avif"
    ]
  }
};

// Foreground figures anchored to the story’s window.
const heroArt = new Set([
  "subjects/2034.avif",
  "clippings/feather-costume.avif",
  "clippings/portrait-by-amber-window.avif",
  "silhouettes/17.avif",
  "subjects/572.avif",
  "subjects/478.avif",
  "clippings/round-lens-portrait.avif",
  "subjects/1301.avif",
  "subjects/2309.avif",
  "subjects/N153.avif",
  "subjects/1302.avif",
  "subjects/2380.avif",
  "silhouettes/2203.avif",
  "silhouettes/866.avif",
  "silhouettes/15.avif",
  "clippings/mac-se30.avif",
  "clippings/purple-virtual-runner.avif",
  "subjects/N3.avif",
  "subjects/23.avif",
  "special/shades.avif",
  "silhouettes/308.avif",
  "special/robots.avif",
  "subjects/174.avif",
  "silhouettes/22.avif",
  "subjects/820.avif",
  "clippings/black-suited-space-figure.avif",
  "silhouettes/137.avif",
  "silhouettes/310.avif",
  "subjects/444.avif",
  "clippings/digital-fashion-trio.avif",
  "subjects/258.avif",
  "subjects/2032.avif",
  "subjects/539.avif",
  "subjects/460.avif",
  "silhouettes/69.avif",
  "silhouettes/122.avif",
  "subjects/2329.avif",
  "subjects/N4.avif",
  "silhouettes/334.avif",
  "clippings/blue-translucent-character.avif",
  "silhouettes/518.avif",
  "clippings/floating-cyan-portrait.avif",
  "subjects/2354.avif",
  "clippings/painted-space-shuttle.avif",
  "subjects/123.avif",
  "subjects/155.avif",
  "subjects/140.avif",
  "silhouettes/905.avif",
  "clippings/grand-piano.avif",
  "subjects/1242.avif",
  "clippings/bowie-sound-and-vision.avif",
  "clippings/magenta-machine-portrait.avif",
  "clippings/vr-demo-computer.avif",
  "subjects/585.avif",
  "subjects/373.avif",
  "subjects/142.avif",
  "clippings/orange-space-illustration.avif",
  "subjects/N104.avif",
  "clippings/blue-suited-futurist.avif",
  "clippings/airbrushed-electronic-face.avif",
  "silhouettes/136.avif",
  "clippings/neon-collar-portrait.avif",
  "clippings/hand-to-face-portrait.avif",
  "clippings/vr-cover-runner.avif",
  "clippings/miniature-cyber-suit.avif",
  "clippings/neon-circuit-shoulder.avif",
  "subjects/N8.avif",
  "clippings/silver-haired-portrait-pair.avif",
  "clippings/inked-android.avif",
  "clippings/armored-robot.avif",
  "clippings/spiral-eye-figure.avif",
  "clippings/glowing-red-orb.avif",
  "clippings/warm-shadowed-face.avif",
  "clippings/giant-insect.avif",
  "subjects/163.avif",
  "clippings/red-lapel-portrait.avif",
  "clippings/planetary-face.avif",
  "clippings/earth-face.avif",
  "clippings/neon-profile.avif",
  "clippings/violet-cyberculture-portrait.avif",
  "subjects/109.avif",
  "clippings/vector-figure.avif",
  "clippings/orbital-winged-figure.avif",
  "clippings/white-winged-figure.avif",
  "clippings/yellow-orbital-craft.avif",
  "clippings/psychedelic-cover-duo.avif",
  "subjects/N109.avif",
  "clippings/cartoon-space-traveler.avif"
]);

// Fixed spread layout seeds (even = west, odd = east; 0 = cover opener).
const placementSeeds = {
  "yakwaxx-1997-natural-language-interface": 302,
  "eagle-jones-1995-neural-art": 2,
  "omni-1995-01-12-gregg": 144,
  "mike-mccormick-1995-dead-internet": 4,
  "jorn-barger-1994-ai-idealism": 269,
  "hof-lucky-green-1996-smime-ubiquitous": 6,
  "hof-yudkowsky-1999-ebay-portals-doomed": 7,
  "hof-eugene-leitl-1999-bluetooth-obsolete": 8,
  "byte-1998-01-66-dick": 9,
  "hof-carl-feynman-1997-500mhz-wall": 10,
  "julietta-1994-smart-tv-surveillance": 11,
  "hof-zdnet-1995-vrml-3d-web": 12,
  "tim-may-1993-streaming-impossible": 13,
  "john-young-1995-cyberpoliticking-misinfo": 14,
  "mike-duvos-1994-35yo-living-with-parents": 156,
  "robin-hanson-1996-telecom-cities": 157,
  "bill-stewart-1998-airpods-wearables": 17,
  "byte-1995-11-312-netscape": 18,
  "hof-hal-finney-1998-y2k-collapse": 19,
  "bradbury-1999-genome-2000-2002": 20,
  "fx-stew": 21,
  "fx-ches": 163,
  "fx-gpssa": 164,
  "byte-1998-01-26-ed": 24,
  "fx-y2kdth": 25,
  "fx-jswins": 26,
  "fx-2ghz": 27,
  "comp-ai-nn-1996-parallel-interconnects": 28,
  "byte-1996-12-87-grove": 29,
  "byte-1996-12-86-chaum": 30,
  "hal-finney-1999-counter-2003": 31,
  "mitchell-porter-1997-nanotech-2005": 32,
  "ihateeverybody-1999-psychohistory-2005-2035": 174,
  "fx-chks": 175,
  "fx-picf": 35,
  "fx-ipv6": 36,
  "fx-appl": 37,
  "comp-ai-1997-globenet-cancan-bots-2006": 38,
  "phil-goetz-1997-3d-mmos": 39,
  "hof-paul-hughes-1998-fuel-cells-holographic-storage": 40,
  "byte-1996-04-46-john": 41,
  "byte-1996-12-86-andreessen": 42,
  "omni-1987-01-38-gates": 43,
  "mikerose-1997-health-monitors-robot-cats-underground-cities": 44,
  "omni-1987-01-40-verna": 45,
  "omni-1987-01-40-leary": 46,
  "yudkowsky-1999-jan-8-2008-script": 189,
  "yudkowsky-1999-multicore-ai-coding": 49,
  "comp-ai-nn-1996-zoom-wfh-detox": 50,
  "frankie-1999-tech-wealth-concentration": 192,
  "comp-ai-1994-mouse-2010-human-2030": 52,
  "adam-back-1998-china-bypass-democracy": 53,
  "saige-1999-congress-bans-ai-2010-2030": 54,
  "hal-finney-1999-sliding-timelines-2020": 55,
  "hof-j05h-1999-optic-nerve-2010": 197,
  "fx-canc": 57,
  "fx-pfol": 58,
  "fx-port": 59,
  "fx-fack": 60,
  "fx-cars": 202,
  "mike-linksvayer-1998-iot-insecurity": 62,
  "hof-riscy-2011-internet-collapse-ipv7": 63,
  "bradbury-1999-gate-oxide-2012": 205,
  "billy-brown-1999-realtime-3d-2012": 65,
  "max-m-1996-indie-3d-movies": 66,
  "ian-goddard-1997-ssi-2014": 68,
  "sterling-1993-global-net-2015": 69,
  "comp-ai-nn-1996-petaflops-2015": 211,
  "byte-1996-04-46-tom": 212,
  "sasha-chislenko-1999-reading-poetry-2015": 213,
  "fx-tran": 73,
  "fx-nokb": 74,
  "fx-farm": 75,
  "sandberg-1997-walking-offices-2017": 76,
  "hof-skepticphilosopher-1999-worldcom-buys-microsoft": 218,
  "hof-yudkowsky-1999-collab-filtering-kills-marketing": 219,
  "hof-enry-1999-dragon-dictate": 220,
  "lyle-burkhead-1996-copland-vs-agi-2020": 80,
  "larry-klaes-1999-leo-stagnation-rockets": 81,
  "fx-goch": 82,
  "fx-vbkt": 83,
  "fx-gdna": 84,
  "omni-1995-01-9-steve": 85,
  "gburch-1999-music-next-25-years": 86,
  "comp-ai-1996-fortnite-concerts": 87,
  "jbugden-1996-deepfakes-law": 88,
  "sandberg-1997-post-ironic-memes": 89,
  "ken-meyering-1998-paid-gps-tracking": 90,
  "hof-cyc-faq-1996-no-shortcut": 91,
  "comp-ai-1997-kurzweil-vs-minsky-2025": 92,
  "hof-broderick-1999-retinal-displays-no-work-2025": 93,
  "gburch-1999-remote-combat-vehicles": 94,
  "fx-moon": 95,
  "fx-mdvw": 237,
  "fx-fygp": 97,
  "riscy-business-1999-android-rights-2026": 98,
  "alex-tseng-1997-brain-chips-paralysis-2027": 240,
  "mark-1998-asteroid-2028": 241,
  "kurzweil-bailey-1998-2029": 101,
  "scaramouche-1999-turing-chatbots": 102,
  "matthew-gream-1999-multimodal-ai-art": 103,
  "comp-ai-1995-results-before-understanding": 104,
  "schnurr-1994-next-word-winograd": 246,
  "lorrey-1997-us-china-taiwan-ai-race-2030": 107,
  "slashdot-ac-1999-g10-teraflops": 108,
  "max-m-1996-drone-swarm-warfare": 109,
  "john-grigg-1999-president-yudkowsky-2035": 110,
  "fx-cybo": 111,
  "fx-robbie": 112,
  "mikerose-1997-bt-brain-2037": 113,
  "angus-mcintyre-1994-social-alignment": 114,
  "neil-harding-1995-alignment-bottleneck": 115,
  "lee-crocker-1996-ai-box": 116,
  "yudkowsky-1998-flatworm-neural-nets": 258,
  "hof-john-flynn-1995-terminator-nn": 261,
  "vint-cerf-1999-interplanetary-net-2040": 120,
  "moravec-finney-1999-ai-2040": 121,
  "collins-maxmore-1999-lifespan-2040": 122,
  "smoondog-1999-rainier-redmond-2040": 123,
  "fx-mars": 124,
  "tim-may-1994-shor-machine-2045": 266,
  "hof-comp-ai-1995-can-nn-think-2048": 126,
  "hof-john-clark-1997-crypto-kills-taxes": 409,
  "david-musick-1997-internet-kills-dogma": 269,
  "lorrey-1997-shale-oil-boom": 552,
  "hettinga-1994-demographic-transition": 553,
  "yudkowsky-1998-supersaturated-2050": 131,
  "robin-hanson-1998-longevity-2050": 132,
  "lee-crocker-1999-underground-cities-2050": 133,
  "fx-immo": 134,
  "yudkowsky-1996-sole-responsibility": 135,
  "yudkowsky-1996-anti-three-laws": 136,
  "bostrom-1999-atoms-warning": 137,
  "fx-xlif": 138,
  "byte-1995-11-312-2100": 139,
  "omni-1987-01-94-selzer": 192,
  "bowie-1999-alien-life-form": 0,
  "carmack-1997-multicore-plan": 301,
  "wei-dai-1998-bmoney": 303,
  "guido-1999-cp4e": 47,
  "collins-1999-genomics-2010": 67,
  "myhrvold-1997-petabytes-2010": 314,
  "lecun-bengio-1998-learning": 312,
  "marcus-1998-eliminative-connectionism": 313,
  "negroponte-1995-being-digital-2020": 321,
  "kelly-sale-1995-wired-2020": 322
};
