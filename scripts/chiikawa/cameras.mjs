import {PerspectiveCamera,Vector3,Matrix4,Frustum,Box3,MathUtils} from 'three';
import {clamp,WIDTH,HEIGHT,DEPTH} from './layout.mjs';

const distance=9;
const defaults={yaw:.135,pitch:.155,zoom:1,x:0,y:0};

export function framing(aspect){
 // Frame the selected case and leave the aisles visible on narrow screens.
 const height=Math.max(6.04,6.9/aspect);
 return {width:height*aspect,height};
}

export class CabinetCamera extends PerspectiveCamera{
 constructor(c){
  super(36,1,.08,49);
  this.name='cabinet-'+c.i;
  this.anchor=new Vector3(c.x,c.y,c.z);
  this.orbit={...defaults};
  this.bounds=new Box3().setFromCenterAndSize(this.anchor,new Vector3(WIDTH+.04,HEIGHT,DEPTH+.04));
 }
 reset(){
  Object.assign(this.orbit,defaults);
 }
 pan(x,y){
  // Panning only exposes parts hidden by magnification.
  const {yaw,pitch,zoom}=this.orbit;
  const w=WIDTH*Math.cos(yaw)+DEPTH*Math.abs(Math.sin(yaw));
  const h=HEIGHT*Math.cos(pitch)+(WIDTH*Math.abs(Math.sin(yaw))+DEPTH*Math.cos(yaw))*Math.sin(pitch);
  const dx=Math.max(0,w/2-this.halfWidth/zoom+.12);
  const dy=Math.max(0,h/2-this.halfHeight/zoom+.12);
  this.orbit.x=clamp(x,-dx,dx);
  this.orbit.y=clamp(y,-dy,dy);
 }
 magnify(factor,u,v){
  const o=this.orbit,old=o.zoom;
  o.zoom=clamp(old*factor,.52,5);
  const shift=1/old-1/o.zoom;
  this.pan(o.x+u*this.halfWidth*shift,o.y+v*this.halfHeight*shift);
 }
 compose({width,height}){
  // Convert target-plane measurements to a perspective lens, not to mesh scale.
  this.halfWidth=width/2;this.halfHeight=height/2;
  this.aspect=width/height;
  this.fov=MathUtils.radToDeg(2*Math.atan(this.halfHeight/distance));
  const o=this.orbit;
  this.pan(o.x,o.y);
  this.rotation.set(-o.pitch,o.yaw,0,'YXZ');
  this.position.set(o.x,o.y,distance).applyQuaternion(this.quaternion).add(this.anchor);
  this.zoom=o.zoom;
  this.updateProjectionMatrix();
  this.updateMatrixWorld();
  return this;
 }
}

const frustum=new Frustum(),projection=new Matrix4();
export function inView(cases,camera){
 projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 frustum.setFromProjectionMatrix(projection);
 return cases.filter(c=>frustum.intersectsBox(c.camera.bounds));
}
