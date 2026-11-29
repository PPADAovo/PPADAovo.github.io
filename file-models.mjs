import * as THREE from './vendor/three.module.js';

export function createFileModel(index, texture=null) {
 const file=new THREE.Group();
 file.userData.projectIndex=index;
 const paper=new THREE.MeshStandardMaterial({color:0xfafcff,roughness:.82,transparent:true});
 const edge=new THREE.MeshStandardMaterial({color:0xc6cfdc,roughness:.65,transparent:true});
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.16,.065),edge);
 body.castShadow=true;body.receiveShadow=true;file.add(body);
 const pages=new THREE.Mesh(new THREE.BoxGeometry(1.72,1.08,.07),paper);
 pages.position.set(.015,.015,.007);file.add(pages);
 const tab=new THREE.Mesh(new THREE.BoxGeometry(.57,.19,.06),edge);
 tab.position.set(-.48,.66,0);tab.castShadow=true;file.add(tab);
 const frontMaterial=new THREE.MeshBasicMaterial({map:texture,color:0xffffff,transparent:true});
 const front=new THREE.Mesh(new THREE.PlaneGeometry(1.74,1.1),frontMaterial);
 front.position.z=.047;file.add(front);
 file.traverse(child=>{child.userData.projectIndex=index});
 return file;
}

export function positionFiles(files,phase) {
 const n=files.length;
 if(!n)return;
 files.forEach((file,i)=>{
  const angle=(i-phase)*Math.PI*2/n+.30;
  file.position.set(Math.sin(angle)*1.24,.78,Math.cos(angle)*1.24);
  file.rotation.set(-.04,angle,0);
  const facing=(Math.cos(angle-.30)+1)/2;
  const opacity=.15+.85*Math.pow(facing,1.5);
  file.traverse(child=>{if(child.isMesh){child.material.opacity=opacity;child.material.depthWrite=opacity>.75}});
  file.userData.opacity=opacity;
 });
}
