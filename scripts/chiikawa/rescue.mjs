// Geometry for catalogue listings whose cover photo shows a box, a display
// of variants, or a wrist strap. All lengths here are in approximate mm.
// Profiles use the individual product photograph rather than the box art.
export function rescue(T,p,makeBadge){
  const r=p.rescue;
  if(!r)return null;
  const n=p.n, group=new T.Group(), pi=Math.PI;
  const mat=(color,roughness=.5,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const bright=(color,roughness,clearcoat,other={})=>new T.MeshPhysicalMaterial({color,roughness,clearcoat,clearcoatRoughness:.14,...other});
  const metal=mat('#d9dce1',.22,.84),gold=mat('#ffcd67',.24,.78);
  const ink=mat(0xffffff,.47);
  const add=(name,geo,m,x=0,y=0,z=0,paint=false)=>{
    const mesh=new T.Mesh(geo,m);mesh.name=name;mesh.position.set(x,y,z);
    if(paint)mesh.userData.paint=true;
    group.add(mesh);return mesh;
  };
  const sphere=(name,m,x,y,z,a,b=a,c=a)=>{
    const mesh=add(name,new T.SphereGeometry(1,40,24),m,x,y,z);
    mesh.scale.set(a,b,c);return mesh;
  };
  const tor=(name,m,x,y,z,a,b)=>add(name,new T.TorusGeometry(a,b,14,64),m,x,y,z);
  const wire=(name,m,pts,d,closed=false)=>{
    const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)),closed);
    return add(name,new T.TubeGeometry(path,Math.max(24,pts.length*5),d,10,closed),m);
  };
  const cyl=(name,m,x,y,z,r,len)=>add(name,new T.CylinderGeometry(r,r,len,48),m,x,y,z);
  const outline=(v,w,h)=>{
    const a=[];
    for(let i=0;i<v.length;i+=2)a.push(new T.Vector2((v[i]/4095-.5)*w,(.5-v[i+1]/4095)*h));
    return new T.Shape(a);
  };
  const extrude=(name,shape,m,z,d,b=.12)=>add(name,new T.ExtrudeGeometry(shape,{depth:d,steps:1,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:28}),m,0,0,z);
  const print=(name,shape,w,h,z,m=ink)=>{
    const geo=new T.ShapeGeometry(shape,32),a=geo.attributes.position,u=geo.attributes.uv;
    for(let i=0;i<u.count;i++)u.setXY(i,a.getX(i)/w+.5,a.getY(i)/h+.5);
    return add(name,geo,m,0,0,z,true);
  };
  const fastener=(k,z)=>{
    const mount=makeBadge(T,p,1);
    for(let i=0;i<4;i++)mount.remove(mount.children[0]);
    mount.scale.setScalar(k);mount.position.z=z+.051*k;group.add(mount);
  };
  const chain=(x,y,len,d=1.02,m=metal,clear=2)=>{
    // Thread wire through the eye, with the two ends on opposite faces.
    const points=[[0,0,0],[len*.11,2,clear],[len*.18,len*.27,clear],[len*.198,len*.76,clear*.57],
      [len*.14,len*.95,clear*.35],[0,len,0],[-len*.14,len*.95,-clear*.35],[-len*.198,len*.76,-clear*.57],
      [-len*.18,len*.27,-clear],[-len*.11,2,-clear]];
    const route=new T.CatmullRomCurve3(points.map(([a,b,c])=>new T.Vector3(x+a,y+b,c)),true);
    add('ball chain • connecting wire',new T.TubeGeometry(route,135,d*.22,6,true),m);
    const count=Math.round(route.getLength()/(d*2.96));
    const bead=new T.SphereGeometry(d,14,10);
    for(let i=0;i<count;i++){
      const v=route.getPointAt(i/count);
      if(v.y<y+len-d||Math.abs(v.x-x)>d*3.15)add('pressed steel bead',bead,m,v.x,v.y,v.z);
    }
    const coupler=cyl('rolled link',m,x,y+len,0,1.23*d,6.4*d);coupler.rotation.z=pi/2;
    for(const side of [-1,1])tor('rolled lip',m,x+side*2.95*d,y+len,0,1.12*d,.17*d).rotation.y=pi/2;
  };
  // Rubber wrist loops. The centre is a through-cut; the moulded islands
  // above the base carry their own artwork in the same projected UV space.
  if(n>=74&&n<=81){
    const h=113.73,w=h*p.aspect,body=outline(p.outline,w,h);
    body.holes.push(outline(r.hole,w,h));
    const pvc=mat(p.second,.63),enamel=bright(p.second,.31,.41,{metalness:.22});
    extrude('one-piece PVC wrist strap',body,pvc,-1.38,2.76,.18);
    const top=mat(0xffffff,.64);
    print('moulded PVC • base',body,w,h,1.57,top);
    for(const line of r.emboss){
      if(line.length<8)continue;
      const island=outline(line,w,h),dy=.43;
      extrude('raised colour insert • edge',island,pvc,1.48,dy,.056);
      print('raised colour insert • face',island,w,h,1.99,top);
    }
    const x=(r.bridge-.5)*w,y=h*.5;
    const bridge=tor('overmoulded rubber loop',pvc,x,y+2.1,0,2.83,1.73);bridge.rotation.y=pi/2;bridge.scale.x=.87;
    const hub=y+11.71;
    tor('enamel spring key ring',enamel,x,hub,0,9.75,1.53);
    const hingeX=x-5.7,hingeY=hub+7.86;
    cyl('split ring hinge',enamel,hingeX,hingeY,0,1.6,3.5).rotation.x=pi/2;
    cyl('split ring pin',metal,hingeX,hingeY,0,.76,3.67).rotation.x=pi/2;
    tor('slanted jump ring',enamel,x,hub+11,.04,3.88,.72).rotation.y=1.04;
    tor('swivel ring',enamel,x,hub+19.13,0,5.54,.79);
    cyl('swivel post',enamel,x,hub+23.51,0,1.89,3.23);
    cyl('swivel base',enamel,x,hub+24.58,0,3.9,1.79);
    const block=new T.Shape();
    block.moveTo(-4.72,0);block.lineTo(4.72,0);block.quadraticCurveTo(5.28,0,5.28,.56);
    block.lineTo(5.28,4.15);block.lineTo(-5.28,4.15);block.lineTo(-5.28,.56);block.quadraticCurveTo(-5.28,0,-4.72,0);
    const snap=extrude('snap clasp • base',block,enamel,-1.36,2.72,.32);
    snap.position.x=x;snap.position.y=hub+25.55;
    wire('snap clasp • hook',enamel,[[x+4.78,hub+29.22,0],[x+4.78,hub+38.5,0],[x+3.47,hub+41.71,0],[x,hub+43.31,0],[x-3.39,hub+41.93,0],[x-4.81,hub+38.66,0],[x-4.81,hub+36.1,0]],.94);
    cyl('spring gate',enamel,x-4.78,hub+32.15,0,.95,7.88);
    for(const side of [-1,1])cyl('snap clasp • rivet',metal,x-3.52,hub+27.36,1.79*side,.72,.59).rotation.x=pi/2;
    return group;
  }
  if(n===28||n===68){
    const can=n===28,w=can?46:30,h=can?77:w/p.aspect;
    const shell=outline(p.outline,w,h),z=can?.73:1.54;
    extrude('die-cut metal • backing',shell,can?metal:bright('#a17fc6',.33,.36,{metalness:.42}),-z,2*z,.24);
    const finish=bright('#ffffff',can?.34:.36,.76,{metalness:can?.12:.17});
    print(can?'lithographed can badge':'wax seal • glitter enamel',shell,w,h,z+.25,finish);
    fastener(can?17:15,-z-.24);
    if(can){
      const lid=tor('embossed rolled can lip',metal,0,31.9,z+.29,21.97,.27);
      lid.scale.y=.27;
      const tab=tor('embossed gold ring pull',gold,5.64,30.87,z+.31,5.02,.49);
      tab.scale.y=.38;
    }else{
      tor('seal • cast eye',mat('#b092d2',.36,.18),0,-h*.5-1.23,0,1.92,.61);
      tor('seal • wire link',gold,0,-h*.5-4.53,0,2.27,.32).rotation.y=1.34;
      const profile=[[0,0],[1.19,.19],[2.49,.76],[3.33,1.72],[3.76,3.6],[3.6,6],[2.95,9.56],[2.25,11.51],[1.52,12.75],[.55,13.31],[0,13.38]];
      const glass=bright('#ae74cc',.065,.94,{ior:1.51,opacity:.53,transparent:true,side:T.DoubleSide,depthWrite:false});
      const drop=add('purple glass • teardrop',new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),52),glass,0,-h*.5-19.71,0);
      drop.rotation.y=.23;
      tor('teardrop • gold collar',gold,0,-h*.5-6.96,0,.86,.27).rotation.x=pi/2;
    }
    return group;
  }
  if(n===1785){
    const badge=makeBadge(T,p,1),face=badge.getObjectByName('print');
    face.userData.paint=true;face.name='embroidered cotton • ribbon sampler';
    face.material=bright('#ffffff',.97,0,{sheen:.72,sheenColor:'#f0cfdf',sheenRoughness:.86});
    group.add(badge);return group;
  }
  if([3165,3180,6452,9089].includes(n)){
    const candy=n===3165,h=candy?57:42,w=p.aspect*h,shape=outline(p.outline,w,h);
    const x=(p.spot[0]-.5)*w,y=(.5-p.spot[1])*h;
    const eye=new T.Path();
    eye.absellipse(x,y,candy?3.5:1.48,candy?1.45:1.48,0,pi*2,true);shape.holes.push(eye);
    const edge=bright('#ddedfb',.15,.85,{transparent:true,opacity:.122,depthWrite:false,side:T.DoubleSide});
    extrude('clear acrylic • bevel',shape,edge,-.88,1.76,.13);
    const art=mat('#ffffff',.38);art.side=candy?T.FrontSide:T.DoubleSide;
    print('reverse screen print',shape,w,h,-.7,art);
    if(candy){
      const cardstock=mat('#f5edf4',.67);cardstock.side=T.BackSide;
      add('back • paper insert',new T.ShapeGeometry(shape),cardstock,0,0,-.79);
      const path=(points)=>new T.Shape(points.map(([u,v])=>new T.Vector2(w*((u-20)/356-.5),h*(.5-(v-484)/604))));
      const lollipop=path([[103,746],[105,731],[116,721],[130,722],[141,731],[177,717],[205,714],[210,696],[225,690],[238,698],[235,718],[259,727],[285,753],[301,785],[302,818],[291,839],[260,862],[234,871],[253,956],[275,953],[283,967],[281,984],[289,1001],[277,1023],[259,1034],[237,1033],[213,1017],[209,994],[213,984],[210,968],[224,964],[206,882],[162,887],[136,881],[116,870],[98,840],[97,800],[103,779],[114,756]]);
      extrude('miniature lollipop • moulded side',lollipop,mat('#fceddc',.49),-.16,3.86,.44);
      print('miniature lollipop • decoration',lollipop,w,h,4.16,ink);
      const blister=path([[69,734],[88,700],[121,680],[179,667],[221,669],[255,682],[289,710],[307,739],[323,777],[320,819],[308,845],[274,871],[240,881],[257,929],[286,950],[302,974],[304,1006],[290,1034],[262,1048],[235,1045],[212,1031],[193,1006],[194,977],[202,948],[189,899],[150,898],[119,887],[90,865],[71,826],[61,788]]);
      const clear=bright('#fffaff',.09,.88,{transparent:true,opacity:.12,depthWrite:false});
      extrude('transparent blister • formed shell',blister,clear,.55,4.17,.92);
    }
    chain(x,y,candy?44.8:34,candy?.88:.97,candy?gold:metal,2.39);
    return group;
  }
  if([6301,6696,8717,8718].includes(n)){
    return character();
  }
  return null;
  function character(){
    const plush=n>8000,hachi=n===8717,cry=n===6301;
    const specs={
      // Front photo measurements in its original pixel coordinates.
      // centre X,Y and three half-axes for head, belly and extremities.
      8717:{crop:[202,42,805,1108],head:[604,446,375,321,375],body:[604,884,274,233,261],ears:[244,163,96,137,97],arms:[[306,772,112,55,.33],[908,786,110,55,-.43]],feet:[[416,1079,78,62,112],[792,1078,76,62,112]]},
      8718:{crop:[163,58,859,1085],head:[588,428,395,323,351],body:[591,866,289,249,254],ears:[218,133,77,74,70],arms:[[275,771,122,58,.46],[911,780,122,58,-.46]],feet:[[400,1074,86,64,114],[787,1076,84,64,114]]},
      6301:{crop:[349,406,506,569],head:[602,627,249,190,213],body:[600,791,174,149,150],ears:[127,444,39,39,39],arms:[[440,786,41,31,1.06],[760,813,36,21,.46]],feet:[[520,936,28,31,32],[680,932,28,31,32]]},
      6696:{crop:[145,199,382,439],head:[335,359,185,139,153],body:[335,481,124,118,110],ears:[94,228,28,27,27],arms:[[208,492,24,19,.32],[489,481,31,17,.34]],feet:[[332,588,23,31,33],[373,608,19,24,23]]}
    }[n];
    const [left,top,width,height]=specs.crop,[cx,cy,rx,ry,rz]=specs.head;
    const fabric=mat(plush?'#e6e6e9':'#e4e5ee',plush?.95:.53),blue=mat('#74b4e0',.96);
    const point=(u,v,z)=>[u-cx,cy-v,z];
    const pow=(q,e)=>Math.sign(q)*Math.pow(Math.abs(q),e);
    function cushion(name,m,u,v,z,a,b,c,e,angle=0){
      const g=new T.SphereGeometry(1,68,46),pos=g.attributes.position;
      for(let i=0;i<pos.count;i++)pos.setXYZ(i,a*pow(pos.getX(i),e),b*pow(pos.getY(i),e),c*pow(pos.getZ(i),e));
      g.computeVertexNormals();
      const mesh=add(name,g,m,...point(u,v,z));mesh.rotation.z=angle;return mesh;
    }
    const exponent=plush?.935:.917;
    const head=cushion(plush?'plush • sculpted head':'PVC • sculpted head',fabric,cx,cy,0,rx,ry,rz,exponent);
    drawFeatures();
    function drawFeatures(){
      // Register each embroidered stroke to the measured front view, then
      // lift it onto the actual head surface. No face texture on the reverse.
      const power=2/exponent, pitch=plush?1:(cry?.58:.46);
      const dark=mat(plush?'#201c28':'#261c24',plush?.86:.47);
      const white=mat('#f5f4ef',plush?.87:.47);
      const pink=mat(plush?'#efafc2':'#e994a4',plush?.93:.54);
      function surface(u,v,lift=0){
        const x=u-cx,y=cy-v;
        const f=1-Math.pow(Math.abs(x)/rx,power)-Math.pow(Math.abs(y)/ry,power);
        return [x,y,rz*Math.pow(Math.max(0,f),1/power)+lift*pitch];
      }
      function stroke(name,points,size,m=dark,up=1){
        const list=points.map(([x,y])=>surface(x,y,up));
        const d=size*pitch;
        wire(name,m,list,d);
        for(const pt of [list[0],list.at(-1)])add('rounded stitch',new T.SphereGeometry(d,10,7),m,...pt);
      }
      function oval(name,m,u,v,a,b,lift,edge=false){
        const g=new T.BufferGeometry(),pos=[],ix=[],colors=[],loops=7,steps=52;
        for(let j=0;j<=loops;j++){
          const t=j/loops;
          for(let i=0;i<steps;i++){
            const angle=2*pi*i/steps;
            pos.push(...surface(u+a*t*Math.cos(angle),v+b*t*Math.sin(angle),lift+(1-t*t)*2));
            if(edge){
              const c=m.color.clone().lerp(fabric.color,Math.pow(t,plush?2.6:8));
              colors.push(c.r,c.g,c.b);
            }
            const k=j*steps+i,l=j*steps+(i+1)%steps;
            if(j>0)ix.push(k-steps,l,k);
            if(j>1)ix.push(k-steps,l-steps,l);
          }
        }
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
        const finish=m.clone();
        if(edge){g.setAttribute('color',new T.Float32BufferAttribute(colors,3));finish.color.set('#ffffff');finish.vertexColors=true}
        add(name,g,finish);
      }
      const blush=hachi?[[382,529],[823,535]]:plush?[[357,487],[815,492]]:cry?[[454,642],[750,648]]:[[230,408],[436,407]];
      for(const [u,v] of blush){
        oval('tinted cheek',pink,u,v,plush?84:cry?41:31,plush?46:cry?35:28,1,true);
        const dx=plush?35:cry?17:12;
        for(const s of [-1.5,-.5,.5,1.5]){
          const x=u+s*dx,d=pitch*(Math.abs(s)>1?16:22);
          stroke('blush stitch',[[x+d*.27,v-d],[x,v],[x-d*.31,v+d]],plush?7.6:5.75,dark,4.8);
        }
      }
      if(cry){
        stroke('left brow',[[516,560],[529,556],[545,556]],7);
        stroke('right brow',[[653,556],[668,559],[687,566]],7);
        stroke('closed eye L',[[505,614],[522,609],[534,607],[546,609]],10);
        stroke('closed eye R',[[657,608],[672,609],[686,614],[699,618]],10);
        stroke('left tear',[[494,633],[498,644],[495,663],[500,672],[508,673],[512,664],[510,646],[515,637],[525,631]],7.6);
        stroke('right tear',[[683,631],[693,639],[691,657],[694,674],[702,678],[714,673],[712,652],[717,640],[720,636]],7.6);
        stroke('left droplet',[[491,695],[494,711],[504,713],[512,700]],7.6);
        stroke('right droplet',[[691,701],[696,713],[705,709],[710,701]],7.6);
        stroke('mouth',[[573,653],[585,661],[599,655],[603,646],[609,657],[623,663],[632,655]],8.6);
        stroke('open smile',[[577,660],[581,691],[584,709],[601,716],[620,707],[625,695],[628,661]],8.7);
        stroke('chin',[[596,738],[609,737]],7);
      }else{
        const eyes=hachi?[[476,447],[733,447]]:plush?[[461,402],[727,402]]:[[277,374],[389,373]];
        for(const [u,v] of eyes){
          const a=plush?(hachi?53:56):22,b=plush?(hachi?54:57):23;
          oval('eye • dark satin',dark,u,v,a,b,1.8);
          oval('eye • upper highlight',white,u,v-.38*b,.5*a,.335*b,5.3);
          if(plush)oval('eye • lower highlight',white,u,v+.49*b,.438*a,.185*b,5.4);
          else stroke('eye • lower catchlight',[[u-10,v+12],[u+2,v+12],[u+11,v+8]],3.3,white,5.6);
        }
        if(hachi){
          stroke('left brow',[[469,353],[484,355]],5.56);stroke('right brow',[[725,358],[739,360]],5.56);
        }else if(plush){
          stroke('left brow',[[436,313],[455,314],[479,308]],7.9);stroke('right brow',[[692,310],[713,316],[737,315]],7.9);
        }else{
          stroke('left brow',[[260,320],[271,313],[288,308]],7.8);stroke('right brow',[[375,308],[389,312],[401,320]],7.8);
        }
        const center=hachi?[605,516]:plush?[594,485]:[335,407];
        const line=(name,pts,d)=>stroke(name,pts.map(([x,y])=>[center[0]+x*(plush?1:.342),center[1]+y*(plush?1:.332)]),d);
        line('nose',[[0,-1],[0,25]],9.5);
        if(plush)oval('nose tip',dark,center[0],center[1],13,11,3);
        line('smile',[[-57,26],[-43,40],[-22,45],[-9,41],[0,30],[13,41],[29,45],[44,41],[57,24]],8.2);
        line('chin',[[-15,77],[2,80],[16,78]],6.65);
      }
    }
    if(hachi){
      // The blue cap sweeps down around the back, with a V-shaped parting.
      const g=head.geometry,attr=g.attributes.position,colors=[];
      for(let i=0;i<attr.count;i++){
        const u=attr.getX(i)/rx,v=attr.getY(i)/ry,z=attr.getZ(i)/rz;
        const t=Math.max(0,Math.min(1,(v-.33-.39*Math.pow(1-Math.abs(u),2)*Math.max(0,z))*17+.48));
        const col=fabric.color.clone().lerp(blue.color,t);
        colors.push(col.r,col.g,col.b);
      }
      head.material=mat('#ffffff',.96);head.material.vertexColors=true;
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    }
    const [off,ey,ex,eh,ed]=specs.ears;
    for(const side of [-1,1]){
      const ear=cushion('ear',hachi?blue:fabric,cx+side*off,ey,-rz*.18,ex,eh,ed,.96,-side*.13);
      if(hachi){
        const g=ear.geometry,a=g.attributes.position;
        for(let i=0;i<a.count;i++){
          const v=a.getY(i)/eh;
          a.setXYZ(i,a.getX(i)*(1-v*.47)+v*side*54,a.getY(i)*.85,a.getZ(i)*(1-v*.5));
        }
        g.computeVertexNormals();
      }
    }
    const [bx,by,ax,ay,az]=specs.body;
    cushion(plush?'body • padded cover':'body • vinyl',fabric,bx,by,-rz*.06,ax,ay,az,plush?.69:.9);
    for(const [u,v,w,h,angle] of specs.arms){
      const z=plush?9:cry?114:(u<cx?76:0);
      cushion('arm',fabric,u,v,z,w,h,plush?64:cry?54:33,.87,angle);
    }
    for(const [u,v,w,h,d] of specs.feet){
      const z=plush?155:cry?10:(u<cx?96:0);
      cushion('foot',fabric,u,v,z,w,h,d,.88,plush?(u<cx?.1:-.1):0);
    }
    if(plush){
      const base=mat('#c4c4bd',.57,.1);
      const bottom=hachi?1147:1134;
      cyl('ABS base • heel',base,0,cy-bottom+16,-28,191,32);
      cyl('ABS base • underside',mat('#777771',.59),0,cy-bottom,-28,174,6);
      const z=cy-bottom-3.7;
      add('battery cover',new T.BoxGeometry(211,6,125),base,0,z,-23);
      for(const s of [-1,1])cyl('cover screw',metal,s*90,z-4,-24,6,3);
    }else{
      const k=height/40,eye=cy-(cry?381:171),d=cry?35:28;
      tor('PVC charm • wire eye',metal,0,eye,0,d,k*.47);
      cyl('threaded collar',metal,0,eye-d-12,0,k*.45,34);
      const chainRoot=group.children.length;
      chain(0,(eye+d*.55)/k,31,.726,metal,1.97);
      for(const part of group.children.slice(chainRoot)){part.scale.multiplyScalar(k);part.position.multiplyScalar(k)}
    }
    return group;
  }
}
