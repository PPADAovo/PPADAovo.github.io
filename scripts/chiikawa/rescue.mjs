import {joytail} from './joytail.mjs';
import {loft19} from './loft19.mjs';
// JoyPalette face measurements in source pixels (front photo 4).
const satinProfiles={
  8717:{
    eyes:[
      [[392,499,468,489,448,503,441,511,435,517,432,520,429,523,426,526,424,527,423,528,423,529,422,529,422,529,422,528,422,527,425,526,426,524,428,522,430,520,435,516,440,512,446,504,463,492],[445,500,422,433,417,437,412,441,410,443,407,444,406,444,406,445,405,444,405,443,408,441,410,438,414,434,420,428],[454,502,465,472,464,478,464,483,465,484,465,487,463,488,464,488,464,489,463,488,462,484,463,482,463,477,465,473]],
      [[396,502,724,744,709,757,702,763,695,769,691,773,688,777,687,779,684,781,683,782,682,783,682,783,681,784,682,784,683,783,684,782,686,781,688,778,691,774,693,770,700,766,706,758,722,739],[703,758,421,429,417,436,412,439,410,443,409,444,409,445,409,445,408,446,410,445,411,444,412,441,418,438,423,434],[712,762,462,468,459,472,458,477,457,481,458,481,458,482,459,482,460,481,459,481,459,478,459,476,458,471,460,465]]
    ],
    bars:[
      [502,554,333,339,330,340,328,342,327,341,326,340,325,339,324,336,323,334,322,333,321,331,322,332,322,330,323,328],
      [503,560,368,371,362,373,359,372,357,368,356,370,355,367,353,367,352,368,352,365,351,362,350,361,351,359,353,355],
      [506,555,405,408,400,409,397,407,395,408,394,410,392,406,391,403,389,400,387,400,387,397,387,396,388,392,387,389],
      [508,558,434,438,429,440,426,441,425,439,422,438,421,436,419,432,418,433,416,430,415,429,416,427,417,426,418,420],
      [505,561,784,788,779,791,777,793,775,793,774,791,772,791,771,790,770,789,770,787,769,786,768,784,771,781,772,779],
      [503,565,817,821,812,824,809,825,808,825,807,825,806,823,805,823,804,822,806,820,803,818,805,817,808,815,809,813],
      [510,562,850,853,844,854,843,855,843,856,842,855,841,855,844,854,840,853,838,851,840,850,840,848,840,847,841,845],
      [515,561,871,877,871,878,869,878,868,878,866,877,864,876,864,877,864,876,863,875,862,874,862,872,864,871,866,869]
    ],
    brows:[
      [464,490,349,356,349,357,349,358,348,358,348,358,348,358,348,359,348,358,348,358,349,357,350,354],
      [718,746,357,361,355,363,354,364,353,365,353,366,352,366,353,365,353,365,354,366,355,364,357,362]
    ],
  },
  8718:{
    eyes:[
      [[343,457,448,469,433,488,424,496,418,502,414,506,410,509,408,512,408,514,405,514,404,516,404,517,404,516,404,516,406,515,408,513,409,512,410,510,414,507,418,502,424,496,433,488,449,476],[428,486,375,385,368,391,364,394,360,396,359,398,358,399,358,399,358,399,358,397,359,396,362,393,366,388,372,380],[437,490,421,429,420,435,420,440,421,442,421,444,421,446,421,446,420,446,419,444,419,442,418,439,420,432,424,430]],
      [[346,458,714,742,699,753,691,760,685,765,682,769,678,772,676,775,674,777,673,778,672,780,671,780,672,780,673,779,673,779,674,777,676,776,678,773,681,770,686,767,691,761,698,754,716,735],[697,755,367,383,364,388,360,392,358,395,358,397,358,398,358,398,359,397,360,397,362,395,365,393,369,390,375,382],[705,756,415,420,412,425,410,431,409,434,409,435,410,436,411,436,412,436,413,435,413,434,412,431,412,427,412,422]]
    ],
    bars:[
      [455,513,307,310,305,313,304,316,303,316,302,316,302,313,301,312,300,311,299,308,298,306,298,305,296,304,299,304],
      [457,519,339,346,338,348,335,351,334,350,333,350,332,348,330,348,331,345,330,344,330,340,329,338,329,339,329,334],
      [462,516,378,384,375,387,374,388,372,388,371,385,369,385,368,384,365,381,365,379,364,379,362,377,361,374,364,370],
      [466,519,406,412,405,414,402,416,400,418,398,418,398,416,396,415,396,414,395,412,393,410,393,409,392,407,394,403],
      [464,522,772,776,768,779,764,780,764,780,764,779,760,778,760,776,761,774,756,773,756,771,758,770,756,768,757,766],
      [462,526,810,814,806,817,806,818,804,818,801,818,795,815,797,814,797,812,796,811,792,808,792,807,792,805,795,802],
      [468,522,848,851,846,853,843,854,845,852,842,851,841,851,835,851,831,849,830,848,829,845,830,843,829,840,832,837],
      [471,524,876,881,874,881,872,881,871,880,867,880,866,877,864,877,862,876,859,874,858,872,856,870,856,867,860,864]
    ],
    brows:[
      [429,489,311,318,309,320,307,319,307,320,307,321,307,322,306,322,304,322,303,320,302,318,303,310],
      [685,746,307,317,305,322,305,324,307,324,309,326,310,326,308,326,309,326,308,324,310,324,313,320]
    ],
  },
};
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
    const points=n===3180?
      [[0,0,0],[-2.9,1.4,clear],[-3.2,5.4,clear],[-.1,11.8,clear*.7],[7,15.8,clear*.42],
       [15.4,17.4,0],[23.8,16.8,-clear*.24],[31,13.6,-clear*.62],[33.4,8.4,-clear],[30.8,4.4,-clear],
       [24,3.1,-clear],[13.5,3.47,-clear],[7.1,2.9,-clear],[2.5,1,-clear]]:
      [[0,0,0],[d*.62,.2,clear],[len*.10,len*.067,clear],[len*.16,len*.208,clear],
       [len*.173,len*.72,clear*.57],[len*.132,len*.935,clear*.35],[0,len,0],
       [-len*.132,len*.935,-clear*.35],[-len*.173,len*.72,-clear*.57],[-len*.16,len*.208,-clear],
       [-len*.10,len*.067,-clear],[-d*.62,.2,-clear]];
    const route=new T.CatmullRomCurve3(points.map(([a,b,c])=>new T.Vector3(x+a,y+b,c)),true);
    add('ball chain • connecting wire',new T.TubeGeometry(route,135,d*.22,6,true),m);
    const count=Math.round(route.getLength()/(d*(n===3165?3.25:2.96)));
    const topX=x+(n===3180?15.4:0),topY=y+len;
    const bead=new T.SphereGeometry(d,14,10);
    for(let i=0;i<count;i++){
      const v=route.getPointAt(i/count);
      if(v.y<topY-d||Math.abs(v.x-topX)>d*3.15)add('pressed steel bead',bead,m,v.x,v.y,v.z);
    }
    const sleeve=[[0,-3.4],[.65,-3.4],[.99,-3.25],[1.22,-2.65],[1.29,-1.4],[1.29,1.4],[1.22,2.65],[.99,3.25],[.65,3.4],[0,3.4]];
    const coupler=add('rolled link',new T.LatheGeometry(sleeve.map(([u,v])=>new T.Vector2(d*u,d*v)),32),m,topX,topY,0);
    coupler.rotation.z=pi/2;
    for(const side of [-1,1])tor('rolled lip',m,topX+side*2.95*d,topY,0,1.12*d,.11*d).rotation.y=pi/2;
  };
  // Rubber wrist loops. The centre is a through-cut; the moulded islands
  // above the base carry their own artwork in the same projected UV space.
  if(n>=74&&n<=81){
    // Measured directly on each shop view: top of the hook, centre of the
    // spring ring, and centre of the upper swivel. The eight clips differ in pose.
    const [tip,ringX,ringY,swivelX,swivelY]=[
      [51,602,334,603,211],[66,598,346,601,227],[66,595,344,594,227],[73,601,350,599,231],
      [67,593,349,599,227],[51,594,324,600,213],[78,599,352,598,238],[79,601,352,596,238]
    ][n-74];
    const [left,cut,,height]=p.bounds,unit=170/(height+cut-tip);
    const h=height*unit,w=h*p.aspect,body=outline(p.outline,w,h);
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
    const baseX=(r.bridge-.5)*w,y=h*.5;
    const x=(ringX-left)*unit-w*.5,hub=y+(cut-ringY)*unit;
    const sx=(swivelX-left)*unit-w*.5,sy=y+(cut-swivelY)*unit;
    // The body is moulded around a transverse opening. The ring passes
    // through the opening and the return folds into the top of the band.
    const bridge=tor('overmoulded rubber loop',pvc,baseX,hub-63*unit,0,2.96,1.22);
    bridge.rotation.y=pi/2;bridge.scale.set(.94,1.055,1.79);
    const arc=(name,a,b,d)=>{
      const radius=63*unit;
      const path=new T.TorusGeometry(radius,d,14,Math.ceil(92*(b-a)/(2*pi)),b-a);
      const bit=add(name,path,enamel,x,hub);bit.rotation.z=a;
      for(const end of [a,b]){
        const plug=add('gate • flat end',new T.CircleGeometry(d,20),enamel,x+radius*Math.cos(end),hub+radius*Math.sin(end),0);
        plug.rotation.order='ZXY';plug.rotation.z=end;plug.rotation.x=end===a?pi/2:-pi/2;
      }
    };
    arc('enamel spring key ring',2.42,2*pi+1.04,10*unit);
    arc('enamel spring key ring • gate',1.058,2.40,9.85*unit);
    const hx=x-38*unit,hy=hub+49*unit;
    cyl('split ring hinge',enamel,hx,hy,0,10.5*unit,22*unit).rotation.x=pi/2;
    cyl('split ring pin',metal,hx,hy,0,7.55*unit,22.3*unit).rotation.x=pi/2;
    cyl('hinge enamel cap',enamel,hx,hy,0,6.2*unit,22.7*unit).rotation.x=pi/2;
    const jump=tor('slanted jump ring',enamel,(x+sx)*.5,(hub+sy)*.5+1.21,0,26*unit,4.6*unit);
    jump.rotation.y=.81;
    tor('swivel ring',enamel,sx,sy,0,35*unit,4.82*unit);
    cyl('swivel post',enamel,sx,sy+21*unit,0,11*unit,15*unit);
    const claspX=(sx+baseX)*.5,claspY=y+(cut-tip)*unit;
    const postStart=sy+19*unit,postEnd=claspY-123*unit;
    cyl('swivel base',enamel,sx,(postStart+postEnd)*.5,0,23*unit,postEnd-postStart);
    const block=new T.Shape();
    block.moveTo(-31,0);block.lineTo(31,0);block.quadraticCurveTo(35,0,35,4);
    block.lineTo(35,31);block.lineTo(-35,31);block.lineTo(-35,4);block.quadraticCurveTo(-35,0,-31,0);
    const snap=extrude('snap clasp • base',block,enamel,-9*unit,18,1.75);
    snap.scale.setScalar(unit);snap.position.x=claspX;snap.position.y=claspY-124*unit;
    const hook=pts=>pts.map(([u,v])=>[claspX+u*unit,claspY-v*unit,0]);
    wire('snap clasp • hook',enamel,hook([[31,97],[31,36],[29,25],[21,14],[10,7],[0,6],[-11,8],[-23,16],[-30,28],[-31,44]]),5.99*unit);
    cyl('spring gate',enamel,claspX-31*unit,claspY-70*unit,0,6.01*unit,52*unit);
    for(const side of [-1,1]){
      const px=claspX-25*unit,py=claspY-112*unit;
      tor('snap clasp • eyelet',enamel,px,py,side*11*unit,6.8*unit,1.9*unit);
      cyl('snap clasp • rivet',metal,px,py,side*11*unit,4.8*unit,2.2*unit).rotation.x=pi/2;
    }
    return group;
  }
  if(n===28||n===68){
    const can=n===28,w=can?46:30,h=can?77:w/p.aspect;
    const shell=can?new T.Shape():outline(p.outline,w,h),z=can?.66:1.92;
    if(can){
      // The lithograph ends in an elliptical rolled edge at both ends.
      // Allow for 0.24 mm of edge roll on each side of the 46 × 77 mm blank.
      shell.moveTo(22.76,31.68);
      shell.absellipse(0,31.68,22.76,6.58,0,pi,false);
      shell.lineTo(-22.76,-31.68);
      shell.absellipse(0,-31.68,22.76,6.58,pi,2*pi,false);shell.closePath();
    }
    extrude('die-cut metal • backing',shell,can?metal:bright('#a17fc6',.33,.36,{metalness:.42}),-z,2*z,.24);
    const finish=bright('#ffffff',can?.34:.36,.76,{metalness:can?.12:.17});
    print(can?'lithographed can badge':'wax seal • glitter enamel',shell,w,h,z+.25,finish);
    fastener(can?17:15,-z-.24);
    if(can){
      const lid=tor('embossed rolled can lip',metal,0,31.95,z+.29,21.67,.32);
      lid.scale.y=.274;
      const downturn=Array.from({length:27},(_,i)=>[22.36*Math.cos(pi*i/26),-31.73-6.03*Math.sin(pi*i/26),z+.22]);
      wire('lower rolled can lip',metal,downturn,.285);
      const pull=new T.Shape();
      pull.moveTo(-.17,30.70);pull.bezierCurveTo(-.35,34.20,6.07,34.49,10.55,33.13);
      pull.lineTo(15.96,31.78);pull.bezierCurveTo(17.64,31.31,17.73,30.68,16.52,30.29);
      pull.lineTo(10.3,28.42);pull.bezierCurveTo(5.44,27.24,.07,28.24,-.17,30.70);
      const eye=new T.Path();eye.absellipse(5.65,31.02,4.15,1.48,0,2*pi,true);pull.holes.push(eye);
      extrude('stamped gold pull • thumb opening',pull,gold,z+.21,.24,.066);
      // Rear recessed stamping follows the same silhouette, with an inset
      // floor and folded lip in place of a second flat print.
      const lip=shell.getSpacedPoints(115).slice(0,-1).map(q=>[q.x*.96,q.y*.977,-z-.28]);
      wire('rolled die-cut rim • reverse',metal,lip,.235,true);
    }else{
      const bezel=bright('#b99ad8',.33,.4,{metalness:.28});
      const ridge=shell.getSpacedPoints(155).slice(0,-1).map(q=>[q.x*.981,q.y*.982,z+.23]);
      wire('seal • poured edge',bezel,ridge,.141,true);
      tor('seal • cast eye',bezel,0,-h*.5-1.23,0,1.92,.61);
      tor('seal • wire link',gold,0,-h*.5-4.33,0,2.69,.31).rotation.y=1.39;
      const profile=[[0,0],[1.19,.19],[2.49,.76],[3.33,1.72],[3.76,3.6],[3.6,6],[2.95,9.56],[2.25,11.51],[1.52,12.75],[.55,13.31],[0,13.38]];
      const glass=bright('#c488de',.062,.94,{ior:1.51,opacity:.38,transparent:true,side:T.DoubleSide,depthWrite:false});
      const drop=add('purple glass • teardrop',new T.LatheGeometry(new T.SplineCurve(profile.map(([a,b])=>new T.Vector2(a,b))).getPoints(39),52),glass,0,-h*.5-20.31,0);
      drop.rotation.y=.23;
      tor('teardrop • drilled eye',glass,0,-h*.5-6.8,0,.82,.48);
    }
    return group;
  }
  if(n===1785){
    const badge=makeBadge(T,p,1),face=badge.getObjectByName('print');
    face.userData.paint=true;face.name='embroidered cotton • ribbon sampler';
    face.material=bright('#fdfafa',.98,0,{sheen:.38,sheenColor:'#f0cfdf',sheenRoughness:.94});
    // Rebuild the cloth shell with raised appliqué, embroidered dots, eye
    // patches and bows at the positions on the individual 50 mm sample.
    const shape=[[0,.122],[.16,.121],[.32,.117],[.47,.112],[.62,.104],[.75,.095],[.85,.085],[.916,.075],[.95,.065],[.973,.052],[.988,.037],[.997,.018],[1,0]];
    const bows=[[343,290,-.64],[602,203,.015],[855,280,.69],[1002,521,1.29],[965,796,2.06],[245,803,-2.2],[211,530,-1.31],[445,405,-.29],[769,407,.32]];
    const dots=[[457,217],[738,208],[953,393],[1011,665],[205,681],[253,399]];
    const pts=[0,0,.134],uv=[.5,.5],ix=[],segments=168,rings=81;
    for(let j=1;j<=rings;j++){
      const r=Math.sin(j/rings*pi*.5);
      let b=1;while(shape[b][0]<r)b++;
      const [a,z0]=shape[b-1],[c,z1]=shape[b],z=z0+(z1-z0)*(r-a)/(c-a);
      for(let i=0;i<segments;i++){
        const t=2*pi*i/segments,x=r*Math.cos(t),y=r*Math.sin(t),u=599+x*483,v=600-y*483;
        const relief=(dx,dy,w,h,p=2)=>Math.exp(-(((dx/w)**2+(dy/h)**2)**p));
        let lift=.012*relief(u-604,v-615,308,249,5);
        for(const [x0,y0] of dots)lift+=.012*relief(u-x0,v-y0,23,26);
        for(const [x0,y0] of [[475,681],[673,679],[393,733],[768,739]])lift+=.008*relief(u-x0,v-y0,45,41);
        for(const [x0,y0,a] of bows){
          const s=Math.sin(a),c=Math.cos(a),dx=(u-x0)*c+(v-y0)*s,dy=(v-y0)*c-(u-x0)*s,k=y0>400&&y0<440?1.78:1;
          lift+=.018*relief(Math.abs(dx)-30*k,dy,30*k,19+Math.abs(dx)*.125);
        }
        pts.push(x,y,z+lift*Math.min(1,10*(1-r)));uv.push(.5+x/2,.5+y/2);
        const k=1+(j-1)*segments+i,next=1+(j-1)*segments+(i+1)%segments;
        if(j===1)ix.push(0,k,next);else ix.push(k-segments,k,next,k-segments,next,next-segments);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(ix);geo.computeVertexNormals();face.geometry.dispose();face.geometry=geo;
    group.add(badge);return group;
  }
  if([3165,3180,6452,9089].includes(n)){
    const candy=n===3165,h=candy?57:42,w=p.aspect*h,shape=outline(p.outline,w,h);
    const x=(p.spot[0]-.5)*w,y=(.5-p.spot[1])*h;
    const eye=new T.Path();
    if(candy){
      eye.moveTo(x-2.1,y+1.38);eye.lineTo(x+2.1,y+1.38);
      eye.absarc(x+2.1,y,1.38,pi/2,-pi/2,true);eye.lineTo(x-2.1,y-1.38);
      eye.absarc(x-2.1,y,1.38,-pi/2,-pi*1.5,true);
    }else eye.absarc(x,y,1.48,0,pi*2,true);
    shape.holes.push(eye);
    const edge=bright('#ddedfb',.15,.85,{transparent:true,opacity:.122,depthWrite:false,side:T.DoubleSide});
    extrude('clear acrylic • bevel',shape,edge,-.88,1.76,.13);
    const art=mat('#ffffff',.38);art.side=candy?T.FrontSide:T.DoubleSide;
    print('reverse screen print',shape,w,h,-.7,art);
    if(candy){
      const cardstock=mat('#f5edf4',.67);cardstock.side=T.BackSide;
      add('back • paper insert',new T.ShapeGeometry(shape),cardstock,0,0,-.79);
      const path=(points)=>new T.Shape(points.map(([u,v])=>new T.Vector2(w*((u-20)/356-.5),h*(.5-(v-484)/604))));
      const lollipop=path([[103,746],[105,731],[116,721],[130,722],[141,731],[177,717],[205,714],[210,696],[225,690],[238,698],[235,718],[259,727],[285,753],[301,785],[302,818],[291,839],[260,862],[234,871],[253,956],[275,953],[283,967],[281,984],[289,1001],[277,1023],[259,1034],[237,1033],[213,1017],[209,994],[213,984],[210,968],[224,964],[206,882],[162,887],[136,881],[116,870],[98,840],[97,800],[103,779],[114,756]]);
      const cream=mat('#fceddc',.49),sugar=mat('#ed8db5',.56);
      extrude('miniature lollipop • moulded side',lollipop,cream,-.16,3.86,.44);
      const edgeTint=path([[204,882],[232,875],[254,958],[274,953],[281,970],[278,986],[287,1000],[277,1022],[257,1032],[230,1028],[214,1016],[210,998],[214,986],[211,973],[224,965]]);
      extrude('lollipop • moulded bow stick',edgeTint,sugar,-.17,3.86,.45);
      print('miniature lollipop • decoration',lollipop,w,h,4.16,ink);
      const sugarButton=(u,v,r)=>sphere('candy • bow knot',sugar,w*((u-20)/356-.5),h*(.5-(v-484)/604),4.15,r,r,.37);
      sugarButton(245,980,.73);sugarButton(251,1005,.69);
      for(let i=0;i<6;i++){
        const theta=pi*i/3;
        sugarButton(251+10*Math.cos(theta),1005+10*Math.sin(theta),.45);
      }
      const blister=path([[69,734],[88,700],[121,680],[179,667],[221,669],[255,682],[289,710],[307,739],[323,777],[320,819],[308,845],[274,871],[240,881],[257,929],[286,950],[302,974],[304,1006],[290,1034],[262,1048],[235,1045],[212,1031],[193,1006],[194,977],[202,948],[189,899],[150,898],[119,887],[90,865],[71,826],[61,788]]);
      const clear=bright('#fffaff',.09,.88,{transparent:true,opacity:.12,depthWrite:false});
      extrude('transparent blister • formed shell',blister,clear,.55,4.17,.92);
    }
    chain(x,y,candy?40.15:n===3180?17.4:34,candy?.824:.913,candy?gold:metal,2.39);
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
      8717:{crop:[202,42,805,1108],head:[604,446,375,321,375],arms:[[310,778,113,62,.395],[901,791,114,62,-.469]],feet:[[422,1074,79,67,132],[786,1074,77,65,132]]},
      8718:{crop:[163,58,859,1085],head:[588,428,395,323,351],ears:[218,133,79,74,50],arms:[[278,771,121,63,.455],[907,783,122,64,-.478]],feet:[[405,1072,86,70,135],[782,1068,84,66,135]]},
      6301:{crop:[349,406,506,569],head:[602,627,249,190,213],ears:[127,444,39,39,39],arms:[[440,786,42,30,1.06],[760,809,40,23,.56]],feet:[[519,931,28,36,39],[681,930,28,35,39]]},
      6696:{crop:[145,199,382,439],head:[335,359,185,139,153],ears:[94,228,28,27,27],arms:[[208,492,22,18,.52],[489,481,31,18,.34]],feet:[[329,588,22,31,38],[378,605,19,27,27]]}
    }[n];
    const [left,top,width,height]=specs.crop,[cx,cy,rx,ry,rz]=specs.head;
    const fabric=mat(plush?'#e6e6e9':'#e4e5ee',plush?.95:.53),blue=mat('#548ac1',.96);
    const point=(u,v,z)=>[u-cx,cy-v,z];
    const pow=(q,e)=>Math.sign(q)*Math.pow(Math.abs(q),e);
    function cushion(name,m,u,v,z,a,b,c,e,angle=0){
      const g=new T.SphereGeometry(1,68,46),pos=g.attributes.position;
      for(let i=0;i<pos.count;i++)pos.setXYZ(i,a*pow(pos.getX(i),e),b*pow(pos.getY(i),e),c*pow(pos.getZ(i),e));
      g.computeVertexNormals();
      const mesh=add(name,g,m,...point(u,v,z));mesh.rotation.z=angle;return mesh;
    }
    const section=loft19(T,n,point,add,fabric,blue,hachi?.763:plush?.805:cry?.855:.827);
    drawFeatures();
    function drawFeatures(){
      // Register each embroidered stroke to the measured front view, then
      // lift it onto the actual head surface. No face texture on the reverse.
      const pitch=plush?1:(cry?.58:.46);
      const dark=mat(plush?'#0c0c18':'#1e171d',plush?.86:.47);
      const white=mat('#f5f4ef',plush?.87:.47);
      const pink=mat('#e994a4',.54);
      function surface(u,v,lift=0){
        const [mid,half,depth]=section(v),q=(u-mid)/half;
        return point(u,v,depth*Math.sqrt(Math.max(0,1-q*q))+lift*pitch);
      }
      function stroke(name,points,size,m=dark,up=1){
        const list=points.map(([x,y])=>surface(x,y,up));
        const d=size*pitch;
        wire(name,m,list,d);
        for(const pt of [list[0],list.at(-1)])add('rounded stitch',new T.SphereGeometry(d,10,7),m,...pt);
      }
// Compact profiles from each individual thread island on the shop
      // front. [start, end, left0, right0, ...]. Rotate the sampling axis
      // by 90° for the white satin fill and for the two eyebrow stitches.
      // Project every sample independently so the narrow far cheek follows
      // the head and is occluded correctly when viewed from the side.
      function satin(name,profile,kind){
        const whiteFill=kind==='white',vert=whiteFill||kind==='brow';
        const cheek=kind==='cheek',eye=kind==='eye';
        const intervals=profile.length/2-2;
        const [start,end]=profile,steps=Math.round((end-start)*1.16),across=eye?18:whiteFill?11:7;
        const pos=[],tint=[],ix=[];
        for(let j=0;j<=steps;j++){
          const t=j/steps,q=t*intervals,slot=Math.min(intervals-1,Math.floor(q));
          const edge=k=>T.MathUtils.lerp(profile[2*slot+2+k],profile[2*slot+4+k],q-slot);
          const a=edge(0),b=edge(1);
          // Short transverse threads have gently staggered ends. An
          // individual row is never perfectly parallel to the next one.
          const nap=Math.sin(1.704*j+start)*Math.sin(3.43*j+end);
          const bleed=(cheek?.59:eye?.92:.65)+nap*(cheek?.46:.40);
          for(let i=0;i<=across;i++){
            const r=i/across;
            const m=T.MathUtils.lerp(a-bleed,b+bleed,r);
            const s=T.MathUtils.lerp(start,end,t);
            const bend=(eye?.023:cheek?.12:.06)*(m-(a+b)/2)*Math.sin(pi*t);
            const u=vert?s+bend:m,v=vert?m:s+bend;
            const flank=Math.min(r,1-r)*across;
            const rim=Math.min(1,flank,j,steps-j);
            const crown=Math.pow(Math.max(0,Math.sin(pi*r)*Math.sin(pi*t)),.62);
            const phase=2*pi*(j/3.72+.067*Math.sin(j*.45)+.25*r);
            const twist=.74*Math.sin(phase)+.26*nap;
            const seat=whiteFill?1.2:cheek?.6:-.95;
            const lift=whiteFill?5.15:cheek?5.12:eye?2.34:2.65;
            const arc=seat+rim*(lift-seat+1.82*crown+.201*twist);
            pos.push(...surface(u,v,arc));
            const shade=(whiteFill?.915:.964)+(whiteFill?.078:.28)*twist-.045*(1-crown);
            tint.push(shade,shade,shade);
            if(i&&j){
              const d=pos.length/3-1,c=d-1,b=d-across-1,a=b-1;
              if(vert)ix.push(a,b,c,c,b,d);
              else ix.push(a,c,b,c,d,b);
            }
          }
        }
        const g=new T.BufferGeometry(),finish=(whiteFill?white:dark).clone();
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
        g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
        g.setIndex(ix);g.computeVertexNormals();finish.vertexColors=true;
        add(name,g,finish);
      }

      function oval(name,m,u,v,a,b,lift,edge=false){
        const g=new T.BufferGeometry(),pos=[],ix=[],colors=[],loops=7,steps=52;
        for(let j=0;j<=loops;j++){
          const t=j/loops;
          for(let i=0;i<steps;i++){
            const angle=2*pi*i/steps;
            const dy=b*t*Math.sin(angle);
            pos.push(...surface(u+a*t*Math.cos(angle),v+dy,lift+(1-t*t)*2));
            if(edge){
              const c=m.color.clone().lerp(fabric.color,Math.pow(t,8));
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
      const blush=plush?[]:cry?[[454,642],[750,648]]:[[230,408],[436,407]];
      for(const [u,v] of blush){
        oval('tinted cheek',pink,u,v,cry?41:31,cry?35:28,1,true);
        const dx=cry?17:12;
        for(const s of [-1.5,-.5,.5,1.5]){
          const x=u+s*dx,d=pitch*(cry?(Math.abs(s)>1?10:13):(Math.abs(s)>1?13:15));
          stroke('blush stitch',[[x+d*(cry?.77:.31),v-d],[x,v],[x-d*(cry?.77:.31),v+d]],cry?8:6.9,dark,4.8);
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
        if(plush){
          const traces=satinProfiles[n];
          for(const bar of traces.bars)satin('blush stitch',bar,'cheek');
          for(const [base,upper,lower] of traces.eyes){
            satin('eye • dark satin',base,'eye');
            satin('eye • upper highlight',upper,'white');
            satin('eye • lower highlight',lower,'white');
          }
          satin('left brow',traces.brows[0],'brow');
          satin('right brow',traces.brows[1],'brow');
        }else{
          for(const [u,v] of [[277,374],[389,373]]){
            oval('eye • dark satin',dark,u,v,22,23,1.8);
            oval('eye • upper highlight',white,u,v-.38*23,11,.335*23,5.3);
            stroke('eye • lower catchlight',[[u-10,v+12],[u+2,v+12],[u+11,v+8]],3.3,white,5.6);
          }
          stroke('left brow',[[260,320],[271,313],[288,308]],7.8);stroke('right brow',[[375,308],[389,312],[401,320]],7.8);
        }
        const center=hachi?[605,516]:plush?[594,485]:[335,407];
        const line=(name,pts,d)=>stroke(name,pts.map(([x,y])=>[center[0]+x*(plush?1:.342),center[1]+y*(plush?1:.332)]),d);
        line('nose',[[0,-1],[0,25]],9.5);
        if(plush)oval('nose tip',dark,center[0],center[1],13,11,3);
        line('smile',[[-57,26],[-43,40],[-22,45],[-9,41],[0,30],[13,41],[29,45],[44,41],[57,24]],plush?9.04:8.2);
        line('chin',[[-15,77],[2,80],[16,78]],n===8718?7.5:6.65);
      }
    }
    if(!hachi){
      const [off,ey,ex,eh,ed]=specs.ears;
      for(const s of [-1,1]){
        const ear=cushion('ear',fabric,cx+s*off-(plush?5:0),ey+(plush?-s*4:0),plush?-10:-rz*.18,ex,eh,ed,.96,-s*.13);
        // Gentle depression in the front of the stuffed ears.
        if(plush){
          const a=ear.geometry.attributes.position;
          for(let i=0;i<a.count;i++){
            const r=a.getX(i)**2/ex**2+a.getY(i)**2/eh**2;
            if(a.getZ(i)>0)a.setZ(i,a.getZ(i)-Math.exp(-r*4)*20+Math.exp(-(((r-.76)/.089)**2))*2);
          }
          ear.geometry.computeVertexNormals();
        }
      }
    }
    for(const [u,v,w,h,angle] of specs.arms){
      const z=plush?-6:cry?(u<cx?128:99):(u<cx?65:0);
      const arm=cushion('arm',fabric,u,v,z,w,h,plush?54:cry?58:36,plush?.796:.84,angle);
      if(plush){
        const a=arm.geometry.attributes.position,side=Math.sign(u-cx);
        for(let i=0;i<a.count;i++){
          const q=a.getX(i)/w*side;
          const z0=a.getZ(i),hem=1-.035*Math.exp(-((z0/6)**2));
          a.setY(i,a.getY(i)*hem*(1.028-q*.028)-7*q*q);
          a.setZ(i,z0-19*q);
        }
        arm.geometry.computeVertexNormals();
      }
    }
    for(const [u,v,w,h,d] of specs.feet){
      // The walking charm has one foot lifted in front of the other.
      const z=plush?166:cry?18:(u<cx?91:-11);
      const foot=cushion('foot',fabric,u,v,z,w,h,plush?d*.862:d,plush?.874:.82,plush?(u<cx?.1:-.1):cry?(u<cx?.108:-.108):-.066);
      if(plush){
        foot.rotation.y=Math.sign(u-cx)*(hachi?.115:.20);
        const a=foot.geometry.attributes.position;
        for(let i=0;i<a.count;i++){
          const t=a.getY(i)/h,dart=1-.024*Math.exp(-(((t+.29)/.13)**2));
          a.setXYZ(i,a.getX(i)*dart*(1-.164*t),a.getY(i)-.093*a.getZ(i),a.getZ(i)*dart*(1-.14*t));
        }
        foot.geometry.computeVertexNormals();
      }
    }
    if(plush){
      joytail(T,n,point,add,mat,fabric,cyl,metal);
    }else{
      const k=height/40,eye=cy-(cry?381:171),d=cry?35:28;
      // Split screw-eye, including the bent stem entering the PVC.
      const anchor=cry?0:-4;
      wire('PVC charm • bent screw-eye',metal,[[-.03,-2.1,0],[-.04,-1.29,0],[-.2,-1.02,0],[-.67,-.74,0],[-1,0,0],[-.70,.71,0],[0,1,0],[.70,.71,0],[1,0,0],[.76,-.64,0],[.24,-1.02,0]].map(([x,y,z])=>[anchor+x*d,eye+y*d,z]),k*.57);
      const chainRoot=group.children.length;
      chain(anchor/k,(eye+d*.39)/k,31,.685,metal,1.97);
      for(const part of group.children.slice(chainRoot)){part.scale.multiplyScalar(k);part.position.multiplyScalar(k)}
    }
    return group;
  }
}
