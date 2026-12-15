// The printed side faces +Z. Dimensions use the badge or pendant half-width as one unit.
const tau = Math.PI * 2;

function studio(T, p, name) {
  const group = new T.Group();
  group.name = name;
  const surface = (color, metalness, roughness) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const finish = [p.jp,p.name].join(' ');
  const pink = /ピンクゴールド|로즈.?골드|rose.?gold/i.test(finish);
  const gold = /ゴールド|金色|금색|골드|\bgold\b/i.test(finish);
  const matte = /つや消し|マット仕上|무광|matte/i.test(finish);
  // Separate alloys for the bright polished edges, drawn sheet stock and work-hardened pin.
  const chrome = surface(p.gear?.tint??(pink ? 0xf6c8b5 : gold ? 0xfada96 : 0xe3e7eb),p.gear?.tint?.68:.91,matte ? .305 : .175);
  const satin = surface(pink ? 0xe4b7a4 : gold ? 0xe7c282 : 0xc8c9c7,.81,matte ? .47 : .395);
  const dark = surface(gold ? 0x796448 : 0x737a83,.8,.38);
  const springSteel = surface(0xc8d2da,.87,.235);
  function add(label, geometry, material, x = 0, y = 0, z = 0, axis = 'z') {
    const mesh = new T.Mesh(geometry, material);
    mesh.name = label;
    mesh.position.set(x, y, z);
    if (axis === 'x') mesh.rotation.y = Math.PI / 2;
    if (axis === 'y') mesh.rotation.x = -Math.PI / 2;
    group.add(mesh);
    return mesh;
  }
  function turned(label, profile, material, x, y, z, axis, count = 32) {
    return add(label, shell(T, profile, perimeter(1, false, count)), material, x, y, z, axis);
  }
  function wire(label, curve, radius, material, segments = 48, sides = 12, closed = false) {
    return add(label, new T.TubeGeometry(curve, segments, radius, sides, closed), material);
  }
  function curve(points, closed = false) {
    return new T.CatmullRomCurve3(points.map(xyz => new T.Vector3(...xyz)), closed);
  }
  function band(label, y, radius, section, material = chrome) {
    return add(label, new T.TorusGeometry(radius, section, 8, 32), material, 0, y, 0, 'y');
  }
  // Pressed parts have a fillet across the thickness in addition to the corner radius.
  function stamp(label, outline, thickness, bevel, material, x, y, z, axis = 'z', segments = 5) {
    const depth = thickness - 2 * bevel;
    const g = new T.ExtrudeGeometry(outline, {depth, bevelSize:bevel, bevelThickness:bevel,
      steps:1, curveSegments:segments, bevelSegments:3});
    g.translate(0,0,-depth/2);
    return add(label, g, material, x,y,z,axis);
  }
  return { T, group, surface, chrome, satin, dark, springSteel, add, turned, wire, curve, band, stamp };
}

function flange(T, w, h, r) {
  const outline = new T.Shape(), x=w/2, y=h/2;
  outline.moveTo(x-r,y);
  outline.lineTo(-x+r,y); outline.quadraticCurveTo(-x,y,-x,y-r);
  outline.lineTo(-x,-y+r); outline.quadraticCurveTo(-x,-y,-x+r,-y);
  outline.lineTo(x-r,-y); outline.quadraticCurveTo(x,-y,x,-y+r);
  outline.lineTo(x,y-r); outline.quadraticCurveTo(x,y,x-r,y);
  return outline;
}

// One CCW outline shared by the artwork, rolled edge, groove and pressed rear face.
function perimeter(halfHeight, square, count) {
  const rim = [];
  if (!square) {
    for (let i = 0; i < count; i++) {
      const a = tau * i / count;
      rim.push([Math.cos(a), halfHeight * Math.sin(a)]);
    }
    return rim;
  }
  const r = .13 * Math.min(1, halfHeight);
  for (let q = 0; q < 4; q++) {
    const x = (q === 0 || q === 3 ? 1 : -1) * (1 - r);
    const y = (q < 2 ? 1 : -1) * (halfHeight - r);
    for (let i = 0; i <= 12; i++) {
      const a = (q + i / 12) * tau / 4;
      rim.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
    }
    for (let i = 1; i < 12; i++) {
      const k = 1 - i / 6;
      rim.push(q % 2 ? [Math.sign(x), y * k] : [x * k, Math.sign(y) * halfHeight]);
    }
  }
  return rim;
}

function shapedRim(T, shape, halfHeight) {
  const pts = [];
  if (shape === 'heart') {
    const side = new T.Path();
    side.moveTo(0,.66);
    side.bezierCurveTo(-.074,.66,-.181,1,-.51,1);
    side.bezierCurveTo(-.805,1,-1,.76,-1,.418);
    side.bezierCurveTo(-1,-.178,-.475,-.617,-.079,-.961);
    side.bezierCurveTo(-.046,-.989,-.023,-1,0,-1);
    const left = side.getPoints(14);
    return left.concat(left.slice(1,-1).reverse().map(v=>new T.Vector2(-v.x,v.y)))
      .map(v=>[v.x, v.y*halfHeight]);
  }
  // Round the stamp's five tips and five inside corners before rolling the edge.
  const star = Array.from({ length:10 }, (_,i) => {
    const angle = i*tau/10, r = i%2 ? .623 : 1;
    return new T.Vector2(-Math.sin(angle)*r, Math.cos(angle)*r);
  });
  for (let i=0; i<10; i++) {
    const a = star[i].clone().lerp(star[(i+9)%10],.26);
    const b = star[i].clone().lerp(star[(i+1)%10],.26);
    pts.push(...new T.QuadraticBezierCurve(a,star[i],b).getPoints(10));
  }
  const bounds = new T.Box2().setFromPoints(pts);
  return pts.map(v => {
    const u = bounds.getParameter(v,new T.Vector2());
    return [2*u.x-1, (2*u.y-1)*halfHeight];
  });
}

// Profile samples are (radius, depth), beginning on the front and turning toward the rear.
// The two center vertices are fans; there are no coincident poles or UV seams on the print.
function shell(T, profile, rim, aspect = 1) {
  const positions = [], uvs = [], indices = [], n = rim.length;
  let previous, center;
  for (const [r, z] of profile) {
    const first = positions.length / 3;
    for (let i = 0; i < (r ? n : 1); i++) {
      const x = rim[i][0] * r, y = rim[i][1] * r;
      positions.push(x, y, z);
      uvs.push(.5 * (x + 1), .5 * (y * aspect + 1));
    }
    if (previous !== undefined) {
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (!center) indices.push(previous + i, r ? first + i : first, previous + j);
        if (r) indices.push(center ? previous : previous + j, first + i, first + j);
      }
    }
    previous = first;
    center = !r;
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function makeBadge(T, p, aspect = 1) {
  if (!Number.isFinite(aspect) || aspect <= 0) aspect = 1;
  const s = studio(T, p, 'badge');
  const { group, add, chrome, satin, dark } = s;
  const square = /スクエア|長方形|四角|角型|角形|正方形|矩形|レクタングル|rectangle|square/i.test(p.jp || '');
  const style = /ハート(?:型)?(?:カン|缶)?バッ/.test(p.jp) ? 'heart'
    : /(?:スター|星型)(?:カン|缶)?バッ/.test(p.jp) ? 'star' : '';
  const rim = style ? shapedRim(T, style, 1 / aspect) : perimeter(1 / aspect, square, 112);
  const face = [[0,.122],[.16,.121],[.32,.117],[.47,.112],[.62,.104],[.75,.095],
    [.85,.085],[.916,.075],[.95,.065],[.973,.052],[.988,.037],[.997,.018],[1,0]];
  add('print', shell(T, face, rim, aspect),
    new T.MeshStandardMaterial({ color: 0xffffff, roughness: .32, metalness: 0 }));
  add('rolled bezel', shell(T, [[1,0],[.999,-.017],[.994,-.033],[.983,-.049],
    [.966,-.064],[.947,-.072],[.927,-.072],[.919,-.069],[.913,-.063],[.91,-.047]], rim), chrome);
  add('rolled seam', shell(T, [[.91,-.047],[.907,-.039],[.9,-.036],[.89,-.038],[.884,-.046]], rim), dark);
  add('stamped backplate', shell(T, [[.884,-.046],[.872,-.057],[.85,-.062],[.812,-.062],
    [.797,-.058],[.784,-.045],[.77,-.04],[.75,-.041],[.733,-.048],[.71,-.051],
    [.697,-.051],[.691,-.047],[.682,-.046],[.676,-.05],[.66,-.051],[0,-.051]], rim), satin);

  if(p.n===2175){satin.roughness=.625;satin.metalness=.59}
  const lapel = /ピンバッ[ジヂチ]|ピンズ|lapel pin/i.test(p.jp || '');
  if (lapel) butterflyClutch(s);
  else broochPin(s);
  // The caller reuses the fastener alone for die-cut pieces by stripping the first four
  // surfaces. Uniform scaling keeps the rear mounting feet seated on the back at z=-.051.
  const k = Math.min(style === 'star' ? .77 : 1, 2.8/aspect);
  if (k < 1) {
    for (const m of group.children.slice(4)) {
      m.scale.multiplyScalar(k);
      m.position.multiplyScalar(k);
      m.position.z -= .051 * (1 - k);
    }
  }
  return group;
}

function butterflyClutch(s) {
  const { T, turned, stamp, chrome, satin, dark, springSteel } = s;
  turned('brazed seat',[[0,-.044],[.11,-.044],[.108,-.055],[.101,-.066],[.089,-.069],
    [.05,-.069],[.035,-.079],[.023,-.088],[.02,-.249],[0,-.249]],springSteel,0,0,0);
  // Backing cup with a drawn flange and a shallow concentric stamping.
  turned('clutch dish',[[.022,-.103],[.057,-.103],[.073,-.114],[.155,-.118],
    [.186,-.112],[.206,-.102],[.217,-.103],[.223,-.111],[.215,-.121],[.188,-.133],
    [.176,-.135],[.169,-.132],[.161,-.136],[.08,-.136],[.054,-.147],
    [.023,-.147],[.022,-.103]],satin,0,0,0,'z',56);
  turned('retainer',[[.018,-.137],[.05,-.137],[.043,-.152],[.036,-.161],[.034,-.23],
    [.042,-.239],[.043,-.248],[.039,-.253],[.024,-.254],[.018,-.249],[.018,-.137]],
    chrome,0,0,0);
  turned('post recess',[[0,-.247],[.021,-.247],[.017,-.252],[0,-.252]],dark,0,0,0);
  // Two thin folded leaves, each punched through before bending around the post.
  const wing = new T.Shape();
  wing.moveTo(.027,-.027);
  wing.bezierCurveTo(.034,-.082,.094,-.119,.155,-.089);
  wing.quadraticCurveTo(.196,-.073,.186,-.046);
  wing.lineTo(.186,.046);
  wing.quadraticCurveTo(.196,.073,.155,.089);
  wing.bezierCurveTo(.094,.119,.034,.082,.027,.027);
  wing.closePath();
  const punch = new T.Path();
  punch.absellipse(.111,0,.045,.051,0,tau,true);
  wing.holes.push(punch);
  for (const angle of [0, Math.PI]) {
    const leaf = stamp('butterfly wing',wing,.016,.0035,springSteel,0,0,-.134,'z',10);
    const g = leaf.geometry, pos = g.attributes.position;
    for (let i=0;i<pos.count;i++) {
      const t = (.19-pos.getX(i))/.163;
      pos.setZ(i,pos.getZ(i)-.102*t-.071*Math.sin(Math.PI*t));
    }
    g.computeVertexNormals();
    leaf.rotation.z = angle;
  }
}

function broochPin(s) {
  const { T, turned, stamp, wire, curve, chrome, satin, dark, springSteel } = s;
  const y0 = .055, z0 = -.169;
  for (const sign of [-1, 1]) {
    const x = sign * .54;
    turned('pressed anchor', [[0,-.046],[.14,-.046],[.136,-.055],[.128,-.064],[.118,-.067],
      [.115,-.064],[.109,-.064],[.105,-.069],[.091,-.072],[0,-.072]],
      satin, x, y0, 0);
    stamp('mount', flange(T,.135,.131,.021),.057,.006,satin,x,y0,-.097,'z',3);
    for (const side of [-1, 1]) {
      turned('rivet', [[0,0],[.019,0],[.019,-.009],[.015,-.014],[.009,-.016],[.005,-.013],[0,-.013]],
        chrome, x + side * .087, y0, -.068, 'z', 16);
    }
  }
  turned('hinge barrel', [[0,.098],[.036,.098],[.039,.092],[.039,-.092],[.036,-.098],[0,-.098]],
    dark, -.54, y0, z0, 'y');
  for (const side of [-1, 1]) {
    stamp('hinge tab',flange(T,.089,.064,.012),.024,.003,satin,-.54,y0+side*.072,-.136,'y',3);
    turned('hinge flange', [[0,.019],[.045,.019],[.052,.013],[.052,-.013],[.045,-.019],[0,-.019]],
      chrome, -.54, y0 + side * .077, z0, 'y', 24);
  }
  // The spring's last turn exits tangent to the straight pin, pointing into the catch.
  const spring = [[-.597,y0-.041,-.096],[-.597,y0-.041,-.149]];
  for (let i = 0; i <= 66; i++) {
    const a = (i / 66 - 1) * 2.25 * tau;
    spring.push([-.54 + .057 * Math.sin(a), y0 - .041 + .082 * i / 66, z0 - .057 * Math.cos(a)]);
  }
  spring.push([-.422,y0+.041,-.226],[.028,y0+.034,-.231],[.548,y0+.041,-.226]);
  wire('coil and shaft',curve(spring),.0135,springSteel,218,12);
  stamp('catch tab',flange(T,.127,.043,.009),.091,.004,satin,.54,y0+.037,-.15,'z',4);
  // A slit in the curled sheet leaves the pin free to flex into the catch.
  const sleeve = new T.Shape();
  sleeve.absarc(0,0,.05,-.91,Math.PI+.91,false);
  sleeve.absarc(0,0,.034,Math.PI+.91,-.91,true);
  sleeve.closePath();
  stamp('tubular catch',sleeve,.16,.0027,chrome,.54,y0+.041,-.226,'x',16);
  turned('catch end',[[0,.011],[.031,.011],[.045,.006],[.051,0],[.051,-.009],
    [.047,-.013],[0,-.013]],satin,.62,y0+.041,-.226,'x');
}

// Chain links alternate planes. The bottom of the first wire passes through (0,0,0)
// along Z, with room for a 0.1-thick eyelet and a 0.13 upper margin.
function oval(s, name, bottom, top, width, thickness, yaw, gap = 0) {
  const a = width / 2, b = (top - bottom) / 2, pts = [];
  const start = gap ? 1.1 : 0;
  for (let i = 0; i < (gap ? 49 : 48); i++) {
    const phi = start + (tau - gap) * i / 48;
    pts.push([a * Math.sin(phi), bottom + b * (1 - Math.cos(phi)), 0]);
  }
  const path = s.curve(pts,!gap);
  const link = s.wire(name, path, thickness, s.chrome, 64, 14, !gap);
  link.rotation.y = yaw;
  if (gap) {
    // Flush cut ends instead of spherical caps. The thin parting line remains visible.
    for (const t of [0,1]) {
      const point = path.getPoint(t).applyQuaternion(link.quaternion);
      const normal = path.getTangent(t).multiplyScalar(t ? 1 : -1).applyQuaternion(link.quaternion);
      const end = s.turned('wire end',[[0,.003],[thickness-.003,.003],[thickness-.001,.002],
        [thickness,0],[thickness,-.001]],s.satin,point.x,point.y,point.z,'z',14);
      end.quaternion.setFromUnitVectors(new s.T.Vector3(0,0,1),normal);
    }
  }
}

// A split ring is one continuous strip, just under two turns, with two exposed cut ends.
function splitRing(s,title) {
  const { T, add, chrome } = s;
  oval(s, 'connector', .205, .492, .201, .022, -.09);
  oval(s, 'chain link', .432, .764, .291, .025, Math.PI/2 - .065);
  const vertices = [], normals = [], uvs = [], indices = [];
  const small = /ミニ|ちっちゃ|プチ|mini|미니/i.test(title);
  const large = /ビッグ|でか|大きな|대형|big/i.test(title);
  const steps = 220, sides = 20, radius = small ? .458 : large ? .562 : .535;
  const breadth = small ? .041 : .05, thickness = .0315;
  const bend = 1.95*tau, height = radius+.655;
  const power = (v,k) => Math.sign(v)*Math.pow(Math.abs(v),k);
  // Rolled flat wire has broader faces than round stock. Taper the last few hundredths
  // at the split and lift the two entry lips away from their neighbouring turn.
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, a = .42 + t * bend;
    const c = Math.cos(a), sn = Math.sin(a);
    const end = Math.min(i,steps-i);
    const taper = end === 0 ? .785 : end === 1 ? .976 : 1;
    const tip = Math.pow(Math.max(0,1-end/7),2);
    const direction = i < steps/2 ? -1 : 1;
    for (let j = 0; j < sides; j++) {
      const b = tau * j / sides, u = Math.cos(b), v = Math.sin(b);
      const r = radius + breadth * power(u,.72) * taper;
      vertices.push(r*c, height + r*sn, (t-.5)*.127 + direction*tip*.013 + thickness*power(v,.72)*taper);
      const radial = power(u,1.28)/breadth, axial = power(v,1.28)/thickness;
      const tangent = direction*(end === 0 ? 1.03 : end === 1 ? .24 : 0)/breadth - .127*axial/(r*bend);
      const n = new T.Vector3(radial*c-tangent*sn,radial*sn+tangent*c,axial).normalize();
      normals.push(n.x,n.y,n.z);
      uvs.push(t,j/sides);
      if (!i) continue;
      const k = (i-1)*sides + j, h = (i-1)*sides + (j+1)%sides;
      indices.push(k,k+sides,h,h,k+sides,h+sides);
    }
  }
  for (const i of [0, steps]) {
    const a = .42 + i/steps*bend, sign = i ? 1 : -1;
    const first = vertices.length / 3;
    for (let j = 0; j < sides; j++) {
      const k = (i*sides+j)*3;
      vertices.push(vertices[k],vertices[k+1],vertices[k+2]);
      normals.push(-sign*Math.sin(a),sign*Math.cos(a),0);
      uvs.push(.5,.5);
      if (j > 1) indices.push(first,first+j-(i?0:1),first+j-(i?1:0));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(indices);
  add('double split ring',g,chrome);
}

function beadChain(s) {
  const { T, curve, wire, turned, add, chrome, satin, dark } = s;
  const chain = curve([[0,1.726,0],[.275,1.64,.015],[.404,1.32,.036],[.35,.874,.023],
    [.19,.411,0],[0,.182,0],[-.19,.411,0],[-.35,.874,-.02],[-.404,1.32,-.022],[-.275,1.64,-.011]], true);
  wire('chain core',chain,.013,dark,224,8,true);
  const bead = new T.SphereGeometry(.055,16,11);
  const count = 26;
  for (let i = 1; i < count-1; i++) {
    const v = chain.getPointAt((i+.5)/count);
    add('chain bead',bead,chrome,v.x,v.y,v.z);
  }
  turned('ball chain coupler',[[0,.156],[.031,.156],[.043,.148],[.051,.116],[.052,.084],
    [.041,.035],[.04,-.035],[.052,-.084],[.051,-.116],[.043,-.148],[.031,-.156],[0,-.156]],
    satin,0,1.72,0,'x');
  for (const side of [-1,1]) {
    add('coupler crimp',new T.TorusGeometry(.047,.006,8,24),chrome,side*.126,1.72,0,'x');
  }
  wire('coupler slit',curve([[-.137,1.72,.047],[-.084,1.72,.052],[0,1.72,.04],
    [.084,1.72,.052],[.137,1.72,.047]]),.0045,dark,24,6);
}

function swivel(s) {
  oval(s,'swivel eye',.205,.427,.213,.032,0);
  s.turned('swivel',[[0,.092],[.067,.092],[.08,.089],[.092,.079],[.099,.065],[.099,.023],
    [.097,.016],[.09,.009],[.071,.002],[.056,0],[0,0]],s.satin,0,.387,0,'y');
  s.turned('swivel spindle',[[0,.067],[.051,.067],[.051,-.032],[.038,-.039],[0,-.039]],
    s.springSteel,0,.49,0,'y');
  s.turned('swivel washer',[[.049,.009],[.079,.009],[.084,.005],[.084,-.004],[.079,-.008],
    [.049,-.008],[.049,.009]],s.dark,0,.489,0,'y');
  s.turned('upper collar',[[0,.045],[.071,.045],[.081,.042],[.087,.035],[.087,-.024],
    [.082,-.033],[.069,-.038],[0,-.038]],s.chrome,0,.54,0,'y');
  s.band('lower collar',.451,.098,.005);
  s.band('swivel channel',.422,.097,.003,s.dark);
  s.band('neck crimp',.531,.086,.0036,s.satin);
}

function hook(s,carabiner) {
  const { T, add, turned, chrome, satin, dark } = s;
  swivel(s);
  const shape = new T.Shape();
  shape.moveTo(.28,1.22);
  shape.bezierCurveTo(.32,1.56,.154,1.72,-.067,1.66);
  shape.bezierCurveTo(-.397,1.572,-.224,.97,-.083,.745);
  shape.quadraticCurveTo(-.017,.65,.054,.721);
  shape.lineTo(.126,.805);
  shape.lineTo(.208,.765);
  shape.quadraticCurveTo(.141,.563,-.016,.572);
  shape.bezierCurveTo(-.204,.579,-.403,1.19,-.35,1.475);
  shape.bezierCurveTo(-.288,1.945,.445,1.955,.37,1.209);
  shape.lineTo(.319,1.185);
  shape.closePath();
  const depth = .086, bevelThickness = .024;
  add('snap hook', new T.ExtrudeGeometry(shape, { depth, curveSegments:24,
    bevelSize:.017, bevelThickness, bevelSegments:5 }),chrome,0,0,-depth/2);
  const gate = new T.Shape();
  gate.moveTo(.11,.749);
  gate.lineTo(.275,1.217);
  gate.quadraticCurveTo(.285,1.23,.307,1.197);
  gate.lineTo(.322,1.18);
  if (!carabiner) {
    gate.lineTo(.26,.99);
    gate.quadraticCurveTo(.252,.977,.27,.971);
    gate.lineTo(.369,.938);
    gate.quadraticCurveTo(.401,.928,.394,.899);
    gate.quadraticCurveTo(.386,.87,.361,.878);
    gate.lineTo(.248,.891);
    gate.quadraticCurveTo(.229,.893,.224,.875);
  }
  gate.lineTo(.181,.741);
  gate.quadraticCurveTo(.138,.69,.11,.749);
  s.stamp(carabiner ? 'spring gate' : 'thumb gate',gate,.091,.009,satin,0,0,0);
  if (carabiner) {
    // A knurled lock sleeve follows the straight gate's own axis.
    const barrel = turned('locking barrel',[[0,.109],[.055,.109],[.066,.1],[.068,.094],
      [.068,-.095],[.059,-.106],[0,-.106]],s.springSteel,.242,1.006,0,'y');
    barrel.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(.32,.947,0).normalize());
    const ridge = new T.TorusGeometry(.068,.0036,6,24);
    for (let i=-4;i<=4;i++) {
      const rib = add('grip ring',ridge,i%2===0?chrome:satin);
      rib.quaternion.copy(barrel.quaternion);
      rib.position.copy(barrel.position);
      rib.translateZ(i*.021);
    }
  } else {
    const rib = new T.CylinderGeometry(.005,.005,.088,8);
    for (let i=0; i<4; i++) {
      add('thumb grip',rib,chrome,.301+.019*i,.973-.006*i,0).rotation.x = Math.PI/2;
    }
  }
  turned('hinge pin',[[0,.082],[.014,.082],[.02,.088],[.033,.087],[.042,.081],[.044,.07],
    [.036,.064],[.029,.06],[.029,-.06],[.036,-.064],[.044,-.07],[.042,-.081],
    [.033,-.087],[.02,-.088],[.014,-.082],[0,-.082]],chrome,.158,.762,0);
  for (const sign of [-1,1]) {
    add('rivet engraving',new T.TorusGeometry(.015,.0026,8,24),dark,.158,.762,.083*sign);
  }
}

function strap(s,p,title) {
  const { T, curve, wire, surface, satin, dark, turned, band } = s;
  swivel(s);
  const wide = /ネック|ショルダー|ハンド|リスト|ネーム|넥스트랩|손목|neck|wrist/i.test(title);
  const cord = surface(wide ? p.accent || 0x66627c : 0x37363f,.03,.76);
  const trim = surface(wide ? p.second || 0xf4e9cf : 0x64626e,.05,.65);
  const path = curve([[-.045,.672,0],[-.11,.91,.038],[-.245,1.42,.027],
    [-.183,1.694,.014],[.012,1.774,0],[.209,1.652,-.017],[.244,1.399,-.043],
    [.114,.9,-.03],[.045,.672,0]]);
  const body = wire('woven loop',path,wide ? .067 : .033,cord,168,14);
  if (wide) body.scale.z = .35;
  for (const sign of [-1,1]) {
    const edge = [];
    for (let i = 0; i <= 132; i++) {
      const t=i/132, v=path.getPointAt(t), d=path.getTangentAt(t);
      const phase = wide ? 0 : t * tau * 12;
      const r = sign * (wide ? .053 : .032) * Math.cos(phase);
      edge.push([v.x + d.y*r,v.y - d.x*r,wide ? v.z*.35+.014 : v.z+sign*.032*Math.sin(phase)]);
    }
    wire('woven trim',curve(edge),wide ? .006 : .0045,trim,160,6);
  }
  const r = wide ? .135 : .099;
  turned('cord sleeve',[[0,.173],[r-.012,.173],[r,.157],[r,.061],[.09,.03],[.078,0],[0,0]],
    satin,0,.543,0,'y');
  band('sleeve rim',.692,r,.008);
  band('crimp',.664,r,.005,dark);
}

// IKEBUKURO fan series, ordered by catalogue number. These are the median enamel
// colours on the upper clasps, not the generally stronger inks of the printed bows.
const fanFinishes = ['#a5c3f3','#b6bec7','#feb604','#afea6d','#cfa5ee','#fed842','#84d7fc','#fdbbc6'];

function heartClasp(s, finish) {
  const { T, surface, stamp, turned, group } = s;
  const paint = surface(finish,.105,.294);
  const polished = surface(finish,.15,.222);
  const shade = surface(new T.Color(finish).multiplyScalar(.37),.31,.415);
  group.userData.finish = finish;
  const colored = {...s, chrome:polished, satin:paint};
  oval(colored,'jump ring',0,.247,.255,.02,Math.PI/2-.098,.1);
  oval(colored,'swivel eye',.174,.523,.407,.032,0);

  // Map measured outlines in the common 768 px reference frame to a 1.40-high clasp.
  // The heart's opening is real negative space bounded by two independent castings.
  const k = 1.4 / 283;
  const xy = (...values) => values.map((v,i) => k * (i%2 ? 310-v : v-383));
  const crown = new T.Shape();
  crown.moveTo(...xy(349,214));
  crown.quadraticCurveTo(...xy(354,199,364,199));
  crown.lineTo(...xy(402,199));
  crown.quadraticCurveTo(...xy(412,199,417,214));
  crown.closePath();
  stamp('swivel bridge',crown,.103,.013,paint,0,0,0);
  turned('swivel post',[[0,.103],[.044,.103],[.067,.092],[.076,.067],[.076,.033],[.064,.027],
    [.046,.027],[.046,-.085],[.058,-.086],[.062,-.095],[.062,-.124],[.053,-.132],[0,-.132]],
    polished,0,.538,0,'y');
  s.band('bearing seam',.563,.064,.004,shade);
  s.band('post seam',.455,.054,.004,shade);

  const frame = new T.Shape();
  frame.moveTo(...xy(454,109));
  frame.bezierCurveTo(...xy(472,68,456,31,418,30));
  frame.quadraticCurveTo(...xy(400,30,383,44));
  frame.bezierCurveTo(...xy(355,17,300,31,304,77));
  frame.bezierCurveTo(...xy(307,111,345,163,377,181));
  frame.quadraticCurveTo(...xy(385,186,396,178));
  frame.lineTo(...xy(409,165));
  frame.bezierCurveTo(...xy(418,153,405,142,396,154));
  frame.quadraticCurveTo(...xy(384,173,377,166));
  frame.bezierCurveTo(...xy(353,148,320,103,319,76));
  frame.bezierCurveTo(...xy(316,45,358,35,382,63));
  frame.quadraticCurveTo(...xy(383,64,386,61));
  frame.bezierCurveTo(...xy(409,36,448,45,448,75));
  frame.quadraticCurveTo(...xy(448,82,446,86));
  frame.lineTo(...xy(453,94));
  frame.lineTo(...xy(450,104));
  frame.closePath();
  const body = stamp('open heart frame',frame,.106,.017,paint,0,0,0,'z',16);
  body.geometry.computeBoundingBox();
  body.geometry.translate(0,1.4-body.geometry.boundingBox.max.y,0);

  const gate = new T.Shape();
  gate.moveTo(...xy(443,95));
  gate.bezierCurveTo(...xy(436,113,421,136,405,149));
  gate.bezierCurveTo(...xy(394,149,385,161,394,172));
  gate.quadraticCurveTo(...xy(400,180,411,170));
  gate.bezierCurveTo(...xy(429,155,445,130,450,116));
  gate.lineTo(...xy(443,108));
  gate.lineTo(...xy(446,98));
  gate.closePath();
  stamp('heart spring gate',gate,.123,.013,polished,0,0,0,'z',14);
  const [x,y] = xy(404,160);
  turned('pivot bushing',[[0,.064],[.037,.064],[.042,.06],[.042,-.06],[.037,-.064],[0,-.064]],
    shade,x,y,0);
  turned('hinge pin',[[0,.069],[.029,.069],[.035,.065],[.035,-.065],[.029,-.069],[0,-.069]],
    polished,x,y,0);
}

export function makeHardware(T, p) {
  const s = studio(T, p, 'hardware');
  const title = [p.jp, p.name].filter(Boolean).join(' ');
  const finish = fanFinishes[p.n - 2064]??(p.gear?.type==='heart'?p.gear.tint:null);
  if (finish) {
    heartClasp(s, finish);
    return s.group;
  }
  oval(s,'jump ring',0,.274,.258,.021,Math.PI/2,.096);
  if(p.gear?.type==='ring')splitRing(s,title);
  else if(p.gear?.type==='hook')hook(s,false);
  else if (/ストラップ|ストラッピ|스트랩|strap|lanyard/i.test(title)) strap(s,p,title);
  else if (/ボールチェーン|ボールチェイン|玉鎖|볼체인|군번줄|ball.?chain|bead/i.test(title)
    || /マスコット|ぬいぐるみ|봉제|인형|mascot|plush/i.test(title+' '+p.kind)) beadChain(s);
  else if (/ナスカン|カニカン|カラビナ|フック|チャーム|후크|카라비너|참 장식|carabiner|clasp|charm/i.test(title))
    hook(s,/カラビナ|카라비너|carabiner/i.test(title));
  else splitRing(s,title);
  return s.group;
}
