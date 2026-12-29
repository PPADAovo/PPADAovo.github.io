// 기본 그림은 CC0 The Pixel Pack입니다. 없는 재료는 아래에서 직접 그립니다.
import {pixelPack} from './pixel-pack.mjs?v=1d765f3259'
// 무늬 한 장은 16x16이고 점마다 [밝기, 둘째 색 비율, 불투명]을 가집니다. 실제 색은 블록마다 따로 칠합니다.
export const N=16
const hash=(x,y,s)=>{let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^h>>>13,1103515245);h^=h>>>16;return (h>>>0)/4294967296}
const step=(v,...levels)=>levels[Math.min(levels.length-1,Math.floor(v*levels.length))]
const smooth=(x,y,s,w,h)=>{ // 이어 붙여도 티가 안 나는 부드러운 얼룩
  const gx=x/w,gy=y/h,nx=N/w,ny=N/h,x0=Math.floor(gx),y0=Math.floor(gy),fx=gx-x0,fy=gy-y0,e=t=>t*t*(3-2*t)
  const p=(i,j)=>hash((i+nx)%nx,(j+ny)%ny,s)
  return (p(x0,y0)*(1-e(fx))+p(x0+1,y0)*e(fx))*(1-e(fy))+(p(x0,y0+1)*(1-e(fx))+p(x0+1,y0+1)*e(fx))*e(fy)
}
const cells=(x,y,s,n)=>{ // 둥근 돌 모양 나누기
  let a=99,b=99,id=0
  for(let i=0;i<n;i++)for(const ox of [-N,0,N])for(const oy of [-N,0,N]){
    const d=Math.hypot(x-hash(i,1,s)*N-ox,(y-hash(i,2,s)*N-oy)*1.15)
    if(d<a){b=a;a=d;id=i}else if(d<b)b=d
  }
  return {edge:b-a,id}
}
const grain=(x,y,s,lo)=>{const v=hash(x,y,s)*.6+smooth(x,y,s+9,4,4)*.4;return step(v,lo,lo+(1-lo)*.35,lo+(1-lo)*.65,1)}
const paint={
  flat:()=>[1,0,1],
  soft:(x,y)=>[grain(x,y,3,.93),0,1],
  soil:(x,y)=>{const v=grain(x,y,11,.8);return [hash(x,y,12)>.955?.7:v,0,1]},
  turf:(x,y)=>[step(hash(x,y,21)*.62+smooth(x,y,22,4,4)*.38,.74,.83,.9,.96,1.03,1.1)*(x===0||y===0?.95:1),0,1],
  turfside:(x,y)=>{const edge=2+Math.floor(hash(x,1,31)*3.2)-(hash(x,2,31)>.8?1:0);return y<edge?[step(hash(x,y,32),.82,.9,1),1,1]:[y===edge?.72:paint.soil(x,y)[0],0,1]},
  snowside:(x,y)=>{const edge=3+Math.floor(hash(x,1,35)*2);return y<edge?[step(hash(x,y,36),.94,1),1,1]:[y===edge?.75:paint.soil(x,y)[0],0,1]},
  rock:(x,y)=>[step(smooth(x,y,41,8,2)*.62+hash(x,y,42)*.38,.84,.9,.95,1),0,1],
  slate:(x,y)=>[step(smooth(x,y,45,8,2)*.7+hash(x,y,46)*.3,.74,.86,.94,1.04),0,1],
  cobble:(x,y)=>{const c=cells(x+.5,y+.5,51,9);return [c.edge<1.1?.62:.84+hash(c.id,5,51)*.2-(hash(x,y,52)>.85?.07:0),0,1]},
  gravel:(x,y)=>{const c=cells(x+.5,y+.5,55,20);return [c.edge<.7?.7:.8+hash(c.id,5,55)*.26,0,1]},
  bricks:(x,y)=>{const row=y>>2,xx=(x+(row&1?4:0))%8;return y%4===3||xx===7?[.98,1,1]:[.88+hash(row,(x+(row&1?4:0))>>3,61)*.14-(hash(x,y,62)>.88?.06:0),0,1]},
  blocks:(x,y)=>{const row=y>>3,xx=(x+(row&1?8:0))%16;return y%8===7||xx===15?[.62,0,1]:[(y%8===0||xx===0?1.08:.92+hash(x,y,65)*.08),0,1]},
  plank:(x,y)=>{const row=y>>2,j=Math.floor(hash(row,3,71)*N);if(y%4===3)return [.68,0,1];if(x===j)return [.74,0,1];return [.9+smooth(x,row*3,72,8,16)*.1-(hash(x>>1,y,73)>.82?.08:0),0,1]},
  bark:(x,y)=>[step(hash(x,y>>2,81)*.45+hash(x,9,82)*.55,.66,.8,.92,1.04),0,1],
  birch:(x,y)=>[hash(x>>2,y,85)>.86&&hash(x>>2,y,86)>.3?.28:step(hash(x,y,87),.93,.97,1),0,1],
  rings:(x,y)=>{const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));if(d>6.8)return [hash(x,y,91)>.6?.9:.78,1,1];return [Math.floor(d)%2?.84:1,0,1]},
  leaf:(x,y)=>{const v=hash(x,y,101)*.65+smooth(x,y,102,4,4)*.35;return [step(v,.62,.78,.9,1,1.1),0,hash(x,y,103)>.17?1:0]},
  needle:(x,y)=>[step(hash(x,y,105)*.6+smooth(x,y,106,8,2)*.4,.6,.78,.92,1.06),0,hash(x,y,107)>.15?1:0],
  ore:(x,y)=>{
    for(let i=0;i<7;i++){const cx=1+Math.floor(hash(i,1,111)*13),cy=1+Math.floor(hash(i,2,111)*13),w=1+(hash(i,3,111)>.45?1:0),h=1+(hash(i,4,111)>.55?1:0)
      if(x>=cx&&x<=cx+w&&y>=cy&&y<=cy+h)return [x===cx&&y===cy?1.15:x===cx+w||y===cy+h?.82:1,1,1]
      if(x>=cx-1&&x<=cx+w+1&&y>=cy-1&&y<=cy+h+1&&hash(x,y,112)>.45)return [.76,0,1]}
    return paint.rock(x,y)
  },
  glass:(x,y)=>x===0||y===0||x===15||y===15?[1,0,1]:x-y===4&&x>7&&x<12||x-y===-6&&x<6&&x>2?[1.15,0,1]:[1,0,0],
  tint:(x,y)=>x===0||y===0||x===15||y===15?[.9,0,1]:[1,0,(x+y)%2?1:0],
  water:(x,y)=>[step(smooth(x,y,121,8,4)*.7+hash(x>>1,y,122)*.3,.86,.93,1,1.08),0,1],
  lava:(x,y)=>[1,step(smooth(x,y,125,4,4)*.75+hash(x,y,126)*.25,0,.2,.55,.95),1],
  tile:(x,y)=>x===0||y===0?[1.1,0,1]:x===15||y===15?[.72,0,1]:[.94+hash(x,y,131)*.06,0,1],
  layers:(x,y)=>[y<2?1.02:y>12?.84:step(hash(x>>2,y>>1,135)*.5+hash(0,y,136)*.5,.86,.92,.98),0,1],
  chest:(x,y)=>x>=7&&x<=8&&y>=5&&y<=8?[1,1,1]:x===0||x===15||y===0||y===15||y===6?[.5,0,1]:[.9+hash(x,y>>1,141)*.1,0,1],
  craft:(x,y)=>x===0||x===15||y===0||y===15?[.7,1,1]:(x-1)%5===4||(y-1)%5===4?[.62,0,1]:[.94+hash(x,y,145)*.08,0,1],
  furnace:(x,y)=>x>=4&&x<=11&&y>=8&&y<=13?[y>11&&hash(x,y,151)>.35?1:.25,y>11?1:0,1]:x>=3&&x<=12&&(y===5||y===6)?[.55,0,1]:paint.cobble(x,y),
  shelf:(x,y)=>y<2||y===7||y===8||y>13?[.95,0,1]:[.75+hash(x>>1,y>>3,155)*.45,hash(x>>1,y>>3,156)>.35?1:0,1],
  blade:(x,y)=>{for(let i=0;i<9;i++){const bx=1+Math.floor(hash(i,1,161)*14),h=5+Math.floor(hash(i,2,161)*9),lean=Math.round((hash(i,3,161)-.5)*(15-y)*.35);if(x===bx+lean&&y>15-h)return [.72+(15-y)*.028+hash(i,4,161)*.12,0,1]}return [1,0,0]},
  bloom:(x,y)=>{const dx=x-7,dy=y-5;if(Math.abs(dx)+Math.abs(dy)<=2)return [dx===0&&dy===0?1.2:dx+dy>1?.82:1,0,1];if(x===7&&y>6)return [.85,1,1];if((x===6&&y===11)||(x===8&&y===12)||(x===5&&y===10))return [1,1,1];return [1,0,0]},
  crop:(x,y)=>{const top=Math.floor(hash(x>>1,1,171)*5),k=x%3;if(k===2&&hash(x,y,173)>.35)return [1,0,0];if(y<top)return [1,0,0];return [(k?.78:1)+hash(x,y,172)*.18,y<top+6?1:0,k===1&&y<top+1?0:1]},
  sprout:(x,y)=>{const top=5+Math.floor(hash(x>>1,3,175)*6),k=x%5;if(y<top||k>2)return [1,0,0];return [.75+hash(x,y,176)*.35,y<top+2?1:0,1]},
  furrow:(x,y)=>{const r=y%4;return [r===3?.6:r===0?1.06:.86+hash(x,y,177)*.14,0,1]},
  torch:(x,y)=>x<7||x>8?[1,0,0]:y>7?[.9-(x===8?.15:0),1,1]:y>4?[1.1,0,1]:[1,0,0],
  rail:(x,y)=>x===2||x===13?[1.05,0,1]:y%4===1&&x>0&&x<15?[.9,1,1]:[1,0,0],
  ladder:(x,y)=>x===2||x===3||x===12||x===13?[.95,0,1]:y%4===1&&x>1&&x<14?[1.05,0,1]:[1,0,0],
  cactus:(x,y)=>[x%4===1?.72:x%4===3?1.05:.92,hash(x,y,181)>.95?1:0,1],
  hay:(x,y)=>y===3||y===4||y===11||y===12?[.9,1,1]:[.84+hash(x,y>>1,185)*.22,0,1],
  gourd:(x,y)=>[x%5===4?.78:.94+hash(x,y,187)*.08,0,1],
  wool:(x,y)=>[.9+((x+y)%4===0?.06:0)+hash(x,y,191)*.06,0,1],
  bedhead:(x,y)=>x>0&&x<15&&y>0&&y<8?[x===1||x===14||y===1||y===7?.86:.96+hash(x,y,194)*.05,1,1]:y===8?[.8,0,1]:y===9?[1.08,0,1]:[.9+smooth(x,y,195,8,4)*.1,0,1],
  bedfoot:(x,y)=>y===15?[.8,0,1]:x===0||x===15?[.86,0,1]:[.9+smooth(x,y,196,8,4)*.1+(y===3?.05:0),0,1],
  lamp:(x,y)=>x<=5||x>=10||y<=9||y===15?[.9+hash(x,y,201)*.2,0,1]:[x===7||x===8?1.15:.95,1,1],
  fire:(x,y)=>{const up=15-y,h=6+smooth(x,3,205,4,16)*7+hash(x,1,206)*4;return up<h?[1.05-hash(x,y,207)*.12,Math.min(1,Math.max(0,up/h*1.35-.25+hash(x,y,208)*.2)),1]:[1,0,0]},
  beam:()=>[1,0,1],
  crystal:(x,y)=>{const d=Math.min(x,y,15-x,15-y);return [d===0?.77:1,d<2||d>4?.95:.3,1]},
  cage:(x,y)=>[.9+hash(x,y,200)*.15,(x+y)%4===0?1:0,x%5===0||y%5===0?1:0],
  rift:(x,y)=>[1,hash(x,y,213),1],
  voidsky:(x,y)=>[1,hash(x,y,214)>.94?1:0,1],
  bedside:(x,y)=>y<11?[y===0?1.05:y===10?.8:.9+hash(x,y,197)*.06,0,1]:[y===11?.95:.78+hash(x>>1,y,198)*.1,0,1]
}
export const LAYERS=Object.keys(paint)
const at=Object.fromEntries(LAYERS.map((k,i)=>[k,i]))
export function sheet(){ // 무늬를 한 묶음으로 만듭니다.
  const out=new Uint8Array(N*N*4*LAYERS.length)
  LAYERS.forEach((k,l)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){const [v,m,a]=paint[k](x,y),i=((l*N+y)*N+x)*4;out[i]=Math.min(255,v*200);out[i+1]=m*255;out[i+2]=0;out[i+3]=a*255}})
  return out
}
const rgb=h=>[h>>16,h>>8&255,h&255]
const WOOD={oak:[0xa2834f,0x6d5533,0x5a9a3c],spruce:[0x735531,0x3b2611,0x3d6b46],birch:[0xc0af79,0xd9d7d2,0x74a34a],jungle:[0xa07351,0x554419,0x419a2b],acacia:[0xa85a32,0x676157,0x6c962f],dark_oak:[0x432b14,0x3c2f1a,0x3f7a28],
  mangrove:[0x763631,0x544329,0x5f9430],cherry:[0xe2b3ad,0x37212c,0xe5adc2],pale_oak:[0xe4dad8,0x584e4b,0x757a72],bamboo:[0xc1ad50,0x7f903a,0x6fa03a],crimson:[0x653147,0x5d1a1e,0x8c1a1a],warped:[0x2b6963,0x3a3b4e,0x1a8080],poplar:[0x96897f,0x503d2a,0xd78628]}
const wood=n=>WOOD[Object.keys(WOOD).sort((a,b)=>b.length-a.length).find(k=>n.includes(k))]||WOOD.oak
const DYE={light_gray:0x9b9b93,light_blue:0x3fafd6,white:0xe8ebec,orange:0xee7a18,magenta:0xbb47b1,yellow:0xf6c62c,lime:0x72b81c,pink:0xec8fae,gray:0x42494d,cyan:0x168a92,purple:0x7a2caa,blue:0x373b9c,brown:0x72492a,green:0x566d1d,red:0xa12823,black:0x1a1b20}
const dye=n=>{const k=Object.keys(DYE).find(k=>n.startsWith(k+'_'));return k&&DYE[k]}
const ORE={coal:0x2f2f33,iron:0xdba98a,copper:0xd9744a,gold:0xf8d24a,redstone:0xe0200f,emerald:0x27cf63,lapis:0x2a52be,diamond:0x5de8e2,quartz:0xeee6dc}
const GRASS=0x76a855,DIRT=0x8b6446,STONE=0x8d8d8f,SLATE=0x55555c
const cube=(top,side,c1,c2=c1,more={})=>({spin:0,shape:'cube',tex:[at[top],at[side]],c1:rgb(c1),c2:rgb(c2),solid:true,...more})
const same=(tex,c1,c2,more)=>cube(tex,tex,c1,c2,more)
const plant=(tex,c1,c2=c1,more={})=>({shape:'cross',tex:[at[tex],at[tex]],c1:rgb(c1),c2:rgb(c2),...more})
const part=(b,shape)=>({...b,shape,solid:false})
// 이름에 맞는 첫 규칙을 씁니다. 모르는 블록은 이름마다 조금씩 다른 돌로 보입니다.
// 한 칸 안의 상자 좌표는 왼쪽 아래에서 오른쪽 위까지 0~16이다.
function model(material,parts,extra={}){
  return {...material,shape:'boxes',solid:false,custom:true,boxes:parts.map(a=>a.slice(0,6).map(x=>x/16).concat(a.slice(6))),...extra}
}
const pins=[[4,4],[12,12],[12,4],[4,12]]
const copperColor=n=>/oxidized/.test(n)?0x54a78b:/weathered/.test(n)?0x709d80:/exposed/.test(n)?0x9d7259:0xc37251
function specialBlock(n,t=''){
  const plain=(c,k='soft',v=c)=>same(k,c,v),lit=t==='1'
  switch(n){
    case 'portal':case 'nether_portal':return model(plain(0x7126a8,'rift',0xcb79ff),[t==='z'?[7.4,0,0,8.6,16,16]:[0,0,7.4,16,16,8.6]],{glow:1,light:10,fx:'rift',axis:t})
    case 'end_portal':case 'end_gateway':return model(plain(0x031621,'voidsky',0x47b8a7),[[0,0,0,16,n==='end_portal'?12:16,16]],{glow:1,light:10,fx:'end'})
    case 'end_portal_frame':return model(plain(0xc8c994,'tile'),[[0,0,0,16,10,16],[0,10,0,16,13,16,0,'dark_prismarine'],...(lit?[[4,13,4,12,16,12,.45,'emerald_block'],[6,16,6,10,16.2,10,0,'obsidian']]:[])])
    case 'beacon':return model(plain(0xacf7f0,'glass'),[[0,0,0,16,16,16,.38],[1,0,1,15,3,15,0,'obsidian'],[3,3,3,13,13,13,1,'beacon_core',true]],{glow:.8,light:13,fx:'beacon',active:t})
    case 'beacon_core':return {...plain(0x41dcd4,'crystal',0xd1fff5),custom:true}
    case 'conduit':return model(plain(0xe1b786,'crystal',0x197e87),[[4,4,4,12,12,12,.85,null,true]],{fx:'conduit',light:12})
    case 'brewing_stand':return model(plain(0x685c53,'rock'),[[7,1,7,9,15,9,0,'gold_block'],[2,9,7,14,11,9],[7,9,8,9,11,14],...[[3,5],[13,5],[8,13]].flatMap(([x,z],i)=>[[x-3,0,z-3,x+3,2,z+3],...(t[i]==='1'?[[x-2,2,z-2,x+2,7,z+2,.5,'magenta_stained_glass'],[x-1,7,z-1,x+1,10,z+1,.3,'glass']]:[])])],{fx:t.includes('1')?'brew':null})
    case 'cauldron':case 'lava_cauldron':{
      const level=Math.min(6,parseInt(t)||0),lava=t.includes('lava')||n==='lava_cauldron'
      return model(plain(0x514e53,'tile'),[[2,3,2,14,4,14],[0,3,0,2,16,16],[14,3,0,16,16,16],[2,3,0,14,16,2],[2,3,14,14,16,16],...pins.map(([x,z])=>[x-3,0,z-3,x+3,3,z+3]),...(level?[[2,4,2,14,5+level*1.67,14,lava?1:0,lava?'lava':t.includes('snow')?'snow_block':'water']]:[])],{light:level&&lava?12:0})
    }
    case 'enchanting_table':return model(plain(0x20172e,'slate'),[[0,0,0,16,10,16],[0,10,0,16,12,16,0,'red_wool'],...pins.map(([x,z])=>[x-2,10,z-2,x+2,12.2,z+2,.6,'diamond_block'])],{light:5,fx:'book'})
    case 'mob_spawner':case 'trial_spawner':case 'vault':return model(plain(n==='mob_spawner'?0x283446:0xa86a44,'cage',0x40636c),[[0,0,0,16,16,16,0,null,true],[5,5,5,11,11,11,.75,'magma']],{fx:'cage',light:5})
    case 'respawn_anchor':return {...plain(0x301e43,'crystal',+t?0xc075fa:0x615074),custom:true,light:(+t||0)*3,glow:+t?.7:0,fx:+t?'rift':null}
    case 'redstone_wire':{
      const power=Math.max(0,Math.min(15,parseInt(t)||0)),arms={n:[7,0,0,9,.32,7],s:[7,0,9,9,.32,16],w:[0,0,7,7,.32,9],e:[9,0,7,16,.32,9]}
      return model(plain((76+power*11)*65536+0x0906,'flat'),[[6,0,6,10,.34,10],...Object.keys(arms).filter(k=>!t||t.includes(k)).map(k=>arms[k])],{glow:power/15,fx:power?'red':null})
    }
    case 'composter':return model(plain(0x976236,'plank'),[[0,0,0,16,2,16],[0,2,0,2,16,16],[14,2,0,16,16,16],[2,2,0,14,16,2],[2,2,14,14,16,16]])
    case 'lectern':return model(plain(0xae7641,'plank'),[[0,0,0,16,2,16],[5,2,5,11,12,11],[1,11,0,15,13,6],[1,12,6,15,14,11],[1,13,11,15,15,16]])
    case 'grindstone':return model(plain(0x93908b,'rock'),[[2,0,6,5,10,10,0,'spruce_planks'],[11,0,6,14,10,10,0,'spruce_planks'],[5,4,2,11,16,14]])
    case 'heavy_core':return model(plain(0x4c505a,'crystal',0xa6b6bf),[[4,0,4,12,8,12,0,null,true]])
    case 'daylight_detector':case 'daylight_detector_inverted':return model(plain(n.endsWith('inverted')?0x51788e:0xf2e8d4,'cage',0x928576),[[0,0,0,16,5,16,0,'oak_planks'],[0,5,0,16,6,16],[.15,5,.15,15.85,5.9,15.85,0,'quartz_block']])
    case 'sniffer_egg':case 'turtle_egg':{
      const big=n==='sniffer_egg',q=big?2:5
      return model(plain(big?0x918068:0xe0dec2,'ore',0x3a876b),[[q,0,q,16-q,big?10:5,16-q],[q+1,big?10:5,q+1,15-q,big?14:7,15-q]])
    }
    case 'tripwire_hook':return model(plain(0x8c754f),[[4,1,0,12,10,3],[7,4,2,9,6,9,0,'iron_block'],[6,3,8,10,7,10,0,'iron_block']])
    case 'lever':return model(plain(0x878584,'rock'),[[4,0,5,12,3,11],[lit?9:4,3,7,lit?12:7,11,9,0,'oak_planks']],{fx:lit?'red':null})
    case 'hopper':return model(plain(0x565659,'tile'),[[0,10,0,16,16,2],[0,10,14,16,16,16],[0,10,2,2,16,14],[14,10,2,16,16,14],[0,9,0,16,10,16],[3,4,3,13,9,13],[6,0,6,10,4,10]])
    case 'bell':return model(plain(0xeab636,'tile'),[[1,0,6,3,16,10,0,'oak_planks'],[13,0,6,15,16,10,0,'oak_planks'],[1,14,6,15,16,10,0,'oak_planks'],[5,6,5,11,14,11],[4,4,4,12,6,12]])
    case 'dragon_egg':return model(plain(0x130e20,'rock',0x532469),[[4,0,4,12,2,12],[2,2,2,14,8,14],[3,8,3,13,12,13],[5,12,5,11,15,11],[7,15,7,9,16,9]])
    case 'end_rod':return model(plain(0xfff5d1),[[6,0,6,10,2,10,0,'purpur_block'],[7,2,7,9,16,9,1]],{light:12,fx:'rod'})
    case 'scaffolding':return model(plain(0xcaa464,'plank'),[[0,14,0,16,16,16,0,'scaffold_grid'],...pins.map(([x,z])=>[x<8?0:14,0,z<8?0:14,x<8?2:16,14,z<8?2:16])])
    case 'scaffold_grid':return {...plain(0xe2b269,'cage',0x916426),custom:true}
    case 'flower_pot':case 'decorated_pot':return model(plain(0xa95237,'bricks',0x793823),n==='flower_pot'?[[5,0,5,11,6,11],[6,6,6,10,6.1,10,0,'dirt']]:[[1,0,1,15,13,15],[5,13,5,11,16,11],[4,15,4,12,16,12]])
  }
  if(/^(soul_)?campfire$/.test(n)){
    const soul=n.startsWith('soul'),burn=t!=='off',fire=soul?'soul_fire':'fire'
    return model(plain(0x50311c),[[1,0,0,5,4,16,0,'spruce_log#z'],[11,0,0,15,4,16,0,'spruce_log#z'],[0,3,1,16,7,5,0,'spruce_log#x'],[0,3,11,16,7,15,0,'spruce_log#x'],...(burn?[[7.7,2,1,8.3,17,15,1,fire,true],[1,2,7.7,15,17,8.3,1,fire,true]]:[])],{light:burn?13:0,fx:burn?soul?'soulcamp':'camp':null})
  }
  if(/candle(_cake)?$|^cake$|^sea_pickle$/.test(n)){
    const cake=n.endsWith('cake'),pickle=n==='sea_pickle',burn=t.endsWith('y'),count=Math.min(4,parseInt(t)||1)
    const parts=cake?[[1+(n==='cake'?Math.min(6,+t||0)*2:0),0,1,15,7,15,0,'brown_terracotta'],[1+(n==='cake'?Math.min(6,+t||0)*2:0),7,1,15,8,15,0,'white_wool']]:[]
    if(n!=='cake')for(let i=0;i<count;i++){
      const x=count===1?8:pins[i][0]+(pins[i][0]<8?1:-1),z=count===1?8:pins[i][1]+(pins[i][1]<8?1:-1),y=cake?8:0,h=y+6-(i%3),r=pickle?2:1
      parts.push([x-r,y,z-r,x+r,h,z+r],[x-.55,h,z-.55,x+.55,h+1.8,z+.55,burn?1:0,burn?pickle?'beacon_core':'flame':'coal_block'])
    }
    return model(plain(pickle?0x76a141:dye(n)||0xe7dbb2),parts,{light:burn?count*3:0})
  }
  if(/(sensor|shrieker)$/.test(n)&&n.includes('sculk'))return model(plain(0x0b333d,'rock'),[[0,0,0,16,8,16],...pins.map(([x,z])=>[x-1,8,z-1,x+1,15,z+1,lit?1:.25,lit?'beacon_core':'dark_prismarine'])],{fx:lit?'conduit':null,light:lit?5:0})
  if(/copper_bulb$/.test(n))return {...plain(copperColor(n),'crystal',lit?0xffdb86:0x67453f),custom:true,glow:lit?.92:0,light:lit?13:0}
  if(/(repeater|comparator)$/.test(n)){
    const on=n.startsWith('powered')
    return model(plain(0xb9b7b4,'tile'),[[0,0,0,16,2,16],...[5,11].map(z=>[7,2,z-1,9,6,z+1,on?1:0,on?'flame#red':'red_terracotta'])],{fx:on?'red':null})
  }
  if(/lightning_rod$/.test(n))return model(plain(copperColor(n),'tile'),[[6,0,6,10,2,10],[7,2,7,9,12,9],[6,12,6,10,16,10]])
  if(/colored_torch_/.test(n))return plant('torch',dye(n.slice(14)+'_')||0xfbe090,0x885832,{light:12,glow:1})
  if(/anvil$/.test(n))return model(plain(0x54545a,'tile'),[[2,0,2,14,4,14],[5,4,4,11,10,12],[2,10,0,14,16,16]])
  if(/amethyst_(cluster|bud)$/.test(n))return {...plant('blade',0xa378d9,0xd6aeff),custom:true,glow:.48,light:4,fx:'amethyst'}
}


const RULES=[
  [/^(air|cave_air|void_air|light_block.*|barrier|structure_void|moving_block|unknown)$/,()=>null],
  [/^(flowing_)?water$|bubble_column/,(n,t)=>({fx:n==='bubble_column'?'bubble':null,down:t==='1',custom:true,deep:n==='bubble_column'?0:+t||0,shape:'fluid',tex:[at.water,at.water],c1:rgb(0x3f76e4),c2:rgb(0x3f76e4),water:true})],
  [/^(flowing_)?lava$/,(n,t)=>({shape:'fluid',custom:true,deep:+t||0,tex:[at.lava,at.lava],c1:rgb(0xd9480f),c2:rgb(0xffd34d),solid:false,lava:true,glow:1,light:12})],
  [/^(trip_wire|tripwire|string)$/,()=>model(same('flat',0x888680),[[0,1,7.8,16,1.4,8.2],[7.8,1,0,8.2,1.4,16]])],
  [/^invisible_bedrock$/,()=>null],
  [/^(grass_block|grass)$/,()=>({...cube('turf','turfside',DIRT,GRASS),top:rgb(GRASS)})],
  [/^(podzol)$/,()=>({...cube('turf','turfside',DIRT,0x6e4c24),top:rgb(0x6e4c24)})],[/^mycelium$/,()=>({...cube('turf','turfside',DIRT,0x786a74),top:rgb(0x786a74)})],
  [/farmland/,(n,t)=>({...cube('furrow','soil',DIRT),top:rgb(t==='w'?0x523318:0x9a7148),shape:'low',solid:false})],[/^(grass_path|dirt_path)$/,()=>({...cube('soil','soil',0xa88a4c),shape:'low',solid:false})],
  [/^(dirt|coarse_dirt|dirt_with_roots|rooted_dirt)$/,()=>same('soil',DIRT)],[/^(packed_)?mud$/,()=>same('soil',0x4a4245)],[/^clay$/,()=>same('soft',0xa2a8b6)],
  [/(^|_)ore$/,n=>{const k=Object.keys(ORE).find(k=>n.includes(k))||'coal',nether=/nether|debris/.test(n);return same('ore',nether?0x7a3434:n.includes('deepslate')?SLATE:STONE,ORE[k],/redstone/.test(n)?{light:4}:{})}],
  [/^ancient_debris$/,()=>same('rings',0x7c5f55,0x5c4038)],
  [/^bedrock$/,()=>same('cobble',0x555558)],[/obsidian/,n=>same('slate',n.includes('crying')?0x3a1470:0x1d1530,0,{})],
  [/^(raw_)?(iron|gold|copper|diamond|emerald|lapis|redstone|netherite|coal)_block$|copper(_bulb|_grate)?$/,n=>same('tile',{iron:0xdedede,gold:0xf6d13d,copper:0xc06b4f,diamond:0x62ded8,emerald:0x2acb59,lapis:0x1f44a0,redstone:0xaf1a06,netherite:0x443f42,coal:0x1a1a1b}[Object.keys({iron:1,gold:1,copper:1,diamond:1,emerald:1,lapis:1,redstone:1,netherite:1,coal:1}).find(k=>n.includes(k))])],
  [/^(short_grass|tall_grass|tallgrass|fern|large_fern|short_dry_grass|tall_dry_grass|bush)$/,n=>plant('blade',/dry/.test(n)?0xc2a25a:/fern/.test(n)?0x5f9a45:0x7dbb55)],
  [/^web$/,()=>plant('blade',0xe5e9ea)],[/^(lit_)?redstone_lamp$/,n=>same('gravel',0x8a5a34,0,n[0]==='l'?{light:13,glow:.95}:{})],
  [/^(seagrass|kelp|tall_seagrass)/,()=>plant('blade',0x3f9a4a)],[/^deadbush$|^dead_bush$/,()=>plant('blade',0x9a7440)],[/^vine|hanging_roots|cave_vines|weeping|twisting|glow_lichen|sculk_vein/,()=>plant('blade',0x4c7d2c)],
  [/^(dandelion|yellow_flower|sunflower)$/,()=>plant('bloom',0xffe23d,0x4f8f35)],[/^(poppy|red_flower|rose_bush|red_tulip)$/,()=>plant('bloom',0xe23b2e,0x4f8f35)],[/^(cornflower|blue_orchid)$/,()=>plant('bloom',0x4f7fe8,0x4f8f35)],
  [/tulip|allium|azure_bluet|oxeye_daisy|lily_of_the_valley|lilac|peony|torchflower|pitcher|spore_blossom|eyeblossom|wither_rose|pink_petals|wildflowers|double_plant/,n=>plant('bloom',{o:0xf5a03c,a:0xb878e0,w:0xf2f2ea,l:0xf4f6f2,p:0xf1a7d5,t:0xf2f2ea}[n[0]]||0xf0b0d8,0x4f8f35)],
  [/_mushroom$/,n=>plant('bloom',n.startsWith('red')?0xd23b2a:0xa07a58,0xe8dcc8)],[/sapling|propagule|azalea$|flowering_azalea$/,()=>plant('blade',0x4f8f35)],
  [/^(wheat|carrots|potatoes|beetroot|melon_stem|pumpkin_stem|torchflower_crop|sweet_berry_bush|nether_wart)$/,(n,t)=>{const g=t===undefined?7:+t,ripe=g>=7;return {...plant(n==='wheat'?'crop':'sprout',n==='nether_wart'?0x9a2020:n==='wheat'&&ripe?0xb8953a:n==='wheat'&&g>4?0x8d9a35:0x3f8f2e,n==='wheat'?ripe?0xe3c25a:0x6aa83a:ripe?{carrots:0xf08a24,potatoes:0xd8b45a,beetroot:0xa8324a}[n]||0x7ac04a:0x6ac04a),shape:'rows',tall:n==='wheat'?.2+g*.115:.18+g*.07}}],
  [/^(reeds|sugar_cane|bamboo)$/,n=>({...plant('crop',0x8fc25a,0x9fd06a)})],
  [/torch$/,(n,t)=>({...plant('torch',/soul/.test(n)?0x9ff3f0:/redstone/.test(n)?0xff5a3a:0xffd75e,0x8a6a3c),shape:'boxes',boxes:(([x,z,y])=>[[7/16+x,y,7/16+z,9/16+x,y+.5,9/16+z,.25],[7/16+x,y+.5,7/16+z,9/16+x,y+10/16,9/16+z,1,/soul/.test(n)?'flame#soul':/redstone/.test(n)?'flame#red':'flame']])({w:[-.36,0,.2],e:[.36,0,.2],n:[0,-.36,.2],s:[0,.36,.2]}[t]||[0,0,0]),light:/redstone/.test(n)?6:12,glow:1})],
  [/^flame$/,(n,t)=>({...same('flat',t==='soul'?0xb8fbff:t==='red'?0xff6a4a:0xfff2b0),solid:false})],
  [/^sea_lantern$/,()=>same('crystal',0x8dbdb0,0xd5fff6,{custom:true,glow:1,light:14})],
  [/lantern$/,n=>({...same('lamp',/copper/.test(n)?0x9a5a3e:0x3d424e,/soul/.test(n)?0x8ff0ee:0xffce6a),shape:'boxes',solid:false,light:14,boxes:[[.3125,0,.3125,.6875,.4375,.6875,.9],[.375,.4375,.375,.625,.5625,.625,0,'coal_block'],[.47,.5625,.47,.53,.75,.53,0,'coal_block']]})],
  [/^(soul_)?fire$/,n=>({...plant('fire',n[0]==='s'?0xc8ffff:0xffe88a,n[0]==='s'?0x1fb0b8:0xee6414),light:13,glow:1,custom:true,fx:n[0]==='s'?'soul':'fire'})],
  [/rail$/,()=>({shape:'plate',tex:[at.rail,at.rail],c1:rgb(0xb9b9b9),c2:rgb(0x8a6239)})],[/ladder/,(n,t)=>({...plant('ladder',0xa9824c),shape:'boxes',boxes:[{2:[0,0,.94,1,1,1],3:[0,0,0,1,1,.06],4:[.94,0,0,1,1,1],5:[0,0,0,.06,1,1]}[t]||[0,0,.94,1,1,1]]})],
  [/^snow_layer$/,(n,t)=>({shape:'boxes',boxes:[[0,0,0,1,(1+(+t||0))/8,1]],tex:[at.soft,at.soft],c1:rgb(0xf4fafb),c2:rgb(0xf4fafb)})],[/snow/,()=>same('soft',0xf2f8fa)],[/ice$/,n=>same('soft',n.includes('blue')?0x74a7f7:n.includes('packed')?0x8db3fa:0x9cc3fb)],
  [/_leaves(_flowered)?$/,n=>{const c=/azalea/.test(n)?0x5f8a34:wood(n)[2],t=/spruce/.test(n)?'needle':'leaf';return {...same(t,c),leaf:true,solid:false,shape:'leaves'}}],
  [/^stripped_|_stripped/,n=>cube('rings','plank',wood(n)[0],wood(n)[0])],
  [/_(log|stem)$|^log/,(n,t)=>({axis:t,...cube('rings',/birch/.test(n)?'birch':'bark',wood(n)[1],wood(n)[1]),top:rgb(wood(n)[0]),top2:rgb(wood(n)[1])})],
  [/_(wood|hyphae)$/,n=>same(/birch/.test(n)?'birch':'bark',wood(n)[1])],
  [/cactus/,()=>({...cube('cactus','cactus',0x5b8a35,0xdfe8c8),shape:'inset',solid:false})],[/^(pumpkin|carved_pumpkin|lit_pumpkin)$/,n=>same('gourd',0xd9801f,0,n.startsWith('lit')?{light:12}:{})],[/^melon(_block)?$/,()=>same('gourd',0x6f9a2a)],[/^hay_block$/,()=>same('hay',0xd8b32a,0xa5552a)],
  // 큰 상자의 한 쪽(chest#sE: 남쪽을 보고 짝이 동쪽). 짝 쪽으로 끝까지 이어 붙이고, 가운데에 걸쇠를 반씩 답니다.
  [/chest$/,(n,t)=>{
    const l=.0625,h=.9375,one={plain:at.plank,...same('chest',n.includes('ender')?0x22383a:0xa8742e,0xd8d8d8),solid:false};if(!t?.[1]&&n.includes('ender'))return {front:t||'s',...one,shape:'inset'}
    if(!t?.[1]){
      const f=t||'s',a=.4375,c=.5625
      const latch=f==='s'?[a,.44,h,c,.69,1]:f==='n'?[a,.44,0,c,.69,l]:f==='e'?[h,.44,a,1,.69,c]:[0,.44,a,l,.69,c]
      return {front:f,...one,shape:'boxes',boxes:[[l,0,l,h,.875,h],[...latch,0,'iron_block']]}
    }
    const e=t[1],b=[e==='W'?0:l,0,e==='N'?0:l,e==='E'?1:h,.875,e==='S'?1:h],f=t[0],a=e==='E'||e==='S'?.9375:0,c=e==='E'||e==='S'?1:.0625
    const latch=f==='s'?[a,.44,h,c,.69,1]:f==='n'?[a,.44,0,c,.69,l]:f==='e'?[h,.44,a,1,.69,c]:[0,.44,a,l,.69,c];return {front:f,...one,shape:'boxes',boxes:[b,[...latch,0,'iron_block']]}
  }],
  // 아이템 액자(frame#3=stone). 3은 남쪽을 보고 걸린 것, = 뒤는 안에 든 물건
  [/^(glow_)?frame$/,(n,t='3')=>{
    const [f,item]=t.split('='),put=(u0,v0,d0,u1,v1,d1,...r)=>({0:[u0,1-d1,v0,u1,1-d0,v1],1:[u0,d0,v0,u1,d1,v1],2:[u0,v0,1-d1,u1,v1,1-d0],3:[u0,v0,d0,u1,v1,d1],4:[1-d1,v0,u0,1-d0,v1,u1],5:[d0,v0,u0,d1,v1,u1]}[f]||[u0,v0,d0,u1,v1,d1]).concat(r),rim=n[0]==='g'?'glowstone':'birch_planks',a=.125,z=.875,w=.0625
    return {...same('soft',0x9a6a42),solid:false,shape:'boxes',boxes:[put(a,a,0,z,z,.03,0,'spruce_planks'),put(a,a,0,z,a+w,w,0,rim),put(a,z-w,0,z,z,w,0,rim),put(a,a,0,a+w,z,w,0,rim),put(z-w,a,0,z,z,w,0,rim),...(item?[isBlock(item)?put(.31,.31,.03,.69,.69,.2,.15,'item:'+item,1):put(.24,.24,.04,.76,.76,.05,.15,'item:'+item,1)]:[])]}
  }],
  [/barrel|shulker_box/,(n,t)=>({front:t||'s',plain:at.plank,...same('chest',n.includes('shulker')?0x8d6a8d:0xa8742e,0xd8d8d8),shape:'inset',solid:false})],
  [/crafting_table|cartography_table|fletching_table|smithing_table|loom/,()=>({...cube('craft','plank',0xb98a50,0x6f4a26)})],[/furnace|smoker|dispenser|dropper|observer|piston/,(n,t)=>({front:t||'s',plain:at.cobble,...cube('cobble','furnace',0x83837f,0xff9a3c),light:n.startsWith('lit')?10:0})],
  [/bookshelf/,()=>cube('plank','shelf',0xb08d57,0x9a4030)],[/(^|_)bed$/,(n,t='2h')=>{ // 태그는 머리 쪽 방향(0 남, 1 서, 2 북, 3 동)과 머리 칸 표시
    const d=+t[0]||0,head=t.includes('h'),c=dye(n)||0xa12823,side=head?d:(d+2)%4,L=.1875,legs={0:[[0,.8125],[.8125,.8125]],1:[[0,0],[0,.8125]],2:[[0,0],[.8125,0]],3:[[.8125,0],[.8125,.8125]]}[side]
    return {...cube(head?'bedhead':'bedfoot','bedside',c,0xf2efe6),spin:[2,3,0,1][d],shape:'boxes',solid:false,boxes:[[0,.19,0,1,.56,1],...legs.map(([x,z])=>[x,0,z,x+L,.19,z+L,,'oak_planks'])]}}],
  [/glass_pane$|iron_bars/,n=>{const c=dye(n);return {...same(/bars/.test(n)?'rail':c?'tint':'glass',/bars/.test(n)?0x8a8a8a:c||0xd8f0f4),solid:false,shape:'link',link:'pane'}}],
  [/glass$/,n=>{const c=dye(n);return {...same(c?'tint':'glass',c||0xd8f0f4),solid:false,shape:'cube',clear:true}}],
  [/fence_gate$/,(n,t)=>{if(n==='fence_gate')n='oak_planks';const a=/[ew]/.test(t||'')?0:1,r=(x0,y0,x1,y1)=>a?[x0,y0,.44,x1,y1,.56]:[.44,y0,x0,.56,y1,x1];return {...base(n),solid:false,shape:'boxes',boxes:[r(0,.31,.12,1),r(.88,.31,1,1),r(.12,.38,.88,.56),r(.12,.75,.88,.94),r(.44,.5,.56,.8)]}}],
  [/fence$/,n=>({...base(n),solid:false,shape:'link',link:'fence'})],[/_wall$/,n=>({...base(n),solid:false,shape:'link',link:'wall'})],
  [/chain|end_rod|lightning_rod|bell|grindstone|lectern|brewing_stand|flower_pot|skull|_head$|banner|_sign|pointed_dripstone/,n=>part(base(n),'post')],
  // 열린 다락문의 판은 바라보는 쪽(0 동, 1 서, 2 남, 3 북)의 반대편, 붙은 벽 쪽에 섭니다. 전에는 거꾸로 그렸습니다.
  [/trapdoor$/,(n,t)=>({...base(n==='trapdoor'?'oak_planks':n),solid:false,shape:'boxes',boxes:[t?.[0]==='o'?[[0,0,0,.19,1,1],[.81,0,0,1,1,1],[0,0,0,1,1,.19],[0,0,.81,1,1,1]][+t[1]||0]:t==='t'?[0,.81,0,1,1,1]:[0,0,0,1,.19,1]]})],
  [/carpet|pressure_plate|_button|lever|repeater|comparator|leaf_litter|lily_pad|waterlily|frame/,n=>part(/waterlily|lily_pad/.test(n)?same('leaf',0x3f8a35):base(n),'thin')],
  [/_door$|^wooden_door$/,(n,t='')=>{ // 문은 두께가 3/16인 판입니다.
    const ring=['w','n','e','s'],closed=(ring.indexOf(t[0]&&'nsew'.includes(t[0])?t[0]:'s')+1)%4,k=!t.includes('o')?closed:(closed+(t.includes('h')?3:1))%4
    return {...same('plank',n.startsWith('iron')?0xc9c9c9:wood(n)[0]),solid:false,shape:'boxes',boxes:[[[0,0,0,.19,1,1],[0,0,0,1,1,.19],[.81,0,0,1,1,1],[0,0,.81,1,1,1]][k]]}}],
  [/_slab$/,(n,t)=>/double/.test(n)?base(n):({...base(n),solid:false,shape:'boxes',boxes:[t==='t'?[0,.5,0,1,1,1]:[0,0,0,1,.5,1]]})],
  [/_stairs$/,(n,t='2')=>{const u=t.includes('u'),y=u?0:.5,hi=[[.5,y,0,1,y+.5,1],[0,y,0,.5,y+.5,1],[0,y,.5,1,y+.5,1],[0,y,0,1,y+.5,.5]][+t[0]||0];return {...base(n),solid:false,shape:'boxes',boxes:[u?[0,.5,0,1,1,1]:[0,0,0,1,.5,1],hi]}}],
  [/./,n=>base(n)]
]
// 계단, 반 블록, 울타리처럼 재료 이름을 물려받는 블록의 바탕
function base(n){
  if(/sulfur|cinnabar|soulshale/.test(n)){
    const c=n.includes('sulfur')?0xc5a94e:n.includes('cinnabar')?0xb64439:0x463739
    return n.endsWith('_spike')?plant('blade',c):same(n.startsWith('polished')?'tile':n.startsWith('chiseled')?'crystal':'rock',c,mix(c,0x231b32,.3))
  }
  if(/^(noteblock|jukebox)$/.test(n))return same('blocks',0x7b432d,0x422720)
  if(/tnt$/.test(n))return same('layers',n==='tnt'?0xe44532:0x4277aa,0xf4f0dd)
  if(/weighted_pressure_plate/.test(n))return same('tile',n.startsWith('heavy')?0xc1c7cc:0xf8cf52)
  if(/bee_nest|beehive/.test(n))return same('layers',0xe1b665,0x6b4722)
  if(n==='nether_wart_block')return same('gravel',0x8d1523)
  if(n==='golden_dandelion')return plant('bloom',0xdd8f13,0xffeb71)
  if(n==='dried_ghast')return same('layers',0xaaa29b)
  if(/allow|deny|border_block|reserved6|info_update|placeholder|netherreactor/.test(n))return same('crystal',/allow|netherreactor/.test(n)?0x419ba6:0xb13f47,0xd7cec1)
  if(/chemical_heat|chalkboard|compound_creator|camera|material_reducer|lab_table/.test(n))return same('tile',n==='chalkboard'?0x35514b:0x8497ab)
  if(n.includes('copper'))return same(/bars|chain|grate/.test(n)?'cage':'tile',copperColor(n),0x655949)
  if(/coral/.test(n)){
    const c=/dead_/.test(n)?0x85837c:/tube/.test(n)?0x385ec9:/bubble/.test(n)?0x9f40b7:/brain/.test(n)?0xe06394:/fire/.test(n)?0xc6362a:0xdbc341
    return /block$/.test(n)?same('gravel',c):plant('blade',c)
  }
  if(/sponge/.test(n))return same('gravel',n==='sponge'?0xdcd25c:0xaaa046)
  if(/slime|honey/.test(n))return same('tile',/slime/.test(n)?0x86cc62:0xe99a25)
  if(/skeleton|skull|_head$/.test(n))return same('tile',/wither|dragon/.test(n)?0x3d3348:/creeper|zombie/.test(n)?0x4e8c43:0xd4b898)
  if(/mushroom_block/.test(n))return same('ore',n.startsWith('red')?0xd3352e:0x93694e,0xffecde)
  if(/command_block|structure_block|jigsaw|target|crafter|lodestone/.test(n))return same('crystal',/chain/.test(n)?0x429e83:/repeating/.test(n)?0x8e58b2:/target/.test(n)?0xbf3333:/command/.test(n)?0xd78453:0x545063,0xd7c8ab)
  if(/bone_block|turtle_egg/.test(n))return same('layers',0xe4e0c9)
  if(/resin/.test(n))return same('gravel',0xe97825)
  if(/ice|icicle/.test(n))return same('tile',0x97bce0)
  if(/(?:sprouts|shrub|bush|dripleaf|frog_spawn|leaf_litter)/.test(n))return plant('blade',/red|nether/.test(n)?0xb95c32:0x799741)
  if(/chorus/.test(n))return same('rock',0x754c77)
  if(/(sign|banner|lectern|cocoa|dried_kelp|heart)/.test(n))return same('plank',n==='dried_kelp_block'?0x394432:0xa37642)
  if(/cobble/.test(n))return same('cobble',n.includes('mossy')?0x76876a:0x8b8b8b)
  if(/nether_brick/.test(n))return same('bricks',n.startsWith('red')?0x5a0b0d:0x34191e,0x1e0d10)
  if(/end_(stone_)?brick/.test(n))return same('blocks',0xdfe4a8)
  if(/deepslate_(brick|tile)|cobbled_deepslate/.test(n))return same(/cobbled/.test(n)?'cobble':'blocks',0x4c4c50)
  if(/(stone|tuff|blackstone|resin|mud|prismarine|quartz)_?brick/.test(n))return same('blocks',/tuff/.test(n)?0x6c6e66:/black/.test(n)?0x35303a:/resin/.test(n)?0xd2601a:/mud/.test(n)?0x8b6a50:/prism/.test(n)?0x63a99a:/quartz/.test(n)?0xebe6dd:n.includes('mossy')?0x74806a:0x8a8a8a)
  if(/^bricks?|_brick|brick_/.test(n))return same('bricks',0x9c5b4b,0xb0a49c)
  if(/red_sandstone/.test(n))return cube('soft','layers',0xb9632a)
  if(/sandstone/.test(n))return cube('soft','layers',0xdccf9f)
  if(/red_sand/.test(n))return same('soft',0xbf672a)
  if(/^sand$|suspicious_sand$/.test(n))return same('soft',0xdfd3a4)
  if(/gravel/.test(n))return same('gravel',0x8c8683)
  if(/concrete_powder/.test(n))return same('soil',dye(n)||0xcccccc)
  if(/concrete/.test(n))return same('soft',dye(n)||0xcccccc)
  if(/wool|carpet/.test(n))return same('wool',dye(n)||0xe8ebec)
  if(/terracotta|hardened_clay/.test(n)){const c=dye(n);return same('soft',c?mix(c,0x98604a,.45):0x985f45)}
  if(/deepslate/.test(n))return same('slate',SLATE)
  if(/granite/.test(n))return same('rock',0x9a6b58)
  if(/diorite/.test(n))return same('rock',0xc4c4c6)
  if(/andesite/.test(n))return same('rock',0x888989)
  if(/tuff/.test(n))return same('rock',0x6c6e66)
  if(/calcite|dripstone/.test(n))return same('rock',n.includes('calcite')?0xdfe0dc:0x866b5c)
  if(/moss/.test(n))return same('turf',0x5a7a2e)
  if(/sculk/.test(n))return same('slate',0x0d2a33)
  if(/amethyst/.test(n))return same('tile',0x8a63c4)
  if(/netherrack|nylium/.test(n))return same('soil',n.includes('crimson')?0x86201f:n.includes('warped')?0x2b7a70:0x6f3030)
  if(/soul_(sand|soil)/.test(n))return same('soil',0x503d32)
  if(/basalt|blackstone/.test(n))return same('slate',n.includes('basalt')?0x505156:0x2c2630)
  if(/glowstone|shroomlight|sea_lantern|froglight|redstone_lamp|beacon/.test(n))return same('gravel',/sea/.test(n)?0xc8dcd4:0xe8b660,0,{light:13,glow:.9})
  if(/magma/.test(n))return same('lava',0x5a1d0c,0xe8701c,{light:5})
  if(/end_stone/.test(n))return same('cobble',0xdfe2a6)
  if(/purpur/.test(n))return same('blocks',0xa97ca9)
  if(/prismarine/.test(n))return same('cobble',0x63a094)
  if(/quartz/.test(n))return same('tile',0xebe6dd)
  if(/smooth_stone/.test(n))return same('tile',0xa2a2a2)
  if(/iron/.test(n))return same('tile',0xd0d0d0)
  if(/^(stone|infested|normal_stone|stone_)/.test(n))return same('rock',STONE)
  const w=Object.keys(WOOD).find(k=>n.includes(k))
  if(w||/planks|wooden|wood/.test(n))return same('plank',wood(n)[0])
  if(/^element_/.test(n))return same('crystal',[0x488481,0xbb8054,0x657190,0x9886b8,0xc3b77c,0x72a96b][Number(n.slice(8))%6],0xe5eef7)
  let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))>>>0
  return same('soft',mix(0x8d8d8f,[0x9a8a78,0x7a8a94,0x8a7a90,0x86907a][h%4],.6))
}
function mix(a,b,t){const x=rgb(a),y=rgb(b),c=x.map((v,i)=>Math.round(v+(y[i]-v)*t));return c[0]<<16|c[1]<<8|c[2]}
const known=new Map()
export function look(name){
  if(!known.has(name)){const [n,tag]=name.split('#');known.set(name,specialBlock(n,tag)??RULES.find(([r])=>r.test(n))[1](n,tag))}
  return known.get(name)
}
// 그림 꾸러미 ------------------------------------------------------------------
// 지피티가 새로 그린 16×16 무늬입니다. 게임의 원본 그림이 아닙니다. 한 줄에 한 장씩 이름, 색들, 점들을 적습니다. 점의 글자는 색 번호이고 마침표는 투명입니다.
const PIX=`grass_top 797979878787969696a6a6a6b3b3b3 2413311102111142122230110122323111012340434122312122231313211022203214332111212431134312124122421210324102342021022322212310001022321330003120202133411221003001002214133003003123202112442242313211401043001312321413013322332301333232142011042223211134104341
grass_side_overlay 909090a4a4a4bababacececee3e3e3f4f4f4 44353434544353443424234543324235231332343213342312.21.2321.23112.1....12...1..0........0........................................................................................................................................................................
short_grass 4e4e4e606060737373868686979797a8a8a8 .........................4.........5.....3...5.....44...43..4.......3..532.43....5..32.43..32..4..43.2.42.42..43..32.3242.32.43.5..32133142.32...43.314213242..5..32212213132.43...321212212132..43.1211210212.....2112110112.......110101101........0100100....
tall_grass_bottom 5252526767677d7d7d939393aaaaaabfbfbf ..32.32.43.23.3...32.32.43.23.3....3.32.43.32.3....3232.32.32.2..5.3232.32.32.2..43.232.32.32.2...4232323223.32...32.2323223.2.....32232312232.44..3213231222.43.42.21223121232...322122212122.....21121212121......211211121.......110110210........0100100....
tall_grass_top 7775778d8b8da5a3a5bab8ba ........................3...............2............3..2............2..21...3....3..2..21...2....2..21.21..2.....2..21.21..2..3..21.21.21.21..2..21.21.21.21..2..21.21.21.21.2...21.21.21.11.2...21.11.21.11.2...11.10.21.01.1...10.10.21.01.1...10.10.21.01.1.
fern 4243425657566a6b6a7e7f7e929392a3a4a3 ........5..............54.............4.3.5...........5434........5..4.43.45......43.543344...5....43.333.5..43.54..324324.443...43.43232432..54..432.32323..43.54.32322232432...432.3221232..43...32212122332...432.211112.23......32101123..........1001......
leaves 6766677e7e7e959495abababc0bfc0d2d1d2 .333.5.5133212.213114..3.422.0.411.321..2.1233.333...32.41.42234.5...21.13..13...4...2.2.12331...313.21343.13.1.33411.111123002..1212033212000.443101202.131013..3.231000000100..3.010..13..3..1..0....022.......1201.2.221..023.30.01.022.0013.12.2.13124302122
spruce_leaves 5b5b5b7171718787879e9e9eb4b4b4 0111002...3.0..02.111121422..22..32...4...23.212.433.2....1..13010.03....010...21...01.3.1.13.0.2.31221220..132.4334112.3.1.222..23122231343..2.0..33.331..2..3200021.310.0...2.12101..2...3..113132112..1..1100211220..020...12321021..2..3.1221120120...01003.
dirt 5a3d2b7451388e6546a67a56c1966f 1120141121023113314341210212212112113131022121211322003221110310200230321122121124421230021211223313122221213001243231200023122222422343203212143332311110232323132233130130033222121210322222202212131410222312222013110241420102211332223001100123321233023121
coarse_dirt 4b2e2269432d865b3a666659a47549928f7fbb8e60 4420101014353406102622142233242101101101332142040246212533121221110202633110122122331121466421221533440020241332433012421114653261412021444203316120233402122022202115314122240112214331402211222412201025332201424122103332022600021101101440001104412110200204
stone 6b6b6c77777884848391908f 2222232212212222111233333232333301122220001111112222200000002222000111112222300012222222110101103111011111211023132333232121111121111111323232321211111111211111323322222211111311111111222222220111221222211100332223222122232301022312101110011111222222210001
cobblestone 58595a6b6b6c7d7d7e8f8e8ea2a0a0b6b2af 0045540044310045045443404332054404433330322104331333221011100332002211044000022240104554320450103405443331054310320433332104331431033322100322042100211104501103214400005444430310455440433332120044333033233210403333210222210530222210401110442101110554400043
mossy_cobblestone 5055485767476167587177656e7f4d8288748a9a58969b83 0077770077520146071775707553146407755550533146452555332022114153003322077001133370207117530710205701775552017520530755553207552752055533200533143200322207102146327711101777714420146440755553130146641055355320714441320333320150111320702220773202220717700014
deepslate 27282b37373b47484b58585a6a696a837f7e 2233332211233322344554432234444322233321122233221100111233211111334443345544332244332223333344542211111222223332112334321100011134555443323344333333222223455543211110011223332212333222211100114455443344433223333332222334554421112211022233321122333211111221
gravel 6c69697b6f687b777888848496928fa39e9a 5144342433355254204441334320022314444204132132102443244422002222222044444000022231200022020211031004433422100310440333322501021044433124552333424413302555443442040021355552030043325551251033340333230333400304033303330054022503332333343524403232232133455002
sand ccbc8cdbcea1e6deb8 1011100121121110110221111210111110111111111020211111012111121221111111211211111111211121221111110202100102110111110122011001111112212111111022112010211111211111111122011102220111212010221111111222011111212102111112211011121111111100121111221111221101110111
oak_log_side 3f311f513d26654e2f7c6139937645 2310344321234032341034321234403234213321023431323321432102342132232143211343213223114332134210322410343213421042341034211332104334203421043211333321343104321232232143310343123223114321034321322310432112342132341043321234313234103443212340322310344321234032
oak_log_top 513f27674e2f806138967342a9874fb6995fc3af74 1101110110110111106665555555541006544333334445411543455555433441153465444455434005355433344553411545435553445341164534544534434005353432343553411535433443554341154454333445344105434555554335401554334443344541145554334455544101444555555444101011011011101101
oak_planks 6a4f3083633a987745aa894fb99a5fc5ab71 4555544444555444333444333344433333223333443332234433333222333344222211222222221200000000000000005554444555544455443333344321233433322333321212333333344433212333222223333333222210000000000000014455554444445554334443333223334333332223333334432112222221122222
spruce_log_side 24180c301f0e3b2511482e14563718 2103421231033212210342123104321221134212310432123213320231042112321432023114210232143212321431022214311232133103210331023203210321034201320321133103420132033213311342023103321232133212310432123214321231042112221432123104210221043212310321022103421231033212
spruce_log_top 473520513b235e44276b4d2c79593381633a 0101101110111010104554444455541104543333333445401543455555433441153454333455434104354344434543401435345544345341153534323435534115354323343543400435443334544341143455444554344115434455544345401544333333345541045544444455544110444455554443101101011101101101
spruce_planks 513a235d43276b4d2c7757328362388f7141 4445554444455444333344432333443332233332123333324333322121233443333333321233332222221122222332220000000000000000554444555444455543333344433333443322233333443333233333322233333233222233333222231000000000000001445554444455544433344333233344332222222112222222
birch_log_side 06040b2f2c346a6567a29c97ccc8beebe9e3ffffff 5566554555665555665555566655556654321555655544553211056556543333544455665555555555666555555666556655555443211556555455432100455545565555544555545566556665555665655554455556555655432135566555555432104555554434554445565543211366555666555444555556554555665555
birch_log_top 9b8b62b2a174c2b487d0c59a 1221222122122212203333333333330213221111112223311321233333211232231232222233213213132111112321311323123322123132232321121212313213232100121231311323121112322132231332222332123223112333332112311322112222112232132332111123332120333333333333022122122212212212
birch_planks 9a8759b09d69c2b078d1c189dbcf9a 3444443333444433233332222233332222222333322222223222222112222333222111222222222200000000000000004444333344443344332222233332223322221122212222222233222210122332222222222122222211111111111111110000000000000000444333344443333433222223332222232221112222221122
coal_ore 171a1d292e323d4449555d61818488 ..................................3324............2110.....32.....1100....2110.....00.....100...........................................32.............211.............110.........32..00...32....211......211....110......110.....0........00..................
iron_ore 775044a16e58ce9573efbd98 .....................................33.............322.............211.....32......01.....321.............210.............00......................32.............3221.....33.....2110....322.....100.....211.............100...................................
gold_ore 98601e818488909397cf8d23efbd3cffe88a ..........................................554............5433............4300.....554.....02......4433............3330.............00...................54.............544.2...........433154..........300543.............430..............00...................
copper_ore a45537497d72d37c4cf2ac72 ....................................32.............3200......3.....2011.....22.....11......001.............11..........33.............3200............2011.............1..........32........33...3200......322....201......001.....11......11...................
redstone_ore 651c28a82532df3742818488ff7970 .........................................42.............4213............2103.......44...10........4221............2110............100......42.............4211............2110............100........42.............421.............210.........................
lapis_ore 192d6228468c376bc472a5eb ...................................332............32211...........22110.....33....1100.....322.....0.......211............110.............00...........322............3221............2110........32..100........321..............10............................
emerald_ore 12543f17865e32be8494f0bc ..........................................3..............322.............321.............210........3....01........322....0........321.............210.............01.......3.......0......322.............321.............210.............01...............0...
diamond_ore 2163733196a881848865d5dec5fbf5 ....................................44.............4333............3411.....43.....3110....431......00.....310.............00...........................44.............4343............33112......43...110.......431....00........10............................
dandelion 36552b527a35c37b1976a246efa91ea4c858ffcf35fff18b .....................................................................................................6.7.6...........76767...........64442............525..............3...............3..5.........5..3.53..........53131............111..............0........
poppy 781d2929492ab62a32437039e5423d619445ff746191b958 .....................................................................................................66.64...........64442...........42102............202..............5...............5............7..5..7..........753.75...........3533.............1........
torch 50301d83502cc94a17b47a40ef781bda9e56ffbe32fff3a0 ........6..............66..............674............4676...........467776..........467764...........46642............22..............53..............51..............31..............31..............51..............30..............31..............10.......
snow ebf4f8f3fafbf9ffffffffff 3331232123322232223123222232323223233211122232333333222112232333233211132333112232311211212112322111111221133322321111213232121312221102121122112312122312221313213211011111121232212221112321232231223222213122222112121113312333231233112332232133221122333323
bricks 743b3188443797503fa45d49b06e57947b71ab9287 6334433363343334622232216221232251011110511100115555655555556555343363344333633422216122223262221010511100115101556555555655555563433343633443336221222262322212511011105111101055555565555555654333633344336433221262223221622311005110111151115556555555556555
stone_bricks 58595a6565667272737e7d7e898888959393a19e9c 0655555406555554054444430544444305444333054434430443334305433333043333330443334304333223043333320322222103222221011111110111111155540655555406554443054444430544334305444333054433330543334304433433043333330433332204333223043322210322222103221111011111110111
crafting_table_top 1509073a1d125c331b804a279a6137b57849cc9162 1222222222222221265555555555554125555155551555412544414544144441254341444413434125111111111111412555515555155541254441444414444125434144341434412534414344144341251111111111114125555155551555412544414444144441243341343413334123333333333333311000000000000001
crafting_table_side 35271e5a3b2582562f666c70aa77429ba3a6d2a160d6dcda 1666666666666661144444424444444110000000000000011611114646666641141661444111111114122146277555311410014445533331147754444412144114753442441614411055300000161001147534664416144114553444441414411433044444121441140044244411144112222222222222211000000000000001
furnace_front 1012142a2c2e4c4d4f6f6f70928f8db4ada8d1c7be 4555555555555553564444444444443254111111111111425400000000000042543333333333334254444444344444425433333333333342543211111111234254210000000012425410000000000142541000000000014254100000000001425421111111111242544333333333334243333333333333323222222222222221
furnace_front_lit 121518292e32474e53bc4220666e74929a9def8524ffe078 5555555555555554555555555555554255111111111111525500000000000052554444444444445255555555455555525544444444444452554211111111245255210000300012525510030060030152551036036306315255136766766731525523363636333252555444444444445254444444444444424222222222222221
furnace_side 13161a36393c56585a747474949290b4aea9d6cbc2 4555555555555553564444444444443254333333343333325433444333333432543344333223333254333333333333325432333344433332543333334433233254334333333333325433333223333432543233333344443254333443333333325433333333233332543333333333332243222222222222213211111111111110
furnace_top 2d3135484a4d6364657a7978928e8aaaa19c 3444444444444442452222222222223142444444444441214243333333333121424332233333312142433222332231214243333333223121424333233333312142432333323331214243233333333121424333322233312142433333333331214243333333333121421111111111112133222222222222212111111111111110
chest_front 2015093b240f774116a25f1b757b81c98529edaa47dadfe4 0111111111111110166666666666665115355555555553511533334774333351000000477400000016555547745555511533334774333351153333044033235115333333333333511523335533332351153333333233335115323333333333511533333335533351152222222222225112222222222222210111111111111110
chest_side 2015093b240f774116a25f1bc98529edaa47 0111111111111110155555555555554114344444444443411433333333333341000000000000000015444444444444411433333233333341143233333333234114333333344333411433344333333341142333333332334114333332333333411434433333334341142222222222224112222222222222210111111111111110
chest_top 2015093b240f774116a25f1bc98529edaa47 0111111111111110155555555555554115444444444444311543333333333431154333443333343115433333323334311543323333333431154333333443343115433333333334311543443333333431154333332333343115433333333334311543333333443431154444444444443113333333333333310111111111111110
oak_door_top 5b462c71553386673d9b7b47ad8e54bfa66c 0111111111111110155555555555554114322222222223411431...41...12311431...41...12311431...41...12311431...41...1231143144444444123114311111111112311431...41...12311431...41...12311431...41...12311431...41...1231143144444444123114322222222223411433333333333341
oak_door_bottom 5440276b4e2e826237787968987642ab8a4fbda367acb199 1544444444444451154555555555545115422222222224511541666116661451154154411544173115415441154413311541544115441051154154211544145115415441154214511541524115441451154154411544145115415441154414511541222112221451154555555555545114222222222222410111111111111110
oak_trapdoor 4737225e4628765a328c703da0844ab29e64 011111111111111015555555555555411432222222222341142....41....231142....41....231142....41....231142....41....23114444444444444411422222222222241142....41....231142....41....231142....41....231142....41....231143444444444434113222222222222310111111111111110
ladder 422c165e42217d5f319b7e4ab0a06a ..31........31....443333333332....211111111110....31........31....31........31....443333333332....211111111110....31........31....21........31....443333333332....211111111110....31........21....31........31....443333333332....211111111110....31........31..
bookshelf 291f16613f208d3727375b733768489e7036c09851b7a768 6666666666666666555555555555555510022003304400011722270330447221172227733744722117222703304472211777270330747721111111111111111166666666666666661000330444002201144033044402227114473374447222711440330444022271174077044407277155555555555555551111111111111111
glass 829fa9aacbd5d7eff3f1fcff 22222222222222212..............02...3..........02..3...........02.3....2.......02.....2........02..............02..............02..............02..............02............2.02...........3..02..........3...02..............02..............01000000000000000
lava 8e3c15a84316c14c16da5b16e96f18f0861df0a22df0b648 2345543211234432345665432234554345677654234566543566654323456543234443221234432212222101222321012343321234543222345554234566543345665534567765444566543456665544345543234455433323332112233322121122123321011221233345543212343234445665432345432333455432123432
farmland_dry 563a2a6f4b34855c3f9c704bb0845cc49b73 1342134213421342144203421352134213521331044203421341134213421352034213521342134114421342134113421342034214421342133113421342034213421442135213421352134103421442134213421342134103421352134213421341134214410342144213421342135213420332134213421342134213421342
farmland_wet 27190a3f240d562e10703b138d4b17 1231123212311231133102321241123112411221033102321230123112311241023112421231123013321231123012311231023113311232122012311231023112311332124112311241123002311331123112311232123002321241123112311230123213300231133112311231124212310221123112311231123112311231
wheat_young 2b6e1e317d21388c24419b294aa83053af3a .......................................................................................................................................5..........4....4.....5....3..4.3.....4..4.3..3.3.4.4.3...32...32.3.3.2.4..21..22.2..21.3..11...11...112....0...00....0..
wheat_mid 396c20447e235090265e9f2b6caf3579ba45 ........................................................................5..........5....4....5.....4...54....4....54...43...54....43....3...43..5..3..5.3....3.5.4.3..4.3.5..34..323..323.4..23...22...22.3.22...421..4212.321....11...11...11.....0...00....0..
wheat_ripe 5f41127e621b937825a38e34afa14cbab46cc0c58c ........................................5.........5....65....5...65....45...65...456...654..456..654...543..654..543....4...543...4..5..3....4..5.3..45.3..5.3...43...4.3.54.3.5.23.5.323.4..34...234..2322.43...4.22..22..32.4...3214.21.4213.....10..10..10...
hay_side 8e4329b76137be9133d4a83fe6c158f5d978 3424532434352434342453243435243434244324343524341111111111111111000000000000000025343452342453422534345234245342243435423424534334343542352443433434254235244343343425423534424311111111111111110000000000000000435243435342453243524343534245324352434353424532
hay_top c29431d9ac42e9c35bf7dd7f 1022130121201321231021221031210021013010021220320122003121200311123132120031201220122001132213200321012321012211211032201122013212021311032012103011202321123021012312100321120222300121102103111102320122302120201121320110223103221011230210121210312201212301
pumpkin_side 662b0d8a3c0da84f0dc26510d27f17dd9727e7b640 1233212343212331234432345432344224553245554345522455424565434552145542456543455214554245554345522455424555434552245532455543455224553245554345521455324554334552145542455443455224554245654345522455324555434552234432345432344212332123432123310122101232101220
pumpkin_top 493c1a933f0c665d24b4570e918434cf7614de9825 1355313555313551356653566653566356666556665566655566655665566655335566555566553355335555555533556655530440355566666553422035566655555342203555556655532000355566553355555555335533556655556655335566655665566655566665566655666535665356665356631355313555313551
melon_side 3655124366145579186b8d1b82a12097b227abbf31 1234321234421231134543134553234114554324555324521455432456532452145532245653245224553214565324522455421455532452245543145553245214554324555324521455432456532452145533245653245224553214555324522455421455532452134543134543234112343212344212310123210123310120
cactus_side 345f2144742956872e709935c2b554e3c464 0123210123210121023321023321023102532102332102310243210235210231023321023421023102332102332105310235210233210431023421023321023102332105332102310233210433210231053321023321023104332102332102510233210233210241023321023521023102332102342102310123210123210121
sugar_cane 608c4673a14d89b7599fcd66b2dd7bc5e99b .431...42...431..431...42...431..431...42...431..431...53...541..541...10...110..110...42...431..431...42...431..431...42...431..431...42...431..431...53...431..431...10...541..541...42...110..110...42...431..431...42...431..431...42...431..431...42...431.
obsidian 020205090610110c1c1b1229271a3b35234e4c3465 1122211001223211123432100234432112453210122333211233210011222211011100123210001011001234532101212211234632211232321123332111234321001222100123321001000110011221123211123321000123432113453210122453211234321123233210012221123312210010001112211111122100122111
netherrack 361519481c1e5a22236f2b2a82353195443f 2321102333211232344321345432234335442134432234432332101222112332112123321001121122334443212343223343544321345433342233321134433422111221012332221023321012110011223454323432112333454322354323443433321134322343221122101221123211223321001232112233222332112322
sandstone_side b09a66c3b17cd4c592e2d7aaece6c0 2333332222333332334444333334443333333222233333332222111222222222111100011111111123322222233332223444433334444333333333333333222322223333222222221111222211111111222222222222233233334444433334434444433333444444333333222233333322222221112222221111111111111111
wool d2d5d5e3e6e7f4f7f7ffffff 1122111221112211122321223212332112112122111211210110110112011010122112221112211223212332112332121211211211211211101011010110110121122111221122112123321233212332112112121121211201011011010110101221112211122211233212332123321212111211212112121011011011101101
metal_block a0a0a0b3b3b3c4c3c3d2d2d2dfdfdfebebebf6f6f6ffffff 5666666666666652675555555555554165444444444444316545555544444431654555544444443165445444444444316544444444444431654444444444443165444444444444316544444444444431654444444443443165444444443334316544444444433431654444444444443154333333333333212111111111111110
path_top 876a36827e55957a41a2894d 0222200223322200223322222332022223332002222002322222001122233322002220022233220002233322222000222233320220222233220220022223322202002223333221002222333322200122233222220222223223220002223333222222200223322200002112222220022222200223322222330222222322200222
rail 69462d78858bac8051e1e7e7 ...31......31......31......31....22312222223122..00310000003100....31......31......31......31....22312222223122..00310000003100....31......31......31......31....22312222223122..00310000003100....31......31......31......31....22312222223122..00310000003100.
cornflower 283b82304e2c3b5cb94970396c984b638bea96c261a6c7ff .....................................................................................................7.7.7...........57575...........52025............202..............4.............6.4..............64..6............4364............33..............1........
daisy 34552c507a39719b46cf8d209bc264f5c33dd7e3e7fffefa ......................................................................................................777............77577...........75356............676..............2...............2..4.........4..2.42..........42121.............1...............0........
red_mushroom 79212aa52e32ce433ce95a49bd9c7bff8167e2c8a9fff0d5 ......................................................................................................................................................................553............53732...........37271...........11000.............76..............64.......
brown_mushroom 4e34266e49328d6040ab7950c6996cd6b48ee7cfaffbe9d0 .......................................................................................................................................................................44.............4332...........432221..........110000............76..............65.......
sapling 49331f304e2a70502c466e3598703f64904487b755b1d875 .......76.............7665..........7656656........7665533567......6555335566.....76533555333....7665531335665...6555312133553....33134241331......114424411.........14221............442..............42..............42.............4202...........200002.....
allium 33542d65448d53783d8957b8789c4cad78dc9cc465d2a6f4ebd2ff ......................................................................................................787............78575...........57353............313..............4...............4...............4.............6.4.6............242..............0........
red_tulip 87243436542eb9303d507939e84a4c6d9b47ff7f7091bc57 .....................................................................................................6.6.4...........64442...........64222............420..............5............7..5..7.........75.5.75..........75353............333..............1........
orange_tulip 36542e9b4318507939c65c186d9b47ed812191bc57ffb854 .....................................................................................................7.7.5...........75553...........75333............531..............4............6..4..6.........64.4.64..........64242............222..............0........
pink_tulip 36542e507939a54c756d9b47d16c9491bc57f398b5ffd0db .....................................................................................................7.7.6...........76664...........76444............642..............3............5..3..5.........53.3.53..........53131............111..............0........
azure_bluet 34562d517a3c78a14da2c5669cb5daf5ce54c2d7f4e2eefffffefc .....................................................................................................................87.87...........78576...........67.64.............2...............2.3...........3.232............121..............1...............0........
lily_of_the_valley 274b2b436e376395448bb854acbdbeaccd73d4e0daedf5edffffff ......................................................................................................332............32.2............87.2............64.23..............287.........5...264.........32..2..5.........32.2.32..........21121.............0.......
lily_pad 9c9c9cb2b2b2c7c7c7dcdcdceeeeee ......2222..........34434321.......4433233321.....443322232221...34323223222111..43223223221110.34332223222111103322222332111100232222231111110022222112.1111000.2211121..11000..1211111...0000...111101....00.....11000............0000..............00........
vine abababc1c1c1d6d6d6eaeaea 10.3210..12.210.210.210.321.10.2121..10.210..021.10.321..10.321030.3210.210.210.21..210.32...10.10...10.21..321..0..321..0.3210.321.210.120.210.210..10.210..10..10..0...10.32...0..321..0..21..21..210.321..0..10...10.210.321..0...0...10.210.10.3210..12.210.
web cbd6dde4ebeef9fcff 1......0.......1.1.....0......1...0...010...01.....1.0.0.0.1.......010.0.010......0..10101..0....0...01210...0..0111112221111110.0...01210...0....0..10101..0......010.0.010.......1.0.0.0.1......1...010...1....1.....0.....1..1......0......1........0.......1
iron_bars 606d7681909aa4b1b9c9d2d6e9eff1 .30....30....30..30....30....30..30....30....30.24422224422224420110000110000110.30....30....30..30....30....30..30....30....30..30....30....30..30....30....30..30....30....30.24422224422224420110000110000110.30....30....30..30....30....30..30....30....30.
glowstone 70412192582bb77a39d7a04eedc467f9df8cfff0b1fff9db 2332102344321233455431456654234556654256776534564554314566542345233211234432123311102332110121113323455432344322554567654456654466567776556776555545666544566544332344432234432211012221001121112332112344321233455433456654234556654356776534564554324566542345
sea_lantern 518e8872aaa195c6bab5dfd0d5eee0ebf8ebfffef1 0111111111111110123333333333332113444444444444311345555555555431134566655666543113456666666654311345666666665431134556666665543113455666666554311345666666665431134566666666543113456665566654311345555555555431134444444444443112333333333333210111111111111110
redstone_lamp 34241f51332874413a7046318c5937a66e3dc28b4bddad61 0111111111111110175555555555554115333334433333511536663443666351153676344367635115366634436663511533333443333351154444422444445115444442244444511533333443333351153666344366635115367634436763511536663443666351153333344333335114444444444444410111111111111110
note_block 38221956302175432c965937b47446d69a61e8bf84 0111111111111110165555555555554115433333333333411532111111112341153145555554134115315444444313411531541221431341153154100143134115315410014313411531541221431341153154333333134115314333333213411532111111112341154333333333334114333333333333310111111111111110
jukebox_top 281c1b452820673b2b55515a884f34aa6a4289818ac98b59e2b576 0111111111111110187777777777775117544444444444511745777777775451174754444445745117454444444454511742666666662451174300000000345117430000000034511742111111112451174544444444545117475444444574511745555555555451175444444444445115444444444444410111111111111110
barrel_side 5d3e2541494d7b512d98683b707b80b4814da0a9aad1a16a 0532053205320532073205320732053266666666666666664441444444414444111111111111111105320532053207320532053205320732053207320532053207320732053205320732053205320532053205320732053266666666666666664444414444444144111111111111111105320532053205320320032003200320
barrel_top 573b27424b50996e43737e83bb8d57a4adb0d6ac73 1133333333333311155555555555553113666666666664311364440444044431136242042404243113642204220424311364220422044431136422042104443113644204210424311362420422042431136242044204243113644204420444311362220222022231134444444444423113333333333333311111111111111111
smoker_front 191c1d33383a58392150575a80532e737b7ca97944939b9bb1b6b3 3555555555555551586666666666647157422222222224715741000000001471574111111111147157444444444444715777777777777751573111111111135157100000000001515710505050500151571050505050015157100000000001515731111111111351574444444444447155222222222222513111111111111110
blast_furnace_front 151b202c353c46515b626f7982909aa2aeb5c3cbd0dce2e5 3455555555555542467444444444476245322222222223524520010010010252452001001001025245333333333333524544444444444452453111111111135245200000000002524520303030300252452030303030025245200000000002524531111111111352454444444444445246733333333337623222222222222221
piston_face 69482c586169aa7d4b89949bc99c63e5bd83c2cbd0 6633333333333366635555555555553135444444444444213542222442222421354224422222242135000000000000213555555555555421354222222242242135424422222224213542222222442421350000000000002135555555555554213542222442222421344444444444442163222222222222316111111111111116
piston_side 3b30273c444a626d758b633bb1814985929bd8aa6eb6c1c8 7777777777777777564444444444446256444344434444625333333333333332211111111111111121111066660111112111106443011111211110644301111121111064430111115777706443077772752221333312225275222222222222527522555222552252752222222222225252222222222222212111111111111111
observer_front 242a30394149535e666e798188949ba5b0b5c6ced0 3444444444444442466555555555554245444444444444324543333333333432453111133111133245310013310013324531001331001332453222233222233245433333333334324544433333344432453331111113333245331000000133324533222222223332454333333333343244333333333333323222222222222221
composter_side 35271b4c351f68462a865e35a47744c3965b 1555555555555551154444344444344114333333333333311200000000000021154555555555554114334443333443311322222222222231120000000000002115455555555555411433333444333431132222222222223112000000000000211545555555555541143443333334433113222222222222311111111111111111
beehive_front 49301b6d4625946532b87316b98642d4a456f2ae28e7bf75 5777777777777775775555555555555455444444444444442222222222222222777777777777777575555554444555545444444444444442222222222222222277777777777777757555111111115554544100000000144254411111111144422222333322332222777766637763777555553635555555544444434444444442
tnt_side 93292cb93636da4943f16a5da8a39af99a80d7d3c8f7f4e9 0321032103210321053103310531033103310331033103310321032103210321032103210321032144444444444444447777777777777777767776777677767776777677767776776666666666666666444444444444444403210321032103210321032103210321033103310331033102210221022102210100010001000100
tnt_top 5e202447433f8b292bac3835cd4c428b806ce96959f89379c3b398 0440044004400440476347634763476336323632363236320220022002200220044004400440044047634763476347633632361111323632022002185120022004400415514004404763471111634763363236323632363202200220022002200440044004400440476347634763476336323632363236320220022002200220
enchanting_table_side 19172d2924426f243b40365e59487aa1384b45a9b6d7a95096e4dd 7555555555555557752222222222225777777777777777778433333333333348664111111111146636410000000014633641034444301463364103866830146336410368863014633641034444301463364100000000146366411111111114668433333333333348777777777777777743333333333333343111111111111113
enchanting_table_top a6364ec84f6151b5bfe0b65dabeee2 4433333333333344423111111111132433100000000001333103330000333013310302000020301331032300003230133100003333000013310000344300001331000034430000133100003333000013310323000032301331030200002030133103330000333013331000000000013342311111111113244433333333333344`
// 손에 들거나 가방에 넣는 물건의 그림. 도구와 갑옷의 회색 부분에는 재질 색을 곱합니다.
const ITEMS=`pickaxe 49301d39393980522c656565ae7841999999d9a462c9c9c9f4f4f4 ............00......111111.0640...118888771040...1877775557101...1111333557781......11111357781........06013571.......0640.13571.....0640...1351....0640....1351...0640......131..0640.......131.0640.........110640............0420.............00.............
axe 49301d39393980522c656565ae7841999999d9a462c9c9c9f4f4f4 ............00...........110640........11871401......1188755171....118877753351...1887775531131..18777553140.1...1877553100......187753140........1753100..........11140..........0640...........0640...........0640............0420.............00.............
shovel 49301d39393980522c656565ae7841999999d9a462c9c9c9f4f4f4 ..........11111.........1188881........18777751.......187775551.......187755531.......17555331.........153331.........061111.........0640...........0640...........0640...........0640...........0640...........0640............0420.............00.............
hoe 49301d39393980522c656565ae7841999999d9a462c9c9c9f4f4f4 ............00............10640.....1111118140.....1888877751.....1877555531......1753311640......15311.640.......131..640.........1..640...........0640...........0640...........0640...........0640...........0640............0420.............00.............
sword 49301d39393980522c656565ae7841999999d9a462c9c9c9f4f4f4 .............111............1871...........18751..........187531.........187531.........187531.....11..187531......181187531........1887531..........175311.........06111781.......0640..131......0420....1......1100...........1871.............11.............
helmet 393939575757777777999999b8b8b8d8d8d8f4f4f4 .....................000000........0066555500.....065554444430...06554444443330..05444444443320..05444333333320..05433333332220..04322222222210..04300000000210..0430......0210..0430......0210..0320......0110..0210......0000..0000...........................
chestplate 393939575757777777999999b8b8b8d8d8d8f4f4f4 ..0000....0000...06550....05430.065550....0443300544430000344320054444555544332004344544444333200323444444333220.00344333333200....04433333320.....04333332220.....04333333220.....04332222210.....03222222110.....03211111110.....01111111110......000000000...
leggings 393939575757777777999999b8b8b8d8d8d8f4f4f4 ..000000000000...06555555555430..05444444443320..04333333333220..05444444443320..05443333333320..05443200243320..054430..043320..044330..043320..043320..043220..043320..043220..054430..044320..043320..033220..032210..022110..021110..021110...0000....0000..
boots 393939575757777777999999b8b8b8d8d8d8f4f4f4 ...................................00000.00000.....06550.06550.....05430.05430.....04330.04330.....04320.04320.....04320.04320....054320.043320..0654320.054432006554320.054443005443320.043332004332210.032221002111110.0111110.000000...00000.................
stick 422a196640238b5b30b37d43d7a465edc389 .............00.............0540...........04320..........04320..........04320..........04320..........04220..........04310..........04320..........04320..........04320..........04220..........04310..........04320...........0320.............00.............
coal 151820232832343b4748515e626e7b82909b ......................00000.........00455430.......0454433210.....054432223210....043321123320...04332211233210..03211234322110..03212344321110..02112332111210...021222111210....012111222110.....0111221100.......0011100...........000.......................
charcoal 201d1c332d2949403960544a786b5e968779 .........................0000..........0045540.......004342310......0434211320.....04332112220....043312212210...043321221210....032113212210....04321212210.....0531121210......044321210........0322110..........01100............00..........................
raw_iron 49372f694b3f8b604c77716eaa7659c69372a6a19adfb397f2d3ba .......................0000..........0078870.......0066755540.....063375544400....037754422660...08775543336630..07554233633420..05442235775420..04223367885410...013367755420....063342244210.....0332112210.......00111100..........0000......................
iron_ingot 424951626d7785919ba6b2bbc4cdd3e3e9ebf9fcfc .....................................000000000......06555555540....0654444444320..06544444443210.06555555553221004666666664221100544444444322110043333333322110.03222222222110...021111111110.....0000000000....................................................
raw_gold 60421b805722a574278b7959c9912db5a580e4b43df6cf5cffeb9a ......................0000...........08777000......00786645530....087766443330...0876642277640...07664537886420..06443337764210..04236766442330...0137887423530...073776623330....066442277640.....0421124420.......00111100..........0000......................
gold_ingot 79501ca36b1ec48a23dfa92ef0c648ffe078fff2b5 .....................................000000000......06555555540....0654444444320..06544444443210.06555555553221004666666664221100544444444322110043333333322110.03222222222110...021111111110.....0000000000....................................................
raw_copper 51372c75432e39766c9d5739bd704969a99ada8a60efad7effd7ae ........................0000.........00078760.......0552766430.....05222644310....076642233550...08776432555220..07664332227640..06443522776430..04325527864310...025227764330....022643312220.....0433112200.......0011110...........0000......................
copper_ingot 65362688452eaa5c3bc6774edf9269f5b78affddba .....................................000000000......06555555540....0654444444320..06544444443210.06555555553221004666666664221100544444444322110043333333322110.03222222222110...021111111110.....0000000000....................................................
diamond 18556b237c9332a2ba50c3d578dce6a6eef1d8fcfaf6ffff .....................000000.........06766540.......0654554340.....065344443320...06523444432210..07766666665540...054355553320.....0434554320.......03344420.........023320...........0220.............00.......................................................
emerald 104e3b156f4d1d94632ab8784cd79280ecb2c1f7d6 ......0000..........00666500.......0654444320.....065533333210....054655554210....054543334210....054543334210....054543334210....054533334210....044533334210....044444444210....033222222110.....0321111110.......00222200..........0000......................
redstone 581b2681212ea72936c93440e84a4dfa6d64ff9c83 .........................................00.............0540........00...00........0640.0000........000054430.........0654320.......0054433210.....064432223320...0543323443210..064322354322210043222233211110..0111111100.00....0000000.......................
lapis_lazuli 182951243e782d539b386abf5087dcbd975578a9efaacdfbedcf86 .......................0000..........0067740........064443320......07643233520....064323443210....043358432210...06432554332210..04322333221110..03224643225320...023443225510....01233222110......011222110........0011100...........000.......................
quartz 7a6b6f9d8d8ebcaeabd4c8c2e9dfd8f7f0e9fffdf8 .........00.............0650...........065430..........054320......00..054320.....0650.054320....06543005432000..05432054320650..054320543065430..04320543054320..04320532043210...032043204310....032032103210.....0212111110.......00000000...................
flint 20232d303541424a5959637275818f9aa5afc2cbd1 ..........................00.............0540..........005320.........0544320........06533210.......054322210......0543221110.....06532333210....054323443210....04322332210.....0321122210.......02111100.........00000........................................
clay_ball 4954616473827d8fa099aabab3c3cfccd8dfe3e9ed .....................000000........0055554400.....056655444330...05665544443320..05554444333320..05444443333320..05444333332320..04433333322220..04333332222210..03333222222110...032222221110.....0022111100........000000.....................................
string 67666baaabb0c9cbd0e4e6e9fafbfc .....................00000.........004333200......0432222230.....042100002320....031043320210....030431123010....030310023010....020320021020....020043320020.....0100000020.......021112200000.....000000433320..........000210............020.............00..
leather 47291e693a278b4d31a8643ec08050d99c68 ..00........00...0540......0430..05440000004320...054444444320.....0544333320......0543333320.....054333333320...05433332333210..04333333332210...043332332210.....0433332210......0432222210.....043210012210...043210..012110..02110....01110...000......000..
feather 535b66929eabb2bdc8d0d9dfe9eef0ffffff ............000...........00540..........054430.........0544320........05443210.......054431200......05443120.......054431220.......04431210.......04331200........032120.........002120...........0210...........0210...........0210............000............
bone 81715bc2b397dbceb2efe4cafff6df ..........00.............043000..........0434320..........032210.........032100.........03210..........03210..........03210..........03210..........03210..........03210.........003210.........043320..........043210...........0010..............0............
bone_meal 796e61988d7cb7ac98d1c6b0e5dcc7f5eedbfffdf1 ........................................00.............0540.......00....00.......0540.0000........00.065540.00......06554430540....06544332000....065544334430...06544335544320.0544334453323210.03223332221110...001110000000......000.........................
gunpowder 252932363d484b535f626c787e8995a0abb5 .....................................00.............0430...00........00...0320.........000.00......00.05430.......0430544320.......0004322330.......0432334320....0043322332210..04322334222110.032212232111210..0111101100000....0000.00.......................
paper 746b5eb9ad98d4cbb6e8e0ccf8f2dffffdf2 ...................000000000......05444444430.....054444444320....0544444443220...0544444440000...0544444444430...0544444444430...0544444444430...0544444444430...0544444444330...0544444443330...0433333333320...0322222222210...0000000000000.................
apple 661f278e2530694229b52d36d83e4056863ced5c5091b851ff9480 .........77............27557...........2555............2...........0000200000.....086440466640...08866444644430..08664444444330..06644444443330..06444444433310..04444444333310...043333333310....033331133110.....0111001110.......000..000....................
golden_apple 79501b785027a66b1cca8d21a8ae42e7af2df7cc4cdee46bfff1a2 .........77............17447...........1444............1...........0000100000.....086550566650...08866555655530..08665555555330..06655555553330..06555555533320..05555555333320...053333333320....033332233220.....0222002220.......000..000....................
bread 663918885021a86a2bc58a3edfa957f1c67bffe1a4 ........................................00000.........00555440......00565334430....0566542334320..05644335443210.055432355432210054335554332210.04325544332210..0433443322110...032233221100.....011111100........000000........................................
wheat 6b4c20aa802fc79b3bdfb64df0d06dffe59b ............00...........00.050.........0540430......00.0434320.....0540024320......043453210........0244320.00...00.0432100430..0540321044320...043021043210.....021042110........012110.........03210..........03210...........0210.............00............
wheat_seeds 36451e71843292a63db6c653d6df77eaf0a2 .........................00.........00..0430.......0540.0320.......0430.0210.00....0210..00.0430....00......0210.00...000....00.0430.05430.00...0320.043200430...010.0210.0320....0...00..0210......00.....00......0320.............00..........................
carrot 7b391934612ecc5e195e913ee77b2091bd56f79a32ffbe60 ..........55..5...........53.53........55.33.31.........531331...........1311.55.......00011331.......07664011.......0764640........07644420.......07624220........0644420........064220..........04220..........0420............020.............00.............
potato 65492187632ca27b39bc954bd6ae63e8c780f5dfa4 .......................................00000........000555540......05566544430....0565544434320..05554344333320..05444333332320..04433323332220..04333333322210...033223322210....03222222110......011111100........000000......................................
baked_potato 54341d754729956031b17a3dc99650e6bd73f5d992fff0bd .......................................00000.........00444330......00445544320....0445677653320..04356777764320..04346776765320..03234666654310..03223455432110...032233332110....02122221110......011111100........000000......................................
beef 692c3290343bb44249d15b5ce87b74e9b4a1f6d5bffff0dd ......................00000.........00666650.......0675444350.....065443333350...06543323332350..06433222322250..05332255222250..05322565522150..05225532552150...052532223250....05222212250......0551111550.......00555500..........0000......................
cooked_beef 43251c60301f814028a05431bd7247d99565eab18a ......................00000.........00555440.......0564443340.....054413333340...05433133312340..05332133212240..04321223212340..04312232122240..04222221221230...042211221230....03222211130......0331111330.......00333300..........0000......................
porkchop 773d429d4e55bf646add8081ef9e98f4bfadf9d9c1fff0da ....................000000.........066666500......06544444550....0654333333450...0643332233350...0543322222350...0533221166350...0532211666500....052221565530....0552221556600....0555550067650....00000.065650...........0550.............00..................
cooked_porkchop 59312477432d985639b97449d0915ee2b086edd0a9fff0d1 ....................000000.........055555400......05444433440....0543313332340...0433213321230...0432122312230...0431221166330...0322211666400....032211565430....0432221446600....0444440067650....00000.065650...........0550.............00..................
chicken 7e4d42a66a58c48973dca18aebbba2f5d1b8fce5cefff5e3 ..00........00...0760......0670..0650......0560...0430....0340....054300003450.....0545555440.....005666554400...05465554444330..04554444433320..03444333333220..02334333323210...022333322210.....0222222110.......00111100..........0000......................
cooked_chicken 59301e7b41259e572dbd753ad99750edb975f5d6a8fff0d3 ..00........00...0760......0670..0650......0560...0320....0230....043200002340.....0434444330.....004555443300...04355444333220..03443333322210..02333222222110..01223222212110...012222211110.....0111111110.......00111100..........0000......................
mutton 682e368c3d45ad5058c9696ddf8886edb1a2f5d4bcfff0dc .........................0000..........0066650........065444450......0654333350......0543322250......0532222150......0522211550......055115550......067555000......0676500........067650.........067650..........06550............000...........................
cooked_mutton 48271f67352887472fa65f3bc37b4ddc9e70efd0a8fff0d3 .........................0000..........0055540........054433340......0543321240......0433212240......0432122140......0321121140......044114440......067444000......0676500........067650.........067650..........06550............000...........................
bow 49301e6c4728956331b88346d7a564cfbf9dedc68e .00..............0640............05430............50430...........5.0430..........5..0320..........5..0320.........5...0210.........5..0210.........5.0320...........50320...........50430............5430............0560.............00.......................
arrow 43484b6c4729747e84a87a43d4a56ca8b4b8e4daced7e0e1f2f6f3 ...........00000...........08750..........087750..........075520.........1402200........143100.........1431...........1431...........1431.........00.431..........06131...........066100.........0466660........04310000........011.............................
shield 343a4063412659636b8e6035859198b9854cddaf73b9c4c7e8ece9 ..000000000000...08777777777740..07665165165140..07553153153140..07553153153140..07553153153140..07553153153140..07553153153140..07553153153140..07553153153140...045315315340....045315315340.....0431531340.......04313140.........042240...........0000......
bucket 343b42525e6874838f94a4aeb8c5cbe1e9eb .....000000........0054444300.....040......030...03000000000030..00555555555500..05111111111130..04222222222220..04555555555420...043333333220....054433332210....054433332210.....0433333220......0433333220......0322222110.......00000000....................
water_bucket 343b422364b3525e6874838f438edb94a4aeb8c5cb92d4fae1e9eb .....000000........0086666500.....060......050...05000000000050..00888888888800..08774444444450..06444411111130..06888888888630...065555555330....086655553320....086655553320.....0655555330......0655555330......0533333220.......00000000....................
lava_bucket 343b42525e68c5421774838ff47b1d94a4aeb8c5cbffda5ce1e9eb .....000000........0086666500.....060......050...05000000000050..00888888888800..08774477447450..06442444422430..06888888888630...065555555330....086655553310....086655553310.....0655555330......0655555330......0533333110.......00000000....................
milk_bucket 343b42525e6874838f94a4aeb8c5cbd8d6c7e1e9ebeeeadefffef5 .....000000........0064444300.....040......030...03000000000030..00666666666600..06888888887730..04777777775520..04666666666420...043333333220....064433332210....064433332210.....0433333220......0433333220......0322222110.......00000000....................
shears 3e4246742b30a63d40656e74d359528e9ba1f58a70b9c5c9edf1ef ............00........00...080........080.0870........08708750.........0757530.........075530.........008500.........040350.........04600350.......04610.0250.....04610..04210...046110.040210...041.10.041210...041110..0210.....0110....00....................
fishing_rod 45301f515d65916331ba874887969ddfb271bdcbd0 ............000............0536...........053.6..........053..6.........053...6........053....6.......053.....6......053......6.....053.......6....05300......6...0536410.....6..05364110..4..6.053014410..4..4.0320.000....44...00.............................
flint_and_steel 2c3038454c58697683eb8a2994a3acc0cbd0ffcc4efff2a2edf1ee .....................00000.........008888500......0854444450.....08521000120.....05410...00..6...0540......7.3...0540....6.36....05410....3000....054200.004520....054410542210.....00005422110........0422110.........021110...........0000....................
book 4d272071382a944b35b66445d88c62c7b28be1b85ce5d4b1fff0d1 ....................00000000.......0444444430.....043333333230...04333333332230..04336666332220..04336336332220..04336666332220..04333333332220..04333333332220..03222222221110..0588888888750...057777777750....02555555550......000000000.....................
egg 827668a79987c4b6a1d9cdb9ebdfcbf7efddfffdf2 .......00.............0650...........065540.........06555430........06554430.......0655444430......0554444330.....055444443320....054444333320....044443333220....043333332210....033333222210.....0322222110.......02111110.........000000.....................
sugar 87929ca1acb5bbc5ced0d9e0e2e9edf4f7f8ffffff .........................................00.............0650........00...00........0650.000.........00006540.........06555430.......0654654430.....065554354430...0654655433320..065554343332210.04333332222110...011111111100.....000000000....................
melon_slice 542832254b2aa62e363e7838d4434772a747f46a60b5d47bf1dbb1 .............................................11............1161..........116641........11664421......1166404421....116604444281..11664444442871..12444044228751...122442288751.....18888877531......177775531........1333311..........1111......................
beetroot 6321398c294a385c30b3385d55823bd4527379a74ded7f94a1c96a ....88....88.......8648..8648.......642..246.........42..24...........2332..........00033000.......0775555530.....075553333310....075533333110....055333331110.....0333331110.......01111110..........0310.............01...............0.......................
rotten_flesh 49302569433089553a657034a56d4885934bc28b5cacb767dbaf7e ........................0000..........0066640........06444420.......068442350......0644233750......0642555320.....064433324210...064422224210....04235244210.....0277534210......015332110........011110...........000..........................................
spider_eye 291d30421c2b6523388a2b43b23851d64b60f0727bffa9a2fff1db .....................................111111........1166665511.....167755555441...16788500554431..16585000054331..15554000044321..15444000043321..14444000033321...134430033221.....1333333221.......11222211..........1111......................................
ender_pearl 103d4215575a1e747227938b3bb0a065cfb9a2e5cfd4f7e7 .....................000000........0055554400.....057765444330...05776543333320..05665432222320..04554323443220..04433234433210..04332234322210..03332222222110..03233333321110...022222221110.....0011111100........000000.....................................
slime_ball 3d702e548e3872ac448fc958addf70c9ef91e1fac1f5ffe8 .....................000000........0055554400.....056765444330...05676544444320..05665443334320..04554432223320..04443323323210..04333223333210..04333333332210..03334333222210...023333222110.....0022221100........000000.....................................
glowstone_dust 92561db37324cf922fe8b043f6cc5bffe183fff0aefffbd9 .........................................00.............0760........00...00........0650.0000........000076540........07655430.......0654675430.....076554354430...0654675433320..076554343332210.04333332222110...011111111100.....000000000....................
compass 252d3645515edc4142697886ff787096a6afced7daf1eee0 .....000000........0066665500.....065333333530...06537772777330..05377772777730.063777742777773006377774277777300637777227777730063777755777773005377775377777300537777537777730.03377773777730..03137773777310...031333333110.....0011111100........000000.....
clock 644319465368b47f27d6a437f3c85affe698fff2ca .....000000........0055554400.....054333333430...05436611666330..04366661666630.053666661666663005366666166666300536666611166630053666611666663004366666666666300436666666666630.03366666666630..03236611666320...032333333220.....0022222200........000000.....
map 68543a629052619eb590b971dbc28ef0dbaefff0c8 .................0000.....00000..06550000065540..06554665565540..06514665563340..06334662563340..06334222565540..06554265565540..06554265561140..06514222563140..06114662565540..06554665565540..06554000065540..00000....00000.................................
cod 262d2c4043335d62487c815dad8152989a73b9b995d5d2afeee3c5 ......................................111............16531....1....111553111.161..17665555511651.18766555333533118707666555333211766777666553321.167888777665531..16677446111651...1114411...161......11......1.................................................
cooked_cod 382e26533b2575512f936c3fa76b39b28a55d0a872e7c58ff7dfb1 ......................................111............16531....1....111553111.161..17665555511651.18763553533533118707635535333211766773663553321.167883773665531..16677446111651...1114411...161......11......1.................................................
salmon 493438445b59955553bd696177918adf8977f1ac91f8cfac .......................................00.............0410....0....000411000.040..04444411100110.04111111111332004605555553332200655555555333220.056666666553320..05577765000530...0006600...030......00......0.................................................
cooked_salmon 54332570574496583a9e7956b87349d98f61efa77af9c79b .......................................00.............0310....0....000311000.030..03333311100110.03111111111442003605455454442200655545545444220.056646646554420..05577765000540...0006600...040......00......0.................................................
cookie 4b3026603a2375473580502ca16b38bf894ddba75fefc784ffe0a5 .....................111111........1177776611.....178776662551...17720666005541..17600666555541..16666555522541..16555225500541..16555005555541..16555555522431..15522555500431...150055554431.....1144443311........111111.....................................
sweet_berries 63203489263c365d2db2374dd8495d5e8f39ed667391bb54ff9a98 .......................77.........777..75..77......755.25.752.......52222552........0022200........086002860......08643086430.....06431064310......031003310........008600..........086430..........064310...........0310.............00........................
bed 49301f88283270492cb6384098663bdf504fc28b50d4d8d5fffdf2 .........................................00000.........00888870......0088888770....005577777330..00555553333310.055555333331160.053333333116640.031111116644200.066666664420.0..0444444220......020000.40.......00.....20..............00.......................
oak_door 402c1d634126865c347a817da87943c59555e1b878c7ccbf ...0000000000......0666666650......0541141450......051..1..20......051..1..20......0545555450......051..1..20......051..1..20......0545555450......0541111450......0545445730......0545445400......0545445450......0542222450......0422222240......0000000000...
oak_boat 402b1b603e2480552fa16e3cbd8b50d9aa6befc789 ...................................00..............0540.....00......0430...0430......043000430....000054554300...06554433235550.065433222223454005432211111234300434555555554320.03244444444320...032222222210.....0111111110.......00000000....................
elytra 302d4248465d61617983859ca5abc0d0d7e0f0edf9 .....................000000.........06511560.......0654224560.....065430034560....054320023450...05443200234450..054320..023450..043320..023340..043210..012340..03210....01230..03210....01230..0210......0120..010........010..00..........00.................
spear 49311d795333ba8549e3bc7d404040848484c8c8c8f7f7f7 .............444............4764...........47654..........47654..........44554..........03244..........0320...........0320...........0320...........0320...........0320...........0320...........0320...........0320............020.............00..............
trident 174144286c6b409b917dd7bec7ffeb .........00.............040..00........040..040.......040..040........030.040..0......020040..40......03230..40......032122230......0320.0000......0320...........0320...........0320...........0320............020.............00..............................
sugar_cane 2846223e722b5d9b3382be49acda65e2f498 .............00.........00..0530.......053005320......043005310.....0003200430.....0530120430.....05304501320.....0430430410......021042430.......043021320......053043210.......04304300........0310210.........010430...........0000..........................
firework_rocket 54242aa53337d54e43f787638d7159d3c5acfff5da ...........................0000..........003320.........0322220.........0222110........0601110........06650110.......02665000.......062220.........0665210.........056510.........040000.........040.............00.............................................
beetroot_seeds 49291f703e30996145cc9572f2c897ead7bc .........................00........00...0430......0430..0420......0320..020..00....00.00....0430.....0430...0320.00..0320....00.0430..00.00.....0320....0540.....00.00..0420.......0430..00........0320.............00..........................................
bamboo 36431e55812e77a537aed152e2e78d ...........................00.............0430........00.0430.........030130...........0210............043000.........0430230........0430000........0120...........0430...........0430...........0430............010..............0.............................
crossbow 422e20704325aa7440d5a4674f5b6196a3acd5dedd ......................00....00........030..030........02300320........0020320.........540650..........543200..........50312300.......0304542230.....0320.454000....0320...454.....0320.....44....0320............020..............0.............................
totem_of_undying 61431d976622c69430e8bc51ffe59728684d61dc9a .....................000000.........04444330........04322220........04633620........03313220.....00002222220000.0433334443333320.02223333322220...000032230000.......032230..........032220.........04333320........02100110.........00..00.....................
potion 38304d797a9cabbed1f1fcff925738e3ad637838aba15ce3d59bff .....000000..........055540..........000000..........033320...........0201............0201...........030010.........03000010.......0388888710.....038377777610....038777776610....027777766610.....0166666610.......01111110.........000000.....................
splash_potion 38304d797a9cabbed1f1fcff925738e3ad637838aba15ce3d59bff ...................0000...........055540...........044030...........032010...........02010...........02010..........0300010........0388888710.....038377777610....038777776610....027777766610.....0166666610.......01111110.........000000.....................
glass_bottle 37404964798ca2c6d6e1f6ff .....................000000..........033320..........022210...........0..0............0..0...........03..10.........03....10.......03......10.....03........10....032.......10....022......210.....012....210.......01111110.........000000.....................
bundle 4529216c4029915132b87545dca462f4cc7c ....................00....00.......0430000330......0323333320.......01111110........05444440.......0321111220.....043315512220...04333344222210..04333222222210..04332222221210..03222222221110...021111111110.....0000000000...................................
bowl 452c1969452893613cb88453e4b06b ....................................................00000000......004443333300...04321111111230..03211111111120..03443333333220...023333332210.....0222222110.......01111110.........000000.....................................................................
mace 36323f504c60766d879c9cb0c1c9d7f1f3f9684e38b4854d .........000...........0054400........054333340.......043222230.......032343320.......043232230.......03211110.......07102200.......0760.00........0760...........0760...........0760...........0760............010.............00..............................
name_tag 584331957856c9a879e4c690fff2c7787d80c7d1d5 ..........................0000...........06..50..........050.50........0006500........0443030........04443030.......044433320......044331320......044331320......044331320.......04333320.........032220...........0000.........................................
beetroot_soup 4b2b1d724124955c31c085439f3041ca4950ec7761f2c67b ....................................................00000000......003332233300...03655576555430..03557555575420..03333333333220...023333332210.....0222222110.......01111110.........000000.....................................................................
shulker_shell 372040532c5d7b49849b61a7c989cdeeb6ea .....................................................000000........0055444400.....054444333330...05443333332220..04333333222210..04332222211110..03222211112210...011113333210.....0022221100........000000.....................................................
spyglass 48301d925338c57e50f4b76e37515d71adbdcefafa .........................................0000...........065540.........0365540.........023440.........043220.........043220.........043220.........043220.........043220.........043220..........02210............000...........................................
saddle 462b1c7542269c5c33bd8044e6ab67666f7ac0cbd0 ..................................000......000...04430000003330..04334444433220..03333333332220...022222221110.....011331110.......05032050........06021060.......0660000660......0500..0050......000....000....................................................
experience_bottle 38304d797a9cabbed1f1fcff925738e3ad63549145b5df51fff689 .....000000..........055540..........000000..........033320...........0201............0201...........030010.........03000010.......0377787710.....037378887610....037777876610....027887766610.....0167666610.......01111110.........000000.....................
bell_item 5b41179d671dc89027f0be48ffe89487532cc19054 .................00000000000000..06666666666650..05555500555550...00..0330..00.......043330.........04333220........04333220........04333220........04333220.......0433333220......0222222110.......00011000...........00.......................................
lead 50341f815633b58150deb080f5ca86 ...................00000..........04433300.......0430000320......030....030......030....030......0320..0320.......03200320.........03333000.........00004320...........03030..........032030.........0220030.........010..00..........0.........................
ender_eye 1b463533704b559b558dbe62cbda7426364b448c9481cfca .....................................000000........0044433300.....043222222210...04322555522110..03225677652110..03256755765210..03256655665210..03256655665210..02225666652110...022255552210.....0122222110........000000.....................................
ender_chest_item 19272a203d3d305c564786796cb197b38937f5ce61 ......................0000..........00443300......004433332200...04333333222210..03222221222110..02222211221110..01111561111110..03222561222110..03222211222110..03222211221110..01222211111110...001111111100......00111100..........0000......................
honey_bottle 5e4227a26c27dd9623ffc84bfff0a491512ebd8657cce7e7ffffff .....................000000..........066650..........000000..........088770...........0770...........077770.........08333320.......0834333220......0843333220......0733322220......0722222110.......07111170.........000000.....................................`
const album=text=>new Map(text.split('\n').filter(Boolean).map(l=>{const [k,c,d]=l.split(' ');return [k,{c:c.match(/.{6}/g).map(h=>rgb(parseInt(h,16))),d}]}))
const PICS=album(PIX),THINGS=album(ITEMS)
const LEAF=0x77ab2f,TURF=0x91bd59,hex6=c=>c.toString(16).padStart(6,'0')
// 무늬 이름 읽는 법: 이름@색*세기 는 밝기 차이만 남기고 그 색으로 다시 칠하기, 이름%색 은 색 곱하기, + 는 위에 겹치기
function draw(key){
 // thing:은 액자에 건 물건 그림, ~E 같은 꼬리는 큰 상자의 이어지는 쪽 테두리를 지운 무늬입니다.
  if(key.startsWith('thing:'))return now.item(key.slice(6))
  if(key.includes('~')){
    const [k,e]=key.split('~'),p=draw(k);if(!p)return null;const from=(x,y)=>e==='E'&&x>12?[12,y]:e==='W'&&x<3?[3,y]:e==='S'&&y>12?[x,12]:e==='N'&&y<3?[x,3]:[x,y],q=p.slice()
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const [a,b]=from(x,y);for(let j=0;j<4;j++)q[(y*N+x)*4+j]=p[(b*N+a)*4+j]}return q
  }
  const out=new Uint8Array(N*N*4)
  for(const part of key.split('+')){
    const [,name,to,k,by]=part.match(/^(\w+)(?:@([0-9a-f]{6})(?:\*([\d.]+))?)?(?:%([0-9a-f]{6}))?$/)||[],p=PICS.get(name);if(!p)return null
    const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11,on=[...p.d].filter(c=>c!=='.').map(c=>lum(p.c[parseInt(c,36)])),mean=on.reduce((a,b)=>a+b,0)/on.length||1
    const ink=p.c.map(c=>{let v=c;if(to){const r=1+(lum(c)/mean-1)*(+(k||1));v=rgb(parseInt(to,16)).map(q=>q*r)}if(by)v=v.map((q,i)=>q*rgb(parseInt(by,16))[i]/255);return v.map(q=>Math.max(0,Math.min(255,Math.round(q))))})
    for(let i=0;i<N*N;i++)if(p.d[i]!=='.'){out.set(ink[parseInt(p.d[i],36)],i*4);out[i*4+3]=255}
  }
  return out
}
// 그림이 따로 없는 블록에 입힐 평균 색: 이름, 옆면 색, (다르면) 윗면 색
const HUES=`amethyst_block 8662bf
amethyst_cluster a47fcf
ancient_debris 604038 5f423a
andesite 888889
anvil 444444 484848
azalea 5e762d 667d30
bamboo 72b42a 74bb29
bamboo_block 7f903a 8b8e3e
bamboo_mosaic beaa4e
barrel 745531 6c5132
basalt 49484e 515256
beacon b0d6db 76ddd7
bedrock 555555
bee_nest b78e4c caa04b
beehive 9c7e4c b39159
bell fde561 fdeb6f
big_dripleaf 708e34 627d30
black_concrete 080a0f
black_concrete_powder 191b20
black_glazed_terracotta 441e20
black_shulker_box 19191e
black_stained_glass 191919
black_terracotta 251710
blackstone 2a2429 2a242a
blast_furnace 6c6c6b 515051
blue_concrete 2c2e8f
blue_concrete_powder 4649a7
blue_glazed_terracotta 30418b
blue_ice 74a8fd
blue_shulker_box 2c2e8c
blue_stained_glass 334cb2
blue_terracotta 4a3c5b
bone_block e5e2d0 d2ceb3
brewing_stand 7a6551
brick_block 976253
brittle_ice 92b8fd
brown_concrete 603c20
brown_concrete_powder 7e5536
brown_glazed_terracotta 786a56
brown_mushroom_block caaa78
brown_shulker_box 6a4224
brown_stained_glass 664c33
brown_terracotta 4d3324
bubble_column 43c3ff 59c5f5
budding_amethyst 8460bb
bush 787978
cactus_flower d27987
cake cb987a f8dfd6
calcite e0e0dd
calcite_pillar d9dad8 dddedb
calibrated_sculk_sensor 3c4666 1c4f65
campfire 6c5534 dfa642
candle e8c999
candle_cake cb987a f8dfd6
cartography_table 463222 685743
cauldron 313135 4a494a
cave_vines 586626
cave_vines_body_with_berries 586626
cave_vines_head_with_berries 5a6d29
chain_command_block 7f978d 7f9c90
chipped_anvil 444444 494949
chiseled_bookshelf af8e56 b29159
chiseled_cinnabar 933737
chiseled_copper b8654a
chiseled_deepslate 363637
chiseled_nether_bricks 2e171b
chiseled_polished_blackstone 363139
chiseled_quartz_block e8e3da e8e3d9
chiseled_red_sandstone b7611c b56220
chiseled_resin_bricks c95419
chiseled_sandstone d8cb9b e0d6aa
chiseled_stone_bricks 787778
chiseled_sulfur bbaa5b
chiseled_tuff 595e57 5e635b
chiseled_tuff_bricks 636760 6f726b
chorus_flower 977998
chorus_plant 5e395e
cinnabar 98534e
cinnabar_bricks 943836
clay a1a6b3
closed_eyeblossom 6c6265
coal_block 101010
coarse_dirt 77563b
cobbled_deepslate 4d4d51
cocoa 85873e
command_block a47f6c a8816b
composter 704620 996334
conduit a08d72
copper_block c06c50
copper_bulb 9c5739
copper_chest bc6b50 bc694c
copper_grate c06c4f
cracked_deepslate_bricks 414141
cracked_deepslate_tiles 353435
cracked_nether_bricks 281418
cracked_polished_blackstone_bricks 2c262c
cracked_stone_bricks 767676
crafter 7b7061 706364
creaking_heart 52443f 493c36
crimson_fungus 8d2c1e
crimson_nylium 6b1b1b 831f20
crimson_roots 7f0829 7e082a
crying_obsidian 210a3c
cut_copper bf6b51
cut_red_sandstone bd6620 b56220
cut_sandstone dacea0 e0d6aa
cyan_concrete 157788
cyan_concrete_powder 25949d
cyan_glazed_terracotta 34777d
cyan_shulker_box 147987
cyan_stained_glass 4c7f99
cyan_terracotta 575b5b
damaged_anvil 444444 484848
dark_prismarine 345c4c
daylight_detector 433724 83745f
daylight_detector_inverted 433724 83745f
deadbush 6c4f28
decorated_pot 82493b
deepslate_bricks 474747
deepslate_tiles 373737
deprecated_anvil 444444
deprecated_purpur_block_1 aa7eaa
deprecated_purpur_block_2 aa7eaa
diamond_block 62ede4
diorite bdbcbd
dirt_with_roots 90684c
dispenser 7a7a7a 6e6e6e
dried_ghast 948888 948989
dried_kelp_block 26311e 323b27
dripstone_block 866c5c
dropper 7a7a7a 6e6e6e
emerald_block 2acb58
enchanting_table 322e39 814b55
end_bricks dae0a2
end_portal_frame 97a37b 5b7961
end_rod d0c6bb
end_stone dcdf9e
ender_chest 1f2f2a 2a3a3d
exposed_chiseled_copper 9b7765
exposed_copper a17e68
exposed_copper_bulb 876c5a
exposed_copper_chest a37c6b 9f7966
exposed_copper_grate a27e69
exposed_cut_copper 9b7a65
fence_gate a2834f
fletching_table c0a782 c5b485
flower_pot 7c4535
flowering_azalea 6f7149 707a40
frame 75432b
frog_spawn 6e5f57
frosted_ice 8cb5fd
gilded_blackstone 382b26
glow_frame 946740
glow_lichen 70837a
glowingobsidian 51030d
glowstone ac8354
gold_block f6d03e
golden_dandelion a06625
granite 956756
grass_path 886543 947a41
gray_concrete 373a3e
gray_concrete_powder 4d5155
gray_glazed_terracotta 535a5e
gray_shulker_box 373b3e
gray_stained_glass 4c4c4c
gray_terracotta 3a2a24
green_concrete 495b24
green_concrete_powder 61772d
green_glazed_terracotta 758e43
green_shulker_box 4f6520
green_stained_glass 667f33
green_terracotta 4c532a
grindstone 8c8c8c 8e8e8e
hanging_roots a1735c
hardened_clay 985e44
heavy_core 52565e
honey_block fbbc3a fbb934
honeycomb_block e5941e
hopper 434244 4c4a4c
ice 92b8fe
iron_block dcdcdc
jukebox 794d35 704832
kelp 57832b
lapis_block 1f438c
large_amethyst_bud a17ecb
leaf_litter ababab
lectern 967544 ae8a53
lever 6f5d43
light_blue_concrete 2489c7
light_blue_concrete_powder 4ab5d5
light_blue_glazed_terracotta 5ea5d1
light_blue_shulker_box 31a4d4
light_blue_stained_glass 6699d8
light_blue_terracotta 726c8a
light_gray_concrete 7d7d73
light_gray_concrete_powder 9b9b94
light_gray_shulker_box 7c7c73
light_gray_stained_glass 999999
light_gray_terracotta 876b62
lime_concrete 5ea918
lime_concrete_powder 7dbd2a
lime_glazed_terracotta a3c637
lime_shulker_box 64ad17
lime_stained_glass 7fcc19
lime_terracotta 687635
lodestone 77787b 939599
loom 926548 8e775c
magenta_concrete a9309f
magenta_concrete_powder c154b9
magenta_glazed_terracotta d064c0
magenta_shulker_box ae36a4
magenta_stained_glass b24cd8
magenta_terracotta 96586d
magma 8e3f1f
mangrove_propagule 60af54
mangrove_roots 4b3c26 4b3c27
medium_amethyst_bud 9e78ca
mob_spawner 242e3f
moss_block 596e2d
moss_carpet 596e2d
mossy_stone_bricks 737969
mud 3c3a3d
mud_bricks 89684f
muddy_mangrove_roots 443b30 463b2d
mycelium 725848 6f6365
nether_brick 2c161a
nether_sprouts 149785
nether_wart 761316
nether_wart_block 730303
netherite_block 423e40
netherreactor 79adb8
noteblock 593b29
observer 484646 626262
ochre_froglight f6e9b6 fbf5ce
open_eyeblossom 857d80
orange_concrete e06101
orange_concrete_powder e38420
orange_glazed_terracotta 9b945c
orange_shulker_box ea6a09
orange_stained_glass d87f33
orange_terracotta a25426
oxidized_chiseled_copper 54a284
oxidized_copper 52a385
oxidized_copper_bulb 46846d
oxidized_copper_chest 539f85 51a185
oxidized_copper_grate 52a183
oxidized_cut_copper 509a7e
packed_ice 8eb4fa
packed_mud 8e6b50
pale_moss_block 6b7069
pale_moss_carpet 6b7069
pearlescent_froglight ece1e4 f6f0f0
pink_concrete d6658f
pink_concrete_powder e599b5
pink_glazed_terracotta eb9bb6
pink_petals f7b5db
pink_shulker_box e67a9e
pink_stained_glass f27fa5
pink_terracotta a24e4f
piston 6e6961 626161
pitcher_crop 8e9b57 c2a667
pitcher_plant 687e5d 7a90bd
podzol 7a5839 5c3f18
pointed_dripstone 82685a 81675a
polished_andesite 848786
polished_basalt 58585c 636365
polished_blackstone 353139
polished_blackstone_bricks 302a32
polished_cinnabar 983a37
polished_deepslate 484949
polished_diorite c1c1c3
polished_granite 9a6b59
polished_sulfur bcaa5b
polished_tuff 626864
potent_sulfur d3d161
powder_snow f8fdfd
powered_comparator 9f9f9f a6a2a0
powered_repeater 9f9f9f a09d9c
prismarine 62a292
prismarine_bricks 63ac9e
purple_concrete 64209c
purple_concrete_powder 8438b2
purple_glazed_terracotta 6e3098
purple_shulker_box 67209c
purple_stained_glass 7f3fb2
purple_terracotta 764656
purpur_block aa7eaa
purpur_pillar ac82ac ac80ac
quartz_block ece6df
quartz_bricks ebe5de
quartz_pillar ece7e0 ebe6df
raw_copper_block 9a6a4f
raw_gold_block dea92f
raw_iron_block a6886b
red_concrete 8e2121
red_concrete_powder a83633
red_glazed_terracotta b63c35
red_mushroom_block caaa78
red_nether_brick 460709
red_sand bf6721
red_sandstone bb631d b56220
red_shulker_box 8c1f1e
red_stained_glass 993333
red_terracotta 8f3d2f
redstone_block b01905
redstone_lamp 5f371e
redstone_wire f0f0f0
reinforced_deepslate 666d65 50534f
repeating_command_block 7a69a2 7a69a8
resin_block d96319
resin_bricks ce5818
resin_clump df701b
respawn_anchor 28183f 221634
scaffolding c3ad50 aa8449
sculk 0d1c22
sculk_catalyst 4d5e5a 0f2026
sculk_sensor 0a272f 074654
sculk_shrieker 4b655f c7cdaa
sculk_vein 08313b
sea_pickle 5a6128
seagrass 2e7604 337e09
shroomlight f19247
silver_glazed_terracotta 90a6a8
slime 70c05c
small_amethyst_bud 8463c0
small_dripleaf_block 5f7a2d 5f782e
smithing_table 382526 393b47
smoker 584b3a 565451
smooth_basalt 49484e
smooth_quartz ede6e0
smooth_red_sandstone b56220
smooth_sandstone e0d6aa
smooth_stone 9f9f9f
soul_campfire 436866 5ad1d5
soul_fire 38ccd1
soul_sand 513e33
soul_soil 4c3a2f
sponge c4c04b
spore_blossom 718e32
sticky_piston 6e6961 626161
stonecutter 797a79 727474
stonecutter_block 6b5a4e 7b776f
stripped_bamboo_block c1ad50 b29f49
sulfur beaf66
sulfur_bricks bba85b
sulfur_spike baae60 b7aa5f
suspicious_gravel 827d7c
suspicious_sand dacc9f
sweet_berry_bush 444e33 305e3a
target e5b0a8 e2aa9e
tinted_glass 2f2234
tnt b65854 8f3e36
trapped_chest 7c5a28 835e25
tripwire_hook 818181 8f8576
tuff 6c6d67
tuff_bricks 62675f
twisting_vines 14887a
undyed_shulker_box 8b618b
unpowered_comparator 9f9f9f a6a2a0
unpowered_repeater 9f9f9f a09d9c
verdant_froglight d3ebd0 e5f4e4
vine 747474
warped_fungus 4a6d58
warped_nylium 493e3c 2b7265
warped_roots 14897b 148a7c
warped_wart_block 177879
weathered_chiseled_copper 69976f
weathered_copper 6c996e
weathered_copper_bulb 5c7f64
weathered_copper_chest 6b946d 68966a
weathered_copper_grate 6a996f
weathered_cut_copper 6d916c
web e5e9ea
weeping_vines 841329
wet_sponge abb546
white_concrete cfd5d6
white_concrete_powder e2e4e4
white_glazed_terracotta bcd4cb
white_shulker_box d8dcdd
white_stained_glass ffffff
white_terracotta d2b2a1
wildflowers edd675
yellow_concrete f1af15
yellow_concrete_powder e9c737
yellow_glazed_terracotta eac059
yellow_shulker_box f8bd1d
yellow_stained_glass e5e533
yellow_terracotta ba8523`
const HUE=new Map(HUES.split('\n').filter(Boolean).map(l=>{const [n,s,u=s]=l.split(' ');return [n,[s,u]]}))
// 계단, 반 블록, 담은 재료 이름으로 바꿔 찾습니다.
const hue=(n,up)=>{const m=n.replace(/^(waxed|hard)_/,'').replace('double_','').replace(/_(slab|stairs|wall)$/,'');for(const k of [n,m,m+'s',m+'_block'])if(HUE.has(k))return HUE.get(k)[up?1:0]}
// 재료 이름을 무늬 한 장으로. 맞는 그림이 없으면 null이고, 그때는 계산해 그린 무늬를 씁니다.
function stuff(n){
  const re=(k,c,f)=>k+'@'+(hue(n)||hex6(c))+(f?'*'+f:'')
  if(/cobbled_deepslate/.test(n))return re('cobblestone',0x4d4d51)
  if(/cobblestone|^stone_stairs$/.test(n))return n.includes('mossy')?'mossy_cobblestone':'cobblestone' // 베드락의 stone_stairs는 조약돌 계단입니다.
  if(/deepslate_(brick|tile)/.test(n))return re('stone_bricks',0x474747)
  if(/nether_brick/.test(n))return re('bricks',n.startsWith('red')?0x460709:0x2c161a,.7)
  const b=n.match(/(stone|tuff|blackstone|resin|mud|prismarine|quartz|end_stone|end|sulfur|cinnabar)_?brick/)?.[1]
  if(b)return b==='stone'&&!/end|black/.test(n)&&!n.includes('mossy')?'stone_bricks':re('stone_bricks',{tuff:0x62675f,blackstone:0x302a32,resin:0xce5818,mud:0x89684f,prismarine:0x63ac9e,quartz:0xebe5de,end_stone:0xdae0a2,end:0xdae0a2,sulfur:0xbba85b,cinnabar:0x943836}[b]||0x737969)
  if(/^bricks?|_brick|brick_/.test(n))return 'bricks'
  if(/red_sandstone/.test(n))return re('sandstone_side',0xbb631d)
  if(/sandstone/.test(n))return 'sandstone_side'
  if(/red_sand/.test(n))return re('sand',0xbf6721)
  if(/^sand$|suspicious_sand$/.test(n))return 'sand'
  if(/gravel/.test(n))return 'gravel'
  if(/concrete_powder/.test(n))return re('sand',dye(n)||0xcccccc,1.2)
  if(/wool|carpet/.test(n)&&!/moss/.test(n))return 'wool@'+hex6(WOOLS[Object.keys(DYE).find(k=>n.startsWith(k+'_'))]||0xeaeced)
  if(/polished_(granite|diorite|andesite|tuff|deepslate|blackstone|basalt|cinnabar|sulfur)|smooth_(basalt|quartz|sandstone)/.test(n))return re('metal_block',0x888888,.7)
  if(/deepslate/.test(n))return 'deepslate'
  if(/granite|diorite|andesite|tuff|calcite|dripstone|basalt|blackstone|cinnabar|sulfur/.test(n))return re('stone',{g:0x956756,d:0xbdbcbd,a:0x888889,t:0x6c6d67,c:0xe0e0dd,b:0x49484e}[n[0]]||0x866c5c,1.7)
  if(/moss/.test(n))return re('dirt',n.includes('pale')?0x6b7069:0x596e2d,.7)
  if(/soul_(sand|soil)/.test(n))return re('dirt',0x513e33)
  if(/nylium/.test(n))return re('netherrack',0x6b1b1b)
  if(/netherrack/.test(n))return 'netherrack'
  if(/wart_block|shroomlight|sculk$|clay$|_terracotta$|_concrete|concrete_stairs/.test(n)&&hue(n))return /wart|shroom|sculk/.test(n)?re('dirt',0):null
  if(/end_stone/.test(n))return re('cobblestone',0xdcdf9e,.5)
  if(/obsidian/.test(n))return n.includes('crying')?re('obsidian',0x210a3c):'obsidian'
  if(/^(raw_)?(iron|gold|copper|diamond|emerald|lapis|redstone|netherite|coal)_block$/.test(n))return re('metal_block',0xdcdcdc,/raw|coal|lapis/.test(n)?.6:1)
  if(/^(stone|infested_stone|normal_stone|stone_)/.test(n))return 'stone'
  if(/snow/.test(n))return 'snow'
  if(/^(fence_gate|trapdoor|wooden_door|wooden_|bookshelf|ladder|loom|petrified)/.test(n)||WOODS.some(w=>n.includes(w)))return plankOf(n)
  return null
}
const WOOLS={white:0xeaeced,light_gray:0x8e8e87,gray:0x3f4448,black:0x15151a,brown:0x724829,red:0xa12723,orange:0xf17614,yellow:0xf9c628,lime:0x70b91a,green:0x556e1c,cyan:0x158a91,light_blue:0x3aafd9,blue:0x35399e,purple:0x7a2aac,magenta:0xbe45b4,pink:0xee8dac}
const WOODS=Object.keys(WOOD).sort((a,b)=>b.length-a.length),kind=n=>WOODS.find(w=>n.includes(w))||'oak'
const ENDS={jungle:0x966d47,acacia:0x975937,dark_oak:0x442d16,mangrove:0x67312a,cherry:0xb98d89,pale_oak:0xc7bdbc,bamboo:0x8b8e3e,crimson:0x713246,warped:0x356e6e,poplar:0x887a6e}
const PEELED={oak:0xb29056,spruce:0x745a34,birch:0xc5b076,jungle:0xac8555,acacia:0xaf5d3c,dark_oak:0x493924,mangrove:0x783630,cherry:0xd79195,pale_oak:0xf6eeed,crimson:0x89395a,warped:0x3a9794,poplar:0xa5988c,bamboo:0xc1ad50}
const drawnWood=w=>/^(oak|spruce|birch)$/.test(w)
const plankOf=n=>{const w=kind(n);return drawnWood(w)?w+'_planks':'oak_planks@'+hex6(WOOD[w][0])}
const barkOf=n=>{const w=kind(n);return drawnWood(w)?w+'_log_side':'oak_log_side@'+hex6(WOOD[w][1])}
const endOf=n=>{const w=kind(n);return drawnWood(w)?w+'_log_top':'oak_log_top@'+hex6(ENDS[w])}
const WHITE=[255,255,255],one=(k,c=WHITE)=>Array(6).fill([k,c]),cap=(top,side,bottom=top)=>[[top,WHITE],...Array(4).fill([side,WHITE]),[bottom,WHITE]]
const FLOWER={dandelion:'dandelion',yellow_flower:'dandelion',golden_dandelion:'dandelion',sunflower:'dandelion',poppy:'poppy',red_flower:'poppy',rose_bush:'poppy',cornflower:'cornflower',blue_orchid:'cornflower',oxeye_daisy:'daisy',white_tulip:'daisy',azure_bluet:'azure_bluet',wildflowers:'azure_bluet',lily_of_the_valley:'lily_of_the_valley',allium:'allium',lilac:'allium',red_tulip:'red_tulip',orange_tulip:'orange_tulip',torchflower:'orange_tulip',pink_tulip:'pink_tulip',peony:'pink_tulip',pink_petals:'pink_tulip',red_mushroom:'red_mushroom',brown_mushroom:'brown_mushroom'}
// 블록 이름 → 여섯 면(위, 남, 북, 동, 서, 아래)의 [무늬 이름, 곱할 색, 돌림]
function coat(name){
  const [n,t='']=name.split('#'),turf=rgb(TURF)
  if(/^(grass_block|grass)$/.test(n))return [['grass_top',turf],...Array(4).fill(['dirt+grass_side_overlay%'+hex6(TURF),WHITE]),['dirt',WHITE]]
  if(/^(podzol|mycelium)$/.test(n)){const c=n==='podzol'?0x5c3f18:0x6f6365;return cap('dirt@'+hex6(c)+'*.8','dirt+grass_side_overlay@'+hex6(c),'dirt')}
  if(/^(dirt|dirt_with_roots|rooted_dirt)$/.test(n))return one('dirt')
  if(n==='coarse_dirt')return one('coarse_dirt')
  if(/^(packed_)?mud$/.test(n))return one('dirt@'+(n==='mud'?'3c3a3d':'8e6b50')+'*.4')
  if(/farmland/.test(n))return cap(t==='w'?'farmland_wet':'farmland_dry','dirt','dirt')
  if(/^(grass_path|dirt_path)$/.test(n))return cap('path_top','dirt','dirt')
  if(/_ore$/.test(n)&&n!=='ancient_debris'){
    const k=['coal','iron','copper','gold','redstone','lapis','emerald','diamond','quartz'].find(k=>n.includes(k));if(!k)return null
    return one((/nether|quartz/.test(n)?'netherrack':n.includes('deepslate')?'deepslate':'stone')+'+'+(k==='quartz'?'iron_ore@eae2d8':k+'_ore'))
  }
  if(/^(short_grass|tallgrass|bush|short_dry_grass|tall_dry_grass)$/.test(n))return one('short_grass',/dry/.test(n)?rgb(0xc9ad68):turf)
  if(n==='tall_grass')return [['tall_grass_bottom',turf],...Array(5).fill(['tall_grass_top',turf])] // 둘째 면은 위쪽 절반
  if(/^(large_)?fern$/.test(n))return n==='fern'?one('fern',turf):[['tall_grass_bottom',turf],...Array(5).fill(['fern',turf])]
  if(/^(seagrass|tall_seagrass|kelp)/.test(n))return one('tall_grass_top',rgb(0x4fae58))
  if(/^dead_?bush$/.test(n))return one('fern',rgb(0xa57a44))
  if(FLOWER[n])return one(FLOWER[n])
  if(/sapling$|propagule|azalea$/.test(n)&&!/leaves/.test(n))return one('sapling')
  if(n==='wheat')return one(+t<3?'wheat_young':+t<6?'wheat_mid':'wheat_ripe')
  if(/^(carrots|potatoes|beetroot)$/.test(n))return one(+t<4?'wheat_young':'fern@4d9a34')
  if(/^(reeds|sugar_cane)$/.test(n))return one('sugar_cane')
  if(/_leaves(_flowered)?$/.test(n)){ // 참나무 계열은 잎사귀 색을 곱하고, 벚나무처럼 제 색이 있는 잎은 그 색으로 칠합니다.
    const w=kind(n),own={orange_poplar:0xbc5618,red_poplar:0x9a2c27,yellow_poplar:0xd78628,cherry:0xe5adc2,pale_oak:0x757a72,azalea:0x5a732c}[Object.keys({orange_poplar:1,red_poplar:1,yellow_poplar:1,cherry:1,pale_oak:1,azalea:1}).find(k=>n.includes(k))]
    return own?one('leaves@'+hex6(own)):one(w==='spruce'?'spruce_leaves':'leaves',rgb({spruce:0x619961,birch:0x80a755,mangrove:0x92c648}[w]||LEAF))
  }
  if(/^stripped_|_stripped/.test(n)){const s='oak_log_side@'+hex6(PEELED[kind(n)])+'*.35';return /wood|hyphae/.test(n)?one(s):axis(endOf(n),s,t)}
  if(/_(log|stem)$|^log/.test(n))return axis(endOf(n),barkOf(n),t)
  if(/_(wood|hyphae)$/.test(n))return one(barkOf(n))
  if(n==='hay_block')return axis('hay_top','hay_side',t)
  if(/^(pumpkin|carved_pumpkin|lit_pumpkin)$/.test(n))return cap('pumpkin_top','pumpkin_side')
  if(/^melon(_block)?$/.test(n))return cap('melon_side','melon_side')
  if(n==='cactus')return one('cactus_side')
  if(/chest$/.test(n)&&t[1]){ // 큰 상자의 한 쪽. 짝이 있는 쪽은 테두리 없이 이어집니다. 걸쇠는 가운데에 따로 그립니다.
    const by=/copper/.test(n)?rgb(hue(n)?parseInt(hue(n),16):0xbc694c).map(v=>Math.min(255,Math.round(v*1.3))):WHITE,e=t[1],side=k=>['chest_side'+(k?'~'+k:''),by],[S,NN,E,W]={E:['E','W'],W:['W','E'],S:[,,'W','E'],N:[,,'E','W']}[e]
    return [['chest_top~'+e,by],side(S),side(NN),side(E),side(W),['chest_top~'+e,by]]
  }
  if(/^(trapped_)?chest$/.test(n))return faced(cap('chest_top','chest_side'),'chest_front',t)
  if(n==='barrel')return cap('barrel_top','barrel_side')
  if(/^(lit_)?(smoker|blast_furnace)$/.test(n))return faced(cap('furnace_top','furnace_side'),n.includes('smoker')?'smoker_front':'blast_furnace_front',t)
  const S={web:'web',iron_bars:'iron_bars',glowstone:'glowstone',sea_lantern:'sea_lantern',redstone_lamp:'redstone_lamp',noteblock:'note_block',composter:'composter_side'}[n.replace(/^lit_/,'')];if(S)return one(S)
  if(n==='jukebox')return cap('jukebox_top','note_block')
  if(/^(tnt|underwater_tnt)$/.test(n))return cap('tnt_top','tnt_side')
  if(n==='enchanting_table')return cap('enchanting_table_top','enchanting_table_side','obsidian')
  if(/^(sticky_)?piston$/.test(n))return cap(n[0]==='s'?'piston_face@8aa86a':'piston_face','piston_side','furnace_side')
  if(n==='observer')return faced(cap('furnace_side','furnace_side'),'observer_front',t)
  if(/^(beehive|bee_nest)$/.test(n))return faced(cap('hay_side','hay_side'),'beehive_front',t)
  if(/^(waterlily|lily_pad)$/.test(n))return one('lily_pad',rgb(0x3fa04a))
  if(/^vine|hanging_roots|cave_vines/.test(n))return one('vine',rgb(LEAF))
  if(n==='smooth_stone')return one('furnace_top@9f9f9f*.6')
  if(/^crafting_table$/.test(n))return cap('crafting_table_top','crafting_table_side','oak_planks')
  if(/^(lit_)?furnace$/.test(n))return faced(cap('furnace_top','furnace_side'),n.startsWith('lit')?'furnace_front_lit':'furnace_front',t)
  if(/^(chiseled_)?bookshelf$/.test(n))return cap('oak_planks','bookshelf')
  if(n==='glass'||n==='glass_pane')return one('glass')
  if(/^(flowing_)?lava$/.test(n))return one('lava')
  if(/rail$/.test(n))return one('rail')
  if(n==='ladder')return one('ladder')
  if(/_door$|^wooden_door$/.test(n)&&!/trap|copper/.test(n)){const k=t.includes('2')?'oak_door_top':'oak_door_bottom',w=n==='wooden_door'?'oak':kind(n);return one(n.startsWith('iron')?k+'@d2d2d2*.8':w==='oak'?k:k+'@'+hex6(WOOD[w][0]))}
  if(/trapdoor$/.test(n)&&!/copper/.test(n)){const w=n==='trapdoor'?'oak':kind(n);return one(n.startsWith('iron')?'oak_trapdoor@d2d2d2*.8':w==='oak'?'oak_trapdoor':'oak_trapdoor@'+hex6(WOOD[w][0]))}
  if(/sandstone/.test(n)&&!/smooth|stairs|slab|wall/.test(n)){const k=stuff(n);return cap(n.includes('red')?'sand@b56220*.7':'sand@e0d6aa*.7',k)}
  if(/_nylium$/.test(n))return cap('dirt@'+(n[0]==='c'?'831f20':'2b7265')+'*.8','netherrack@'+(n[0]==='c'?'6b1b1b':'493e3c'),'netherrack')
  const k=stuff(n);return k?one(k):null
}
// 누운 통나무는 나뭇결도 함께 눕힙니다.
function axis(end,side,t){
  const e=[end,WHITE],s=[side,WHITE],l=[side,WHITE,1]
  return t==='x'?[l,l,l,e,e,l]:t==='z'?[s,e,e,l,l,s]:[e,s,s,s,s,e]
}
function faced(f,front,t){f[{s:1,n:2,e:3,w:4}[(t||'')[0]]||1]=[front,WHITE];return f}
// 지금 쓰는 그림 꾸러미. 입체 화면과 가방 그림이 함께 씁니다. tile은 16×16 점들, faces는 여섯 면의 무늬 이름입니다.
const OURS={tile:draw,faces:coat,item:thing}
const ALLOY={wooden:0xb58a52,stone:0xa2a2a2,copper:0xe08a62,iron:0xf4f4f4,golden:0xffe25a,diamond:0x62f0e4,netherite:0x6a5f64,leather:0xb0693f,chainmail:0xb4b4bc,turtle:0x62c058}
const ALIAS={bell:['bell_item'],ender_chest:['ender_chest_item'],lingering_potion:['splash_potion'],tipped_arrow:['arrow',0xa1d374],spectral_arrow:['arrow',0xffdd6a],broken_elytra:['elytra',0x676278],wooden_spear:['spear'],golden_carrot:['carrot',0xffd84a],enchanted_golden_apple:['golden_apple'],netherite_ingot:['iron_ingot',0x5a5054],netherite_scrap:['raw_iron',0x6e4f45],brick:['iron_ingot',0xb05a45],netherbrick:['iron_ingot',0x4a242a],rabbit:['porkchop'],cooked_rabbit:['cooked_porkchop'],bow_pulling:['bow'],muttonraw:['mutton'],muttoncooked:['cooked_mutton'],nether_quartz:['quartz'],amethyst_shard:['quartz',0xb48af0],prismarine_shard:['quartz',0x7ac8b8],iron_nugget:['iron_ingot'],gold_nugget:['gold_ingot'],blaze_rod:['stick',0xffb52e],breeze_rod:['stick',0xa8c0f0],pumpkin_seeds:['wheat_seeds',0xe8dcb0],melon_seeds:['wheat_seeds',0x4a3a2c],torchflower_seeds:['wheat_seeds',0x7aa6a0],poisonous_potato:['potato',0xb0c050],tropical_fish:['cod',0xff9a3c],snowball:['clay_ball',0xf4fafb],fire_charge:['coal',0xe06a28],dried_kelp:['paper',0x4f5a34],glow_ink_sac:['coal',0x3fb8b0],ink_sac:['coal'],writable_book:['book'],enchanted_book:['book'],written_book:['book'],filled_map:['map'],empty_map:['map'],recovery_compass:['compass'],lodestone_compass:['compass']}
// 물건 이름 → 16×16 점들. 없는 물건은 null입니다.
function thing(name){
  const [metal,type]=name.split(/_(?=[a-z]+$)/),tool=THINGS.has(type)&&ALLOY[metal]!==undefined&&/^(pickaxe|axe|shovel|hoe|sword|spear|helmet|chestplate|leggings|boots)$/.test(type)
  const as=ALIAS[name],wood=name.match(/^(\w+?)_(boat|chest_boat|door)$/);let key=name,by=null,paint=null
  if(tool){key=type;by=rgb(ALLOY[metal])}else if(as)[key,paint]=as
  else if(wood&&!THINGS.has(name)&&!/trap/.test(name)&&WOOD[wood[1]]){key='oak_'+wood[2].replace('chest_','');paint=WOOD[wood[1]][0]}
  else if(/(^|_)bed$/.test(name)){key='bed';by=null}
  if(/torch$/.test(name)&&!/colored/.test(name))return draw(/soul/.test(name)?'torch%a0ffff':/redstone/.test(name)?'torch%ff7a5a':'torch')
  const p=THINGS.get(key);if(!p)return null
  const out=new Uint8Array(N*N*4),lum=c=>c[0]*.3+c[1]*.59+c[2]*.11,on=[...p.d].filter(c=>c!=='.').map(c=>lum(p.c[parseInt(c,36)])),mean=on.reduce((a,b)=>a+b,0)/on.length
  const bed=key==='bed'&&dye(name),ink=p.c.map(c=>{const grey=Math.max(...c)-Math.min(...c)<4;if(by&&grey)return c.map((v,i)=>Math.round(v*by[i]/255));if(bed&&c[0]>c[1]*1.6&&c[0]>c[2]*1.6)return rgb(bed).map(v=>Math.min(255,Math.round(v*c[0]/170)));return paint?rgb(paint).map(v=>Math.min(255,Math.round(v*(1+(lum(c)/mean-1)*.9)))):c})
  for(let i=0;i<N*N;i++)if(p.d[i]!=='.'){out.set(ink[parseInt(p.d[i],36)],i*4);out[i*4+3]=255}
  return out
}
// 봇 명령에는 받은 이름을 그대로 두고, 그림과 표시 이름만 정규화합니다.
export function pictureKey(id){
  const n=String(id).replace(/^minecraft:/,'')
  return ({reeds:'sugar_cane',sugar_canes:'sugar_cane',beef_raw:'beef',raw_beef:'beef',elytra_wings:'elytra',
    fireworks:'firework_rocket',fireworks_rocket:'firework_rocket',apple_golden:'golden_apple',
    totem:'totem_of_undying',wooden_door:'oak_door',flintandsteel:'flint_and_steel',
    wooden_planks:'oak_planks',speckled_melon:'glistering_melon_slice',brick_block:'bricks',
    slimeball:'slime_ball',fish:'cod',salmon_raw:'salmon',spider_eye_fermented:'fermented_spider_eye'})[n]
    ||n.replace(/^gold_(?=(?:pickaxe|axe|hoe|sword|spear|shovel|helmet|chestplate|leggings|boots)$)/,'golden_')
      .replace(/^wood_(?=(?:pickaxe|axe|hoe|sword|spear|shovel)$)/,'wooden_')
}
let now=OURS
export const art=()=>now
// 계산해 그린 한 가지 재료의 블록: 무늬 밝기를 되돌려 나눈 색이라 화면에서 평균이 게임 색과 같아집니다.
const even={}
export function shade(name,layer,up){
  const h=hue(name.split('#')[0],up);if(!h||/^(ore|lava|glass|tint|water|chest|craft|furnace|shelf|bloom|crop|sprout|torch|rail|ladder|blade|leaf|needle|bricks|hay)$/.test(LAYERS[layer]))return null
  const m=even[layer]??=(()=>{let v=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)v+=Math.min(1.275,paint[LAYERS[layer]](x,y)[0]);return v/N/N})()
  return rgb(parseInt(h,16)).map(q=>Math.min(255,Math.round(q/m)))
}
export const useArt=a=>{now=a||standard;stamps.clear()}
const LOOSE=/(boat|sign|ball|bucket|_dye|_seeds|nugget|shard|(?<!concrete_)powder|dust|_ingot|scrap|template|horse_armor|sherd|banner|spawn_egg|_arrow|bottle|potion|minecart|_book|_rod|_smithing.*|disc.*)$/
const thin=n=>{const b=look(n);return /^(cross|rows|plate)$/.test(b?.shape)||b?.link==='pane'||/(^|_)(ladder|torch|lever|waterlily|vine|web|chain|door)$|_door$|^(vine|web)$/.test(n)&&!/trapdoor/.test(n)}
// 블록으로 보일 물건인지. 납작한 것과 이름을 모르는 것은 아닙니다.
export const isBlock=id=>{const n=pictureKey(id);return !now.item(n)&&!LOOSE.test(n)&&!thin(n)&&!!look(n)&&!!(now.faces(n)||hue(n))}
// 납작하게 보이는 물건의 점 목록: 입체로 세울 때와 가방에 그릴 때 함께 씁니다.
const stamps=new Map()
export function stamp(name){
  name=pictureKey(name)
  if(stamps.has(name))return stamps.get(name)
  let p=now.item(name),by=[255,255,255],out=null
  if(!p&&!LOOSE.test(name)&&thin(name)){const f=now.faces(name)?.[0];if(f){p=now.tile(f[0]);by=f[1]}}
  if(p){const dots=[];for(let i=0;i<N*N;i++)if(p[i*4+3]>127)dots.push([i%N,i>>4,[0,1,2].map(j=>Math.round(p[i*4+j]*by[j]/255))]);if(dots.length)out={w:N,h:N,dots}}
  stamps.set(name,out);return out
}
// 가방에 그릴 그림. 모르는 물건은 null입니다.
export function itemIcon(name,size){
  name=pictureKey(name)
  const p=stamp(name);if(!p)return isBlock(name)?blockIcon(name,size):null
  const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=N
  for(const [x,y,q] of p.dots){g.fillStyle='rgb('+q.join()+')';g.fillRect(x,y,1,1)}
  return c
}
// 내 게임 그림 ------------------------------------------------------------------
// 사용자가 고른 리소스팩(.mcpack, .zip)에서 블록과 물건 그림만 꺼내 16×16으로 맞춥니다. 이 브라우저 안(IndexedDB)에만 두고 어디로도 보내지 않습니다.
const le=(b,i,n)=>{let v=0;for(let k=n-1;k>=0;k--)v=v*256+b[i+k];return v}
// 작은 파일이 수천 개라서 하나씩 스트림을 열지 않고 그 자리에서 풉니다(RFC 1951). 풀린 크기는 미리 압니다.
const ORDER=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]
const branch=lens=>{const n=new Uint16Array(16),at=new Uint16Array(17),sym=new Uint16Array(lens.length);for(const l of lens)n[l]++;n[0]=0;for(let i=1;i<16;i++)at[i+1]=at[i]+n[i];lens.forEach((l,i)=>{if(l)sym[at[l]++]=i});return {n,sym}}
let plainTrees
function inflate(b,size){
  const o=new Uint8Array(size),broken=()=>{throw Error('압축이 손상되었습니다')};let p=0,bit=0,hold=0,w=0,last=0
  const take=n=>{while(bit<n){if(p>=b.length)broken();hold|=b[p++]<<bit;bit+=8}const v=hold&(1<<n)-1;hold>>>=n;bit-=n;return v}
  const read=t=>{let code=0,first=0,index=0;for(let l=1;l<16;l++){if(!bit){if(p>=b.length)broken();hold=b[p++];bit=8}code|=hold&1;hold>>>=1;bit--;const c=t.n[l];if(code-c<first)return t.sym[index+code-first];index+=c;first=first+c<<1;code<<=1}broken()}
  while(!last){
    last=take(1);const kind=take(2);let lit,dist
    if(kind===0){hold=bit=0;const n=b[p]|b[p+1]<<8;p+=4;o.set(b.subarray(p,p+n),w);p+=n;w+=n;continue}
    if(kind===1)[lit,dist]=plainTrees??=[branch(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8)),branch(Array(30).fill(5))]
    else if(kind===2){
      const a=take(5)+257,d=take(5)+1,c=take(4)+4,l=Array(19).fill(0),q=[];for(let i=0;i<c;i++)l[ORDER[i]]=take(3);const t=branch(l)
      while(q.length<a+d){const s=read(t);if(s<16)q.push(s);else{const v=s===16?q.at(-1):0,n=s===16?3+take(2):s===17?3+take(3):11+take(7);for(let i=0;i<n;i++)q.push(v)}}
      lit=branch(q.slice(0,a));dist=branch(q.slice(a,a+d))
    }else broken()
    for(;;){const s=read(lit);if(s<256)o[w++]=s;else if(s===256)break;else{const n=LB[s-257]+take(LX[s-257]),k=read(dist),d=DB[k]+take(DX[k]);if(w+n>size)broken();for(let i=0;i<n;i++,w++)o[w]=o[w-d]}}
  }
  return o
}
async function unzip(file){
  const cut=async(a,n)=>new Uint8Array(await file.slice(a,a+n).arrayBuffer()),far=Math.max(0,file.size-66000),tail=await cut(far,66000);let e=tail.length-22
  while(e>=0&&le(tail,e,4)!==0x06054b50)e--
  if(e<0)throw Error('압축 파일을 읽지 못했습니다. .mcpack 또는 .zip 파일을 골라 주세요')
  let size=le(tail,e+12,4),at=le(tail,e+16,4)
  if(at===0xffffffff&&e>=20&&le(tail,e-20,4)===0x07064b50){const r=await cut(le(tail,e-12,6),56);size=le(r,40,6);at=le(r,48,6)} // 아주 큰 압축 파일
  const dir=await cut(at,size),list=[],text=new TextDecoder()
  for(let p=0;p+46<=dir.length&&le(dir,p,4)===0x02014b50;){const n=le(dir,p+28,2);list.push({name:text.decode(dir.subarray(p+46,p+46+n)).replaceAll('\\','/'),way:le(dir,p+10,2),packed:le(dir,p+20,4),size:le(dir,p+24,4),at:le(dir,p+42,4)});p+=46+n+le(dir,p+30,2)+le(dir,p+32,2)}
  // from은 이미 읽어 둔 조각과 그 시작 자리입니다. 없으면 그 파일만 읽습니다.
  const open=(f,[b,at])=>{const p=f.at-at,d=b.subarray(p+30+le(b,p+26,2)+le(b,p+28,2)).subarray(0,f.packed);if(f.way===0)return d;if(f.way!==8)throw Error('풀 수 없는 압축 방식입니다');return inflate(d,f.size)}
  return {list,open,near:async f=>[await cut(f.at,f.packed+70000),f.at],read:async(a,b)=>[await cut(a,b-a),a]}
}
function png(b){
  const be=i=>(b[i]<<24|b[i+1]<<16|b[i+2]<<8|b[i+3])>>>0;if(be(0)!==0x89504e47)return null
  const w=be(16),h=be(20),deep=b[24],type=b[25],n={0:1,2:3,3:1,4:2,6:4}[type],parts=[];let pal,clear;if(b[28]||!n||w*h>2**24)return null
  for(let p=8;p+12<=b.length;){const m=be(p),k=be(p+4),d=b.subarray(p+8,p+8+m);if(k===0x504c5445)pal=d;else if(k===0x74524e53)clear=d;else if(k===0x49444154)parts.push(d);p+=12+m}
  const bits=n*deep,step=Math.max(1,bits>>3),row=Math.ceil(w*bits/8),all=new Uint8Array(parts.reduce((a,d)=>a+d.length,0));let end=0;for(const d of parts){all.set(d,end);end+=d.length}
  const raw=inflate(all.subarray(2),h*(row+1)),o=new Uint8Array(w*h*4),line=new Uint8Array(row),old=new Uint8Array(row),top=(1<<Math.min(deep,8))-1
  for(let y=0;y<h;y++){
    const f=raw[y*(row+1)];for(let i=0;i<row;i++){const v=raw[y*(row+1)+1+i],a=i>=step?line[i-step]:0,u=old[i],c=i>=step?old[i-step]:0;let q=0
      if(f===1)q=a;else if(f===2)q=u;else if(f===3)q=a+u>>1;else if(f===4){const t=a+u-c,x=Math.abs(t-a),z=Math.abs(t-u),r=Math.abs(t-c);q=x<=z&&x<=r?a:z<=r?u:c}
      line[i]=v+q&255}
    old.set(line)
    const get=(x,j)=>deep===8?line[x*n+j]:deep===16?line[(x*n+j)*2]:line[x*bits>>3]>>8-deep-(x*bits&7)&top
    for(let x=0;x<w;x++){const k=(y*w+x)*4,v=get(x,0)
      if(type===3){o[k]=pal[v*3];o[k+1]=pal[v*3+1];o[k+2]=pal[v*3+2];o[k+3]=clear&&v<clear.length?clear[v]:255}
      else if(n<3){o[k]=o[k+1]=o[k+2]=deep<8?v*255/top:v;o[k+3]=n===2?get(x,1):clear&&clear[deep===16?0:1]===v?0:255}
      else{o[k]=v;o[k+1]=get(x,1);o[k+2]=get(x,2);o[k+3]=n===4?get(x,3):clear&&clear[1]===v&&clear[3]===o[k+1]&&clear[5]===o[k+2]?0:255}}
  }
  return {w,h,d:o}
}
function tga(b){
  const kind=b[2],w=le(b,12,2),h=le(b,14,2),n=b[16]>>3,flip=!(b[17]&32),d=new Uint8Array(w*h*4);if(![2,3,10,11].includes(kind)||!w||!h||!n)return null
  let p=18+b[0]+(b[1]?le(b,5,2)*(b[7]+7>>3):0),i=0;const put=()=>{if(i>=w*h)return;const y=i/w|0,o=((flip?h-1-y:y)*w+i%w)*4,m=n>=3;d[o]=b[p+(m?2:0)];d[o+1]=b[p+(m?1:0)];d[o+2]=b[p];d[o+3]=n===4?b[p+3]:n===2?b[p+1]:255;i++}
  while(i<w*h&&p<b.length)if(kind<8){put();p+=n}else{const q=b[p++],m=(q&127)+1;for(let k=0;k<m;k++){put();if(!(q&128))p+=n}if(q&128)p+=n}
  return {w,h,d}
}
function fit16({w,h,d}){ // 움직이는 그림은 첫 장면만 쓰고, 큰 그림은 줄입니다.
  const s=Math.min(w,h),o=new Uint8Array(1024),k=s/16
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
    const c=[0,0,0,0,0,0,0],x0=Math.floor(x*k),y0=Math.floor(y*k),x1=Math.max(x0+1,Math.floor((x+1)*k)),y1=Math.max(y0+1,Math.floor((y+1)*k));let m=0
    for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){const q=(j*w+i)*4,a=d[q+3];for(let r=0;r<3;r++){c[r]+=d[q+r]*a;c[r+4]+=d[q+r]}c[3]+=a;m++}
    const q=(y*16+x)*4;for(let r=0;r<3;r++)o[q+r]=c[3]?c[r]/c[3]:c[r+4]/m;o[q+3]=c[3]/m
  }
  return o
}
const loosely=t=>JSON.parse(t.replace(/^\uFEFF/,'').replace(/^\s*\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'').replace(/,(\s*[}\]])/g,'$1'))
// 직접 선택한 아이템 PNG는 파일 이름을 아이템 ID로 사용합니다.
export async function readItemPngs(files){
  if(!files.length||files.length>2048)throw Error('아이템 PNG는 한 번에 1~2048개까지 고를 수 있습니다.')
  const names=[],seen=new Set(),px=new Uint8Array(files.length*1024)
  for(const f of files){
    const match=/^([a-z0-9_-]+)\.png$/i.exec(f.name)
    if(!match||f.size>4000000)throw Error('아이템 ID와 같은 이름의 PNG를 골라 주세요. 예: apple.png')
    const key='i/'+pictureKey(match[1].toLowerCase())
    if(seen.has(key))throw Error('아이템 이름이 중복됩니다. '+f.name)
    const data=new Uint8Array(await f.arrayBuffer()),view=new DataView(data.buffer)
    if(data.length<33||view.getUint32(16)>1024||view.getUint32(20)>8192)throw Error('그림 크기를 확인해 주세요. '+f.name)
    const image=png(data)
    if(!image||!image.w||!image.h||image.h%image.w)throw Error('정사각형 아이템 그림을 선택해 주세요. '+f.name)
    const tile=fit16(image)
    if(!tile.some((v,i)=>i%4===3&&v>127))throw Error('그림이 비어 있습니다. '+f.name)
    px.set(tile,names.length*1024);names.push(key);seen.add(key)
  }
  return {names,px}
}
export async function readPack(file,step=()=>{},inner=false){
  const zip=await unzip(file),pic=/^(.*?)(?:assets\/[^/]+\/)?textures\/(blocks?|items?|gui)\/(.+)\.(png|tga)$/i,roots=new Map()
  for(const f of zip.list){const m=f.name.match(pic);if(m&&f.size<4e6&&(!/^gui$/i.test(m[2])||m[3]==='container/inventory')){const r=roots.get(m[1])||[];r.push([(m[2][0].toLowerCase()+'/')+m[3].toLowerCase(),f]);roots.set(m[1],r)}}
  const [root,list]=[...roots].sort((a,b)=>b[1].length-a[1].length)[0]||[]
  if(!list){const f=!inner&&zip.list.find(f=>/\.(mcpack|zip)$/i.test(f.name));if(f)return readPack(new Blob([zip.open(f,await zip.near(f))]),step,true);throw Error('이 파일에는 블록, 아이템 또는 인벤토리 그림이 없습니다. 마인크래프트 리소스팩인지 확인해 주세요')}
  const text=async n=>{const f=zip.list.find(f=>f.name===root+n);if(f)try{return loosely(new TextDecoder().decode(zip.open(f,await zip.near(f))))}catch{}return null}
  let inventoryUI
  const items=(await text('textures/item_texture.json'))?.texture_data
  const blocks=await text('blocks.json'),terrain=(await text('textures/terrain_texture.json'))?.texture_data,seen=new Set(),todo=list.filter(([k])=>!seen.has(k)&&seen.add(k)).slice(0,6000).sort((a,b)=>a[1].at-b[1].at),names=[],tiles=[]
  for(let i=0;i<todo.length;){ // 붙어 있는 파일은 4MB씩 한 번에 읽습니다.
    const from=todo[i][1].at;let j=i,to=from;while(j<todo.length&&todo[j][1].at-from<4e6&&todo[j][1].at-to<3e5)to=Math.max(to,todo[j][1].at+todo[j++][1].packed)
    const chunk=await zip.read(from,to+70000)
    for(;i<j;i++){try{const b=zip.open(todo[i][1],chunk),t=/tga$/i.test(todo[i][1].name)?tga(b):png(b);if(!t||!t.w||!t.h)continue
      if(todo[i][0]==='g/container/inventory'){
        // 사용자가 제공한 Java 인벤토리 시트에서 기본 패널 범위만 남깁니다.
        const scale=t.w%256===0?t.w/256:t.w/176
        if(Number.isInteger(scale)&&scale>=1&&scale<=8&&t.h>=166*scale){
          const w=176*scale,h=166*scale,d=new Uint8ClampedArray(w*h*4)
          for(let y=0;y<h;y++)d.set(t.d.subarray(y*t.w*4,(y*t.w+w)*4),y*w*4)
          inventoryUI={w,h,d}
        }
      }else{names.push(todo[i][0]);tiles.push(fit16(t))}}catch{}if(i%150===149){step(i,todo.length);await new Promise(r=>setTimeout(r))}}
  }
  if(!tiles.length&&!inventoryUI)throw Error('이 파일의 그림을 읽지 못했습니다')
  const px=new Uint8Array(tiles.length*1024);tiles.forEach((t,i)=>px.set(t,i*1024))
  const path=e=>{const x=e?.textures??e;return (Array.isArray(x)?x:[x]).map(v=>String(v?.path??v??'').toLowerCase().replace(/^textures\/(blocks|items)\//,(_,k)=>k[0]+'/')).filter(Boolean)}
  const itemPaths=items&&Object.fromEntries(Object.entries(items).map(([k,v])=>[k.replace(/^minecraft:/,''),path(v)]))
  return {names,px,inventoryUI,itemPaths,blocks:blocks&&Object.fromEntries(Object.entries(blocks).filter(([,v])=>v?.textures).map(([k,v])=>[k.replace('minecraft:',''),v.textures])),terrain:terrain&&Object.fromEntries(Object.entries(terrain).map(([k,v])=>[k,path(v)]))}
}
const RENAMED={grass_block:'grass',sugar_cane:'reeds',bricks:'brick_block',oak_door:'wooden_door',lily_pad:'waterlily',dirt_path:'grass_path',cobweb:'web',terracotta:'hardened_clay',note_block:'noteblock',melon:'melon_block',stone_brick_wall:'stone_bricks'}
const JAVA={brick_block:'bricks',web:'cobweb',melon_block:'melon',reeds:'sugar_cane',waterlily:'lily_pad',noteblock:'note_block',deadbush:'dead_bush',hardened_clay:'terracotta',stone_stairs:'cobblestone',grass_path:'dirt_path',lit_pumpkin:'jack_o_lantern',snow_layer:'snow',golden_rail:'powered_rail',magma:'magma_block',normal_stone_stairs:'stone'}
const ODD={bow:'bow_standby',crossbow:'crossbow_standby',beetroot_seeds:'seeds_beetroot',wheat_seeds:'seeds_wheat',flint_and_steel:'flint_and_steel',lapis_lazuli:'dye_powder_blue',bone_meal:'dye_powder_white',cocoa_beans:'dye_powder_brown',ink_sac:'dye_powder_black',slime_ball:'slimeball',melon_slice:'melon',glistering_melon_slice:'melon_speckled',cod:'fish_raw',salmon:'fish_salmon_raw',tropical_fish:'fish_clownfish_raw',pufferfish:'fish_pufferfish_raw',cooked_cod:'fish_cooked',cooked_salmon:'fish_salmon_cooked',oak_door:'door_wood',wooden_door:'door_wood',sugar_cane:'reeds',glass_bottle:'potion_bottle_empty',firework_rocket:'fireworks',nautilus_shell:'nautilus',totem_of_undying:'totem',fishing_rod:'fishing_rod_uncast',oak_sign:'sign',dark_oak_boat:'boat_darkoak',enchanted_golden_apple:'apple_golden',muttonraw:'mutton_raw',filled_map:'map_filled'}
export class Pack{
  constructor(p){Object.assign(this,p);this.at=new Map(p.names.map((n,i)=>[n,i]));this.faced=new Map();this.held=new Map()}
  key(...names){for(const n of names)if(n&&this.at.has(n))return '>'+this.at.get(n);return null}
  // >번호 는 꾸러미의 그림, ~색 은 투명도를 가림막 삼아 색 입히기(잔디 옆면), 나머지는 우리 그림
  tile(k){
    if(k[0]!=='>')return draw(k)
    const [,i,by,over]=k.match(/^>(\d+)(?:~([0-9a-f]{6}))?(?:&(\d+))?$/),t=this.px.slice(i*1024,i*1024+1024);if(!by)return t
    const c=rgb(parseInt(by,16)),top=over&&this.px.subarray(over*1024,over*1024+1024)
    for(let q=0;q<1024;q+=4){const a=(top||t)[q+3]/255;for(let j=0;j<3;j++)t[q+j]=top?t[q+j]*(1-a)+top[q+j]*c[j]/255*a:t[q+j]*(1-a+a*c[j]/255);t[q+3]=255}
    return t
  }
  grey(k){let v=0,n=0;const i=k.slice(1)*1024;for(let q=i;q<i+1024;q+=4)if(this.px[q+3]>127){v+=Math.max(this.px[q],this.px[q+1],this.px[q+2])-Math.min(this.px[q],this.px[q+1],this.px[q+2]);n++}return n>0&&v/n<16}
  // 침대와 랜턴처럼 모양을 따로 만든 것은 우리 그림을 씁니다.
  faces(full){
    if(!this.faced.has(full)){const [n,t='']=full.split('#');let f=null;try{f=/(^|_)bed$|lantern$|campfire$|candle|frame$/.test(n)||/chest$/.test(n)&&t[1]?null:this.find(n,t)}catch{}this.faced.set(full,f)}
    return this.faced.get(full)||coat(full)
  }
  // 이름표가 가리키는 그림이 여러 장이면 자란 정도, 젖은 정도, 나무 종류로 고릅니다.
  path(k,n,t){
    const l=this.terrain[k];if(!l?.length)return null
    const w=/^(wooden|oak)_door$/.test(n)?'wood':n.match(/^(.+?)_(door|planks|log|leaves|sapling|fence|slab|stairs)/)?.[1],byWood=w&&l.length>1&&l.findIndex(p=>new RegExp('(^|[/_])'+w+'(_|$)').test(p)&&(w!=='oak'||!/dark_|pale_/.test(p)))
    const i=n==='wheat'?+t||0:/^(carrots|potatoes|beetroot)$/.test(n)?[0,0,1,1,2,2,2,3][+t]||0:n==='farmland'?t==='w'?0:1:byWood>0?byWood:0
    return this.key(l[Math.min(i,l.length-1)])
  }
  find(n,t){
    const turf=rgb(TURF),e=this.blocks&&this.terrain&&(this.blocks[n]??this.blocks[RENAMED[n]])
    const P=s=>e===undefined||e===null||!this.terrain?null:this.path(typeof e==='string'?e:e[s]??(/north|south|east|west/.test(s)?e.side??e.south:null)??e.side??e.up,n,t)
    const g=(...a)=>this.key(...a.map(k=>'b/'+k)),w=WOODS.find(w=>n.includes(w))||'oak',ow=w==='dark_oak'?'big_oak':w
    if(n==='flame'||/torch$/.test(n)){const soul=n==='flame'?t==='soul':/soul/.test(n),red=n==='flame'?t==='red':/redstone/.test(n),k=soul?g('soul_torch'):red?g('redstone_torch_on','redstone_torch'):g('torch_on','torch');return k&&one(k)}
    let up=P('up'),side=P('side'),down=P('down')
    if(/^(grass_block|grass)$/.test(n)){up=up||g('grass_block_top','grass_top');side=side||g('grass_block_side','grass_side');down=down||g('dirt');const over=g('grass_block_side_overlay');if(!up||!side||!down)return null
      return [[up,this.grey(up)?turf:WHITE],...Array(4).fill([this===standard?side:side+'~'+hex6(TURF)+(over?'&'+over.slice(1):''),WHITE]),[down,WHITE]]}
    if(/^(tall_grass|large_fern)$/.test(n)){const low=e?.down&&this.path(e.down,n,t)||g(n+'_bottom'),high=e?.up&&this.path(e.up,n,t)||g(n+'_top');return low&&high?[[low,turf],...Array(5).fill([high,turf])]:null}
    if(/_door$|^wooden_door$/.test(n)&&!/trap/.test(n)){const m=n==='wooden_door'?'oak_door':n,k=t.includes('2')?e?.side&&this.path(e.side,n,t)||g(m+'_top'):e?.down&&this.path(e.down,n,t)||g(m+'_bottom');return k&&one(k)}
    if(!up){ // 이름표가 없는 꾸러미는 파일 이름으로 짐작합니다.
      const m=JAVA[n]||RENAMED[n]||n.replace(/^lit_/,''),base=n.replace(/_(double_slab|slab|stairs|wall|fence_gate|fence|pressure_plate|button)$/,''),wood=base!==n&&WOODS.includes(base)||/^(fence_gate|wooden_)/.test(n)
      const all=wood||/_planks$/.test(n)?[w+'_planks','planks_'+ow]:/_leaves$/.test(n)?[n,'leaves_'+ow]:/_(wood|hyphae)$/.test(n)?[n.replace(/_(wood|hyphae)$/,/hyphae/.test(n)?'_stem':'_log'),'log_'+ow]:[]
      const flat={short_grass:['short_grass','grass','tallgrass'],wheat:['wheat_stage'+(+t||0),'wheat_stage_'+(+t||0)],carrots:['carrots_stage'+([0,0,1,1,2,2,2,3][+t]||0)],potatoes:['potatoes_stage'+([0,0,1,1,2,2,2,3][+t]||0)],farmland:[t==='w'?'farmland_moist':'farmland','farmland_'+(t==='w'?'wet':'dry')]}[n]||[]
      side=g(...all,...flat,...(JAVA[n]?[m]:[]),n+'_side',n,m+'_side',m,base,base+'s',/_log$/.test(n)?'log_'+ow:'',/_wool$/.test(n)?'wool_colored_'+n.replace('_wool',''):'')
      if(!side)return null
      up=g(n+'_top',...all,...flat,n+'_top',n+'_end',m+'_top',base+'_top',/_log$/.test(n)?'log_'+ow+'_top':'')||side;down=g(...all,n+'_bottom',m+'_bottom')||(n==='farmland'?g('dirt'):up)
      if(n==='farmland')side=g('dirt')||side
    }
    side=side||up;down=down||up
    if(/_(log|stem)$|^log|^hay_block$/.test(n)&&!/^(melon|pumpkin)/.test(n))return axis(up,side,t)
    if(/rail$/.test(n))return one(side)
    const front=typeof e==='object'&&e?Object.values(e).find(k=>/front|face/.test(k)):null,fk=front&&this.path(front,n,t)||(/furnace|smoker|chest|observer|dispenser|dropper|carved_pumpkin|beehive|bee_nest/.test(n)?g(n.replace(/^lit_/,'')+'_front'+(/^lit_/.test(n)?'_on':''),n+'_front'):null)
    if(fk){const plain=typeof e==='object'&&e?this.path(['north','west','east','south','side'].map(d=>e[d]).find(k=>k&&k!==front),n,t)||side:side;return faced(cap(up,plain,down),fk,t)}
    const tint=/_leaves$/.test(n)?this.grey(side)&&rgb({spruce:0x619961,birch:0x80a755,mangrove:0x92c648}[w]||LEAF):/^(short_grass|fern|bush)$/.test(n)?turf:/^vine/.test(n)?rgb(LEAF):/^(waterlily|lily_pad)$/.test(n)?rgb(0x208030):/^(flowing_)?water$/.test(n)?rgb(0x3f76e4):null,c=tint||WHITE
    const S=d=>typeof e==='object'&&e&&e[d]?P(d)||side:side
    return [[up,c],[S('south'),c],[S('north'),c],[S('east'),c],[S('west'),c],[down,c]]
  }
  item(name){
    if(!this.held.has(name)){
      const n=name.replace(/^wooden_(?=.*(axe|shovel|hoe|sword|spear)$)/,'wood_').replace(/^golden_(?=.*(axe|shovel|hoe|sword|spear|helmet|chestplate|leggings|boots)$)/,'gold_').replace('light_gray','silver'),a=n.split('_')
      const variants=[name,n,ODD[name],name==='enchanted_golden_apple'&&'golden_apple',name==='elytra'&&'elytra_normal',n==='clock'&&'clock_00',n==='compass'&&'compass_16',a.length>1&&[a.at(-1),...a.slice(0,-1)].join('_'),a.length>1&&[...a.slice(1),a[0]].join('_'),n+'_raw',n+'_item',n+'_standby',n+'_normal',n+'_empty',n+'_dust',n+'_00'].filter(Boolean)
      const k=this.key('i/'+name,...variants.flatMap(v=>this.itemPaths?.[v]||[]),...variants.map(v=>'i/'+v))
      this.held.set(name,k?this.tile(k):thing(name))
    }
    return this.held.get(name)
  }
}
// 고른 그림은 이 브라우저에만 남습니다.
const shelf=(mode,work)=>new Promise((ok,no)=>{const r=indexedDB.open('ppadabot-art',1);r.onupgradeneeded=()=>r.result.createObjectStore('art');r.onerror=()=>no(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction('art',mode),q=work(t.objectStore('art'));t.oncomplete=()=>{d.close();ok(q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}}})
// 기본 파일과 선택 리소스팩을 따로 보관합니다. 이전 버전의 pack 키도 그대로 읽습니다.
const standard=new Pack(pixelPack())
now=standard
export const basePack=()=>shelf('readonly',s=>s.get('base'))
export const keptPack=async()=>{try{return await shelf('readonly',s=>s.get('pack'))||await basePack()||null}catch{return null}}
export const keepPack=p=>shelf('readwrite',s=>{
  if(p?.base){s.put(p,'base');return s.delete('pack')}
  return p?s.put(p,'pack'):s.delete('pack')
})
export const clearBase=()=>shelf('readwrite',s=>s.delete('base'))
// 가방과 자원 칸에 쓰는 비스듬한 블록 그림. 풀, 꽃, 문처럼 납작한 것은 앞에서 본 그림 그대로입니다.
let tiles
export function blockIcon(name,size=32){
  const b=look(name),c=document.createElement('canvas'),g=c.getContext('2d'),F=now.faces(name),flat=/^(cross|rows|plate|link)$/.test(b?.shape)&&b.link!=='fence'&&b.link!=='wall'||/door$|ladder|torch$/.test(name)
  const pic=f=>{const p=f&&now.tile(f[0]);return p&&((x,y,k)=>{const i=(y*N+x)*4;return p[i+3]>127&&[0,1,2].map(j=>p[i+j]*f[1][j]/255*k)})}
  tiles??=sheet()
  const plain=(layer,c1,c2)=>(x,y,k)=>{const i=((layer*N+y)*N+x)*4,l=tiles[i]/200*k,m=tiles[i+1]/255;return tiles[i+3]>127&&[0,1,2].map(j=>(c1[j]*(1-m)+c2[j]*m)*l)}
  const own=[0,1,3].map(i=>pic(F?.[i])),[top,left,right]=own.every(Boolean)?own:[plain(b.tex[0],b.top||b.c1,b.top2||b.c2),plain(b.tex[1],b.c1,b.c2),plain(b.tex[1],b.c1,b.c2)],ink=q=>'rgb('+q.map(v=>Math.min(255,Math.round(v))).join()+')'
  if(flat){c.width=c.height=N;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=top(x,y,1);if(q){g.fillStyle=ink(q);g.fillRect(x,y,1,1)}}return c}
  c.width=c.height=size*2;const s=size*2/36
  const face=(pick,k,ax,ay,bx,by,ox,oy)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const q=pick(x,y,k);if(!q)continue
    g.fillStyle=ink(q);g.beginPath()
    const p=(u,v)=>[(ox+ax*u+bx*v)*s,(oy+ay*u+by*v)*s],e=.04
    g.moveTo(...p(x-e,y-e));g.lineTo(...p(x+1+e,y-e));g.lineTo(...p(x+1+e,y+1+e));g.lineTo(...p(x-e,y+1+e));g.fill()
  }}
  face(top,1.02,1,.5,-1,.5,18,1)
  face(left,.82,1,.5,0,1.08,2,9)
  face(right,.62,1,-.5,0,1.08,18,17)
  return c
}
