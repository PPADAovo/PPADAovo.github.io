// Fixed elevation with a single world unit per block, including recessed faces.
export function blockLens(Camera) {
  const front = new Camera(-1,1,1,-1,.1,4096)
  let enabled = false,side=false
  return {
    get active(){return enabled},
    get side(){return enabled&&side},
    set(active,profile=false){enabled=active;side=profile},
    fit(canvas,data,zoom,dx,dy){
      const {W,H,D} = data
      const w=canvas.clientWidth, h=canvas.clientHeight
      let fullH=H
      if(data.bounds) for (const c of data.bounds) fullH=Math.max(fullH,c[1]+1)
      const unit=Math.min(w/((side?D:W)+1.6),h/(fullH+1.6))*zoom
      front.right = w/(2*unit)
      front.left = -front.right
      front.top = h/(2*unit)
      front.bottom = -front.top
      if(side) front.position.set(W/2+64,fullH/2+dy,-dx)
      else front.position.set(dx,fullH/2+dy,D/2+64)
      front.rotation.y=side?Math.PI/2:0
      front.far=(side?W:D)+128
      front.updateProjectionMatrix()
      front.updateMatrixWorld()
      return front
    },
    camera(normal){return enabled?front:normal}
  }
}

// The vertex buffer stores the four corners of each visible quad in order.
// Draw edges in screen pixels without merging, resizing or moving any cells.
export function showBlockEdges(meshes,enabled) {
  for (const mesh of meshes) {
    if(!mesh.userData.worn || !mesh.userData.pick || !mesh.geometry.getAttribute('tile'))continue
    const mat=mesh.material
    if(mat.userData.blockEdges){mat.userData.blockEdges.value=enabled?1:0;continue}
    if(!enabled)continue
    const strength={value:1}
    mat.userData.blockEdges=strength
    const compile=mat.onBeforeCompile,baseKey=mat.customProgramCacheKey()
    mat.customProgramCacheKey=()=>baseKey+'-blocks2'
    mat.onBeforeCompile=function(shader,renderer){
      compile.call(this,shader,renderer)
      shader.uniforms.uEdges=strength
      shader.vertexShader='varying vec2 edgeUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      int edgeVertex=gl_VertexID%4;
      edgeUV=vec2((edgeVertex==1||edgeVertex==2)?1.:0.,edgeVertex>1?1.:0.);`)
      shader.fragmentShader='varying vec2 edgeUV; uniform float uEdges;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 pitch=max(fwidth(edgeUV),vec2(.00001));
      vec2 dist=min(edgeUV,1.-edgeUV)/pitch;
      float contrast=smoothstep(2.8,9.,1./max(pitch.x,pitch.y));
      float stroke=(1.-smoothstep(.12,.92,min(dist.x,dist.y)))*contrast*uEdges;
      outgoingLight=mix(outgoingLight,outgoingLight*.32+vec3(.004),stroke);
      #include <opaque_fragment>`)
    }
    mat.needsUpdate=true
  }
}

