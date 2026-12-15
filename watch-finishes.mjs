// A studio reflected in the steel, independent of the web page background.
// Linear HDR values preserve the edge of a soft box in a mirror finish,
// while PMREM integrates it over the much wider cone of brushed steel.
export function illuminate(T,renderer,scene) {
  const studio=new T.Scene();
  studio.background=new T.Color(.016,.017,.019);
  const plane=new T.PlaneGeometry(1,1);
  const panel=(x,y,z,w,h,roll,bright,shade,slope,fade,tint=0xffffff)=>{
    const light=new T.ShaderMaterial({
      uniforms:{tint:{value:new T.Color(tint)},levels:{value:new T.Vector4(bright,shade,slope,fade)}},
      vertexShader:`varying vec2 card;
        void main(){card=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 card;uniform vec3 tint;uniform vec4 levels;
        void main(){
          vec2 p=card-.5;
          float gradient=clamp(.5+dot(p,vec2(cos(levels.z),sin(levels.z))),0.,1.);
          float band=mix(levels.y,levels.x,gradient*gradient);
          float edge=1.-smoothstep(.5-levels.w,.5,max(abs(p.x),abs(p.y)));
          gl_FragColor=vec4(tint*mix(.019,band,edge),1.);
        }`
    });
    const box=new T.Mesh(plane,light);
    box.scale.set(w,h,1);box.position.set(x,y,z);
    box.lookAt(0,0,0);box.rotateZ(roll);studio.add(box);
  };
  // The gradient that crosses the dial is deliberately off-axis.
  panel(0,0,130,255,177,-.38,3.45,.036,1.17,.22);
  panel(-81,15,82,92,273,-.16,5.4,.17,1.3,.12,0xf4f8ff);
  panel(88,0,68,84,298,-.21,4.3,.09,.42,.09,0xfffdfb);
  panel(-26,6,87,16,203,.38,3.4,.35,0.,.24);
  panel(14,-39,80,171,17,-.36,.12,.029,0.,.20);
  panel(-8,92,15,260,131,.27,5.2,.15,-1.35,.08,0xfffdfa);
  panel(0,-113,0,268,137,.17,1.7,.06,.68,.15,0xf4f8ff);
  panel(3,-83,69,268,32,-.27,2.7,.08,1.57,.08);
  panel(0,0,-131,248,197,.38,2.8,.15,1.50,.18,0xf7f9ff);
  panel(-25,0,-78,27,179,-.38,.05,.004,0.,.08);
  panel(72,23,-82,92,151,.42,6.2,.26,-.49,.11);
  panel(-94,5,-68,67,266,-.27,3.7,.28,1.35,.13,0xfffdfa);
  panel(121,6,-21,89,212,-.28,2.4,.10,.15,.18);
  panel(83,15,-41,95,22,-.12,4.3,.22,1.57,.05);
  panel(-116,4,-7,74,252,.15,1.9,.035,1.48,.21);
  panel(-56,-14,64,17,184,-.31,.25,.014,0.,.18);
  panel(49,7,63,27,209,.37,.32,.056,.08,.23);
  panel(5,49,63,177,16,.23,.165,.040,1.55,.21);
  // Long negative fill reflected by the polished mid-case. Edge gradients
  // soften the junction with the white ceiling across a curved flank.
  panel(0,6,48,211,20,-.045,1.32,.135,-1.53,.16);
  panel(0,22,52,195,16,-.056,4.5,.72,1.56,.21);
  const pm=new T.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(studio,0,.1,400).texture;
  scene.environmentIntensity=.69;
  pm.dispose();plane.dispose();studio.children.forEach(c=>c.material.dispose());
}

// Per-groove roughness and normal slope are correlated but not identical.
// Specks vary along each stroke, preventing continuous ruler-straight stripes.
export function brushed(T,renderer) {
  const w=1024,h=256,data=new Uint8Array(w*h*4);
  let seed=9127;
  const noise=()=>((seed=seed*16807%2147483647)/2147483647)-.5;
  for(let x=0;x<w;x++) {
    const main=noise()*75,frequency=1+Math.floor((noise()+.5)*5),phase=noise()*6.28;
    for(let y=0;y<h;y++){
      const stroke=main*(.74+.26*Math.sin(y/h*frequency*6.283+phase));
      const r=196+stroke+noise()*13;
      data.set([r,r,r,255],(y*w+x)*4);
    }
  }
  const grain=new T.DataTexture(data,w,h);
  grain.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  grain.wrapS=grain.wrapT=T.RepeatWrapping;
  grain.minFilter=T.LinearMipmapLinearFilter;grain.magFilter=T.LinearFilter;
  grain.generateMipmaps=true;grain.needsUpdate=true;
  return grain;
}
