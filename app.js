// featured: 대표작(목록 위쪽에 묶인다). use: 목록에서 이름 아래에 나오는 한 줄 용도. story: 상세창의 제작 계기(why)·AI 활용(ai)·내가 한 판단(mine). 없는 항목은 나오지 않는다
const METHOD='세 AI 교차 검토 (Claude · ChatGPT · Gemini가 서로의 코드를 검토하고, 보안과 디자인도 세 곳의 검토와 수정을 반복)';
const projects=[
{id:'calendar',featured:true,use:'학사일정과 내 일정을 한 달력에',story:{why:'학사일정과 내 일정을 한 화면에서 보여주는 캘린더가 없었습니다. 데스크톱용은 유료가 많았고, 사진을 넣을 수 있는 캘린더도 찾지 못해 직접 만들었습니다.',ai:METHOD,mine:'2026년 9월, 개발 지식 없이 시작했습니다. 서버, 백엔드, SQL을 AI에게 물어가며 계획을 세우고 AI가 구현할 수 있게 지시했습니다. 화면의 틀은 AI가 잡았고, 애니메이션·반응·구성 같은 세부는 직접 말로 다시 지시해 고쳤습니다.'},cover:'images/calendar.jpg',embed:'sim/calendar/',name:'디자인 캘린더',category:'앱',icon:'31',status:'공개 소개',live:true,description:'학사일정과 개인 일정, 좋아하는 사진을 하나의 달력에.',tech:['React','TypeScript','Capacitor','C#'],features:['일정 등록·수정·알림과 학교 일정 연동','사진 배경 편집, 공유 코드로 가져오기','Windows 바탕화면 및 Android 앱'],note:'Windows·Android로 구현했으며 Microsoft Store에 배포했습니다.',links:[['앱 소개','https://chiikawa-calendar-windows.lwh7310.chatgpt.site'],['배경 모음','https://campus-calendar-backgrounds.lwh7310.chatgpt.site'],['공유 서비스','https://academic-calendar-sharing.academic-calendar-sharing.workers.dev/sharing']]},
{id:'laundry',featured:true,use:'기숙사 세탁실·공용시설 현황',story:{why:'기숙사 관련 서비스는 기숙사 일정이나 급식 일정을 보여주는 것뿐이었습니다. 공용시설 현황을 볼 수 있는 서비스가 있으면 좋겠다고 생각해 만들었습니다.',ai:METHOD},cover:'images/laundry.jpg',embed:'https://cju-laundry.vercel.app',name:'CJU Laundry',category:'웹',icon:'◉',status:'공개 서비스',live:true,description:'세탁실부터 공용 좌석까지, 기숙사 시설을 한곳에서 관리.',tech:['React','JavaScript','Supabase'],features:['세탁기·건조기 이용 시간과 예약 관리','독서실·주방 좌석 이용 관리','고장·분실물 신고 및 관리자 처리'],note:'기숙사 3개 관(국제학사·우암마을·예지관)을 대상으로 한 웹 서비스입니다. 아래 세탁멍 초기 모델은 이전 버전이며 접근 권한이 필요합니다.',links:[['서비스 열기','https://cju-laundry.vercel.app'],['세탁멍 초기 모델 · 권한 필요','https://laundry-still-studio.lwh7310.chatgpt.site']]},
{id:'gemma',featured:true,use:'내 PC에서 돌아가는 AI 작업 도우미',story:{why:'ChatGPT 사용량이 많아 매달 나가는 구독료가 부담이었습니다. 내 PC에서 돌아가는 AI로 그 역할을 대신해 보자는 생각으로 시작했습니다.',ai:METHOD},cover:'images/gemma.jpg',embed:'sim/gemma/',name:'로컬 Gemma',category:'AI·자동화',icon:'G',status:'개발 중',description:'자연어 요청을 파일과 브라우저 작업으로 연결하는 Windows AI 에이전트.',tech:['Node.js','C# · WPF','Python','Ollama'],features:['로컬 모델 실행과 외부 AI 연결','파일·브라우저 도구 및 전용 작업 탭','대화 메모리, 작업 승인·중단과 결과 확인'],note:'Windows 실행 파일과 소스가 있는 개발 프로젝트입니다. 작업 종류에 따라 검증 범위가 다르며 공개 다운로드 주소는 아직 없습니다.',links:[]},
{id:'ocr',use:'서류 사진의 날짜로 파일 이름 정리',cover:'images/ocr.svg',name:'발주서 날짜 정리',category:'AI·자동화',icon:'Aa',status:'설치형 도구',description:'서류 사진에서 날짜를 읽고, 파일 이름을 한 번에 정리.',tech:['Python','PaddleOCR','Tkinter'],features:['날짜 OCR과 날짜 후보 선택·일괄 적용','파일명 변경과 되돌리기','분석 이어하기 및 CPU·GPU 실행 선택'],note:'배포용 소스와 설치 스크립트가 준비된 Windows 도구입니다. Python 설치가 필요하며 공개 다운로드 주소는 아직 없습니다.',links:[]},
{id:'transit',use:'버스·지하철 도착 안내 화면',cover:'images/transit.svg',name:'버지 멍',category:'앱',icon:'M',status:'프로토타입',description:'목적지 방향과 도착 정보를 전광판처럼 보여주는 이동 안내.',tech:['React Native','Expo','교통 API'],features:['정류소·노선 검색과 목적지 방향 선택','도착예정시간 기반 진행 표시','버스·지하철 안내 화면'],note:'일부 API 권한과 실기기 검증이 남아 있습니다. 아래 지하철 LCD 멍은 관련 웹 결과물이며 앱 전체 데모는 아닙니다. 접근 권한이 필요합니다.',links:[['지하철 LCD 멍 · 권한 필요','https://subway-lcd-mung-20261028.lwh7310.chatgpt.site']]},
{id:'youtube',use:'유튜브 메뉴 조작을 한 번에',cover:'images/youtube.svg',name:'유튜브 빠른 작업',category:'확장 프로그램',icon:'▶',status:'로컬 확장',description:'관심 없음과 채널 추천 제외, 반복하는 메뉴 조작을 간편하게.',tech:['JavaScript','Manifest V3'],features:['콘텐츠 화면의 빠른 작업 버튼','관심 없음·채널 추천 안 함 실행 보조','신고 메뉴 접근 보조'],note:'버전별 기능 구성이 다릅니다. 현재 유튜브 화면에서의 동작과 웹스토어 공개 여부는 미확인입니다.',links:[]},
{id:'weeding',use:'개념 정리와 연습 문제',cover:'images/weeding.jpg',embed:'https://weeding-exam-paper-1104.lwh7310.chatgpt.site',name:'제초 5급',category:'웹',icon:'葉',status:'공개 서비스',live:true,description:'개념 정리부터 랜덤 문제와 해설까지, 팬메이드 학습 공간.',tech:['React','TypeScript','Vinext'],features:['단원별 개념 정리','객관식 20문항·주관식 6문항 연습','답안 저장, 채점과 해설'],note:'공식 자격시험 서비스가 아닌 팬메이드 프로젝트입니다. 페이지는 공개되어 있으며 연습시험 응시에는 Google 로그인이 필요합니다.',links:[['학습 사이트','https://weeding-exam-paper-1104.lwh7310.chatgpt.site']]},
{id:'bookmarks',use:'쇼핑 북마크 자동 정리',cover:'images/bookmarks.svg',name:'쇼핑 북마크 정리',category:'확장 프로그램',icon:'B',status:'로컬 확장',description:'불필요한 쇼핑 중간 링크를 규칙에 따라 정리하는 작은 도구.',tech:['JavaScript','Bookmarks API'],features:['지정 도메인의 새 북마크 자동 정리','기존 항목 선택 정리','브라우저 백그라운드 처리'],note:'확장 프로그램 구성과 기능 설명을 확인했습니다. 현재 브라우저 동작과 공개 웹스토어 배포는 미확인입니다.',links:[]},
{id:'shorts',use:'보기 싫은 쇼츠 거르기 (기획)',cover:'images/shorts.svg',name:'쇼츠 거르기',category:'기획',icon:'S',status:'아이디어·기획',description:'보고 싶지 않은 쇼츠를 더 쉽게 걸러내기 위한 Android 보조 앱 구상.',tech:['Android 접근성 검토','한국어 패턴 감지 구상'],features:['원터치 채널 추천 제외 구상','도입 멘트 감지와 처리 모드 설계','허용 채널과 오작동 방지 조건 검토'],note:'기획 단계입니다. 기능 구현이나 실제 기기 동작을 완료한 앱은 아니며 기존 브라우저 확장 프로그램과 별개입니다.',links:[]}
];
// 기획 범위는 기존 기능 목록을 요약한다. 기록이 없는 개인 작업·성과 수치는 덧붙이지 않는다.
const contributions={
 calendar:{owner:projects[0].story.mine,ai:'Claude·ChatGPT·Gemini로 화면과 기능을 구현하고, 서로의 코드·보안·디자인 검토를 반복했습니다.',result:'일정 추가·수정과 학사일정 표시를 웹 체험판에서 확인할 수 있습니다. Windows 바탕화면 연동과 네이티브 알림은 설치 앱의 범위입니다.'},
 laundry:{owner:'기숙사 공용시설 현황을 확인하고 싶다는 문제에서 출발해, 세탁실과 공용 좌석을 한곳에서 다루는 서비스를 기획했습니다.',ai:METHOD,result:'서비스 링크에서 웹 화면을 확인할 수 있습니다. 실제 기숙사의 공식 운영·도입 실적을 뜻하지는 않습니다.'},
 gemma:{owner:'구독료 부담에서 출발해 내 PC에서 실행하는 AI 작업 도우미를 기획했습니다. 파일과 브라우저 작업, 승인·중단을 기능 범위에 포함했습니다.',ai:METHOD,result:'이 사이트의 웹 체험은 예시 작업을 재생합니다. 실제 Windows 프로그램의 PC 제어 능력을 검증하는 화면은 아닙니다.'},
 ocr:{owner:'서류 사진에서 날짜를 찾아 파일 이름을 정리하는 작업을 기획했습니다. 날짜 후보 선택과 변경 되돌리기를 포함한 도구입니다.',ai:'AI를 활용해 만든 Python·PaddleOCR 기반 도구입니다. 날짜 인식, 후보 선택, 파일명 변경을 구현 범위로 다뤘습니다.'},
 transit:{owner:'목적지 방향과 도착 정보를 전광판처럼 보여주는 이동 안내를 기획했습니다.',ai:'AI를 활용해 React Native·Expo 기반 안내 화면을 만든 프로토타입입니다. 교통 API 권한과 실기기 검증은 남아 있습니다.'},
 youtube:{owner:'유튜브에서 반복하는 관심 없음·채널 추천 제외 메뉴 조작을 줄이는 도구를 기획했습니다.',ai:'AI를 활용해 JavaScript·Manifest V3 확장 프로그램을 만들었습니다. 버전별 기능이 다르며 현재 유튜브 화면에서의 동작은 별도 확인이 필요합니다.'},
 weeding:{owner:'개념 정리와 연습 문제를 한 공간에 모은 팬메이드 학습 사이트를 기획했습니다.',ai:'AI를 활용해 개념 페이지와 문제·답안 저장·채점·해설 화면을 만들었습니다. 공식 시험이나 자격 인증을 제공하는 서비스는 아닙니다.'},
 bookmarks:{owner:'불필요한 쇼핑 중간 링크를 규칙에 따라 정리하는 북마크 도구를 기획했습니다.',ai:'AI를 활용해 JavaScript·Bookmarks API 기반 확장 프로그램을 만들었습니다. 지정 도메인과 선택한 항목을 정리하는 범위입니다.'},
 shorts:{owner:'보고 싶지 않은 쇼츠를 쉽게 거르는 Android 보조 앱을 구상했습니다. 허용 채널과 오작동 방지 조건을 기획에 포함했습니다.',ai:'AI와 함께 접근성 활용과 한국어 패턴 감지를 검토한 기획입니다. 여기 소개한 Android 앱은 구현 완료한 결과물이 아닙니다.'}
};
const DEMOS={calendar:{label:'웹 앱 체험하기',title:'웹 앱 체험',note:'실제 앱 소스의 웹 버전 · 예시 일정으로 시작합니다.'},gemma:{label:'예시 작업 보기',title:'예시 작업 재생',note:'예시 재생 화면입니다. 실제 PC를 조작하지 않습니다.'}};
const dialog=document.querySelector('#detail'),show=document.querySelector('#show');
// 두 번째 화면: 모니터와 휴대폰 모형. 프로젝트를 고르면 그 프로젝트가 돌아가는 기기만 남는다.
// DEV = 프로젝트별 기기(pc · mobile · both). 화면에 띄울 그림은 프로젝트에 screens:{pc:'…',mobile:'…'} 를 적으면 그것을, 없으면 cover 를 쓴다(.mp4 · .webm 은 영상으로 재생)
const DEV={calendar:'both',laundry:'both',gemma:'pc',ocr:'pc',transit:'mobile',youtube:'pc',weeding:'both',bookmarks:'pc',shorts:'mobile'};
const DEVNAME={both:'PC · MOBILE',pc:'PC',mobile:'MOBILE'};
// sim/calendar 는 실제 앱(모바일판)의 소스를 웹용으로 빌드한 것이고, sim/gemma 는 화면을 따라 만든 체험판이다(실제 PC 조작 대신 예시 작업을 재생). README.txt 참고
// 프로젝트에 embed:'주소' 를 적으면 '직접 써 보기' 단추가 생기고, 누르면 모형 화면 안에 그 서비스가 실제로 열린다(누르기 전에는 불러오지 않는다).
// 서비스는 기기 폭(LIVEW)으로 그린 뒤 모형 화면 크기에 맞게 줄인다. 그래야 PC 모형에는 PC 화면이, 휴대폰 모형에는 모바일 화면이 나온다
const LIVEW={pc:1024,mobile:390};
let picked=-1,liveOn=false;
function liveFit(){if(!show)return;show.querySelectorAll('iframe.live').forEach(f=>{const box=f.parentNode,k=box.clientWidth/+f.dataset.w||1;f.style.width=f.dataset.w+'px';f.style.height=box.clientHeight/k+'px';f.style.transform=`scale(${k})`})}
function liveSet(on){const p=projects[picked];if(!show||!p)return;liveOn=!!(on&&p.embed);const rig=show.querySelector('.dv-rig'),d=DEV[p.id]||'both';
  show.querySelectorAll('iframe.live').forEach(f=>f.remove());
  [['pc','.mon','.mon-screen'],['mobile','.ph','.ph-glass']].forEach(([kind,dev,scr])=>{const use=liveOn&&d!==(kind==='pc'?'mobile':'pc'),el=rig.querySelector(dev);
    if(use){el.removeAttribute('aria-hidden');const f=document.createElement('iframe');f.className='live';f.dataset.w=LIVEW[kind];f.title=`${p.name} ${DEMOS[p.id]?.title||'서비스 화면'} (${kind==='pc'?'PC':'모바일'})`;f.src=p.embed;rig.querySelector(scr).append(f)}else el.setAttribute('aria-hidden','true')});
  rig.classList.toggle('is-live',liveOn);liveFit();
  const b=show.querySelector('[data-live]');if(b){b.textContent=liveOn?'화면 닫기':(DEMOS[p.id]?.label||'직접 써 보기');b.setAttribute('aria-pressed',liveOn)}}
addEventListener('resize',liveFit);
function screenFill(box,src){const video=/\.(mp4|webm)$/i.test(src),old=box.querySelector('img,video');
  if(old&&old.getAttribute('src')===src)return;
  const el=document.createElement(video?'video':'img');el.className='scr';if(video){el.muted=el.loop=el.autoplay=el.playsInline=true}else{el.alt='';el.decoding='async'}
  el.addEventListener(video?'loadeddata':'load',()=>{el.classList.add('in');box.querySelectorAll('.scr').forEach(o=>{if(o!==el)setTimeout(()=>o.remove(),320)})},{once:true});
  el.src=src;box.prepend(el);}
function pick(i){const p=projects[i];if(!p||!show)return;if(liveOn)liveSet(false);picked=i;const d=DEV[p.id]||'both',sc=p.screens||{};
  show.querySelectorAll('[data-pick]').forEach((b,k)=>b.setAttribute('aria-selected',k===i));
  const rig=show.querySelector('.dv-rig');rig.dataset.show=d;
  if(d!=='mobile')screenFill(rig.querySelector('.mon-screen'),sc.pc||p.cover);
  if(d!=='pc')screenFill(rig.querySelector('.ph-glass'),sc.mobile||p.cover);
  show.querySelector('.dv-info').innerHTML=`<div class="dv-text"><span class="dv-kind">${DEVNAME[d].split(' · ').map(x=>`<b>${x}</b>`).join('')}<em class="${p.live?'live':''}">${p.status}</em></span><h3>${p.name}</h3><p>${p.description}</p></div><div class="dv-act">${p.embed?`<button type="button" class="dv-live" data-live aria-pressed="false">${DEMOS[p.id]?.label||'직접 써 보기'}</button>`:''}${p.embed?`<a href="${p.embed}" target="_blank" rel="noopener noreferrer">크게 열기</a>`:''}<button data-detail="${p.id}">상세</button>${p.links.length?`<a href="${p.links[0][1]}" target="_blank" rel="noopener noreferrer">${p.live?'사이트 방문':'관련 사이트'}</a>`:''}</div>${DEMOS[p.id]?`<p class="demo-note">${DEMOS[p.id].note}</p>`:''}`;}
function render(){const nf=projects.filter(p=>p.featured).length;document.querySelector('#count').textContent=`대표작 ${nf}개 · 실험·소규모 도구 ${projects.length-nf}개`;if(!show)return;
  show.innerHTML=`<div class="dv-list" role="tablist" aria-label="프로젝트 선택">${projects.map((p,i)=>`${i===0&&p.featured?'<span class="dv-group" role="presentation">대표작</span>':''}${i>0&&!p.featured&&projects[i-1].featured?'<span class="dv-group" role="presentation">실험·소규모 도구</span>':''}<button type="button" role="tab" data-pick="${i}" aria-selected="false"><i>${String(i+1).padStart(2,'0')}</i><b>${p.name}${p.use?`<small>${p.use}</small>`:''}</b></button>`).join('')}</div><div class="dv-stage"><div class="dv-rig" data-show="both"><div class="mon" aria-hidden="true"><div class="mon-body"><div class="mon-screen"></div></div><div class="mon-neck"></div><div class="mon-base"></div></div><div class="ph" aria-hidden="true"><div class="ph-glass"><span class="ph-island"></span><span class="ph-bar"></span></div></div></div></div><div class="dv-info" aria-live="polite"></div>`;pick(0);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b)pick(+b.dataset.pick)});
// 마우스를 올리기만 해도 그 프로젝트가 보인다. 단, '직접 써 보기'로 서비스를 쓰는 중에는 지나가다 닫히지 않게 누를 때만 바꾼다
document.addEventListener('pointerover',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;const b=e.target.closest&&e.target.closest('[data-pick]');if(b&&!liveOn&&+b.dataset.pick!==picked)pick(+b.dataset.pick)});
document.addEventListener('click',e=>{if(e.target.closest('[data-live]'))liveSet(!liveOn)});
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('[data-pick]');if(!b||!/^Arrow(Up|Down|Left|Right)$/.test(e.key))return;e.preventDefault();const n=(picked+(/Down|Right/.test(e.key)?1:-1)+projects.length)%projects.length;pick(n);show.querySelector(`[data-pick="${n}"]`).focus()});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-detail]');if(!b)return;
 const p=projects.find(x=>x.id===b.dataset.detail);if(!p)return;
 const role=contributions[p.id];
 document.querySelector('#detailBody').innerHTML=`<div class="eyebrow">${p.category} · ${p.status}</div><h2 id="dialog-title">${p.name}</h2><p>${p.description}</p><img class="detail-cover" src="${p.cover}" alt="${p.name} ${p.cover.endsWith('.svg')?'기능을 표현한 이미지':'실제 화면 캡처'}">${p.story?.why?`<h3>제작 계기</h3><p class="story">${p.story.why}</p>`:''}<div class="contribution-grid"><section><h3>빠다의 기획과 판단</h3><p class="contribution-owner">${role.owner}</p></section><section><h3>${p.category==='기획'?'AI와 검토한 범위':'AI와 구현한 범위'}</h3><p class="contribution-ai">${role.ai}</p></section></div><h3>${p.category==='기획'?'기획한 기능':'주요 기능'}</h3><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><h3>현재 결과와 확인 범위</h3><div class="detail-status">${role.result?`<p>${role.result}</p>`:''}<p>${p.note}</p></div><h3>프로젝트에 사용한 기술</h3><p>${p.tech.join(' · ')}</p>${p.links.length?'<h3>서비스 링크</h3>'+p.links.map(([label,url])=>`<div class="linklabel">${label}</div><a class="url" href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`).join(''):''}`;
 dialog.setAttribute('aria-labelledby','dialog-title');dialog.showModal();dialog.scrollTop=0;
});
document.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const caseButton=document.querySelector('[data-case-demo]');
caseButton?.addEventListener('click',()=>{
 const preview=document.querySelector('#case-preview'),existing=preview.querySelector('iframe'),image=preview.querySelector('img'),caption=preview.querySelector('.preview-caption');
 if(existing){existing.remove();image.hidden=false;caption.hidden=false;caseButton.setAttribute('aria-expanded','false');caseButton.textContent='이 페이지에서 체험하기';return}
 const frame=document.createElement('iframe');frame.src='sim/calendar/';frame.title='디자인 캘린더 웹 앱 체험';frame.className='case-frame';
 image.hidden=true;caption.hidden=true;preview.append(frame);caseButton.setAttribute('aria-expanded','true');caseButton.textContent='체험 화면 닫기';
});
document.querySelector('#days').innerHTML=['S','M','T','W','T','F','S',...Array.from({length:28},(_,i)=>i+1)].map(n=>`<span class="${n===27?'selected':''}">${n}</span>`).join('');render();
