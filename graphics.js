import { reflectedOcclusion } from './watch-occlusion.mjs?v=2';
import { illuminate, brushed } from './watch-finishes.mjs?v=1';
import { createWatch } from "./watch-model.mjs?v=op41-7";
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
    let seed = 718;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const brush=brushed(T,renderer);
    // The minute track is pad-printed on lacquer. Lay it out in millimetres
    // to keep it concentric with the applied hardware even at close zoom.
    const dial = texture((g,n)=>{
      // The inclined flange shades the outer edge of the lacquer.
      const lacquer=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
      lacquer.addColorStop(0,'#202124');
      lacquer.addColorStop(.85,'#1d1f21');
      lacquer.addColorStop(.95,'#191a1d');
      lacquer.addColorStop(1,'#08090b');
      g.fillStyle=lacquer;g.fillRect(0,0,n,n);
      g.translate(n/2,n/2);g.scale(n/31.43,n/31.43);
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
    const rotorBrush=texture((g,n)=>{
      g.fillStyle='#b8bcc0';g.fillRect(0,0,n,n);g.translate(n/2,n/2);
      for(let i=0;i<9000;i++) {const a=rnd()*Math.PI*2;
        g.strokeStyle=`rgba(${rnd()>.5?'245,248,250':'45,50,55'},${.025+rnd()*.045})`;g.lineWidth=.55;
        const start=n*rnd()*.075;
        g.beginPath();g.moveTo(Math.cos(a)*start,Math.sin(a)*start);g.lineTo(Math.cos(a)*n*.7,Math.sin(a)*n*.7);g.stroke();
      }
    },1024);
    rotorBrush.colorSpace=T.NoColorSpace;
    const watch = createWatch(T, { dialMap: dial, brushMap: brush, rotorMap:rotorBrush, emblemMap, emblemHeight });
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
      Object.assign(m.whiteGold, { roughness: 0.092, anisotropy:0, envMapIntensity:1.6 }); // 인덱스·로고·바늘: 어느 각도에서도 빛을 받도록 살짝 무광
      // Colours after the reference calibre: gilded train wheels, rhodium plates with straight
      // brushing, bright rotor steel, gold balance and gold-filled engraving.
      Object.assign(m.brass, { roughness: 0.27, anisotropy: 0, envMapIntensity: 1.35 });
      m.screwHead.color.set(0xd8dbdc);
      // Turned screw heads reflect the studio in every direction.
      m.screwHead.anisotropy=0;
      m.screwHead.roughness=.152;
      m.screwHead.envMapIntensity=1.88;
      m.brass.color.set(0xd3ac58);
      if (m.balanceGold) Object.assign(m.balanceGold, { roughness: 0.16, anisotropy: 0, envMapIntensity: 1.45 });
      if (m.engraveGold) { m.engraveGold.color.set(0xe3b667); Object.assign(m.engraveGold, { roughness: 0.354, anisotropy: 0, envMapIntensity: 1.68 }); }
      Object.assign(m.rhodium, { roughness: 0.42, anisotropy: 0, envMapIntensity: 0.6 });
      m.rhodium.color.set(0xd2d5da);
      if (m.rotorSteel) { m.rotorSteel.color.set(0xebedee); Object.assign(m.rotorSteel, { envMapIntensity: 1.0, bumpScale: 0.005 }); }
      Object.assign(m.ruby, { roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.76, sheen: 0.12 });
      m.ruby.color.set(0x550822);
      m.ruby.emissive = new T.Color(0x19020a);
      m.blue.color.set(0x205dd2);
      m.chaton.envMapIntensity=1.46;
      m.blue.envMapIntensity=1.55;
      m.glass.onBeforeCompile=shader=>{
        // Bevel and exposed crystal edge carry stronger Fresnel reflection.
        shader.vertexShader='varying float crystalSide;\n'+shader.vertexShader
          .replace('#include <begin_vertex>', '#include <begin_vertex>\ncrystalSide=1.-abs(normal.z);');
        shader.fragmentShader='varying float crystalSide;\n'+shader.fragmentShader
          .replace('#include <opaque_fragment>', `
            float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.);
            vec3 viewDir=normalize(vViewPosition);
            vec3 strip=reflect(-viewDir,normal);
            float reflection=smoothstep(.135,.625,abs(dot(strip,normalize(vec3(.63,.75,.2)))));
            float edge=smoothstep(.003,.128,crystalSide);
            diffuseColor.a+=.385*edge;
            // The bright cut and the darker vertical edge describe the
            // thickness of the crystal while its centre stays clear.
            outgoingLight+=vec3(.65,.72,.825)*edge;
            diffuseColor.a+=.28*crystalSide+.23*grazing+.05*reflection;
            outgoingLight+=vec3(.155,.18,.205)*reflection;
            outgoingLight=mix(outgoingLight,vec3(.052,.072,.095),.935*crystalSide);
            #include <opaque_fragment>`);
      };
      m.blue.emissive=new T.Color(0x041847);
      m.rose.envMapIntensity=1.19;
      m.red.color.set(0xba6570);
      Object.assign(m.red,{metalness:.79,roughness:.179,clearcoat:.52,clearcoatRoughness:.11});
      m.rotorBall.color.set(0xeaedf2);
      m.rotorBall.roughness=.076;
      m.rotorBall.envMapIntensity=2.08;
      m.rotorRace.color.set(0x555960);
      m.rotorPocket.color.set(0x96999b);
      Object.assign(m.rotorPocket,{roughness:.325,anisotropy:.51,envMapIntensity:1.21});
      // Sapphire: no transmission blur; Fresnel reflection at grazing angles only.
      // Anti-reflective sapphire: faint Fresnel reflections, no grey veil over the dial.
      Object.assign(m.glass, { transmission: 0, opacity: .058, roughness: .018, ior: 1.77, specularIntensity: .42, envMapIntensity: .32, clearcoat: 0 });
      Object.assign(m.lume, { roughness: 0.85 });
      m.lume.color.set(0xf4f6f2);
      m.lume.emissive = new T.Color(0x929691);
      // The seconds needle has very little area to catch a reflection.
      // A fine satin centre keeps it legible when a dark card crosses it.
      const needle=watch.parts.find(p=>p.id==='second-hand').node;
      needle.material=m.whiteGold.clone();
      Object.assign(needle.material,{roughness:.27,metalness:.86});
      // Concentric (circular) graining on bridges and rotor, centred on the movement / rotor hub.
      {
        const c = document.createElement("canvas"); c.width = c.height = 1536;
        const g = c.getContext("2d"); g.fillStyle = "#ababab"; g.fillRect(0,0,c.width,c.height);
        // Vary the length and pressure of individual tool passes. Full
        // rings stay faint while partial, offset arcs break up the grain.
        for(let i=0;i<9200;i++){
          const r=2+rnd()*803, start=rnd()*Math.PI*2;
          const v=96+Math.floor(rnd()*150);
          g.strokeStyle=`rgb(${v},${v},${v})`;
          g.globalAlpha=i<850?.37:.63;
          g.lineWidth=.37+rnd()*.69;
          g.beginPath();g.arc(768,768,r,start,start+(i<850?Math.PI*2:.035+rnd()*.84));g.stroke();
        }
        g.globalAlpha=1;
        const ring = (repeat, offset) => { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; t.repeat.set(repeat, repeat); t.offset.set(offset, offset); return t; };
        // Bridges use movement millimetres as UVs (centre at 0): 1/29 per mm, centred.
        const bridgeRings = ring(1 / 29, 0.5);
        // Real metal response: full metalness with reflections stretched along the circular grain,
        // so highlights sweep across the plates as the watch turns (direction map: tangent to circles).
        const ac = document.createElement("canvas"); ac.width = ac.height = 512;
        { const ag = ac.getContext("2d"), d = ag.createImageData(512, 512);
          for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const a = Math.atan2(255.5 - y, x - 255.5), i = (y * 512 + x) * 4;
            d.data[i] = 127.5 - 127.5 * Math.sin(a); d.data[i + 1] = 127.5 + 127.5 * Math.cos(a); d.data[i + 2] = 255; d.data[i + 3] = 255; }
          ag.putImageData(d, 0, 0); }
        const grainDir = new T.CanvasTexture(ac); grainDir.wrapS = grainDir.wrapT = T.ClampToEdgeWrapping; grainDir.colorSpace = T.NoColorSpace; grainDir.repeat.set(1 / 29, 1 / 29); grainDir.offset.set(0.5, 0.5);
        m.rhodium.color.set(0xe9e9e9);
        Object.assign(m.rhodium, { roughnessMap: bridgeRings, bumpMap: bridgeRings, bumpScale: .0085, anisotropy: 0.82, anisotropyMap: grainDir, anisotropyRotation: 0, roughness: .349, metalness: 1, envMapIntensity: 1.72, needsUpdate: true });
        // Rotor UVs are already hub-centred 0..1 over 28 mm.
        // Rotor: sunburst (radial) brushing from the hub, as on the reference rotor.
        const sc = document.createElement("canvas"); sc.width = sc.height = 1024;
        { const sg = sc.getContext("2d"); sg.fillStyle = "#a0a0a0"; sg.fillRect(0, 0, 1024, 1024); sg.lineWidth = 1;
          for (let k = 0; k < 6500; k++) { const a = rnd() * Math.PI * 2, v = 96 + Math.floor(rnd() * 137), r0 = 20 + rnd() * 200;
            sg.strokeStyle = `rgb(${v},${v},${v})`; sg.beginPath(); sg.moveTo(512 + r0 * Math.cos(a), 512 + r0 * Math.sin(a)); sg.lineTo(512 + 730 * Math.cos(a), 512 + 730 * Math.sin(a)); sg.stroke(); } }
        const burst = () => { const t = new T.CanvasTexture(sc); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; return t; };
        // Rotor: same metal response, stretched along the radial (sunburst) grain.
        const rc2 = document.createElement("canvas"); rc2.width = rc2.height = 512;
        { const rg = rc2.getContext("2d"), d = rg.createImageData(512, 512);
          for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const a2 = Math.atan2(255.5 - y, x - 255.5), i = (y * 512 + x) * 4;
            d.data[i] = 127.5 + 127.5 * Math.cos(a2); d.data[i + 1] = 127.5 + 127.5 * Math.sin(a2); d.data[i + 2] = 255; d.data[i + 3] = 255; }
          rg.putImageData(d, 0, 0); }
        const radialDir = () => { const t = new T.CanvasTexture(rc2); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; return t; };
        // Scatter a small fraction of the reflected light along each
        // machined groove. Lift the low end so steel stays neutral silver.
        const relief=(src,base)=>{
          const t=src.clone(),c=document.createElement('canvas');
          c.width=c.height=1024;
          const g=c.getContext('2d');
          g.fillStyle='#ffffff';g.fillRect(0,0,1024,1024);g.globalAlpha=base;
          g.drawImage(src.image,0,0);t.source=new T.Source(c);
          t.needsUpdate=true;return t;
        };
        m.rhodium.map=relief(bridgeRings,.47);
        m.rotorSteel.map=relief(burst(),.65);
        // The underside of the removed back has a wide radial finish.
        // Its UV centre follows the spindle, including the cylindrical lip.
        const back=watch.parts.find(p=>p.id==='caseback').node.material;
        const backGrain=burst();
        Object.assign(back,{map:relief(backGrain,.56),bumpMap:backGrain,roughnessMap:backGrain,
          bumpScale:.009,anisotropyMap:radialDir(),anisotropy:.84,roughness:.386,
          envMap:null,envMapIntensity:1.19,needsUpdate:true});
        m.rotorRim.map=relief(burst(),.20);
        const wheelGrain=burst();
        Object.assign(m.windingGold,{map:relief(wheelGrain,.35),roughnessMap:wheelGrain,bumpMap:wheelGrain,bumpScale:.0036,
          roughness:.33,anisotropy:.82,anisotropyMap:radialDir(),envMapIntensity:1.3});
        if (m.rotorRim) { const rb = burst(); m.rotorRim.color.set(0xc9cbcd); Object.assign(m.rotorRim, { roughnessMap: rb, bumpMap: rb, bumpScale: .008, anisotropy: .59, anisotropyMap: (() => { const t = new T.CanvasTexture(ac); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; return t; })(), roughness: .40, metalness: 1, envMapIntensity: 1.38, needsUpdate: true }); }
        if (m.rotorSteel) { const rb = burst(); Object.assign(m.rotorSteel, { roughnessMap: rb, bumpMap: rb, bumpScale: .018, anisotropy: .88, anisotropyMap: radialDir(), roughness: 0.292, metalness: 1, envMapIntensity: 1.62, needsUpdate: true }); }
      }
      // Copy the tuned finish onto every structural plate's own material clone.
      for (const p of watch.parts) {
        if (!p.structural || p.id === "mainplate") continue;
        for (const mm of [].concat(p.node.material)) {
          const src = mm.userData?.source;
          if (!src) continue;
          for (const k of ["map","roughness", "metalness", "anisotropy", "anisotropyMap", "anisotropyRotation", "envMapIntensity", "bumpScale", "roughnessMap", "bumpMap"]) mm[k] = src[k];
          if(p.id==='balance-bridge'){
            const linear=brush.clone(); linear.needsUpdate=true;
            mm.map=linear;mm.bumpMap=linear;mm.roughnessMap=linear;
            linear.center.set(.5,.5);linear.rotation=Math.PI*.39;
            mm.bumpScale=.0057;mm.roughness=.378;mm.anisotropy=.62;mm.envMapIntensity=1.52;
          }
          mm.color.copy(src.color); mm.needsUpdate = true;
        }
      }
      // Perlage (overlapping circular graining) on the mainplate and its milled levels.
      {
        // Overlapping tool swirls. Set the direction field to follow each
        // circular tool path so the highlight turns independently per swirl.
        const size=512,step=size/4,grain=new Uint8Array(size*size*4);
        const direction=new Uint8Array(grain.length);
        for(let y=0;y<size;y++)for(let x=0;x<size;x++){
          const start=Math.floor(y/step);
          let u,v;
          for(let row=start+1;row>=start-1;row--){
            v=y-row*step;
            const px=x-(row&1)*step/2;
            const edge=Math.sqrt(Math.max(0,(step*.81)**2-v*v));
            u=px-step*Math.floor((px+edge)/step);
            if(Math.abs(u)<=edge&&Math.abs(v)<=step*.81)break;
          }
          const r=Math.max(.1,Math.hypot(u,v)),i=4*(y*size+x);
          const a=r*2.41+.84*Math.sin(r*.65);
          const light=178+23*Math.sin(a)+10*Math.cos(1.44*a)+rnd()*16;
          grain.set([light,light,light,255],i);
          direction.set([127.5+127*v/r,127.5+127*u/r,255,255],i);
        }
        const toolMap=data=>{
          const t=new T.DataTexture(data,size,size);
          t.wrapS=t.wrapT=T.RepeatWrapping;
          t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
          t.generateMipmaps=true;t.repeat.set(.234,.234);t.needsUpdate=true;
          return t;
        };
        const tex=toolMap(grain);
        const plate=watch.parts.find(p=>p.id==='mainplate')?.node.material;
        if(plate)Object.assign(plate,{roughnessMap:tex,bumpMap:tex,bumpScale:.0038,
          roughness:.418,anisotropy:.63,anisotropyMap:toolMap(direction),envMapIntensity:1.47,needsUpdate:true});
      }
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
      if (scene.environmentRotation) scene.environmentRotation.y = reduce ? 0 : Math.sin(now * 0.00015) * 0.26; // 반사가 천천히 흐른다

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
