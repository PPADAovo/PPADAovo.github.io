// 직접 그린 픽셀 그림. 게임의 원본 그림을 쓰지 않습니다. 글자 하나가 점 하나입니다.
const heart=`
.ooo.ooo.
oRRRoRRRo
oRPRRRRRo
oRRRRRRRo
oRRRRRRDo
.oRRRRDo.
..oRRDo..
...oDo...
....o....`
const meat=`
.....oooo..
...ooLLMMo.
..oLLMMMMBo
..oLMMMMMBo
..oMMMMMBBo
..oMMMMBBo.
.ooMMBBoo..
oWWoBoo....
oWWWo......
.oWWo......
..oo.......`
const art={
나무:`
..oooooo..
.obbbbbbo.
obyyyyyybo
obyccccybo
obycyycybo
obycycyybo
obyccccybo
obyyyyyybo
.obbbbbbo.
..oooooo..`,
돌:`
..ooooo...
.osssttoo.
ossttttsso
osttuttsso
ottttuusso
osutttttto
osstttutuo
.ouutttuo.
..ooooooo.
..........`,
석탄:`
....ooo...
..ookkko..
.okkKkkko.
okkKKkkkko
okkkkkhkko
okhkkkkkko
okkkkKkkko
.okkkkkko.
..oooooo..
..........`,
철:`
..........
...oooo...
.ooifffoo.
oiiffjjiio
oiffiijjio
ojiiffiijo
.ojjiiijo.
..oojjoo..
....oo....
..........`,
다이아:`
..........
..oooooo..
.oqqwqqqo.
oqwqQQQqqo
oqqQqqQQqo
.oqqQQQqo.
..oqqQqo..
...oqqo...
....oo....
..........`,
곡괭이:`
...oooo...
..oGGGGoo.
...oooGGgo
.....obGGo
....oboGgo
...obo.ogo
..obo..ogo
.obo....o.
.oo.......
..........`,
봇:`
................
.....oooooo.....
....ohhhhhho....
...ohhhLLhhho...
...ohhhLLhhho...
..ooooooooooo...
..oYYYYYYYYyo...
..oYeeYYeeYyo..o
..oYeeYYeeYyo.ob
..oYYYYYYYYyooGo
..oYpYmmYpYyoGo.
..oYYYYYYYYyob..
..oyyyyyyyyyo...
...oboooobo.....
...obo..obo.....
...ooo..ooo.....`
}
const ink={o:'#241d1a',R:'#d8343c',P:'#ffb9b0',D:'#9c1f33',L:'#f2a265',M:'#c9653a',B:'#8e3f2a',W:'#f6ecd6',b:'#7a5232',y:'#e3bd7a',c:'#b98a4e',
  s:'#a7a49d',t:'#8b8983',u:'#66645f',k:'#35343a',K:'#5b5a66',h:'#4a4954',i:'#d9b49a',f:'#f1d9c6',j:'#b38468',q:'#5fd3d0',Q:'#2f9fae',w:'#e8ffff',
  G:'#b9c2c9',g:'#7d8891',e:'#241d1a',p:'#f2a18c',m:'#a34f3c',Y:'#ffdf6b',x:'#00000000'}
const special={봇:{y:'#e5b53c',h:'#c2703a',L:'#fff6c9'},하트빈:{R:'#4a3c3a',P:'#4a3c3a',D:'#4a3c3a'},고기빈:{L:'#4a3c3a',M:'#4a3c3a',B:'#4a3c3a',W:'#4a3c3a'}}
const NS='http://www.w3.org/2000/svg'
export function draw(name,{half=false,empty=false}={}){
  const src=(name==='하트'?heart:name==='고기'?meat:art[name]).trim().split('\n'),w=src[0].length
  const swap=special[name]||{},off=special[name+'빈']||{}
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${w} ${src.length}`);svg.setAttribute('shape-rendering','crispEdges');svg.setAttribute('aria-hidden','true')
  const runs={}
  src.forEach((row,y)=>[...row].forEach((c,x)=>{
    if(c==='.')return
    const fill=(empty||half&&x>w/2-.5?off[c]:null)||swap[c]||ink[c]
    runs[fill]=(runs[fill]||'')+`M${x} ${y}h1v1h-1z`
  }))
  for(const [fill,d] of Object.entries(runs)){const p=document.createElementNS(NS,'path');p.setAttribute('fill',fill);p.setAttribute('d',d);svg.append(p)}
  return svg
}
