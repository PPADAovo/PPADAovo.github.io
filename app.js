// featured: 대표작(목록 위쪽에 묶인다). use: 파일 설명과 검색에 쓰는 한 줄 용도. story: 상세창의 제작 계기(why)·AI 활용(ai)·내가 한 판단(mine). 없는 항목은 나오지 않는다
const METHOD='세 AI 교차 검토 (Claude · ChatGPT · Gemini가 서로의 코드를 검토하고, 보안과 디자인도 세 곳의 검토와 수정을 반복)';
const FIGURE_URL='https://ppadaovo.github.io/wish-showcase/';
const projects=[
{id:'calendar',featured:true,use:'학사일정과 내 일정을 한 달력에',story:{why:'학사일정과 내 일정을 한 화면에서 보여주는 캘린더가 없었습니다. 데스크톱용은 유료가 많았고, 사진을 넣을 수 있는 캘린더도 찾지 못해 직접 만들었습니다.',ai:METHOD,mine:'2026년 9월, 개발 지식 없이 시작했습니다. 서버, 백엔드, SQL을 AI에게 물어가며 계획을 세우고 AI가 구현할 수 있게 지시했습니다. 화면의 틀은 AI가 잡았고, 애니메이션·반응·구성 같은 세부는 직접 말로 다시 지시해 고쳤습니다.'},cover:'images/calendar.jpg',embed:'sim/calendar/',name:'디자인 캘린더',category:'앱',icon:'31',status:'Windows·Android 출시',live:true,description:'학교 일정과 내 약속을 함께 보고 사진으로 꾸미는 달력.',tech:['React','TypeScript','Capacitor','C#'],features:['초·중·고·대학교 학사일정과 내 일정 함께 보기','사진 배경 편집과 공유 코드로 배경 가져오기','Google 캘린더 연결과 Google Drive를 통한 기기 간 동기화'],note:'Windows용은 Microsoft Store에서, Android용은 Google Play에서 설치할 수 있습니다. 모바일 앱을 웹으로 옮긴 체험판에서는 청주대 학사일정과 예시 일정을 볼 수 있습니다.',links:[['Microsoft Store','https://apps.microsoft.com/detail/9P2NJN5DRHL9?hl=ko-KR&gl=KR'],['Google Play','https://play.google.com/store/apps/details?id=com.ppada.campuscalendar&hl=ko&gl=KR'],['배경 모음','https://campus-calendar-backgrounds.lwh7310.chatgpt.site'],['배경 공유','https://academic-calendar-sharing.academic-calendar-sharing.workers.dev/sharing']],screens:{pc:'images/calendar.jpg',mobile:'images/calendar-mobile.png'}},
{id:'laundry',featured:true,use:'국제학사 세탁실·공용시설 현황',story:{why:'기숙사 관련 서비스는 기숙사 일정이나 급식 일정을 보여주는 것뿐이었습니다. 공용시설 현황을 볼 수 있는 서비스가 있으면 좋겠다고 생각해 만들었습니다.',ai:METHOD},cover:'images/laundry.jpg',embed:'https://cju-laundry.vercel.app',name:'CJU Laundry',category:'웹',icon:'◉',status:'시연 화면 공개',live:true,description:'기숙사 세탁기·건조기의 남은 시간과 독서실·주방의 빈자리.',tech:['React','JavaScript','Supabase'],features:['세탁기·건조기별 남은 시간, 예약과 시간대별 혼잡도 확인','독서실과 층별 주방 좌석 이용 현황 확인','고장 접수와 분실물 신고, 한국어·영어·중국어 지원'],note:'지금은 로그인 없이 시연 화면으로 들어갑니다. 실제 세탁실 현황이 아닌 예시 데이터이며, 테스트 계정을 바꿔 가며 눌러 볼 수 있습니다. 실제 화면은 학교 이메일 인증이 필요합니다. 국제학사용이며 우암마을과 예지관은 준비 중입니다.',links:[['CJU Laundry 열기','https://cju-laundry.vercel.app/']],screens:{pc:'images/laundry.jpg',mobile:'images/laundry-mobile.jpg'}},
{id:'gemma',featured:true,use:'대화·파일 검토·작업 예약을 돕는 AI',story:{why:'ChatGPT 사용량이 많아 매달 나가는 구독료가 부담이었습니다. 내 PC에서 돌아가는 AI로 그 역할을 대신해 보자는 생각으로 시작했습니다.',ai:METHOD},cover:'images/gemma.jpg',screens:{pc:'images/gemma.jpg'},embed:'sim/gemma/',name:'로컬 Gemma',category:'AI·자동화',icon:'G',status:'Windows 설치판 공개',live:true,description:'한국어로 대화하며 파일을 검토하고 반복 작업을 예약하는 Windows AI 앱.',tech:['Node.js','C# · WPF','Python','Ollama'],features:['Ollama 로컬 모델 실행과 외부 AI 선택 연결','AI 회의실에서 여러 모델이 순서대로 의견 검토','파일·브라우저 작업과 예약 실행, 작업 승인 방식 선택','Gmail·Google Drive·Google 캘린더·GitHub 연결'],note:'Windows 64비트용 설치 파일을 받을 수 있으며 계속 개발하고 있습니다. 게시자 서명이 없어 설치할 때 보안 경고가 나올 수 있고, 로컬 모델은 Ollama를 따로 설치해야 합니다. 공개 소스는 2026년 11월 첫 버전입니다. 웹 체험판은 그림판·메모장 작업 예시를 재생하며 실제 PC를 조작하지 않습니다.',links:[['Windows 설치 파일','https://github.com/PPADAovo/local-gemma-releases/releases/latest'],['GitHub 소스 코드','https://github.com/PPADAovo/local-gemma-agent']]},
{id:'ocr',use:'발주서 날짜로 파일 이름 정리',cover:'images/ocr.svg',screens:{pc:'images/ocr.svg'},name:'발주서 날짜 정리',category:'AI·자동화',icon:'Aa',status:'설치형 도구',description:'발주서 사진의 방향을 맞추고 날짜를 읽어 파일 이름을 한 번에 정리합니다.',tech:['Python','PaddleOCR','Tkinter'],features:['4방향으로 글자를 읽어 문서 방향 정렬','발주일·작성일을 우선해 날짜를 고르고, 날짜가 없으면 앞 문서 날짜 이어받기','날짜 후보가 여럿이면 직접 고르고, 같은 후보가 나온 서류에 한 번에 적용','날짜와 문서 제목으로 파일 이름 일괄 변경, 되돌리기, 날짜별 복사본 만들기','중단한 분석 이어하기, CPU·GPU 선택'],note:'Python을 설치해 사용하는 Windows 도구입니다. 공개 다운로드는 제공하지 않습니다.',links:[]},
{id:'transit',use:'경기버스·서울 지하철 도착 안내',cover:'images/transit-route.jpg',name:'버지 멍',category:'앱',icon:'M',status:'프로토타입',description:'버스 도착 예정 시간과 지하철 위치를 전광판처럼 보여줍니다.',tech:['React Native','Expo','교통 API'],features:['경기버스 정류소·노선 검색과 도착 예정 시간 안내','서울 지하철 1~9호선에서 역·방향·열차 선택','열차 위치와 남은 역을 전광판이나 노선도로 확인'],note:'버스와 지하철 안내 화면을 연결한 시제품입니다. 노선에 따라 실시간 정보가 제한될 수 있습니다.',links:[],screens:{mobile:'images/transit-mobile.jpg'}},
{id:'keyring',use:'5×5 유리 진열장에서 굿즈 둘러보기',cover:'images/figure-cabinet.webp',screens:{pc:'images/figure-cabinet.webp',mobile:'images/figure-cabinet-mobile.webp'},embed:FIGURE_URL,name:'피규어 전시관',category:'3D 웹',icon:'3D',status:'공개 전시',live:true,description:'키링과 배지, 피규어를 한 공간에 모았습니다. 주변 진열장을 클릭해 이동하며 816점을 둘러볼 수 있어요.',tech:['JavaScript','Three.js','WebGL'],features:['같은 크기의 5×5 유리 진열장 33개','진열장별로 시점과 확대 배율 기억','소장품을 돌려 보며 재질과 바느질 확대'],note:'직접 모은 굿즈와 비공식 팬 모델을 전시합니다. 사진에 없는 부분은 실물과 다를 수 있습니다.',links:[['피규어 전시관',FIGURE_URL]],visitLabel:'전시관 열기'},
{id:'weeding',use:'45개 단원 학습과 연습시험',cover:'images/weeding.jpg',embed:'https://ppadaovo.github.io/weeding-exam/',name:'제초 5급',category:'웹',icon:'葉',status:'공개 서비스',live:true,description:'개념 113개를 익히고 연습시험과 해설로 복습하는 학습 공간.',tech:['HTML','CSS','JavaScript'],features:['12장, 45개 단원의 개념 113개 정리','객관식 20문항과 주관식 6문항 연습','채점과 해설, 응시 기록 확인과 기념 자격증 인쇄'],note:'팬이 만든 학습 사이트로 공식 자격시험과 무관합니다. 개념은 누구나 볼 수 있습니다. 시험 응시와 기록 조회는 ‘크게 열기’로 새 탭에서 열어 Google 계정으로 로그인하세요.',links:[['제초 5급 열기','https://ppadaovo.github.io/weeding-exam/']],screens:{pc:'images/weeding.jpg',mobile:'images/weeding-mobile.jpg'}},
{id:'shorts',use:'AI로 찍어낸 쇼츠 채널 거르기',cover:'images/shorts-android.png',screens:{mobile:'images/shorts-android.png'},name:'쇼츠 거르기',category:'앱',icon:'S',status:'실기기 테스트 중',description:'AI로 찍어낸 쇼츠를 올리는 채널을 추천에서 빼는 Android 앱.',tech:['Java','Android 접근성 서비스','Python'],features:['화면 위 버튼으로 YouTube의 ‘채널 추천 안함’ 선택','USB로 PC에 연결해 같은 채널의 쇼츠 3편 비교','자동 제외 전 안내, 기록만 남기기와 저장한 판정 적용'],note:'Android 실기기에서 시험 중입니다. 새 영상 비교에는 PC가 필요하며, 저장된 판정은 휴대폰만으로 적용할 수 있습니다. AI 영상 표시 읽기, PC 없이 점수로 채널을 거르는 기능, Chrome·Edge용 확장 프로그램은 개발 중입니다.',links:[]},
{id:'ppadabot',use:'말로 시키는 마인크래프트 봇',cover:'images/ppadabot.jpg',screens:{pc:'images/ppadabot.jpg',mobile:'images/ppadabot-mobile.jpg'},name:'빠다봇',category:'AI·자동화',icon:'B',status:'관람실 공개',live:true,description:'한국어로 시키면 마인크래프트에서 나무를 캐고 농사를 짓는 봇.',tech:['Node.js','WebGL','Termux'],features:['게임 채팅이나 조작실에서 한국어로 채굴·농사·땅 고르기 시키기','주변 지형을 입체로 보며 체력·허기·인벤토리 확인','PC 없이 안드로이드 휴대폰에서 실행, 봇 여러 대를 골라 보기'],note:'소개 화면은 실제 서버가 아닌 연습용 세계입니다. 관람실은 누구나 볼 수 있으며, 봇이 접속하지 않았을 때는 쉬는 중으로 나옵니다. 명령하려면 Google 로그인과 게임 안 확인이 필요합니다. 집 짓기 등 일부 기능은 시험 중입니다. Mojang·Microsoft와 무관한 비공식 봇입니다.',links:[['빠다봇 관람실','https://ppadaovo.github.io/ppadabot/']],visitLabel:'관람실 열기'},
{id:'build',use:'건축 영상을 블록 도면으로',cover:'images/build.jpg',screens:{pc:'images/build.jpg',mobile:'images/build-mobile.jpg'},embed:'ppada-build/',name:'빠다 건축실',category:'3D 웹',icon:'◆',status:'도면 보기 공개',live:true,description:'마인크래프트 건축 영상을 블록 도면으로 바꾸고 입체로 살펴보는 도구.',tech:['Three.js','Python','OpenCV'],features:['집 도면을 입체 모형과 평면도로 돌려 보고 한 단씩 확인','블록 종류별 개수와 전체 합계를 세트 단위로 계산','PC 프로그램에서 건축 영상의 장면을 읽어 도면 초안 만들기'],note:'공개 페이지에서는 만들어 둔 도면을 볼 수 있습니다. 영상 분석은 PC 프로그램에서 하며, 블록 이름이나 가려진 부분은 틀릴 수 있어 계속 고치고 있습니다. 집 주문은 체험판이라 실제로 결제되지 않습니다. Mojang·Microsoft와 무관한 비공식 도구입니다.',links:[['빠다 건축실','https://ppadaovo.github.io/ppada-build/']],visitLabel:'건축실 열기'}
];
const dialog=document.querySelector('#detail'),show=document.querySelector('#show');
// 기기별 화면과 체험 가능한 대상을 분리한다. 반대 기기의 사진으로 대체하지 않는다.
const platforms={
  calendar:{pc:'Windows 앱',mobile:'Android 앱',demo:'mobile',action:'모바일 웹 체험'},
  laundry:{pc:'PC 웹',mobile:'모바일 웹'},
  gemma:{pc:'Windows 앱',demo:'pc',action:'웹 체험판',caption:'웹 체험판 예시'},
  ocr:{pc:'Windows 도구',caption:'기능 예시'},
  transit:{mobile:'모바일 앱'},
  keyring:{pc:'PC 웹',mobile:'모바일 웹'},
  weeding:{pc:'PC 웹',mobile:'모바일 웹'},
  shorts:{mobile:'Android 앱'},
  ppadabot:{pc:'PC 웹',mobile:'모바일 웹',caption:'연습용 세계 화면'},
  build:{pc:'PC 웹',mobile:'모바일 웹'}
};
const devices=[
  {kind:'pc',model:'.mon',screen:'.mon-screen',width:1024},
  {kind:'mobile',model:'.ph',screen:'.ph-glass',width:390}
];
let picked=-1,liveOn=false,view='both';
function liveFit(){
  show.querySelectorAll('iframe.live').forEach(f=>{
    const box=f.parentNode,k=box.clientWidth/+f.dataset.w;
    if(!k)return;
    f.style.width=f.dataset.w+'px';
    f.style.height=box.clientHeight/k+'px';
    f.style.transform=`scale(${k})`;
  });
}
function liveSet(on){
  const p=projects[picked];
  if(!p)return;
  const spec=platforms[p.id],rig=show.querySelector('.dv-rig');
  liveOn=!!(on&&p.embed&&(!spec.demo||view==='demo'||view===spec.demo));
  const visible=liveOn&&spec.demo?spec.demo:view;
  rig.dataset.show=visible;
  rig.querySelectorAll('iframe.live').forEach(f=>f.remove());
  for(const {kind,model,screen,width} of devices){
    const el=rig.querySelector(model);
    el.hidden=!spec[kind]||(visible!=='both'&&visible!==kind);
    const use=liveOn&&!el.hidden;
    if(use){
      el.removeAttribute('aria-hidden');
      const f=document.createElement('iframe');
      f.className='live';f.dataset.w=width;
      f.title=`${p.name} · ${spec.action||spec[kind]}`;
      f.src=p.embed;el.querySelector(screen).append(f);
    }else el.setAttribute('aria-hidden','true');
  }
  rig.classList.toggle('is-live',liveOn);
  const b=show.querySelector('.dv-act [data-live]');
  if(b){
    b.textContent=liveOn?'체험 닫기':spec.action||'직접 써 보기';
    b.setAttribute('aria-pressed',liveOn);
  }
  const status=show.querySelector('.dv-kind');
  if(status){
    const labels=liveOn&&spec.demo?[spec.action]:devices.filter(d=>visible==='both'||d.kind===visible).map(d=>spec[d.kind]).filter(Boolean);
    const note=liveOn&&spec.demo?(spec.demo==='mobile'?'모바일 앱 기반 · 예시 일정':'예시 작업 재생'):spec.caption||(p.id==='calendar'&&visible!=='both'?'출시':p.status);
    status.innerHTML=labels.map(label=>`<b>${label}</b>`).join('')+`<em class="${p.live?'live':''}">${note}</em>`;
  }
  show.querySelectorAll('[data-view]').forEach(t=>t.setAttribute('aria-pressed',t.dataset.view===view));
  const detail=show.querySelector('.dv-act [data-detail]');
  if(detail){
    detail.dataset.cover=view==='demo'?'images/calendar-mobile.jpg':visible==='mobile'?p.screens.mobile:p.cover;
    detail.dataset.platform=view==='demo'?spec.action:visible==='mobile'?spec.mobile:spec.pc;
  }
  liveFit();
}
addEventListener('resize',liveFit);
function screenFill(box,src){const video=/\.(mp4|webm)$/i.test(src),old=box.querySelector('img,video');
  if(old&&old.getAttribute('src')===src)return;
  const el=document.createElement(video?'video':'img');el.className='scr';if(video){el.muted=el.loop=el.autoplay=el.playsInline=true}else{el.alt='';el.decoding='async'}
  // 한 기기에는 현재 작품의 화면만 둔다. 늦게 끝난 로딩이 새 화면을 지우지 않게 한다.
  el.addEventListener(video?'loadeddata':'load',()=>el.classList.add('in'),{once:true});
  if(src==='images/shorts-android.png'){el.style.objectFit='contain';el.style.background='#fff'}
  el.src=src;if(old)old.replaceWith(el);else box.prepend(el);}
function selectView(next){
  const p=projects[picked],spec=platforms[p.id];
  view=next;
  const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const canTry=p.embed&&(!spec.demo||view===spec.demo)&&p.id!=='calendar';
  const actions=[];
  if(canTry)actions.push('<button type="button" class="dv-live" data-live aria-pressed="false"></button>');
  if(canTry&&!spec.demo&&!p.visitLabel)actions.push(link(p.embed,'크게 열기'));
  actions.push(`<button type="button" data-detail="${p.id}">상세</button>`);
  if(p.id==='calendar'){
    for(const [label,url] of p.links){
      if((label==='Microsoft Store'&&['pc','both'].includes(view))||(label==='Google Play'&&view!=='pc'))actions.push(link(url,label));
    }
  }else if(p.links.length&&(p.visitLabel||!p.embed||spec.demo)){
    actions.push(link(p.links[0][1],p.visitLabel||p.links[0][0]));
  }
  show.querySelector('.dv-info').innerHTML=`<div class="dv-text"><span class="dv-kind"></span><h3>${p.name}</h3><p>${p.description}</p></div><div class="dv-act">${actions.join('')}</div>`;
  liveSet(view==='demo');
}
function pick(i){
  const p=projects[i];
  if(!p||!show)return;
  picked=i;
  const spec=platforms[p.id],both=spec.pc&&spec.mobile;
  for(const {kind,screen} of devices){
    const box=show.querySelector(screen),src=p.screens?.[kind];
    box.classList.toggle('off',!src);
    if(src)screenFill(box,src);else box.querySelectorAll('.scr').forEach(el=>el.remove());
  }
  const tabs=show.querySelector('.device-tabs');
  tabs.hidden=!both;
  tabs.innerHTML=both?['both','pc','mobile'].map(key=>`<button type="button" data-view="${key}">${spec[key]||'함께 보기'}</button>`).join(''):'';
  if(p.id==='calendar')tabs.insertAdjacentHTML('beforeend','<button type="button" data-view="demo" data-live>웹 체험판</button>');
  selectView(both?'both':spec.pc?'pc':'mobile');
}
// 작품 데이터는 그대로 두고 바탕화면과 시작 메뉴가 같은 창을 사용한다.
function render(){
  const nf=projects.filter(p=>p.featured).length;
  document.querySelector('#count').textContent=`대표작 ${nf}개 · 실험·소규모 도구 ${projects.length-nf}개`;
  if(!show)return;
  const icon=id=>`<svg class="desk-icon" aria-hidden="true"><use href="images/desk-icons.svg#${id}"/></svg>`;
  const line=d=>`<svg class="desk-line" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const group=(featured,label)=>`<div class="file-group" role="group" aria-label="${label}">
    <div class="file-label">${label}</div>
    ${projects.map((p,i)=>!!p.featured===featured?`<button type="button" class="desk-file" data-pick="${i}" aria-controls="projectWindow" aria-expanded="false" title="${p.use}">
      <span class="folder">${icon(featured?'featured':'folder')}${icon(p.id)}</span><span>${p.name}</span></button>`:'').join('')}
  </div>`;
  const search=line('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6');
  show.innerHTML=`
  <div class="studio-monitor">
    <div class="mon-body desktop-case">
      <div class="desktop-screen">
    <div class="desk-space">
      <div class="desk-files">${group(true,'대표작')}${group(false,'실험·소규모 도구')}</div>
      <button type="button" class="desk-file watch-launch" aria-haspopup="dialog" aria-controls="watchViewer" title="3D 시계 자세히 보기">
        <img src="images/watch-preview.webp" width="84" height="84" draggable="false" alt="">3D 시계
      </button>
      <button type="button" class="desk-file recycle" aria-expanded="false" aria-controls="projectWindow">${icon('bin')}휴지통</button>
      <div class="desk-window" id="projectWindow" role="region" aria-labelledby="windowName" hidden>
        <div class="win-bar">
          <span id="windowName" tabindex="-1"></span>
          <button type="button" data-min title="최소화" aria-label="최소화">${line('M5 12h14')}</button>
          <button type="button" data-max title="최대화" aria-label="최대화">${line('M5 5h14v14H5z')}</button>
          <button type="button" data-shut title="닫기" aria-label="창 닫기">${line('M5 5l14 14M19 5 5 19')}</button>
        </div>
        <div class="device-tabs" role="group" aria-label="기기별 화면" hidden></div>
        <div class="win-body">
          <div class="dv-stage"><div class="dv-rig" data-show="both"><div class="mon" aria-hidden="true"><div class="mon-body"><div class="mon-screen"></div></div><div class="mon-neck"></div><div class="mon-base"></div></div><div class="ph" aria-hidden="true"><div class="ph-glass"><span class="ph-island"></span><span class="ph-bar"></span></div></div></div></div>
          <div class="dv-info" aria-live="polite"></div>
        </div>
        <div class="bin-body" hidden>${icon('bin')}휴지통이 비어 있습니다.</div>
      </div>
      <div class="desk-menu" id="deskMenu" tabindex="-1" hidden>
        <label>${search}<input type="search" placeholder="프로젝트 검색" aria-label="프로젝트 검색"></label>
        <strong>모든 프로젝트</strong>
        <div class="desk-results">${projects.map((p,i)=>`<button type="button" data-open="${i}">${icon(p.id)}${p.name}</button>`).join('')}</div>
        <p hidden>검색 결과가 없습니다.</p>
      </div>
    </div>
    <div class="taskbar" role="group" aria-label="작업 표시줄">
      <button type="button" class="desk-full" aria-pressed="false" title="전체 화면" aria-label="전체 화면">${line('M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}<span>전체 화면</span></button>
      <div class="task-center">
        <button type="button" data-menu aria-label="시작" title="시작" aria-controls="deskMenu" aria-expanded="false">${icon('start')}</button>
        <button type="button" data-menu class="task-search" aria-label="프로젝트 검색" aria-controls="deskMenu" aria-expanded="false">${search}<span>검색</span></button>
        <button type="button" data-menu aria-label="모든 프로젝트" title="모든 프로젝트" aria-controls="deskMenu" aria-expanded="false">${icon('folder')}</button>
        ${projects.map((p,i)=>p.featured?`<button type="button" data-pin="${i}" title="${p.name}" aria-label="${p.name} 바로가기">${icon(p.id)}</button>`:'').join('')}
        <button type="button" class="task-current" hidden></button>
      </div>
      <div class="tray">
        ${line('M2 8q10-9 20 0M5 12q7-7 14 0M8 16q4-4 8 0M11.5 19.5h1')}
        ${line('M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12')}
        <time></time>
      </div>
    </div>
      </div>
    </div>
    <div class="mon-neck" aria-hidden="true"></div>
    <div class="mon-base" aria-hidden="true"></div>
  </div>`;
  const q=s=>show.querySelector(s), all=s=>[...show.querySelectorAll(s)];
  const viewer=document.querySelector('#watchViewer');
  const watchButton=q('.watch-launch');
  watchButton.addEventListener('click',()=>{
    viewer.showModal();
    import('./graphics.js?v=desk-monitor-1').catch(error=>{
      console.error('시계 불러오기 실패',error);
      viewer.querySelector('.watch-poster span').textContent='3D 시계를 불러올 수 없습니다.';
    });
  });
  viewer.addEventListener('click',e=>{
    if(e.target===viewer)viewer.close();
  });
  const space=q('.desk-space'),win=q('.desk-window'),bar=q('.win-bar'),name=q('#windowName');
  const menu=q('.desk-menu'),input=q('input'),task=q('.task-current'),full=q('.desk-full');
  let active=null,origin=null;
  function clock(){
    const now=new Date(),pad=n=>String(n).padStart(2,'0');
    q('time').innerHTML=`${now.getHours()<12?'오전':'오후'} ${now.getHours()%12||12}:${pad(now.getMinutes())}<br>${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
  }
  clock();setInterval(clock,15000);
  function filter(){
    const term=input.value.toLowerCase().replace(/\s+/g,'');
    all('[data-open]').forEach((b,i)=>{
      const p=projects[i];
      b.hidden=![p.name,p.use,p.category,...Object.values(platforms[p.id])].join('').toLowerCase().replace(/\s+/g,'').includes(term);
    });
    q('.desk-menu p').hidden=!!q('[data-open]:not([hidden])');
  }
  function toggleMenu(on,button){
    menu.hidden=!on;
    all('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',on));
    if(on){
      origin=button;input.value='';filter();menu.scrollTop=0;
      // 터치 화면에서는 검색 단추를 눌렀을 때만 입력 칸을 고른다. 시작 단추로 열면 화면 키보드가 목록을 가리지 않는다.
      const touch=globalThis.matchMedia?.('(hover:none)').matches;
      (touch&&!button?.matches('.task-search')?menu:input).focus({preventScroll:true});
    }
  }
  function maximize(on){
    win.classList.toggle('maximized',on);
    win.style.left=win.style.top='';
    const b=q('[data-max]');
    b.title=on?'이전 크기로':'최대화';b.setAttribute('aria-label',b.title);
    b.innerHTML=line(on?'M8 8H4v12h12v-4M8 4h12v12H8z':'M5 5h14v14H5z');
    liveFit();
  }
  function visibility(on){
    win.hidden=!on;
    all('[aria-controls=projectWindow]').forEach(b=>b.setAttribute('aria-expanded',on&&b===active));
    if(on){
      name.focus({preventScroll:true});
      liveFit();
    }else active?.focus({preventScroll:true});
    task.classList.toggle('running',on);
  }
  function openFile(i){
    const p=projects[i],file=p?q(`[data-pick="${i}"]`):q('.recycle');
    if(active!==file){
      if(liveOn)liveSet(false);
      active=file;
      if(p)pick(i);else{picked=-1;q('.device-tabs').hidden=true}
      q('.win-body').hidden=!p;q('.bin-body').hidden=!!p;
      const title=p?p.name:'휴지통',badge=icon(p?p.id:'bin');
      name.innerHTML=badge+title;task.innerHTML=badge;task.hidden=false;
      all('[data-pin]').forEach(b=>b.hidden=+b.dataset.pin===i);
      task.title=title;task.setAttribute('aria-label',title+' 창 전환');
      win.style.left=win.style.top='';
      q('.win-body').scrollTop=0;
    }
    visibility(true);
  }
  function closeFile(){
    if(liveOn)liveSet(false);
    visibility(false);maximize(false);task.hidden=true;all('[data-pin]').forEach(b=>b.hidden=false);active=null;picked=-1;
  }
  input.addEventListener('input',filter);
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing)q('[data-open]:not([hidden])')?.click();
  });
  function expand(on){
    show.classList.toggle('desk-expanded',on);
    for(const sibling of [...document.querySelector('main').children,document.querySelector('header')]){
      if(sibling.id!=='projects')sibling.inert=on;
    }
    document.documentElement.classList.toggle('desk-lock',on);
    full.setAttribute('aria-pressed',on);
    full.title=on?'전체 화면 종료':'전체 화면';
    full.setAttribute('aria-label',full.title);
    full.querySelector('span').textContent=full.title;
    win.style.left=win.style.top='';liveFit();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b?.matches('[data-menu]')&&show.contains(b)){toggleMenu(menu.hidden,b);return}
    if(!menu.hidden&&!menu.contains(e.target))toggleMenu(false);
    if(!b||!show.contains(b))return;
    if(b.matches('[data-pick],[data-open],[data-pin],.recycle')){
      toggleMenu(false);openFile(Number(b.dataset.pick??b.dataset.open??b.dataset.pin));
    }else if(b===task)visibility(win.hidden);
    else if(b===full)expand(!show.classList.contains('desk-expanded'));
    else if(b.matches('[data-min]'))visibility(false);
    else if(b.matches('[data-shut]'))closeFile();
    else if(b.matches('[data-max]'))maximize(!win.classList.contains('maximized'));
    else if(b.matches('[data-view]')){if(view!==b.dataset.view)selectView(b.dataset.view)}
    else if(b.matches('[data-live]'))liveSet(!liveOn);
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){
      if(!menu.hidden){toggleMenu(false);origin?.focus()}
      else if(!win.hidden&&show.contains(e.target))closeFile();
      else if(show.classList.contains('desk-expanded')){expand(false);full.focus()}
    }
    if(!e.target.matches?.('[data-pick]')||!/^Arrow(Up|Down|Left|Right)$/.test(e.key))return;
    e.preventDefault();
    const step={Up:-3,Down:3,Left:-1,Right:1}[e.key];
    const n=(+e.target.dataset.pick+step+projects.length)%projects.length;
    q(`[data-pick="${n}"]`).focus();
  });
  // 제목 표시줄의 드래그 좌표를 페이지 확대 비율에 맞춘다.
  let drag=null;
  bar.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.target.closest('button')||win.classList.contains('maximized'))return;
    drag={x:e.clientX,y:e.clientY,left:win.offsetLeft,top:win.offsetTop,scale:space.getBoundingClientRect().width/space.clientWidth};
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener('pointermove',e=>{
    if(!drag)return;
    const fit=(value,max)=>Math.max(0,Math.min(value,max));
    win.style.left=fit(drag.left+(e.clientX-drag.x)/drag.scale,space.clientWidth-win.offsetWidth)+'px';
    win.style.top=fit(drag.top+(e.clientY-drag.y)/drag.scale,space.clientHeight-win.offsetHeight)+'px';
  });
  bar.addEventListener('lostpointercapture',()=>drag=null);
  bar.addEventListener('dblclick',e=>{if(!e.target.closest('button'))q('[data-max]').click()});
  addEventListener('resize',()=>{win.style.left=win.style.top=''});
  if(typeof ResizeObserver!=='undefined'){
    const fitScreens=new ResizeObserver(liveFit);
    devices.forEach(({screen})=>fitScreens.observe(q(screen)));
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-detail]');if(!b)return;const p=projects.find(x=>x.id===b.dataset.detail);document.querySelector('#detailBody').innerHTML=`<div class="eyebrow">${p.category} · ${b.dataset.platform||(b.dataset.cover===p.screens.mobile?platforms[p.id].mobile:platforms[p.id].pc||platforms[p.id].mobile)}${platforms[p.id].caption?' · '+platforms[p.id].caption:''}</div><h2 id="dialog-title">${p.name}</h2>${p.cover?`<img class="detail-cover" src="${b.dataset.cover||p.cover}" alt="${p.name} 대표 이미지">`:''}<p>${p.description}</p>${p.story?[['why','제작 계기'],['ai','AI 활용'],['mine','내가 한 판단']].filter(([k])=>p.story[k]).map(([k,t])=>`<h3>${t}</h3><p class="story">${p.story[k]}</p>`).join(''):''}<h3>${p.category==='기획'?'기획한 기능':'주요 기능'}</h3><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><h3>사용한 기술</h3><p>${p.tech.join(' · ')}</p><div class="detail-status">${p.note}</div>${p.links.length?'<h3>서비스 링크</h3>'+p.links.map(([label,url])=>`<div class="linklabel">${label}</div><a class="url" href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`).join(''):''}`;dialog.setAttribute('aria-labelledby','dialog-title');dialog.showModal()});document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});render();
