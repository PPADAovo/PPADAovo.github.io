import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

const w=createWatch(T);
const node=id=>w.parts.find(p=>p.id===id).node;
const bounds=id=>new T.Box3().setFromObject(node(id),true);
const shafts=['hour-hand-tube','cannon-pinion','seconds-staff'];

test('the drilled batons surround close-fitting sleeves and recessed luminous inserts',()=>{
  w.pose(0);
  w.setTime(new Date(2026,0,1,0,0,0));
  w.root.updateMatrixWorld(true);
  for(const [id,tip,shaft,sleeve] of [
    ['hour',9.145,shafts[0],'hour-hub'],
    ['minute',14.065,shafts[1],'minute-hand-pipe'],
    ['second',14.905,shafts[2],'second-hand-pipe'],
  ]){
    const blade=id+'-hand';
    const g=node(blade).geometry;
    assert.equal(g.parameters.shapes.holes.length,id==='second'?1:2,blade);
    assert.ok(Math.abs(bounds(blade).max.y-tip)<1e-4,blade+' reach');
    assert.equal(node(sleeve).parent,w.hands[id],sleeve);
    assert.ok(bounds(sleeve).min.z < bounds(shaft).max.z-.04,sleeve+' engages the staff');
    const {x:radius,z:shaftTop}=bounds(shaft).max;
    const p=node(sleeve).geometry.attributes.position;
    let bore=Infinity;
    for(let i=0;i<p.count;i++){
      const v=node(sleeve).localToWorld(new T.Vector3().fromBufferAttribute(p,i));
      if(v.z<shaftTop) bore=Math.min(bore,Math.hypot(v.x,v.y));
    }
    assert.ok(bore>radius && bore<radius+.009,sleeve+' radial fit '+(bore-radius));
    if(id!=='second'){
      const lume=bounds(id+'-lume'), frame=bounds(blade);
      assert.ok(lume.min.z>frame.min.z && lume.max.z<frame.max.z,id+' recessed lume');
      assert.ok(frame.max.z-lume.max.z<.025,id+' shallow lip');
    }
  }
  // Check both ends independently. The shortened counterweights must not
  // change the index reach or move any of the three fitted pivots.
  for(const [id,tail] of [['hour',2.605],['minute',2.605],['second',4.635]])
    assert.ok(Math.abs(bounds(id+'-hand').min.y+tail)<1e-4,id+' counterweight');
  assert.ok(bounds('sapphire').min.z-bounds('hand-pivot').max.z>.08);
});

test('hands, collars, dial furniture and staffs clear one another as the hands cross and lift free',()=>{
  const parts=w.parts.filter(p=>['hands','dial','crystal','bezel'].includes(p.category)||shafts.includes(p.id));
  const hands=new Set(parts.filter(p=>p.category==='hands').map(p=>p.id));
  const collision=makeCollisionScene({root:w.root,parts:parts.map(p=>({...p,category:'plate'}))});
  for(let i=0;i<24;i++){
    w.setTime(new Date(2026,0,1,i,i*7,i*13,i*125));
    w.pose(i<12?0:(i-11)/12);
    assert.deepEqual(collision.hits((a,b)=>hands.has(a.owner)||hands.has(b.owner)),[],'phase '+i);
  }
  w.pose(0);
});
