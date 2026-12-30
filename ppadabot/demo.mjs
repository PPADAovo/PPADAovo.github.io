import {practice,insert,ingredients} from './inventory.mjs?v=6051c71e7a'
import {painted} from './brush.mjs?v=6051c71e7a'
const drops={나무:'oak_log',돌:'cobblestone',석탄:'coal',철:'raw_iron',다이아:'diamond'}
// 실제 봇 없이 조작실을 눌러 볼 수 있는 연습용 세계. 렐름과 아무 관계가 없는 가짜 지형입니다.
const W=41,D=41,H=22,R=20
const noise=(x,z,s)=>{const h=(a,b)=>{let v=(a*374761393+b*668265263+s*69069)|0;v=Math.imul(v^v>>>13,1274126177);return ((v^v>>>16)>>>0)/4294967296},x0=Math.floor(x),z0=Math.floor(z),fx=x-x0,fz=z-z0,e=t=>t*t*(3-2*t)
  return (h(x0,z0)*(1-e(fx))+h(x0+1,z0)*e(fx))*(1-e(fz))+(h(x0,z0+1)*(1-e(fx))+h(x0+1,z0+1)*e(fx))*e(fz)}
const rnd=(x,z,s)=>noise(x*17.31+.5,z*23.17+.5,s)
export class Demo{
  constructor(on){
    this.on=on;this.changed=new Map();this.pos=[.5,0,.5];this.pos[1]=this.ground(0,0);this.yaw=.6;this.pitch=0;this.bag={나무:3,돌:12,석탄:4,철:2,다이아:0};this.history=[];this.events=[];this.t=2400
    this.inventory=this.startBag();this.floor=[];this.serial=0
    this.friend={name:'나',at:[4.5,this.ground(4,3),3.5],yaw:2.4};this.cow={at:[-6.5,this.ground(-7,5),5.5],yaw:1,wait:0};this.base=null;this.pending=['민들레 상점']
    // 눌러 볼 상자. 큰 상자 하나와 작은 상자 하나
    {const y=Math.max(this.ground(-3,-3),this.ground(-2,-3)),z=this.ground(1,-4);for(const [x,k,h,n] of [[-3,y,-3,'chest#sE'],[-2,y,-3,'chest#sW'],[1,z,-4,'chest#s']]){for(let d=1;this.block(x,k-d,h)==='air'&&d<3;d++)this.changed.set(x+','+(k-d)+','+h,'dirt');this.changed.set(x+','+k+','+h,n)}
      const at=Date.now()-240000;this.depot={kit:[],free:9,need:6,jobs:[],hung:[],owned:[{at:[1,z,-4],who:'초코우유'}],ai:[{at:[-3,y,-3],two:[-2,-3]},{at:[1,z,-4],only:'cobblestone'}],boxes:[{at:[-3,y,-3],two:[-2,-3],keep:true,used:6,size:54,seen:at,items:[['oak_log',128],['iron_ingot',37],['bread',24],['torch',64],['coal',18],['iron_sword',1]]},{at:[1,z,-4],keep:true,only:'cobblestone',used:3,size:27,seen:at,items:[['cobblestone',192]]}]}}
    // 연습용 밭. 같은 높이의 잔디 위에서 범위를 그려 수확 전후를 비교할 수 있다.
    this.plot=[]
    for(let x=-3;x<=3;x++)for(let z=1;z<=4;z++){
      const water=x===0&&z===2
      this.changed.set([x,64,z].join(','),water?'water':'farmland#w')
      this.changed.set([x,65,z].join(','),water?'air':'wheat#7')
      if(!water)this.plot.push([x,z])
    }
    this.presence('빠다봇','입장');this.presence('나','접속 중 확인');this.log('연습용 세계입니다. 마음껏 눌러 보세요')
    this.a=setInterval(()=>this.tick(.1),100);this.b=setInterval(()=>this.emit(),250);this.c=setInterval(()=>this.state(),500);this.land();this.emit();this.state()
    on.status(true,'연습용')
  }
  stop(){clearInterval(this.a);clearInterval(this.b);clearInterval(this.c)}
  height(x,z){const pond=Math.hypot(x+9,z+7);if(pond<4.6)return 60;return 62+Math.floor(noise(x/13+40,z/13+40,3)*5.4+noise(x/5+9,z/5+9,4)*1.3)}
  ground(x,z){let y=80;while(y>50&&/^(air|water|short_grass|dandelion|poppy|torch|wheat#[0-7])$/.test(this.block(x,y-1,z)))y--;return y}
  tree(x,z){for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const a=x+i,b=z+j;if((a*7+b*13)%5===0&&rnd(a,b,8)>.87&&Math.hypot(a+9,b+7)>6.5&&Math.hypot(a,b)>3.5&&Math.hypot(a-9,b+9)>5)return [a,b,this.height(a,b),4+Math.floor(rnd(a,b,9)*2)]}return null}
  block(x,y,z){
    const c=this.changed.get(x+','+y+','+z);if(c)return c
    const h=this.height(x,z),hut=x>=7&&x<=11&&z>=-11&&z<=-7
    if(hut){const f=65,wall=x===7||x===11||z===-11||z===-7
      if(y===f-1)return 'oak_planks';if(y>=f&&y<f+3&&wall)return z===-7&&x===9&&y<f+2?'air':(x+z)%4===0&&y===f+1?'glass':(x===7||x===11)&&(z===-11||z===-7)?'oak_log':'cobblestone';if(y===f+3)return 'spruce_planks';if(y>=f&&y<f+3)return x===8&&z===-10&&y===f?'chest':x===10&&z===-10&&y===f?'crafting_table':'air';if(y===f&&0)return 'air'}
    if(y===h&&x===6&&z===-6)return 'torch'
    if(y<h-3)return rnd(x+y*3,z-y,5)>.955?(y<58?'diamond_ore':'coal_ore'):'stone'
    if(y<h-1)return h<=61?'sand':'dirt'
    if(y===h-1)return h<=61?'sand':h>66?'stone':'grass_block'
    if(y<62)return 'water'
    const t=this.tree(x,z)
    if(t&&h>61){const [a,b,g,k]=t,dy=y-g,far=Math.max(Math.abs(x-a),Math.abs(z-b));if(x===a&&z===b&&dy<k)return 'oak_log';if(dy>=k-2&&dy<k&&far<=2&&!(far===2&&Math.abs(x-a)===2&&Math.abs(z-b)===2&&rnd(x+y,z,3)>.4))return 'oak_leaves';if(dy>=k&&dy<k+2&&far<=1&&(dy===k||Math.abs(x-a)+Math.abs(z-b)<2))return 'oak_leaves'}
    if(y===h&&h>61&&h<=66){const v=rnd(x,z,12);if(v>.9)return 'short_grass';if(v>.885)return 'dandelion';if(v>.87)return 'poppy'}
    return 'air'
  }
  land(){
    const o=[Math.floor(this.pos[0])-R,Math.floor(this.pos[1])-8,Math.floor(this.pos[2])-R],p=['air'],v=new Uint8Array(W*D*H)
    for(let y=0;y<H;y++)for(let z=0;z<D;z++)for(let x=0;x<W;x++){const n=this.block(o[0]+x,o[1]+y,o[2]+z);let i=p.indexOf(n);if(i<0)i=p.push(n)-1;v[x+z*W+y*W*D]=i}
    this.origin=o;this.on.land({o,s:[W,H,D],p,v})
  }
  presence(name,message){this.history.unshift({time:new Date().toISOString(),type:'presence',name,message})}
  log(text){this.events.unshift({time:new Date().toISOString(),text,say:true});this.events.length=Math.min(60,this.events.length)}
  emit(){
    const path=this.route?[...this.route]:[],f=this.friend,c=this.cow
    if(this.off)return
    this.on.live({me:[...this.pos,this.yaw,this.pitch,0],e:[['f','player',f.name,...f.at,f.yaw,0],['c','animal','cow',...c.at,c.yaw,0],...this.floor.map(v=>[v.id,'item',v.it.name,...v.xyz,0,0])],path,day:this.t%24000,dim:'overworld',...(Date.now()%9000<4000&&{lid:[...this.depot.boxes[0]?[this.depot.boxes[0].at,[-2,this.depot.boxes[0].at[1],-3]]:[],...this.depot.ai[1]?[this.depot.ai[1].at]:[]]}),dig:!!this.digging,hp:18,food:15,level:7,xp:.42,act:this.act(),prog:this.job?[this.job.kind,this.job.have,this.job.n]:null},250)
  }
  startBag(){
    const item=(name,count=1)=>count?{name,count}:null,worn=(name,left,max)=>({name,count:1,left,max,...(left<max&&{wear:Math.round(100*left/max)})}),bag=this.bag
    const inventory={
      hotbar:[{...worn('iron_pickaxe',163,250),glint:true,ench:[['efficiency',5],['unbreaking',3],['mending',1]]},worn('stone_sword',24,131),item('oak_log',bag.나무),item('cobblestone',bag.돌),item('torch',16),null,item('apple',3),null,item('bread',5)],
      main:Array(27).fill(null),gear:[null,worn('iron_chestplate',205,240),worn('iron_leggings',71,225),null,worn('shield',336,336)],craft:Array(4).fill(null),selected:0
    }
    inventory.main.splice(0,6,item('coal',bag.석탄),item('raw_iron',bag.철),item('diamond',bag.다이아),item('dirt',18),item('oak_planks',6),item('stick',4))
    // 실제 봇과 연결하지 않고도 장착 상태와 수량, 내구도, 여러 종류의 아이콘을 볼 수 있습니다.
    inventory.main.splice(6,3,item('chest'),item('sugar_cane',64),item('arrow',23))
    inventory.main.splice(9,6,{...item('bow'),wear:76},item('shield'),{...item('elytra'),wear:92},item('firework_rocket',12),item('golden_apple',5),item('water_bucket'))
    inventory.main.splice(18,4,item('wheat',2),item('potato'),item('beetroot_seeds',6),item('stone_bricks',32))
    inventory.main.splice(15,3,item('iron_helmet'),item('diamond_leggings'),item('leather_boots'))
    inventory.main.splice(22,3,item('golden_chestplate'),item('iron_ingot',4),item('flint'))
    return inventory
  }
  putDown(it){
    const x=this.pos[0]-Math.sin(this.yaw)*1.6,z=this.pos[2]-Math.cos(this.yaw)*1.6
    this.floor.push({id:'loose'+ ++this.serial,it,xyz:[x,this.ground(Math.floor(x),Math.floor(z)),z],born:this.t})
  }
  inventoryCommand(cmd){
    if(this.off)throw Error('빠다봇이 꺼져 있습니다')
    const report=practice(this.inventory,cmd)
    if(report.dropped)this.putDown(report.dropped)
    this.state()
    return report
  }
  state(){
    const inventory=this.inventory,counts=ingredients(inventory)
    for(const [name,id] of Object.entries(drops))this.bag[name]=counts.get(id)||0
    this.on.state({phase:'live',connected:!this.off,power:this.off?'off':'on',canEnter:!!this.off,realm:'연습용 세계',state:this.off?'빠다봇을 껐습니다':'접속 중',owner:'나',name:'빠다봇',tag:'연습용 봇',base:this.base,tool:'iron_pickaxe',bag:{...this.bag},players:[{name:'나',owner:true,near:true}],access:'나',active:'나',
      inventory,history:this.history.slice(0,100),events:this.events,deathInfo:null,friends:{can:true,pending:this.seen?this.pending:null,at:this.seen||0,note:''},ai:null,depot:this.depot})
  }
  act(){const j=this.job;return j?j.kind+' '+(this.digging?'캐는 중':'찾아가는 중'):this.follow?'나 따라가는 중':this.route?'이동 중':this.paused?'멈춰 있음':'쉬는 중'}
  walk(x,z,then){ // 연습용이므로 높이 차이만 따라가는 간단한 길입니다.
    const sx=Math.floor(this.pos[0]),sz=Math.floor(this.pos[2]),key=(a,b)=>a+','+b,from=new Map([[key(sx,sz),null]]),q=[[sx,sz]];let end=null,near=1e9
    for(let i=0;i<q.length&&i<2600;i++){const [a,b]=q[i],d=Math.hypot(a-x,b-z);if(d<near){near=d;end=[a,b];if(!d)break}
      const y=this.ground(a,b);for(const [i2,j2] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=[a+i2,b+j2],k=key(...n);if(from.has(k)||Math.abs(this.ground(...n)-y)>1||this.block(n[0],this.ground(...n)-1,n[1])==='water'||this.block(n[0],this.ground(...n),n[1])==='water')continue;if(i2&&j2&&(Math.abs(this.ground(a+i2,b)-y)>1||Math.abs(this.ground(a,b+j2)-y)>1))continue;from.set(k,[a,b]);q.push(n)}}
    const path=[];for(let c=end;c;c=from.get(key(...c)))path.unshift(c)
    path.shift();this.route=path.map(([a,b])=>[a+.5,this.ground(a,b),b+.5]).filter((p,i,l)=>!i||i===l.length-1||Math.sign(l[i+1][0]-p[0])!==Math.sign(p[0]-l[i-1][0])||Math.sign(l[i+1][2]-p[2])!==Math.sign(p[2]-l[i-1][2])||l[i+1][1]!==p[1]||l[i-1][1]!==p[1]);this.then=then;if(!this.route.length){this.route=null;then?.()}
  }
  face(x,y,z){this.look=[Math.atan2(this.pos[0]-x,this.pos[2]-z),Math.atan2(y-this.pos[1]-1.62,Math.hypot(x-this.pos[0],z-this.pos[2]))]}
  tick(dt){
    this.t+=dt*20
    if(!this.off&&this.floor.length)this.floor=this.floor.filter(v=>{
      if(this.t-v.born>6000)return false
      if(this.t-v.born<20||Math.hypot(...v.xyz.map((n,i)=>n-this.pos[i]))>1.1)return true
      const left=insert(this.inventory,v.it)
      v.it.count=left
      return left>0
    })
    if(this.route){const n=this.route[0],d=Math.hypot(n[0]-this.pos[0],n[2]-this.pos[2]),s=4.3*dt;this.look=[Math.atan2(this.pos[0]-n[0],this.pos[2]-n[2]),-.1]
      if(d<=s){this.pos=[...n];this.route.shift();if(!this.route.length){this.route=null;const f=this.then;this.then=null;f?.()}}
      else{this.pos[0]+=(n[0]-this.pos[0])/d*s;this.pos[2]+=(n[2]-this.pos[2])/d*s;this.pos[1]+=(this.ground(Math.floor(this.pos[0]),Math.floor(this.pos[2]))-this.pos[1])*.6}
    }else if(!this.digging)this.face(this.friend.at[0],this.friend.at[1]+1.6,this.friend.at[2])
    if(this.look){this.yaw+=Math.atan2(Math.sin(this.look[0]-this.yaw),Math.cos(this.look[0]-this.yaw))*.3;this.pitch+=(this.look[1]-this.pitch)*.3}
    const f=this.friend;f.yaw+=Math.atan2(Math.sin(Math.atan2(f.at[0]-this.pos[0],f.at[2]-this.pos[2])-f.yaw),Math.cos(Math.atan2(f.at[0]-this.pos[0],f.at[2]-this.pos[2])-f.yaw))*.2
    const c=this.cow;if((c.wait-=dt)<0){c.wait=2+Math.random()*4;const a=Math.random()*6.28,x=c.at[0]+Math.sin(a)*2,z=c.at[2]+Math.cos(a)*2,y=this.ground(Math.floor(x),Math.floor(z));if(Math.abs(y-c.at[1])<=1&&this.block(Math.floor(x),y,Math.floor(z))!=='water'&&Math.hypot(x+6,z-5)<6){c.at=[x,y,z];c.yaw=Math.atan2(-Math.sin(a),-Math.cos(a))}}
    if(this.digging&&(this.digging.left-=dt)<0){const d=this.digging,j=this.job;this.digging=null;this.changed.set(d.at.join(','),'air');if(insert(this.inventory,{name:drops[j.kind],count:1}))this.putDown({name:drops[j.kind],count:1});j.have++;this.land();j.have>=j.n?this.done('목표 달성'):this.seek()}
    if(this.follow&&!this.route&&Math.hypot(f.at[0]-this.pos[0],f.at[2]-this.pos[2])>3.4)this.walk(Math.floor(f.at[0])-2,Math.floor(f.at[2]))
    if(Math.hypot(this.pos[0]-(this.origin[0]+R+.5),this.pos[2]-(this.origin[2]+R+.5))>2.5)this.land()
  }
  done(why){const j=this.job;this.job=null;this.log(`${why}. ${j.kind} ${j.have}개를 모았어. 돌아갈게.`);const b=this.base||j.from;this.walk(b[0],b[2],()=>this.log('도착했어.'))}
  seek(){
    const re={나무:/_log$/,돌:/^(stone|cobblestone)$/,석탄:/coal_ore/,철:/iron_ore/,다이아:/diamond_ore/}[this.job.kind],p=this.pos.map(Math.floor);let best=null,near=1e9
    for(let x=-16;x<=16;x++)for(let z=-16;z<=16;z++)for(let y=-3;y<=4;y++){const a=[p[0]+x,p[1]+y,p[2]+z];if(a[0]>=7&&a[0]<=11&&a[2]>=-11&&a[2]<=-7)continue;if(re.test(this.block(...a))&&[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]].some(([i,j,k])=>/^(air|short_grass)$/.test(this.block(a[0]+i,a[1]+j,a[2]+k)))){const d=Math.hypot(x,y*1.5,z);if(d<near){near=d;best=a}}}
    if(!best)return this.done('근처에서 더 못 찾았어')
    const hit=()=>{this.face(best[0]+.5,best[1]+.5,best[2]+.5);this.digging={at:best,left:this.job.kind==='나무'?1.5:.9}}
    near<3.2?hit():this.walk(best[0],best[2],hit)
  }
  practiceFarm(text,mask){
    const rect=text.match(/^(-?\d+) (-?\d+) 부터 (-?\d+) (-?\d+) 까지 /)
    const round=text.match(/^X (-?\d+) Z (-?\d+) 반경 (\d+)칸 /)
    if(!rect&&!round&&!mask)return this.log('영역 선택에서 연습용 밀밭을 끌어 주세요.')
    const [x,z,u,v]=(rect||round||[]).slice(1).map(Number)
    const picked=this.plot.filter(([a,b])=>mask?painted(mask,a,b):round?Math.hypot(a-x,b-z)<=u+.5:a>=x&&a<=u&&b>=z&&b<=v)
    if(!picked.length)return this.log('고른 곳에 밭이 없어요. 연습용 밀밭은 X -3~3, Z 1~4에 있어요.')
    let n=0
    for(const [a,b] of picked){
      const key=[a,65,b].join(',')
      if(this.changed.get(key)!=='wheat#7')continue
      this.changed.set(key,'wheat#0');n++
    }
    if(n){this.land();this.log('연습 한 바퀴 · 고른 밭에서 밀 '+n+'칸을 거두고 다시 심었어요.')}
    else this.log('선택한 밭의 밀이 아직 자라고 있어요.')
  }
  async command(raw){
    if(raw.startsWith('>붓영역 ')){
      const [job,mask,crops]=JSON.parse(raw.slice('>붓영역 '.length))
      if(job==='existing')return this.practiceFarm('',mask)
      return this.log('연습용 미리 보기 · 브러시 '+mask.count+'칸 · '+(job==='farm'?crops.join('·')+' 밭 만들기':'평지화'))
    }
    const s=raw.trim(),say=t=>this.log(t);this.history.unshift({time:new Date().toISOString(),type:'command',name:'조작실',message:s})
    const halt=()=>{this.route=this.then=this.job=this.digging=null;this.follow=false}
    let m
    if(/^(켜기|끄기)$/.test(s)){halt();this.off=s==='끄기';this.presence('빠다봇',this.off?'퇴장':'입장')}
    else if(this.off)throw Error('빠다봇이 꺼져 있습니다')
    else if(/멈춰|정지|그만/.test(s)){halt();this.paused=true;say('멈췄어. 다음 지시까지 쉴게.')}
    else if(m=s.match(/^(나무|돌|석탄|철|다이아)\D*(\d+)?/)){halt();this.paused=false;this.job={kind:m[1],n:+(m[2]||8),have:0,from:this.pos.map(Math.floor)};say(`${m[1]} ${this.job.n}개 구해 볼게.`);this.seek()}
    else if(m=s.match(/^이동\s+(-?\d+)\s+(-?\d+)$/)){halt();this.paused=false;say('X '+m[1]+' Z '+m[2]+' 이동 중');this.walk(+m[1],+m[2],()=>say('이동을 마쳤어.'))}
    else if(m=s.match(/^이동\s*(-?\d+)[ ,]+(-?\d+)[ ,]+(-?\d+)/)){halt();this.paused=false;say(`(${m[1]}, ${m[2]}, ${m[3]}) 이동 중`);this.walk(+m[1],+m[3],()=>say('도착했어.'))}
    else if(s.endsWith('기존 밭만 계속 돌봐')){halt();this.paused=false;this.practiceFarm(s)}
    else if(m=s.match(/(\S+) 밭 만들어 계속 농사해줘$/))say('연습용 미리보기 · '+(m[1]==='새'?'새 밭':m[1])+' 배치를 확인했어요. 실제로 심지는 않아요.')
    else if(/이리/.test(s)){halt();this.paused=false;say('이동 중');this.walk(Math.floor(this.friend.at[0])-1,Math.floor(this.friend.at[2]),()=>say('도착했어.'))}
    else if(/따라/.test(s)){halt();this.paused=false;this.follow=true;say('따라가는 중')}
    else if(/복귀/.test(s)){if(!this.base)say('기지를 먼저 지정해 줘.');else{halt();say('기지로 복귀 중');this.walk(this.base[0],this.base[2],()=>say('도착했어.'))}}
    else if(/기지/.test(s)){this.base=this.pos.map(Math.floor);say('지금 내 위치를 기지로 지정했어.')}
    else if(/^줘/.test(s))say('앞에 떨어뜨렸어. 주워 줘!')
    else if(/친추 목록/.test(s)){this.seen=Date.now();say('받은 친구 요청 '+this.pending.length+'개')}
    else if(m=s.match(/^친추 수락 (.+)/)){this.pending=this.pending.filter(n=>n!==m[1]);say(m[1]+'님과 친구가 됐어.')}
    else if(m=s.match(/^친추 (.+)/))say(m[1]+'님에게 친구 요청을 보냈어. (연습용이라 실제로 보내지 않습니다)')
    else say('연습용 세계에서는 아직 못 하는 말이에요')
    this.state()
  }
  async death(){}
}
