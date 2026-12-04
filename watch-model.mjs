// Reference-based 114300 / 3132 study. Dimensions are millimetres in the scene.
// External diameter is documented; internal profiles/tooth counts are visual reconstructions.
export function createWatch(
  T,
  { dialMap = null, brushMap = null, rotorMap = null } = {},
) {
  const PI = Math.PI,
    TAU = 2 * PI,
    root = new T.Group(),
    parts = [],
    layers = new Map(),
    moving = [];
  const source =
    "Rolex 114300 brochure / 2015 catalogue; internal geometry reconstructed";
  const metal = (color, roughness, map = null) =>
    new T.MeshStandardMaterial({ color, roughness, metalness: 1, map });
  const mat = {
    polish: metal(0xe4e7eb, 0.14),
    satin: metal(0xc7cbd0, 0.34, brushMap),
    whiteGold: metal(0xe9e6de, 0.18),
    rhodium: metal(0xc4c8cd, 0.32, brushMap),
    brass: metal(0xcdb16f, 0.3),
    dark: metal(0x21252a, 0.45),
    blue: metal(0x224aac, 0.28),
    ruby: new T.MeshPhysicalMaterial({
      color: 0xbc174c,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 1,
    }),
    red: metal(0xa51f46, 0.36),
    lume: new T.MeshStandardMaterial({
      color: 0xe3e8df,
      roughness: 0.65,
      metalness: 0.05,
    }),
    gasket: new T.MeshStandardMaterial({ color: 0x13171b, roughness: 0.85 }),
    glass: new T.MeshPhysicalMaterial({
      color: 0xf1f9ff,
      metalness: 0,
      roughness: 0.05,
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
      side: T.DoubleSide,
      clearcoat: 1,
    }),
  };
  const layerInfo = [
    ["crystal", "サファイア", "사파이어 · 가스켓", 35],
    ["bezel", "bezel", "돔형 베젤", 29],
    ["hands", "hands", "시침 · 분침 · 초침", 23],
    ["dial", "dial", "다크 로듐 다이얼", 17],
    ["keyless", "keyless", "시간 맞춤 · 모션 웍스", 10],
    ["plate", "plate", "메인플레이트 · 보석", 3],
    ["train", "train", "배럴 · 기어열", -5],
    ["balance", "balance", "밸런스 · 탈진기", -10],
    ["bridges", "bridges", "브리지 · Paraflex", -16],
    ["automatic", "automatic", "자동감기 · 리버싱 휠", -23],
    ["rotor", "rotor", "퍼페츄얼 로터", -30],
    ["back", "back", "스크루다운 케이스백", -38],
    ["case", "case", "케이스 · Twinlock 용두", 0],
    ["bracelet", "bracelet", "Oyster 브레이슬릿", 0],
  ];
  for (const [id, , name, offset] of layerInfo) {
    const node = new T.Group();
    node.name = id;
    root.add(node);
    layers.set(id, { id, name, offset, node, parts: [] });
  }
  const shape = (pts) => {
    const s = new T.Shape();
    pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    s.closePath();
    return s;
  };
  function extrude(s, h, bevel = 0.05) {
    return new T.ExtrudeGeometry(s, {
      depth: h,
      steps: 1,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: 48,
    });
  }
  function disk(r, h) {
    const g = new T.CylinderGeometry(r, r, h, 64);
    g.rotateX(PI / 2);
    return g;
  }
  function annulus(ro, ri, h) {
    const s = new T.Shape();
    s.absarc(0, 0, ro, 0, TAU, false);
    const hole = new T.Path();
    hole.absarc(0, 0, ri, 0, TAU, true);
    s.holes.push(hole);
    return extrude(s, h, 0.025);
  }
  function rounded(w, h, r = 0.4) {
    const s = new T.Shape(),
      x = -w / 2,
      y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function lathe(points) {
    const g = new T.LatheGeometry(
      points.map(([r, z]) => new T.Vector2(r, z)),
      128,
    );
    g.rotateX(PI / 2);
    return g;
  }
  function part(
    id,
    name,
    category,
    geometry,
    material,
    x = 0,
    y = 0,
    z = 0,
    structural = false,
  ) {
    if (material.map && geometry.type === "ExtrudeGeometry") {
      geometry.computeBoundingBox();
      const b = geometry.boundingBox,
        pos = geometry.attributes.position,
        uv = geometry.attributes.uv;
      for (let i = 0; i < uv.count; i++)
        uv.setXY(
          i,
          (pos.getX(i) - b.min.x) / (b.max.x - b.min.x || 1),
          (pos.getY(i) - b.min.y) / (b.max.y - b.min.y || 1),
        );
      uv.needsUpdate = true;
    }
    const node = new T.Mesh(geometry, structural ? material.clone() : material);
    node.position.set(x, y, z);
    node.name = id;
    node.userData.partId = id;
    layers.get(category).node.add(node);
    const p = {
      id,
      name,
      category,
      node,
      source,
      structural,
      home: node.position.clone(),
    };
    if (structural) {
      p.outline = new T.LineSegments(
        new T.EdgesGeometry(geometry, 28),
        new T.LineBasicMaterial({
          color: 0x9bafba,
          transparent: true,
          opacity: 0.38,
          depthWrite: false,
        }),
      );
      p.outline.raycast = () => {};
      p.outline.visible = false;
      node.add(p.outline);
    }
    parts.push(p);
    layers.get(category).parts.push(p);
    return node;
  }
  const ring = (id, name, c, ro, ri, h, m, x, y, z, structural = false) =>
    part(id, name, c, annulus(ro, ri, h), m, x, y, z, structural);
  function screw(id, c, x, y, z, r = 0.42) {
    const s = new T.Shape();
    s.absarc(0, 0, r, 0, TAU, false);
    const a = 0.075;
    const h = new T.Path();
    h.moveTo(-r * 0.78, -a);
    h.lineTo(-r * 0.78, a);
    h.lineTo(r * 0.78, a);
    h.lineTo(r * 0.78, -a);
    h.closePath();
    s.holes.push(h);
    return part(
      id,
      "홈붙이 고정 나사",
      c,
      extrude(s, 0.22, 0.025),
      mat.polish,
      x,
      y,
      z,
    );
  }
  function jewel(id, c, x, y, z, r = 0.36) {
    return ring(
      id,
      "합성 루비 베어링",
      c,
      r,
      r * 0.28,
      0.12,
      mat.ruby,
      x,
      y,
      z,
    );
  }
  function gearGeometry(r, n, spokes = 5) {
    const s = new T.Shape(),
      pitch = TAU / n,
      depth = Math.min(0.24, r * 0.1);
    for (let i = 0; i < n; i++) {
      [
        [-0.5, r - depth],
        [-0.3, r - depth],
        [-0.21, r + 0.12],
        [0.21, r + 0.12],
        [0.3, r - depth],
        [0.5, r - depth],
      ].forEach(([f, rr], j) => {
        const a = (i + f) * pitch,
          x = Math.cos(a) * rr,
          y = Math.sin(a) * rr;
        i || j ? s.lineTo(x, y) : s.moveTo(x, y);
      });
    }
    s.closePath();
    if (spokes) {
      for (let i = 0; i < spokes; i++) {
        const a = (i * TAU) / spokes + 0.16,
          b = ((i + 1) * TAU) / spokes - 0.16,
          h = new T.Path();
        h.absarc(0, 0, r * 0.74, a, b, false);
        h.absarc(0, 0, r * 0.26, b - 0.12, a + 0.12, true);
        h.closePath();
        s.holes.push(h);
      }
    }
    return extrude(s, 0.18, 0.018);
  }
  function wheel(
    id,
    name,
    c,
    x,
    y,
    z,
    r,
    n,
    spokes = 5,
    m = mat.brass,
    rate = 1,
  ) {
    const w = part(id, name, c, gearGeometry(r, n, spokes), m, x, y, z);
    moving.push({ node: w, rate });
    part(id + "-arbor", name + " 축", c, disk(0.16, 1.3), mat.polish, x, y, z);
    return w;
  }
  // Oyster monobloc case: round shoulder, polished side, satin lug tops. No crown guards.
  part(
    "middle-case",
    "Oyster 미들 케이스",
    "case",
    lathe([
      [15.8, -4],
      [18.1, -4],
      [19.05, -3.2],
      [19.5, -0.5],
      [19.3, 2],
      [18.6, 3],
      [16, 3],
      [15.8, -4],
    ]),
    mat.polish,
  );
  for (const sign of [-1, 1])
    for (const side of [-1, 1]) {
      const s = new T.Shape();
      s.moveTo(9.7, 14);
      s.bezierCurveTo(13, 13.7, 15.5, 12.8, 16, 12);
      s.bezierCurveTo(15.3, 17, 13.2, 20, 11.9, 23);
      s.lineTo(9.75, 22.6);
      s.bezierCurveTo(10.1, 19.5, 10.1, 16.8, 9.7, 14);
      const g = extrude(s, 3, 0.3);
      g.scale(side, sign, 1);
      part(
        `lug-${sign}-${side}`,
        "곡면 러그",
        "case",
        g,
        mat.satin,
        0,
        0,
        -1.6,
      );
    }
  part(
    "bezel",
    "폴리시 돔형 베젤",
    "bezel",
    lathe([
      [16, 2.7],
      [18.6, 2.7],
      [18.75, 3.1],
      [18.65, 3.45],
      [18.2, 4.05],
      [17.4, 4.6],
      [16.25, 4.8],
      [16, 4.55],
      [16, 2.7],
    ]),
    mat.polish,
  );
  ring(
    "rehaut",
    "내측 리하우트",
    "case",
    16.2,
    15.6,
    1.1,
    mat.polish,
    0,
    0,
    2.5,
  );
  part(
    "sapphire",
    "사파이어 크리스털",
    "crystal",
    disk(16.1, 0.65),
    mat.glass,
    0,
    0,
    4.55,
  );
  ring(
    "crystal-gasket",
    "크리스털 가스켓",
    "crystal",
    16.2,
    15.95,
    0.35,
    mat.gasket,
    0,
    0,
    3.9,
  );
  // Solid screw-down caseback. Inspection opacity is an explicit display option.
  part(
    "caseback",
    "솔리드 스크루다운 케이스백",
    "back",
    lathe([
      [0, -5.5],
      [12, -5.5],
      [14, -5.3],
      [15.5, -4.7],
      [16.2, -4],
      [16.2, -3.6],
      [0, -3.6],
    ]),
    mat.satin,
    0,
    0,
    0,
    true,
  );
  const rim = part(
    "caseback-grip",
    "케이스백 공구 결합 테두리",
    "back",
    gearGeometry(15.4, 120, 0),
    mat.satin,
    0,
    0,
    -4.7,
    true,
  );
  // central disk is part of the solid back, not an exhibition window
  ring(
    "back-gasket",
    "케이스백 O링",
    "back",
    15.7,
    15.35,
    0.25,
    mat.gasket,
    0,
    0,
    -3.75,
  );
  const crown = part(
    "crown",
    "Twinlock 스크루다운 용두",
    "case",
    gearGeometry(2.65, 32, 0),
    mat.polish,
    21.2,
    0,
    0,
  );
  crown.rotation.y = PI / 2;
  crown.scale.z = 10;
  const cap = part(
    "crown-cap",
    "용두 끝면",
    "case",
    disk(2.4, 0.25),
    mat.polish,
    23.1,
    0,
    0,
  );
  cap.rotation.y = PI / 2;
  const tube = part(
    "crown-tube",
    "용두 튜브",
    "case",
    disk(1.05, 2.5),
    mat.satin,
    19.5,
    0,
    0,
  );
  tube.rotation.y = PI / 2;
  const stem = part(
    "stem",
    "와인딩 스템",
    "keyless",
    disk(0.3, 12),
    mat.polish,
    13.5,
    0,
    0.5,
  );
  stem.rotation.y = PI / 2;
  // Three-piece solid links: three separate machined components per row, plus pin.
  for (const sign of [-1, 1]) {
    const bar = part(
      "springbar-" + sign,
      "스프링 바",
      "bracelet",
      disk(0.32, 19.3),
      mat.polish,
      0,
      sign * 21,
      -0.7,
    );
    bar.rotation.y = PI / 2;
    for (let row = 0; row < 7; row++) {
      const width = 19.8 - row * 0.43,
        cy = sign * (22 + row * 4.45),
        cz = -0.8 - Math.pow(row / 6, 2) * 4;
      for (let col = -1; col <= 1; col++) {
        const w = col === 0 ? width * 0.4 : width * 0.29,
          x = col * (width * 0.355);
        const geo = extrude(rounded(w, 4.1, 0.55), 2.1, 0.28),
          positions = geo.attributes.position,
          normals = geo.attributes.normal;
        for (let j = 0; j < positions.count; j++) {
          const x = positions.getX(j),
            z = positions.getZ(j);
          positions.setZ(j, z + 0.35 * (1 - Math.pow(x / (w / 2), 2)));
          if (normals.getZ(j) > 0.99) {
            const n = new T.Vector3((0.7 * x) / (w / 2) ** 2, 0, 1).normalize();
            normals.setXYZ(j, n.x, n.y, n.z);
          }
        }
        const ln = part(
          `link-${sign}-${row}-${col}`,
          `${sign > 0 ? "12" : "6"}시 브레이슬릿 ${row + 1}열 ${col === 0 ? "중앙" : "측면"} 링크`,
          "bracelet",
          geo,
          mat.satin,
          x,
          cy,
          cz,
        );
        ln.rotation.x = sign * row * 0.055;
      }
      const pin = part(
        `link-pin-${sign}-${row}`,
        "브레이슬릿 연결 핀",
        "bracelet",
        disk(0.19, width - 0.3),
        mat.polish,
        0,
        cy,
        cz + 0.9,
      );
      pin.rotation.y = PI / 2;
    }
  }
  part(
    "clasp-cover",
    "Oysterclasp 커버",
    "bracelet",
    extrude(rounded(15.5, 9, 0.8), 1.1, 0.2),
    mat.satin,
    0,
    -55,
    -6,
  );
  part(
    "clasp-blade",
    "접이식 버클 블레이드",
    "bracelet",
    extrude(rounded(12, 8, 0.7), 0.45, 0.1),
    mat.polish,
    0,
    -55,
    -7,
  );
  // Applied dial furniture. Only 3/6/9 markers have luminous centres on the 2015 rhodium dial.
  const dm = new T.MeshStandardMaterial({
    color: 0x9c9fa0,
    metalness: 0.65,
    roughness: 0.44,
    map: dialMap,
  });
  const dialNode = part(
    "dial",
    "다크 로듐 선레이 다이얼",
    "dial",
    disk(15.6, 0.35),
    dm,
    0,
    0,
    2.9,
  );
  const blueInk = new T.MeshStandardMaterial({
    color: 0x32b1d3,
    roughness: 0.6,
    metalness: 0,
  });
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12,
      m = new T.Mesh(new T.BoxGeometry(0.42, 0.45, 0.015), blueInk);
    m.position.set(Math.sin(a) * 14.55, Math.cos(a) * 14.55, 0.2);
    m.rotation.z = -a;
    m.userData.partId = "dial";
    dialNode.add(m);
  }
  for (let i = 1; i < 12; i++) {
    const a = (i * TAU) / 12,
      w = i % 3 === 0 ? 1.5 : 1.0,
      len = i % 3 === 0 ? 3.7 : 3.1;
    const mark = part(
      "index-" + i,
      `${i}시 화이트골드 인덱스`,
      "dial",
      extrude(rounded(w, len, 0.08), 0.3, 0.07),
      mat.whiteGold,
      Math.sin(a) * 12.65,
      Math.cos(a) * 12.65,
      3.15,
    );
    mark.rotation.z = -a;
    if (i % 3 === 0) {
      const lume = part(
        "index-lume-" + i,
        `${i}시 야광 인레이`,
        "dial",
        extrude(rounded(w * 0.52, len * 0.76, 0.04), 0.03, 0.01),
        mat.lume,
        Math.sin(a) * 12.65,
        Math.cos(a) * 12.65,
        3.51,
      );
      lume.rotation.z = -a;
    }
  }
  // Raised coronet as a single emblem with five tapered points.
  const coronet = shape([
    [-1.2, 0],
    [-1.75, 2],
    [-0.8, 0.7],
    [-0.85, 2.5],
    [-0.25, 0.8],
    [0, 2.8],
    [0.25, 0.8],
    [0.85, 2.5],
    [0.8, 0.7],
    [1.75, 2],
    [1.2, 0],
  ]);
  part(
    "dial-coronet",
    "12시 왕관 엠블럼",
    "dial",
    extrude(coronet, 0.2, 0.04),
    mat.whiteGold,
    0,
    11.15,
    3.2,
  );
  const hands = {};
  for (const [id, len, width, z] of [
    ["hour", 8.5, 0.95, 3.65],
    ["minute", 12.3, 0.7, 3.95],
    ["second", 14.1, 0.16, 4.2],
  ]) {
    const pivot = new T.Group();
    pivot.position.z = z;
    layers.get("hands").node.add(pivot);
    const s =
      id === "second"
        ? shape([
            [-0.08, -3],
            [0.08, -3],
            [0.09, len - 0.3],
            [0, len],
            [-0.09, len - 0.3],
          ])
        : shape([
            [-width / 2, -1.25],
            [width / 2, -1.25],
            [width / 2, len - 0.4],
            [width * 0.25, len],
            [-width * 0.25, len],
            [-width / 2, len - 0.4],
          ]);
    const hand = part(
      id + "-hand",
      { hour: "시침", minute: "분침", second: "초침" }[id],
      "hands",
      extrude(s, 0.1, 0.025),
      mat.whiteGold,
      0,
      0,
      0,
    );
    pivot.add(hand);
    if (id !== "second") {
      const inlay = part(
        id + "-lume",
        "바늘 야광 인레이",
        "hands",
        extrude(rounded(width * 0.46, len - 2, 0.05), 0.02, 0.005),
        mat.lume,
        0,
        len / 2,
        0.13,
      );
      pivot.add(inlay);
    }
    hands[id] = pivot;
  }
  part(
    "hand-cap",
    "바늘 중심 캡",
    "hands",
    disk(0.63, 0.25),
    mat.polish,
    0,
    0,
    4.3,
  );
  // Movement layout, reconstructed from 31xx photographs. No date wheel.
  const main = new T.Shape();
  main.absarc(0, 0, 14.1, 0, TAU, false);
  const pivots = [
    [-6.2, 5.5, 4.55],
    [0, 0, 3.7],
    [4.85, 3.1, 2.8],
    [7, -1.2, 2.4],
    [3.7, -5.7, 1.65],
    [-1.3, -7.1, 0.5],
    [-6.5, -6.5, 4.4],
  ];
  for (const [x, y] of pivots) {
    const h = new T.Path();
    h.absarc(x, y, 0.65, 0, TAU, true);
    main.holes.push(h);
  }
  part(
    "mainplate",
    "메인플레이트",
    "plate",
    extrude(main, 0.55, 0.08),
    mat.rhodium,
    0,
    0,
    0.9,
    true,
  );
  ring(
    "movement-ring",
    "무브먼트 고정 링",
    "plate",
    15,
    14.25,
    0.65,
    mat.satin,
    0,
    0,
    0.1,
    true,
  );
  for (const [i, x, y] of [
    [0, -13, 2],
    [1, 12, -5],
  ]) {
    part(
      "clamp-" + i,
      "케이싱 클램프",
      "plate",
      extrude(rounded(2.4, 1, 0.15), 0.2, 0.03),
      mat.polish,
      x,
      y,
      0.6,
    );
    screw("clamp-screw-" + i, "plate", x, y, 0.9);
  }
  // Dial-side setting mechanism and motion works.
  wheel(
    "hour-wheel",
    "아워 휠",
    "keyless",
    0,
    0,
    1.55,
    2.4,
    40,
    4,
    mat.brass,
    1 / 720,
  );
  wheel(
    "minute-wheel",
    "미닛 휠",
    "keyless",
    3.4,
    0,
    1.7,
    1.4,
    30,
    3,
    mat.brass,
    -1 / 60,
  );
  ring(
    "cannon-pinion",
    "캐넌 피니언",
    "keyless",
    0.55,
    0.23,
    1.5,
    mat.polish,
    0,
    0,
    1.3,
  );
  for (const [id, x, r] of [
    ["sliding-pinion", 9.6, 0.65],
    ["winding-pinion", 11.2, 0.8],
  ]) {
    const n = part(
      id,
      id === "sliding-pinion" ? "슬라이딩 피니언" : "와인딩 피니언",
      "keyless",
      gearGeometry(r, 12, 0),
      mat.polish,
      x,
      0,
      1.2,
    );
    n.rotation.y = PI / 2;
    n.scale.z = 3;
  }
  part(
    "setting-lever",
    "세팅 레버",
    "keyless",
    extrude(
      shape([
        [7, 1],
        [11, 1],
        [11.4, 2.5],
        [10.2, 3],
        [8.8, 1.9],
        [7, 1.7],
      ]),
      0.18,
    ),
    mat.polish,
    0,
    0,
    1.4,
  );
  part(
    "yoke",
    "요크",
    "keyless",
    extrude(
      shape([
        [8, -1],
        [9.7, -1],
        [10.7, -2.5],
        [10, -3],
        [9, -1.8],
        [8, -1.7],
      ]),
      0.18,
    ),
    mat.polish,
    0,
    0,
    1.4,
  );
  part(
    "setting-jumper",
    "세팅 레버 점퍼",
    "keyless",
    extrude(
      shape([
        [5, 2],
        [6, 2],
        [7, 5],
        [11, 5],
        [11, 5.4],
        [6.5, 5.4],
      ]),
      0.16,
    ),
    mat.rhodium,
    0,
    0,
    1.5,
  );
  [
    [8, 2],
    [10, -2],
    [6, 3],
  ].forEach(([x, y], i) =>
    screw("setting-screw-" + i, "keyless", x, y, 1.8, 0.3),
  );
  // Barrel with steel spring and separated lid; spring is not the blue balance hairspring.
  ring(
    "barrel-drum",
    "배럴 드럼",
    "train",
    4.5,
    4.1,
    0.95,
    mat.brass,
    -6.2,
    5.5,
    -0.8,
  );
  wheel(
    "barrel-wheel",
    "배럴 기어",
    "train",
    -6.2,
    5.5,
    -0.8,
    4.55,
    80,
    0,
    mat.brass,
    1 / 28800,
  );
  function spiral(r0, r1, turns, z, tube) {
    const pts = Array.from({ length: 360 }, (_, i) => {
      const t = i / 359,
        a = t * TAU * turns,
        r = r0 + (r1 - r0) * t;
      return new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, z);
    });
    return new T.TubeGeometry(new T.CatmullRomCurve3(pts), 720, tube, 4, false);
  }
  part(
    "mainspring",
    "배럴 메인스프링",
    "train",
    spiral(0.5, 3.9, 10, 0, 0.055),
    mat.satin,
    -6.2,
    5.5,
    -0.3,
  );
  part(
    "barrel-cover",
    "배럴 커버",
    "train",
    disk(4.12, 0.15),
    mat.brass,
    -6.2,
    5.5,
    0.3,
    true,
  );
  for (const [id, name, x, y, z, r, n, rate] of [
    ["centre", "센터 휠", 0, 0, -0.6, 3.7, 64, 1 / 3600],
    ["third", "3번 휠", 4.85, 3.1, -0.8, 2.8, 60, -1 / 450],
    ["fourth", "4번 휠", 7, -1.2, -1, 2.4, 60, 1 / 60],
    ["escape", "이스케이프 휠", 3.7, -5.7, -1.2, 1.65, 15, -8 / 30],
  ]) {
    wheel(
      id,
      name,
      "train",
      x,
      y,
      z,
      r,
      n,
      5,
      id === "escape" ? mat.polish : mat.brass,
      rate,
    );
    const pinion = part(
      id + "-pinion",
      name + " 피니언",
      "train",
      gearGeometry(0.55, 10, 0),
      mat.polish,
      x,
      y,
      z + 0.4,
    );
    moving.push({ node: pinion, rate });
  }
  part(
    "pallet-fork",
    "팔레트 포크",
    "balance",
    extrude(
      shape([
        [-0.35, -0.2],
        [1, -0.3],
        [2.2, 1.2],
        [2.6, 1],
        [1.5, -0.5],
        [2.2, -1.3],
        [1.9, -1.5],
        [0.8, -0.65],
        [-0.35, -0.65],
      ]),
      0.18,
    ),
    mat.polish,
    -1.3,
    -7.1,
    -1.3,
  );
  [
    [0.9, -5.9],
    [0.6, -8.4],
  ].forEach(([x, y], i) =>
    part(
      "pallet-stone-" + i,
      "팔레트 루비",
      "balance",
      new T.BoxGeometry(0.6, 0.3, 0.2),
      mat.ruby,
      x,
      y,
      -1.2,
    ),
  );
  const balancePivot = new T.Group();
  balancePivot.position.set(-6.5, -6.5, -1.2);
  layers.get("balance").node.add(balancePivot);
  const bw = ring(
    "balance-wheel",
    "프리스프렁 밸런스 휠",
    "balance",
    4.4,
    4.05,
    0.24,
    mat.brass,
    0,
    0,
    0,
  );
  balancePivot.add(bw);
  for (let i = 0; i < 2; i++) {
    const arm = part(
      "balance-arm-" + i,
      "밸런스 암",
      "balance",
      new T.BoxGeometry(8.2, 0.32, 0.2),
      mat.brass,
      0,
      0,
      0,
    );
    arm.rotation.z = (i * PI) / 2;
    balancePivot.add(arm);
  }
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.5) * PI) / 2;
    const nut = part(
      "microstella-" + i,
      "Microstella 조정 너트",
      "balance",
      disk(0.27, 0.35),
      mat.brass,
      Math.cos(a) * 3.85,
      Math.sin(a) * 3.85,
      0.15,
    );
    balancePivot.add(nut);
  }
  const hairspring = part(
    "parachrom",
    "파란 Parachrom 헤어스프링",
    "balance",
    spiral(0.5, 3.2, 9.5, 0, 0.035),
    mat.blue,
    0,
    0,
    0.45,
  );
  balancePivot.add(hairspring);
  part(
    "balance-staff",
    "밸런스 스태프",
    "balance",
    disk(0.18, 1.8),
    mat.polish,
    -6.5,
    -6.5,
    -1.1,
  );
  // Broad structural bridges preserve their silhouette; transparency reveals what they support.
  const bridges = [
    [
      "barrel-bridge",
      "배럴 브리지",
      [
        [-12, 2],
        [-11, 9],
        [-7, 12],
        [-1, 12],
        [1, 9],
        [-2, 6],
        [-3, 1],
      ],
      -1.65,
    ],
    [
      "train-bridge",
      "기어열 브리지",
      [
        [0, 10],
        [6, 11],
        [11, 7],
        [12, 0],
        [9, -5],
        [5, -7],
        [2, -5],
        [3, -1],
        [-1, 2],
      ],
      -1.9,
    ],
    [
      "balance-bridge",
      "양단 고정 밸런스 브리지",
      [
        [-12, -5],
        [-11, -4],
        [-3, -7],
        [-2, -9],
        [-4, -9],
        [-11, -6],
      ],
      -2.1,
    ],
    [
      "pallet-bridge",
      "팔레트 브리지",
      [
        [-2, -5],
        [1, -5],
        [2, -8],
        [-2, -9],
      ],
      -1.8,
    ],
  ];
  for (const [id, name, pts, z] of bridges)
    part(
      id,
      name,
      "bridges",
      extrude(shape(pts), 0.55, 0.12),
      mat.rhodium,
      0,
      0,
      z,
      true,
    );
  [
    [-10, 7],
    [-2, 10],
    [9, 6],
    [10, -2],
    [-11, -5],
    [-3, -8],
    [0, -6],
  ].forEach(([x, y], i) =>
    screw("bridge-screw-" + i, "bridges", x, y, -2.2, 0.5),
  );
  // Explicit jewel locations; 31 represented ruby components, including two pallet stones.
  const bearings = pivots.slice(0, 6).map(([x, y]) => [x, y]);
  let ji = 0;
  for (const z of [0.8, -2.3])
    for (const [x, y] of bearings)
      jewel("jewel-" + ji++, "plate", x, y, z, 0.35);
  for (const [x, y, z] of [
    [-6.5, -6.5, -2.45],
    [-6.5, -6.5, 0.85],
    [-6.5, -6.5, -2.65],
    [-6.5, -6.5, 1],
    [4, 6, -2.7],
    [8, 5, -2.7],
    [2, 8, -2.7],
    [4, 6, -3],
    [8, 5, -3],
    [2, 8, -3],
    [9, 1, 1.6],
    [8, 2, 1.6],
    [0, 0, 1.8],
    [3.4, 0, 1.8],
    [7, -1.2, 0.5],
    [3.7, -5.7, 0.5],
    [0, 0, -3],
  ])
    jewel("jewel-" + ji++, "automatic", x, y, z, 0.28);
  for (let i = 0; i < 2; i++) {
    const clip = part(
      "paraflex-" + i,
      "Paraflex 충격흡수 스프링",
      "bridges",
      extrude(
        shape([
          [-0.9, -0.7],
          [-0.9, 0.7],
          [-0.4, 1],
          [0.8, 0.7],
          [1, 0],
          [0.8, -0.7],
          [-0.4, -1],
          [-0.6, -0.65],
          [0.5, -0.45],
          [0.65, 0],
          [0.5, 0.45],
          [-0.5, 0.5],
          [-0.6, -0.6],
        ]),
        0.08,
        0.02,
      ),
      mat.polish,
      -6.5,
      -6.5,
      i ? -2.6 : 1.1,
    );
  }
  part(
    "automatic-bridge",
    "자동감기 모듈 브리지",
    "automatic",
    extrude(
      shape([
        [-2, 3],
        [1, 10],
        [7, 10],
        [11, 5],
        [9, 2],
        [4, 1],
      ]),
      0.45,
      0.1,
    ),
    mat.rhodium,
    0,
    0,
    -2.7,
    true,
  );
  wheel(
    "reverser-a",
    "리버싱 휠 A",
    "automatic",
    4,
    6,
    -2.85,
    2,
    32,
    0,
    mat.red,
    0.06,
  );
  wheel(
    "reverser-b",
    "리버싱 휠 B",
    "automatic",
    8,
    5,
    -2.85,
    2,
    32,
    0,
    mat.red,
    -0.06,
  );
  wheel(
    "reduction-wheel",
    "자동감기 감속 휠",
    "automatic",
    2,
    8,
    -2.9,
    1.4,
    24,
    4,
    mat.brass,
    0.025,
  );
  wheel(
    "ratchet-wheel",
    "래칫 휠",
    "automatic",
    -6.2,
    5.5,
    -2.1,
    2.7,
    48,
    0,
    mat.polish,
    0.005,
  );
  wheel(
    "crown-wheel",
    "크라운 휠",
    "automatic",
    -2,
    7,
    -2.1,
    1.7,
    30,
    0,
    mat.polish,
    -0.008,
  );
  part(
    "click",
    "클릭",
    "automatic",
    extrude(
      shape([
        [-9, 6],
        [-8, 7],
        [-7.5, 7.2],
        [-8, 7.6],
        [-9.5, 7],
      ]),
      0.18,
    ),
    mat.polish,
    0,
    0,
    -2.3,
  );
  [
    [0, 7],
    [9, 4],
    [-6.2, 5.5],
    [-2, 7],
  ].forEach(([x, y], i) =>
    screw("automatic-screw-" + i, "automatic", x, y, -3, 0.35),
  );
  const rotorPivot = new T.Group();
  rotorPivot.position.z = -3.35;
  layers.get("rotor").node.add(rotorPivot);
  const rs = new T.Shape();
  rs.absarc(0, 0, 12.8, PI - 0.12, TAU + 0.12, false);
  rs.absarc(0, 0, 9.25, TAU + 0.12, PI - 0.12, true);
  rs.closePath();
  const rotor = part(
    "rotor-weight",
    "로터 외곽 중량 추",
    "rotor",
    extrude(rs, 0.75, 0.1),
    mat.satin,
  );
  rotorPivot.add(rotor);
  const web = new T.Shape();
  web.absarc(0, 0, 9.35, 0, TAU, false);
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6 + 0.12,
      b = ((i + 1) * TAU) / 6 - 0.12,
      h = new T.Path();
    h.absarc(0, 0, 7.8, a, b, false);
    h.absarc(0, 0, 6.5, b, a, true);
    h.closePath();
    web.holes.push(h);
  }
  const bore = new T.Path();
  bore.absarc(0, 0, 0.7, 0, TAU, true);
  web.holes.push(bore);
  const rotorWeb = part(
    "rotor-web",
    "로터 중앙 슬롯 플레이트",
    "rotor",
    extrude(web, 0.28, 0.035),
    rotorMap ? metal(0xc9cdd0, 0.32, rotorMap) : mat.rhodium,
  );
  rotorPivot.add(rotorWeb);
  const axle = part("rotor-axle", "로터 축", "rotor", disk(1.2, 1), mat.polish);
  rotorPivot.add(axle);
  const rscrew = screw("rotor-screw", "rotor", 0, 0, -0.65, 0.6);
  rotorPivot.add(rscrew);
  const palletPivot = new T.Group();
  palletPivot.position.set(-1.3, -7.1, -1.3);
  layers.get("balance").node.add(palletPivot);
  root.updateMatrixWorld(true);
  for (const p of parts.filter(
    (p) => p.id === "pallet-fork" || p.id.startsWith("pallet-stone-"),
  ))
    palletPivot.attach(p.node);
  // Lugs are machined into the monobloc middle case, not four extra physical parts.
  const middle = parts.find((p) => p.id === "middle-case"),
    caseAssembly = new T.Group();
  caseAssembly.name = "middle-case";
  layers.get("case").node.add(caseAssembly);
  caseAssembly.add(middle.node);
  middle.node = caseAssembly;
  for (const p of parts.filter((p) => p.id.startsWith("lug-"))) {
    p.node.userData.partId = "middle-case";
    caseAssembly.add(p.node);
    parts.splice(parts.indexOf(p), 1);
    const list = layers.get("case").parts;
    list.splice(list.indexOf(p), 1);
  }
  // Store transforms only after reparenting has established the final assembly hierarchy.
  for (const p of parts) {
    p.home = p.node.position.clone();
    p.rotation = p.node.rotation.clone();
  }
  const categories = [...layers.values()];
  // Workbench slots are sized from actual category bounds; no overlapping hardcoded grids.
  root.updateMatrixWorld(true);
  let cursor = 0;
  const gap = 8;
  for (const l of categories) {
    const b = new T.Box3().setFromObject(l.node);
    l.bounds = b;
    l.center = b.getCenter(new T.Vector3());
    l.size = b.getSize(new T.Vector3());
  }
  const shell = layers.get("case"),
    bracelet = layers.get("bracelet");
  shell.layout = new T.Vector3(-57, 0, 0);
  bracelet.layout = new T.Vector3(-57, 0, 0);
  const rest = categories.filter((l) => !["case", "bracelet"].includes(l.id));
  let row = 0,
    col = 0;
  for (const l of rest) {
    l.layout = new T.Vector3(-12 + col * 38, 36 - row * 36, 0);
    col++;
    if (col === 4) {
      col = 0;
      row++;
    }
  }
  function pose(explode = 0, layout = 0) {
    explode = Math.max(0, Math.min(1, explode));
    layout = Math.max(0, Math.min(1, layout));
    for (const l of categories) {
      l.node.position.set(
        l.layout.x * layout -
          (["case", "bracelet"].includes(l.id)
            ? 24 * explode * (1 - layout)
            : 0),
        l.layout.y * layout,
        l.offset * explode * (1 - layout) - l.center.z * layout,
      );
    }
    for (const p of parts) {
      p.node.position.copy(p.home);
      if (p.id === "barrel-cover") p.node.position.z += 2 * explode;
      if (p.id === "parachrom") p.node.position.z -= 1.5 * explode;
    }
  }
  function inspect(on) {
    for (const p of parts)
      if (p.structural) {
        const m = p.node.material;
        m.transparent = !!on;
        m.opacity = on ? 0.17 : 1;
        m.depthWrite = !on;
        m.needsUpdate = true;
        p.outline.visible = !!on;
      }
  }
  function setTime(date) {
    const s =
        Math.floor((date.getSeconds() + date.getMilliseconds() / 1000) * 8) / 8,
      m = date.getMinutes() + s / 60,
      h = (date.getHours() % 12) + m / 60;
    hands.second.rotation.z = (-s / 60) * TAU;
    hands.minute.rotation.z = (-m / 60) * TAU;
    hands.hour.rotation.z = (-h / 12) * TAU;
  }
  function animate(seconds, speed = 1) {
    for (const { node, rate } of moving)
      node.rotation.z = seconds * speed * TAU * rate;
    balancePivot.rotation.z = Math.sin(seconds * speed * TAU * 4) * 2.25;
    palletPivot.rotation.z =
      Math.tanh(Math.sin(seconds * speed * TAU * 4) * 8) * 0.12;
    rotorPivot.rotation.z = Math.sin(seconds * 0.42) * 1.5;
  }
  pose();
  return {
    root,
    parts,
    layers: categories,
    hands,
    pose,
    inspect,
    setTime,
    animate,
    materials: mat,
  };
}
