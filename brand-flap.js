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
    .pp-flip{position:absolute;top:50%;height:1.05em;transform:translateY(-50%);
      isolation:isolate;pointer-events:none;overflow:hidden;
      display:block;line-height:inherit;font-style:normal;background:#080a10}
    .pp-flip:not(.ko-card),.pp-flip:not(.ko-card) .pp-leaf{overflow:visible;background:transparent}
    .pp-flip:not(.ko-card) .pp-leaf.folding{background:#080a10}
    .pp-flip.ko-card{height:1em;border-radius:.115em;background:#17181a}
    .pp-flip.ko-card::after{content:"";position:absolute;inset:0;border-radius:inherit;
      box-shadow:inset 0 0 0 1px #ffffff12}
    .pp-flip[hidden]{display:none}
    .pp-flip .pp-leaf{position:absolute;inset:0;display:block;overflow:hidden;
      font:inherit;letter-spacing:inherit;color:#f2f6f8;background:inherit}
    .pp-flip .pp-leaf::before{position:absolute;inset:0;display:flex;align-items:center;
      justify-content:center;content:attr(data-letter);white-space:pre;letter-spacing:0}
    .pp-flip:not(.ko-card) .pp-leaf::before{justify-content:flex-start;letter-spacing:inherit}
    .pp-flip.ko-card .pp-leaf::before{font-size:.73em;color:var(--ko);line-height:1}
    .pp-flip .pp-seam{display:block;position:absolute;top:calc(50% - .05em - .5px);
      left:0;right:0;height:1px;background:#000;pointer-events:none}
  `;
  document.head.append(css);
  if (getComputedStyle(link).position==='static') link.style.position='relative';
  const topCut='inset(0 -4px calc(50% + .05em) -4px)';
  const bottomCut='inset(calc(50% - .05em) -4px 0 -4px)';
  const cells=[];
  const home='@';
  const blank='';
  function addCell(original, index){
    const board=document.createElement('i');
    board.className=original?'pp-flip':'pp-flip ko-card';
    board.setAttribute('aria-hidden','true');
    board.hidden=true;
    link.append(board);
    const layer=name=>{
      const el=document.createElement('i');
      el.className=name; board.append(el); return el;
    };
    const lower=layer('pp-leaf'), upper=layer('pp-leaf'), moving=layer('pp-leaf folding'), seam=layer('pp-seam');
    lower.style.clipPath=bottomCut;
    moving.style.transformOrigin='50% calc(50% - .05em)';
    const cell={board,lower,upper,moving,seam,original,index,forward:[],back:[]};
    cells.push(cell);
    return cell;
  }
  function addSteps(track,start,letters,durations){
    for(let j=0;j<durations.length;j++){
      const duration=durations[j];
      track.push({start,duration,from:letters[j],to:letters[j+1]});
      start+=duration;
    }
  }
  // Position each glyph at its typeset origin, allowing kerned letters to
  // overhang their neighbours without folding part of the next letter.
  const english='PPADASTUDIO';
  const korean=['빠다','스튜디오'];
  const arrivals=[380,545,690,815,940,1065];
  for(let i=0;i<english.length;i++){
    const c=addCell(english[i],i);
    addSteps(c.forward,i*78,[home,blank],[222]);
    addSteps(c.back,186+i*75,[blank,home],[209]);
  }
  for(const [i,letter] of [...korean.join('')].entries()){
    const c=addCell('',i);
    addSteps(c.forward,arrivals[i],[blank,letter],[225]);
    addSteps(c.back,[0,148,310,430,540,640][i],[letter,blank],[170]);
  }

  function place(c,x,end){
    const style=c.board.style;
    style.left=x+'px';style.width=end-x+'px';
    if(!c.original){
      style.setProperty('--ko',c.index<2?'#f2f6f8':'#ffcc36');
    }
  }
  function measure(){
    const box=link.getBoundingClientRect(), style=getComputedStyle(link);
    if(!box.width || getComputedStyle(suffix).display==='none') return false;
    const scale=parseFloat(style.width)/box.width || 1;
    const em=parseFloat(style.fontSize);
    const range=document.createRange();
    for(const [node,word,first] of [[left,'PPADA',0],[right,'STUDIO',5]]){
      const offset=node.data.indexOf(word);
      const edges=[];
      for(let j=0;j<word.length;j++){
        range.setStart(node,offset+j);range.setEnd(node,offset+j+1);
        const bounds=range.getBoundingClientRect();
        edges.push((bounds.left-box.left)*scale);
        if(j===word.length-1)edges.push((bounds.right-box.left)*scale+1.6);
      }
      for(let i=0;i<word.length;i++)place(cells[first+i],edges[i],edges[i+1]);
      const base=first===0?11:13;
      const count=first===0?2:4;
      const gap=em*(first===0 ? .28 : .11);
      const space=edges.at(-1)-edges[0];
      const width=Math.min(.81*em,(space-gap*(count-1))/count);
      const start=edges[0]+(space-count*width-(count-1)*gap)/2;
      for(let i=0;i<count;i++){
        const x=start+i*(width+gap);
        place(cells[base+i],x,x+width);
      }
    }
    return true;
  }
  function face(c,el,ch){
    if(el._face===ch)return;
    el._face=ch;
    el.dataset.letter=ch===home?c.original:ch;
  }
  function drawCell(c,t,dir){
    const track=c[dir];
    const last=track[track.length-1];
    if(t<=track[0].start || t>=last.start+last.duration){
      const letter=t<=track[0].start?track[0].from:last.to;
      c.board.hidden=!letter;
      if(!c.board.hidden){
        c.board.style.opacity='1';
        c.moving.style.display='none';
        c.upper.style.clipPath='none';
        c.lower.style.display='none';
        c.seam.style.opacity=c.original?'0':'.58';
        face(c,c.upper,letter);face(c,c.lower,letter);
      }
      return;
    }
    const step=track.find(s=>t<s.start+s.duration);
    const p=(t-step.start)/step.duration;
    const a=p<.94?180*Math.pow(p/.94,1.27):180-2.3*Math.sin((p-.94)*Math.PI/.06);
    const front=a<90, shade=Math.sin(a*Math.PI/180);
    c.board.hidden=false;
    c.upper.style.clipPath=topCut;
    c.lower.style.display='block';
    if(!c.original)c.board.style.opacity=String(Math.min(1,4*(step.from ? 1-p : p)));
    face(c,c.upper,step.to);face(c,c.lower,step.from);
    face(c,c.moving,front?step.from:step.to);
    c.moving.style.display='block';
    c.moving.style.clipPath=front?topCut:bottomCut;
    c.moving.style.transform='perspective(13em) rotateX('+(front?-a:180-a)+'deg)';
    c.moving.style.filter='brightness('+(1-shade*(front ? .61 : .27))+')';
    c.lower.style.filter='brightness('+(1-.43*shade)+')';
    c.seam.style.opacity=String(.58*(c.original?Math.min(1,p*5,(1-p)*5):1));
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
    events[dir]=cells.flatMap((cell,i)=>cell[dir].map(s=>({at:s.start+s.duration*.93,i}))).sort((a,b)=>a.at-b.at);
    duration[dir]=Math.max(...cells.flatMap(c=>c[dir].map(s=>s.start+s.duration)));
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
