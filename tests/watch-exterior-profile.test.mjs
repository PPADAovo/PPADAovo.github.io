import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';

test('baton markers and hands retain a broad flat tip with inset lume',()=>{
 const w=createWatch(T), get=id=>w.parts.find(p=>p.id===id).node;
 for(const id of ['index-1','hour-hand','minute-hand']){
  const g=get(id).geometry;g.computeBoundingBox();const p=g.attributes.position,b=g.boundingBox;
  const rows=[.15,.85].map(t=>{const y=b.min.y+(b.max.y-b.min.y)*t;let radius=0;for(let i=0;i<p.count;i++)if(Math.abs(p.getY(i)-y)<(b.max.y-b.min.y)*.2)radius=Math.max(radius,Math.abs(p.getX(i)));return radius;});
  assert.ok(rows[1]>.7*rows[0],`${id}: tapered tip instead of rectangular baton`);
 }
 const marker=get('index-1'),lume=get('index-inlay-1');
 marker.geometry.computeBoundingBox();lume.geometry.computeBoundingBox();
 assert.ok(lume.geometry.boundingBox.max.x<marker.geometry.boundingBox.max.x);
 assert.ok(lume.position.z>marker.position.z);
});

test('crystal clears the hand cap and Jubilee centre links have a crowned upper surface',()=>{
 const w=createWatch(T), get=id=>w.parts.find(p=>p.id===id).node;
 const glass=get('sapphire'),cap=get('hand-cap');
 glass.geometry.computeBoundingBox();cap.geometry.computeBoundingBox();
 assert.ok(glass.position.z+glass.geometry.boundingBox.min.z>cap.position.z+cap.geometry.boundingBox.max.z,'glass must clear the seconds cap');
 const link=get('link-1-0-0'),p=link.geometry.attributes.position;let crown=-Infinity,edge=-Infinity;
 for(let i=0;i<p.count;i++){if(Math.abs(p.getY(i))<.3)crown=Math.max(crown,p.getZ(i));if(Math.abs(p.getY(i))>1.2)edge=Math.max(edge,p.getZ(i));}
 assert.ok(crown-edge>.4,'link must have D-profile along bracelet travel');
 assert.ok(get('link-1-0-2').material.roughness>link.material.roughness+.15);
});
