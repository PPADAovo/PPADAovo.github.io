import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {finishCrystal} from '../watch-finishes.mjs';
import {plateHeights,reflectedOcclusion} from '../watch-occlusion.mjs';

const watch=createWatch(T);
const node=id=>watch.parts.find(p=>p.id===id).node;
const letters=['barrel-bridge','outer-bridge-a','train-bridge','automatic-cover-bridge','rotor-web'];
const mark=id=>node(id).getObjectByName('recessed-inscription');

test('cutaway and depth offsets preserve the calibrated reflection shader and shared rotation',()=>{
  const w=createWatch(T),find=id=>w.parts.find(p=>p.id===id).node;
  const screw=find('bridge-screw-0'),floor=find('rotor-web-floor');
  const head=screw.material[0],pocket=floor.material;
  const shade=()=>{},key=()=>'finish-regression',shared=new T.Euler(.01,.2,0);
  for(const m of [head,pocket]){
    m.onBeforeCompile=shade;
    m.customProgramCacheKey=key;
    m.envMap=new T.Texture();
    m.envMapRotation=shared;
  }
  w.liftOnTop();
  w.pose(1,true);
  assert.notEqual(screw.material[0],head);
  assert.equal(floor.material,w.materials.rotorPocket);
  assert.notEqual(floor.material,find('rotor-web').material);
  for(const m of [screw.material[0],floor.material]){
    assert.equal(m.onBeforeCompile,shade);
    assert.equal(m.customProgramCacheKey(),key());
    assert.equal(m.envMapRotation,shared);
  }
  assert.ok(floor.material.opacity<1);
  assert.equal(w.materials.rotorSteel.opacity,1);
  w.pose(0,false);
  assert.equal(floor.material.opacity,1);
});

test('polished surrounds, granular inlays, lacquer and clear crystal retain separate optical properties',()=>{
  const w=createWatch(T),scene=new T.Scene();
  const find=id=>w.parts.find(p=>p.id===id).node;
  finishCrystal(T,w,scene);
  const {glass,lume,whiteGold}=w.materials;
  const dial=find('dial').material[0];
  assert.ok(dial.clearcoat>0 && dial.clearcoatRoughness<dial.roughness);
  assert.ok(glass.transparent && !glass.depthWrite && glass.ior>1.7);
  assert.ok(lume.roughness>whiteGold.roughness && lume.metalness<whiteGold.metalness);
  assert.ok(lume.map.image.data.some((v,i,data)=>i%4===0 && v!==data[0]));
  assert.equal(whiteGold.envMap,find('bezel').material.envMap);
  assert.equal(whiteGold.envMapRotation,scene.environmentRotation);
  assert.equal(find('second-hand').material.envMapRotation,scene.environmentRotation);
});

test('real cuts sit below the steel surface and no original cap spans the gilded floors',()=>{
  for(const id of letters.slice(0,-1)){
    const base=node(id).geometry,cut=mark(id).geometry;
    base.computeBoundingBox();
    const solid=new T.Mesh(base,new T.MeshBasicMaterial({side:T.DoubleSide}));
    const floor=cut.groups[0],p=cut.attributes.position;
    for(let i=0;i<floor.count;i+=3){
      const a=new T.Vector3().fromBufferAttribute(p,i);
      const b=new T.Vector3().fromBufferAttribute(p,i+1);
      const c=new T.Vector3().fromBufferAttribute(p,i+2);
      if(new T.Triangle(a,b,c).getArea()<1e-7)continue;
      const at=a.add(b).add(c).multiplyScalar(1/3);
      const depth=at.z-base.boundingBox.min.z;
      assert.ok(depth>.018&&depth<.06,id+' floor '+depth);
      const ray=new T.Raycaster(new T.Vector3(at.x,at.y,-1),new T.Vector3(0,0,1));
      const hit=ray.intersectObject(solid,false)[0];
      assert.ok(hit&&hit.point.z>at.z+.01,id+' blocked or floating cut at '+at.toArray());
    }
  }
});

test('engraving floors and sidewalls remain distinct on the dished weight and hide in the cutaway',()=>{
  watch.pose(0,false);
  for(const id of letters){
    const o=mark(id);
    assert.equal(o.material[0],watch.materials.engraveGold);
    assert.notEqual(o.material[0],o.material[1]);
    const [base,wall,lip]=o.geometry.groups;
    assert.ok(base.count>0 && wall.count>0 && wall.start===base.count);
    assert.ok(lip.count>0 && lip.start===base.count+wall.count);
    assert.ok(o.material[2].roughness<o.material[1].roughness);
    assert.equal(base.count+wall.count+lip.count,o.geometry.attributes.position.count);
    assert.ok(o.visible);
  }
  watch.pose(1,true);
  assert.ok(letters.every(id=>!mark(id).visible));
  watch.pose(0,false);
  assert.ok(letters.every(id=>mark(id).visible));
});

test('plate recesses and concentric seats leave the train clear in inspection mode',()=>{
  const pockets=[],rings=[];
  watch.root.traverse(o=>{
    if(o.name==='bridge-pocket-floor')pockets.push(o);
    if(o.name==='turned-rotor-seat')rings.push(o);
  });
  assert.equal(pockets.length,1);
  assert.equal(rings.length,8);
  for(const inspect of [false,true,false]){
    watch.pose(inspect?1:0,inspect);
    for(const o of [...pockets,...rings,node('rotor-web').getObjectByName('rotor-engraving')])
      assert.equal(o.visible,!inspect,o.name);
  }
});

test('polished case flanks and link cheeks are separate from brushed lands',()=>{
  for(const id of ['middle-case','link-1-0-0','clasp-cover']){
    const n=node(id),[satin,polished]=n.material;
    assert.equal(satin.metalness,1);
    assert.equal(polished.metalness,1);
    assert.ok(satin.roughness>=.4 && polished.roughness<.15);
    assert.ok(satin.anisotropy>.2 && polished.anisotropy===0);
    assert.equal(new Set(n.geometry.groups.map(g=>g.materialIndex)).size,2);
  }
});

test('the plate occlusion map follows the fixed seating geometry, independent of the view and rotor angle',()=>{
  const initial=plateHeights(T,watch);
  assert.ok(initial.some(v=>v>180));
  assert.equal(initial[0],0);
  watch.root.rotation.set(.23,-.9,.4);
  watch.springDrive.rotateRotor(1.2);
  watch.animate(.5);
  const next=plateHeights(T,watch);
  let changed=0;
  for(let i=0;i<next.length;i++)if(Math.abs(initial[i]-next[i])>1)changed++;
  assert.ok(changed<initial.length*.0001,changed+' view-dependent samples');
});

test('the polished countersink rises above its dark land and the jewel lip stands proud of the ruby',()=>{
  for(const id of ['ring-screw-0','automatic-cover-screw-0']){
    const seat=node(id).getObjectByName('turned-countersink');
    const {index,groups,attributes:{position}}=seat.geometry;
    const top=groups.map(({start,count})=>{
      let z=-Infinity;
      for(let i=start;i<start+count;i++)z=Math.max(z,position.getZ(index.getX(i)));
      return z;
    });
    assert.ok(top[1]-top[0]>.10,id+' countersink');
    assert.ok(seat.material[1].roughness<seat.material[0].roughness);
  }
  for(const wheel of ['reverser-a','reverser-b','reduction-wheel','rotor-intermediate-wheel']){
    const z=suffix=>new T.Box3().setFromObject(node(wheel+suffix),true).min.z;
    assert.ok(z('-bearing')-z('-chaton')>.04,wheel+' recessed jewel');
  }
});

test('each rear screw seats on its own bridge level and enters a hollow post',()=>{
  const minZ=id=>{
    const mesh=node(id);
    mesh.geometry.computeBoundingBox();
    return mesh.position.z+mesh.geometry.boundingBox.min.z;
  };
  for(const [i,plate] of ['barrel-bridge','train-bridge','outer-bridge-a','outer-bridge-a'].entries()){
    const base=node('bridge-screw-'+i).position.z;
    assert.ok(Math.abs(base-minZ(plate)-.018)<.001,plate+' screw elevation');
    assert.ok(Math.abs(minZ('bridge-screw-seat-'+i)-base-.002)<.001,plate+' washer');
    assert.ok(Math.abs(minZ('bridge-foot-'+i)-base-.104)<.001,plate+' column');
    const post=new T.Mesh(node('bridge-foot-'+i).geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
    const ray=new T.Raycaster(new T.Vector3(0,0,-5),new T.Vector3(0,0,1));
    assert.ok(ray.intersectObject(post,false)[0].point.z>base+.725,plate+' clear thread');
  }
});

test('both levels of the rotor window have a polished bevel that fades in the cutaway',()=>{
  const ids=['rotor-web','rotor-web-floor'];
  for(const xray of [false,true,false]){
    watch.pose(xray?1:0,xray);
    for(const id of ids){
      const plate=node(id),rim=plate.getObjectByName('machined-edge');
      assert.ok(rim.geometry.attributes.position.count>0);
      assert.equal(rim.visible,!xray);
      assert.ok(rim.material.roughness<plate.material.roughness);
      assert.equal(rim.material.transparent,false);
    }
  }
});

test('rotating shadow stays registered to the rotor and drops out with the metal',()=>{
  const scene=new T.Scene();
  const shader={vertexShader:'#include <project_vertex>',fragmentShader:'#include <opaque_fragment>',uniforms:{}};
  reflectedOcclusion(T,watch,scene)(shader);
  const {plateStrength,rotorStrength,rotorMap,plateLocal,rotorFromPlate}=shader.uniforms;
  const web=node('rotor-web'),pivot=web.parent;
  const sync=()=>{watch.root.updateMatrixWorld(true);scene.onBeforeRender();};
  assert.ok(rotorMap.value.image.data.some(v=>v>32));
  watch.pose(1,false);
  for(const angle of [0,.61,1.88]){
    watch.root.rotation.y=angle;
    watch.springDrive.rotateRotor(.78);
    watch.animate(1+angle);
    sync();
    assert.equal(plateStrength.value,1);
    assert.equal(rotorStrength.value,1);
    const q=new T.Vector3(8,2,.19);
    const projected=q.clone().applyMatrix4(pivot.matrixWorld)
      .applyMatrix4(plateLocal.value).applyMatrix4(rotorFromPlate.value);
    assert.ok(q.distanceTo(projected)<1e-6);
  }
  pivot.parent.visible=false;
  sync();
  assert.equal(plateStrength.value,1);
  assert.equal(rotorStrength.value,0);
  pivot.parent.visible=true;
  watch.pose(1,true);
  sync();
  assert.equal(plateStrength.value,0);
  assert.equal(rotorStrength.value,0);
  watch.root.rotation.set(0,0,0);watch.pose(0,false);
});
