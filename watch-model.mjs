import {overcoilGeometry,updateOvercoilGeometry,shockSpringGeometry,steppedStaffGeometry,trainStaffGeometry,flatBridleGeometry,sawtoothRatchetGeometry,ratchetProfileRadius,faceClutchGeometry,pillowLinkGeometry,endLinkGeometry,fixMirroredWinding} from './watch-detail-geometry.mjs?v=9';
import { milledLevels, nestLoops } from './watch-milled-plate.mjs';
import { arcTextGeometry } from './watch-engraving.mjs';
import { TRACED } from './watch-traced-layers.mjs?v=1';
import {capJewelGeometry,holeJewelGeometry,movableJewelSettingGeometry,shockHousingGeometry,fixedJewelSettingGeometry} from './watch-jewel-geometry.mjs?v=2';
import {toothProfile} from './watch-tooth-profile.mjs?v=1';
import { TRAIN, trainAngles, SECONDS_TRAIN, secondsAngles, escapeWheelAngle } from "./watch-kinematics.mjs?v=7";
import {springCurve,SPRING_SEGMENTS} from './watch-spring.mjs?v=1';
import {WINDING,SUPPORTS,createSpringDrive,ROCKER,rockerCentre,STEM_RATIO} from './watch-drive.mjs?v=8';
// PPADA dial and emblem on a 3230-reference automatic watch reconstruction. Scene units are millimetres.
// External diameter is documented; internal profiles/tooth counts are visual reconstructions.
export function createWatch(
  T,
  { dialMap = null, brushMap = null, rotorMap = null, emblemMap = null, emblemHeight = null } = {},
) {
  const PI = Math.PI,
    TAU = 2 * PI,
    root = new T.Group(),
    parts = [],
    layers = new Map();
  const source =
    "PPADA 다이얼 · 공개 실물 사진과 수리 영상 기반 자동 무브먼트 재구성";
  const metal = (color, roughness, map = null) =>
    new T.MeshPhysicalMaterial({
      color,
      roughness,
      metalness: 1,
      // Brushed grain modulates roughness and a faint bump; it never tints the steel.
      roughnessMap: map,
      bumpMap: map,
      bumpScale: map ? .004 : 0,
      anisotropy: map ? .85 : .1,
      anisotropyRotation: 0,
    });
  const mat = {
    polish: metal(0xe4e7eb, 0.095),
    screwHead: metal(0xe8ebee, 0.3),
    satin: metal(0xd5d8db, 0.29, brushMap),
    whiteGold: metal(0xe9e6de, 0.18),
    rhodium: metal(0xc4c8cd, 0.32, brushMap),
    brass: metal(0xcdb16f, 0.3),
    // Gilded balance (rim, arms, adjusting nuts) as on the reference calibre.
    balanceGold: metal(0xdcb860, 0.2),
    // Gold-filled engraving on the rotor band.
    engraveGold: metal(0xb88628, 0.38),
    dark: metal(0x21252a, 0.45),
    steelWheel: metal(0xcfd3d8, 0.36, brushMap),
    blue: metal(0x224aac, 0.28),
    rotorSteel: metal(0xaeb4ba,0.38,rotorMap||brushMap),
    // Heavy rim reads darker than the bright inner ring on the reference rotor.
    rotorRim: metal(0x90969e, 0.34),
    rotorPocket: metal(0xa3a8af, 0.55),
    rotorRace: metal(0x34373c, 0.35),
    rotorBall: metal(0x5d636b, 0.12),
    rotorCage: metal(0xc9a24e, 0.32),
    ruby: new T.MeshPhysicalMaterial({
      color: 0xbc174c,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 1,
    }),
    red: metal(0x6d1c2b, 0.43),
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
  // The service side photograph shows a compact movement stack. A common
  // affine depth transform preserves every existing gear engagement and all
  // nested moving parents. This is reconstructed depth, not factory sizing.
  const movementDepth=.78,movementOffset=-.65*movementDepth;
  const movementRoot=new T.Group();movementRoot.name='movement';
  movementRoot.scale.z=movementDepth;movementRoot.position.z=movementOffset;
  root.add(movementRoot);
  for(const id of ['plate','train','balance','keyless','bridges','automatic','rotor'])movementRoot.add(layers.get(id).node);
  const movementZ=worldZ=>(worldZ-movementOffset)/movementDepth;
  const shape = (pts) => {
    const s = new T.Shape();
    pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    s.closePath();
    return s;
  };
  // Machined outline through the given corner points as one smooth closed curve (centripetal
  // Catmull-Rom): no straight edges and no sharp corners, as on real levers and bridges.
  const smoothShape = (pts, samples = 72) => {
    const curve = new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0)), true, 'centripetal');
    return new T.Shape(curve.getPoints(samples).slice(0, -1).map(v => new T.Vector2(v.x, v.y)));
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
    // Structural plates get their own material (for per-plate state); remember the shared source
    // so page-level finish tuning can be copied onto the clone.
    const own = structural ? Object.assign(material.clone(), { userData: { ...material.userData, source: material } }) : material;
    const node = new T.Mesh(geometry, own);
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
      if(category==='bridges'||category==='automatic'||category==='rotor'){
        const edge=geometry.clone(),indices=[];edge.clearGroups();
        for(const group of geometry.groups)if(group.materialIndex===1)for(let i=group.start;i<group.start+group.count;i++)indices.push(geometry.index?geometry.index.getX(i):i);
        edge.setIndex(indices);
        if(indices.length){const bevel=new T.Mesh(edge,mat.polish);bevel.name='machined-edge';node.add(bevel);}
      }
    }
    parts.push(p);
    layers.get(category).parts.push(p);
    return node;
  }
  const ring = (id, name, c, ro, ri, h, m, x, y, z, structural = false) =>
    part(id, name, c, annulus(ro, ri, h), m, x, y, z, structural);
  const slotMat = Object.assign(mat.dark.clone(), { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  function screw(id, c, x, y, z, r = 0.42) {
    // Domed, polished head with a crisp chamfer ring and a narrow slot cut right across it,
    // like the slotted bridge screws of the reference movement (not a flat blunt disc).
    const prof = [[0,.275],[r*.32,.264],[r*.58,.236],[r*.78,.196],[r*.86,.172],[r*.9,.156],[r,.11],[r,.012],[r*.96,0],[0,0]]
      .map(([u,v])=>new T.Vector2(u,v));
    const dome = new T.LatheGeometry(prof.reverse(), 96);
    dome.rotateX(PI / 2);
    const head = part(
      id,
      "홈붙이 고정 나사",
      c,
      dome,
      mat.screwHead,
      x,
      y,
      z,
    );
    // The slot is a dark band laid exactly on the dome (no geometry outside the head envelope).
    {const top=[[0,.275],[r*.32,.264],[r*.58,.236],[r*.78,.196],[r*.86,.172],[r*.9,.156],[r,.11]],
      hAt=u=>{u=Math.abs(u);for(let k=1;k<top.length;k++)if(u<=top[k][0]){const[a0,b0]=top[k-1],[a1,b1]=top[k];return b0+(b1-b0)*(u-a0)/(a1-a0);}return .11;},
      w=Math.max(.03,r*.1),N=40,v=[],ix=[];
     for(let k=0;k<=N;k++){const u=-r*1.002+2*r*1.002*k/N,zz=(Math.abs(u)>r*.995?.07:hAt(u))+.006;v.push(u,-w,zz,u,w,zz);if(k){const q=2*k;ix.push(q-2,q,q-1,q-1,q,q+1);}}
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
     const slot=new T.Mesh(g,slotMat);slot.name='screw-slot';head.add(slot);}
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
  function gearGeometry(r, n, spokes = 5, height = 0.18, boreRadius=0, toothWidth=null) {
    const s = new T.Shape(),
      pitch = TAU / n,
      mod = (2 * r) / n,
      tip = r + mod * 0.72,
      root = r - mod * 1.3,
      w = toothWidth??.17;
    const half = [
      [0.5, root],
      [w + 0.085, root],
      [w + 0.02, r - mod * 0.4],
      [w, r],
      [w * 0.82, r + mod * 0.42],
      [w * 0.55, r + mod * 0.74],
      [w * 0.2, tip],
    ];
    const prof = toothWidth===null ? toothProfile(r,n) : [...half.map(([f, rr]) => [-f, rr]), ...half.slice().reverse()];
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
      // Vertical polished flank at the lug-exit radius: the lug flanks continue it, so each side
      // reads as one frame from lug to lug.
      [15.8, -4],
      [18.5, -4],
      [19.3, -3.6],
      [19.55, -3.05],
      [19.55, 1.95],
      [19.3, 2.6],
      [18.6, 3],
      [16, 3],
      [15.8, -4],
    ]),
    mat.polish,
  );
  for (const sign of [-1, 1])
    for (const side of [-1, 1]) {
      const s = new T.Shape();
      // The outer flank leaves the case circle tangentially (no corner, no seam): <(O)>.
      // Exit point on r = 19.55 at 31.8 degrees; the first control follows the circle tangent.
      s.moveTo(9.7, 14);
      s.bezierCurveTo(12.6, 13.2, 15.0, 11.5, 16.62, 10.3);
      s.bezierCurveTo(15.05, 12.9, 14.0, 18.6, 13.0, 22.4);
      s.quadraticCurveTo(12.9,22.7,12.55,22.7);
      s.lineTo(10.05,22.7);
      s.quadraticCurveTo(9.75,22.7,9.8,22.3);
      s.bezierCurveTo(10.05,19.5,10.05,16.7,9.7,14);
      const g = extrude(s, 3.31, 0.34);
      const pos = g.attributes.position,
        nor = g.attributes.normal;
      for (let j = 0; j < pos.count; j++) {
        const y = pos.getY(j),
          t = Math.max(0, (y - 13) / 10);
        // Lug root grows to the full height of the case flank, so the lug flank and the case side
        // read as one continuous frame from lug to lug; the tips keep the bracelet fit.
        const e = Math.min(1, Math.max(0, 1 - (y - 14) / 5)) ** 2, u = (pos.getZ(j) + .34) / 3.99;
        pos.setZ(j, pos.getZ(j) + e * (u * .6 - (1 - u) * 1.46) - 2.65 * t * t);
        if (nor.getZ(j) > 0.99) {
          const n = new T.Vector3(0, 0.53 * t, 1).normalize();
          nor.setXYZ(j, n.x, n.y, n.z);
        }
      }
      g.scale(side, sign, 1);
      // Mirrored copies must keep outward-facing triangles, or they render inside-out.
      if(side*sign<0)fixMirroredWinding(g);
      part(
        `lug-${sign}-${side}`,
        "곡면 러그",
        "case",
        g,
        // Brushed lug tops; polished flanks and chamfers as on the Oyster case.
        [mat.satin,mat.polish],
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
      // Asymmetric dome: almost vertical at the crystal, long gentle fall outward.
      [16.15, 2.7],
      [18.95, 2.7],
      [19.05, 2.95],
      [18.8, 3.5],
      [18.25, 4.05],
      [17.45, 4.55],
      [16.6, 4.84],
      [16.25, 4.84],
      [16.15, 4.62],
      [16.15, 2.7],
    ]),
    mat.polish,
  );
  part(
    "rehaut",
    "내측 리하우트",
    "case",
    lathe([[15.58,2.8],[16.25,2.8],[16.25,4.6],[16.08,4.6],[15.58,3.25],[15.58,2.8]]),
    mat.polish,
    0,
    0,
    0,
  );
  part(
    "sapphire",
    "사파이어 크리스털",
    "crystal",
    (()=>{const g=new T.LatheGeometry([[0,-.325],[15.87,-.325],[16.07,-.21],[16.12,-.08],[16.12,.13],[15.97,.325],[0,.325]].map(([r,z])=>new T.Vector2(r,z)),192);g.rotateX(PI/2);return g;})(),
    mat.glass,
    0,
    0,
    4.85,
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
      // Cut thread on the flank: four 0.1 mm turns, kept inside the 16.2 mm envelope.
      ...[0,1,2,3].flatMap(k=>[[16.02,-3.95+k*.1],[16.2,-3.9+k*.1]]),
      [16.2, -3.6],
      [15.6, -3.6],
      [15, -4.3],
      [13, -4.95],
      [0, -4.95],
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
    (()=>{const s=new T.Shape();for(let i=0;i<22;i++)for(const [f,r] of [[0,2.38],[.18,2.64],[.48,2.64],[.72,2.38]]){const a=(i+f)*TAU/22;i||f?s.lineTo(r*Math.cos(a),r*Math.sin(a)):s.moveTo(r*Math.cos(a),r*Math.sin(a));}s.closePath();return extrude(s,1.7,.07);})(),
    // Own material: a stronger reflection keeps the crown from sinking into shadow.
    Object.assign(mat.polish.clone(),{envMapIntensity:1.3}),
    19.95,
    0,
    0,
  );
  crown.rotation.y = PI / 2;
  const cap = part(
    "crown-cap",
    "용두 끝면",
    "case",
    disk(2.4, 0.25),
    mat.polish,
    21.75,
    0,
    0,
  );
  cap.rotation.y = PI / 2;
  const tube = part(
    "crown-tube",
    "용두 튜브",
    "case",
    disk(1.05, 0.9),
    mat.satin,
    19.45,
    0,
    0,
  );
  tube.rotation.y = PI / 2;
  const stem = part(
    "stem",
    "와인딩 스템",
    "keyless",
    (()=>{const profile=[[0,-4.625],[.27,-4.625],[.27,-3.7],[.3,-3.7],[.3,-3.3],[.21,-3.3],[.21,-2.9],[.3,-2.9],[.3,3.6],[.24,3.6],[.24,4.625],[0,4.625]];const g=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),48);g.rotateX(PI/2);return g;})(),
    mat.polish,
    14.875,
    0,
    0.65,
  );
  stem.rotation.y = PI / 2;
  // Oyster bracelet as on the 3230-equipped Oyster Perpetual 41 (m134300): broad,
  // flat three-piece solid links in brushed Oystersteel, outer links offset half a
  // link from the centre link, ~3 mm thick, tapering from the lug width toward
  // the clasp (21 -> ~18 mm, scaled to this case). Link pitch is estimated from
  // photographs; Rolex publishes no link dimensions.
  // Distinct finishes: long-grain satin tops vs mirror-polished flanks and chamfers.
  const braceletSatin=mat.satin.clone();Object.assign(braceletSatin,{roughness:.46,anisotropy:.85,anisotropyRotation:0,envMapIntensity:1.35});braceletSatin.color.set(0xe2e5ea);
  const knuckleSteel=new T.MeshPhysicalMaterial({color:0x1c1f24,metalness:.85,roughness:.55});
  const braceletPolish=mat.polish.clone();Object.assign(braceletPolish,{roughness:.04,envMapIntensity:1.35});braceletPolish.color.set(0xedf0f4);
  const braceletZ=-2.65,braceletPath = [];
  let braceletLength = 0;
  for(let i=0;i<=270;i++) {
    const theta=i/100, y=22*Math.cos(theta/2)+18*Math.sin(theta), z=braceletZ-23*(1-Math.cos(theta));
    if(i) braceletLength+=Math.hypot(y-braceletPath[i-1].y,z-braceletPath[i-1].z);
    braceletPath.push({theta,y,z,length:braceletLength});
  }
  const pathAt=distance=>{
    const found=braceletPath.findIndex(p=>p.length>=distance),next=found<0?braceletPath.length-1:Math.max(1,found),b=braceletPath[next],a=braceletPath[next-1];
    const theta=a.theta+(b.theta-a.theta)*Math.min(1,Math.max(0,(distance-a.length)/(b.length-a.length||1)));
    return {theta,y:22*Math.cos(theta/2)+18*Math.sin(theta),z:braceletZ-23*(1-Math.cos(theta)),angle:Math.atan2(23*Math.sin(theta),-11*Math.sin(theta/2)+18*Math.cos(theta))};
  };
  const endLinkOuter=23.25,braceletHinge=braceletPath.find(p=>p.y>=endLinkOuter);
  const linkThickness=3.3,approxPitch=7,rowStart=braceletHinge.length+approxPitch/2+.1,rowCount=Math.round((braceletLength-rowStart)/approxPitch)+1,rowPitch=(braceletLength-rowStart)/(rowCount-1);
  const pathZAtY=y=>{const i=braceletPath.findIndex(p=>p.y>=y);if(i<1)return braceletPath[0].z;const a=braceletPath[i-1],b=braceletPath[i];return a.z+(b.z-a.z)*(y-a.y)/(b.y-a.y);};
  const bandWidth=distance=>18.6-3.9*Math.min(1,Math.max(0,distance-rowStart)/(4*rowPitch));
  const lugTop=y=>{const t=Math.max(0,(y-13)/10);return 2.07-2.65*t*t;},lugBottom=y=>{const t=Math.max(0,(y-13)/10);return -1.92-2.65*t*t;};
  const blend=y=>{const t=Math.min(1,Math.max(0,(y-20.8)/(endLinkOuter-20.8)));return t*t*(3-2*t);};
  const endLinkTemplate=endLinkGeometry(T,{halfWidth:9.1,caseRadius:19.6,outerY:endLinkOuter,polishedHalf:0,grooves:[18.6*.19],step:{halfWidth:18.6*.19,extra:rowPitch/2},
    top:y=>y>endLinkOuter?pathZAtY(y)+.12+linkThickness:lugTop(y)-.2+(braceletHinge.z+.12+linkThickness-(lugTop(y)-.2))*blend(y),
    bottom:y=>y>endLinkOuter?pathZAtY(y)+.12:lugBottom(y)+.4+(braceletHinge.z+.12-(lugBottom(y)+.4))*blend(y)});
  const linkGeometry=new Map(),linkShape=(halfWidth,halfLength,top,wall,plan)=>{const key=[halfWidth,halfLength,top,wall,plan].map(v=>v.toFixed(3)).join();
    if(!linkGeometry.has(key))linkGeometry.set(key,pillowLinkGeometry(T,{halfWidth,halfLength,top,wall,plan}));return linkGeometry.get(key);};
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
    const endGeo=endLinkTemplate.clone();
    if(sign<0){endGeo.scale(1,-1,1);fixMirroredWinding(endGeo);}
    part(`end-link-${sign}`, '곡면 솔리드 엔드 링크', 'bracelet', endGeo, [braceletSatin,braceletPolish], 0, 0, 0);
    for (let row = 0; row < rowCount; row++) {
      const distance=rowStart+row*rowPitch,base=pathAt(distance),width=bandWidth(distance);
      // The last outer pair would run past the clasp; the clasp carries that joint.
      for (const col of row===rowCount-1?[0]:[-1,0,1]) {
        // Outer links bridge two centre links: offset half a pitch, as on the Oyster;
        // the first outer pair meets the stepped end link.
        const outerDistance=Math.min(braceletLength,distance+rowPitch/2),at=col?pathAt(outerDistance):base,w=bandWidth(col?outerDistance:distance);
        // Flat three-piece link, 31:38:31 across, ~0.1 mm hairline seams.
        const x=col*w*(.19+.155),geo=col?linkShape(w*.155-.05,rowPitch/2-.05,.12+linkThickness*.985,linkThickness*.965,14):linkShape(w*.19-.05,rowPitch/2-.05,.12+linkThickness,linkThickness*.975,14);
        const ln = part(
          `link-${sign}-${row}-${col}`,
          `${sign > 0 ? "12" : "6"}시 브레이슬릿 ${row + 1}열 ${col === 0 ? "중앙" : "측면"} 링크`,
          "bracelet",
          geo,
          [braceletSatin,braceletPolish],
          x,
          sign*at.y,
          at.z,
        );
        ln.rotation.x = -sign*at.angle;
      }
      // Inner hinge knuckle at each joint: dark steel fills what shows between
      // rows as the band curves, instead of empty black space.
      if(row){const joint=pathAt(distance-rowPitch/2),k=part(`link-knuckle-${sign}-${row}`,'링크 힌지 코어','bracelet',disk(linkThickness*.36,bandWidth(distance)*.97),knuckleSteel,0,sign*joint.y-Math.sin(-sign*joint.angle)*(.12+linkThickness*.5),joint.z+Math.cos(-sign*joint.angle)*(.12+linkThickness*.5));k.rotation.y=PI/2;}
      const angle=-sign*base.angle,cy=sign*base.y,cz=base.z;
      const pin = part(
        `link-pin-${sign}-${row}`,
        "브레이슬릿 연결 핀",
        "bracelet",
        disk(0.14, width*.985 - 0.2),
        mat.polish,
        0,
        cy - Math.sin(angle)*.8,
        cz + Math.cos(angle)*.8,
      );
      pin.rotation.y = PI / 2;
      for (const side of [-1, 1]) {
        // Pin ends sit flush in the outer link flanks.
        const head = part(`link-head-${sign}-${row}-${side}`, '링크 핀 헤드', 'bracelet', disk(.17,.06), mat.polish, side * (width*.5-.05+.02), cy-Math.sin(angle)*.8, cz+Math.cos(angle)*.8);
        head.rotation.y = PI / 2;
      }
    }
  }
  part(
    "clasp-cover",
    "버클 커버",
    "bracelet",
    extrude(rounded(16.2, 26, 1.4), 1.1, 0.2),
    // Brushed cover with polished chamfers, not a flat dark plate.
    [braceletSatin, braceletPolish],
    0,
    0,
    -47.85,
  );
  part(
    "clasp-blade",
    "접이식 버클 블레이드",
    "bracelet",
    extrude(rounded(12, 24, 0.7), 0.45, 0.1),
    mat.polish,
    0,
    0,
    -46.43, // 0.02 mm clear of the cover so the two faces never share a plane
  );
  part('clasp-fold', '접이식 안쪽 버클', 'bracelet', extrude(rounded(10, 21, .7), .45, .1), mat.polish, 0, 0, -45.65);
  part('clasp-safety', '버클 안전 잠금판', 'bracelet', extrude(rounded(11, 5, .6), .6, .14), mat.polish, 0, -10, -48.65);
  for (const side of [-1, 1]) {
    part(`clasp-rail-${side}`, '버클 측면 레일', 'bracelet', extrude(rounded(.7, 24, .25), 2, .1), mat.polish, side * 7.6, 0, -46.85);
    const hinge = part(`clasp-hinge-${side}`, '버클 힌지', 'bracelet', disk(.65, 15.8), mat.polish, 0, side * 12, -46.35);
    hinge.rotation.y = PI / 2;
  }
  // PPADA dial with applied baton markers, inset luminous bars and original emblem.
  const dm = new T.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.3,
    roughness: 0.24,
    clearcoat: 0.65,
    clearcoatRoughness: 0.08,
    envMapIntensity: 0.9,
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
      len = i === 0 ? 3.7 : 3.1,
      w = i%3===0 ? 1.15 : 0.82;
    const mark = part(
      "index-" + i,
      `${i || 12}시 바통 인덱스`,
      "dial",
      extrude(
        rounded(w,len,.035),
        0.28,
        0.055,
      ),
      mat.whiteGold,
      Math.sin(a) * 12.3,
      Math.cos(a) * 12.3,
      3.15,
    );
    mark.rotation.z = -a;
    const fill=part('index-inlay-'+i,`${i||12}시 야광 충진`,'dial',extrude(rounded(w-.28,len-.35,.025),.035,.005),mat.lume,Math.sin(a)*12.3,Math.cos(a)*12.3,3.46);
    fill.rotation.z=-a;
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
    ["hour", 8.5, 1.04, 3.65],
    ["minute", 12.3, 0.76, 3.95],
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
            [-width / 2, -1.15],
            [width / 2, -1.15],
            [width / 2, len],
            [-width / 2, len],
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
        extrude(rounded(width * 0.54, len * 0.7, 0.025), 0.02, 0.005),
        mat.lume,
        0,
        len * 0.55,
        0.13,
      );
      pivot.add(inlay);
    }
    // Each hand is pressed onto its arbor by its own pipe; the hour pipe is the hour-hand tube.
    if (id !== "hour") {
      const [ro, ri, h, z0] = id === "minute" ? [0.5, 0.36, 0.07, -0.145] : [0.2, 0.1, 0.04, -0.095];
      pivot.add(part(id + "-hand-pipe", id === "minute" ? "분침 파이프" : "초침 파이프", "hands", annulus(ro, ri, h), mat.whiteGold, 0, 0, z0));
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
    escDir = -Math.acos(-ESC.x / (ESC_R / Math.cos(PI / 6) + 4.2)), // Rotate the escapement with the train, retaining wheel/balance clearance.
    ux = Math.cos(escDir),
    uy = Math.sin(escDir),
    // 팔레트 루비 두 개가 이 2.5개(60도)를 감싸고 이끝 원에 접하려면 포크 축은 R/cos30 거리에 있어야 한다
    FORK_D = ESC_R / Math.cos(PI / 6),
    LEVER = 4.2, // 포크 축에서 밸런스 축까지
    PIN_R = 0.83, // 밸런스 축에서 충격 보석까지(포크 ±0.105rad 가 밸런스 ±26도에 해당)
    forkCenter = { x: ESC.x + ux * FORK_D, y: ESC.y + uy * FORK_D },
    balanceCenter = { x: forkCenter.x + ux * LEVER, y: forkCenter.y + uy * LEVER },
    BAL_Z = -1.35, // 높이 순서: 포크(-2.15) → 롤러(-1.9) → 안전 롤러(-1.74) → 밸런스 림(-1.5~-1.27) → 헤어스프링(-1.05). 한 축 위에 바짝 모여 있어야 비스듬히 봐도 어긋나 보이지 않는다
    alongU = (p, d, s = 0) => [p.x + ux * d - uy * s, p.y + uy * d + ux * s];
  const balanceSide=Math.sign(balanceCenter.y)||1;
  // Orient only the photographed outlines. Shaft bores are inserted afterward
  // from the actual train/winding coordinates, so they are never reflected twice.
  function orientMovementOutline(s) {
    if(balanceSide>0)return s;
    for(const path of [s,...(s.holes||[])]) {
      for(const curve of path.curves) {
        for(const key of ['v0','v1','v2','v3'])if(curve[key])curve[key].y*=-1;
        if(curve.isEllipseCurve){curve.aY*=-1;curve.aStartAngle*=-1;curve.aEndAngle*=-1;curve.aClockwise=!curve.aClockwise;curve.aRotation*=-1;}
        curve.needsUpdate=true;
      }
      path.currentPoint.y*=-1;
    }
    return s;
  }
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
  bore(main,balanceCenter.x+4.40,balanceCenter.y,.24);
  const crownAxis=WINDING.find(g=>g.id==='manual-crown-wheel');
  for(const [x,y,r] of [[crownAxis.x,crownAxis.y,.15],[9,3,.27],[10,-3.2,.27],[6,4.5,.27],[2.88,0,.2],[2.88+3*Math.cos(PI/3),-3*Math.sin(PI/3),.2],[2.88+3*Math.cos(PI/3)+1.8*Math.cos(PI/18),-3*Math.sin(PI/3)+1.8*Math.sin(PI/18),.2],[balanceCenter.x+1.344,balanceCenter.y-1.344,.2],...SUPPORTS.map(p=>[p.x,p.y,p.radius+.05])])bore(main,x,y,r);
  // Service macro: rounded triangular relief, multiple drilled seats and stepped pivot recesses.
  const relief = new T.Path();
  relief.moveTo(8, 5);
  relief.quadraticCurveTo(6, 9, 7.3, 10);
  relief.quadraticCurveTo(9, 10.5, 11.4, 6);
  relief.quadraticCurveTo(12, 4, 8, 5);
  main.holes.push(orientMovementOutline(relief));
  const fasteners = [
    [-10, 7],
    [-2, 11],
    [10, 2],
    [9, -7],
    [-11, -5],
    [-0.5, -12],
    [-12, 1],
  ].map(([x,y])=>[x,balanceSide*y]);
  for (const [x, y] of fasteners) bore(main, x, y, 0.38);
  const mainplateMesh=part(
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
  // Machined underside shoulder is integral to the mainplate, not another counted part.
  const shoulderShape=new T.Shape(),opening=.09;
  shoulderShape.absarc(0,0,14.1,opening,TAU-opening,false);
  shoulderShape.lineTo(13.5*Math.cos(opening),-13.5*Math.sin(opening));
  shoulderShape.absarc(0,0,13.5,-opening,opening,true);shoulderShape.closePath();
  const plateShoulder=new T.Mesh(extrude(shoulderShape,1.1,.025),mainplateMesh.material);
  plateShoulder.position.z=-1.1;mainplateMesh.add(plateShoulder);
  // An integral, open-sided balance well supplies the visible recess depth.
  // Its outer sector stays open inside the movement outline; machined gates
  // preserve the pallet approach and the stop-seconds finger's radial travel.
  const palletGate=(Math.atan2(balanceSide*(forkCenter.y-balanceCenter.y),forkCenter.x-balanceCenter.x)+TAU)%TAU;
  const recessSegments=[[PI*145/180,palletGate-.18],[palletGate+.18,TAU-.12],[.12,PI*35/180]];
  const recessShapes=recessSegments.map(([start,end])=>{
    const s=new T.Shape();
    const y=Math.abs(balanceCenter.y);
    s.absarc(balanceCenter.x,y,4.65,start,end,false);
    s.lineTo(balanceCenter.x+4.25*Math.cos(end),y+4.25*Math.sin(end));
    s.absarc(balanceCenter.x,y,4.25,end,start,true);s.closePath();return orientMovementOutline(s);
  });
  const balanceRecess=new T.Mesh(extrude(recessShapes,2.24,.025),mainplateMesh.material);
  balanceRecess.name='balance-recess';balanceRecess.position.z=-2.24;
  mainplateMesh.add(balanceRecess);
  const retainer=new T.Shape();
  retainer.absarc(0,0,15,.085,TAU-.085,false);retainer.lineTo(14.3*Math.cos(.085),-14.3*Math.sin(.085));retainer.absarc(0,0,14.3,-.085,.085,true);retainer.closePath();
  part('movement-ring','용두 축 통로가 있는 고정 링','plate',extrude(retainer,.55,.025),mat.satin,0,0,.1,true);
  for (let i = 0; i < pivots.length; i++) {
    const [x, y] = pivots[i];
    for (const [side, z] of [
      ["front", 1.32],
      ["back", -2.4],
    ]) {
      // Barrel, centre, third and fourth pivot in their bridge jewels on the back; no second stone here.
      if (side === "back" && i < 4) continue;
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
      g.id === "escape" ? escapeGeometry(ESC_R, g.teeth) : gearGeometry(g.radius, g.teeth, g.id === "barrel-wheel" ? 0 : 5,.18,g.id==="centre"?.13:g.id==='barrel-wheel'?.53:0),
      g.id === "escape" ? mat.steelWheel : mat.brass,
      g.x,
      g.y,
      g.z,
    );
    // The barrel turns freely around its winding arbor; it must not contain a
    // second solid train staff sharing that same volume.
    if(g.id!=='barrel-wheel')part(
      g.id + "-arbor",
      "단차 축",
      "train",
      g.id==="centre" ? (()=>{
        // Hollow spindle: narrow pivot crosses the front jewel, then a .23 mm
        // cylindrical land enters the cannon sleeve. The seconds staff stays inside.
        const section=[[.23,0],[.23,2.8],[.12,2.8],[.12,3.45],[.23,3.45],[.23,3.75],[.105,3.75],[.105,0],[.23,0]];
        const geometry=new T.LatheGeometry(section.map(([r,z])=>new T.Vector2(r,z)),64);
        geometry.rotateX(PI/2);return geometry;
      })() : trainStaffGeometry(T,g.id === "escape" ? .08 : .15),
      mat.polish,
      g.x,
      g.y,
      g.id==="centre" ? -1.85 : -0.55,
    );
    ring(
      g.id + "-hub",
      "휠 허브",
      "train",
      g.id==='barrel-wheel'?.72:0.36,
      g.id==='barrel-wheel'?.53:0.16,
      0.05, // low hub: the next wheel of the tighter 0.35 mm stack sits right above it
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
  part('seconds-idler-staff','초침 중간 휠 축','train',disk(.10,.45),mat.polish,secondsIdler.x,secondsIdler.y,-2.08);
  ring('seconds-idler-bearing','초침 중간 휠 받침','bridges',.34,.12,.06,mat.ruby,secondsIdler.x,secondsIdler.y,-2.35);
  const secondsBottom=-2.1,secondsTop=movementZ(4.3);
  part('seconds-staff','중앙 초침 축','train',disk(.095,secondsTop-secondsBottom),mat.polish,0,0,(secondsTop+secondsBottom)/2);
  ring(
    "barrel-drum",
    "배럴 드럼",
    "train",
    4.0,
    3.85,
    0.795,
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
    (()=>{const s=new T.Shape();s.absarc(0,0,4.08,0,TAU,false);bore(s,0,0,.75);const g=extrude(s,.13,.003);g.translate(0,0,-.065);return g;})(),
    mat.brass,
    B.x,
    B.y,
    0.66,
    true,
  );
  screw("barrel-arbor-cap", "train", B.x, B.y, 0.76, 0.36);
  // Dial-side motion works, stem and spring levers. They are not decorative spinning wheels.
  // The hour sleeve surrounds the cannon: its wheel must sit above the
  // cannon's toothed plane, otherwise the sleeve would pass through that gear.
  part(
    "hour-wheel",
    "아워 휠",
    "keyless",
    gearGeometry(2.304, 40, 4,.18,.62),
    mat.brass,
    0,
    0,
    2.2,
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
  const minutePinion=part(
    "minute-pinion",
    "미닛 피니언",
    "keyless",
    gearGeometry(0.576, 10, 0,.18,.16),
    mat.polish,
    2.88,
    0,
    2.2,
  );
  // This hollow shoulder is integral to the compound minute wheel/pinion.
  const minuteShoulder=new T.Mesh(annulus(.22,.16,.25),mat.polish);
  minuteShoulder.position.z=-.24;minutePinion.add(minuteShoulder);
  part(
    "cannon-pinion",
    "캐넌 피니언",
    "keyless",
    (()=>{
      const s=new T.Shape();s.absarc(0,0,.55,0,TAU,false);
      const h=new T.Path();h.absarc(0,0,.23,0,TAU,true);s.holes.push(h);
      return extrude(s,movementZ(3.95)-1.6,0); // Keep the fixed minute hand connected above the compressed stack.
    })(),
    mat.polish,
    0,
    0,
    1.6,
  );
  const hourSleeve=new T.Shape();hourSleeve.absarc(0,0,.62,0,TAU,false);
  const hourBore=new T.Path();hourBore.absarc(0,0,.56,0,TAU,true);hourSleeve.holes.push(hourBore);
  part('hour-hand-tube','시침 연결 튜브','keyless',extrude(hourSleeve,movementZ(3.65)-2.2,0),mat.polish,0,0,2.2);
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
      extrude(smoothShape(pts), 0.10, 0.01),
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
  const bw = ring("balance-wheel", "밸런스 휠", "balance", 4.05, 3.52, 0.23, mat.balanceGold, 0, 0, 0);
  balancePivot.add(bw);
  for (let i = 0; i < 2; i++) {
    // Crossing with curved, tapering flanks (wide at the hub, slim at the rim) instead of a bar.
    const arm = new T.Shape();
    arm.moveTo(-3.59, -.11);arm.quadraticCurveTo(-1.6, -.1, 0, -.19);arm.quadraticCurveTo(1.6, -.1, 3.59, -.11);
    arm.lineTo(3.59, .11);arm.quadraticCurveTo(1.6, .1, 0, .19);arm.quadraticCurveTo(-1.6, .1, -3.59, .11);arm.closePath();
    const armGeometry = new T.ExtrudeGeometry(arm, { depth: .2, bevelEnabled: false, curveSegments: 12 });armGeometry.translate(0, 0, -.1);
    const a = part("balance-arm-" + i, "밸런스 암", "balance", armGeometry, mat.balanceGold, 0, 0, 0.115);
    a.rotation.z = (i * PI) / 2 + PI / 4;
    balancePivot.add(a);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2;
    const n = part("microstella-" + i, "조정 너트", "balance", gearGeometry(0.2, 8, 0), mat.balanceGold, Math.cos(a) * 3.30, Math.sin(a) * 3.30, 0.16);
    n.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0));
    balancePivot.add(n);
  }
  // 롤러 테이블과 충격 보석(포크 갈래에 물리는 루비 핀), 안전 롤러. 밸런스와 함께 돈다
  const pinA = escDir + PI; // 밸런스가 가운데에 있을 때 충격 보석은 포크 축을 향한다
  const roller = ring("roller-table", "롤러 테이블", "balance", PIN_R + 0.16, 0.17, 0.1, mat.satin, 0, 0, -1.9 - BAL_Z);
  const impulse = part("impulse-jewel", "충격 보석", "balance", disk(0.12, 0.36), mat.ruby, Math.cos(pinA) * PIN_R, Math.sin(pinA) * PIN_R, -2.02 - BAL_Z);
  const safety = ring("safety-roller", "안전 롤러", "balance", 0.48, 0.17, 0.1, mat.satin, 0, 0, -1.74 - BAL_Z);
  const collet = ring("hairspring-collet", "헤어스프링 콜릿", "balance", 0.4, 0.17, 0.14, mat.polish, 0, 0, 0.38);
  balancePivot.add(roller, impulse, safety, collet);
  const hairspring = part("parachrom", "헤어스프링", "balance", overcoilGeometry(T), mat.blue, balanceCenter.x, balanceCenter.y, BAL_Z + 0.45);
  part("balance-staff", "밸런스 축", "balance", steppedStaffGeometry(T,{lower:-2.42,upper:2.235}), mat.polish, balanceCenter.x, balanceCenter.y, -0.75);
  screw("hairspring-stud", "balance", balanceCenter.x + 1.344, balanceCenter.y - 1.344, BAL_Z + 0.5, 0.18);
  // Keep the carrier above the sweeping balance arms and below the terminal coil.
  part("stud-carrier", "스터드 받침", "balance", extrude(rounded(0.6, 0.6, 0.12), 0.13, 0.02), mat.polish, balanceCenter.x + 1.344, balanceCenter.y - 1.344, BAL_Z + 0.27);
  part("stud-post", "스터드 기둥", "balance", disk(0.16, 0.8 - (BAL_Z + 0.68)), mat.polish, balanceCenter.x + 1.344, balanceCenter.y - 1.344, (0.8 + BAL_Z + 0.68) / 2);
  const stopX=balanceCenter.x+4.40,stopY=balanceCenter.y;
  const stopShape=new T.Shape();stopShape.moveTo(10.6,balanceSide*1.1);stopShape.lineTo(10.85,balanceSide*1.15);
  stopShape.bezierCurveTo(13.1,balanceSide*5.1,10,balanceSide*10.6,stopX,stopY+balanceSide*.12);
  stopShape.lineTo(stopX,stopY-balanceSide*.12);stopShape.bezierCurveTo(9.8,balanceSide*10.1,12.5,balanceSide*5,10.6,balanceSide*1.1);stopShape.closePath();
  part('balance-stop-spring','밸런스 정지 스프링','keyless',extrude(stopShape,.08,.008),mat.polish,0,0,2.68);
  part('balance-stop-finger','밸런스 정지 접촉편','keyless',new T.BoxGeometry(.12,.22,4.15),mat.polish,stopX,stopY,.65);
  const stopLink=orientMovementOutline(smoothShape([[10.5,1.3],[9,2.7],[8.8,2.5],[10.4,1.1]]));
  part('balance-stop-link','정지 스프링 작동 연결편','keyless',extrude(stopLink,.08,.01),mat.polish,0,0,2.56);
  // Two feet and their adjustable threaded collars support the traversing bridge.
  const clampR=(x,y,R)=>{const r=Math.hypot(x,y);return r>R?[x*R/r,y*R/r]:[x,y];};
  const balanceFeet=TRACED.balanceScrews.map(([x,y])=>clampR(balanceCenter.x+x,balanceCenter.y+y,13.0));
  for(const [i,[fx,fy]] of balanceFeet.entries()){
    ring('balance-height-collar-'+(i?4.3:-4.3),'밸런스 브리지 높이 조절 칼라','bridges',.78,.50,.18,mat.satin,fx,fy,-2.97);
  }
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
      [alongU(forkCenter, 0.75, -.6), alongU(forkCenter, -0.75, -.6), alongU(forkCenter, -0.75, 2.4), alongU(forkCenter, 0.75, 2.4)],
      [[forkCenter.x, forkCenter.y, 0.4]],
    ],
  ]) {
    let sh = id==='pallet-bridge' ? smoothShape(pts.map(p=>[p.x??p[0],p.y??p[1]])) : shape(pts);
    if(id==='barrel-bridge') {
      // Outer support is an open, varying-width annulus. The broad central
      // window and the balance recess are contour cuts, not transparent disks.
      sh=new T.Shape();sh.moveTo(.18,-13.55);
      sh.bezierCurveTo(7.7,-13.55,13.55,-7.5,13.55,0);
      sh.bezierCurveTo(13.55,4.6,11.4,8.8,8.1,10.85);
      sh.quadraticCurveTo(7.7,10.85,7.2,10.1);sh.lineTo(7.7,8.4);
      // Inner edge, with a tongue that carries the upper crown wheel sleeve and
      // the fixed intermediate-wheel stud (the keyless transfer sits on this face).
      const flip=balanceSide>0?1:-1,inner=[...new T.CubicBezierCurve(new T.Vector2(7.7,8.4),new T.Vector2(9.4,6.5),new T.Vector2(10.5,3.5),new T.Vector2(10.45,0)).getPoints(48),
        ...new T.CubicBezierCurve(new T.Vector2(10.45,0),new T.Vector2(10.45,-5.8),new T.Vector2(6.6,-9.4),new T.Vector2(.18,-9.45)).getPoints(72).slice(1)].map(p=>({x:p.x,y:p.y*flip}));
      const cAxis=WINDING.find(g=>g.id==='crown-wheel'),iAxis=WINDING.find(g=>g.id==='intermediate-crown-wheel');
      const y0=cAxis.y-1.4,y1=iAxis.y+.8,tongue=[];
      for(let i=0;i<=28;i++){const a=-PI*50/180-i/28*PI*1.25;tongue.push({x:cAxis.x+1.15*Math.cos(a),y:cAxis.y+1.15*Math.sin(a)});}
      for(let i=0;i<=24;i++){const a=PI*1.18-i/24*PI*1.08;tongue.push({x:iAxis.x+.85*Math.cos(a),y:iAxis.y+.85*Math.sin(a)});}
      const edgeX=y=>{for(let i=1;i<inner.length;i++){const a=inner[i-1],b=inner[i];if((a.y-y)*(b.y-y)<=0){const t=(y-a.y)/(b.y-a.y||1);return a.x+t*(b.x-a.x);}}return 10.4;};
      const path=[...inner.filter(p=>p.y<y0),{x:edgeX(y0),y:y0},{x:cAxis.x+1.15*Math.cos(-PI*50/180)+.35,y:y0+.05},...tongue,{x:edgeX(y1),y:y1},...inner.filter(p=>p.y>y1)];
      for(const p of path)sh.lineTo(p.x,p.y*flip);
      sh.closePath();
    } else if(id==='train-bridge') {
      // The lower-left sector is wider than the upper arc in the photograph.
      // A physical seam separates these two same-height outer bridge pieces.
      sh=new T.Shape();sh.moveTo(-.18,-13.55);
      sh.bezierCurveTo(-7.7,-13.55,-13.55,-7.5,-13.55,0);
      sh.bezierCurveTo(-13.55,4.6,-11.4,8.8,-8.1,10.85);
      sh.quadraticCurveTo(-7.7,10.85,-7.2,10.1);sh.lineTo(-7.7,8.4);
      sh.bezierCurveTo(-9.7,6,-10.8,3.1,-10.7,0);
      sh.bezierCurveTo(-10.5,-4.5,-8.0,-7.1,-5.7,-8.4);
      sh.quadraticCurveTo(-3.0,-9.35,-.18,-9.45);sh.closePath();
    } else if(id==='balance-bridge') {
      const x=balanceCenter.x,y=Math.abs(balanceCenter.y);
      // Wide swept feet overlap the lower outer ledges in projection, while
      // the higher bridge plane leaves a narrow, real assembly step between.
      sh=new T.Shape();sh.moveTo(x-7.75,y-1.55);sh.quadraticCurveTo(x-8.35,y-.75,x-7.55,y-.05);
      sh.bezierCurveTo(x-6.6,y+1.2,x-4.8,y+1.4,x-2.8,y+.75);
      sh.quadraticCurveTo(x,y+2.45,x+2.8,y+.75);
      sh.bezierCurveTo(x+4.8,y+1.4,x+6.6,y+1.2,x+7.55,y-.05);
      sh.quadraticCurveTo(x+8.35,y-.75,x+7.75,y-1.55);
      sh.bezierCurveTo(x+5.9,y-1.7,x+4.2,y-1.45,x+2.7,y-.6);
      sh.quadraticCurveTo(x,y-2.2,x-2.7,y-.6);
      sh.bezierCurveTo(x-4.2,y-1.45,x-5.9,y-1.7,x-7.75,y-1.55);sh.closePath();
    }
    // Outlines traced from the reference cut-outs replace the hand-drawn ones.
    const tracedRing=id==='barrel-bridge'||id==='train-bridge';
    if(tracedRing)sh=new T.Shape(TRACED.ringPieces[id].map(([x,y])=>new T.Vector2(x,y)));
    if(id==='balance-bridge'){sh=new T.Shape(TRACED.balanceBridge.map(([x,y])=>new T.Vector2(...clampR(balanceCenter.x+x,balanceCenter.y+y,13.9))));for(const h of TRACED.balanceHoles)sh.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(...clampR(balanceCenter.x+x,balanceCenter.y+y,13.9)))));}
    const tracedBalance=id==='balance-bridge';
    if(tracedRing){part(id,id,"bridges",extrude(sh,.10,.045),mat.rhodium,0,0,-2.70,true);continue;}
    // Clearance bores follow the actual shafts crossing this machined plate.
    if(!tracedBalance)for(const g of TRAIN)bore(sh,g.x,g.y,g.id==='barrel-wheel'?.8:.71);
    // Upper crown sleeve runs in the bridge; the intermediate stud is pressed in.
    if(!tracedBalance)for(const g of WINDING)if(g.id!=='manual-crown-wheel')bore(sh,g.x,g.y,g.id==='crown-wheel'?.31:g.id==='intermediate-crown-wheel'?.15:.52);
    if(!tracedBalance)for(const p of SUPPORTS)bore(sh,p.x,p.y,.53);
    if(!tracedBalance)for (const [x,y,r] of holes) if(!TRAIN.some(g=>Math.hypot(g.x-x,g.y-y)<.01)&&!WINDING.some(g=>Math.hypot(g.x-x,g.y-y)<.01))bore(sh,x,y,r);
    part(
      id,
      id,
      "bridges",
      // Balance bridge and automatic bridge thickened toward the rotor; barrel/train bridges are boxed in by the winding train above them.
      extrude(sh, id==='balance-bridge'?.50:.24, id==='balance-bridge'?.09:.025),
      mat.rhodium,
      0,
      0,
      id==='barrel-bridge'||id==='train-bridge'?-2.30:id==='balance-bridge'?-2.94:-2.68,
      true,
    );
  }
  // Gold-filled PPADA lettering, read from the caseback side.
  {
    // On the barrel bridge's lower outer arc, the part left uncovered by the rotor at rest
    // (where the reference carries its calibre lettering).
    const tb = parts.find(p => p.id === 'barrel-bridge').node, at = -17 * PI / 180;
    for (const [text, r, dA] of [['AUTOMATIC', 12.4, 0], ['31 JEWELS', 11.2, 0]]) {
      const m = new T.Mesh(arcTextGeometry(T, text, { radius: r, at: at + dA, height: .72, stroke: .13, depth: .02, gap: 1.05, mirror: true }), mat.engraveGold);
      m.name = 'bridge-engraving'; m.position.z = -.045; tb.add(m);
    }
  }
  // 브리지 나사: 각 브리지의 발 위에만 박는다(허공에 뜬 나사가 없게)
  [
    ...SUPPORTS.map(p=>[p.x,p.y]),
    ...balanceFeet,
    alongU(forkCenter, 0, 1.9),
  ].forEach(([x, y], i) => screw("bridge-screw-" + i, "bridges", x, y, i<SUPPORTS.length?-2.42:i<SUPPORTS.length+2?-2.8:-2.7, 0.45));
  // Remaining traced pieces of the outer bridge ring, and its screws where the cut-out shows them.
  for(const id of ['outer-bridge-a','outer-bridge-b','outer-bridge-c'])
    part(id,'바깥 브리지 조각','bridges',extrude(new T.Shape(TRACED.ringPieces[id].map(([x,y])=>new T.Vector2(x,y))),.10,.03),mat.rhodium,0,0,-2.70,true);
  TRACED.ringScrews.forEach(([x,y,r],i)=>screw('ring-screw-'+i,'bridges',x,y,-2.66,Math.max(.3,Math.min(.6,r/1.44))));
  const outward=(geometry,side)=>{if(side<0)geometry.rotateX(PI);return geometry;};
  const replaceBearingPart=(id,geometry,z,name)=>{
    const p=parts.find(p=>p.id===id);p.node.geometry.dispose();p.node.geometry=geometry;
    p.node.position.z=z;p.name=name;
  };
  // Housing, movable metal setting, drilled pivot jewel, solid endstone and
  // retaining spring are distinct pieces. Reuse the existing bearing records.
  for(const [i,side,z,label] of [[0,1,1.5,'front'],[1,-1,-3.185,'back']]){
    replaceBearingPart(`seat-5-${label}`,outward(movableJewelSettingGeometry(T),side),z,'가동 충격흡수 세팅');
    replaceBearingPart(`bearing-5-${label}`,outward(holeJewelGeometry(T),side),z,'밸런스 축 홀 주얼');
    part('shock-setting-'+i,'충격흡수 하우징','bridges',outward(shockHousingGeometry(T),side),mat.satin,balanceCenter.x,balanceCenter.y,z);
    part('shock-cap-'+i,'막힌 밸런스 덮개 보석','bridges',outward(capJewelGeometry(T),side),mat.ruby,balanceCenter.x,balanceCenter.y,z);
    part('paraflex-'+i,'충격흡수 스프링','bridges',outward(shockSpringGeometry(T),side),mat.brass,balanceCenter.x,balanceCenter.y,z+side*.067);
  }
  // The rotor-off reference has a central crescent cover and a separate raised
  // four-pivot arch. They share neither outline nor depth; all axes still come
  // from the mechanical model rather than decorative holes in a generic plate.
  let lowerAutomatic=new T.Shape();
  lowerAutomatic.moveTo(-7.55,3.7);
  lowerAutomatic.bezierCurveTo(-9.25,.5,-8.4,-4.2,-5.7,-6.5);
  lowerAutomatic.bezierCurveTo(-2.7,-9,2.6,-8.9,5.7,-6.35);
  lowerAutomatic.bezierCurveTo(8.4,-4.1,9.1,.5,7.55,3.7);
  lowerAutomatic.quadraticCurveTo(6.4,5.6,4.25,6.8);
  lowerAutomatic.bezierCurveTo(3.4,5.1,1.7,4.65,0,4.7);
  lowerAutomatic.bezierCurveTo(-1.7,4.65,-3.4,5.1,-4.25,6.8);
  lowerAutomatic.quadraticCurveTo(-6.4,5.6,-7.55,3.7);lowerAutomatic.closePath();
  bore(lowerAutomatic,0,0,1.85);
  const upperAutomatic=new T.Shape();
  upperAutomatic.moveTo(-7.45,-2.4);
  upperAutomatic.bezierCurveTo(-7.4,-5.9,-4.8,-8.6,-1.6,-8.6);
  upperAutomatic.quadraticCurveTo(.6,-8.5,2.3,-6.2);
  upperAutomatic.quadraticCurveTo(3,-5.1,2.1,-3.55);
  upperAutomatic.quadraticCurveTo(1.5,-2.7,.5,-3.45);
  upperAutomatic.bezierCurveTo(-1.3,-3.9,-2.5,-3.1,-2.7,-1.8);
  upperAutomatic.quadraticCurveTo(-3.2,-.45,-6.4,-.9);
  upperAutomatic.quadraticCurveTo(-7.55,-1.0,-7.45,-2.4);upperAutomatic.closePath();
  orientMovementOutline(lowerAutomatic);orientMovementOutline(upperAutomatic);
  // The escape rear bearing sat on the cover edge with no hole; extend the cover
  // around it with a lobe so the setting is carried by a real bored seat.
  lowerAutomatic=(shape=>{
    const c={x:ESC.x,y:ESC.y},R=1.15,pts=shape.getPoints(48);
    if(pts.length>1&&pts[0].distanceTo(pts.at(-1))<1e-6)pts.pop();
    const n=pts.length,inside=pts.map(p=>Math.hypot(p.x-c.x,p.y-c.y)<R);
    const starts=inside.map((v,i)=>v&&!inside[(i-1+n)%n]).filter(Boolean).length;
    if(starts!==1)return shape;
    const start=inside.findIndex((v,i)=>v&&!inside[(i-1+n)%n]);let end=start;while(inside[(end+1)%n])end=(end+1)%n;
    const ptIn=(x,y)=>{let ok=false;for(let i=0,j=n-1;i<n;j=i++){const a=pts[i],b=pts[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)ok=!ok;}return ok;};
    const a0=Math.atan2(pts[start].y-c.y,pts[start].x-c.x),a1=Math.atan2(pts[end].y-c.y,pts[end].x-c.x);
    let sweep=((a1-a0)%TAU+TAU)%TAU;if(ptIn(c.x+R*Math.cos(a0+sweep/2),c.y+R*Math.sin(a0+sweep/2)))sweep-=TAU;
    const out=[];for(let i=0;i<n;i++){if(i===start)for(let k=0;k<=24;k++){const a=a0+sweep*k/24;out.push(new T.Vector2(c.x+R*Math.cos(a),c.y+R*Math.sin(a)));}else if(!inside[i])out.push(pts[i]);}
    const s=new T.Shape(out);s.holes=shape.holes;return s;
  })(lowerAutomatic);
  const bridgeAxes=new Map();
  for(const [x,y,r] of [...TRAIN.map(g=>[g.x,g.y,g.id==='barrel-wheel'?.8:.71]),...WINDING.map(g=>[g.x,g.y,.52]),...SUPPORTS.map(p=>[p.x,p.y,.53])]) {
    const key=x.toFixed(4)+','+y.toFixed(4),previous=bridgeAxes.get(key);
    if(!previous||r>previous[2])bridgeAxes.set(key,[x,y,r]);
  }
  for(const [id,sh,z,depth] of [['automatic-bridge',lowerAutomatic,-2.79,.06],['automatic-upper-bridge',upperAutomatic,-4.30,.10]]) {
    for(const [x,y,r] of bridgeAxes.values()) {
      if(id==='automatic-bridge'&&Math.hypot(x,y)+r<1.85)continue;
      bore(sh,x,y,r);
    }
    part(id,'자동감기 브리지','automatic',extrude(sh,depth,.01),mat.rhodium,0,0,z,true);
  }
  // Round automatic bridge as on the reference 3230 (rotor removed): a full disc r 8.6 whose rim is cut
  // in a smooth concave arc around the balance, a raised outer band r 5.85-8.6 with a polished step,
  // and a lower jewelled inner disc r 1.75-5.85 around the reverser boss.
  {
    const BC = balanceCenter, BR = 4.75;
    // Band r ri..ro, opened where the balance circle cuts through it: a C-shape whose two ends follow
    // the balance circle; without the cut it is a plain annulus.
    const onCut = (x, y) => { const dx = x - BC.x, dy = y - BC.y, d = Math.hypot(dx, dy); return d < BR ? [BC.x + dx / d * BR, BC.y + dy / d * BR] : [x, y]; };
    const cutAt = deg => { const k = ((Math.round(deg) % 360) + 360) % 360 - TRACED.discCut.start; return k >= 0 && k < TRACED.discCut.values.length ? TRACED.discCut.values[k] : Infinity; };
    const roundBridge = (ro, ri) => {
      const N = 720, R = i => Math.min(ro, cutAt(i / 2)), P = (r, i) => new T.Vector2(r * Math.cos(i * TAU / N), r * Math.sin(i * TAU / N));
      const open = i => R(((i % N) + N) % N) <= ri + .06;
      if (!Array.from({ length: N }, (_, i) => open(i)).some(Boolean)) { const sh = new T.Shape(Array.from({ length: N }, (_, i) => P(R(i), i))); const h = new T.Path(); h.absarc(0, 0, ri, 0, TAU, true); sh.holes.push(h); return sh; }
      let e = 0; while (!(open(e) && !open(e + 1))) e++; let n = 1; while (!open(e + n + 1)) n++;
      const pts = []; for (let k = 1; k <= n; k++) pts.push(P(R((e + k) % N), (e + k) % N)); for (let k = n; k >= 1; k--) pts.push(P(ri, (e + k) % N));
      return new T.Shape(pts); };
    const tracedPath = (pts, Kind = T.Path) => new Kind(pts.map(([x, y]) => new T.Vector2(x, y)));
    const cover = tracedPath(TRACED.disc.outer, T.Shape); cover.holes.push(tracedPath(TRACED.disc.inner));
    for (const [x, y] of TRACED.discScrews) { if (Math.hypot(x, y) < 6.6) continue; const h = new T.Path(); h.absarc(x, y, .2, 0, TAU, true); cover.holes.push(h); }
    part('automatic-cover-bridge', '자동감기 원형 덮개 브리지', 'automatic', extrude(cover, .1, .02), mat.rhodium, 0, 0, -4.52, true);
    // Inner disc, one step proud of the outer disc, with the wheel window traced from the drawing.
    const inner = tracedPath(TRACED.disc.inner, T.Shape); for (const w of TRACED.disc.windows) inner.holes.push(tracedPath(w));
    { const h = new T.Path(); h.absarc(0, 0, 1.75, 0, TAU, true); inner.holes.push(h); }
    part('automatic-inner-plate', '자동감기 안쪽 받침판', 'automatic', extrude(inner, .16, .03), mat.rhodium, 0, 0, -4.62, true);
    for (const [i, [x, y]] of TRACED.discScrews.entries()) screw(`automatic-cover-screw-${i}`, 'automatic', x, y, -4.42, .9);
  }
  const windingAxes=new Map();
  for(const g of WINDING){
    const gold=g.id==='automatic-intermediate'||g.id==='reduction-wheel';
    // Reversing wheels are metal outer gears; only their retaining discs are red.
    const m=gold?mat.brass:mat.steelWheel;
    const spokes=g.id==='automatic-intermediate'?0:g.id==='reduction-wheel'?5:g.radius>1.9&&!g.id.includes('reverser')?4:0;
    // Free-running wheels carry a bore for the arbor or stud they turn on.
    const boreR=['crown-wheel','intermediate-crown-wheel','winding-rocker-wheel','reverser-a','reverser-b'].includes(g.id)?.16:0;
    part(g.id,g.id,'automatic',g.id==='manual-crown-wheel'?bevelGear(g.radius,g.teeth,.585):gearGeometry(g.radius,g.teeth,spokes,.18,boreR),m,g.x,g.y,g.z);
    const key=g.x.toFixed(5)+','+g.y.toFixed(5);
    const axis=windingAxes.get(key);
    if(axis){axis.min=Math.min(axis.min,g.z);axis.max=Math.max(axis.max,g.z+.18);}
    else windingAxes.set(key,{id:g.id,x:g.x,y:g.y,min:g.z,max:g.z+.18});
  }
  const upperWindingAxes=new Set(['rotor-intermediate-wheel','reverser-a','reverser-b','reduction-wheel']);
  for(const a of windingAxes.values()){
    // The rocker wheel turns on a stud riveted into the swinging rocker.
    if(a.id==='winding-rocker-wheel')continue;
    if(upperWindingAxes.has(a.id)) {
      // The four photographed jewels are pressed into the raised arch, not
      // positioned independently at each underlying wheel plane. A fine pivot
      // continues from the existing arbor shoulder into each open hole jewel.
      // Three of these jewels show through the rotor window, gold-set into the automatic cover
      // (outside r 6.6, face at -4.54) or the inner plate (face at -4.47); the reduction-wheel stone
      // stays in the upper bridge, hidden under the cover.
      const shown=a.id!=='reduction-wheel', face=Math.hypot(a.x,a.y)>6?-4.54:-4.47, big=face===-4.54;
      const jz=shown?face-.03:-4.325;
      const top=shown?jz-.005:-4.33,bottom=a.max+.12,center=(top+bottom)/2,shoulder=a.min-.12;
      const section=[[0,top],[.065,top],[.065,shoulder],[.15,shoulder],[.15,bottom],[0,bottom]];
      const staff=new T.LatheGeometry(section.map(([r,z])=>new T.Vector2(r,z-center)),48);
      staff.rotateX(PI/2);
      part(a.id+'-winding-shaft','감기 기어 연결축','automatic',staff,mat.polish,a.x,a.y,center);
      ring(a.id+'-winding-seat','감기 축받이','automatic',.48,.30,.10,mat.polish,a.x,a.y,shown?face-.005:-4.34);
      ring(a.id+'-bearing','자동감기 상부 루비','automatic',shown?(big?.5:.34):.26,.15,.10,mat.ruby,a.x,a.y,jz);
      if(shown)ring(a.id+'-chaton','자동감기 금색 보석 테','automatic',big?1.05:.7,big?.51:.35,.08,mat.balanceGold,a.x,a.y,face-.06);
    } else {
      // Crown axis: two concentric rotating arbors (below). Intermediate: a
      // shouldered stud pressed into the barrel-bridge tongue; its head retains
      // the wheel and the rocker that pivots on it. Neither has a rear jewel.
      if(a.id==='crown-wheel')continue;
      if(a.id==='intermediate-crown-wheel'){
        const top=-2.12,head=a.min-.055,section=[[0,head],[.28,head],[.28,head+.04],[.15,head+.04],[.15,top],[0,top]];
        const stud=new T.LatheGeometry(section.map(([r,z])=>new T.Vector2(r,z)),40);stud.rotateX(PI/2);
        part(a.id+'-winding-shaft','중간 크라운 휠 고정축','automatic',stud,mat.polish,a.x,a.y,0);continue;
      }
      part(a.id+'-winding-shaft','감기 기어 연결축','automatic',disk(.15,a.max-a.min+.24),mat.polish,a.x,a.y,(a.max+a.min)/2);
      ring(a.id+'-winding-seat','감기 축받이','automatic',.4,.17,.08,mat.polish,a.x,a.y,a.min-.12);
      jewel(a.id+'-bearing','automatic',a.x,a.y,a.min-.16,.26);
    }
  }
  const springDrive=createSpringDrive();
  // ---- 32xx keyless-to-ratchet transfer (teardown description; reconstructed sizes) ----
  // Lower crown wheel (dial-side bevel) carries a solid arbor down to the rear
  // bearing. The upper crown wheel turns on that arbor through a hollow sleeve.
  // Opposed axial sawtooth faces couple them in the winding direction only.
  const upperCrownNode=parts.find(p=>p.id==='crown-wheel').node,lowerCrownNode=parts.find(p=>p.id==='manual-crown-wheel').node;
  const upperCrownZ=upperCrownNode.position.z,lowerCrownZ=lowerCrownNode.position.z;
  const clutchZ=-2.0,clutchTeeth=12,clutchRise=.08,clutchGap=.015;
  const upperFace=new T.Mesh(faceClutchGeometry(T,{outer:.3,inner:.16,teeth:clutchTeeth,lower:()=>.18,upper:u=>clutchZ-upperCrownZ+clutchRise*u}),mat.polish);
  upperFace.name='upper-crown-clutch-face';upperCrownNode.add(upperFace);
  const lowerFace=new T.Mesh(faceClutchGeometry(T,{outer:.3,inner:.14,teeth:clutchTeeth,lower:u=>clutchZ+clutchGap-lowerCrownZ+clutchRise*u,upper:()=>-1.55-lowerCrownZ}),mat.polish);
  // Angular lag keeps the opposed drive faces apart by a running clearance.
  lowerFace.name='lower-crown-clutch-face';lowerFace.rotation.z=.02;lowerCrownNode.add(lowerFace);
  const crownArbor=new T.Mesh((()=>{const top=1.465-lowerCrownZ,bottom=-2.714-lowerCrownZ;
    const g=new T.LatheGeometry([[0,bottom],[.14,bottom],[.14,top],[0,top]].map(([r,z])=>new T.Vector2(r,z)),40);g.rotateX(PI/2);return g;})(),mat.polish);
  crownArbor.name='lower-crown-arbor';lowerCrownNode.add(crownArbor);
  // Retaining ring on the arbor end; the flat spring between it and the upper
  // crown wheel closes the clutch force between the two crown wheels.
  {
    const clip=new T.Shape();clip.absarc(0,0,.28,.35,TAU-.35,false);clip.absarc(0,0,.145,TAU-.35,.35,true);clip.closePath();
    const ring=new T.Mesh(new T.ExtrudeGeometry(clip,{depth:.025,bevelEnabled:false,curveSegments:32}),mat.dark);
    ring.name='crown-retaining-ring';ring.position.z=-2.714-lowerCrownZ;lowerCrownNode.add(ring);
    const sh=new T.Shape();sh.absarc(0,0,.5,.3,TAU-.3,false);sh.absarc(0,0,.17,TAU-.3,.3,true);sh.closePath();
    const spring=part('crown-clutch-spring','크라운 클러치 스프링','automatic',new T.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:false,curveSegments:48}),mat.polish,0,0,-2.6865-lowerCrownZ);
    spring.rotation.z=PI;lowerCrownNode.add(spring);
  }
  // Shaped rocker pivoting on the intermediate crown wheel arbor. Its wheel is a
  // planet: manual winding drags it into the ratchet, automatic winding pushes
  // it out against the stop so the crown is never back-driven.
  const rockerWheelSpec=WINDING.find(g=>g.id==='winding-rocker-wheel');
  const rockerLocal={x:ROCKER.engaged.x-ROCKER.pivot.x,y:ROCKER.engaged.y-ROCKER.pivot.y};
  const rockerTailEnd=(()=>{const l=Math.hypot(rockerLocal.x,rockerLocal.y),a=Math.atan2(-rockerLocal.y,-rockerLocal.x)+.5;return {x:1.55*Math.cos(a),y:1.55*Math.sin(a)};})();
  const rockerPlate=(()=>{
    const bez=(p0,c,p1,t)=>({x:(1-t)**2*p0.x+2*(1-t)*t*c.x+t*t*p1.x,y:(1-t)**2*p0.y+2*(1-t)*t*c.y+t*t*p1.y});
    const o={x:0,y:0},K=rockerLocal,E=rockerTailEnd,n=(a,b,k)=>{const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);return {x:(a.x+b.x)/2-dy/l*k,y:(a.y+b.y)/2+dx/l*k};};
    const c1=n(K,o,.35),c2=n(o,E,-.3),line=[];
    for(let i=0;i<=24;i++)line.push({...bez(K,c1,o,i/24),w:.4-.12*Math.sin(PI*i/24)});
    for(let i=1;i<=24;i++)line.push({...bez(o,c2,E,i/24),w:.36-.2*i/24});
    const left=[],right=[];
    line.forEach((p,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);left.push([p.x-dy/l*p.w,p.y+dx/l*p.w]);right.push([p.x+dy/l*p.w,p.y-dx/l*p.w]);});
    const sh=new T.Shape(),dirAt=(i,j)=>Math.atan2(line[j].y-line[i].y,line[j].x-line[i].x);
    sh.moveTo(...left[0]);left.forEach(p=>sh.lineTo(...p));
    const ae=dirAt(line.length-2,line.length-1);sh.absarc(E.x,E.y,line.at(-1).w,ae+PI/2,ae-PI/2,true);
    right.slice().reverse().forEach(p=>sh.lineTo(...p));
    const as=dirAt(0,1);sh.absarc(K.x,K.y,line[0].w,as-PI/2,as+PI/2,true);sh.closePath();
    const pivotBoss=new T.Path();pivotBoss.absarc(0,0,.2,0,TAU,true);sh.holes.push(pivotBoss);
    const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:32});
    g.userData.outline=sh.getPoints(32);return g;
  })();
  const rockerZ=-2.452;
  const rocker=part('winding-rocker','수동 감기 로커','automatic',rockerPlate,mat.rhodium,ROCKER.pivot.x,ROCKER.pivot.y,rockerZ,true);
  const rockerStud=new T.Mesh(disk(.15,rockerZ-(rockerWheelSpec.z-.05)),mat.polish);
  rockerStud.name='winding-rocker-stud';rockerStud.position.set(rockerLocal.x,rockerLocal.y,-(rockerZ-(rockerWheelSpec.z-.05))/2+.001);rocker.add(rockerStud);
  {
    // Fixed banking pin at the released position of the rocker tail.
    const a=ROCKER.release,E={x:rockerTailEnd.x*Math.cos(a)-rockerTailEnd.y*Math.sin(a),y:rockerTailEnd.x*Math.sin(a)+rockerTailEnd.y*Math.cos(a)};
    // Clearance is measured to the rotated outline segments (plus edge bevel).
    const m=Math.hypot(E.x,E.y),dir={x:E.y/m,y:-E.x/m},c=Math.cos(a),sn=Math.sin(a);
    const pts=rockerPlate.userData.outline.map(p=>({x:c*p.x-sn*p.y,y:sn*p.x+c*p.y}));
    const seg=(q,u,v)=>{const dx=v.x-u.x,dy=v.y-u.y,l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((q.x-u.x)*dx+(q.y-u.y)*dy)/l)):0;return Math.hypot(q.x-u.x-t*dx,q.y-u.y-t*dy);};
    const dist=t=>{const q={x:E.x+dir.x*t,y:E.y+dir.y*t};let d=Infinity;for(let i=0;i<pts.length;i++)d=Math.min(d,seg(q,pts[i],pts[(i+1)%pts.length]));return d;};
    const inside=t=>{const q={x:E.x+dir.x*t,y:E.y+dir.y*t};let ok=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const u=pts[i],v=pts[j];if((u.y>q.y)!==(v.y>q.y)&&q.x<(v.x-u.x)*(q.y-u.y)/(v.y-u.y)+u.x)ok=!ok;}return ok;};
    let off=0;while(inside(off)||dist(off)<.12+.008+.012)off+=.001;
    // Pressed into the barrel bridge above the rocker.
    part('winding-rocker-stop','로커 멈춤 핀','automatic',disk(.12,.5),mat.polish,ROCKER.pivot.x+E.x+dir.x*off,ROCKER.pivot.y+E.y+dir.y*off,-2.42);
  }
  const clickPlane=WINDING.find(g=>g.id==='ratchet-wheel').z;
  const clickAngle=-2.6, clickX=B.x+Math.cos(clickAngle)*3.35, clickY=B.y+Math.sin(clickAngle)*3.35;
  const clickShape=new T.Shape();clickShape.moveTo(.8,0);clickShape.splineThru([[.1,.28],[-.6,.24],[-.72,0],[-.6,-.24],[.1,-.25],[.8,0]].map(([x,y])=>new T.Vector2(x,y)));
  const click=part('click','래칫 멈춤쇠','automatic',extrude(clickShape,.14,.02),mat.polish,clickX,clickY,clickPlane);
  click.rotation.z=clickAngle+PI;
  screw('click-screw','automatic',clickX,clickY,clickPlane-.2,.22);

  const rotorPivot = new T.Group();
  rotorPivot.position.z = -5.18;
  const rotorRestAngle=PI*1.28-PI/6+10*PI/180;rotorPivot.rotation.z=rotorRestAngle;
  layers.get("rotor").node.add(rotorPivot);
  // Rotor from the 3230 reference photo (angles clockwise from 12 o'clock as seen through the caseback,
  // rotor axis 17.4 deg, rotor radius 14): 184 deg heavy rim 0.75-1.0 R, plate edges as below.
  const RIM_IN = 10.45, axis = PI * 1.5, ROT_SENSE = 1;
  const rotorAt = (deg, r) => { const a = axis + ROT_SENSE * (deg - 19.5) * PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; };
  const filletPoly = (pts, rad) => {
    const out = [], n = pts.length;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
      const ax = p0[0] - p1[0], ay = p0[1] - p1[1], bx = p2[0] - p1[0], by = p2[1] - p1[1];
      const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by), cosT = (ax * bx + ay * by) / (la * lb);
      const phi = Math.acos(Math.max(-1, Math.min(1, cosT))) / 2;
      if (phi > PI / 2 - .3) { out.push(p1); continue; }               // nearly straight: keep
      const d = Math.min(rad / Math.tan(phi), .45 * Math.min(la, lb)), r = d * Math.tan(phi);
      const t1 = [p1[0] + ax / la * d, p1[1] + ay / la * d], t2 = [p1[0] + bx / lb * d, p1[1] + by / lb * d];
      const mx = ax / la + bx / lb, my = ay / la + by / lb, ml = Math.hypot(mx, my), h = r / Math.sin(phi);
      const c = [p1[0] + mx / ml * h, p1[1] + my / ml * h];
      let a1 = Math.atan2(t1[1] - c[1], t1[0] - c[0]), a2 = Math.atan2(t2[1] - c[1], t2[0] - c[0]);
      let da = a2 - a1; while (da > PI) da -= TAU; while (da < -PI) da += TAU;
      for (let k = 0; k <= 8; k++) out.push([c[0] + r * Math.cos(a1 + da * k / 8), c[1] + r * Math.sin(a1 + da * k / 8)]);
    }
    return out;
  };
  const toShape = (pts, ShapeT = T.Shape) => new ShapeT(pts.map(([x, y]) => new T.Vector2(x, y)));
  const ease = s => (1 - Math.cos(PI * s)) / 2;
  // Rotor outlines traced 2026-12-11 from a photograph of the genuine 3230/3235 oscillating weight (flat-shaded
  // drawing aligned to the photo, then projected to plan view about the bearing centre). Previously: bore
  // centred, scaled so the rim radius is 14 mm, resampled and lightly smoothed so edges stay clean).
  // Each polygon is [deg clockwise from 12 as seen through the caseback, radius mm].
  const RP = {
    web: [[-72.24,11.405],[-71.88,11.36],[-71.52,11.326],[-71.17,11.302],[-70.83,11.258],[-70.66,11.138],[-70.67,10.852],[-70.88,10.468],[-71.31,9.933],[-71.89,9.419],[-72.65,8.927],[-73.6,8.458],[-74.78,8.012],[-76.24,7.573],[-78.03,7.143],[-80.2,6.724],[-82.81,6.317],[-85.33,5.957],[-87.65,5.647],[-89.64,5.401],[-91.21,5.225],[-93.0,5.035],[-95.04,4.826],[-97.34,4.6],[-99.9,4.358],[-102.54,4.121],[-105.22,3.897],[-107.93,3.686],[-110.64,3.494],[-113.05,3.339],[-115.16,3.219],[-116.95,3.132],[-118.42,3.073],[-119.7,3.032],[-120.79,3.003],[-121.7,2.987],[-122.44,2.981],[-123.37,2.986],[-124.49,3.005],[-125.76,3.039],[-127.14,3.095],[-128.81,3.14],[-130.77,3.186],[-133.03,3.243],[-135.57,3.297],[-138.19,3.348],[-140.89,3.399],[-143.66,3.451],[-146.52,3.504],[-149.2,3.552],[-151.73,3.593],[-154.14,3.627],[-156.45,3.652],[-158.46,3.674],[-160.19,3.69],[-161.66,3.699],[197.13,3.853],[195.86,3.85],[194.52,3.846],[193.11,3.84],[191.62,3.832],[190.08,3.821],[188.48,3.807],[186.8,3.79],[185.05,3.771],[183.38,3.751],[181.81,3.73],[180.32,3.708],[178.92,3.684],[177.26,3.65],[175.32,3.607],[173.08,3.556],[170.5,3.501],[168.53,3.46],[167.2,3.431],[166.54,3.411],[166.57,3.39],[166.55,3.366],[166.47,3.339],[166.33,3.31],[166.13,3.279],[166.06,3.254],[166.13,3.236],[166.34,3.226],[166.68,3.223],[166.95,3.219],[167.15,3.21],[167.27,3.199],[167.32,3.184],[167.01,3.142],[166.32,3.077],[165.2,2.993],[163.56,2.9],[162.19,2.842],[161.16,2.809],[160.53,2.797],[160.33,2.8],[160.13,2.807],[159.93,2.817],[159.72,2.83],[159.51,2.847],[159.38,2.875],[159.33,2.917],[159.36,2.971],[159.47,3.037],[159.25,3.092],[158.71,3.136],[157.86,3.171],[156.66,3.203],[155.23,3.255],[153.55,3.331],[151.63,3.436],[149.49,3.569],[146.96,3.751],[144.08,3.984],[140.89,4.266],[137.46,4.594],[134.09,4.951],[130.83,5.328],[127.76,5.717],[124.89,6.114],[122.43,6.482],[120.33,6.828],[118.55,7.155],[117.05,7.471],[115.81,7.778],[114.78,8.073],[113.93,8.357],[113.25,8.625],[112.59,8.97],[111.95,9.391],[111.34,9.888],[110.79,10.459],[110.43,10.845],[110.23,10.903],[110.18,11.055],[110.25,11.195],[110.37,11.298],[110.54,11.333],[110.74,11.391],[110.99,11.396],[111.27,11.412],[111.59,11.44],[109.46,11.258],[109.11,11.072],[109.16,11.052],[109.04,11.032],[108.77,11.09],[108.35,11.11],[107.76,11.108],[106.88,11.071],[105.69,11.065],[104.2,11.089],[102.39,11.086],[100.6,11.085],[98.83,11.086],[97.06,11.066],[95.32,11.069],[93.61,11.087],[91.95,11.087],[90.33,11.089],[88.75,11.088],[87.1,11.085],[85.36,11.083],[83.55,11.083],[81.66,11.086],[79.88,11.109],[78.21,11.093],[76.65,11.095],[75.2,11.091],[73.64,11.087],[71.98,11.083],[70.22,11.082],[68.35,11.086],[66.51,11.09],[64.7,11.093],[62.91,11.096],[61.15,11.098],[59.48,11.155],[57.9,11.103],[56.41,11.099],[55.0,11.149],[53.33,11.078],[51.41,11.071],[49.25,11.141],[46.85,11.163],[44.75,11.182],[42.94,11.194],[41.41,11.13],[40.13,11.177],[38.86,11.109],[37.58,11.104],[36.3,11.101],[35.01,11.145],[33.5,11.139],[31.77,11.09],[29.82,11.137],[27.65,11.104],[25.54,11.155],[23.47,11.118],[21.44,11.158],[19.45,11.152],[17.49,11.118],[15.56,11.115],[13.65,11.112],[11.77,11.107],[10.1,11.121],[8.65,11.116],[7.41,11.123],[6.38,11.122],[5.17,11.115],[3.77,11.118],[2.19,11.091],[0.4,11.099],[-1.21,11.074],[-2.66,11.107],[-3.93,11.082],[-5.03,11.126],[-6.35,11.125],[-7.89,11.116],[-9.67,11.099],[-11.68,11.038],[-13.44,11.034],[-14.93,11.041],[-16.14,11.099],[-17.09,11.113],[-18.19,11.072],[-19.47,11.114],[-20.92,11.107],[-22.54,11.099],[-24.14,11.097],[-25.71,11.044],[-27.25,11.046],[-28.76,11.105],[-30.4,11.051],[-32.17,11.1],[-34.07,11.094],[-36.12,11.038],[-38.16,11.085],[-40.2,11.083],[-42.24,11.041],[-44.28,11.081],[-46.28,11.08],[-48.22,11.081],[-50.12,11.061],[-51.97,11.081],[-53.67,11.085],[-55.21,11.082],[-56.59,11.091],[-57.82,11.088],[-59.34,11.059],[-61.14,10.985],[-63.23,10.986],[-65.6,11.033],[-67.78,11.235]],
    channels: [[[45.45,4.638],[46.01,4.553],[46.57,4.479],[47.15,4.447],[47.73,4.4],[48.3,4.366],[49.42,4.348],[51.12,4.295],[53.43,4.286],[56.37,4.25],[58.9,4.248],[61.0,4.234],[62.64,4.226],[63.81,4.221],[65.47,4.201],[67.65,4.169],[70.38,4.144],[73.71,4.113],[76.61,4.094],[79.01,4.103],[80.9,4.121],[82.24,4.151],[83.43,4.192],[84.46,4.253],[85.32,4.324],[86.02,4.414],[86.51,4.531],[86.8,4.678],[86.9,4.856],[86.83,5.064],[86.84,5.233],[86.91,5.36],[87.04,5.449],[87.23,5.499],[87.27,5.558],[87.16,5.629],[86.91,5.708],[86.52,5.801],[86.07,5.885],[85.58,5.962],[85.05,6.027],[84.46,6.087],[83.82,6.144],[83.12,6.19],[82.37,6.241],[81.56,6.279],[80.88,6.317],[80.3,6.348],[79.82,6.357],[79.45,6.369],[78.43,6.383],[76.75,6.389],[74.43,6.389],[71.51,6.402],[68.62,6.436],[65.76,6.446],[62.94,6.483],[60.15,6.493],[57.68,6.498],[55.49,6.528],[53.57,6.547],[51.91,6.552],[50.52,6.541],[49.38,6.552],[48.48,6.506],[47.83,6.48],[47.25,6.448],[46.77,6.373],[46.37,6.328],[46.06,6.277],[45.79,6.225],[45.57,6.17],[45.39,6.114],[45.26,6.055],[45.14,5.936],[45.03,5.757],[44.93,5.517],[44.83,5.217],[44.87,4.97],[45.08,4.778]],[[-8.34,4.931],[-8.28,5.094],[-8.27,5.258],[-8.3,5.424],[-8.38,5.591],[-8.5,5.76],[-8.66,5.904],[-8.87,6.023],[-9.11,6.117],[-9.39,6.187],[-9.75,6.271],[-10.17,6.321],[-10.65,6.359],[-11.21,6.388],[-11.94,6.428],[-12.87,6.428],[-13.99,6.441],[-15.31,6.443],[-16.67,6.44],[-18.07,6.434],[-19.53,6.45],[-21.03,6.437],[-22.55,6.426],[-24.08,6.388],[-25.62,6.379],[-27.17,6.372],[-29.01,6.384],[-31.15,6.353],[-33.63,6.314],[-36.45,6.301],[-38.7,6.28],[-40.34,6.274],[-41.37,6.253],[-41.76,6.238],[-42.22,6.217],[-42.73,6.212],[-43.31,6.178],[-43.95,6.137],[-44.56,6.111],[-45.14,6.057],[-45.68,5.998],[-46.2,5.931],[-46.62,5.868],[-46.94,5.78],[-47.17,5.678],[-47.29,5.567],[-47.4,5.43],[-47.48,5.271],[-47.54,5.087],[-47.58,4.88],[-47.48,4.698],[-47.23,4.541],[-46.82,4.409],[-46.23,4.291],[-45.54,4.207],[-44.74,4.144],[-43.84,4.088],[-42.86,4.069],[-41.44,4.046],[-39.58,4.036],[-37.31,4.041],[-34.66,4.066],[-32.24,4.09],[-30.03,4.095],[-28.01,4.115],[-26.18,4.133],[-24.13,4.133],[-21.85,4.158],[-19.37,4.172],[-16.69,4.194],[-14.55,4.217],[-12.93,4.258],[-11.8,4.311],[-11.15,4.343],[-10.55,4.397],[-10.0,4.458],[-9.51,4.507],[-9.08,4.578],[-8.74,4.673],[-8.5,4.791]],[[-3.42,6.166],[-3.7,6.077],[-3.95,5.954],[-4.17,5.763],[-4.36,5.52],[-4.52,5.227],[-4.6,4.988],[-4.56,4.806],[-4.4,4.68],[-4.12,4.609],[-3.84,4.539],[-3.56,4.494],[-3.29,4.464],[-3.03,4.446],[-2.63,4.416],[-2.11,4.398],[-1.45,4.382],[-0.66,4.355],[0.14,4.347],[0.94,4.339],[1.74,4.348],[2.53,4.359],[3.44,4.374],[4.47,4.382],[5.61,4.391],[6.87,4.4],[8.43,4.404],[10.29,4.411],[12.46,4.418],[14.94,4.426],[17.42,4.43],[19.91,4.443],[22.42,4.439],[24.98,4.431],[27.37,4.424],[29.58,4.414],[31.62,4.401],[33.51,4.401],[35.16,4.4],[36.55,4.414],[37.67,4.445],[38.51,4.468],[39.2,4.519],[39.75,4.553],[40.14,4.617],[40.39,4.66],[40.6,4.713],[40.77,4.774],[40.91,4.844],[41.01,4.921],[41.06,4.999],[41.06,5.077],[41.01,5.155],[40.92,5.233],[40.87,5.308],[40.87,5.379],[40.92,5.445],[41.02,5.508],[41.05,5.589],[41.02,5.689],[40.94,5.808],[40.81,5.947],[40.65,6.067],[40.47,6.17],[40.25,6.255],[40.0,6.289],[39.74,6.352],[39.45,6.41],[39.15,6.465],[38.82,6.482],[38.33,6.53],[37.67,6.577],[36.85,6.596],[35.87,6.617],[34.65,6.634],[33.21,6.65],[31.54,6.665],[29.65,6.683],[27.84,6.722],[26.09,6.726],[24.39,6.723],[22.75,6.712],[21.07,6.7],[19.34,6.688],[17.57,6.696],[15.74,6.685],[14.0,6.674],[12.33,6.664],[10.72,6.653],[9.19,6.642],[7.79,6.633],[6.52,6.626],[5.39,6.621],[4.39,6.616],[3.46,6.611],[2.61,6.595],[1.83,6.589],[1.13,6.569],[0.5,6.549],[-0.07,6.542],[-0.56,6.52],[-0.98,6.499],[-1.38,6.486],[-1.77,6.451],[-2.13,6.408],[-2.48,6.358],[-2.81,6.315],[-3.12,6.246]],[[-43.79,8.757],[-44.36,8.73],[-44.83,8.679],[-45.22,8.634],[-45.51,8.592],[-45.7,8.554],[-45.88,8.514],[-46.04,8.471],[-46.18,8.425],[-46.3,8.397],[-46.43,8.285],[-46.56,8.11],[-46.7,7.872],[-46.85,7.571],[-46.89,7.325],[-46.82,7.133],[-46.63,6.994],[-46.3,6.912],[-45.87,6.823],[-45.33,6.771],[-44.69,6.733],[-43.95,6.689],[-42.85,6.68],[-41.41,6.66],[-39.64,6.656],[-37.55,6.669],[-35.37,6.684],[-33.11,6.702],[-30.76,6.725],[-28.33,6.719],[-26.0,6.747],[-23.75,6.744],[-21.58,6.774],[-19.49,6.803],[-17.61,6.803],[-15.92,6.799],[-14.43,6.815],[-13.11,6.825],[-11.57,6.835],[-9.82,6.872],[-7.86,6.863],[-5.69,6.886],[-3.66,6.886],[-1.78,6.907],[-0.01,6.926],[1.63,6.939],[3.37,6.949],[5.22,6.955],[7.17,6.968],[9.23,6.988],[11.22,7.006],[13.14,7.023],[14.99,7.038],[16.8,7.049],[18.6,7.058],[20.42,7.065],[22.25,7.071],[24.1,7.073],[25.95,7.073],[27.79,7.072],[29.64,7.039],[31.5,7.03],[33.32,7.02],[35.12,7.037],[36.9,7.023],[38.67,7.006],[40.39,7.03],[42.06,7.023],[43.7,7.017],[45.3,7.009],[46.83,6.963],[48.3,6.961],[49.7,6.959],[51.03,6.917],[52.52,6.909],[54.17,6.895],[55.99,6.874],[58.0,6.884],[59.98,6.86],[61.94,6.838],[63.88,6.817],[65.79,6.796],[67.61,6.78],[69.33,6.767],[70.93,6.757],[72.43,6.748],[73.93,6.738],[75.44,6.726],[76.97,6.713],[78.51,6.697],[79.91,6.696],[81.15,6.698],[82.24,6.723],[83.17,6.75],[83.96,6.803],[84.62,6.866],[85.13,6.946],[85.52,7.049],[85.77,7.192],[85.9,7.38],[85.91,7.613],[85.82,7.892],[85.7,8.116],[85.56,8.286],[85.4,8.401],[85.2,8.456],[84.95,8.515],[84.64,8.571],[84.27,8.626],[83.84,8.679],[83.35,8.719],[82.82,8.765],[82.23,8.806],[81.6,8.831],[80.71,8.864],[79.58,8.879],[78.2,8.89],[76.58,8.9],[74.72,8.91],[72.61,8.923],[70.27,8.944],[67.71,8.943],[65.3,8.975],[63.04,9.005],[60.92,8.989],[58.94,9.011],[56.98,9.033],[55.04,9.055],[53.12,9.023],[51.21,9.038],[49.48,9.103],[47.92,9.109],[46.52,9.108],[45.28,9.151],[43.98,9.141],[42.61,9.131],[41.18,9.124],[39.69,9.121],[38.33,9.119],[37.11,9.115],[36.02,9.107],[35.05,9.13],[34.23,9.106],[33.57,9.109],[33.06,9.063],[32.7,9.043],[32.37,9.011],[32.07,8.968],[31.79,8.912],[31.54,8.807],[31.34,8.731],[31.18,8.649],[31.06,8.56],[30.99,8.464],[30.92,8.388],[30.84,8.334],[30.74,8.3],[30.65,8.288],[30.16,8.283],[29.3,8.253],[28.05,8.268],[26.43,8.265],[24.88,8.261],[23.39,8.254],[21.97,8.273],[20.6,8.259],[19.19,8.246],[17.74,8.255],[16.25,8.241],[14.71,8.23],[13.1,8.216],[11.4,8.202],[9.61,8.189],[7.72,8.179],[6.28,8.214],[5.29,8.275],[4.76,8.373],[4.66,8.491],[4.54,8.594],[4.39,8.682],[4.2,8.756],[3.99,8.814],[3.7,8.875],[3.34,8.917],[2.91,8.951],[2.4,8.979],[1.89,9.012],[1.36,9.026],[0.83,9.031],[0.28,9.048],[-0.69,9.027],[-2.09,9.009],[-3.94,9.009],[-6.24,8.983],[-8.3,9.002],[-10.1,8.997],[-11.64,8.961],[-12.91,8.96],[-14.24,8.955],[-15.64,8.949],[-17.1,8.977],[-18.64,8.967],[-20.06,8.962],[-21.36,8.963],[-22.54,8.969],[-23.59,8.937],[-24.74,8.942],[-25.99,8.945],[-27.34,8.946],[-28.8,8.945],[-30.31,8.9],[-31.88,8.898],[-33.51,8.896],[-35.21,8.895],[-36.74,8.899],[-38.1,8.869],[-39.3,8.881],[-40.33,8.892],[-41.18,8.872],[-41.83,8.855],[-42.29,8.874],[-42.55,8.861],[-42.89,8.836],[-43.3,8.802]]],
    through: [[[52.4,4.794],[54.29,4.777],[56.07,4.762],[57.73,4.748],[59.26,4.735],[60.67,4.724],[62.59,4.694],[65.07,4.672],[68.14,4.618],[71.85,4.578],[74.86,4.579],[77.07,4.607],[78.45,4.651],[78.99,4.708],[79.43,4.796],[79.77,4.917],[80.0,5.079],[80.14,5.262],[80.29,5.411],[80.44,5.526],[80.61,5.606],[80.79,5.65],[80.9,5.691],[80.96,5.729],[80.97,5.761],[80.91,5.79],[80.82,5.819],[80.68,5.846],[80.51,5.872],[80.3,5.898],[79.22,5.908],[77.27,5.918],[74.49,5.918],[70.88,5.932],[67.49,5.948],[64.3,5.962],[61.31,6.003],[58.51,6.013],[56.24,6.016],[54.48,6.033],[53.2,6.033],[52.38,6.049],[51.67,6.052],[51.05,6.007],[50.54,5.987],[50.11,5.953],[49.8,5.862],[49.61,5.713],[49.52,5.506],[49.56,5.241],[50.03,5.028],[50.97,4.87]],[[-12.93,5.088],[-12.78,5.348],[-12.74,5.555],[-12.8,5.71],[-12.96,5.812],[-13.21,5.862],[-13.71,5.917],[-14.46,5.93],[-15.47,5.949],[-16.75,5.953],[-18.3,5.969],[-20.14,5.952],[-22.27,5.929],[-24.71,5.932],[-26.96,5.917],[-28.99,5.936],[-30.82,5.927],[-32.42,5.918],[-34.03,5.881],[-35.66,5.872],[-37.29,5.861],[-38.94,5.851],[-40.13,5.757],[-40.87,5.626],[-41.14,5.41],[-40.91,5.132],[-40.62,4.908],[-40.28,4.741],[-39.88,4.611],[-39.45,4.556],[-38.31,4.524],[-36.46,4.502],[-33.93,4.489],[-30.8,4.535],[-28.11,4.557],[-25.84,4.594],[-23.96,4.6],[-22.44,4.616],[-20.85,4.634],[-19.21,4.652],[-17.51,4.67],[-15.76,4.671],[-14.4,4.749],[-13.46,4.901]],[[-0.37,5.602],[-0.25,5.329],[-0.07,5.123],[0.18,4.981],[0.49,4.896],[0.86,4.886],[1.68,4.883],[2.93,4.88],[4.62,4.891],[6.72,4.915],[8.83,4.939],[10.96,4.959],[13.11,4.973],[15.32,4.982],[17.42,4.99],[19.44,4.997],[21.37,5.002],[23.23,5.003],[25.24,4.996],[27.42,4.982],[29.78,4.964],[32.35,4.961],[34.4,5.022],[35.85,5.161],[36.67,5.378],[36.91,5.645],[36.9,5.854],[36.68,6.003],[36.26,6.066],[35.62,6.096],[34.91,6.098],[34.11,6.124],[33.24,6.123],[32.28,6.147],[31.32,6.143],[30.35,6.163],[29.37,6.157],[28.38,6.173],[27.23,6.163],[25.93,6.176],[24.48,6.164],[22.87,6.155],[21.01,6.142],[18.88,6.126],[16.49,6.114],[13.82,6.107],[11.39,6.092],[9.18,6.089],[7.18,6.083],[5.39,6.074],[3.85,6.068],[2.55,6.061],[1.5,6.052],[0.7,6.03],[0.12,5.957],[-0.24,5.811]],[[-42.44,8.005],[-42.45,7.707],[-42.42,7.474],[-42.35,7.308],[-42.24,7.18],[-42.08,7.146],[-41.33,7.127],[-39.99,7.098],[-38.07,7.092],[-35.6,7.114],[-33.25,7.139],[-31.02,7.165],[-28.89,7.19],[-26.87,7.179],[-25.0,7.203],[-23.28,7.226],[-21.69,7.246],[-20.23,7.263],[-18.67,7.281],[-17.01,7.273],[-15.26,7.297],[-13.41,7.298],[-11.63,7.325],[-9.92,7.377],[-8.26,7.396],[-6.66,7.409],[-4.96,7.397],[-3.17,7.413],[-1.28,7.432],[0.7,7.442],[2.63,7.466],[4.5,7.488],[6.32,7.509],[8.1,7.524],[9.98,7.541],[11.94,7.564],[14.0,7.579],[16.17,7.593],[18.25,7.606],[20.25,7.617],[22.17,7.623],[24.04,7.625],[25.88,7.624],[27.71,7.623],[29.54,7.587],[31.35,7.579],[33.12,7.57],[34.84,7.558],[36.51,7.576],[38.14,7.56],[39.73,7.547],[41.29,7.54],[42.82,7.533],[44.31,7.526],[45.77,7.52],[47.21,7.515],[48.62,7.466],[50.0,7.459],[51.53,7.447],[53.2,7.384],[55.03,7.401],[57.03,7.371],[59.09,7.338],[61.23,7.337],[63.44,7.301],[65.74,7.264],[68.03,7.229],[70.33,7.222],[72.64,7.187],[74.95,7.154],[76.83,7.157],[78.27,7.156],[79.26,7.152],[79.78,7.156],[80.22,7.193],[80.59,7.238],[80.87,7.304],[81.07,7.388],[81.2,7.463],[81.26,7.526],[81.25,7.578],[81.17,7.62],[81.13,7.699],[81.13,7.813],[81.17,7.964],[81.24,8.151],[80.92,8.294],[80.23,8.394],[79.16,8.439],[77.71,8.444],[76.09,8.449],[74.3,8.454],[72.33,8.465],[70.2,8.451],[68.19,8.465],[66.29,8.477],[64.49,8.487],[62.8,8.492],[61.14,8.497],[59.5,8.545],[57.9,8.512],[56.31,8.518],[54.82,8.521],[53.4,8.568],[52.06,8.562],[50.8,8.552],[49.5,8.592],[48.18,8.582],[46.83,8.572],[45.45,8.616],[43.86,8.607],[42.07,8.602],[40.07,8.557],[37.87,8.572],[36.17,8.544],[34.96,8.534],[34.22,8.538],[33.95,8.517],[33.73,8.47],[33.56,8.396],[33.46,8.262],[33.41,8.136],[33.33,8.032],[33.21,7.949],[33.06,7.887],[32.88,7.848],[32.65,7.814],[32.35,7.787],[31.99,7.767],[31.58,7.721],[30.85,7.716],[29.8,7.688],[28.44,7.703],[26.77,7.702],[25.16,7.699],[23.62,7.721],[22.14,7.711],[20.71,7.697],[19.22,7.683],[17.69,7.691],[16.1,7.678],[14.46,7.669],[12.71,7.658],[10.86,7.647],[8.89,7.639],[6.81,7.633],[5.2,7.649],[4.05,7.674],[3.36,7.706],[3.13,7.73],[2.95,7.755],[2.8,7.781],[2.68,7.806],[2.61,7.832],[2.54,7.878],[2.49,7.942],[2.45,8.026],[2.42,8.128],[2.38,8.215],[2.33,8.283],[2.27,8.336],[2.2,8.371],[2.05,8.415],[1.84,8.441],[1.55,8.462],[1.19,8.477],[0.81,8.488],[0.42,8.496],[0.01,8.514],[-0.42,8.512],[-0.96,8.505],[-1.62,8.513],[-2.4,8.497],[-3.29,8.502],[-4.29,8.507],[-5.39,8.512],[-6.6,8.515],[-7.91,8.52],[-9.36,8.485],[-10.93,8.476],[-12.65,8.464],[-14.51,8.449],[-16.28,8.475],[-17.95,8.468],[-19.52,8.496],[-20.99,8.492],[-22.42,8.454],[-23.81,8.456],[-25.15,8.461],[-26.45,8.468],[-27.93,8.469],[-29.6,8.463],[-31.46,8.454],[-33.53,8.445],[-35.44,8.442],[-37.2,8.445],[-38.8,8.45],[-40.25,8.455],[-41.33,8.362],[-42.06,8.202]]],
    rim: [[-74.1,13.92],[-72.01,13.92],[-69.92,13.92],[-67.83,13.92],[-65.74,13.92],[-63.66,13.92],[-61.57,13.92],[-59.48,13.92],[-57.39,13.92],[-55.3,13.92],[-53.21,13.92],[-51.12,13.92],[-49.03,13.92],[-46.94,13.92],[-44.86,13.92],[-42.77,13.92],[-40.68,13.92],[-38.59,13.92],[-36.5,13.92],[-34.41,13.92],[-32.32,13.92],[-30.23,13.92],[-28.14,13.92],[-26.06,13.92],[-23.97,13.92],[-21.88,13.92],[-19.79,13.92],[-17.7,13.92],[-15.61,13.92],[-13.52,13.92],[-11.43,13.92],[-9.34,13.92],[-7.26,13.92],[-5.17,13.92],[-3.08,13.92],[-0.99,13.92],[1.1,13.92],[3.19,13.92],[5.28,13.92],[7.37,13.92],[9.46,13.92],[11.54,13.92],[13.63,13.92],[15.72,13.92],[17.81,13.92],[19.9,13.92],[21.99,13.92],[24.08,13.92],[26.17,13.92],[28.26,13.92],[30.34,13.92],[32.43,13.92],[34.52,13.92],[36.61,13.92],[38.7,13.92],[40.79,13.92],[42.88,13.92],[44.97,13.92],[47.06,13.92],[49.14,13.92],[51.23,13.92],[53.32,13.92],[55.41,13.92],[57.5,13.92],[59.59,13.92],[61.68,13.92],[63.77,13.92],[65.86,13.92],[67.94,13.92],[70.03,13.92],[72.12,13.92],[74.21,13.92],[76.3,13.92],[78.39,13.92],[80.48,13.92],[82.57,13.92],[84.66,13.92],[86.74,13.92],[88.83,13.92],[90.92,13.92],[93.01,13.92],[95.1,13.92],[97.19,13.92],[99.28,13.92],[101.37,13.92],[103.46,13.92],[105.54,13.92],[107.63,13.92],[109.72,13.92],[111.81,13.92],[113.9,13.92],[113.9,11.1],[111.81,11.1],[109.72,11.1],[107.63,11.1],[105.54,11.1],[103.46,11.1],[101.37,11.1],[99.28,11.1],[97.19,11.1],[95.1,11.1],[93.01,11.1],[90.92,11.1],[88.83,11.1],[86.74,11.1],[84.66,11.1],[82.57,11.1],[80.48,11.1],[78.39,11.1],[76.3,11.1],[74.21,11.1],[72.12,11.1],[70.03,11.1],[67.94,11.1],[65.86,11.1],[63.77,11.1],[61.68,11.1],[59.59,11.1],[57.5,11.1],[55.41,11.1],[53.32,11.1],[51.23,11.1],[49.14,11.1],[47.06,11.1],[44.97,11.1],[42.88,11.1],[40.79,11.1],[38.7,11.1],[36.61,11.1],[34.52,11.1],[32.43,11.1],[30.34,11.1],[28.26,11.1],[26.17,11.1],[24.08,11.1],[21.99,11.1],[19.9,11.1],[17.81,11.1],[15.72,11.1],[13.63,11.1],[11.54,11.1],[9.46,11.1],[7.37,11.1],[5.28,11.1],[3.19,11.1],[1.1,11.1],[-0.99,11.1],[-3.08,11.1],[-5.17,11.1],[-7.26,11.1],[-9.34,11.1],[-11.43,11.1],[-13.52,11.1],[-15.61,11.1],[-17.7,11.1],[-19.79,11.1],[-21.88,11.1],[-23.97,11.1],[-26.06,11.1],[-28.14,11.1],[-30.23,11.1],[-32.32,11.1],[-34.41,11.1],[-36.5,11.1],[-38.59,11.1],[-40.68,11.1],[-42.77,11.1],[-44.86,11.1],[-46.94,11.1],[-49.03,11.1],[-51.12,11.1],[-53.21,11.1],[-55.3,11.1],[-57.39,11.1],[-59.48,11.1],[-61.57,11.1],[-63.66,11.1],[-65.74,11.1],[-67.83,11.1],[-69.92,11.1],[-72.01,11.1],[-74.1,11.1]],
  };
  const polyPts = c => c.map(([d, r]) => rotorAt(d, r));
  const rs = toShape(polyPts(RP.rim));
  // Heavy rim section (from photos of the rotor's top, underside and cut ends): the top face is a
  // cone falling from a small polished step at the plate edge towards the outer rim (Z drops as the
  // radius grows), the inner rim stays at plate thickness, and the outer band (r > 12.1) hangs down
  // below the plate as a deep wall; the hanging band stops short of the rim ends, leaving the notch.
  const RIM_TOP_IN = -.24, RIM_TOP_OUT = .05, RIM_BOT = .315, HANG_R = 12.1, HANG_BOT_IN = .72, HANG_BOT_OUT = .6;
  const coneZ = (x, y) => RIM_TOP_IN + (RIM_TOP_OUT - RIM_TOP_IN) * Math.min(1, Math.max(0, (Math.hypot(x, y) - 11) / 3));
  const remapZ = (geo, top, bot, bev, h) => { const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), t = (p.getZ(i) + bev) / (h + 2 * bev), zt = top(x, y), zb = bot(x, y); p.setZ(i, zt + t * (zb - zt)); }
    geo.computeVertexNormals(); geo.computeBoundingBox(); geo.computeBoundingSphere(); return geo; };
  // Rim built on a polar grid (angle x radius) so the conical top is a true smooth cone with no
  // triangulation creases; inner edge follows the photo-traced step, ends are cut radially.
  const rimInner = RP.rim.filter(([, r]) => r < 11.6).sort((p, q) => p[0] - q[0]).filter((p, i, a) => !i || p[0] - a[i - 1][0] > .2);
  const rInAt = d => { if (d <= rimInner[0][0]) return rimInner[0][1]; for (let i = 1; i < rimInner.length; i++) if (d <= rimInner[i][0]) { const [d0, r0] = rimInner[i - 1], [d1, r1] = rimInner[i]; return r0 + (r1 - r0) * (d - d0) / (d1 - d0); } return rimInner.at(-1)[1]; };
  const polarBand = (d0, d1, rIn, rOut, top, bot, na = 240, nr = 8) => {
    const pos = [], idx = [], P = (d, r) => rotorAt(d, r);
    const grid = (zf, flip) => { const base = pos.length / 3;
      for (let i = 0; i <= na; i++) { const d = d0 + (d1 - d0) * i / na, ri = rIn(d); for (let j = 0; j <= nr; j++) { const r = ri + (rOut - ri) * j / nr, [x, y] = P(d, r); pos.push(x, y, zf(x, y)); } }
      for (let i = 0; i < na; i++) for (let j = 0; j < nr; j++) { const k = base + i * (nr + 1) + j, k2 = k + nr + 1; flip ? idx.push(k, k + 1, k2, k + 1, k2 + 1, k2) : idx.push(k, k2, k + 1, k + 1, k2, k2 + 1); } };
    const wall = (pts, flip) => { const base = pos.length / 3; for (const [x, y] of pts) pos.push(x, y, top(x, y), x, y, bot(x, y));
      for (let i = 0; i < pts.length - 1; i++) { const k = base + 2 * i; flip ? idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) : idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } };
    grid(top, false); grid(bot, true);
    const arc = (rf) => Array.from({ length: na + 1 }, (_, i) => { const d = d0 + (d1 - d0) * i / na; return P(d, rf(d)); });
    wall(arc(rIn), false); wall(arc(() => rOut), true);
    const end = d => Array.from({ length: nr + 1 }, (_, j) => P(d, rIn(d) + (rOut - rIn(d)) * j / nr));
    wall(end(d0), true); wall(end(d1), false);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    g.setAttribute('uv', new T.Float32BufferAttribute(pos.flatMap((v, i) => i % 3 === 2 ? [] : [v / 28 + .5]), 2));
    g.computeVertexNormals(); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
  };
  // Curvature-first rim: a closed (r, z) cross-section made only of arcs and smooth curves is swept
  // along the rim's angular span, so every edge the eye sees is rounded and the top is a convex
  // crown, not a cone. z grows towards the movement (down); the inner edge follows the photo trace.
  const arcPts = (cr, cz, rad, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cr + rad * Math.cos(a), cz + rad * Math.sin(a)]; });
  const curvePts = (p0, p1, bulge, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const s = i / n; return [p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s - bulge * Math.sin(PI * s)]; });
  // Flat rim top, as on the part: a straight face from a crisp inner step to a small chamfer at the
  // outer edge (no crowned or rolled surface).
  const upperSection = (rIn, Ro = 14) => { const RB = RIM_BOT - .02, TI = -.45, TO = -.40, ch = .1, st = .03;
    return [[rIn + .15, RB], [rIn, RB], [rIn, TI + st], [rIn + st, TI], [Ro - ch, TO], [Ro, TO + ch], [Ro, RB]];
  };
  const HANG_D0 = -73.2, HANG_D1 = 112.9;
  const hangSection = d => {
    const e = Math.min(1, Math.min(d - HANG_D0, HANG_D1 - d) / 9), taper = e * e * (3 - 2 * e);
    const rb = .09, ri = .09, rc = .2, bot = .3 + .7 * taper;
    return [[HANG_R - rc, .2], [14, .2], [14, bot - rb],
      ...arcPts(14 - rb, bot - rb, rb, 0, PI / 2, 6).slice(1),
      ...arcPts(HANG_R + ri, bot - ri, ri, PI / 2, PI, 6),
      ...arcPts(HANG_R - rc, RIM_BOT + rc, rc, 0, -PI / 2, 10)];
  };
  const sweep = (d0, d1, section, na = 260) => {
    const pos = [], idx = [], rings = [];
    for (let i = 0; i <= na; i++) { const d = d0 + (d1 - d0) * i / na, sec = section(d); rings.push(sec);
      for (const [r, z] of sec) { const [x, y] = rotorAt(d, r); pos.push(x, y, z); } }
    const m = rings[0].length;
    for (let i = 0; i < na; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m, c = a + m, e = b + m; idx.push(a, c, b, b, c, e); }
    for (const [i, flip] of [[0, false], [na, true]]) { const d = d0 + (d1 - d0) * i / na, sec = rings[i], base = pos.length / 3;
      for (const [r, z] of sec) { const [x, y] = rotorAt(d, r); pos.push(x, y, z); }
      const tri = T.ShapeUtils.triangulateShape(sec.map(([r, z]) => new T.Vector2(r, z)), []);
      for (const [p, q, t] of tri) flip ? idx.push(base + p, base + t, base + q) : idx.push(base + p, base + q, base + t); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    g.setAttribute('uv', new T.Float32BufferAttribute(pos.flatMap((v, k) => k % 3 === 2 ? [] : [v / 28 + .5]), 2));
    g.computeVertexNormals(); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
  };
  // Outer corners of the two rim ends are rounded (R 0.5 mm in plan), not cut square.
  const RIM_D0 = -73.6, RIM_D1 = 113.3, cornerR = .5, endRo = d => { const sArc = Math.min(d - RIM_D0, RIM_D1 - d) * PI / 180 * 13.5; return sArc >= cornerR ? 14 : 14 - cornerR + Math.sqrt(Math.max(0, cornerR * cornerR - (cornerR - sArc) ** 2)); };
  const rimGeo = sweep(RIM_D0, RIM_D1, d => upperSection(rInAt(d), endRo(d)), 520);
  const hangGeo = sweep(HANG_D0, HANG_D1, hangSection);
  const rotor = part("rotor-weight", "로터 외곽 중량 추", "rotor", rimGeo, mat.rotorRim);
  rotorPivot.add(rotor);
  const rimHang = new T.Mesh(hangGeo, mat.rotorRim); rimHang.name = "rotor-weight-hang"; rotor.add(rimHang);
  // Rotor wheel riveted under the hub (seen on the underside photo): fine-toothed steel wheel.
  { const N = 48, ro = 2.72, rr = 2.5, pts = [];
    for (let i = 0; i < N; i++) for (const [f, r] of [[0, rr], [.18, rr], [.32, ro], [.68, ro], [.82, rr]]) { const a = (i + f) * TAU / N; pts.push(new T.Vector2(r * Math.cos(a), r * Math.sin(a))); }
    const sh = new T.Shape(pts); sh.holes.push(new T.Path().absarc(0, 0, 1.55, 0, TAU, true));
    const wheel = part("rotor-wheel", "로터 휠(밑면 톱니)", "rotor", extrude(sh, .2, .015), mat.polish); wheel.position.z = .45; rotorPivot.add(wheel);
    const boss = new T.Shape(); boss.absarc(0, 0, 2.3, 0, TAU, false); boss.holes.push(new T.Path().absarc(0, 0, 1.55, 0, TAU, true));
    const bossM = new T.Mesh(extrude(boss, .12, .01), mat.polish); bossM.position.z = .32; wheel.parent.add(bossM); bossM.name = "rotor-wheel-boss"; }
  // Plate: the outer edge tucks 0.25 mm under the heavy rim; the milled channels are recesses in the
  // polished top plate whose matte floor is a second, deeper plate cut only by the through slots.
  const web = toShape(RP.web.map(([d, r]) => rotorAt(d, r > 9.8 && d > -80 && d < 115 ? r + .25 : r)));
  for (const c of RP.channels) web.holes.push(toShape(polyPts(c), T.Path));
  const rotorBore = new T.Path();
  rotorBore.absarc(0, 0, 1.81, 0, TAU, true);
  web.holes.push(rotorBore);
  const rotorWeb = part(
    "rotor-web",
    "로터 중앙 슬롯 플레이트",
    "rotor",
    extrude(web, 0.46, 0.07),
    mat.rotorSteel,
    0,0,0,true,
  );
  rotorPivot.add(rotorWeb);
  const floor = toShape(polyPts(RP.web));
  for (const c of RP.through) floor.holes.push(toShape(polyPts(c), T.Path));
  floor.holes.push(new T.Path().absarc(0, 0, 1.81, 0, TAU, true));
  const rotorFloor = part("rotor-web-floor", "로터 채널 바닥면", "rotor", extrude(floor, .06, .012), mat.rotorPocket);
  rotorFloor.position.z = .22; rotorPivot.add(rotorFloor);
  // Gold-filled PPADA on the stepped ring above the spoke, read from the caseback side.
  {
    const mark = new T.Mesh(arcTextGeometry(T, 'PPADA', { radius: 9.78, at: axis + (18.26 - 19.5) * PI / 180, height: .56, stroke: .1, depth: .02, gap: 1.05, mirror: true }), mat.engraveGold);
    mark.name = 'rotor-engraving'; mark.position.z = -.088; rotorWeb.add(mark);
  }
  for(const mesh of [rotor,rimHang,rotorWeb,rotorFloor]) {const g=mesh.geometry,p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/28+.5,p.getY(i)/28+.5);uv.needsUpdate=true;}
  // Polished bearing hub (0.25 R) with turned rings, a gold ball retainer and the exposed balls.
  // Centre as on the part: brushed collar, polished outer race, a steel cage ring sunk in a dark
  // groove (ball pockets show as small dark dots), polished inner race, then the slotted screw head.
  for(const [id,ro,ri,z,m] of [['rotor-hub-flange',3.25,2.74,-.24,mat.satin],['rotor-hub-groove',2.74,1.42,-.02,mat.rotorRace],['rotor-hub-recess',2.7,2.3,-.32,mat.polish],['rotor-hub-bezel',2.2,1.9,-.1,mat.satin],['rotor-hub-inner-race',1.8,1.42,-.3,mat.polish]]) {
    const h=ring(id,'로터 중앙 베어링 턱','rotor',ro,ri,.08,m,0,0,z);rotorPivot.add(h);
  }
  for(let i=0;i<9;i++){const a=i*TAU/9;rotorPivot.add(part('rotor-race-ball-'+i,'로터 베어링 노출 볼','rotor',new T.SphereGeometry(.2,20,14),mat.polish,2.05*Math.cos(a),2.05*Math.sin(a),-.12));}
  const axle = part("rotor-axle", "로터 축", "rotor", disk(0.25, 1.15), mat.polish,0,0,.4);
  rotorPivot.add(axle);
  const rscrew = screw("rotor-screw", "rotor", 0, 0, -0.1, 0.6);
  rotorPivot.add(rscrew);
  const rotorCap=new T.Shape();rotorCap.absarc(0,0,1.34,0,TAU,false);
  // Bearing cover like the reference: a polished cap over the inner race with one straight slot.
  {const w=.16,L=.8,slot=new T.Path();slot.moveTo(-L,-w);slot.lineTo(L,-w);slot.absarc(L,0,w,-PI/2,PI/2,false);slot.lineTo(-L,w);slot.absarc(-L,0,w,PI/2,PI*1.5,false);rotorCap.holes.push(slot);}
  const capFace=part('rotor-bearing-cap','로터 베어링 내륜','rotor',extrude(rotorCap,.12,.035),mat.polish,0,0,-.4);rotorPivot.add(capFace);
  // The real oscillating weight is not a flat sheet: the whole plate is dished, falling away from the
  // hub towards the rim (z grows towards the movement as r^2), so the rim sits lower than the bearing.
  // Every rotor mesh is bent in the pivot frame; large plates are subdivided first so the bend is a
  // smooth curve, and face normals are tilted by the surface slope instead of being re-smoothed.
  // Bend measured from the reference photos (Gemini analysis): flat hub, a radial dish from the
  // bearing out, a quartic roll-off of the heavy rim, and a bow that drops the two fan tips further
  // (x = distance across the rotor's symmetry axis). ~0.65 mm at the rim crown, ~1.2 mm at the tips.
  const R0 = 3.2, K_R = .0028, K_B = .32, K_X = .0014;
  const [axX, axY] = rotorAt(18.65, 1);
  const bendZ = (x, y) => { const r = Math.hypot(x, y), u = Math.max(0, r - R0), across = x * -axY + y * axX;
    const sm = Math.min(1, Math.max(0, (r - 8.5) / 3)), bow = sm * sm * (3 - 2 * sm);
    return K_R * u * u + K_B * (u / (14 - R0)) ** 4 + K_X * across * across * bow; };
  const subdivide = (geo, L) => { const g = geo.index ? geo.toNonIndexed() : geo, names = Object.keys(g.attributes), src = names.map(n => g.attributes[n]), out = names.map(() => []);
    const vert = (i) => src.map(a => Array.from({ length: a.itemSize }, (_, k) => a.array[i * a.itemSize + k]));
    const mid = (a, b) => a.map((arr, j) => arr.map((v, k) => (v + b[j][k]) / 2));
    const d2 = (a, b) => (a[0][0] - b[0][0]) ** 2 + (a[0][1] - b[0][1]) ** 2;
    const emit = (a, b, c, depth) => { const e = [d2(a, b), d2(b, c), d2(c, a)], m = Math.max(...e);
      if (m < L * L || depth > 12) { for (const v of [a, b, c]) v.forEach((arr, j) => out[j].push(...arr)); return; }
      if (m === e[0]) { const p = mid(a, b); emit(a, p, c, depth + 1); emit(p, b, c, depth + 1); }
      else if (m === e[1]) { const p = mid(b, c); emit(a, b, p, depth + 1); emit(a, p, c, depth + 1); }
      else { const p = mid(c, a); emit(a, b, p, depth + 1); emit(p, b, c, depth + 1); } };
    const n = g.attributes.position.count; for (let i = 0; i < n; i += 3) emit(vert(i), vert(i + 1), vert(i + 2), 0);
    const r = new T.BufferGeometry(); names.forEach((nm, j) => r.setAttribute(nm, new T.Float32BufferAttribute(out[j], src[j].itemSize))); return r; };
  rotorPivot.updateMatrix();
  const bendMeshes = []; rotorPivot.traverse(o => { if (o.isMesh) bendMeshes.push(o); });
  // The plate is ~0.45 mm thick like the real weight: its top face is lifted 0.14 mm outside the hub.
  const thick = new Set(); rotorWeb.traverse(o => { if (o.isMesh) thick.add(o); });
  for (const o of bendMeshes) {
    const rel = new T.Matrix4(); for (let q = o; q && q !== rotorPivot; q = q.parent) { q.updateMatrix(); rel.premultiply(q.matrix); }
    const inv = rel.clone().invert(), nRel = new T.Matrix3().getNormalMatrix(rel), nInv = new T.Matrix3().getNormalMatrix(inv);
    let g = o.geometry.clone(); g.computeBoundingBox();
    const sz = g.boundingBox.getSize(new T.Vector3()); if (Math.max(sz.x, sz.y) > 3 || thick.has(o)) g = subdivide(g, .45);
    if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position, nm = g.attributes.normal, v = new T.Vector3(), nv = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(rel);
      if (thick.has(o) && (o.name === 'rotor-engraving' || v.z < .14)) { const t = Math.min(1, Math.max(0, (Math.hypot(v.x, v.y) - 3.65) / .7)); v.z -= .14 * t * t * (3 - 2 * t); }
      const dz = bendZ(v.x, v.y), e = .01;
      const gx = (bendZ(v.x + e, v.y) - bendZ(v.x - e, v.y)) / (2 * e), gy = (bendZ(v.x, v.y + e) - bendZ(v.x, v.y - e)) / (2 * e);
      nv.fromBufferAttribute(nm, i).applyMatrix3(nRel);
      nv.x -= gx * nv.z; nv.y -= gy * nv.z; nv.normalize();
      v.z += dz; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z);
      nv.applyMatrix3(nInv).normalize(); nm.setXYZ(i, nv.x, nv.y, nv.z);
    }
    if (o.geometry.parameters) g.parameters = o.geometry.parameters;
    g.computeBoundingBox(); g.computeBoundingSphere(); o.geometry = g;
  }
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
  part("click-spring", "클릭 스프링 와이어", "automatic", new T.TorusGeometry(1.0, 0.04, 6, 40, PI * 0.8), mat.polish, B.x+Math.cos(clickAngle)*4.3, B.y+Math.sin(clickAngle)*4.3, clickPlane);
  part("barrel-arbor", "태엽통 축", "train", disk(0.5, 4), mat.polish, B.x, B.y, -1.1);
  // 축받이 보석: 브리지 쪽 네 개, 지판 쪽 네 개, 이스케이프 휠의 덮개 보석 두 개
  for(const [i,side,z,label] of [[0,-1,-2.9,'back'],[1,1,1.5,'front']]){
    replaceBearingPart(`seat-4-${label}`,outward(fixedJewelSettingGeometry(T,side<0),side),z,'이스케이프 축 고정 세팅');
    replaceBearingPart(`bearing-4-${label}`,outward(holeJewelGeometry(T,.24,.044),side),z,'이스케이프 축 홀 주얼');
    part('escape-cap-'+i,'막힌 이스케이프 덮개 보석',side>0?'plate':'bridges',outward(capJewelGeometry(T,.26),side),mat.ruby,ESC.x,ESC.y,z);
  }
  // Extend the existing staff through both actual bearing bores, retaining the
  // wheel and pinion contact planes and a .015 local endshake at each cap.
  const escapeStaff=parts.find(p=>p.id==='escape-arbor');
  const escapeSection=[[0,-2.885],[.036,-2.885],[.036,-2.72],[.055,-2.72],[.055,-2.30],
    [.08,-2.30],[.08,1.0],[.055,1.0],[.055,1.1],[.036,1.1],[.036,1.485],[0,1.485]];
  const escapeStaffGeometry=new T.LatheGeometry(escapeSection.map(([r,z])=>new T.Vector2(r,z)),48);
  escapeStaffGeometry.rotateX(PI/2);escapeStaff.node.geometry.dispose();escapeStaff.node.geometry=escapeStaffGeometry;escapeStaff.node.position.z=0;
  // 시간 맞춤 중간 바퀴 두 개(분 바퀴와 맞물려 늘 같이 돈다)와 요크 스프링
  // Below the stem axis: the former position put this post 0.6 mm from the barrel arbor.
  const IW = { x: 2.88 + 3.0 * Math.cos(PI / 3), y: -3.0 * Math.sin(PI / 3) },
    SW = { x: IW.x + 1.8 * Math.cos(PI / 18), y: IW.y + 1.8 * Math.sin(PI / 18) };
  {
    part("setting-wheel", "세팅 휠", "keyless", gearGeometry(0.96, 16, 0), mat.brass, SW.x, SW.y, 1.9);
    part("intermediate-setting-wheel", "중간 세팅 휠", "keyless", gearGeometry(0.84, 14, 0), mat.brass, IW.x, IW.y, 1.9);
    part("yoke-spring", "요크 스프링", "keyless", extrude(smoothShape([[8, -3.4], [11.6, -4.2], [11.7, -3.9], [8.1, -3.1]]), 0.12, 0.02), mat.polish, 0, 0, 1.45);
  }
  // 자동감기: 로터 베어링(바깥 고리와 구슬 일곱 개)
  ring("rotor-bearing", "로터 베어링 고리", "rotor", 1.75, 1.2, 0.3, mat.polish, 0, 0, -4.65);
  for (let i = 0; i < 7; i++) {
    const a = (i * TAU) / 7;
    part("bearing-ball-" + i, "베어링 구슬", "rotor", new T.SphereGeometry(0.2, 16, 12), mat.polish, Math.cos(a) * 1.0, Math.sin(a) * 1.0, -4.5);
  }
  // 다이얼 쪽: 시 바퀴를 눌러 주는 다이얼 와셔, 다이얼 발 두 개
  ring("dial-washer", "다이얼 와셔", "keyless", 1.1, 0.75, 0.05, mat.brass, 0, 0, 2.405);
  [
    [9.5, 6.5],
    [-9.5, -6.5],
  ].forEach(([x, y], i) => part("dial-foot-" + i, "다이얼 발", "dial", disk(0.3, 1.4), mat.brass, x, y, 2.2));
  // Store transforms only after reparenting has established the final assembly hierarchy.
  // Functional subassemblies: every mesh belongs to its supporting layer or moving parent.
  for (const g of TRAIN) {
    if(g.id!=='escape'){
      ring(`${g.id}-bridge-seat`, '브리지 보석 받침', 'bridges', .65, .35, .08, mat.polish, g.x, g.y, -2.45);
      jewel(`${g.id}-bridge-jewel`, 'bridges', g.x, g.y, -2.42, .34);
    }
    ring(`${g.id}-endshake-collar`, '축 끝 단차 칼라', 'train', .24, .16, .02, mat.polish, g.x, g.y, g.z+.28);
  }
  // Reversing wheels: metal outer gear with three pawls on its dial side, a
  // sawtooth ratchet fixed to the independent output pinion, and a thin red
  // retaining disc. Profile and pawl lead are reconstructions, not Rolex parts.
  const clutch=springDrive.clutch,ratchetTeeth=Math.round(TAU/(3*clutch.spacing));
  const RATCHET={teeth:ratchetTeeth,root:.68,tip:.80,lead:.012},PAWL={contact:RATCHET.root+.006,radius:1.05,lead:.25,clear:.006};
  const pawls=[];
  for (const id of ['reverser-a','reverser-b']) {
    const parent=parts.find(p=>p.id===id).node,output=parts.find(p=>p.id===id+'-output').node,k=id.slice(-1);
    const discShape=new T.Shape();discShape.absarc(0,0,2.2,0,TAU,false);bore(discShape,0,0,.45);
    const disc=part(`${id}-cage`,'리버서 붉은 고정 디스크','automatic',new T.ExtrudeGeometry(discShape,{depth:.025,bevelEnabled:false,curveSegments:96}),mat.red,0,0,-.035);
    parent.add(disc);
    const ratchet=part(`${id}-inner-ratchet`,'리버서 내부 톱니 래칫','automatic',sawtoothRatchetGeometry(T,{...RATCHET,bore:.16,height:.085}),mat.polish,0,0,parent.position.z+.195-output.position.z);
    ratchet.rotation.z=clutch.lock[k];output.add(ratchet);
    for(let i=0;i<3;i++) {
      // Pawls are staggered by one third of a tooth: lock spacing = clutch.spacing.
      const beta=i*TAU/3-i*clutch.spacing,tip={x:PAWL.contact*Math.cos(beta),y:PAWL.contact*Math.sin(beta)};
      const pivot={x:PAWL.radius*Math.cos(beta+PAWL.lead),y:PAWL.radius*Math.sin(beta+PAWL.lead)};
      const length=Math.hypot(tip.x-pivot.x,tip.y-pivot.y),rest=Math.atan2(tip.y-pivot.y,tip.x-pivot.x);
      const cy=Math.sin(-rest)*-pivot.x+Math.cos(-rest)*-pivot.y,side=-Math.sign(cy);
      // Front face runs radially outward and slightly forward, so it never
      // overhangs the radial locking face of the preceding tooth.
      const loc=(x,y)=>({x:Math.cos(-rest)*x-Math.sin(-rest)*y,y:Math.sin(-rest)*x+Math.cos(-rest)*y});
      const ur=loc(Math.cos(beta),Math.sin(beta)),ut=loc(-Math.sin(beta),Math.cos(beta));
      const sh=new T.Shape();sh.moveTo(length,0);sh.lineTo(length+.1*ur.x+.03*ut.x,.1*ur.y+.03*ut.y);sh.lineTo(.06,side*.12);
      sh.absarc(0,0,.12,side*PI/2,side*PI/2+side*PI,side<0);sh.lineTo(.3,0);sh.closePath();
      const pin=new T.Path();pin.absarc(0,0,.056,0,TAU,true);sh.holes.push(pin);
      const pawl=part(`${id}-pawl-${i}`,'리버서 멈춤쇠','automatic',new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false,curveSegments:16}),mat.polish,pivot.x,pivot.y,.195);
      pawl.rotation.z=rest;parent.add(pawl);
      const stud=new T.Mesh(disk(.05,.09),mat.polish);stud.name=`${id}-pawl-pivot-${i}`;stud.position.set(pivot.x,pivot.y,.235);parent.add(stud);
      pawls.push({node:pawl,k,pivot,length,rest});
    }
    ring(`${id}-lower-bearing`, '리버서 하부 보석', 'automatic', .48,.18,.18,mat.ruby,parent.position.x,parent.position.y,-2.62);
  }
  // Pawl angle that keeps its tip on the actual ratchet profile at this phase.
  function pawlAngle(p,phase){
    const f=psi=>{const x=p.pivot.x+p.length*Math.cos(psi),y=p.pivot.y+p.length*Math.sin(psi),r=Math.hypot(x,y);
      return r-ratchetProfileRadius(RATCHET,Math.atan2(y,x)+phase)-PAWL.clear;};
    // Sweep outward from inside the ratchet; the first clear angle is where the
    // spring-loaded pawl comes to rest on the tooth ramp.
    const out=Math.sign(f(p.rest+1e-4)-f(p.rest-1e-4))||1;let lo=p.rest-out*.35,hi=lo;
    for(let i=1;i<=240;i++){hi=p.rest+out*(-.35+1.25*i/240);if(f(hi)>=0)break;lo=hi;}
    for(let i=0;i<40;i++){const mid=(lo+hi)/2;if(f(mid)<0)lo=mid;else hi=mid;}
    return hi;
  }
  // Barrel end bearings and the slipping attachment at the outside of the spring.
  for(const [side,z] of [['upper',.62],['lower',-.52]]) {
    ring(`barrel-bushing-${side}`, '태엽통 축 부싱', 'train', .72,.53,.12,mat.polish,B.x,B.y,z);
  }
  part('mainspring-bridle','태엽 슬리핑 브라이들','train',flatBridleGeometry(T),mat.satin,B.x,B.y,.15);
  const hook=part('mainspring-hook','태엽 축 후크','train',new T.BoxGeometry(.38,.15,.2),mat.polish,B.x+.42,B.y,.16);
  // Stem seals and clutch support are coaxial with the crown, not floating washers.
  for(const [id,x,r] of [['stem-seal',18.4,.55],['tube-seal',19.75,.95],['crown-seal',20.05,1.45]]) {
    const seal=ring(id,'용두 방수 패킹','case',r,r*.72,.2,mat.gasket,x,0,0);
    seal.rotation.y=PI/2;
  }
  for(const [id,x,y] of [['setting-lever-pivot',9,3],['yoke-pivot',10,-3.2],['jumper-pivot',6,4.5]]) {
    part(id,'시간 맞춤 레버 축','keyless',disk(.22,1.3),mat.polish,x,y,1.6);
    ring(`${id}-collar`,'레버 축 받침','keyless',.45,.24,.08,mat.satin,x,y,2.02);
  }
  for(const [id,x,y] of [['minute',2.88,0],['intermediate',IW.x,IW.y],['setting',SW.x,SW.y]]) {
    const upper=id==='minute'?2.5:2.15,lower=.95;
    part(`${id}-setting-post`,'세팅 기어 지지축','keyless',disk(.15,upper-lower),mat.polish,x,y,(upper+lower)/2);
    ring(`${id}-setting-washer`,'세팅 기어 받침','keyless',.38,.16,.07,mat.satin,x,y,2.15);
  }
  // Retaining plate drawn as one flowing outline (no straight edges), same footprint as before.
  const settingCover=smoothShape([[-3.1,-1.4],[-2.5,-3.25],[0,-2.85],[2.6,-3.25],[3.1,-1.1],[2.9,1.8],[1.9,3.25],[-.5,2.9],[-2.7,3.2],[-3.1,1.1]]);
  const settingWindow=new T.Path();
  settingWindow.absellipse(0,0,1.8,2.4,0,TAU,true,0);
  settingCover.holes.push(settingWindow);
  for(const x of [-2.3,2.3]) bore(settingCover,x,0,.27);
  part('setting-retainer','시간 맞춤 기구 고정판','keyless',extrude(settingCover,.15,.04),mat.rhodium,8,.2,2.32);
  for(const x of [5.7,10.3]) screw(`setting-retainer-${x}`,'keyless',x,.2,2.52,.3);
  // Shock-bearing carrier, cap, retaining spring and adjustment screw.
  // The endstone seat is now the machined flange of each shock housing.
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
    ring(`bridge-screw-seat-${i}`,'브리지 나사 받침','bridges',.5,.32,.1,mat.screwHead,p.x,p.y,-2.52);
    part(p.id,'브리지 지지 기둥','bridges',disk(p.radius,p.zMax-p.zMin),mat.rhodium,p.x,p.y,(p.zMin+p.zMax)/2);
    screw(`support-screw-${i}`,'bridges',p.x,p.y,p.zMin+.4,.32);
  }
  // Existing auxiliary plates also use isolated material state.
  const plateIds=new Set(['setting-retainer']);
  for(const p of parts)if(plateIds.has(p.id)) {p.structural=true;const src=p.node.material;p.node.material=Object.assign(src.clone(),{userData:{...src.userData,source:src}});}
  let previousManualWind=0,previousSeconds=null,displayTime=Date.now();
  for (const p of parts) {
    p.home = p.node.position.clone();
    p.rotation = p.node.rotation.clone();
  }
  const categories = [...layers.values()];
  // 분해 간격(mm). 톱니가 있는 층(모션 웍스·지판·기어열·탈진기·브리지·자동감기)은 서로 바짝 붙여 한 덩어리로 보이게 한다
  // Exploded view: only the front assembly (crystal, bezel, dial, hands) and the caseback come
  // off, along the watch axis. The movement stays seated in the case with every wheel in place.
  const offsets = { case: 0, bracelet: 0, back: -4, crystal: 4, bezel: 4, hands: 4, dial: 4 };
  // The two covers then slide out to either side, clear of the case and the bracelet loop.
  const sideways = { back: 46, crystal: -46, bezel: -46, hands: -46, dial: -46 };
  for (const id of ['rotor','automatic','bridges','balance','train','plate','keyless']) offsets[id] = 0;
  const MOVEMENT_LAYERS = new Set(['plate','train','balance','keyless','bridges','automatic','rotor']);

  function pose(explode = 0) {
    explode = Math.max(0, Math.min(1, explode));
    for (const l of categories) {
      // Movement layers live inside movementRoot (z scaled), so divide to get world millimetres.
      const z = offsets[l.id] * explode / (MOVEMENT_LAYERS.has(l.id) ? movementDepth : 1);
      l.node.position.set((sideways[l.id] || 0) * explode, 0, z);
    }
    // Parts keep their home transforms; only whole layers move. Wheels meshing inside a layer stay meshed.
    for (const p of parts) p.node.position.copy(p.home);
    movementRoot.position.set(0, 0, movementOffset);
    inspect(explode > .04);
  }
  // Off: the exploded view is seen from the front, where the clasp half sits behind the movement.
  const FADE_CLASP_HALF = false;
  let inspected = null;
  function inspect(on) {
    if (inspected === !!on) return;
    inspected = !!on;
    for (const p of parts)
      if (p.structural) {
        // Plates stay solid metal like the real movement; the x-ray lens around the pointer
        // (setLens) cuts a see-through circle into them only while the view is exploded.
        if(p.outline) p.outline.visible=false;
      }
    // The half of the bracelet loop behind the case (clasp side) turns to glass in the exploded view,
    // so the movement seated in the case is seen from the back without the clasp in front of it.
    for (const p of parts) {
      if (!FADE_CLASP_HALF || p.category !== 'bracelet' || p.home.z > -8) continue;
      if (!p.faded) { p.faded = true; const own = m => { m = m.clone(); m.userData.bandFade = true; return m; };
        p.node.material = Array.isArray(p.node.material) ? p.node.material.map(own) : own(p.node.material); }
      for (const m of [].concat(p.node.material)) { m.transparent = !!on; m.opacity = on ? 0.035 : 1; m.depthWrite = !on; m.needsUpdate = true; }
      p.node.castShadow = !on;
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
    const drive=springDrive.angles(),a=drive['manual-crown-wheel'];
    rocker.rotation.z=springDrive.state.rockerAngle;
    const rc=rockerCentre(springDrive.state.rockerAngle),rw=node('winding-rocker-wheel');rw.position.x=rc.x;rw.position.y=rc.y;
    for(const p of pawls)p.node.rotation.z=pawlAngle(p,drive['reverser-'+p.k]-drive['reverser-'+p.k+'-output']-clutch.lock[p.k]);
    node('winding-pinion').rotation.z=PI-PI/12-a*36/12;
    node('sliding-pinion').rotation.z=PI-PI/12-a*36/12;
  }
  function wind(angle) {
    // The argument is the resulting arbor angle; the stem turns 1/STEM_RATIO as far.
    springDrive.windStem(Math.max(0,angle-previousManualWind)/STEM_RATIO);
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
    node('cannon-pinion').rotation.z=cannon;
    parts.find((p) => p.id === "minute-wheel").node.rotation.z = minute;
    parts.find((p) => p.id === "minute-pinion").node.rotation.z = minute;
    const inter = meshAngle(2.88, 0, 36, minute, IW.x, IW.y, 14);
    node("intermediate-setting-wheel").rotation.z = inter;
    node("setting-wheel").rotation.z = meshAngle(IW.x, IW.y, 14, inter, SW.x, SW.y, 16);
    parts.find((p) => p.id === "hour-wheel").node.rotation.z =
      TAU - PI / 40 + (PI - minute) / 4;
    node('hour-hand-tube').rotation.z=node('hour-wheel').rotation.z;
  }
  // sim 이 있으면 힘과 접촉으로 계산한 상태(watch-physics.mjs)를 그리고, 없으면 시간표(trainAngles)를 따른다
  function animate(seconds, sim) {
    const live = sim && typeof sim.angles === "function";
    const angles = live ? sim.angles() : trainAngles(seconds);
    for (const g of TRAIN) {
      parts.find((p) => p.id === g.id).node.rotation.z = g.id==="escape"?escapeWheelAngle(angles[g.id],escDir):angles[g.id];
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
    // The inner attachment follows the balance; the raised overcoil and stud
    // remain fixed. Update the existing mesh rather than scaling the anchor.
    updateOvercoilGeometry(T,hairspring.geometry,balancePivot.rotation.z);
    // Winding wheels stay still when the watch is at rest. Rotor movement is driven by user rotation.
  }
  let previousTilt = null;
  function tilt(x, y) {
    const a = Math.atan2(Math.sin(y), Math.sin(x) + 0.15);
    if (previousTilt !== null) {
      const delta=Math.atan2(Math.sin(a-previousTilt),Math.cos(a-previousTilt))*.45;
      springDrive.rotateRotor(delta);
      rotorPivot.rotation.z=rotorRestAngle+springDrive.state.rotor;
    }
    previousTilt=a;syncWinding();
  }
  setTime(new Date());
  wind(0);
  pose();
  // Parts that sit on another part's face (inlays, jewels in their sinks, screws on their seats,
  // shock caps, crossing balance arms) win the depth test instead of flickering with it.
  const ON_TOP=/^(hour-lume|minute-lume|hand-cap|balance-arm-1|shock-setting-\d|shock-cap-\d|paraflex-\d|bearing-\d-(front|back)|escape-cap-\d|bridge-screw-\d|.*-bearing|.*-bridge-jewel|index-inlay-\d+|index-lume-\d+|link-head-.*|clasp-blade)$/;
  // Called by the page after it has tuned the shared materials, so the clones inherit that tuning.
  // Milled mainplate: stepped levels with a pocket around every part that passes through them.
  {
    root.updateMatrixWorld(true);
    const toLocal = new T.Matrix4().copy(movementRoot.matrixWorld).invert(), m = new T.Matrix4(), v = new T.Vector3();
    const plateNode = mainplateMesh, skip = new Set(), SWEPT = new Set(['train', 'balance', 'automatic', 'rotor']);
    plateNode.traverse(o => skip.add(o));
    const triangles = [];
    for (const p of parts) {
      if (!MOVEMENT_LAYERS.has(p.category)) continue;
      p.node.traverse(o => {
        if (!o.isMesh || skip.has(o) || o.name === 'machined-edge') return;
        m.multiplyMatrices(toLocal, o.matrixWorld);
        const pos = o.geometry.attributes.position, index = o.geometry.index;
        if (SWEPT.has(p.category) || /wheel|pinion|ratchet/.test(p.id)) {
          // Rotating parts sweep a full disc about their own axis: pocket the whole swept disc,
          // not just the spokes at rest, so nothing is milled inside a turning wheel.
          const c = new T.Vector3(0, 0, 0).applyMatrix4(m);
          let rad = 0, zmin = Infinity, zmax = -Infinity;
          for (let q = 0; q < pos.count; q++) {
            v.fromBufferAttribute(pos, q).applyMatrix4(m);
            rad = Math.max(rad, Math.hypot(v.x - c.x, v.y - c.y));
            zmin = Math.min(zmin, v.z); zmax = Math.max(zmax, v.z);
          }
          for (let q = 0; q < 24; q++) {
            const a0 = q / 24 * Math.PI * 2, a1 = (q + 1) / 24 * Math.PI * 2, r = rad / Math.cos(Math.PI / 24);
            triangles.push(new Float32Array([c.x, c.y, zmin, c.x + r * Math.cos(a0), c.y + r * Math.sin(a0), zmax, c.x + r * Math.cos(a1), c.y + r * Math.sin(a1), zmin]));
          }
          return;
        }
        const count = index ? index.count : pos.count;
        for (let t = 0; t < count; t += 3) {
          const tri = new Float32Array(9);
          for (let c = 0; c < 3; c++) {
            v.fromBufferAttribute(pos, index ? index.getX(t + c) : t + c).applyMatrix4(m);
            tri[3 * c] = v.x; tri[3 * c + 1] = v.y; tri[3 * c + 2] = v.z;
          }
          triangles.push(tri);
        }
      });
    }
    const levels = milledLevels({ radius: 13.45, slabs: [{ top: .76, bottom: .1 }, { top: .1, bottom: -.9 }, { top: -.9, bottom: -1.68 }, { top: -1.68, bottom: -1.9, recess: [6.5, 10.2] }, { top: -1.9, bottom: -2.22, minRadius: 10.6 }], triangles });
    for (const level of levels)
      for (const { outer, holes } of nestLoops(level.loops)) {
        const sh = new T.Shape(outer.map(([x, y]) => new T.Vector2(x, y)));
        for (const h of holes) sh.holes.push(new T.Path(h.map(([x, y]) => new T.Vector2(x, y))));
        // 45-degree chamfer on every step and pocket edge, kept inside the milled outline
        // (negative offset), polished like the anglage on a real plate; flat faces stay frosted.
        const c = Math.min(.17, (level.top - level.bottom) * .3);
        const g = new T.ExtrudeGeometry(sh, { depth: level.top - level.bottom - .006 - 2 * c, bevelEnabled: true, bevelThickness: c, bevelSize: c, bevelOffset: -c, bevelSegments: 1, curveSegments: 4 });
        const mesh = new T.Mesh(g, [plateNode.material, mat.polish]);
        mesh.name = 'milled-level';
        mesh.position.z = level.bottom + .003 + c - plateNode.position.z;
        plateNode.add(mesh);
      }
  }
  const liftOnTop = () => { for (const p of parts) {
    if (!ON_TOP.test(p.id) || !p.node.isMesh || p.lifted) continue;
    p.lifted = true;
    const lift = m => { m = m.clone(); m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; return m; };
    p.node.material = Array.isArray(p.node.material) ? p.node.material.map(lift) : lift(p.node.material);
  } };
  // Fixed draw order for the see-through plates so overlapping plates do not swap while rotating.
  parts.filter(p => p.structural).forEach((p, i) => (p.node.renderOrder = 1 + i));
  // X-ray lens: one shared uniform (x, y, radius in drawing-buffer pixels; radius 0 = off).
  const lens = { value: new T.Vector3(0, 0, 0) };
  const xrayMaterial = m => {
    if (m.userData.xray) return;
    m.userData.xray = true;
    m.onBeforeCompile = sh => {
      sh.uniforms.uLens = lens;
      sh.fragmentShader = sh.fragmentShader
        .replace('void main() {', 'uniform vec3 uLens;\nvoid main() {')
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n\tif (uLens.z > 0.0 && distance(gl_FragCoord.xy, uLens.xy) < uLens.z) discard;');
    };
    m.customProgramCacheKey = () => 'xray';
    m.needsUpdate = true;
  };
  for (const p of parts) if (p.structural) [].concat(p.node.material).forEach(xrayMaterial);
  const setLens = (x, y, r) => lens.value.set(x, y, inspected ? r : 0);
  return {
    setLens,
    xray: () => !!inspected,
    liftOnTop,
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
