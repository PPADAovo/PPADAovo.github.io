// Oyster Perpetual 41, ref. 134300. The 21 mm lug / 16 mm last link widths
// follow hands-on measurements. Link sections, articulation angles and the
// closed clasp are reconstructed from photographs, all in millimetres.
// https://www.rolex.com/watches/oyster-perpetual/m134300-0004
// https://www.youtube.com/watch?v=_-OVQHBk5no
const rows = 8, seam = .057, half = 1.63, startY = 23.25, startZ = -2.65;
const tau = 2 * Math.PI;
const clamp = t => Math.max(0, Math.min(1, t));
const ease = t => clamp(t) ** 2 * (3 - 2 * clamp(t));
const lerp = (a,b,t) => a + (b-a)*t;

// The clasp, its transverse bores, folding blades and last two links are
// concentric. Keep the bracelet tangent to this arc at the last shoulder.
const railHalf=8.746, coverHalf=8.80;
const radius=40.5, shoulderAngle=Math.asin(16/radius), reach=radius*shoulderAngle;
const centreZ=-48+radius*Math.cos(shoulderAngle);
const curved=(s,h=0)=>{
  const a=s/radius;
  return {y:(radius-h)*Math.sin(a),z:centreZ-(radius-h)*Math.cos(a)};
};

// Use a common neutral axis. The top and underside of consecutive links end
// on the same normal plane, even at the tightest bend around the wrist.
function wrist(T) {
  const v = (y,z) => new T.Vector2(y,z);
  const path = new T.CubicBezierCurve(v(startY,startZ), v(38.8,-13),
    v(38.5,-48+22.5*Math.tan(shoulderAngle)), v(16,-48));
  path.arcLengthDivisions = 512;
  const length = path.getLength(), pitch = length/rows;
  const at = (s, h = 0) => {
    let y,z,a;
    if (s > length) {
      const arc=reach-(s-length);
      return {...curved(arc,-h),a:-Math.PI+arc/radius};
    } else {
      const t = path.getUtoTmapping(clamp(s/length));
      const p = path.getPoint(t), d = path.getTangent(t);
      y = p.x; z = p.y; a = Math.atan2(d.y,d.x);
    }
    return {y:y-h*Math.sin(a), z:z+h*Math.cos(a), a};
  };
  // Clearance inside each lug is 0.08. The taper ends before the screws,
  // giving the removable links parallel polished cheeks.
  const width = s => 20.84 - 4.84 * ease(s/(3.4*pitch));
  return {at,pitch,length,width};
}

// A loft through rounded sections. Each link has separate satin faces,
// rolled ends, a narrow specular edge break and bored polished cheeks.
// The bores are triangulated into the two end faces and joined by sleeves.
function linkSolid(T,{s0,s1,x0,x1,surface,holes,terminal,outer,cover,rail}) {
  const pos=[], uv=[], contact=[], brushed=[], bright=[], bore=[], faceNormals=[];
  const put = (x,y,z,s) => {
    pos.push(x,y,z);
    uv.push(x/18+.5,(cover ? y : s)/18);
    // The gap between two knuckles blocks the studio light only near
    // their mating edges. The fixed pin is at the centre of this roll.
    const ds=Math.max(0,Math.min(s-s0,s1-s));
    const dx=Math.max(0,Math.min(x-x0(s),x1(s)-x));
    const occ=(cover ? .51 : rail ? .32 : .472)*Math.exp(-ds/(cover ? .17 : .252));
    const side=cover||rail?0:.34*Math.exp(-dx/.25);
    const level=(1-occ)*(1-side);
    contact.push(level,level,level);
    return pos.length/3-1;
  };
  const quad = (list,a,b,c,d) => list.push(a,b,c,a,c,d);
  const bevel = cover ? .39 : rail ? .262 : terminal ? .12 : .18;
  const samples = terminal ? 24 : 12;
  const steps=cover||rail ? 9 : 5;
  const stages = Array.from({length:steps+1},(_,i)=>{
    const a=i*Math.PI/(2*steps);
    return [bevel*(1-Math.cos(a)),bevel*(1-Math.sin(a))];
  });
  const divisions=cover?54:terminal?14:6;
  // Leave the two fillet widths free. On the narrow side rail even the
  // second interior sample would otherwise fold into the edge radius.
  const edgeFraction=bevel/Math.min(x1(s0)-x0(s0),x1(s1)-x0(s1));
  const innerSamples=Array.from({length:divisions-1},(_,k)=>{
    const t=(k+1)/divisions;
    return lerp(edgeFraction,1-edgeFraction,cover ? .5-.5*Math.cos(Math.PI*t) : t);
  });
  if(cover)for(let i=1;i<14;i++)innerSamples.push(.5+i*.014,.5-i*.014);
  innerSamples.sort((a,b)=>a-b);
  const sections = [
    ...stages.map(([d,b])=>[0,d,b]),
    ...innerSamples.map(t=>[t,0,0]),
    ...stages.slice().reverse().map(([d,b])=>[1,-d,b]),
  ];
  // Machine each tapered side as a plane, so the broad polished flank
  // reflects a contiguous highlight instead of a fan of pin reflections.
  const wall = side => {
    const fx = side ? x1 : x0, l=fx(s0), r=fx(s1);
    if(l===r)return ()=>l;
    const a=surface(s0,0,l),b=surface(s1,0,r),dy=b.y-a.y,dz=b.z-a.z;
    return (y,z)=>lerp(l,r,((y-a.y)*dy+(z-a.z)*dz)/(dy*dy+dz*dz));
  };
  const walls=[wall(0),wall(1)];
  const section = (u,dx,inset) => {
    const points=[];
    const push = (s,h,satin) => {
      // Very shallow crown on the upper link surfaces catches a continuous
      // highlight across the grain. Flat lands are retained at the bores.
      const lift=terminal?0:.046*(4*u*(1-u))*ease(h/half);
      const p=surface(s,h+lift,lerp(x0(s),x1(s),u)+dx);
      const x=lerp(walls[0](p.y,p.z),walls[1](p.y,p.z),u)+dx;
      points.push({x,y:p.y,z:p.z,s,satin,normal:p.normal});
    };
    // On the assembled Oysterclasp the undersides of the cover and the
    // rails seat almost flush. Only the exposed edges get the full roll.
    const low=rail ? inset*.16 : inset;
    const high=cover ? inset*.15 : inset;
    // Carry the satin finish over the convex ends of the links. A mirror
    // finish all the way round the bend would reflect a dark stripe in
    // every joint. Only the side cheeks and a thin edge break are bright.
    const arc = (s,h,r,from) => {
      const stop=h>0 ? high : low;
      const endRadius=cover ? .152-stop*.27 : r-stop;
      for(let i=0;i<=12;i++){
        const a=(from+i/12)*Math.PI/2;
        push(s+endRadius*Math.cos(a),h+(r-stop)*Math.sin(a),
          !cover && !rail && Math.abs(Math.sin(a))>.39);
      }
    };
    const rt=cover ? .32 : rail ? .66 : terminal ? .48 : 1.08;
    const rb=cover ? .5 : terminal ? .7 : 1.23;
    const end=cover ? .152 : rb, start=cover ? .152 : rt;
    arc(s0+end,-half+rb,rb,2);
    for(let k=1;k<samples;k++) push(lerp(s0+end,s1-end,k/samples),-half+low,true);
    arc(s1-end,-half+rb,rb,3);
    arc(s1-start,half-rt,rt,0);
    for(let k=1;k<samples;k++) push(lerp(s1-start,s0+start,k/samples),half-high,true);
    arc(s0+start,half-rt,rt,1);
    return points;
  };
  let previous, ends=[];
  for(let k=0;k<sections.length;k++){
    const points=section(...sections[k]);
    const row=points.map(p=>put(p.x,p.y,p.z,p.s));
    points.forEach((p,i)=>{if(p.normal)faceNormals.push([row[i],p.normal]);});
    if(k===0||k===sections.length-1)ends.push(points);
    if(previous) for(let i=0;i<row.length;i++){
      const j=(i+1)%row.length;
      const satin = (points[i].satin || points[j].satin) && k>=stages.length-1 && k<=sections.length-stages.length+1;
      quad(satin?brushed:bright,previous[i],previous[j],row[j],row[i]);
    }
    previous=row;
  }
  const boreSides=[];
  for(let side=0;side<2;side++){
    const boundary=ends[side];
    const loop=p=>new T.Vector2(p.y,p.z);
    // A screw enters from one side only. The threaded end seats in a
    // blind pocket, leaving the opposing polished flank intact.
    const isBlind = hole => outer===side && hole.entry!==side;
    const apertures=holes.map(hole=>Array.from({length:48},(_,k)=>{
      const {y,z,r,s}=hole;
      const a=-tau*k/48;
      const cy=y+r*Math.cos(a),cz=z+r*Math.sin(a);
      const blind=isBlind(hole);
      return {x:walls[side](cy,cz)+(blind?(side?-.15:.15):0),y:cy,z:cz,s};
    }));
    const counterbore=(_,i)=>outer===side&&holes[i].open&&!isBlind(holes[i]);
    const lipRadius=.022;
    const mouths=apertures.map((h,j)=>!counterbore(h,j) ? h : h.map((p,k)=>{
      const a=-tau*k/h.length;
      return {...p,y:p.y+lipRadius*Math.cos(a),z:p.z+lipRadius*Math.sin(a)};
    }));
    const through=mouths.filter((_,j)=>!isBlind(holes[j]));
    const triangles=T.ShapeUtils.triangulateShape(boundary.map(loop),through.map(h=>h.map(loop)));
    const ids=[...boundary,...through.flat()].map(p=>put(p.x,p.y,p.z,p.s));
    for(const [a,b,c] of triangles)bright.push(ids[a],ids[side?b:c],ids[side?c:b]);
    // Across a polished flank the wrist-facing edge sees much less of
    // the studio than the outside shoulder. Keep this falloff continuous
    // across the screw mouths and independent of the triangulated bores.
    const shade = (i,level) => contact.fill(level,3*i,3*i+3);
    // Use the same normal field on both halves of the clasp wall.
    // A thin shadow remains under the lip of the upper plate.
    if(cover || (rail && outer===side)){
      [...boundary,...through.flat()].forEach(({y,z},j)=>{
        const h=radius-Math.hypot(y,z-centreZ);
        const slope=.077*(h+.525);
        const level=cover ? lerp(.676,.975,clamp((-1.29-h)/1.69))
                          : lerp(.37,.692,clamp((2.02-h)/3.29));
        shade(ids[j],level);
        faceNormals.push([ids[j],new T.Vector3(side?1:-1,-y*slope/radius,slope).normalize()]);
      });
    }
    // A slight roll across each polished outer cheek breaks up the
    // rectangular reflection. Retain the machined pin seating plane.
    if(!rail && !cover && side===outer){
      const mid=(s0+s1)/2, middle=surface(mid,0,0), crown=surface(mid,half,0);
      const up=new T.Vector3(0,crown.y-middle.y,crown.z-middle.z);
      const thickness=up.length();
      up.normalize();
      const plane=new T.Vector3(side ? 1 : -1,0,0);
      const w=walls[side],x=w(middle.y,middle.z);
      plane.y=-plane.x*(w(middle.y+1,middle.z)-x);
      plane.z=-plane.x*(w(middle.y,middle.z+1)-x);
      for(const [j,p] of [...boundary,...through.flat()].entries()){
        const n=plane.clone();
        const dy=p.y-middle.y,dz=p.z-middle.z;
        const h=(dy*up.y+dz*up.z)/thickness;
        n.y+=.028*dy;
        n.z+=.028*dz;
        n.addScaledVector(up,.11*h);
        shade(ids[j],lerp(.125,.78,clamp(.5+.5*h)));
        faceNormals.push([ids[j],n.normalize()]);
      }
    }
    boreSides.push(apertures.map((h,j)=>{
      const bevel=counterbore(h,j);
      const rim=h.map(p=>put(p.x+(bevel?(side?-lipRadius:lipRadius):0),p.y,p.z,p.s));
      if(bevel){
        // A tangent radius between the drilled wall and the cheek gives a
        // fine moving highlight rather than a broad planar counterbore.
        let last=rim;
        for(let step=1;step<=5;step++){
          const a=step*Math.PI/10, t=1-Math.cos(a);
          const inset=lipRadius*(1-Math.sin(a))*(side?-1:1);
          const ring=h.map((p,k)=>{
            const q=mouths[j][k];
            return put(p.x+inset,lerp(p.y,q.y,t),lerp(p.z,q.z,t),p.s);
          });
          for(let k=0;k<h.length;k++){
            const n=(k+1)%h.length;
            if(side)quad(bright,last[k],last[n],ring[n],ring[k]);
            else quad(bright,ring[k],ring[n],last[n],last[k]);
          }
          last=ring;
        }
      }
      // Blind seats for the fixed pins. Only the adjustment screws show
      // through the outer side of the final, removable links.
      if(isBlind(holes[j])) {
        const {y,z,s}=holes[j];
        const cap=put(walls[side](y,z)+(side?-.15:.15),y,z,s);
        const face=h.map(p=>put(p.x,p.y,p.z,p.s));
        for(let k=0;k<h.length;k++){
          const next=(k+1)%h.length;
          bright.push(cap,face[side?k:next],face[side?next:k]);
        }
      }
      return rim;
    }));
  }
  boreSides[0].forEach((rim,j)=>{
    const next=boreSides[1][j];
    rim.forEach((v,i)=>{const k=(i+1)%rim.length;quad(bore,v,rim[k],next[k],next[i]);});
  });
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new T.Float32BufferAttribute(contact,3));
  g.setIndex([...brushed,...bright,...bore]);
  g.addGroup(0,brushed.length,0);
  g.addGroup(brushed.length,bright.length+bore.length,1);
  g.computeVertexNormals();
  for(const [i,n] of faceNormals)g.attributes.normal.setXYZ(i,n.x,n.y,n.z);
  return g;
}

export function buildBracelet({T,part,mat,disk,fixMirroredWinding,caseReflection}) {
  const {at,width,pitch,length} = wrist(T);
  const satin = mat.satin.clone(), polished=mat.polish.clone();
  satin.color.set(0xe8e9eb);
  // Overlap fine abrasive scratches and longer, wider passes left by
  // the finishing belt. Keep both maps periodic over the 18 mm UV tile.
  {
    const width=1024, height=256, tone=new Uint8Array(width*height*4);
    const finish=new Uint8Array(tone.length);
    let seed=134300;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    const strokes=(cols,rows)=>{
      const field=Float32Array.from({length:cols*rows},()=>2*rand()-1);
      return (i,j)=>{
        const x=i*cols/width,y=j*rows/height;
        const a=Math.floor(x),b=Math.floor(y),c=(a+1)%cols,d=(b+1)%rows;
        const t=ease(x-a);
        return lerp(lerp(field[b*cols+a],field[b*cols+c],t),
                    lerp(field[d*cols+a],field[d*cols+c],t),ease(y-b));
      };
    };
    const fine=strokes(width,31), streak=strokes(width,5);
    const medium=strokes(384,11), broad=strokes(112,4);
    for(let i=0;i<width;i++){
      for(let j=0;j<height;j++){
        const f=fine(i,j),s=streak(i,j),m=medium(i,j),b=broad(i,j);
        const k=4*(i+j*width);
        const level=218+10*f+8*s+5*m+2*b;
        tone[k]=tone[k+1]=tone[k+2]=level;
        // Three reads relief from red and microsurface roughness from
        // green. A deep furrow should scatter light, even in a highlight.
        finish[k]=128+54*f+32*s+22*m+9*b;
        finish[k+1]=204-20*f-10*s-8*m-4*b;
        tone[k+3]=finish[k+3]=255;
      }
    }
    const grain=data=>{
      const tex=new T.DataTexture(data,width,height);
      tex.anisotropy=8;
      tex.wrapS=tex.wrapT=T.RepeatWrapping;
      tex.minFilter=T.LinearMipmapLinearFilter;
      tex.magFilter=T.LinearFilter;
      tex.generateMipmaps=true;
      tex.needsUpdate=true;
      return tex;
    };
    satin.map=grain(tone);
    satin.roughnessMap=satin.bumpMap=grain(finish);
  }
  Object.assign(satin,{roughness:.465,anisotropy:.63,bumpScale:.00242,envMapIntensity:1.04,vertexColors:true});
  polished.color.set(0xe1e6ed);
  Object.assign(polished,{envMap:caseReflection,roughness:.063,anisotropy:0,metalness:1,envMapIntensity:1.31});
  const cheek=polished.clone();
  Object.assign(cheek,{vertexColors:true,roughness:.058});
  const steel=[satin,cheek];
  const fastener=polished.clone();
  Object.assign(fastener,{roughness:.127,envMapIntensity:1.05});
  const slotSteel=mat.dark.clone();
  slotSteel.color.set(0x535a62);
  Object.assign(slotSteel,{metalness:.84,roughness:.51,envMapIntensity:.61});
  const add=(id,label,g,m=steel,x=0,y=0,z=0)=>part(id,label,'bracelet',g,m,x,y,z);
  const axle=(id,label,g,m,x,y,z)=>{
    const n=add(id,label,g,m,x,y,z);
    n.rotation.y=Math.PI/2;
    return n;
  };
  const collar=(id,y,z,r,x,side)=>{
      // Two bevelled lands and a recessed driver seat, cut all the way
      // across. This groove remains readable at grazing angles.
      const a=Math.asin(.12/(r-.03));
      const lands=[0,Math.PI].map(b=>{
        const s=new T.Shape();
        s.absarc(0,0,r-.03,b+a,b+Math.PI-a,false);
        s.closePath();
        return s;
      });
      const g=new T.ExtrudeGeometry(lands,{depth:.132,bevelThickness:.023,bevelSize:.023,
        bevelSegments:4,curveSegments:24});
      g.translate(0,0,-.141);
      g.rotateZ(Math.sin(y)*1.28);
      axle(id+'-slot','일자 드라이버 홈 바닥',disk(r,.012),slotSteel,(x-.172)*side,y,z);
      const head=axle(id,'브레이슬릿 체결 나사 머리',g,fastener,x*side,y,z);
      head.rotation.y*=side;
  };
  // The spring tube, stepped shoulders and protruding plungers
  // follow the same transverse axis as the holes in both end pieces.
  const tubeProfile=[[0,-11.25],[.35,-11.25],[.35,-10.45],[.66,-10.45],[.66,-10.26],
    [.48,-10.26],[.48,-10],[.74,-10],[.74,-9.78],[.81,-9.72]];
  const tube = new T.LatheGeometry([...tubeProfile,...tubeProfile.slice().reverse().map(([r,x])=>[r,-x])]
    .map(([r,x])=>new T.Vector2(r,x)),32);
  tube.rotateX(Math.PI/2);

  // Every other knuckle is shifted one half pitch. The centre tongue of
  // the solid end piece carries the first pin, the clasp ears the last.
  const pinAt = k => {
    const s = (.25+k*.5)*pitch, open = k===2*rows || (k%2===1 && k>=11);
    const entry = open ? (k===2*rows ? 0 : 1) : null;
    return {...at(s,-.17),s,open,entry,r:open ? .768 : .51};
  };
  const pins=Array.from({length:2*rows+1},(_,k)=>pinAt(k));
  const span = col => {
    // The centre of the Oyster remains broad while the two outer rows
    // narrow. This also keeps the seams parallel across each adjacent pair.
    const low = ()=>-4.32 + seam/2, high = ()=>-low();
    if(col===0)return {x0:low,x1:high};
    return col<0 ? {x0:s=>-width(s)/2,x1:s=>low(s)-seam,outer:0} :
      {x0:s=>high(s)+seam,x1:s=>width(s)/2,outer:1};
  };
  // Fit the hollowed case-facing arc rather than slicing a straight bar
  // across the case. The visible upper and lower shoulders follow the lugs.
  const fit = (s,h,x) => {
    if(s>=0)return at(s,h);
    const u=clamp(1+s/5.2);
    const inner=Math.sqrt(20.075**2-x*x), edge=at(0,h);
    const y=lerp(inner,edge.y,u);
    const top = 2.55-.0595*(y-16)**2-.16;
    const bottom = -3.55-.0238*(y-16)**2+.24;
    const z=lerp(bottom,top,.5+.5*h/half);
    return {y,z:lerp(z,edge.z,ease((u-.42)/.58))};
  };
  const spring={s:-2.1,y:21.65,z:-2,r:.85};
  const makePair = (id,label,g,centre,angle=0) => {
    const {x=0,y,z}=centre;
    g.translate(-x,-y,-z);
    g.rotateX(-angle);
    for(const sign of [1,-1]){
      const geo=sign>0 ? g : fixMirroredWinding(g.clone().scale(1,-1,1));
      const n=add(id(sign),label(sign),geo,steel,x,sign*y,z);
      n.rotation.x=sign*angle;
    }
  };
  for(const col of [-1,0,1]){
    const centre=col===0;
    const g=linkSolid(T,{s0:-5.2,s1:(centre ? .5*pitch : 0)-seam/2,
      x0:()=>span(col).x0(0),x1:()=>span(col).x1(0),surface:fit,terminal:true,
      holes:centre?[spring,pins[0]]:[spring]});
    makePair(sign=>'end-link-'+sign+(centre?'':'-wing-'+col),
      ()=>centre?'곡면 솔리드 엔드 링크 · 중앙 돌출부':'러그 밀착형 엔드 링크 어깨',g,{y:21.65,z:-2});
  }
  // Solid links carry more metal at the shoulder and slim down with
  // the taper. Return to the hinge section on the last pitch so that
  // the folded clasp and the existing pins share their original axes.
  const sectionScale=s=>1+(.058+.042*(width(s)-16)/4.84)*ease((length-s)/pitch);
  for(let row=0;row<rows;row++)for(const col of [-1,0,1]){
    const centre=col===0, first=row*2+(centre?1:0);
    const s0 = (row+(centre ? .5 : 0))*pitch, s1=s0+pitch;
    const g=linkSolid(T,{s0:s0+seam/2,s1:s1-seam/2,...span(col),
      surface:(s,h)=>at(s,h*sectionScale(s)+(centre ? .11 : -.015)),holes:[pins[first],pins[first+1]]});
    const pin=pins[first];
    const angle=at((s0+s1)/2).a;
    const origin={x:col*(width(pin.s)/4+2.16),y:pin.y+.8*Math.sin(angle),z:pin.z-.8*Math.cos(angle)};
    makePair(sign=>'link-'+sign+'-'+row+'-'+col,
      sign=>(sign>0?'12':'6')+'시 브레이슬릿 '+(row+1)+'열 '+(centre?'중앙':'측면')+' 링크',g,origin,angle);
  }
  for(const sign of [-1,1]){
    axle('springbar-'+sign,'엔드 링크 스프링 바',tube,polished,0,sign*21.65,-2);
    pins.forEach(({s,y,z,open,entry},k)=>{
      const x=k===2*rows ? railHalf : width(s)/2;
      const side=entry ? 1 : -1, pinLength=2*x-(open ? .43 : k===0 ? .68 : .52);
      const id=(k%2?'link-pin-':'hinge-pin-')+sign+'-'+Math.floor(k/2);
      const shaft=disk(open ? .73 : .466,pinLength);
      if(open)shaft.translate(0,0,-.015*side);
      axle(id,'브레이슬릿 관통 핀',shaft,polished,0,sign*y,z);
      if(open)collar('link-head-'+sign+'-'+Math.floor(k/2)+'-'+side,sign*y,z,.751,x-.05,side);
    });
  }
  buildClasp({T,add,axle,polished,steel,at,length,pitch,pins,makePair});
}

function buildClasp({T,add,axle,polished,steel,at,length,pitch,pins,makePair}){
  // The fold is presented closed. The two shoulders on each end interleave
  // with the last projecting centre link, on that link's own cross pin.
  for(const side of [-1,1]){
    const ear=linkSolid(T,{s0:length+seam/2,s1:length+pitch/2-seam/2,terminal:true,
      x0:()=>side<0?-8:4.32+seam/2,x1:()=>side<0?-4.32-seam/2:8,
      holes:[pins.at(-1)],surface:at});
    makePair(sign=>'clasp-ear-'+sign+'-'+side,()=>'버클 연결 힌지',ear,{y:14,z:-48.5});
  }
  // The shorter lifting tab occupies roughly one fifth of the visible
  // cover. Its seam must pass through the side rails on the same radius.
  const edge=reach-pitch/2-.056, split=7.96, bodyEnd=split-.032, tabStart=split+.032;
  const plate = (id,name,x0,x1,a,b,lo,hi,m=steel,scallop=0,holes=[])=>{
    const rail=id.startsWith('clasp-rail-');
    const g=linkSolid(T,{s0:a,s1:b,x0:()=>x0,x1:()=>x1,terminal:true,holes,cover:!!scallop,
      rail,outer:rail ? (x0<0?0:1) : undefined,
      surface:(s,h,x)=>{
        const u=(s-a)/(b-a);
        // The long leaf nests into the recess in the short lifting
        // tab, preserving a shallow, curved reveal across the join.
        // Both outer corners roll away from the hinge, without
        // incising long decorative lines in the continuous brushed face.
        const lip=scallop ? Math.cos(clamp(Math.abs(x)/4.25)*Math.PI/2)**2 : 0;
        const cut=id==='clasp-cover'?ease(2*u-1):ease(1-2*u);
        const corner=.98;
        const fraction=clamp(1-(coverHalf-Math.abs(x))/corner);
        const rounding=scallop ? corner*(1-Math.sqrt(1-fraction*fraction)) : 0;
        const y=s-lip*cut*scallop+rounding*(1-2*ease(u));
        const p=curved(y,lerp(lo,hi,.5+.5*h/half));
        // Follow the cylindrical face right up to the curved finger recess.
        // Face-area averaging here can otherwise leave triangular reflections
        // between the irregularly spaced samples around the recess.
        if(Math.abs(h)===half){
          p.normal=new T.Vector3(0,-Math.sin(y/radius),Math.cos(y/radius)).multiplyScalar(Math.sign(h));
        }
        return p;
      }});
    const x=(x0+x1)/2,y=(a+b)/2,z=curved(y,(lo+hi)/2).z;
    g.translate(-x,-y,-z);
    return add(id,name,g,m,x,y,z);
  };
  // Uniformly curved cover, unbroken satin grain and scalloped fingernail
  // relief at the opening blade. No projecting safety flip-lock on this model.
  // The broad, gently curved clasp reflects the same long softboxes
  // as the case. The smaller links retain the studio's narrower panels.
  const face=steel[0].clone();
  Object.assign(face,{envMap:polished.envMap,envMapIntensity:.685,roughness:.478});
  const coverFinish=[face,steel[1]];
  plate('clasp-cover','아치형 폴딩 버클 덮개',-coverHalf,coverHalf,-edge,bodyEnd,-2.98,-1.29,coverFinish,-.365);
  plate('clasp-lift','버클 개방 탭',-coverHalf,coverHalf,tabStart,edge,-3.115,-1.29,coverFinish,-.612);
  const pivots = [-10.48,10.48].map(s=>({...curved(s,.04),r:.565,s}));
  const mounts = [-1,1].map(k=>({...pins.at(-1),y:k*pins.at(-1).y,s:k*(reach-pitch/4)}));
  for(const side of [-1,1]){
    const bounds=(a,b)=>side<0?[-b,-a]:[a,b];
    const p=pivots[side<0?0:1];
    plate('clasp-rail-'+side,'버클 측면 레일',...bounds(8.055,railHalf),-reach+.48,bodyEnd,-1.27,2.02,
      steel[1],0,[pivots[0],mounts[0]]);
    plate('clasp-rail-lift-'+side,'개방 탭 측면 레일',...bounds(8.055,railHalf),tabStart,reach-.48,-1.27,2.02,
      steel[1],0,[pivots[1],mounts[1]]);
    plate('clasp-fold-'+side,'접이식 안쪽 버클 날개',...bounds(5.8,7.95),-12.2,12.2,-.99,1.32,
      steel[1],0,pivots);
    axle('clasp-hinge-'+side,'접이식 버클 축',new T.CylinderGeometry(.515,.515,2*(railHalf-.2),36).rotateX(Math.PI/2),polished,0,p.y,p.z);
  }
  // The shorter 5 mm comfort extension folds under the lift.
  plate('clasp-easylink','5 mm 길이 조절 링크',-5.7,5.7,7.15,12.15,-1.08,1.04,steel,0,[pivots[1]]);
  plate('clasp-fold','안쪽 접이식 힌지',-5.7,5.7,-12.15,-8.85,-1.08,1.04,polished,0,[pivots[0]]);
  const bladeFinish=steel[0].clone();
  Object.assign(bladeFinish,{roughness:.411,anisotropy:.45,bumpScale:.0019});
  plate('clasp-blade','접이식 버클 블레이드',-5.71,5.71,-12.2,12.2,1.085,2.05,[bladeFinish,polished]);
  plate('clasp-spring','버클 래치 스프링',-4.6,4.6,-8.73,7,-.62,.12,polished);
}
