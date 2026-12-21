import * as T from 'three';
import {keyData,originalArt} from './original-art.mjs';
const groups=new Map();
export async function original(item,compact,draw){
 let data;
 if(item.art!=null)data=[...originalArt[item.art],'black',[],1];
 else if(item.key!=null)data=keyData[item.key];
 else{
  const group=Math.floor(item.idx/16);
  if(!groups.has(group))groups.set(group,fetch('set-'+group+'.json?v=39fine').then(r=>{
   if(!r.ok)throw Error(r.status);return r.json();
  }).catch(e=>{groups.delete(group);throw e}));
  data=(await groups.get(group))[item.idx];
 }
 const key=item.key!=null||!!item.pendant;
 const body=makeRelief(T,data,key,compact,draw);
 if(!key&&!compact){
  const pt=backAnchor(T,body),m=new T.MeshStandardMaterial({color:0x9ba3ab,metalness:.87,roughness:.21});
  const post=new T.Mesh(new T.CylinderGeometry(.005,.005,.05,10),m);
  const clip=new T.Mesh(new T.CylinderGeometry(.04,.045,.028,20),m);
  post.rotation.x=clip.rotation.x=Math.PI/2;
  post.position.set(pt[0],pt[1],-.03);clip.position.set(pt[0],pt[1],-.055);
  body.add(post,clip);
 }
 return body;
}
function backAnchor(THREE,body){
 const plate=body.children[0];
 plate.updateMatrixWorld(true);
 const ray=new THREE.Raycaster(new THREE.Vector3(0,0,.1),new THREE.Vector3(0,0,-1));
 for(let r=0;r<.31;r+=.03){
   for(let j=0;j<(r?16:1);j++){
     const x=r*Math.sin(j*Math.PI/8),y=r*Math.cos(j*Math.PI/8);
     ray.ray.origin.set(x,y,.1);
     if(ray.intersectObject(plate).length)return [x,y];
   }
 }
 return [0,0];
}

function makeRelief(THREE,m,keyring,compact,draw){
 if(!m[5]&&keyring)m=[...m,null,[],3];
 const [w,h,outline,raised,image]=m,scale=.6/Math.max(w-8,h-8);
 const fine=[6,7,8,39,20,22,27,30,32,35,36].includes(m[7]);const body=new THREE.Group();
 function path(r){
  const pts=[];
  for(let i=0;i<r.length;i+=2)pts.push(new THREE.Vector2((r[i]-w/2)*scale,(h/2-r[i+1])*scale));
  if(compact||!m[6]||pts.length<6||m[7]===3||m[7]===17||m[7]===22)return pts;
  if([6,7,8,20,39].includes(m[7])&&pts.length>18)return pts.map((v,i)=>v.clone().multiplyScalar(.64).addScaledVector(pts[(i+pts.length-1)%pts.length],.18).addScaledVector(pts[(i+1)%pts.length],.18));return pts.flatMap((a,i)=>{const b=pts[(i+1)%pts.length],f=Math.min(.24,.0018/a.distanceTo(b));return [a.clone().lerp(b,f),b.clone().lerp(a,f)]});
 }
 function shapes(parts){return parts.map(part=>{
  const s=new THREE.Shape(path(part[0]));s.holes=part.slice(1).map(r=>new THREE.Path(path(r)));return s;
 })}
 const map=new THREE.TextureLoader().load((keyring&&!m[5]?'data:image/png;base64,':'data:image/webp;base64,')+image,draw);
 map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=12;
 const finish=keyring?'silver':m[5]||'black';
 const alloy=finish==='gold'?0xffc062:finish==='silver'?0xcdd7e1:0x61616a;
 const metal=new THREE.MeshStandardMaterial({color:new THREE.Color(alloy),metalness:.91,roughness:.22,envMapIntensity:1.15});
 const trim=new THREE.MeshPhysicalMaterial({map,metalness:finish==='black'?.65:.67,roughness:.235,envMapIntensity:1.12,clearcoat:.36,clearcoatRoughness:.16,toneMapped:false});
 const face=new THREE.MeshPhysicalMaterial({map,roughness:.26,metalness:.025,clearcoat:.65,clearcoatRoughness:.15,envMapIntensity:.57,toneMapped:false});
 const normalTex=new THREE.Texture();
 if(!compact&&!keyring&&m[6]&&typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');
  ctx.fillStyle='white';
  for(const part of raised){
   ctx.beginPath();
   for(const r of part){ctx.moveTo(r[0],r[1]);for(let j=2;j<r.length;j+=2)ctx.lineTo(r[j],r[j+1]);ctx.closePath()}
   ctx.fill('evenodd')
  }
  const soft=document.createElement('canvas');soft.width=w;soft.height=h;
  const sc=soft.getContext('2d');sc.filter='blur('+Math.max(1,Math.max(w,h)/240)+'px)';sc.drawImage(c,0,0);
  const d=sc.getImageData(0,0,w,h).data,result=ctx.createImageData(w,h),dst=result.data;
  for(let i=0;i<w*h;i++){
   const p=i*4,dx=((d[p-1]||0)-(d[p+7]||0))*.0032,dy=((d[p+w*4+3]||0)-(d[p-w*4+3]||0))*.0032;
   const k=127/Math.hypot(dx,dy,1);
   dst[p]=128+dx*k;dst[p+1]=128+dy*k;dst[p+2]=128+k;dst[p+3]=255;
  }
  ctx.putImageData(result,0,0);normalTex.image=c;normalTex.needsUpdate=true;
  face.normalScale.set(.23,.23);trim.normalScale.set(.29,.29);face.clearcoatNormalScale.set(.32,.32);trim.clearcoatNormalScale.set(.34,.34);face.normalMap=face.clearcoatNormalMap=trim.normalMap=trim.clearcoatNormalMap=normalTex;
 }
 function softbox(mat,amount){
  if(compact&&!keyring)return;
  mat.customProgramCacheKey=()=>String(amount)+String(!!m[7]);
  mat.onBeforeCompile=s=>{
  if(mat.map){
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
      vec2 dx=dFdx(vMapUv)*.92;
      vec2 dy=dFdy(vMapUv)*.92;
      vec3 center=texture2D(map,vMapUv,-.46).rgb;
      vec3 l=texture2D(map,vMapUv-dx,-.33).rgb;
      vec3 r=texture2D(map,vMapUv+dx,-.33).rgb;
      vec3 t=texture2D(map,vMapUv-dy,-.33).rgb;
      vec3 b=texture2D(map,vMapUv+dy,-.33).rgb;
      vec3 mn=min(min(l,r),min(t,b)),mx=max(max(l,r),max(t,b));
      vec3 contrast=mx-mn;
      vec3 gain=.85-.55*smoothstep(vec3(.12),vec3(.65),contrast);
      vec3 detail=clamp((center-(l+r+t+b)*.25)*gain,vec3(-.055),vec3(.055));
      vec3 rgb=clamp(center+detail,0.,1.);
      diffuseColor*=vec4(rgb,1.);
    #endif
   `);
  }

   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 V=normalize(vViewPosition);
     vec3 R=reflect(-V,normal);
     float band=dot(R,normalize(vec3(.92,-.29,.06)));
     float strip=exp(-pow(abs(band-.187)*24.,2.))*smoothstep(-.09,.21,R.y)
      +.65*exp(-pow(abs(band+.12)*34.,2.))*smoothstep(.04,.23,-R.y);
     float overhead=exp(-pow(abs(R.y-.164)*42.,2.))*smoothstep(-.08,.23,-R.x);
     float glint=(strip+.62*overhead)*${amount.toFixed(3)};
     float streak=exp(-pow(abs(R.y+.12*R.x-.075)*68.,2.))*smoothstep(.7,.94,abs(R.x));
     glint+=(${m[7]?"0.42":"1."})*streak*${amount.toFixed(3)};
     outgoingLight=mix(outgoingLight,diffuseColor.rgb,${mat.map&&mat!==face&&mat!==trim?"0.87":mat===face?'0.86':mat===trim?'0.73':'0.0'});
     if(${m[7]?'true':'false'}){
      float windowBand=exp(-pow(abs(dot(R,vec3(.08,.98,-.04))-.124)*29.,2.));
      glint+=.36*windowBand*(.08+.92*smoothstep(.25,.92,abs(R.x)))*${amount.toFixed(3)};
     }
     outgoingLight+=glint*mix(vec3(1.),diffuseColor.rgb,.23);
     #include <opaque_fragment>
   `);
  }
 }
 softbox(face,fine?.075:m[7]?.105:.15);softbox(trim,fine?.12:m[7]?.19:.4);softbox(metal,compact?.34:(m[7]?1.18:1.12));
 if(m[7]===20){face.roughness=.36;trim.envMapIntensity=.66}if(m[7]){metal.roughness=.19;metal.envMapIntensity=keyring?.78:1.45;if(keyring)metal.color.setHex(0x606975);trim.roughness=.145;face.clearcoat=.92;face.clearcoatRoughness=.095}
 if(compact&&!keyring){
  face.clearcoat=.24;face.clearcoatRoughness=.32;face.roughness=.42;
 }
 function slab(parts,z,depth,bevel,edge=metal,top=face){
  if(!parts.length)return;
  if(compact)bevel=0;
  const g=new THREE.ExtrudeGeometry(shapes(parts),{depth,bevelEnabled:!!bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3});
  const v=g.attributes.position,uv=g.attributes.uv;
  for(let j=0;j<v.count;j++)uv.setXY(j,v.getX(j)/(scale*w)+.5,v.getY(j)/(scale*h)+.5);
  if(!compact&&m[6]){
   const norms=g.attributes.normal, shared=new Map(), keys=[];
   for(let j=0;j<v.count;j++){
    if(Math.abs(norms.getZ(j))>.998)continue;
    const id=Math.round(v.getX(j)*1e6)+':'+Math.round(v.getY(j)*1e6)+':'+Math.round(v.getZ(j)*1e6);
    keys[j]=id;
    if(!shared.has(id))shared.set(id,new THREE.Vector3());
    shared.get(id).add(new THREE.Vector3().fromBufferAttribute(norms,j));
   }
   for(const n of shared.values())n.normalize();
   keys.forEach((id,j)=>{const n=shared.get(id);if(n.lengthSq()>.5)norms.setXYZ(j,n.x,n.y,n.z)});
  }
  const obj=new THREE.Mesh(g,[top,edge]);obj.position.z=z;body.add(obj);
 }
 if(keyring){
  const acrylic=new THREE.MeshPhysicalMaterial({color:0xcddfea,roughness:.14,clearcoat:1,transparent:true,opacity:.62});
  const clear=new THREE.MeshPhysicalMaterial({color:0xe5faff,roughness:.065,clearcoat:1,transparent:true,opacity:.062,depthWrite:false,side:THREE.DoubleSide});
  acrylic.color.setHex(0x506a77);acrylic.opacity=.54;acrylic.depthWrite=false;acrylic.side=THREE.DoubleSide;
  slab(outline,-.009,.018,.00115,acrylic,clear);
  body.children[0].name='Acrylic';body.children[0].renderOrder=10;
  const print=new THREE.MeshStandardMaterial({map,roughness:.49,metalness:0,side:THREE.DoubleSide,toneMapped:false,envMapIntensity:.3});
  if(compact)print.color.setScalar(.99);
  softbox(print,.026);
  if(m[7]===16){
   const base=print.onBeforeCompile;print.customProgramCacheKey=()=>'print16';
   print.onBeforeCompile=s=>{
    base(s);
    s.fragmentShader=s.fragmentShader.replace('vec3 rgb=clamp(center+detail,0.,1.);',`
    vec2 dd=vec2(1./640.,1./1181.);
    vec3 sum=center;float wt=1.;
    for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
      vec3 cc=texture2D(map,vMapUv+dd*vec2(float(i),float(j))).rgb;
      float k=1.-smoothstep(.14,.43,distance(center,cc));
      sum+=cc*k;wt+=k;
    }
    vec3 rgb=mix(sum/wt,clamp(center+detail*.4,0.,1.),smoothstep(.25,.64,length(contrast)));
    `);
   };
  }
  slab(m[8],-.00895,.00029,0,print,print);
  body.children[1].name='Print';
  const gloss=new THREE.MeshPhysicalMaterial({color:0xeafaff,roughness:.08,transparent:true,opacity:.042,clearcoat:1,depthWrite:false});
  softbox(gloss,1.1);
  slab(outline,.0104,.00035,0,acrylic,gloss);body.children[2].name='Clear coat';body.children[2].renderOrder=11;
  function tube(coords,r,angle=0,closed=true){
   const pts=coords.map(([x,y])=>new THREE.Vector3((x-w/2)*scale,(h/2-y)*scale,0));
   const center=pts.reduce((s,v)=>s.add(v),new THREE.Vector3()).divideScalar(pts.length);
   pts.forEach(p=>p.sub(center));
   const obj=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,closed),compact?28:64,r*scale,compact?6:12,closed),metal);
   obj.position.copy(center);obj.rotation.y=angle;body.add(obj)
  }
  function loop(cx,cy,rx,ry,r,a){tube(Array.from({length:24},(_,i)=>[cx+rx*Math.cos(i*Math.PI/12),cy+ry*Math.sin(i*Math.PI/12)]),r,a)}
  if(m[7]===3){
   const x=w===72?39:35;
   tube([[x-3,22],[x-8,11],[x-7,5],[x,2],[x+7,5],[x+8,12],[x+3,21]],1.12,0,false);
   loop(x,21,3.2,2.2,1);
   const y=h-8;
   for(let j=0;j<5;j++)loop(x,24+j*(y-95)/4,2.1,3.45,.72,j%2?1.03:-.28);
  }else if(m[7]===11){
   loop(218,64,53,53,5.5,.16);loop(240,138,15,33,5,-.55);
   tube([[307,13],[435,30],[465,73],[444,113],[397,121],[300,111]],6.1,0,false);
   const clasp=new THREE.Mesh(new THREE.BoxGeometry(50*scale,104*scale,14*scale),metal);
   clasp.position.set((303-w/2)*scale,(h/2-62)*scale,0);clasp.rotation.z=-.11;body.add(clasp);
   loop(273,64,13,21,5,.34);loop(296,97,8,8,3,0);
       }else if(m[7]===16||m[7]===17){
     metal.color.setHex(0xaab1bb);metal.envMapIntensity=1.18;metal.metalness=.81;metal.roughness=.19;
     metal.emissive.setHex(0x181a1e);metal.toneMapped=false;
     if(m[7]===17){
      loop(244,137,124,124,9.2,.04);
      for(let j=0;j<6;j++)loop(248,261+j*38,16,23,4.35,j%2===0?-.18:.91);
      loop(250,488,15,26,4.2,-.18);
     }else{
      tube([[117,147],[55,86],[46,52],[70,25],[117,11],[148,20],[224,90]],9,0,false);
      const plateShape=new THREE.Shape();
      plateShape.moveTo(-59*scale,-24*scale);plateShape.lineTo(59*scale,-24*scale);plateShape.lineTo(59*scale,24*scale);plateShape.lineTo(-59*scale,24*scale);plateShape.closePath();
      const clasp=new THREE.Mesh(new THREE.ExtrudeGeometry(plateShape,{depth:13*scale,bevelEnabled:true,bevelSize:6*scale,bevelThickness:5*scale,bevelSegments:5}),metal);
      clasp.position.set((181-w/2)*scale,(h/2-119)*scale,-6*scale);clasp.rotation.z=.42;body.add(clasp);
      const pin=new THREE.Mesh(new THREE.SphereGeometry(10*scale,24,16),metal);pin.scale.z=.5;pin.position.set((224-w/2)*scale,(h/2-101)*scale,13*scale);body.add(pin);
      loop(218,170,50,32,6,.31);loop(260,175,45,29,6,-.36);
      tube([[248,179],[199,218],[190,210],[210,191],[249,171]],5.5,0,true);
     }
}else if(m[7]===12){
   metal.color.setHex(0xc6cbd1);metal.envMapIntensity=.92;metal.metalness=.70;metal.roughness=.21;
   metal.emissive.setHex(0x23252a);metal.toneMapped=false;
   const polished=metal.clone();polished.metalness=.57;polished.roughness=.28;polished.color.setHex(0x9da4ac);
   polished.customProgramCacheKey=()=>'brushedSilver';
   polished.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float p=dot(normalize(vViewPosition),vec3(.82,.38,.03));
    float stripe=exp(-pow(abs(p+.023)*64.,2.))+.52*exp(-pow(abs(p-.031)*95.,2.));
    outgoingLight=outgoingLight*.64+vec3(.13,.146,.16)+stripe*.34;
    gl_FragColor=vec4(outgoingLight,diffuseColor.a);`)};

   tube([[229,154],[203,67],[212,24],[246,9],[288,11],[315,35],[342,131]],7.1,0,false);
   const rect=new THREE.Shape();
   rect.moveTo(-62*scale,-21*scale);rect.lineTo(62*scale,-21*scale);rect.lineTo(62*scale,21*scale);rect.lineTo(-62*scale,21*scale);rect.closePath();
   const bar=new THREE.Mesh(new THREE.ExtrudeGeometry(rect,{depth:12*scale,bevelEnabled:true,bevelSize:5*scale,bevelThickness:5*scale,bevelSegments:5}),polished);
   bar.geometry.translate(0,0,-6*scale);
   const screw=new THREE.Mesh(new THREE.SphereGeometry(11*scale,32,16),metal);
   screw.scale.z=.4;screw.position.set((334-w/2)*scale,(h/2-157)*scale,11*scale);body.add(screw);

   bar.position.set((288-w/2)*scale,(h/2-165)*scale,0);bar.rotation.z=.155;body.add(bar);
   loop(334,157,11,11,1.75,.1);body.children[body.children.length-1].position.z=12*scale;loop(293,213,30,20,6,-.25);
   loop(315,256,69,54,6.8,.12);loop(365,298,43,10,5.5,-.3);
  }else slab(raised,-.004,.011,.00145,metal,metal);

  body.userData.ph=(h-8)*scale;return body;
 }
 slab(outline,-.0055,.016,m[7]===20?.00135:m[6]&&finish==="black"?.00068:.00145);
 for(const [delta,parts] of compact?[]:m[6]||[])slab(parts,.011,delta,.00055,metal,face);
 if(!compact)slab(raised,.011,m[7]===22?.00125:m[7]===39?.00085:m[6] ? (fine?.00165:m[7]?.0023:finish==="black"?.0016:.0033):.004,m[6] ? (fine?.0002:m[7]?.00032:finish==="black"?.00024:.00047):.0003,metal,trim);
 const back=new THREE.Mesh(new THREE.ShapeGeometry(shapes(outline)),metal);
 back.position.z=-.0071;back.material.side=THREE.DoubleSide;body.add(back);
 if(m[6]&&finish==='black')for(const item of body.children){item.scale.z=m[7]?.86:.66;item.position.z=(item.position.z+.007)*item.scale.z-.007}
 if(m[6]&&finish==='silver'){
  const dome=new THREE.SphereGeometry(1,64,24,0,Math.PI*2,0,Math.PI/2);
  dome.rotateX(Math.PI/2);
  const glass=new THREE.MeshPhysicalMaterial({color:0xbad7ff,transparent:true,opacity:.045,roughness:.11,metalness:.1,clearcoat:1,depthWrite:false});
  softbox(glass,2.8);
  const visor=new THREE.Mesh(dome,glass);visor.scale.set(.208,.166,.035);visor.position.set(0,-.009,.015);body.add(visor)
 }
 body.userData.ph=(h-8)*scale;
 return body;
}
