import {OrthographicCamera,Vector3} from 'three';
import {clamp,WIDTH,HEIGHT,DEPTH} from './layout.mjs';

const defaults={yaw:.19,pitch:.115,zoom:1,x:0,y:0};

export function framing(aspect){
 // Leave a clear tap area beyond the frame, including in portrait.
 const height=Math.max(HEIGHT+.58,(WIDTH+1.34)/aspect);
 return {width:height*aspect,height};
}

export class CabinetCamera extends OrthographicCamera{
 constructor(c){
  super(-1,1,1,-1,.05,24);
  this.name='cabinet-'+c.i;
  this.anchor=new Vector3(c.x,c.y,c.z);
  this.orbit={...defaults};
 }
 reset(){
  Object.assign(this.orbit,defaults);
 }
 pan(x,y){
  // Panning only exposes parts hidden by magnification.
  const {yaw,pitch,zoom}=this.orbit;
  const w=WIDTH*Math.cos(yaw)+DEPTH*Math.abs(Math.sin(yaw));
  const h=HEIGHT*Math.cos(pitch)+(WIDTH*Math.abs(Math.sin(yaw))+DEPTH*Math.cos(yaw))*Math.sin(pitch);
  const dx=Math.max(0,w/2-this.right/zoom+.12);
  const dy=Math.max(0,h/2-this.top/zoom+.12);
  this.orbit.x=clamp(x,-dx,dx);
  this.orbit.y=clamp(y,-dy,dy);
 }
 magnify(factor,u,v){
  const o=this.orbit,old=o.zoom;
  o.zoom=clamp(old*factor,.72,5);
  const shift=1/old-1/o.zoom;
  this.pan(o.x+u*this.right*shift,o.y+v*this.top*shift);
 }
 compose({width,height}){
  this.right=width/2;this.left=-this.right;
  this.top=height/2;this.bottom=-this.top;
  const o=this.orbit;
  this.pan(o.x,o.y);
  this.rotation.set(-o.pitch,o.yaw,0,'YXZ');
  this.position.set(o.x,o.y,10).applyQuaternion(this.quaternion).add(this.anchor);
  this.zoom=o.zoom;
  this.updateProjectionMatrix();
  this.updateMatrixWorld();
  return this;
 }
}
