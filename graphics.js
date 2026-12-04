// 그래픽 구역: 기계식 시계 3D 분해도. 주인공은 톱니 열(기어 트레인)이고, 케이스·다이얼·바늘·글라스·베젤·케이스백이 그것을 감싼다.
// 실제 제품이 아니라 이 사이트를 위해 직접 디자인한 모델이다(도형을 코드로 쌓아 만든다. 불러오는 3D 파일은 없다).
// 주인공은 톱니다: 태엽통 → 센터 휠 → 3번 휠 → 4번 휠 → 이스케이프 휠 → 팔레트 포크 → 밸런스 휠.
// 무브먼트 짜임새는 일반적인 자동 무브먼트를 따른다: 통짜 브리지, 감기 추(로터), 날짜 링. 특정 회사 제품을 본뜬 것이 아니다.
// 톱니 수는 태엽통 80, 센터 64(피니언 10), 3번 60(피니언 8), 4번 60(피니언 8), 이스케이프 15(피니언 6).
// 그래서 센터 휠이 1시간에 한 바퀴 돌 때 4번 휠은 1분에 한 바퀴, 이스케이프 휠은 1분에 열 바퀴(초당 다섯 박자) 돈다.
// 축 사이 거리는 두 톱니의 피치 반지름 합과 같고, 각도는 앞 톱니의 이가 뒤 톱니의 골에 들어가도록 계산한다(아래 mesh). 그래서 이가 실제로 맞물려 돈다.
// 조립된 채로 돌다가, 분해하면 휠이 축 방향으로 하나씩 떠올라 큰 휠 밑의 피니언이 드러난다. 떠 있는 동안에도 같은 비율로 계속 돈다.
// three.js(vendor/three.module.js)는 이 구역이 화면에 가까워질 때에만 불러온다.
const sec=document.querySelector('#graphics');
if(sec){
  const stage=sec.querySelector('.gx-stage'),cv=sec.querySelector('.gx-canvas'),leads=sec.querySelector('.gx-leads'),list=sec.querySelector('.gx-labels'),toggle=sec.querySelector('.gx-toggle'),layBtn=sec.querySelector('.gx-lay'),fallback=sec.querySelector('.gx-fallback'),countEl=sec.querySelector('.gx-count b'),totalEl=sec.querySelector('.gx-count i'),speedIn=sec.querySelector('.gx-speed input'),speedOut=sec.querySelector('.gx-speed output');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let started=false;
  const near=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!started){started=true;near.disconnect();start()}},{rootMargin:'700px 0px'});
  near.observe(stage);

  async function start(){
    let T;
    try{T=await import('./vendor/three.module.js')}catch(e){fail();return}
    let renderer;
    try{renderer=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){fail();return}
    renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,1,.1,100),PI=Math.PI,TAU=PI*2;

    // ---- 반사광: 금속이 비추는 스튜디오. 위의 큰 조명판, 양옆의 길쭉한 띠 조명, 뒤쪽 테두리 조명, 바닥의 옅은 민트빛.
    // 이 환경을 천천히 돌려서(아래 frame) 금속 면 위로 하이라이트가 흘러가게 한다
    {const room=new T.Scene(),panel=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
      room.background=new T.Color(0x04060a);
      panel(10,6,0,10,1,0xffffff,6);panel(1.2,12,-8,3,4,0xeaf4ff,9);panel(1.2,12,8,3,3,0xfff2e0,7);panel(.7,10,-3,2,-9,0xffffff,8);panel(.7,10,5,4,-8,0xcfe8ff,6);
      panel(9,2.5,0,2,10,0xffffff,2.2);panel(12,4,0,-8,0,0xd6dde6,.5);panel(3,3,6,8,6,0xffffff,5);
      const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(room,.02).texture;pm.dispose()}
    const key=new T.DirectionalLight(0xffffff,.9);key.position.set(3,6,5);scene.add(key);
    const glint=new T.PointLight(0xdff6ff,6,12,2);scene.add(glint);                         // 시계 둘레를 도는 작은 빛: 모서리에 반짝임을 만든다

    // ---- 결(텍스처): 캔버스에 직접 그린다
    const canvasTex=(n,draw,repeat)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');draw(g,n);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(repeat){t.wrapS=t.wrapT=T.RepeatWrapping}return t};
    const planar=(t,R,rep=1)=>{t.repeat.set(.5/R*rep,.5/R*rep);t.offset.set(.5,.5);return t};       // 도형 좌표(-R~R)를 그림 전체에 맞춘다
    const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
    // 페를라주: 메인플레이트의 겹친 동그라미 무늬
    const perlage=canvasTex(512,(g,n)=>{g.fillStyle='#b9bcc0';g.fillRect(0,0,n,n);const r=30;for(let y=-1;y<n/26+1;y++)for(let x=-1;x<n/26+1;x++){const cx=x*26+(y%2?13:0),cy=y*26,gr=g.createRadialGradient(cx-6,cy-6,2,cx,cy,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(.6,'rgba(160,164,170,.35)');gr.addColorStop(1,'rgba(70,74,80,.5)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r*.62,0,TAU);g.fill()}},true);
    // 제네바 스트라이프: 브리지의 물결 줄무늬
    const geneva=canvasTex(512,(g,n)=>{for(let x=0;x<n;x++){const p=(x%64)/64,v=Math.round(150+85*Math.sin(p*PI)**.7);g.fillStyle=`rgb(${v},${v+2},${v+5})`;g.fillRect(x,0,1,n)}g.globalAlpha=.07;for(let i=0;i<900;i++){g.fillStyle=rnd()>.5?'#fff':'#000';g.fillRect(rnd()*n,0,1,n)}},true);
    // 원형 헤어라인: 케이스 옆면
    const brushed=canvasTex(256,(g,n)=>{g.fillStyle='#c4c8ce';g.fillRect(0,0,n,n);for(let i=0;i<700;i++){g.globalAlpha=.05+rnd()*.12;g.fillStyle=rnd()>.5?'#fff':'#40444a';g.fillRect(0,rnd()*n,n,1)}},true);
    const sunray=(base,mid)=>(g,n)=>{const R=n/2,gr=g.createRadialGradient(R,R*.9,n*.04,R,R,R);gr.addColorStop(0,mid);gr.addColorStop(1,base);g.fillStyle=gr;g.fillRect(0,0,n,n);g.translate(R,R);for(let i=0;i<1400;i++){g.rotate(rnd()*TAU);g.globalAlpha=.02+rnd()*.07;g.strokeStyle=rnd()>.35?'#fff':'#000';g.lineWidth=.6+rnd()*1.4;g.beginPath();g.moveTo(0,0);g.lineTo(0,-R*1.45);g.stroke()}g.globalAlpha=1;g.setTransform(1,0,0,1,R,R)};
    const arcText=(g,text,R,mid,size,color,space=0)=>{g.save();g.font=`600 ${size}px system-ui,sans-serif`;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';const ws=[...text].map(ch=>g.measureText(ch).width+space),tot=ws.reduce((a,b)=>a+b,0);let a=mid-tot/R/2;[...text].forEach((ch,i)=>{a+=ws[i]/R/2;g.save();g.rotate(a);g.fillText(ch,0,-R);g.restore();a+=ws[i]/R/2});g.restore()};

    // ---- 재질
    const std=o=>new T.MeshStandardMaterial(o),phys=o=>new T.MeshPhysicalMaterial(o);
    const steel=std({color:0xd6dae0,metalness:1,roughness:.14}),steelSatin=std({color:0xbfc4cc,metalness:1,roughness:.36,map:brushed}),steelBrush=std({color:0xd0d4da,metalness:1,roughness:.3,map:(()=>{const t=brushed.clone();t.repeat.set(1,3);return t})()});
    const lugMat=std({color:0xc4c9d0,metalness:1,roughness:.3}),steelWheel=std({color:0xdfe3e8,metalness:1,roughness:.32});
    const dark=std({color:0x111418,metalness:.3,roughness:.6}),strapMat=phys({color:0x171c25,metalness:0,roughness:.55,sheen:.6,sheenRoughness:.5,sheenColor:0x5a6b84});
    const brass=std({color:0xe2bd6e,metalness:1,roughness:.22}),brassSatin=std({color:0xc9a55a,metalness:1,roughness:.4}),rhodium=std({color:0xe4e7ea,metalness:1,roughness:.26,map:(()=>{const t=geneva.clone();t.repeat.set(1.5,1.5);t.rotation=.5;return t})()});
    const plateMat=std({color:0xd0d2d6,metalness:1,roughness:.34,map:(()=>{const t=perlage.clone();t.repeat.set(3,3);return t})()});
    const ruby=phys({color:0xe0245a,metalness:0,roughness:.08,clearcoat:1,emissive:0x4a0a1c,emissiveIntensity:.6}),blued=std({color:0x2a4fd0,metalness:1,roughness:.2}),hair=std({color:0x3a63e0,metalness:1,roughness:.25});
    const mint=std({color:0x8ddfe6,metalness:.3,roughness:.3,emissive:0x1d4a50}),lume=std({color:0xeffdff,metalness:0,roughness:.5,emissive:0x79d7e0,emissiveIntensity:.55});
    const glass=phys({color:0xffffff,metalness:0,roughness:0,transparent:true,opacity:.09,envMapIntensity:2.6,clearcoat:1,clearcoatRoughness:0,depthWrite:false,side:T.DoubleSide});
    const smoke=phys({color:0xb9c8d8,metalness:0,roughness:.02,transparent:true,opacity:.16,envMapIntensity:2.2,clearcoat:1,depthWrite:false});

    // ---- 도형 도우미
    const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
    const disc=(r,h,m,seg=64,x=0,y=0,z=0)=>mesh(new T.CylinderGeometry(r,r,h,seg),m,x,y+h/2,z);
    const box=(w,h,d,m,x=0,y=0,z=0)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
    const group=(...c)=>{const g=new T.Group();c.forEach(o=>g.add(o));return g};
    const lathe=(pts,m,seg=128,a0=0,len=TAU)=>new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg,a0,len),m);
    // 평면 도형을 두께만큼 밀어 올려 바닥(y=0)에 눕힌다. bevel 을 주면 모서리가 깎여 빛을 받는다
    const slab=(shape,h,m,bevel=0)=>{const g=new T.ExtrudeGeometry(shape,{depth:Math.max(.001,h-bevel*2),bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:12});g.rotateX(-PI/2);const o=new T.Mesh(g,m);o.position.y=bevel;return o};
    const poly=pts=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();return s};
    const sector=(ri,ro,a0,a1)=>{const s=new T.Shape();s.absarc(0,0,ro,a0,a1,false);s.absarc(0,0,ri,a1,a0,true);s.closePath();return s};

    // 톱니바퀴 평면 도형. r 은 피치 반지름, n 은 잇수. 이 하나는 각도 0 에 가운데가 오고, 끝이 둥글게 좁아지는 시계 톱니(사이클로이드) 모양이다.
    // esc 는 한쪽으로 누운 이스케이프 휠의 이
    function gearShape(r,n,o={}){const m=2*r/n,add=o.add??m*.95,ded=o.ded??m*1.25,tip=r+add,root=r-ded,w=o.w??.25,p=TAU/n,s=new T.Shape();
      const prof=o.esc?[[-.5,root],[-.2,root],[.32,tip],[.48,tip-add*.25]]:[[-.5,root],[-w-.07,root],[-w,r],[-w*.66,r+add*.6],[-w*.24,tip],[w*.24,tip],[w*.66,r+add*.6],[w,r],[w+.07,root]];
      for(let i=0;i<n;i++)prof.forEach(([f,rr],j)=>{const a=(i+f)*p,x=Math.cos(a)*rr,y=Math.sin(a)*rr;i||j?s.lineTo(x,y):s.moveTo(x,y)});s.closePath();
      if(o.spokes){const k=o.spokes,ri=o.hub??r*.22,ro=root-(o.rim??r*.1),sw=o.spokeW??r*.1;for(let j=0;j<k;j++){const a0=j*TAU/k,a1=(j+1)*TAU/k,gi=Math.asin(Math.min(.95,sw/2/ri)),go=Math.asin(Math.min(.95,sw/2/ro)),h=new T.Path();h.absarc(0,0,ro,a0+go,a1-go,false);h.absarc(0,0,ri,a1-gi,a0+gi,true);h.closePath();s.holes.push(h)}}
      return s}
    const gear=(r,n,h,m,o,bevel=0)=>slab(gearShape(r,n,o),h,m,bevel);
    const ring=(ri,ro,h,m)=>slab(sector(ri,ro,0,TAU),h,m);

    // ================= 배치 =================
    // 평면 좌표는 (x, s). 화면에서는 z=-s 에 놓는다(도형을 눕힐 때 y 가 -z 로 가기 때문). 이 좌표계에서 rotation.y 는 반시계 방향 각도와 같다
    const deg=PI/180,at=(p,d,a)=>[p[0]+Math.cos(a*deg)*d,p[1]+Math.sin(a*deg)*d];
    const N={barrel:80,cP:10,cW:64,tP:8,tW:60,fP:8,fW:60,eP:6,eW:15};
    const R={barrel:.42,cW:.3,tW:.25,fW:.21,eW:.112};R.cP=R.barrel*N.cP/N.barrel;R.tP=R.cW*N.tP/N.cW;R.fP=R.tW*N.fP/N.tW;R.eP=R.fW*N.eP/N.fW;
    const C=[0,0],B=at(C,R.barrel+R.cP,200),TH=at(C,R.cW+R.tP,55),F=at(TH,R.tW+R.fP,-25),E=at(F,R.fW+R.eP,-85),K=at(E,.158,-95),A=at(K,.15,-95),PC=[-.07,-.04],PR=.97;
    const Y={barrel:.05,c:.1,t:.155,f:.21,e:.265,bal:.335,top:.42};       // 각 휠이 놓이는 높이(계단식). 피니언은 자기를 돌리는 휠의 높이에 있다
    // 맞물림: 앞 톱니(a, 잇수 na, 각도 ta)의 이가 뒤 톱니(b, 잇수 nb)의 골에 들어가는 뒤 톱니의 각도
    const meshAng=(pa,na,ta,pb,nb)=>{const phi=Math.atan2(pb[1]-pa[1],pb[0]-pa[0]),qa=TAU/na,qb=TAU/nb;return phi+PI-qb*(.5-(phi-ta)/qa)};

    // ================= 부품 =================
    // 묶음 열한 개. 각 묶음이 분해될 때 한 층이 된다. n 은 그 묶음의 부품 수(나사·보석 하나하나를 센다)
    const G=()=>{const g=new T.Group();g.userData.n=0;return g},put=(g,o,n=1)=>{g.add(o);g.userData.n+=n;return o},atXS=(o,p,y=0)=>{o.position.x+=p[0];o.position.z-=p[1];o.position.y+=y;return o};
    const screw=(r=.034,m=steel)=>group(disc(r,.016,m,20),box(r*1.7,.006,r*.3,dark,0,.016,0));
    const jewel=(r=.03)=>group(disc(r*1.55,.008,brass,24),disc(r,.014,ruby,20),disc(r*.3,.016,dark,10));
    const spin=p=>{const g=new T.Group();g.position.set(p[0],0,-p[1]);return g};
    // 휠 하나: 큰 톱니(wheel) + 같은 축의 작은 톱니(pinion) + 축(arbor). 축은 지판에서 브리지까지 닿는다
    function arborSet(g,p,o){const s=spin(p);g.add(s);
      if(o.wheel){const w=gear(o.wheel.r,o.wheel.n,.016,o.wheel.m||brass,o.wheel.o,.002);w.position.y+=o.wheel.y-.008;s.add(w);g.userData.n++}
      if(o.pin){const w=gear(o.pin.r,o.pin.n,.046,steel,{w:.22});w.position.y=o.pin.y-.023;s.add(w);g.userData.n++}
      s.add(disc(o.ar||.013,(o.top??Y.top)-.012,steel,12,0,.012,0));g.userData.n++;return s}

    // 1 메인플레이트: 페를라주 지판, 축마다 받침 보석, 브리지를 받치는 기둥
    const plate=G();put(plate,atXS(mesh(new T.CylinderGeometry(PR,PR,.03,128),[steelSatin,plateMat,plateMat],0,-.015,0),PC));
    [B,C,TH,F,E,K,A].forEach((p,i)=>put(plate,atXS(jewel(i?.026:.045),p,0)));
    const POSTS=[at(B,.5,150),at(B,.5,250),at(TH,.33,95),at(F,.3,20),at(A,.33,-60),at(A,.36,-150),at(C,.42,120)];
    put(plate,atXS(slab(sector(.62,.9,2.0,2.9),.02,steelBrush,.004),PC),1);put(plate,atXS(slab(sector(.6,.9,4.9,5.5),.02,steelBrush,.004),PC),1);
    // 0 다이얼 쪽(지판 아래): 모션 웍스(분 바퀴·시 바퀴·캐넌 피니언)와 용두 축
    const under=G();{const y=-.1;
      put(under,atXS(gear(.075,12,.03,steel,{w:.22}),C,y-.01));put(under,atXS(gear(.2,40,.012,brass,{spokes:4}),C,y-.03));
      const MW=at(C,.075+.15,-30);put(under,atXS(gear(.15,30,.012,brass,{spokes:3}),MW,y));put(under,atXS(gear(.05,10,.03,steel,{w:.22}),MW,y-.03));
      const stem=mesh(new T.CylinderGeometry(.02,.02,.66,12),steel,0,0,0);stem.rotation.z=PI/2;put(under,atXS(stem,[PC[0]+.78,PC[1]],y));
      const wp=gear(.055,12,.07,steel,{w:.22});wp.rotation.z=-PI/2;put(under,atXS(wp,[PC[0]+.66,PC[1]],y));const cl=gear(.045,10,.07,steel,{w:.22});cl.rotation.z=-PI/2;put(under,atXS(cl,[PC[0]+.54,PC[1]],y));
      put(under,atXS(slab(poly([[0,0],[.3,.04],[.34,.12],[.2,.14],[.02,.08]]),.014,steelBrush,.002),[PC[0]+.42,PC[1]-.26],y-.02));put(under,atXS(slab(poly([[0,0],[.22,-.03],[.26,.04],[.04,.07]]),.014,steelBrush,.002),[PC[0]+.5,PC[1]+.12],y-.02));
      put(under,atXS(slab(poly([[0,0],[.26,.02],[.27,.04],[0,.03]]),.008,blued),[PC[0]+.3,PC[1]-.36],y-.02));                                   // 세팅 레버 스프링
      [[.5,-.2],[.62,.16],[.4,-.3]].forEach(q=>put(under,atXS(screw(.024),[PC[0]+q[0],PC[1]+q[1]],y-.004)));
      [B,TH,F,E,A].forEach(p=>put(under,atXS(jewel(.024),p,-.075)));
      {const tex=canvasTex(1024,(g,n)=>{g.fillStyle='#f1f2f0';g.fillRect(0,0,n,n);g.translate(n/2,n/2);for(let i=0;i<31;i++)arcText(g,String(i+1),n*.5*.885,i/31*TAU,40,'#14181e',0)}),dr=new T.Mesh(new T.RingGeometry(.72,.93,96,1),std({map:tex,metalness:.1,roughness:.6,side:T.DoubleSide}));dr.rotation.x=PI/2;put(under,atXS(dr,PC,y-.045));
        put(under,atXS(gear(.09,16,.01,brass,{}),at(PC,.62,150),y-.03));put(under,atXS(slab(poly([[0,0],[.16,.02],[.17,.05],[0,.04]]),.008,steel),at(PC,.6,170),y-.03));put(under,atXS(ring(.03,.06,.004,brass),C,y-.045));[[.5,.5],[-.5,-.5]].forEach(q=>put(under,atXS(screw(.018),[PC[0]+q[0]+.06,PC[1]+q[1]],y)))}   // 날짜 링, 날짜 넘김 톱니, 멈춤 스프링, 시 바퀴 와셔, 다이얼 발 나사                                                                          // 다이얼 쪽 받침 보석
      put(under,atXS(ring(.94,.99,.05,steelSatin),PC,y-.03));[[1,.6],[-1,-.6]].forEach(q=>{put(under,atXS(slab(poly([[0,0],[.12,0],[.12,.05],[0,.05]]),.01,steel),at(PC,.9,q[0]>0?40:220),y+.02));put(under,atXS(screw(.022),at(PC,.93,q[0]>0?43:223),y+.03))})}   // 무브먼트 홀더 링과 고정 클램프
    // 2 태엽통: 이가 둘린 통 + 감긴 태엽 + 뚜껑 + 축
    const barrel=G(),barrelSpin=spin(B);barrel.add(barrelSpin);
    {const drum=group(gear(R.barrel,N.barrel,.022,brass,{},.002),ring(R.barrel-.045,R.barrel-.02,.07,brassSatin),disc(R.barrel-.03,.008,brassSatin,64));drum.children[0].position.y+=Y.barrel-.011;drum.children[1].position.y+=.014;drum.children[2].position.y+=.014;barrelSpin.add(drum);barrel.userData.n++;
      const ms=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:260},(_,i)=>{const t=i/259,a=t*TAU*9,r=.05+t*(R.barrel-.11);return new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r)})),900,.011,4),blued,0,.05,0);ms.scale.y=2.6;barrelSpin.add(ms);barrel.userData.n++;barrel.spring=ms;
      const lid=group(ring(.05,R.barrel-.045,.008,brass));lid.position.y=.078;barrelSpin.add(lid);barrel.userData.n++;barrel.lid=lid;
      barrelSpin.add(disc(.05,Y.top+.03,steel,20,0,.012,0),disc(.075,.06,steel,24,0,.02,0));barrel.userData.n++}
    // 3 센터 휠, 4 3번 휠, 5 4번 휠, 6 이스케이프 휠
    const center=G(),cS=arborSet(center,C,{wheel:{r:R.cW,n:N.cW,y:Y.c,o:{spokes:4}},pin:{r:R.cP,n:N.cP,y:Y.barrel},ar:.022});
    const third=G(),tS=arborSet(third,TH,{wheel:{r:R.tW,n:N.tW,y:Y.t,o:{spokes:5}},pin:{r:R.tP,n:N.tP,y:Y.c}});
    const fourth=G(),fS=arborSet(fourth,F,{wheel:{r:R.fW,n:N.fW,y:Y.f,o:{spokes:5}},pin:{r:R.fP,n:N.fP,y:Y.t}});
    const escape=G(),eS=arborSet(escape,E,{wheel:{r:R.eW,n:N.eW,y:Y.e,m:steelWheel,o:{esc:true,add:.012,ded:.022,spokes:4,rim:.012,hub:.026,spokeW:.012}},pin:{r:R.eP,n:N.eP,y:Y.f},ar:.01});
    // 7 팔레트 포크: 이스케이프 휠의 이를 번갈아 잡는 루비 두 개와 밸런스 쪽 갈래
    const fork=G(),forkSpin=spin(K);fork.add(forkSpin);forkSpin.userData.base=Math.atan2(A[1]-K[1],A[0]-K[0]);
    {const sh=poly([[.115,.022],[.098,.022],[.098,.008],[.02,.012],[-.03,.03],[-.088,.1],[-.104,.086],[-.05,.012],[-.05,-.012],[-.104,-.086],[-.088,-.1],[-.03,-.03],[.02,-.012],[.098,-.008],[.098,-.022],[.115,-.022],[.115,-.012],[.104,-.008],[.104,.008],[.115,.012]]);
      const f=slab(sh,.012,steel,.002);f.position.y+=Y.e-.006;forkSpin.add(f);fork.userData.n++;
      [1,-1].forEach(s=>{const st=box(.03,.016,.014,ruby,-.088,Y.e,-s*.086);st.rotation.y=s*.75;forkSpin.add(st);fork.userData.n++});
      forkSpin.add(disc(.009,Y.top-.04,steel,10,0,.012,0));fork.userData.n++;
      [1,-1].forEach(s=>put(fork,atXS(disc(.008,.03,steel,8),at(K,.075,-95+s*62),Y.e-.015)))}                       // 포크가 넘어가지 않게 막는 핀 두 개
    // 8 밸런스 휠: 무게 나사가 박힌 바퀴 + 헤어스프링 + 축 + 충격 보석
    const bal=G(),balSpin=spin(A);bal.add(balSpin);balSpin.userData.base=Math.atan2(K[1]-A[1],K[0]-A[0]);
    {const sh=new T.Shape();sh.absarc(0,0,.25,0,TAU,false);for(let j=0;j<3;j++){const a0=j*TAU/3+.15,a1=(j+1)*TAU/3-.15,h=new T.Path();h.absarc(0,0,.21,a0,a1,false);h.absarc(0,0,.04,a1-.55,a0+.55,true);h.closePath();sh.holes.push(h)}
      const w=slab(sh,.022,brass,.004);w.position.y+=Y.bal-.011;balSpin.add(w);bal.userData.n++;
      for(let j=0;j<12;j++){const a=j/12*TAU+.26,s=mesh(new T.CylinderGeometry(.011,.011,.022,10),brass,Math.cos(a)*.257,Y.bal,Math.sin(a)*.257);s.rotation.z=PI/2;s.rotation.y=-a;balSpin.add(s);bal.userData.n++}
      balSpin.add(disc(.012,Y.top-.012,steel,10,0,.012,0));bal.userData.n++;
      balSpin.add(disc(.04,.012,steel,24,0,Y.e-.006,0));bal.userData.n++;balSpin.add(box(.012,.03,.012,ruby,.034,Y.e-.016,0));bal.userData.n++;
      const hs=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:170},(_,i)=>{const t=i/169,a=t*TAU*9.5,r=.028+t*.15;return new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r)})),700,.0032,5),hair,0,Y.bal+.03,0);balSpin.add(hs);bal.userData.n++;bal.hair=hs;
      balSpin.add(disc(.022,.012,brass,16,0,Y.bal+.024,0));bal.userData.n++}
    // 9 브리지: 톱니가 보이도록 살만 남긴 다리. 축 위에는 보석, 기둥 위에는 나사
    const bridges=G();
    {const bar=(p,q,w=.05)=>{const dx=q[0]-p[0],ds=q[1]-p[1],L=Math.hypot(dx,ds),s=new T.Shape(),h=w/2;s.absarc(0,0,h,PI/2,PI*1.5,false);s.absarc(L,0,h,-PI/2,PI/2,false);s.closePath();const o=slab(s,.03,rhodium,.006);o.rotation.y=Math.atan2(ds,dx);return atXS(o,p,Y.top)};
      const part=(segs)=>{const g=group(...segs.map(([p,q,w])=>bar(p,q,w)));put(bridges,g)};
      const plateB=(a0,a1,ri,ro,holes)=>{const sh=sector(ri,ro,a0*deg,a1*deg);holes.forEach(([p,r])=>{const h=new T.Path();h.absarc(p[0]-PC[0],p[1]-PC[1],r,0,TAU,true);sh.holes.push(h)});put(bridges,atXS(slab(sh,.034,rhodium,.007),PC,Y.top))};
      plateB(128,262,.2,.95,[[B,.06]]);                                   // 태엽통 브리지
      plateB(-9,124,.0,.95,[[C,.03],[TH,.02],[F,.02],[E,.02]]);            // 트레인 브리지(센터·3번·4번·이스케이프 축을 붙든다)
      part([[at(PC,.9,-14),K,.05]]);                                       // 팔레트 브리지
      part([[POSTS[4],A,.075],[A,POSTS[5],.075]]);                         // 밸런스 콕
      [[.6,40],[.85,95],[.5,150],[.85,205],[.6,245]].forEach(([r,a])=>put(bridges,atXS(screw(.028),at(PC,r,a),Y.top+.034)));put(bridges,atXS(jewel(.02),E,Y.top+.044));put(bridges,atXS(jewel(.02),K,Y.top+.044));
      [C,TH,F,E,K].forEach(p=>put(bridges,atXS(jewel(.026),p,Y.top+.03)));put(bridges,atXS(jewel(.04),A,Y.top+.03));put(bridges,atXS(ring(.05,.085,.006,steel),A,Y.top+.03));
      [0,1,2].forEach(j=>{const sp=box(.05,.004,.008,brass,0,0,0);sp.rotation.y=j*TAU/3;put(bridges,atXS(sp,A,Y.top+.046))});
      const reg=slab(poly([[0,-.012],[.24,-.005],[.24,.005],[0,.012]]),.008,steel);reg.rotation.y=2.2;put(bridges,atXS(reg,A,Y.top+.038));put(bridges,atXS(disc(.012,.03,steel,8),at(A,.18,36),Y.bal+.02))}
    // 10 태엽 감기: 래칫 휠·크라운 휠·클릭, 그리고 브리지 나사
    const wind=G(),ratchet=spin(B);wind.add(ratchet);
    {const rw=gear(.17,34,.014,steelWheel,{spokes:3,hub:.08});rw.position.y+=Y.top+.032;ratchet.add(rw,atXS(disc(.07,.02,steel,24),[0,0],Y.top+.046));wind.userData.n++;put(wind,atXS(screw(.04),B,Y.top+.066));
      const CW=at(B,.17+.07,118),cw=spin(CW);wind.add(cw);const g2=gear(.07,14,.014,steelWheel,{});g2.position.y+=Y.top+.032;cw.add(g2);wind.userData.n++;wind.crown=cw;wind.CW=CW;put(wind,atXS(screw(.026),CW,Y.top+.046));
      put(wind,atXS(slab(poly([[0,0],[.1,.02],[.12,.06],[.02,.09],[-.02,.05]]),.012,steel,.002),at(B,.2,215),Y.top+.032));put(wind,atXS(screw(.02),at(B,.23,217),Y.top+.044));
      put(wind,atXS(slab(poly([[0,0],[.2,.03],[.2,.04],[0,.015]]),.006,blued),at(B,.24,200),Y.top+.032));POSTS.forEach(p=>put(wind,atXS(screw(.03),p,Y.top+.03)))}

    // ---- 시계 껍데기. 이 모델은 뒷면(무브먼트 쪽)이 위를 향한다. 다이얼 쪽 부품은 뒤집힌 틀 안에 만든다(틀 안에서는 +y 가 다이얼 방향)
    const holder=g=>{const o=new T.Group();o.position.set(PC[0],-.085,-PC[1]);o.rotation.x=PI;o.scale.setScalar(1.1);g.add(o);return o};
    const bezel=group(lathe([[.935,0],[1.13,0],[1.135,.05],[1.09,.105],[1.075,.11],[.955,.11],[.935,.09],[.935,0]],steel,160));
    {const s=gearShape(1.142,96,{add:.01,ded:.01}),h=new T.Path();h.absarc(0,0,1.1,0,TAU,true);s.holes.push(h);const g=new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:false,curveSegments:6});g.rotateX(-PI/2);bezel.add(mesh(g,steel,0,.012,0))}
    {const tex=canvasTex(1024,(g,n)=>{const R=n/2;g.fillStyle='#0b1626';g.fillRect(0,0,n,n);g.translate(R,R);const ro=R,ri=R*.955/1.078,mid=(ro+ri)/2;
        for(let i=0;i<60;i++){if(i&&i%10===0){arcText(g,String(i),mid-2,i/60*TAU,40,'#e9eef3',2);continue}g.save();g.rotate(i/60*TAU);if(i===0){g.fillStyle='#e9eef3';g.beginPath();g.moveTo(-26,-ro+10);g.lineTo(26,-ro+10);g.lineTo(0,-ri-8);g.closePath();g.fill()}else if(i%5===0){g.fillStyle='#e9eef3';g.fillRect(-5,-ro+12,10,ro-ri-24)}else if(i<15){g.fillStyle='#c5ccd4';g.fillRect(-2,-ro+20,4,ro-ri-40)}g.restore()}});
      const ins=new T.Mesh(new T.RingGeometry(.955,1.078,160,1),phys({map:tex,metalness:.15,roughness:.1,clearcoat:1,clearcoatRoughness:.04}));ins.rotation.x=-PI/2;ins.position.y=.1105;bezel.add(ins,mesh(new T.SphereGeometry(.022,16,12),lume,0,.113,-1.035))}
    // 8 글라스: 얕은 돔
    const crystal=group(lathe([[0,.058],[.3,.055],[.6,.046],[.82,.03],[.925,.012],[.925,0],[0,0]],glass,96));
    // 7 바늘
    const hHour=group(slab(poly([[-.036,-.1],[.036,-.1],[.042,.27],[0,.43],[-.042,.27]]),.012,steel,.003),slab(poly([[-.018,.02],[.018,.02],[.022,.26],[0,.36],[-.022,.26]]),.004,lume));hHour.children[1].position.y=.0125;
    const hMin=group(slab(poly([[-.027,-.12],[.027,-.12],[.031,.58],[0,.76],[-.031,.58]]),.012,steel,.003),slab(poly([[-.013,.04],[.013,.04],[.016,.57],[0,.68],[-.016,.57]]),.004,lume));hMin.children[1].position.y=.0125;hMin.position.y=.02;
    const hSec=group(box(.012,.008,1.02,steel,0,.004,-.28),mesh(new T.TorusGeometry(.04,.012,8,28),steel,0,.004,.2),box(.014,.009,.2,mint,0,.0045,-.69),disc(.03,.012,steel,20));hSec.children[1].rotation.x=PI/2;hSec.position.y=.04;
    const hands=group(hHour,hMin,hSec,disc(.045,.055,steel,24));
    // 6 다이얼
    const dialTex=canvasTex(1024,(g,n)=>{sunray('#060d1a','#1f3c66')(g,n);const R=n/2;g.strokeStyle='rgba(255,255,255,.6)';for(let i=0;i<60;i++){g.save();g.rotate(i/60*TAU);g.lineWidth=i%5?2:5;g.beginPath();g.moveTo(0,-R+14);g.lineTo(0,-R+(i%5?32:44));g.stroke();g.restore()}
      {const d=new Date().getDate();g.fillStyle='#f4f5f2';g.fillRect(292,-34,92,68);g.strokeStyle='#c8ccd2';g.lineWidth=5;g.strokeRect(292,-34,92,68);g.fillStyle='#14181e';g.textAlign='center';g.textBaseline='middle';g.font='700 46px system-ui,sans-serif';g.fillText(String(d),338,2);g.textBaseline='alphabetic'}
      g.fillStyle='#eef7ff';g.textAlign='center';g.font='700 62px system-ui,sans-serif';if('letterSpacing' in g)g.letterSpacing='14px';g.fillText('PPADA',0,-205);
      g.fillStyle='rgba(141,223,230,.92)';g.font='600 28px system-ui,sans-serif';if('letterSpacing' in g)g.letterSpacing='8px';g.fillText('AUTOMATIC',0,215);g.fillStyle='rgba(255,255,255,.5)';g.font='500 22px system-ui,sans-serif';g.fillText('25 JEWELS',0,252)});
    dialTex.center.set(.5,.5);dialTex.rotation=PI/2;
    const dial=group(mesh(new T.CylinderGeometry(.93,.93,.02,128),[dark,phys({map:dialTex,metalness:.55,roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),dark],0,.01,0));
    for(let i=0;i<12;i++){if(i===3)continue;const a=i/12*TAU,big=i%3===0,r=.735,w=big?.085:.05,l=big?.2:.15,g=group(slab(poly([[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]]),.03,steel,.006),box(w*.5,.005,l*.72,lume,0,.0315,0));g.position.set(Math.sin(a)*r,.02,-Math.cos(a)*r);g.rotation.y=-a;dial.add(g)}
    // 5 케이스: 옆면이 불룩한 몸체, 휘어 내려가는 러그, 톱니 용두와 용두 가드, 스프링 바, 스트랩
    const body=group(lathe([[.94,-.62],[1.05,-.62],[1.1,-.58],[1.135,-.3],[1.14,.04],[1.115,.15],[1.07,.2],[.94,.2],[.94,-.62]],steelSatin,160),lathe([[1.07,.2],[1.115,.15],[1.119,.151],[1.073,.204]],steel,160));
    {const lugShape=poly([[.9,.19],[1.1,.19],[1.3,.08],[1.47,-.12],[1.5,-.22],[1.44,-.25],[1.3,-.2],[1.12,-.2],[.9,-.22]]),mk=x=>{const g=new T.ExtrudeGeometry(lugShape,{depth:.13,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3});g.translate(0,0,-.065);g.rotateY(PI/2);return mesh(g,lugMat,x,0,0)};
      [0,PI].forEach(r=>{const bar=mesh(new T.CylinderGeometry(.02,.02,1.2,12),steel,0,-.12,-1.36);bar.rotation.z=PI/2;const side=group(mk(.67),mk(-.67),bar);side.rotation.y=r;body.add(side)})}
    {const cg=new T.ExtrudeGeometry(gearShape(.119,30,{add:.006,ded:.006}),{depth:.15,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1});cg.rotateY(PI/2);const tube=mesh(new T.CylinderGeometry(.075,.075,.08,24),steel,1.16,0,0);tube.rotation.z=PI/2;const crown=group(mesh(cg,steel,1.19,0,0),tube);crown.position.y=-.01;body.add(crown);
      [1,-1].forEach(s=>{const gd=slab(poly([[1.08,.08],[1.2,.11],[1.235,.2],[1.2,.3],[1.08,.34]]),.17,steelSatin,.012);gd.position.y=-.088;gd.scale.z=s;body.add(gd)})}
    [0,PI].forEach(r=>{const side=new T.Group();side.rotation.y=r;for(let k=0;k<8;k++){const w=1.16-k*.02,ln=slab(poly([[-w/2,-.09],[w/2,-.09],[w/2,.09],[-w/2,.09]]),.085,k%2?steelBrush:steelSatin,.014);ln.position.set(0,-.165,1.46+k*.205);const pin=mesh(new T.CylinderGeometry(.012,.012,w+.02,8),steel,0,-.12,1.36+k*.205);pin.rotation.z=PI/2;side.add(ln,pin)}body.add(side)});
    const face=G(),faceIn=holder(face);dial.position.y=.105;hands.position.y=.14;faceIn.add(dial,hands);face.userData.n+=1+12+4+2;
    [[.5,.5],[-.5,-.5]].forEach(q=>dial.add(disc(.02,.05,brass,8,q[0],-.05,q[1])));                                                          // 다이얼 발 두 개
    const shellG=G(),shellIn=holder(shellG);shellIn.add(body);shellG.userData.n+=1+1+2+2+2+32;
    {const cl=group(box(.62,.03,.5,steel,0,-.2,3.2),box(.5,.02,.34,steelSatin,0,-.225,3.2),box(.2,.024,.1,steel,0,-.18,3.42));shellIn.add(cl);shellG.userData.n+=3;const gk=mesh(new T.TorusGeometry(.08,.012,6,24),dark,1.12,-.01,0);gk.rotation.y=PI/2;shellIn.add(gk);shellG.userData.n++}   // 접이식 잠금쇠 세 조각, 용두 패킹
    const front=G(),frontIn=holder(front);crystal.position.y=.215;bezel.position.y=.205;frontIn.add(crystal,bezel,mesh(new T.TorusGeometry(.93,.012,6,96),dark,0,.212,0));frontIn.children[2].rotation.x=PI/2;front.userData.n+=1+4+1;
    crystal.traverse(o=>o.raycast=()=>{});
    // 케이스백: 속이 보이는 사파이어 창. 이 창으로 톱니가 맞물려 도는 모습이 보인다
    const back=G();{const o=new T.Group();o.position.set(PC[0],.6,-PC[1]);o.scale.setScalar(1.1);back.add(o);
      const win=disc(.9,.02,smoke,96,0,.03,0);win.raycast=()=>{};smoke.opacity=.1;o.add(lathe([[.9,0],[1.04,0],[1.04,.035],[1.0,.07],[.92,.07],[.9,.05],[.9,0]],steelSatin,128),win,mesh(new T.TorusGeometry(.97,.012,6,96),dark,0,0,0));o.children[2].rotation.x=PI/2;back.userData.n+=3;
      for(let i=0;i<6;i++){const a=i/6*TAU+.2,sc=screw(.03,steel);sc.position.set(Math.cos(a)*.97,.07,Math.sin(a)*.97);o.add(sc);back.userData.n++}}

    // 로터: 손목이 움직이면 도는 반달 모양 추. 무거운 테두리 + 얇은 판 + 가운데 베어링
    const rotor=G(),rotorSpin=new T.Group();rotorSpin.position.set(PC[0],Y.top+.105,-PC[1]);rotor.add(rotorSpin);
    {const tex=planar(canvasTex(1024,(g,n)=>{sunray('#8d9199','#e9ecef')(g,n);arcText(g,'PPADA · AUTOMATIC · TWENTY-FIVE JEWELS',n*.5*.8,PI,30,'rgba(20,24,30,.8)',5)}),.9),m=std({map:tex,metalness:1,roughness:.3});
      const web=new T.Shape();web.absarc(0,0,.7,PI,TAU,false);web.absarc(0,0,.12,0,PI,false);web.closePath();[[PI+.32,PI+1.25],[TAU-1.25,TAU-.32]].forEach(([a0,a1])=>{const h=new T.Path();h.absarc(0,0,.58,a0,a1,false);h.absarc(0,0,.24,a1,a0,true);h.closePath();web.holes.push(h)});
      rotorSpin.add(slab(web,.016,m,.003),slab(sector(.66,.9,PI,TAU),.05,m,.008),disc(.12,.024,steel,40),disc(.06,.034,steelSatin,24));rotor.userData.n+=4;
      for(let j=0;j<5;j++){const a=j/5*TAU,sc=screw(.014,dark);sc.position.set(Math.cos(a)*.09,.024,Math.sin(a)*.09);rotorSpin.add(sc);rotor.userData.n++}}

    // [묶음, 이름, 설명, 이름표가 가리키는 점(x,y,z), 강조 고리 [가운데, 반지름, 높이], 분해 높이, 떠나는 차례, 맞물린 상대]
    const PARTS=[
      {g:back,name:'케이스백',note:'속이 보이는 사파이어 창과 나사 여섯 개',a:[PC[0]+1.1,.66,-PC[1]],y1:1.95,d:0,mates:[]},
      {g:rotor,name:'로터',note:'손목 움직임으로 태엽을 감는 추',a:[PC[0]+.6,Y.top+.12,-PC[1]+.5],y1:1.62,d:.03,mates:[]},
      {g:wind,name:'래칫 · 크라운 휠',note:'태엽을 감는 톱니',a:[B[0]+.17,Y.top+.04,-B[1]],ring:[B,.17,Y.top+.04],y1:1.32,d:.05,mates:[10]},
      {g:bridges,name:'브리지',note:'축 끝을 보석으로 붙드는 판',a:[TH[0]+.3,Y.top+.03,-TH[1]-.3],y1:1.05,d:.08,mates:[]},
      {g:bal,name:'밸런스 휠 · 헤어스프링',note:'좌우로 진동하며 박자를 정함',a:[A[0]+.25,Y.bal,-A[1]],ring:[A,.25,Y.bal],y1:.76,d:.1,mates:[5]},
      {g:fork,name:'팔레트 포크',note:'이를 잡았다 놓는 닻 · 초당 5박자',a:[K[0]+.06,Y.e,-K[1]],ring:[K,.11,Y.e],y1:.58,d:.14,mates:[6,4]},
      {g:escape,name:'이스케이프 휠',note:'1분에 10바퀴 · 한 이씩 끊어 보냄',a:[E[0]+.11,Y.e,-E[1]],ring:[E,R.eW,Y.e],y1:.42,d:.18,mates:[7,5]},
      {g:fourth,name:'4번 휠',note:'1분에 1바퀴 · 초침 축',a:[F[0]+.21,Y.f,-F[1]],ring:[F,R.fW,Y.f],y1:.24,d:.24,mates:[8,6]},
      {g:third,name:'3번 휠',note:'7분 30초에 1바퀴',a:[TH[0]+.25,Y.t,-TH[1]],ring:[TH,R.tW,Y.t],y1:.06,d:.3,mates:[9,7]},
      {g:center,name:'센터 휠',note:'1시간에 1바퀴 · 분침 축',a:[C[0]+.02,Y.c,-C[1]+.3],ring:[C,R.cW,Y.c],y1:-.12,d:.36,mates:[10,8]},
      {g:barrel,name:'태엽통',note:'힘의 출발점 · 8시간에 1바퀴',a:[B[0]+.05,Y.barrel,-B[1]+.42],ring:[B,R.barrel,Y.barrel],y1:-.3,d:.3,mates:[2,9]},
      {g:plate,name:'메인플레이트',note:'받침 보석이 박힌 얇은 지판',a:[PC[0]+PR*.6,0,-PC[1]+PR*.78],y1:-.5,d:.24,mates:[]},
      {g:under,name:'날짜 링 · 모션 웍스 · 용두 축',note:'날짜, 시침·분침 감속, 시간 맞추기',a:[PC[0]-.2,-.1,-PC[1]+.9],y1:-.75,d:.18,mates:[]},
      {g:face,name:'다이얼 · 바늘',note:'문자판, 인덱스, 시침·분침·초침',a:[PC[0]+1.0,-.2,-PC[1]+.2],y1:-1.9,d:.12,mates:[]},
      {g:shellG,name:'케이스 · 용두 · 브레이슬릿',note:'몸체, 러그, 스프링 바, 금속 줄 마디와 핀',a:[PC[0]+1.25,-.05,-PC[1]+.3],y1:-1.55,d:.06,mates:[]},
      {g:front,name:'글라스 · 베젤',note:'돔 글라스와 눈금 링',a:[PC[0]+1.05,-.32,-PC[1]+.2],y1:-2.3,d:0,mates:[]}];
    const FLOW=[10,9,8,7,6,5,4];                                             // 힘이 흐르는 차례
    const model=new T.Group();PARTS.forEach((p,i)=>{p.g.userData.i=i;model.add(p.g)});
    // 펼쳐 놓기(작업대 보기): 묶음마다 차지하는 크기를 재서, 케이스는 왼쪽 기둥에, 나머지는 큰 것부터 오른쪽에 줄지어 눕힌다
    const LAY={w:1,d:1};{model.updateMatrixWorld(true);const bx=new T.Box3(),gap=.22,items=PARTS.map(p=>{bx.setFromObject(p.g);const f=p.g===face||p.g===front;p.flip=f;return{p,cx:(bx.min.x+bx.max.x)/2,cz:(bx.min.z+bx.max.z)/2*(f?-1:1),w:bx.max.x-bx.min.x+gap,d:bx.max.z-bx.min.z+gap,y:f?bx.max.y:-bx.min.y}});   // 다이얼 쪽 부품은 얼굴이 위로 오게 뒤집어 놓는다
      const big=items.find(o=>o.p.g===shellG),rest=items.filter(o=>o!==big).sort((a,b)=>b.d-a.d),lim=7.9;let x=0,z=0,rowD=0;const rows=[[]];
      rest.forEach(o=>{if(x+o.w>lim&&x>0){z+=rowD;x=0;rowD=0;rows.push([])}o.x=x+o.w/2;o.z0=z;rows[rows.length-1].push(o);x+=o.w;rowD=Math.max(rowD,o.d)});
      let zz=0;rows.forEach(r=>{const d=Math.max(...r.map(o=>o.d)),wsum=r.reduce((a,o)=>a+o.w,0);r.forEach(o=>{o.z=zz+d/2;o.x+=(lim-wsum)/2});zz+=d});
      const D=Math.max(zz,big.d),W=big.w+lim;big.x=big.w/2;big.z=D/2;rest.forEach(o=>{o.x+=big.w;o.z+=(D-zz)/2});
      items.forEach(o=>{o.p.lay=[o.x-W/2-o.cx-PC[0]+PC[0],o.y,o.z-D/2-o.cz]});LAY.w=W;LAY.d=D;LAY.ox=PC[0];LAY.oz=-PC[1]}
    const TOTAL=PARTS.reduce((s,p)=>s+p.g.userData.n,0);if(totalEl)totalEl.textContent=TOTAL;
    // 강조 고리: 이름표나 톱니에 마우스를 올리면 그 톱니와 맞물린 상대 둘레에 민트색 고리가 켜진다
    const glowMat=()=>new T.MeshBasicMaterial({color:0x8ddfe6,transparent:true,opacity:0,depthTest:false,toneMapped:false});
    PARTS.forEach(p=>{if(!p.ring)return;const[c,r,y]=p.ring,t=mesh(new T.TorusGeometry(r+.022,.006,8,96),glowMat(),c[0],y,-c[1]);t.rotation.x=PI/2;t.renderOrder=5;t.raycast=()=>{};p.g.add(t);p.glow=t;p.hl=0});
    const rig=new T.Group();rig.add(model);scene.add(rig);
    const CX=PC[0],CZ=-PC[1];const FLAT=.5;model.scale.y=FLAT;model.position.set(-CX,0,-CZ);   // 두께: 층을 계단식으로 쌓아 두꺼워진 것을 실제 비율(지름의 약 1/4)로 눌러 준다                // 지판 가운데를 돌림축에 맞춘다

    // ---- 이름표와 지시선
    const NS='http://www.w3.org/2000/svg',rows=PARTS.map((p,i)=>{const li=document.createElement('li');li.innerHTML=`<i>${String(i+1).padStart(2,'0')}</i><b></b><span></span>`;li.querySelector('b').textContent=p.name;li.querySelector('span').textContent=p.note;list.append(li);
      li.addEventListener('pointerenter',()=>{hoverL=i;kick()});li.addEventListener('pointerleave',()=>{if(hoverL===i)hoverL=-1;kick()});
      const ln=document.createElementNS(NS,'polyline'),dot=document.createElementNS(NS,'circle');dot.setAttribute('r',2.6);leads.append(ln,dot);return{li,ln,dot}});
    const v=new T.Vector3(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
    let layGoal=0,lay=0,layFree=false,goal=0,prog=0,turn=-.35,turnV=0,pitch=0,pitchV=0,hoverL=-1,hover3=-1,ptr=null,speed=8,theta=0,beat=0;
    let W=0,H=0,narrow=false,labelX=0,shiftX=0,labelY=[],layS=.8;
    const TILT0=1.12,TILT1=.6;
    const anchorXY=i=>{const a=PARTS[i].a;v.set(a[0],a[1],a[2]);PARTS[i].g.localToWorld(v);v.project(camera);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]};
    function size(){const r=stage.getBoundingClientRect(),z=r.width/stage.offsetWidth||1;W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;narrow=W<640;
      renderer.setPixelRatio(Math.min(2,(window.devicePixelRatio||1)*z));renderer.setSize(W,H,false);camera.aspect=W/H;
      const need=Math.max(6.0/.86,(narrow?5.4:6.2)/(W/H)),d=need/(2*Math.tan(camera.fov*PI/360));camera.position.set(0,1.0,d);camera.lookAt(0,-.2,0);camera.updateProjectionMatrix();
      shiftX=-(need*(W/H))*(narrow?.21:.19);{const vw=need*(W/H),lw=narrow?LAY.d:LAY.w,ld=narrow?LAY.w:LAY.d;layS=Math.min(vw*.9/lw,need*.66/ld)}labelX=W*(narrow?.55:.6);leads.setAttribute('viewBox',`0 0 ${W} ${H}`);list.style.left=labelX+'px';list.style.width=Math.max(120,W-labelX-14)+'px';
      // 이름표 높이: 다 분해된 모습에서 부품이 놓이는 높이 순서대로, 겹치지 않게 최소 간격을 두고, 무대 밖으로 나가면 통째로 밀어 넣는다
      const keep=[prog,turn,lay],top=narrow?96:100,bottom=H-(narrow?84:86),gap=Math.min(narrow?44:62,(bottom-top)/(rows.length-1));list.classList.toggle('tight',gap<(narrow?40:46));
      prog=1;turn=-.35;lay=0;pose();scene.updateMatrixWorld(true);const ys=rows.map((_,i)=>anchorXY(i)[1]),order=ys.map((_,i)=>i).sort((a,b)=>ys[a]-ys[b]),out=[];let prev=-1e9;order.forEach(i=>{prev=out[i]=Math.max(ys[i],prev+gap)});
      if(out[order[order.length-1]]-out[order[0]]>bottom-top)order.forEach((i,k)=>{out[i]=top+(bottom-top)*k/(order.length-1)});
      const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,lo=out[order[order.length-1]]-bottom,hi=out[order[0]]-top,sh=clamp(mean(out)-mean(ys),Math.min(lo,hi),Math.max(lo,hi));labelY=out.map(y=>y-(lo>hi?lo:sh));
      prog=keep[0];turn=keep[1];lay=keep[2];paint()}

    // ---- 자세
    function pose(){const e0=ease(prog),L=ease(lay);let n=0;PARTS.forEach((p,i)=>{const e=ease(clamp(prog*1.4-p.d,0,1)),l=ease(clamp(lay*1.5-i*.033,0,1));p.g.position.set((p.lay[0]+LAY.ox)*l,p.y1/FLAT*e+p.lay[1]*l+Math.sin(l*PI)*(1.2+i*.12),(p.lay[2]+LAY.oz)*l);p.g.rotation.x=p.flip?PI*l:0;p.e=p.g.e=e;p.l=l;n+=p.g.userData.n*clamp(Math.max(e,l)*1.6,0,1)});
      barrel.lid.position.y=.078+.1*barrel.e;barrel.spring.position.y=.05+.05*barrel.e;bal.hair.position.y=Y.bal+.03+.1*bal.e;hands.position.y=.14+.2*face.e;bezel.position.y=.205+.26*front.e;
      const s0=narrow?1.7:2.25,s1=narrow?.9:1.0,sA=s0+(s1-s0)*e0,tA=TILT0+(TILT1-TILT0)*e0,sc=sA+(layS-sA)*L,tilt=tA+(1.36-tA)*L;rig.scale.setScalar(sc);rig.position.set(shiftX*e0*(1-L),(-.2-(.2-.36*e0)*sc*Math.cos(tilt))*(1-L)-.12*L,0);rig.rotation.set(tilt+pitch,0,0);rig.rotateY(turn+(narrow?PI/2*L:0));
      if(countEl)countEl.textContent=Math.round(n)}
    // ---- 톱니 각도: 이스케이프 휠의 각도(th)에서 거꾸로 태엽통 각도를 구하고, 태엽통부터 차례로 맞물림 각도를 계산한다
    function gears(th){const tb=th/4800;barrelSpin.rotation.y=tb;
      const tc=meshAng(B,N.barrel,tb,C,N.cP);cS.rotation.y=tc;const tt=meshAng(C,N.cW,tc,TH,N.tP);tS.rotation.y=tt;const tf=meshAng(TH,N.tW,tt,F,N.fP);fS.rotation.y=tf;eS.rotation.y=meshAng(F,N.fW,tf,E,N.eP);
      ratchet.rotation.y=tb;wind.crown.rotation.y=meshAng(B,34,tb,wind.CW,14)}
    function paint(){if(!W)return;pose();renderer.render(scene,camera);const on=hoverL>=0?hoverL:hover3;
      {const show=lay>.9&&hover3>=0&&ptr;tip.classList.toggle('on',!!show);if(show){tip.firstChild.textContent=PARTS[hover3].name;tip.lastChild.textContent=PARTS[hover3].note;tip.style.transform=`translate(${Math.min(W-200,ptr[0]+16)}px,${Math.max(8,ptr[1]-52)}px)`}}
      rows.forEach((r,i)=>{const p=PARTS[i],a=clamp((p.e-.55)/.4,0,1)*(1-clamp(lay*3,0,1)),[x,y]=anchorXY(i),ly=labelY[i];
        r.li.style.top=ly+'px';r.li.style.opacity=a;r.li.style.transform=`translate(${(1-a)*10}px,-50%)`;r.li.style.pointerEvents=a>.6?'auto':'none';
        r.li.classList.toggle('on',i===on);r.li.classList.toggle('mate',on>=0&&PARTS[on].mates.includes(i));
        const ex=x+(labelX-12-x)*a,my=y+(ly-y)*Math.min(1,a*1.4),elbow=Math.min(labelX-30,x+Math.abs(ly-y)*.9+16);
        r.ln.setAttribute('points',a>0?`${x.toFixed(1)},${y.toFixed(1)} ${Math.min(elbow,ex).toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${my.toFixed(1)}`:'');r.ln.classList.toggle('on',i===on);r.dot.setAttribute('cx',x);r.dot.setAttribute('cy',y);r.dot.style.opacity=a;r.ln.style.opacity=a*.85})}

    const tip=document.createElement('p');tip.className='gx-tip';tip.innerHTML='<b></b><span></span>';stage.append(tip);
    const ray=new T.Raycaster(),ndc=new T.Vector2();
    function pick(){if(!ptr){hover3=-1;return}ndc.set(ptr[0]/W*2-1,-(ptr[1]/H*2-1));ray.setFromCamera(ndc,camera);const hit=ray.intersectObject(model,true)[0];let o=hit&&hit.object;while(o&&o.userData.i===undefined)o=o.parent;hover3=o?o.userData.i:-1;ptr.dirty=false;stage.classList.toggle('point',hover3>=0)}
    let drag=null,visible=false,raf=0,last=0,clock=0,userSet=false,autoT=0;
    function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000||0);last=now;clock+=dt;
      prog=goal>prog?Math.min(goal,prog+dt/2.2):Math.max(goal,prog-dt/2.2);lay=layGoal>lay?Math.min(layGoal,lay+dt/2.6):Math.max(layGoal,lay-dt/2.6);
      if(!drag){turnV+=(-turnV)*Math.min(1,dt*3);pitchV+=(-pitchV)*Math.min(1,dt*3);turn+=turnV*dt+Math.cos(clock*.3)*.1*dt*(1-lay);pitch+=pitchV*dt;if(layGoal&&!layFree){turn+=(0-turn)*Math.min(1,dt*3);pitch+=(0-pitch)*Math.min(1,dt*3)}}
      if(scene.environmentRotation)scene.environmentRotation.y=clock*.22;glint.position.set(Math.cos(clock*.7)*3.2,1.6+Math.sin(clock*.5)*1.2,Math.sin(clock*.7)*3.2+1.5);
      // 이스케이프 휠은 한 박자에 반 이(12도)씩 나아간다. 느린 속도에서는 실제처럼 딱딱 끊어 가고(트레인 전체가 함께 멈췄다 간다), 빠른 속도에서는 이어서 돈다
      {const d=new Date(),bt=Math.floor((d.getSeconds()+d.getMilliseconds()/1000)*5)/5,mn=d.getMinutes()+bt/60,hr=d.getHours()%12+mn/60;hSec.rotation.y=-bt/60*TAU;hMin.rotation.y=-mn/60*TAU;hHour.rotation.y=-hr/12*TAU}
      theta+=dt*speed*PI/3;const q=theta/(PI/15),tick=speed<=2.5;
      if(tick){beat=q;const n=Math.floor(q);gears((n+ss((q-n-.04)/.26))*PI/15)}else{beat+=dt*10;gears(theta)}
      const n=Math.floor(beat),f=beat-n,sgn=n%2?1:-1;forkSpin.rotation.y=forkSpin.userData.base+sgn*.13*(1-2*ss(f/.2))*-1;
      rotorSpin.rotation.y=Math.sin(clock*.55)*1.5+clock*.12;const sw=Math.sin(beat*PI);balSpin.rotation.y=balSpin.userData.base+sw*2.1;bal.hair.scale.set(1+sw*.06,1,1+sw*.06);
      // 강조: 올린 것과 그 상대. 아무것도 올리지 않았고 다 분해되어 있으면 힘이 흐르는 차례대로 고리가 하나씩 지나간다
      if(drag&&drag.on)hover3=-1;if(ptr&&ptr.dirty&&!drag)pick();const on=hoverL>=0?hoverL:hover3,flow=on<0&&(prog>.95||lay>.95)?FLOW[Math.floor(clock*1.6)%(FLOW.length+3)]:-1;
      PARTS.forEach((p,i)=>{if(!p.glow)return;const t=i===on?1:on>=0&&PARTS[on].mates.includes(i)?.5:i===flow?.55:0;p.hl+=(t-p.hl)*Math.min(1,dt*9);p.glow.material.opacity=p.hl;p.glow.visible=p.hl>.01});
      paint();if(visible&&!reduce)raf=requestAnimationFrame(frame)}
    const kick=()=>{if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(frame)}};
    const settle=()=>{if(reduce){prog=goal;lay=layGoal;frame(performance.now())}else kick()};
    function setLay(on){layGoal=on?1:0;layFree=false;if(on)set(false);if(layBtn){layBtn.textContent=on?'다시 모으기':'펼쳐 놓기';layBtn.setAttribute('aria-pressed',on)}settle()}
    function set(open){if(open&&layGoal)setLay(false);goal=open?1:0;toggle.textContent=open?'조립하기':'분해하기';toggle.setAttribute('aria-pressed',open);settle()}
    toggle.addEventListener('click',()=>{userSet=true;set(goal<1)});
    if(layBtn){layBtn.hidden=false;layBtn.addEventListener('click',()=>{userSet=true;clearTimeout(autoT);setLay(!layGoal)})}
    // 속도: 실제 속도(×1)에서는 큰 톱니가 멈춘 듯 보여서, 기본은 8배. 손잡이는 1배~240배를 고르게(로그) 나눈다
    function setSpeed(){if(!speedIn)return;speed=Math.round(Math.pow(240,speedIn.value/100)*10)/10;if(speed>3)speed=Math.round(speed);if(speedOut)speedOut.textContent=speed<=1?'실제 속도':'×'+speed}
    if(speedIn){speedIn.addEventListener('input',()=>{setSpeed();if(reduce)frame(performance.now())});setSpeed()}
    // 화면에 절반 넘게 들어온 뒤 잠깐 맞물려 도는 모습을 보여 주고 분해된다. 벗어나면 다시 조립된다(단추로 직접 정한 뒤에는 그대로 둔다)
        new IntersectionObserver(es=>{es.forEach(e=>{visible=e.isIntersecting;if(visible){kick();if(reduce)frame(performance.now())}if(userSet)return;clearTimeout(autoT);if(e.intersectionRatio>=.5)autoT=setTimeout(()=>{if(!userSet)set(true)},reduce?0:3200);else set(false)})},{threshold:[0,.5]}).observe(stage);
    // 끌어서 돌리기: 가로로 끌 때만 잡는다(세로로 미는 것은 페이지 스크롤)
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,label,li')||e.button)return;drag={x:e.clientX,y:e.clientY,on:false,t:performance.now(),touch:e.pointerType==='touch'};if(!drag.touch)e.preventDefault()});
    stage.addEventListener('dblclick',e=>{if(e.target.closest('button,input,label,li'))return;pitch=0;pitchV=0;turn=-.35;turnV=0;kick();if(reduce)frame(performance.now())});
    stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=cv.getBoundingClientRect();ptr=[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];ptr.dirty=true;kick()});
    stage.addEventListener('pointerleave',()=>{ptr=null;hover3=-1;stage.classList.remove('point');kick()});
    addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.on){if(drag.touch?(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy)):Math.hypot(dx,dy)<4)return;drag.on=true;layFree=true;stage.classList.add('drag')}
      const t=performance.now(),dd=dx*.01,dp=dy*.01,el=Math.max(.008,(t-drag.t)/1000);turn+=(Math.cos(TILT0+pitch)<-.0?-dd:dd)*1;pitch+=dp;turnV=dd/el;pitchV=dp/el;drag.x=e.clientX;drag.y=e.clientY;drag.t=t;if(reduce)frame(t);e.preventDefault()},{passive:false});
    const up=()=>{if(drag){drag=null;stage.classList.remove('drag');turnV=clamp(turnV,-4,4);pitchV=clamp(pitchV,-4,4)}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
    if(window.ResizeObserver)new ResizeObserver(size).observe(stage);addEventListener('resize',size);
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
    stage.classList.add('ready');size();frame(performance.now());
    // 확인용: 지금 상태를 읽고, 원하는 만큼 분해한 모습으로 바로 바꾼다. gxMesh 는 맞물린 두 톱니의 이와 골이 어긋난 정도(0 이면 정확히 맞물림)
    stage.gxState=()=>({lay,prog,goal,speed,total:TOTAL,hover:hoverL>=0?hoverL:hover3,labels:rows.map(r=>+r.li.style.opacity)});
    stage.gxSnap=(p,f=0,t=-.35,l=0)=>{userSet=true;clearTimeout(autoT);setLay(l>=.5);if(!l)set(p>=.5);goal=prog=l?0:p;layGoal=lay=l;layFree=true;turn=t;turnV=0;pitch=f;pitchV=0;frame(performance.now())};
    stage.gxMesh=()=>{const chk=(pa,na,sa,pb,nb,sb)=>{const phi=Math.atan2(pb[1]-pa[1],pb[0]-pa[0]),fa=(phi-sa.rotation.y)/(TAU/na),fb=(phi+PI-sb.rotation.y)/(TAU/nb),x=fa+fb-.5;return Math.abs(x-Math.round(x))};
      return[chk(B,N.barrel,barrelSpin,C,N.cP,cS),chk(C,N.cW,cS,TH,N.tP,tS),chk(TH,N.tW,tS,F,N.fP,fS),chk(F,N.fW,fS,E,N.eP,eS)]};
  }
  function fail(){stage.classList.add('failed');if(fallback)fallback.hidden=false;if(toggle)toggle.hidden=true;if(layBtn)layBtn.hidden=true}
}
