// 화면과 봇이 같은 칸을 읽도록 가로로 6칸씩 한 글자에 담는다. 좌표는 월드 기준.
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
export const limits={level:401,farm:49,existing:97}
export function painted(m,x,z){
  if(!m)return true
  x-=m.x;z-=m.z
  if(x<0||z<0||x>=m.w||z>=m.h)return false
  const i=x+z*m.w
  return !!(alphabet.indexOf(m.bits[Math.floor(i/6)]) & (1<<(i%6)))
}
export const bounds=m=>[m.x,m.z,m.x+m.w-1,m.z+m.h-1]
export function validMask(m,max=401){
  if(!m||typeof m!=='object'||Object.keys(m).length!==6||![m.x,m.z,m.w,m.h,m.count].every(Number.isSafeInteger)||m.w<1||m.h<1||m.w>max||m.h>max||
    bounds(m).some(n=>Math.abs(n)>=30000000)||typeof m.bits!=='string'||m.bits.length!==Math.ceil(m.w*m.h/6)||!/^[\w-]+$/.test(m.bits))return false
  let count=0,edges=0
  for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++)if(painted(m,m.x+i,m.z+j)){
    count++;edges|=(i===0?1:0)|(j===0?2:0)|(i===m.w-1?4:0)|(j===m.h-1?8:0)
  }
  return count===m.count&&edges===15
}
function pack(rows){
  let x=Infinity,z=Infinity,u=-Infinity,v=-Infinity,count=0
  for(const [b,row] of rows){
    if(!row.size)continue
    z=Math.min(z,b);v=Math.max(v,b);count+=row.size
    for(const a of row){x=Math.min(x,a);u=Math.max(u,a)}
  }
  if(!count)return null
  const w=u-x+1,h=v-z+1,bytes=new Uint8Array(Math.ceil(w*h/6))
  for(const [b,row] of rows)for(const a of row){
    const i=(b-z)*w+a-x
    bytes[Math.floor(i/6)]|=1<<(i%6)
  }
  return {x,z,w,h,count,bits:Array.from(bytes,k=>alphabet[k]).join('')}
}
// 매 획의 시작점은 독립적이다. 포인터가 건너뛴 칸은 같은 획에서만 잇는다.
export class Brush{
  rows=new Map()
  history=[]
  revision=0
  count=0
  get mask(){return this.cached??=pack(this.rows)}
  restore(m){
    this.rows.clear();this.count=m?.count||0;this.cached=m;this.revision++
    if(m)for(let b=m.z;b<m.z+m.h;b++){
      const row=new Set()
      for(let a=m.x;a<m.x+m.w;a++)if(painted(m,a,b))row.add(a)
      if(row.size)this.rows.set(b,row)
    }
  }
  start(at,r,erase,max){
    const before=this.mask
    this.stroke={before,r,erase,max,prev:at,revision:this.revision,box:before?bounds(before):null}
    return this.line(at)
  }
  line(at){
    const s=this.stroke,{prev,r,erase,max}=s,[x,z]=at
    if(!erase){
      const [a,b,c,d]=s.box||[x,z,x,z]
      const box=[Math.min(a,x-r),Math.min(b,z-r),Math.max(c,x+r),Math.max(d,z+r)]
      if(box[2]-box[0]>=max||box[3]-box[1]>=max)return false
      s.box=box
    }
    const dx=x-prev[0],dz=z-prev[1],n=Math.max(1,Math.abs(dx),Math.abs(dz))
    if(n>max*2){s.prev=at;return false}
    s.prev=at
    const start=this.count
    for(let i=1;i<=n;i++){
      const cx=prev[0]+Math.round(dx*i/n),cz=prev[1]+Math.round(dz*i/n)
      const lastX=prev[0]+Math.round(dx*(i-1)/n),lastZ=prev[1]+Math.round(dz*(i-1)/n)
      for(let j=-r;j<=r;j++){
        const b=cz+j,span=Math.floor(Math.sqrt((r+.5)**2-j*j))
        let row=this.rows.get(b)
        if(!row){if(erase)continue;this.rows.set(b,row=new Set())}
        const old=row.size
        // 이미 처리한 직전 원과 겹치는 부분은 건너뛴다.
        const part=i>1&&Math.abs(b-lastZ)<=r?Math.floor(Math.sqrt((r+.5)**2-(b-lastZ)**2)):-1
        for(let a=cx-span;a<=cx+span;a++){
          if(part>=0&&a>=lastX-part&&a<=lastX+part){a=lastX+part;continue}
          erase?row.delete(a):row.add(a)
        }
        this.count+=row.size-old
        if(!row.size)this.rows.delete(b)
      }
    }
    if(start!==this.count){this.cached=null;this.revision++}
    return true
  }
  end(cancel=false){
    const s=this.stroke;this.stroke=null
    if(!s||s.revision===this.revision)return
    if(cancel)this.restore(s.before)
    else{this.history.push(s.before);if(this.history.length>64)this.history.shift()}
  }
  undo(){if(!this.stroke&&this.history.length)this.restore(this.history.pop())}
  clear(){if(!this.stroke&&this.count){this.history.push(this.mask);this.restore(null)}}
}
export function brushMessage(job,mask,crops,world,dim){
  return '>붓영역 '+JSON.stringify([job,mask,job==='farm'?crops:[],world,dim])
}
