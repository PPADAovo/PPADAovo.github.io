// Material tuning for the service side. Positions, drive ratios and clearances
// stay with the movement model. All work here is done once at viewer startup.
export function finishCalibre(T,watch,brush,rnd) {
  const m=watch.materials;
  const tune=(material,color,settings)=>{
    material.color.set(color);
    Object.assign(material,settings,{needsUpdate:true});
  };
  tune(m.brass,0xe9be70,{roughness:.224,anisotropy:0});
  tune(m.balanceGold,0xe4b967,{roughness:.179,anisotropy:0});
  tune(m.engraveGold,0xeab057,{roughness:.233,anisotropy:0});
  tune(m.screwHead,0xe2e6ea,{roughness:.047,anisotropy:0,envMapIntensity:1.08});
  tune(m.chaton,0xe0c497,{roughness:.121});
  tune(m.ruby,0x68052c,{roughness:.083,metalness:0,clearcoat:.8,clearcoatRoughness:.031,
    ior:1.76,specularIntensity:1,sheen:0});
  m.ruby.emissive.set(0x300515);
  // The cap's lathed UV runs inwards over its polished face on the last
  // fifth of the profile. Give this surface a slight optical crown so its
  // reflected strip moves over the ruby while the flat staff seat stays put.
  const crown=new Uint8Array(256*4);
  for(let i=0;i<256;i++){
    const radius=Math.min(1,(1-(i+.5)/256)*5);
    const slope=i<195?0:.71*radius;
    crown.set([128,Math.round(127.5*(1-slope)),Math.round(127.5*(1+Math.sqrt(1-slope*slope))),255],i*4);
  }
  const capMap=new T.DataTexture(crown,1,256);
  capMap.magFilter=capMap.minFilter=T.LinearFilter;
  capMap.needsUpdate=true;
  const cap=m.ruby.clone();
  tune(cap,0x840532,{normalMap:capMap,clearcoatNormalMap:capMap});
  for(const p of watch.parts)if(/^(?:shock|escape)-cap-\d$/.test(p.id))p.node.material=cap;
  // Approximate the return from the polished cup under each jewel.
  // Project its radial direction into view space so the bright crescent
  // and the smaller white reflection move as the watch is tilted.
  for(const jewel of [cap,m.ruby])jewel.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 jewelOffset;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        jewelOffset=mat3(modelViewMatrix)*vec3(position.xy,0.);`);
    shader.fragmentShader='varying vec3 jewelOffset;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
        vec3 through=refract(-eye,normal,1./1.76);
        vec3 facet=normalize(normal+jewelOffset*1.52);
        vec3 reflected=reflect(-eye,facet);
        vec3 radial=jewelOffset/max(.001,length(jewelOffset));
        float lower=clamp(dot(radial,normalize(through+vec3(.37,-.55,.24))),0.,1.);
        float spot=smoothstep(.946,.998,dot(reflected,vec3(-.41,.52,.746)));
        float falloff=clamp(1.-dot(eye,normal),0.,1.);
        outgoingLight+=vec3(.39,.005,.051)*(lower*lower+.039+.19*falloff);
        outgoingLight+=vec3(1.,.86,.91)*spot*1.63;
        #include <opaque_fragment>`);
  };
  m.blue.color.set(0x194caa);
  m.blue.emissive.set(0x041847);
  m.rose.color.set(0xe2b497);
  tune(m.red,0xc3465d,{metalness:.84,roughness:.139,clearcoat:.52,clearcoatRoughness:.11});
  tune(m.rotorBall,0xeceff4,{roughness:.049});
  tune(m.rotorRace,0x494c51,{roughness:.213});
  tune(m.rotorPocket,0xa6a6a7,{roughness:.36,anisotropy:.46});
  const canvas=size=>{
    const c=document.createElement('canvas');
    c.width=c.height=size;
    return c.getContext('2d');
  };
  const texture=(image,mm=false)=>{
    const t=new T.CanvasTexture(image);
    t.colorSpace=T.NoColorSpace;
    t.anisotropy=brush.anisotropy;
    if(mm){
      t.repeat.set(1/29,1/29);
      t.offset.set(.5,.5);
    }
    return t;
  };
  const lift=(image,blend,mm=false)=>{
    // Keep every tool mark registered with its own height and roughness.
    // The centre must agree even when the canvas resolution changes.
    const g=canvas(image.width);
    g.fillStyle='#fff';g.fillRect(0,0,image.width,image.height);
    g.globalAlpha=blend;
    g.drawImage(image,0,0);
    return texture(g.canvas,mm);
  };
  const direction=(tangent,mm=false)=>{
    const g=canvas(256),d=g.createImageData(256,256);
    for(let y=0;y<256;y++)for(let x=0;x<256;x++){
      const u=x-127.5,v=127.5-y,i=(y*256+x)*4,k=127/Math.hypot(u,v);
      d.data[i]=127.5+k*(tangent?-v:u);
      d.data[i+1]=127.5+k*(tangent?u:v);
      d.data[i+2]=d.data[i+3]=255;
    }
    g.putImageData(d,0,0);
    return texture(g.canvas,mm);
  };
  const marks=(circular)=>{
    const g=canvas(1536);
    g.fillStyle='#b5b5b5';g.fillRect(0,0,1536,1536);
    g.translate(768,768);
    // A few long, fine cuts establish the direction. The shorter passes
    // break up the regular spacing and vary the local specular width.
    for(let i=0;i<(circular?10400:11800);i++){
      const a=rnd()*Math.PI*2,long=i<1750;
      const v=Math.floor(36+rnd()*219);
      g.strokeStyle='rgb('+v+','+v+','+v+')';
      g.globalAlpha=long ? .71 : .94;
      g.lineWidth=.42+rnd()*.99;
      g.beginPath();
      if(circular){
        const radius=3+rnd()*810;
        g.arc(0,0,radius,a,a+(long?Math.PI*2:.035+rnd()*.69));
      }else{
        const near=long?rnd()*125:20+rnd()*680;
        const far=long?1090:near+75+rnd()*525;
        const x=Math.cos(a),y=Math.sin(a);
        g.moveTo(near*x,near*y);g.lineTo(far*x,far*y);
      }
      g.stroke();
    }
    return g.canvas;
  };
  const rings=marks(true),burst=marks(false);
  const bridgeRings=texture(rings,true),radial=texture(burst),rays=direction(false);
  tune(m.rhodium,0xf0efed,{map:lift(rings,.622,true),roughnessMap:bridgeRings,bumpMap:bridgeRings,
    bumpScale:.017,anisotropy:.918,anisotropyMap:direction(true,true),anisotropyRotation:0,roughness:.331,metalness:1});
  tune(m.rotorSteel,0xf5f5f3,{map:lift(burst,.62),roughnessMap:radial,bumpMap:radial,
    bumpScale:.0185,anisotropy:.94,anisotropyMap:rays,roughness:.29,metalness:1});
  // The domed heavy rim carries the same radial tool marks. The
  // specular lobe spreads across those grooves around its circumference.
  tune(m.rotorRim,0xcfd0d2,{map:lift(burst,.37),roughnessMap:radial,bumpMap:radial,
    bumpScale:.009,anisotropy:.51,anisotropyMap:direction(true),roughness:.515,metalness:1});
  tune(m.windingGold,0xefbe64,{map:m.rotorRim.map,roughnessMap:radial,bumpMap:radial,
    bumpScale:.0045,roughness:.356,anisotropy:.81,anisotropyMap:rays});
  // The wheel blanks use millimetre UVs centred on their own arbors.
  // Use the same fine circular cuts on brass, copper and the red disc.
  const wheelRings=bridgeRings.clone(),wheelDirection=m.rhodium.anisotropyMap.clone();
  for(const t of [wheelRings,wheelDirection]){
    t.repeat.set(1/14,1/14);
    t.needsUpdate=true;
  }
  for(const metal of [m.brass,m.rose,m.red]){
    Object.assign(metal,{roughnessMap:wheelRings,bumpMap:wheelRings,bumpScale:.004,
      anisotropyMap:wheelDirection,anisotropy:metal===m.red?.67:.765});
  }
  // The underside of the removed back has a wide radial finish.
  const back=watch.parts.find(p=>p.id==='caseback').node.material;
  Object.assign(back,{map:m.rotorSteel.map,bumpMap:radial,roughnessMap:radial,
    bumpScale:.009,anisotropyMap:rays,anisotropy:.84,roughness:.386,
    envMap:null,envMapIntensity:1.19,needsUpdate:true});

  // The renderer uses scene.environmentIntensity for scene-lit materials.
  // Modulate only the indirect reflection so studio highlights and the
  // direct shadows from neighbouring components remain independent.
  const reflect=(material,strength)=>{
    // Preserve the dark reflections between highlights on turned
    // surfaces. Restrict the contrast curve to indirect metal lighting.
    const turned=material===m.rotorSteel||material===m.rhodium||
      material.userData.source===m.rotorSteel||material.userData.source===m.rhodium;
    material.onBeforeCompile=shader=>{
      shader.uniforms.calibreReflectance={value:strength};
      shader.uniforms.cutContrast={value:turned?.34:0};
      shader.fragmentShader='uniform float cutContrast;uniform float calibreReflectance;\n'+shader.fragmentShader.replace(
        '#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectSpecular *= calibreReflectance*(1.+cutContrast*(smoothstep(.082,.47,dot(reflectedLight.indirectSpecular,vec3(.2126,.7152,.0722)))-.46));');
    };
  };
  // Match the turned screw caps to the frame of their countersinks.
  // A small central crop sets the grain frequency for the smaller parts.
  const screwRings=bridgeRings.clone();
  screwRings.repeat.set(.117,.117);
  screwRings.offset.set(.4415,.4415);
  screwRings.needsUpdate=true;
  Object.assign(m.screwHead,{roughnessMap:screwRings,bumpMap:screwRings,bumpScale:.00027});
  Object.assign(m.engraveGold,{roughnessMap:bridgeRings,bumpMap:bridgeRings,bumpScale:.00082});
  const levels=new Map([[m.screwHead,1.18],[m.balanceGold,1.51],[m.chaton,1.15],
    [m.rotorSteel,1.77],[m.rotorRim,1.14],[m.windingGold,1.33],[m.engraveGold,1.64],
    [m.rhodium,1.53],[m.rotorBall,1.26],[m.red,1.6],[m.brass,1.48],[m.rotorPocket,.82],[m.rose,1.48]]);
  for(const [material,strength] of levels)reflect(material,strength);
  // The mirrored screw heads see a narrow dark strip beside a strip
  // light. The glint travels with the view and the cap bevel.
  const headReflection=m.screwHead.onBeforeCompile;
  m.screwHead.onBeforeCompile=shader=>{
    headReflection(shader);
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 toEye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
      vec3 glintRay=reflect(-toEye,normal);
      float strip=dot(glintRay,vec3(.46,.883,-.046))+dot(vViewPosition.xy,vec2(.003,-.004));
      float mask=1.-smoothstep(.011,.042,abs(strip));
      float light=1.-smoothstep(.012,.06,abs(strip+.085));
      outgoingLight=outgoingLight*(1.+.61*light-.91*mask);
      #include <opaque_fragment>`);
  };
  // Both steps of the rotor opening use the same polished cut. Limit
  // its brightest reflections to the edge, leaving the milled floor satin.
  const edge=watch.parts.find(p=>p.id==='rotor-web-floor').node.getObjectByName('machined-edge').material;
  tune(edge,0xdfe1e6,{roughness:.046,anisotropy:0});
  reflect(edge,1.36);
  Object.assign(m.rotorPocket,{roughnessMap:radial,bumpMap:radial,bumpScale:.0037,anisotropyMap:rays});
  // The bright shoulder, cut wall and gold-filled floor are separate
  // surfaces. Keep a narrow glint above a warmer, shaded inner wall.
  watch.root.traverse(o=>{
    if(o.name!=='recessed-inscription')return;
    const [,wall,lip]=o.material;
    tune(wall,0x593219,{roughness:.352});
    tune(lip,0xf9ce87,{roughness:.071});
    reflect(lip,1.45);
  });
  // Structural plates have separate material instances for the cutaway.
  for(const p of watch.parts){
    if(!p.structural||p.id==='mainplate')continue;
    for(const mm of [].concat(p.node.material)){
      const src=mm.userData?.source;
      if(!src)continue;
      for(const key of ['map','roughness','metalness','anisotropy','anisotropyMap','anisotropyRotation',
        'envMapIntensity','bumpScale','roughnessMap','bumpMap'])mm[key]=src[key];
      mm.color.copy(src.color);
      if(levels.has(src))reflect(mm,levels.get(src));
      if(p.id==='balance-bridge'){
        const linear=brush.clone();
        linear.center.set(.5,.5);linear.rotation=Math.PI*.39;
        linear.needsUpdate=true;
        tune(mm,0xe8e7e6,{map:linear,bumpMap:linear,roughnessMap:linear,
          bumpScale:.0076,roughness:.363,anisotropy:.63,anisotropyRotation:-linear.rotation});
        reflect(mm,1.72);
      }
      mm.needsUpdate=true;
    }
  }
  // Staggered overlapping perlage. A new pass covers part of the
  // previous circle. Vary the centre and pressure for each stamped swirl.
  const size=512,step=64,grain=new Uint8Array(size*size*4),vectors=new Uint8Array(grain.length);
  const tools=Array.from({length:64},()=>[rnd()*4-2,rnd()*4-2,rnd()*6,rnd()*.05]);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const start=Math.floor(y/step),i=4*(y*size+x);
    let u,v,phase,pressure;
    passes:for(let row=start+1;row>=start-1;row--){
      const px=x-(row&1)*step/2,col=Math.floor(px/step);
      for(let k=col+1;k>=col;k--){
        const tool=tools[(row&7)*8+(k&7)];
        u=px-k*step-tool[0];v=y-row*step-tool[1];
        phase=tool[2];pressure=tool[3];
        if(u*u+v*v<(step*.82)**2)break passes;
      }
    }
    const r=Math.max(.1,Math.hypot(u,v));
    const a=r*2.24+phase+.75*Math.sin(r*.65);
    const light=177+22*Math.sin(a)+12*Math.cos(1.44*a)+rnd()*15;
    grain.set([light,light,light,255],i);
    vectors.set([127.5-127*v/r,127.5+127*u/r,221+pressure*540,255],i);
  }
  const toolMap=data=>{
    const t=new T.DataTexture(data,size,size);
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
    t.generateMipmaps=true;t.repeat.set(.148,.148);t.needsUpdate=true;
    return t;
  };
  const tex=toolMap(grain);
  const plate=watch.parts.find(p=>p.id==='mainplate').node.material;
  Object.assign(plate,{roughnessMap:tex,bumpMap:tex,bumpScale:.0031,
    roughness:.439,anisotropy:.595,anisotropyMap:toolMap(vectors),needsUpdate:true});
}
