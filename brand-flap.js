// Keep the original brand and its link as the layout and accessibility source.
(() => {
  const link = document.querySelector('header nav a.brand');
  const suffix = link?.querySelector('.brand-sub');
  const left = link?.firstChild, right = suffix?.lastChild;
  if (!left?.data?.includes('PPADA') || !right?.data?.includes('STUDIO') ||
      link.querySelector('.pp-flip')) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const css = document.createElement('style');
  css.textContent = `
    @font-face{font-family:"Black Han Sans";font-style:normal;font-weight:400;
      src:url("vendor/black-han-sans-brand.woff2") format("woff2");font-display:swap}
    header nav .brand.pp-translated,header nav .brand.pp-translated .brand-sub{color:transparent}
    .pp-ink{position:absolute;inset:0;pointer-events:none}
    .pp-flip{position:absolute;top:0;height:100%;pointer-events:none;
      display:block;line-height:inherit;font-style:normal}
    .pp-ink[hidden],.pp-flip[hidden]{display:none}
    .pp-flip .pp-leaf{position:absolute;inset:0;display:block;
      font:inherit;letter-spacing:inherit;color:#f2f6f8}
    .pp-flip .pp-leaf::before{position:absolute;inset:0;display:flex;align-items:center;
      content:attr(data-letter);white-space:pre}
    .pp-flip .pp-leaf.hangul::before{font-family:"Black Han Sans",Pretendard,sans-serif;
      font-weight:400;font-synthesis:none;top:.07em;bottom:-.07em;letter-spacing:0;justify-content:center}
  `;
  document.head.append(css);
  document.fonts?.load('400 1em "Black Han Sans"','ㅂㅏㄷ스튜디오').catch(()=>{});
  if (getComputedStyle(link).position==='static') link.style.position='relative';
  const topCut='inset(0 -1em calc(100% - var(--pp-axis)) -1em)';
  const bottomCut='inset(var(--pp-axis) -1em 0 -1em)';
  // Stationary text sits behind the moving halves. The edge of each half
  // masks the opposite text at that exact position, even across glyph boundaries.
  function element(parent,cls){
    const el=document.createElement('i');
    el.className=cls;
    el.setAttribute('aria-hidden','true');
    parent.append(el);
    return el;
  }
  function row(letters,hangul){
    const ink=element(link,'pp-ink');
    ink.hidden=true;
    const cells=[...letters].map((letter,i)=>{
      const fixed=element(ink,'pp-flip');
      const flap=element(link,'pp-flip');
      flap.hidden=true;
      for(const holder of [fixed,flap]){
        const glyph=element(holder,hangul?'pp-leaf hangul':'pp-leaf');
        glyph.dataset.letter=letter;
      }
      flap.style.transformOrigin='50% var(--pp-axis)';
      const start=i<5 ? i*82 : 410+(i-5)*(hangul?130:78);
      return {fixed,flap,start};
    });
    return {ink,cells};
  }
  const latin=row('PPADASTUDIO',false);
  const korean=row('ㅂㅂㅏㄷㅏ스튜디오',true);
  let hinge,depth;
  function place(c,x,end){
    c.x=x;
    for(const el of [c.fixed,c.flap]){
      el.style.left=x+'px';
      el.style.width=(end-x)+'px';
    }
  }
  function measure(){
    const box=link.getBoundingClientRect(), style=getComputedStyle(link);
    if(!box.width || getComputedStyle(suffix).display==='none') return false;
    const scale=parseFloat(style.width)/box.width || 1;
    const em=parseFloat(style.fontSize);
    // Snap both halves to one physical pixel boundary to avoid a dark hairline.
    const pixel=scale/window.devicePixelRatio;
    hinge=Math.round((parseFloat(style.height)/2-.05*em)/pixel)*pixel;
    link.style.setProperty('--pp-axis',hinge+'px');
    depth=.39*em;
    const range=document.createRange();
    for(const [node,word,first] of [[left,'PPADA',0],[right,'STUDIO',5]]){
      const offset=node.data.indexOf(word);
      const edges=[];
      for(let j=0;j<word.length;j++){
        range.setStart(node,offset+j);range.setEnd(node,offset+j+1);
        const bounds=range.getBoundingClientRect();
        edges.push((bounds.left-box.left)*scale);
        if(j===word.length-1)edges.push((bounds.right-box.left)*scale);
      }
      for(let i=0;i<word.length;i++)place(latin.cells[first+i],edges[i],edges[i+1]);
      if(first===0){
        // Keep the split between ㅂㅂㅏ and ㄷㅏ on the leading edge of D.
        // Size both groups together using the font's natural jamo advances (em).
        const groups=[
          {first:0,left:edges[0],right:edges[3],widths:[.802,.802,.456]},
          {first:3,left:edges[3],right:edges[5],widths:[.800,.456]}
        ];
        const advances=groups.map(g=>g.widths.reduce((a,b)=>a+b,0));
        const size=Math.min(em,...groups.map((g,i)=>(g.right-g.left)/advances[i]));
        groups.forEach((g,j)=>{
          let x=(g.left+g.right-size*advances[j])/2;
          g.widths.forEach((width,i)=>{
            const cell=korean.cells[g.first+i];
            place(cell,x,x+width*size);
            for(const el of [cell.fixed,cell.flap])el.style.fontSize=size+'px';
            x+=width*size;
          });
          // The fold mask must start at the Latin boundary, including side bearings.
          korean.cells[g.first].x=g.left;
        });
      }else{
        const step=(edges.at(-1)-edges[0])/4;
        for(let i=0;i<4;i++)place(korean.cells[first+i],edges[0]+i*step,edges[0]+(i+1)*step);
      }
    }
    return true;
  }

  const rise=128,fall=144;
  function fold(row,behind,t,top){
    const points=top?['-5% -5%','105% -5%']:['-5% 105%','105% 105%'];
    let edge='105%';
    for(let i=row.cells.length-1;i>=0;i--){
      const {flap,start,x}=row.cells[i];
      const p=Math.max(0,Math.min(1,(t-start-(top?0:rise))/(top?rise:fall)));
      // Both sides share the same hinge at 90 degrees. There is no blank face.
      const angle=top ? -90*p : 90*(1-p);
      const radians=angle*Math.PI/180;
      const covered=depth*Math.cos(radians);
      const y=(hinge+(top?-covered:covered)).toFixed(3)+'px';
      const boundary=i===0?'-5%':x+'px';
      points.push(edge+' '+y,boundary+' '+y);
      edge=boundary;
      flap.hidden=top?p===1:p===0;
      if(!flap.hidden){
        flap.style.clipPath=top?topCut:bottomCut;
        flap.style.transform=angle?'perspective(14em) rotateX('+angle+'deg)':'none';
        flap.style.filter=angle?'brightness('+(1-.45*Math.abs(Math.sin(radians)))+')':'none';
      }
    }
    behind.ink.style.clipPath='polygon('+points.join(',')+')';
  }

  // Audio is only activated by a user gesture. Browsers may block earlier playback.
  let context, sample;
  function enableAudio(){
    if (reduced.matches || !window.AudioContext) return;
    try{
      context ||= new AudioContext();
      if(context.state === 'suspended') context.resume().catch(()=>{});
      if(!sample){
        sample=context.createBuffer(1,4800,48000);
        const out=sample.getChannelData(0);
        let seed=57,lp=0;
        for(let i=0;i<out.length;i++){
          const t=i/48000;
          seed=(Math.imul(seed,1664525)+1013904223)>>>0;
          lp=.53*lp+.47*(seed/2147483648-1);
          out[i]=Math.min(1,t/.00035)*(.68*lp*Math.exp(-t/.004)
            +.23*Math.sin(t*3590)*Math.exp(-t/.009)+.16*Math.sin(t*7310)*Math.exp(-t/.004)
            +.11*Math.sin(t*1580)*Math.exp(-t/.016));
        }
      }
    }catch{}
  }
  function clack(index) {
    if (!sample || context?.state !== 'running' || reduced.matches) return;
    const source=context.createBufferSource(),gain=context.createGain();
    source.buffer=sample;
    source.playbackRate.value=1+.029*(index%4);
    gain.gain.value=.23;
    source.connect(gain).connect(context.destination);
    source.start();
  }

  const events={},duration={};
  for(const dir of ['forward','back']){
    const target=dir==='forward'?korean:latin;
    events[dir]=target.cells.map((c,i)=>({at:c.start+rise+fall,i}));
    duration[dir]=events[dir].at(-1).at;
  }
  let over=false,focused=false,wanted=false,dir='forward',time=0,raf=0,previous=0;
  function draw(){
    const forward=dir==='forward';
    const home=forward?time===0:time===duration.back;
    const done=forward?time===duration.forward:time===0;
    link.classList.toggle('pp-translated',!home);
    latin.ink.hidden=home||done;
    korean.ink.hidden=home;
    if(home||done){
      for(const row of [latin,korean])for(const c of row.cells)c.flap.hidden=true;
      korean.ink.style.clipPath='none';
      return;
    }
    const from=forward?latin:korean;
    const to=forward?korean:latin;
    fold(from,to,time,true);
    fold(to,from,time,false);
  }
  function tick(now){
    raf=0;
    const was=time;
    const outbound=wanted===(dir==='forward');
    const speed=outbound?1:2.5;
    const dt=Math.max(0,now-previous)*speed;
    previous=now;
    time=Math.min(duration[dir],Math.max(0,time+(outbound?dt:-dt)));
    draw();
    if(outbound){
      for(const ev of events[dir])if(was<ev.at && ev.at<=time && time-ev.at<70)clack(ev.i);
    }
    if(time!==(outbound?duration[dir]:0))raf=requestAnimationFrame(tick);
  }
  function sync(){
    const visible=measure();
    const next=visible&&(over||focused);
    if(!visible||reduced.matches){
      cancelAnimationFrame(raf);raf=0;
      wanted=next;dir='forward';time=next?duration.forward:0;draw();return;
    }
    if(wanted===next)return;
    wanted=next;
    if(time===duration[dir]){
      dir=wanted?'forward':'back';
      time=0;
    }
    previous=performance.now();
    if(!raf)raf=requestAnimationFrame(tick);
  }
  link.addEventListener('pointerenter',e=>{over=e.pointerType!=='touch';sync()});
  link.addEventListener('pointerleave',()=>{over=false;sync()});
  link.addEventListener('pointercancel',()=>{over=false;sync()});
  link.addEventListener('focus',()=>{focused=link.matches(':focus-visible');sync()});
  link.addEventListener('blur',()=>{focused=false;sync()});
  document.addEventListener('click',enableAudio,{once:true,passive:true});
  document.addEventListener('keydown',enableAudio,{once:true,passive:true});
  reduced.addEventListener('change',sync);
  window.addEventListener('resize',sync);
  document.fonts?.ready.then(sync);

})();
