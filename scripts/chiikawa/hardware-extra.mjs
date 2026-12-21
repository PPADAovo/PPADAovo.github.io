import {buildHang} from './hang-fit.mjs';
// Fittings calibrated in units of 1.4 from the top of the charm to the
// crown of the clasp. Per-product scale is measured on the full photograph.
function studio(T,group){
  const tau=Math.PI*2;
  const mat=(color,roughness=.46,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const add=(name,geometry,m,x=0,y=0,z=0)=>{
    const obj=new T.Mesh(geometry,m);obj.name=name;obj.position.set(x,y,z);group.add(obj);return obj;
  };
  const tube=(name,pts,d,m,segments=40,closed=false)=>{
    const curve=new T.CatmullRomCurve3(pts.map(t=>new T.Vector3(...t)),closed);
    return add(name,new T.TubeGeometry(curve,segments,d,10,closed),m);
  };
  const ring=(name,x,y,z,r,d,m,yaw=0)=>{
    const obj=add(name,new T.TorusGeometry(r,d,12,56),m,x,y,z);obj.rotation.y=yaw;return obj;
  };
  const sleeve=(name,x,y,z,r,h,m)=>add(name,new T.CylinderGeometry(r,r,h,36),m,x,y,z);
  const plate=(name,shape,m,z,depth,bevel=.004)=>add(name,new T.ExtrudeGeometry(shape,{depth,steps:1,bevelThickness:bevel,bevelSize:bevel,bevelSegments:4,curveSegments:40}),m,0,0,z);
  const steel=mat('#d0c9be',.224,.79);
  return {T,group,tau,mat,add,tube,ring,sleeve,plate,steel};
}
export function specialHardware(T,p){
  if(p.hang)return buildHang(studio(T,new T.Group()),p);
  if(!p.fitting?.colors)return null;
  const group=new T.Group(),s=studio(T,group);
  group.userData.scale=p.fitting.scale;
  if(p.n>=1909&&p.n<=1926)parkClasp(s,p);
  else if(p.n>=1860&&p.n<=1867)babyCord(s,p);
  else return null;
  return group;
}
function parkClasp(s,p){
  const {T,group,mat,ring,tube,sleeve,plate,steel}=s;
  group.name='Chiikawa Park • tinted acrylic carabiner';
  const [base,deep]=p.fitting.colors;
  const shade=new T.Color(base),tone=new T.Color(deep);
  const i=p.n-1909,unit=1.4/p.fitting.px;
  const radius=[141,142,159,161,154,144,153,165,166,148,157,158,165,159,156,162,155,155][i]*unit;
  const x=[-8,-10,-32,-25,-7,-10,18,-46,-13,21,-9,-22,-9,-14,-18,18,-3,-15][i]*unit;
  const y=1.4-radius,inside=radius*.605;
  const begin=-2.327,end=2.947;
  const shape=new T.Shape();
  shape.absarc(x,y,radius,begin,end,false);
  shape.absarc(x,y,inside,end,begin,true);
  shape.closePath();
  const acrylic=new T.MeshPhysicalMaterial({roughness:.19,metalness:.04,clearcoat:.89,clearcoatRoughness:.14,vertexColors:true});
  const frame=plate('gradient acrylic • C frame',shape,acrylic,-.049,.098,.007);
  const pos=frame.geometry.attributes.position,col=[];
  for(let j=0;j<pos.count;j++){
    const f=Math.min(1,Math.max(0,.5+.22*(pos.getX(j)-x)/radius-.435*(pos.getY(j)-y)/radius));
    const c=shade.clone().lerp(tone,f);if(Math.abs(pos.getZ(j))<.049)c.multiplyScalar(.73);
    col.push(c.r,c.g,c.b);
  }
  frame.geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));
  arcLettering(s,x,y,radius,.0565);
  const gate=x-.51*radius,top=y+.295*radius,bottom=y-.677*radius;
  tube('folded spring wire',[[gate+.026,bottom,-.049],[gate+.017,bottom-.017,-.092],[gate+.017,top,-.083],[gate,top+.022,0],[gate-.007,top,.086],[gate-.007,bottom-.031,.091],[gate+.019,bottom-.048,.05]],.0125,steel,56);
  for(const side of [-1,1]){
    const pivot=sleeve('gate • pivot',gate+.007,bottom-.033,.057*side,.023,.012,steel);
    pivot.rotation.x=Math.PI/2;
  }
  // The key ring straddles the C-frame and the bottom swivel.
  const anchorY=y-radius*.803,splitRadius=.184;
  const split=ring('double split ring',-.027,anchorY,.003,splitRadius,.0175,steel,.69);
  const second=ring('double split ring • return',-.011,anchorY,-.011,splitRadius,.012,steel,.69);
  split.scale.y=second.scale.y=1.03;
  const postY=anchorY-splitRadius;
  const molded=mat(p.second,.58,.02);
  ring('moulded lug',0,.037,0,.043,.022,molded);
  sleeve('lug foot',0,.001,0,.039,.064,molded);
  ring('lower swivel eye',0,.096,0,.064,.012,steel,1.21).scale.y=.96;
  const mid=Math.max(.157,(postY+.15)*.5);
  sleeve('swivel bearing',0,mid,0,.044,.056,steel);
  sleeve('swivel spindle',0,(postY+.14)*.5,0,.018,Math.max(.047,postY-.115),steel);
  for(const d of [-1,1])ring('spindle collar',0,mid+.024*d,0,.0435,.0055,steel).rotation.x=Math.PI/2;
  ring('upper swivel eye',-.004,postY-.012,0,.048,.012,steel,1.05);
  if(!p.fitting.tag||!p.extraPaint)return;
  const tag=p.fitting.tag;
  const [ox,oy,w,h]=tag.span,poly=[];
  const ax=.185,ay=anchorY-.105;
  const tx=ax+ox*unit,ty=ay-oy*unit;
  for(let j=0;j<tag.poly.length;j+=2)poly.push(new T.Vector2(tx+tag.poly[j]*w*unit/4095,ty-tag.poly[j+1]*h*unit/4095));
  const badge=new T.Shape(poly);
  const clear=new T.MeshPhysicalMaterial({color:'#e6ebf5',clearcoat:.87,roughness:.21});
  plate('miniature Park tag • resin',badge,clear,.078,.043,.0034);
  const art=new T.ShapeGeometry(badge),a=art.attributes.position,u=art.attributes.uv;
  for(let j=0;j<u.count;j++)u.setXY(j,(a.getX(j)-tx)/(w*unit),1+(a.getY(j)-ty)/(h*unit));
  const print=s.add('miniature Park tag • ink',art,mat(0xffffff,.4),0,0,.1255);
  print.userData.paint=2;
  const pivot=poly.reduce((a,b)=>a.distanceToSquared(new T.Vector2(ax,ay))<b.distanceToSquared(new T.Vector2(ax,ay))?a:b);
  const tx0=pivot.x+.016,ty0=pivot.y-.004;
  // Lace the companion tag through the split ring. The ends lie on
  // opposite faces, even on the taller three-star charm.
  tube('tag • jump ring',[[.03,anchorY-.151,-.096],[.005,anchorY-.118,-.03],[.029,anchorY-.107,.026],
    [tx0-.047,ty0+.018,.156],[tx0,ty0,.148],[tx0+.011,ty0-.008,.104],[tx0,ty0,.048],
    [.109,anchorY-.135,-.046]],.01,steel,42,true);
}
function arcLettering(s,cx,cy,r,z){
  const {T,mat,add}=s;
  const letters={
    C:[[[.87,.81],[.67,1],[.29,1],[.08,.79],[.04,.52],[.08,.21],[.29,0],[.67,0],[.87,.19]]],
    H:[[[0,0],[0,1]],[[.83,0],[.83,1]],[[0,.53],[.83,.53]]],
    I:[[[.5,0],[.5,1]]],
    K:[[[0,0],[0,1]],[[0,.44],[.79,1]],[[.25,.61],[.84,0]]],
    A:[[[0,0],[.43,1],[.51,1],[.9,0]],[[.21,.38],[.72,.38]]],
    W:[[[0,1],[.25,.05],[.33,.05],[.6,.68],[.89,.05],[.96,.05],[1.18,1]]]
  };
  const coords=[],ix=[];
  let offset=0;
  const text='CHIIKAWA',widths=[1.23,1.23,.67,.67,1.23,1.28,1.59,1.2];
  for(let j=0;j<text.length;j++){
    const letter=text[j],u=offset-(letter==='I'?.27:0);offset+=widths[j];
    for(const path of letters[letter]){
      for(let k=1;k<path.length;k++){
        const [x1,y1]=path[k-1],[x2,y2]=path[k],len=Math.hypot(x2-x1,y2-y1);
        const a=(x2-x1)*.088/len,b=(y2-y1)*.088/len;
        const start=coords.length/3;
        for(const [dx,dy] of [[x1-a+b,y1-b-a],[x2+a+b,y2+b-a],[x2+a-b,y2+b+a],[x1-a-b,y1-b+a]]){
          const angle=2.27-(u+dx)*.171,d=r*(.74+.132*dy);
          coords.push(cx+Math.cos(angle)*d,cy+Math.sin(angle)*d,z);
        }
        ix.push(start,start+1,start+2,start,start+2,start+3);
      }
    }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setIndex(ix);g.computeVertexNormals();
  add('arc lettering • CHIIKAWA',g,mat('#e8e9f4',.51));
}
function babyCord(s,p){
  const {T,group,mat,ring,tube,sleeve,plate,steel,tau}=s;
  group.name='Kiramekko • terry loop';
  const tint=new T.Color(p.fitting.colors[0]),ivory=mat('#edece8',.39,.06);
  const fleece=mat(tint,.95),cover=mat(tint.clone().lerp(new T.Color('#ffffff'),.146),.78);
  const hoop=ring('powder-coated spring ring',0,.14,0,.099,.0158,ivory);
  sleeve('cloth tab',0,.019,0,.028,.085,fleece).scale.z=.68;
  ring('tab • stitched edge',0,.042,0,.023,.011,fleece,Math.PI/2);
  const hinge=sleeve('spring ring • hinge',-.075,.073,0,.019,.037,ivory);
  hinge.rotation.x=Math.PI/2;
  sleeve('hinge pin',-.075,.073,.019,.009,.007,steel).rotation.x=Math.PI/2;
  const path=new T.CatmullRomCurve3([[0,.223,-.032],[0,.31,-.023],[-.019,.51,-.023],[-.087,.805,-.018],
    [-.137,1.177,-.007],[-.12,1.302,0],[-.059,1.349,0],[0,1.358,0],[.064,1.345,0],[.118,1.289,.012],
    [.134,1.183,.018],[.094,.873,.021],[.029,.538,.024],[0,.391,.028],[0,.269,.028],[0,.207,.02],[0,.197,-.012]].map(v=>new T.Vector3(...v)),true);
  const cord=new T.TubeGeometry(path,224,.0398,22,true);
  const positions=cord.attributes.position,normals=cord.attributes.normal,colors=[];
  let state=1898+p.n;
  const rand=()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296};
  for(let j=0;j<positions.count;j++){
    const v=new T.Vector3().fromBufferAttribute(positions,j),u=new T.Vector3().fromBufferAttribute(normals,j);
    const d=(rand()-.5)*.0045;
    v.addScaledVector(u,d);positions.setXYZ(j,v.x,v.y,v.z);
    const shade=.87+.13*rand();colors.push(shade,shade,shade);
  }
  cord.computeVertexNormals();const pile=fleece.clone();pile.vertexColors=true;
  cord.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  s.add('brushed polyester hand loop',cord,pile);
  const wrap=[];
  for(let j=0;j<=144;j++){
    const a=tau*5.3*j/144;
    wrap.push([Math.cos(a)*.048,.307+.212*j/144,Math.sin(a)*.056]);
  }
  tube('wound keeper • spiral',wrap,.0236,cover,166);
  // Small translucent charm on a jump ring.
  ring('tag loop',.113,.194,.018,.052,.0065,steel,.61).scale.y=.42;
  const heart=new T.Shape();
  heart.moveTo(.171,.215);heart.bezierCurveTo(.17,.276,.246,.284,.262,.226);
  heart.bezierCurveTo(.273,.284,.367,.276,.347,.199);
  heart.bezierCurveTo(.328,.157,.284,.136,.258,.116);
  heart.bezierCurveTo(.223,.144,.169,.17,.171,.215);
  const tag=plate('milk-glass heart tag',heart,new T.MeshPhysicalMaterial({color:'#f7f4ff',roughness:.36,opacity:.74,transparent:true,clearcoat:.68}),.003,.016,.004);
  tag.geometry.translate(-.17,-.21,0).rotateZ(-.96).translate(.159,.213,0);
}
const fans=['#bed0fc','#d0d0d4','#fbbc13','#c1ff72','#f0bfec','#ffeb82','#a6e6ff','#fec3da'];
export function fanHoles(T,p,shape,w,h){
  if(!p.fitting?.pin)return;
  const [u,v]=p.fitting.pin,[j,k]=p.fitting.hole;
  const lug=new T.Path();lug.absarc((u-.5)*w,(.5-v)*h,.033*w,0,2*Math.PI,true);shape.holes.push(lug);
  const x=(j-.5)*w,y=(.5-k)*h,r=.033*w;
  const cut=new T.Path();
  cut.moveTo(x-r,y+.13*r);
  cut.bezierCurveTo(x-r,y+.81*r,x-.66*r,y+.8*r,x,y+.79*r);
  cut.bezierCurveTo(x+.74*r,y+.8*r,x+r,y+.7*r,x+r,y+.17*r);
  cut.bezierCurveTo(x+r,y-.21*r,x+.53*r,y-.86*r,x,y-.89*r);
  cut.bezierCurveTo(x-.5*r,y-.84*r,x-r,y-.3*r,x-r,y+.13*r);
  shape.holes.push(cut);
}
export function fanAccents(T,p,group,w,h){
  if(!p.fitting?.gem)return;
  const s=studio(T,group),[u,v]=p.fitting.gem,finish=fans[p.n-2064];
  const x=(u-.5)*w,y=(.5-v)*h,r=w*.059,clear=new T.Color(finish);
  const outline=[[0,.71],[-.28,.85],[-.62,.84],[-.91,.62],[-1,.29],[-.95,0],[-.8,-.35],[-.48,-.72],[-.21,-.91],[0,-.97],
    [.21,-.91],[.48,-.72],[.8,-.35],[.95,0],[1,.29],[.91,.62],[.62,.84],[.28,.85]];
  for(const side of [-1,1]){
    const profile=new T.Shape(outline.map(([a,b])=>new T.Vector2(x+a*r,y+b*r)));
    const rim=s.plate('heart jewel • foil backing',profile,s.mat(clear.clone().multiplyScalar(.73),.21,.46),0,.008,.0028);
    rim.position.z=side===1?.047:-.055;
    const vertices=[],colors=[],ix=[];
    const push=(k,z,brightness)=>{
      const c=clear.clone().lerp(new T.Color('#ffffff'),brightness);
      for(const [a,b] of outline){
        vertices.push(x+r*a*k,y+r*b*k,side*(.055+z*r));
        colors.push(c.r,c.g,c.b);
      }
    };
    push(1,0,.12);push(.89,.26,.52);push(.63,.4,.05);
    const count=outline.length;
    for(let k=0;k<2;k++)for(let i=0;i<count;i++){
      const a=i+count*k,b=(i+1)%count+count*k;
      ix.push(a,b,b+count,a,b+count,a+count);
    }
    for(let i=0;i<count;i++)ix.push(i+count*2,(i+1)%count+count*2,count*3);
    vertices.push(x,y,.055*side+side*r*.42);colors.push(clear.r,clear.g,clear.b);
    if(side===-1)ix.reverse();
    const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.setIndex(ix);
    const flat=geom.toNonIndexed();flat.computeVertexNormals();
    const gem=new T.MeshPhysicalMaterial({vertexColors:true,metalness:.18,roughness:.14,clearcoat:1,clearcoatRoughness:.08,ior:1.56});
    s.add(side===1?'heart rhinestone • front':'heart rhinestone • reverse',flat,gem);
  }
}
