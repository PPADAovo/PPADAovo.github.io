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
    steelWheel: metal(0xcfd3d8, 0.36, brushMap),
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
  // 이스케이프 휠: 도는 방향으로 누운 곤봉 모양 이. 이끝이 팔레트 루비에 걸린다
  function escapeGeometry(R, n) {
    const s = new T.Shape(),
      pitch = TAU / n,
      root = R * 0.7;
    for (let i = 0; i < n; i++)
      [
        [0, root],
        [0.42, root],
        [0.66, R * 0.95],
        [0.8, R],
        [0.87, R * 0.95],
        [0.9, root * 1.12],
      ].forEach(([f, rr], j) => {
        const a = (i + f) * pitch,
          x = Math.cos(a) * rr,
          y = Math.sin(a) * rr;
        i || j ? s.lineTo(x, y) : s.moveTo(x, y);
      });
    s.closePath();
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4 + 0.22,
        b = ((i + 1) * TAU) / 4 - 0.22,
        h = new T.Path();
      h.absarc(0, 0, root * 0.82, a, b, false);
      h.absarc(0, 0, R * 0.28, b - 0.2, a + 0.2, true);
      h.closePath();
      s.holes.push(h);
    }
    return extrude(s, 0.16, 0.015);
  }
  // 톱니 도형. 이 하나는 각도 0 에 가운데가 오고, 피치원에서 이 두께가 간격의 47%(나머지는 유격)다.
  // 옆면은 둥글게 좁아져서 상대 톱니의 골 안으로 겹침 없이 들어간다(이끝 0.95m, 이뿌리 1.3m)
  function gearGeometry(r, n, spokes = 5, height = 0.18) {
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
    return extrude(s, height, 0.018);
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
  // PPADA 로고: 세리프 P 의 윤곽선을 금색 가는 선으로 두 번 겹치고(뒤쪽은 오른쪽 아래로 어긋남), 가는 고리 두 줄로 감쌌다
  mat.gold = metal(0xd9bd82, 0.2);
  const pOuter = new T.Shape();
  pOuter.moveTo(-0.95, -1.3);
  pOuter.lineTo(0.22, -1.3);
  pOuter.lineTo(0.22, -1.12);
  pOuter.lineTo(-0.08, -1.12);
  pOuter.lineTo(-0.08, -0.3);
  pOuter.lineTo(0.42, -0.22);
  pOuter.quadraticCurveTo(1.0, -0.1, 1.0, 0.5);
  pOuter.quadraticCurveTo(1.0, 1.3, 0.3, 1.3);
  pOuter.lineTo(-0.95, 1.3);
  pOuter.lineTo(-0.95, 1.12);
  pOuter.lineTo(-0.62, 1.12);
  pOuter.lineTo(-0.62, -1.12);
  pOuter.lineTo(-0.95, -1.12);
  pOuter.closePath();
  const pHole = new T.Shape();
  pHole.moveTo(-0.08, 0.1);
  pHole.lineTo(-0.08, 0.92);
  pHole.lineTo(0.26, 0.92);
  pHole.quadraticCurveTo(0.58, 0.92, 0.58, 0.52);
  pHole.quadraticCurveTo(0.58, 0.18, 0.3, 0.16);
  pHole.closePath();
  const outline = (sh, dx, dy) => {
    const pts = sh.getPoints(14).map((p) => new T.Vector3((p.x + dx) * 0.62, (p.y + dy) * 0.62, 0));
    pts.push(pts[0].clone());
    const path = new T.CurvePath();
    for (let k = 1; k < pts.length; k++) path.add(new T.LineCurve3(pts[k - 1], pts[k]));
    return new T.TubeGeometry(path, pts.length * 4, 0.028, 6, false);
  };
  const EY = 7.75;
  part("dial-emblem", "PPADA P 로고(앞)", "dial", outline(pOuter, -0.2, 0.16), mat.gold, 0, EY, 3.27);
  part("dial-emblem-inner", "PPADA P 로고(앞, 속선)", "dial", outline(pHole, -0.2, 0.16), mat.gold, 0, EY, 3.27);
  part("dial-emblem-echo", "PPADA P 로고(뒤)", "dial", outline(pOuter, 0.16, -0.16), mat.gold, 0, EY, 3.24);
  part("dial-emblem-echo-inner", "PPADA P 로고(뒤, 속선)", "dial", outline(pHole, 0.16, -0.16), mat.gold, 0, EY, 3.24);
  part("dial-emblem-ring", "로고 고리", "dial", new T.TorusGeometry(1.55, 0.016, 6, 96), mat.gold, 0, EY, 3.23);
  part("dial-emblem-ring-inner", "로고 안쪽 고리", "dial", new T.TorusGeometry(1.41, 0.01, 6, 96), mat.gold, 0, EY, 3.23);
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
    ESC = TRAIN[TRAIN.length - 1],
    ESC_R = 1.55, // 이스케이프 휠 이끝 반지름
    escDir = (-105 * PI) / 180, // 이스케이프 축에서 포크 축, 밸런스 축으로 가는 방향(Gemini 가 계산한 배치: 밸런스 림이 다섯 톱니 모두와 평면에서 떨어진다)
    ux = Math.cos(escDir),
    uy = Math.sin(escDir),
    // 팔레트 루비 두 개가 이 2.5개(60도)를 감싸고 이끝 원에 접하려면 포크 축은 R/cos30 거리에 있어야 한다
    FORK_D = ESC_R / Math.cos(PI / 6),
    LEVER = 4.2, // 포크 축에서 밸런스 축까지
    PIN_R = 0.83, // 밸런스 축에서 충격 보석까지(포크 ±0.105rad 가 밸런스 ±26도에 해당)
    forkCenter = { x: ESC.x + ux * FORK_D, y: ESC.y + uy * FORK_D },
    balanceCenter = { x: forkCenter.x + ux * LEVER, y: forkCenter.y + uy * LEVER },
    BAL_Z = -1.5, // 높이 순서: 포크(-2.15) → 롤러(-1.9) → 안전 롤러(-1.74) → 밸런스 림(-1.5~-1.27) → 헤어스프링(-1.05). 한 축 위에 바짝 모여 있어야 비스듬히 봐도 어긋나 보이지 않는다
    alongU = (p, d, s = 0) => [p.x + ux * d - uy * s, p.y + uy * d + ux * s];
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
    [-0.5, -12],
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
      g.id === "escape" ? escapeGeometry(ESC_R, g.teeth) : gearGeometry(g.radius, g.teeth, g.id === "barrel-wheel" ? 0 : 5),
      g.id === "escape" ? mat.steelWheel : mat.brass,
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
        gearGeometry(g.pinionRadius, g.pinionTeeth, 0, g.pinionZ - g.z + 0.18),
        mat.polish,
        g.x,
        g.y,
        g.z,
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
  // 밸런스: 림은 포크보다 지판 쪽(z=BAL_Z), 헤어스프링은 림 안쪽 반지름의 절반 남짓, 롤러와 충격 보석은 포크 높이까지 내려온다
  const balancePivot = new T.Group();
  balancePivot.position.set(balanceCenter.x, balanceCenter.y, BAL_Z);
  layers.get("balance").node.add(balancePivot);
  const bw = ring("balance-wheel", "밸런스 휠", "balance", 3.8, 3.3, 0.23, mat.brass, 0, 0, 0);
  balancePivot.add(bw);
  for (let i = 0; i < 2; i++) {
    const a = part("balance-arm-" + i, "밸런스 암", "balance", new T.BoxGeometry(6.8, 0.26, 0.2), mat.brass, 0, 0, 0.115);
    a.rotation.z = (i * PI) / 2 + PI / 4;
    balancePivot.add(a);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2;
    const n = part("microstella-" + i, "조정 너트", "balance", gearGeometry(0.2, 8, 0), mat.brass, Math.cos(a) * 3.08, Math.sin(a) * 3.08, 0.03);
    balancePivot.add(n);
  }
  // 롤러 테이블과 충격 보석(포크 갈래에 물리는 루비 핀), 안전 롤러. 밸런스와 함께 돈다
  const pinA = escDir + PI; // 밸런스가 가운데에 있을 때 충격 보석은 포크 축을 향한다
  const roller = ring("roller-table", "롤러 테이블", "balance", PIN_R + 0.16, 0.17, 0.1, mat.satin, 0, 0, -1.9 - BAL_Z);
  const impulse = part("impulse-jewel", "충격 보석", "balance", disk(0.12, 0.36), mat.ruby, Math.cos(pinA) * PIN_R, Math.sin(pinA) * PIN_R, -2.02 - BAL_Z);
  const safety = ring("safety-roller", "안전 롤러", "balance", 0.48, 0.17, 0.1, mat.satin, 0, 0, -1.74 - BAL_Z);
  const collet = ring("hairspring-collet", "헤어스프링 콜릿", "balance", 0.4, 0.17, 0.14, mat.polish, 0, 0, 0.38);
  balancePivot.add(roller, impulse, safety, collet);
  const hairspring = part("parachrom", "헤어스프링", "balance", spiral(0.45, 1.85, 12, 0, 0.018), mat.blue, balanceCenter.x, balanceCenter.y, BAL_Z + 0.45);
  part("balance-staff", "밸런스 축", "balance", disk(0.15, 3.6), mat.polish, balanceCenter.x, balanceCenter.y, -0.75);
  screw("hairspring-stud", "balance", balanceCenter.x + 1.344, balanceCenter.y - 1.344, BAL_Z + 0.5, 0.18);
  part("stud-carrier", "스터드 받침", "balance", extrude(rounded(0.6, 0.6, 0.12), 0.16, 0.02), mat.polish, balanceCenter.x + 1.344, balanceCenter.y - 1.344, BAL_Z + 0.52);
  part("stud-post", "스터드 기둥", "balance", disk(0.16, 0.8 - (BAL_Z + 0.68)), mat.polish, balanceCenter.x + 1.344, balanceCenter.y - 1.344, (0.8 + BAL_Z + 0.68) / 2);
  // 팔레트 포크. 로컬 +x 가 밸런스 축 방향. 닻의 두 팔 끝에 루비가 박혀 이스케이프 휠 이끝 원에 닿고, 반대쪽 갈래가 충격 보석을 문다
  const palletPivot = new T.Group();
  palletPivot.position.set(forkCenter.x, forkCenter.y, -2.15);
  palletPivot.rotation.z = escDir;
  layers.get("balance").node.add(palletPivot);
  const SLOT = LEVER - PIN_R; // 갈래 한가운데까지의 거리
  const forkHalf = [
    [SLOT - 0.16, 0.15],
    [SLOT + 0.4, 0.15],
    [SLOT + 0.5, 0.52],
    [SLOT - 0.5, 0.5],
    [SLOT - 0.95, 0.2],
    [0.6, 0.17],
    [0.3, 0.36],
    [0.05, 0.64],
    [-0.02, 1.08],
    [-0.5, 1.1],
    [-0.36, 0.7],
    [-0.2, 0.5],
    [-0.13, 0.22],
  ];
  const fork = part(
    "pallet-fork",
    "팔레트 포크",
    "balance",
    extrude(shape([[SLOT - 0.2, 0], ...forkHalf, ...forkHalf.slice().reverse().map(([x, y]) => [x, -y])]), 0.14, 0.02),
    mat.polish,
  );
  palletPivot.add(fork);
  for (const [i, sgn] of [
    [0, 1],
    [1, -1],
  ]) {
    // 루비는 이스케이프 축에서 ±30도 방향, 이끝 원을 0.08 만큼 파고든 자리
    const a = (sgn * PI) / 6,
      rr = ESC_R + 0.17;
    const n = part("pallet-stone-" + i, i ? "출구 팔레트 루비" : "입구 팔레트 루비", "balance", new T.BoxGeometry(0.5, 0.2, 0.2), mat.ruby, -FORK_D + Math.cos(a) * rr, Math.sin(a) * rr, 0.07);
    n.rotation.z = a + sgn * 0.22;
    palletPivot.add(n);
  }
  const guard = part("guard-pin", "가드 핀", "balance", new T.BoxGeometry(0.5, 0.07, 0.07), mat.polish, SLOT + 0.2, 0, 0.2);
  palletPivot.add(guard);
  part("pallet-staff", "팔레트 축", "balance", disk(0.11, 3.0), mat.polish, forkCenter.x, forkCenter.y, -0.7);
  // 뱅킹 핀: 포크가 ±0.105rad 에서 기대어 멈추는 두 기둥
  [1, -1].forEach((sgn, i) => {
    const [x, y] = alongU(forkCenter, 1.6, sgn * (1.6 * Math.tan(0.105) + 0.19 + 0.09));
    part("banking-pin-" + i, "뱅킹 핀", "balance", disk(0.09, 0.3), mat.polish, x, y, -2.05);
  });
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
      (() => {
        const L = Math.hypot(balanceCenter.x, balanceCenter.y),
          ox = balanceCenter.x / L,
          oy = balanceCenter.y / L,
          P = (d, s) => [balanceCenter.x + ox * d - oy * s, balanceCenter.y + oy * d + ox * s];
        return [P(-1.1, 0.9), P(-1.1, -0.9), P(3.2, -1.2), P(3.6, -2.0), P(5.3, -2.0), P(5.3, 2.0), P(3.6, 2.0), P(3.2, 1.2)];
      })(),
      [[balanceCenter.x, balanceCenter.y, 0.65]],
    ],
    [
      "pallet-bridge",
      [alongU(forkCenter, 0.75, 0.8), alongU(forkCenter, -0.75, 0.8), alongU(forkCenter, -0.75, -3.4), alongU(forkCenter, 0.75, -3.4)],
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
  // 브리지 나사: 각 브리지의 발 위에만 박는다(허공에 뜬 나사가 없게)
  [
    [-10, 7],
    [-2, 11],
    [10, 2],
    [8.4, -4.2],
    [balanceCenter.x * 1.6, balanceCenter.y * 1.6],
    alongU(forkCenter, 0, -2.9),
  ].forEach(([x, y], i) => screw("bridge-screw-" + i, "bridges", x, y, -2.7, 0.45));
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
    ["reduction-wheel", 4 + 3.375 * Math.cos((150 * PI) / 180), 6 + 3.375 * Math.sin((150 * PI) / 180), 1.375, 22, mat.brass],
    ["ratchet-wheel", B.x, B.y, 2.7, 48, mat.steelWheel],
    ["crown-wheel", B.x + 4.4, B.y, 1.7, 30, mat.steelWheel],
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
  {
    const ca = (135 * PI) / 180,
      cx = B.x + Math.cos(ca) * 3.42,
      cy = B.y + Math.sin(ca) * 3.42;
    const click = part(
      "click",
      "클릭(역회전 멈춤쇠)",
      "automatic",
      extrude(shape([[0.78, 0], [0.1, 0.36], [-0.7, 0.3], [-0.8, -0.3], [0.1, -0.3]]), 0.15, 0.03),
      mat.polish,
      cx,
      cy,
      -3.3,
    );
    click.rotation.z = ca + PI; // 뾰족한 끝이 래칫 휠 이를 향한다
    screw("click-screw", "automatic", cx - 0.25 * Math.cos(ca + PI), cy - 0.25 * Math.sin(ca + PI), -3.5, 0.22);
  }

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
  // ---- 빠져 있던 부품들 ----
  // 태엽 감기: 클릭 스프링, 태엽통 축
  part("click-spring", "클릭 스프링 와이어", "automatic", new T.TorusGeometry(1.0, 0.04, 6, 40, PI * 0.8), mat.polish, B.x + Math.cos((135 * PI) / 180) * 4.3, B.y + Math.sin((135 * PI) / 180) * 4.3, -3.25);
  part("barrel-arbor", "태엽통 축", "train", disk(0.5, 2.9), mat.polish, B.x, B.y, -0.75);
  // 축받이 보석: 브리지 쪽 네 개, 지판 쪽 네 개, 이스케이프 휠의 덮개 보석 두 개
  jewel("escape-cap-0", "bridges", ESC.x, ESC.y, -2.9, 0.26);
  jewel("escape-cap-1", "plate", ESC.x, ESC.y, 0.6, 0.26);
  // 시간 맞춤 중간 바퀴 두 개(분 바퀴와 맞물려 늘 같이 돈다)와 요크 스프링
  const IW = { x: 2.88 + 3.0 * Math.cos(-PI / 6), y: 3.0 * Math.sin(-PI / 6) },
    SW = { x: IW.x + 1.8 * Math.cos(PI / 18), y: IW.y + 1.8 * Math.sin(PI / 18) };
  {
    part("setting-wheel", "세팅 휠", "keyless", gearGeometry(0.96, 16, 0), mat.brass, SW.x, SW.y, 1.9);
    part("intermediate-setting-wheel", "중간 세팅 휠", "keyless", gearGeometry(0.84, 14, 0), mat.brass, IW.x, IW.y, 1.9);
    part("yoke-spring", "요크 스프링", "keyless", extrude(shape([[8, -3.4], [11.6, -4.2], [11.7, -3.9], [8.1, -3.1]]), 0.12, 0.02), mat.polish, 0, 0, 1.45);
  }
  // 자동감기: 로터 베어링(바깥 고리와 구슬 일곱 개)
  ring("rotor-bearing", "로터 베어링 고리", "rotor", 1.75, 1.25, 0.3, mat.polish, 0, 0, -3.3);
  for (let i = 0; i < 7; i++) {
    const a = (i * TAU) / 7;
    part("bearing-ball-" + i, "베어링 구슬", "rotor", new T.SphereGeometry(0.2, 16, 12), mat.polish, Math.cos(a) * 1.0, Math.sin(a) * 1.0, -3.15);
  }
  // 다이얼 쪽: 시 바퀴를 눌러 주는 다이얼 와셔, 다이얼 발 두 개
  ring("dial-washer", "다이얼 와셔", "keyless", 1.1, 0.75, 0.05, mat.brass, 0, 0, 2.2);
  [
    [9.5, 6.5],
    [-9.5, -6.5],
  ].forEach(([x, y], i) => part("dial-foot-" + i, "다이얼 발", "dial", disk(0.3, 1.4), mat.brass, x, y, 2.2));
  // Store transforms only after reparenting has established the final assembly hierarchy.
  for (const p of parts) {
    p.home = p.node.position.clone();
    p.rotation = p.node.rotation.clone();
  }
  const categories = [...layers.values()];
  // 분해 간격(mm). 톱니가 있는 층(모션 웍스·지판·기어열·탈진기·브리지·자동감기)은 서로 바짝 붙여 한 덩어리로 보이게 한다
  const offsets = {
    crystal: 23,
    bezel: 18,
    hands: 13,
    dial: 9,
    keyless: 3,
    plate: 1.5,
    train: 0,
    balance: 0,
    bridges: -2.5,
    automatic: -4.5,
    rotor: -9,
    back: -16,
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
        m.opacity = on ? 0.3 : 1;
        m.depthWrite = !on;
        m.needsUpdate = true;
        p.outline.visible = false;
      }
  }
  // 맞물린 두 톱니: 앞 톱니(a)의 이가 뒤 톱니(b)의 골에 들어가는 b 의 각도
  const meshAngle = (ax, ay, na, ta, bx, by, nb) => {
    const phi = Math.atan2(by - ay, bx - ax);
    return phi + PI - PI / nb + (na / nb) * (phi - ta);
  };
  const node = (id) => parts.find((p) => p.id === id).node;
  // 태엽 감기 톱니: 래칫 휠이 돌면 크라운 휠이 맞물려 반대로 돈다
  function wind(angle) {
    node("ratchet-wheel").rotation.z = angle;
    node("crown-wheel").rotation.z = meshAngle(B.x, B.y, 48, angle, B.x + 4.4, B.y, 30);
  }
  // 자동감기 톱니: 로터가 돌면 리버싱 휠 두 개와 중간 바퀴가 맞물려 돈다
  function autoTrain(rotorAngle) {
    const a = -rotorAngle * 2.5,
      R = node("reduction-wheel").position;
    node("reverser-a").rotation.z = a;
    node("reverser-b").rotation.z = meshAngle(4, 6, 32, a, 8, 6, 32);
    node("reduction-wheel").rotation.z = meshAngle(4, 6, 32, a, R.x, R.y, 22);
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
    const inter = meshAngle(2.88, 0, 36, minute, IW.x, IW.y, 14);
    node("intermediate-setting-wheel").rotation.z = inter;
    node("setting-wheel").rotation.z = meshAngle(IW.x, IW.y, 14, inter, SW.x, SW.y, 16);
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
    palletPivot.rotation.z = escDir - (live ? sim.state.fork : Math.tanh(Math.sin(seconds * TAU * 4) * 8) * 0.105);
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
    autoTrain(rotorPivot.rotation.z);
  }
  wind(0);
  autoTrain(0);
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
    wind,
    tilt,
    materials: mat,
  };
}
