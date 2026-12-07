// 톱니 열의 동역학 모의실험. 시간표대로 각도를 정하는 대신, 힘과 접촉으로 움직임을 만들어 낸다.
//  - 태엽이 태엽통을 민다 → 이가 맞닿은 톱니만 다음 톱니를 민다(이 사이에는 약간의 유격이 있다)
//  - 이스케이프 휠은 팔레트에 걸려 있다. 밸런스가 돌아오며 포크를 밀면 먼저 살짝 뒤로 밀렸다가(후퇴) 풀리고,
//    풀려 나가는 동안 포크를 거쳐 밸런스를 민다(충격). 충격은 상수 힘이 아니라 접촉 제약으로 풀어서 에너지가 새로 생기지 않는다
//  - 밸런스는 헤어스프링에 매달린 진동자로 적분한다. 태엽 힘을 끊으면 잦아들어 멈추고, 멈춘 뒤에는 흔들어 줘야 다시 간다
// 이스케이프·충격·대칭 반복 풀이 부분은 Gemini 가 검토하고 다시 짠 것을 수치로 확인한 뒤 받아들였다(초당 8박자, 진폭 약 3.6rad).
// 좌표 q 는 각 톱니의 회전을 "이스케이프 휠 각도"로 환산한 값이다. 잇수와 축 위치는 watch-kinematics.mjs 의 재구성 값이다.
import { TRAIN } from "./watch-kinematics.mjs?v=7";
const DEFAULT_RATIOS = TRAIN.map((_, i) =>
  TRAIN.slice(i + 1).reduce(
    (r, g, k) => (r * TRAIN[i + k].teeth) / g.pinionTeeth,
    1,
  ),
);
const DEFAULT_MASS = [0.008, 0.01, 0.014, 0.02, 0.033];
const DEFAULT_SLACK = [0.012, 0.01, 0.008, 0.006];

export function createTrainSim(opt = {}) {
  for(const [key,value] of Object.entries(opt)){
    if(Array.isArray(value)){if(value.some(v=>!Number.isFinite(v)||v<=0))throw new RangeError(key);if(value.length!==(key==='slack'?4:5))throw new RangeError(key);}
    else if(!Number.isFinite(value))throw new RangeError(key);
  }
  for(const key of ['step','maxSteps','freq','Q','balanceInertia','escapeTeeth','force','forkMax'])if(opt[key]!==undefined&&opt[key]<=0)throw new RangeError(key);
  if(opt.trainDamping!==undefined&&opt.trainDamping<0)throw new RangeError('trainDamping');
  if(opt.maxSteps!==undefined&&(!Number.isInteger(opt.maxSteps)||opt.maxSteps>1000000))throw new RangeError('maxSteps');
  if(opt.step!==undefined&&(opt.step>1/1000||opt.step<1e-7))throw new RangeError('step');
  if(opt.efficiency!==undefined&&(opt.efficiency<=0||opt.efficiency>1))throw new RangeError('efficiency');

  const n = 5;
  const e = n - 1;
  const H = opt.step ?? 1 / 4000;
  const INV_H = 1 / H;
  const MAX_STEPS = opt.maxSteps ?? 20000;
  const FREQ = opt.freq ?? 4;
  const W0 = 2 * Math.PI * FREQ;
  const W02 = W0 * W0;
  const QF = opt.Q ?? 26;
  const DAMP_BAL = W0 / QF;
  const I_BAL = opt.balanceInertia ?? 0.35;
  const INV_IBAL = 1 / I_BAL;
  const TEETH_E = opt.escapeTeeth ?? 15;
  const STEP = Math.PI / TEETH_E;
  const FORCE = opt.force ?? 2600;
  const DAMP_TRAIN = Math.exp(-H * (opt.trainDamping ?? 6));
  const FORK_MAX = opt.forkMax ?? 0.105;
  const TH_UNLOCK = 0.48;
  const TH_IMP0 = -0.3;
  const TH_IMP1 = 0.24;
  const INV_UNLOCK_SPAN = 1 / (TH_UNLOCK + TH_IMP0);
  const U_START = 0.04;
  const U_DROP = 0.82;
  const DQ_IMP = (U_DROP - U_START) * STEP;
  const G = DQ_IMP / (TH_IMP1 - TH_IMP0);
  const ETA = opt.efficiency ?? 0.8;
  const RECOIL = 0.04;
  const ratios = opt.ratios ?? DEFAULT_RATIOS;
  const mass = Float64Array.from(opt.mass ?? DEFAULT_MASS);
  const slack = Float64Array.from(opt.slack ?? DEFAULT_SLACK);
  const invM = new Float64Array(n);
  for (let i = 0; i < n; i++) invM[i] = 1 / mass[i];
  const wA = new Float64Array(n - 1);
  const wB = new Float64Array(n - 1);
  const kPair = new Float64Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    const sum = invM[i] + invM[i + 1];
    wA[i] = invM[i] / sum;
    wB[i] = invM[i + 1] / sum;
    kPair[i] = 1 / sum;
  }
  const invMe = invM[e];
  const wImp = invMe + ETA * G * G * INV_IBAL;
  const invWImp = 1 / wImp;
  const etaGInvIBal = ETA * G * INV_IBAL;
  const q = new Float64Array(n);
  const v = new Float64Array(n);
  const outGaps = new Float64Array(n - 1);
  const state = {
    bal: opt.bal ?? opt.kick ?? 0.65, // 처음에는 살짝 흔들린 상태에서 시작한다
    balV: opt.balV ?? 0,
    fork: -FORK_MAX,
    lock: STEP,
    beats: 0,
    power: opt.power ?? 1,
  };
  let side = -1, unlockArmed=0, pendingBeat=false;
  let impActive = 0;
  let impDir = 1;
  let qImp0 = 0;
  let lockForce = 0;
  let acc = 0, barrelLimit=Infinity;
  function constrainBarrel(){if(q[0]>barrelLimit){q[0]=barrelLimit;if(v[0]>0)v[0]=0;}if(q[0]<0){q[0]=0;if(v[0]<0)v[0]=0;}}
  function solvePair(i, rest) {
    const a = i;
    const b = i + 1;
    const g = q[a] - q[b];
    if (g > 0) {
      q[a] -= g * wA[i];
      q[b] += g * wB[i];
      const rv = v[a] - v[b];
      if (rv > 0) {
        const j = (1 + (rv > 10 ? rest : 0)) * rv * kPair[i];
        v[a] -= j * invM[a];
        v[b] += j * invM[b];
      }
    } else if (g < -slack[i]) {
      const d = -slack[i] - g;
      q[a] += d * wA[i];
      q[b] -= d * wB[i];
      const rv = v[b] - v[a];
      if (rv > 0) {
        const j = (1 + (rv > 10 ? rest : 0)) * rv * kPair[i];
        v[a] += j * invM[a];
        v[b] -= j * invM[b];
      }
    }
  }
  function sub() {
    v[0] += H * FORCE * state.power * invM[0];
    for (let i = 0; i < n; i++) v[i] *= DAMP_TRAIN;
    const bDir = state.balV >= 0 ? 1 : -1;
    const p = bDir * state.bal;
    if(side===-bDir&&p<=-TH_UNLOCK)unlockArmed=bDir;
    if(unlockArmed&&unlockArmed!==bDir)unlockArmed=0;
    let tauDraw = 0;
    let recoilActive = 0;
    let recoilTarget = state.lock;
    if (
      !impActive &&
      !pendingBeat &&
      side === -bDir &&
      unlockArmed===bDir &&
      Math.abs(state.balV) > 0.5 &&
      state.lock - q[e] < STEP * 0.25
    ) {
      if (p >= -TH_UNLOCK && p < TH_IMP0) {
        const frac = (p + TH_UNLOCK) * INV_UNLOCK_SPAN;
        tauDraw = -bDir * (RECOIL * STEP * INV_UNLOCK_SPAN) * lockForce;
        recoilActive = 1;
        recoilTarget = state.lock - RECOIL * STEP * frac;
        state.fork = -bDir * FORK_MAX * (1 - 0.25 * frac);
      } else if (p >= TH_IMP0 && p < TH_IMP1) {
        state.lock += STEP;
        side = bDir;
        pendingBeat=true;unlockArmed=0;
        impActive = 1;
        impDir = bDir;
        qImp0 = state.lock - STEP + U_START * STEP;
      }
    }
    state.balV +=
      H * (-W02 * state.bal - DAMP_BAL * state.balV + tauDraw * INV_IBAL);
    state.bal += H * state.balV;
    for (let i = 0; i < n; i++) q[i] += H * v[i];
    if (impActive) {
      const pNow = impDir * state.bal;
      const qRel = q[e] - qImp0;
      if (impDir * state.balV <= 0 || pNow > TH_IMP1 || qRel >= DQ_IMP) {
        impActive = 0;
        state.fork = side * FORK_MAX;
      } else {
        const qPal = G * (pNow - TH_IMP0);
        const c = qRel - qPal;
        if (c > 0) {
          q[e] -= c; // Position stabilization never changes spring potential energy.
          const vRel = v[e] - G * impDir * state.balV;
          if (vRel > 0) {
            const j = vRel * invWImp;
            v[e] -= j * invMe;
            state.balV += impDir * j * etaGInvIBal;
          }
        }
        const uImp = qRel <= 0 ? 0 : qRel >= DQ_IMP ? 1 : qRel / DQ_IMP;
        state.fork = impDir * FORK_MAX * (-0.75 + 1.75 * uImp);
      }
    } else if (!recoilActive) {
      state.fork = side * FORK_MAX;
    }
    const lockBound = recoilActive ? recoilTarget : state.lock;
    let jLock = 0;
    for (let pass = 0; pass < 3; pass++) {
      const rest = pass === 0 ? 0.15 : 0;
      for (let i = 0; i < e; i++) solvePair(i, rest);
      if (q[e] > lockBound) {
        q[e] = lockBound;
        if (v[e] > 0) {
          const eRest = pass === 0 && !recoilActive && v[e] > 8 ? 0.22 : 0;
          jLock += mass[e] * (1 + eRest) * v[e];
          v[e] = -eRest * v[e];
        }
      }
      for (let i = e - 1; i >= 0; i--) solvePair(i, rest);
      constrainBarrel();
    }
    if (q[e] > lockBound) {q[e]=lockBound;if(v[e]>0){jLock+=mass[e]*v[e];v[e]=0;}}
    if(pendingBeat&&q[e]>=state.lock-STEP*(1-U_DROP)){state.beats++;pendingBeat=false;}
    lockForce += (1-Math.exp(-H/.00154)) * (jLock * INV_H - lockForce);
  }
  return {
    state,
    energy(){let E=.5*I_BAL*(state.balV**2+W02*state.bal**2);for(let i=0;i<n;i++)E+=.5*mass[i]*v[i]**2;return E;},
    advance(dt, speed = 1) {
      if(!Number.isFinite(dt)||!Number.isFinite(speed))throw new RangeError('Invalid elapsed time');
      if (dt <= 0 || speed <= 0) return 0;
      acc = Math.min((MAX_STEPS+1)*H,acc+dt*speed);
      let steps = Math.floor(acc * INV_H);
      if (steps > MAX_STEPS) {
        steps = MAX_STEPS;
        acc = 0;
      } else {
        acc -= steps * H;
      }
      for (let s = 0; s < steps; s++) sub();
      return steps;
    },
    // 화면에 쓸 각도. 이와 골이 맞물리는 위상은 watch-kinematics 와 같은 식이고, 거기에 유격만큼의 어긋남을 더한다
    angles() {
      const out = { [TRAIN[0].id]: q[0] / ratios[0] };
      let dir = 1;
      for (let i = 1; i < n; i++) {
        const a = TRAIN[i - 1],
          b = TRAIN[i],
          phi = Math.atan2(b.y - a.y, b.x - a.x);
        dir = -dir;
        out[b.id] =
          phi +
          Math.PI -
          Math.PI / b.pinionTeeth +
          (a.teeth / b.pinionTeeth) * (phi - out[a.id]) +
          (dir * (q[i] - q[i - 1])) / ratios[i];
      }
      return out;
    },
    gaps() {
      for (let i = 0; i < e; i++) outGaps[i] = q[i] - q[i + 1];
      return Array.from(outGaps);
    },
    escape: () => q[e],
    escapeInfo() {
      return {
        q: q[e],
        v: v[e],
        lock: state.lock,
        u: (q[e] - (state.lock - STEP)) / STEP,
        fork: state.fork,
        impActive: impActive === 1,
        lockForce,
      };
    },
    setBarrelLimit(angle){if(!Number.isFinite(angle)||angle<0)throw new RangeError("Invalid barrel limit");barrelLimit=angle*ratios[0];constrainBarrel();},
    setPower(p) {
      if(!Number.isFinite(p))throw new RangeError("Invalid power");
      state.power = p > 0 ? +p : 0;
    },
    // 시계를 흔들어 밸런스를 튕겨 준다. x 는 진폭(rad)에 해당하는 세기
    kick(x = 0.5) {
      if(!Number.isFinite(x))throw new RangeError("Invalid kick");
      state.balV += x * W0;
    },
  };
}
