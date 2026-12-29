const el = (tag, cls, text = '') => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
const areaOf = (cells) => {
  if (!cells.length) return [1, 1];
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const [x, , z] of cells) {
    if (x < x0) x0 = x; if (x > x1) x1 = x;
    if (z < z0) z0 = z; if (z > z1) z1 = z;
  }
  return [Math.max(1, x1 - x0 + 1), Math.max(1, z1 - z0 + 1)];
};
const toMap = (cells) => new Map(cells.map((c) => [`${c[0]},${c[1]},${c[2]}`, `${c[3]}|${c[4] ?? ''}`]));
const diffMaps = (prev, next) => {
  let add = 0, mod = 0, del = 0;
  for (const [k, v] of next) prev.has(k) ? prev.get(k) !== v && mod++ : add++;
  for (const k of prev.keys()) if (!next.has(k)) del++;
  return { add, mod, del };
};

export function createLivePreview({ host, scene, demo = false }) {
  let manual = false
  let disposed = false, paused = false, view = null, voxel = null, home = null, queued = null;
  let shownCells = [], prevMap = new Map(), seenVer = null, pending = null;
  let state = 'extracting', title = '실시간 설계 초안', meta = {}, delta = { add: 0, mod: 0, del: 0 };
  const root = el('div', 'live-root');
  const head = el('div', 'live-head');
  const titleEl = el('strong', 'live-title', title);
  const badgeEl = el('span', 'live-badge', '초안 대기');
  head.append(titleEl, badgeEl);
  const demoEl = demo ? el('div', 'live-demo', '시연용 예시 주택입니다. 입력한 영상을 복원한 결과가 아닙니다.') : null;
  const statusEl = el('div', 'live-status');
  const statsEl = el('div', 'live-stats');
  const controls = el('div', 'live-controls');
  const pauseBtn = el('button', 'live-btn live-pause', '일시정지');
  const fitBtn = el('button', 'live-btn live-fit', '자동 맞춤');
  const resetBtn = el('button', 'live-btn live-reset', '시점 복원');
  pauseBtn.type = fitBtn.type = resetBtn.type = 'button';
  controls.append(pauseBtn, fitBtn, resetBtn);
  const stage = el('div', 'live-stage');
  const emptyEl = el('div', 'live-empty', '아직 실시간 초안이 도착하지 않았습니다. 분석이 진행되면 변경 내용이 표시됩니다.');
  stage.append(emptyEl);
  const hintEl = el('div', 'live-hint', '드래그로 회전 · 휠/핀치로 확대 · 갱신 중에도 현재 시점이 유지됩니다.');
  root.append(head, ...(demoEl ? [demoEl] : []), statusEl, statsEl, controls, stage, hintEl);
  host.replaceChildren(root);

  const syncUI = () => {
    const isReview = state === 'review', hasView = Boolean(view);
    titleEl.textContent = title;
    badgeEl.textContent = isReview ? '검수 단계' : hasView ? '초안 작성 중' : '초안 대기';
    badgeEl.className = `live-badge ${isReview ? 'live-badge-review' : 'live-badge-draft'}`;
    const info = [meta.attempt != null && `시도 ${meta.attempt}회`, meta.commands > 0 && `명령 ${meta.commands}건`].filter(Boolean).join(' · ');
    if (!hasView) {
      statusEl.textContent = isReview ? '검수 단계로 전환되었으나 아직 도착한 초안이 없습니다.' : '실시간 초안 도착을 기다리는 중입니다.';
    } else if (paused) {
      statusEl.textContent = pending
        ? `일시정지됨 · 최신 ${pending.cells.length}칸 대기 중${info ? ` (${info})` : ''}`
        : `일시정지됨 · 중간 결과를 고정했습니다${info ? ` (${info})` : ''}`;
    } else {
      statusEl.textContent = `${isReview ? '검수 전환됨 · 초안 확인 가능' : '실시간 초안 반영 중'}${info ? ` · ${info}` : ''}`;
    }
    const latest = pending ? pending.cells.length : shownCells.length;
    statsEl.textContent = `최신 ${latest}칸${pending ? ` (표시 ${shownCells.length}칸)` : ''} · 추가 ${delta.add} · 수정 ${delta.mod} · 삭제 ${delta.del}`;
    pauseBtn.textContent = paused ? (pending ? '최신 따라잡기' : '재개') : '일시정지';
    pauseBtn.disabled = !hasView;
    fitBtn.disabled = !voxel || !shownCells.length;
    resetBtn.disabled = !voxel || !home;
  };

  const onReady = (v) => {
    if (disposed) return;
    voxel = v;
    home = { yaw: v.yaw, pitch: v.pitch, dist: v.dist };
    if (queued) { const c = queued; queued = null; voxel.set(c, { area: areaOf(c), base: 0 }); }
    syncUI();
  };

  const applyPreview = (p) => {
    const cells = p.cells, nextMap = toMap(cells);
    delta = diffMaps(prevMap, nextMap);
    prevMap = nextMap;
    shownCells = cells;
    meta = { commands: p.commands, attempt: p.attempt };
    if (!view) {
      if (!cells.length) return;
      view = scene({ title, cells });
      for (const event of ['pointerdown','wheel']) view.addEventListener(event, () => { manual = true }, { passive: true })
      emptyEl.hidden = true;
      stage.append(view);
      view.voxel ? onReady(view.voxel) : (view.ready = onReady);
    } else if (voxel) {
      voxel.set(cells, { area: areaOf(cells), base: 0 });
      if (!manual) voxel.fit(cells);
    } else {
      queued = cells;
    }
  };

  pauseBtn.addEventListener('click', () => {
    if (disposed || !view) return;
    paused = !paused;
    if (!paused && pending) { const next = pending; pending = null; applyPreview(next); }
    syncUI();
  });
  fitBtn.addEventListener('click', () => { if (!disposed && voxel && shownCells.length) voxel.fit(shownCells); });
  resetBtn.addEventListener('click', () => {
    if (disposed || !voxel || !home) return;
    manual = false; voxel.yaw = home.yaw; voxel.pitch = home.pitch; voxel.fit(shownCells); voxel.draw();
  });

  syncUI();
  return {
    update(order) {
      if (disposed || !order) return;
      if (order.state) state = order.state;
      if (order.source?.title) title = order.source.title;
      const p = order.preview;
      if (p && Array.isArray(p.cells) && p.version !== seenVer) {
        seenVer = p.version;
        if (paused && view) pending = p;
        else applyPreview(p);
      }
      syncUI();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (view) view.ready = null;
      view = voxel = home = queued = pending = null;
      shownCells = []; prevMap.clear(); host.replaceChildren();
    },
  };
}
