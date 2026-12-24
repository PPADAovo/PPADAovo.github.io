const colors={smooth_quartz:'e6e9e8',gray_concrete:'454f5b',smooth_quartz_slab:'edf0ee',smooth_quartz_stairs:'dce4e6',andesite_slab:'929fa7',gray_stained_glass_pane:'90b4c6',jungle_planks:'cd8859',cyan_stained_glass:'4dcad5',polished_deepslate_wall:'566371',brown_wool:'945635',cyan_concrete:'14afc6',black_stained_glass_pane:'506b7e',stone_slab:'afbcc0',black_carpet:'212934',polished_granite:'c48672',acacia_trapdoor:'bf6536',lantern:'ffb544',gray_wool:'717b83',iron_trapdoor:'d3dadd',white_carpet:'ffffff',sea_lantern:'fff2ac',dark_oak_trapdoor:'573622',dark_oak_door:'845130',polished_andesite:'a4abad',gray_carpet:'737988',cyan_carpet:'229fa6',light_gray_carpet:'afb1b6',black_wool:'232631',water:'1ba9de',red_carpet:'db5751',grass_block:'82ae4c',flower_pot:'b76845',azure_bluet:'f6edcd'}
export const color=id=>'#'+(colors[id]||(/glass|ice|water/.test(id)?'7eceeb':/oak|spruce|wood|planks/.test(id)?'ae8050':/leaves|grass/.test(id)?'78ac61':/quartz|white/.test(id)?'f2f2ed':'869aaa'))
const shade=(hex,r)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*r)).join(',')+')'
const id=(x,y,z)=>x*16384+y*128+z
export function viewer(canvas,select){
 const ctx=canvas.getContext('2d')
 let data,flat=false,yaw=-.33,elev=.44,zoom=1,dx=0,dy=0,drag,hits=[],pending=false
 const redraw=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;draw()})}}
 function reset(){yaw=-.33;elev=.44;zoom=1;dx=dy=0;redraw()}
 function draw(){
  if(!data)return
  const {cells,W,H,D,focus,mark,chosen}=data
  const dpr=Math.min(2,devicePixelRatio),width=canvas.clientWidth,height=canvas.clientHeight
  canvas.width=width*dpr;canvas.height=height*dpr;ctx.scale(dpr,dpr)
  const C=flat?1:Math.cos(yaw),S=flat?0:Math.sin(yaw),A=flat?1:Math.sin(elev),B=flat?0:Math.cos(elev)
  const span=Math.abs(W*C)+Math.abs(D*S),deep=Math.abs(W*S)+Math.abs(D*C)
  const u=Math.min(width/(span+4),height/(deep*A+H*B+4.7))*zoom
  const point=(x,y,z)=>[width/2+dx+u*((x-W/2)*C+(z-D/2)*S),height/2+dy+u*((x-W/2)*S*A-(z-D/2)*C*A-(y-H/2)*B)]
  function poly(p,fill,stroke,line=.6){
    ctx.beginPath();ctx.moveTo(...p[0]);for(let i=1;i<p.length;i++)ctx.lineTo(...p[i]);ctx.closePath()
    if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=line;ctx.strokeStyle=stroke;ctx.stroke()}
  }
  for(let i=-40;i<=Math.max(W,D)+40;i++){
    let stroke=i%5?'#91b6d015':'#9cbfdd29'
    poly([point(i,0,-45),point(i,0,D+45)],null,stroke)
    poly([point(-45,0,i),point(W+45,0,i)],null,stroke)
  }
  poly([point(0,0,0),point(W,0,0),point(W,0,D),point(0,0,D)],'#0a141b80','#73c8b899',1)
  const pos=point(W/2,0,-1.25)
  ctx.font='bold 11px Segoe UI, sans-serif';ctx.textAlign='center';ctx.fillStyle='#85e8d2';ctx.fillText('▲  정면',...pos)
  const at=new Map(cells.map(c=>[id(...c),c]))
  const solid=c=>c&&!/glass|water|slab|stairs|wall|door|carpet|lantern$|flower/.test(c[3])
  const order=c=>-c[0]*S*B+c[2]*C*B-c[1]*A
  const sorted=cells.map(c=>[order(c),c]).sort((a,b)=>b[0]-a[0])
  hits=[]
  let highlight=[]
  for(let [,c] of sorted){
    let [x,y,z,m,st,,grade]=c
    const selected=chosen&&x===chosen[0]&&y===chosen[1]&&z===chosen[2]
    let glass=/glass|water/.test(m)
    if(!flat&&!selected&&solid(c)&&solid(at.get(id(x,y+1,z)))&&solid(at.get(id(x+Math.sign(S),y,z)))&&solid(at.get(id(x,y,z-Math.sign(C))))) continue
    let base=selected?'#67ffca':mark&&grade==='guess'?'#ef994c':color(m)
    const match=focus&&m===focus
    ctx.globalAlpha=focus&&!match&&!selected?.105:flat||selected?1:glass?(m==='water'?.69:.46):1
    function face(pts,n){
      poly(pts,shade(base,n),selected||match?'#45ffcc':glass?'#b8eafa91':'#18263744',selected?1.8:.55)
      if(!focus||match||selected)hits.push([pts,c])
      if(selected)highlight.push(pts)
    }
    function box(a,b,f,r,t,h){
      const left=x+a,right=x+r,bottom=y+b,top=y+t,front=z+f,back=z+h
      const side=S>0?right:left,edge=C>0?front:back
      if(!flat){
        face([point(side,bottom,front),point(side,bottom,back),point(side,top,back),point(side,top,front)],.69)
        face([point(left,bottom,edge),point(right,bottom,edge),point(right,top,edge),point(left,top,edge)],.86)
      }
      face([point(left,top,front),point(right,top,front),point(right,top,back),point(left,top,back)],1)
    }
    if(flat){
      box(0,0,0,1,1,1)
      if(u>12&&/slab|stairs/.test(m)){
        const p=point(x+.5,y,z+.5);ctx.fillStyle='#1b3442';ctx.font='bold '+Math.min(15,u*.7)+'px sans-serif'
        ctx.fillText(m.endsWith('slab')?st==='top'?'上':st==='bottom'?'下':'=':({left:'←',right:'→',front:'↓',back:'↑'}[st.split('+')[0]]||'?'),p[0],p[1]+4)
      }
    }else if(m.endsWith('_slab')&&st!=='double')box(0,st==='top'?.5:0,0,1,st==='top'?1:.5,1)
    else if(m.endsWith('_stairs')){
      const top=st.includes('top'),dir=st.split('+')[0]
      box(0,top?.5:0,0,1,top?1:.5,1)
      box(dir==='right'?.5:0,top?0:.5,dir==='back'?.5:0,dir==='left'?.5:1,top?.5:1,dir==='front'?.5:1)
    }else if(/pane|door/.test(m)){
      const along=st.includes('left')||st.includes('right')||(!st&&[1,-1].some(i=>at.get(id(x,y,z+i))?.[3]===m))
      if(m.endsWith('trapdoor')&&!st.includes('open'))box(0,.84,0,1,1,1)
      else if(along)box(.42,0,0,.58,1,1);else box(0,0,.42,1,1,.58)
    }else if(m.endsWith('carpet'))box(0,0,0,1,.08,1)
    else if(m.endsWith('wall'))box(.1,0,.1,.9,1,.9)
    else if(['lantern','flower_pot','azure_bluet'].includes(m))box(.26,m==='lantern'?.4:0,.26,.74,m==='lantern'?1:.5,.74)
    else box(0,0,0,1,1,1)
  }
  ctx.globalAlpha=1
  for(let p of highlight)poly(p,null,'#39ffd5',1.7)
 }
 function pick(x,y){
  for(let i=hits.length-1;i>=0;i--){
   let [p,c]=hits[i],inside=false
   for(let j=0,k=p.length-1;j<p.length;k=j++){
    let [a,b]=p[j],[f,h]=p[k]
    if((b>y)!==(h>y)&&x<(f-a)*(y-b)/(h-b)+a)inside=!inside
   }
   if(inside)return select(c)
  }
  select(null)
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,elev,dx,dy,e.shiftKey||flat||e.button===2]}
 canvas.onpointermove=e=>{
  if(!drag)return
  let x=e.clientX-drag[0],y=e.clientY-drag[1]
  if(drag[6]){dx=drag[4]+x;dy=drag[5]+y}
  else{yaw=drag[2]+x*.009;elev=Math.max(.08,Math.min(1.52,drag[3]-y*.008))}
  redraw()
 }
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<4)pick(e.offsetX,e.offsetY);drag=null}
 canvas.onpointercancel=()=>drag=null
 const scale=r=>{zoom=Math.max(.4,Math.min(12,zoom*r));redraw()}
 canvas.onwheel=e=>{e.preventDefault();scale(e.deltaY<0?1.12:1/1.12)}
 new ResizeObserver(redraw).observe(canvas)
 return {set:d=>{data=d;flat=d.flat;redraw()},reset,scale}
}
