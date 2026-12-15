import { buildCase } from './watch-case.mjs?v=8';
import { buildBracelet } from './watch-bracelet.mjs?v=7';
import {overcoilGeometry,updateOvercoilGeometry,steppedStaffGeometry,trainStaffGeometry,flatBridleGeometry,sawtoothRatchetGeometry,ratchetProfileRadius,faceClutchGeometry,fixMirroredWinding} from './watch-detail-geometry.mjs?v=9';
import { milledLevels, nestLoops } from './watch-milled-plate.mjs';
import { engravePlate } from './watch-cut-marks.mjs?v=3';
import { arcTextGeometry } from './watch-engraving.mjs?v=2';
import { rotorCapGeometry, screwHeadGeometry, jewelMount, finishRadial, countersink, balanceRetainer } from './watch-movement-details.mjs?v=7';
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
    screwHead: metal(0xe8ebee, 0.225),
    chaton: metal(0xd8c392,.105),
    satin: metal(0xd5d8db, 0.29, brushMap),
    whiteGold: metal(0xe9e6de, 0.18),
    rhodium: metal(0xc4c8cd, 0.32, brushMap),
    brass: metal(0xcdb16f, 0.3),
    windingGold: metal(0xd2a85b,.29),
    // Gilded balance (rim, arms, adjusting nuts) as on the reference calibre.
    balanceGold: metal(0xdcb860, 0.2),
    // Gold-filled engraving on the rotor band.
    engraveGold: metal(0xd4a24b, 0.315),
    dark: metal(0x21252a, 0.45),
    steelWheel: metal(0xcfd3d8, 0.36, brushMap),
    blue: metal(0x224aac, 0.28),
    rotorSteel: metal(0xaeb4ba,0.38,rotorMap||brushMap),
    // Heavy rim reads darker than the bright inner ring on the reference rotor.
    rotorRim: metal(0x90969e, 0.34),
    rotorPocket: metal(0xa3a8af, 0.55),
    rotorRace: metal(0x53575d, 0.25),
    rotorBall: metal(0xb7bbc1, 0.09),
    rotorCage: metal(0xc9a24e, 0.32),
    ruby: new T.MeshPhysicalMaterial({
      color: 0xbc174c,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 1,
    }),
    rose: metal(0xdab093, .26),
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
  function screw(id, c, x, y, z, r = 0.42, reach = .725) {
    // A real slot, with a recessed floor and vertical walls, in a turned head.
    const rotorCap = id==='rotor-screw';
    const dome = rotorCap ? rotorCapGeometry(T,r) : screwHeadGeometry(T,r);
    const head = part(
      id,
      rotorCap ? "로터 중심 고정 캡" : "홈붙이 고정 나사",
      c,
      dome,
      [mat.screwHead,rotorCap?mat.dark:mat.rotorRace],
      x,
      y,
      z,
    );
    if(/^(?:ring-screw|automatic-cover-screw|bridge-screw|rotor-screw)/.test(id)){
      const seat=new T.Mesh(countersink(T,r,id.startsWith('automatic-cover')?.081:.026),
        [mat.rotorRace,mat.polish]);
      seat.name='turned-countersink';head.add(seat);
    }
    const stem = new T.Mesh(disk(r * 0.48, reach), mat.polish);
    stem.position.z = -reach/2;
    head.add(stem);
    const pts = [];
    for (let i = 0; i < 90; i++) {
      const a = (i / 89) * TAU * Math.max(2, Math.round(reach/.145));
      pts.push(
        new T.Vector3(
          Math.cos(a) * r * 0.49,
          Math.sin(a) * r * 0.49,
          -reach + .025 + (i / 89) * (reach-.1),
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
        // Narrow tangent arms, with radiused shoulders at the boss and rim.
        const a = i * TAU / spokes + .095, b = (i+1) * TAU / spokes - .095;
        const inner=Math.max(r*.235,boreRadius+.065), outer=r*.78;
        const at=(rho,t)=>[rho*Math.cos(t),rho*Math.sin(t)];
        const h=new T.Path();
        h.absarc(0,0,outer,a+.055,b-.055,false);
        h.quadraticCurveTo(...at(outer,b),...at(outer-.055*r,b));
        h.lineTo(...at(inner+.07*r,b-.115));
        h.quadraticCurveTo(...at(inner,b-.16),...at(inner,b-.28));
        h.absarc(0,0,inner,b-.28,a+.28,true);
        h.quadraticCurveTo(...at(inner,a+.16),...at(inner+.07*r,a+.115));
        h.lineTo(...at(outer-.055*r,a));
        h.quadraticCurveTo(...at(outer,a),...at(outer,a+.055));
        h.closePath();
        s.holes.push(h);
      }
    }
    if(boreRadius) bore(s,0,0,boreRadius);
    const edge=Math.min(.006,mod*.025);
    return new T.ExtrudeGeometry(s,{depth:height,steps:1,bevelEnabled:true,
      bevelThickness:edge,bevelSize:edge,bevelSegments:2,curveSegments:14});
  }
  function bevelGear(r,n,baseDistance,height=.18,boreRadius=.17){
    const geometry=gearGeometry(r,n,0,height,boreRadius,.075),p=geometry.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),scale=(baseDistance+z)/(baseDistance+height/2);const rho=Math.hypot(x,y);if(rho>boreRadius+.02){const normalFactor=Math.hypot(1,r/(baseDistance+height/2)),rr=r+(rho-r)*normalFactor;p.setXYZ(i,x*scale*rr/rho,y*scale*rr/rho,z);}}
    geometry.computeVertexNormals();return geometry;
  }
  const caseReflection=buildCase({T,part,mat,extrude,rounded,emblemHeight,subdivide});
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
  buildBracelet({T,part,mat,disk,fixMirroredWinding,caseReflection});
  // Black lacquer on a pierced dial blank. The applied indices sit on the
  // lacquer, with a rectangular pocket and a separate luminous insert.
  const dm = new T.MeshPhysicalMaterial({
    color:dialMap ? 0xffffff : 0x141517, metalness:0, roughness:.32,
    specularIntensity:.12, clearcoat:.14, clearcoatRoughness:.12,
    envMapIntensity:.32, map:dialMap,
  });
  const blank=annulus(15.69,.65,.35);
  const dial=part('dial','블랙 래커 다이얼','dial',blank,dm,0,0,2.9);
  // Only the display face receives the minute printing. Back and bore are
  // exposed nickel-plated brass when the dial is removed.
  const caps=blank.groups[0].count,wall=blank.groups[1].count;
  blank.clearGroups();blank.addGroup(0,caps/2,1);blank.addGroup(caps/2,caps/2,0);blank.addGroup(caps,wall,1);
  const underside=mat.satin.clone();
  underside.color.set(0xbab6ac);underside.roughness=.54;underside.anisotropy=.5;
  dial.material=[dm,underside];
  const markerCache=new Map();
  for(let i=1;i<12;i++){
    const a=i*TAU/12, pair=i%3===0;
    const w=pair?1.063:1.12, len=pair?4.18:3.99;
    if(!markerCache.has(len)){
      const rim=rounded(w,len,.055);
      rim.holes.push(rounded(w-.213,len-.25,.035));
      const geometry=(shape,depth,bevel)=>new T.ExtrudeGeometry(shape,{
        depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:5
      });
      // Faceted sides of the bars catch the light beside the recessed lume.
      const frame=geometry(rim,.245,.043);
      const {position:pt,normal:normal}=frame.attributes;
      for(let j=0;j<pt.count;j++){
        if(normal.getZ(j)<.98)continue;
        const dx=w/2-Math.abs(pt.getX(j)),dy=len/2-Math.abs(pt.getY(j));
        const edge=new T.Vector3(dx<dy?.24*Math.sign(pt.getX(j)):0,
          dx>=dy?.24*Math.sign(pt.getY(j)):0,1).normalize();
        normal.setXYZ(j,edge.x,edge.y,edge.z);
      }
      markerCache.set(len,[frame,geometry(rounded(w-.32,len-.354,.02),.194,.006)]);
    }
    const [frame,insert]=markerCache.get(len);
    for(const side of pair?[-1,1]:[0]){
      const id=i+(side===1?'-b':''), r=13.82-len/2;
      const x=Math.sin(a)*r+Math.cos(a)*side*.606, y=Math.cos(a)*r-Math.sin(a)*side*.606;
      const m=part('index-'+id,(i||12)+'시 경면 바 인덱스','dial',frame,mat.whiteGold,x,y,3.32);
      const f=part('index-inlay-'+id,(i||12)+'시 야광 인레이','dial',insert,mat.lume,x,y,3.332);
      m.rotation.z=f.rotation.z=-a;
    }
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
  // A profile in the local hand plane (radius, height). The small running
  // clearances keep the stepped bores of these nested parts visibly separate.
  function turnedHandPart(pivot, id, name, profile, material = mat.whiteGold) {
    const geometry = new T.LatheGeometry(profile.map(([r,h]) => new T.Vector2(r,h)), 80);
    geometry.rotateX(PI/2);
    pivot.add(part(id, name, 'hands', geometry, material));
  }
  for (const [id, len, width, z, boss, hole, lift, depth] of [
    ['hour',   9.12, 1.06, 3.65, .755, .713,    0, .1],
    ['minute',14.04,  .78, 3.95, .555, .477, .046, .082],
    ['second',14.88,  .16, 4.20, .440, .195,    0, .055],
  ]) {
    const pivot = hands[id] = new T.Group();
    pivot.position.z = z;
    layers.get('hands').node.add(pivot);
    // The blade and its shorter counterweight meet at a drilled eye.
    // The front tip still extends to the original minute track.
    const fine = id === 'second';
    const tail = fine ? .105 : width*.435, blade = fine ? .085 : width/2;
    const a = Math.acos(tail/boss), b = Math.acos(blade/boss);
    const rear = fine ? -4.61 : -2.58, tip = fine ? .044 : blade;
    const s = new T.Shape();
    s.moveTo(-tail,rear);
    s.lineTo(tail,rear);
    s.absarc(0,0,boss,-a,b,false);
    if (fine) s.lineTo(blade,1.1);
    s.lineTo(tip,len);
    s.lineTo(-tip,len);
    if (fine) s.lineTo(-blade,1.1);
    s.absarc(0,0,boss,PI-b,PI+a,false);
    s.closePath();
    const eye = new T.Path();
    eye.absarc(0,0,hole,0,TAU,true);
    s.holes.push(eye);
    if (!fine) {
      const w = width-.226, h = len-2.15, y = len/2+.77;
      const window = rounded(w+.075,h+.075,.0625).getPoints(5);
      for (const p of window) p.y += y;
      s.holes.push(new T.Path(window));
      const insert = new T.ExtrudeGeometry(rounded(w,h,.025), {
        depth, bevelThickness:.005, bevelSize:.005, bevelSegments:2, curveSegments:5,
      });
      pivot.add(part(id+'-lume','바늘 야광 인레이','hands',insert,mat.lume,0,y,lift+.006));
    }
    const g = new T.ExtrudeGeometry(s, {
      depth, bevelThickness:.025, bevelSize:.025, bevelSegments:3, curveSegments:32,
    });
    // Break the light along both edges of the upper rails without
    // moving the seating plane or altering the profile of the luminous fill.
    if(!fine) {
      const pos=g.attributes.position,norm=g.attributes.normal;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i);
        if(norm.getZ(i)>.98 && Math.abs(y)>.78){
          const n=new T.Vector3(.23*Math.sign(x),0,1).normalize();
          norm.setXYZ(i,n.x,n.y,n.z);
        }
      }
    }
    pivot.add(part(id+'-hand',{hour:'시침',minute:'분침',second:'초침'}[id],
      'hands',g,mat.whiteGold,0,0,lift));
  }
  // The hour collar shoulders against the end of the hour tube and narrows
  // above it to let the faster cannon pinion turn all the way through.
  turnedHandPart(hands.hour,'hour-hub','시침 단차 칼라',[
    [.624,-.116],[.667,-.116],[.681,-.102],[.681,.129],
    [.746,.129],[.746,.137],[.725,.157],[.691,.165],[.587,.165],
    [.558,.148],[.558,.004],[.624,.004],[.624,-.116],
  ]);
  // The minute pipe slips over the pinion. Its narrower upper end nests
  // inside the minute collar, leaving the central seconds staff free.
  turnedHandPart(hands.minute,'minute-hand-pipe','분침 파이프',[
    [.554,-.113],[.592,-.113],[.61,-.097],[.61,.009],[.598,.018],
    [.15,.018],[.15,.156],[.106,.156],[.106,.004],[.554,.004],[.554,-.113],
  ]);
  turnedHandPart(hands.minute,'minute-hub','분침 단차 칼라',[
    [.155,.021],[.445,.021],[.445,.157],[.542,.157],[.542,.162],
    [.517,.18],[.278,.18],[.236,.17],[.155,.17],[.155,.021],
  ]);
  turnedHandPart(hands.second,'second-hand-pipe','초침 파이프',[
    [.099,-.052],[.277,-.052],[.295,-.04],[.295,-.029],
    [.164,-.029],[.164,.079],[.099,.079],[.099,-.052],
  ]);
  turnedHandPart(hands.second,'hand-cap','바늘 중심 캡',[
    [.099,.084],[.529,.084],[.564,.097],[.57,.116],[.555,.134],
    [.511,.153],[.456,.16],[.284,.16],[.248,.144],[.248,.107],
    [.099,.107],[.099,.084],
  ],mat.polish);
  turnedHandPart(hands.second,'hand-pivot','초침 축 끝',[
    [0,.111],[.238,.111],[.238,.169],[.211,.193],[.155,.207],[0,.215],
  ]);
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
  // The perimeter has shallow scallops and a lowered shoulder next to
  // the balance. Trace their projected angles in the rotor-off view.
  // Preserve the bore and the open sector carrying the winding stem.
  const stations=[[22.5,5.2,.34],[45,2.55,.29],[76,21,.26],[195,6,.355],[315,3.6,.213]];
  for(let i=0;i<=480;i++){
    const a=.085+(TAU-.17)*i/480;
    let radius=15;
    for(const [at,width,drop] of stations){
      const t=Math.min(1,Math.abs(a*180/PI-at)/width);
      radius-=drop*(.5+.5*Math.cos(PI*t));
    }
    if(i===0)retainer.moveTo(radius*Math.cos(a),radius*Math.sin(a));
    else retainer.lineTo(radius*Math.cos(a),radius*Math.sin(a));
  }
  retainer.lineTo(14.3*Math.cos(.085),-14.3*Math.sin(.085));
  retainer.absarc(0,0,14.3,-.085,.085,true);retainer.closePath();
  const ringBlank=extrude(retainer,.55,.025);
  const ringUV=ringBlank.attributes.uv;
  for(let i=0;i<ringUV.count;i++)ringUV.setXY(i,ringUV.getX(i)*.95,ringUV.getY(i)*.95);
  part('movement-ring','용두 축 통로가 있는 고정 링','plate',ringBlank,mat.rhodium,0,0,.1,true);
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
    const n = part("microstella-" + i, "조정 너트", "balance", gearGeometry(0.2, 8, 0,.205,.072), mat.balanceGold, Math.cos(a) * 3.30, Math.sin(a) * 3.30, 0.16);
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
    ring('balance-height-collar-'+(i?4.3:-4.3),'밸런스 브리지 높이 조절 칼라','bridges',.78,.38,.052,mat.satin,fx,fy,-2.787);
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
  // Photographic contours govern the footprints. Machine the through-bores
  // after locating the shafts, so a traced shadow never replaces a bearing.
  // A broad, nearly flat 45-degree facet catches the studio strips at a
  // different angle from the brushed planar faces. Cut the extra width into
  // the plate instead of expanding its envelope into adjacent steel.
  const bridgeCut=(sh,depth,axial,width,offset)=>new T.ExtrudeGeometry(sh,{
    depth,steps:1,bevelEnabled:true,bevelThickness:axial,bevelSize:width,
    bevelOffset:offset,bevelSegments:1,curveSegments:36
  });
  const bridgePolish=mat.polish.clone();
  Object.assign(bridgePolish,{vertexColors:true,roughness:.066,envMapIntensity:1.83,polygonOffset:true,
    polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  bridgePolish.color.set(0xe2dfe0);
  // Smooth the highlight along circular cutter paths without rounding
  // the intersection of the bevel and either of the two flat lands.
  const polishArc=edge=>{
    const {position:p,normal:n}=edge.attributes,seen=new Map();
    for(const i of new Set(edge.index.array)){
      const key=[p.getX(i),p.getY(i),p.getZ(i)].join(',');
      if(!seen.has(key))seen.set(key,[]);
      seen.get(key).push([i,new T.Vector3().fromBufferAttribute(n,i)]);
    }
    // The vertical inner walls see much less of the sky than the bright
    // cut at the top. Preserve the centre and clearance of each bore.
    const sky=new T.BufferAttribute(new Float32Array(3*p.count),3);
    for(const group of seen.values())for(const [i,v] of group){
      const avg=new T.Vector3();
      for(const [,other] of group)if(v.dot(other)>.923)avg.add(other);
      avg.normalize();n.setXYZ(i,avg.x,avg.y,avg.z);
      const exposure=.275+.725*T.MathUtils.smoothstep(Math.abs(avg.z),.035,.47);
      sky.setXYZ(i,exposure,exposure,exposure);
    }
    edge.setAttribute('color',sky);
  };
  const bridgePart=(...args)=>{
    const node=part(...args);
    const facet=node.getObjectByName('machined-edge');
    if(facet){facet.material=bridgePolish;polishArc(facet.geometry);}
    return node;
  };
  const reductionAxis=WINDING.find(g=>g.id==='reduction-wheel');
  const transferAxis=WINDING.find(g=>g.id==='automatic-intermediate');
  // Outer intersection of a radial cutter path with a circular wheel pocket.
  const wheelCut=(a,g,r)=>{
    const along=g.x*Math.cos(a)+g.y*Math.sin(a);
    const cross=g.x*Math.sin(a)-g.y*Math.cos(a);
    return along+Math.sqrt(Math.max(0,r*r-cross*cross));
  };
  const windingArc=TRACED.ringPieces['outer-bridge-a'].map(([x,y])=>{
    const a=Math.atan2(y,x),r=Math.hypot(x,y);
    if(r>13.45){
      // A rounded clearance in the outside rail, not another screw head.
      const t=Math.abs(a*180/PI-159.5)/4.1;
      const rim=r-(t<1?.42*(1-t**4)**2:0);
      return [x*rim/r,y*rim/r];
    }
    // Scalloped winding pocket. A narrow tongue follows the space between
    // the two gold wheels, with radial clearance for the reduction wheel.
    const angle=a*180/PI;
    const arch=(at,width)=>Math.exp(-(((angle-at)/width)**2));
    const tangent=(u,v)=>.5*(u+v+Math.hypot(u-v,.34));
    const land=9.28+1.13*arch(33,12)+.99*arch(138,20)+.78*arch(118,5);
    const transferCut=wheelCut(a,transferAxis,transferAxis.radius+.244);
    const radial=tangent(tangent(land,transferCut),wheelCut(a,reductionAxis,3.30));
    return [x*radial/r,y*radial/r];
  });
  // The train and winding sectors share a continuous turned face. Keep the
  // two serviceable parts and their engravings, but dress the mating ends
  // square rather than cutting a second bevel and step across the track.
  const joint=165*PI/180,cs=Math.cos(joint),sn=Math.sin(joint);
  const dressJoint=(geo,side)=>{
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),d=cs*y-sn*x;
      if(Math.abs(d)>.119||x>0)continue;
      const r=cs*x+sn*y;
      // Leave the two blank ends distinct at machining precision.
      p.setXY(i,cs*r-sn*side*.00008,sn*r+cs*side*.00008);
    }
    geo.computeVertexNormals();
  };
  for(const id of ['barrel-bridge','train-bridge','outer-bridge-a','outer-bridge-b','outer-bridge-c']){
    const winding=id==='outer-bridge-a',high=winding||id==='train-bridge';
    const loop=(winding?windingArc:TRACED.ringPieces[id]).map(([x,y])=>{
      const delta=Math.atan2(y,x)-joint,radius=Math.hypot(x,y);
      if(!high||Math.abs(delta)>.008){
        // Continue the inside curve under the first train screw without a
        // re-entrant corner at the joint between the blanks.
        if(id!=='train-bridge'||radius>12||delta>.11||delta<=0)return [x,y];
        const t=delta/.11,scale=(9.47-.52*t)/radius;
        return [x*scale,y*scale];
      }
      const r=radius>12?13.9:9.47;
      return [r*cs,r*sn];
    });
    const sh=new T.Shape(loop.map(([x,y])=>new T.Vector2(x,y)));
    const underWinding=id==='barrel-bridge';
    if(underWinding) {
      bore(sh,crownAxis.x,crownAxis.y,.46);
      bore(sh,ROCKER.pivot.x,ROCKER.pivot.y,.255);
    }
    if(winding)bore(sh,-12.0,4.48,.35);
    for(const p of SUPPORTS)bore(sh,p.x,p.y,.565);
    // The crown and rocker wheels run over this lower terrace. The other
    // bridges can retain the taller ledge below the oscillator bridge.
    const z=underWinding?-2.31:high?-3.27:-2.67;
    const blank=bridgeCut(sh,.10,high?.045:.028,.133,-.105);
    if(high)dressJoint(blank,winding?-1:1);
    const plate=bridgePart(id,id==='barrel-bridge'?'배럴 브리지':id==='train-bridge'?'기어열 브리지':'바깥 브리지 조각',
      'bridges',blank,mat.rhodium,0,0,z,true);
    if(winding){
      // A blind recess below the scalloped rim, with its drilled shoulder
      // and solid floor retained below the polished edge of the plate.
      const cut=[[0,.038],[.24,.038],[.322,0],[.322,.1],[0,.1]];
      const bottom=new T.LatheGeometry(cut.map(([r,h])=>new T.Vector2(r,h)),72);
      bottom.rotateX(PI/2);
      const pocket=new T.Mesh(bottom,mat.rotorRace);
      pocket.name='bridge-pocket-floor';
      pocket.position.set(-12,4.48,0);
      plate.add(pocket);
    }
  }
  {
    const x=balanceCenter.x,y=balanceCenter.y;
    // The photo's outer feet follow the case radius. Construct each arc
    // directly: projecting overhanging points onto a circle folds the outline
    // over itself, which can fill the open space above the blue overcoil.
    const sh=new T.Shape(),p=(u,v)=>[x+u,y+v];
    const blend=(a,b,c,d,e,f)=>sh.bezierCurveTo(...p(a,b),...p(c,d),...p(e,f));
    sh.moveTo(...p(-8.86,.26));
    blend(-8.61,.97,-7.23,1.51,-6.15,1.79);
    blend(-5.67,1.91,-5.22,1.78,-4.92,1.37);
    blend(-4.28,1.105,-2.24,.996,-1.65,.961);
    blend(-1.06,.77,-.96,1.51,0,1.51);
    blend(.94,1.51,1.07,.95,1.63,.83);
    blend(2.46,1.02,4.04,1.154,4.85,1.37);
    blend(5.74,1.91,7.37,1.68,8.72,1.22);
    blend(9.37,.99,9.82,.83,9.62,.34);
    blend(9.11,-.71,7.17,-2.05,5.58,-2.49);
    blend(5.22,-2.59,5.12,-2.39,5.08,-2.12);
    blend(4.92,-1.16,3.01,-.973,1.59,-.928);
    blend(.98,-.89,.95,-1.51,0,-1.51);
    blend(-.93,-1.51,-1.04,-.91,-1.61,-.82);
    blend(-2.8,-.969,-4.66,-1.27,-4.91,-2.13);
    blend(-4.98,-2.43,-5.14,-2.64,-5.54,-2.51);
    blend(-6.83,-2.10,-8.39,-1.09,-8.86,-.33);
    blend(-8.98,-.14,-8.93,.08,-8.86,.26);
    sh.closePath();
    bore(sh,x,y,1.197);
    bore(sh,...TRACED.regulator[0].slice(0,2),.35);
    for(const [fx,fy] of balanceFeet)bore(sh,fx,fy,.392);
    // Both feet rest on the adjustable collars, clear of the milled plates.
    const transverse=bridgeCut(sh,.17,.06,.157,-.122);
    const {position:bp,uv:bu}=transverse.attributes;
    for(let i=0;i<bp.count;i++)bu.setXY(i,(bp.getX(i)+10)/20,(bp.getY(i)-y+4)/8);
    bridgePart('balance-bridge','밸런스 브리지','bridges',transverse,mat.satin,0,0,-3.045,true);
    const palletBridge=smoothShape([alongU(forkCenter,.75,-.6),alongU(forkCenter,-.75,-.6),
      alongU(forkCenter,-.75,2.4),alongU(forkCenter,.75,2.4)]);
    bore(palletBridge,forkCenter.x,forkCenter.y,.4);
    bore(palletBridge,...alongU(forkCenter,0,1.9),.245);
    part('pallet-bridge','앵커 브리지','bridges',extrude(palletBridge,.24,.025),mat.rhodium,0,0,-2.68,true);
  }
  // The four supports pass through two different terrace heights.
  // Derive the seat from the actual bevel, keeping the driver slot open.
  const supportDepth=SUPPORTS.map(({x,y})=>{
    const plate=y>0?'outer-bridge-a':x>0?'barrel-bridge':'train-bridge';
    const mesh=parts.find(p=>p.id===plate).node;
    mesh.geometry.computeBoundingBox();
    return mesh.position.z+mesh.geometry.boundingBox.min.z+.018;
  });
  [
    ...SUPPORTS.map(p=>[p.x,p.y]),
    ...balanceFeet,
    alongU(forkCenter, 0, 1.9),
  ].forEach(([x, y], i) => screw("bridge-screw-" + i, "bridges", x, y,
    i<SUPPORTS.length?supportDepth[i]:i<SUPPORTS.length+2?-3.11:-2.7,i<SUPPORTS.length?.49:.45));
  // Several bright spots in the trace are the same screws as the two
  // adjustable feet and support posts. No second screw through the crown gear.
  {
    // Height adjuster on the bridge foot. The balance remains free-sprung.
    const [x,y]=TRACED.regulator[0];
    const dial=screw('balance-bridge-adjuster','bridges',x,y,-3.109,.415,.22);
    dial.rotation.z=1.1;
    dial.material=[mat.balanceGold,mat.dark];
    const adjusterSeat=new T.Mesh(countersink(T,.415,-.002),[mat.rotorRace,mat.polish]);
    adjusterSeat.name='adjuster-counterbore';
    dial.add(adjusterSeat);
    for(let i=0;i<7;i++){
      const a=PI*(1.15+i*.105);
      const graduation=new T.Mesh(disk(i===3?.09:.069,.027),mat.engraveGold);
      graduation.position.set(.735*Math.cos(a),.735*Math.sin(a),-.011).applyQuaternion(dial.quaternion.clone().invert());
      graduation.name='height-graduation';
      dial.add(graduation);
    }
  }
  TRACED.ringScrews.forEach(([x,y,r],i)=>{
    // Two points on the winding pocket were highlights on the steel lip.
    if(i===13||i===14||i===15)return;
    // Place this screw above the joint instead of bridging both plates.
    if(i===6){x=-8.287;y=-6.132;}
    if(Math.hypot(x-crownAxis.x,y-crownAxis.y)<2.32 ||
       balanceFeet.some(([fx,fy])=>Math.hypot(x-fx,y-fy)<1.2) ||
       SUPPORTS.some(p=>Math.hypot(x-p.x,y-p.y)<1.48))return;
    const low=x>8&&y<6.5;
    const angle=(Math.atan2(y,x)+TAU)%TAU;
    const high=angle>PI*32/180&&angle<PI*222/180;
    screw('ring-screw-'+i,'bridges',x,y,low?-2.32:high?-3.29:-2.68,Math.max(.3,Math.min(.6,r/1.44)),.43);
  });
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
    const housing=part('shock-setting-'+i,'충격흡수 하우징','bridges',outward(shockHousingGeometry(T),side),mat.balanceGold,balanceCenter.x,balanceCenter.y,z);
    if(side<0){
      const surround=new T.Mesh(outward(countersink(T,.878,-.077),side),[mat.dark,mat.polish]);
      surround.name='shock-bearing-surround';housing.add(surround);
    }
    part('shock-cap-'+i,'막힌 밸런스 덮개 보석','bridges',outward(capJewelGeometry(T),side),mat.ruby,balanceCenter.x,balanceCenter.y,z);
    part('paraflex-'+i,'충격흡수 스프링','bridges',outward(balanceRetainer(T),side),mat.brass,balanceCenter.x,balanceCenter.y,z+side*.067);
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
  // Four upper jewel seats centred on the actual driving pivots. The
  // reduction pivot stays one step lower, visible through a counterbore.
  const mounts=new Map([
    ['rotor-intermediate-wheel',{r:.30,z:-4.58}],
    ['reverser-a',{r:.34,z:-4.54}],
    ['reverser-b',{r:.30,z:-4.58}],
    ['reduction-wheel',{r:.29,z:-4.31}],
  ]);
  {
    const tracedPath=(pts,Kind=T.Path)=>new Kind(pts.map(([x,y])=>new T.Vector2(x,y)));
    const cover=tracedPath(TRACED.disc.outer.map(([x,y])=>{
      const a=Math.atan2(y,x)*180/PI,r=Math.hypot(x,y);
      const lobe=Math.exp(-(((a-63)/21)**2));
      const dr=.61*lobe+.32*Math.exp(-(((a-131)/17)**2))
        +.56*Math.exp(-(((a+78)/18)**2));
      return [x*(r+dr)/r,y*(r+dr)/r];
    }),T.Shape);
    cover.holes.push(tracedPath(TRACED.disc.inner));
    // Allow for the thickness of the opposing chamfers along the entire seam.
    const inner=tracedPath(TRACED.disc.inner,T.Shape);
    // A crescent milled around the hub, with rounded corners and a continuous
    // circular bearing land. The reverser is visible only beyond that land.
    const aperture=new T.Path(),start=.875,end=2.185,land=2.226,reach=3.31;
    const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
    // Blend the two radii at both ends, then interrupt the concentric
    // turning cuts over precisely the same sector as the opening.
    aperture.absarc(0,0,reach,start,end,false);
    aperture.bezierCurveTo(...polar(reach,end+.159),...polar(land,end+.156),...polar(land,end-.052));
    aperture.absarc(0,0,land,end-.052,start+.052,true);
    aperture.bezierCurveTo(...polar(land,start-.156),...polar(reach,start-.159),...polar(reach,start));
    aperture.closePath();
    inner.holes.push(aperture);
    bore(inner,0,0,1.516);
    for(const [id,{r,z}] of mounts) {
      const {x,y}=WINDING.find(g=>g.id===id);
      // Compensate for the inset edge on the radial-finished inner plate.
      bore(z===-4.58?inner:cover,x,y,id==='reduction-wheel'?.589:r+(z===-4.58?.278:.158));
    }
    for(const [x,y] of TRACED.discScrews)bore(cover,x,y,.365);
    bridgePart('automatic-cover-bridge','자동감기 원형 덮개 브리지','automatic',
      bridgeCut(cover,.10,.02,.064,-.022),mat.rhodium,0,0,-4.52,true);
    const innerDisc=bridgePart('automatic-inner-plate','자동감기 안쪽 받침판','automatic',
      finishRadial(bridgeCut(inner,.15,.02,.094,-.17),12),mat.rotorSteel,0,0,-4.56,true);
    // The lathe cut runs around the boss except at the open reversing-wheel
    // window. Leave the drive sleeve and the four stone settings clear.
    for(const [ri,ro,m,full] of [[1.438,1.56,mat.dark,true],[1.565,1.71,mat.polish,true],
      [1.71,1.98,mat.rotorRace,true],[1.99,2.054,mat.polish,true],[2.085,2.27,mat.polish,false],
      [2.31,2.38,mat.rotorRace,false],[2.43,2.97,mat.screwHead,false],[2.985,3.07,mat.polish,false]]){
      const e=Math.min(.044,(ro-ri)*.34);
      const turn=new T.LatheGeometry([[ri,-.021],[ri+e,-.056],[ro-e,-.056],[ro,-.021],[ri,-.021]]
        .map(([r,z])=>new T.Vector2(r,z)),120,full?0:PI/2+end+.19,full?TAU:TAU-(end-start+.38));
      turn.rotateX(PI/2);const lip=new T.Mesh(turn,m);
      lip.name='turned-rotor-seat';innerDisc.add(lip);
    }
    for(const [i,[x,y]] of TRACED.discScrews.entries())
      screw(`automatic-cover-screw-${i}`,'automatic',x,y,-4.46,.57,.39);
  }
  const windingAxes=new Map();
  for(const g of WINDING){
    const gold=g.id==='automatic-intermediate'||g.id==='reduction-wheel';
    // Reversing wheels are metal outer gears; only their retaining discs are red.
    const crownFinish=g.id==='crown-wheel'||g.id==='intermediate-crown-wheel';
    const m=crownFinish?mat.polish:/^reverser-[ab]$/.test(g.id)?mat.rose:mat.steelWheel;
    const spokes=g.id==='automatic-intermediate'?0:g.id==='reduction-wheel'?5:g.radius>1.9&&!g.id.includes('reverser')?4:0;
    // Free-running wheels carry a bore for the arbor or stud they turn on.
    const boreR=g.id==='rotor-pinion'?.47:g.id==='ratchet-wheel'?.505:.16;
    const wheel=g.id==='manual-crown-wheel'?bevelGear(g.radius,g.teeth,.585):gearGeometry(g.radius,g.teeth,spokes,.18,boreR);
    // Turned, radial grain shares the wheel's centre and rotates with the mesh.
    const finish=gold?mat.windingGold:m;
    const gear=part(g.id,g.id,'automatic',gold?finishRadial(wheel,2.1*g.radius):wheel,finish,g.x,g.y,g.z);
    if(g.id==='automatic-intermediate'){
      // A narrow turned land on the face of the solid brass wheel. Stay
      // inside the cycloidal roots and clear of the next winding plane.
      const section=[[2.73,-.004],[2.80,-.035],[2.86,-.038],[2.89,-.018],
        [2.95,-.018],[3.00,-.045],[3.19,-.045],[3.24,-.004],[2.73,-.004]];
      const rim=new T.LatheGeometry(section.map(([r,z])=>new T.Vector2(r,z)),144);
      rim.rotateX(PI/2);
      const land=new T.Mesh(rim,mat.balanceGold);
      land.name='turned-winding-rim';gear.add(land);
    }
    const key=g.x.toFixed(5)+','+g.y.toFixed(5);
    const axis=windingAxes.get(key);
    if(axis){axis.min=Math.min(axis.min,g.z);axis.max=Math.max(axis.max,g.z+.18);}
    else windingAxes.set(key,{id:g.id,x:g.x,y:g.y,min:g.z,max:g.z+.18});
  }
  const upperWindingAxes=new Set(['rotor-intermediate-wheel','reverser-a','reverser-b','reduction-wheel']);
  for(const a of windingAxes.values()){
    // The rocker wheel turns on a stud riveted into the swinging rocker.
    if(a.id==='winding-rocker-wheel'||a.id==='rotor-pinion')continue;
    if(upperWindingAxes.has(a.id)) {
      const {r,z:face}=mounts.get(a.id);
      const mount=jewelMount(T,r);
      const top=face-.01,bottom=a.max+.12,center=(top+bottom)/2,shoulder=a.min-.12;
      const section=[[0,top],[.065,top],[.065,shoulder],[.15,shoulder],[.15,bottom],[0,bottom]];
      const staff=new T.LatheGeometry(section.map(([r,z])=>new T.Vector2(r,z-center)),48);
      staff.rotateX(PI/2);
      part(a.id+'-winding-shaft','감기 기어 연결축','automatic',staff,mat.polish,a.x,a.y,center);
      part(a.id+'-winding-seat','감기 축받이','automatic',mount.seat,mat.polish,a.x,a.y,face);
      part(a.id+'-bearing','자동감기 상부 루비','automatic',mount.jewel,mat.ruby,a.x,a.y,face);
      part(a.id+'-chaton','자동감기 금색 보석 테','automatic',mount.lip,mat.chaton,a.x,a.y,face);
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
  const reliefWall=mat.rotorRace.clone();
  Object.assign(reliefWall,{roughness:.105,metalness:1,anisotropy:0,envMapIntensity:1.52});
  reliefWall.color.set(0xe1d5bd);
  const inscribe=(id,lines)=>engravePlate(T,parts.find(p=>p.id===id).node,lines,mat.engraveGold,reliefWall);
  inscribe('barrel-bridge',[{text:'3230',r:11.15,angle:-24,h:.847,frame:true}]);
  inscribe('outer-bridge-a',[
    {text:'THIRTY-ONE',r:12.61,angle:72,h:.555},
    {text:'31 JEWELS',r:12.66,angle:114,h:.575},
    {text:'ADJ.',r:12.51,angle:145,h:.49}
  ]);
  inscribe('train-bridge',[{text:'5 POS. & TEMP.',r:13.165,angle:188.5,h:.432}]);
  inscribe('automatic-cover-bridge',[{text:'GENEVA SWISS',r:7.12,angle:-18,h:.605}]);
  const springDrive=createSpringDrive();
  // Two-lobed keeper spanning the manual crown wheel and its intermediate.
  // Place the centring screws on the measured arbor axes, above the rotating
  // clutch ring. The hourglass waist leaves the gear teeth visible.
  {
    const a=crownAxis,b=ROCKER.pivot,d=Math.hypot(b.x-a.x,b.y-a.y);
    const retainer=new T.Shape();
    retainer.absarc(0,0,.83,PI/2,3*PI/2,false);
    retainer.bezierCurveTo(.69,-.83,.78,-.35,d/2,-.35);
    retainer.bezierCurveTo(d-.74,-.35,d-.67,-.62,d,-.62);
    retainer.absarc(d,0,.62,-PI/2,PI/2,false);
    retainer.bezierCurveTo(d-.67,.62,d-.74,.35,d/2,.35);
    retainer.bezierCurveTo(.78,.35,.69,.83,0,.83);retainer.closePath();
    bore(retainer,0,0,.31);bore(retainer,d,0,.20);
    const keeper=part('crown-keeper','크라운 휠 고정 브리지','bridges',
      extrude(retainer,.132,.022),mat.screwHead,a.x,a.y,-2.999,true);
    keeper.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);
    screw('crown-keeper-head','bridges',a.x,a.y,-3.025,.56,.20);
    screw('crown-keeper-end','bridges',b.x,b.y,-3.025,.315,.20);
  }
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
  // Clearance for the dished underside over the raised jewel lips and screws.
  rotorPivot.position.z = -5.57;
  const rotorRestAngle=PI*1.28-PI/6+21*PI/180;rotorPivot.rotation.z=rotorRestAngle;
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
  // Rotor outlines traced from the isolated 3230 rotor photo (alpha silhouette + edge contours, bore
  // centred, scaled so the rim radius is 14 mm, resampled and lightly smoothed so edges stay clean).
  // Each polygon is [deg clockwise from 12 as seen through the caseback, radius mm].
  const RP = {
    web: [[178.18,5.108],[-177.34,5.105],[-172.85,5.097],[-167.23,5.081],[-162.72,5.068],[-157.63,5.053],[-152.53,5.04],[-147.98,5.025],[-142.84,5.01],[-138.84,5.001],[-133.69,4.992],[-128.52,4.984],[-125.1,4.973],[-122.89,4.939],[-121.34,4.884],[-116.37,4.613],[-113.51,4.518],[-111.03,4.484],[-108.51,4.49],[-103.63,4.587],[-96.52,4.868],[-92.3,5.126],[-88.75,5.435],[-85.47,5.818],[-82.07,6.358],[-79.5,6.936],[-77.26,7.63],[-75.14,8.532],[-74.27,9.064],[-73.97,9.697],[-73.07,10.779],[-72.76,10.938],[-72.29,11.009],[-71.39,11.042],[-70.11,11.046],[-65.45,11.034],[-61.29,11.016],[-56.87,11],[-50.62,11.029],[-46.74,11.075],[-43.13,11.073],[-39.5,11.056],[-34.06,11.039],[-27.65,11.176],[-25.86,11.199],[-23.31,11.195],[-18.19,11.171],[-13.05,11.155],[-7.66,11.142],[-2.77,11.134],[0.57,11.127],[4.18,11.12],[7.53,11.113],[10.36,11.106],[13.98,11.1],[17.33,11.101],[21.2,11.106],[24.3,11.111],[26.87,11.106],[28.4,11.072],[30.67,10.969],[34.77,10.791],[40.35,10.775],[43.8,10.796],[49.35,11.082],[51.33,11.181],[52.59,11.203],[55.91,11.226],[60.49,11.253],[65.83,11.286],[70.39,11.32],[75.69,11.365],[80.71,11.413],[85.46,11.465],[89.95,11.508],[94.17,11.546],[95.65,11.552],[96.88,11.539],[99.1,11.477],[103.32,11.354],[107.6,11.353],[108.53,11.334],[109.07,11.281],[109.41,11.181],[109.64,11],[110.42,10.063],[110.6,9.435],[112.15,8.518],[115.01,7.439],[116.51,7.031],[120.34,6.247],[125.71,5.536],[129.62,5.195],[134.77,4.883],[140.22,4.675],[145.01,4.583],[147.49,4.58],[149.89,4.618],[152.63,4.722],[157.21,5.017],[158.68,5.072],[160.83,5.103],[164.17,5.108],[169.21,5.107],[174.26,5.109]],
    channels: [[[101.46,7.743],[101.68,7.5],[101.31,7.266],[99.86,6.976],[98.38,6.829],[96.86,6.781],[90.97,6.774],[87.16,6.775],[83.35,6.772],[77.88,6.779],[74.12,6.778],[68.23,6.78],[64.4,6.878],[61.95,6.884],[58.61,6.876],[53.61,6.867],[49.02,6.863],[44.42,6.862],[40.67,6.86],[35.23,6.859],[31.06,6.863],[26.05,6.863],[21.87,6.868],[16.03,6.875],[11.87,6.884],[6.05,6.893],[1.48,6.902],[-3.91,6.914],[-8.47,6.92],[-13.85,6.926],[-18.4,6.93],[-23.36,6.933],[-28.32,6.938],[-33.27,6.945],[-39.04,6.959],[-43.98,6.971],[-48.07,6.979],[-52.38,6.931],[-58.93,6.973],[-60.38,7.04],[-61.2,7.131],[-61.69,7.252],[-61.89,7.441],[-61.75,7.637],[-61.25,7.928],[-60.24,8.458],[-59.81,8.637],[-59.3,8.74],[-58.3,8.808],[-56.74,8.824],[-54.83,8.807],[-51.22,8.669],[-47.28,8.654],[-44.3,8.639],[-39.32,8.611],[-33.66,8.585],[-28.98,8.567],[-22.28,8.545],[-16.91,8.527],[-10.18,8.501],[-6.14,8.479],[-5.16,8.459],[-4.24,8.416],[-3.46,8.34],[-3.06,8.27],[-2.66,8.144],[-2.22,7.861],[-1.83,7.729],[-1.19,7.62],[-0.3,7.546],[1.11,7.497],[6.07,7.478],[9.52,7.472],[13.36,7.464],[17.58,7.461],[21.43,7.463],[25.26,7.469],[29.1,7.477],[34.06,7.502],[35.5,7.547],[36.67,7.647],[37.26,7.76],[38.02,8.177],[38.46,8.299],[39.13,8.39],[40,8.444],[41.29,8.475],[42.97,8.486],[49.66,8.526],[50.5,8.565],[51.68,8.668],[52.49,8.709],[54.71,8.733],[58.97,8.759],[64.14,8.82],[67.7,8.819],[72.85,8.823],[74.8,8.827],[77.72,8.826],[80.97,8.826],[87.14,8.828],[92.98,8.827],[95.9,8.822],[97.5,8.81],[98.38,8.776],[98.9,8.733],[99.7,8.597],[100.3,8.372]],[[105.63,5.944],[106.32,5.824],[107.01,5.64],[108.49,5.213],[109.35,4.926],[109.51,4.782],[109.29,4.64],[108.71,4.501],[107.53,4.331],[106.28,4.23],[104.66,4.168],[93.08,4.135],[87.54,4.136],[82.71,4.138],[77.86,4.136],[73.02,4.136],[68.18,4.135],[64.03,4.136],[59.18,4.134],[53.64,4.134],[38.68,4.209],[34.66,4.227],[30.61,4.235],[25.88,4.24],[21.83,4.245],[16.44,4.251],[10.39,4.259],[5.02,4.265],[-0.34,4.267],[-4.33,4.269],[-6.92,4.26],[-23.36,4.283],[-33.31,4.278],[-37.98,4.28],[-42,4.277],[-48.64,4.258],[-63.35,4.233],[-65.7,4.304],[-67.37,4.437],[-68.07,4.611],[-67.8,4.848],[-66.66,5.182],[-64.66,5.697],[-63.83,5.872],[-62.98,5.978],[-61.9,6.048],[-60.63,6.079],[-57.86,6.088],[-55.07,6.066],[-50.86,5.995],[-45.14,5.983],[-37.95,5.972],[-33.64,5.966],[-29.32,5.955],[-16.62,5.972],[-13.27,5.967],[-10.43,5.948],[-6.9,5.885],[-1.74,5.906],[3.6,5.899],[7.97,5.888],[13.32,5.879],[17.7,5.874],[22.58,5.87],[26.48,5.871],[30.39,5.87],[39.52,5.889],[40.68,5.933],[42.35,6.035],[44.41,6.078],[49.08,6.092],[54.25,6.092],[58.95,6.096],[63.64,6.094],[70.22,6.094],[75.39,6.094],[81.03,6.094],[86.66,6.098],[93.71,6.096],[100.28,6.095],[102.6,6.087],[103.91,6.064],[105.04,6.006]]],
    through: [[[88.28,7.573],[88.16,7.378],[87.83,7.243],[87.2,7.128],[85.95,7.024],[84.42,6.974],[79.5,6.937],[74.95,6.92],[71.22,6.907],[67.07,6.896],[62.91,6.886],[59.17,6.878],[54.58,6.87],[50.41,6.866],[46.66,6.866],[42.9,6.863],[38.72,6.859],[34.55,6.861],[30.79,6.865],[27.45,6.866],[23.7,6.867],[19.94,6.87],[15.36,6.87],[11.2,6.884],[6.21,6.893],[2.47,6.9],[-0.85,6.902],[-6.65,6.918],[-9.96,6.922],[-14.52,6.927],[-18.65,6.929],[-23.2,6.932],[-26.5,6.937],[-30.63,6.942],[-34.75,6.95],[-39.28,6.962],[-42.57,6.97],[-48.68,7.008],[-49.77,7.055],[-50.65,7.137],[-51.23,7.253],[-51.57,7.438],[-51.66,8.234],[-51.49,8.374],[-51.09,8.495],[-50.68,8.558],[-49.88,8.619],[-48.63,8.651],[-46.66,8.654],[-44.01,8.641],[-41.03,8.621],[-34.37,8.587],[-29.03,8.567],[-23,8.548],[-17.63,8.531],[-11.92,8.51],[-6.87,8.485],[-4.89,8.449],[-4.01,8.398],[-3.51,8.345],[-2.8,8.195],[-1.87,7.735],[-1.26,7.625],[-0.39,7.548],[1.02,7.499],[5.98,7.477],[9.43,7.472],[13.26,7.464],[17.49,7.461],[21.33,7.463],[25.17,7.469],[29,7.477],[33.97,7.499],[35.41,7.542],[36.61,7.639],[37.24,7.749],[37.6,7.881],[38,8.164],[38.4,8.289],[39.05,8.383],[39.9,8.441],[40.85,8.469],[42.53,8.485],[47.92,8.501],[51.96,8.515],[56.67,8.533],[60.36,8.552],[65.04,8.576],[69.04,8.595],[73.69,8.627],[77.67,8.659],[81.96,8.693],[84.9,8.716],[86.43,8.678],[87.39,8.576],[87.93,8.414],[88.15,8.172]],[[41.66,4.393],[40.33,4.303],[38.59,4.254],[26.51,4.237],[21.11,4.244],[16.39,4.25],[8.32,4.263],[3.63,4.267],[-3.69,4.285],[-5.48,4.328],[-6.49,4.377],[-7.83,4.523],[-8.4,4.808],[-8.28,5.505],[-7.96,5.643],[-7.31,5.759],[-6.66,5.817],[-5.45,5.873],[-2.64,5.906],[3.66,5.9],[9.98,5.886],[16.31,5.875],[22.16,5.87],[27.53,5.87],[33.39,5.869],[37.29,5.866],[39.68,5.855],[41.38,5.801],[42.3,5.715],[42.7,5.637],[43.01,5.501],[43.08,4.954],[42.77,4.608],[42.26,4.472]],[[-49.43,4.374],[-50.62,4.473],[-51.4,4.648],[-51.67,4.944],[-51.75,5.544],[-51.52,5.687],[-50.98,5.812],[-50.07,5.905],[-48.87,5.958],[-46.56,5.983],[-42.25,5.98],[-37.92,5.973],[-33.59,5.967],[-29.26,5.955],[-25.42,5.938],[-23.59,5.902],[-22.06,5.81],[-21.48,5.741],[-20.91,5.614],[-20.63,5.472],[-20.52,5.273],[-20.84,4.627],[-21.36,4.493],[-22.4,4.387],[-23.39,4.339],[-25.18,4.298],[-35.18,4.28],[-39.87,4.278],[-46.54,4.291],[-48.38,4.328]],[[88.41,5.712],[88.68,5.571],[88.77,5.323],[88.67,4.871],[88.35,4.624],[87.79,4.489],[86.76,4.377],[85.79,4.322],[84.03,4.27],[72.56,4.23],[67.8,4.225],[61.03,4.234],[59.17,4.268],[58.13,4.312],[56.76,4.452],[56.26,4.638],[56.09,5.289],[56.34,5.533],[56.85,5.665],[57.7,5.771],[58.85,5.844],[60.19,5.885],[62.1,5.906],[65.01,5.919],[71.8,5.946],[78.55,5.976],[82.4,5.99],[84.76,5.992],[86.08,5.965],[87.21,5.9],[87.81,5.835]]],
    rim: [[111.36,13.92],[111.56,13.861],[111.71,13.739],[111.71,13.604],[111.62,13.52],[111.31,13.416],[110.43,13.247],[110.22,13.176],[110.02,13.047],[109.43,11.463],[109.26,11.338],[108.9,11.253],[108.07,11.205],[104.01,11.188],[99.21,11.31],[96.22,11.387],[93.46,11.376],[87.4,11.323],[84.62,11.294],[81.32,11.26],[78.27,11.229],[74.69,11.198],[71.88,11.175],[68.8,11.147],[65.2,11.124],[61.85,11.104],[59.27,11.086],[56.16,11.068],[52.8,11.044],[51.26,11.017],[49.25,10.917],[45.2,10.681],[43.62,10.628],[39.84,10.613],[34.72,10.632],[30.55,10.807],[27.73,10.925],[25.39,10.951],[22.25,10.948],[19.11,10.942],[16.23,10.938],[12.56,10.94],[9.95,10.947],[3.67,10.959],[1.05,10.966],[-1.56,10.97],[-4.69,10.977],[-7.56,10.984],[-13.56,10.997],[-16.42,11.005],[-19.81,11.019],[-22.66,11.033],[-25.26,11.041],[-26.81,11.032],[-28.1,11.005],[-33.83,10.881],[-39.36,10.894],[-43.82,10.914],[-46.97,10.911],[-52.75,10.848],[-56.98,10.84],[-60.42,10.848],[-62.53,10.859],[-65.96,10.872],[-71.71,10.903],[-72.35,10.941],[-72.78,11.019],[-73.08,11.233],[-73.51,12.226],[-73.65,12.411],[-73.81,12.486],[-74.04,12.543],[-75.09,12.681],[-75.26,12.748],[-75.34,12.83],[-75.18,13.569],[-74.98,13.843],[-74.82,13.91],[-74.57,13.955],[-73.87,13.992],[-72.25,13.994],[-68.36,13.996],[-62.83,13.999],[-60.37,13.997],[-57.3,13.998],[-54.03,13.998],[-51.57,13.999],[-48.7,13.999],[-45.63,14.001],[-42.56,13.999],[-39.7,13.998],[-36.83,13.997],[-33.97,13.996],[-28.44,13.997],[-25.78,13.998],[-23.11,13.998],[-20.25,13.998],[-16.97,13.997],[-11.65,13.997],[-8.78,13.999],[-6.12,13.999],[-3.05,13.999],[-0.8,14.003],[2.27,14],[4.93,13.998],[8,13.999],[10.46,13.998],[13.53,13.997],[16.19,13.999],[18.85,13.998],[21.72,13.997],[24.58,13.998],[27.65,13.997],[30.52,13.997],[32.77,13.997],[34.82,13.997],[38.1,13.998],[41.17,14.001],[43.62,13.997],[46.49,13.999],[49.76,13.998],[52.22,13.995],[56.11,13.994],[61.44,13.997],[64.3,13.999],[66.76,13.999],[69.42,13.998],[72.29,13.998],[74.95,13.998],[77.61,13.997],[80.88,13.999],[83.54,14.001],[86.61,14.001],[89.48,14.001],[92.55,14.001],[95.62,13.998],[98.08,13.997],[101.15,13.998],[105.24,13.996],[108.11,13.997],[110.55,13.983],[111.08,13.958]],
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
  const rimInner = RP.rim.filter(([, r]) => r < 12).sort((p, q) => p[0] - q[0]);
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
  const upperSection = rIn => { const RB = RIM_BOT - .02;
    const fr = .08, TI = -.45, TO = -.45, top0 = [rIn + fr, TI], orr = .9, top1 = [14 - orr, TO];
    return [[rIn + .15, RB], [rIn, RB], [rIn, TI + fr],
      ...arcPts(rIn + fr, TI + fr, fr, PI, PI * 1.5, 8).slice(1),
      ...curvePts(top0, top1, .12, 32).slice(1),
      ...arcPts(14 - orr, TO + .55, 1, PI * 1.5, PI * 2, 18).slice(1).map(([r, z]) => [14 - orr + (r - 14 + orr) * orr, TO + .55 + (z - TO - .55) * .55]),
      [14, RB]];
  };
  const HANG_D0 = -73.2, HANG_D1 = 110.5;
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
  const rimGeo = sweep(-73.6, 110.9, d => upperSection(rInAt(d)));
  const hangGeo = sweep(HANG_D0, HANG_D1, hangSection);
  const rotor = part("rotor-weight", "로터 외곽 중량 추", "rotor", rimGeo, mat.rotorRim);
  rotorPivot.add(rotor);
  const rimHang = new T.Mesh(hangGeo, mat.rotorRim); rimHang.name = "rotor-weight-hang"; rotor.add(rimHang);
  // Plate: the outer edge tucks 0.25 mm under the heavy rim; the milled channels are recesses in the
  // polished top plate whose matte floor is a second, deeper plate cut only by the through slots.
  const web = toShape(RP.web.map(([d, r]) => rotorAt(d, r > 9.8 && d > -80 && d < 115 ? r + .25 : r)));
  for (const c of RP.channels) web.holes.push(toShape(polyPts(c), T.Path));
  const rotorBore = new T.Path();
  rotorBore.absarc(0, 0, 2.97, 0, TAU, true);
  web.holes.push(rotorBore);
  const rotorWeb = bridgePart(
    "rotor-web",
    "로터 중앙 슬롯 플레이트",
    "rotor",
    bridgeCut(web,.46,.07,.193,-.123),
    mat.rotorSteel,
    0,0,0,true,
  );
  rotorPivot.add(rotorWeb);
  const floor = toShape(polyPts(RP.web));
  for (const c of RP.through) floor.holes.push(toShape(polyPts(c), T.Path));
  floor.holes.push(new T.Path().absarc(0, 0, 2.97, 0, TAU, true));
  // The top land, milled step and open window have separate reflections.
  // Keep this floor thin, with a bright bevel cut into the aperture.
  const recess=bridgeCut(floor,.064,.018,.086,-.074);
  const rotorFloor=part("rotor-web-floor","로터 채널 바닥면","rotor",recess,mat.rotorPocket);
  const side=recess.groups.find(g=>g.materialIndex===1);
  const pocketEdge=recess.clone();
  pocketEdge.clearGroups();
  pocketEdge.setIndex(Array.from({length:side.count},(_,i)=>i+side.start));
  polishArc(pocketEdge);
  const gleam=new T.Mesh(pocketEdge,bridgePolish);
  gleam.name='machined-edge';
  rotorFloor.add(gleam);
  rotorFloor.position.z = .299; rotorPivot.add(rotorFloor);
  inscribe('rotor-web',[
    {text:'PERPETUAL',r:9.48,angle:-48,h:.704},
    {text:'CHRONOMETER',r:9.48,angle:-132,h:.70}
  ]);
  // Gold-filled PPADA on the stepped ring above the spoke, read from the caseback side.
  {
    const mark = new T.Mesh(arcTextGeometry(T, 'PPADA', { radius: 9.05, at: axis + (17.2 - 19.5) * PI / 180, height: .9, stroke: .14, depth: .02, gap: 1.05, mirror: true }), mat.engraveGold);
    mark.name = 'rotor-engraving'; mark.position.z = -.088; rotorWeb.add(mark);
  }
  for(const mesh of [rotor,rimHang,rotorWeb,rotorFloor]) {const g=mesh.geometry,p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/28+.5,p.getY(i)/28+.5);uv.needsUpdate=true;}
  // One coaxial bearing. The outer race carries the oscillating weight,
  // the inner race is clamped by the recessed three-sector cap. A turned sleeve drives
  // the actual 24-leaf winding input; there is no free decorative gear.
  const turnedHub=profile=>{
    const g=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),96);
    g.rotateX(PI/2);return g;
  };
  const hubZ=rotorPivot.position.z, inputZ=WINDING.find(g=>g.id==='rotor-pinion').z-hubZ;
  const pitch=2.34, ballR=.198, innerR=pitch-ballR-.002, outerR=pitch+ballR+.002;
  const race=part('rotor-bearing','로터 베어링 외륜','rotor',turnedHub([
    [outerR,-.19],[2.62,-.25],[2.8,-.25],[2.85,-.29],[3.22,-.29],[3.51,-.15],
    [3.54,-.084],[2.882,-.084],[2.882,.48],[2.86,.519],[outerR,.519],[outerR,-.19]
  ]),mat.polish);
  const sleeve=part('rotor-wheel','로터 피니언 구동 슬리브','rotor',turnedHub([
    [.64,.52],[2.86,.52],[2.86,.59],[2.72,.68],[1.32,.68],[1.24,.77],
    [1.24,inputZ-.004],[.55,inputZ-.004],[.55,.61],[.64,.52]
  ]),mat.satin);
  rotorPivot.add(race,sleeve);
  part('rotor-bearing-inner-race','로터 베어링 내륜','rotor',turnedHub([
    [.77,-.24],[1.68,-.24],[1.73,-.20],[1.94,-.20],[2.04,-.18],[innerR,-.10],
    [innerR,.36],[2.02,.43],[.45,.43],[.45,.19],[.77,.19],[.77,-.24]
  ]),mat.polish,0,0,hubZ);
  screw('rotor-screw','rotor',0,0,hubZ-.245,1.48,.422);
  part('rotor-axle','로터 중심축','rotor',turnedHub([[0,.19],[.44,.19],[.44,1.82],
    [.54,1.82],[.54,2.06],[.44,2.15],[0,2.15]]),mat.satin,0,0,hubZ);
  // Leave the centres of the balls exposed through real cage apertures.
  const rolling=new T.Group(),cage=new T.Shape();
  rolling.position.z=hubZ;layers.get('rotor').node.add(rolling);
  cage.absarc(0,0,2.528,0,TAU,false);
  bore(cage,0,0,2.152);
  for(let i=0;i<7;i++){
    const x=pitch*Math.cos(i*TAU/7),y=pitch*Math.sin(i*TAU/7);
    bore(cage,x,y,.177);
    rolling.add(part('bearing-ball-'+i,'로터 베어링 볼','rotor',
      new T.SphereGeometry(ballR,24,16),mat.rotorBall,x,y,0));
  }
  rolling.add(part('rotor-bearing-cage','로터 볼 리테이너','rotor',
    new T.ExtrudeGeometry(cage,{depth:.027,curveSegments:48,bevelEnabled:false}),
    mat.rotorRace,0,0,-.14));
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
  function subdivide(geo,L) { const g = geo.index ? geo.toNonIndexed() : geo, names = Object.keys(g.attributes), src = names.map(n => g.attributes[n]), out = names.map(() => []);
    const vert = (i) => src.map(a => Array.from({ length: a.itemSize }, (_, k) => a.array[i * a.itemSize + k]));
    const mid = (a, b) => a.map((arr, j) => arr.map((v, k) => (v + b[j][k]) / 2));
    const d2 = (a, b) => (a[0][0] - b[0][0]) ** 2 + (a[0][1] - b[0][1]) ** 2;
    const emit = (a, b, c, depth) => { const e = [d2(a, b), d2(b, c), d2(c, a)], m = Math.max(...e);
      if (m < L * L || depth > 12) { for (const v of [a, b, c]) v.forEach((arr, j) => out[j].push(...arr)); return; }
      if (m === e[0]) { const p = mid(a, b); emit(a, p, c, depth + 1); emit(p, b, c, depth + 1); }
      else if (m === e[1]) { const p = mid(b, c); emit(a, b, p, depth + 1); emit(a, p, c, depth + 1); }
      else { const p = mid(c, a); emit(a, b, p, depth + 1); emit(p, b, c, depth + 1); } };
    // Each curved, milled letter has two materials. Preserve the boundary
    // between the gold floor and the bevel when a triangle is split.
    const n = g.attributes.position.count, r = new T.BufferGeometry();
    const groups=g.groups.length?g.groups:[{start:0,count:n,materialIndex:0}];
    const vertexCount=()=>out[0].length/src[0].itemSize;
    for(const group of groups){
      const start=vertexCount();
      for(let i=group.start;i<group.start+group.count;i+=3)emit(vert(i),vert(i+1),vert(i+2),0);
      r.addGroup(start,vertexCount()-start,group.materialIndex);
    }
    names.forEach((nm, j) => r.setAttribute(nm, new T.Float32BufferAttribute(out[j], src[j].itemSize))); return r; }
  rotorPivot.updateMatrix();
  const bendMeshes = []; rotorPivot.traverse(o => { if (o.isMesh) bendMeshes.push(o); });
  // The plate is ~0.45 mm thick like the real weight: its top face is lifted 0.14 mm outside the hub.
  const thick = new Set(); rotorWeb.traverse(o => { if (o.isMesh) thick.add(o); });
  for (const o of bendMeshes) {
    const rel = new T.Matrix4(); for (let q = o; q && q !== rotorPivot; q = q.parent) { q.updateMatrix(); rel.premultiply(q.matrix); }
    const inv = rel.clone().invert(), nRel = new T.Matrix3().getNormalMatrix(rel), nInv = new T.Matrix3().getNormalMatrix(inv);
    let g = o.geometry.clone(); g.computeBoundingBox();
    const sz = g.boundingBox.getSize(new T.Vector3()); // The rim already has a dense polar grid. Retaining its index keeps
    // the normals continuous and avoids subdividing thousands of tiny faces.
    if (o!==rotor && o!==rimHang && (Math.max(sz.x, sz.y) > R0*2 || thick.has(o))) g=subdivide(g,.56);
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
  // 다이얼 쪽: 시 바퀴를 눌러 주는 다이얼 와셔, 다이얼 발 두 개
  ring("dial-washer", "다이얼 와셔", "keyless", 1.1, 0.75, 0.05, mat.brass, 0, 0, 2.405);
  [
    [9.5, 6.5],
    [-9.5, -6.5],
  ].forEach(([x, y], i) => part("dial-foot-" + i, "다이얼 발", "dial", disk(0.3, 1.37), mat.brass, x, y, 2.186));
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
    const disc=part(`${id}-cage`,'리버서 붉은 고정 디스크','automatic',new T.ExtrudeGeometry(discShape,{depth:.017,bevelThickness:.004,bevelSize:.023,bevelOffset:-.023,bevelSegments:2,curveSegments:96}).translate(0,0,.004),mat.red,0,0,-.035);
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
  // Recessed screw seats and separate stand-offs visibly connect bridges to the plate.
  for(const [i,p] of SUPPORTS.entries()) {
    const seat=supportDepth[i],top=seat+.104;
    // One screw threads into a blind-bored post through a separate washer.
    ring(`bridge-screw-seat-${i}`,'브리지 나사 받침','bridges',.505,.298,.05,mat.screwHead,p.x,p.y,seat+.027);
    const profile=[[0,seat+.758],[.267,seat+.758],[.267,top+.022],[.29,top],
      [p.radius-.02,top],[p.radius,top+.02],[p.radius,p.zMax],[0,p.zMax]];
    const post=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),64);
    post.rotateX(PI/2);
    part(p.id,'브리지 지지 기둥','bridges',post,mat.rhodium,p.x,p.y,0);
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
  const MOVEMENT_LAYERS=new Set(['plate','train','balance','keyless','bridges','automatic','rotor']);
  const front=new Set(['crystal','bezel','hands','dial']);
  function pose(explode=0, seeThrough=true) {
    const t=Math.max(0,Math.min(1,explode));
    const lift=Math.min(1,t/.36), slide=Math.max(0,(t-.36)/.64);
    // Turn each detached stack as a rigid unit only when its entire
    // rim has cleared the case. Keep the seating feet clear of the
    // hands and the back threads away from the swept rotor envelope.
    const u=T.MathUtils.smoothstep(slide,.66,1);
    for(const layer of categories){
      if(front.has(layer.id)){
        layer.node.rotation.y=.33*u;
        layer.node.position.set(-79*slide-7*u,0,4.5*lift+3.5*u);
      }else if(layer.id==='back'){
        layer.node.rotation.y=.337*u;
        layer.node.position.set(55*slide,0,-8*lift-3.6*u);
      }
    }
    // The entire train, stem and rotor stay together. Never reset the rocker
    // and spring to their rest poses during a camera move.
    inspect(seeThrough && t>.04);
  }
  const surfaceDetails=new Set(['machined-edge','milled-level','recessed-inscription',
    'bridge-pocket-floor','turned-rotor-seat','rotor-engraving']);
  // Three's standard clone copies uniforms and textures but omits
  // material-specific shader hooks. The visible finish must not change
  // when isolating the depth bias.
  function cloneFinish(source){
    const copy=source.clone();
    copy.onBeforeCompile=source.onBeforeCompile;
    copy.customProgramCacheKey=source.customProgramCacheKey;
    if(source.envMap)copy.envMapRotation=source.envMapRotation;
    return copy;
  }
  let inspected=null;
  function inspect(on){
    if(inspected===!!on)return;
    inspected=!!on;
    for(const p of parts) {
      if(!p.structural && p.id!=='rotor-web-floor')continue;
      // The floor already has a dedicated finish. Keep the same instance
      // so the renderer can still calibrate it after the initial pose.
      const m=p.node.material;
      m.transparent=inspected;
      m.depthWrite=!inspected;
      m.opacity=inspected?.2:1;
      m.needsUpdate=true;
      p.node.traverse(o=>{
        if(o.isMesh && surfaceDetails.has(o.name))o.visible=!inspected;
      });
    }
  }
  // 맞물린 두 톱니: 앞 톱니(a)의 이가 뒤 톱니(b)의 골에 들어가는 b 의 각도
  const meshAngle = (ax, ay, na, ta, bx, by, nb) => {
    const phi = Math.atan2(by - ay, bx - ax);
    return phi + PI - PI / nb + (na / nb) * (phi - ta);
  };
  const node = (id) => parts.find((p) => p.id === id).node;
  // 태엽 감기 톱니: 래칫 휠이 돌면 크라운 휠이 맞물려 반대로 돈다
  let lastRotorAngle=0;
  function syncWinding(){
    const spin=springDrive.state.rotor;
    // Leave an inspection pose alone while the winding input is stationary.
    if(spin!==lastRotorAngle){
      rotorPivot.rotation.z=rotorRestAngle+spin;
      rolling.rotation.z=spin*outerR/(2*pitch);
      lastRotorAngle=spin;
    }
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
    const lift = m => { m = cloneFinish(m); m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; return m; };
    p.node.material = Array.isArray(p.node.material) ? p.node.material.map(lift) : lift(p.node.material);
  } };
  // Fixed draw order for the see-through plates so overlapping plates do not swap while rotating.
  parts.filter(p => p.structural).forEach((p, i) => (p.node.renderOrder = 1 + i));
  return {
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
