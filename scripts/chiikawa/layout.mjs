export const CELL=.82, STEP=.83, BASE=.34, CAP=.13, WIDTH=STEP*3, HEIGHT=BASE+3*CELL+CAP, DEPTH=.82;
export const bottom=BASE-HEIGHT/2;
export const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
export const offsets=[0,-1,1,-13,13];
export function arrange(catalog,products,hidden=[]){
 const ready=catalog.filter(p=>p.ready);
 const prior=[{key:0,id:'acrylic-0'},{key:1,id:'acrylic-1'},...ready.filter(p=>p.pendant),
  {art:0,img:'images/cat-badge-a-left.png'},{art:1,img:'images/cat-badge-a-right.png'},...ready.filter(p=>!p.pendant)]
  .filter(p=>!hidden.includes(p.id||p.img)).map(p=>({...p,original:true}));
 const front=[842,840,841,4017,109,6166,6170,6173,209,8717,8718];
 const stock=products.filter(p=>!front.includes(p.n));
 const first=stock.splice(0,Math.max(0,50-prior.length));
 return [...prior,...first,...front.map(n=>products.find(p=>p.n===n)).filter(Boolean),...stock];
}

export function layout(items){
 const cases=[];
 for(let i=0;i<items.length;i+=9)cases.push({items:items.slice(i,i+9)});
 // The two cabinets flanking the keyrings both start with the original badges.
 if(cases.length>3)cases.push(...cases.splice(2,1));
 cases.forEach((c,i)=>c.i=i);
 return cases;
}
export function neighbour(cases,current,offset){
 return cases[(current.i+offset%cases.length+cases.length)%cases.length];
}
export function slot(i){
 return {x:(i%3-1)*STEP,y:bottom+(2-Math.floor(i/3))*CELL};
}
export function itemAt(c,x,y){
 const col=Math.floor(x/STEP+1.5),row=2-Math.floor((y-bottom)/CELL);
 return col>=0&&col<3&&row>=0&&row<3?c.items[row*3+col]:null;
}

// Positions in the fixed camera's view plane. Recede along the viewing ray
// to keep identical physical dimensions on every cabinet.
export function framing(aspect){
 const width=Math.max((HEIGHT+.52)*aspect,3.96);
 const height=width/aspect;
 return {width,height,dist:height/(2*Math.tan(16*Math.PI/180))};
}
export function position(offset,view){
 const {width,height,dist}=view,sign=Math.sign(offset);
 const above=height>5.15,base=above?-.64:0;
 if(!offset)return {x:0,y:base,z:0};
 const rear=Math.abs(offset)===13;
 const margin=width/2-1.38;
 const gap=above?0:clamp((margin-.62)*.76,0,1.58);
 const scale=rear?(above?.42:clamp(gap/3.7,.155,.41)):.68;
 let x=rear?1.44+gap*.49:2.38+gap;
 let y=base-(1-scale)*.86;
 if(rear&&above){x=.85;y=base+2.49}
 if(rear&&!above&&gap<.64){x=1.69+gap*.34;y=1.05}
 return {x:sign*x/scale,y:y/scale,z:dist*(1-1/scale)};
}
