import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../vendor/three.module.js';
const module=await import('../file-models.mjs').catch(()=>({}));
test('file models have actual thickness, a tab and selectable project identity',()=>{
 assert.equal(typeof module.createFileModel,'function','3D file model factory exists');
 const model=module.createFileModel(2);
 const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3());
 assert.ok(size.z>=.05,'file has a solid spine, not just an image plane');
 assert.ok(size.y>1.1,'tab projects above the file');
 assert.equal(model.userData.projectIndex,2);
 assert.ok(model.children.filter(x=>x.isMesh).length>=3);
});
test('selecting a file rotates models around their common pivot in real depth',()=>{
 assert.equal(typeof module.positionFiles,'function','3D orbit layout exists');
 const files=Array.from({length:9},(_,i)=>module.createFileModel(i));
 module.positionFiles(files,0);
 const selected=files[0].position.clone();
 assert.ok(files.some(f=>Math.abs(f.position.z-selected.z)>.2));
 module.positionFiles(files,1);
 assert.ok(files[1].position.distanceTo(selected)<.00001);
 assert.ok(files[0].position.distanceTo(selected)>.2);
 module.positionFiles(files,9);
 assert.ok(files[0].position.distanceTo(selected)<.00001);
});

