// Clippings that end in a straight cut sit behind a neighbouring picture or window. Each rule
// moves one picture onto the cut edge of a host and keeps it registered there at every width,
// because the position comes from the host's rendered box rather than from the row.
//   move   the picture to move, named as in print/issue.js
//   on     the host: a picture, 'window' (the story's window), 'window2' (the second letter
//          of a shared spread), or 'next' (the window of the following spread)
//   at     the point of the host, in percent of the host's picture, rotating with it
//   from   the point of the moved picture placed there (default its centre)
//   turn   degrees added to the host's angle;  z  the moved picture's layer
//   A rule with only move and z changes the layer of a picture that stays where it is.
//   scale  resizes the moved picture, or fit sizes its width to that many host widths
//          (fitH sizes its height to that many host heights);  where  'desktop', 'phone' or 'all' (default)
const tucks = {
  'collins-maxmore-1999-lifespan-2040':[
    {move:'inserts/1131.avif',on:'clippings/red-lapel-portrait.avif',from:[50,4],at:[50,60],fit:1.3,turn:-5,z:12},
    {move:'silhouettes/116.avif',on:'clippings/red-lapel-portrait.avif',at:[41,-3],fit:0.62,turn:-12,z:12}],
  'yudkowsky-1999-jan-8-2008-script':[
    {move:'inserts/753.avif',on:'subjects/174.avif',from:[96,50],at:[8,50],fitH:1.15,turn:-2,z:12},
    {move:'decades/74.avif',on:'subjects/174.avif',from:[50,96],at:[28,8],fit:0.8,turn:2,z:12},
    {move:'inserts/1206.avif',on:'clippings/silver-hair-and-circuit.avif',from:[50,4],at:[50,78],fit:1.3,turn:3,z:12}],
  'omni-1987-01-94-selzer':[
    {move:'decades/36.avif',on:'subjects/820.avif',from:[50,4],at:[50,86],fit:1.35,turn:-2,z:12},
    {move:'inserts/761.avif',on:'subjects/820.avif',from:[96,50],at:[6,58],fitH:1,turn:2,z:12},
    {move:'decades/84.avif',on:'subjects/820.avif',from:[4,50],at:[94,46],fitH:0.55,turn:-2,z:12}],
  'fx-picf':[
    {move:'decades/222.avif',on:'silhouettes/866.avif',from:[50,4],at:[50,74],fit:1.3,turn:-3,z:12}],
  'tim-may-1994-shor-machine-2045':[
    {move:'inserts/1158.avif',on:'clippings/planetary-face.avif',from:[4,50],at:[95,50],fitH:1.15,turn:-2,z:12},
    {move:'decades/156.avif',on:'clippings/planetary-face.avif',at:[-20,36],fitH:0.95,z:12}],
  'yudkowsky-1998-supersaturated-2050':[
    {move:'decades/162.avif',on:'clippings/orbital-winged-figure.avif',from:[54,96],at:[42,30],fit:1.16,turn:-2,z:12,where:'desktop'},
    {move:'decades/162.avif',on:'clippings/orbital-winged-figure.avif',from:[54,96],at:[26,30],fit:1.02,turn:-2,z:12,where:'phone'}],
  'adam-back-1998-china-bypass-democracy':[
    {move:'inserts/1218.avif',on:'silhouettes/16.avif',from:[50,4],at:[50,58],fit:1.3,turn:4,z:12}],
  'john-grigg-1999-president-yudkowsky-2035':[
    {move:'decades/125.avif',on:'clippings/silver-haired-portrait-pair.avif',from:[50,4],at:[50,84],fit:1.2,turn:-3,z:12},
    {move:'plates/2366.avif',on:'subjects/541.avif',from:[50,4],at:[50,70],fit:1.3,turn:4,z:12}],
  'ian-goddard-1997-ssi-2014':[
    {move:'silhouettes/301.avif',on:'subjects/539.avif',at:[45,96],fit:1.7,turn:-4,z:12},
    {move:'inserts/1048.avif',on:'clippings/monochrome-meeting-illustration.avif',at:[6,94],fit:1.1,turn:40,z:12}],
  'sandberg-1997-post-ironic-memes':[
    {move:'plates/2438.avif',on:'clippings/magenta-machine-portrait.avif',from:[50,4],at:[50,84],fit:1.25,turn:-2,z:12},
    {move:'plates/2314.avif',on:'clippings/magenta-machine-portrait.avif',from:[50,96],at:[50,9],fit:1.25,turn:2,z:11}],
  'jorn-barger-1994-ai-idealism':[
    {move:'inserts/1272.avif',on:'clippings/violet-cyberculture-portrait.avif',from:[50,4],at:[50,70],fit:1.3,turn:-7,z:12},
    {move:'silhouettes/450.avif',on:'clippings/violet-cyberculture-portrait.avif',at:[30,2],fit:0.35,turn:-70,z:12}],
  'byte-1998-01-26-ed':[
    {move:'inserts/1303.avif',on:'subjects/2169.avif',from:[96,50],at:[13,50],fitH:1.3,turn:-2,z:12}],
  'matthew-gream-1999-multimodal-ai-art':[
    {move:'inserts/1274.avif',on:'subjects/121.avif',at:[6,8],fit:1.1,turn:-45,z:11},
    {move:'decades/153.avif',on:'clippings/neon-collar-portrait.avif',from:[50,4],at:[50,86],fit:1.25,turn:2,z:12}],
  'gburch-1999-music-next-25-years':[
    {move:'inserts/1023.avif',on:'silhouettes/553.avif',from:[50,4],at:[50,80],fit:1.25,turn:-3,z:12},
    {move:'clippings/grand-piano.avif',on:'silhouettes/553.avif',at:[40,-6],fit:0.75,turn:-8,z:12},
    {move:'decades/559.avif',on:'silhouettes/1114.avif',from:[50,4],at:[50,64],fit:1.4,turn:5,z:12}],
  'hof-yudkowsky-1999-collab-filtering-kills-marketing':[
    {move:'decades/500.avif',on:'silhouettes/518.avif',from:[50,4],at:[50,85],fit:1.25,turn:-3,z:12}],
  'fx-farm':[
    {move:'silhouettes/334.avif',on:'window',from:[95,55],at:[3,40],where:'desktop'},
    {move:'decades/430.avif',on:'silhouettes/334.avif',from:[50,4],at:[50,76],fit:1.3,turn:3,z:12},
    {move:'details/lab.avif',on:'silhouettes/334.avif',from:[50,97],at:[42,9],fit:1.15,turn:-3,z:11},
    {move:'silhouettes/932.avif',on:'decades/430.avif',from:[95,50],at:[5,30],fitH:0.45,turn:4}],
  'max-m-1996-drone-swarm-warfare':[
    {move:'inserts/917.avif',on:'clippings/virtual-silhouette.avif',from:[50,4],at:[50,86],fit:1.2,turn:-2,z:12}],
  'hof-yudkowsky-1999-ebay-portals-doomed':[
    {move:'inserts/804.avif',on:'clippings/portrait-by-amber-window.avif',from:[50,4],at:[50,86],fit:1.2,turn:3,z:12}],
  'riscy-business-1999-android-rights-2026':[
    {move:'inserts/1130.avif',on:'clippings/blue-suited-futurist.avif',from:[50,4],at:[50,62],fit:1.3,turn:-4,z:12}],
  'phil-goetz-1997-3d-mmos':[
    {move:'inserts/1225.avif',on:'subjects/N3.avif',at:[4,96],fit:0.9,turn:40,z:12}],
  'fx-goch':[
    {move:'decades/542.avif',on:'subjects/123.avif',from:[50,96],at:[50,9],fit:1.2,turn:-2,z:10}],
  'neil-harding-1995-alignment-bottleneck':[
    {move:'nasa/N103.avif',on:'clippings/red-smoke-figure.avif',from:[50,4],at:[50,88],fit:1.2,turn:-3,z:12}],
  oracle:[
    {move:'inserts/1278.avif',on:'clippings/hand-to-face-portrait.avif',from:[50,4],at:[50,88],fit:1.1,turn:-3,z:12},
    {move:'decades/225.avif',on:'clippings/hand-to-face-portrait.avif',from:[50,96],at:[50,22],fit:1.05,turn:2,z:12},
    {move:'plates/2305.avif',z:13}],
  roam:[
    {move:'decades/14.avif',on:'clippings/digital-fashion-trio.avif',from:[96,50],at:[8,52],fitH:0.5,turn:3,z:12},
    {move:'decades/201.avif',on:'clippings/digital-fashion-trio.avif',from:[3,45],at:[93,40],fitH:0.55,turn:-4,z:12}],
  requiem:[
    {move:'plates/2069.avif',on:'subjects/1301.avif',from:[50,4],at:[50,84],fit:1.2,turn:-3,z:12}],
  ballot:[
    {move:'decades/214.avif',on:'subjects/226.avif',from:[4,50],at:[92,55],fitH:0.9,turn:-3,z:12}],
  stage:[
    {move:'clippings/max-headroom.avif',on:'clippings/bowie-sound-and-vision.avif',at:[88,80],fit:0.6,turn:9,z:12,where:'phone'},
    {move:'inserts/1229.avif',on:'clippings/psychedelic-standing-figure.avif',from:[50,4],at:[50,84],fit:1.2,turn:3,z:12}],
  thinkers:[
    {move:'subjects/163.avif',on:'window',from:[50,24],at:[55,97],turn:12},
    {move:'inserts/1268.avif',on:'subjects/163.avif',at:[6,95],fit:1.2,turn:40,z:12},
    {move:'nasa/N121.avif',on:'clippings/magazine-eyes-and-planets.avif',from:[50,96],at:[50,15],fit:0.9,turn:2,z:12}],
  conscience:[
    {move:'decades/595.avif',on:'clippings/ribbed-metal-egg.avif',from:[96,50],at:[7,50],fitH:0.9,turn:-3,z:12},
    {move:'inserts/1103.avif',on:'clippings/ribbed-metal-egg.avif',from:[50,96],at:[50,7],fit:1.05,turn:2,z:12},
    {move:'plates/2402.avif',on:'clippings/ribbed-metal-egg.avif',from:[4,50],at:[95,32],fitH:0.6,turn:-3,z:12}],
  eternity:[
    {move:'nasa/N124.avif',on:'clippings/white-winged-figure.avif',from:[50,96],at:[50,45],fit:0.75,turn:-4,z:12},
    {move:'plates/2403.avif',on:'clippings/white-winged-figure.avif',from:[50,4],at:[50,72],fit:0.75,turn:3,z:12}],
  speech:[
    {move:'plates/2030.avif',on:'subjects/2329.avif',from:[4,50],at:[94,50],fitH:0.9,turn:-3,z:12}],
  'fx-ipv6':[{move:'inserts/763.avif',on:'silhouettes/15.avif',at:[95,74],turn:-52,z:12,scale:1.4}],
};

const tuckMedia = matchMedia('(min-width:721px)');
function tuckPieces(layer,key){
  const rules = tucks[key];
  if(!rules) return;
  const group = layer.closest('.duet,.spread') || layer;
  const host = name => {
    if(name.startsWith('window')) return group.querySelectorAll('article')[name==='window2'?1:0];
    if(name==='next') return group.nextElementSibling?.querySelector('article');
    return layer.querySelector(`img[src="print/${name}"]`);
  };
  // Viewport position of the box point (u,v), after transform and translate.
  function frame(el){
    const cs = getComputedStyle(el), m = new DOMMatrix(cs.transform==='none'?undefined:cs.transform);
    // Leave out the margin that holds a printed shadow: measure the picture itself.
    const [px=1,py=px] = (el.style.getPropertyValue('--pad')||'1').split(',').map(Number);
    m.a/=px; m.b/=px; m.c/=py; m.d/=py;
    const [tx=0,ty=0] = cs.translate==='none' ? [] : cs.translate.split(' ').map(parseFloat);
    const parent = el.offsetParent.getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    const ox = parent.left+el.offsetParent.clientLeft+el.offsetLeft+w/2, oy = parent.top+el.offsetParent.clientTop+el.offsetTop+h/2;
    // A contained picture fills only part of its box: measure the picture itself.
    let cw = w, ch = h, cx = 0, cy = 0;
    if(el.naturalWidth && /contain|scale-down/.test(cs.objectFit)){
      const k = Math.min(w/el.naturalWidth, h/el.naturalHeight);
      cw = el.naturalWidth*k; ch = el.naturalHeight*k;
      const [px='50%',py='50%'] = cs.objectPosition.split(' ');
      cx = (w-cw)*parseFloat(px)/100; cy = (h-ch)*parseFloat(py)/100;
    }
    const k = cs.scale==='none' ? 1 : parseFloat(cs.scale);
    const at = (u,v) => [ox+k*(m.a*(u-w/2)+m.c*(v-h/2)+m.e)+tx, oy+k*(m.b*(u-w/2)+m.d*(v-h/2)+m.f)+ty];
    return {w:cw,h:ch,size:k*Math.hypot(m.a,m.b),angle:Math.atan2(m.b,m.a)*180/Math.PI,at:(u,v)=>at(cx+u,cy+v)};
  }
  function place(){
    const desktop = tuckMedia.matches;
    for(let {move:file,on:hostName,at:[x,y]=[50,50],from:[fx,fy]=[50,50],turn=0,z,where='all',scale,fit,fitH} of rules){
      const moved = host(file), base = hostName && host(hostName);
      if(!moved || (hostName && !base)) continue;
      const here = r => !r.where || r.where==='all' || (r.where==='desktop')===desktop;
      // A picture may have one rule for desktop and one for phones: the other one leaves it alone.
      if(!here({where}) && rules.some(r=>r.move===file && here(r))) continue;
      // Start from the composition's own placement each time.
      const props = ['left','top','--a','--turn','z-index','scale'];
      moved.tuckOwn ??= props.map(p=>[p,moved.style.getPropertyValue(p),moved.style.getPropertyPriority(p)]);
      for(const [p,v,pri] of moved.tuckOwn) v ? moved.style.setProperty(p,v,pri) : moved.style.removeProperty(p);
      if(!here({where})) continue;
      if(!hostName){ moved.style.setProperty('z-index',z,'important'); continue; }
      if(!moved.offsetWidth || !base.offsetWidth) continue;
      const hf = frame(base), angle = hf.angle+turn;
      moved.style.setProperty('--a',angle+'deg','important');
      moved.style.setProperty('--turn',angle+'deg','important');
      const own = frame(moved);
      if(fit) scale = fit*hf.w*hf.size/(own.w*own.size);
      if(fitH) scale = fitH*hf.h*hf.size/(own.h*own.size);
      if(scale) moved.style.setProperty('scale',scale,'important');
      const [px,py] = hf.at(hf.w*x/100,hf.h*y/100);
      const mf = frame(moved), [cx,cy] = mf.at(mf.w*fx/100,mf.h*fy/100);
      moved.style.setProperty('left',(moved.offsetLeft+px-cx)+'px','important');
      moved.style.setProperty('top',(moved.offsetTop+py-cy)+'px','important');
      if(z!==undefined) moved.style.setProperty('z-index',z,'important');
    }
  }
  for(const img of layer.querySelectorAll('img')) if(!img.complete) img.addEventListener('load',place,{once:true});
  if(!layer.tuckWatch){
    layer.tuckWatch = new ResizeObserver(()=>requestAnimationFrame(place));
    layer.tuckWatch.observe(layer);
    tuckMedia.addEventListener('change',place);
  }
  place();
}
