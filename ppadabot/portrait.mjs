// 조작실이 이미 읽은 64×64 스킨에서 각 면을 잘라 씁니다. 스킨이 없으면 작업복을 그립니다.
const tones={
  iron:['#f5f7fa','#c7ccd1','#9399a3','#626879'],golden:['#fff3a1','#ffcf35','#cb841c','#935313'],
  diamond:['#b6fffa','#50e4de','#22a9b2','#18647a'],leather:['#d49768','#ae6c40','#794226','#522d21'],
  netherite:['#b6a5aa','#72636d','#4b3f4c','#342c38'],copper:['#ffcc98','#e68e60','#b25836','#823c23'],
  chainmail:['#d5d5db','#aaaab3','#686875','#49495a'],turtle:['#b5e474','#79b55a','#4c853c','#315533']
}
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
export function portrait(host,player){
  const screen=canvas(216,288),g=screen.getContext('2d'),atlas=canvas(64,64),tex=atlas.getContext('2d')
  host.prepend(screen)
  let armor=[],skin=null,x=.35,y=.25,frame
  function render(){
    frame=null
    if(!host.closest('dialog').open)return
    const pixels=player(),aw=pixels?.slim?3:4
    if(skin!==pixels){skin=pixels;if(skin)tex.putImageData(new ImageData(new Uint8ClampedArray(skin.d),64,64),0,0)}
    g.resetTransform();g.clearRect(0,0,216,288);g.imageSmoothingEnabled=false
    g.translate(108,145);g.scale(7.55,7.55)
    const a=x*.39,b=y*.16
    function part(kind,X,Y,w,h,d,u,v,U,V,gear,head=false){
      const angle=head?x*.8:a,pitch=head?y*.47:b
      const co=Math.cos(angle),si=Math.sin(angle),cp=Math.cos(pitch),sp=Math.sin(pitch)
      const cx=X*Math.cos(a),cy=Y*Math.cos(b)+X*Math.sin(a)*Math.sin(b)
      const metal=tones[gear?.replace(/^minecraft:/,'').split('_')[0]]
      function face(dx,dy,dz,xx,xy,xz,yx,yy,yz,W,H,s,t,shadow){
        const point=(i,j,k)=>[i*co+k*si,j*cp+(i*si-k*co)*sp]
        g.save();g.translate(cx,cy);g.transform(...point(xx,xy,xz),...point(yx,yy,yz),...point(dx,dy,dz))
        function rect(color,i=0,j=0,l=W,m=H){g.fillStyle=color;g.fillRect(i,j,l,m)}
        if(skin){
          g.drawImage(atlas,u+s,v+t,W,H,0,0,W,H)
          g.drawImage(atlas,U+s,V+t,W,H,0,0,W,H)
        }else if(head){
          rect('#edaf79');rect('#b96d49',0,6,W,2);rect('#4f3024',0,0,W,2)
          if(!shadow){
            for(const i of [1,5]){rect('#fff',i,4,2,1);rect('#244061',i===1?2:5,4,1,1)}
            rect('#d48c5e',3,5,2,1);rect('#874a37',3,6,2,1)
          }
          rect('#f4ac23',0,0,W,2);rect('#ffd741',0,2,W,1)
          if(!shadow)rect('#fff5c8',3,0,2,2)
        }else if(kind==='leg'){
          rect('#364b6e');rect('#273957',0,9,W,1);rect('#503c32',0,10,W,2)
        }else{
          rect('#317ac5');rect('#2465a9',0,4,W,2)
          if(kind==='arm')rect('#da9768',0,6,W,6)
          else{rect('#f4b733',1,0,1,9);rect('#f4b733',6,0,1,9);rect('#e3a536',0,9,W,2)}
        }
        function plate(p,j,n){
          rect(p[1],0,j,W,n);rect(p[0],0,j,W,1);rect(p[2],0,j+n-2,W,1);rect(p[3],0,j+n-1,W,1)
          rect(p[0],0,j+1,1,Math.max(1,n-3));rect(p[2],W-1,j+1,1,n-2)
        }
        if(metal){
          if(head){plate(metal,0,shadow?H:4);if(!shadow)for(const i of [0,7])rect(metal[2],i,4,1,3)}
          else if(kind==='arm')plate(metal,0,6)
          else if(kind==='leg')plate(metal,0,10)
          else{plate(metal,0,H);rect(metal[3],2,0,4,1);rect(metal[2],3,1,2,1)}
        }
        const boots=tones[armor[3]?.name.replace(/^minecraft:/,'').split('_')[0]]
        if(kind==='leg'&&boots)plate(boots,7,5)
        if(shadow)rect('rgba(10,13,25,.30)')
        g.restore()
      }
      if(si>0)face(-w/2,-h/2,-d/2,0,0,1,0,1,0,d,h,0,d,true)
      else if(si<0)face(w/2,-h/2,d/2,0,0,-1,0,1,0,d,h,w+d,d,true)
      if(sp>0)face(-w/2,-h/2,-d/2,1,0,0,0,0,1,w,d,d,0,true)
      else if(sp<0)face(-w/2,h/2,d/2,1,0,0,0,0,-1,w,d,d+w,0,true)
      face(-w/2,-h/2,d/2,1,0,0,0,1,0,w,h,d,d,false)
    }
    if(armor[1]?.name.endsWith('elytra')){
      for(const sign of [-1,1]){
        g.save();g.translate(sign*3,-7);g.rotate(-sign*.29)
        for(const [base,w,len] of [['#504b62',6,19],['#878399',5,17],['#c6c3d3',1,15]]){
          g.fillStyle=base;g.fillRect(sign>0?0:-w,0,w,len)
        }
        g.restore()
      }
    }
    const limb=s=>part('arm',s*(4+aw/2),-2,aw,12,4,...(s<0?[40,16,40,32]:[32,48,48,48]),armor[1]?.name)
    const side=a>=0?1:-1
    limb(side)
    for(const s of [side,-side])part('leg',2*s,10,4,12,4,...(s<0?[0,16,0,32]:[16,48,0,48]),armor[2]?.name)
    part('body',0,-2,8,12,4,16,16,16,32,armor[1]?.name)
    limb(-side)
    part('head',0,-11.45,8,8,8,0,0,32,0,armor[0]?.name,true)
  }
  function update(gear){if(gear)armor=gear;if(!frame)frame=requestAnimationFrame(render)}
  host.closest('dialog').addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return
    const r=screen.getBoundingClientRect()
    x=Math.tanh((e.clientX-r.left-r.width/2)/r.width)
    y=Math.tanh((e.clientY-r.top-r.height*.2)/r.height)
    update()
  })
  return update
}
