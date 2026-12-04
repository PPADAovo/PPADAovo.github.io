import { TRAIN, trainAngles } from "./watch-kinematics.mjs?v=3";
// PPADA original dial, hands and emblem on a generic automatic three-hand steel watch. Dimensions are millimetres in the scene.
// External diameter is documented; internal profiles/tooth counts are visual reconstructions.
export function createWatch(
  T,
  { dialMap = null, brushMap = null, rotorMap = null } = {},
) {
  const PI = Math.PI,
    TAU = 2 * PI,
    root = new T.Group(),
    parts = [],
    layers = new Map();
  const source =
    "PPADA 오리지널 다이얼 · 일반적인 자동 무브먼트 구조를 재구성";
  const metal = (color, roughness, map = null) =>
    new T.MeshPhysicalMaterial({
      color,
      roughness,
      metalness: 1,
      map,
      anisotropy: 0,
      anisotropyRotation: Math.PI / 2,
    });
  const mat = {
    polish: metal(0xe4e7eb, 0.095),
    satin: metal(0xd5d8db, 0.29, brushMap),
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
      roughness: 0,
      transmission: 1,
      specularIntensity: 0.18,
      envMapIntensity: 0.22,
      thickness: 0.65,
      ior: 1.76,
      attenuationColor: new T.Color(0xe8f3fc),
      attenuationDistance: 150,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: T.FrontSide,
    }),
  };
  const layerInfo = [
    ["crystal", "sapphire", "사파이어 · 가스켓", 27],
    ["bezel", "bezel", "돔형 베젤", 22],
    ["hands", "hands", "시침 · 분침 · 초침", 17],
    ["dial", "dial", "블랙 다이얼", 12],
    ["keyless", "keyless", "시간 맞춤 · 모션 웍스", 4.5],
    ["plate", "plate", "메인플레이트 · 보석", 2],
    ["train", "train", "배럴 · 기어열", 0.4],
    ["balance", "balance", "밸런스 · 탈진기", -1],
    ["bridges", "bridges", "브리지 · 충격 흡수 장치", -3.2],
    ["automatic", "automatic", "자동감기 · 리버싱 휠", -6],
    ["rotor", "rotor", "로터", -11],
    ["back", "back", "스크루다운 케이스백", -19],
    ["case", "case", "케이스 · 용두", 0],
    ["bracelet", "bracelet", "스틸 브레이슬릿", 0],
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
      bevelSegments: 5,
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
      new T.SplineCurve(points.map(([r, z]) => new T.Vector2(r, z))).getPoints(
        points.length * 8,
      ),
      192,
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
    const head = part(
      id,
      "홈붙이 고정 나사",
      c,
      extrude(s, 0.22, 0.025),
      mat.polish,
      x,
      y,
      z,
    );
    const floor = new T.Mesh(disk(r * 0.92, 0.035), mat.dark);
    floor.position.z = -0.025;
    head.add(floor);
    const stem = new T.Mesh(disk(r * 0.48, 0.75), mat.polish);
    stem.position.z = -0.35;
    head.add(stem);
    const pts = [];
    for (let i = 0; i < 90; i++) {
      const a = (i / 89) * TAU * 5;
      pts.push(
        new T.Vector3(
          Math.cos(a) * r * 0.49,
          Math.sin(a) * r * 0.49,
          -0.7 + (i / 89) * 0.55,
        ),
      );
    }
    const thread = new T.Mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(pts), 90, 0.018, 4, false),
      mat.satin,
    );
    head.add(thread);
    head.rotation.z = (x * 3 + y * 7) % PI;
    return head;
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
  // 톱니 도형. 이 하나는 각도 0 에 가운데가 오고, 피치원에서 이 두께가 간격의 47%(나머지는 유격)다.
  // 옆면은 둥글게 좁아져서 상대 톱니의 골 안으로 겹침 없이 들어간다(이끝 0.95m, 이뿌리 1.3m)
  function gearGeometry(r, n, spokes = 5) {
    const s = new T.Shape(),
      pitch = TAU / n,
      mod = (2 * r) / n,
      tip = r + mod * 0.95,
      root = r - mod * 1.3,
      w = 0.235;
    const half = [
      [0.5, root],
      [w + 0.085, root],
      [w + 0.02, r - mod * 0.4],
      [w, r],
      [w * 0.82, r + mod * 0.42],
      [w * 0.55, r + mod * 0.74],
      [w * 0.2, tip],
    ];
    const prof = [...half.map(([f, rr]) => [-f, rr]), ...half.slice().reverse()];
    for (let i = 0; i < n; i++) {
      prof.forEach(([f, rr], j) => {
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
  // Monobloc case: round shoulder, polished side, satin lug tops. No crown guards.
  part(
    "middle-case",
    "미들 케이스",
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
      const g = extrude(s, 3.6, 0.3);
      const pos = g.attributes.position,
        nor = g.attributes.normal;
      for (let j = 0; j < pos.count; j++) {
        const y = pos.getY(j),
          t = Math.max(0, (y - 13) / 10);
        pos.setZ(j, pos.getZ(j) - 3.2 * t * t);
        if (nor.getZ(j) > 0.99) {
          const n = new T.Vector3(0, 0.64 * t, 1).normalize();
          nor.setXYZ(j, n.x, n.y, n.z);
        }
      }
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
    "스크루다운 용두",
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
    for (let row = 0; row < 10; row++) {
      const width = 19.8 - Math.min(row, 6) * 0.43,
        cy = sign * (22 + 25 * Math.sin(row * 0.178)),
        cz = -0.8 - 25 * (1 - Math.cos(row * 0.178));
      for (let col = -1; col <= 1; col++) {
        const w = col === 0 ? width * 0.36 : width * 0.27,
          x = col * (width * 0.355);
        const geo = extrude(rounded(w, 3.7, 0.55), 2.1, 0.23),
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
        ln.rotation.x = -sign * row * 0.178;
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
    "버클 커버",
    "bracelet",
    extrude(rounded(15.5, 9, 0.8), 1.1, 0.2),
    mat.satin,
    0,
    -46,
    -29,
  );
  part(
    "clasp-blade",
    "접이식 버클 블레이드",
    "bracelet",
    extrude(rounded(12, 8, 0.7), 0.45, 0.1),
    mat.polish,
    0,
    -46,
    -30,
  );
  // PPADA dial: black sunray, twelve faceted wedge indices with mint lume pips, applied lozenge emblem.
  const dm = new T.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.72,
    roughness: 0.36,
    clearcoat: 0.7,
    clearcoatRoughness: 0.12,
    map: dialMap,
  });
  const dialNode = part(
    "dial",
    "블랙 선레이 다이얼",
    "dial",
    disk(15.6, 0.35),
    dm,
    0,
    0,
    2.9,
  );
  mat.mint = new T.MeshStandardMaterial({
    color: 0x9eeede,
    roughness: 0.5,
    metalness: 0,
    emissive: 0x1e6e62,
    emissiveIntensity: 0.55,
  });
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12,
      len = i === 0 ? 4.2 : 3.2,
      w = i === 0 ? 1.7 : 0.95;
    const mark = part(
      "index-" + i,
      `${i || 12}시 쐐기형 인덱스`,
      "dial",
      extrude(
        shape([
          [-w / 2, len / 2],
          [w / 2, len / 2],
          [w * 0.22, -len / 2],
          [-w * 0.22, -len / 2],
        ]),
        0.34,
        0.09,
      ),
      mat.whiteGold,
      Math.sin(a) * 12.3,
      Math.cos(a) * 12.3,
      3.15,
    );
    mark.rotation.z = -a;
    const pip = part(
      "index-lume-" + i,
      `${i || 12}시 야광 점`,
      "dial",
      disk(0.3, 0.06),
      mat.mint,
      Math.sin(a) * 14.75,
      Math.cos(a) * 14.75,
      3.12,
    );
    pip.rotation.z = -a;
  }
  part(
    "dial-emblem",
    "PPADA 마름모 엠블럼",
    "dial",
    extrude(
      shape([
        [0, 1.15],
        [0.8, 0],
        [0, -1.15],
        [-0.8, 0],
      ]),
      0.22,
      0.06,
    ),
    mat.whiteGold,
    0,
    8.9,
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
            [-width * 0.3, -1.4],
            [width * 0.3, -1.4],
            [width * 0.62, len * 0.18],
            [0.05, len],
            [-0.05, len],
            [-width * 0.62, len * 0.18],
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
        extrude(rounded(width * 0.2, len * 0.5, 0.03), 0.02, 0.005),
        mat.mint,
        0,
        len * 0.45,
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
  // Reconstructed movement: shared train definition drives positions, pinion planes and animation.
  const B = TRAIN[0],
    balanceCenter = { x: -5.8, y: -7.2 },
    forkCenter = { x: -0.4, y: -4.4 };
  function bore(s, x, y, r) {
    const h = new T.Path();
    h.absarc(x, y, r, 0, TAU, true);
    s.holes.push(h);
  }
  function spiral(r0, r1, turns, z, tube) {
    const pts = Array.from({ length: 600 }, (_, i) => {
      const t = i / 599,
        a = t * TAU * turns,
        r = r0 + (r1 - r0) * t;
      return new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, z);
    });
    return new T.TubeGeometry(new T.CatmullRomCurve3(pts), 900, tube, 5, false);
  }
  const main = new T.Shape();
  main.absarc(0, 0, 14.1, 0, TAU, false);
  const pivots = [
    ...TRAIN.map((g) => [g.x, g.y]),
    [balanceCenter.x, balanceCenter.y],
    [forkCenter.x, forkCenter.y],
  ];
  for (const [x, y] of pivots) bore(main, x, y, 0.45);
  // Service macro: rounded triangular relief, multiple drilled seats and stepped pivot recesses.
  const relief = new T.Path();
  relief.moveTo(8, 5);
  relief.quadraticCurveTo(6, 9, 7.3, 10);
  relief.quadraticCurveTo(9, 10.5, 11.4, 6);
  relief.quadraticCurveTo(12, 4, 8, 5);
  main.holes.push(relief);
  const fasteners = [
    [-10, 7],
    [-2, 11],
    [10, 2],
    [9, -7],
    [-11, -5],
    [-3, -11],
    [-12, 1],
  ];
  for (const [x, y] of fasteners) bore(main, x, y, 0.38);
  part(
    "mainplate",
    "메인플레이트",
    "plate",
    extrude(main, 0.5, 0.06),
    mat.rhodium,
    0,
    0,
    0.8,
    true,
  );
  ring(
    "movement-ring",
    "고정 링",
    "plate",
    15,
    14.3,
    0.55,
    mat.satin,
    0,
    0,
    0.1,
    true,
  );
  for (let i = 0; i < pivots.length; i++) {
    const [x, y] = pivots[i];
    for (const [side, z] of [
      ["front", 1.32],
      ["back", -2.4],
    ]) {
      ring(
        `seat-${i}-${side}`,
        "보석 카운터싱크",
        "plate",
        0.68,
        0.37,
        0.07,
        mat.polish,
        x,
        y,
        z,
      );
      jewel(`bearing-${i}-${side}`, "plate", x, y, z + 0.08, 0.38);
    }
  }
  fasteners.forEach(([x, y], i) => {
    ring(
      "washer-" + i,
      "나사 받침",
      "plate",
      0.64,
      0.29,
      0.08,
      mat.satin,
      x,
      y,
      0.6,
    );
    screw("plate-screw-" + i, "plate", x, y, 0.75, 0.46);
    part(
      "post-" + i,
      "브리지 지지 기둥",
      "plate",
      annulus(0.5, 0.22, 1.8),
      mat.rhodium,
      x,
      y,
      -1.5,
    );
  });
  for (const [i, x, y] of [
    [0, -13, 2],
    [1, 12, -5],
  ]) {
    part(
      "clamp-" + i,
      "무브먼트 클램프",
      "plate",
      extrude(rounded(2.2, 0.9, 0.2), 0.18, 0.03),
      mat.polish,
      x,
      y,
      0.6,
    );
    screw("clamp-screw-" + i, "plate", x, y, 0.85, 0.34);
  }
  // Going train: every pinion meshes in the plane of its upstream wheel.
  for (const g of TRAIN) {
    part(
      g.id,
      g.id,
      "train",
      gearGeometry(g.radius, g.teeth, g.id === "barrel-wheel" ? 0 : 5),
      g.id === "escape" ? mat.polish : mat.brass,
      g.x,
      g.y,
      g.z,
    );
    part(
      g.id + "-arbor",
      "단차 축",
      "train",
      disk(0.15, 2.8),
      mat.polish,
      g.x,
      g.y,
      -0.55,
    );
    ring(
      g.id + "-hub",
      "휠 허브",
      "train",
      0.36,
      0.16,
      0.22,
      mat.polish,
      g.x,
      g.y,
      g.z + 0.18,
    );
    if (g.pinionTeeth)
      part(
        g.id + "-pinion",
        "일체형 피니언",
        "train",
        gearGeometry(g.pinionRadius, g.pinionTeeth, 0),
        mat.polish,
        g.x,
        g.y,
        g.pinionZ,
      );
  }
  ring(
    "barrel-drum",
    "배럴 드럼",
    "train",
    4.1,
    3.85,
    0.85,
    mat.brass,
    B.x,
    B.y,
    -0.25,
  );
  part(
    "mainspring",
    "메인스프링",
    "train",
    spiral(0.45, 3.7, 12, 0, 0.042),
    mat.satin,
    B.x,
    B.y,
    0.1,
  );
  part(
    "barrel-cover",
    "배럴 커버",
    "train",
    disk(4.08, 0.13),
    mat.brass,
    B.x,
    B.y,
    0.66,
    true,
  );
  screw("barrel-arbor-cap", "train", B.x, B.y, 0.76, 0.36);
  // Dial-side motion works, stem and spring levers. They are not decorative spinning wheels.
  part(
    "hour-wheel",
    "아워 휠",
    "keyless",
    gearGeometry(2.304, 40, 4),
    mat.brass,
    0,
    0,
    1.6,
  );
  part(
    "minute-wheel",
    "미닛 휠",
    "keyless",
    gearGeometry(2.16, 36, 4),
    mat.brass,
    2.88,
    0,
    1.9,
  );
  part(
    "minute-pinion",
    "미닛 피니언",
    "keyless",
    gearGeometry(0.576, 10, 0),
    mat.polish,
    2.88,
    0,
    1.6,
  );
  ring(
    "cannon-pinion",
    "캐넌 피니언",
    "keyless",
    0.55,
    0.23,
    1.25,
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
      id,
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
  for (const [id, pts] of [
    [
      "setting-lever",
      [
        [7, 1],
        [11, 1],
        [11.4, 2.5],
        [10.2, 3],
        [8.8, 1.9],
        [7, 1.7],
      ],
    ],
    [
      "yoke",
      [
        [8, -1],
        [9.7, -1],
        [10.7, -2.5],
        [10, -3],
        [9, -1.8],
        [8, -1.7],
      ],
    ],
    [
      "setting-jumper",
      [
        [5, 2],
        [6, 2],
        [7, 5],
        [11, 5],
        [11, 5.4],
        [6.5, 5.4],
      ],
    ],
  ])
    part(
      id,
      id,
      "keyless",
      extrude(shape(pts), 0.18, 0.04),
      mat.polish,
      0,
      0,
      1.4,
    );
  [
    [8, 2],
    [10, -2],
    [6, 3],
  ].forEach(([x, y], i) =>
    screw("setting-screw-" + i, "keyless", x, y, 1.8, 0.3),
  );
  // Balance and anchored hairspring. All pivots stay with the going train in the exploded state.
  const balancePivot = new T.Group();
  balancePivot.position.set(balanceCenter.x, balanceCenter.y, -1.8);
  layers.get("balance").node.add(balancePivot);
  const bw = ring(
    "balance-wheel",
    "밸런스 휠",
    "balance",
    3.8,
    3.5,
    0.23,
    mat.brass,
    0,
    0,
    0,
  );
  balancePivot.add(bw);
  for (let i = 0; i < 2; i++) {
    const a = part(
      "balance-arm-" + i,
      "밸런스 암",
      "balance",
      new T.BoxGeometry(7.2, 0.24, 0.18),
      mat.brass,
    );
    a.rotation.z = (i * PI) / 2;
    balancePivot.add(a);
  }
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.5) * PI) / 2;
    const n = part(
      "microstella-" + i,
      "조정 너트",
      "balance",
      gearGeometry(0.24, 8, 0),
      mat.brass,
      Math.cos(a) * 3.35,
      Math.sin(a) * 3.35,
      0.1,
    );
    balancePivot.add(n);
  }
  const hairspring = part(
    "parachrom",
    "헤어스프링",
    "balance",
    spiral(0.45, 2.9, 11, 0, 0.022),
    mat.blue,
    balanceCenter.x,
    balanceCenter.y,
    -1.28,
  );
  part(
    "balance-staff",
    "밸런스 축",
    "balance",
    disk(0.17, 2.5),
    mat.polish,
    balanceCenter.x,
    balanceCenter.y,
    -0.8,
  );
  ring(
    "hairspring-collet",
    "헤어스프링 콜릿",
    "balance",
    0.4,
    0.17,
    0.16,
    mat.polish,
    balanceCenter.x,
    balanceCenter.y,
    -1.25,
  );
  screw(
    "hairspring-stud",
    "balance",
    balanceCenter.x + 2.9,
    balanceCenter.y,
    -1.25,
    0.24,
  );
  const palletPivot = new T.Group();
  palletPivot.position.set(forkCenter.x, forkCenter.y, -2.15);
  layers.get("balance").node.add(palletPivot);
  const fork = part(
    "pallet-fork",
    "팔레트 포크",
    "balance",
    extrude(
      shape([
        [-0.2, -0.3],
        [-3.7, -2],
        [-3.5, -2.3],
        [0.15, -0.5],
        [1.9, 1.6],
        [1.6, 1.9],
        [0.2, 0.1],
        [-1, 1.2],
        [-1.25, 0.9],
      ]),
      0.16,
      0.025,
    ),
    mat.polish,
  );
  palletPivot.add(fork);
  for (const [i, x, y] of [
    [0, 1.75, 1.75],
    [1, -1.1, 1.1],
  ]) {
    const n = part(
      "pallet-stone-" + i,
      "팔레트 루비",
      "balance",
      new T.BoxGeometry(0.48, 0.24, 0.16),
      mat.ruby,
      x,
      y,
      0.08,
    );
    palletPivot.add(n);
  }
  part(
    "pallet-staff",
    "팔레트 축",
    "balance",
    disk(0.12, 1.4),
    mat.polish,
    forkCenter.x,
    forkCenter.y,
    -1.8,
  );
  // Bridges have real openings, bevels, pivot seats and fastening holes.
  for (const [id, pts, holes] of [
    [
      "barrel-bridge",
      [
        [-12, 2],
        [-11, 9],
        [-7, 12],
        [-1, 12],
        [1, 9],
        [-2, 6],
        [-3, 1],
      ],
      [
        [B.x, B.y, 0.5],
        [-10, 7, 0.4],
        [-2, 11, 0.4],
      ],
    ],
    [
      "train-bridge",
      [
        [0, 10],
        [6, 11],
        [11, 7],
        [12, 0],
        [9, -5],
        [5, -7],
        [1, -5],
        [2, -1],
        [-1, 2],
      ],
      TRAIN.slice(1).map((g) => [g.x, g.y, 0.43]),
    ],
    [
      "balance-bridge",
      [
        [-11.5, -5],
        [-11, -4.2],
        [-3, -8],
        [-2.5, -10],
        [-4, -10],
        [-11.5, -6],
      ],
      [[balanceCenter.x, balanceCenter.y, 0.65]],
    ],
    [
      "pallet-bridge",
      [
        [-2, -3],
        [1, -3],
        [2, -6],
        [-2, -6],
      ],
      [[forkCenter.x, forkCenter.y, 0.4]],
    ],
  ]) {
    const sh = shape(pts);
    for (const [x, y, r] of holes) bore(sh, x, y, r);
    part(
      id,
      id,
      "bridges",
      extrude(sh, 0.5, 0.08),
      mat.rhodium,
      0,
      0,
      -2.7,
      true,
    );
  }
  fasteners
    .slice(0, 6)
    .forEach(([x, y], i) =>
      screw("bridge-screw-" + i, "bridges", x, y, -2.7, 0.45),
    );
  for (let i = 0; i < 2; i++) {
    const z = i ? -2.9 : 1.4;
    ring(
      "shock-setting-" + i,
      "충격흡수 세팅",
      "bridges",
      0.88,
      0.43,
      0.15,
      mat.polish,
      balanceCenter.x,
      balanceCenter.y,
      z,
    );
    jewel(
      "shock-cap-" + i,
      "bridges",
      balanceCenter.x,
      balanceCenter.y,
      z + 0.14,
      0.42,
    );
    const arc = new T.TorusGeometry(0.73, 0.045, 6, 60, PI * 1.7);
    part(
      "paraflex-" + i,
      "충격흡수 스프링",
      "bridges",
      arc,
      mat.polish,
      balanceCenter.x,
      balanceCenter.y,
      z + 0.22,
    );
  }
  const ab = shape([
    [-2, 3],
    [1, 10],
    [7, 10],
    [11, 5],
    [9, 2],
    [4, 1],
  ]);
  for (const [x, y] of [
    [4, 6],
    [8, 6],
    [2, 8],
  ])
    bore(ab, x, y, 0.48);
  part(
    "automatic-bridge",
    "자동감기 브리지",
    "automatic",
    extrude(ab, 0.4, 0.09),
    mat.rhodium,
    0,
    0,
    -3,
    true,
  );
  for (const [id, x, y, r, n, m] of [
    ["reverser-a", 4, 6, 2, 32, mat.brass],
    ["reverser-b", 8, 6, 2, 32, mat.brass],
    ["reduction-wheel", 2, 8, 1.4, 24, mat.brass],
    ["ratchet-wheel", B.x, B.y, 2.7, 48, mat.polish],
    ["crown-wheel", B.x + 4.4, B.y, 1.7, 30, mat.polish],
  ]) {
    part(
      id,
      id,
      "automatic",
      gearGeometry(r, n, id === "reduction-wheel" ? 4 : 0),
      m,
      x,
      y,
      -3.3,
    );
    jewel(id + "-bearing", "automatic", x, y, -3.35, 0.3);
    screw(id + "-screw", "automatic", x, y, -3.65, 0.32);
    ring(
      id + "-washer",
      "자동감기 와셔",
      "automatic",
      0.51,
      0.2,
      0.07,
      mat.satin,
      x,
      y,
      -3.4,
    );
  }
  part(
    "click",
    "클릭 스프링",
    "automatic",
    extrude(
      shape([
        [-8, 5],
        [-7, 6],
        [-6.5, 6.2],
        [-7, 6.6],
        [-8.5, 6],
      ]),
      0.15,
      0.03,
    ),
    mat.polish,
    0,
    0,
    -3.3,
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
  const rotorBore = new T.Path();
  rotorBore.absarc(0, 0, 0.7, 0, TAU, true);
  web.holes.push(rotorBore);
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
  part(
    "cannon-wheel",
    "캐넌 기어",
    "keyless",
    gearGeometry(0.72, 12, 0),
    mat.polish,
    0,
    0,
    1.9,
  );
  // Store transforms only after reparenting has established the final assembly hierarchy.
  for (const p of parts) {
    p.home = p.node.position.clone();
    p.rotation = p.node.rotation.clone();
  }
  const categories = [...layers.values()];
  const offsets = {
    crystal: 48,
    bezel: 39,
    hands: 29,
    dial: 25,
    keyless: 9,
    plate: 5,
    train: 0,
    balance: 0,
    bridges: -13,
    automatic: -24,
    rotor: -37,
    back: -49,
    case: 0,
    bracelet: 0,
  };
  function pose(explode = 0) {
    explode = Math.max(0, Math.min(1, explode));
    for (const l of categories) {
      // 톱니가 있는 층(지판~자동감기)은 한 축 위에 바짝 붙여 두고, 다이얼 쪽과 뒤 뚜껑·로터만 옆으로 비켜 놓는다
      const lateral = ["crystal", "bezel", "hands", "dial"].includes(l.id)
        ? -21
        : ["back", "rotor"].includes(l.id)
          ? 24
          : 0;
      l.node.position.set(lateral * explode, 0, offsets[l.id] * explode);
    }
    for (const p of parts) p.node.position.copy(p.home);
    // Automatic transparency only for support plates; no user-facing extra controls.
    inspect(explode > 0.04);
  }
  let inspected = null;
  function inspect(on) {
    if (inspected === !!on) return;
    inspected = !!on;
    for (const p of parts)
      if (p.structural) {
        const m = p.node.material;
        m.transparent = !!on;
        m.opacity = on ? 0.17 : 1;
        m.depthWrite = !on;
        m.needsUpdate = true;
        p.outline.visible = false;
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
    const cannon = -h * TAU,
      minute = PI - PI / 36 - cannon / 3;
    parts.find((p) => p.id === "cannon-wheel").node.rotation.z = cannon;
    parts.find((p) => p.id === "minute-wheel").node.rotation.z = minute;
    parts.find((p) => p.id === "minute-pinion").node.rotation.z = minute;
    parts.find((p) => p.id === "hour-wheel").node.rotation.z =
      TAU - PI / 40 + (PI - minute) / 4;
  }
  // sim 이 있으면 힘과 접촉으로 계산한 상태(watch-physics.mjs)를 그리고, 없으면 시간표(trainAngles)를 따른다
  function animate(seconds, sim) {
    const live = sim && typeof sim.angles === "function";
    const angles = live ? sim.angles() : trainAngles(seconds);
    for (const g of TRAIN) {
      parts.find((p) => p.id === g.id).node.rotation.z = angles[g.id];
      const pin = parts.find((p) => p.id === g.id + "-pinion");
      if (pin) pin.node.rotation.z = angles[g.id];
    }
    balancePivot.rotation.z = live ? sim.state.bal : Math.sin(seconds * TAU * 4) * 2.25;
    palletPivot.rotation.z = live ? sim.state.fork : Math.tanh(Math.sin(seconds * TAU * 4) * 8) * 0.11;
    // The outer coil is anchored; it breathes rather than rotating as a rigid disk.
    const breathing = 1 + 0.035 * (live ? Math.max(-1.2, Math.min(1.2, sim.state.bal / 3.5)) : Math.sin(seconds * TAU * 4));
    hairspring.scale.set(breathing, breathing, 1);
    // Winding wheels stay still when the watch is at rest. Rotor movement is driven by user rotation.
  }
  let previousTilt = null;
  function tilt(x, y) {
    const a = Math.atan2(Math.sin(y), Math.sin(x) + 0.15);
    if (previousTilt !== null)
      rotorPivot.rotation.z +=
        Math.atan2(Math.sin(a - previousTilt), Math.cos(a - previousTilt)) *
        0.45;
    previousTilt = a;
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
    tilt,
    materials: mat,
  };
}
