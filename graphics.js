import { createWatch } from "./watch-model.mjs?v=ppada-64";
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
    renderer.toneMapping = T.AgXToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(28, 1, 0.1, 1000),
      rig = new T.Group();
    scene.add(rig);
    scene.background = new T.Color(0x171c23);
    // 스튜디오: 어두운 방 + 밝은 소프트박스 여러 장. 광택 금속은 "무엇이 비치느냐"로 보이므로 밝고 어두운 면의 대비를 크게 둔다
    // High-contrast product-photo tent: near-black room, bright softbox strips and
    // a black negative card, so polished steel shows hard white/black reflections.
    const room = new T.Scene();
    room.background = new T.Color(0x050506);
    function softbox(w, h, x, y, z, intensity, tint = 0xffffff) {
      const p = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ color: new T.Color(tint).multiplyScalar(intensity), side: T.DoubleSide }),
      );
      p.position.set(x, y, z);
      p.lookAt(0, 0, 0);
      room.add(p);
    }
    softbox(140, 45, 0, 90, 40, 4.5, 0xfffaf2); // overhead key: bezel and dial highlight
    softbox(22, 120, -90, 20, 30, 3.8, 0xf2f7ff); // left edge strip: case flank and chamfers
    softbox(22, 120, 90, 10, 20, 2.8); // right edge strip
    softbox(120, 30, 0, -80, 50, 1.4, 0xeef2f6); // low bounce for the 6 o'clock side
    softbox(60, 60, 0, 30, 90, 0, 0x000000); // negative card: dark band in the polished bezel
    softbox(150, 110, 0, -10, 105, 0.6, 0xf1f3f5); // broad front fill: satin tops stay bright silver
    softbox(14, 90, 105, -20, -15, 2.2, 0xf6f8ff); // rim strip for the crown flank and bezel edge
    // Low-luminance grey cards: steel reads silver-grey instead of dark chrome.
    softbox(200, 120, -70, 0, -60, 0.22, 0xe6e9ee);
    softbox(200, 120, 70, 0, -60, 0.22, 0xe6e9ee);
    softbox(200, 60, 0, 120, -30, 0.25, 0xe6e9ee);
    softbox(30, 30, 120, 25, 10, 1.6); // crown end face
    const pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(room, 0.018).texture;
    scene.environmentIntensity = 1.05;
    pm.dispose();
    room.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    scene.add(new T.HemisphereLight(0xdfeaff, 0x1c2026, 0.1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const key = new T.DirectionalLight(0xffffff, 0.4);
    key.position.set(-55, 85, 120);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -70, right: 70, top: 90, bottom: -90, near: 20, far: 380 });
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.12;
    key.shadow.radius = 5;
    scene.add(key, key.target);
    // Exploded view only: a soft headlight from the viewer so the movement inside the open case
    // is lit as brightly as it is outside it. Always present (intensity 0 when assembled) so
    // switching modes never recompiles shaders.
    const headlight = new T.DirectionalLight(0xffffff, 0);
    headlight.position.set(0, 0, 1);
    // Exploded view only: a raking rim light across the open case so gear and bridge steps read.
    const rakeLight = new T.DirectionalLight(0xfff4e8, 0);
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
    // Fine linear grain used as roughness/bump detail, never as colour.
    const brush = texture((g, n) => {
      // Roughness factor ~0.48-1.0 (x0.46 => 0.22-0.46): grain peaks and valleys.
      g.fillStyle = "#c4c4c4";
      g.fillRect(0, 0, n, n);
      for (let i = 0; i < 2600; i++) {
        g.lineWidth = 1;
        g.strokeStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "122,122,122"},${0.18 + rnd() * 0.3})`;
        const x = rnd() * n;
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, n);
        g.stroke();
      }
    }, 1024);
    brush.colorSpace = T.NoColorSpace;
    brush.wrapS = brush.wrapT = T.RepeatWrapping;
    // PPADA 다이얼: 블랙 선레이, 고른 분 눈금, 고유 글자. 실제 브랜드의 이름·문양은 쓰지 않는다
    const dial = texture((g, n) => {
      g.scale(n / 1024, n / 1024);
      n = 1024;
      const bg = g.createRadialGradient(n / 2, n / 2, 20, n / 2, n / 2, n / 2);
      bg.addColorStop(0, "#26282b");
      bg.addColorStop(0.6, "#111214");
      bg.addColorStop(1, "#040405");
      g.fillStyle = bg;
      g.fillRect(0, 0, n, n);
      g.translate(n / 2, n / 2);
      for (let i = 0; i < 5200; i++) {
        const a = rnd() * Math.PI * 2;
        g.strokeStyle = `rgba(${rnd() > 0.5 ? "235,238,242" : "0,0,0"},${0.006 + rnd() * 0.013})`;
        g.lineWidth = 0.5;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * n, Math.sin(a) * n);
        g.stroke();
      }
      for (let i = 0; i < 60; i++) {
        if (i % 5 === 0) continue;
        g.save();
        g.rotate((i * Math.PI) / 30);
        g.fillStyle = "rgba(214,232,246,.85)";
        g.fillRect(-1.2, -n / 2 + 24, 2.4, 13);
        g.restore();
      }
      g.textAlign = "center";
      g.textAlign = "center";
      g.fillStyle = "#c9b27c";
      g.font = "600 17px system-ui,-apple-system,Segoe UI,sans-serif";
      g.fillText("A U T O M A T I C", 0, 196);
    }, 2048);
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
        g.beginPath();g.moveTo(Math.cos(a)*n*.12,Math.sin(a)*n*.12);g.lineTo(Math.cos(a)*n*.7,Math.sin(a)*n*.7);g.stroke();
      }
    },1024);
    const watch = createWatch(T, { dialMap: dial, brushMap: brush, rotorMap:rotorBrush, emblemMap, emblemHeight });
    rig.add(watch.root);
    // 톱니 열은 힘·접촉·진동자로 계산한다. 속도 단추는 시간 배율, 태엽 단추는 태엽 힘을 끊거나 다시 건다
    const sim = createTrainSim();
    watch.setTime(new Date());
    let speed = 1,
      windGoal = 0,
      windNow = 0;
    // 재질: 결 방향으로 늘어지는 반사(브러시드), 거울 같은 폴리싱, 맑은 유리, 속이 비치는 듯한 루비
    {
      const m = watch.materials;
      Object.assign(m.polish, { roughness: 0.04, envMapIntensity: 1.6 }); // brighter steel, closer to the studio photos
      m.polish.color.set(0xedf0f4);
      Object.assign(m.satin, { roughness: 0.46, anisotropy: 0.85, anisotropyRotation: 0, envMapIntensity: 1.55 });
      m.satin.color.set(0xe2e5ea);
      if (m.steelWheel) Object.assign(m.steelWheel, { anisotropy: 0, envMapIntensity: 1 });
      Object.assign(m.whiteGold, { roughness: 0.14, envMapIntensity: 1.5 }); // 인덱스·로고·바늘: 어느 각도에서도 빛을 받도록 살짝 무광
      // Colours after the reference calibre: gilded train wheels, rhodium plates with straight
      // brushing, bright rotor steel, gold balance and gold-filled engraving.
      Object.assign(m.brass, { roughness: 0.3, anisotropy: 0, envMapIntensity: 1.7 });
      m.brass.color.set(0xd3ac58);
      if (m.balanceGold) Object.assign(m.balanceGold, { roughness: 0.16, anisotropy: 0, envMapIntensity: 1.45 });
      if (m.engraveGold) { m.engraveGold.color.set(0xb88628); Object.assign(m.engraveGold, { roughness: 0.38, anisotropy: 0, envMapIntensity: 1.3 }); }
      Object.assign(m.rhodium, { roughness: 0.42, anisotropy: 0, envMapIntensity: 0.6 });
      m.rhodium.color.set(0xd2d5da);
      if (m.rotorSteel) { m.rotorSteel.color.set(0xd4d7dc); Object.assign(m.rotorSteel, { envMapIntensity: 1.0, bumpScale: 0.005 }); }
      Object.assign(m.ruby, { roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.76, sheen: 0.4 });
      m.ruby.color.set(0xa3103c);
      m.ruby.emissive = new T.Color(0x3a0312);
      // Sapphire: no transmission blur; Fresnel reflection at grazing angles only.
      // Anti-reflective sapphire: faint Fresnel reflections, no grey veil over the dial.
      Object.assign(m.glass, { transmission: 0, opacity: 0.035, roughness: 0.02, ior: 1.77, specularIntensity: 0.35, envMapIntensity: 0.45, clearcoat: 0 });
      Object.assign(m.lume, { roughness: 0.85 });
      m.lume.color.set(0xf4f6f2);
      m.lume.emissive = new T.Color(0x051018);
      // Concentric (circular) graining on bridges and rotor, centred on the movement / rotor hub.
      {
        const c = document.createElement("canvas"); c.width = c.height = 1024;
        const g = c.getContext("2d"); g.fillStyle = "#a0a0a0"; g.fillRect(0, 0, 1024, 1024);
        for (let r = 2; r < 730; r += 1.6) {
          const v = 158 + Math.floor(Math.random() * 44);
          g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 1.2; g.beginPath(); g.arc(512, 512, r, 0, Math.PI * 2); g.stroke();
        }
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
        m.rhodium.color.set(0xe3e6ea);
        Object.assign(m.rhodium, { roughnessMap: bridgeRings, bumpMap: bridgeRings, bumpScale: 0.0025, anisotropy: 0.9, anisotropyMap: grainDir, anisotropyRotation: 0, roughness: 0.4, metalness: 1, envMapIntensity: 1.6, needsUpdate: true });
        // Rotor UVs are already hub-centred 0..1 over 28 mm.
        // Rotor: sunburst (radial) brushing from the hub, as on the reference rotor.
        const sc = document.createElement("canvas"); sc.width = sc.height = 1024;
        { const sg = sc.getContext("2d"); sg.fillStyle = "#a0a0a0"; sg.fillRect(0, 0, 1024, 1024); sg.lineWidth = 1;
          for (let k = 0; k < 6500; k++) { const a = Math.random() * Math.PI * 2, v = 140 + Math.floor(Math.random() * 62), r0 = 20 + Math.random() * 200;
            sg.strokeStyle = `rgb(${v},${v},${v})`; sg.beginPath(); sg.moveTo(512 + r0 * Math.cos(a), 512 + r0 * Math.sin(a)); sg.lineTo(512 + 730 * Math.cos(a), 512 + 730 * Math.sin(a)); sg.stroke(); } }
        const burst = () => { const t = new T.CanvasTexture(sc); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; return t; };
        // Rotor: same metal response, stretched along the radial (sunburst) grain.
        const rc2 = document.createElement("canvas"); rc2.width = rc2.height = 512;
        { const rg = rc2.getContext("2d"), d = rg.createImageData(512, 512);
          for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const a2 = Math.atan2(255.5 - y, x - 255.5), i = (y * 512 + x) * 4;
            d.data[i] = 127.5 + 127.5 * Math.cos(a2); d.data[i + 1] = 127.5 + 127.5 * Math.sin(a2); d.data[i + 2] = 255; d.data[i + 3] = 255; }
          rg.putImageData(d, 0, 0); }
        const radialDir = () => { const t = new T.CanvasTexture(rc2); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; return t; };
        if (m.rotorRim) { const rb = burst(); m.rotorRim.color.set(0xd9dce1); Object.assign(m.rotorRim, { roughnessMap: rb, bumpMap: rb, bumpScale: 0.006, anisotropy: 0.8, anisotropyMap: (() => { const t = new T.CanvasTexture(ac); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.colorSpace = T.NoColorSpace; return t; })(), roughness: 0.4, metalness: 1, envMapIntensity: 1.3, needsUpdate: true }); }
        if (m.rotorSteel) { const rb = burst(); Object.assign(m.rotorSteel, { roughnessMap: rb, bumpMap: rb, bumpScale: 0.005, anisotropy: 0.88, anisotropyMap: radialDir(), roughness: 0.36, metalness: 1, envMapIntensity: 1.3, needsUpdate: true }); }
      }
      // Copy the tuned finish onto every structural plate's own material clone.
      for (const p of watch.parts) {
        if (!p.structural || p.id === "mainplate") continue;
        for (const mm of [].concat(p.node.material)) {
          const src = mm.userData?.source;
          if (!src) continue;
          for (const k of ["roughness", "metalness", "anisotropy", "anisotropyMap", "anisotropyRotation", "envMapIntensity", "bumpScale", "roughnessMap", "bumpMap"]) mm[k] = src[k];
          mm.color.copy(src.color); mm.needsUpdate = true;
        }
      }
      // Perlage (overlapping circular graining) on the mainplate and its milled levels.
      {
        const c = document.createElement("canvas"); c.width = c.height = 256;
        const g = c.getContext("2d"); g.fillStyle = "#9a9a9a"; g.fillRect(0, 0, 256, 256);
        const step = 64;
        for (let row = -1; row < 6; row++) for (let col = -1; col < 6; col++) {
          const x = col * step + (row % 2 ? step / 2 : 0), y = row * step * 0.87;
          const grad = g.createRadialGradient(x, y, 2, x, y, step * 0.62);
          grad.addColorStop(0, "#d8d8d8"); grad.addColorStop(0.55, "#a8a8a8"); grad.addColorStop(0.9, "#7a7a7a"); grad.addColorStop(1, "rgba(122,122,122,0)");
          g.fillStyle = grad; g.beginPath(); g.arc(x, y, step * 0.62, 0, Math.PI * 2); g.fill();
          g.strokeStyle = "rgba(80,80,80,.35)"; g.lineWidth = 1; g.beginPath(); g.arc(x, y, step * 0.6, 0, Math.PI * 2); g.stroke();
        }
        const tex = new T.CanvasTexture(c); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.colorSpace = T.NoColorSpace;
        tex.repeat.set(0.85, 0.85); // model units are millimetres: ~1.2 mm graining circles
        const plate = watch.parts.find((p) => p.id === "mainplate")?.node.material;
        if (plate) Object.assign(plate, { roughnessMap: tex, bumpMap: tex, bumpScale: 0.006, roughness: 0.42, anisotropy: 0, needsUpdate: true });
      }
      watch.liftOnTop?.();
      watch.root.traverse((o) => {
        if (!o.isMesh) return;
        const glassy = o.material === m.glass || o.material?.transmission > 0;
        o.castShadow = !glassy && o.material !== m.gold; // 로고 판은 네모난 그림자를 만들지 않게
        o.receiveShadow = !glassy;
      });
    }
    let mode = "assembled",
      explode = 0,
      zoom = 1,
      targetZoom = 1,
      width = 1,
      height = 1;
    let rotation = { x: -0.3, y: 0 },
      target = { ...rotation },
      drag = null,
      visible = true,
      raf = 0,
      last = 0;
    const fitBounds = new T.Box3(), fitSphere = new T.Sphere(), fitCenter = new T.Vector3();
    let framedExplode = -1;
    const epoch = Date.now();
    function setMode(next) {
      mode = next;
      stage.dataset.mode = mode;
      target =
        mode === "assembled" ? { x: -0.3, y: 0 } : { x: -0.22, y: -0.3 }; // exploded: front three-quarter, covers to either side of the open case
      targetZoom = mode === "assembled" ? 1.08 : 1.4;
      stage
        .querySelectorAll("[data-mode]")
        .forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.mode === mode)),
        );
      kick();
    }
    stage
      .querySelectorAll("[data-mode]")
      .forEach((b) =>
        b.addEventListener("click", () => setMode(b.dataset.mode)),
      );
    const speedBtn = stage.querySelector("[data-act=speed]"),
      powerBtn = stage.querySelector("[data-act=power]");
    if (speedBtn)
      speedBtn.addEventListener("click", () => {
        speed = speed === 1 ? 20 : speed === 20 ? 200 : 1;
        speedBtn.textContent = speed === 1 ? "실제 속도" : speed + "배속";
        kick();
      });
    if (powerBtn)
      powerBtn.addEventListener("click", () => {
        const on = sim.state.power === 0;
        if(!on) watch.springDrive.release();
        sim.setPower(on ? 1 : 0);
        if (on) {
          sim.kick(0.6);
          windGoal += Math.PI * 1.5; // 감을 때 래칫 휠과 크라운 휠이 맞물려 돈다
        }
        powerBtn.textContent = on ? "태엽 풀기" : "태엽 감기";
        powerBtn.setAttribute("aria-pressed", String(!on));
        kick();
      });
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
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const mix = reduce ? 1 : Math.min(1, dt * 7);
      explode += (Number(mode === "exploded") - explode) * mix;
      rotation.x += (target.x - rotation.x) * mix;
      rotation.y += (target.y - rotation.y) * mix;
      zoom += (targetZoom - zoom) * mix;
      watch.pose(explode);
      windNow += (windGoal - windNow) * (reduce ? 1 : Math.min(1, dt * 2.2));
      watch.wind(windNow);
      watch.tilt(rotation.x, rotation.y);
      const springState=watch.springDrive.state;
      sim.setBarrelLimit(Math.max(0,springState.arbor-springState.slip));
      sim.setPower(watch.springDrive.power());
      if (!reduce) sim.advance(dt, speed);
      watch.animate((Date.now() - epoch) / 1000, sim);
      rig.position.set(0, 2, -5);
      if (Math.abs(explode - framedExplode) > .002 || framedExplode < 0) {
        rig.rotation.set(0,0,0);
        rig.updateMatrixWorld(true);
        fitBounds.setFromObject(rig).getBoundingSphere(fitSphere);
        fitSphere.center.sub(rig.position);
        framedExplode = explode;
      }
      rig.rotation.set(rotation.x, rotation.y, 0);
      rig.updateMatrixWorld(true);
      fitCenter.copy(fitSphere.center).applyMatrix4(rig.matrixWorld);
      const tangent = Math.tan(camera.fov * Math.PI / 360),
        fitAngle = Math.atan(tangent * Math.min(.8, camera.aspect * .9)),
        distance = fitSphere.radius / Math.sin(fitAngle);
      camera.position.set(fitCenter.x, fitCenter.y, fitCenter.z + distance);
      // Tight clip range around the watch: depth precision ~0.00003 mm instead of ~0.02 mm.
      camera.near = Math.max(1, distance - fitSphere.radius * 1.6);
      camera.far = distance + fitSphere.radius * 1.6;
      camera.lookAt(fitCenter);
      if (!headlight.parent) { camera.add(headlight, headlight.target); headlight.target.position.set(0, 0, -1); if (!camera.parent) scene.add(camera); }
      headlight.intensity = 0.1 * explode;
      rakeLight.intensity = 0.8 * explode;
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
      if (scene.environmentRotation) scene.environmentRotation.y = reduce ? 0 : Math.sin(now * 0.00022) * 0.5; // 반사가 천천히 흐른다
      updateLens();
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
        last = performance.now();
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
    // X-ray lens: in the exploded view a circle around the pointer sees through the solid plates.
    const LENS_R = 55;
    const lensRing = document.createElement("div");
    lensRing.className = "gx-lens";
    lensRing.setAttribute("aria-hidden", "true");
    Object.assign(lensRing.style, { position: "absolute", left: "0", top: "0", width: 2 * LENS_R + "px", height: 2 * LENS_R + "px", borderRadius: "50%", border: "1px solid rgba(255,255,255,.35)", boxShadow: "0 0 0 1px rgba(0,0,0,.25)", pointerEvents: "none", display: "none", zIndex: "2" });
    if (getComputedStyle(stage).position === "static") stage.style.position = "relative";
    stage.appendChild(lensRing);
    let pointer = null;
    const trackLens = (e) => { if (e.pointerType === "touch" && !drag) return; pointer = { x: e.clientX, y: e.clientY }; kick(); };
    canvas.addEventListener("pointermove", trackLens);
    canvas.addEventListener("pointerleave", () => { pointer = null; kick(); });
    function updateLens() {
      // Lens retired: the exploded view now separates the layers instead of seeing through them.
      lensRing.style.display = "none";
      watch.setLens(0, 0, 0);
    }
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      target.y += (e.clientX - drag.x) * 0.008;
      target.x += (e.clientY - drag.y) * 0.008;
      drag.x = e.clientX;
      drag.y = e.clientY;
      kick();
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
      canvas.addEventListener(event, () => {
        drag = null;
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
    stage.gxDebug = { T, watch, scene, renderer, rig, sim, stop() { visible = false; cancelAnimationFrame(raf); raf = 0; } };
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
