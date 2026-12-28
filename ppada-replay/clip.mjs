const palette='air stone dirt cobblestone grass_block gravel torch short_grass water sand oak_log oak_leaves dandelion poppy granite andesite diorite'.split(' ')
const validGear=/^(?:(?:wooden|stone|iron|diamond|golden|copper|netherite|leather)_(?:pickaxe|axe|shovel|hoe|sword|helmet|chestplate|leggings|boots)|dirt|torch|cobblestone|bread|baked_potato|shield)?$/
const check=ok=>{if(!ok)throw Error('지원하지 않는 리플레이입니다.')}
const vector=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(x=>Number.isFinite(x)&&Math.abs(x)<=1024)
const exact=(o,list)=>Object.keys(o).sort().join(' ')===list
async function terrain({o,d}){
  check(vector(o,3)&&o.every(Number.isInteger)&&typeof d==='string'&&d.length<=24000)
  const size=31*17*31,v=new Uint8Array(size)
  const raw=Uint8Array.from(atob(d),c=>c.charCodeAt(0))
  const reader=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
  let n=0
  try{
    for(;;){
      const {done,value}=await reader.read()
      if(done)break
      check(n+value.length<=size)
      v.set(value,n);n+=value.length
    }
  }finally{await reader.cancel()}
  check(n===size&&v.every(x=>x<palette.length))
  return {o,s:[31,17,31],p:palette,v}
}
export async function readClip(c){
  check(exact(c,'format frames lands palette')&&c.format==='ppada-clip-1'&&JSON.stringify(c.palette)===JSON.stringify(palette))
  check(Array.isArray(c.lands)&&c.lands.length>0&&c.lands.length<=120&&c.lands.every(l=>exact(l,'d o')))
  check(Array.isArray(c.frames)&&c.frames.length>=2&&c.frames.length<=240&&c.frames[0].t===0)
  const events=[]
  let last=-1
  for(const f of c.frames){
    check(exact(f,'actions items land me t')&&Number.isInteger(f.t)&&f.t>last&&f.t<=120000)
    last=f.t
    check(vector(f.me,6)&&Number.isInteger(f.land)&&f.land>=0&&f.land<c.lands.length)
    check(Array.isArray(f.items)&&f.items.length<=6&&f.items.every(n=>typeof n==='string'&&validGear.test(n)))
    check(Array.isArray(f.actions)&&f.actions.length<=32)
    for(const a of f.actions){
      const [dt,k,block,...pos]=a
      check(Array.isArray(a)&&Number.isInteger(dt)&&Math.abs(dt)<=2000&&['dig','place'].includes(k)&&Number.isInteger(block)&&palette[block]&&vector(pos,3))
      events.push({t:f.t+dt,k,block,pos})
    }
  }
  check(events.every(e=>e.t>=0&&e.t<=last))
  const lands=[]
  for(const l of c.lands)lands.push(await terrain(l))
  return {lands,frames:c.frames,events:events.sort((a,b)=>a.t-b.t),duration:last}
}
