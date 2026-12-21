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
    header nav .brand.pp-translated,header nav .brand.pp-translated .brand-sub{color:transparent}
    .pp-flip{position:absolute;top:0;height:100%;pointer-events:none;
      display:block;line-height:inherit;font-style:normal}
    .pp-flip[hidden]{display:none}
    .pp-flip .pp-leaf{position:absolute;inset:0;display:block;
      font:inherit;letter-spacing:inherit;color:#f2f6f8}
    .pp-flip .pp-leaf::before{position:absolute;inset:0;display:flex;align-items:center;
      content:attr(data-letter);white-space:pre;transform-origin:center calc(50% - .05em)}
    .pp-flip .pp-leaf.hangul::before{justify-content:center;letter-spacing:0}
    /* Pretendard's standalone consonants have a much shorter ink height than vowels. */
    .pp-leaf[data-letter="ㅂ"]::before,.pp-leaf[data-letter="ㄷ"]::before{transform:translateX(var(--bearing,0)) scale(.92,1.4)}
    .pp-leaf[data-letter="ㅏ"]::before{transform:scale(1.14,.8)}
    .pp-leaf[data-letter="튜"]::before,.pp-leaf[data-letter="디"]::before{transform:scaleY(.84)}
    .pp-leaf[data-letter="스"]::before,.pp-leaf[data-letter="오"]::before{transform:scaleY(.96)}
  `;
  document.head.append(css);
  if (getComputedStyle(link).position==='static') link.style.position='relative';
  const topCut='inset(0 -4px calc(50% + .05em) -4px)';
  const bottomCut='inset(calc(50% - .05em) -4px 0 -4px)';
  const cells=[];
  function addCell(from,to,start,reverseStart,duration=225){
    const board=document.createElement('i');
    board.className='pp-flip';
    board.setAttribute('aria-hidden','true');
    board.hidden=true;
    link.append(board);
    const layer=()=>{
      const el=document.createElement('i');
      el.className='pp-leaf';
      board.append(el);
      return el;
    };
    const lower=layer(), upper=layer(), moving=layer();
    moving.style.transformOrigin='50% calc(50% - .05em)';
    cells.push({board,lower,upper,moving,
      forward:{from,to,start,duration},
      back:{from:to,to:from,start:reverseStart,duration:205}});
  }

  // Flip PPADA directly into five separate compatibility jamo in the same slots.
  const jamo='ㅂㅂㅏㄷㅏ';
  for(let i=0;i<5;i++)addCell('PPADA'[i],jamo[i],i*85,i*78);
  // Compensate for the P-A kerning so the two ㅂ strokes stay separate at 1×.
  cells[1].board.style.setProperty('--bearing','.065em');
  // The suffix has six Latin letters and four Korean syllables.
  for(let i=0;i<6;i++)addCell('STUDIO'[i],'',425+i*78,650+i*75);
  for(let i=0;i<4;i++)addCell('','스튜디오'[i],655+i*135,390+i*105,210);

  function place(c,x,end){
    c.board.style.left=x+'px';
    c.board.style.width=(end-x)+'px';
  }
  function measure(){
    const box=link.getBoundingClientRect(), style=getComputedStyle(link);
    if(!box.width || getComputedStyle(suffix).display==='none') return false;
    const scale=parseFloat(style.width)/box.width || 1;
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
      for(let i=0;i<word.length;i++)place(cells[first+i],edges[i],edges[i+1]);
      if(node===right){
        const width=(edges.at(-1)-edges[0])/4;
        for(let i=0;i<4;i++)place(cells[11+i],edges[0]+width*i,edges[0]+width*(i+1));
      }
    }
    return true;
  }
  function face(el,ch){
    if(el.dataset.letter===ch)return;
    el.dataset.letter=ch;
    el.classList.toggle('hangul',/[ㄱ-ㅣ가-힣]/.test(ch));
  }
  function drawCell(c,t,dir){
    const {from,to,start,duration}=c[dir];
    const p=(t-start)/duration;
    if(p<=0 || p>=1){
      const letter=p<=0?from:to;
      c.board.hidden=!letter;
      if(letter){
        c.moving.style.display='none';
        c.upper.style.clipPath='none';
        c.lower.style.display='none';
        face(c.upper,letter);
        face(c.lower,letter);
      }
      return;
    }
    const a=p<.94?180*Math.pow(p/.94,1.27):180-2.3*Math.sin((p-.94)*Math.PI/.06);
    const front=a<90, shade=Math.sin(a*Math.PI/180);
    // Reveal only the ink beyond the folding edge. No opaque backing or hinge.
    const cover=(.48*Math.abs(Math.cos(a*Math.PI/180)))+'em';
    c.board.hidden=false;
    c.upper.style.clipPath=front?'inset(0 -4px calc(50% + .05em + '+cover+') -4px)':topCut;
    c.lower.style.clipPath=front?bottomCut:'inset(calc(50% - .05em + '+cover+') -4px 0 -4px)';
    c.lower.style.display='block';
    face(c.upper,to);face(c.lower,from);
    face(c.moving,front?from:to);
    c.moving.style.display='block';
    c.moving.style.clipPath=front?topCut:bottomCut;
    c.moving.style.transform='perspective(13em) rotateX('+(front?-a:180-a)+'deg)';
    c.moving.style.filter='brightness('+(1-shade*(front ? .61 : .27))+')';
    c.lower.style.filter='brightness('+(1-.43*shade)+')';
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
    gain.gain.value=index>=11 ? .27 : .21;
    source.connect(gain).connect(context.destination);
    source.start();
  }

  const events={},duration={};
  for(const dir of ['forward','back']){
    events[dir]=cells.map((c,i)=>({at:c[dir].start+c[dir].duration*.93,i})).sort((a,b)=>a.at-b.at);
    duration[dir]=Math.max(...cells.map(c=>c[dir].start+c[dir].duration));
  }
  let over=false,focused=false,wanted=false,dir='forward',time=0,raf=0,previous=0;
  function draw(){
    const atHome=dir==='forward' ? time===0 : time===duration.back;
    link.classList.toggle('pp-translated',!atHome);
    for(const cell of cells){
      if(atHome)cell.board.hidden=true;
      else drawCell(cell,time,dir);
    }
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
