import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import { createWatch } from '../watch-model.mjs';
import { makeCollisionScene } from '../scripts/watch-collision.mjs';

const watch=createWatch(T);
const node=id=>watch.parts.find(p=>p.id===id).node;
const box=id=>new T.Box3().setFromObject(node(id));
const scene=makeCollisionScene(watch);

test('single rotor bearing and upper winding pivots clear their seats and moving neighbours',()=>{
  const balls=watch.parts.filter(p=>/^(?:rotor-race-ball-|bearing-ball-)/.test(p.id));
  assert.equal(balls.length,7);
  const selected=new Set(['rotor-axle','rotor-wheel','rotor-bearing','rotor-bearing-inner-race',
    'rotor-bearing-cage','rotor-screw','rotor-pinion',...balls.map(b=>b.id)]);
  for(const pivot of ['reverser-a','reverser-b','reduction-wheel','rotor-intermediate-wheel'])
    for(const suffix of ['bearing','winding-shaft','chaton','winding-seat'])selected.add(pivot+'-'+suffix);
  for(const id of selected)assert.ok(node(id));
  for(const step of [0,.45,-.93,2.7]){
    watch.springDrive.rotateRotor(step);
    watch.animate(.3);
    assert.deepEqual(scene.hits((a,b)=>a.owner!==b.owner&&(selected.has(a.owner)||selected.has(b.owner))),[]);
  }
  // The raised lip and pinion drive nearly touch the adjacent, separately turned parts.
  for(const [a,b] of [['rotor-bearing','rotor-wheel'],['rotor-wheel','rotor-pinion']]){
    const gap=box(b).min.z-box(a).max.z;
    assert.ok(gap>=0&&gap<.003,`${a}/${b} gap ${gap}`);
  }
});

test('rotor drives the sleeve and input together while balls orbit at the rolling speed',()=>{
  const outer=node('rotor-wheel').parent, cage=node('rotor-bearing-cage').parent;
  const inner=node('rotor-bearing-inner-race'), pinion=node('rotor-pinion');
  assert.equal(node('bearing-ball-0').parent,cage);
  assert.equal(node('rotor-bearing').parent,outer);
  const angles=()=>[outer,cage,inner,pinion].map(n=>n.rotation.z);
  const before=angles();
  watch.springDrive.rotateRotor(1);
  watch.animate(.55);
  const changes=angles().map((a,i)=>a-before[i]);
  for(const [i,expected] of [1,2.54/(2*2.34),0,1].entries())
    assert.ok(Math.abs(changes[i]-expected)<1e-8);
});

test('the turned rotor cap has three swept faces above the recessed centre',()=>{
  const cap=node('rotor-screw');
  const face=(r,a)=>new T.Raycaster(new T.Vector3(r*Math.cos(a),r*Math.sin(a),1),new T.Vector3(0,0,-1))
    .intersectObject(new T.Mesh(cap.geometry,new T.MeshBasicMaterial()),false)[0].point.z;
  const centre=face(.01,0);
  assert.ok(centre>.04 && centre<.07);
  for(let i=0;i<3;i++){
    const phase=i*2*Math.PI/3+.44*.6;
    assert.ok(face(.6*1.48,phase+1)>centre+.12);
    assert.ok(face(.6*1.48,phase)<centre+.025);
  }
});

test('cover screw slots have an actual recessed floor in the machined head',()=>{
  for(const id of ['automatic-cover-screw-0','ring-screw-0']){
    const mesh=new T.Mesh(node(id).geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
    const face=y=>new T.Raycaster(new T.Vector3(.01,y,1),new T.Vector3(0,0,-1))
      .intersectObject(mesh,false)[0].point.z;
    assert.ok(face(0)>.04&&face(.20)>face(0)+.12,id);
  }
});
