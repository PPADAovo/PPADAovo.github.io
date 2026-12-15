// Rear-facing depth field of the fixed bridges and their fittings, in
// millimetres. The moving rotor, train and escapement are excluded. Their
// shadows still come from the light, without leaving ghost images here.
const size=768, span=32;
export function plateHeights(T,watch) {
  const height=new Float32Array(size*size);
  const movement=watch.root.getObjectByName('movement');
  movement.updateWorldMatrix(true,true);
  const transform=new T.Matrix4();
  const p=new T.Vector3();
  for(const {id,node,structural,category} of watch.parts) {
    if(id==='winding-rocker')continue;
    if(!structural&&!/^(?:bridge-screw-|ring-screw-|automatic-cover-screw-|balance-bridge-adjuster|shock-setting-1|paraflex-1|crown-keeper|.*-chaton)/.test(id))continue;
    if(!['bridges','automatic'].includes(category))continue;
    const {attributes:{position},index}=node.geometry;
    transform.identity();
    for(let ancestor=node;ancestor!==movement;ancestor=ancestor.parent)
      transform.premultiply(ancestor.matrix);
    const points=new Float32Array(3*position.count);
    for(let i=0;i<position.count;i++){
      p.fromBufferAttribute(position,i).applyMatrix4(transform);
      points[i*3]=(p.x/span+.5)*size-.5;
      points[i*3+1]=(p.y/span+.5)*size-.5;
      points[i*3+2]=-p.z;
    }
    const len=index?index.count:position.count;
    for(let i=0;i<len;i+=3){
      const a=3*(index?index.getX(i):i),b=3*(index?index.getX(i+1):i+1),c=3*(index?index.getX(i+2):i+2);
      const x=points[a],y=points[a+1],z=points[a+2];
      const bx=points[b]-x,by=points[b+1]-y,cx=points[c]-x,cy=points[c+1]-y;
      const det=bx*cy-cx*by;
      if(det>=-1e-6)continue;
      const lowX=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),highX=Math.min(size-1,Math.floor(x+Math.max(0,bx,cx)));
      const lowY=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),highY=Math.min(size-1,Math.floor(y+Math.max(0,by,cy)));
      for(let row=lowY;row<=highY;row++)for(let col=lowX;col<=highX;col++){
        const u=((col-x)*cy-(row-y)*cx)/det,v=((row-y)*bx-(col-x)*by)/det;
        if(u<0||v<0||u+v>1)continue;
        const loc=row*size+col;
        height[loc]=Math.max(height[loc],z+(points[b+2]-z)*u+(points[c+2]-z)*v);
      }
    }
  }
  // Store the highest neighbouring surface in four quadrants. Weight
  // nearby edges more than remote walls to keep the contacts soft.
  const result=new Uint8Array(size*size*4);
  for(let k=0;k<32;k++){
    const angle=(k+.5)*Math.PI/16,dx=Math.cos(angle),dy=Math.sin(angle);
    for(const distance of [2,6,13,26]){
      const gap=distance*.017,offset=Math.round(dy*distance)*size+Math.round(dx*distance);
      for(let y=26;y<size-26;y++)for(let x=26;x<size-26;x++){
        const i=y*size+x,slot=4*i+(k>>3);
        const h=(height[i+offset]-gap)*45;
        if(h>result[slot])result[slot]=Math.min(255,h+.5);
      }
    }
  }
  // A separable low-pass filter removes the angular steps where neighbouring
  // sectors meet. Keep the brightest ridge in front of the shadow field.
  const tmp=new Uint8Array(result.length);
  for(let pass=0;pass<2;pass++)for(const horizontal of [true,false]){
    const stride=horizontal?4:4*size;
    const src=horizontal?result:tmp,dst=horizontal?tmp:result;
    for(let i=2*stride;i<dst.length-2*stride;i++)
      dst[i]=(src[i-2*stride]+src[i+2*stride]+4*(src[i-stride]+src[i+stride])+6*src[i]+8)>>4;
  }
  return result;
}

export function reflectedOcclusion(T,watch,scene) {
  const map=new T.DataTexture(plateHeights(T,watch),size,size);
  map.minFilter=map.magFilter=T.LinearFilter;
  map.needsUpdate=true;
  const movement=watch.root.getObjectByName('movement');
  const local={value:new T.Matrix4()},strength={value:1};
  scene.onBeforeRender=()=>{
    local.value.copy(movement.matrixWorld).invert();
    strength.value=watch.xray()?0:1;
  };
  return shader=>{
    Object.assign(shader.uniforms,{plateLocal:local,plateMap:{value:map},plateStrength:strength});
    shader.vertexShader='uniform mat4 plateLocal;varying vec3 platePosition;\n'+shader.vertexShader
      .replace('#include <project_vertex>', `#include <project_vertex>
        platePosition=(plateLocal*modelMatrix*vec4(transformed,1.)).xyz;`);
    shader.fragmentShader='varying vec3 platePosition;uniform sampler2D plateMap;uniform float plateStrength;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        if(plateStrength>.5 && -platePosition.z>.03 && dot(platePosition.xy,platePosition.xy)<205.){
          vec4 rim=texture2D(plateMap,platePosition.xy/32.+.5)*(255./45.);
          vec4 occluded=smoothstep(vec4(.015),vec4(.62),rim+platePosition.z);
          outgoingLight*=1.-dot(occluded,vec4(.106));
        }
        #include <opaque_fragment>`);
  };
}
