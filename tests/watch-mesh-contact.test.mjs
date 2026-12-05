import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {TRAIN,SECONDS_TRAIN} from '../watch-kinematics.mjs';
import {WINDING,WINDING_MESHES} from '../watch-drive.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';
export const gearIds=new Set([...TRAIN.flatMap(g=>[g.id,g.id+'-pinion']),...SECONDS_TRAIN.map(g=>g.id),...WINDING.map(g=>g.id),'winding-pinion','sliding-pinion','hour-wheel','minute-wheel','minute-pinion','cannon-wheel','setting-wheel','intermediate-setting-wheel']);
test('actual gear tooth surfaces do not penetrate over a tooth engagement cycle',()=>{
 const w=createWatch(T),scene=makeCollisionScene(w),hits=new Set();
 for(let i=0;i<16;i++){w.animate(i*.01);w.wind(i*.025);for(const pair of scene.hits((a,b)=>gearIds.has(a.id)&&gearIds.has(b.id)))hits.add(pair.join('/'));}
 assert.deepEqual([...hits],[]);
});

test('every meshing pair clears a complete tooth cycle including the right-angle winding pair',()=>{
 const w=createWatch(T),scene=makeCollisionScene(w),byId=new Map(w.parts.map(p=>[p.id,p.node])),spec=new Map([...TRAIN,...SECONDS_TRAIN,...WINDING].map(g=>[g.id,g]));
 const pairs=[...WINDING_MESHES,...TRAIN.slice(1).map((g,i)=>{spec.set(g.id+'-pinion',{...g,teeth:g.pinionTeeth});return [TRAIN[i].id,g.id+'-pinion'];}),['seconds-drive','seconds-idler'],['seconds-idler','seconds-output']];
 const hits=[];
 for(const [a,b] of pairs){const A=byId.get(a),B=byId.get(b),na=spec.get(a).teeth,nb=spec.get(b).teeth,phi=Math.atan2(B.position.y-A.position.y,B.position.x-A.position.x);for(let i=0;i<48;i++){A.rotation.z=i*2*Math.PI/na/48;B.rotation.z=phi+Math.PI-Math.PI/nb+na/nb*(phi-A.rotation.z);if(scene.intersects(a,b)){hits.push(a+'/'+b+'@'+i);break;}}}
 const A=byId.get('manual-crown-wheel'),B=byId.get('winding-pinion');for(let i=0;i<48;i++){A.rotation.z=i*2*Math.PI/36/48;B.rotation.z=Math.PI-Math.PI/12-3*A.rotation.z;if(scene.intersects('manual-crown-wheel','winding-pinion')){hits.push('right-angle@'+i);break;}}
 assert.deepEqual(hits,[]);
});
