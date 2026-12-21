import * as T from 'three';
export function sewParts(g,p,w,h){
 const {n}=p;
 if(!p.sewnPart&&!(n>=7107&&n<=7109))return;
 const m=c=>new T.MeshStandardMaterial({color:c,roughness:.96,metalness:0});
 function part(name,geo,mat){
  const o=new T.Mesh(geo,mat);o.name=name;g.add(o);return o
 }
 if(p.sewnPart){
  const {uv,frame,z,depth,outline}=p.sewnPart, [x,y,dx,dy]=frame;
  const coords=[];
  for(let i=0;i<outline.length;i+=2)coords.push(new T.Vector2(((outline[i]-x)/dx-.5)*w,(.5-(outline[i+1]-y)/dy)*h));
  const cloth=new T.Shape(coords),s=h/dy;
  const edge=m(({6369:'#80462c',9608:'#e4e5ef',9849:'#ae1632',8154:'#f1a2c8'})[n]);
  const shape=new T.ExtrudeGeometry(cloth,{steps:1,depth:s*depth,bevelThickness:s*depth*.22,bevelSize:s*Math.min(.48,depth*.14),bevelSegments:5});
  const dd=n===6369?0:n===9608?0:n===9849?.055:.39;
  part('felt accessory • rolled edge',shape,edge).position.z=dd+s*(z-.5*depth);
  const face=new T.ShapeGeometry(cloth),v=face.attributes.position,t=face.attributes.uv;
  for(let i=0;i<v.count;i++)t.setXY(i,(x+dx*(v.getX(i)/w+.5)-uv[0])/uv[2],1-(y+dy*(.5-v.getY(i)/h)-uv[1])/uv[3]);
  const ink=part('felt accessory • front',face,m(0xffffff));ink.position.z=dd+s*(z+.725*depth);ink.userData.paint=2;
  if(n===9608){
   const a=new T.Vector3(-w*.608,-h*.158,.021),b=new T.Vector3(-w*.414,-h*.29,.019);
   const rod=part('flag • handle',new T.CylinderGeometry(.018,.021,a.distanceTo(b),16),m('#cebfc4'));
   rod.position.copy(a).lerp(b,.5);rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),a.clone().sub(b).normalize());
  }
  return
 }
 // Three loose, independently curved satin tails. Both hems have thickness.
 const [x,y,dx,dy,start,end]=n===7107?[106,122,95,143,[154,239],[213,274]]:n===7108?[101,159,99,118,[153,246],[217,275]]:[105,159,101,119,[155,246],[215,277]];
 for(let i=0;i<3;i++){
  const width=4.9;
  const a=new T.Vector3(((start[0]-x)/dx-.5)*w,(.5-(start[1]+i*5-y)/dy)*h,.293);
  const b=new T.Vector3(((end[0]-6*i-x)/dx-.5)*w,(.5-(end[1]+10*i-y)/dy)*h,.125-i*.027);
  const side=new T.Vector3(a.y-b.y,b.x-a.x,0).normalize().multiplyScalar(width*h/dy*.5);
  const v=[],normal=[],index=[];
  for(let k=0;k<=20;k++){
   const t=k/20,mid=a.clone().lerp(b,t);mid.z+=.075*Math.sin(t*3.142);
   mid.y+=.021*Math.sin(3.142*t);
   for(const [u,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    const P=mid.clone().addScaledVector(side,u);v.push(P.x,P.y,P.z+.006*z);
   }
   if(k>0)for(let q=0;q<4;q++){
    let j=k*4+q,l=k*4+(q+1)%4;
    index.push(j-4,l-4,j,j,l-4,l)
   }
  }
  index.push(0,1,2,0,2,3,80,82,81,80,83,82);
  const ribbon=new T.BufferGeometry();ribbon.setAttribute('position',new T.Float32BufferAttribute(v,3));ribbon.setIndex(index);ribbon.computeVertexNormals();
  const mat=m(['#f3c1d2','#a4d8ed','#ffd324'][i]);mat.side=T.DoubleSide;
  part('shooting star • satin ribbon',ribbon,mat)
 }
}
