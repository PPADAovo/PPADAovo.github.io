import { createWatch } from "./watch-model.mjs";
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
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(30, 1, 0.1, 1000),
      rig = new T.Group();
    scene.add(rig);
    const room = new T.Scene();
    room.background = new T.Color(0x343b45);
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
    panel(70, 120, -70, 20, 60, 2);
    panel(15, 140, 65, 20, 35, 3);
    panel(100, 30, 0, 80, 10, 2);
    panel(70, 80, 0, 0, -80, 1);
    panel(85, 65, 0, 10, 90, 0.95);
    const pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(room, 0.08).texture;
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
    }, 512);
    const dial = texture((g, n) => {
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
    });
    dial.center.set(0.5, 0.5);
    dial.rotation = Math.PI / 2;
    const watch = createWatch(T, { dialMap: dial, brushMap: brush });
    rig.add(watch.root);
    stage.querySelector(".gx-head").innerHTML =
      '<span class="gx-kicker">REFERENCE STUDY / 01</span><b>OYSTER PERPETUAL</b><span class="gx-reference">39 mm · 114300 · CALIBRE 3132</span><p class="gx-count">모델링 부품 <b>' +
      watch.parts.length +
      "</b><small>실물 자료 기반 · 내부 치수는 재구성</small></p>";
    stage.querySelector(".gx-leads").replaceChildren();
    stage.querySelector(".gx-labels").replaceChildren();
    const footer = stage.querySelector(".gx-foot");
    footer.innerHTML =
      '<div class="gx-modes"><button class="gx-assemble active" type="button" aria-pressed="true">완성형</button><button class="gx-toggle" type="button" aria-pressed="false">분해도</button><button class="gx-lay" type="button" aria-pressed="false">부품 펼치기</button></div><div class="gx-tools"><button class="gx-xray" type="button" aria-pressed="false">구조 투명화</button><button class="gx-rear" type="button" aria-pressed="false">뒷면</button><label class="gx-speed">작동 속도 <input type="range" min="0" max="100" value="0" aria-label="무브먼트 작동 속도"><output>×1</output></label></div><span class="gx-help">드래그하여 회전 · 부품을 눌러 확인 · 두 번 눌러 시점 초기화</span>';
    const catalog = document.createElement("div");
    catalog.className = "gx-catalog";
    catalog.setAttribute("aria-label", "부품 계층");
    stage.append(catalog);
    const detail = document.createElement("div");
    detail.className = "gx-detail";
    detail.setAttribute("aria-live", "polite");
    detail.innerHTML =
      "<span>OYSTERSTEEL / DARK RHODIUM</span><b>빛으로 드러나는 표면</b><p>폴리시 베젤, 새틴 브레이슬릿, 방사형 다이얼 결.</p>";
    stage.append(detail);
    const citation = document.createElement("p");
    citation.className = "gx-source";
    citation.innerHTML =
      '114300 / 3132 시각화 연구 · 내부 형상·기어 치형은 추정 재구성 · 구동은 설명용 · 공식 CAD 아님 <a href="https://content.rolex.com/dam/media/brochures/oyster-perpetual/m114300-0004.pdf" target="_blank" rel="noopener">공식 사양 ↗</a> <a href="https://www.youtube.com/watch?v=kxj2gz8BLXc" target="_blank" rel="noopener">3132 분해 자료 ↗</a>';
    stage.after(citation);
    const buttons = {
        assembled: footer.querySelector(".gx-assemble"),
        exploded: footer.querySelector(".gx-toggle"),
        layout: footer.querySelector(".gx-lay"),
      },
      xrayButton = footer.querySelector(".gx-xray"),
      rearButton = footer.querySelector(".gx-rear");
    const selector = document.createElement("div");
    selector.className = "gx-part-picker";
    const partSelect = document.createElement("select");
    partSelect.className = "gx-part-select";
    partSelect.setAttribute("aria-label", "개별 부품 선택");
    const placeholder = new Option("부품 이름으로 찾기", "");
    partSelect.add(placeholder);
    for (const l of watch.layers) {
      const group = document.createElement("optgroup");
      group.label = l.name;
      for (const p of l.parts)
        group.append(new Option(p.name + " · " + p.id, p.id));
      partSelect.append(group);
    }
    const focusButton = document.createElement("button");
    focusButton.type = "button";
    focusButton.className = "gx-focus";
    focusButton.textContent = "부품 확대";
    focusButton.disabled = true;
    selector.append(partSelect, focusButton);
    stage.append(selector);
    partSelect.addEventListener("change", () => {
      const p = watch.parts.find((p) => p.id === partSelect.value);
      if (p) select(p);
    });
    focusButton.addEventListener("click", () => {
      focused = focused ? null : selected;
      focusButton.textContent = focused ? "전체 보기" : "부품 확대";
      kick();
    });
    let focused = null;
    let mode = "assembled",
      explode = 0,
      layout = 0,
      xray = false,
      rear = false,
      selected = null,
      speed = 1,
      clock = 0,
      visible = false,
      raf = 0,
      last = 0,
      width = 1,
      height = 1;
    let rotation = { x: -0.24, y: -0.32 },
      target = { x: -0.24, y: -0.32 },
      drag = null;
    const ray = new T.Raycaster(),
      pointer = new T.Vector2();
    const layerButtons = watch.layers.map((l, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML =
        "<span>" +
        String(i + 1).padStart(2, "0") +
        "</span><b>" +
        l.name +
        "</b><small>" +
        l.parts.length +
        "</small>";
      b.addEventListener("click", () => select(l.parts[0], true));
      catalog.append(b);
      return b;
    });
    function select(p, isLayer = false) {
      selected = p;
      partSelect.value = p.id;
      focusButton.disabled = false;
      if (focused) focused = p;
      detail.classList.add("selected");
      detail.replaceChildren();
      const tag = document.createElement("span"),
        title = document.createElement("b"),
        body = document.createElement("p"),
        layer = watch.layers.find((l) => l.id === p.category);
      tag.textContent = isLayer ? "ASSEMBLY / " + p.category : p.id;
      title.textContent = isLayer ? layer.name : p.name;
      body.textContent = isLayer
        ? layer.parts
            .map((p) => p.name)
            .filter((s, i, a) => a.indexOf(s) === i)
            .join(" · ")
        : p.structural
          ? "실물은 금속입니다. 투명화는 내부를 보기 위한 표시 방식입니다."
          : "실물 부품에 대응하는 개별 모델 · 내부 치수와 배치는 재구성";
      detail.append(tag, title, body);
      layerButtons.forEach((b, i) =>
        b.classList.toggle("active", watch.layers[i].id === p.category),
      );
      kick();
    }
    function inspection(on) {
      xray = on;
      watch.inspect(on);
      xrayButton.setAttribute("aria-pressed", String(on));
      xrayButton.classList.toggle("active", on);
      kick();
    }
    function setMode(next) {
      focused = null;
      focusButton.textContent = "부품 확대";
      mode = next;
      stage.dataset.mode = mode;
      catalog.hidden = mode === "assembled";
      Object.entries(buttons).forEach(([m, b]) => {
        b.classList.toggle("active", m === mode);
        b.setAttribute("aria-pressed", String(m === mode));
      });
      target =
        mode === "assembled"
          ? { x: -0.24, y: rear ? Math.PI - 0.32 : -0.32 }
          : mode === "exploded"
            ? { x: -1.1, y: -0.45 }
            : { x: 0, y: 0 };
      inspection(mode === "exploded");
      if (reduce) {
        explode = mode === "exploded" ? 1 : 0;
        layout = mode === "layout" ? 1 : 0;
        rotation = { ...target };
      }
      kick();
    }
    for (const [m, b] of Object.entries(buttons))
      b.addEventListener("click", () => setMode(m));
    xrayButton.addEventListener("click", () => inspection(!xray));
    rearButton.addEventListener("click", () => {
      rear = !rear;
      rearButton.setAttribute("aria-pressed", String(rear));
      rearButton.textContent = rear ? "앞면" : "뒷면";
      target.y += Math.PI;
      if (reduce) rotation.y = target.y;
      kick();
    });
    const speedInput = footer.querySelector("input"),
      speedOutput = footer.querySelector("output");
    speedInput.addEventListener("input", () => {
      speed =
        Math.round(Math.pow(32, Number(speedInput.value) / 100) * 10) / 10;
      speedOutput.textContent = "×" + speed;
      kick();
    });
    function resize() {
      width = stage.clientWidth;
      height = stage.clientHeight;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      kick();
    }
    function draw(now) {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000 || 0));
      last = now;
      clock += dt;
      const mix = reduce ? 1 : Math.min(1, dt * 5);
      explode += (Number(mode === "exploded") - explode) * mix;
      layout += (Number(mode === "layout") - layout) * mix;
      rotation.x += (target.x - rotation.x) * mix;
      rotation.y += (target.y - rotation.y) * mix;
      watch.pose(explode, layout);
      for (const p of watch.parts) p.node.visible = !focused || p === focused;
      watch.animate(clock, reduce ? 0 : speed);
      watch.setTime(new Date());
      rig.rotation.set(rotation.x, rotation.y, 0);
      const mobile = width < 700,
        span =
          mode === "layout"
            ? mobile
              ? 240
              : 178
            : mode === "exploded"
              ? mobile
                ? 180
                : 160
              : mobile
                ? 200
                : 150,
        needed = Math.max(
          span,
          (mode === "layout" ? 175 : mode === "exploded" ? 92 : 65) /
            camera.aspect,
        );
      camera.position.set(0, 0, needed / (2 * Math.tan(Math.PI / 12)));
      camera.lookAt(0, 0, 0);
      rig.position.set(
        mode === "assembled"
          ? mobile
            ? 0
            : -13
          : mode === "layout"
            ? -20
            : mobile
              ? -7
              : -18,
        mode === "assembled" ? (mobile ? 12 : 7) : mode === "layout" ? 0 : 0,
        0,
      );
      if (focused) {
        rig.updateMatrixWorld(true);
        const b = new T.Box3().setFromObject(focused.node),
          c = b.getCenter(new T.Vector3()),
          size = b.getSize(new T.Vector3());
        const span = Math.max(size.y, size.x / camera.aspect, size.z, 2) * 1.8;
        camera.position
          .copy(c)
          .add(
            new T.Vector3(0, 0, span / (2 * Math.tan(Math.PI / 12)) + size.z),
          );
        camera.lookAt(c);
      }
      renderer.render(scene, camera);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    }
    function kick() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    }
    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      drag = {
        x: e.clientX,
        y: e.clientY,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      canvas.setPointerCapture?.(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (
        !drag.moved &&
        Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 5
      )
        return;
      drag.moved = true;
      target.y += dx * 0.009;
      target.x += dy * 0.009;
      drag.x = e.clientX;
      drag.y = e.clientY;
      if (reduce) rotation = { ...target };
      kick();
    });
    canvas.addEventListener("pointerup", (e) => {
      if (drag && !drag.moved) {
        const r = canvas.getBoundingClientRect();
        pointer.set(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          (-(e.clientY - r.top) / r.height) * 2 + 1,
        );
        ray.setFromCamera(pointer, camera);
        const hit = ray
          .intersectObject(watch.root, true)
          .find((h) => h.object.material.opacity > 0.2);
        if (hit) {
          const p = watch.parts.find(
            (p) => p.id === hit.object.userData.partId,
          );
          if (p) select(p);
        }
      }
      drag = null;
    });
    canvas.addEventListener("pointercancel", () => {
      drag = null;
    });
    canvas.addEventListener("dblclick", () => setMode(mode));
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      visible = false;
      cancelAnimationFrame(raf);
      stage.classList.add("failed");
      stage.querySelector(".gx-fallback").hidden = false;
    });
    new ResizeObserver(resize).observe(stage);
    new IntersectionObserver(
      (es) => {
        visible = es.some((e) => e.isIntersecting);
        if (visible) kick();
        else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 },
    ).observe(stage);
    stage.classList.add("ready");
    setMode("assembled");
    resize();
    stage.gxState = () => ({
      mode,
      prog: explode,
      lay: layout,
      xray,
      total: watch.parts.length,
      speed,
      selected: selected?.id,
      focused: focused?.id ?? null,
      visibleParts: watch.parts.filter((p) => p.node.visible).length,
      layers: watch.layers.map((l) => ({ id: l.id, count: l.parts.length })),
    });
    stage.gxSnap = (p, f = 0, t = -0.32, l = 0) => {
      setMode(l ? "layout" : p ? "exploded" : "assembled");
      explode = p;
      layout = l;
      rotation = target = { x: f, y: t };
      draw(performance.now());
    };
  }
}
