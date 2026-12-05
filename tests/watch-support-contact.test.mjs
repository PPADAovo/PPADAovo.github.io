import {test} from 'node:test';import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';import {createWatch} from '../watch-model.mjs';
import {TRAIN,SECONDS_TRAIN} from '../watch-kinematics.mjs';import {WINDING} from '../watch-drive.mjs';import {makeCollisionScene} from '../scripts/watch-collision.mjs';
const gears=new Set([...TRAIN.flatMap(g=>[g.id,g.id+'-pinion']),...SECONDS_TRAIN.map(g=>g.id),...WINDING.map(g=>g.id),'hour-wheel','minute-wheel','minute-pinion','cannon-wheel','setting-wheel','intermediate-setting-wheel','winding-pinion','sliding-pinion']);
test('moving gears clear structural plates and non-coaxial support geometry',()=>{
 const w=createWatch(T),scene=makeCollisionScene(w),all=new Set();
 for(let i=0;i<4;i++){w.animate(i*.031);w.wind(i*.07);
 for(const pair of scene.hits((a,b)=>{
 if(!gears.has(a.id)&&!gears.has(b.id))return false;
 if(gears.has(a.id)&&gears.has(b.id))return false;
 const g=gears.has(a.id)?a:b,p=g===a?b:a;
 if(!(p.structural||p.node.geometry.type==='CylinderGeometry'||/seat|collar|bearing|jewel/.test(p.id)))return false;
 const axy=g.node.getWorldPosition(new T.Vector3()),bxy=p.node.getWorldPosition(new T.Vector3());
 if(!p.structural&&Math.hypot(axy.x-bxy.x,axy.y-bxy.y)<1e-6)return false; // mounted/coaxial fits separately checked
 return true;
 }))all.add(pair.join('/'));
 }
 assert.deepEqual([...all],[]);
});
