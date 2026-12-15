import { finishCalibre } from './watch-calibre-finishes.mjs?v=1';
import { reflectedOcclusion } from './watch-occlusion.mjs?v=2';
import { illuminate, brushed, finishCrystal } from './watch-finishes.mjs?v=2';
import { createWatch } from "./watch-model.mjs?v=op41-8";
import { createTrainSim } from "./watch-physics.mjs?v=ppada-7";
const section = document.querySelector("#graphics");
if (section) {
  const syncViewport = () => {
    const scale = Number.parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    section.style.setProperty('--watch-width', document.documentElement.clientWidth / scale + 'px');
    section.style.setProperty('--watch-height', innerHeight / scale + 'px');
    section.style.setProperty('--watch-header', document.querySelector('header').getBoundingClientRect().height / scale + 'px');
  };
  syncViewport();
  addEventListener('resize', syncViewport);
  new ResizeObserver(syncViewport).observe(document.querySelector('header'));
  const stage = section.querySelector(".gx-stage"),
    canvas = stage.querySelector("canvas"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let started = false;
  const near = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting) && !started) {
        started = true;
        near.disconnect();
        start().catch((e) => {
          console.error("Watch visualization", e);
          stage.classList.add("failed");
          stage.querySelector(".gx-fallback").hidden = false;
        });
      }
    },
    { rootMargin: "500px" },
  );
  near.observe(stage);
  async function start() {
    const T = await import("./vendor/three.module.js"),
      renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setClearColor(0, 0);
    renderer.transmissionResolutionScale = 1;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .765;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(28, 1, 0.1, 1000),
      rig = new T.Group();
    scene.add(rig);
    illuminate(T,renderer,scene);
    scene.add(new T.HemisphereLight(0xf0f2fa,0x25272f,.56));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const key = new T.DirectionalLight(0xfffdf8, .69);
    key.position.set(-55, 85, 120);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -70, right: 70, top: 90, bottom: -90, near: 20, far: 380 });
    key.shadow.bias = -0.000085;
    key.shadow.normalBias = .071;
    key.shadow.radius = 3;
    scene.add(key, key.target);
    // Exploded view only: a soft headlight from the viewer so the movement inside the open case
    // is lit as brightly as it is outside it. Always present (intensity 0 when assembled) so
    // switching modes never recompiles shaders.
    const headlight = new T.DirectionalLight(0xffffff, 0);
    headlight.position.set(1.5, 1.3, .7);
    // Exploded view only: a raking rim light across the open case so gear and bridge steps read.
    const rakeLight = new T.DirectionalLight(0xfff9ed, 0);
    rakeLight.position.set(-60, 70, 50);
    scene.add(rakeLight, rakeLight.target);
    function texture(draw, n = 1024) {
      const c = document.createElement("canvas");
      c.width = c.height = n;
      draw(c.getContext("2d"), n);
      const t = new T.CanvasTexture(c);
      t.colorSpace = T.SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return t;
    }
    let seed = 603929603;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const brush=brushed(T,renderer);
    // The minute track is pad-printed on lacquer. Lay it out in millimetres
    // to keep it concentric with the applied hardware even at close zoom.
    const dial = texture((g,n)=>{
      // The inclined flange shades the outer edge of the lacquer.
      const lacquer=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
      lacquer.addColorStop(0,'#0e0e11');
      lacquer.addColorStop(.82,'#0b0c10');
      lacquer.addColorStop(.946,'#0a0b0e');
      lacquer.addColorStop(1,'#060709');
      g.fillStyle=lacquer;g.fillRect(0,0,n,n);
      g.translate(n/2,n/2);g.scale(n/31.43,n/31.43);
      // Contact under the applied batons stays fixed on the dial.
      // The moving hands still cast their own shadows from the key.
      g.save();
      g.fillStyle='rgba(0,0,0,.61)';
      g.shadowColor='rgba(0,0,0,.66)';g.shadowBlur=n*.0058;
      for(let i=1;i<12;i++){
        g.save();g.rotate(i*Math.PI/6);
        const pair=i%3===0, width=pair?1.063:1.12;
        for(const offset of pair?[-.606,.606]:[0])
          g.fillRect(offset-width/2,-13.82,width,pair?4.18:3.99);
        g.restore();
      }
      g.restore();
      g.fillStyle='#f5f5f1';
      for(let i=0;i<60;i++){
        g.save();g.rotate(i*Math.PI/30);
        const width=i%5===0?.66:.111;
        g.fillRect(-width/2,-15.04,width,.728);
        g.restore();
      }
      g.textAlign='center';g.fillStyle='#e8e8e3';
      g.scale(.01,.01);
      g.font='bold 67px Arial, sans-serif';
      g.fillText('A U T O M A T I C',0,583);
      g.font='bold 57px Arial, sans-serif';
      g.fillText('28,800 VPH',0,670);
    },2048);
    dial.center.set(0.5, 0.5);
    dial.rotation = 0;
    // 로고 그림(색+투명도)과 높이 그림. 높이 그림은 색 보정 없이 값 그대로 읽는다
    const loader = new T.TextureLoader(),
      emblemMap = loader.load("images/ppada-emblem.png?v=1", () => kick()),
      emblemHeight = loader.load("images/ppada-emblem-h.png?v=1", () => kick());
    emblemMap.colorSpace = T.SRGBColorSpace;
    emblemMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const watch = createWatch(T, { dialMap: dial, brushMap: brush, emblemMap, emblemHeight });
    rig.add(watch.root);
    // Inner link faces see the opposite wall of the closed bracelet in
    // place of the studio ceiling. Bake this view-independent attenuation
    // in the existing linear vertex colours, before rotating the watch.
    const contactPosition=new T.Vector3(),contactNormal=new T.Vector3();
    for(const {category,node} of watch.parts){
      if(category!=='bracelet')continue;
      const {color,position,normal}=node.geometry.attributes;
      if(!color)continue;
      node.updateMatrix();
      for(let i=0;i<position.count;i++){
        const p=contactPosition.fromBufferAttribute(position,i).applyMatrix4(node.matrix);
        const n=contactNormal.fromBufferAttribute(normal,i).transformDirection(node.matrix);
        const y=p.y*.79,z=p.z+25;
        const inward=-(y*n.y+z*n.z)/Math.max(1,Math.hypot(y,z));
        const blocked=T.MathUtils.smoothstep(inward,.11,.87);
        const coverage=.59-.29*T.MathUtils.smoothstep(Math.abs(p.x),3,10);
        const shade=color.getX(i)*(1-coverage*blocked);
        color.setXYZ(i,shade,shade,shade);
      }
    }
    // 실제 경과 시간에 맞춰 톱니열과 진동자를 계산한다.
    const sim = createTrainSim();
    watch.setTime(new Date());
    const speed = 1;
    // 재질: 결 방향으로 늘어지는 반사(브러시드), 거울 같은 폴리싱, 맑은 유리, 속이 비치는 듯한 루비
    {
      const m = watch.materials;
      Object.assign(m.polish, { roughness: 0.079, anisotropy:0, envMapIntensity:1.05 }); // brighter steel, closer to the studio photos
      m.polish.color.set(0xedf0f4);
      Object.assign(m.satin, { roughness: 0.47, anisotropy: 0.65, anisotropyRotation: 0, envMapIntensity: 1.15 });
      m.satin.color.set(0xe2e5ea);
      m.steelWheel.color.set(0xbec3c8);
      Object.assign(m.steelWheel,{anisotropy:.4,roughness:.258,envMapIntensity:1.21});
      finishCalibre(T,watch,brush,rnd);
      finishCrystal(T,watch,scene);
      watch.liftOnTop?.();
      const shadePlate=reflectedOcclusion(T,watch,scene);
      const finishes=new Set();
      watch.root.traverse((o) => {
        if (!o.isMesh) return;
        const glassy = o.material === m.glass || o.material?.transmission > 0;
        o.castShadow = !glassy && o.material !== m.gold; // 로고 판은 네모난 그림자를 만들지 않게
        // Grazing polished surfaces reflect the studio directly. They
        // still cast shadows into the joint gaps and through the case.
        const exterior=/^(?:clasp-(?:cover|lift|ear-|rail-)|link-[-01]|end-link-|middle-case|caseback)/;
        o.receiveShadow=!glassy&&!exterior.test(o.name);
        if(glassy || o.material===m.gold)return;
        for(const finish of [].concat(o.material)){
          if(finishes.has(finish) || !finish.isMeshStandardMaterial)continue;
          finishes.add(finish);
          // Let the key's occlusion attenuate a fraction of the studio
          // reflections as well, especially inside knuckles and gear teeth.
          // Keep material-specific shader logic before the shared shadow code.
          const prior=finish.onBeforeCompile, previousKey=finish.customProgramCacheKey();
          finish.onBeforeCompile=(shader,activeRenderer)=>{
            prior.call(finish,shader,activeRenderer);
            shader.fragmentShader=shader.fragmentShader
              .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
              .replace('#include <opaque_fragment>', 'float stdVisibility=mix(0.46,1.0,getShadowMask()); outgoingLight *= stdVisibility;\n#include <opaque_fragment>');
            shadePlate(shader);
          };
          finish.customProgramCacheKey=()=>previousKey+'-studio-reflected-shadow-2';
        }
      });
    }
    let mode = "assembled",
      explode = 0,
      zoom = 1,
      targetZoom = 1,
      width = 1,
      height = 1;
    let rotation = { x: -.225, y: -.787 },
      target = { ...rotation },
      drag = null,
      visible = true,
      raf = 0,
      last = 0;
    // Bounds are evaluated on compact outlines. Project the actual bracelet
    // and the three discs, so the dial does not drift off screen at high zoom.
    const points=[], fitCenter=new T.Vector3(), scratch=new T.Vector3();
    for(const layer of watch.layers) {
      const add=(x,y,z)=>points.push({p:new T.Vector3(x,y,z),layer});
      if(layer.id==='bracelet'){
        for(const {node} of layer.parts){
          node.updateMatrix();
          if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
          const {min:a,max:b}=node.geometry.boundingBox;
          for(const x of [a.x,b.x])for(const y of [a.y,b.y])for(const z of [a.z,b.z]){
            const v=new T.Vector3(x,y,z).applyMatrix4(node.matrix);add(v.x,v.y,v.z);
          }
        }
      }else if(['case','bezel','back','plate'].includes(layer.id)){
        const r={case:20,bezel:19.5,back:16.5,plate:15.1}[layer.id];
        for(let i=0;i<48;i++)for(const z of ({case:[-4,3],bezel:[2.5,5.45],back:[-6.15,-2.64],plate:[-5.3,2.6]})[layer.id])
          add(r*Math.cos(i*Math.PI/24),r*Math.sin(i*Math.PI/24),z);
        if(layer.id==='case')add(22.55,0,0);
        if(layer.id==='plate')add(19.5,0,0);
      }
    }
    const shells=new Set(['case','bracelet','crystal','bezel','dial','hands','back']);
    const fitBounds=new T.Box3();
    function frame(){
      rig.position.set(0,0,0);rig.rotation.set(rotation.x,rotation.y,0);rig.updateMatrix();
      const gears=mode==='movement';
      for(const layer of watch.layers){
        // Do not submit the sealed calibre to the GPU through a solid case.
        layer.node.updateMatrix();
        layer.node.visible=gears ? !shells.has(layer.id) && layer.id!=='rotor'
          : shells.has(layer.id) || explode>.001;
      }
      fitBounds.makeEmpty();
      for(const {layer,p} of points){
        if(gears?layer.id!=='plate':layer.id==='plate')continue;
        fitBounds.expandByPoint(scratch.copy(p).applyMatrix4(layer.node.matrix).applyMatrix4(rig.matrix));
      }
      fitBounds.getCenter(fitCenter);
      const tangent=Math.tan(camera.fov*Math.PI/360);
      const padding=Math.min(.26, (width<700?84:100)/height);
      const yLimit=tangent*(.944-padding), xLimit=tangent*camera.aspect*.92;
      let distance=35;
      for(const {layer,p} of points){
        if(gears?layer.id!=='plate':layer.id==='plate')continue;
        scratch.copy(p).applyMatrix4(layer.node.matrix).applyMatrix4(rig.matrix).sub(fitCenter);
        distance=Math.max(distance,scratch.z+Math.max(Math.abs(scratch.x)/xLimit,Math.abs(scratch.y)/yLimit));
      }
      fitCenter.multiplyScalar(Math.max(0,Math.min(1,(2.25-zoom)/1.25)));
      fitCenter.y-=distance*tangent*padding*.76/zoom;
      camera.position.set(fitCenter.x,fitCenter.y,fitCenter.z+distance);
      camera.near=Math.max(1,distance-92);
      camera.far=distance+95;
      camera.lookAt(fitCenter);
    }
    const epoch = Date.now();
    function setMode(next) {
      mode = next;
      stage.dataset.mode = mode;
      const views={
        assembled:{x:-.225,y:-.787},exploded:{x:-.196,y:-2.552},movement:{x:-.33,y:-2.71}
      };
      target={...views[mode]};
      key.shadow.normalBias=mode==='movement' ? .024 : mode==='exploded' ? .058 : .041;
      const span=mode==='movement'?24:mode==='assembled'?60:87;
      Object.assign(key.shadow.camera,{left:-span,right:span,bottom:-span,top:span});
      key.shadow.camera.updateProjectionMatrix();
      targetZoom=1;
      stage
        .querySelectorAll("[data-mode]")
        .forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.mode === mode)),
        );
      kick();
    }
    stage
      .querySelectorAll("button[data-mode]")
      .forEach((b) =>
        b.addEventListener("click", () => setMode(b.dataset.mode)),
      );
    function resize() {
      width = stage.clientWidth;
      height = stage.clientHeight;
      if (!width || !height) return;
      renderer.setPixelRatio(
        Math.min(Math.max(devicePixelRatio || 1, 1.75), 2.5),
      );
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      kick();
    }
    function draw(now) {
      raf = 0;
      const elapsed = last ? (now-last)/1000 : .016;
      const dt = Math.max(0,Math.min(.15,elapsed));
      last = now;
      const mix = reduce ? 1 : Math.min(1, dt * 7);
      explode += (Number(mode !== "assembled") - explode) * mix;
      rotation.x += (target.x - rotation.x) * mix;
      rotation.y += (target.y - rotation.y) * mix;
      zoom += (targetZoom - zoom) * mix;
      if(mode==='movement' || explode>.9999)explode=1;
      if(explode<.0001)explode=0;
      watch.pose(explode,mode==='movement');
      watch.tilt(rotation.x, rotation.y);
      const springState=watch.springDrive.state;
      sim.setBarrelLimit(Math.max(0,springState.arbor-springState.slip));
      sim.setPower(watch.springDrive.power());
      if (!reduce) sim.advance(Math.max(0,Math.min(.5,elapsed)), speed);
      watch.animate((Date.now() - epoch) / 1000, sim);
      frame();
      if (!headlight.parent) { camera.add(headlight, headlight.target); headlight.target.position.set(0, 0, -1); if (!camera.parent) scene.add(camera); }
      headlight.intensity = 0.04 * explode;
      rakeLight.intensity = 0.45 * explode;
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
      if (scene.environmentRotation) scene.environmentRotation.y = reduce ? 0 : Math.sin(now * 0.00015) * 0.167; // 반사가 천천히 흐른다

      renderer.render(scene, camera);
      stage.dataset.zoom = zoom.toFixed(3);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    }
    const headCentre = new T.Vector3(), headEdge = new T.Vector3(), camRight = new T.Vector3();
    function overWatch(e) {
      const box = canvas.getBoundingClientRect();
      // In the exploded view the movement stays at the centre of the case.
      watch.root.updateMatrixWorld(true);
      headCentre.setFromMatrixPosition(watch.root.matrixWorld);
      camRight.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(26);
      headEdge.copy(headCentre).add(camRight).project(camera);
      headCentre.project(camera);
      const sx = v => (v.x + 1) / 2 * box.width, sy = v => (1 - v.y) / 2 * box.height;
      const radius = Math.hypot(sx(headEdge) - sx(headCentre), sy(headEdge) - sy(headCentre));
      return Math.hypot(e.clientX - box.left - sx(headCentre), e.clientY - box.top - sy(headCentre)) <= radius;
    }
    function kick() {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    }
    canvas.addEventListener(
      "wheel",
      (e) => {
        // Zoom only when the pointer is over the watch head (case and lugs);
        // elsewhere the wheel scrolls the page as usual.
        if (!overWatch(e)) return;
        e.preventDefault();
        const delta =
          e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1);
        targetZoom = Math.max(
          0.65,
          Math.min(5, targetZoom * Math.exp(-delta * 0.0012)),
        );
        kick();
      },
      { passive: false },
    );
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "+" || e.key === "=")
        targetZoom = Math.min(5, targetZoom * 1.15);
      else if (e.key === "-") targetZoom = Math.max(0.65, targetZoom / 1.15);
      else if (e.key === "ArrowLeft") target.y -= 0.15;
      else if (e.key === "ArrowRight") target.y += 0.15;
      else if (e.key === "ArrowUp") target.x -= 0.15;
      else if (e.key === "ArrowDown") target.x += 0.15;
      else return;
      e.preventDefault();
      kick();
    });
    // A double tap centres the calibre on a narrow screen. Keep one-finger
    // vertical scrolling and horizontal dragging available on the portfolio.
    const toggleZoom=()=>{
      targetZoom=targetZoom>1.15?1:mode==='exploded'?3.25:1.8;
      kick();
    };
    let tap=null, pinch=0;
    const touchSpan=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    canvas.addEventListener('touchstart',e=>{
      if(e.touches.length===2){pinch=touchSpan(e);drag=tap=null;}
    },{passive:true});
    canvas.addEventListener('touchmove',e=>{
      if(e.touches.length!==2||!pinch)return;
      if(e.cancelable)e.preventDefault();
      const next=touchSpan(e);
      targetZoom=Math.min(5,Math.max(.65,targetZoom*next/pinch));
      pinch=next;kick();
    },{passive:false});
    canvas.addEventListener('touchend',()=>{pinch=0;},{passive:true});
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      if(e.pointerType==='touch'){
        const t=performance.now();
        if(tap && t-tap.t<335 && Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<24){
          toggleZoom();tap=null;
        }else tap={x:e.clientX,y:e.clientY,t};
      }
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      if(tap && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10)tap=null;
      target.y += (e.clientX - drag.x) * 0.008;
      target.x += (e.clientY - drag.y) * 0.008;
      drag.x = e.clientX;
      drag.y = e.clientY;
      kick();
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
      canvas.addEventListener(event, (e) => {
        if(e.pointerId===drag?.id)drag=null;
      });
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      visible = false;
      cancelAnimationFrame(raf);
      raf = 0;
      stage.classList.add("failed");
      stage.querySelector(".gx-fallback").hidden = false;
    });
    new ResizeObserver(resize).observe(stage);
    new IntersectionObserver((es) => {
      visible = es.some((e) => e.isIntersecting);
      if (visible) kick();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }).observe(stage);
    stage.classList.add("ready");
    resize();
    setMode("assembled");
    // Review hook: lets a test page stop the loop and render fixed inspection views.
    stage.gxDebug = { T, watch, scene, renderer, rig, sim, camera, stop() { visible = false; cancelAnimationFrame(raf); raf = 0; } };
    stage.gxState = () => ({
      mode,
      explode,
      zoom,
      targetZoom,
      rotation: { ...rotation },
      total: watch.parts.length,
      speed,
      beats: sim.state.beats,
      balance: sim.state.bal,
      power: sim.state.power,
      gaps: sim.gaps(),
    });
  }
}
