import { createWatch } from "./watch-model.mjs?v=ppada-19";
import { createTrainSim } from "./watch-physics.mjs?v=ppada-5";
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
    renderer.toneMapping = T.NeutralToneMapping; // 금속의 밝은 면이 회색으로 죽지 않게
    renderer.toneMappingExposure = 1.0;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(30, 1, 0.1, 1000),
      rig = new T.Group();
    scene.add(rig);
    scene.background = new T.Color(0x171c23);
    // 스튜디오: 위는 밝고 아래는 어두운 둥근 천막 + 넓은 소프트박스 + 검은 가림막.
    // 금속은 "무엇이 비치느냐"로 보인다. 밝은 면이 넓게 깔리고 어두운 띠가 가늘게 끼어야 실물 사진처럼 읽힌다
    const room = new T.Scene();
    function gradient(stops, across = false) {
      const c = document.createElement("canvas");
      c.width = across ? 256 : 4;
      c.height = across ? 4 : 256;
      const g = c.getContext("2d"),
        fill = across ? g.createLinearGradient(0, 0, 256, 0) : g.createLinearGradient(0, 0, 0, 256);
      for (const [at, color] of stops) fill.addColorStop(at, color);
      g.fillStyle = fill;
      g.fillRect(0, 0, c.width, c.height);
      const t = new T.CanvasTexture(c);
      t.colorSpace = T.SRGBColorSpace;
      return t;
    }
    room.add(
      new T.Mesh(
        new T.SphereGeometry(320, 48, 24),
        new T.MeshBasicMaterial({
          side: T.BackSide,
          map: gradient([
            [0, "#ffffff"],
            [0.3, "#dfe3e8"],
            [0.5, "#8d949c"],
            [0.62, "#565c64"],
            [1, "#2b2e33"],
          ]),
        }),
      ),
    );
    function panel(w, h, x, y, z, power, tint = 0xffffff, map = null) {
      const p = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({
          color: new T.Color(tint).multiplyScalar(power),
          map,
          side: T.DoubleSide,
        }),
      );
      p.position.set(x, y, z);
      p.lookAt(0, 0, 0);
      room.add(p);
    }
    const soft = gradient([[0, "#000000"], [0.18, "#ffffff"], [0.82, "#ffffff"], [1, "#000000"]], true);
    panel(190, 120, -30, 150, 60, 3.4, 0xffffff, soft); // 주광: 머리 위의 큰 소프트박스
    panel(80, 170, -150, 30, 70, 2.6, 0xfff8f0, soft); // 왼쪽의 넓은 측면 조명
    panel(26, 180, 150, 20, 50, 3.2, 0xeef4ff, soft); // 오른쪽의 가는 띠 조명(모서리에 선명한 줄)
    panel(120, 80, 20, 40, 190, 1.1, 0xffffff, soft); // 카메라 쪽의 약한 보조광
    panel(120, 90, 0, 20, -180, 1.8, 0xe6eefa, soft); // 뒤쪽 윤곽광
    panel(200, 160, 0, -170, 30, 0.75, 0xdfe6f0, soft); // 바닥 반사판: 아래를 향한 면이 새까맣게 죽지 않게
    panel(60, 150, 95, -10, 120, 0, 0x000000); // 검은 가림막: 유광 면에 어두운 띠를 만들어 형태를 잡는다
    panel(40, 120, -70, -60, 110, 0, 0x000000);
    const pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(room, 0.02, 0.1, 1000).texture;
    scene.environmentIntensity = 1.0;
    pm.dispose();
    room.traverse((o) => {
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    });
    scene.add(new T.HemisphereLight(0xf2f6ff, 0x1c2026, 0.25));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const key = new T.DirectionalLight(0xffffff, 1.1);
    key.position.set(-55, 85, 120);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -70, right: 70, top: 90, bottom: -90, near: 20, far: 380 });
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.12;
    key.shadow.radius = 5;
    scene.add(key, key.target);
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
    // 헤어라인: 세로로 달리는 가는 결. 색 그림과 높이 그림을 같이 써서 결마다 빛이 다르게 걸린다
    const hairline = (g, n, base, light, dark) => {
      g.fillStyle = base;
      g.fillRect(0, 0, n, n);
      for (let i = 0; i < 2600; i++) {
        g.strokeStyle = `rgba(${rnd() > 0.5 ? light : dark},${0.012 + rnd() * 0.035})`;
        g.lineWidth = 0.4 + rnd() * 1.1;
        const x = rnd() * n,
          y = rnd() * n * 0.4,
          len = n * (0.35 + rnd() * 0.65);
        g.beginPath();
        g.moveTo(x, y - n * 0.2);
        g.lineTo(x + (rnd() - 0.5) * 1.5, y + len);
        g.stroke();
      }
    };
    const brush = texture((g, n) => hairline(g, n, "#d6d8db", "255,255,255", "40,44,50"), 1024);
    const brushHeight = texture((g, n) => hairline(g, n, "#808080", "255,255,255", "0,0,0"), 1024);
    brushHeight.colorSpace = T.NoColorSpace;
    for (const t of [brush, brushHeight]) t.wrapS = t.wrapT = T.RepeatWrapping;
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
      g.fillStyle = "rgba(214,232,246,.8)";
      g.font = "12px system-ui,-apple-system,Segoe UI,sans-serif";
      g.fillText("25 JEWELS", 0, 220);
    }, 2048);
    dial.center.set(0.5, 0.5);
    dial.rotation = Math.PI / 2;
    // 로고 그림(색+투명도)과 높이 그림. 높이 그림은 색 보정 없이 값 그대로 읽는다
    const loader = new T.TextureLoader(),
      emblemMap = loader.load("images/ppada-emblem.png?v=1", () => kick()),
      emblemHeight = loader.load("images/ppada-emblem-h.png?v=1", () => kick());
    emblemMap.colorSpace = T.SRGBColorSpace;
    emblemMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const watch = createWatch(T, { dialMap: dial, brushMap: brush, brushHeight, emblemMap, emblemHeight });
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
      // 유광: 거울처럼. 무광: 결에 수직으로 길게 번지는 반사(헤어라인 스틸의 핵심)
      Object.assign(m.polish, { roughness: 0.055, envMapIntensity: 1 });
      m.polish.color.set(0xeceef0);
      for (const s of [m.satin, m.satinTurned].filter(Boolean)) {
        Object.assign(s, { roughness: 0.34, anisotropy: 0.7, envMapIntensity: 1, bumpScale: 0.1 });
        s.color.set(0xd9dbde);
      }
      Object.assign(m.rhodium, { roughness: 0.3, anisotropy: 0.5 });
      if (m.steelWheel) Object.assign(m.steelWheel, { anisotropy: 0.4, envMapIntensity: 1 });
      Object.assign(m.whiteGold, { roughness: 0.2, envMapIntensity: 1.5 }); // 인덱스·로고·바늘: 어느 각도에서도 빛을 받도록 살짝 무광
      Object.assign(m.brass, { roughness: 0.22, anisotropy: 0 });
      m.brass.color.set(0xd2aa58);
      Object.assign(m.ruby, { roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.76, sheen: 0.4 });
      m.ruby.color.set(0xa3103c);
      m.ruby.emissive = new T.Color(0x3a0312);
      Object.assign(m.glass, { specularIntensity: 0.18, envMapIntensity: 0.22, clearcoat: 0.15, clearcoatRoughness: 0 });
      m.lume.emissive = new T.Color(0x20463c);
      watch.root.traverse((o) => {
        if (!o.isMesh) return;
        const glassy = o.material === m.glass || o.material?.transmission > 0;
        o.castShadow = !glassy && o.material !== m.gold && !o.material.alphaMap; // 로고 판은 네모난 그림자를 만들지 않게
        o.receiveShadow = !glassy;
      });
    }
    // 기본 배율: 완성형은 케이스가 화면을 채우도록, 분해도는 펼친 부품이 다 들어오도록
    const baseZoom = { assembled: 1.5, exploded: 1.7 };
    let mode = "assembled",
      explode = 0,
      zoom = baseZoom.assembled,
      targetZoom = baseZoom.assembled,
      width = 1,
      height = 1;
    let rotation = { x: -0.32, y: -0.38 },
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
        mode === "assembled" ? { x: -0.32, y: -0.38 } : { x: -0.42, y: Math.PI - 0.62 };
      targetZoom = baseZoom[mode];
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
      rig.rotation.set(rotation.x, rotation.y, -0.08 * (1 - explode));
      rig.updateMatrixWorld(true);
      fitCenter.copy(fitSphere.center).applyMatrix4(rig.matrixWorld);
      fitCenter.lerp(rig.position, 0.55 * (1 - explode)); // 완성형은 밴드 전체가 아니라 케이스 쪽을 화면 가운데에 둔다
      const tangent = Math.tan(camera.fov * Math.PI / 360),
        fitAngle = Math.atan(tangent * Math.min(.8, camera.aspect * .9)),
        distance = fitSphere.radius / Math.sin(fitAngle);
      camera.position.set(fitCenter.x, fitCenter.y, fitCenter.z + distance);
      camera.lookAt(fitCenter);
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
      if (scene.environmentRotation) scene.environmentRotation.y = reduce ? 0 : Math.sin(now * 0.00022) * 0.5; // 반사가 천천히 흐른다
      renderer.render(scene, camera);
      stage.dataset.zoom = zoom.toFixed(3);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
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
