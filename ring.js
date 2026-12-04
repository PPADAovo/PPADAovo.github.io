// 첫 화면 무대: 유리 카드가 세로로 서서 고리를 이루고 돈다(위에서 비스듬히 내려다본 모습). 고른 카드는 앞으로 나와 그대로 상세 화면이 된다.
// 고리는 캔버스 한 장에 벡터로 직접 그린다. 예전에는 카드마다 HTML 요소를 3D 로 돌렸는데, 브라우저가 카드를 한 번 그린 그림(텍스처)으로 만들어
// 늘이고 줄이다 보니 큰 화면에서 흐려지거나, 메모리가 모자라면 낮은 해상도 그림으로 바뀌어 계단처럼 깨져 보였다
// 카드와 상세 화면의 그림은 app.js 프로젝트 항목의 cover 사진을 쓴다. cover 가 없으면 색 타일, 사진을 못 불러오면 default-cover.svg.
(()=>{
const hero=document.querySelector('.hero'),featured=document.querySelector('.featured');
if(!hero||!featured)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HUES=[232,262,205,286,246,318,192,272,220];           // 프로젝트별 타일 색상
const AZ=-7,AX=-30;                                          // 고리를 내려다보는 각도(도). 카드는 눕히지 않고 세워 둔다
const PULL=.95,HOLD=4.2;                                     // 카드가 나오는 시간(초), 자동으로 연 상세 화면을 띄워 두는 시간(초)
const TOUR=false;                                            // 카드가 차례로 저절로 열리는 둘러보기. 꺼 둔다: 카드는 누르거나 방향키로 골랐을 때만 열린다(true 로 바꾸면 다시 켜진다)
const n=projects.length,pad=i=>String(i+1).padStart(2,'0');
const art=p=>p.cover?`<img src="${p.cover}" alt="" draggable="false">`:`<span class="t t1"></span><span class="t t2"></span><span class="t t3">${p.icon}</span><span class="orb"></span>`;

// 무대를 만들고 기존 소개 글을 그 안으로 옮긴다
const stage=document.createElement('section');stage.className='stage';stage.setAttribute('aria-label','프로젝트 둘러보기');
stage.innerHTML=`<div class="stage-light" aria-hidden="true"></div><div class="stage-in"><div class="stage-copy"><div class="sel-copy" aria-live="polite"><div class="sel-no"></div><div class="sel-name"></div><div class="sel-meta"></div></div></div><div class="stage-mark" aria-hidden="true" data-t="PPADA">PPADA</div><div class="scene"><canvas class="ring-canvas" aria-hidden="true"></canvas></div></div>`;
hero.before(stage);stage.querySelector('.stage-copy').prepend(hero);featured.remove();document.documentElement.classList.add('has-stage');
const $=s=>stage.querySelector(s),scene=$('.scene'),cv=$('.ring-canvas'),ctx=cv.getContext?cv.getContext('2d'):null;scene.tabIndex=0;scene.setAttribute('role','group');scene.setAttribute('aria-label','프로젝트 고리. 좌우 방향키로 프로젝트를 고르고 Esc 로 닫습니다');

scene.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.src.endsWith('/default-cover.svg'))t.src='default-cover.svg'},true);

// 회전 계산(쿼터니언). CSS rotateX/Y/Z 와 같은 방향
const D=Math.PI/180;
const qAx=(x,y,z,deg)=>{const h=deg*D/2,s=Math.sin(h);return[x*s,y*s,z*s,Math.cos(h)]};
const qMul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qRot=(q,v)=>{const[x,y,z,w]=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]};
const slerp=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){d=-d;s=-1}let p=1-t,q=t;if(d<.9995){const th=Math.acos(d),sn=Math.sin(th);p=Math.sin((1-t)*th)/sn;q=Math.sin(t*th)/sn}return a.map((v,i)=>v*p+b[i]*q*s)};
// 날아오는 동안의 상세 화면(HTML 요소)에 쓰는 3D 행렬. 원근까지 이 행렬 안에 넣는다: 원근을 무대(부모)에 걸면 다 열려서 평면에 놓인 뒤에도
// 브라우저가 낮은 해상도로 그린 그림을 늘려 붙여 글자와 사진이 깨져 보인다
const mat=(q,p,s,sy)=>{const[x,y,z,w]=q,m=[(1-2*(y*y+z*z))*s,2*(x*y+w*z)*s,2*(x*z-w*y)*s,0,2*(x*y-w*z)*sy,(1-2*(x*x+z*z))*sy,2*(y*z+w*x)*sy,0,2*(x*z+w*y),2*(y*z-w*x),1-2*(x*x+y*y),0,p[0],p[1],p[2],1];const kx=C[0]/CAM,ky=C[1]/CAM;for(let k=0;k<16;k+=4){m[k]-=kx*m[k+2];m[k+1]-=ky*m[k+2];m[k+3]-=m[k+2]/CAM}return'matrix3d('+m.map(v=>+v.toFixed(7)).join(',')+')'};
const qB=qMul(qAx(0,0,1,AZ),qAx(1,0,0,AX));
const wrap=d=>((d+180)%360+360)%360-180,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

// 끌어서 돌리기는 고리 중심을 기준으로 한 포인터의 각도를 따른다. 기울어진 고리를 펴서 각도를 재므로
// 고리의 앞쪽이든 뒤쪽이든 포인터가 시계 방향으로 가면 고리도 시계 방향으로 돌고, 잡은 카드가 손을 따라온다
const KY=Math.abs(Math.sin(AX*D))||1,cz=Math.cos(-AZ*D),sz=Math.sin(-AZ*D),flat=(x,y)=>Math.atan2((x*sz+y*cz)/KY,x*cz-y*sz)/D;
const pAng=e=>{const r=scene.getBoundingClientRect(),z=r.width/scene.offsetWidth||1;return flat((e.clientX-r.left)/z-W/2-C[0],(e.clientY-r.top)/z-H/2-C[1])};
const sAng=a=>{const v=qRot(qMul(qB,qAx(0,1,0,a)),[1,0,0]);return flat(v[0],v[1])},aSign=Math.sign(wrap(sAng(5)-sAng(0)))||1;
// 고리는 화면에서 반시계 방향으로 천천히 돈다. DIR 은 그 방향이 spin 값으로는 어느 쪽인지
const DIR=-aSign,AUTO=reduce?0:DIR*5;

let cards=[],mobile=null,W=0,H=0,SW=0,RS=1,U=0,C=[0,0,0],S=1,R=0,P=[0,0,0],qP=qAx(0,1,0,0),exit=0,zmax=1,CAM=1000,arc=0;
let spin=20,vel=AUTO,target=null,sel=-1,selCard=null,dim=0,tour=TOUR&&!reduce,tourT=0,visible=true,drag=null,last=0,hover=false,quiet=0,Q=1,slow=0;

// 프로젝트 한 개에 카드 한 장(중복 없음). 그 사이는 빈 유리판으로 채워 고리를 잇는다. 도는 방향으로 01, 02, 03 … 순서
function build(gap){scene.querySelectorAll('.panel').forEach(el=>el.remove());cards=[];const count=n*gap;arc=-DIR*360/count;
  for(let i=0;i<count;i++)cards.push({k:i%gap===0?i/gap:-1,th:arc*i,pull:0,goal:0})}
// 카드에 넣을 프로젝트 사진. 못 불러오면 default-cover.svg, 그것도 없으면 색 타일로 그린다
const pics=projects.map(p=>{if(!p.cover||typeof Image==='undefined')return null;const im=new Image();im.onerror=()=>{if(!/default-cover\.svg$/.test(im.src))im.src='default-cover.svg'};im.onload=()=>{if(reduce)frame(performance.now())};im.src=p.cover;return im});
// 시험과 점검용: 지금 고리에 놓인 카드들(프로젝트 번호, 화면 위치, 깊이)
scene.ringState=()=>cards.map(c=>({project:c.k,x:c.A?c.A[4]:0,y:c.A?c.A[5]:0,z:c.z||0}));

// 크기는 모두 확대(zoom) 전의 CSS px 로 잰다. 큰 화면에서는 페이지 전체가 확대되므로, 화면 좌표와 섞으면 어긋난다
function layout(){const hd=document.querySelector('header');if(hd&&hd.offsetHeight)document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px');
  W=scene.clientWidth;H=scene.clientHeight;const m=W<700;scene.style.setProperty('--sh',H+'px');
  if(m!==mobile){mobile=m;build(m?2:3);if(sel>=0){const k=sel;sel=-1;selCard=null;select(k)}}
  // 고리의 중심을 화면 오른쪽 끝에 두어 왼쪽 절반만 보이게 하고, 그만큼 크게 그린다. 원근의 기준점(카메라)도 고리 중심 정면에 둔다
  SW=stage.clientWidth||W;U=Math.max(1,m?Math.min(SW*1.45,H*1.1):Math.min(SW*.74,H*1.36));C=[SW/2,-H*.09,0];S=U*.31/240;R=U*.42;CAM=Math.max(1000,U*2.3);
  // 캔버스는 무대 폭 전체를 덮고, 화면의 실제 픽셀 수(페이지 확대 × 기기 배율)만큼의 해상도로 그린다. 그래서 어떤 화면에서도 선이 또렷하다
  const zoom=parseFloat(document.documentElement.style.zoom)||1;RS=zoom*(window.devicePixelRatio||1)*Q;if(SW*H*RS*RS>12e6)RS=Math.sqrt(12e6/(SW*H));
  cv.style.cssText=`left:${(W-SW)/2}px;width:${SW}px;height:${H}px`;cv.width=Math.max(1,Math.round(SW*RS));cv.height=Math.max(1,Math.round(H*RS));
  P=[m?0:W*.135,0,0];qP=qAx(0,1,0,0);for(const c of cards)if(c.panel){c.pw=c.panel.offsetWidth;c.ph=c.panel.offsetHeight;c.rest=false}
  // 카드가 빠져나올 자리(왼쪽 앞)와 고리의 앞뒤 깊이
  let bs=-1e9;zmax=1;for(let a=0;a<360;a+=2){const v=qRot(qMul(qB,qAx(0,1,0,a)),[R,0,0]),s=v[2]*.6-v[0];if(s>bs){bs=s;exit=a}zmax=Math.max(zmax,Math.abs(v[2]))}}

const detail=k=>{const p=projects[k];return`<div class="p-top"><p class="p-kicker">${p.category}<span>${pad(k)} / ${pad(n-1)}</span></p><button class="p-x" type="button" aria-label="프로젝트 닫기"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></button></div><h2 class="p-title">${p.name}</h2><div class="p-art art" style="--h:${HUES[k%HUES.length]}">${art(p)}</div><p class="p-desc">${p.description}</p><div class="p-tags">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div><div class="p-cta"><span class="p-status">${p.status}</span><button type="button" data-detail="${p.id}">상세 보기</button>${p.links.length?`<a href="${p.links[0][1]}" target="_blank" rel="noopener noreferrer">${p.live?'사이트 방문':'관련 사이트'}</a>`:''}</div>`};

// 왼쪽 문구의 '전…부' 사이 글자: 펼치는 움직임은 CSS 가 하고(ring.css), 여기서는 '부.'를 얼마나 밀지(글자 너비)만 재서 넘긴다
function unfoldFit(){const t=stage.querySelector('.unfold>span'),h=stage.querySelector('.hero h1');if(t&&h&&t.offsetWidth){h.style.setProperty('--uw',t.offsetWidth+'px');try{buMask(t,h)}catch(e){}}}
// '부'를 보이지 않는 캔버스에 그려 ㅜ 의 가로획 아래 끝(꺾이는 높이)과 세로획 왼쪽 끝(더 들어갈 길이)을 잰다. 글꼴이 바뀌어도 맞는다
function buMask(t,h){const bu=stage.querySelector('.bu-in')||stage.querySelector('.bu');if(!bu||!t.offsetHeight)return;const cs=getComputedStyle(bu),F=parseFloat(cs.fontSize);if(!F)return;
  const cv=document.createElement('canvas'),W=Math.ceil(F*1.6),H=Math.ceil(F*2),base=Math.round(F*1.4);cv.width=W;cv.height=H;const g=cv.getContext('2d',{willReadFrequently:true});if(!g)return;
  g.font=`${cs.fontStyle} ${cs.fontWeight} ${F}px ${cs.fontFamily}`;g.textBaseline='alphabetic';g.fillText('부',0,base);
  const d=g.getImageData(0,0,W,H).data,row=y=>{let l=-1,r=-1;for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>80){if(l<0)l=x;r=x}return[l,r]};
  let gl=W,gr=0,bottom=-1;for(let y=0;y<H;y++){const[l,r]=row(y);if(l>=0){gl=Math.min(gl,l);gr=Math.max(gr,r);bottom=y}}if(bottom<0)return;
  let y=bottom,stem=W;for(;y>=0;y--){const[l,r]=row(y);if(l<0||r-l>(gr-gl)*.45)break;stem=Math.min(stem,l)}if(stem>=W||y<0)return;      // 아래에서부터 좁은 줄 = 세로획, 처음 만나는 넓은 줄 = 가로획의 아래 끝
  const p=document.createElement('span');p.style.cssText='display:inline-block;width:0;height:0';bu.append(p);const by=p.getBoundingClientRect().bottom;p.remove();
  const tr=t.getBoundingClientRect(),k=tr.height/t.offsetHeight,sy=clamp((by-(base-y-1)*k-tr.top)/tr.height*100+3,0,100);
  h.style.setProperty('--usy',sy.toFixed(1)+'%');h.style.setProperty('--udx',(stem+1)+'px')}
function sync(){stage.classList.toggle('sel',sel>=0);
  if(sel>=0){const p=projects[sel];$('.sel-no').textContent=`프로젝트 ${pad(sel)}`;$('.sel-name').textContent=p.name;$('.sel-meta').textContent=`SELECTED WORKS · ${p.category}`}}

// 상세 화면은 카드와 같은 자리·같은 크기로 겹쳐 두고, 카드가 커지는 동안 그 안에서 서서히 드러난다(따로 뜨는 창이 아니다)
function panelFor(c){if(c.panel)return;const el=document.createElement('article');el.className='panel';el.setAttribute('aria-label',`${projects[c.k].name} 상세`);el.innerHTML=detail(c.k);scene.append(el);c.panel=el;c.pw=el.offsetWidth;c.ph=el.offsetHeight}
function select(k){k=(k%n+n)%n;if(k===sel)return;if(selCard){selCard.goal=0;if(reduce)selCard.pull=0}let best=null,bd=1e9;
  for(const c of cards){if(c.k!==k||c===selCard)continue;const d=wrap(exit-spin-c.th);if(Math.abs(d)<Math.abs(bd)){bd=d;best=c}}
  panelFor(best);target=spin+bd;selCard=best;best.goal=1;sel=k;tourT=0;if(reduce){spin=target;best.pull=1}sync()}
// 자동으로 열고 닫기: 고리를 당겨 오지 않는다. 고리는 제 속도로 계속 돌고, 차례가 된 카드가 나올 자리에 왔을 때만 연다
let passed=null,passN=0,need=3,opened=0,first=true;
// '부.' 활시위 모션과 박자 맞추기. 모션 한 번 = 3초(앞 2초 움직임 + 뒤 1초 쉼), 창이 닫힌 뒤에는 BOW_DELAY 만큼 기다렸다 다시 시작한다(ring.css 의 .bu-in 과 같은 값)
const BOW=3000,BOW_MOVE=2000,BOW_DELAY=1100,bowEl=stage.querySelector('.bu-in');
const bowAnim=()=>bowEl&&bowEl.getAnimations?bowEl.getAnimations()[0]:null;
function bowRest(){const an=bowAnim();if(!an)return true;const t=+an.currentTime||0;return t<BOW_DELAY||(t-BOW_DELAY)%BOW>=BOW_MOVE}
// 곧 창이 열릴 참이면(다음에 지나갈 창이 열릴 차례이고 2.6초 안에 도착) 쉬는 자리에서 모션을 멈춰 두어, 당기는 도중에 창이 튀어나오지 않게 한다
function bowSync(){const an=bowAnim();if(!an)return;let soon=false;
  if(tour&&sel<0&&tourT>=0&&(first||passN+1>=need)){let near=1e9;for(const c of cards){if(c.k<0||(first&&c.k!==0))continue;const r=wrap(exit-spin-c.th)*DIR;if(r>0&&r<near)near=r}soon=near/Math.max(1,Math.abs(vel))<2.6}
  if(soon&&bowRest()){if(an.playState==='running')an.pause()}else if(an.playState==='paused')an.play()}
function open(c){panelFor(c);selCard=c;c.goal=1;sel=c.k;tourT=0;target=null;sync()}
function shut(){selCard.goal=0;selCard=null;sel=-1;tourT=0;sync()}
function close(){if(selCard){selCard.goal=0;if(reduce)selCard.pull=0}selCard=null;sel=-1;target=null;vel=AUTO;tour=TOUR&&!reduce;tourT=-4;sync()}
const user=()=>{tour=false};

function frame(now){
  const raw=(now-last)/1000||0,dt=Math.min(.05,raw);last=now;
  // 기기가 버거워 프레임이 계속 늦으면(1초 넘게 30fps 아래) 그리는 해상도를 한 단계씩 낮춰 움직임을 지킨다. Q 는 그 배율(최저 0.5)
  if(!reduce&&raw<.25){slow=raw>.034?slow+raw:Math.max(0,slow-raw*2);if(slow>1.2&&Q>.5){Q=Math.max(.5,Q*.8);slow=0;layout()}}
  if(quiet>0)quiet-=dt;
  if(tour&&!drag&&!dialog.open&&quiet<=0&&scrollY<60){
    if(tourT<0)tourT+=dt;
    else if(sel<0){for(const c of cards){if(c.k<0||c.pull>0)continue;const r=wrap(exit-spin-c.th)*DIR;if(r<=0&&r>-4){
      // 지나가는 창을 세다가 차례가 된 창만 연다: 1번부터 시작해 두 장을 건너뛰고 세 번째. 세 번 열 때마다 한 장을 더 건너뛰어 다음 바퀴에는 다른 창들이 열린다
      if(c!==passed){passed=c;if(first?c.k===0:++passN>=need){if(bowRest()){first=false;passN=0;opened++;need=opened%3===0?4:3;open(c)}}}break}}}
    else if(!hover){tourT+=dt;if(tourT>HOLD)shut()}}
  bowSync();
  if(!drag){if(target!==null){spin+=(target-spin)*(1-Math.exp(-dt*3.4));target+=dt*AUTO*.15}else{spin+=vel*dt;vel+=(AUTO-vel)*(1-Math.exp(-dt*1.4))}}
  dim+=((sel>=0?1:0)-dim)*(1-Math.exp(-dt*4));
  for(const c of cards){if(!reduce&&c.pull!==c.goal)c.pull=clamp(c.pull+(c.goal>c.pull?dt:-dt)/PULL,0,1);
    const q0=qMul(qB,qAx(0,1,0,spin+c.th)),v=qRot(q0,[R,0,0]);let p=[C[0]+v[0],C[1]+v[1],v[2]],q=q0,sx=S,sy=S,fog=clamp((zmax-v[2])/(2*zmax),0,1)*.3+dim*.25,o=1;
    // 마우스를 올린 카드는 살짝 떠오른다: 위로 조금 올라오고, 아주 조금 커지고, 안개가 걷힌다(lift 0~1)
    c.lift=reduce?(c===hoverCard?1:0):clamp((c.lift||0)+(c===hoverCard&&sel<0&&!drag?dt:-dt)/.2,0,1);
    if(c.lift>0&&c.pull===0){const l=ease(c.lift);p[1]-=22*S*l;sx=sy=S*(1+.045*l);fog*=1-.7*l}
    if(c.pull>0){const e=ease(c.pull);p=[p[0]+(P[0]-p[0])*e,p[1]+(P[1]-p[1])*e,p[2]+(P[2]-p[2])*e+Math.sin(Math.PI*e)*90];q=slerp(q,qP,e);sx=S+(c.pw/240-S)*e;sy=S+(c.ph/156-S)*e;fog*=1-e;
      let mix=clamp((e-.3)/.5,0,1);mix=mix*mix*(3-2*mix);o=1-mix;
      // 선명도: 날아오는 동안에는 3D 로 그리지만, 다 열리면 3D 를 풀고 화면 픽셀에 딱 맞는 평면 자리에 놓는다.
      // 3D 상태(기울임, 앞으로 당김)로 두면 브라우저가 글자와 사진을 한 번 그린 그림을 늘려 붙여서 깨져 보인다
      const ps=c.panel.style;
      if(c.pull===1){if(!c.rest){c.rest=true;ps.willChange='auto';ps.transform=`translate(${Math.round(W/2+P[0]-c.pw/2)-W/2}px,${Math.round(H/2+P[1]-c.ph/2)-H/2}px)`;ps.opacity=1;ps.pointerEvents='auto'}}
      else{if(c.rest){c.rest=false;ps.willChange=''}ps.transform='translate(-50%,-50%) '+mat(q,p,sx*240/c.pw,sy*156/c.ph);ps.opacity=mix;ps.pointerEvents=e>.95?'auto':'none'}}
    else if(c.panel&&!c.goal){c.panel.remove();c.panel=null}
    const nz=qRot(q,[0,0,1]);c.back=nz[0]*(p[0]-C[0])+nz[1]*(p[1]-C[1])+nz[2]*(p[2]-CAM)>0;
    c.z=p[2];c.fog=fog;c.o=o;c.A=affine(q,p,sx,sy);c.A2=affine(q,[p[0]-nz[0]*10,p[1]-nz[1]*10,p[2]-nz[2]*10],sx,sy);c.hz=ringPt(spin+c.th+arc/2)[2]}
  draw();
  if(visible&&!reduce)requestAnimationFrame(frame)}
const kick=()=>requestAnimationFrame(t=>{last=t;frame(t)});

// ── 그리기 ──────────────────────────────────────────────────────────────
// 원근: 카메라는 고리 중심 정면으로 CAM 만큼 떨어져 있다. 화면 좌표 = 중심 + (점 - 중심) × CAM/(CAM - z)
const proj=p=>{const s=CAM/(CAM-p[2]);return[C[0]+(p[0]-C[0])*s,C[1]+(p[1]-C[1])*s]};
const ringPt=a=>{const v=qRot(qMul(qB,qAx(0,1,0,a)),[R,0,0]);return[C[0]+v[0],C[1]+v[1],v[2]]};
// 카드 한 장을 화면에 놓는 2D 변환(카드 중심에서 원근을 곧게 편 것). 이 변환을 걸고 카드 안 좌표(가로 ±120, 세로 ±78)로 그리면
// 테두리·글자·사진이 모두 그 자리에서 벡터로 그려진다
function affine(q,p,sx,sy){const s=CAM/(CAM-p[2]),k=s/(CAM-p[2]),ex=qRot(q,[sx,0,0]),ey=qRot(q,[0,sy,0]),dx=p[0]-C[0],dy=p[1]-C[1];
  return[s*ex[0]+dx*k*ex[2],s*ex[1]+dy*k*ex[2],s*ey[0]+dx*k*ey[2],s*ey[1]+dy*k*ey[2],C[0]+dx*s,C[1]+dy*s]}
const font=(w,px)=>`${w} ${px}px Pretendard,"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif`;
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
let glass=null;
function drawCard(c,T){const own=c.k>=0;ctx.globalAlpha=c.o;
  // 뒤판(유리의 두께)
  T(c.A2);rr(-120,-78,240,156,14);ctx.fillStyle='rgba(150,200,215,.06)';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='rgba(150,235,240,.3)';ctx.stroke();
  // 앞판
  T(c.A);rr(-120,-78,240,156,14);ctx.fillStyle=glass[own?0:1];ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(-105+i*10,-67,3,0,7);ctx.fill()}
  if(own){const p=projects[c.k],im=pics[c.k];ctx.save();if(c.back)ctx.scale(-1,1);          // 뒤에서 보이는 카드는 글자와 그림을 뒤집어 바로 읽히게 한다
    ctx.save();rr(-110,-57,220,107,7);ctx.clip();
    if(im&&im.complete&&im.naturalWidth){const k=Math.max(220/im.naturalWidth,107/im.naturalHeight),sw=220/k,sh=107/k;ctx.drawImage(im,(im.naturalWidth-sw)/2,0,sw,sh,-110,-57,220,107)}
    else{const h=HUES[c.k%HUES.length],g=ctx.createLinearGradient(-110,-57,110,50);g.addColorStop(0,`hsl(${h} 82% 66%)`);g.addColorStop(1,`hsl(${h+46} 70% 38%)`);ctx.fillStyle=g;ctx.fillRect(-110,-57,220,107);
      ctx.fillStyle='rgba(255,255,255,.92)';ctx.font=font(800,44);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.icon,0,-3)}
    ctx.restore();
    ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.font=font(600,14);const no=pad(c.k),nw=ctx.measureText(no).width;ctx.fillStyle='#a9e8ee';ctx.fillText(no,-108,68);
    ctx.font=font(700,14);ctx.fillStyle='#fff';ctx.fillText(p.name,-102+nw,68,210-nw);ctx.restore()}
  else{ctx.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<3;i++){rr(-106,-46+i*14,i<2?212:119,4,2);ctx.fill()}}
  if(c.fog>.004){rr(-120,-78,240,156,14);ctx.fillStyle=`rgba(5,7,12,${c.fog.toFixed(3)})`;ctx.fill()}
  rr(-120,-78,240,156,14);ctx.lineWidth=1.5;ctx.strokeStyle=own?'rgba(205,245,248,.52)':'rgba(190,240,245,.32)';ctx.stroke();ctx.globalAlpha=1}
function draw(){if(!ctx)return;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.imageSmoothingQuality='high';ctx.lineCap='round';ctx.lineJoin='round';
  const ox=SW/2,oy=H/2,T=A=>ctx.setTransform(RS*A[0],RS*A[1],RS*A[2],RS*A[3],RS*(A[4]+ox),RS*(A[5]+oy)),flat=()=>ctx.setTransform(RS,0,0,RS,RS*ox,RS*oy);
  if(!glass){const g=(a,b,c)=>{const l=ctx.createLinearGradient(-120,-78,120,78);l.addColorStop(0,a);l.addColorStop(.55,b);l.addColorStop(1,c);return l};
    glass=[g('rgba(222,238,244,.26)','rgba(150,178,196,.12)','rgba(255,255,255,.18)'),g('rgba(205,228,238,.14)','rgba(140,170,190,.045)','rgba(255,255,255,.08)')]}
  // 바닥 궤도 둘(고리 아래에 누운 원)
  flat();[[R*1.38,U*.12,'rgba(170,235,240,.4)'],[R*1.56,U*.13,'rgba(170,235,240,.16)']].forEach(([r,dy,col])=>{ctx.beginPath();
    for(let i=0;i<=96;i++){const t=i/96*Math.PI*2,v=qRot(qB,[r*Math.cos(t),dy,r*Math.sin(t)]),s=proj([C[0]+v[0],C[1]+v[1],v[2]]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])}ctx.lineWidth=1;ctx.strokeStyle=col;ctx.stroke()});
  // 카드와, 카드를 꿰는 빛나는 원의 토막들을 먼 것부터 차례로 그린다. 원은 카드 사이사이 토막으로 나눠 깊이 순서에 끼워 넣는다
  let hot=false;try{hot=scene.matches(':focus-visible')}catch(e){}
  const items=[];cards.forEach((c,i)=>{items.push([c.pull>0?1e9:c.z,c]);items.push([c.hz,i])});items.sort((a,b)=>a[0]-b[0]);
  for(const[,it]of items){if(typeof it!=='number'){drawCard(it,T);continue}
    flat();ctx.beginPath();const a0=spin+cards[it].th;for(let k=0;k<=6;k++){const s=proj(ringPt(a0+arc*k/6));k?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])}
    ctx.lineCap='butt';ctx.strokeStyle=`rgba(110,230,235,${hot?.2:.1})`;ctx.lineWidth=hot?14:9;ctx.stroke();ctx.strokeStyle=`rgba(110,230,235,${hot?.4:.22})`;ctx.lineWidth=4.5;ctx.stroke();
    ctx.strokeStyle=hot?'#e4fdff':'rgba(170,245,248,.9)';ctx.lineWidth=1.6;ctx.stroke();ctx.lineCap='round'}}
// 화면의 한 점에 놓인 프로젝트 카드(가까운 것부터). 빈 유리판은 통과한다
function cardAt(e){const r=cv.getBoundingClientRect(),z=r.width/cv.offsetWidth||1,x=(e.clientX-r.left)/z-SW/2,y=(e.clientY-r.top)/z-H/2;
  return cards.filter(c=>c.k>=0&&c.A&&c.o>.5).sort((a,b)=>b.z-a.z).find(c=>{const[a,b,cc,d,ex,ey]=c.A,det=a*d-b*cc;if(!det)return false;const u=(d*(x-ex)-cc*(y-ey))/det,v=(a*(y-ey)-b*(x-ex))/det;return Math.abs(u)<=120&&Math.abs(v)<=78})}

// 조작: 카드를 누르면 고르고, 끌면 고리가 돈다(상세 화면이 열려 있으면 손가락으로 길게 옆으로 밀어 이전·다음). 화면에 조작 버튼은 두지 않는다
scene.addEventListener('pointerdown',e=>{const inPanel=!!e.target.closest('.panel');if(inPanel)tour=false;if(e.target.closest('.panel button,.panel a')||e.button)return;drag={x:e.clientX,y:e.clientY,moved:false,t:performance.now(),a:0,v:0,inPanel}});
let hoverCard=null;
scene.addEventListener('pointerleave',()=>{hover=false;hoverCard=null;scene.classList.remove('over');if(reduce)frame(performance.now())});
scene.addEventListener('pointermove',e=>{hover=!!e.target.closest('.panel');
  if(!drag&&e.pointerType!=='touch'){const h=hover||sel>=0?null:cardAt(e);if(h!==hoverCard){hoverCard=h;scene.classList.toggle('over',!!h);if(reduce)frame(performance.now())}}
  if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  // 손가락은 세로로 밀면 페이지가 넘어가야 하므로 가로로 시작할 때만 잡고, 마우스는 어느 방향이든 잡는다
  if(!drag.moved){if(Math.hypot(dx,dy)<7||(e.pointerType==='touch'&&Math.abs(dx)<Math.abs(dy)))return;drag.moved=true;drag.a=pAng(e);drag.t=performance.now();if(scene.setPointerCapture&&e.pointerId!==undefined)scene.setPointerCapture(e.pointerId);scene.classList.add('drag');user()}
  if(sel<0){const a=pAng(e),d=wrap(a-drag.a)*aSign,t=performance.now();drag.a=a;spin+=d;drag.v=d/Math.max(.008,(t-drag.t)/1000);drag.t=t;if(reduce)frame(t)}});
const drop=e=>{if(!drag)return;const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y;drag=null;scene.classList.remove('drag');
  if(e.type==='pointercancel')return;
  // 상세 화면이 열려 있을 때 이전·다음으로 넘기는 것은 손가락으로 길게, 분명히 옆으로 밀었을 때만. 스크롤하려다 조금 옆으로 흐른 것이나
  // 마우스로 끈 것, 상세 화면 안에서 시작한 것은 넘기지 않는다(예전에는 40px 만 움직여도 넘어갔다)
  if(d.moved){if(sel>=0){if(e.pointerType==='touch'&&!d.inPanel&&Math.abs(dx)>Math.max(90,W*.22)&&Math.abs(dx)>Math.abs(dy)*2)select(sel-Math.sign(dx))}else{vel=clamp(d.v,-240,240);tour=TOUR&&!reduce;tourT=-6}}
  else if(!e.target.closest('.panel')){const c=cardAt(e);if(c){user();select(c.k)}else if(sel>=0){user();close()}}
  if(reduce)frame(performance.now())};
scene.addEventListener('pointerup',drop);scene.addEventListener('pointercancel',drop);
scene.addEventListener('click',e=>{if(e.target.closest('.p-x')){user();close();scene.focus({preventScroll:true});if(reduce)frame(performance.now())}});
const step=d=>{user();select(sel<0?0:sel+d);if(reduce)frame(performance.now())};
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key==='Escape'&&sel>=0){user();close();if(reduce)frame(performance.now())}});

const relayout=()=>{layout();if(reduce)frame(performance.now())};new ResizeObserver(relayout).observe(scene);addEventListener('resize',relayout);
new IntersectionObserver(([en])=>{const was=visible;visible=en.isIntersecting;if(visible&&!was&&!reduce)kick()}).observe(stage);
// 스크롤하는 동안에도 고리는 쉬지 않고 계속 돈다(예전에는 스크롤하면 잠깐 멈췄다).

// 첫 화면과 프로젝트 목록 사이는 평소처럼 스크롤한다(휠 한 번에 한 장씩 저절로 넘기던 움직임은 없앴다).
// 제목 가운데 낱말(기획·설계·디자인·배포)에 마우스를 올리면 첫 화면 바탕에 그 낱말에 맞는 화면 사진이 옅게 깔린다. img 에 사진 경로를 적는다
const WORD_BG={plan:{img:'images/weeding.jpg'},arch:{img:'images/gemma.jpg'},design:{img:'images/calendar.jpg'},ship:{img:'images/laundry.jpg'}};
const wordBg=document.createElement('div');wordBg.className='word-bg';wordBg.setAttribute('aria-hidden','true');wordBg.innerHTML='<img alt="">';stage.prepend(wordBg);
function wordShow(k){const w=WORD_BG[k];if(!w||!w.img){wordBg.classList.remove('on');return}const im=wordBg.querySelector('img');if(im.getAttribute('src')!==w.img)im.src=w.img;wordBg.classList.add('on')}
const heroTitle=stage.querySelector('.hero h1');
if(heroTitle){heroTitle.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('[data-k]');if(b)wordShow(b.dataset.k)});heroTitle.addEventListener('pointerleave',()=>wordShow(null))}
layout();sync();frame(performance.now());unfoldFit();addEventListener('resize',unfoldFit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(unfoldFit);

// 마우스를 따라다니는 빛: 무대 위에서 움직이면 빛이 조금 늦게 따라오고, 닿은 자리의 PPADA 글자가 밝아진다. 터치에서는 켜지 않는다
(function(){const light=$('.stage-light'),mark=$('.stage-mark');if(!light||!mark)return;
  // 후광 필터: 글자를 두 겹으로 번지게 한 뒤(가까운 빛 + 멀리 퍼지는 빛) 글자 모양만큼 도려내, 빛이 글자 바깥에만 남게 한다
  stage.insertAdjacentHTML('beforeend','<svg class="stage-defs" aria-hidden="true" focusable="false"><filter id="ppada-halo" x="-25%" y="-70%" width="150%" height="240%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="4" result="a"/><feGaussianBlur in="SourceGraphic" stdDeviation="13" result="b"/><feMerge result="m"><feMergeNode in="b"/><feMergeNode in="a"/></feMerge><feComposite in="m" in2="SourceAlpha" operator="out"/></filter></svg>');
  let tx=0,ty=0,x=0,y=0,on=false,raf=0;
  const put=()=>{const s=stage.getBoundingClientRect(),m=mark.getBoundingClientRect();if(!s.width||!m.width)return;
    light.style.setProperty('--lx',((x-s.left)/s.width*100).toFixed(2)+'%');light.style.setProperty('--ly',((y-s.top)/s.height*100).toFixed(2)+'%');
    mark.style.setProperty('--lx',((x-m.left)/m.width*100).toFixed(2)+'%');mark.style.setProperty('--ly',((y-m.top)/m.height*100).toFixed(2)+'%')};
  const step=()=>{raf=0;x+=(tx-x)*.14;y+=(ty-y)*.14;if(Math.abs(tx-x)<.3&&Math.abs(ty-y)<.3){x=tx;y=ty}put();if(x!==tx||y!==ty)raf=requestAnimationFrame(step)};
  stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX;ty=e.clientY;if(!on||reduce){on=true;x=tx;y=ty;stage.classList.add('lit')}if(!raf)raf=requestAnimationFrame(step)});
  stage.addEventListener('pointerleave',()=>{on=false;stage.classList.remove('lit')});
  addEventListener('scroll',()=>{if(on&&!raf)raf=requestAnimationFrame(step)},{passive:true});
})();

// 상세창에는 실제 대표 이미지가 지정된 프로젝트만 이미지를 넣는다.
new MutationObserver(()=>{const body=document.querySelector('#detailBody');if(!body.querySelector('h2')||body.querySelector('.detail-cover'))return;const p=projects.find(p=>p.name===body.querySelector('h2').textContent);if(!p||!p.cover)return;const img=document.createElement('img');img.className='detail-cover';img.src=p.cover;img.alt=`${p.name} 대표 이미지`;img.onerror=()=>img.remove();body.querySelector('h2').after(img)}).observe(document.querySelector('#detailBody'),{childList:true});
})();
