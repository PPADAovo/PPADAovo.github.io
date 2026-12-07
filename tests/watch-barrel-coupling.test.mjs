import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

test('barrel drum and cover rotate around a separate winding arbor without occupying its metal',()=>{
 const w=createWatch(T),byId=new Map(w.parts.map(p=>[p.id,p.node])),scene=makeCollisionScene(w);
 const independent=['barrel-wheel','barrel-cover','barrel-wheel-hub','barrel-bushing-upper','barrel-bushing-lower'];
 for(const id of independent)assert.equal(scene.intersects('barrel-arbor',id),false,`${id} must have a running bore around the independent arbor`);
 assert.equal(byId.has('barrel-wheel-arbor'),false,'one winding arbor, not a second solid train staff inside it');
 // A ray through the annular barrel plates must see no metal along the axis.
 w.root.updateMatrixWorld(true);
 for(const id of ['barrel-wheel','barrel-cover']){
  const node=byId.get(id),centre=node.getWorldPosition(new T.Vector3());
  const ray=new T.Raycaster(centre.clone().add(new T.Vector3(0,0,1)),new T.Vector3(0,0,-1));
  assert.equal(ray.intersectObject(node).length,0,`${id} centre bore is open`);
 }
 const before=[byId.get('barrel-wheel').rotation.z,byId.get('barrel-arbor').rotation.z];
 w.wind(1);
 assert.equal(byId.get('barrel-wheel').rotation.z,before[0]);
 assert.ok(byId.get('barrel-arbor').rotation.z-before[1]>.9,'winding turns the arbor without rigidly rotating the drum');
});
