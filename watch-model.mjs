import { TRAIN, trainAngles, SECONDS_TRAIN, secondsAngles } from "./watch-kinematics.mjs?v=5";
import {springCurve,SPRING_SEGMENTS} from './watch-spring.mjs?v=1';
import {WINDING,SUPPORTS,createSpringDrive} from './watch-drive.mjs?v=2';
// PPADA original dial, hands and emblem on a generic automatic three-hand steel watch. Dimensions are millimetres in the scene.
// External diameter is documented; internal profiles/tooth counts are visual reconstructions.
export function createWatch(
  T,
  { dialMap = null, brushMap = null, brushHeight = null, rotorMap = null, emblemMap = null, emblemHeight = null } = {},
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
      anisotropyRotation: 0,
    });
  // 결 그림을 90도 돌린 사본: 선반으로 깎은 둥근 부품은 결이 원을 따라 돈다
  const turned = (t) => {
    if (!t) return null;
    const c = t.clone();
    c.center.set(0.5, 0.5);
    c.rotation = Math.PI / 2;
    c.repeat.set(3, 6);
    c.needsUpdate = true;
    return c;
  };
  const mat = {
    polish: metal(0xe4e7eb, 0.095),
    satin: Object.assign(metal(0xd5d8db, 0.29, brushMap), { bumpMap: brushHeight }),
    satinTurned: Object.assign(metal(0xd5d8db, 0.29, turned(brushMap)), {
      bumpMap: turned(brushHeight),
      anisotropyRotation: Math.PI / 2,
    }),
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
    if (z < 0) head.rotation.x = PI;
    return head;
  }
  function jewel(id, c, x, y, z, r = 0.36) {
    return ring(
      id,
      "합성 루비 베어링",
      c,
      r,
      Math.max(.15,r * 0.28),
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
  function gearGeometry(r, n, spokes = 5, height = 0.18, boreRadius=0, toothWidth=.17) {
    const s = new T.Shape(),
      pitch = TAU / n,
      mod = (2 * r) / n,
      tip = r + mod * 0.72,
      root = r - mod * 1.3,
      w = toothWidth;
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
        h.absarc(0, 0, Math.max(r * 0.26,boreRadius+.08), b - 0.12, a + 0.12, true);
        h.closePath();
        s.holes.push(h);
      }
    }
    if(boreRadius) bore(s,0,0,boreRadius);
    return extrude(s, height, Math.min(.006,mod*.025));
  }
  function bevelGear(r,n,baseDistance,height=.18,boreRadius=.17){
    const geometry=gearGeometry(r,n,0,height,boreRadius,.075),p=geometry.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),scale=(baseDistance+z)/(baseDistance+height/2);const rho=Math.hypot(x,y);if(rho>boreRadius+.02){const normalFactor=Math.hypot(1,r/(baseDistance+height/2)),rr=r+(rho-r)*normalFactor;p.setXYZ(i,x*scale*rr/rho,y*scale*rr/rho,z);}}
    geometry.computeVertexNormals();return geometry;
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
  // Screw-down caseback with a sapphire display window: a turned steel ring, a coarse fluted tool rim and the glass.
  part(
    "caseback",
    "사파이어 창 스크루다운 케이스백",
    "back",
    lathe([
      [11.5, -5.5],
      [12.4, -5.5],
      [14, -5.3],
      [15.5, -4.7],
      [16.2, -4],
      [16.2, -3.6],
      [15.6, -3.6],
      [15, -4.3],
      [13, -4.95],
      [11.5, -4.95],
      [11.5, -5.5],
    ]),
    mat.satinTurned,
    0,
    0,
    0,
    true,
  );
  const rim = part(
    "caseback-grip",
    "케이스백 공구 결합 테두리",
    "back",
    gearGeometry(15.2, 72, 0, 0.7, 13.6, 0.2),
    mat.polish,
    0,
    0,
    -5.35,
    true,
  );
  part("back-sapphire", "케이스백 사파이어 창", "back", disk(11.6, 0.26), mat.glass, 0, 0, -5.36);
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
    disk(0.3, 9.25),
    mat.polish,
    14.875,
    0,
    0.65,
  );
  stem.rotation.y = PI / 2;
  // Three-piece articulated bracelet: wide brushed centre links staggered half a pitch against the outer links.
  const braceletPath = [];
  let braceletLength = 0;
  for(let i=0;i<=270;i++) {
    const theta=i/100, y=22*Math.cos(theta/2)+18*Math.sin(theta), z=-1.8-23*(1-Math.cos(theta));
    if(i) braceletLength+=Math.hypot(y-braceletPath[i-1].y,z-braceletPath[i-1].z);
    braceletPath.push({theta,y,z,length:braceletLength});
  }
  const LINK_ROWS = 12,
    linkPitch = (braceletLength - 0.51) / LINK_ROWS,
    linkLength = linkPitch - 0.18,
    linkStart = 0.6 + linkLength / 2;
  // 밴드 곡선 위의 한 점: 케이스에서 잰 거리로 위치와 기울기를 얻는다
  function alongBracelet(sign, distance) {
    const d = Math.max(0, Math.min(braceletLength, distance)),
      next = Math.max(1, braceletPath.findIndex(p => p.length >= d)),
      b = braceletPath[next], a = braceletPath[next - 1],
      theta = a.theta + (b.theta - a.theta) * ((d - a.length) / (b.length - a.length || 1));
    return {
      y: sign * (22 * Math.cos(theta / 2) + 18 * Math.sin(theta)),
      z: -1.8 - 23 * (1 - Math.cos(theta)),
      angle: -sign * Math.atan2(23 * Math.sin(theta), -11 * Math.sin(theta / 2) + 18 * Math.cos(theta)),
    };
  }
  function linkGeometry(w) {
    const geo = extrude(rounded(w, linkLength, 0.5), 1.7, 0.2),
      positions = geo.attributes.position,
      normals = geo.attributes.normal;
    for (let j = 0; j < positions.count; j++) {
      const x = positions.getX(j);
      positions.setZ(j, positions.getZ(j) + 0.16 * (1 - Math.pow(x / (w / 2), 2)));
      if (normals.getZ(j) > 0.99) {
        const n = new T.Vector3((0.32 * x) / (w / 2) ** 2, 0, 1).normalize();
        normals.setXYZ(j, n.x, n.y, n.z);
      }
    }
    return geo;
  }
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
    // 엔드 링크: 가운데가 한 칸 더 나와 첫 가운데 링크와 맞닿는다
    const endShape = new T.Shape(), tab = 19.2 * 0.22, reach = 22.6 + linkPitch / 2;
    endShape.moveTo(-9.6, 18.1);
    endShape.quadraticCurveTo(0, 21.2, 9.6, 18.1);
    endShape.lineTo(9.6, 22.6);
    endShape.lineTo(tab, 22.6);
    endShape.lineTo(tab, reach);
    endShape.lineTo(-tab, reach);
    endShape.lineTo(-tab, 22.6);
    endShape.lineTo(-9.6, 22.6);
    endShape.closePath();
    const endGeo = extrude(endShape, 2.2, .22);
    endGeo.scale(1, sign, 1);
    part(`end-link-${sign}`, '곡면 솔리드 엔드 링크', 'bracelet', endGeo, mat.satin, 0, 0, -2.8);
    for (let row = 0; row < LINK_ROWS; row++) {
      const width = 19.2 - Math.min(row, 5) * 0.64,
        outer = alongBracelet(sign, linkStart + row * linkPitch),
        centre = alongBracelet(sign, linkStart + (row + 0.5) * linkPitch);
      for (const col of [-1, 0, 1]) {
        const at = col ? outer : centre,
          w = width * (col ? 0.27 : 0.44) - 0.12;
        const ln = part(
          `link-${sign}-${row}-${col}`,
          `${sign > 0 ? "12" : "6"}시 브레이슬릿 ${row + 1}열 ${col === 0 ? "중앙" : "측면"} 링크`,
          "bracelet",
          linkGeometry(w),
          mat.satin,
          col * width * 0.365,
          at.y,
          at.z,
        );
        ln.rotation.x = at.angle;
      }
      // 핀은 가운데 링크 한복판을 지난다. 그 자리가 곧 바깥 링크끼리 만나는 관절이다
      const py = centre.y - Math.sin(centre.angle) * .8, pz = centre.z + Math.cos(centre.angle) * .8;
      const pin = part(
        `link-pin-${sign}-${row}`,
        "브레이슬릿 연결 핀",
        "bracelet",
        disk(0.19, width - 0.3),
        mat.polish,
        0,
        py,
        pz,
      );
      pin.rotation.y = PI / 2;
      for (const side of [-1, 1]) {
        const head = part(`link-head-${sign}-${row}-${side}`, '링크 핀 헤드', 'bracelet', disk(.3,.12), mat.polish, side * width * .505, py, pz);
        head.rotation.y = PI / 2;
      }
    }
  }
  part(
    "clasp-cover",
    "버클 커버",
    "bracelet",
    extrude(rounded(16.2, 26, 1.4), 1.1, 0.2),
    mat.satin,
    0,
    0,
    -47,
  );
  part(
    "clasp-blade",
    "접이식 버클 블레이드",
    "bracelet",
    extrude(rounded(12, 24, 0.7), 0.45, 0.1),
    mat.polish,
    0,
    0,
    -45.6,
  );
  // 버클 바깥면의 PPADA 각인: 로고의 높이 그림으로 모양을 따고 살짝 파인 어두운 강철로 칠한다
  if (emblemHeight) {
    const mark = part(
      "clasp-engraving",
      "버클 PPADA 각인",
      "bracelet",
      new T.PlaneGeometry(9, 9),
      new T.MeshPhysicalMaterial({
        color: 0x5d6168,
        metalness: 1,
        roughness: 0.48,
        alphaMap: emblemHeight,
        transparent: true,
        alphaTest: 0.2,
        bumpMap: emblemHeight,
        bumpScale: -0.5,
      }),
      0,
      3.2,
      -47.23,
    );
    mark.rotation.y = PI;
  }
  part('clasp-fold', '접이식 안쪽 버클', 'bracelet', extrude(rounded(10, 21, .7), .45, .1), mat.polish, 0, 0, -44.8);
  part('clasp-safety', '버클 안전 잠금판', 'bracelet', extrude(rounded(11, 5, .6), .6, .14), mat.polish, 0, -10, -47.8);
  for (const side of [-1, 1]) {
    part(`clasp-rail-${side}`, '버클 측면 레일', 'bracelet', extrude(rounded(.7, 24, .25), 2, .1), mat.polish, side * 7.6, 0, -46);
    const hinge = part(`clasp-hinge-${side}`, '버클 힌지', 'bracelet', disk(.65, 15.8), mat.polish, 0, side * 12, -45.5);
    hinge.rotation.y = PI / 2;
  }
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
    annulus(15.6,.65,.35),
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
  // PPADA 로고: 사용자가 만든 로고 그림(왕관, 고리 안의 두 겹 P, PPADA 글자)을 그대로 쓴다.
  // 그림의 밝기를 높이로 삼아 판을 밀어 올려(변위) 다이얼 위에 도드라진 금색 부조로 새긴다
  mat.gold = new T.MeshPhysicalMaterial({
    color: emblemMap ? 0xffffff : 0xd9bd82,
    map: emblemMap || null,
    metalness: 1,
    roughness: 0.28,
    transparent: !!emblemMap,
    alphaTest: emblemMap ? 0.3 : 0,
    displacementMap: emblemHeight || null,
    displacementScale: 0.16,
    bumpMap: emblemHeight || null,
    bumpScale: 0.6,
    envMapIntensity: 1.5,
  });
  part("dial-emblem", "PPADA 로고 부조", "dial", new T.PlaneGeometry(6.6, 6.6, 220, 220), mat.gold, 0, 6.35, 3.27);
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
    escDir = (75 * PI) / 180, // Rotate the escapement with the train, retaining wheel/balance clearance.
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
    const outline=s.getPoints(96);
    const inside=(px,py)=>{let ok=false;for(let i=0,j=outline.length-1;i<outline.length;j=i++){const a=outline[i],b=outline[j];if((a.y>py)!==(b.y>py)&&px<(b.x-a.x)*(py-a.y)/(b.y-a.y)+a.x)ok=!ok;}return ok;};
    if(!Array.from({length:16},(_,i)=>inside(x+r*Math.cos(i*TAU/16),y+r*Math.sin(i*TAU/16))).every(Boolean))return false;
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
  const slotAngle=Math.asin(1.05/14.1),slotX=Math.sqrt(14.1**2-1.05**2);
  main.moveTo(slotX,1.05);main.lineTo(9.9,1.05);main.lineTo(9.9,-1.05);main.lineTo(slotX,-1.05);main.absarc(0,0,14.1,-slotAngle,slotAngle,true);main.closePath();
  const pivots = [
    ...TRAIN.map((g) => [g.x, g.y]),
    [balanceCenter.x, balanceCenter.y],
    [forkCenter.x, forkCenter.y],
  ];
  for (const [x, y] of pivots) bore(main, x, y, Math.hypot(x,y)<.01?.7:(x===B.x&&y===B.y?.78:.45));
  const crownAxis=WINDING.find(g=>g.id==='manual-crown-wheel');
  for(const [x,y,r] of [[crownAxis.x,crownAxis.y,.23],[9,3,.27],[10,-3.2,.27],[6,4.5,.27],[2.88,0,.2],[4.38,2.598076211,.2],[6.152653955,2.910642931,.2],[balanceCenter.x+1.344,balanceCenter.y-1.344,.2],...SUPPORTS.map(p=>[p.x,p.y,p.radius+.05])])bore(main,x,y,r);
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
    extrude(main, 0.3, 0.04),
    mat.rhodium,
    0,
    0,
    0.8,
    true,
  );
  const retainer=new T.Shape();
  retainer.absarc(0,0,15,.085,TAU-.085,false);retainer.lineTo(14.3*Math.cos(.085),-14.3*Math.sin(.085));retainer.absarc(0,0,14.3,-.085,.085,true);retainer.closePath();
  part('movement-ring','용두 축 통로가 있는 고정 링','plate',extrude(retainer,.55,.025),mat.satin,0,0,.1,true);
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
      g.id === "escape" ? escapeGeometry(ESC_R, g.teeth) : gearGeometry(g.radius, g.teeth, g.id === "barrel-wheel" ? 0 : 5,.18,g.id==="centre"?.13:0),
      g.id === "escape" ? mat.steelWheel : mat.brass,
      g.x,
      g.y,
      g.z,
    );
    part(
      g.id + "-arbor",
      "단차 축",
      "train",
      g.id==="centre" ? annulus(.23,.15,2.7) : disk(g.id === "escape" ? 0.08 : 0.15, 2.8),
      mat.polish,
      g.x,
      g.y,
      g.id==="centre" ? -1.85 : -0.55,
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
        gearGeometry(g.pinionRadius, g.pinionTeeth, 0, 0.18,g.id==="centre"?.13:0),
        mat.polish,
        g.x,
        g.y,
        g.pinionZ,
      );
  }
  for(const g of SECONDS_TRAIN){
    part(g.id,'중앙 초침 전달 휠','train',gearGeometry(g.radius,g.teeth,4,.16,g.id==='seconds-output'?.095:0),mat.brass,g.x,g.y,g.z);
  }
  const secondsIdler=SECONDS_TRAIN[1];
  part('seconds-idler-staff','초침 중간 휠 축','train',disk(.10,.55),mat.polish,secondsIdler.x,secondsIdler.y,-2.03);
  ring('seconds-idler-bearing','초침 중간 휠 받침','bridges',.34,.12,.06,mat.ruby,secondsIdler.x,secondsIdler.y,-2.35);
  part('seconds-staff','중앙 초침 축','train',disk(.095,6.4),mat.polish,0,0,1.1);
  ring(
    "barrel-drum",
    "배럴 드럼",
    "train",
    4.0,
    3.85,
    0.85,
    mat.brass,
    B.x,
    B.y,
    -0.25,
  );
  const springStrip = new T.BufferGeometry();
  const springPositions=new Float32Array((SPRING_SEGMENTS+1)*4*3), springIndices=[];
  for(let i=0;i<SPRING_SEGMENTS;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;springIndices.push(a,b,a+4,b,b+4,a+4);}
  springStrip.setAttribute("position",new T.BufferAttribute(springPositions,3));
  springStrip.setIndex(springIndices);
  let springShapeKey=null;
  function updateMainspring(arbor,charge){
    const key=arbor+charge*13;if(springShapeKey!==null&&Math.abs(key-springShapeKey)<.00001)return;springShapeKey=key;
    const points=springCurve(arbor,charge);
    for(let i=0;i<points.length;i++){const {r,a}=points[i];
      for(let j=0;j<4;j++){const rr=r+(j<2?-.018:.018),k=(i*4+j)*3;springPositions[k]=rr*Math.cos(a);springPositions[k+1]=rr*Math.sin(a);springPositions[k+2]=(j===0||j===3)?-.24:.24;}
    }
    springStrip.attributes.position.needsUpdate=true;springStrip.computeVertexNormals();springStrip.computeBoundingSphere();
  }
  updateMainspring(TAU*4,TAU*4);
  part(
    "mainspring",
    "메인스프링",
    "train",
    springStrip,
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
    gearGeometry(2.304, 40, 4,.18,.62),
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
    ["sliding-pinion", 11.2, 0.65],
    ["winding-pinion", WINDING.find(g=>g.id==='manual-crown-wheel').x+1.935, 0.675],
  ]) {
    const n = part(
      id,
      id,
      "keyless",
      id==='winding-pinion'?bevelGear(r,12,1.935,.18,.32):gearGeometry(r,12,0,.18,.32),
      mat.polish,
      x,
      0,
      0.65,
    );
    n.rotation.y = PI / 2;
    n.scale.z = id==='winding-pinion'?1:3;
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
      extrude(shape(pts), 0.10, 0.01),
      mat.polish,
      0,
      0,
      2.14,
    );
  [
    [8, 2],
    [10, -2],
    [6, 4.5],
  ].forEach(([x, y], i) =>
    screw("setting-screw-" + i, "keyless", x, y, 2.30, 0.3),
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
    [-0.3, 1.1],
    [-0.16, 0.7],
    [0, 0.5],
    [0.07, 0.22],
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
      [alongU(forkCenter, 0.75, 0.8), alongU(forkCenter, -0.75, 0.8), alongU(forkCenter, -0.75, 3.4), alongU(forkCenter, 0.75, 3.4)],
      [[forkCenter.x, forkCenter.y, 0.4]],
    ],
  ]) {
    const contour=id==='barrel-bridge'?[[2,-.5],[7,-.5],[10,-2],[10,-6],[2,-6]]:id==='train-bridge'?[[1,.7],[1,-1.5],[-1.5,-4],[-6.2,-4],[-9,-1],[-9,.4],[-7,.4],[-5,-.7],[-2,.7]]:pts;
    const sh = shape(contour);
    for (const [x, y, r] of holes) bore(sh, x, y, r);
    part(
      id,
      id,
      "bridges",
      extrude(sh, 0.24, 0.025),
      mat.rhodium,
      0,
      0,
      -2.68,
      true,
    );
  }
  // 브리지 나사: 각 브리지의 발 위에만 박는다(허공에 뜬 나사가 없게)
  [
    ...SUPPORTS.map(p=>[p.x,p.y]),
    [balanceCenter.x * 1.6, balanceCenter.y * 1.6],
    alongU(forkCenter, 0, 2.9),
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
  // Upper and lower automatic bridges enclose the actual winding gear planes.
  const ab=shape([[-6,6],[2,6],[5,1],[2,-2],[-3,-2],[-6,1]]);
  for(const g of WINDING.filter(g=>['reverser-a','reverser-b','reduction-wheel','automatic-intermediate'].includes(g.id))) bore(ab,g.x,g.y,.4);
  bore(ab,0,0,1.85);
  for(const [id,z] of [['automatic-bridge',-2.79],['automatic-upper-bridge',-4.55]])
    part(id,'자동감기 브리지','automatic',extrude(ab,.06,.01),mat.rhodium,0,0,z,true);
  const windingAxes=new Map();
  for(const g of WINDING){
    const m=g.id.includes('ratchet')||g.id.includes('crown')?mat.steelWheel:mat.brass;
    part(g.id,g.id,'automatic',g.id==='manual-crown-wheel'?bevelGear(g.radius,g.teeth,.585):gearGeometry(g.radius,g.teeth,g.radius>1.9&&!g.id.includes('reverser')?4:0),m,g.x,g.y,g.z);
    const key=g.x.toFixed(5)+','+g.y.toFixed(5);
    const axis=windingAxes.get(key);
    if(axis){axis.min=Math.min(axis.min,g.z);axis.max=Math.max(axis.max,g.z+.18);}
    else windingAxes.set(key,{id:g.id,x:g.x,y:g.y,min:g.z,max:g.z+.18});
  }
  for(const a of windingAxes.values()){
    part(a.id+'-winding-shaft','감기 기어 연결축','automatic',disk(.15,a.max-a.min+.24),mat.polish,a.x,a.y,(a.max+a.min)/2);
    ring(a.id+'-winding-seat','감기 축받이','automatic',.4,.17,.08,mat.polish,a.x,a.y,a.min-.12);
    jewel(a.id+'-bearing','automatic',a.x,a.y,a.min-.16,.26);
  }
  const clickAngle=-1.4, clickX=B.x+Math.cos(clickAngle)*3.35, clickY=B.y+Math.sin(clickAngle)*3.35;
  const click=part('click','래칫 멈춤쇠','automatic',extrude(shape([[.8,0],[.1,.28],[-.6,.24],[-.7,-.25],[.1,-.25]]),.14,.02),mat.polish,clickX,clickY,-3);
  click.rotation.z=clickAngle+PI;
  screw('click-screw','automatic',clickX,clickY,-3.2,.22);

  const rotorPivot = new T.Group();
  rotorPivot.position.z = -5.0;
  layers.get("rotor").node.add(rotorPivot);
  const rs = new T.Shape();
  rs.absarc(0, 0, 12.8, PI - 0.12, TAU + 0.12, false);
  rs.absarc(0, 0, 9.25, TAU + 0.12, PI - 0.12, true);
  rs.closePath();
  const rotor = part(
    "rotor-weight",
    "로터 외곽 중량 추",
    "rotor",
    extrude(rs, 0.5, 0.1),
    mat.satin,
  );
  rotorPivot.add(rotor);
  const web = new T.Shape();
  web.moveTo(-9.35, 0);
  web.absarc(0, 0, 9.35, PI, TAU, false);
  web.lineTo(2.1, 0);
  web.absarc(0, 0, 2.1, 0, PI, false);
  web.closePath();
  for (let i = 0; i < 3; i++) {
    const a = PI + (i * PI) / 3 + 0.12,
      b = PI + ((i + 1) * PI) / 3 - 0.12,
      h = new T.Path();
    h.absarc(0, 0, 7.8, a, b, false);
    h.absarc(0, 0, 3, b, a, true);
    h.closePath();
    web.holes.push(h);
  }
  const rotorBore = new T.Path();
  rotorBore.absarc(0, 0, 1.81, 0, TAU, true);
  web.holes.push(rotorBore);
  const rotorWeb = part(
    "rotor-web",
    "로터 중앙 슬롯 플레이트",
    "rotor",
    extrude(web, 0.28, 0.035),
    rotorMap ? metal(0xc9cdd0, 0.32, rotorMap) : mat.rhodium,
  );
  rotorPivot.add(rotorWeb);
  const axle = part("rotor-axle", "로터 축", "rotor", disk(0.25, 1.15), mat.polish,0,0,.4);
  rotorPivot.add(axle);
  const rscrew = screw("rotor-screw", "rotor", 0, 0, -0.1, 0.6);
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
    gearGeometry(0.72, 12, 0,.18,.23),
    mat.polish,
    0,
    0,
    1.9,
  );
  // ---- 빠져 있던 부품들 ----
  // 태엽 감기: 클릭 스프링, 태엽통 축
  part("click-spring", "클릭 스프링 와이어", "automatic", new T.TorusGeometry(1.0, 0.04, 6, 40, PI * 0.8), mat.polish, B.x+Math.cos(clickAngle)*4.3, B.y+Math.sin(clickAngle)*4.3, -3);
  part("barrel-arbor", "태엽통 축", "train", disk(0.5, 4), mat.polish, B.x, B.y, -1.1);
  // 축받이 보석: 브리지 쪽 네 개, 지판 쪽 네 개, 이스케이프 휠의 덮개 보석 두 개
  jewel("escape-cap-0", "bridges", ESC.x, ESC.y, -2.9, 0.26);
  jewel("escape-cap-1", "plate", ESC.x, ESC.y, 0.6, 0.26);
  // 시간 맞춤 중간 바퀴 두 개(분 바퀴와 맞물려 늘 같이 돈다)와 요크 스프링
  const IW = { x: 2.88 + 3.0 * Math.cos(PI / 3), y: 3.0 * Math.sin(PI / 3) },
    SW = { x: IW.x + 1.8 * Math.cos(PI / 18), y: IW.y + 1.8 * Math.sin(PI / 18) };
  {
    part("setting-wheel", "세팅 휠", "keyless", gearGeometry(0.96, 16, 0), mat.brass, SW.x, SW.y, 1.9);
    part("intermediate-setting-wheel", "중간 세팅 휠", "keyless", gearGeometry(0.84, 14, 0), mat.brass, IW.x, IW.y, 1.9);
    part("yoke-spring", "요크 스프링", "keyless", extrude(shape([[8, -3.4], [11.6, -4.2], [11.7, -3.9], [8.1, -3.1]]), 0.12, 0.02), mat.polish, 0, 0, 1.45);
  }
  // 자동감기: 로터 베어링(바깥 고리와 구슬 일곱 개)
  ring("rotor-bearing", "로터 베어링 고리", "rotor", 1.75, 1.2, 0.3, mat.polish, 0, 0, -4.65);
  for (let i = 0; i < 7; i++) {
    const a = (i * TAU) / 7;
    part("bearing-ball-" + i, "베어링 구슬", "rotor", new T.SphereGeometry(0.2, 16, 12), mat.polish, Math.cos(a) * 1.0, Math.sin(a) * 1.0, -4.5);
  }
  // 다이얼 쪽: 시 바퀴를 눌러 주는 다이얼 와셔, 다이얼 발 두 개
  ring("dial-washer", "다이얼 와셔", "keyless", 1.1, 0.75, 0.05, mat.brass, 0, 0, 2.2);
  [
    [9.5, 6.5],
    [-9.5, -6.5],
  ].forEach(([x, y], i) => part("dial-foot-" + i, "다이얼 발", "dial", disk(0.3, 1.4), mat.brass, x, y, 2.2));
  // Store transforms only after reparenting has established the final assembly hierarchy.
  // Functional subassemblies: every mesh belongs to its supporting layer or moving parent.
  for (const g of TRAIN) {
    ring(`${g.id}-bridge-seat`, '브리지 보석 받침', 'bridges', .65, .35, .08, mat.polish, g.x, g.y, -2.45);
    jewel(`${g.id}-bridge-jewel`, 'bridges', g.x, g.y, -2.42, .34);
    ring(`${g.id}-endshake-collar`, '축 끝 단차 칼라', 'train', .24, .16, .10, mat.polish, g.x, g.y, g.z+.24);
  }
  for (const id of ['reverser-a','reverser-b']) {
    const parent = parts.find(p=>p.id===id).node;
    // Reverser cage and ratchet components share the wheel's transform.
    const cage = ring(`${id}-cage`, '리버서 케이지', 'automatic', 1.6, 1.18, .14, mat.red, 0, 0, -.24);
    parent.add(cage);
    const hub = part(`${id}-inner-ratchet`, '리버서 내부 래칫', 'automatic', gearGeometry(.8,12,0,.12), mat.polish, 0,0,-.3);
    parent.add(hub);
    for(let i=0;i<3;i++) {
      const a=i*TAU/3;
      const pawl=part(`${id}-pawl-${i}`, '리버서 멈춤쇠', 'automatic', extrude(shape([[-.35,-.12],[.35,-.12],[.22,.16],[-.3,.1]]),.09,.015),mat.polish,Math.cos(a)*.94,Math.sin(a)*.94,-.27);
      pawl.rotation.z=a+PI/2; parent.add(pawl);
      const pivot=part(`${id}-pawl-pivot-${i}`, '리버서 멈춤쇠 축', 'automatic', disk(.09,.2),mat.polish,Math.cos(a)*1.02,Math.sin(a)*1.02,-.21);
      parent.add(pivot);
    }
    ring(`${id}-lower-bearing`, '리버서 하부 축받이', 'automatic', .48,.18,.18,mat.brass,parent.position.x,parent.position.y,-2.9);
  }
  // Barrel end bearings and the slipping attachment at the outside of the spring.
  for(const [side,z] of [['upper',.62],['lower',-.52]]) {
    ring(`barrel-bushing-${side}`, '태엽통 축 부싱', 'train', .72,.5,.12,mat.polish,B.x,B.y,z);
  }
  part('mainspring-bridle','태엽 슬리핑 브라이들','train',new T.TorusGeometry(3.68,.065,8,48,PI*.65),mat.satin,B.x,B.y,.15);
  const hook=part('mainspring-hook','태엽 축 후크','train',new T.BoxGeometry(.38,.15,.2),mat.polish,B.x+.42,B.y,.16);
  // Stem seals and clutch support are coaxial with the crown, not floating washers.
  for(const [id,x,r] of [['stem-seal',18.4,.55],['tube-seal',20.2,.95],['crown-seal',21.2,1.45]]) {
    const seal=ring(id,'용두 방수 패킹','case',r,r*.72,.2,mat.gasket,x,0,0);
    seal.rotation.y=PI/2;
  }
  for(const [id,x,y] of [['setting-lever-pivot',9,3],['yoke-pivot',10,-3.2],['jumper-pivot',6,4.5]]) {
    part(id,'시간 맞춤 레버 축','keyless',disk(.22,1.3),mat.polish,x,y,1.6);
    ring(`${id}-collar`,'레버 축 받침','keyless',.45,.24,.08,mat.satin,x,y,2.02);
  }
  for(const [id,x,y] of [['minute',2.88,0],['intermediate',IW.x,IW.y],['setting',SW.x,SW.y]]) {
    part(`${id}-setting-post`,'세팅 기어 지지축','keyless',disk(.15,1.2),mat.polish,x,y,1.55);
    ring(`${id}-setting-washer`,'세팅 기어 받침','keyless',.38,.16,.07,mat.satin,x,y,2.15);
  }
  const settingCover=rounded(6.2,6.6,.5);
  const settingWindow=new T.Path();
  settingWindow.absellipse(0,0,1.8,2.4,0,TAU,true,0);
  settingCover.holes.push(settingWindow);
  for(const x of [-2.3,2.3]) bore(settingCover,x,0,.27);
  part('setting-retainer','시간 맞춤 기구 고정판','keyless',extrude(settingCover,.15,.04),mat.rhodium,8,.2,2.32);
  for(const x of [5.7,10.3]) screw(`setting-retainer-${x}`,'keyless',x,.2,2.52,.3);
  // Shock-bearing carrier, cap, retaining spring and adjustment screw.
  ring('balance-endstone-seat','밸런스 덮개 보석 받침','bridges',1.1,.75,.12,mat.brass,balanceCenter.x,balanceCenter.y,-3.02);
  part('balance-stud-clamp','헤어스프링 스터드 클램프','balance',extrude(rounded(.8,.5,.12),.15,.03),mat.polish,balanceCenter.x+1.344,balanceCenter.y-1.344,BAL_Z+.72);
  screw('balance-stud-screw','balance',balanceCenter.x+1.344,balanceCenter.y-1.344,BAL_Z+.9,.17);
  // Rotor race and cage encircle the actual seven rolling elements.
  ring('rotor-bearing-inner-race','로터 베어링 내륜','rotor',.8,.4,.3,mat.polish,0,0,-4.65);
  const bearingCage=new T.Shape();
  bearingCage.absarc(0,0,1.19,0,TAU,false);
  bore(bearingCage,0,0,.81);
  for(let i=0;i<7;i++) bore(bearingCage,Math.cos(i*TAU/7),Math.sin(i*TAU/7),.18);
  part('rotor-bearing-cage','로터 베어링 케이지','rotor',extrude(bearingCage,.02,0),mat.brass,0,0,-4.64);
  // Recessed screw seats and separate stand-offs visibly connect bridges to the plate.
  for(const [i,p] of SUPPORTS.entries()) {
    ring(`bridge-screw-seat-${i}`,'브리지 나사 받침','bridges',.65,.32,.1,mat.polish,p.x,p.y,-2.8);
    part(p.id,'브리지 지지 기둥','bridges',disk(p.radius,p.zMax-p.zMin),mat.rhodium,p.x,p.y,(p.zMin+p.zMax)/2);
    screw(`support-screw-${i}`,'bridges',p.x,p.y,-4.0,.32);
  }
  // Existing auxiliary plates also use isolated material state.
  const plateIds=new Set(['rotor-web','setting-retainer']);
  for(const p of parts)if(plateIds.has(p.id)) {p.structural=true;p.node.material=p.node.material.clone();}
  const springDrive=createSpringDrive();
  let previousManualWind=0,previousSeconds=null,displayTime=Date.now();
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
    keyless: 0,
    plate: 0,
    train: 0,
    balance: 0,
    bridges: 0,
    automatic: 0,
    rotor: 0,
    back: -16,
    case: 0,
    bracelet: 0,
  };

  function pose(explode = 0) {
    explode = Math.max(0, Math.min(1, explode));
    for (const l of categories) {
      // Keep movement and rotor centred; only the joined face and caseback clear sideways.
      const lateral = ["crystal", "bezel", "hands", "dial"].includes(l.id)
        ? -42
        : l.id === "back"
          ? 42
          : 0;
      // Keep the face assembled and clear the central movement laterally; retain the compact axial gaps.
      const face = ["crystal", "bezel", "hands", "dial"].includes(l.id);
      const depth = face ? offsets.dial : offsets[l.id];
      l.node.position.set(lateral * explode, 0, depth * explode * 0.5);
    }
    for (const p of parts) p.node.position.copy(p.home);
    // Keep bridges visible as solid metal in both modes.
    inspect(explode > .04);
  }
  let inspected = null;
  function inspect(on) {
    if (inspected === !!on) return;
    inspected = !!on;
    for (const p of parts)
      if (p.structural) {
        const m = p.node.material;
        m.transparent = !!on;
        m.opacity = on ? 0.2 : 1;
        m.depthWrite = !on;
        m.needsUpdate = true;
        if(p.outline) p.outline.visible = false;
      }
  }
  // 맞물린 두 톱니: 앞 톱니(a)의 이가 뒤 톱니(b)의 골에 들어가는 b 의 각도
  const meshAngle = (ax, ay, na, ta, bx, by, nb) => {
    const phi = Math.atan2(by - ay, bx - ax);
    return phi + PI - PI / nb + (na / nb) * (phi - ta);
  };
  const node = (id) => parts.find((p) => p.id === id).node;
  // 태엽 감기 톱니: 래칫 휠이 돌면 크라운 휠이 맞물려 반대로 돈다
  function syncWinding(){
    for(const [id,angle] of Object.entries(springDrive.angles())) node(id).rotation.z=angle;
    for(const id of ['barrel-arbor','barrel-arbor-cap','mainspring-hook']) node(id).rotation.z=springDrive.state.arbor;
    const hook=node('mainspring-hook'),phase=springDrive.state.arbor;hook.position.x=B.x+.48*Math.cos(phase);hook.position.y=B.y+.48*Math.sin(phase);
    updateMainspring(phase,springDrive.state.charge);
    node('mainspring-bridle').rotation.z=springDrive.state.barrel+springDrive.state.slip;
    const a=springDrive.angles()['manual-crown-wheel'];
    node('winding-pinion').rotation.z=PI-PI/12-a*36/12;
    node('sliding-pinion').rotation.z=PI-PI/12-a*36/12;
  }
  function wind(angle) {
    springDrive.windArbor(Math.max(0,angle-previousManualWind));
    previousManualWind=angle; syncWinding();
  }
  function setTime(date) {
    displayTime=date.getTime();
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
    springDrive.trackBarrel(angles['barrel-wheel']);
    const secondsPhase=secondsAngles(angles.fourth);for(const [id,a] of Object.entries(secondsPhase))node(id).rotation.z=a;
    node('seconds-staff').rotation.z=secondsPhase['seconds-output'];
    if(previousSeconds!==null){const next=displayTime-(secondsPhase['seconds-output']-previousSeconds)*60000/TAU;setTime(new Date(next));displayTime=next;}
    previousSeconds=secondsPhase['seconds-output'];
    for(const id of ['barrel-drum','barrel-cover']) node(id).rotation.z=angles['barrel-wheel'];
    syncWinding();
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
    if (previousTilt !== null) {
      const delta=Math.atan2(Math.sin(a-previousTilt),Math.cos(a-previousTilt))*.45;
      springDrive.rotateRotor(delta);
      rotorPivot.rotation.z=springDrive.state.rotor;
    }
    previousTilt=a;syncWinding();
  }
  setTime(new Date());
  wind(0);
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
    springDrive,
  };
}
