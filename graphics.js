// 그래픽 구역: 기계식 시계 3D 분해도.
// 실제 제품이 아니라 이 사이트를 위해 직접 디자인한 시계 모델이다(도형을 코드로 쌓아 만든다. 불러오는 3D 파일은 없다).
// 구성은 분해도 영상 방식을 따른다: 어두운 스튜디오 배경, 층이 차례로 벌어지고 천천히 돌며, 가는 지시선이 오른쪽 이름표 줄로 이어진다.
// three.js(vendor/three.module.js)는 이 구역이 화면에 가까워질 때에만 불러온다.
const sec=document.querySelector('#graphics');
if(sec){
  const stage=sec.querySelector('.gx-stage'),cv=sec.querySelector('.gx-canvas'),leads=sec.querySelector('.gx-leads'),list=sec.querySelector('.gx-labels'),toggle=sec.querySelector('.gx-toggle'),fallback=sec.querySelector('.gx-fallback');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  // 이름표: 위층부터. [이름, 한 줄 설명]
  const LABELS=[['베젤','잠수 시간을 재는 회전 링'],['글라스','다이얼을 덮는 투명 덮개'],['다이얼 · 바늘','시 · 분 · 초를 가리키는 얼굴'],['케이스','용두와 러그가 달린 몸체'],['무브먼트','톱니바퀴와 밸런스 휠'],['로터','손목 움직임으로 태엽을 감는 추'],['케이스백','속이 보이는 뒷면 덮개']];
  let started=false;
  const near=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&!started){started=true;near.disconnect();start()}},{rootMargin:'700px 0px'});
  near.observe(stage);

  async function start(){
    let T;
    try{T=await import('./vendor/three.module.js')}catch(e){fail();return}
    let renderer;
    try{renderer=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){fail();return}
    renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,1,.1,100);

    // 비치는 주변 환경: 어두운 방에 밝은 조명판 몇 장. 금속이 이 판들을 비춰 광택이 난다
    {const room=new T.Scene(),panel=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
      room.background=new T.Color(0x05070b);
      panel(9,5,0,9,2,0xffffff,5.5);panel(5,7,-9,3,3,0xdfefff,3.2);panel(4,7,9,2,-1,0xfff1dd,2.4);panel(8,3,0,1,10,0xffffff,1.6);panel(10,3,0,-7,0,0x8ddfe6,.5);
      const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(room,.03).texture;pm.dispose()}
    const key=new T.DirectionalLight(0xffffff,1.1);key.position.set(3,6,5);scene.add(key);

    // ---- 재질
    const std=o=>new T.MeshStandardMaterial(o);
    const steel=std({color:0xcfd4dc,metalness:1,roughness:.24}),steelSatin=std({color:0xb9bfc8,metalness:1,roughness:.42}),dark=std({color:0x14171d,metalness:.2,roughness:.75}),strap=std({color:0x1b212b,metalness:.05,roughness:.6}),lug=std({color:0x8e96a1,metalness:1,roughness:.5});
    const brass=std({color:0xd8b468,metalness:1,roughness:.3}),brassDark=std({color:0x9a7a3e,metalness:1,roughness:.45}),ruby=std({color:0xd8345f,metalness:.1,roughness:.15,emissive:0x40101c});
    const navy=std({color:0x0e1a2c,metalness:.35,roughness:.3}),mint=std({color:0x8ddfe6,metalness:.2,roughness:.35,emissive:0x1d4a50}),lume=std({color:0xeafcff,metalness:0,roughness:.4,emissive:0x5fbfc8,emissiveIntensity:.5});
    const glass=new T.MeshStandardMaterial({color:0xffffff,metalness:0,roughness:.02,transparent:true,opacity:.14,envMapIntensity:2.2,depthWrite:false});
    const smoke=new T.MeshStandardMaterial({color:0x9fb4c8,metalness:0,roughness:.05,transparent:true,opacity:.2,envMapIntensity:1.8,depthWrite:false});

    // ---- 도형 도우미
    const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
    const disc=(r,h,m,seg=96)=>mesh(new T.CylinderGeometry(r,r,h,seg),m);
    // 고리: 단면(안쪽·바깥쪽 반지름, 높이, 위 모서리를 깎는 정도)을 한 바퀴 돌려 만든다
    const ring=(ro,ri,h,m,ch=0,phi=Math.PI*2)=>{const p=[[ri,0],[ro,0],[ro,h-ch],[ro-ch,h],[ri+ch*.6,h],[ri,h-ch*.6],[ri,0]].map(a=>new T.Vector2(a[0],a[1]));const o=new T.Mesh(new T.LatheGeometry(p,phi===Math.PI*2?128:64,0,phi),m);return o};
    const box=(w,h,d,m,x=0,y=0,z=0)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
    const group=(...c)=>{const g=new T.Group();c.forEach(o=>g.add(o));return g};

    // ---- 부품 (아래에서 위로). 바닥 y 는 조립된 상태의 높이
    // 0 케이스백
    const back=group(ring(1,.6,.07,steelSatin,.02),mesh(new T.CylinderGeometry(.6,.6,.03,96),smoke,0,.03,0));
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;back.add(box(.1,.02,.06,dark,Math.cos(a)*.84,-.005,Math.sin(a)*.84))}
    // 1 로터 (반원 추)
    const rotor=group(mesh(new T.CylinderGeometry(.84,.84,.03,64,1,false,0,Math.PI),brass,0,.015,0),ring(.86,.66,.07,brass,.012,Math.PI),disc(.1,.06,steel));
    rotor.children[1].rotation.y=-Math.PI/2;rotor.children[2].position.y=.03;
    // 2 무브먼트
    const move=group(disc(.9,.08,brassDark));move.children[0].position.y=.04;
    [[0,2.2,.86,.3],[2.5,1.5,.82,.34],[4.3,1.6,.84,.28]].forEach(([a,len,r,ri])=>{const b=new T.Mesh(new T.LatheGeometry([[ri,0],[r,0],[r,.035],[ri,.035],[ri,0]].map(p=>new T.Vector2(p[0],p[1])),40,a,len),steelSatin);b.position.y=.08;move.add(b)});
    const gears=[];[[.34,.1,.22],[-.3,.3,.17],[-.1,-.38,.2],[.42,-.34,.13]].forEach(([x,z,r],i)=>{const g=group(mesh(new T.CylinderGeometry(r,r,.022,Math.round(r*90),1),brass),mesh(new T.TorusGeometry(r*.72,.012,8,40),brass),disc(.03,.05,steel,16));g.children[0].material=brass;g.children[1].rotation.x=Math.PI/2;g.position.set(x,.135,z);g.userData.s=(i%2?-1:1)*.6/r*.2;move.add(g);gears.push(g)});
    const balance=group(mesh(new T.TorusGeometry(.2,.018,10,60),brass),box(.4,.014,.03,brass),box(.03,.014,.4,brass),disc(.03,.05,ruby,16));balance.children[0].rotation.x=Math.PI/2;balance.position.set(.12,.15,-.52);move.add(balance);
    [[.62,.2],[-.6,-.1],[.2,.62],[-.42,.56],[.66,-.3],[-.2,-.7]].forEach(([x,z])=>move.add(mesh(new T.SphereGeometry(.028,16,12),ruby,x,.12,z)));
    [[.72,.42],[-.74,.3],[.1,-.82],[-.56,-.56]].forEach(([x,z])=>move.add(mesh(new T.CylinderGeometry(.035,.035,.03,6),dark,x,.125,z)));
    // 3 케이스 (러그·용두·스트랩 포함)
    const body=group(ring(1.09,.94,.42,steel,.04));
    [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>{const l=box(.16,.15,.44,lug,sx*.66,.19,sz*1.1);l.rotation.x=sz*.3;body.add(l)});
    const crown=group(mesh(new T.CylinderGeometry(.115,.115,.17,18),steelSatin),mesh(new T.CylinderGeometry(.07,.07,.1,18),steel,0,-.12,0));crown.rotation.z=Math.PI/2;crown.position.set(1.2,.21,0);crown.children[0].material.flatShading=false;body.add(crown);
    // 스트랩: 짧은 마디 여러 개를 조금씩 더 꺾어 이어 붙여 손목 쪽으로 부드럽게 휘어 내려가게 한다
    [1,-1].forEach(s=>{const st=group();let z=1.06,y=.22,a=.16;for(let i=0;i<9;i++){const len=.2,w=1.14-i*.012,seg=box(w,.075,len+.05,strap,0,y-Math.sin(a)*len/2,s*(z+Math.cos(a)*len/2));seg.rotation.x=s*a;st.add(seg);z+=Math.cos(a)*len;y-=Math.sin(a)*len;a+=.115}body.add(st)});
    // 4 다이얼·바늘
    const dialTex=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),R=512;const gr=g.createRadialGradient(R,R*.8,40,R,R,R);gr.addColorStop(0,'#1c3558');gr.addColorStop(1,'#08111f');g.fillStyle=gr;g.fillRect(0,0,1024,1024);
      g.translate(R,R);g.strokeStyle='rgba(255,255,255,.55)';for(let i=0;i<60;i++){g.save();g.rotate(i/60*Math.PI*2);g.lineWidth=i%5?2:5;g.beginPath();g.moveTo(0,-R+16);g.lineTo(0,-R+(i%5?34:46));g.stroke();g.restore()}
      g.fillStyle='#eaf6ff';g.textAlign='center';g.font='700 62px system-ui,sans-serif';if('letterSpacing' in g)g.letterSpacing='14px';g.fillText('PPADA',0,-205);
      g.fillStyle='rgba(141,223,230,.9)';g.font='600 28px system-ui,sans-serif';if('letterSpacing' in g)g.letterSpacing='8px';g.fillText('AUTOMATIC',0,215);g.fillStyle='rgba(255,255,255,.5)';g.font='500 22px system-ui,sans-serif';g.fillText('STUDIO',0,252);
      const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.center.set(.5,.5);t.rotation=Math.PI/2;return t})();
    const dialTop=std({map:dialTex,metalness:.3,roughness:.35});
    const dial=group(mesh(new T.CylinderGeometry(.93,.93,.02,96),[navy,dialTop,navy]));
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2,big=i%3===0,r=.74,ix=box(big?.085:.05,.022,big?.2:.15,steel,Math.sin(a)*r,.02,-Math.cos(a)*r);ix.rotation.y=-a;dial.add(ix);const lm=box(big?.05:.026,.006,big?.15:.11,lume,Math.sin(a)*r,.033,-Math.cos(a)*r);lm.rotation.y=-a;dial.add(lm)}
    const hand=(w,len,m,y,tail=.12)=>{const g=group(box(w,.012,len,m,0,0,-(len/2-tail)));g.position.y=y;return g};
    const hHour=hand(.07,.5,steel,.05),hMin=hand(.05,.76,steel,.068),hSec=hand(.014,.92,mint,.086,.2);hHour.add(box(.03,.004,.3,lume,0,.008,-.22));hMin.add(box(.022,.004,.5,lume,0,.008,-.32));hSec.add(disc(.035,.012,mint,24));
    dial.add(hHour,hMin,hSec,mesh(new T.CylinderGeometry(.05,.05,.1,24),steel,0,.06,0));
    // 5 글라스
    const crystal=group(disc(.925,.045,glass),ring(.925,.89,.045,glass,.01));
    // 6 베젤
    const bezel=group(ring(1.12,.93,.11,steel,.03),ring(1.07,.96,.118,navy,.004));
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=1.015;const mk=i===0?mesh(new T.CylinderGeometry(.045,.045,.01,3),mint,0,.12,-r):box(i%3?.02:.03,.008,i%3?.06:.085,lume,Math.sin(a)*r,.121,-Math.cos(a)*r);mk.rotation.y=i===0?Math.PI/3:-a;bezel.add(mk)}

    // 조립 높이(Y0), 분해 높이(Y1), 떠나는 순서(늦게 떠날수록 큰 값)
    const PARTS=[back,rotor,move,body,dial,crystal,bezel],Y0=[-.27,-.195,-.115,-.2,.07,.19,.2],Y1=[-2.15,-1.62,-1.06,-.2,.62,1.14,1.56],DELAY=[.1,.2,.3,0,.2,.1,0];
    const watch=new T.Group();PARTS.forEach((p,i)=>{p.position.y=Y0[i];watch.add(p)});
    const rig=new T.Group();rig.add(watch);scene.add(rig);watch.rotation.x=.5;
    // 이름표가 가리키는 자리: [부품, 그 부품 위의 점]. 위층부터
    const ANCHORS=[[6,[1.1,.08,0]],[5,[.88,.03,.1]],[4,[.84,.03,-.2]],[3,[1.08,.3,.3]],[2,[.86,.1,.3]],[1,[.8,.04,.3]],[0,[.96,.04,.2]]];

    // ---- 이름표와 지시선
    const NS='http://www.w3.org/2000/svg',rows=LABELS.map(([name,note],i)=>{const li=document.createElement('li');li.innerHTML=`<i>${String(i+1).padStart(2,'0')}</i><b></b><span></span>`;li.querySelector('b').textContent=name;li.querySelector('span').textContent=note;list.append(li);
      const ln=document.createElementNS(NS,'polyline'),dot=document.createElementNS(NS,'circle');dot.setAttribute('r',3);leads.append(ln,dot);return{li,ln,dot}});

    const v=new T.Vector3(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
    let goal=0,prog=0,turn=-.5,turnV=0;
    // ---- 크기 맞추기
    let W=0,H=0,narrow=false,labelX=0,shiftX=0,labelY=[];
    function size(){const r=stage.getBoundingClientRect(),z=r.width/stage.offsetWidth||1;W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;narrow=W<640;
      renderer.setPixelRatio(Math.min(2,(window.devicePixelRatio||1)*z));renderer.setSize(W,H,false);camera.aspect=W/H;
      // 분해했을 때의 전체 높이가 화면 높이의 약 4/5 에 들어오게 카메라 거리를 정한다. 좁은 화면에서는 가로 폭도 함께 본다
      const need=Math.max(5.3/.82,(narrow?5.6:6.4)/(W/H)),d=need/(2*Math.tan(camera.fov*Math.PI/360));camera.position.set(0,1.1,d);camera.lookAt(0,-.15,0);camera.updateProjectionMatrix();
      shiftX=-(need*(W/H))*.2;labelX=W*(narrow?.56:.6);leads.setAttribute('viewBox',`0 0 ${W} ${H}`);list.style.left=labelX+'px';list.style.width=Math.max(120,W-labelX-14)+'px';
      // 이름표 높이: 다 분해된 모습에서 각 부품이 놓이는 높이에 맞추되, 서로 겹치지 않게 최소 간격을 두고, 무대 밖으로 나가면 통째로 밀어 넣는다(돌아가는 동안 흔들리지 않게 한 번만 정한다)
      const keep=[prog,turn];prog=1;turn=-.5;pose();scene.updateMatrixWorld(true);const gap=narrow?58:78;let prev=-1e9;
      labelY=ANCHORS.map(([pi,pt])=>{v.set(pt[0],pt[1],pt[2]);PARTS[pi].localToWorld(v);v.project(camera);const y=Math.max((-v.y*.5+.5)*H,prev+gap);prev=y;return y});
      const top=narrow?96:90,bottom=H-(narrow?84:78),over=Math.max(0,labelY[labelY.length-1]-bottom),shift=Math.min(over,Math.max(0,labelY[0]-top));labelY=labelY.map(y=>y-shift);
      prog=keep[0];turn=keep[1];paint()}

    // ---- 움직임
    let drag=null,visible=false,raf=0,last=0,clock=0,userSet=false;
    function pose(){PARTS.forEach((p,i)=>{const e=ease(clamp((prog*1.3-DELAY[i])/1,0,1));p.position.y=Y0[i]+(Y1[i]-Y0[i])*e;p.userData.e=e});
      const s=1.28-.28*ease(prog);rig.scale.setScalar(s*(narrow?.9:1));rig.position.y=-.1*ease(prog);rig.position.x=shiftX*(.12+.88*ease(prog));watch.rotation.y=turn}
    function paint(){if(!W)return;pose();
      renderer.render(scene,camera);
      const ys=labelY;
      rows.forEach((r,i)=>{const[pi,pt]=ANCHORS[i],part=PARTS[pi],a=clamp((part.userData.e-.55)/.4,0,1);v.set(pt[0],pt[1],pt[2]);part.localToWorld(v);v.project(camera);const x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*H,ly=ys[i];
        r.li.style.top=ly+'px';r.li.style.opacity=a;r.li.style.transform=`translate(${(1-a)*10}px,-50%)`;
        const ex=x+(labelX-14-x)*a,elbow=Math.min(labelX-34,x+Math.abs(ly-y)*.9+18);
        r.ln.setAttribute('points',a>0?`${x.toFixed(1)},${y.toFixed(1)} ${Math.min(elbow,ex).toFixed(1)},${(y+(ly-y)*Math.min(1,a*1.4)).toFixed(1)} ${ex.toFixed(1)},${(y+(ly-y)*Math.min(1,a*1.4)).toFixed(1)}`:'');r.dot.setAttribute('cx',x);r.dot.setAttribute('cy',y);r.dot.style.opacity=a;r.ln.style.opacity=a*.9})}
    function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000||0);last=now;clock+=dt;
      prog=clamp(prog+(goal>prog?dt:-dt)/1.7,0,1);
      if(!drag){turnV+=(-turnV)*Math.min(1,dt*3);turn+=turnV*dt+Math.cos(clock*.35)*.12*dt}
      // 시계는 실제 시각을 가리키고, 톱니와 밸런스 휠, 로터가 움직인다
      const d=new Date(),sec=d.getSeconds()+d.getMilliseconds()/1000,min=d.getMinutes()+sec/60,hr=d.getHours()%12+min/60;hSec.rotation.y=-sec/60*Math.PI*2;hMin.rotation.y=-min/60*Math.PI*2;hHour.rotation.y=-hr/12*Math.PI*2;
      gears.forEach(g=>{g.rotation.y+=g.userData.s*dt*6});balance.rotation.y=Math.sin(clock*9)*.9;rotor.rotation.y=Math.sin(clock*.6)*1.2+clock*.15;
      paint();if(visible&&!reduce)raf=requestAnimationFrame(frame)}
    const kick=()=>{if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(frame)}};
    function set(open){goal=open?1:0;toggle.textContent=open?'조립하기':'분해하기';toggle.setAttribute('aria-pressed',open);if(reduce){prog=goal;frame(performance.now())}else kick()}

    toggle.addEventListener('click',()=>{userSet=true;set(goal<1)});
    // 화면에 절반 넘게 들어오면 저절로 분해되고, 벗어나면 다시 조립된다(단추로 직접 정한 뒤에는 그대로 둔다)
    new IntersectionObserver(es=>{es.forEach(e=>{visible=e.isIntersecting;if(visible){kick();if(reduce)frame(performance.now())}if(!userSet)set(e.intersectionRatio>=.5)})},{threshold:[0,.5]}).observe(stage);
    // 끌어서 돌리기: 가로로 끌 때만 잡는다(세로로 미는 것은 페이지 스크롤)
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button)return;drag={x:e.clientX,y:e.clientY,on:false,t:performance.now()}});
    addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.on){if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;drag.on=true;stage.classList.add('drag')}
      const t=performance.now(),d=dx*.01;turn+=d;turnV=d/Math.max(.008,(t-drag.t)/1000);drag.x=e.clientX;drag.y=e.clientY;drag.t=t;if(reduce)frame(t);e.preventDefault()},{passive:false});
    const up=()=>{if(drag){drag=null;stage.classList.remove('drag');turnV=clamp(turnV,-4,4)}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
    if(window.ResizeObserver)new ResizeObserver(size).observe(stage);addEventListener('resize',size);
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
    stage.classList.add('ready');size();frame(performance.now());
    // 확인용: 지금 상태를 읽고, 원하는 만큼 분해한 모습으로 바로 바꾼다
    stage.gxState=()=>({prog,goal,labels:rows.map(r=>+r.li.style.opacity)});stage.gxSnap=p=>{userSet=true;set(p>=.5);goal=prog=p;turnV=0;frame(performance.now())};
  }
  function fail(){stage.classList.add('failed');if(fallback)fallback.hidden=false;if(toggle)toggle.hidden=true}
}
