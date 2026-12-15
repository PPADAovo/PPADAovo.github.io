// Fixed bridges and the oscillating weight have separate depth fields.
// Neither contains the moving gear train or escapement.
const plateSize=768,rotorSize=384,span=32;
export function plateHeights(T,watch) {
  return heights(T,watch,watch.root.getObjectByName('movement'),plateSize,false);
}
function heights(T,watch,frame,size,rotating) {
  const height=new Float32Array(size*size);
  frame.updateWorldMatrix(true,true);
  const transform=new T.Matrix4();
  const p=new T.Vector3();
  for(const {id,node,structural,category} of watch.parts) {
    if(rotating){
      if(id!=='rotor-web'&&id!=='rotor-weight')continue;
    }else{
      if(id==='winding-rocker')continue;
      if(!structural&&!/^(?:bridge-screw-|ring-screw-|automatic-cover-screw-|balance-bridge-adjuster|shock-setting-1|paraflex-1|crown-keeper|.*-chaton)/.test(id))continue;
      if(!['bridges','automatic'].includes(category))continue;
    }
    const {attributes:{position},index}=node.geometry;
    transform.identity();
    for(let ancestor=node;ancestor!==frame;ancestor=ancestor.parent)
      transform.premultiply(ancestor.matrix);
    const points=new Float32Array(3*position.count);
    for(let i=0;i<position.count;i++){
      p.fromBufferAttribute(position,i).applyMatrix4(transform);
      points[i*3]=(p.x/span+.5)*size-.5;
      points[i*3+1]=(p.y/span+.5)*size-.5;
      // The curved weight crosses its pivot plane. Bias only its own map
      // to retain surfaces on both sides in the unsigned height range.
      points[i*3+2]=(rotating?3:0)-p.z;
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
  const scale=size/plateSize,border=Math.ceil(26*scale);
  for(let k=0;k<32;k++){
    const angle=(k+.5)*Math.PI/16,dx=Math.cos(angle),dy=Math.sin(angle);
    for(const distance of [2,6,13,26]){
      const gap=distance*.017,offset=Math.round(dy*distance*scale)*size+Math.round(dx*distance*scale);
      for(let y=border;y<size-border;y++)for(let x=border;x<size-border;x++){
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
  const texture=(data,size)=>{
    const map=new T.DataTexture(data,size,size);
    map.minFilter=map.magFilter=T.LinearFilter;
    map.needsUpdate=true;
    return {value:map};
  };
  const movement=watch.root.getObjectByName('movement');
  const web=watch.parts.find(p=>p.id==='rotor-web').node,pivot=web.parent;
  const bridges=movement.getObjectByName('bridges'),automatic=movement.getObjectByName('automatic');
  const plateMap=texture(plateHeights(T,watch),plateSize);
  const rotorMap=texture(heights(T,watch,pivot,rotorSize,true),rotorSize);
  const local={value:new T.Matrix4()},rotorFromPlate={value:new T.Matrix4()};
  const strength={value:0},rotorStrength={value:0};
  scene.onBeforeRender=()=>{
    local.value.copy(movement.matrixWorld).invert();
    const solid=movement.visible&&!watch.xray();
    strength.value=solid&&bridges.visible&&automatic.visible?1:0;
    rotorStrength.value=solid&&pivot.parent.visible&&pivot.visible&&web.visible?1:0;
    if(rotorStrength.value)rotorFromPlate.value.copy(pivot.matrixWorld).invert().multiply(movement.matrixWorld);
  };
  return shader=>{
    Object.assign(shader.uniforms,{plateLocal:local,plateMap,plateStrength:strength,rotorMap,rotorFromPlate,rotorStrength});
    shader.vertexShader='uniform mat4 plateLocal;varying vec3 platePosition;\n'+shader.vertexShader
      .replace('#include <project_vertex>', `#include <project_vertex>
        platePosition=(plateLocal*modelMatrix*vec4(transformed,1.)).xyz;`);
    shader.fragmentShader=`varying vec3 platePosition;
      uniform sampler2D plateMap,rotorMap;
      uniform float plateStrength,rotorStrength;
      uniform mat4 rotorFromPlate;
      float bridgeShade(vec4 stepHeight){
        float contact=dot(smoothstep(vec4(.015),vec4(.19),stepHeight),vec4(.25));
        float depthShade=dot(smoothstep(vec4(.14),vec4(.92),stepHeight),vec4(.25));
        return .28*contact+.18*depthShade;
      }
    `+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        if((plateStrength+rotorStrength)>.5 && -platePosition.z>.03 && dot(platePosition.xy,platePosition.xy)<205.){
          float shade=0.;
          if(plateStrength>.5)
            shade=bridgeShade(texture2D(plateMap,platePosition.xy/32.+.5)*(255./45.)+platePosition.z);
          if(rotorStrength>.5){
            vec3 q=(rotorFromPlate*vec4(platePosition,1.)).xyz;
            if(q.z<2.5){
              vec4 weight=texture2D(rotorMap,q.xy/32.+.5)*(255./45.)+q.z-3.;
              // Compare scalar occlusion, not quadrants in different frames.
              shade=max(shade,bridgeShade(weight)*(1.-smoothstep(1.65,2.5,q.z)));
            }
          }
          // Keep at least forty percent of the original reflected light
          // where a direct light shadow already crosses the recessed metal.
          outgoingLight*=max(.40/stdVisibility,1.-shade);
        }
        #include <opaque_fragment>`);
  };
}
