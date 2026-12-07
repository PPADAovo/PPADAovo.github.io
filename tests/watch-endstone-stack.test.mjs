import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

const bounds=node=>new T.Box3().setFromObject(node);
function axisHits(node){
 const copy=new T.Mesh(node.geometry,node.material.clone());copy.material.side=T.DoubleSide;
 copy.matrixAutoUpdate=false;copy.matrix.copy(node.matrixWorld);copy.updateMatrixWorld(true);
 const centre=node.getWorldPosition(new T.Vector3()),b=bounds(node);
 return new T.Raycaster(new T.Vector3(centre.x,centre.y,b.max.z+1),new T.Vector3(0,0,-1)).intersectObject(copy);
}

test('endstones have a closed polished face while pivot jewels retain their small through-bore',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;w.root.updateMatrixWorld(true);
 for(const id of ['shock-cap-0','shock-cap-1','escape-cap-0','escape-cap-1'])assert.ok(axisHits(n(id)).length>=2,`${id} must be a solid endstone`);
 for(const id of ['bearing-5-front','bearing-5-back','bearing-4-front','bearing-4-back'])assert.equal(axisHits(n(id)).length,0,`${id} remains a hole jewel`);
});

test('balance and escape pivots reach their jewels with positive endshake instead of floating or piercing a cap',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;w.root.updateMatrixWorld(true);const scene=makeCollisionScene(w);
 for(const [staff,index,front,back] of [['balance-staff',5,'shock-cap-0','shock-cap-1'],['escape-arbor',4,'escape-cap-1','escape-cap-0']]){
  const shaft=bounds(n(staff)),frontCap=bounds(n(front)),backCap=bounds(n(back));
  const frontJewel=bounds(n(`bearing-${index}-front`)),backJewel=bounds(n(`bearing-${index}-back`));
  const frontGap=frontCap.min.z-shaft.max.z,backGap=shaft.min.z-backCap.max.z;
  assert.ok(frontGap>.003&&frontGap<.03,`${staff} front endshake ${frontGap}`);
  assert.ok(backGap>.003&&backGap<.03,`${staff} rear endshake ${backGap}`);
  assert.ok(shaft.max.z>frontJewel.max.z&&shaft.min.z<backJewel.min.z,`${staff} spans both bearing bores`);
  for(const target of [front,back,`bearing-${index}-front`,`bearing-${index}-back`])assert.equal(scene.intersects(staff,target),false,`${staff}/${target}`);
 }
 for(const [spring,cap,side] of [['paraflex-0','shock-cap-0',1],['paraflex-1','shock-cap-1',-1]]){
  const a=bounds(n(spring)),b=bounds(n(cap));
  const gap=side>0?a.min.z-b.max.z:b.min.z-a.max.z;
  assert.ok(Math.abs(gap)<.015,`${spring} retains the outside of the cap, gap ${gap}`);
 }
});
