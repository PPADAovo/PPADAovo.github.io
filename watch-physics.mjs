// 톱니 열의 동역학 모의실험. 시간표대로 각도를 정하는 대신, 힘과 접촉으로 움직임을 만들어 낸다.
//  - 태엽이 태엽통을 민다 → 이가 맞닿은 톱니만 다음 톱니를 민다(이 사이에는 약간의 유격이 있다)
//  - 이스케이프 휠은 팔레트에 걸려 멈춰 있다가, 밸런스가 가운데를 지나며 포크를 넘길 때만 반 이(12도)씩 풀린다
//  - 풀리는 동안 이스케이프 휠이 밸런스를 밀어 주고(충격), 밸런스는 헤어스프링에 매달린 진동자로 적분한다
// 그래서 처음에는 유격이 차례로 메워지고, 밸런스 진폭이 점점 커지며, 태엽 힘을 끊으면 서서히 멈춘다.
// 좌표 q 는 각 톱니의 회전을 "이스케이프 휠 각도"로 환산한 값이다(톱니비를 곱한 값). 잇수는 watch-kinematics.mjs 의 재구성 값이다.
import { TRAIN } from "./watch-kinematics.mjs";
const PI = Math.PI,
  TAU = 2 * PI,
  STEP = PI / 15; // 이스케이프 휠 15잇수: 한 박자에 반 이
export function createTrainSim(opt = {}) {
  const n = TRAIN.length,
    R = new Array(n).fill(1);
  for (let i = n - 2; i >= 0; i--)
    R[i] = (R[i + 1] * TRAIN[i].teeth) / TRAIN[i + 1].pinionTeeth;
  const mass = [0.25, 0.3, 0.4, 0.6, 1],
    q = new Float64Array(n),
    v = new Float64Array(n),
    slack = [];
  // 유격: 받는 쪽 피니언 이 간격의 6%
  for (let i = 0; i < n - 1; i++)
    slack[i] = 0.06 * (TAU / TRAIN[i + 1].pinionTeeth) * R[i + 1];
  // 처음 상태: 모든 이가 떨어져 있다(유격만큼 물러나 있다)
  let back = 0;
  for (let i = n - 2; i >= 0; i--) {
    back += Math.min(slack[i], STEP * (2 + (n - 2 - i) * 1.5));
    q[i] = -back;
    slack[i] = Math.min(slack[i], STEP * (2 + (n - 2 - i) * 1.5));
  }
  q[n - 1] = -STEP * 0.6;
  const H = 1 / 4000,
    W0 = TAU * 4, // 밸런스 고유 진동수 4Hz → 초당 8박자
    QF = opt.quality ?? 26,
    FORCE = opt.force ?? 2600,
    KIMP = opt.impulse ?? 520;
  const s = {
    lock: 0,
    power: 1,
    bal: opt.kick ?? 0.4,
    balV: 0,
    side: 1,
    fork: 0.11,
    dir: 1,
    beats: 0,
    time: 0,
    carry: 0,
  };
  function sub() {
    const e = n - 1;
    v[0] += (H * FORCE * s.power) / mass[0];
    for (let i = 0; i < n; i++) v[i] *= 1 - H * 6;
    // 충격: 풀려 나가는 구간의 가운데에서 이스케이프 휠이 밸런스를 민다
    const u = (q[e] - (s.lock - STEP)) / STEP;
    let imp = 0;
    if (u > 0.12 && u < 0.88 && v[e] > 0) {
      imp = s.dir * KIMP;
      v[e] -= H * KIMP * 0.9;
    }
    const prev = s.bal;
    s.balV += H * (-W0 * W0 * s.bal - (W0 / QF) * s.balV + imp);
    s.bal += H * s.balV;
    for (let i = 0; i < n; i++) q[i] += H * v[i];
    // 밸런스가 가운데를 지나면 포크가 넘어가고, 걸려 있던 이가 풀린다
    if (prev * s.bal <= 0 && prev !== s.bal && Math.abs(s.balV) > 0.5) {
      s.side = -s.side;
      if (s.lock - q[e] < STEP * 0.05) {
        s.lock += STEP;
        s.dir = Math.sign(s.balV);
        s.beats++;
      }
    }
    s.fork += (s.side * 0.11 - s.fork) * Math.min(1, H * 900);
    // 접촉 풀기(순차 충격법). 맞닿은 이끼리만 힘을 주고받는다
    for (let it = 0; it < 4; it++) {
      if (q[e] > s.lock) {
        q[e] = s.lock;
        if (v[e] > 0) v[e] = v[e] > 4 ? -0.28 * v[e] : 0;
      }
      for (let i = n - 2; i >= 0; i--) {
        const a = i,
          b = i + 1,
          wa = 1 / mass[a],
          wb = 1 / mass[b],
          g = q[a] - q[b];
        if (g > 0) {
          q[a] -= (g * wa) / (wa + wb);
          q[b] += (g * wb) / (wa + wb);
          const rv = v[a] - v[b];
          if (rv > 0) {
            const j = ((1 + (rv > 6 ? 0.2 : 0)) * rv) / (wa + wb);
            v[a] -= j * wa;
            v[b] += j * wb;
          }
        } else if (g < -slack[i]) {
          const d = -slack[i] - g;
          q[a] += (d * wa) / (wa + wb);
          q[b] -= (d * wb) / (wa + wb);
          const rv = v[b] - v[a];
          if (rv > 0) {
            const j = ((1 + (rv > 6 ? 0.2 : 0)) * rv) / (wa + wb);
            v[a] += j * wa;
            v[b] -= j * wb;
          }
        }
      }
    }
    if (q[e] > s.lock) q[e] = s.lock;
    s.time += H;
  }
  return {
    state: s,
    ratios: R,
    // dt 초만큼 진행한다. speed 는 시간 배율
    advance(dt, speed = 1) {
      s.carry += Math.min(dt, 0.05) * speed;
      let k = Math.min(20000, Math.floor(s.carry / H));
      s.carry -= k * H;
      while (k-- > 0) sub();
    },
    // 화면에 쓸 각도. 맞물림 위상은 watch-kinematics 와 같은 식, 거기에 유격만큼의 어긋남을 더한다
    angles() {
      const out = { [TRAIN[0].id]: q[0] / R[0] };
      let dir = 1;
      for (let i = 1; i < n; i++) {
        const a = TRAIN[i - 1],
          b = TRAIN[i],
          phi = Math.atan2(b.y - a.y, b.x - a.x);
        dir = -dir;
        out[b.id] =
          phi + PI - PI / b.pinionTeeth + (a.teeth / b.pinionTeeth) * (phi - (out[a.id] - 0)) ;
        out[b.id] += (dir * (q[i] - q[i - 1])) / R[i];
      }
      return out;
    },
    gaps: () => Array.from({ length: n - 1 }, (_, i) => q[i] - q[i + 1]),
    escape: () => q[n - 1],
    setPower(p) {
      s.power = p;
    },
    kick(x = 0.5) {
      s.balV += x * W0;
    },
  };
}
