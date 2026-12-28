import {Scene} from './world.mjs'
import {readClip} from './clip.mjs'

const $=id=>document.getElementById(id)
const titles=['돌로 땅 고르기','흙과 조약돌 쌓기','잔디와 횃불 정리','흙 쌓아 올라가기']
const nav=[...document.querySelectorAll('nav a')]
const cameras=[...document.querySelectorAll('[data-camera]')]
let scene,clip,selected=0,at=0,index=-1,playing=false,then=0,request=0,toastTimer,raf
const rate=()=>Number($('speed').value)
const clock=t=>String(Math.floor(t/60000)).padStart(2,'0')+':'+String(Math.floor(t/1000)%60).padStart(2,'0')
function toast(text){
  clearTimeout(toastTimer)
  $('toast').textContent=text
  $('toast').hidden=false
  toastTimer=setTimeout(()=>$('toast').hidden=true,2400)
}
function fit(){
  const top=document.querySelector('header').getBoundingClientRect().bottom
  document.body.style.setProperty('--head',top+'px')
  if(!scene)return
  scene.insets.t=top
  scene.insets.b=innerHeight-document.querySelector('footer').getBoundingClientRect().top
  scene.wake(400)
}
function showCamera(mode){
  scene.show(mode)
  for(const b of cameras)b.setAttribute('aria-pressed',String(b.dataset.camera===mode))
}
function render(ms,jump=false){
  if(!clip)return
  at=Math.max(0,Math.min(ms,clip.duration))
  const i=clip.frames.findLastIndex(f=>f.t<=at)
  if(jump){
    scene.people.clear();scene.focus=scene.spot=scene.mapAt=null
    scene.clock.reset();scene.set=false
    index=-1
  }
  if(i!==index){
    const f=clip.frames[i],next=clip.frames[i+1]
    scene.held=f.items[0]||null
    scene.gear=f.items.slice(1).map(name=>name?{name}:null)
    if(scene.land!==clip.lands[f.land])scene.setLand(clip.lands[f.land])
    // Use a positive local playback clock, including at the very first frame.
    const t=f.t+1
    scene.setLive({me:f.me,tr:{t,k:[],a:[]}},500,t)
    if(next)scene.previewMotion({me:next.me},next.t+1)
    const me=scene.people.get('me')
    me.acts=clip.events.filter(e=>e.t>=at-500&&e.t<=(next?.t??at)).map(e=>[e.t+1,'s'])
    index=i
  }
  const current=at===clip.duration?Math.ceil(at/1000)*1000:at
  $('time').textContent=clock(current)+' / '+clock(Math.ceil(clip.duration/1000)*1000)
  $('seek').value=Math.round(at)
  $('seek').style.setProperty('--p',100*at/clip.duration+'%')
  $('seek').setAttribute('aria-valuetext',$('time').textContent)
  scene.wake(180)
  if(at>=clip.duration)pause()
}
function pause(){
  playing=false
  cancelAnimationFrame(raf)
  $('play').classList.remove('playing')
  $('play').setAttribute('aria-label','재생')
}
function tick(now){
  if(!playing)return
  render(at+Math.max(0,now-then)*rate())
  then=now
  if(playing)raf=requestAnimationFrame(tick)
}
function toggle(){
  if(!clip)return
  if(playing)return pause()
  if(at>=clip.duration)render(0,true)
  playing=true;then=performance.now()
  $('play').classList.add('playing')
  $('play').setAttribute('aria-label','일시정지')
  raf=requestAnimationFrame(tick)
}
function jump(t){
  then=performance.now()
  render(t,true)
}
function drawActions(){
  if(!clip)return
  for(const e of clip.events){
    const u=(at-e.t)/530
    if(u<0||u>=1)continue
    const [x,y,z]=e.pos,c=e.k==='place'?[152,250,185]:[255,216,108]
    const m=[1,0,0,0,0,1,0,0,0,0,1,0,x+.5,y+.6,z+.5,1]
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,d=.5+.4*u,s=.115*(1-u)
      scene.box(m,Math.cos(a)*d,.85*u*(1-u)+.35,Math.sin(a)*d,s,s,s,c,1,.85)
    }
  }
}
function apply(data,id,ms){
  pause()
  selected=id;clip=data
  scene.botName=id?'빠다봇 '+id+'호':'빠다봇'
  nav.forEach((a,i)=>a.setAttribute('aria-current',String(i+1===id)))
  $('title').textContent=id?id+'호 · '+titles[id-1]:'내 리플레이'
  $('source').textContent=id?'공개 녹화':'기기 파일'
  $('share').disabled=!id
  $('save').hidden=!id
  if(id)$('save').href='bot-'+id+'.json'
  else $('save').removeAttribute('href')
  $('seek').max=data.duration
  $('marks').replaceChildren(...data.events.map(e=>{
    const mark=document.createElement('i')
    mark.style.left=100*e.t/data.duration+'%'
    return mark
  }))
  $('action').disabled=!data.events.length
  $('loading').hidden=true
  document.querySelector('footer').hidden=false
  fit()
  jump(ms)
}
async function load(){
  if(!scene)return
  const seq=++request
  const match=/^#([1-4])(?:@(\d{1,6}))?$/.exec(location.hash)
  const id=Number(match?.[1]||1),ms=Number(match?.[2]||0)
  pause()
  $('loading').hidden=false
  $('loading').textContent='장면을 불러오는 중…'
  document.querySelector('footer').hidden=true
  $('share').disabled=true
  try{
    const response=await fetch('bot-'+id+'.json',{credentials:'omit'})
    if(!response.ok)throw Error()
    const data=await readClip(await response.json())
    if(seq===request)apply(data,id,ms)
  }catch{
    if(seq!==request)return
    clip=null
    const retry=document.createElement('button')
    retry.textContent='다시 시도';retry.onclick=load
    $('loading').replaceChildren('장면을 열지 못했어요. ',retry)
  }
}
$('play').onclick=toggle
$('prev').onclick=()=>jump(at-10000)
$('next').onclick=()=>jump(at+10000)
$('seek').oninput=()=>jump(Number($('seek').value))
$('action').onclick=()=>{
  const e=clip.events.find(v=>v.t>at+600)||clip.events[0]
  jump(e.t)
  toast(e.k==='place'?'블록 설치':'블록 채굴')
}
for(const b of cameras)b.onclick=()=>showCamera(b.dataset.camera)
$('share').onclick=async()=>{
  if(!selected)return
  const url=location.origin+location.pathname+'#'+selected+'@'+Math.round(at)
  try{await navigator.clipboard.writeText(url);toast('현재 장면 링크를 복사했어요')}
  catch{window.prompt('이 장면의 링크를 복사하세요.',url)}
}
$('more').onclick=()=>{pause();$('fileError').hidden=true;$('about').showModal()}
$('close').onclick=()=>$('about').close()
$('open').onclick=()=>$('file').click()
$('file').onchange=async()=>{
  const file=$('file').files[0]
  if(!file||!scene)return
  $('file').value=''
  const seq=++request
  try{
    if(file.size>2000000)throw Error()
    const data=await readClip(JSON.parse(await file.text()))
    if(seq!==request)return
    history.replaceState(null,'',location.pathname)
    apply(data,0,0)
    $('about').close()
  }catch{
    $('fileError').textContent='파일을 열 수 없어요. 이 사이트에서 저장한 JSON을 선택해 주세요.'
    $('fileError').hidden=false
  }
}
document.addEventListener('keydown',e=>{
  if(!clip||$('about').open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select,input,button,a'))return
  if(e.code==='Space')toggle()
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')jump(at+(e.key==='ArrowLeft'?-10000:10000))
  else return
  e.preventDefault()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('resize',fit)
window.addEventListener('hashchange',load)
document.querySelector('footer').hidden=true
try{
  scene=new Scene($('view'),{tags:$('tags')})
  scene.replayTime=()=>at+1
  scene.replaySpeed=()=>playing?rate():0
  scene.drawReplay=drawActions
  scene.cam.dist=scene.goal.dist=scene.near=15
  scene.dress(true)
  showCamera('top')
  load()
}catch{
  $('loading').textContent='입체 화면을 열 수 없어요. WebGL 2를 지원하는 브라우저에서 그래픽 가속을 켜 주세요.'
  $('share').disabled=true
}
