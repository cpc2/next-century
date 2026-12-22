// Cover proofs share the issue. No switching controls appear in the magazine.
const cover=(()=>{
  const line=(words,x,y,w,size,attrs='')=>
    `<text x="${x}" y="${y}" textLength="${w}" lengthAdjust="spacingAndGlyphs" font-size="${size}" ${attrs}>${words}</text>`;
  const designs={
    future:{
      name:'Future Tense',lines:['Who’s Really','on the Net?'],
      art:()=>line('Future',-4,164,659,238,'class="upright"')+
        line('Tense',643,164,529,231,'class="slant"')
    },
    parallax:{
      name:'Parallax',lines:['Is Anybody','Out There?'],
      art:()=>`<defs>
        <linearGradient id="chrome" x2="0%" y2="100%"><stop stop-color="#fffdec"/><stop offset=".44" stop-color="#9dceea"/><stop offset=".52" stop-color="#fffde7"/><stop offset=".75" stop-color="#dadde9"/><stop offset="1" stop-color="#8fa3e0"/></linearGradient>
      </defs>
      ${line('PARALLAX',0,168,1200,202,'fill="url(#chrome)"')}
      <g transform="translate(582,95) rotate(-17)">
       <path d="M-253 0C-253 63 254 62 254 0C271 84 -273 82 -253 0" fill="#d55a96"/>
       <ellipse cx="198" cy="33" rx="14" ry="14" fill="#ffdc82"/>
      </g>`
    },
    mindwire:{
      name:'The Next Century',lines:['The Net’s','Secret Life!'],
      deck:'Cypherpunks, Extropians & Usenet tell all',
      art:()=> {
        // Keep a continuous photograph across adjacent letters of a word.
        const tiles=['night','red','boats','fern','sentinel','saturn','marbles','fractal'];
        const stops=[0,163,266,428,608,776,944,1039,1200];
        const strip=tiles.map((tile,i)=>{
          const w=stops[i+1]-stops[i];
          return `<image href="print/special/${tile}.avif" x="${stops[i]}" y="${i===7?-62:-10}" width="${w+1}" height="${i===7?277:213}" preserveAspectRatio="${i===7?'xMinYMid':'xMidYMid'} slice"/>`;
        }).join('');
        const filters=`<filter id="print-ink" x="-2%" y="-4%" width="104%" height="108%" color-interpolation-filters="sRGB">`+
          `<feTurbulence type="fractalNoise" baseFrequency="0.52" numOctaves="3" seed="19" result="fineRaw"/>`+
          `<feColorMatrix in="fineRaw" type="saturate" values="0" result="fineMono"/>`+
          `<feComponentTransfer in="fineMono" result="fineTone">`+
            `<feFuncR type="linear" slope="0.78" intercept="0.60"/>`+
            `<feFuncG type="linear" slope="0.78" intercept="0.59"/>`+
            `<feFuncB type="linear" slope="0.78" intercept="0.56"/>`+
          `</feComponentTransfer>`+
          `<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" result="mottleRaw"/>`+
          `<feColorMatrix in="mottleRaw" type="saturate" values="0" result="mottleMono"/>`+
          `<feComponentTransfer in="mottleMono" result="mottleTone">`+
            `<feFuncR type="linear" slope="0.24" intercept="0.88"/>`+
            `<feFuncG type="linear" slope="0.24" intercept="0.87"/>`+
            `<feFuncB type="linear" slope="0.24" intercept="0.85"/>`+
          `</feComponentTransfer>`+
          `<feBlend in="fineTone" in2="mottleTone" mode="multiply" result="texture"/>`+
          `<feBlend in="SourceGraphic" in2="texture" mode="multiply" result="grained"/>`+
          `<feComposite in="grained" in2="SourceGraphic" operator="in"/>`+
        `</filter>`+
        `<filter id="print-ink-fine" x="-2%" y="-6%" width="104%" height="112%" color-interpolation-filters="sRGB">`+
          `<feTurbulence type="fractalNoise" baseFrequency="0.58" numOctaves="3" seed="23" result="fineRaw"/>`+
          `<feColorMatrix in="fineRaw" type="saturate" values="0" result="fineMono"/>`+
          `<feComponentTransfer in="fineMono" result="fineTone">`+
            `<feFuncR type="linear" slope="0.68" intercept="0.66"/>`+
            `<feFuncG type="linear" slope="0.68" intercept="0.65"/>`+
            `<feFuncB type="linear" slope="0.68" intercept="0.62"/>`+
          `</feComponentTransfer>`+
          `<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="5" result="mottleRaw"/>`+
          `<feColorMatrix in="mottleRaw" type="saturate" values="0" result="mottleMono"/>`+
          `<feComponentTransfer in="mottleMono" result="mottleTone">`+
            `<feFuncR type="linear" slope="0.18" intercept="0.91"/>`+
            `<feFuncG type="linear" slope="0.18" intercept="0.90"/>`+
            `<feFuncB type="linear" slope="0.18" intercept="0.88"/>`+
          `</feComponentTransfer>`+
          `<feBlend in="fineTone" in2="mottleTone" mode="multiply" result="texture"/>`+
          `<feBlend in="SourceGraphic" in2="texture" mode="multiply" result="grained"/>`+
          `<feComposite in="grained" in2="SourceGraphic" operator="in"/>`+
        `</filter>`;
        return `<defs><pattern id="ink" patternUnits="userSpaceOnUse" width="1200" height="192">${strip}</pattern>${filters}</defs>
          <g fill="url(#ink)" stroke="#fff4d8" stroke-width="2.6" stroke-linejoin="round">
            ${line('THE',0,163,238,183)}
            ${line('NEXT',269,163,320,183)}
            ${line('CENTURY',619,163,581,183)}
          </g>`;
      }
    },
    next:{
      name:'NEXT',lines:['Beyond','the Browser'],
      art:()=>'<path fill="#cb1126" d="M0 5H591V186H0Z"/>'+
        line('NEXT',6,166,567,204,'fill="#fff9eb"')+
        line('A Century of',622,81,550,93,'class="small"')+
        line('Predictions',618,165,560,107,'class="big"')
    }
  };
  const query=new URLSearchParams(location.search).get('cover');
  const key=Object.hasOwn(designs,query)?query:'mindwire';
  const edition=designs[key];
  const mast=document.querySelector('.masthead');
  mast.dataset.cover=key;
  const h=mast.querySelector('h1');
  h.setAttribute('aria-label',edition.name);
  h.innerHTML=`<svg viewBox="0 0 1200 192" aria-hidden="true" focusable="false">${edition.art()}</svg>`;
  if(key==='mindwire'){
    const band=mast.querySelector('.edition');
    band.insertAdjacentHTML('beforeend','<span class="price">$4.95</span>');
    // Newsstand cover lines, set like OMNI and BYTE in the archive: one heavy face, the keyword in colour.
    const lines=document.createElement('div');
    lines.className='coverlines';
    lines.innerHTML=
      '<div><span>The last days of</span> <em>Apple?</em></div>'+
      '<div><span>Can a machine</span> <em>dream?</em></div>';
    mast.append(lines);
    const code=document.createElement('div');
    code.className='barcode';
    code.setAttribute('aria-hidden','true');
    const bars=Array.from('10100111010011001010011001110010110110010011101010110110011100101100100111001010111001001110101',
      (v,i)=>v==='1'?'<rect x="'+(4+i)+'" y="2" width="1" height="22"/>':'').join('');
    code.innerHTML='<svg viewBox="0 0 103 34"><rect width="103" height="34" fill="#fff8e4"/><g fill="#191526">'+bars+
      '<text font-size="7" x="6" y="31" font-family="monospace" textLength="91">0  19999  01200  1</text></g></svg>';
    mast.append(code);
  }
  document.title=edition.name+', December 1999';
  return edition;
})();