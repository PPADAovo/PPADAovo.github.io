import test from 'node:test';
import assert from 'node:assert/strict';
import {MeshBVH} from 'three-mesh-bvh';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';

const watch=createWatch(T);
watch.root.updateMatrixWorld(true);
const pieces=new Map();
for(const {id,category,node} of watch.parts) {
  if(category!=='bracelet' && !['middle-case','bezel','caseback'].includes(id)) continue;
  const geometry=node.geometry.clone().applyMatrix4(node.matrixWorld);
  geometry.clearGroups();
  geometry.computeBoundingBox();
  geometry.boundsTree=new MeshBVH(geometry,{maxLeafSize:12});
  pieces.set(id,{id,category,geometry,bounds:geometry.boundingBox});
}
const identity=new T.Matrix4();
const get=id=>{assert.ok(pieces.has(id),id);return pieces.get(id);};
const size=id=>get(id).bounds.getSize(new T.Vector3());
const gap=(a,b)=>{
  const tree=get(a).geometry.boundsTree;
  return tree.closestPointToGeometry(get(b).geometry,identity,{}, {},0,.5)?.distance ?? Infinity;
};

test('spring bars seat inside the 21 mm lug span and the three rows taper to 16 mm',()=>{
  for(const sign of [-1,1]){
    const bar=get('springbar-'+sign).bounds;
    assert.ok(bar.min.x < -10.5 && bar.max.x > 10.5);
    assert.ok(gap('springbar-'+sign,'middle-case')<.05);
    const outside=get('end-link-'+sign+'-wing-1').bounds.max.x;
    assert.ok(outside<10.5 && outside>10.35);
    assert.ok(Math.abs(get('link-'+sign+'-7-1').bounds.max.x-8)<.01);
    assert.ok(Math.abs(size('link-'+sign+'-0-0').x-size('link-'+sign+'-7-0').x)<.01);
  }
});

test('adjacent plates form a continuous bracelet from both lugs to the folding clasp',()=>{
  const near=(a,b)=>assert.ok(gap(a,b)<.22,a+' / '+b);
  for(const sign of [-1,1]){
    near('middle-case','end-link-'+sign);
    for(const col of [-1,0,1]){
      let previous='end-link-'+sign+(col?'-wing-'+col:'');
      for(let row=0;row<8;row++){
        const next='link-'+sign+'-'+row+'-'+col;
        near(previous,next);
        previous=next;
      }
      if(col){
        const ear='clasp-ear-'+sign+'-'+col;
        near(previous,ear);
        near(ear,sign===1?'clasp-lift':'clasp-cover');
      }
    }
  }
  near('clasp-cover','clasp-lift');
  assert.ok(Math.abs(size('clasp-easylink').y-5)<.4);
});

test('closed bracelet, drilled lugs, screws, pins and folding clasp have no surface intersections',()=>{
  const all=[...pieces.values()],hits=[];
  for(const [i,a] of all.entries())for(const b of all.slice(i+1)){
    if(a.category!=='bracelet'&&b.category!=='bracelet')continue;
    if(!a.bounds.intersectsBox(b.bounds))continue;
    if(a.geometry.boundsTree.intersectsGeometry(b.geometry,identity))hits.push([a.id,b.id]);
  }
  assert.deepEqual(hits,[]);
});

test('the clasp follows the wrist arc and its brushed skin is continuous across the full span',()=>{
  const depth=(x,y)=>{
    const ray=new T.Ray(new T.Vector3(x,y,-70),new T.Vector3(0,0,1));
    return get('clasp-cover').geometry.boundsTree.raycastFirst(ray,T.FrontSide).point.z;
  };
  assert.ok(depth(0,-11)-depth(0,0)>1.2,'clasp has a gentle but measurable wrist curve');
  for(const x of [-8,-4.5,4.5,8])assert.ok(Math.abs(depth(x,0)-depth(0,0))<.005);
  assert.ok(gap('clasp-cover','clasp-lift')<.1);
  for(const id of ['clasp-cover','link-1-2-0','end-link--1']){
    const node=watch.parts.find(p=>p.id===id).node;
    const [satin,polish]=node.material;
    assert.ok(satin.roughness-polish.roughness>.3);
    assert.ok(satin.roughnessMap && !polish.roughnessMap);
    const {position,uv}=get(id).geometry.attributes;
    for(let i=0;i<position.count;i+=13){
      assert.ok(Math.abs(uv.getX(i)-(.5+position.getX(i)/18))<1e-5,'grain runs along the link');
    }
  }
});

test('adjustment screws have a real driver recess, inset head and clear machined seat',()=>{
  const slots=[...pieces.values()].filter(p=>p.id.startsWith('link-head-') && p.id.endsWith('-slot'));
  assert.equal(slots.length,8);
  for(const slot of slots){
    const head=get(slot.id.slice(0,-5)), b=head.bounds;
    const centre=b.getCenter(new T.Vector3());
    const side=Math.sign(centre.x);
    const ray=new T.Ray(new T.Vector3(12*side,centre.y,centre.z),new T.Vector3(-side,0,0));
    assert.equal(head.geometry.boundsTree.raycastFirst(ray,T.DoubleSide),null,'land blocks the slot');
    const floor=slot.geometry.boundsTree.raycastFirst(ray,T.DoubleSide);
    assert.ok(floor && Math.max(Math.abs(b.min.x),Math.abs(b.max.x))-Math.abs(floor.point.x)>.16);
    const outer=Math.abs(centre.x)>8.5?get('clasp-rail-1').bounds.max.x:8;
    const recess=outer-Math.max(Math.abs(b.min.x),Math.abs(b.max.x));
    assert.ok(recess>.025 && recess<.06);
  }
});

test('the folded cover retains a solid wall and each side tapers to its hinge',()=>{
  const thickness=(id,ray)=>{
    const tree=get(id).geometry.boundsTree;
    const hits=tree.raycast(ray,T.DoubleSide).map(h=>h.distance);
    assert.ok(hits.length>=2,id);
    return Math.max(...hits)-Math.min(...hits);
  };
  for(const [id,y] of [['clasp-cover',0],['clasp-lift',11]]){
    const wall=thickness(id,new T.Ray(new T.Vector3(.17,y,-70),new T.Vector3(0,0,1)));
    assert.ok(wall>1.62&&wall<2.04,id+' wall '+wall);
  }
  for(const sign of [-1,1])for(const col of [-1,0,1]){
    const section=row=>{
      const id='link-'+sign+'-'+row+'-'+col;
      const obj=watch.parts.find(p=>p.id===id).node;
      const point=obj.geometry.boundingBox?.getCenter(new T.Vector3()) ??
        new T.Box3().setFromBufferAttribute(obj.geometry.attributes.position).getCenter(new T.Vector3());
      point.z=10;
      return thickness(id,new T.Ray(point,new T.Vector3(0,0,-1)).applyMatrix4(obj.matrixWorld));
    };
    const first=section(0),last=section(7);
    assert.ok(first>3.55&&first<3.72&&first-last>.16&&last>3.25);
  }
});
