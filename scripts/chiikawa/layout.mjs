export const SIDE=5, CAPACITY=SIDE*SIDE, CELL=.82, STEP=.83, BASE=.34, CAP=.13;
export const WIDTH=STEP*SIDE, HEIGHT=BASE+SIDE*CELL+CAP, DEPTH=.82, bottom=BASE-HEIGHT/2;
export const COLS=9, SPACING=9.8, ROW_GAP=15.7;
export const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));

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

// Number each row from the middle out, keeping the keyrings at the front.
export function layout(items){
 const cases=[];
 for(let i=0;i*CAPACITY<items.length;i++){
  // The nearest rear pair contains the remaining badges and the soft toys.
  const index=({1:11,11:1,2:9,9:2})[i]??i;
  const k=index%COLS,col=k%2?Math.ceil(k/2):-Math.floor(k/2),row=Math.floor(index/COLS);
  cases.push({i,col,row,x:col*SPACING,y:0,z:-row*ROW_GAP,
   items:items.slice(i*CAPACITY,(i+1)*CAPACITY)});
 }
 return cases;
}
export function neighbour(cases,current,dx,dz){
 return cases.find(c=>c.col===current.col+dx&&c.row===current.row+dz);
}
export function slot(i){
 return {x:(i%SIDE-(SIDE-1)/2)*STEP,y:bottom+(SIDE-1-Math.floor(i/SIDE))*CELL};
}
export function itemAt(c,x,y){
 const col=Math.floor(x/STEP+SIDE/2),row=SIDE-1-Math.floor((y-bottom)/CELL);
 return col>=0&&col<SIDE&&row>=0&&row<SIDE?c.items[row*SIDE+col]:null;
}
// Horizontal browsing visits every cabinet, including the partial last row.
export function adjacent(cases,current,direction){
 if(direction==='left'||direction==='right'){
  const step=direction==='left'?-1:1;
  return cases[(current.i+step+cases.length)%cases.length];
 }
 if(direction==='up'||direction==='down'){
  return neighbour(cases,current,0,direction==='up'?1:-1);
 }
}
