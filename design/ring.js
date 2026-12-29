// ring.js 의 사본. 고리의 배치·각도·속도·끌기·열림 계산은 원본과 글자까지 같고, 폴더의 색(skin)과 밖에서 고르는 통로(scene.pick)만 더했다.
// 고리 위에 프로젝트마다 한 장씩 놓는다. 궤적은 카드의 위치와 기울기로만 드러낸다.
(()=>{
const stage=document.querySelector('.stage');
if(!stage)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const AZ=-7,AX=-30;                                          // 고리를 내려다보는 각도(도). 카드는 눕히지 않고 세워 둔다
const PULL=.95,HOLD=4.2;                                     // 카드가 나오는 시간(초), 자동으로 연 상세 화면을 띄워 두는 시간(초)
const TOUR=false;                                            // 카드가 차례로 저절로 열리는 둘러보기. 꺼 둔다: 카드는 누르거나 방향키로 골랐을 때만 열린다(true 로 바꾸면 다시 켜진다)
const n=projects.length,pad=i=>String(i+1).padStart(2,'0');
// 기능 설명용 삽화는 아래 기기 소개에만 쓰고, 첫 화면에는 실제 화면이 있는 경우에만 사진을 넣는다.
const hasScreen=p=>p.cover && p.id!=='ocr' && p.id!=='bookmarks';
const art=p=>hasScreen(p)?`<div class="p-art art"><img src="${p.cover}" alt="" draggable="false"></div>`:'';

const $=s=>stage.querySelector(s),scene=$('.scene'),cv=$('.ring-canvas'),ctx=cv.getContext?cv.getContext('2d'):null;scene.tabIndex=0;scene.setAttribute('role','group');scene.setAttribute('aria-label','프로젝트 고리. 좌우 방향키로 프로젝트를 고르고 Esc 로 닫습니다');

scene.addEventListener('error',e=>{
  const art=e.target.closest('.p-art');
  if(!art)return;
  if(art.style.backgroundImage){e.target.remove();return}
  art.remove();
  relayout();
},true);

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

let W=0,H=0,SW=0,RS=1,U=0,C=[0,0,0],S=1,R=0,P=[0,0,0],qP=qAx(0,1,0,0),exit=0,zmax=1,CAM=1000;
let spin=20,vel=AUTO,target=null,sel=-1,selCard=null,tour=TOUR&&!reduce,tourT=0,visible=true,drag=null,last=0,hover=false,quiet=0,supersample=1.5,slow=0;

// 첫 폴더와 마지막 폴더 사이 45도는 비워 둔다. 간격 수는 폴더 수보다 하나 적다(10장이면 35도씩 9개).
// 폴더를 더하면 겹치는 정도가 그대로인지 layout 의 S(카드 크기)와 R(고리 반지름)도 함께 본다.
const arc=315,stepAngle=arc/Math.max(n-1,1);
const cards=projects.map((_,k)=>({k,th:-DIR*stepAngle*k,pull:0,goal:0}));
// HTML에서 먼저 요청한 작은 화면만 고리에 쓴다. 원본은 상세 화면에서 연다.
const pics=Array(n).fill(null);
async function prepareRing(){
  const loading=projects.map(async(p,k)=>{
    if(!hasScreen(p))return;
    const im=new Image();
    im.src=document.querySelector(`link[data-ring="${p.id}"]`)?.href || p.cover;
    try{
      await im.decode();
      if(scene.hasAttribute('inert'))pics[k]=im;
    }catch{} // 실패한 사진은 이름만 표시한다.
  });
  // 한 요청이 멈춰도 나머지 작품을 열 수 있게 한다. 공개 후에는 카드 구성을 바꾸지 않는다.
  let timer;
  await Promise.race([Promise.all(loading),new Promise(resolve=>{timer=setTimeout(resolve,3000)})]);
  clearTimeout(timer);
  scene.removeAttribute('inert');
  last=performance.now();
  frame(last);
}
// 시험과 점검용: 지금 고리에 놓인 카드들(프로젝트 번호, 화면 위치, 깊이)
scene.ringState=()=>cards.map(c=>({project:c.k,x:c.A?c.A[4]:0,y:c.A?c.A[5]:0,z:c.z||0}));

// 크기는 모두 확대(zoom) 전의 CSS px 로 잰다. 큰 화면에서는 페이지 전체가 확대되므로, 화면 좌표와 섞으면 어긋난다
function layout(){const hd=document.querySelector('header');if(hd&&hd.offsetHeight)document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px');
  W=scene.clientWidth;H=scene.clientHeight;const m=W<700;scene.style.setProperty('--sh',H+'px');
  // 고리의 중심을 화면 오른쪽 끝에 두어 왼쪽 절반만 보이게 하고, 그만큼 크게 그린다. 원근의 기준점(카메라)도 고리 중심 정면에 둔다
  SW=stage.clientWidth||W;U=Math.max(1,m?Math.min(SW*1.45,H*1.1):Math.min(SW*.74,H*1.36));C=[SW/2,-H*.09,0];S=U*.285/240;R=U*.45;CAM=Math.max(1000,U*2.3);
  // 일반 모니터에서도 글자와 윤곽을 더 촘촘히 그리고, 느린 기기에서도 기본 해상도는 지킨다.
  const zoom=parseFloat(document.documentElement.style.zoom)||1;
  const native=zoom*(window.devicePixelRatio||1);
  RS=Math.min(Math.max(native,supersample),Math.sqrt(12e6/(SW*H)));
  cv.style.cssText=`left:${(W-SW)/2}px;width:${SW}px;height:${H}px`;
  const width=Math.max(1,Math.round(SW*RS)),height=Math.max(1,Math.round(H*RS));
  if(cv.width!==width)cv.width=width;
  if(cv.height!==height)cv.height=height;
  P=[m?0:W*.135,0,0];qP=qAx(0,1,0,0);for(const c of cards)if(c.panel){c.pw=c.panel.offsetWidth;c.ph=c.panel.offsetHeight;c.rest=false}
  // 카드가 빠져나올 자리(왼쪽 앞)와 고리의 앞뒤 깊이
  let bs=-1e9;zmax=1;for(let a=0;a<360;a+=2){const v=qRot(qMul(qB,qAx(0,1,0,a)),[R,0,0]),s=v[2]*.6-v[0];if(s>bs){bs=s;exit=a}zmax=Math.max(zmax,Math.abs(v[2]))}}

const detail=k=>{const p=projects[k];return`<div class="p-top"><p class="p-kicker">${p.category}<span>${pad(k)} / ${pad(n-1)}</span></p><button class="p-x" type="button" aria-label="프로젝트 닫기"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></button></div><h2 class="p-title">${p.name}</h2>${art(p)}<p class="p-desc">${p.description}</p><div class="p-tags">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div><div class="p-cta"><span class="p-status">${p.status}</span><button type="button" data-detail="${p.id}">상세 보기</button>${p.links.length?`<a href="${p.links[0][1]}" target="_blank" rel="noopener noreferrer">${p.live?'사이트 방문':'관련 사이트'}</a>`:''}</div>`};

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
function calendarViews(panel,p){
  const controls=panel.querySelector('.p-tags'),art=panel.querySelector('.p-art');
  const status=panel.querySelector('.p-status'),link=panel.querySelector('.p-cta a');
  const detail=panel.querySelector('[data-detail]');
  controls.className='p-devices';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','디자인 캘린더 기기별 화면');
  controls.replaceChildren();
  const preview=art.style.backgroundImage;
  function choose(device,store){
    const photo=document.createElement('img');
    photo.alt=platforms[p.id][device]+' 화면';
    photo.draggable=false;
    photo.src=p.screens[device];
    art.style.backgroundImage=device==='pc'?preview:'';
    art.classList.toggle('mobile-view',device==='mobile');
    art.replaceChildren(photo);
    detail.dataset.cover=p.screens[device];
    detail.dataset.platform=platforms[p.id][device];
    status.textContent=platforms[p.id][device]+' 출시';
    link.textContent=store;
    link.href=p.links.find(([label])=>label===store)[1];
    for(const b of controls.children)b.setAttribute('aria-pressed',b.dataset.device===device);
  }
  for(const [device,store] of [['pc','Microsoft Store'],['mobile','Google Play']]){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.device=device;
    button.textContent=platforms[p.id][device];
    button.addEventListener('click',()=>choose(device,store));
    controls.append(button);
  }
  choose('pc','Microsoft Store');
}
function panelFor(c){if(c.panel)return;const el=document.createElement('article');el.className='panel';el.setAttribute('aria-label',`${projects[c.k].name} 상세`);el.innerHTML=detail(c.k);
  // 원본을 기다리는 동안에는 고리에서 본 화면을 유지한다.
  const preview=pics[c.k];
  if(preview)el.querySelector('.p-art').style.backgroundImage=`url("${preview.src}")`;
  if(projects[c.k].id==='calendar')calendarViews(el,projects[c.k]);
  scene.append(el);c.panel=el;c.pw=el.offsetWidth;c.ph=el.offsetHeight;
}
function select(k){k=(k%n+n)%n;if(k===sel)return;if(selCard){selCard.goal=0;if(reduce)selCard.pull=0}const best=cards[k];
  panelFor(best);target=spin+wrap(exit-spin-best.th);selCard=best;best.goal=1;sel=k;tourT=0;if(reduce){spin=target;best.pull=1}sync()}
// 자동으로 열고 닫기: 고리를 당겨 오지 않는다. 고리는 제 속도로 계속 돌고, 차례가 된 카드가 나올 자리에 왔을 때만 연다
let passed=null,passN=0,need=3,opened=0,first=true;
// '부.' 활시위 모션과 박자 맞추기. 모션 한 번 = 3초(앞 2초 움직임 + 뒤 1초 쉼), 창이 닫힌 뒤에는 BOW_DELAY 만큼 기다렸다 다시 시작한다(ring.css 의 .bu-in 과 같은 값)
const BOW=3000,BOW_MOVE=2000,BOW_DELAY=1100,bowEl=stage.querySelector('.bu-in');
const bowAnim=()=>bowEl&&bowEl.getAnimations?bowEl.getAnimations()[0]:null;
function bowRest(){const an=bowAnim();if(!an)return true;const t=+an.currentTime||0;return t<BOW_DELAY||(t-BOW_DELAY)%BOW>=BOW_MOVE}
// 곧 창이 열릴 참이면(다음에 지나갈 창이 열릴 차례이고 2.6초 안에 도착) 쉬는 자리에서 모션을 멈춰 두어, 당기는 도중에 창이 튀어나오지 않게 한다
function bowSync(){const an=bowAnim();if(!an)return;let soon=false;
  if(tour&&sel<0&&tourT>=0&&(first||passN+1>=need)){let near=1e9;for(const c of cards){if(first&&c.k!==0)continue;const r=wrap(exit-spin-c.th)*DIR;if(r>0&&r<near)near=r}soon=near/Math.max(1,Math.abs(vel))<2.6}
  if(soon&&bowRest()){if(an.playState==='running')an.pause()}else if(an.playState==='paused')an.play()}
function open(c){panelFor(c);selCard=c;c.goal=1;sel=c.k;tourT=0;target=null;sync()}
function shut(){selCard.goal=0;selCard=null;sel=-1;tourT=0;sync()}
function close(){if(selCard){selCard.goal=0;if(reduce)selCard.pull=0}selCard=null;sel=-1;target=null;vel=AUTO;tour=TOUR&&!reduce;tourT=-4;sync()}
const user=()=>{tour=false};

function frame(now){
  const raw=(now-last)/1000||0,dt=Math.min(.05,raw);last=now;
  if(!reduce&&raw<.25&&supersample>1&&RS>1){
    slow=raw>.034?slow+raw:Math.max(0,slow-raw*2);
    if(slow>1.2){supersample=1;layout()}
  }
  if(quiet>0)quiet-=dt;
  if(tour&&!drag&&!dialog.open&&quiet<=0&&scrollY<60){
    if(tourT<0)tourT+=dt;
    else if(sel<0){for(const c of cards){if(c.pull>0)continue;const r=wrap(exit-spin-c.th)*DIR;if(r<=0&&r>-4){
      // 지나가는 창을 세다가 차례가 된 창만 연다: 1번부터 시작해 두 장을 건너뛰고 세 번째. 세 번 열 때마다 한 장을 더 건너뛰어 다음 바퀴에는 다른 창들이 열린다
      if(c!==passed){passed=c;if(first?c.k===0:++passN>=need){if(bowRest()){first=false;passN=0;opened++;need=opened%3===0?4:3;open(c)}}}break}}}
    else if(!hover){tourT+=dt;if(tourT>HOLD)shut()}}
  bowSync();
  if(!drag){if(target!==null){spin+=(target-spin)*(1-Math.exp(-dt*3.4));target+=dt*AUTO*.15}else{spin+=vel*dt;vel+=(AUTO-vel)*(1-Math.exp(-dt*1.4))}}
  for(const c of cards){if(!reduce&&c.pull!==c.goal)c.pull=clamp(c.pull+(c.goal>c.pull?dt:-dt)/PULL,0,1);
    const q0=qMul(qB,qAx(0,1,0,spin+c.th)),v=qRot(q0,[R,0,0]);
    // 각 폴더의 위치와 방향에 같은 회전을 적용해 고리에 고정한다.
    let p=[C[0]+v[0],C[1]+v[1],v[2]],q=q0,sx=S,sy=S,o=1;
    c.lift=reduce?(c===hoverCard?1:0):clamp((c.lift||0)+(c===hoverCard&&sel<0&&!drag?dt:-dt)/.2,0,1);
    if(c.lift>0&&c.pull===0){const l=ease(c.lift);p[1]-=22*S*l;sx=sy=S*(1+.045*l)}
    if(c.pull>0){const e=ease(c.pull);p=[p[0]+(P[0]-p[0])*e,p[1]+(P[1]-p[1])*e,p[2]+(P[2]-p[2])*e+Math.sin(Math.PI*e)*90];q=slerp(q,qP,e);sx=S+(c.pw/240-S)*e;sy=S+(c.ph/156-S)*e;
      let mix=clamp((e-.3)/.5,0,1);mix=mix*mix*(3-2*mix);o=1-mix;
      // 선명도: 날아오는 동안에는 3D 로 그리지만, 다 열리면 3D 를 풀고 화면 픽셀에 딱 맞는 평면 자리에 놓는다.
      // 3D 상태(기울임, 앞으로 당김)로 두면 브라우저가 글자와 사진을 한 번 그린 그림을 늘려 붙여서 깨져 보인다
      const ps=c.panel.style;
      if(c.pull===1){if(!c.rest){c.rest=true;ps.willChange='auto';ps.transform=`translate(${Math.round(W/2+P[0]-c.pw/2)-W/2}px,${Math.round(H/2+P[1]-c.ph/2)-H/2}px)`;ps.opacity=1;ps.pointerEvents='auto'}}
      else{if(c.rest){c.rest=false;ps.willChange=''}ps.transform='translate(-50%,-50%) '+mat(q,p,sx*240/c.pw,sy*156/c.ph);ps.opacity=mix;ps.pointerEvents=e>.95?'auto':'none'}}
    else if(c.panel&&!c.goal){c.panel.remove();c.panel=null}
    const nz=qRot(q,[0,0,1]);c.back=nz[0]*(p[0]-C[0])+nz[1]*(p[1]-C[1])+nz[2]*(p[2]-CAM)>0;
    c.z=p[2];c.o=o;c.A=affine(q,p,sx,sy)}
  draw();
  if(visible&&!reduce&&!scene.hasAttribute('inert'))requestAnimationFrame(frame)}
const kick=()=>requestAnimationFrame(t=>{last=t;frame(t)});

// ── 그리기 ──────────────────────────────────────────────────────────────
// 카드 한 장을 화면에 놓는 2D 변환(카드 중심에서 원근을 곧게 편 것). 이 변환을 걸고 카드 안 좌표(가로 ±120, 세로 ±78)로 그리면
function affine(q,p,sx,sy){const s=CAM/(CAM-p[2]),k=s/(CAM-p[2]),ex=qRot(q,[sx,0,0]),ey=qRot(q,[0,sy,0]),dx=p[0]-C[0],dy=p[1]-C[1];
  return[s*ex[0]+dx*k*ex[2],s*ex[1]+dy*k*ex[2],s*ey[0]+dx*k*ey[2],s*ey[1]+dy*k*ey[2],C[0]+dx*s,C[1]+dy*s]}
const font=(w,px)=>`${w} ${px}px "PPADA Sans",Pretendard,"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif`;
// 폴더의 등과 앞판. 기존 카드와 같은 240 × 156 좌표 안에서 그린다.
const folder=ctx&&new Path2D('M-120 -67 Q-120 -78 -109 -78 H-50 Q-44 -78 -40 -73 L-26 -57 Q-22 -52 -16 -52 H108 Q120 -52 120 -40 V66 Q120 78 108 78 H-108 Q-120 78 -120 66 Z');
const paper=ctx&&new Path2D('M-80 -36 V-55 Q-80 -63 -72 -63 H98 Q106 -63 106 -55 V-36 Z');
// 위쪽의 빈 부분은 클릭되지 않도록 그린 윤곽을 포인터 판정에도 사용한다.
const outline=ctx&&new Path2D(folder);
if(ctx){
  outline.addPath(paper);
  outline.addPath(paper,{e:6,f:5});
}
const cover=ctx&&new Path2D('M-115 -37 Q-115 -47 -105 -47 H105 Q115 -47 115 -37 V63 Q115 73 105 73 H-105 Q-115 73 -115 63 Z');
const arrow=ctx&&new Path2D('M89 57 L101 45 M90 45 H101 V56');
const fileIcon=ctx&&new Path2D('M-104 -57 Q-106 -57 -106 -59 V-70 Q-106 -72 -104 -72 H-98 L-94 -68 H-87 Q-85 -68 -85 -66 V-59 Q-85 -57 -87 -57 Z');
function gradient(y,end,...stops){
  if(!ctx)return;
  const g=ctx.createLinearGradient(0,y,0,end);
  for(const [at,color] of stops)g.addColorStop(at,color);
  return g;
}
// 폴더의 겉감. 시안마다 window.ringSkin 으로 색만 바꾼다.
const skin={shell:[[0,'#abedf0'],[.22,'#60bdcd'],[.5,'#376d87'],[1,'#243c54']],edge:'rgba(203,249,255,.6)',depth:'#172d42',mark:'#102d40',sheet:'#e0f2f4',sheetBack:'#94b5c3',arrow:'#a4eaf1',...window.ringSkin};
const shell=gradient(-78,78,...skin.shell);
const lining=gradient(-47,73,[0,'#2e485e'],[1,'#101b2c']);
const shade=gradient(10,73,[0,'#06111d00'],[.54,'#06111d'],[1,'#06111d']);
function drawCard(c,ctx){
  const p=projects[c.k],im=pics[c.k];
  ctx.save();
  // 뒷면도 탭과 제목이 바로 읽히도록 한다.
  if(c.back)ctx.scale(-1,1);
  ctx.lineJoin=ctx.lineCap='round';
  ctx.save();
  ctx.translate(-3*c.z/zmax,3);
  ctx.fillStyle=skin.depth;
  ctx.fill(folder);
  ctx.restore();

  // 탭 뒤로 내지가 두 겹 보인다.
  ctx.fillStyle=skin.sheetBack;
  ctx.fill(paper);
  ctx.save();
  ctx.translate(6,5);
  ctx.fillStyle=skin.sheet;
  ctx.fill(paper);
  ctx.restore();
  ctx.fillStyle=shell;
  ctx.fill(folder);
  ctx.lineWidth=1;
  ctx.strokeStyle=skin.edge;
  ctx.stroke(folder);
  ctx.fillStyle=ctx.strokeStyle=skin.mark;
  ctx.lineWidth=1.9;
  ctx.stroke(fileIcon);
  ctx.textAlign='left';
  ctx.textBaseline='middle';
  ctx.font=font(700,17);
  ctx.fillText(pad(c.k),-76,-64);

  ctx.save();
  ctx.clip(cover);
  ctx.fillStyle=lining;
  ctx.fillRect(-115,-47,230,120);
  const photo=im?.complete&&im.naturalWidth;
  if(photo){
    const scale=Math.max(230/im.naturalWidth,120/im.naturalHeight);
    const w=230/scale,h=120/scale;
    ctx.drawImage(im,(im.naturalWidth-w)/2,p.id==='shorts'?(im.naturalHeight-h)*.4:0,w,h,-115,-47,230,120);
    ctx.fillStyle=shade;
    ctx.fillRect(-115,10,230,63);
  }
  ctx.font=font(600,clamp(14/S,19,24));
  ctx.fillStyle='#fff';
  ctx.textAlign=photo?'left':'center';
  ctx.fillText(p.name,photo?-102:0,photo?49:13,photo?180:204);
  ctx.strokeStyle=skin.arrow;
  ctx.lineWidth=2;
  ctx.stroke(arrow);
  ctx.restore();
  ctx.restore();
}
// 상세창으로 전환하는 한 장만 임시 캔버스에 합친다. 궤도에서는 원래 해상도와 불투명도를 유지한다.
const layer=document.createElement('canvas');
layer.width=512;layer.height=344;
const buffer=layer.getContext('2d');
function drawOpeningCard(c){
  buffer.setTransform(2,0,0,2,256,172);
  buffer.clearRect(-128,-86,256,172);
  drawCard(c,buffer);
  ctx.save();
  ctx.globalAlpha=c.o;
  ctx.drawImage(layer,-128,-86,256,172);
  ctx.restore();
}
function draw(){
  if(!ctx||scene.hasAttribute('inert'))return;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.imageSmoothingQuality='high';
  const order=c=>c.pull>0?Infinity:c.z;
  for(const c of [...cards].sort((a,b)=>order(a)-order(b))){
    const [a,b,d,e,x,y]=c.A;
    if(c.o<=0||Math.abs(x)>SW/2+120*Math.abs(a)+78*Math.abs(d))continue;
    ctx.setTransform(RS*a,RS*b,RS*d,RS*e,RS*(x+SW/2),RS*(y+H/2));
    if(c.o===1)drawCard(c,ctx);else drawOpeningCard(c);
  }
  ctx.resetTransform();
}
// 가까운 카드부터 포인터 위치를 확인한다.
function cardAt(e){const r=cv.getBoundingClientRect(),z=r.width/cv.offsetWidth||1,x=(e.clientX-r.left)/z-SW/2,y=(e.clientY-r.top)/z-H/2;
  return cards.filter(c=>c.A&&c.o>.5).sort((a,b)=>b.z-a.z).find(c=>{
    const [a,b,cc,d,ex,ey]=c.A,det=a*d-b*cc;
    if(!det)return false;
    const u=(d*(x-ex)-cc*(y-ey))/det,v=(a*(y-ey)-b*(x-ex))/det;
    if(Math.abs(u)>120||Math.abs(v)>78)return false;
    return !ctx||ctx.isPointInPath(outline,c.back?-u:u,v);
  })
}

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
const WORD_BG={plan:{img:'images/planning.png'},arch:{img:'images/gemma.jpg'},design:{img:'images/calendar.jpg'},ship:{img:'images/laundry.jpg'}};
const wordBg=document.createElement('div');wordBg.className='word-bg';wordBg.setAttribute('aria-hidden','true');wordBg.innerHTML='<img alt="">';stage.prepend(wordBg);
function wordShow(k){const w=WORD_BG[k];if(!w||!w.img){wordBg.classList.remove('on');return}const im=wordBg.querySelector('img');if(im.getAttribute('src')!==w.img)im.src=w.img;wordBg.classList.add('on')}
const heroTitle=stage.querySelector('.hero h1');
if(heroTitle){heroTitle.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('[data-k]');wordShow(b?.dataset.k)});heroTitle.addEventListener('pointerleave',()=>wordShow(null))}
layout();sync();frame(performance.now());prepareRing();unfoldFit();addEventListener('resize',unfoldFit);document.fonts?.addEventListener('loadingdone',unfoldFit);

// 마우스를 따라다니는 빛: 무대 위에서 마우스를 움직이면 넓고 옅은 빛이 조금 늦게 따라오며 바탕을 살짝 밝힌다. 터치에서는 켜지 않는다
(function(){const light=$('.stage-light');if(!light)return;
  let tx=0,ty=0,x=0,y=0,on=false,raf=0;
  const put=()=>{const s=stage.getBoundingClientRect();if(!s.width)return;
    light.style.setProperty('--lx',((x-s.left)/s.width*100).toFixed(2)+'%');light.style.setProperty('--ly',((y-s.top)/s.height*100).toFixed(2)+'%')};
  const step=()=>{raf=0;x+=(tx-x)*.14;y+=(ty-y)*.14;if(Math.abs(tx-x)<.3&&Math.abs(ty-y)<.3){x=tx;y=ty}put();if(x!==tx||y!==ty)raf=requestAnimationFrame(step)};
  stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX;ty=e.clientY;if(!on||reduce){on=true;x=tx;y=ty;stage.classList.add('lit')}if(!raf)raf=requestAnimationFrame(step)});
  stage.addEventListener('pointerleave',()=>{on=false;stage.classList.remove('lit')});
  addEventListener('scroll',()=>{if(on&&!raf)raf=requestAnimationFrame(step)},{passive:true});
})();

// 첫 화면 밖(시안 C 의 목록)에서 파일을 고를 때도 누르기와 같은 길을 쓴다.
scene.pick=k=>{if(scene.hasAttribute('inert'))return;user();if(k===sel)close();else select(k);if(reduce)frame(performance.now())};
document.fonts?.load('600 20px "PPADA Sans"','가').then(()=>{if(reduce)frame(performance.now())}).catch(()=>{});
})();
