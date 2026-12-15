import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {WINDING} from '../watch-drive.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

const watch=createWatch(T);
watch.root.updateMatrixWorld(true);
const mesh=id=>watch.parts.find(p=>p.id===id).node;
const bounds=id=>new T.Box3().setFromObject(mesh(id));
const ray=(id,x,y)=>{
  const probe=new T.Mesh(mesh(id).geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
  return new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1)).intersectObject(probe,false).length>0;
};

test('the upper terrace follows the real transfer teeth and leaves them visible',()=>{
  const g=WINDING.find(p=>p.id==='automatic-intermediate');
  const axis=Math.atan2(g.y,g.x);
  assert.ok(bounds('outer-bridge-a').max.z<bounds(g.id).min.z);
  for(const a of [axis-.15,axis,axis+.15]){
    const hits=r=>ray('outer-bridge-a',g.x+r*Math.cos(a),g.y+r*Math.sin(a));
    assert.equal(hits(g.radius+.12),false);
    assert.equal(hits(g.radius+.52),true);
  }
  const rim=mesh(g.id).getObjectByName('turned-winding-rim');
  rim.geometry.computeBoundingSphere();
  assert.ok(rim.geometry.boundingSphere.radius<g.radius*(1-2.6/g.teeth));
});

test('a continuous annular land separates the hub from the reverser opening',()=>{
  const covers=(r,a)=>ray('automatic-inner-plate',r*Math.cos(a),r*Math.sin(a));
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24;
    assert.equal(covers(1.28,a),false);
    assert.equal(covers(1.94,a),true);
  }
  assert.equal(covers(2.6,Math.PI/2),false);
  assert.equal(covers(2.6,-Math.PI/2),true);
});

test('gold shock spring retains the stone while its two end slots and central aperture remain open',()=>{
  const s=mesh('paraflex-1').geometry.parameters.shapes;
  assert.equal(s.holes.length,3);
  assert.equal(ray('paraflex-1',0,0),false);
  assert.equal(ray('paraflex-1',.35,0),true);
});

test('balance bridge has a simple outline and four clear mounting holes',()=>{
  const sh=mesh('balance-bridge').geometry.parameters.shapes;
  const pts=sh.getPoints(36),n=pts.length;
  const side=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
    const a=pts[i],b=pts[(i+1)%n],c=pts[j],d=pts[(j+1)%n];
    if(side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0)
      assert.fail(`bridge edges ${i} and ${j} cross`);
  }
  assert.equal(sh.holes.length,4);
  for(const id of ['balance-staff','balance-bridge-adjuster','bridge-screw-4','bridge-screw-5']){
    const {x,y}=mesh(id).position;
    assert.equal(ray('balance-bridge',x,y),false,id);
  }
  const scene=makeCollisionScene(watch);
  assert.deepEqual(scene.hits((a,b)=>a.owner!==b.owner&&[a.owner,b.owner].includes('balance-bridge')),[]);
});

test('the traversing bridge exposes the overcoil on both sides of the central stone',()=>{
  const spring=mesh('parachrom'),centre=spring.position;
  const open=[0,0],samples=spring.geometry.userData.overcoil.centres;
  for(let i=0;i<samples.length;i+=6){
    const {x,y}=samples[i];
    if(Math.hypot(x,y)>1.09&&!ray('balance-bridge',centre.x+x,centre.y+y))open[Number(y>0)]++;
  }
  for(const count of open)assert.ok(count>=16,`only ${count} exposed spring samples`);
});
