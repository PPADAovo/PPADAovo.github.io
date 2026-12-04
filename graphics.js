import { createWatch } from "./watch-model.mjs?v=114300-4";
const section = document.querySelector("#graphics");
if (section) {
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
    renderer.toneMappingExposure = 0.9;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(30, 1, 0.1, 1000),
      rig = new T.Group();
    scene.add(rig);
    scene.background = new T.Color(0x171c23);
    const room = new T.Scene();
    room.background = new T.Color(0x62666c);
    function panel(w, h, x, y, z, power) {
      const p = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({
          color: new T.Color(0xffffff).multiplyScalar(power),
          side: T.DoubleSide,
        }),
      );
      p.position.set(x, y, z);
      p.lookAt(0, 0, 0);
      room.add(p);
    }
    panel(70, 120, -70, 20, 60, 1.2);
    panel(20, 140, 65, 20, 35, 1.8);
    panel(100, 30, 0, 80, 10, 2);
    panel(70, 80, 0, 0, -80, 1);
    panel(35, 95, -65, 10, 90, 0.8);
    const pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(room, 0.025).texture;
    pm.dispose();
    room.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    scene.add(new T.HemisphereLight(0xe5efff, 0x414447, 0.35));
    const key = new T.DirectionalLight(0xffffff, 0.7);
    key.position.set(-30, 60, 90);
    scene.add(key);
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
    const brush = texture((g, n) => {
      g.fillStyle = "#d0d2d5";
      g.fillRect(0, 0, n, n);
      for (let i = 0; i < 1500; i++) {
        g.strokeStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "30,35,40"},${0.015 + rnd() * 0.035})`;
        const x = rnd() * n;
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, n);
        g.stroke();
      }
    }, 1024);
    const dial = texture((g, n) => {
      g.scale(n / 1024, n / 1024);
      n = 1024;
      g.fillStyle = "#484b4b";
      g.fillRect(0, 0, n, n);
      g.translate(n / 2, n / 2);
      for (let i = 0; i < 4500; i++) {
        const a = rnd() * Math.PI * 2;
        g.strokeStyle = `rgba(${rnd() > 0.5 ? "238,236,219" : "20,23,26"},${0.007 + rnd() * 0.012})`;
        g.lineWidth = 0.45;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * n, Math.sin(a) * n);
        g.stroke();
      }
      for (let i = 0; i < 60; i++) {
        g.save();
        g.rotate((i * Math.PI) / 30);
        g.fillStyle = i % 5 ? "#e6e7df" : "#56bfd6";
        g.fillRect(
          i % 5 ? -1.5 : -5,
          -n / 2 + 30,
          i % 5 ? 3 : 10,
          i % 5 ? 10 : 12,
        );
        g.restore();
      }
      g.textAlign = "center";
      g.fillStyle = "#e9e8e1";
      g.font = "48px Georgia,serif";
      g.fillText("ROLEX", 0, -205);
      g.font = "25px Arial,sans-serif";
      g.fillText("OYSTER PERPETUAL", 0, -170);
      g.font = "13px Arial,sans-serif";
      g.fillText("SUPERLATIVE CHRONOMETER", 0, 180);
      g.fillText("OFFICIALLY CERTIFIED", 0, 201);
      g.font = "11px Arial,sans-serif";
      g.fillText("SWISS MADE", 0, 469);
    }, 2048);
    dial.center.set(0.5, 0.5);
    dial.rotation = Math.PI / 2;
    const watch = createWatch(T, { dialMap: dial, brushMap: brush });
    rig.add(watch.root);
    let mode = "assembled",
      explode = 0,
      zoom = 1,
      targetZoom = 1,
      width = 1,
      height = 1;
    let rotation = { x: -0.32, y: -0.38 },
      target = { ...rotation },
      drag = null,
      visible = true,
      raf = 0,
      last = 0;
    const epoch = Date.now();
    function setMode(next) {
      mode = next;
      stage.dataset.mode = mode;
      target =
        mode === "assembled" ? { x: -0.32, y: -0.38 } : { x: -0.45, y: -0.45 };
      targetZoom = 1;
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
      watch.animate(reduce ? 0 : (Date.now() - epoch) / 1000);
      watch.setTime(new Date());
      watch.tilt(rotation.x, rotation.y);
      rig.rotation.set(rotation.x, rotation.y, -0.08 * (1 - explode));
      rig.position.set(0, 2, -5);
      const span = 104 + explode * 12,
        needed = Math.max(span, (56 + explode * 90) / camera.aspect);
      camera.position.set(0, 0, needed / (2 * Math.tan(Math.PI / 12)) / zoom);
      camera.lookAt(0, 0, -5);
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
    });
  }
}
