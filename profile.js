(() => {
  const root = document.querySelector('#about .usage');
  if (!root) return;
  const find = selector => root.querySelector(selector);
  const data = window.profileUsage;
  const source = find('.usage-source');
  if (!data?.asOf) {
    source.textContent = '사용량 기록을 불러오지 못했습니다.';
    root.querySelectorAll('button').forEach(button => button.disabled = true);
    return;
  }

  const graph = find('.usage-graph');
  const months = find('.usage-months');
  const scroll = find('.usage-scroll');
  const tip = find('.usage-tip');
  const labels = {claude:'Claude Code', gemini:'Gemini · 일부 요청', gpt:'Codex'};
  const year = Number(data.asOf.slice(0,4));
  const start = Date.UTC(year,0,1);
  const day = 86400000;
  const offset = new Date(start).getUTCDay();
  const count = (Date.UTC(year+1,0,1)-start)/day;
  const week = i => Math.floor((i+offset)/7);
  const weekCount = week(count-1)+1;
  const iso = i => new Date(start+i*day).toISOString().slice(0,10);
  const short = i => iso(i).slice(5).replace('-', '.');
  const lastDay = (Date.parse(data.asOf)-start)/day;
  function revealRecent() {
    scroll.scrollLeft = scroll.scrollWidth*(week(lastDay)+1)/weekCount-scroll.clientWidth+16;
  }
  const number = n => n.toLocaleString('ko-KR');
  function amount(n) {
    const unit = n >= 1e8 ? 1e8 : n >= 1e4 ? 1e4 : 1;
    return (n/unit).toLocaleString('ko-KR',{maximumFractionDigits:1}) +
      (unit === 1e8 ? '억' : unit === 1e4 ? '만' : '');
  }
  let mode = 'daily';
  root.style.setProperty('--weeks', weekCount);
  for (let m=0; m<12; m++) {
    const label = document.createElement('span');
    label.textContent = (m+1)+'월';
    label.style.gridColumn = week((Date.UTC(year,m,1)-start)/day)+1;
    months.append(label);
  }

  function showTip(cell) {
    tip.textContent = cell.getAttribute('aria-label');
    tip.hidden = false;
    const x = cell.offsetLeft + cell.offsetWidth/2 - scroll.scrollLeft;
    const edge = tip.offsetWidth/2;
    tip.style.left = Math.max(edge, Math.min(scroll.clientWidth-edge,x))+'px';
    tip.style.top = cell.offsetTop+'px';
  }
  function hideTip() { tip.hidden = true; }
  graph.addEventListener('pointerover', e => {if (e.target.matches('button')) showTip(e.target)});
  graph.addEventListener('pointerleave', e => {if (e.pointerType === 'mouse') hideTip()});
  graph.addEventListener('click', e => {if (e.target.matches('button')) showTip(e.target)});
  graph.addEventListener('focusin', e => {
    graph.querySelector('[tabindex="0"]').tabIndex = -1;
    e.target.tabIndex = 0;
    showTip(e.target);
  });
  graph.addEventListener('focusout', hideTip);
  scroll.addEventListener('scroll', hideTip);
  graph.addEventListener('keydown', e => {
    if (e.key === 'Escape') return hideTip();
    const step = mode === 'weekly' ? 1 : 7;
    const delta = {ArrowUp:-1, ArrowDown:1, ArrowLeft:-step, ArrowRight:step}[e.key];
    if (!delta) return;
    e.preventDefault();
    const index = Array.prototype.indexOf.call(graph.children,e.target);
    graph.children[index+delta]?.focus();
  });

  function cumulative(days,total) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 100 100');
    svg.setAttribute('preserveAspectRatio','none');
    svg.setAttribute('aria-hidden','true');
    const points = days.map((d,i) => (100*(i+offset+.5)/(weekCount*7))+','+(98-96*d.total/total));
    for (const shape of ['polygon','polyline']) {
      const path = document.createElementNS(svg.namespaceURI,shape);
      const fill = [points[0].split(',')[0]+',100',...points,points.at(-1).split(',')[0]+',100'];
      path.setAttribute('points',(shape === 'polygon' ? fill : points).join(' '));
      svg.append(path);
    }
    return svg;
  }

  function render() {
    hideTip();
    const provider = root.dataset.provider;
    const rows = data[provider] || {};
    const days = [], weeks = [];
    let total = 0, peak = 0, streak = 0, longest = 0, active = 0;
    for (let i=0; i<count && iso(i)<=data.asOf; i++) {
      const value = rows[iso(i)] || 0;
      total += value;
      peak = Math.max(peak,value);
      if (value) active++;
      streak = value ? streak+1 : 0;
      longest = Math.max(longest,streak);
      days.push({value,total,label:iso(i)});
      const group = weeks[week(i)] ||= {value:0,from:i};
      group.value += value;
      group.label = short(group.from)+' – '+short(i);
    }
    const stats = [amount(total),amount(peak),active+'일',longest+'일'];
    const exact = [number(total)+' 토큰',number(peak)+' 토큰',stats[2],stats[3]];
    root.querySelectorAll('.usage-stats dd').forEach((el,i) => {
      el.textContent = active ? stats[i] : '—';
      el.title = active ? exact[i] : '기록 없음';
    });
    source.textContent = labels[provider]+' · '+(active ? '이 PC의 기록 기준' : '기록 없음')+' · '+data.asOf;
    find('.usage-scale').hidden = mode !== 'daily';
    graph.dataset.view = mode;
    graph.replaceChildren();
    const entries = mode === 'weekly' ? weeks : days;
    const values = entries.map(item => item.value).filter(Boolean).sort((a,b) => a-b);
    const fragment = document.createDocumentFragment();
    if (mode === 'total' && total) fragment.append(cumulative(days,total));
    graph.style.gridTemplateColumns = mode === 'total' ? 'repeat('+weekCount*7+',minmax(0,1fr))' : '';
    entries.forEach((entry,i) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.tabIndex = i === entries.length-1 ? 0 : -1;
      const value = mode === 'total' ? entry.total : entry.value;
      const shown = value ? (mode === 'total' ? '누적 ' : '')+number(value)+' 토큰' : '기록 없음';
      cell.setAttribute('aria-label',entry.label+' · '+shown);
      if (mode === 'daily') {
        cell.style.gridColumn = week(i)+1;
        cell.style.gridRow = (offset+i)%7+1;
        if (value) cell.dataset.level = 1 + Math.floor(4*values.indexOf(value)/Math.max(1,values.length-1));
      } else if (mode === 'weekly') {
        cell.style.setProperty('--bar',(value ? Math.max(3,100*value/values.at(-1)) : 0)+'%');
      } else cell.style.gridColumn = i+offset+1;
      fragment.append(cell);
    });
    graph.append(fragment);
    revealRecent();
  }

  for (const button of root.querySelectorAll('[data-ai],[data-mode]')) {
    button.addEventListener('click', () => {
      if (button.dataset.ai) root.dataset.provider = button.dataset.ai;
      else mode = button.dataset.mode;
      for (const item of button.parentNode.children) item.setAttribute('aria-pressed',item === button);
      render();
    });
  }
  render();
  window.addEventListener('pageshow',revealRecent);
  if ('ResizeObserver' in window) new ResizeObserver(revealRecent).observe(scroll);
})();
