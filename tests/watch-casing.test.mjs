import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {MeshBVH} from 'three-mesh-bvh';
import {createWatch} from '../watch-model.mjs';

const emblemHeight=new T.Texture();
const watch=createWatch(T,{emblemHeight});
const part=id=>watch.parts.find(p=>p.id===id).node;
const box=id=>new T.Box3().setFromObject(part(id),true);
const close=(a,b,tolerance=.001)=>assert.ok(Math.abs(a-b)<tolerance,a+' vs '+b);
test('OP41 measured shell dimensions include the back and the crystal, not the crown',()=>{
  watch.pose(0);watch.root.updateMatrixWorld(true);
  const size=box('middle-case').getSize(new T.Vector3());
  // The crown bore removes the positive X extremum by eight microns.
  close(-2*box('middle-case').min.x,40);
  close(size.x,40,.01);close(size.y,46.5);
  close(box('sapphire').max.z-box('caseback').min.z,11.60);
  close(box('crown').getSize(new T.Vector3()).y,7,.045);
  const inside=part('middle-case').geometry.attributes.position;
  for(const sy of [-1,1])for(const sx of [-1,1]){
    let min=Infinity;
    for(let i=0;i<inside.count;i++)if(sy*inside.getY(i)>21 && sx*inside.getX(i)>0)
      min=Math.min(min,Math.abs(inside.getX(i)));
    close(min,10.5);
  }
  for(const i of [3,6,9]){
    const a=box('index-'+i),b=box('index-'+i+'-b');
    assert.equal(a.intersectsBox(b),false);
    assert.ok(a.max.z<box('hour-hand').min.z);
  }
});

test('through-bored crown tube, case seats, dial, gaskets and back clear the calibre and one another',()=>{
  watch.setTime(new Date(2026,0,1,10,9,34));watch.pose(0);watch.root.updateMatrixWorld(true);
  const shell=new Set(['case','dial','bezel','crystal','back']);
  const items=watch.parts.filter(p=>p.category!=='bracelet').map(({node,category,id})=>{
    const g=node.geometry.clone().applyMatrix4(node.matrixWorld);
    g.clearGroups();g.computeBoundingBox();
    return {id,g,shell:shell.has(category)};
  });
  const tree=g=>g.boundsTree??=new MeshBVH(g,{maxLeafSize:12});
  const hits=[],identity=new T.Matrix4();
  for(const [i,a] of items.entries())for(const b of items.slice(i+1)){
    if(!(a.shell||b.shell)||!a.g.boundingBox.intersectsBox(b.g.boundingBox))continue;
    tree(b.g);
    if(tree(a.g).intersectsGeometry(b.g,identity)) hits.push([a.id,b.id]);
  }
  assert.deepEqual(hits,[]);
});

test('solid exploded covers clear the case before lateral travel, X-ray only fades the support surfaces',()=>{
  for(let i=0;i<=10;i++){
    watch.pose(.36+i*.064,false);watch.root.updateMatrixWorld(true);
    assert.ok(box('dial-foot-0').min.z>box('seconds-staff').max.z);
    assert.ok(box('caseback').max.z<box('rotor-weight').min.z);
    assert.equal(part('rotor-web').material.opacity,1);
  }
  watch.pose(1,true);
  assert.equal(part('rotor-web').material.opacity,.2);
  for(const id of ['crown','caseback','rotor-weight','fourth','reverser-a'])assert.equal(part(id).material.opacity,1,id);
  watch.pose(0);
  assert.equal(part('rotor-web').material.opacity,1);
});

test('the rolled lug tops meet the first link and the polished flanks turn in under the watch',()=>{
  watch.pose(0);
  watch.root.updateMatrixWorld(true);
  const body=part('middle-case');
  const ray=new T.Raycaster();
  function sample(object,x,y,fromTop=true){
    ray.set(new T.Vector3(x,y,fromTop?8:-8),new T.Vector3(0,0,fromTop?-1:1));
    const hit=ray.intersectObject(object)[0];
    assert.ok(hit,object.name+' surface at '+x+', '+y);
    return hit;
  }
  for(const sx of [-1,1])for(const sy of [-1,1]){
    const wing=part('end-link-'+sy+'-wing-'+sx);
    let last=Infinity;
    for(let y=17.75;y<=22.25;y+=.5){
      const top=sample(body,10.7*sx,y*sy);
      const link=sample(wing,10.2*sx,y*sy);
      assert.equal(top.face.materialIndex,0);
      assert.ok(Math.abs(top.point.z-link.point.z)<.225,'lug and wing at '+y);
      assert.ok(top.point.z<last);
      last=top.point.z;
    }
    const high=sample(body,11.5*sx,23*sy),low=sample(body,11.5*sx,23*sy,false);
    assert.ok(high.point.z-low.point.z<2.6,'slim rolled tip');
  }
  const seat=sample(body,-16.2,0,false), cheek=sample(body,-19.2,0,false);
  assert.ok(cheek.point.z-seat.point.z>.6);
  ray.set(new T.Vector3(-28,0,0),new T.Vector3(1,0,0));
  assert.equal(ray.intersectObject(body)[0].face.materialIndex,1);
  const [satin,polish]=body.material;
  assert.ok(satin.roughness-polish.roughness>.35);
  assert.ok(satin.anisotropy>.4 && polish.anisotropy===0);
});

test('the back flutes are shallow and the original crown emblem rises above the die',()=>{
  const grip=part('caseback-grip'), p=grip.geometry.attributes.position;
  let low=Infinity,high=0;
  for(let i=0;i<p.count;i++){
    if(Math.abs(p.getZ(i)+5.092)>.001) continue;
    const r=Math.hypot(p.getX(i),p.getY(i));
    low=Math.min(low,r);high=Math.max(high,r);
  }
  assert.ok(high-low>.08 && high-low<.15);
  assert.ok(grip.material.roughness>part('caseback-step').material.roughness+.2);
  const stamp=part('crown-relief');
  // A closed relief must survive edge-on views without a transparent
  // rectangle, a cutout texture or a displacement shader.
  assert.equal(stamp.material.displacementMap,null);
  assert.equal(stamp.material.alphaMap,null);
  assert.equal(stamp.material.transparent,false);
  assert.ok(stamp.material.roughness<part('crown-cap').material.roughness);
  const crest=stamp.geometry.attributes.position;
  assert.ok(crest.count<180000);
  const cap=part('crown-cap');
  watch.root.updateMatrixWorld(true);
  const ray=new T.Raycaster(),v=new T.Vector3(),out=new T.Vector3(1,0,0);
  for(const id of ['crown-relief','crown-dash']){
    const mark=part(id),pos=mark.geometry.attributes.position;
    let high=0,low=Infinity,wide=0,inner=0;
    // Probe the curved die itself at each sampled point. A flat datum
    // would count the dome curvature as relief height or penetration.
    for(let i=0;i<pos.count;i+=Math.max(1,Math.floor(pos.count/83))){
      v.fromBufferAttribute(pos,i).applyMatrix4(mark.matrixWorld);
      ray.set(v.clone().add(out),out.clone().negate());
      const hit=ray.intersectObject(cap,false)[0];
      assert.ok(hit,id+' overhang');
      const h=v.x-hit.point.x;
      low=Math.min(low,h);high=Math.max(high,h);
      if(h>.04 && h<.05)inner++;
      if(h>.10)wide++;
    }
    assert.ok(low>0&&low<.01,id+' seated on die');
    assert.ok(high>.10&&high<.15,id+' raised crest');
    if(id==='crown-relief')assert.ok(inner>0&&wide>0);
  }
});

test('the detached dial stack and hands turn together after clearing the case',()=>{
  const layer=id=>watch.layers.find(l=>l.id===id).node;
  for(const t of [0,.36,.72,.85,1,.85,.72,.36,0]){
    watch.pose(t,false);watch.root.updateMatrixWorld(true);
    for(const id of ['hands','bezel','crystal'])
      assert.ok(layer('dial').matrixWorld.equals(layer(id).matrixWorld),id);
    for(const id of ['back','dial']){
      const angle=layer(id).rotation.y;
      if(t<=.72)assert.equal(angle,0);
      if(t===1)assert.ok(angle>.26);
      if(angle>0)assert.ok(Math.abs(layer(id).position.x)>36);
    }
    assert.equal(layer('bracelet').rotation.y,0);
  }
});
