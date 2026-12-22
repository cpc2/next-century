// Two adjacent stories share a single illustrated field. The order here is
// the paste-up order, independent of the reading order in print/issue.js.
// Each piece specifies its file index, centre, box, angle and paper shape.
const features = (() => {
  const layouts = [
    ...pasteups,
    {
      name:'tube', stories:['julietta-1994-smart-tv-surveillance','hof-zdnet-1995-vrml-3d-web'],
      pieces:[
        [7,54,49,121,131,-7,'bleed'],[1,14,71,34,64,-9,'rip'],[6,80,22,48,53,8,'rip'],
        [8,88,82,44,63,12,'disc'],[3,14,36,38,61,7,'disc'],[4,68,2,35,52,-7,'rip'],
        [0,18,80,42,37,2],[5,80,21,17,40,-15],[2,50,51,43,91,5,'cut television']
      ]
    },
    {
      name:'play', stories:['byte-1996-12-87-faggin','omni-1987-01-40-stats'],
      pieces:[
        [5,51,50,116,132,9,'bleed'],[3,21,76,45,53,-5,'rip'],[4,83,22,34,49,8,'rip'],
        [1,51,43,40,86,-7,'disc'],[2,69,75,14,65,8,'strip'],[0,39,83,24,33,7,'mac-toy']
      ]
    },
    {
      name:'dream', stories:['omni-1987-01-38-gates','omni-1987-01-94-byrne'],
      pieces:[
        [3,50,55,110,150,0,'bleed'],[1,14,74,45,78,8,'rip'],[5,80,26,56,71,-8,'rip'],
        [6,12,15,32,55,8,'disc'],[0,49,46,36,90,4,'arch'],[4,51,60,46,57,-13,'dreamer'],
        [2,64,15,20,36,15,'disc']
      ]
    },
    {
      name:'weekend', stories:['omni-1987-01-40-leary','frankie-1999-tech-wealth-concentration'],
      pieces:[
        [5,46,73,125,104,4,'bleed'],[2,30,30,67,86,-8,'rip'],[1,82,22,42,54,8,'disc'],
        [6,14,83,45,66,8,'rip'],[3,76,90,59,46,-7,'rip'],[0,17,79,31,45,-8],[4,50,51,40,90,4]
      ]
    },
    {
      name:'speech', stories:['fx-tran','fx-nokb'],
      pieces:[
        [2,43,39,120,143,6,'bleed'],[3,18,70,43,64,-7,'rip'],[6,82,9,38,49,9,'disc'],
        [5,73,53,43,96,11],[0,50,50,41,95,-5],[1,48,78,22,16,-6,'disc'],[4,24,86,29,42,4],
        [7,13,75,22,46,-8,'rip']
      ]
    },
    {
      name:'stage', stories:['comp-ai-1996-fortnite-concerts','jbugden-1996-deepfakes-law'],
      pieces:[
        [2,55,59,133,134,8,'bleed'],[3,28,21,59,76,-14,'disc'],[7,82,74,50,80,9,'rip'],
        [1,15,79,31,66,7,'disc'],[4,78,48,33,96,12],[5,53,50,42,92,-5],[8,89,20,21,38,5],
        [0,26,85,35,63,3],[6,64,66,22,76,-10]
      ]
    },
    {
      name:'steel', stories:['fx-cybo','fx-robbie'],
      pieces:[
        [2,46,50,125,130,-6,'bleed'],[7,18,70,40,62,-8,'rip'],[1,79,15,49,76,-9,'disc'],
        [6,29,102,64,77,10,'rip'],[3,86,52,36,94,5,'rip'],[5,93,32,16,63,-7],
        [0,49,53,45,114,0,'android'],[4,20,86,27,39,-5]
      ]
    },
    {
      name:'transit', stories:['omni-1989-10-60-hare','omni-1989-10-58-salisbury'],
      pieces:[
        [5,51,39,116,139,8,'bleed'],[1,19,73,45,54,6,'rip'],[2,80,6,57,79,5,'disc'],
        [4,88,46,24,50,-6,'cathedral'],[3,50,40,40,78,-13,'arch'],
        [0,39,94,85,57,-4,'rip'],[6,74,16,27,51,17]
      ]
    },
    {
      name:'museum', stories:['omni-1989-10-60-fisher','omni-1989-10-60-white'],
      pieces:[
        [3,51,48,117,127,-5,'bleed'],[1,19,77,41,57,-9,'rip'],[6,73,19,58,66,5,'disc'],
        [0,21,85,30,56,8,'disc'],[5,87,17,22,67,8,'arch'],[2,48,47,44,91,0,'disc'],
        [4,50,51,47,99,0,'portal']
      ]
    },
    {
      name:'eden', stories:['robin-hanson-1998-longevity-2050','lee-crocker-1999-underground-cities-2050'],
      pieces:[
        [1,50,44,114,139,-7,'bleed'],[3,15,29,46,74,8,'rip'],[4,84,83,48,69,8,'disc'],
        [5,15,78,42,53,-7,'rip'],[0,50,59,61,100,0,'arch'],[2,52,36,55,111,12,'ship']
      ]
    }
  ];
  const back = {
    name:'return', files:['orbit116.avif','orbit76.avif','orbit104.avif','visage.avif','orbit8.avif','orbit101.avif'].map(file=>'special/'+file),
    pieces:[
      [0,50,66,100,100,0,'bleed'],[1,12,26,37,48,9,'disc'],[2,88,28,46,68,-11,'disc'],
      [3,50,25,53,77,0,'face'],[4,49,86,49,67,-21,'drift'],[5,86,76,16,17,-8,'stamp']
    ]
  };
  const byStory = new Map(layouts.flatMap(scene=>scene.stories.map(id=>[id,scene])));
  const library = new Map([[back.name,back],...layouts.map(scene=>[scene.name,scene])]);
  const mount = watchArt(target=>{
        if(target.childElementCount)return;
      const scene=library.get(target.dataset.scene);
      const {files,pieces}=scene;
      for(const [i,x,y,w,h,angle,shape='cut'] of pieces){
        const image=new Image();
        image.dataset.piece=i;
        image.alt='';
        image.decoding='auto';
        image.className=shape;
        image.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;--turn:${angle}deg`;
        dress(image,files[i]);
        target.append(image);
      }
      layScraps(target,scene.name);
      const backing=target.parentElement.querySelector('.backing');
      if(backing)layScraps(backing,scene.name+' backing');
      finishPasteup(target,scene);
      tuckPieces(target,scene.name);
  },target=>{
      if(!target.childElementCount)return;
      target.replaceChildren();
      target.parentElement.querySelector('.backing')?.replaceChildren();
  });
  function illustration(scene,parent){
    const art=document.createElement('div');
    art.className='illustration';
    art.setAttribute('aria-hidden','true');
    art.dataset.scene=scene.name;
    parent.append(art);
    mount.observe(art);
  }
  function add(scene,item,spread,era){
    if(item.id===scene.stories[0]){
      const group=document.createElement('div');
      group.className='duet '+scene.name+(pasteups.includes(scene)?' feature':'');
      scene.files=scene.stories.flatMap(id=>issue[item.decade][id]);
      // On phones the two letters stand above and below the picture, over torn pages.
      const backing=document.createElement('div');
      backing.className='backing';
      backing.setAttribute('aria-hidden','true');
      group.append(spread,backing);
      illustration(scene,group);
      era.append(group);
    }else{
      era.lastElementChild.append(spread);
    }
  }
  illustration(back,document.querySelector('.back-cover'));
  return {byStory,add};
})();