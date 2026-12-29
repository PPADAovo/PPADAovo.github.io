// 미리보기와 봇이 같은 순서로 나눈다. 원은 원래 경계 안의 칸만 쓴다.
import {painted} from './brush.mjs?v=4e5f7f2e8d'
const families=[['밀','감자','당근','비트'],['호박','수박'],['사탕수수'],['대나무']]
export const cropNames=families.flat()
export const groupsOf=names=>families.map(group=>group.filter(k=>names.includes(k))).filter(group=>group.length)
export function bands([x,z,u,v],groups){
  const alongX=u-x>=v-z,start=alongX?x:z,width=(alongX?u-x:v-z)+1
  return groups.map((names,i)=>{
    const lo=start+Math.round(width*i/groups.length),hi=start+Math.round(width*(i+1)/groups.length)-1
    return {names,b:alongX?[lo,z,hi,v]:[x,lo,u,hi]}
  })
}
export function fits({names,b:[x,z,u,v]},circle,mask){
  const [cx,cz,r]=circle||[]
  const min=names[0]==='대나무'?1:names[0]==='사탕수수'?2:Math.max(4,names.length+1)
  let n=0
  for(let a=x;a<=u;a++)for(let b=z;b<=v;b++){
    if(painted(mask,a,b)&&(!circle||Math.hypot(a-cx,b-cz)<=r+.5)&&++n>=min)return true
  }
  return false
}
