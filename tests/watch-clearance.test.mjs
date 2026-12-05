import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {TRAIN,SECONDS_TRAIN} from '../watch-kinematics.mjs';
import {WINDING} from '../watch-drive.mjs';
const wheels=[...SECONDS_TRAIN,...TRAIN,...TRAIN.filter(g=>g.pinionTeeth).map(g=>({...g,id:g.id+'-pinion',radius:g.pinionRadius,teeth:g.pinionTeeth})),...WINDING];
test('rendered gear swept volumes do not intersect non-coaxial vertical shafts or support columns',()=>{
  const w=createWatch(T),byId=new Map(w.parts.map(p=>[p.id,p.node])),hits=[];
  w.root.updateMatrixWorld(true);
  const shafts=w.parts.filter(p=>!['case','bracelet','dial','hands','crystal','bezel','back'].includes(p.category)&&p.node.geometry.type==='CylinderGeometry'&&p.node.geometry.parameters.height>.35);
  for(const g of wheels){
    const wheel=byId.get(g.id),wc=wheel.getWorldPosition(new T.Vector3()),wb=new T.Box3().setFromObject(wheel),r=g.id==='escape'?g.radius:g.radius+2*g.radius/g.teeth*.95;
    for(const p of shafts){
      const n=p.node,q=n.getWorldQuaternion(new T.Quaternion());
      if(Math.abs(new T.Vector3(0,0,1).applyQuaternion(q).z)<.99)continue;
      const c=n.getWorldPosition(new T.Vector3()),d=Math.hypot(c.x-wc.x,c.y-wc.y);
      if(d<1e-6)continue; // Intended coaxial pivot/pinion contact.
      const b=new T.Box3().setFromObject(n),sr=n.geometry.parameters.radiusTop;
      if(b.max.z<=wb.min.z+.005||b.min.z>=wb.max.z-.005)continue;
      if(d<r+sr+.025)hits.push(`${g.id}/${p.id}: radial ${(d-r-sr).toFixed(3)}`);
    }
  }
  assert.deepEqual(hits,[]);
});
