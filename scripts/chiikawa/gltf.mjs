import {exportPile,multiview} from './nap.mjs';
// Synchronous, self-contained GLB writer for static Three.js product meshes.
const encoder = new TextEncoder();
const align4 = n => Math.ceil(n / 4) * 4;
const clamp = n => Math.max(0, Math.min(1, n));
const identity = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
const append = (list, entry) => list.push(entry) - 1;
const littleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;

export function pack(group, p = {}) {
  if(multiview(p.n)&&!group.userData.sculpt){
    group=group.clone(true);
    for(const c of [...group.children])if(c.isLineSegments)group.remove(c);
    exportPile(group,p);
  }
  const name = p.name || p.jp || group.name || String(p.id ?? p.n ?? 'Model');
  const scene = { name, extras: { name, id:p.id, n:p.n, nominalBodyMm:p.mm, rearReference:!!p.rearPaint }, nodes:[0] };
  const doc = { asset:{version:'2.0'}, scene:0, scenes:[scene], nodes:[], meshes:[],
    materials:[], accessors:[], bufferViews:[], buffers:[] };
  const chunks = [], geometries = new Map(), materials = new Map();
  let offset = 0;

  function view(array, target) {
    let bytes = new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
    if (!littleEndian && array.BYTES_PER_ELEMENT > 1) {
      bytes = bytes.slice();
      const step = array.BYTES_PER_ELEMENT;
      for(let i=0; i<bytes.length; i+=step) bytes.subarray(i,i+step).reverse();
    }
    const index = append(doc.bufferViews, {buffer:0, byteOffset:offset, byteLength:bytes.length, target});
    chunks.push(bytes);
    offset += align4(bytes.length);
    return index;
  }

  const slots=new Map();
  function texture(slot) {
    if(!slots.has(slot)){
      const bytes=Uint8Array.from(atob(slot===4?p.match.uvAtlas:slot===3?p.rearPaint:slot===2?p.extraPaint:p.paint),c=>c.charCodeAt(0));
      doc.images??=[];doc.textures??=[];doc.samplers??=[{wrapS:33071,wrapT:33071}];
      const source=doc.images.push({bufferView:view(bytes),mimeType:slot===2?'image/png':'image/jpeg'})-1;
      slots.set(slot,doc.textures.push({source,sampler:0})-1)
    }
    return {index:slots.get(slot)};
  }

  function material(m, painted) {
    const alpha = clamp(m.opacity ?? 1);
    const pbr = {
      baseColorFactor:[clamp(m.color.r), clamp(m.color.g), clamp(m.color.b), alpha],
      metallicFactor:clamp(m.metalness ?? 0), roughnessFactor:clamp(m.roughness ?? 1)
    };
    if (painted) pbr.baseColorTexture = texture(painted);
    const def = { pbrMetallicRoughness:pbr };
    function extension(name,fields){
     (def.extensions??={})[name]=fields;
     doc.extensionsUsed??=[];
     if(!doc.extensionsUsed.includes(name))doc.extensionsUsed.push(name)
    }
    if(m.transmission>0){
     extension('KHR_materials_transmission',{transmissionFactor:m.transmission});
     extension('KHR_materials_ior',{ior:m.ior});
     extension('KHR_materials_volume',{thicknessFactor:m.thickness,attenuationDistance:m.attenuationDistance,attenuationColor:m.attenuationColor.toArray()});
    }
    if(m.clearcoat>0)extension('KHR_materials_clearcoat',{clearcoatFactor:m.clearcoat,clearcoatRoughnessFactor:m.clearcoatRoughness});
    if(m.sheen>0)extension('KHR_materials_sheen',{sheenColorFactor:m.sheenColor.toArray().map(v=>clamp(v*m.sheen)),sheenRoughnessFactor:m.sheenRoughness});
    if(m.iridescence>0)extension('KHR_materials_iridescence',{iridescenceFactor:m.iridescence,iridescenceIor:m.iridescenceIOR,iridescenceThicknessMaximum:m.iridescenceThicknessMaximum});
    if (m.side === 2) def.doubleSided = true;
    if (m.transparent || alpha < 1) def.alphaMode = 'BLEND';
    else if (m.alphaTest > 0) { def.alphaMode='MASK'; def.alphaCutoff=m.alphaTest; }
    if (m.emissive && (m.emissive.r || m.emissive.g || m.emissive.b))
      def.emissiveFactor = m.emissive.toArray().map(v=>clamp(v * (m.emissiveIntensity ?? 1)));
    const key = JSON.stringify(def);
    if (!materials.has(key)) materials.set(key,append(doc.materials, def));
    return materials.get(key);
  }

  function attribute(src, kind, invert=false) {
    const count=src.count, size=src.itemSize;
    const data = new Float32Array(count*size);
    const def = { componentType:5126, count, type:'VEC'+size };
    const pos = kind==='POSITION', normal = kind==='NORMAL', color=kind==='COLOR_0';
    if(pos) { def.min=[Infinity,Infinity,Infinity]; def.max=[-Infinity,-Infinity,-Infinity]; }
    for (let i=0, j=0; i<count; i++, j+=size) {
      let x=src.getX(i), y=src.getY(i), z=size>2?src.getZ(i):0;
      if(normal) {
        const length = Math.sqrt(x*x+y*y+z*z);
        if (length>0) { const f=(invert?-1:1)/length; x*=f; y*=f; z*=f; }
        else { x=0; y=0; z=invert?-1:1; }
      }
      // Stabilize near-zero sine/cosine roundoff across Chrome and Node.
      if(multiview(p.n)&&!color&&size===3){
        if(Math.abs(x)<1e-12)x=0;
        if(Math.abs(y)<1e-12)y=0;
        if(Math.abs(z)<1e-12)z=0;
      }
      data[j]=color?clamp(x):x;
      data[j+1]=color?clamp(y):kind==='TEXCOORD_0'?1-y:y;
      if(size>2)data[j+2]=color?clamp(z):z;
      if(size===4)data[j+3]=clamp(src.getW(i));
      if(pos) for (let k=0;k<3;k++) {
        const value=data[j+k];
        def.min[k]=Math.min(def.min[k],value);
        def.max[k]=Math.max(def.max[k],value);
      }
    }
    def.bufferView=view(data,34962);
    return append(doc.accessors,def);
  }

  function indices(g,invert) {
    const src=g.index;
    if (!src && !invert) return undefined;
    const count=src?.count ?? g.attributes.position.count;
    // 65535 is reserved for primitive restart in an unsigned-short index buffer.
    const wide=g.attributes.position.count>65535;
    const data = wide ? new Uint32Array(count) : new Uint16Array(count);
    for(let i=0; i<count; i++) data[i]=src?src.getX(i):i;
    if(invert) for(let i=0;i<count;i+=3) {
      const tmp=data[i+1]; data[i+1]=data[i+2]; data[i+2]=tmp;
    }
    return append(doc.accessors,{bufferView:view(data,34963),componentType:wide?5125:5123,count,type:'SCALAR'});
  }

  function mesh(obj) {
    const g=obj.geometry, m=obj.material, a=g.attributes;
    const painted=(obj.userData?.paint && p.paint && a.uv)?Number(obj.userData.paint):0;
    const colored=!!(m.vertexColors && a.color), back=m.side===1;
    const mat=material(m,painted);
    // A painted and a plain mesh may use the same buffer geometry.
    let shared=geometries.get(g);
    if (!shared) {
      shared={meshes:new Map(), position:attribute(a.position,'POSITION')};
      geometries.set(g,shared);
    }
    const key=mat+'/'+colored+'/'+back;
    if(shared.meshes.has(key))return shared.meshes.get(key);
    const attrs={ POSITION:shared.position };
    if(a.normal) attrs.NORMAL=shared[back?'backNormal':'normal']??=attribute(a.normal,'NORMAL',back);
    if(painted) attrs.TEXCOORD_0=shared.uv??=attribute(a.uv,'TEXCOORD_0');
    if(colored) attrs.COLOR_0=shared.color??=attribute(a.color,'COLOR_0');
    const index=shared[back?'backIndex':'index']??=indices(g,back);
    const id=append(doc.meshes,{primitives:[{attributes:attrs, indices:index, material:mat}]});
    shared.meshes.set(key,id);
    return id;
  }

  function node(obj) {
    const def={},id=append(doc.nodes,def);
    if(obj.name)def.name=obj.name;
    if(obj.matrixAutoUpdate===false) {
      const values=obj.matrix.toArray();
      if(values.some((v,i)=>v!==identity[i]))def.matrix=values;
    } else {
      const {position:t,quaternion:q,scale:s}=obj;
      if(t.x || t.y || t.z)def.translation=t.toArray();
      if(q.x || q.y || q.z || q.w!==1)def.rotation=q.toArray();
      if(s.x!==1 || s.y!==1 || s.z!==1)def.scale=s.toArray();
    }
    if(obj.isMesh)def.mesh=mesh(obj);
    const children=obj.children.filter(c=>c.visible!==false);
    if(children.length)def.children=children.map(node);
    return id;
  }

  node(group);
  doc.buffers.push({byteLength:offset});
  const json=encoder.encode(JSON.stringify(doc)), jsonLength=align4(json.length);
  const out=new Uint8Array(28+jsonLength+offset), header=new DataView(out.buffer);
  const word=(i,n)=>header.setUint32(i,n,true);
  word(0,0x46546c67); word(4,2); word(8,out.length);
  word(12,jsonLength); word(16,0x4e4f534a);
  out.set(json,20); out.fill(32,20+json.length,20+jsonLength);
  word(20+jsonLength,offset); word(24+jsonLength,0x004e4942);
  for(let i=0; i<chunks.length; i++)out.set(chunks[i],28+jsonLength+doc.bufferViews[i].byteOffset);
  return out;
}
