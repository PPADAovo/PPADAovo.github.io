// 그래픽 구역: 기계식 시계 3D 분해도.
// 실제 제품이 아니라 이 사이트를 위해 직접 디자인한 시계 모델이다(도형을 코드로 쌓아 만든다. 불러오는 3D 파일은 없다).
// 부품 구성은 일반적인 자동 무브먼트 분해도를 따른다: 태엽통 → 2번(센터)·3번·4번 휠 → 이스케이프 휠·팰릿 포크 → 밸런스 휠,
// 그 위를 덮는 브리지(태엽통·기어 트레인·팰릿)와 밸런스 콕, 래칫 휠·크라운 휠, 다이얼 쪽의 모션 웍스, 맨 뒤의 로터.
// 화면 구성은 분해도 영상 방식이다: 어두운 스튜디오 배경, 층이 차례로 벌어지고 천천히 돌며, 가는 지시선이 오른쪽 이름표 줄로 이어진다.
// three.js(vendor/three.module.js)는 이 구역이 화면에 가까워질 때에만 불러온다.
const sec=document.querySelector('#graphics');
if(sec){
  const stage=sec.querySelector('.gx-stage'),cv=sec.querySelector('.gx-canvas'),leads=sec.querySelector('.gx-leads'),list=sec.querySelector('.gx-labels'),toggle=sec.querySelector('.gx-toggle'),flipBtn=sec.querySelector('.gx-flip'),fallback=sec.querySelector('.gx-fallback');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  // 이름표: 다이얼 쪽에서 뒷면 쪽으로. [이름, 한 줄 설명]
  const LABELS=[['베젤','한 방향으로 도는 눈금 링'],['글라스','돔 모양 투명 덮개'],['바늘','시침 · 분침 · 초침'],['다이얼','선버스트 문자판과 인덱스'],['케이스','용두 · 러그 · 스트랩'],['메인플레이트','모든 부품이 올라가는 지판'],['기어 트레인','태엽통에서 이스케이프 휠까지'],['브리지 · 밸런스','톱니를 붙드는 다리와 조속기'],['로터','손목 움직임으로 태엽을 감는 추'],['케이스백','속이 보이는 뒷면 덮개']];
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
      panel(9,2.5,0,2,10,0xffffff,2.2);panel(12,4,0,-8,0,0x8ddfe6,.45);panel(3,3,6,8,6,0xffffff,5);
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
    // 톱니바퀴: 이(n개)와 살(spokes)이 있는 평면 도형. esc 는 한쪽으로 누운 이스케이프 휠의 이
    function gearShape(r,n,o={}){const d=o.tooth??Math.min(.03,r*.15),p=TAU/n,s=new T.Shape(),prof=o.esc?[[r-d,0],[r-d,.3],[r,.82],[r-d*.25,.98]]:[[r-d,0],[r-d,.2],[r,.36],[r,.64],[r-d,.8]];
      for(let i=0;i<n;i++)prof.forEach(([rr,f],j)=>{const a=(i+f)*p,x=Math.cos(a)*rr,y=Math.sin(a)*rr;i||j?s.lineTo(x,y):s.moveTo(x,y)});s.closePath();
      if(o.spokes){const k=o.spokes,ri=o.hub??r*.24,ro=r-d-(o.rim??r*.13),w=o.spokeW??r*.11;for(let j=0;j<k;j++){const a0=j*TAU/k,a1=(j+1)*TAU/k,gi=Math.asin(Math.min(.95,w/2/ri)),go=Math.asin(Math.min(.95,w/2/ro)),h=new T.Path();h.absarc(0,0,ro,a0+go,a1-go,false);h.absarc(0,0,ri,a1-gi,a0+gi,true);h.closePath();s.holes.push(h)}}
      return s}
    const gear=(r,n,h,m,o)=>slab(gearShape(r,n,o),h,m);
    const screw=(x,z,y,r=.034,m=blued)=>{const g=group(disc(r,.016,m,20),box(r*1.7,.006,r*.3,dark,0,.016,0));g.position.set(x,y,z);g.rotation.y=rnd()*PI;return g};
    const jewel=(x,z,y,r=.03)=>{const g=group(disc(r*1.55,.008,brass,24),disc(r,.014,ruby,20),disc(r*.3,.016,dark,10));g.position.set(x,y,z);return g};
    // 뒷면 쪽 부품은 뒤집힌 틀 안에 만든다: 틀 안에서는 +y 가 시계의 뒷면 방향이라 만들기 쉽고, 바깥에서는 아래쪽을 향한다
    const flipped=()=>{const o=new T.Group(),i=new T.Group();i.rotation.x=PI;o.add(i);o.inner=i;return o};

    // ================= 부품 =================
    // 9 베젤: 깎은 모서리의 링 + 잘게 팬 손잡이 테두리 + 눈금 인서트
    const bezel=group(lathe([[.935,0],[1.13,0],[1.135,.05],[1.09,.105],[1.075,.11],[.955,.11],[.935,.09],[.935,0]],steel,160));
    {const s=gearShape(1.152,96,{tooth:.02}),h=new T.Path();h.absarc(0,0,1.1,0,TAU,true);s.holes.push(h);const g=new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:false,curveSegments:6});g.rotateX(-PI/2);bezel.add(mesh(g,steel,0,.012,0))}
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
      g.fillStyle='#eef7ff';g.textAlign='center';g.font='700 62px system-ui,sans-serif';if('letterSpacing' in g)g.letterSpacing='14px';g.fillText('PPADA',0,-205);
      g.fillStyle='rgba(141,223,230,.92)';g.font='600 28px system-ui,sans-serif';if('letterSpacing' in g)g.letterSpacing='8px';g.fillText('AUTOMATIC',0,215);g.fillStyle='rgba(255,255,255,.5)';g.font='500 22px system-ui,sans-serif';g.fillText('25 JEWELS',0,252)});
    dialTex.center.set(.5,.5);dialTex.rotation=PI/2;
    const dial=group(mesh(new T.CylinderGeometry(.93,.93,.02,128),[dark,phys({map:dialTex,metalness:.55,roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),dark],0,.01,0));
    for(let i=0;i<12;i++){const a=i/12*TAU,big=i%3===0,r=.735,w=big?.085:.05,l=big?.2:.15,g=group(slab(poly([[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]]),.03,steel,.006),box(w*.5,.005,l*.72,lume,0,.0315,0));g.position.set(Math.sin(a)*r,.02,-Math.cos(a)*r);g.rotation.y=-a;dial.add(g)}
    // 5 케이스: 옆면이 불룩한 몸체, 휘어 내려가는 러그, 톱니 용두와 용두 가드, 스프링 바, 스트랩
    const body=group(lathe([[.94,-.24],[1.05,-.24],[1.1,-.21],[1.135,-.08],[1.14,.04],[1.115,.15],[1.07,.2],[.94,.2],[.94,-.24]],steelSatin,160),lathe([[1.07,.2],[1.115,.15],[1.119,.151],[1.073,.204]],steel,160));
    {const lugShape=poly([[.9,.19],[1.1,.19],[1.3,.08],[1.47,-.12],[1.5,-.22],[1.44,-.25],[1.3,-.2],[1.12,-.2],[.9,-.22]]),mk=x=>{const g=new T.ExtrudeGeometry(lugShape,{depth:.13,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3});g.translate(0,0,-.065);g.rotateY(PI/2);return mesh(g,lugMat,x,0,0)};
      [0,PI].forEach(r=>{const bar=mesh(new T.CylinderGeometry(.02,.02,1.2,12),steel,0,-.12,-1.36);bar.rotation.z=PI/2;const side=group(mk(.67),mk(-.67),bar);side.rotation.y=r;body.add(side)})}
    {const cg=new T.ExtrudeGeometry(gearShape(.125,30,{tooth:.012}),{depth:.15,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1});cg.rotateY(PI/2);const tube=mesh(new T.CylinderGeometry(.075,.075,.08,24),steel,1.16,0,0);tube.rotation.z=PI/2;const crown=group(mesh(cg,steel,1.19,0,0),tube);crown.position.y=-.01;body.add(crown);
      [1,-1].forEach(s=>{const gd=slab(poly([[1.08,.08],[1.2,.11],[1.235,.2],[1.2,.3],[1.08,.34]]),.17,steelSatin,.012);gd.position.y=-.088;gd.scale.z=s;body.add(gd)})}
    {const band=new T.Shape();band.absarc(.5,.02,.025,0,PI/2,false);band.absarc(-.5,.02,.025,PI/2,PI,false);band.absarc(-.5,-.02,.025,PI,PI*1.5,false);band.absarc(.5,-.02,.025,-PI/2,0,false);band.closePath();
      [0,PI].forEach(r=>{const path=new T.CatmullRomCurve3([[0,-.1,1.34],[0,-.14,1.56],[0,-.3,1.86],[0,-.62,2.12],[0,-1.05,2.28],[0,-1.45,2.3]].map(p=>new T.Vector3(...p))),st=mesh(new T.ExtrudeGeometry(band,{steps:48,extrudePath:path,bevelEnabled:false}),strapMat);st.rotation.y=r;body.add(st)})}
    // 4 메인플레이트: 페를라주 지판. 다이얼 쪽에는 모션 웍스(시·분 바퀴)와 용두 축, 지판을 붙드는 보석 베어링
    const plate=group(mesh(new T.CylinderGeometry(.9,.9,.07,128),[steelSatin,plateMat,plateMat],0,0,0));
    {const top=.035;[[gear(.2,44,.012,brass,{spokes:4}),0,.014,0],[gear(.11,24,.012,brass,{hub:.02,spokes:3}),.26,.004,.14],[gear(.075,14,.012,steel),.2,.016,.2]].forEach(([g,x,y,z])=>{g.position.set(x,top+y,z);plate.add(g)});
      plate.add(disc(.05,.04,steel,20,0,top,0),disc(.026,.13,steel,16,0,top,0));
      const stem=mesh(new T.CylinderGeometry(.02,.02,.62,12),steel,.72,top+.022,0);stem.rotation.z=PI/2;const wp=gear(.06,12,.07,steel);wp.rotation.z=-PI/2;wp.position.set(.6,top+.022,0);plate.add(stem,wp);
      [slab(sector(.5,.8,-.5,.12),.02,steelBrush,.004),slab(sector(.42,.62,.3,.95),.018,steelBrush,.004)].forEach(o=>{o.position.y+=top;plate.add(o)});
      [[.62,-.2],[.5,.36],[.72,.3]].forEach(([x,z])=>plate.add(screw(x,z,top+.018,.028)));[[-.5,.4],[-.6,-.3],[-.1,-.7],[.3,-.62],[-.2,.66]].forEach(([x,z])=>plate.add(jewel(x,z,top,.026)))}
    // 3 기어 트레인 (뒷면 방향으로 쌓는다)
    const train=flipped(),tr=train.inner,wheels=[];tr.scale.z=-1;      // 좌우를 뒤집어, 뒷면을 볼 때 톱니 열(3번·4번·이스케이프)이 보는 사람 쪽에 오게 한다(브리지도 같다)
    const wheel=(x,z,y,r,n,m,o,ratio)=>{const pin=gear(Math.max(.035,r*.22),8,.05,steel),arbor=disc(.014,.11,steel,10);pin.position.y=-.03;arbor.position.y=-.04+.055;const g=group(gear(r,n,.014,m,o),pin,arbor);g.position.set(x,y,z);g.userData.k=ratio;tr.add(g);wheels.push(g);return g};
    {const b=group(gear(.37,72,.02,brass),disc(.325,.062,brassSatin,64,0,.004,0),disc(.3,.004,brass,64,0,.066,0),disc(.05,.09,steel,16));b.position.set(-.44,0,.34);b.userData.k=.05;tr.add(b);wheels.push(b)}
    wheel(0,0,.028,.27,64,brass,{spokes:4},-.2);wheel(-.36,-.4,.048,.23,60,brass,{spokes:5},.55);wheel(.1,-.56,.03,.19,56,brass,{spokes:5},-1.5);
    const escape=wheel(.42,-.34,.05,.12,15,steelWheel,{esc:true,spokes:4,rim:.02,hub:.03,spokeW:.014,tooth:.03},0);
    const fork=group(slab(poly([[-.02,-.16],[.02,-.16],[.018,-.02],[.09,.03],[.09,.06],[0,.035],[-.09,.06],[-.09,.03],[-.018,-.02]]),.012,steel,.002),box(.02,.02,.03,ruby,.085,.012,-.05),box(.02,.02,.03,ruby,-.085,.012,-.05),disc(.014,.05,steel,10));fork.position.set(.5,.05,-.14);fork.rotation.y=-1.25;tr.add(fork);
    // 2 브리지와 밸런스
    const bridges=flipped(),br=bridges.inner;br.scale.z=-1;
    [[sector(.13,.9,1.66,3.58),[[-.72,.36],[-.3,.72],[-.82,-.1]],[[-.44,.34],[-.02,.02]]],[sector(.15,.9,3.7,5.24),[[-.64,-.5],[-.1,-.82],[.34,-.74]],[[-.36,-.4],[.1,-.56],[0,-.02]]],[sector(.3,.9,5.31,5.9),[[.74,-.36]],[[.42,-.34]]]].forEach(([sh,sc,jw])=>{br.add(slab(sh,.036,rhodium,.007));sc.forEach(([x,z])=>br.add(screw(x,z,.036)));jw.forEach(([x,z])=>br.add(jewel(x,z,.036)))});
    const ratchet=group(gear(.25,48,.014,steelWheel,{tooth:.022}),disc(.07,.02,steel,24),screw(0,0,.02,.04));ratchet.position.set(-.44,.04,.34);
    const crownWheel=group(gear(.12,24,.014,steelWheel,{tooth:.02}),screw(0,0,.014,.036));crownWheel.position.set(-.23,.04,.64);
    const click=slab(poly([[0,0],[.1,.02],[.12,.06],[.02,.09],[-.02,.05]]),.012,steel,.002);click.position.set(-.74,.04,.14);br.add(ratchet,crownWheel,click);
    const balShape=new T.Shape();balShape.absarc(0,0,.27,0,TAU,false);for(let j=0;j<3;j++){const a0=j*TAU/3+.14,a1=(j+1)*TAU/3-.14,h=new T.Path();h.absarc(0,0,.225,a0,a1,false);h.absarc(0,0,.045,a1-.5,a0+.5,true);h.closePath();balShape.holes.push(h)}
    const balance=group(slab(balShape,.022,brass,.004),disc(.016,.12,steel,10,0,-.05,0));
    for(let j=0;j<6;j++){const a=j/6*TAU+.3;balance.add(disc(.014,.03,brass,10,Math.cos(a)*.27,-.004,Math.sin(a)*.27))}
    const spring=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:150},(_,i)=>{const t=i/149,a=t*TAU*8.5,r=.03+t*.15;return new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r)})),600,.0035,5),hair,0,.034,0);
    const bal=group(balance,spring);bal.position.set(.5,.012,.2);br.add(bal);
    {const cock=slab(poly([[.62,.5],[.86,.26],[.9,-.02],[.74,.02],[.62,.14],[.56,.14],[.5,.2],[.44,.2],[.44,.26],[.5,.3]]),.034,rhodium,.007);cock.position.y+=.062;const reg=slab(poly([[0,-.012],[.2,-.006],[.2,.006],[0,.012]]),.008,steel);reg.position.set(.5,.1,.2);reg.rotation.y=.9;br.add(cock,screw(.8,-.12,.098,.04),jewel(.5,-.2,.098,.034),reg)}
    // 1 로터: 무거운 반원 테두리 + 얇은 판 + 가운데 베어링
    const rotor=flipped(),ro=rotor.inner,rotorSpin=group();ro.add(rotorSpin);
    {const tex=planar(canvasTex(1024,(g,n)=>{sunray('#8d9199','#e9ecef')(g,n);arcText(g,'PPADA · AUTOMATIC · TWENTY-FIVE JEWELS',n*.5*.8,PI,30,'rgba(20,24,30,.8)',5)}),.9),m=std({map:tex,metalness:1,roughness:.3});
      const web=new T.Shape();web.absarc(0,0,.7,PI,TAU,false);web.absarc(0,0,.13,0,PI,false);web.closePath();[[PI+.32,PI+1.25],[TAU-1.25,TAU-.32]].forEach(([a0,a1])=>{const h=new T.Path();h.absarc(0,0,.58,a0,a1,false);h.absarc(0,0,.24,a1,a0,true);h.closePath();web.holes.push(h)});
      rotorSpin.add(slab(web,.02,m,.004),slab(sector(.66,.885,PI,TAU),.075,m,.012),disc(.13,.03,steel,40),disc(.07,.04,steelSatin,24),screw(0,0,.04,.03,steel));for(let j=0;j<5;j++){const a=j/5*TAU;rotorSpin.add(screw(Math.cos(a)*.1,Math.sin(a)*.1,.03,.014,dark))}}
    // 0 케이스백: 홈이 파인 나사식 링 + 글자가 새겨진 면 + 유리창
    const back=flipped(),bk=back.inner;
    {const tex=canvasTex(1024,(g,n)=>{g.fillStyle='#b4b9c0';g.fillRect(0,0,n,n);g.translate(n/2,n/2);for(let i=0;i<900;i++){g.rotate(rnd()*TAU);g.globalAlpha=.05+rnd()*.1;g.strokeStyle=rnd()>.5?'#fff':'#3a3e44';g.beginPath();g.arc(0,0,n*.3+rnd()*n*.2,0,.5+rnd());g.stroke()}g.globalAlpha=1;g.setTransform(1,0,0,1,n/2,n/2);arcText(g,'PPADA STUDIO · AUTOMATIC · SAPPHIRE CRYSTAL · 10 ATM · STAINLESS STEEL ·',n*.5*.81,0,34,'rgba(25,28,34,.85)',6)});
      const eng=new T.Mesh(new T.RingGeometry(.63,.985,128,1),std({map:tex,metalness:1,roughness:.32}));eng.rotation.x=-PI/2;eng.position.y=.0705;
      bk.add(lathe([[.6,0],[1.03,0],[1.03,.035],[.99,.07],[.62,.07],[.6,.05],[.6,0]],steelSatin,128),eng,disc(.6,.03,smoke,96,0,.03,0));
      for(let i=0;i<6;i++){const a=i/6*TAU+.2,n=box(.11,.03,.05,dark,Math.cos(a)*1.0,.045,Math.sin(a)*1.0);n.rotation.y=-a+PI/2;bk.add(n)}}

    // 조립 높이(Y0), 분해 높이(Y1), 떠나는 순서(늦게 떠날수록 큰 값)
    const PARTS=[back,rotor,bridges,train,plate,body,dial,hands,crystal,bezel],Y0=[-.24,-.17,-.1,-.035,0,0,.105,.14,.215,.205],Y1=[-2.72,-2.18,-1.66,-1.13,-.62,.12,.78,1.06,1.36,1.66],DELAY=[0,.08,.16,.24,.32,0,.24,.16,.08,0];
    const watch=new T.Group();PARTS.forEach((p,i)=>{p.position.y=Y0[i];watch.add(p)});
    const rig=new T.Group();rig.add(watch);scene.add(rig);const TILT=.56;
    // 이름표가 가리키는 자리: [부품(뒤집힌 틀은 안쪽), 그 위의 점]. LABELS 와 같은 순서
    const ANCHORS=[[bezel,[1.13,.06,.1]],[crystal,[.9,.02,.2]],[hands,[.16,.05,.34]],[dial,[.9,.02,-.25]],[body,[1.13,.02,.4]],[plate,[.9,.03,.25]],[tr,[.42,.07,-.34]],[br,[.76,.1,.02]],[ro,[.86,0,-.2]],[bk,[1.0,.04,-.2]]];
    const partOf=ANCHORS.map(([o])=>PARTS.find(p=>p===o||p.inner===o));

    // ---- 이름표와 지시선
    const NS='http://www.w3.org/2000/svg',rows=LABELS.map(([name,note],i)=>{const li=document.createElement('li');li.innerHTML=`<i>${String(i+1).padStart(2,'0')}</i><b></b><span></span>`;li.querySelector('b').textContent=name;li.querySelector('span').textContent=note;list.append(li);
      const ln=document.createElementNS(NS,'polyline'),dot=document.createElementNS(NS,'circle');dot.setAttribute('r',2.6);leads.append(ln,dot);return{li,ln,dot}});
    const v=new T.Vector3(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
    let goal=0,prog=0,turn=-.5,turnV=0,flipGoal=0,flip=0;
    // ---- 크기 맞추기
    let W=0,H=0,narrow=false,labelX=0,shiftX=0,labelY=[[],[]];
    const screenY=i=>{const[o,pt]=ANCHORS[i];v.set(pt[0],pt[1],pt[2]);o.localToWorld(v);v.project(camera);return(-v.y*.5+.5)*H};
    function size(){const r=stage.getBoundingClientRect(),z=r.width/stage.offsetWidth||1;W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;narrow=W<640;
      renderer.setPixelRatio(Math.min(2,(window.devicePixelRatio||1)*z));renderer.setSize(W,H,false);camera.aspect=W/H;
      // 분해했을 때의 전체 높이가 화면 높이의 약 5/6 에 들어오게 카메라 거리를 정한다. 좁은 화면에서는 가로 폭도 함께 본다
      const need=Math.max(6.0/.86,(narrow?5.4:6.2)/(W/H)),d=need/(2*Math.tan(camera.fov*PI/360));camera.position.set(0,1.0,d);camera.lookAt(0,-.2,0);camera.updateProjectionMatrix();
      shiftX=-(need*(W/H))*(narrow?.21:.19);labelX=W*(narrow?.55:.6);leads.setAttribute('viewBox',`0 0 ${W} ${H}`);list.style.left=labelX+'px';list.style.width=Math.max(120,W-labelX-14)+'px';
      // 이름표 높이: 다 분해된 모습에서 각 부품이 놓이는 높이 순서대로, 겹치지 않게 최소 간격만 두고, 부품들의 가운데 높이에 맞춘 뒤 무대 밖으로 나가면 통째로 밀어 넣는다.
      // 앞면이 위일 때와 뒤집었을 때 두 벌을 미리 정해 두고, 뒤집는 동안 그 사이를 오간다(돌아가는 동안 흔들리지 않게)
      const keep=[prog,turn,flip],top=narrow?92:96,bottom=H-(narrow?78:80),gap=Math.min(narrow?46:66,(bottom-top)/(rows.length-1));
      labelY=[0,1].map(f=>{prog=1;turn=-.5;flip=f;pose();scene.updateMatrixWorld(true);const ys=rows.map((_,i)=>screenY(i)),order=ys.map((_,i)=>i).sort((a,b)=>ys[a]-ys[b]),out=[];let prev=-1e9;order.forEach(i=>{prev=out[i]=Math.max(ys[i],prev+gap)});
        const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,lastY=out[order[order.length-1]],firstY=out[order[0]],sh=clamp(mean(out)-mean(ys),lastY-bottom,firstY-top);return out.map(y=>y-sh)});
      prog=keep[0];turn=keep[1];flip=keep[2];paint()}

    // ---- 자세와 그리기
    function pose(){const e0=ease(prog),f=ease(flip);PARTS.forEach((p,i)=>{const e=ease(clamp(prog*1.32-DELAY[i],0,1));p.position.y=Y0[i]+(Y1[i]-Y0[i])*e;p.userData.e=e});
      rig.scale.setScalar((1.34-.34*e0)*(narrow?.92:1));rig.position.set(shiftX*(.1+.9*e0),-.12*e0,0);watch.rotation.set(TILT+PI*f,0,0);watch.rotateY(turn)}
    function paint(){if(!W)return;pose();renderer.render(scene,camera);const f=ease(flip),fade=Math.cos(PI*flip)**2;
      rows.forEach((r,i)=>{const a=clamp((partOf[i].userData.e-.55)/.4,0,1)*fade,pt=ANCHORS[i][1];v.set(pt[0],pt[1],pt[2]);ANCHORS[i][0].localToWorld(v);v.project(camera);const x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*H,ly=labelY[0][i]+(labelY[1][i]-labelY[0][i])*f;
        r.li.style.top=ly+'px';r.li.style.opacity=a;r.li.style.transform=`translate(${(1-a)*10}px,-50%)`;
        const ex=x+(labelX-12-x)*a,my=y+(ly-y)*Math.min(1,a*1.4),elbow=Math.min(labelX-30,x+Math.abs(ly-y)*.9+16);
        r.ln.setAttribute('points',a>0?`${x.toFixed(1)},${y.toFixed(1)} ${Math.min(elbow,ex).toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${my.toFixed(1)}`:'');r.dot.setAttribute('cx',x);r.dot.setAttribute('cy',y);r.dot.style.opacity=a;r.ln.style.opacity=a*.85})}

    let drag=null,visible=false,raf=0,last=0,clock=0,userSet=false;
    function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000||0);last=now;clock+=dt;
      prog=clamp(prog+(goal>prog?dt:-dt)/1.9,0,1);flip=clamp(flip+(flipGoal>flip?dt:-dt)/1.3,0,1);
      if(!drag){turnV+=(-turnV)*Math.min(1,dt*3);turn+=turnV*dt+Math.cos(clock*.35)*.12*dt}
      // 반사광이 흐른다: 비치는 환경을 천천히 돌리고, 작은 빛이 시계 둘레를 돈다
      if(scene.environmentRotation)scene.environmentRotation.y=clock*.22;glint.position.set(Math.cos(clock*.7)*3.2,1.6+Math.sin(clock*.5)*1.2,Math.sin(clock*.7)*3.2+1.5);
      // 바늘은 실제 시각을 가리킨다(초침은 기계식처럼 잘게 끊어 움직인다). 톱니는 태엽통 쪽이 느리고 이스케이프 쪽이 빠르게, 밸런스 휠은 좌우로 진동한다
      const d=new Date(),beat=Math.floor((d.getSeconds()+d.getMilliseconds()/1000)*6)/6,min=d.getMinutes()+beat/60,hr=d.getHours()%12+min/60;hSec.rotation.y=-beat/60*TAU;hMin.rotation.y=-min/60*TAU;hHour.rotation.y=-hr/12*TAU;
      const tick=Math.floor(clock*6),swing=Math.sin(clock*6*PI);wheels.forEach(w=>{if(w.userData.k)w.rotation.y=clock*w.userData.k});escape.rotation.y=-tick*TAU/30;fork.rotation.y=-1.25+(tick%2?.12:-.12);
      balance.rotation.y=swing*1.5;spring.scale.setScalar(1+swing*.05);ratchet.rotation.y=clock*.03;rotorSpin.rotation.y=Math.sin(clock*.6)*1.3+clock*.18;
      paint();if(visible&&!reduce)raf=requestAnimationFrame(frame)}
    const kick=()=>{if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(frame)}};
    const settle=()=>{if(reduce){prog=goal;flip=flipGoal;frame(performance.now())}else kick()};
    function set(open){goal=open?1:0;toggle.textContent=open?'조립하기':'분해하기';toggle.setAttribute('aria-pressed',open);settle()}
    function setFlip(on){flipGoal=on?1:0;if(flipBtn){flipBtn.textContent=on?'앞면 보기':'뒷면 보기';flipBtn.setAttribute('aria-pressed',on)}settle()}

    toggle.addEventListener('click',()=>{userSet=true;set(goal<1)});
    if(flipBtn){flipBtn.hidden=false;flipBtn.addEventListener('click',()=>setFlip(flipGoal<1))}
    // 화면에 절반 넘게 들어오면 저절로 분해되고, 벗어나면 다시 조립된다(단추로 직접 정한 뒤에는 그대로 둔다)
    new IntersectionObserver(es=>{es.forEach(e=>{visible=e.isIntersecting;if(visible){kick();if(reduce)frame(performance.now())}if(!userSet)set(e.intersectionRatio>=.5)})},{threshold:[0,.5]}).observe(stage);
    // 끌어서 돌리기: 가로로 끌 때만 잡는다(세로로 미는 것은 페이지 스크롤)
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button)return;drag={x:e.clientX,y:e.clientY,on:false,t:performance.now()}});
    addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.on){if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;drag.on=true;stage.classList.add('drag')}
      const t=performance.now(),dd=dx*.01;turn+=dd;turnV=dd/Math.max(.008,(t-drag.t)/1000);drag.x=e.clientX;drag.y=e.clientY;drag.t=t;if(reduce)frame(t);e.preventDefault()},{passive:false});
    const up=()=>{if(drag){drag=null;stage.classList.remove('drag');turnV=clamp(turnV,-4,4)}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
    if(window.ResizeObserver)new ResizeObserver(size).observe(stage);addEventListener('resize',size);
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
    stage.classList.add('ready');size();frame(performance.now());
    // 확인용: 지금 상태를 읽고, 원하는 만큼 분해하거나 뒤집은 모습으로 바로 바꾼다
    stage.gxState=()=>({prog,goal,flip,labels:rows.map(r=>+r.li.style.opacity)});
    stage.gxSnap=(p,f=0,t=-.5)=>{userSet=true;set(p>=.5);setFlip(f>=.5);goal=prog=p;flipGoal=flip=f;turn=t;turnV=0;frame(performance.now())};
  }
  function fail(){stage.classList.add('failed');if(fallback)fallback.hidden=false;if(toggle)toggle.hidden=true;if(flipBtn)flipBtn.hidden=true}
}
