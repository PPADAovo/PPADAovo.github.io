import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
const api=await import('../watch-detail-geometry.mjs').catch(()=>({}));
const build=name=>{assert.equal(typeof api[name],'function',`${name} must be implemented`);return api[name](T);};
const box=g=>{g.computeBoundingBox();assert.ok([...g.attributes.position.array].every(Number.isFinite));return g.boundingBox;};

test('hairspring terminal rises above the coils and returns to the fixed stud',()=>{
 const g=build('overcoilGeometry'),b=box(g),p=g.attributes.position;
 assert.ok(b.max.z>.15&&b.max.z<.21,'raised terminal must clear the base coils');
 const radialSegments=g.parameters.radialSegments,lastRing=p.count-radialSegments-1;
 const end=new T.Vector3();for(let i=lastRing;i<p.count-1;i++)end.add(new T.Vector3().fromBufferAttribute(p,i));end.divideScalar(radialSegments);
 assert.ok(end.distanceTo(new T.Vector3(1.344,-1.344,0))<1e-5,'geometry terminal remains attached to the stud');
 const curve=g.parameters.path,points=curve.getSpacedPoints(1200);
 for(let i=0;i<points.length;i++)for(let j=i+25;j<points.length;j++)assert.ok(points[i].distanceTo(points[j])>.038,'nonadjacent spring turns must not touch');
});

test('shock spring is a flat open-centre retaining profile within its existing seat',()=>{
 const g=build('shockSpringGeometry'),b=box(g),p=g.attributes.position;
 assert.ok(b.max.z-b.min.z<.07,'retainer is a flat spring');
 for(let i=0;i<p.count;i++)assert.ok(Math.hypot(p.getX(i),p.getY(i))<=.78,'retainer must fit existing setting');
 const mesh=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}));
 const ray=new T.Raycaster(new T.Vector3(0,0,1),new T.Vector3(0,0,-1));
 assert.equal(ray.intersectObject(mesh).length,0,'centre jewel stays uncovered');
});

test('balance staff has thin pivots and shoulders inside its original envelope',()=>{
 const g=build('steppedStaffGeometry'),b=box(g),p=g.attributes.position;let tipRadius=0,bodyRadius=0;
 assert.ok(Math.abs(b.max.z-b.min.z-3.6)<1e-5);
 for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getY(i));assert.ok(r<=.15001);if(Math.abs(p.getZ(i))>1.7)tipRadius=Math.max(tipRadius,r);if(Math.abs(p.getZ(i))<.5)bodyRadius=Math.max(bodyRadius,r);}
 assert.ok(tipRadius<.08&&bodyRadius>.14,'functional pivot/shoulder profile');
});

test('slipping bridle has a flat ribbon section rather than round wire',()=>{
 const g=build('flatBridleGeometry'),b=box(g),p=g.attributes.position;let min=Infinity,max=0;
 for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getY(i));min=Math.min(min,r);max=Math.max(max,r);}
 assert.ok(Math.abs(min-3.64)<1e-5&&Math.abs(max-3.72)<1e-5);
 assert.ok(Math.abs(b.max.z-b.min.z-.22)<1e-5);
});
