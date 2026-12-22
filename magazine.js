const archive = window.RETRO90S_DATA.items.concat(printForecasts);

const sections = {
  cypherpunks: 'Cypherpunks', extropians: 'Extropians', usenet: 'Usenet',
  slashdot: 'Slashdot', 'foresight-exchange': 'Foresight Exchange',
  byte: 'BYTE', omni: 'OMNI', bbc: 'BBC Newsnight', wired: 'WIRED',
  ieee: 'Proceedings of the IEEE', nejm: 'NEJM', cogpsych: 'Cognitive Psychology',
  darpa: 'CNRI / DARPA', acm: 'ACM ’97', plan: '.plan'
};
const $ = id => document.getElementById(id);
const number = n => String(n).padStart(3, '0');
const date = new Intl.DateTimeFormat('en-US', {month:'short', day:'numeric', year:'numeric', timeZone:'UTC'});
const issueDate = new Intl.DateTimeFormat('en-US', {month:'long',year:'numeric',timeZone:'UTC'});
const dateLine = item => item.kind==='print' ?
  sections[item.source]+' · '+issueDate.format(new Date(item.date_written)) :
  date.format(new Date(item.date_written)) + '  /  ' + sections[item.source];
const eraLabel = year => year==='2100' ? year : year+'s';


function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function excerpt(item) {
  if (item.kind === 'fx') return item.title;
  const text = item.quote.trim().replace(/\s+/g,' ');
  if (passages[item.id]) {
    const [opening, ending, resume] = passages[item.id];
    const start = text.indexOf(opening);
    const stop = text.indexOf(ending,start);
    if (start >= 0 && stop >= start) {
      const excerpt=text.slice(start,stop+ending.length);
      if(!resume)return excerpt;
      const continuation=text.indexOf(resume,stop+ending.length);
      if(continuation!==-1)return excerpt+' […] '+text.slice(continuation);
    }
  }
  return text;
}


const chapters = {
  1990: cover.lines.join(" "),
  ...plates.titles,
  2100: 'The Last Word'
};
const designs = {
  cypherpunks:'mail', extropians:'mac', usenet:'news',
  slashdot:'thread', 'foresight-exchange':'market', byte:'byte', omni:'omni',
  bbc:'bbc', wired:'wired', ieee:'paper', nejm:'paper', cogpsych:'paper',
  darpa:'paper', acm:'paper', plan:'plan'
};
const byId = new Map(archive.map(item => [item.id,item]));
const pages = Object.entries(issue).flatMap(([decade,entries]) =>
  Object.keys(entries).map(id => ({...byId.get(id),decade})));


function setPassage(node,item,text) {
  const words = emphasis[item.id];
  const start = words ? text.indexOf(words) : -1;
  if (start < 0) {
    node.textContent = text;
    return;
  }
  node.replaceChildren(text.slice(0,start),element('strong',words),text.slice(start+words.length));
}

function portraitOf(item) {
  const file = {
    'Eliezer S. Yudkowsky':'eliezer-cutout.avif','Hal Finney':'finney.avif',
    'Timothy Leary':'leary.avif','Bill Gates':'gates.avif','David Byrne':'byrne.avif',
    'Tony Verna':'verna.avif','Marc Andreessen':'andreessen.avif','Andrew S. Grove':'grove.avif',
    'Federico Faggin':'faggin.avif','David Chaum':'chaum.avif',
    'David Bowie':'bowie.avif','John Carmack':'carmack.avif',
    'Francis S. Collins':'collins.avif','Guido van Rossum':'guido.avif',
    'Yann LeCun, Léon Bottou, Yoshua Bengio & Patrick Haffner':'lecun.avif',
    'Gary F. Marcus':'marcus.avif','Nathan Myhrvold':'myhrvold.avif',
    'Nicholas Negroponte':'negroponte.avif','Kevin Kelly':'kelly.avif'
  }[item.author.split(' <')[0]];
  if (!file) return;
  const photo = new Image();
  photo.className='byline-photo';
  photo.alt='';
  photo.src='print/people/'+file;
  return photo;
}

function printQuote(card,item) {
  const mast = element('div','','folio');
  const logo = new Image();
  logo.src='print/people/'+item.source+'.svg';
  logo.alt=sections[item.source];
  mast.append(logo,
    element('span',issueDate.format(new Date(item.date_written))));
  const quote=element('blockquote','');
  setPassage(quote,item,'“'+item.quote+'”');
  const portrait=portraitOf(item);
  if(portrait) quote.prepend(portrait);
  card.append(mast,quote,
    element('div',item.author,'credit'),element('cite',item.subject));
}

function quoteSheet(card,item,style) {
  const full = item.quote.trim().replace(/\s+/g,' ');
  const brief = excerpt(item);
  const quote = element('blockquote','');
  setPassage(quote,item,brief);
  const stamp = date.format(new Date(item.date_written));
  if (style === 'thread') {
    card.append(element('div','/.   Slashdot','bar'),element('h2',item.subject.split(' :: ').at(-1)),
      element('div','by '+item.author+' on '+stamp,'sender'),quote);
  } else if (style === 'plan') {
    const bar = element('div','','bar');
    bar.append(element('span','xterm — finger johnc@…'));
    const fields = element('dl','');
    fields.append(element('dt','Login:'),element('dd',item.author),
      element('dt','Date:'),element('dd',stamp),
      element('dt','Plan:'),element('dd',item.subject));
    const portrait=portraitOf(item);
    if(portrait) fields.querySelector('dd').append(portrait);
    card.append(bar,fields,quote);
  } else {
    const title = {mail:'Cypherpunks: Inbox',mac:'Extropians',news:'Usenet: '+item.subgroup}[style];
    const bar = element('div','','bar');
    if (style === 'mail') bar.append(element('i','','envelope'));
    bar.append(element('span',title));
    const fields = element('dl','');
    fields.append(element('dt','From:'),element('dd',item.author),
      element('dt','Date:'),element('dd',stamp),
      element('dt','Subject:'),element('dd',item.subject));
    const portrait=portraitOf(item);
    if(portrait) fields.querySelector('dd').append(portrait);
    card.append(bar,fields,quote);
  }
  if (brief === full) return;
  const more = element('button','Read more ↓','more');
  quote.id='quote-'+item.id;
  more.setAttribute('aria-controls',quote.id);
  more.setAttribute('aria-expanded','false');
  more.onclick = () => {
    const expanded = card.classList.toggle('expanded');
    setPassage(quote,item,expanded ? full : brief);
    more.textContent = expanded ? 'Show less ↑' : 'Read more ↓';
    more.setAttribute('aria-expanded',String(expanded));
    if (card.getBoundingClientRect().top < 0) card.scrollIntoView({block:'start'});
  };
  card.append(more);
}

function priceChart(item) {
  const trades = window.FX_TRADES[item.symbol];
  const [first] = trades[0];
  const [last, price] = trades.at(-1);
  const day = n => date.format(Date.UTC(1994,0,1+n));
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 472 196');
  function draw(name,attrs,text='') {
    const node = document.createElementNS(svg.namespaceURI,name);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    node.textContent = text;
    svg.append(node);
  }
  const x = t => 44 + 414 * (t-first) / (last-first || 1);
  const y = p => 161 - p*1.48;
  for (let p=0; p<=100; p+=25) {
    draw('line',{x1:44,x2:458,y1:y(p),y2:y(p)});
    draw('text',{x:36,y:y(p)+5,'text-anchor':'end'},p);
  }
  for (let i=0;i<=4;i++) draw('line',{x1:44+i*103.5,x2:44+i*103.5,y1:13,y2:161});
  draw('text',{x:44,y:186},day(first));
  draw('text',{x:458,y:186,'text-anchor':'end'},day(last));
  const points = trades.map(([t,p]) => x(t).toFixed(2)+','+y(p).toFixed(2));
  draw('polyline',{points:points.join(' ')});
  if (trades.length < 10) for (const [t,p] of trades) draw('circle',{cx:x(t),cy:y(p),r:3});
  draw('circle',{cx:x(last),cy:y(price),r:4.5});
  return {svg,trades,x,y,day};
}

function exchange(card,item) {
  const bar = element('div','','bar');
  const logo = new Image(96,42);
  logo.src = 'fx/fx-logo.webp';
  logo.alt = 'Foresight Exchange';
  bar.append(logo,element('b','Claim '+item.symbol),element('span',date.format(new Date(item.date_written))));
  const ticker = element('div','','ticker');
  ticker.append(element('span','Trade history (¢)'),element('b','Last trade '+window.FX_TRADES[item.symbol].at(-1)[1]+'¢'));
  const headline=element('h2','');
  setPassage(headline,item,item.title);
  const {svg,trades,x,y,day}=priceChart(item);
  card.append(bar,headline,ticker,svg);
  tradingDesk(card,item.symbol,svg,trades,x,y,day);
}

// Keep the entire issue in normal document flow. Only nearby art needs decoded images.
const art = watchArt(target=>{
  if(!target.querySelector('.collage').hasChildNodes())composeSpread(pages[target.dataset.index],target);
},target=>{
  const layer=target.querySelector('.collage');
  if(layer.hasChildNodes())layer.replaceChildren();
});
const feed = $('feed');
const masthead = feed.querySelector('header');
const eras = {};
for (const [year,title] of Object.entries(chapters)) {
  const era = element('section','','era');
  era.id = 'd'+year;
  era.setAttribute('aria-labelledby','title-'+year);
  if (year === '1990') era.append(masthead);
  const heading = element('h2','','chapter');
  heading.id = 'title-'+year;
  if (plates.titles[year]) {
    era.append(plates.opener(year,heading));
  } else if (year === '1990') {
    heading.setAttribute('aria-label',eraLabel(year)+': '+title);
    heading.append(...cover.lines.map(line=>element('span',line)));
    if (cover.deck) heading.append(element('small',cover.deck));
    era.append(heading);
  } else {
    heading.append(element('b',eraLabel(year)),element('span',title));
    era.append(heading);
  }
  feed.append(era);
  eras[year] = era;
}
const spreads = pages.map((item,index) => {
  const spread = element('div','','spread');
  spread.id = item.id;
  spread.dataset.index = index;

  const style = designs[item.source];
  const article = element('article','',style);
  article.setAttribute('aria-label',number(index+1)+' · '+dateLine(item));
  const card = element('div','','sheet');
  if (item.kind === 'fx') exchange(card,item);
  else if (item.kind === 'print') printQuote(card,item);
  else quoteSheet(card,item,style);
  article.append(card);
  spread.append(article);
  const scene = features.byStory.get(item.id);
  if (scene) {
    features.add(scene,item,spread,eras[item.decade]);
  } else {
    layoutSpread(spread,item);
    const layer = element('div','','collage');
    layer.setAttribute('aria-hidden','true');
    spread.prepend(layer);
    eras[item.decade].append(spread);
    art.observe(spread);
  }
  return spread;
});

// Heights along the torn top and bottom edges of each opener. Negative
// values carry ink beyond the page. The title sits on the shallower side.
const edgesByYear = {
  2000:[[-.76,-.55,-.23,-.33,-.74,-.45,.34,-.42,-.8,-.52,.46],
        [.26,-.1,-.38,-.74,-.45,.22,-.56,-.88,-.14,.67,-.1]],
  2010:[[.56,-.18,-.86,-.56,-.12,.66,-.48,-.64,-.16,-.32,-.78],
        [-.64,.27,-.23,-.62,-.31,-.85,.13,-.14,-.46,-.22,.21]],
  2020:[[-.16,-.76,-.41,-.52,-.13,.53,-.42,-.78,-.59,.22,-.38],
        [-.61,-.3,.12,-.32,-.62,-.17,.71,.24,-.53,-.81,.28]],
  2030:[[-.6,.67,-.37,-.83,-.25,.25,-.28,-.73,-.53,-.07,-.34],
        [.53,-.36,-.12,-.75,-.53,.28,-.39,-.59,-.3,-.17,-.76]],
  2040:[[-.26,-.12,-.66,-.38,-.71,-.25,.69,-.44,-.8,-.23,.54],
        [.25,-.24,-.82,-.49,-.13,.4,-.17,-.64,-.18,.43,-.44]],
  2050:[[.34,-.67,-.38,-.79,.16,.51,-.62,-.47,-.28,-.79,-.56],
        [-.29,.48,-.22,.04,.14,.63,-.31,-.66,-.09,-.24,-.73]]
};

// Break long slopes into progressively smaller irregular fibres once, at
// composition time. The same cut is used at every viewport and on reload.
function paperEdge(node,seed,profile) {
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const cut=[],pulp=[];
  for(const bottom of [false,true]){
    const guide=profile ? profile[+bottom] : Array.from({length:11},()=>rand()*1.38-.88);
    const line=[];
    function tear(x,a,y,b,level){
      if(!level){line.push([x,a]);return}
      const pivot=.29+rand()*.42;
      const mid=x+(y-x)*pivot;
      const h=a+(b-a)*pivot+(rand()-.5)*.11*level;
      tear(x,a,mid,h,level-1);
      tear(mid,h,y,b,level-1);
    }
    for(let i=0;i<10;i++)tear(i*10,guide[i],i*10+10,guide[i+1],4);
    line.push([100,guide[10]]);
    if(bottom)line.reverse();
    for(const [x,h] of line){
      const offset=Math.min(profile ? .86 : .55,Math.max(-.95,h));
      const point=(v,fray)=>x.toFixed(2)+'% calc('+(bottom?'100% - ':'')+
        'var(--depth) * '+v.toFixed(3)+(bottom?' + ':' - ')+fray.toFixed(1)+'px)';
      const fibre=rand()*2;
      cut.push(point(offset,fibre));
      if(profile)pulp.push(point(1+offset,fibre+rand()*5));
    }
  }
  node.style.setProperty('--edge','polygon('+cut.join(',')+')');
  if(profile)node.style.setProperty('--pulp','polygon('+pulp.join(',')+')');
}
for(const opener of feed.querySelectorAll('.gatefold')){
  const year=opener.parentNode.id.slice(1);
  paperEdge(opener,Number(year),edgesByYear[year]);
}
feed.querySelectorAll('.duet').forEach((group,i)=>paperEdge(group,65089+i*493));

function reveal(spread) {
  const sheet = spread.querySelector('.sheet');
  if (sheet.getBoundingClientRect().height > innerHeight - 160) sheet.scrollIntoView({block:'start'});
  else sheet.scrollIntoView({block:'center'});
}
if (location.hash) {
  const target = $(location.hash.slice(1));
  if (target?.classList.contains('spread')) document.fonts.ready.then(()=>reveal(target));
}
