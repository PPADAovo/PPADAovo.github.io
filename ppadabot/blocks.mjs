// 블록의 모양과 무늬. 모든 무늬는 여기서 계산해 그린 것이며 게임의 원본 그림을 쓰지 않습니다.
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
  bed:(x,y)=>y<6?[.98,1,1]:[.92+hash(x,y,193)*.08,0,1]
}
export const LAYERS=Object.keys(paint)
const at=Object.fromEntries(LAYERS.map((k,i)=>[k,i]))
export function sheet(){ // 무늬를 한 묶음으로 만듭니다.
  const out=new Uint8Array(N*N*4*LAYERS.length)
  LAYERS.forEach((k,l)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){const [v,m,a]=paint[k](x,y),i=((l*N+y)*N+x)*4;out[i]=Math.min(255,v*200);out[i+1]=m*255;out[i+2]=0;out[i+3]=a*255}})
  return out
}
const rgb=h=>[h>>16,h>>8&255,h&255]
const WOOD={oak:[0xb08d57,0x6b5335,0x5a9a3c],spruce:[0x7d5c38,0x453019,0x3d6b46],birch:[0xcdbb83,0xdcd9cf,0x74a34a],jungle:[0xab7a52,0x5f4d25,0x419a2b],acacia:[0xb4653c,0x6d665e,0x6c962f],dark_oak:[0x51361c,0x382812,0x3f7a28],
  mangrove:[0x7c3d37,0x57402c,0x5f9430],cherry:[0xe3b3ab,0x42293a,0xf2b2cf],pale_oak:[0xe4dcd6,0x7a706b,0x76827a],bamboo:[0xcab456,0x84953c,0x6fa03a],crimson:[0x713c57,0x5c1c22,0x8c1a1a],warped:[0x3c8784,0x3b3f52,0x1a8080]}
const wood=n=>WOOD[Object.keys(WOOD).sort((a,b)=>b.length-a.length).find(k=>n.includes(k))]||WOOD.oak
const DYE={light_gray:0x9b9b93,light_blue:0x3fafd6,white:0xe8ebec,orange:0xee7a18,magenta:0xbb47b1,yellow:0xf6c62c,lime:0x72b81c,pink:0xec8fae,gray:0x42494d,cyan:0x168a92,purple:0x7a2caa,blue:0x373b9c,brown:0x72492a,green:0x566d1d,red:0xa12823,black:0x1a1b20}
const dye=n=>{const k=Object.keys(DYE).find(k=>n.startsWith(k+'_'));return k&&DYE[k]}
const ORE={coal:0x2f2f33,iron:0xdba98a,copper:0xd9744a,gold:0xf8d24a,redstone:0xe0200f,emerald:0x27cf63,lapis:0x2a52be,diamond:0x5de8e2,quartz:0xeee6dc}
const GRASS=0x76a855,DIRT=0x8b6446,STONE=0x8d8d8f,SLATE=0x55555c
const cube=(top,side,c1,c2=c1,more={})=>({shape:'cube',tex:[at[top],at[side]],c1:rgb(c1),c2:rgb(c2),solid:true,...more})
const same=(tex,c1,c2,more)=>cube(tex,tex,c1,c2,more)
const plant=(tex,c1,c2=c1,more={})=>({shape:'cross',tex:[at[tex],at[tex]],c1:rgb(c1),c2:rgb(c2),...more})
const part=(b,shape)=>({...b,shape,solid:false})
// 이름에 맞는 첫 규칙을 씁니다. 모르는 블록은 이름마다 조금씩 다른 돌로 보입니다.
const RULES=[
  [/^(air|cave_air|void_air|light_block.*|barrier|structure_void|moving_block|unknown)$/,()=>null],
  [/^(flowing_)?water$|bubble_column/,(n,t)=>({deep:t?+t:0,shape:'fluid',tex:[at.water,at.water],c1:rgb(0x3f76e4),c2:rgb(0x3f76e4),water:true})],
  [/^(flowing_)?lava$/,()=>({shape:'cube',tex:[at.lava,at.lava],c1:rgb(0xd9480f),c2:rgb(0xffd34d),solid:true,glow:1,light:12})],
  [/^(grass_block|grass)$/,()=>({...cube('turf','turfside',DIRT,GRASS),top:rgb(GRASS)})],
  [/^(podzol)$/,()=>({...cube('turf','turfside',DIRT,0x6e4c24),top:rgb(0x6e4c24)})],[/^mycelium$/,()=>({...cube('turf','turfside',DIRT,0x786a74),top:rgb(0x786a74)})],
  [/farmland/,(n,t)=>({...cube('furrow','soil',DIRT),top:rgb(t==='w'?0x523318:0x9a7148),shape:'low',solid:false})],[/^(grass_path|dirt_path)$/,()=>({...cube('soil','soil',0xa88a4c),shape:'low',solid:false})],
  [/^(dirt|coarse_dirt|dirt_with_roots|rooted_dirt)$/,()=>same('soil',DIRT)],[/^(packed_)?mud$/,()=>same('soil',0x4a4245)],[/^clay$/,()=>same('soft',0xa2a8b6)],
  [/(^|_)ore$/,n=>{const k=Object.keys(ORE).find(k=>n.includes(k))||'coal',nether=/nether|debris/.test(n);return same('ore',nether?0x7a3434:n.includes('deepslate')?SLATE:STONE,ORE[k],/redstone/.test(n)?{light:4}:{})}],
  [/^ancient_debris$/,()=>same('rings',0x7c5f55,0x5c4038)],
  [/^bedrock$/,()=>same('cobble',0x555558)],[/obsidian/,n=>same('slate',n.includes('crying')?0x3a1470:0x1d1530,0,{})],
  [/^(raw_)?(iron|gold|copper|diamond|emerald|lapis|redstone|netherite|coal)_block$|copper(_bulb|_grate)?$/,n=>same('tile',{iron:0xdedede,gold:0xf6d13d,copper:0xc06b4f,diamond:0x62ded8,emerald:0x2acb59,lapis:0x1f44a0,redstone:0xaf1a06,netherite:0x443f42,coal:0x1a1a1b}[Object.keys({iron:1,gold:1,copper:1,diamond:1,emerald:1,lapis:1,redstone:1,netherite:1,coal:1}).find(k=>n.includes(k))])],
  [/^(short_grass|tall_grass|tallgrass|fern|large_fern|short_dry_grass|tall_dry_grass|bush)$/,n=>plant('blade',/dry/.test(n)?0xc2a25a:/fern/.test(n)?0x5f9a45:0x7dbb55)],
  [/^(seagrass|kelp|tall_seagrass)/,()=>plant('blade',0x3f9a4a)],[/^deadbush$|^dead_bush$/,()=>plant('blade',0x9a7440)],[/^vine|hanging_roots|cave_vines|weeping|twisting|glow_lichen|sculk_vein/,()=>plant('blade',0x4c7d2c)],
  [/^(dandelion|yellow_flower|sunflower)$/,()=>plant('bloom',0xffe23d,0x4f8f35)],[/^(poppy|red_flower|rose_bush|red_tulip)$/,()=>plant('bloom',0xe23b2e,0x4f8f35)],[/^(cornflower|blue_orchid)$/,()=>plant('bloom',0x4f7fe8,0x4f8f35)],
  [/tulip|allium|azure_bluet|oxeye_daisy|lily_of_the_valley|lilac|peony|torchflower|pitcher|spore_blossom|eyeblossom|wither_rose|pink_petals|wildflowers|double_plant/,n=>plant('bloom',{o:0xf5a03c,a:0xb878e0,w:0xf2f2ea,l:0xf4f6f2,p:0xf1a7d5,t:0xf2f2ea}[n[0]]||0xf0b0d8,0x4f8f35)],
  [/_mushroom$/,n=>plant('bloom',n.startsWith('red')?0xd23b2a:0xa07a58,0xe8dcc8)],[/sapling|propagule|azalea$|flowering_azalea$/,()=>plant('blade',0x4f8f35)],
  [/^(wheat|carrots|potatoes|beetroot|melon_stem|pumpkin_stem|torchflower_crop|sweet_berry_bush|nether_wart)$/,(n,t)=>{const g=t===undefined?7:+t,ripe=g>=7;return {...plant(n==='wheat'?'crop':'sprout',n==='nether_wart'?0x9a2020:n==='wheat'&&ripe?0xb8953a:n==='wheat'&&g>4?0x8d9a35:0x3f8f2e,n==='wheat'?ripe?0xe3c25a:0x6aa83a:ripe?{carrots:0xf08a24,potatoes:0xd8b45a,beetroot:0xa8324a}[n]||0x7ac04a:0x6ac04a),shape:'rows',tall:n==='wheat'?.2+g*.115:.18+g*.07}}],
  [/^(reeds|sugar_cane|bamboo)$/,n=>({...plant('crop',0x8fc25a,0x9fd06a)})],
  [/torch$/,(n,t)=>({...plant('torch',/soul/.test(n)?0x9ff3f0:/redstone/.test(n)?0xff5a3a:0xffd75e,0x8a6a3c),shape:'boxes',boxes:[(([x,z,y])=>[7/16+x,y,7/16+z,9/16+x,y+10/16,9/16+z])({w:[-.36,0,.2],e:[.36,0,.2],n:[0,-.36,.2],s:[0,.36,.2]}[t]||[0,0,0])],light:/redstone/.test(n)?6:12,glow:1})],
  [/^(lantern|soul_lantern|campfire|soul_campfire|fire|soul_fire|candle)|_candle$/,n=>({...same('lava',/soul/.test(n)?0x2aa8a8:0xc86a1e,/soul/.test(n)?0x9ff3f0:0xffd34d),shape:'small',solid:false,light:12,glow:1})],
  [/rail$/,()=>({shape:'plate',tex:[at.rail,at.rail],c1:rgb(0xb9b9b9),c2:rgb(0x8a6239)})],[/^(redstone_wire|tripwire|string)/,()=>null],[/ladder/,(n,t)=>({...plant('ladder',0xa9824c),shape:'boxes',boxes:[{2:[0,0,.94,1,1,1],3:[0,0,0,1,1,.06],4:[.94,0,0,1,1,1],5:[0,0,0,.06,1,1]}[t]||[0,0,.94,1,1,1]]})],
  [/^snow_layer$/,(n,t)=>({shape:'boxes',boxes:[[0,0,0,1,(1+(+t||0))/8,1]],tex:[at.soft,at.soft],c1:rgb(0xf4fafb),c2:rgb(0xf4fafb)})],[/snow/,()=>same('soft',0xf2f8fa)],[/ice$/,n=>same('soft',n.includes('blue')?0x74a7f7:n.includes('packed')?0x8db3fa:0x9cc3fb)],
  [/_leaves(_flowered)?$/,n=>{const c=/azalea/.test(n)?0x5f8a34:wood(n)[2],t=/spruce/.test(n)?'needle':'leaf';return {...same(t,c),leaf:true,solid:false,shape:'leaves'}}],
  [/^stripped_|_stripped/,n=>cube('rings','plank',wood(n)[0],wood(n)[0])],
  [/_(log|stem)$|^log/,(n,t)=>({axis:t,...cube('rings',/birch/.test(n)?'birch':'bark',wood(n)[1],wood(n)[1]),top:rgb(wood(n)[0]),top2:rgb(wood(n)[1])})],
  [/_(wood|hyphae)$/,n=>same(/birch/.test(n)?'birch':'bark',wood(n)[1])],
  [/cactus/,()=>({...cube('cactus','cactus',0x5b8a35,0xdfe8c8),shape:'inset',solid:false})],[/^(pumpkin|carved_pumpkin|lit_pumpkin)$/,n=>same('gourd',0xd9801f,0,n.startsWith('lit')?{light:12}:{})],[/^melon(_block)?$/,()=>same('gourd',0x6f9a2a)],[/^hay_block$/,()=>same('hay',0xd8b32a,0xa5552a)],
  [/chest$|barrel|shulker_box/,(n,t)=>({front:t||'s',plain:at.plank,...same('chest',n.includes('ender')?0x22383a:n.includes('shulker')?0x8d6a8d:0xa8742e,0xd8d8d8),shape:'inset',solid:false})],
  [/crafting_table|cartography_table|fletching_table|smithing_table|loom/,()=>({...cube('craft','plank',0xb98a50,0x6f4a26)})],[/furnace|smoker|dispenser|dropper|observer|piston/,(n,t)=>({front:t||'s',plain:at.cobble,...cube('cobble','furnace',0x83837f,0xff9a3c),light:n.startsWith('lit')?10:0})],
  [/bookshelf/,()=>cube('plank','shelf',0xb08d57,0x9a4030)],[/(^|_)bed$/,n=>({...same('bed',dye(n)||0xa12823,0xf2efe6),shape:'boxes',boxes:[[0,.19,0,1,.56,1],[0,0,0,.19,.19,.19],[.81,0,0,1,.19,.19],[0,0,.81,.19,.19,1],[.81,0,.81,1,.19,1]],solid:false})],
  [/glass_pane$|iron_bars/,n=>{const c=dye(n);return {...same(/bars/.test(n)?'rail':c?'tint':'glass',/bars/.test(n)?0x8a8a8a:c||0xd8f0f4),solid:false,shape:'link',link:'pane'}}],
  [/glass$/,n=>{const c=dye(n);return {...same(c?'tint':'glass',c||0xd8f0f4),solid:false,shape:'cube',clear:true}}],
  [/fence_gate$/,(n,t)=>{if(n==='fence_gate')n='oak_planks';const a=/[ew]/.test(t||'')?0:1,r=(x0,y0,x1,y1)=>a?[x0,y0,.44,x1,y1,.56]:[.44,y0,x0,.56,y1,x1];return {...base(n),solid:false,shape:'boxes',boxes:[r(0,.31,.12,1),r(.88,.31,1,1),r(.12,.38,.88,.56),r(.12,.75,.88,.94),r(.44,.5,.56,.8)]}}],
  [/fence$/,n=>({...base(n),solid:false,shape:'link',link:'fence'})],[/_wall$/,n=>({...base(n),solid:false,shape:'link',link:'wall'})],
  [/chain|end_rod|lightning_rod|bell|grindstone|lectern|brewing_stand|flower_pot|skull|_head$|banner|_sign|pointed_dripstone/,n=>part(base(n),'post')],
  [/trapdoor$/,(n,t)=>({...base(n==='trapdoor'?'oak_planks':n),solid:false,shape:'boxes',boxes:[t?.[0]==='o'?[[.81,0,0,1,1,1],[0,0,0,.19,1,1],[0,0,.81,1,1,1],[0,0,0,1,1,.19]][+t[1]||0]:t==='t'?[0,.81,0,1,1,1]:[0,0,0,1,.19,1]]})],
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
  let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))>>>0
  return same('soft',mix(0x8d8d8f,[0x9a8a78,0x7a8a94,0x8a7a90,0x86907a][h%4],.6))
}
function mix(a,b,t){const x=rgb(a),y=rgb(b),c=x.map((v,i)=>Math.round(v+(y[i]-v)*t));return c[0]<<16|c[1]<<8|c[2]}
const known=new Map()
export function look(name){
  if(!known.has(name)){const [n,tag]=name.split('#');known.set(name,RULES.find(([r])=>r.test(n))[1](n,tag))}
  return known.get(name)
}
// 자원 칸에 쓰는 비스듬한 블록 그림
let tiles
export function blockIcon(name,size=32){
  tiles??=sheet()
  const b=look(name),c=document.createElement('canvas');c.width=c.height=size*2;const g=c.getContext('2d'),s=size*2/36
  const texel=(layer,x,y,c1,c2,k)=>{const i=((layer*N+y)*N+x)*4,l=tiles[i]/200*k,m=tiles[i+1]/255;return 'rgb('+[0,1,2].map(j=>Math.min(255,Math.round((c1[j]*(1-m)+c2[j]*m)*l))).join()+')'}
  const face=(layer,c1,c2,k,ax,ay,bx,by,ox,oy)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    g.fillStyle=texel(layer,x,y,c1,c2,k);g.beginPath()
    const p=(u,v)=>[(ox+ax*u+bx*v)*s,(oy+ay*u+by*v)*s],e=.04
    g.moveTo(...p(x-e,y-e));g.lineTo(...p(x+1+e,y-e));g.lineTo(...p(x+1+e,y+1+e));g.lineTo(...p(x-e,y+1+e));g.fill()
  }}
  face(b.tex[0],b.top||b.c1,b.top2||b.c2,1.05,1,.5,-1,.5,18,1)
  face(b.tex[1],b.c1,b.c2,.82,1,.5,0,1.08,2,9)
  face(b.tex[1],b.c1,b.c2,.62,1,-.5,0,1.08,18,17)
  return c
}
