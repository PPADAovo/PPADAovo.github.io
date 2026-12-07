// Functional section profiles reconstructed for the scene. No factory
// diameters, lubricant clearances or Paraflex manufacturing dimensions claimed.
const revolve=(T,points)=>{const g=new T.LatheGeometry(points.map(([r,z])=>new T.Vector2(r,z)),64);g.rotateX(Math.PI/2);return g;};

export function capJewelGeometry(T,radius=.42){
 return revolve(T,[[0,0],[radius-.008,0],[radius,.008],[radius,.052],[radius-.008,.06],[0,.06]]);
}

export function holeJewelGeometry(T,radius=.38,bore=.072){
 return revolve(T,[[radius-.008,-.16],[radius,-.152],[radius,-.028],[radius-.008,-.02],
  [Math.min(radius*.65,bore+.10),-.02],[bore,-.075],[bore,-.13],[bore+.025,-.16],[radius-.008,-.16]]);
}

export function movableJewelSettingGeometry(T){
 return revolve(T,[[.40,-.20],[.49,-.10],[.49,.06],[.42,.06],[.42,-.02],
  [.38,-.02],[.38,-.16],[.075,-.16],[.075,-.20],[.40,-.20]]);
}

export function shockHousingGeometry(T){
 return revolve(T,[[.425,-.60],[.425,-.36],[1.08,-.36],[1.08,-.26],
  [.88,-.26],[.88,.07],[.50,.07],[.50,-.14],[.41,-.25],
  [.085,-.25],[.085,-.60],[.425,-.60]]);
}

export function fixedJewelSettingGeometry(T,back=false){
 const flange=back?-.60:-.36;
 return revolve(T,[[.34,-.60],[.68,flange],[.68,flange+.07],[.34,flange+.07],
  [.34,.06],[.26,.06],[.26,-.02],[.24,-.02],[.24,-.16],
  [.09,-.16],[.09,-.60],[.34,-.60]]);
}
