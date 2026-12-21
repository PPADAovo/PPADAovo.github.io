// Cross-sections measured on the individual front views. X and Y are in
// source-image pixels. The unobserved rear curvature remains an estimate.
// Sample records are [height, left silhouette, right silhouette].
// Squared radii interpolate smoothly through the poles of each section.
const profiles={
  8717:{
    head:[[126,602,602],[135,484,706],[170,396,798],[225,310,889],[265,275,930],[315,252,957],[390,231,978],[453,228,980],[492,233,976],[542,239,971],[592,256,954],[642,290,924],[692,339,878],[717,372,840],[741,426,783],[758,498,723],[767,604,604]],
    trunk:[[650,604,604],[686,386,822],[716,360,846],[822,334,871],[917,327,880],[967,332,878],[1017,348,865],[1070,374,838],[1092,389,822],[1110,409,802],[1119,423,785],[1126,466,742],[1129,604,604]],
    ears:[[[46,357,357],[51,334,384],[67,317,410],[92,305,440],[142,286,490],[192,278,510],[231,276,478],[265,282,436],[310,357,357]],[[45,833,833],[51,805,859],[67,778,873],[92,741,886],[142,694,912],[192,680,918],[231,710,922],[265,771,912],[310,842,842]]]
  },
  8718:{
    head:[[105,585,585],[117,476,679],[147,407,757],[183,322,850],[233,274,903],[283,238,936],[333,212,960],[383,197,977],[433,192,984],[458,194,983],[483,193,982],[533,202,975],[583,218,956],[633,245,924],[683,291,871],[708,332,830],[735,411,764],[748,510,671],[751,586,586]],
    trunk:[[632,588,588],[665,342,841],[705,323,859],[820,303,878],[890,300,883],[958,305,880],[1008,318,867],[1060,347,833],[1090,374,807],[1109,396,782],[1118,413,764],[1124,452,724],[1127,588,588]]
  },
  6301:{
    head:[[437,602,602],[448,514,690],[480,440,770],[525,392,815],[570,367,840],[615,355,851],[652,353,852],[690,356,847],[735,378,828],[765,403,799],[785,430,772],[797,473,728],[804,527,681],[806,603,603]],
    trunk:[[709,601,601],[751,438,764],[792,425,778],[840,433,771],[870,447,755],[900,471,729],[920,500,702],[935,548,653],[939,600,600]]
  },
  6696:{
    head:[[222,334,334],[228,274,397],[244,229,442],[274,189,484],[304,168,503],[334,156,515],[364,150,520],[379,150,521],[409,153,517],[439,166,505],[454,177,494],[469,191,480],[478,206,463],[485,251,422],[488,334,334]],
    trunk:[[429,335,335],[457,214,457],[489,208,464],[514,210,461],[544,220,449],[574,243,426],[589,268,400],[598,304,366],[600,335,335]]
  }
};
function section(table,ratio){
  const ys=table.map(v=>v[0]),xs=table.map(v=>(v[1]+v[2])/2),areas=table.map(v=>((v[2]-v[1])/2)**2);
  const slopes=areas.slice(1).map((a,i)=>(a-areas[i])/(ys[i+1]-ys[i]));
  const gradients=ys.map((_,i)=>{
    const l=slopes[i-1]??slopes[0],r=slopes[i]??slopes.at(-1);
    return l*r<=0?0:2*l*r/(l+r)
  });
  return y=>{
    let i=0;
    while(i<ys.length-2&&ys[i+1]<y)i++;
    const d=ys[i+1]-ys[i],t=Math.min(1,Math.max(0,(y-ys[i])/d)),u=1-t;
    const r=Math.sqrt(Math.max(0,areas[i]*(1+2*t)*u*u+areas[i+1]*(1+2*u)*t*t+d*t*u*(u*gradients[i]-t*gradients[i+1])));
    return [u*xs[i]+t*xs[i+1],r,r*ratio];
  }
}
export function loft19(T,n,point,add,fabric,blue,depth){
  const data=profiles[n],hair=n===8717,plush=n>8000;
  // Loft circumferential rings. Register the crown seam to the blue-to-white
  // cloth boundary so that the V stays crisp on the rotating solid.
  function make(name,table,ratio,z,steps,count,cap=false,ear=false){
    const at=section(table,ratio),first=table[0][0],last=table.at(-1)[0];
    const coords=[],indices=[],tints=[],uv=[],tones=[];
    const panel=plush&&!ear,rose=new T.Color('#ecb3c3');
    // Cluster the nearest two columns around each quarter join. The
    // seam depression belongs to the cloth surface, including its top.
    function azimuth(j){
      const q=count/4,dist=j-Math.round(j/q)*q;
      const shift=panel&&Math.abs(dist)===1?dist*.68:0;
      return (j-shift)/count*Math.PI*2;
    }
    const edge=j=>{
      const angle=azimuth(j);
      // The blue V repeats across the rear, visible in the unboxed back view.
      let v=300;
      for(let i=0;i<5;i++){
        const [x,r]=at(v),f=Math.min(1,Math.abs(x+r*Math.sin(angle)-603)/357);
        v=334-118*(1-f)**2.17;
      }
      return v;
    };
    const seams=Array.from({length:count},(_,j)=>cap?edge(j):(first+last)/2);
    const lower=cap?Math.round(steps*.33):steps/2;
    const row=(k,j)=>k*count+(j+count)%count;
    for(let k=0;k<=steps;k++){
      for(let j=0;j<count;j++){
        const cut=seams[j],border=Math.acos(1-2*(cut-first)/(last-first));
        const a=k<=lower?k/lower*border:border+(Math.PI-border)*(k-lower)/(steps-lower);
        let y=first+(last-first)*(.5-.5*Math.cos(a));
        // The two side darts meet the vertical panel joins at cheek
        // height. Concentrate three rows here instead of painting a line.
        const sideJoin=hair?38:40, delta=k-sideJoin;
        const cheek=plush&&table===data.head?
          T.MathUtils.smoothstep(Math.abs(Math.sin(azimuth(j))),.682,.925):0;
        if(cheek&&Math.abs(delta)<2){
          const level=(hair?486:455)+4*Math.cos(azimuth(j))+2.6*Math.cos(azimuth(j)*6);
          y=T.MathUtils.lerp(y,level+delta*4.4,cheek);
        }
        if(cap&&k===lower)y+=.78*Math.sin(j*2.37)+.52*Math.sin(j*.824);
        const [x,r,d]=at(y);
        let theta=azimuth(j),dart=0;
        // The forehead darts descend from the ear roots towards the face.
        // Reparameterise each quadrant independently so the central seam
        // and the edge of the coloured crown keep their original anchors.
        const column=Math.min(j,count-j);
        if(plush&&table===data.head&&column<count/4){
          const smooth=T.MathUtils.smoothstep;
          const end=hair?23:29, start=hair?8:9, guide=hair?11:12;
          const fade=smooth(k,start-3,start+2)*(1-smooth(k,end-7,end));
          const offset=column-guide;
          const u=Math.min(theta,Math.PI*2-theta)*count/(Math.PI*2)-(Math.abs(offset)===1?.69*offset:0);
          const span=count/4;
          const centre=guide+(24.5-guide)*(1-smooth(k,start-3,end-4));
          if(column>0){
            const target=u<=guide?u*centre/guide:centre+(u-guide)*(span-centre)/(span-guide);
            theta=T.MathUtils.lerp(theta,(j>span?count-target:target)*Math.PI*2/count,1-smooth(k,end-4,end));
          }
          if(!offset)dart=fade;
        }
        // Let the upper body tuck into the head behind the chin. Keeping
        // a full-depth trunk here would cut a straight line across the face.
        const collar=table===data.trunk?1-T.MathUtils.smoothstep(y,first+(last-first)*(plush?.16:.20),first+(last-first)*(plush?.619:.48)):0;
        const u=Math.sin(theta),v=Math.cos(theta);
        let gather=0,tuck=0;
        if(panel){
          const face=table===data.head;
          const smooth=T.MathUtils.smoothstep;
          const side=Math.abs(v)<.001,centre=Math.abs(u)<.001;
          // The central face join is faint below the chin and in
          // the blue crown. The eye and smile area remains smooth.
          const join=face&&v>.99?Math.max(
            (hair?1:.3)*(1-smooth(y,cut-12,cut+14)),
            smooth(y,hair?603:571,hair?663:627)
          ):1;
          const vertical=(side||centre)?join:0;
          const cross=face&&delta===0?cheek:0;
          gather=Math.max(vertical,cross*1.46,dart*1.49,cap&&k===lower?1.75:0)*smooth(r,0,64);
          tuck=gather*2.15;
          // Soft contact shade at the tucked neck and around the arm roots.
          const collarShade=face?0:(hair?.17:.19)*(1-smooth(y,hair?731:719,hair?804:793));
          const rootShade=face?0:.108*Math.exp(-(((y-769)/78)**2)-(v/.26)**2);
          const shade=1-(face?.086:.033)*gather-collarShade-rootShade;
          // The blush is dye in the nap under the embroidery. Tint the
          // same panel so its edge and grazing highlights remain continuous.
          let tint=0;
          if(face&&v>0){
            const dx=(x+r*u-(hair?(u<0?382:823):(u<0?357:815)))/67;
            const dy=(y-(hair?(u<0?529:535):(u<0?487:492)))/32;
            tint=.89*Math.exp(-((dx*dx+dy*dy)**1.55));
          }
          const base=fabric.color.clone().lerp(rose,tint);
          tones.push(base.r*shade,base.g*shade,base.b*shade);
        }
        // Blend the lower stuffed sides into the circular footplate.
        const body=plush&&table===data.trunk;
        const radius=body?T.MathUtils.lerp(d,r,T.MathUtils.smoothstep(y,865,1115)):d;
        const tuckIn=body?.143+.15*Math.max(0,v):.16;
        // Let the soft hem drape towards the recessed base rather than
        // forming a second annular lip above it.
        const drape=body?(hair?6:12)*T.MathUtils.smoothstep(y,1025,1124):0;
        // The stuffed cover buckles slightly where it meets the head.
        const fold=body?Math.exp(-(((y-(hair?749:733))/39)**2))*(4.35+2.33*Math.sin(theta*23)+1.4*Math.sin(theta*14)):0;
        const welt=ear?1.92*Math.exp(-((v/.185)**2))*T.MathUtils.smoothstep(r,0,35):0;
        const pull=tuck+fold+welt;
        const val=point(x+(r-pull)*u,y+drape,z-9*collar+(radius-pull)*v*(1-tuckIn*collar));
        coords.push(...val);uv.push(j/count,1-k/steps);
        if(cap||ear){
          const blend=cap?Math.max(0,1-(y-first)/(cut-first))**.66:Math.max(0,1-(y-first)/(last-first))**2.1;
          const color=blue.color.clone().lerp(new T.Color(ear?'#9ed5ee':'#b7daef'),blend).multiplyScalar(1-.132*gather-.029*welt);
          if(ear)color.lerp(new T.Color('#196da4'),.63*T.MathUtils.smoothstep(y,93,205));
          tints.push(color.r,color.g,color.b);
        }
        if(k>0){
          const b=row(k,j),a=row(k-1,j),c=row(k-1,j+1),e=row(k,j+1);
          const face=[];
          if(k>1)face.push(a,b,c);
          if(k<steps)face.push(c,b,e);
          indices.push(...face);
        }
      }
    }
    const g=new T.BufferGeometry();
    const set=(geo,key,a,size=3)=>geo.setAttribute(key,new T.Float32BufferAttribute(a,size));
    set(g,'position',coords);set(g,'uv',uv,2);g.setIndex(indices);g.computeVertexNormals();
    for(let j=0;j<count;j++){
      g.attributes.normal.setXYZ(j,0,1,0);g.attributes.normal.setXYZ(row(steps,j),0,-1,0);
    }
    const dyed=fabric.clone();dyed.color.set('#ffffff');dyed.vertexColors=true;
    if(cap){
      // Separate front crown without duplicating any of its triangles.
      const split=(lower*2-1)*count*3;
      const crop=(start,end,lo,hi)=>{
        const part=new T.BufferGeometry();
        for(const [key,a] of Object.entries(g.attributes))set(part,key,a.array.slice(lo*a.itemSize,hi*a.itemSize),a.itemSize);
        part.setIndex(indices.slice(start,end).map(v=>v-lo));return part
      };
      const crown=crop(0,split,0,row(lower+1,0));set(crown,'color',tints.slice(0,row(lower+1,0)*3));
      add('blue velour • fitted crown',crown,dyed);
      const cheek=crop(split,indices.length,row(lower,0),row(steps+1,0));
      set(cheek,'color',tones.slice(row(lower,0)*3));add(name,cheek,dyed);
    }else{
      if(ear||panel)set(g,'color',ear?tints:tones);
      add(name,g,ear||panel?dyed:fabric);
    }
    return at;
  }
  const head=make(plush?'plush • shaped cheeks':'PVC • shaped cheeks',data.head,depth,0,76,112,hair);
  make(plush?'body • padded cover':'body • vinyl',data.trunk,plush?.893:.934,plush?-18:-7,plush?74:44,72);
  if(hair)for(const ear of data.ears)make('blue velour • tapered ear',ear,.515,-13,36,52,false,true);
  return head;
}
