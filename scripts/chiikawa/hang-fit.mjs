import measured from './hang-measurements.mjs';
import {pendant} from './trim.mjs';
const limit=(x,a,b)=>Math.min(b,Math.max(a,x));
const ovalClips=new Set([95,96,97,175,176,177,659,678,679,694,1081,1788,1907,1908,2841,3668,3859,4071,4185,5014,5644,6154,6155,6598,6790,6791,7980,8526,9092,9657,9699,10056]);
const special=[7090,7091,7092,7107,7108,7109,8361];
export function hangFit(p){
 const n=p.n;
 if(!p.gear||p.triple||p.fitting||p.rescue||p.custom||p.addon||p.hang||[173,174,668,669,955,4894,4895,6297,9554,9555].includes(n)||(n>=8974&&n<=8983)||(n>=1500&&n<=1507))return p;
 const inRange=(a,b)=>n>=a&&n<=b;
 if([2905,3018,9821,8879].includes(n))return {...p,gear:{...p.gear,type:'none'}};
 let type=p.gear.type,tint=p.gear.tint,scale=p.gear.scale;
 const measurement=measured[n];
 let [x,y,l,r]=measurement||[...p.spot,scale,.247];
 const set=(kind,length=l,width=r,angle=0)=>({...p,spot:[x,y],gear:{type,tint,scale:length},hang:{kind,length,width,angle}});
 if(type==='loop'){
  if(n===3030){x=.504;y=.002;l=.485}
  if(n===3032){x=.5;y=.163;l=.366}
  if(n===3142){x=.5;y=.055;l=.159}
  return set('ribbon',l||.38);
 }
 if([10561,10562,10564].includes(n))return set('wire',.993,.342,.775);
 if(n===9657||n===9699){x=.28;y=.029;return set('snap',n===9657?.647:.57,.497,n===9657?2.155:1.88)}
 if(n===6154||n===6155)return set('snap',1.32,.454,-.688);
 if(n===4217){type='strap';return set('cord',.476)}
 if(n===659){type='hook';x=.5;y=.123;l=.285;}
 if(inRange(5964,5966)){tint=['#e9bc54','#7a92b3','#e6a5a1'][n-5964];return set('tape',[1.797,1.753,1.751][n-5964])}
 if(inRange(7259,7261)||n===7268){
  tint=n===7261?'#ee989f':n===7260?'#6ad2cd':'#e4b348';
  return set('braid',n===7268?3.29:n===7259?2.97:n===7260?1.66:4.3)
 }
 if(n===8361){x=.496;y=.092;return set('heart-chain',1.874,.25)}
 if(special.includes(n))return set('links');
 if((inRange(871,878)||inRange(5410,5412))&&p.detail){
   // Anchor both components to the actual centre of the metal post. The
   // companion tag is an independent shape, excluded from clasp width.
   const [left,top,w,h]=({
     871:[339,421,436,549],872:[314,471,462,502],873:[276,443,566,522],874:[286,488,487,482],
     875:[291,450,600,512],876:[268,473,568,517],877:[334,441,447,526],878:[309,484,479,483],
     5410:[275,477,559,553],5411:[276,441,548,576],5412:[272,478,566,542]
   })[n];
   const sushi=n>=5410,full=Math.max(w,h);
   x=(550-left)/w;y=n===871?.047:n===5411?.058:0;
   const len=top+y*h-(sushi?79:134),fitted=set('snap',len/h,(sushi?160:117)/len);
   const tagWidth=sushi?270:[330,370,355,369,330,322,343,365][n-871];
   const tagCenter=sushi?729:596+tagWidth/2;
   fitted.detail={...p.detail,at:[(tagCenter-left-w/2)/full,((sushi?372:303)-top)/full,tagWidth/full]};
   return fitted;
 }
 if(n===492){type='ball';tint='#f6b7bc';l=.27;r=.67}
 if(n===493)return {...p,spot:[.034,.012],gear:{type:'clip',scale:.69,tint:'#ffcf55'}};
 if(n===10476){type='ball';l=.355;r=.45;tint='#bfa171'}
 if(n===8960){x=.95;y=.049;l=1.04;r=.181}
 if([31,82].includes(n))tint='#a4ce83';
 if([1205,5172,5173].includes(n))tint='#30282a';
 if(n===1789)tint='#ffc5cf';
 if(inRange(506,510))tint=['#8cc8cc','#27232f','#ed9a45','#b1c9ae','#c8adc9'][n-506];
 if(inRange(5499,5501)){tint=['#e6bc54','#78c3dc','#efa0ad'][n-5499];if(n===5499){x=.421;y=.108;l=.19;r=.37}}
 if(n===8154){x=.457;y=.008;l=.233;r=.31}
 if(n===10325){x=.504;y=.223;l=.404;r=.227}
 if(inRange(651,658)){x=[.462,.532,.531,.462,.535,.465,.445,.489][n-651];y=n===656?.009:.003;return set('links',l,.25)}
 if(n===8264||n===8908||n===9669||n===7980||inRange(7196,7198))tint='#dfba67';
 if(n===3859)tint='#f894be';
 if(n===8264) return {...p,gear:{type:'hook',scale:.42,tint}};
 if(ovalClips.has(n)||inRange(871,878)||inRange(1456,1463)||inRange(1550,1557)||inRange(2236,2243)||inRange(3310,3317)||inRange(3647,3650)||inRange(4444,4452)||inRange(4888,4893)||inRange(5001,5003)||inRange(5410,5412)||inRange(5606,5612)||inRange(6322,6325)||inRange(7196,7198)||inRange(7859,7861)||inRange(8145,8148)||inRange(8458,8460)||inRange(8778,8782)||inRange(9422,9427)||inRange(9882,9884)||inRange(9918,9920)||inRange(10347,10349)||inRange(10545,10547)){
  if(inRange(1550,1557)){
   x=.495;y=.008;
   const fitted=set('snap',n>=1556?.675:.621,.416,.467);
   if(p.detail)fitted.detail={...p.detail,at:[.244,-.205,.448]};
   return fitted;
  }
  if(inRange(3310,3317))l=.51;
  if(inRange(9918,9920))l=n===9918?.667:.716;
  if(inRange(9422,9427))l=1.56;
  if(n===4071)l=.504;
  if(n===1908||n===1907)l=.578;
  if(n===6598||n===8526||n===7980||n===10056)l=.599;
  if(n===1788)l=.336;
  if(n===3859)l=.643;
  if(n===5644)l=.43;
  if(n===1081)l=.71;
  return set('snap',limit(l||.568,.22,1.61),limit(r,.383,.535));
 }
 if(type==='ball'&&l&&!inRange(4014,4021)&&!inRange(10461,10466)){
  if([3015,3016,3017,3019,3020].includes(n)){x=.118;l=.79;r=.292}
  return set('oval',limit(l,.135,1.38),limit(r,.151,n===492?.65:.379))
 }
 return p;
}
export function buildHang(s,p){
 const {T,mat,group,add,tube,ring,sleeve,plate}=s;
 const n=p.n,{kind,length,width,angle}=p.hang;
 const tau=2*Math.PI;
 const alloy=mat(p.gear.tint,.242,.635),gold=mat('#e8c478',.24,.65);
 group.userData.scale=length;
 group.name='fittings • '+kind;group.rotation.z=angle;
 const tab=mat(p.second,.83);
 function tor(name,m,x,y,r,d,ry=0){return ring(name,x,y,0,r,d,m,ry)}
 function rod(name,m,a,b,r){
  const v=new T.Vector3(...a),w=new T.Vector3(...b),u=v.clone().add(w).multiplyScalar(.5);
  const o=sleeve(name,...u.toArray(),r,v.distanceTo(w),m);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize());return o;
 }
 if(kind==='oval'||kind==='cord'){
  const radius=width*.5;
  const beadRadius=limit(.016+width*.023,.019,.025);
  const base=.042,cap=.962;
  const bot=base+radius*.88,top=cap-radius*.72;
  const lower=radius*(p.soft?.90:.73);
  const curve=new T.CatmullRomCurve3([[0,cap,0],[radius*.712,cap-.124*radius,0],[radius,top,.014],[radius*.99,.58,.023],[lower,bot,.026],[lower*.75,bot-.57*radius,.012],[0,base,0],[-lower*.75,bot-.57*radius,-.017],[-lower,bot,-.021],[-radius*.99,.58,-.011],[-radius,top,0],[-radius*.712,cap-.124*radius,0]].map(x=>new T.Vector3(...x)),true);
  if(n>=5161&&n<=5168)for(const v of curve.points)v.x*=.17+.85*Math.min(1,v.y*1.22);
  if(kind==='cord'){add('gold braided loop',new T.TubeGeometry(curve,102,.015,8,true),mat('#dec68c',.56));return group}
  add('wire core',new T.TubeGeometry(curve,120,.0071,6,true),alloy);
  const bead=new T.SphereGeometry(beadRadius,10,8);
  const frac=limit(radius*.625,.055,.099)/curve.getLength();
  const count=Math.round(curve.getLength()*(1-2*frac)/(beadRadius*2.50));
  for(let i=0;i<=count;i++){
   const v=curve.getPointAt(frac+(1-2*frac)*i/count);
   add('chain bead',bead,alloy,v.x,v.y,v.z);
  }
  const mid=curve.getPointAt(frac);
  rod('barrel coupler',alloy,[-mid.x,mid.y,0],[mid.x,mid.y,0],.028);
  for(const sign of [-1,1])tor('rolled crimp',alloy,sign*mid.x*.84,mid.y,.028,.0047,Math.PI/2);
  const m=p.soft?tab:alloy;
  tor('suspension loop',m,0,.008,.043,.011,1.045);
  if(n===8154){
   for(const sign of [-1,1])rod('joining pin',alloy,[0,.037,0],[sign*.143,-.026,0],.011);
  }else sleeve('loop base',0,-.01,0,.023,.067,m);
  const accessories=new T.Group();accessories.scale.setScalar(.71);accessories.position.y=.017;
  if(n!==5499&&n!==6806)pendant(accessories,p);
  if(n===5500||n===5501||n>=5455&&n<=5463){
   for(const o of accessories.children)if(o.isGroup){
    o.rotation.z=n>=5500?0:-.83;
    o.scale.set(n>=5500?1.96:1.62,n>=5500?1.44:1.42,1);
    o.position.x=width*.68;
    o.position.y=n>=5500?.74:1.047
   }
  }
  group.add(accessories);
 }else if(kind==='tape'||kind==='braid'){
  const braid=kind==='braid',stop=braid?.483:.82;
  const fiber=mat(p.gear.tint,.73);
  if(braid){
   tube('braided cord',[[0,stop,0],[-.008,.55,0],[-.04,.92,0],[-.027,.987,0],[.006,.994,0],[.023,.955,0],[.011,.571,0]],.0068,fiber,100,true);
   for(const dir of [-1,1]){
    const path=[];
    for(let i=0;i<=160;i++){
     const a=i*.748;
     path.push([Math.sin(a)*.007*dir,.112+(stop-.106)*i/160,Math.cos(a)*.007*dir])
    }
    tube('twisted thread',path,.008,fiber,182)
   }
   sleeve('ferrule',0,.104,0,.017,.052,gold);
   tor('lobster clasp',gold,0,.059,.027,.008).scale.y=1.41;
   tor('lower link',gold,0,.016,.017,.006,1.081)
  }else{
   add('leather strap',new T.BoxGeometry(.045,.748,.012),fiber,0,.451,0);
   for(const side of [-1,1])rod('edge seam',fiber,[side*.019,.083,.007],[side*.019,.819,.007],.0025);
   for(const y of [.09,.794])add('rivet',new T.SphereGeometry(.01,10,8),gold,0,y,.007);
   tor('jump ring',gold,0,.039,.053,.0065);
   tor('tape loop',gold,0,.838,.032,.007);
   sleeve('shaft',0,.884,0,.016,.037,gold);
   tor('lobster clip',gold,0,.942,.035,.008).scale.y=1.345;
   rod('lever',gold,[.026,.92,0],[.046,.913,0],.007)
  }
 }else if(kind==='ribbon'){
  const colors={518:'#82513e',519:'#f9f4e9',520:'#f1b3c1',3030:'#aac4df',3031:'#63b7c5',3032:'#bea5cf',3033:'#ffce3e',3034:'#ed5e46',3035:'#f3bdd5',3139:'#c6c5ba',3140:'#2a886e',3141:'#d3b9df',3142:'#f7d276',3143:'#1962a2',3144:'#9d3441'};
  const k=limit(.409/length,.93,1.81),c=mat(colors[n],.86);
  const top=.98-.485*k;
  const metal=new T.Group();group.add(metal);
  const oldCount=group.children.length;
  tor('tab swivel',gold,0,.093,.114,.015);
  sleeve('swivel',0,.198,0,.038,.071,gold);
  tube('arched clasp',[[-.074,.217,0],[-.086,.337,0],[-.065,.449,0],[0,.479,0],[.068,.449,0],[.085,.333,0],[.075,.218,0]],.016,gold,42);
  rod('clip foot',gold,[-.082,.217,0],[.082,.217,0],.022);
  tor('jump link',gold,.136,.107,.046,.011,1.012);
  tor('tag link',gold,.195,.111,.047,.009);
  const heart=new T.Shape();heart.moveTo(-.116,0);heart.bezierCurveTo(-.14,.094,-.033,.161,0,.072);heart.bezierCurveTo(.051,.165,.16,.081,.106,.001);heart.quadraticCurveTo(.085,-.056,0,-.113);heart.quadraticCurveTo(-.075,-.061,-.116,0);
  const tag=plate('gilded heart',heart,gold,-.014,.031,.007);tag.rotation.z=-.464;tag.position.set(.335,.104,-.007);
  for(const obj of group.children.slice(oldCount))metal.add(obj);
  metal.position.y=top;metal.scale.setScalar(k);
  add('woven ribbon',new T.BoxGeometry(.146*k,top+.074,.034*k),c,0,top*.5-.023);
  for(const side of [-1,1])rod('selvedge',c,[side*.065*k,-.011,.019*k],[side*.065*k,top,.019*k],.007*k);
 }else if(kind==='snap'){
  const r=width*.49,cy=.975-r;
  const bottom=cy-r*1.16;
  const pts=[[-r*.92,cy+.353*r,0],[-r*.658,cy+.766*r,0],[0,cy+r,0],[r*.714,cy+.7*r,0],[r,cy,0],[r*.711,cy-.742*r,0],[r*.317,bottom,0],[0,bottom-.018,0],[-r*.334,bottom,0],[-r*.641,cy-.792*r,0]];
  tube('round spring hook',pts,.025,alloy,65);
  rod('spring gate',alloy,pts[0],pts.at(-1),.014);
  tor('pivot bushing',alloy,pts.at(-1)[0],pts.at(-1)[1],.022,.009);
  const ringY=bottom-.072;
  tor('upper eye',alloy,0,ringY,.062,.015);
  tor('lower eye',alloy,0,.082,.063,.016,.74);
  const ctr=(.133+ringY-.06)*.5;
  const shaft=limit(ringY-.166,.056,.53);
  tor('swivel shaft',alloy,0,ctr,.047,.015).scale.y=shaft/.094;
  sleeve('swivel collar',0,ctr,0,.052,.049,alloy);
  if(n>=1550&&n<=1557)tor('leaf link',alloy,.123,.102,.09,.011).rotation.x=.781;
  if((n>=871&&n<=878)||(n>=5410&&n<=5412)){
   const sushi=n>=5410;
   const arm=tor('side tag • split loop',alloy,.103,sushi?.408:.185,.101,.013);
   arm.rotation.set(1.294,0,sushi?-.165:.231,'ZXY');
   arm.position.z=.016;
  }
  tor('jump ring',alloy,0,.001,.066,.012,-1.12);
  if(p.soft)sleeve('cloth tab',0,-.017,0,.03,.081,tab);
 }else if(kind==='wire'){
  const pts=[[0,0,0],[-.064,.087,.056],[-.166,.72,.062],[-.12,.909,.061],[0,.967,.059],[.118,.911,.051],[.162,.75,.048],[.082,.209,.024],[.047,.046,.003]];
  tube('tear drop wire clip',pts,.018,alloy,84,true);
  rod('spring barrel',alloy,[-.079,.184,.054],[-.143,.595,.058],.031);
  tor('edge grommet',alloy,0,.002,.059,.013);
 }else if(kind==='heart-chain'){
  // Individually orient the alternating links and leave an actual gap for
  // the detachable clasp, measured on the 1100px product photograph.
  const pt=(x,y,z=0)=>[(x-546)/633,(711-y)/633,z/633];
  const links=(pts,size,count)=>{
   const path=new T.CatmullRomCurve3(pts.map(([x,y])=>new T.Vector3(...pt(x,y))));
   for(let i=0;i<count;i++){
    const t=i/(count-1),v=path.getPointAt(t),d=path.getTangentAt(t);
    const obj=tor('curb chain link',gold,v.x,v.y,size/633,.00394);
    obj.scale.y=1.365;
    obj.rotation.set(0,i%2?.876:-.341,Math.atan2(-d.x,d.y)+(i%2?.327:-.193),'ZXY');
   }
  };
  links([[594,151],[575,108],[546,93],[509,110],[491,182],[499,299],[516,418],[536,493]],12.4,21);
  links([[601,341],[585,397],[556,478]],10.9,8);
  links([[542,567],[543,618],[546,680]],11,6);
  tor('keeper ring',gold,...pt(542,529).slice(0,2),.044,.0054);
  const rose=mat('#e84b44',.89);
  tor('thread loop',rose,...pt(546,707).slice(0,2),.015,.004).scale.y=1.52;
  const arc=(name,points,r)=>tube(name,points.map(([x,y,z])=>pt(x,y,z)),r/633,gold,44);
  arc('D-ring clasp bail',[[572,213],[572,177],[580,161],[599,156],[618,161],[624,179],[624,212],[572,213]],3.65);
  sleeve('swivel bearing',...pt(598,206),.038,.019,gold);
  sleeve('swivel axle',...pt(598,213),.013,.042,gold);
  const sh=new T.Shape([[586,222],[611,222],[625,279],[611,266],[592,266],[577,276]].map(([x,y])=>new T.Vector2(...pt(x,y).slice(0,2))));
  plate('clasp shoulder',sh,gold,-.011,.021,.002);
  arc('lobster claw',[[622,268],[628,307],[618,328],[594,333],[575,320],[571,297]],4.45);
  rod('hinged gate',gold,pt(579,269),pt(572,295),.0052);
  arc('thumb latch',[[620,262],[640,263],[644,270],[639,275],[625,274]],2.6);
  tor('rivet',gold,...pt(601,249).slice(0,2),.011,.0037).position.z=.013;
 }else if(kind==='links'){
  const left=n>=7107&&n<=7109?-1:1;
  const medal=n>=651&&n<=658;
  const start=n===7107?.026:n===7090?.095:medal?.049:.285;
  const scale=(1-start);
  const link=(v,angle,i,rx=.022,ry=.033,t=.0057)=>{
   const el=tor('interlocking oval link',gold,v.x,v.y,rx,t,0);
   el.scale.y=ry/rx;
   el.rotation.set(0,i%2?1.02:-.247,angle,'ZXY')
  }
  const bottom=start+.079*scale;
  const path=new T.CatmullRomCurve3([[0,bottom,0],[-.076*left*scale,start+.4*scale,0],[-.123*left*scale,start+.763*scale,0],[-.08*left*scale,start+.926*scale,0],[0,.979,0],[.105*left*scale,start+.926*scale,0],[.12*left*scale,start+.706*scale,0],[.076*left*scale,start+.405*scale,0]].map(a=>new T.Vector3(...a)),true);
  const count=2*Math.round(path.getLength()/.092);
  for(let i=0;i<count;i++){
   const v=path.getPointAt(i/count),d=path.getTangentAt(i/count);
   link(v,Math.atan2(-d.x,d.y),i)
  }
  tor('keeper ring',gold,0,start+.026*scale,.046*scale,.009);
  const ct=Math.max(2,Math.round(start/.031)+1);
  for(let i=0;i<ct;i++)link(new T.Vector3(0,start*i/ct,0),0,i,.014,.024,.0057);
  if(medal){
    const charm=new T.Group();group.add(charm);
    charm.scale.setScalar(.84);charm.position.set(.001,-.03,0);
    pendant(charm,p);
    return group;
  }
  const cy=start+.61*scale,cx=.106*left*scale;
  const loop=tor('spring latch',gold,cx,cy,.049*scale,.01,0);loop.scale.y=2.13;
  sleeve('connector',cx,cy+.124*scale,0,.022,.065*scale,gold);
 }
 return group;
}
