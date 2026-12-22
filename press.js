// Begin loading before the artwork reaches the viewport. Keep it a little
// longer on the way out so short reversals don't repeatedly rebuild the scene.
function watchArt(load,unload) {
  const close=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) load(entry.target);
  },{rootMargin:'135% 0px'});
  const far=new IntersectionObserver(entries=>{
    for(const entry of entries) if(!entry.isIntersecting) unload(entry.target);
  },{rootMargin:'205% 0px'});
  return {observe(node){close.observe(node);far.observe(node)}};
}

// Payout scales from the original FX claim sheets. Price is in cents.
function fxScale(symbol,p){
  if(symbol==='Mars'||symbol==='FyGP')return p===0?'2000 or earlier':p===100?'2100 or later':String(2000+p);
  if(symbol!=='2GHz')return '';
  if(p===0)return 'Nov 2010 or later';
  if(p===100)return 'by Feb 2000';
  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  if(p>70){
    const step=100-p,m=step%6*2;
    return months[m]+'–'+months[m+1]+' '+(2000+Math.floor(step/6));
  }
  return months[(70-p)%12]+' '+(2005+Math.floor((70-p)/12));
}

function tradingDesk(card,symbol,svg,trades,x,y,day){
  const n=trades.length, ticker=card.querySelector('.ticker'),left=ticker.firstChild,right=ticker.lastChild;
  const summary=n.toLocaleString('en-US')+(n===1?' trade':' trades');
  const scale=fxScale(symbol,trades[n-1][1])!=='';
  const note=element('div','','scale-note');
  if(scale)card.append(note);
  svg.setAttribute('role','slider');
  svg.setAttribute('tabindex','0');
  svg.setAttribute('aria-valuemin','1');
  svg.setAttribute('aria-valuemax',String(n));
  svg.setAttribute('aria-label',symbol+' · '+summary+' · Left and right arrows to inspect trades');
  svg.insertAdjacentHTML('beforeend','<g class="sight" visibility="hidden"><path/><circle r="5.6"/></g>');
  const sight=svg.lastChild;
  let index=n-1;
  function show(i,active=true){
    index=Math.max(0,Math.min(n-1,i));
    const [t,p]=trades[index],stamp=day(t);
    const label=fxScale(symbol,p);
    left.textContent=active?stamp:summary;
    right.textContent=(active?'':'Last trade ')+p+'¢';
    if(scale)note.textContent=(symbol==='2GHz'?'Earlier delivery pays more. ':'1¢ per year after 2000. ')+p+'¢ = '+label;
    svg.setAttribute('aria-valuenow',index+1);
    svg.setAttribute('aria-valuetext',stamp+', '+p+' cents'+(label?', '+label:''));
    sight.setAttribute('visibility',active?'visible':'hidden');
    if(!active)return;
    const a=x(t),b=y(p);
    sight.firstChild.setAttribute('d','M44 '+b+'H458M'+a+' 13V161');
    sight.lastChild.setAttribute('cx',a);
    sight.lastChild.setAttribute('cy',b);
  }
  function inspect(e){
    const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    // Nearest trade day, then nearest price on days with multiple trades.
    let best=0,dist=Infinity;
    for(let i=0;i<n;i++){
      const d=Math.abs(x(trades[i][0])-pt.x);
      if(d>dist)break;
      if(d<dist||Math.abs(y(trades[i][1])-pt.y)<=Math.abs(y(trades[best][1])-pt.y))best=i;
      dist=d;
    }
    show(best);
  }
  svg.addEventListener('keydown',e=>{
    const keys={ArrowLeft:index-1,ArrowRight:index+1,ArrowDown:index-1,ArrowUp:index+1,
      PageDown:index-10,PageUp:index+10,Home:0,End:n-1,Escape:n-1};
    if(!Object.hasOwn(keys,e.key))return;
    e.preventDefault();
    show(keys[e.key],e.key!=='Escape');
  });
  svg.addEventListener('pointerdown',e=>{svg.focus({preventScroll:true});inspect(e)});
  svg.addEventListener('pointermove',inspect);
  svg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(n-1,false)});
  svg.addEventListener('pointercancel',()=>show(n-1,false));
  svg.addEventListener('blur',()=>show(n-1,false));
  show(n-1,false);
}