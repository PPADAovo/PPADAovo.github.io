// 로컬 Gemma 웹 체험판. 실제 앱은 내 PC의 프로그램을 직접 조작하지만, 웹에서는 그럴 수 없으므로 미리 준비한 예시 작업을 재생한다.
// 단계 이름은 실제 앱의 도구 이름(work-progress.mjs 의 labels)을 그대로 쓴다.
(function(){
const $=s=>document.querySelector(s);
const msgs=$('#msgs'),scroll=$('#scroll'),input=$('#input'),send=$('#send'),chips=$('#chips'),panel=$('#panel'),panelBody=$('#panelBody');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

// 결과 화면 그림. data-at = 그 단계가 끝나면 보이는 요소
const PAINT=`<div class="shot"><div class="shot-bar">🎨 제목 없음 - 그림판</div><svg viewBox="0 0 400 260" role="img" aria-label="그림판에 타원으로 그린 컵">
<rect width="400" height="34" fill="#f3f4f6"/><g fill="#c9ced4"><rect x="12" y="9" width="16" height="16" rx="3"/><rect x="36" y="9" width="16" height="16" rx="3"/><rect x="60" y="9" width="16" height="16" rx="3"/></g>
<ellipse data-at="3" cx="94" cy="17" rx="9" ry="6" fill="none" stroke="#3286e8" stroke-width="2"/>
<rect y="34" width="400" height="226" fill="#fff"/>
<ellipse data-at="5" cx="262" cy="150" rx="34" ry="42" fill="none" stroke="#151719" stroke-width="3"/>
<ellipse data-at="4" cx="190" cy="150" rx="62" ry="78" fill="#fff" stroke="#151719" stroke-width="3"/>
<text data-at="8" x="12" y="250" font-size="11" fill="#707478" font-family="Segoe UI,sans-serif">컵.png 저장됨</text></svg></div>`;
const NOTE=`<div class="shot"><div class="shot-bar">📝 제목 없음 - 메모장</div><svg viewBox="0 0 400 200" role="img" aria-label="메모장에 입력한 안녕하세요">
<rect width="400" height="24" fill="#f3f4f6"/><text x="12" y="16" font-size="11" fill="#53585d" font-family="Segoe UI,sans-serif">파일   편집   보기</text>
<rect y="24" width="400" height="176" fill="#fff"/><text data-at="3" x="14" y="52" font-size="16" fill="#151719" font-family="Malgun Gothic,sans-serif">안녕하세요</text></svg></div>`;

const demos={
  cup:{title:'그림판에 컵 하나 그려봐',ask:'그림판에 컵 하나 그려봐',match:/그림판|컵|그려/,outcome:'작업 완료',time:'1분 4초',
    plan:'작업 계획 · 그림판에 컵 그리기 — 이 작업을 앱 실행·마우스 클릭·마우스 드래그·단축키·키보드 입력 도구를 이용해 3단계로 진행하겠습니다. 먼저 방법을 정하고, 실행한 뒤 결과를 직접 확인하겠습니다.\n1. 그림판 열기\n2. 타원 도구로 컵 몸통과 손잡이 그리기\n3. 컵.png로 저장하고 확인하기',
    steps:['앱 실행 · 그림판','화면 확인 · 그림판 창이 열림','마우스 클릭 · 타원 도구 선택','마우스 드래그 · 컵 몸통','마우스 드래그 · 손잡이','화면 확인 · 그린 모양','단축키 · Ctrl+S','키보드 입력 · 컵.png','화면 확인 · 저장 결과'],
    answer:'그림판에 컵을 그렸습니다. 타원 도구를 사용해 컵 몸통과 손잡이를 그리고 "컵.png" 파일로 저장했습니다.',tags:'#그림판 #컵그리기',
    shot:PAINT,source:'답변 문장은 실제 앱에서 이 요청을 실행했을 때 나온 것이고(작업 시간 1분 4초), 단계 표시와 그림은 체험판에서 다시 구성한 것입니다.'},
  note:{title:'메모장 열어서 안녕하세요 라고 입력',ask:'메모장 열어서 안녕하세요 라고 입력',match:/메모장|안녕하세요/,outcome:'작업 완료',time:'',
    plan:'작업 계획 · 메모장에 글자 입력하기 — 이 작업을 앱 실행·키보드 입력 도구를 이용해 2단계로 진행하겠습니다. 먼저 방법을 정하고, 실행한 뒤 결과를 직접 확인하겠습니다.\n1. 메모장 열기\n2. "안녕하세요" 입력하고 확인하기',
    steps:['앱 실행 · 메모장','화면 확인 · 메모장 창이 열림','키보드 입력 · 안녕하세요','화면 확인 · 입력 결과'],
    answer:'메모장을 열고 "안녕하세요"를 입력했습니다. 저장은 요청하지 않아 하지 않았습니다.',tags:'#메모장 #글자입력',
    shot:NOTE,source:'체험판을 위해 만든 예시 흐름입니다. 실제 앱의 실행 기록을 옮긴 것은 아닙니다.'}
};
// 사이드바: 실제 앱 화면에 있던 대화 제목. 체험판에 담은 것만 열린다
const project=[['cup'],[null,'사용자 인사 및 첫 대화 시작'],[null,'블렌더로 의자 만들어줘'],[null,'FreeCAD로 L자 브래킷 만들어줘'],['note']];
const recent=[['cup'],['note'],[null,'블렌더로 의자 만들어줘'],[null,'블렌더로 찻주전자 만들어줘'],[null,'FreeCAD로 L자 브래킷 만들어줘']];
const order=['cup','note'];let current=null,busy=false,runId=0;

function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function bottom(){scroll.scrollTop=scroll.scrollHeight}
function threadList(box,items){items.forEach(([id,title])=>{const b=el('button',id?'':'off',id?demos[id].title:title);if(id)b.dataset.demo=id;else b.title='체험판에 담지 않은 대화';box.append(b)})}
threadList($('#projThreads'),project);threadList($('#recentThreads'),recent);
function mark(){document.querySelectorAll('.threads button').forEach(b=>b.classList.toggle('on',!!current&&b.dataset.demo===current))}
function setChips(){chips.textContent='';order.forEach(id=>{const b=el('button','',demos[id].ask);b.type='button';b.dataset.ask=demos[id].ask;chips.append(b)})}
function showPanel(d,upto){$('#panelTitle').textContent='작업 결과 · '+d.title;panelBody.innerHTML=d.shot;panelBody.append(el('p','',d.source));reveal(upto);panel.hidden=false}
function reveal(n){panelBody.querySelectorAll('[data-at]').forEach(x=>{x.style.display=+x.dataset.at<=n?'':'none'})}
function logCard(d,open){const det=el('details','log');det.open=!!open;const sum=el('summary','',''),t=el('span','','작업 내역');sum.append(t);sum.insertAdjacentHTML('beforeend','<svg viewBox="0 0 12 12"><path d="m4.5 3 3 3-3 3"/></svg>');const ul=el('ul','log-lines');det.append(sum,ul);return{det,head:t,ul}}
function header(d){return'작업 내역 · '+d.outcome+(d.time?' · '+d.time:'')}
function finish(d,card){card.head.textContent=header(d);card.det.open=false;
  const a=el('div','answer',d.answer);a.append(el('span','tags',d.tags));msgs.append(a);
  const chip=el('button','result-chip','실행 내역 '+d.steps.length+'건 · 보기');chip.type='button';chip.dataset.result=d.id;msgs.append(chip)}
// 이미 끝난 대화를 그대로 보여 준다
function openDemo(id){runId++;busy=false;send.classList.remove('stop');current=id;const d=demos[id];d.id=id;msgs.textContent='';$('#chatTitle').textContent=d.title;
  msgs.append(el('div','user',d.ask));const card=logCard(d);[d.plan,...d.steps].forEach((s,i)=>card.ul.append(el('li',i?'':'plan',s)));msgs.append(card.det);finish(d,card);mark();panel.hidden=true;scroll.scrollTop=0}
function newChat(){runId++;busy=false;send.classList.remove('stop');current=null;msgs.textContent='';$('#chatTitle').textContent='새 채팅';
  const e=el('div','empty');e.append(el('h2','','무엇을 만들까요?'),el('p','','아래 예시 요청을 누르거나 직접 입력해 보세요.'));msgs.append(e);mark();panel.hidden=true;input.focus({preventScroll:true})}
const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
// 요청을 받아 예시 작업을 한 단계씩 재생한다
async function run(text){const my=++runId;busy=true;send.classList.add('stop');const empty=msgs.querySelector('.empty');if(empty)empty.remove();
  msgs.append(el('div','user',text));bottom();
  const id=order.find(k=>demos[k].match.test(text));
  if(!id){await wait(500);if(my!==runId)return;
    msgs.append(el('div','answer note','웹 체험판에서는 이 컴퓨터의 프로그램을 조작할 수 없어서 이 요청은 실행하지 못했습니다.\n실제 앱은 내 PC에 설치한 Gemma 모델이 파일·브라우저·화면을 직접 다루고, 결과를 확인한 뒤 알려 줍니다.\n아래 예시 요청을 누르면 작업이 진행되는 모습을 볼 수 있습니다.'));
    if(!current)$('#chatTitle').textContent=text.slice(0,30);busy=false;send.classList.remove('stop');bottom();return}
  const d=demos[id];d.id=id;current=id;$('#chatTitle').textContent=d.title;mark();
  const live=el('div','live');live.append(el('i'),el('span','','로컬 모델 작업 중'));const card=logCard(d,true);card.head.textContent='작업 내역 · 진행 중';msgs.append(card.det,live);
  if(innerWidth>=1000)showPanel(d,0);
  await wait(700);if(my!==runId)return;card.ul.append(el('li','plan',d.plan));bottom();
  for(let i=0;i<d.steps.length;i++){await wait(650);if(my!==runId)return;card.ul.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));const li=el('li','now',d.steps[i]);card.ul.append(li);if(!panel.hidden)reveal(i+1);bottom()}
  await wait(600);if(my!==runId)return;card.ul.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));live.remove();finish(d,card);busy=false;send.classList.remove('stop');bottom()}
function stop(){if(!busy)return;runId++;busy=false;send.classList.remove('stop');const live=msgs.querySelector('.live');if(live)live.remove();msgs.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));
  const h=msgs.querySelector('.log:last-of-type summary span');if(h)h.textContent='작업 내역 · 중단됨';msgs.append(el('div','answer note','작업을 중단했습니다.'))}
function submit(text){text=String(text||'').trim();if(busy||!text)return;input.value='';grow();run(text)}
function grow(){input.style.height='auto';input.style.height=Math.min(input.scrollHeight,120)+'px';send.classList.toggle('ready',!!input.value.trim())}

$('#form').addEventListener('submit',e=>{e.preventDefault();if(busy)stop();else submit(input.value)});
input.addEventListener('input',grow);
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!busy)submit(input.value)}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-demo],[data-ask],[data-result],[data-nav]');if(!t)return;
  if(t.dataset.demo){openDemo(t.dataset.demo);$('#side').classList.remove('open')}
  else if(t.dataset.ask){if(!busy){if(current)newChat();submit(t.dataset.ask)}}
  else if(t.dataset.result){const d=demos[t.dataset.result];if(panel.hidden)showPanel(d,99);else panel.hidden=true}
  else if(t.dataset.nav){const i=order.indexOf(current),n=order[(i+ +t.dataset.nav+order.length)%order.length];openDemo(n||order[0])}});
$('#newChat').addEventListener('click',()=>{newChat();$('#side').classList.remove('open')});
$('#sideToggle').addEventListener('click',()=>{const s=$('#side');if(innerWidth<=680)s.classList.toggle('open');else s.classList.toggle('off')});
$('#panelClose').addEventListener('click',()=>{panel.hidden=true});
$('#panelToggle').addEventListener('click',()=>{if(!panel.hidden)panel.hidden=true;else if(current)showPanel(demos[current],99)});
// 승인 방식: 실제 앱과 같은 세 가지. 체험판에서는 표시만 바뀐다
const modes=['나 대신 승인','승인 요청','전체 권한'];let mode=0;$('#approve').addEventListener('click',()=>{mode=(mode+1)%modes.length;$('#approve span').textContent=modes[mode]});
setChips();openDemo('cup');
})();
