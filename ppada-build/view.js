var Ao=["left","right","front","back"],fo=i=>i.replace(/:(big|small|unknown)$/,"");function li(i){let e=new Map,t=new Map;for(let n of i){let[s,r,a,l,c]=n;if(!/(^|_)chest$/.test(l)||l==="ender_chest")continue;let f=(c||"").split("+"),A=f.find(v=>Ao.includes(v));if(t.set(n,{size:A||f.includes("single")?"small":"unknown",facing:A}),!A||f.includes("single"))continue;let d=["front","back"].includes(A)?0:2,u=[l,A,r,d===0?a:s].join();e.has(u)||e.set(u,{axis:d,line:[]}),e.get(u).line.push(n)}for(let{axis:n,line:s}of e.values()){s.sort((r,a)=>r[n]-a[n]);for(let r=0;r+1<s.length;r++){let a=s[r],l=s[r+1];if(a[n]+1!==l[n])continue;let c=r+1;for(;c+1<s.length&&s[c+1][n]===s[c][n]+1;)c++;if(c>r+1){for(let A=r;A<=c;A++)t.get(s[A]).size="unknown";r=c;continue}let{facing:f}=t.get(a);t.set(a,{size:"big",side:Ao[n+1],facing:f,mate:l}),t.set(l,{size:"big",side:Ao[n],facing:f,mate:a}),r++}}return t}function $s(i,e){let t=e.get(i);return t?i[3]+":"+t.size:i[3]}function er(i,e){if(!e||fo(e)===e)return n=>n[3]===e;let t=li(i);return n=>$s(n,t)===e}function ho(i,e){let t=i==="left"?0:1,n=i==="right"?16:15,s=i==="front"?0:1,r=i==="back"?16:15,[a,l]=i?["left","front"].includes(i)?[0,1]:[15,16]:[7,9];return{body:[t,s,n,r],lock:{left:[0,a,1,l],right:[15,a,16,l],back:[a,15,l,16],front:[a,0,l,1]}[e]||null}}var ng=Number.isInteger;var Nc=0,Jo=1,kc=2;var Es=1,zc=2,Ki=3,ei=0,Wt=1,sn=2,xi=0,Qi=1,jo=2,qo=3,Zo=4,Uc=5;var Pi=100,Fc=101,Oc=102,Bc=103,Vc=104,Hc=200,Wc=201,Gc=202,Xc=203,Ko=204,Qo=205,Yc=206,Jc=207,jc=208,qc=209,Zc=210,Kc=211,Qc=212,$c=213,eA=214,Cr=0,Rr=1,Ir=2,Wi=3,Lr=4,Nr=5,kr=6,zr=7,aa=0,tA=1,nA=2,Mn=0,$o=1,el=2,tl=3,nl=4,il=5,sl=6,rl=7;var al=300,Vn=301,ti=302,Cs=303,Rs=304,pi=1e3,bn=1001,Ur=1002,ft=1003,oa=1004;var ol=1005;var Vt=1006,iA=1007;var en=1008;var Nt=1009,ll=1010,cl=1011,$i=1012,la=1013,pn=1014,rn=1015,mn=1016,ca=1017,Aa=1018,yi=1020,Al=35902,fl=35899,hl=1021,dl=1022,Gt=1023,xn=1026,Dn=1027,ul=1028,fa=1029,ni=1030,ha=1031;var da=1033,Is=33776,Ls=33777,Ns=33778,ks=33779,ua=35840,pa=35841,ma=35842,_a=35843,ga=36196,va=37492,ba=37496,wa=37488,xa=37489,zs=37490,Pa=37491,ya=37808,Sa=37809,Ma=37810,Da=37811,Ta=37812,Ea=37813,Ca=37814,Ra=37815,Ia=37816,La=37817,Na=37818,ka=37819,za=37820,Ua=37821,Fa=36492,Oa=36494,Ba=36495,Va=36283,Ha=36284,Us=36285,Wa=36286;var fs=2300,Fr=2301,Tr=2302,Fo=2303,Oo=2400,Bo=2401,Vo=2402;var sA=3200;var Ga=0,rA=1,Hn="",bt="srgb",hs="srgb-linear",ds="linear",At="srgb";var Er=7680;var aA=519,oA=512,lA=513,cA=514,pl=515,AA=516,fA=517,ml=518,_l=519,hA=35044;var gl="300 es",nn=2e3,Gi=2001;function Vf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hf.Float16Array=Float16Array);function Wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dA(){let i=us("canvas");return i.style.display="block",i}var sc={},Xi=null;function vl(...i){let e="THREE."+i.shift();Xi?Xi("log",e,...i):console.log(e,...i)}function uA(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=uA(i);let e="THREE."+i.shift();if(Xi)Xi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=uA(i);let e="THREE."+i.shift();if(Xi)Xi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in sc||(sc[e]=!0,Xe(...i))}function pA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mA={[Cr]:Cr,[Ir]:kr,[Lr]:Lr,[Wi]:Nr,[Rr]:Rr,[kr]:Ir,[zr]:zr,[Nr]:Wi},Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,Or=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Gf(i,e){return(i%e+e)%e}function po(i,e,t){return(1-t)*i+t*e}function Xa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var et=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],f=n[s+1],A=n[s+2],d=n[s+3],u=r[a+0],v=r[a+1],_=r[a+2],M=r[a+3];if(d!==M||c!==u||f!==v||A!==_){let g=c*u+f*v+A*_+d*M;g<0&&(u=-u,v=-v,_=-_,M=-M,g=-g);let m=1-l;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);m=Math.sin(m*y)/R,l=Math.sin(l*y)/R,c=c*m+u*l,f=f*m+v*l,A=A*m+_*l,d=d*m+M*l}else{c=c*m+u*l,f=f*m+v*l,A=A*m+_*l,d=d*m+M*l;let y=1/Math.sqrt(c*c+f*f+A*A+d*d);c*=y,f*=y,A*=y,d*=y}}e[t]=c,e[t+1]=f,e[t+2]=A,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],f=n[s+2],A=n[s+3],d=r[a],u=r[a+1],v=r[a+2],_=r[a+3];return e[t]=l*_+A*d+c*v-f*u,e[t+1]=c*_+A*u+f*d-l*v,e[t+2]=f*_+A*v+l*u-c*d,e[t+3]=A*_-l*d-c*u-f*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,f=l(n/2),A=l(s/2),d=l(r/2),u=c(n/2),v=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=u*A*d+f*v*_,this._y=f*v*d-u*A*_,this._z=f*A*_+u*v*d,this._w=f*A*d-u*v*_;break;case"YXZ":this._x=u*A*d+f*v*_,this._y=f*v*d-u*A*_,this._z=f*A*_-u*v*d,this._w=f*A*d+u*v*_;break;case"ZXY":this._x=u*A*d-f*v*_,this._y=f*v*d+u*A*_,this._z=f*A*_+u*v*d,this._w=f*A*d-u*v*_;break;case"ZYX":this._x=u*A*d-f*v*_,this._y=f*v*d+u*A*_,this._z=f*A*_-u*v*d,this._w=f*A*d+u*v*_;break;case"YZX":this._x=u*A*d+f*v*_,this._y=f*v*d+u*A*_,this._z=f*A*_-u*v*d,this._w=f*A*d-u*v*_;break;case"XZY":this._x=u*A*d-f*v*_,this._y=f*v*d-u*A*_,this._z=f*A*_+u*v*d,this._w=f*A*d+u*v*_;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],f=t[2],A=t[6],d=t[10],u=n+l+d;if(u>0){let v=.5/Math.sqrt(u+1);this._w=.25/v,this._x=(A-c)*v,this._y=(r-f)*v,this._z=(a-s)*v}else if(n>l&&n>d){let v=2*Math.sqrt(1+n-l-d);this._w=(A-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+f)/v}else if(l>d){let v=2*Math.sqrt(1+l-n-d);this._w=(r-f)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+A)/v}else{let v=2*Math.sqrt(1+d-n-l);this._w=(a-s)/v,this._x=(r+f)/v,this._y=(c+A)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,f=t._z,A=t._w;return this._x=n*A+a*l+s*f-r*c,this._y=s*A+a*c+r*l-n*f,this._z=r*A+a*f+n*c-s*l,this._w=a*A-n*l-s*c-r*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let f=Math.acos(l),A=Math.sin(f);c=Math.sin(c*f)/A,t=Math.sin(t*f)/A,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,f=2*(a*s-l*n),A=2*(l*t-r*s),d=2*(r*n-a*t);return this.x=t+c*f+a*d-l*A,this.y=n+c*A+l*f-r*d,this.z=s+c*d+r*A-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new X,rc=new yn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,f)}set(e,t,n,s,r,a,l,c,f){let A=this.elements;return A[0]=e,A[1]=s,A[2]=l,A[3]=t,A[4]=r,A[5]=c,A[6]=n,A[7]=a,A[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],f=n[1],A=n[4],d=n[7],u=n[2],v=n[5],_=n[8],M=s[0],g=s[3],m=s[6],y=s[1],R=s[4],D=s[7],I=s[2],p=s[5],o=s[8];return r[0]=a*M+l*y+c*I,r[3]=a*g+l*R+c*p,r[6]=a*m+l*D+c*o,r[1]=f*M+A*y+d*I,r[4]=f*g+A*R+d*p,r[7]=f*m+A*D+d*o,r[2]=u*M+v*y+_*I,r[5]=u*g+v*R+_*p,r[8]=u*m+v*D+_*o,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],f=e[7],A=e[8];return t*a*A-t*l*f-n*r*A+n*l*c+s*r*f-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],f=e[7],A=e[8],d=A*a-l*f,u=l*c-A*r,v=f*r-a*c,_=t*d+n*u+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=d*M,e[1]=(s*f-A*n)*M,e[2]=(l*n-s*a)*M,e[3]=u*M,e[4]=(A*t-s*c)*M,e[5]=(s*r-l*t)*M,e[6]=v*M,e[7]=(n*c-f*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),f=Math.sin(r);return this.set(n*c,n*f,-n*(c*a+f*l)+a+e,-s*f,s*c,-s*(-f*a+c*l)+l+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_o=new Ye,ac=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:e,whitePoint:n,transfer:ds,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var it=Jf();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ei,Br=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=us("canvas")),Ei.width=e.width,Ei.height=e.height;let s=Ei.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jf=0,Yi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var qf=0,vo=new X,Yt=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=Vt,a=en,l=Gt,c=Nt,f=i.DEFAULT_ANISOTROPY,A=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Fs(),this.name="",this.source=new Yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=al;Yt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,f=c[0],A=c[4],d=c[8],u=c[1],v=c[5],_=c[9],M=c[2],g=c[6],m=c[10];if(Math.abs(A-u)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(A+u)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(f+v+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(f+1)/2,D=(v+1)/2,I=(m+1)/2,p=(A+u)/4,o=(d+M)/4,h=(_+g)/4;return R>D&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=p/n,r=o/n):D>I?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=p/s,r=h/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=o/r,s=h/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(u-A)*(u-A));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(d-M)/y,this.z=(u-A)/y,this.w=Math.acos((f+v+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,f,A,d,u,v,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,f,A,d,u,v,_,M,g)}set(e,t,n,s,r,a,l,c,f,A,d,u,v,_,M,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=f,m[6]=A,m[10]=d,m[14]=u,m[3]=v,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),f=Math.sin(s),A=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*A,v=a*d,_=l*A,M=l*d;t[0]=c*A,t[4]=-c*d,t[8]=f,t[1]=v+_*f,t[5]=u-M*f,t[9]=-l*c,t[2]=M-u*f,t[6]=_+v*f,t[10]=a*c}else if(e.order==="YXZ"){let u=c*A,v=c*d,_=f*A,M=f*d;t[0]=u+M*l,t[4]=_*l-v,t[8]=a*f,t[1]=a*d,t[5]=a*A,t[9]=-l,t[2]=v*l-_,t[6]=M+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*A,v=c*d,_=f*A,M=f*d;t[0]=u-M*l,t[4]=-a*d,t[8]=_+v*l,t[1]=v+_*l,t[5]=a*A,t[9]=M-u*l,t[2]=-a*f,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*A,v=a*d,_=l*A,M=l*d;t[0]=c*A,t[4]=_*f-v,t[8]=u*f+M,t[1]=c*d,t[5]=M*f+u,t[9]=v*f-_,t[2]=-f,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,v=a*f,_=l*c,M=l*f;t[0]=c*A,t[4]=M-u*d,t[8]=_*d+v,t[1]=d,t[5]=a*A,t[9]=-l*A,t[2]=-f*A,t[6]=v*d+_,t[10]=u-M*d}else if(e.order==="XZY"){let u=a*c,v=a*f,_=l*c,M=l*f;t[0]=c*A,t[4]=-d,t[8]=f*A,t[1]=u*d+M,t[5]=a*A,t[9]=v*d-_,t[2]=_*d-v,t[6]=l*A,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zf,e,Kf)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Gn.crossVectors(n,jt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Gn.crossVectors(n,jt)),Gn.normalize(),tr.crossVectors(jt,Gn),s[0]=Gn.x,s[4]=tr.x,s[8]=jt.x,s[1]=Gn.y,s[5]=tr.y,s[9]=jt.y,s[2]=Gn.z,s[6]=tr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],f=n[12],A=n[1],d=n[5],u=n[9],v=n[13],_=n[2],M=n[6],g=n[10],m=n[14],y=n[3],R=n[7],D=n[11],I=n[15],p=s[0],o=s[4],h=s[8],b=s[12],w=s[1],S=s[5],C=s[9],E=s[13],N=s[2],V=s[6],H=s[10],k=s[14],B=s[3],F=s[7],O=s[11],q=s[15];return r[0]=a*p+l*w+c*N+f*B,r[4]=a*o+l*S+c*V+f*F,r[8]=a*h+l*C+c*H+f*O,r[12]=a*b+l*E+c*k+f*q,r[1]=A*p+d*w+u*N+v*B,r[5]=A*o+d*S+u*V+v*F,r[9]=A*h+d*C+u*H+v*O,r[13]=A*b+d*E+u*k+v*q,r[2]=_*p+M*w+g*N+m*B,r[6]=_*o+M*S+g*V+m*F,r[10]=_*h+M*C+g*H+m*O,r[14]=_*b+M*E+g*k+m*q,r[3]=y*p+R*w+D*N+I*B,r[7]=y*o+R*S+D*V+I*F,r[11]=y*h+R*C+D*H+I*O,r[15]=y*b+R*E+D*k+I*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],f=e[13],A=e[2],d=e[6],u=e[10],v=e[14],_=e[3],M=e[7],g=e[11],m=e[15],y=c*v-f*u,R=l*v-f*d,D=l*u-c*d,I=a*v-f*A,p=a*u-c*A,o=a*d-l*A;return t*(M*y-g*R+m*D)-n*(_*y-g*I+m*p)+s*(_*R-M*I+m*o)-r*(_*D-M*p+g*o)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],f=e[6],A=e[10];return t*(a*A-l*f)-n*(r*A-l*c)+s*(r*f-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],f=e[7],A=e[8],d=e[9],u=e[10],v=e[11],_=e[12],M=e[13],g=e[14],m=e[15],y=t*l-n*a,R=t*c-s*a,D=t*f-r*a,I=n*c-s*l,p=n*f-r*l,o=s*f-r*c,h=A*M-d*_,b=A*g-u*_,w=A*m-v*_,S=d*g-u*M,C=d*m-v*M,E=u*m-v*g,N=y*E-R*C+D*S+I*w-p*b+o*h;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return e[0]=(l*E-c*C+f*S)*V,e[1]=(s*C-n*E-r*S)*V,e[2]=(M*o-g*p+m*I)*V,e[3]=(u*p-d*o-v*I)*V,e[4]=(c*w-a*E-f*b)*V,e[5]=(t*E-s*w+r*b)*V,e[6]=(g*D-_*o-m*R)*V,e[7]=(A*o-u*D+v*R)*V,e[8]=(a*C-l*w+f*h)*V,e[9]=(n*w-t*C-r*h)*V,e[10]=(_*p-M*D+m*y)*V,e[11]=(d*D-A*p-v*y)*V,e[12]=(l*b-a*S-c*h)*V,e[13]=(t*S-n*b+s*h)*V,e[14]=(M*R-_*I-g*y)*V,e[15]=(A*I-d*R+u*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,f=r*a,A=r*l;return this.set(f*a+n,f*l-s*c,f*c+s*l,0,f*l+s*c,A*l+n,A*c-s*a,0,f*c-s*l,A*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,f=r+r,A=a+a,d=l+l,u=r*f,v=r*A,_=r*d,M=a*A,g=a*d,m=l*d,y=c*f,R=c*A,D=c*d,I=n.x,p=n.y,o=n.z;return s[0]=(1-(M+m))*I,s[1]=(v+D)*I,s[2]=(_-R)*I,s[3]=0,s[4]=(v-D)*p,s[5]=(1-(u+m))*p,s[6]=(g+y)*p,s[7]=0,s[8]=(_+R)*o,s[9]=(g-y)*o,s[10]=(1-(u+M))*o,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length(),l=Ci.set(s[4],s[5],s[6]).length(),c=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let f=1/a,A=1/l,d=1/c;return cn.elements[0]*=f,cn.elements[1]*=f,cn.elements[2]*=f,cn.elements[4]*=A,cn.elements[5]*=A,cn.elements[6]*=A,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=nn,c=!1){let f=this.elements,A=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),v=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(l===nn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===Gi)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=A,f[4]=0,f[8]=u,f[12]=0,f[1]=0,f[5]=d,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=_,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=nn,c=!1){let f=this.elements,A=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),v=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(l===nn)_=-2/(a-r),M=-(a+r)/(a-r);else if(l===Gi)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=A,f[4]=0,f[8]=0,f[12]=u,f[1]=0,f[5]=d,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=_,f[14]=M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new X,cn=new pt,Zf=new X(0,0,0),Kf=new X(1,1,1),Gn=new X,tr=new X,jt=new X,lc=new pt,cc=new yn,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],f=s[5],A=s[9],d=s[2],u=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,f),this._z=0);break;case"YXZ":this._x=Math.asin(-st(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,f),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,f),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-A,v),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cc.setFromEuler(this),this.setFromQuaternion(cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qf=0,Ac=new X,Ri=new yn,In=new pt,nr=new X,os=new X,$f=new X,eh=new yn,fc=new X(1,0,0),hc=new X(0,1,0),dc=new X(0,0,1),uc={type:"added"},th={type:"removed"},Ii={type:"childadded",child:null},bo={type:"childremoved",child:null},wo=!0,xo=!0,Ht=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Fn,n=new yn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ye}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=xo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(hc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return Ac.copy(e).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(hc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(os,nr,this.up):In.lookAt(nr,os,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(In),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(th),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let f=0,A=c.length;f<A;f++){let d=c[f];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,f=this.material.length;c<f;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),f=a(e.textures),A=a(e.images),d=a(e.shapes),u=a(e.skeletons),v=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),A.length>0&&(n.images=A),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),v.length>0&&(n.animations=v),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let c=[];for(let f in l){let A=l[f];delete A.metadata,c.push(A)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xo=e}};Ht.DEFAULT_UP=new X(0,1,0);var ui=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},nh={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),m=this._getHandJoint(f,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let A=f.joints["index-finger-tip"],d=f.joints["thumb-tip"],u=A.position.distanceTo(d.position),v=.02,_=.005;f.inputState.pinching&&u>v+_?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&u<=v-_&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(nh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_A={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},ci={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Gf(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Po(a,r,e+1/3),this.g=Po(a,r,e),this.b=Po(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=_A[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return it.workingToColorSpace(Lt.copy(this),e),Math.round(st(Lt.r*255,0,255))*65536+Math.round(st(Lt.g*255,0,255))*256+Math.round(st(Lt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,f,A=(l+a)/2;if(l===a)c=0,f=0;else{let d=a-l;switch(f=A<=.5?d/(a+l):d/(2-a-l),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=f,e.l=A,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=bt){it.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,s=Lt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(ci),An.s===0&&(An.h=ci.h),ci.s===0&&(ci.h=An.h);let n=po(An.h,ci.h,t),s=po(An.s,ci.s,t),r=po(An.l,ci.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new je;je.NAMES=_A;var ps=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _i=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new X,Ln=new X,yo=new X,Nn=new X,Li=new X,Ni=new X,pc=new X,So=new X,Mo=new X,Do=new X,To=new mt,Eo=new mt,Co=new mt,ms=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Ln.subVectors(n,t),yo.subVectors(e,t);let a=fn.dot(fn),l=fn.dot(Ln),c=fn.dot(yo),f=Ln.dot(Ln),A=Ln.dot(yo),d=a*f-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,v=(f*c-l*A)*u,_=(a*A-l*c)*u;return r.set(1-v-_,_,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(l,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return To.setScalar(0),Eo.setScalar(0),Co.setScalar(0),To.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,n),Co.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(Co,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Ln.subVectors(e,t),fn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),fn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Li.subVectors(s,n),Ni.subVectors(r,n),So.subVectors(e,n);let c=Li.dot(So),f=Ni.dot(So);if(c<=0&&f<=0)return t.copy(n);Mo.subVectors(e,s);let A=Li.dot(Mo),d=Ni.dot(Mo);if(A>=0&&d<=A)return t.copy(s);let u=c*d-A*f;if(u<=0&&c>=0&&A<=0&&c-A>0)return a=c/(c-A),t.copy(n).addScaledVector(Li,a);Do.subVectors(e,r);let v=Li.dot(Do),_=Ni.dot(Do);if(_>=0&&v<=_)return t.copy(r);let M=v*f-c*_;if(M<=0&&f>=0&&_<=0)return l=f/(f-_),t.copy(n).addScaledVector(Ni,l);let g=A*_-v*d;if(g<=0&&d-A>=0&&v-_>=0)return pc.subVectors(r,s),l=(d-A)/(d-A+(v-_)),t.copy(s).addScaledVector(pc,l);let m=1/(g+M+u);return a=M*m,l=u*m,t.copy(n).addScaledVector(Li,a).addScaledVector(Ni,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ls),sr.subVectors(this.max,ls),ki.subVectors(e.a,ls),zi.subVectors(e.b,ls),Ui.subVectors(e.c,ls),!Ro(ih,ki,zi,Ui,sr)))return!1;Xn.subVectors(zi,ki),Yn.subVectors(Ui,zi),Ai.subVectors(ki,Ui);let t=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-Ai.z,Ai.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,Ai.z,0,-Ai.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-Ai.y,Ai.x,0];return Ro(t,ki,zi,Ui,sr)?(rr.crossVectors(Xn,Yn),t=[rr.x,rr.y,rr.z],Ro(t,ki,zi,Ui,sr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new X,new X,new X,new X,new X,new X,new X,new X],hn=new X,ir=new Sn,ki=new X,zi=new X,Ui=new X,Xn=new X,Yn=new X,Ai=new X,ls=new X,sr=new X,rr=new X,fi=new X,ih=[1,0,0,0,1,0,0,0,1];function Ro(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let l=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=e.dot(fi),f=t.dot(fi),A=n.dot(fi);if(Math.max(-Math.max(c,f,A),Math.min(c,f,A))>l)return!1}return!0}var Pt=new X,ar=new et,sh=0,Zt=class extends Pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hA,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yf(e,this.array)}};var _s=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gs=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rh=new Sn,cs=new X,Io=new X,gi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Io)),this.expandByPoint(cs.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ah=0,tn=new pt,Lo=new Ht,Fi=new X,qt=new Sn,As=new Sn,gn=new X,or=new X,lr=new X,Tt=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?gs:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Lo.lookAt(e),Lo.updateMatrix(),this.applyMatrix4(Lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(or.addVectors(this.boundingBox.min,qt.min),lr.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(or),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];As.setFromBufferAttribute(l),this.morphTargetsRelative?(or.addVectors(qt.min,As.min),lr.addVectors(qt.max,As.max),qt.expandByPoint(or),qt.expandByPoint(lr)):(qt.expandByPoint(As.min),qt.expandByPoint(As.max))}qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let f=0,A=l.count;f<A;f++)gn.fromBufferAttribute(l,f),c&&(Fi.fromBufferAttribute(e,f),gn.add(Fi)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],f=new Uint8Array(n.count);for(let b=0;b<n.count;b++)l[b]=new X,c[b]=new X;let A=new X,d=new X,u=new X,v=new et,_=new et,M=new et,g=new X,m=new X;function y(b,w,S){f[b]=f[w]=f[S]=1,A.fromBufferAttribute(n,b),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),v.fromBufferAttribute(r,b),_.fromBufferAttribute(r,w),M.fromBufferAttribute(r,S),d.sub(A),u.sub(A),_.sub(v),M.sub(v);let C=1/(_.x*M.y-M.x*_.y);isFinite(C)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(C),m.copy(u).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(C),l[b].add(g),l[w].add(g),l[S].add(g),c[b].add(m),c[w].add(m),c[S].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let b=0,w=R.length;b<w;++b){let S=R[b],C=S.start,E=S.count;for(let N=C,V=Math.min(e.count,C+E);N<V;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let D=new X,I=new X,p=new X,o=new X;function h(b){p.fromBufferAttribute(s,b),o.copy(p);let w=l[b];D.copy(w),D.sub(p.multiplyScalar(p.dot(w))).normalize(),D.lengthSq()===0&&(Math.abs(o.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(o,D).normalize()),I.crossVectors(o,w);let C=I.dot(c[b])<0?-1:1;a.setXYZW(b,D.x,D.y,D.z,C)}for(let b=0,w=n.count;b<w;++b)f[b]&&h(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,v=n.count;u<v;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,l=new X,c=new X,f=new X,A=new X,d=new X;if(e)for(let u=0,v=e.count;u<v;u+=3){let _=e.getX(u+0),M=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),A.subVectors(a,r),d.subVectors(s,r),A.cross(d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,g),l.add(A),c.add(A),f.add(A),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,f.x,f.y,f.z)}else for(let u=0,v=t.count;u<v;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),A.subVectors(a,r),d.subVectors(s,r),A.cross(d),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(l,c){let f=l.array,A=l.itemSize,d=l.normalized,u=new f.constructor(c.length*A),v=0,_=0;for(let M=0,g=c.length;M<g;M++){l.isInterleavedBufferAttribute?v=c[M]*l.data.stride+l.offset:v=c[M]*A;for(let m=0;m<A;m++)u[_++]=f[v++]}return new Zt(u,A,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],f=e(c,n);t.setAttribute(l,f)}let r=this.morphAttributes;for(let l in r){let c=[],f=r[l];for(let A=0,d=f.length;A<d;A++){let u=f[A],v=e(u,n);c.push(v)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let f in c)c[f]!==void 0&&(e[f]=c[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let f=n[c];e.data.attributes[c]=f.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let f=this.morphAttributes[c],A=[];for(let d=0,u=f.length;d<u;d++){let v=f[d];A.push(v.toJSON(e.data))}A.length>0&&(s[c]=A,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let A=s[f];this.setAttribute(f,A.clone(t))}let r=e.morphAttributes;for(let f in r){let A=[],d=r[f];for(let u=0,v=d.length;u<v;u++)A.push(d[u].clone(t));this.morphAttributes[f]=A}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,A=a.length;f<A;f++){let d=a[f];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var No=new X,oh=new X,lh=new Ye,dn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=No.subVectors(n,t).cross(oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(No),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lh.getNormalMatrix(e),s=this.coplanarPoint(No).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ch=0,On=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Qi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Qo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zn=new X,ko=new X,cr=new X,Ar=new X,qi=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),l=Ar.dot(this.direction),c=-Ar.dot(cr),f=Ar.lengthSq(),A=Math.abs(1-a*a),d,u,v,_;if(A>0)if(d=a*c-l,u=a*l-c,_=r*A,d>=0)if(u>=-_)if(u<=_){let M=1/A;d*=M,u*=M,v=d*(d+a*u+2*l)+u*(a*d+u+2*c)+f}else u=r,d=Math.max(0,-(a*u+l)),v=-d*d+u*(u+2*c)+f;else u=-r,d=Math.max(0,-(a*u+l)),v=-d*d+u*(u+2*c)+f;else u<=-_?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-c),r),v=-d*d+u*(u+2*c)+f):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),v=u*(u+2*c)+f):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-c),r),v=-d*d+u*(u+2*c)+f);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),v=-d*d+u*(u+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ko).addScaledVector(cr,u),v}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,f=1/this.direction.x,A=1/this.direction.y,d=1/this.direction.z,u=this.origin;return f>=0?(n=(e.min.x-u.x)*f,s=(e.max.x-u.x)*f):(n=(e.max.x-u.x)*f,s=(e.min.x-u.x)*f),A>=0?(r=(e.min.y-u.y)*A,a=(e.max.y-u.y)*A):(r=(e.max.y-u.y)*A,a=(e.min.y-u.y)*A),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,f=l.y,A=l.z,d=e.x-a.x,u=e.y-a.y,v=e.z-a.z,_=t.x-a.x,M=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,R=n.z-a.z,D=Math.abs(c),I=Math.abs(f),p=Math.abs(A),o,h,b,w,S,C,E,N,V,H,k,B;if(D>=I&&D>=p?(b=c,C=d,V=_,B=m,c>=0?(o=f,h=A,w=u,S=v,E=M,N=g,H=y,k=R):(o=A,h=f,w=v,S=u,E=g,N=M,H=R,k=y)):I>=p?(b=f,C=u,V=M,B=y,f>=0?(o=A,h=c,w=v,S=d,E=g,N=_,H=R,k=m):(o=c,h=A,w=d,S=v,E=_,N=g,H=m,k=R)):(b=A,C=v,V=g,B=R,A>=0?(o=c,h=f,w=d,S=u,E=_,N=M,H=m,k=y):(o=f,h=c,w=u,S=d,E=M,N=_,H=y,k=m)),b===0)return null;let F=o/b,O=h/b,q=1/b,se=w-F*C,Ne=S-O*C,J=E-F*V,ie=N-O*V,Ae=H-F*B,ge=k-O*B,K=Ae*ie-ge*J,Z=se*ge-Ne*Ae,we=J*Ne-ie*se;if(s){if(K<0||Z<0||we<0)return null}else if((K<0||Z<0||we<0)&&(K>0||Z>0||we>0))return null;let le=K+Z+we;if(le===0)return null;let ce=q*(K*C+Z*V+we*B);return(le>0?ce<0:ce>0)?null:this.at(ce/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=new pt,hi=new qi,fr=new gi,_c=new X,hr=new X,dr=new X,ur=new X,gc=new X,vc=new X,bc=new X,pr=new et,mr=new et,_r=new et,zo=new mt,gr=new mt,wc=new X,vr=new X,Et=class extends Ht{constructor(e=new Tt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){gr.setScalar(0);for(let f=0,A=a.length;f<A;f++){let d=c[f];d!==0&&(zo.fromBufferAttribute(a[f],t),l?gr.addScaledVector(zo,d):gr.addScaledVector(zo.sub(n),d))}n.add(gr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(fr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(fr,_c)===null||hi.origin.distanceToSquared(_c)>(e.far-e.near)**2))&&(mc.copy(r).invert(),hi.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,f=r.attributes.uv,A=r.attributes.uv1,d=r.attributes.normal,u=r.groups,v=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let g=u[_],m=a[g.materialIndex],y=Math.max(g.start,v.start),R=Math.min(l.count,Math.min(g.start+g.count,v.start+v.count));for(let D=y,I=R;D<I;D+=3){let p=l.getX(D),o=l.getX(D+1),h=l.getX(D+2);s=br(this,m,e,n,f,A,d,p,o,h),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),M=Math.min(l.count,v.start+v.count);for(let g=_,m=M;g<m;g+=3){let y=l.getX(g),R=l.getX(g+1),D=l.getX(g+2);s=br(this,a,e,n,f,A,d,y,R,D),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let g=u[_],m=a[g.materialIndex],y=Math.max(g.start,v.start),R=Math.min(c.count,Math.min(g.start+g.count,v.start+v.count));for(let D=y,I=R;D<I;D+=3){let p=D,o=D+1,h=D+2;s=br(this,m,e,n,f,A,d,p,o,h),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),M=Math.min(c.count,v.start+v.count);for(let g=_,m=M;g<m;g+=3){let y=g,R=g+1,D=g+2;s=br(this,a,e,n,f,A,d,y,R,D),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ah(i,e,t,n,s,r,a,l){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===ei,l),c===null)return null;vr.copy(l),vr.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(vr);return f<t.near||f>t.far?null:{distance:f,point:vr.clone(),object:i}}function br(i,e,t,n,s,r,a,l,c,f){i.getVertexAttribute("position",l,hr),i.getVertexAttribute("position",c,dr),i.getVertexAttribute("position",f,ur);let A=Ah(i,e,t,n,hr,dr,ur,wc);if(A){let d=new X;ms.getBarycoord(wc,hr,dr,ur,d),s&&(i.getVertexAttribute("uv",l,pr),i.getVertexAttribute("uv",c,mr),i.getVertexAttribute("uv",f,_r),A.uv=new et().addScaledVector(pr,d.x).addScaledVector(mr,d.y).addScaledVector(_r,d.z)),r&&(i.getVertexAttribute("uv1",l,pr),i.getVertexAttribute("uv1",c,mr),i.getVertexAttribute("uv1",f,_r),A.uv1=new et().addScaledVector(pr,d.x).addScaledVector(mr,d.y).addScaledVector(_r,d.z)),a&&(i.getVertexAttribute("normal",l,gc),i.getVertexAttribute("normal",c,vc),i.getVertexAttribute("normal",f,bc),A.normal=new X().addScaledVector(gc,d.x).addScaledVector(vc,d.y).addScaledVector(bc,d.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let u={a:l,b:c,c:f,normal:new X,materialIndex:0};ms.getNormal(hr,dr,ur,u.normal),A.face=u,A.barycoord=d}return A}var jn=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,l,c,f=ft,A=ft,d,u){super(null,a,l,c,f,A,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=new gi,fh=new et(.5,.5),wr=new X,qn=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],f=r[3],A=r[4],d=r[5],u=r[6],v=r[7],_=r[8],M=r[9],g=r[10],m=r[11],y=r[12],R=r[13],D=r[14],I=r[15];if(s[0].setComponents(f-a,v-A,m-_,I-y).normalize(),s[1].setComponents(f+a,v+A,m+_,I+y).normalize(),s[2].setComponents(f+l,v+d,m+M,I+R).normalize(),s[3].setComponents(f-l,v-d,m-M,I-R).normalize(),n)s[4].setComponents(c,u,g,D).normalize(),s[5].setComponents(f-c,v-u,m-g,I-D).normalize();else if(s[4].setComponents(f-c,v-u,m-g,I-D).normalize(),t===nn)s[5].setComponents(f+c,v+u,m+g,I+D).normalize();else if(t===Gi)s[5].setComponents(c,u,g,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=fh.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new pt,Wr=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qn),n[s].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gr=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pc=new pt,Ho=new qi,xr=new gi,Pr=new X,vs=class extends Ht{constructor(e=new Tt,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,e.ray.intersectsSphere(xr)===!1)return;Pc.copy(s).invert(),Ho.copy(e.ray).applyMatrix4(Pc);let l=r/s.getMaxScaleOnAxis(),c=l*l,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=u,M=v;_<M;_++){let g=f.getX(_);Pr.fromBufferAttribute(d,g),yc(Pr,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let _=u,M=v;_<M;_++)Pr.fromBufferAttribute(d,_),yc(Pr,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function yc(i,e,t,n,s,r,a){let l=Ho.distanceSqToPoint(i);if(l<t){let c=new X;Ho.closestPointToPoint(i,c),c.applyMatrix4(n);let f=s.ray.origin.distanceTo(c);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bs=class extends Yt{constructor(e=[],t=Vn,n,s,r,a,l,c,f,A){super(e,t,n,s,r,a,l,c,f,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bn=class extends Yt{constructor(e,t,n=pn,s,r,a,l=ft,c=ft,f,A=xn,d=1){if(A!==xn&&A!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,l,c,A,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ws=class extends Bn{constructor(e,t=pn,n=Vn,s,r,a=ft,l=ft,c,f=xn){let A={width:e,height:e,depth:1},d=[A,A,A,A,A,A];super(e,e,t,n,s,r,a,l,c,f),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],f=[],A=[],d=[],u=0,v=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(A,3)),this.setAttribute("uv",new wt(d,2));function _(M,g,m,y,R,D,I,p,o,h,b){let w=D/o,S=I/h,C=D/2,E=I/2,N=p/2,V=o+1,H=h+1,k=0,B=0,F=new X;for(let O=0;O<H;O++){let q=O*S-E;for(let se=0;se<V;se++){let Ne=se*w-C;F[M]=Ne*y,F[g]=q*R,F[m]=N,f.push(F.x,F.y,F.z),F[M]=0,F[g]=0,F[m]=p>0?1:-1,A.push(F.x,F.y,F.z),d.push(se/o),d.push(1-O/h),k+=1}}for(let O=0;O<h;O++)for(let q=0;q<o;q++){let se=u+q+V*O,Ne=u+q+V*(O+1),J=u+(q+1)+V*(O+1),ie=u+(q+1)+V*O;c.push(se,Ne,ie),c.push(Ne,J,ie),B+=6}l.addGroup(v,B,b),v+=B,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vi=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),f=l+1,A=c+1,d=e/l,u=t/c,v=[],_=[],M=[],g=[];for(let m=0;m<A;m++){let y=m*u-a;for(let R=0;R<f;R++){let D=R*d-r;_.push(D,-y,0),M.push(0,0,1),g.push(R/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<l;y++){let R=y+f*m,D=y+f*(m+1),I=y+1+f*(m+1),p=y+1+f*m;v.push(R,D,p),v.push(D,I,p)}this.setIndex(v),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(M,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Si(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sc(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Si(i[t]);for(let s in n)e[s]=n[s]}return e}function Sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var gA={clone:Si,merge:kt},dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=hh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ps=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yr=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jr=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oo,endingEnd:Oo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Bo:r=e,l=2*t-n;break;case Vo:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bo:a=e,c=2*n-t;break;case Vo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let f=(n-t)*.5,A=this.valueSize;this._weightPrev=f/(t-l),this._weightNext=f/(c-n),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,f=c-l,A=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,v=this._weightNext,_=(n-t)/(s-t),M=_*_,g=M*_,m=-u*g+2*u*M-u*_,y=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*_+1,R=(-1-v)*g+(1.5+v)*M+.5*_,D=v*g-v*M;for(let I=0;I!==l;++I)r[I]=m*a[A+I]+y*a[f+I]+R*a[c+I]+D*a[d+I];return r}},qr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,f=c-l,A=(n-t)/(s-t),d=1-A;for(let u=0;u!==l;++u)r[u]=a[f+u]*d+a[c+u]*A;return r}},Zr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kr=class extends Kn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,f=c-l,A=this.inTangents,d=this.outTangents;if(!A||!d){let _=(n-t)/(s-t),M=1-_;for(let g=0;g!==l;++g)r[g]=a[f+g]*M+a[c+g]*_;return r}let u=l*2,v=e-1;for(let _=0;_!==l;++_){let M=a[f+_],g=a[c+_],m=v*u+_*2,y=d[m],R=d[m+1],D=e*u+_*2,I=A[D],p=A[D+1],o=mh(n,t,y,I,s);r[_]=vA(o,M,R,p,g)}return r}};function vA(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ph(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mh(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=vA(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=ph(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var $t=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oi(t,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oi(e.times,Array),values:Oi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yr(e.settings)&&(n.settings={inTangents:Oi(e.settings.inTangents,Array),outTangents:Oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case Tr:t=this.InterpolantFactoryMethodSmooth;break;case Fo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Tr;case this.InterpolantFactoryMethodBezier:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yr(this.settings)&&(Mc(this.settings.inTangents,e),Mc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yr(this.settings)&&(Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&Wf(s))for(let l=0,c=s.length;l!==c;++l){let f=s[l];if(isNaN(f)){He("KeyframeTrack: Value is not a valid number.",this,l,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tr,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,f=e[l],A=e[l+1];if(f!==A&&(l!==1||f!==e[0]))if(s)c=!0;else{let d=l*n,u=d-n,v=d+n;for(let _=0;_!==n;++_){let M=t[d+_];if(M!==t[u+_]||M!==t[v+_]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let d=l*n,u=a*n;for(let v=0;v!==n;++v)t[u+v]=t[d+v]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,f=0;f!==n;++f)t[c+f]=t[l+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=Fr;var Qn=class extends $t{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=fs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="color";var $r=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};$r.prototype.ValueTypeName="number";var ea=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),f=e*l;for(let A=f+l;f!==A;f+=4)yn.slerpFlat(r,0,a,f-l,a,f,c);return r}},ys=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends $t{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=fs;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="vector";var na=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(A){l++,r===!1&&s.onStart!==void 0&&s.onStart(A,a,l),r=!0},this.itemEnd=function(A){a++,s.onProgress!==void 0&&s.onProgress(A,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,d){return f.push(A,d),this},this.removeHandler=function(A){let d=f.indexOf(A);return d!==-1&&f.splice(d,2),this},this.getHandler=function(A){for(let d=0,u=f.length;d<u;d+=2){let v=f[d],_=f[d+1];if(v.global&&(v.lastIndex=0),v.test(A))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bA=new na,ia=class{constructor(e){this.manager=e!==void 0?e:bA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bi=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uo=new pt,Tc=new X,Ec=new X,sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Nt,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,f=s?s.y/r.y:0;e.coordinateSystem===Gi||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),t.multiply(Uo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sr=new X,Mr=new yn,vn=new X,Ms=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sr,Mr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,Mr,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sr,Mr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,Mr,vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jn=new X,Cc=new et,Rc=new et,Bt=class extends Ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Cc,Rc),t.subVectors(Rc,Cc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/f,s*=a.width/c,n*=a.height/f}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wi=class extends Ms{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,l-=A*this.view.offsetY,c=l-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wo=class extends sa{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Wo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bi=-90,Vi=1,Zi=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Bi,Vi,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Bi,Vi,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Bi,Vi,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Bi,Vi,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Bi,Vi,e,t);c.layers=this.layers,this.add(c);let f=new Bt(Bi,Vi,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let f of t)this.remove(f);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,f,A]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(d,u,v),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ra=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xl="\\[\\]\\.:\\/",_h=new RegExp("["+xl+"]","g"),Pl="[^"+xl+"]",gh="[^"+xl.replace("\\.","")+"]",vh=/((?:WC+[\/:])*)/.source.replace("WC",Pl),bh=/(WCOD+)?/.source.replace("WCOD",gh),wh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),xh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),Ph=new RegExp("^"+vh+bh+wh+xh+"$"),yh=["material","materials","bones","map"],Dr=["__proto__","constructor","prototype"],Go=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_h,"")}static parseTrackName(e){let t=Ph.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dr.includes(n)||Dr.includes(t.objectIndex)||Dr.includes(s)||Dr.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let A=0;A<e.length;A++)if(e[A].name===f){f=A;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[s];if(a===void 0){let f=t.nodeName;He("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Go;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sg=new Float32Array(1);var Ic=new pt,Ts=class{constructor(e,t,n=0,s=1/0){this.ray=new qi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ic.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ic),this}intersectObject(e,t=!0,n=[]){return Xo(e,this,n,t),n.sort(Lc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xo(e[s],this,n,t);return n.sort(Lc),n}};function Lc(i,e){return i.distance-e.distance}function Xo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Xo(r[a],e,t,!0)}}var Yo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function yl(i,e,t,n){let s=Sh(n);switch(t){case hl:return i*e;case ul:return i*e/s.components*s.byteLength;case fa:return i*e/s.components*s.byteLength;case ni:return i*e*2/s.components*s.byteLength;case ha:return i*e*2/s.components*s.byteLength;case dl:return i*e*3/s.components*s.byteLength;case Gt:return i*e*4/s.components*s.byteLength;case da:return i*e*4/s.components*s.byteLength;case Is:case Ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:case _a:return Math.max(i,16)*Math.max(e,8)/4;case ua:case ma:return Math.max(i,8)*Math.max(e,8)/2;case ga:case va:case wa:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case zs:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Us:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sh(i){switch(i){case Nt:case ll:return{byteLength:1,components:1};case $i:case cl:case mn:return{byteLength:2,components:1};case ca:case Aa:return{byteLength:2,components:4};case pn:case la:case rn:return{byteLength:4,components:1};case Al:case fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function HA(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dh(i){let e=new WeakMap;function t(c,f){let A=c.array,d=c.usage,u=A.byteLength,v=i.createBuffer();i.bindBuffer(f,v),i.bufferData(f,A,d),c.onUploadCallback();let _;if(A instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)_=i.HALF_FLOAT;else if(A instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)_=i.SHORT;else if(A instanceof Uint32Array)_=i.UNSIGNED_INT;else if(A instanceof Int32Array)_=i.INT;else if(A instanceof Int8Array)_=i.BYTE;else if(A instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:v,type:_,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,f,A){let d=f.array,u=f.updateRanges;if(i.bindBuffer(A,c),u.length===0)i.bufferSubData(A,0,d);else{u.sort(s);let v=0;for(let _=1;_<u.length;_++){let M=u[v],g=u[_];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++v,u[v]=g)}u.length=v+1;for(let _=0,M=u.length;_<M;_++){let g=u[_];i.bufferSubData(A,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(c,f){return c.start-f.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=e.get(c);f&&(i.deleteBuffer(f.buffer),e.delete(c))}function l(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=e.get(c);if(A===void 0)e.set(c,t(c,f));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,c,f),A.version=c.version}}return{get:r,remove:a,update:l}}var Th=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ch=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ih=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,od=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ud=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Md=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ed=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ud=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,iu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,su=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ru=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,au=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ou=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Au=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,du=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_u=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ku=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ou=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hu=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ju=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ju=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ku=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$u=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ep=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ip=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ap=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Th,alphahash_pars_fragment:Eh,alphamap_fragment:Ch,alphamap_pars_fragment:Rh,alphatest_fragment:Ih,alphatest_pars_fragment:Lh,aomap_fragment:Nh,aomap_pars_fragment:kh,batching_pars_vertex:zh,batching_vertex:Uh,begin_vertex:Fh,beginnormal_vertex:Oh,bsdfs:Bh,iridescence_fragment:Vh,bumpmap_pars_fragment:Hh,clipping_planes_fragment:Wh,clipping_planes_pars_fragment:Gh,clipping_planes_pars_vertex:Xh,clipping_planes_vertex:Yh,color_fragment:Jh,color_pars_fragment:jh,color_pars_vertex:qh,color_vertex:Zh,common:Kh,defaultnormal_vertex:Qh,displacementmap_pars_vertex:$h,displacementmap_vertex:ed,emissivemap_fragment:td,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:ad,envmap_pars_fragment:od,envmap_pars_vertex:ld,envmap_physical_pars_fragment:vd,envmap_vertex:cd,fog_vertex:Ad,fog_pars_vertex:fd,fog_fragment:hd,fog_pars_fragment:dd,gradientmap_pars_fragment:ud,lightmap_pars_fragment:pd,lights_lambert_fragment:md,lights_lambert_pars_fragment:_d,lights_pars_begin:gd,lights_toon_fragment:bd,lights_toon_pars_fragment:wd,lights_phong_fragment:xd,lights_phong_pars_fragment:Pd,lights_physical_fragment:yd,lights_physical_pars_fragment:Sd,lights_fragment_begin:Md,lights_fragment_maps:Dd,lights_fragment_end:Td,lightprobes_pars_fragment:Ed,logdepthbuf_fragment:Cd,logdepthbuf_pars_fragment:Rd,logdepthbuf_pars_vertex:Id,logdepthbuf_vertex:Ld,map_fragment:Nd,map_pars_fragment:kd,map_particle_fragment:zd,map_particle_pars_fragment:Ud,metalnessmap_fragment:Fd,metalnessmap_pars_fragment:Od,morphinstance_vertex:Bd,morphcolor_vertex:Vd,morphnormal_vertex:Hd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Gd,normal_fragment_begin:Xd,normal_fragment_maps:Yd,normal_pars_fragment:Jd,normal_pars_vertex:jd,normal_vertex:qd,normalmap_pars_fragment:Zd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:Qd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:eu,opaque_fragment:tu,packing:nu,premultiplied_alpha_fragment:iu,project_vertex:su,dithering_fragment:ru,dithering_pars_fragment:au,roughnessmap_fragment:ou,roughnessmap_pars_fragment:lu,shadowmap_pars_fragment:cu,shadowmap_pars_vertex:Au,shadowmap_vertex:fu,shadowmask_pars_fragment:hu,skinbase_vertex:du,skinning_pars_vertex:uu,skinning_vertex:pu,skinnormal_vertex:mu,specularmap_fragment:_u,specularmap_pars_fragment:gu,tonemapping_fragment:vu,tonemapping_pars_fragment:bu,transmission_fragment:wu,transmission_pars_fragment:xu,uv_pars_fragment:Pu,uv_pars_vertex:yu,uv_vertex:Su,worldpos_vertex:Mu,background_vert:Du,background_frag:Tu,backgroundCube_vert:Eu,backgroundCube_frag:Cu,cube_vert:Ru,cube_frag:Iu,depth_vert:Lu,depth_frag:Nu,distance_vert:ku,distance_frag:zu,equirect_vert:Uu,equirect_frag:Fu,linedashed_vert:Ou,linedashed_frag:Bu,meshbasic_vert:Vu,meshbasic_frag:Hu,meshlambert_vert:Wu,meshlambert_frag:Gu,meshmatcap_vert:Xu,meshmatcap_frag:Yu,meshnormal_vert:Ju,meshnormal_frag:ju,meshphong_vert:qu,meshphong_frag:Zu,meshphysical_vert:Ku,meshphysical_frag:Qu,meshtoon_vert:$u,meshtoon_frag:ep,points_vert:tp,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},Vs=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:xi});r.uniforms.tEquirect.value=t;let a=new Et(s,r),l=t.minFilter;return t.minFilter===en&&(t.minFilter=Vt),new Zi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ja=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zi(1,10,null),this._boxMesh=new Et(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Vn||e.mapping===ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=xA(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wA(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qa(i,e,t){return new Vs(i,{minFilter:en,generateMipmaps:e,type:mn,colorSpace:hs,depthBuffer:t})}function ns(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Wt,blending:xi,depthTest:!1,depthWrite:!1})}function wA(i){return ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xA(i){return ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var op=256,PA=256,lp=512,Dl=class{constructor(e){this._cubeMapGenerator=new ja(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xa(6/r),16),op),l=Math.min(2*a,PA),c=2/l,f=2/a,A=Math.max(Math.sqrt(Math.max(r*r-f*f/3-c*c/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qa(a,!1,!1),n.texture.minFilter=Vt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cp());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Vn||e.mapping===ti?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xa(s),PA),lp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cp(){return ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Se={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},En={basic:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:kt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:kt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:kt([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:kt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:kt([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:kt([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:kt([Se.common,Se.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:kt([Se.lights,Se.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};En.physical={uniforms:kt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ya={r:0,b:0,g:0},Ap=new pt,WA=new Ye;WA.set(-1,0,0,0,1,0,0,0,1);function fp(i,e,t,n,s,r){let a=new je(0),l=s===!0?0:1,c,f,A=null,d=0,u=null,v=new WeakMap,_=null;function M(I){let p=I.isScene===!0?I.background:null;if(p&&p.isTexture){let o=p.mapping;(o===Vn||o===ti||o===Cs||o===Rs)&&I.backgroundBlurriness>0&&p.isPMREMTexture===!1?p=g(I):p=e.get(p)}return p}function g(I){let p=I.background,o=v.get(I);o===void 0&&(o={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){o.texture.removeEventListener("dispose",o.onTextureDispose),o.texture=null,o.renderTarget.dispose(),o.renderTarget=null}},v.set(I,o));let h=I.backgroundBlurriness;if(o.texture!==p||o.version!==p.pmremVersion||o.blurriness!==h){let b=p.image;if(!(b&&(p.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;_===null&&(_=new Dl(i)),o.renderTarget=_.fromTexture(p,h,o.renderTarget),o.texture!==p&&(o.texture!==null&&o.texture.removeEventListener("dispose",o.onTextureDispose),p.addEventListener("dispose",o.onTextureDispose),o.texture=p),o.version=p.pmremVersion,o.blurriness=h}return o.renderTarget.texture}function m(I){let p=!1,o=M(I);o===null?R(a,l):o&&o.isColor&&(R(o,1),p=!0);let h=i.xr.getEnvironmentBlendMode();h==="additive"?t.buffers.color.setClear(0,0,0,1,r):h==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||p)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,p){let o=M(p);o&&o.isCubeTexture?(f===void 0&&(f=new Et(new Zn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Si(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(h,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=o,f.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ap.makeRotationFromEuler(p.backgroundRotation)).transpose(),o.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(WA),f.material.toneMapped=it.getTransfer(o.colorSpace)!==At,(A!==o||d!==o.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,A=o,d=o.version,u=i.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null)):o&&o.isTexture&&(c===void 0&&(c=new Et(new vi(2,2),new Qt({name:"BackgroundMaterial",uniforms:Si(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=o,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=it.getTransfer(o.colorSpace)!==At,o.matrixAutoUpdate===!0&&o.updateMatrix(),c.material.uniforms.uvTransform.value.copy(o.matrix),(A!==o||d!==o.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,A=o,d=o.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function R(I,p){I.getRGB(Ya,wl(i)),t.buffers.color.setClear(Ya.r,Ya.g,Ya.b,p,r)}function D(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(I,p=1){a.set(I),l=p,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,R(a,l)},render:m,addToRenderList:y,dispose:D}}function hp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(S,C,E,N,V){let H=!1,k=d(S,N,E,C);r!==k&&(r=k,f(r.object)),H=v(S,N,E,V),H&&_(S,N,E,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,D(S,C,E,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function f(S){return i.bindVertexArray(S)}function A(S){return i.deleteVertexArray(S)}function d(S,C,E,N){let V=N.wireframe===!0,H=n[C.id];H===void 0&&(H={},n[C.id]=H);let k=S.isInstancedMesh===!0?S.id:0,B=H[k];B===void 0&&(B={},H[k]=B);let F=B[E.id];F===void 0&&(F={},B[E.id]=F);let O=F[V];return O===void 0&&(O=u(c()),F[V]=O),O}function u(S){let C=[],E=[],N=[];for(let V=0;V<t;V++)C[V]=0,E[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:N,object:S,attributes:{},index:null}}function v(S,C,E,N){let V=r.attributes,H=C.attributes,k=0,B=E.getAttributes();for(let F in B)if(B[F].location>=0){let q=V[F],se=H[F];if(se===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function _(S,C,E,N){let V={},H=C.attributes,k=0,B=E.getAttributes();for(let F in B)if(B[F].location>=0){let q=H[F];q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),V[F]=se,k++}r.attributes=V,r.attributesNum=k,r.index=N}function M(){let S=r.newAttributes;for(let C=0,E=S.length;C<E;C++)S[C]=0}function g(S){m(S,0)}function m(S,C){let E=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;E[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),V[S]!==C&&(i.vertexAttribDivisor(S,C),V[S]=C)}function y(){let S=r.newAttributes,C=r.enabledAttributes;for(let E=0,N=C.length;E<N;E++)C[E]!==S[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function R(S,C,E,N,V,H,k){k===!0?i.vertexAttribIPointer(S,C,E,V,H):i.vertexAttribPointer(S,C,E,N,V,H)}function D(S,C,E,N){M();let V=N.attributes,H=E.getAttributes(),k=C.defaultAttributeValues;for(let B in H){let F=H[B];if(F.location>=0){let O=V[B];if(O===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let q=O.normalized,se=O.itemSize,Ne=e.get(O);if(Ne===void 0)continue;let J=Ne.buffer,ie=Ne.type,Ae=Ne.bytesPerElement,ge=ie===i.INT||ie===i.UNSIGNED_INT||O.gpuType===la;if(O.isInterleavedBufferAttribute){let K=O.data,Z=K.isInterleavedBuffer===!0?K.stride:K.itemSize,we=O.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let le=0;le<F.locationSize;le++)m(F.location+le,K.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<F.locationSize;le++)g(F.location+le);i.bindBuffer(i.ARRAY_BUFFER,J);for(let le=0;le<F.locationSize;le++)R(F.location+le,se/F.locationSize,ie,q,Z*Ae,(we+se/F.locationSize*le)*Ae,ge)}else{if(O.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)m(F.location+K,O.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let K=0;K<F.locationSize;K++)g(F.location+K);i.bindBuffer(i.ARRAY_BUFFER,J);for(let K=0;K<F.locationSize;K++)R(F.location+K,se/F.locationSize,ie,q,se*Ae,se/F.locationSize*K*Ae,ge)}}else if(k!==void 0){let q=k[B];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(F.location,q);break;case 3:i.vertexAttrib3fv(F.location,q);break;case 4:i.vertexAttrib4fv(F.location,q);break;default:i.vertexAttrib1fv(F.location,q)}}}}y()}function I(){b();for(let S in n){let C=n[S];for(let E in C){let N=C[E];for(let V in N){let H=N[V];for(let k in H)A(H[k].object),delete H[k];delete N[V]}}delete n[S]}}function p(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let E in C){let N=C[E];for(let V in N){let H=N[V];for(let k in H)A(H[k].object),delete H[k];delete N[V]}}delete n[S.id]}function o(S){for(let C in n){let E=n[C];for(let N in E){let V=E[N];if(V[S.id]===void 0)continue;let H=V[S.id];for(let k in H)A(H[k].object),delete H[k];delete V[S.id]}}}function h(S){for(let C in n){let E=n[C],N=S.isInstancedMesh===!0?S.id:0,V=E[N];if(V!==void 0){for(let H in V){let k=V[H];for(let B in k)A(k[B].object),delete k[B];delete V[H]}delete E[N],Object.keys(E).length===0&&delete n[C]}}}function b(){w(),a=!0,r!==s&&(r=s,f(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:b,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:p,releaseStatesOfObject:h,releaseStatesOfProgram:o,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function dp(i,e,t){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,A){A!==0&&(i.drawArraysInstanced(n,c,f,A),t.update(f,n,A))}function l(c,f,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,A);let u=0;for(let v=0;v<A;v++)u+=f[v];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function up(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let o=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(o){return!(o!==Gt&&n.convert(o)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(o){let h=o===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(o!==Nt&&o!==rn&&!h&&n.convert(o)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(o){if(o==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",A=c(f);A!==f&&(Xe("WebGLRenderer:",f,"not supported, using",A,"instead."),f=A);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),p=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:v,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:D,maxSamples:I,samples:p}}function pp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new dn,l=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let v=d.length!==0||u||n!==0||s;return s=u,n=d.length,v},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=A(d,u,0)},this.setState=function(d,u,v){let _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?A(null):f();else{let y=r?0:n,R=y*4,D=m.clippingState||null;c.value=D,D=A(_,u,R,v);for(let I=0;I!==R;++I)D[I]=t[I];m.clippingState=D,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function A(d,u,v,_){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=c.value,_!==!0||g===null){let m=v+M*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,D=v;R!==M;++R,D+=4)a.copy(d[R]).applyMatrix4(y,l),a.normal.toArray(g,D),g[D+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var yA=256,mp=3,_p=20,GA=256,XA=16,gp=3,vp=new X,bp=new je,Za=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ja(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=vp}=r,c=this._renderer;this._setSize(a);let f=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,v=c.autoClearDepth,_=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(bp));let g=new Zi(n,s,A);return g.position.copy(l),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=v,c.autoClearStencil=_,e.background=M,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yA,Xa(e))}_fromTexture(e,t){e.mapping===Vn||e.mapping===ti?this._setSize(e.image.length===0?yA:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qa(e,!1,!1),n=Math.log2(e)-mp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wp(),this._integrationMaterial=xp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/XA);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-gp)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(GA*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function wp(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${GA}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xp(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:XA}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pp(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_p}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,v=!1){return u==null?null:v?a(u):r(u)}function r(u){if(u&&u.isTexture){let v=u.mapping;if(v===Cs||v===Rs)if(e.has(u)){let _=e.get(u).texture;return l(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Vs(_.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",f),l(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let v=u.mapping,_=v===Cs||v===Rs,M=v===Vn||v===ti;if(_||M){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Za(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return _&&y&&y.height>0||M&&y&&c(y)?(n===null&&(n=new Za(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",A),g.texture):null}}}return u}function l(u,v){return v===Cs?u.mapping=Vn:v===Rs&&(u.mapping=ti),u}function c(u){let v=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&v++;return v===_}function f(u){let v=u.target;v.removeEventListener("dispose",f);let _=e.get(v);_!==void 0&&(e.delete(v),_.dispose())}function A(u){let v=u.target;v.removeEventListener("dispose",A);let _=t.get(v);_!==void 0&&(t.delete(v),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Sp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Mp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function f(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function A(_){let M=_.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function d(_){let M=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let y=M!==null?M.count:g.count-1,R=g.count>=65535?gs:_s,D=new R(Math.ceil(y/3)*6,1),I=D.array;if(M!==null){let o=M.array;m=M.version;for(let h=0,b=0;h<y;h+=3){let w=o[h+0],S=o[h+1],C=o[h+2];I[b++]=w,I[b++]=S,I[b++]=S,I[b++]=C,I[b++]=C,I[b++]=w}}else{m=g.version;for(let o=0,h=0;o<y;o+=3){let b=o+0,w=o+1,S=o+2;I[h++]=b,I[h++]=w,I[h++]=w,I[h++]=S,I[h++]=S,I[h++]=b}}D.version=m;let p=r.get(_);p&&e.remove(p),r.set(_,D)}function u(_){let M=r.get(_);if(M){let g=_.index;g!==null&&M.version<g.version&&d(_)}else d(_);return r.get(_)}function v(){for(let _ in s){let M=s[_].deref();M!==void 0&&c(M)}}return{get:f,update:A,getWireframeAttribute:u,dispose:v}}function Dp(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function f(d,u,v){v!==0&&(i.drawElementsInstanced(n,u,r,d*a,v),t.update(u,n,v))}function A(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,v);let M=0;for(let g=0;g<v;g++)M+=u[g];t.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=A}function Tp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,e,t){let n=new WeakMap,s=new mt;function r(a,l,c){let f=a.morphTargetInfluences,A=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=A!==void 0?A.length:0,u=n.get(l);if(u===void 0||u.count!==d){let b=function(){o.dispose(),n.delete(l),l.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],R=0;v===!0&&(R=1),_===!0&&(R=2),M===!0&&(R=3);let D=l.attributes.position.count*R,I=1;D>e.maxTextureSize&&(I=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let p=new Float32Array(D*I*4*d),o=new mi(p,D,I,d);o.type=rn,o.needsUpdate=!0;let h=R*4;for(let w=0;w<d;w++){let S=g[w],C=m[w],E=y[w],N=D*I*4*w;for(let V=0;V<S.count;V++){let H=V*h;v===!0&&(s.fromBufferAttribute(S,V),p[N+H+0]=s.x,p[N+H+1]=s.y,p[N+H+2]=s.z,p[N+H+3]=0),_===!0&&(s.fromBufferAttribute(C,V),p[N+H+4]=s.x,p[N+H+5]=s.y,p[N+H+6]=s.z,p[N+H+7]=0),M===!0&&(s.fromBufferAttribute(E,V),p[N+H+8]=s.x,p[N+H+9]=s.y,p[N+H+10]=s.z,p[N+H+11]=E.itemSize===4?s.w:1)}}u={count:d,texture:o,size:new et(D,I)},n.set(l,u),l.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let M=0;M<f.length;M++)v+=f[M];let _=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",f)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cp(i,e,t,n,s){let r=new WeakMap;function a(f){let A=s.render.frame,d=f.geometry,u=e.get(f,d);if(r.get(u)!==A&&(e.update(u),r.set(u,A)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),r.get(f)!==A&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,A))),f.isSkinnedMesh){let v=f.skeleton;r.get(v)!==A&&(v.update(),r.set(v,A))}return u}function l(){r=new WeakMap}function c(f){let A=f.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:a,dispose:l}}var Rp={[$o]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function Ip(i,e,t,n,s,r){let a=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,f=null,A=new Tt;A.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Et(A,d),v=new wi(-1,1,1,-1,0,1),_=null,M=null,g=!1,m,y=null,R=[],D=!1,I=performance.now();this.setSize=function(p,o){a.setSize(p,o),l!==null&&l.setSize(p,o),c!==null&&c.setSize(p,o);for(let h=0;h<R.length;h++){let b=R[h];b.setSize&&b.setSize(p,o)}},this.setEffects=function(p){R=p,D=R.length>0&&R[0].isRenderPass===!0;let o=a.width,h=a.height;R.length>0&&l===null&&(l=new Kt(o,h,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(o,h,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&R.some(w=>w.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&f===null&&(f=new Bn(o,h),r===!0&&(f.format=Dn,f.type=yi)),a.dispose(),a.depthTexture=b?f:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let w=0;w<R.length;w++){let S=R[w];S.setSize&&S.setSize(o,h),b&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(f)}},this.begin=function(p,o){if(g||p.toneMapping===Mn&&R.length===0)return!1;if(y=o,o!==null){let h=o.width,b=o.height;(a.width!==h||a.height!==b)&&this.setSize(h,b)}return D===!1&&p.setRenderTarget(a),m=p.toneMapping,p.toneMapping=Mn,!0},this.hasRenderPass=function(){return D},this.end=function(p){p.toneMapping=m,g=!0;let o=performance.now(),h=(o-I)/1e3;I=o;let b=a,w=l;for(let S=0;S<R.length;S++){let C=R[S];C.enabled!==!1&&(C.render(p,w,b,h),C.needsSwap!==!1&&(b=w,w=w===l?c:l))}if(_!==p.outputColorSpace||M!==p.toneMapping){_=p.outputColorSpace,M=p.toneMapping,d.defines={},it.getTransfer(_)===At&&(d.defines.SRGB_TRANSFER="");let S=Rp[M];S&&(d.defines[S]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,p.setRenderTarget(y),p.render(u,v),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f!==null&&f.dispose(),A.dispose(),d.dispose()}}var YA=new Yt,JA=new Bn(1,1),jA=new ws(1),qA=new mi,ZA=new Hr,KA=new bs,SA=[],MA=[],DA=new Float32Array(16),TA=new Float32Array(9),EA=new Float32Array(4);function is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=SA[s];if(r===void 0&&(r=new Float32Array(s),SA[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=MA[e];t===void 0&&(t=new Int32Array(e),MA[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Up(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;EA.set(n),i.uniformMatrix2fv(this.addr,!1,EA),Mt(t,n)}}function Fp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;TA.set(n),i.uniformMatrix3fv(this.addr,!1,TA),Mt(t,n)}}function Op(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;DA.set(n),i.uniformMatrix4fv(this.addr,!1,DA),Mt(t,n)}}function Bp(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function Hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function Gp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function Yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function Qa(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function jp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qa(JA):r=YA,t.setTexture2D(e||r,s)}function qp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ZA,s)}function Zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qa(jA):r=KA,t.setTextureCube(e||r,s)}function Kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qA,s)}function Qp(i){switch(i){case 5126:return Lp;case 35664:return Np;case 35665:return kp;case 35666:return zp;case 35674:return Up;case 35675:return Fp;case 35676:return Op;case 5124:case 35670:return Bp;case 35667:case 35671:return Vp;case 35668:case 35672:return Hp;case 35669:case 35673:return Wp;case 5125:return Gp;case 36294:return Xp;case 36295:return Yp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return jp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Zp;case 36289:case 36303:case 36311:case 36292:return Kp}}function $p(i,e){i.uniform1fv(this.addr,e)}function em(i,e){let t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function tm(i,e){let t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function nm(i,e){let t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function im(i,e){let t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sm(i,e){let t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rm(i,e){let t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function am(i,e){i.uniform1iv(this.addr,e)}function om(i,e){i.uniform2iv(this.addr,e)}function lm(i,e){i.uniform3iv(this.addr,e)}function cm(i,e){i.uniform4iv(this.addr,e)}function Am(i,e){i.uniform1uiv(this.addr,e)}function fm(i,e){i.uniform2uiv(this.addr,e)}function hm(i,e){i.uniform3uiv(this.addr,e)}function dm(i,e){i.uniform4uiv(this.addr,e)}function um(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qa(JA):a=YA;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function pm(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ZA,r[a])}function mm(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qa(jA):a=KA;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function _m(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qA,r[a])}function gm(i){switch(i){case 5126:return $p;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return Am;case 36294:return fm;case 36295:return hm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return _m}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qp(t.type)}},El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function CA(i,e){i.seq.push(e),i.map[e.id]=e}function vm(i,e,t){let n=i.name,s=n.length;for(Sl.lastIndex=0;;){let r=Sl.exec(n),a=Sl.lastIndex,l=r[1],c=r[2]==="]",f=r[3];if(c&&(l=l|0),f===void 0||f==="["&&a+2===s){CA(t,f===void 0?new Tl(l,i,e):new El(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Cl(l),CA(t,d)),t=d}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);vm(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function RA(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bm=37297,wm=0;function xm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var IA=new Ye;function Pm(i){it._getMatrix(IA,it.workingColorSpace,i);let e=`mat3( ${IA.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ds:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function LA(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xm(i.getShaderSource(e),l)}else return r}function ym(i,e){let t=Pm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sm={[$o]:"Linear",[el]:"Reinhard",[tl]:"Cineon",[nl]:"ACESFilmic",[sl]:"AgX",[rl]:"Neutral",[il]:"Custom"};function Mm(i,e){let t=Sm[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ja=new X;function Dm(){it.getLuminanceCoefficients(Ja);let i=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Em(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Bs(i){return i!==""}function NA(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kA(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(Rm,Im)}function Im(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rl(t)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zA(i){return i.replace(Lm,Nm)}function Nm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function UA(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var km={[Es]:"SHADOWMAP_TYPE_PCF",[Ki]:"SHADOWMAP_TYPE_VSM"};function zm(i){return km[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Um={[ti]:"ENVMAP_MODE_REFRACTION"};function Fm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Um[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Om={[aa]:"ENVMAP_BLENDING_MULTIPLY",[tA]:"ENVMAP_BLENDING_MIX",[nA]:"ENVMAP_BLENDING_ADD"};function Bm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Om[i.combine]||"ENVMAP_BLENDING_NONE"}function Vm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=zm(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Fm(t),d=Bm(t),u=Tm(t),v=Em(r),_=s.createProgram(),M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bs).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bs).join(`
`),g.length>0&&(g+=`
`)):(M=[UA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),g=[UA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+A:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Mn?Mm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ym("linearToOutputTexel",t.outputColorSpace),Dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),a=Rl(a),a=NA(a,t),a=kA(a,t),l=Rl(l),l=NA(l,t),l=kA(l,t),a=zA(a),l=zA(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+M+a,R=m+g+l,D=RA(s,s.VERTEX_SHADER,y),I=RA(s,s.FRAGMENT_SHADER,R);s.attachShader(_,D),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function p(w){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(_)||"",C=s.getShaderInfoLog(D)||"",E=s.getShaderInfoLog(I)||"",N=S.trim(),V=C.trim(),H=E.trim(),k=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,I);else{let F=LA(s,D,"vertex"),O=LA(s,I,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+F+`
`+O)}else N!==""?Xe("WebGLProgram: Program Info Log:",N):(V===""||H==="")&&(B=!1);B&&(w.diagnostics={runnable:k,programLog:N,vertexShader:{log:V,prefix:M},fragmentShader:{log:H,prefix:g}})}s.deleteShader(D),s.deleteShader(I),o=new es(s,_),h=Cm(s,_)}let o;this.getUniforms=function(){return o===void 0&&p(this),o};let h;this.getAttributes=function(){return h===void 0&&p(this),h};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,bm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=I,this}var Hm=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=Hm++,this.code=e,this.usedTimes=0}};function Wm(i){return i===ni||i===zs||i===Us}function Gm(i,e,t,n,s,r){let a=new Ji,l=new Il,c=new Set,f=[],A=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(o){return c.add(o),o===0?"uv":`uv${o}`}function _(o,h,b,w,S,C){let E=w.fog,N=S.geometry,V=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?w.environment:null,H=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,k=e.get(o.envMap||V,H),B=u[o.type],F=n.precision;o.precision!==null&&(F=n.getMaxPrecision(o.precision),F!==o.precision&&Xe("WebGLProgram.getParameters:",o.precision,"not supported, using",F,"instead."));let O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=O!==void 0?O.length:0,se=0;N.morphAttributes.position!==void 0&&(se=1),N.morphAttributes.normal!==void 0&&(se=2),N.morphAttributes.color!==void 0&&(se=3);let Ne,J,ie,Ae;if(B){let Pe=En[B];Ne=Pe.vertexShader,J=Pe.fragmentShader}else{Ne=o.vertexShader,J=o.fragmentShader;let Pe=l.getVertexShaderStage(o),qe=l.getFragmentShaderStage(o);l.update(o,Pe,qe),ie=Pe.id,Ae=qe.id}let ge=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Z=S.isInstancedMesh===!0,we=S.isBatchedMesh===!0,le=!!o.map,ce=!!o.matcap,ye=!!k,ve=ye&&k.isPMREMTexture===!0,Te=!!o.aoMap,Ve=!!o.lightMap,rt=!!o.bumpMap&&o.wireframe===!1,Ee=!!o.normalMap,tt=!!o.displacementMap,de=!!o.emissiveMap,De=!!o.metalnessMap,Oe=!!o.roughnessMap,Qe=o.anisotropy>0,z=o.clearcoat>0,at=o.diffuseRoughness>0,Be=o.dispersion>0,Ke=o.retroreflectivity>0,ne=o.iridescence>0,ot=o.sheen>0,Ce=o.transmission>0,Ue=Qe&&!!o.anisotropyMap,T=z&&!!o.clearcoatMap,x=z&&!!o.clearcoatNormalMap,W=z&&!!o.clearcoatRoughnessMap,re=at&&!!o.diffuseRoughnessMap,te=ne&&!!o.iridescenceMap,he=ne&&!!o.iridescenceThicknessMap,pe=ot&&!!o.sheenColorMap,$=ot&&!!o.sheenRoughnessMap,ee=!!o.specularMap,ue=!!o.specularColorMap,Re=!!o.specularIntensityMap,L=Ce&&!!o.transmissionMap,Q=Ce&&!!o.thicknessMap,ae=!!o.gradientMap,fe=!!o.alphaMap,be=o.alphaTest>0,xe=!!o.alphaHash,We=!!o.extensions,oe=Mn;o.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Je=ve?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:B,shaderType:o.type,shaderName:o.name,vertexShader:Ne,fragmentShader:J,defines:o.defines,customVertexShaderID:ie,customFragmentShaderID:Ae,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:F,batching:we,batchingColor:we&&S._colorsTexture!==null,instancing:Z,instancingColor:Z&&S.instanceColor!==null,instancingMorph:Z&&S.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:le,matcap:ce,envMap:ye,envMapMode:ye&&k.mapping,envMapPMREM:ve,envMapMaxLod:ve?Je.length-1:null,envMapSize:ve?Je[0].width:null,aoMap:Te,lightMap:Ve,bumpMap:rt,normalMap:Ee,displacementMap:tt,emissiveMap:de,normalMapObjectSpace:Ee&&o.normalMapType===rA,normalMapTangentSpace:Ee&&o.normalMapType===Ga,packedNormalMap:Ee&&o.normalMapType===Ga&&Wm(o.normalMap.format),metalnessMap:De,roughnessMap:Oe,anisotropy:Qe,anisotropyMap:Ue,clearcoat:z,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:at,diffuseRoughnessMap:re,dispersion:Be,retroreflection:Ke,iridescence:ne,iridescenceMap:te,iridescenceThicknessMap:he,sheen:ot,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:ee,specularColorMap:ue,specularIntensityMap:Re,transmission:Ce,transmissionMap:L,thicknessMap:Q,gradientMap:ae,opaque:o.transparent===!1&&o.blending===Qi&&o.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:xe,combine:o.combine,mapUv:le&&v(o.map.channel),aoMapUv:Te&&v(o.aoMap.channel),lightMapUv:Ve&&v(o.lightMap.channel),bumpMapUv:rt&&v(o.bumpMap.channel),normalMapUv:Ee&&v(o.normalMap.channel),displacementMapUv:tt&&v(o.displacementMap.channel),emissiveMapUv:de&&v(o.emissiveMap.channel),metalnessMapUv:De&&v(o.metalnessMap.channel),roughnessMapUv:Oe&&v(o.roughnessMap.channel),anisotropyMapUv:Ue&&v(o.anisotropyMap.channel),clearcoatMapUv:T&&v(o.clearcoatMap.channel),clearcoatNormalMapUv:x&&v(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&v(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&v(o.diffuseRoughnessMap.channel),iridescenceMapUv:te&&v(o.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(o.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(o.sheenColorMap.channel),sheenRoughnessMapUv:$&&v(o.sheenRoughnessMap.channel),specularMapUv:ee&&v(o.specularMap.channel),specularColorMapUv:ue&&v(o.specularColorMap.channel),specularIntensityMapUv:Re&&v(o.specularIntensityMap.channel),transmissionMapUv:L&&v(o.transmissionMap.channel),thicknessMapUv:Q&&v(o.thicknessMap.channel),alphaMapUv:fe&&v(o.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ee||Qe),vertexNormals:!!N.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!N.attributes.uv&&(le||fe),fog:!!E,useFog:o.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||N.attributes.normal===void 0&&Ee===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:se,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:o.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:le&&o.map.isVideoTexture===!0&&it.getTransfer(o.map.colorSpace)===At,decodeVideoTextureEmissive:de&&o.emissiveMap.isVideoTexture===!0&&it.getTransfer(o.emissiveMap.colorSpace)===At,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===sn,flipSided:o.side===Wt,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:We&&o.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&o.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function M(o){let h=[];if(o.shaderID?h.push(o.shaderID):(h.push(o.customVertexShaderID),h.push(o.customFragmentShaderID)),o.defines!==void 0)for(let b in o.defines)h.push(b),h.push(o.defines[b]);return o.isRawShaderMaterial===!1&&(g(h,o),m(h,o)),h.push(o.customProgramCacheKey),h.join()}function g(o,h){o.push(h.precision),o.push(h.outputColorSpace),o.push(h.envMapMode),o.push(h.envMapPMREM),o.push(h.envMapMaxLod),o.push(h.envMapSize),o.push(h.mapUv),o.push(h.alphaMapUv),o.push(h.lightMapUv),o.push(h.aoMapUv),o.push(h.bumpMapUv),o.push(h.normalMapUv),o.push(h.displacementMapUv),o.push(h.emissiveMapUv),o.push(h.metalnessMapUv),o.push(h.roughnessMapUv),o.push(h.anisotropyMapUv),o.push(h.clearcoatMapUv),o.push(h.clearcoatNormalMapUv),o.push(h.clearcoatRoughnessMapUv),o.push(h.diffuseRoughnessMapUv),o.push(h.iridescenceMapUv),o.push(h.iridescenceThicknessMapUv),o.push(h.sheenColorMapUv),o.push(h.sheenRoughnessMapUv),o.push(h.specularMapUv),o.push(h.specularColorMapUv),o.push(h.specularIntensityMapUv),o.push(h.transmissionMapUv),o.push(h.thicknessMapUv),o.push(h.combine),o.push(h.fogExp2),o.push(h.sizeAttenuation),o.push(h.morphTargetsCount),o.push(h.numSunLights),o.push(h.numDirLights),o.push(h.numPointLights),o.push(h.numSpotLights),o.push(h.numSpotLightMaps),o.push(h.numHemiLights),o.push(h.numRectAreaLights),o.push(h.numSunLightShadows),o.push(h.numDirLightShadows),o.push(h.numPointLightShadows),o.push(h.numSpotLightShadows),o.push(h.numSpotLightShadowsWithMaps),o.push(h.numLightProbeGrids),o.push(h.shadowMapType),o.push(h.toneMapping),o.push(h.numClippingPlanes),o.push(h.numClipIntersection),o.push(h.depthPacking)}function m(o,h){a.disableAll(),h.instancing&&a.enable(0),h.instancingColor&&a.enable(1),h.instancingMorph&&a.enable(2),h.matcap&&a.enable(3),h.envMap&&a.enable(4),h.normalMapObjectSpace&&a.enable(5),h.normalMapTangentSpace&&a.enable(6),h.clearcoat&&a.enable(7),h.iridescence&&a.enable(8),h.alphaTest&&a.enable(9),h.vertexColors&&a.enable(10),h.vertexAlphas&&a.enable(11),h.vertexUv1s&&a.enable(12),h.vertexUv2s&&a.enable(13),h.vertexUv3s&&a.enable(14),h.vertexTangents&&a.enable(15),h.anisotropy&&a.enable(16),h.alphaHash&&a.enable(17),h.batching&&a.enable(18),h.dispersion&&a.enable(19),h.retroreflection&&a.enable(24),h.diffuseRoughness&&a.enable(25),h.batchingColor&&a.enable(20),h.gradientMap&&a.enable(21),h.packedNormalMap&&a.enable(22),h.vertexNormals&&a.enable(23),o.push(a.mask),a.disableAll(),h.fog&&a.enable(0),h.useFog&&a.enable(1),h.flatShading&&a.enable(2),h.logarithmicDepthBuffer&&a.enable(3),h.reversedDepthBuffer&&a.enable(4),h.skinning&&a.enable(5),h.morphTargets&&a.enable(6),h.morphNormals&&a.enable(7),h.morphColors&&a.enable(8),h.premultipliedAlpha&&a.enable(9),h.shadowMapEnabled&&a.enable(10),h.doubleSided&&a.enable(11),h.flipSided&&a.enable(12),h.useDepthPacking&&a.enable(13),h.dithering&&a.enable(14),h.transmission&&a.enable(15),h.sheen&&a.enable(16),h.opaque&&a.enable(17),h.pointsUvs&&a.enable(18),h.decodeVideoTexture&&a.enable(19),h.decodeVideoTextureEmissive&&a.enable(20),h.alphaToCoverage&&a.enable(21),h.numLightProbeGrids>0&&a.enable(22),h.hasPositionAttribute&&a.enable(23),o.push(a.mask)}function y(o){let h=u[o.type],b;if(h){let w=En[h];b=gA.clone(w.uniforms)}else b=o.uniforms;return b}function R(o,h){let b=A.get(h);return b!==void 0?++b.usedTimes:(b=new Vm(i,h,o,s),f.push(b),A.set(h,b)),b}function D(o){if(--o.usedTimes===0){let h=f.indexOf(o);f[h]=f[f.length-1],f.pop(),A.delete(o.cacheKey),o.destroy()}}function I(o){l.remove(o)}function p(){l.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:y,acquireProgram:R,releaseProgram:D,releaseShaderCache:I,programs:f,dispose:p}}function Xm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function FA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function OA(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let v=0;return u.isInstancedMesh&&(v+=2),u.isSkinnedMesh&&(v+=1),v}function l(u,v,_,M,g,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:v,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=v,y.material=_,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function c(u,v,_,M,g,m,y){y.reversedDepth===!0&&(g=-g);let R=l(u,v,_,M,g,m);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function f(u,v,_,M,g,m){let y=l(u,v,_,M,g,m);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function A(u,v){t.length>1&&t.sort(u||Ym),n.length>1&&n.sort(v||FA),s.length>1&&s.sort(v||FA)}function d(){for(let u=e,v=i.length;u<v;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:f,finish:d,sort:A}}function Jm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new OA,i.set(n,[a])):s>=r.length?(a=new OA,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new je};break;case"SpotLight":t={position:new X,direction:new X,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function qm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zm=0;function Km(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qm(i){let e=new jm,t=qm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new pt,a=new pt;function l(f){let A=0,d=0,u=0,v=0,_=0,M=0,g=0,m=0,y=0,R=0,D=0,I=0,p=0,o=0,h=0,b=0;f.sort(Km);for(let S=0,C=f.length;S<C;S++){let E=f[S],N=E.color,V=E.intensity,H=E.distance,k=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ni?k=E.shadow.map.texture:k=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)A+=N.r*V,d+=N.g*V,u+=N.b*V;else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,O=t.get(E);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[_]=O,n.sunShadowMap[_]=k;let q=F.getViewportCount();for(let se=0;se<q;se++)n.sunShadowMatrix[M+se]=F.getMatrix(se),n.sunShadowCascade[M+se]=F._cascadeData[se];M+=q,_++}n.sun[v]=B,v++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,O=t.get(E);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=E.shadow.matrix,I++}n.directional[g]=B,g++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(N).multiplyScalar(V),B.distance=H,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[y]=B;let F=E.shadow;if(E.map&&(n.spotLightMap[h]=E.map,h++,F.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[y]=F.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=k,o++}y++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(N).multiplyScalar(V),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[R]=B,R++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let F=E.shadow,O=t.get(E);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=E.shadow.matrix,p++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(V),B.groundColor.copy(E.groundColor).multiplyScalar(V),n.hemi[D]=B,D++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=d,n.ambient[2]=u;let w=n.hash;(w.sunLength!==v||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==R||w.hemiLength!==D||w.numSunShadows!==_||w.numDirectionalShadows!==I||w.numPointShadows!==p||w.numSpotShadows!==o||w.numSpotMaps!==h)&&(n.sun.length=v,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=m,n.hemi.length=D,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=p,n.pointShadowMap.length=p,n.pointShadowMatrix.length=p,n.spotShadow.length=o,n.spotShadowMap.length=o,n.spotLightMatrix.length=o+h-b,n.spotLightMap.length=h,n.numSpotLightShadowsWithMaps=b,w.sunLength=v,w.directionalLength=g,w.pointLength=m,w.spotLength=y,w.rectAreaLength=R,w.hemiLength=D,w.numSunShadows=_,w.numDirectionalShadows=I,w.numPointShadows=p,w.numSpotShadows=o,w.numSpotMaps=h,n.version=Zm++)}function c(f,A){let d=0,u=0,v=0,_=0,M=0,g=0,m=A.matrixWorldInverse;for(let y=0,R=f.length;y<R;y++){let D=f[y];if(D.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(m),d++}else if(D.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),u++}else if(D.isSpotLight){let I=n.spot[_];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),_++}else if(D.isRectAreaLight){let I=n.rectArea[M];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(D.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),M++}else if(D.isPointLight){let I=n.point[v];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(m),v++}else if(D.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:n}}function BA(i){let e=new Qm(i),t=[],n=[],s=[];function r(d){A.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function f(d){e.setupView(t,d)}let A={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:l}}function $m(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new BA(i),e.set(s,[l])):r>=a.length?(l=new BA(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],i_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],VA=new pt,Os=new X,Ml=new X;function s_(i,e,t){let n=new qn,s=new et,r=new et,a=new mt,l=new Yr,c=new Jr,f={},A=t.maxTextureSize,d={[ei]:Wt,[Wt]:ei,[sn]:sn},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),v=u.clone();v.defines.HORIZONTAL_PASS=1;let _=new Tt;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Et(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(p,o,h){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||p.length===0)return;this.type===zc&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let b=i.getRenderTarget(),w=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),C=i.state;C.setBlending(xi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=m!==this.type;E&&o.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=p.length;N<V;N++){let H=p[N],k=H.shadow;if(k===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||E===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ki){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Kt(s.x,s.y,{format:ni,type:mn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Bn(s.x,s.y,rn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=xn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ft,k.map.depthTexture.magFilter=ft}else H.isPointLight?(k.map=new Vs(s.x),k.map.depthTexture=new ws(s.x,pn)):(k.map=new Kt(s.x,s.y),k.map.depthTexture=new Bn(s.x,s.y,pn)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=xn,this.type===Es?(k.map.depthTexture.compareFunction=F?ml:pl,k.map.depthTexture.minFilter=Vt,k.map.depthTexture.magFilter=Vt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ft,k.map.depthTexture.magFilter=ft);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let O=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,h);let q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:h.layers;for(let se=0;se<O;se++){let Ne=k.getCamera(se);if(H.isPointLight){let J=k.camera,ie=k.matrix,Ae=H.distance||J.far;Ae!==J.far&&(J.far=Ae,J.updateProjectionMatrix()),Os.setFromMatrixPosition(H.matrixWorld),J.position.copy(Os),Ml.copy(J.position),Ml.add(n_[se]),J.up.copy(i_[se]),J.lookAt(Ml),J.updateMatrixWorld(),ie.makeTranslation(-Os.x,-Os.y,-Os.z),VA.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(VA,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,se),i.clear();else{se===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(a)}n=k.getFrustum(se),D(o,h,Ne,H,q,this.type)}k.isPointLightShadow!==!0&&this.type===Ki&&y(k,h),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,w,S)};function y(p,o){let h=e.update(M);u.defines.VSM_SAMPLES!==p.blurSamples&&(u.defines.VSM_SAMPLES=p.blurSamples,v.defines.VSM_SAMPLES=p.blurSamples,u.needsUpdate=!0,v.needsUpdate=!0),p.mapPass===null?p.mapPass=new Kt(s.x,s.y,{format:ni,type:mn}):(p.mapPass.width!==p.map.width||p.mapPass.height!==p.map.height)&&p.mapPass.setSize(p.map.width,p.map.height),u.uniforms.shadow_pass.value=p.map.depthTexture,u.uniforms.resolution.value.set(p.map.width,p.map.height),u.uniforms.radius.value=p.radius,i.setRenderTarget(p.mapPass),i.clear(),i.renderBufferDirect(o,null,h,u,M,null),v.uniforms.shadow_pass.value=p.mapPass.texture,v.uniforms.resolution.value.set(p.map.width,p.map.height),v.uniforms.radius.value=p.radius,i.setRenderTarget(p.map),i.clear(),i.renderBufferDirect(o,null,h,v,M,null)}function R(p,o,h,b){let w=null,S=h.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(S!==void 0)w=S;else if(w=h.isPointLight===!0?c:l,i.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){let C=w.uuid,E=o.uuid,N=f[C];N===void 0&&(N={},f[C]=N);let V=N[E];V===void 0&&(V=w.clone(),N[E]=V,o.addEventListener("dispose",I)),w=V}if(w.visible=o.visible,w.wireframe=o.wireframe,b===Ki?w.side=o.shadowSide!==null?o.shadowSide:o.side:w.side=o.shadowSide!==null?o.shadowSide:d[o.side],w.alphaMap=o.alphaMap,w.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,w.map=o.map,w.clipShadows=o.clipShadows,w.clippingPlanes=o.clippingPlanes,w.clipIntersection=o.clipIntersection,w.displacementMap=o.displacementMap,w.displacementScale=o.displacementScale,w.displacementBias=o.displacementBias,w.wireframeLinewidth=o.wireframeLinewidth,w.linewidth=o.linewidth,h.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=i.properties.get(w);C.light=h}return w}function D(p,o,h,b,w,S){if(p.visible===!1)return;if(p.layers.test(w)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&S===Ki)&&(!p.frustumCulled||p.intersectsFrustum(n))){p.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,p.matrixWorld);let N=e.update(p),V=p.material;if(Array.isArray(V)){let H=N.groups;for(let k=0,B=H.length;k<B;k++){let F=H[k],O=V[F.materialIndex];if(O&&O.visible){let q=R(p,O,b,S);p.onBeforeShadow(i,p,o,h,N,q,F),i.renderBufferDirect(h,null,N,q,p,F),p.onAfterShadow(i,p,o,h,N,q,F)}}}else if(V.visible){let H=R(p,V,b,S);p.onBeforeShadow(i,p,o,h,N,H,null),i.renderBufferDirect(h,null,N,H,p,null),p.onAfterShadow(i,p,o,h,N,H,null)}}let E=p.children;for(let N=0,V=E.length;N<V;N++)D(E[N],o,h,b,w,S)}function I(p){p.target.removeEventListener("dispose",I);for(let h in f){let b=f[h],w=p.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function r_(i,e){function t(){let L=!1,Q=new mt,ae=null,fe=new mt(0,0,0,0);return{setMask:function(be){ae!==be&&!L&&(i.colorMask(be,be,be,be),ae=be)},setLocked:function(be){L=be},setClear:function(be,xe,We,oe,Je){Je===!0&&(be*=oe,xe*=oe,We*=oe),Q.set(be,xe,We,oe),fe.equals(Q)===!1&&(i.clearColor(be,xe,We,oe),fe.copy(Q))},reset:function(){L=!1,ae=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,ae=null,fe=null,be=null;return{setReversed:function(xe){if(Q!==xe){let We=e.get("EXT_clip_control");xe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Q=xe;let oe=be;be=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(xe){xe?K(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(xe){ae!==xe&&!L&&(i.depthMask(xe),ae=xe)},setFunc:function(xe){if(Q&&(xe=mA[xe]),fe!==xe){switch(xe){case Cr:i.depthFunc(i.NEVER);break;case Rr:i.depthFunc(i.ALWAYS);break;case Ir:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Lr:i.depthFunc(i.EQUAL);break;case Nr:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=xe}},setLocked:function(xe){L=xe},setClear:function(xe){be!==xe&&(be=xe,Q&&(xe=1-xe),i.clearDepth(xe))},reset:function(){L=!1,ae=null,fe=null,be=null,Q=!1}}}function s(){let L=!1,Q=null,ae=null,fe=null,be=null,xe=null,We=null,oe=null,Je=null;return{setTest:function(ze){L||(ze?K(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(ze){Q!==ze&&!L&&(i.stencilMask(ze),Q=ze)},setFunc:function(ze,Pe,qe){(ae!==ze||fe!==Pe||be!==qe)&&(i.stencilFunc(ze,Pe,qe),ae=ze,fe=Pe,be=qe)},setOp:function(ze,Pe,qe){(xe!==ze||We!==Pe||oe!==qe)&&(i.stencilOp(ze,Pe,qe),xe=ze,We=Pe,oe=qe)},setLocked:function(ze){L=ze},setClear:function(ze){Je!==ze&&(i.clearStencil(ze),Je=ze)},reset:function(){L=!1,Q=null,ae=null,fe=null,be=null,xe=null,We=null,oe=null,Je=null}}}let r=new t,a=new n,l=new s,c={},f=new WeakMap,A={},d={},u={},v=new WeakMap,_=[],M=null,g=!1,m=null,y=null,R=null,D=null,I=null,p=null,o=null,h=new je(0,0,0),b=0,w=!1,S=null,C=null,E=null,N=null,V=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=B>=2);let O=null,q={},se=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),J=new mt().fromArray(se),ie=new mt().fromArray(Ne);function Ae(L,Q,ae,fe){let be=new Uint8Array(4),xe=i.createTexture();i.bindTexture(L,xe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ae;We++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Q+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return xe}let ge={};ge[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),K(i.DEPTH_TEST),a.setFunc(Wi),Ee(!1),tt(Jo),K(i.CULL_FACE),Ve(xi);function K(L){A[L]!==!0&&(i.enable(L),A[L]=!0)}function Z(L){A[L]!==!1&&(i.disable(L),A[L]=!1)}function we(L,Q){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(i.bindFramebuffer(L,Q),u[L]=Q,!0)}function le(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function ce(L,Q){let ae=_,fe=!1;if(L){ae=v.get(Q),ae===void 0&&(ae=[],v.set(Q,ae));let be=L.textures;if(ae.length!==be.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,We=be.length;xe<We;xe++)ae[xe]=i.COLOR_ATTACHMENT0+xe;ae.length=be.length,fe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ae)}function ye(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let ve={[Pi]:i.FUNC_ADD,[Fc]:i.FUNC_SUBTRACT,[Oc]:i.FUNC_REVERSE_SUBTRACT};ve[Bc]=i.MIN,ve[Vc]=i.MAX;let Te={[Hc]:i.ZERO,[Wc]:i.ONE,[Gc]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[Zc]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[Xc]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[Kc]:i.CONSTANT_COLOR,[Qc]:i.ONE_MINUS_CONSTANT_COLOR,[$c]:i.CONSTANT_ALPHA,[eA]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(L,Q,ae,fe,be,xe,We,oe,Je,ze){if(L===xi){g===!0&&(Z(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),L!==Uc){if(L!==m||ze!==w){if((y!==Pi||I!==Pi)&&(i.blendEquation(i.FUNC_ADD),y=Pi,I=Pi),ze)switch(L){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFunc(i.ONE,i.ONE);break;case qo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",L);break}else switch(L){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qo:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",L);break}R=null,D=null,p=null,o=null,h.set(0,0,0),b=0,m=L,w=ze}return}be=be||Q,xe=xe||ae,We=We||fe,(Q!==y||be!==I)&&(i.blendEquationSeparate(ve[Q],ve[be]),y=Q,I=be),(ae!==R||fe!==D||xe!==p||We!==o)&&(i.blendFuncSeparate(Te[ae],Te[fe],Te[xe],Te[We]),R=ae,D=fe,p=xe,o=We),(oe.equals(h)===!1||Je!==b)&&(i.blendColor(oe.r,oe.g,oe.b,Je),h.copy(oe),b=Je),m=L,w=!1}function rt(L,Q){L.side===sn?Z(i.CULL_FACE):K(i.CULL_FACE);let ae=L.side===Wt;Q&&(ae=!ae),Ee(ae),L.blending===Qi&&L.transparent===!1?Ve(xi):Ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let fe=L.stencilWrite;l.setTest(fe),fe&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function tt(L){L!==Nc?(K(i.CULL_FACE),L!==C&&(L===Jo?i.cullFace(i.BACK):L===kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),C=L}function de(L){L!==E&&(k&&i.lineWidth(L),E=L)}function De(L,Q,ae){L?(K(i.POLYGON_OFFSET_FILL),(N!==Q||V!==ae)&&(N=Q,V=ae,a.getReversed()&&(Q=-Q,ae=-ae),i.polygonOffset(Q,ae))):Z(i.POLYGON_OFFSET_FILL)}function Oe(L){L?K(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Qe(L){L===void 0&&(L=i.TEXTURE0+H-1),O!==L&&(i.activeTexture(L),O=L)}function z(L,Q,ae){ae===void 0&&(O===null?ae=i.TEXTURE0+H-1:ae=O);let fe=q[ae];fe===void 0&&(fe={type:void 0,texture:void 0},q[ae]=fe),(fe.type!==L||fe.texture!==Q)&&(O!==ae&&(i.activeTexture(ae),O=ae),i.bindTexture(L,Q||ge[L]),fe.type=L,fe.texture=Q)}function at(){let L=q[O];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function ne(){try{i.texSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ot(){try{i.texSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function T(){try{i.texStorage2D(...arguments)}catch(L){He("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){He("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function re(){try{i.texImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function te(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function he(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function pe(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function $(L){ie.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ie.copy(L))}function ee(L,Q){let ae=f.get(Q);ae===void 0&&(ae=new WeakMap,f.set(Q,ae));let fe=ae.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,fe,fe),ae.set(L,fe))}function ue(L,Q,ae){let be=f.get(Q).get(L);c[be]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,ae),c[be]=ae)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},d={},O=null,q={},u={},c={},v=new WeakMap,_=[],M=null,g=!1,m=null,y=null,R=null,D=null,I=null,p=null,o=null,h=new je(0,0,0),b=0,w=!1,S=null,C=null,E=null,N=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:K,disable:Z,bindFramebuffer:we,getBoundFramebuffer:le,drawBuffers:ce,useProgram:ye,setBlending:Ve,setMaterial:rt,setFlipSided:Ee,setCullFace:tt,setLineWidth:de,setPolygonOffset:De,setScissorTest:Oe,activeTexture:Qe,bindTexture:z,unbindTexture:at,compressedTexImage2D:Be,compressedTexImage3D:Ke,texImage2D:W,texImage3D:re,pixelStorei:he,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:ue,texStorage2D:T,texStorage3D:x,texSubImage2D:ne,texSubImage3D:ot,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ue,scissor:pe,viewport:$,reset:Re}}function a_(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new et,A=new WeakMap,d=new Set,u,v=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return g?new OffscreenCanvas(T,x):us("canvas")}function y(T,x,W){let re=1,te=Ue(T);if((te.width>W||te.height>W)&&(re=W/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(re*te.width),pe=Math.floor(re*te.height);u===void 0&&(u=m(he,pe));let $=x?m(he,pe):u;return $.width=he,$.height=pe,$.getContext("2d").drawImage(T,0,0,he,pe),Xe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+pe+")."),$}else return"data"in T&&Xe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function R(T){return T.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function D(T){i.generateMipmap(T)}function I(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function p(T,x,W,re,te,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),W===i.SHORT&&pe&&($=pe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),x===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),W===i.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),x===i.RGB&&(W===i.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),W===i.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let ee=he?ds:it.getTransfer(te);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=ee===At?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),W===i.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function o(T,x){let W;return T?x===null||x===pn||x===yi?W=i.DEPTH24_STENCIL8:x===rn?W=i.DEPTH32F_STENCIL8:x===$i&&(W=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===yi?W=i.DEPTH_COMPONENT24:x===rn?W=i.DEPTH_COMPONENT32F:x===$i&&(W=i.DEPTH_COMPONENT16),W}function h(T,x){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==ft&&T.minFilter!==Vt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function b(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function w(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function S(T){E(T.target)}function C(T){N(T.target)}function E(T){T.removeEventListener("dispose",S),w(T),H(T),T.isVideoTexture&&A.delete(T),T.isHTMLTexture&&d.delete(T)}function N(T){T.removeEventListener("dispose",C),w(T),B(T)}function V(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):E(x))}_.clear(),d.clear()}function H(T){let x=n.get(T);if(x.__webglInit===void 0)return;let W=T.source,re=v.get(W);if(re){let te=re[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(T),Object.keys(re).length===0&&v.delete(W)}n.remove(T)}function k(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let W=T.source,re=v.get(W);delete re[x.__cacheKey],a.memory.textures--}function B(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let W=T.depthTexture;if(W&&W.renderTarget===T&&E(W),T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let he=0;he<x.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(x.__webglFramebuffer[te][he]);else i.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)i.deleteFramebuffer(x.__webglFramebuffer[te]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let re=T.textures;for(let te=0,he=re.length;te<he;te++){let pe=n.get(re[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(T)}let F=0;function O(){F=0}function q(){return F}function se(T){F=T}function Ne(){let T=F;return T>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ie(T,x){let W=n.get(T);if(T.isVideoTexture&&ot(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){let re=T.image;if(re===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(W,T,x);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+x)}function Ae(T,x){let W=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){Ve(W,T,x);return}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+x)}function ge(T,x){let W=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){Ve(W,T,x);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+x)}function K(T,x){let W=n.get(T);if(T.version>0&&W.__version!==T.version){rt(W,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+x)}let Z={[pi]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},we={[ft]:i.NEAREST,[oa]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[iA]:i.LINEAR_MIPMAP_NEAREST,[en]:i.LINEAR_MIPMAP_LINEAR},le={[oA]:i.NEVER,[_l]:i.ALWAYS,[lA]:i.LESS,[pl]:i.LEQUAL,[cA]:i.EQUAL,[ml]:i.GEQUAL,[AA]:i.GREATER,[fA]:i.NOTEQUAL};function ce(T,x){let W=x.magFilter,re=x.minFilter;if(x.type===rn&&x.format!==xn&&x.format!==Dn&&e.has("OES_texture_float_linear")===!1&&((W!==ft||re!==ft&&re!==oa)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ft,re=re!==ft&&re!==Vt&&x.mipmaps.length>0?oa:ft),i.texParameteri(T,i.TEXTURE_WRAP_S,Z[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Z[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Z[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,we[W]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,we[re]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ft||x.minFilter!==ol&&x.minFilter!==en||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ye(T,x){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",S),b(x));let re=x.source,te=v.get(re);te===void 0&&(te={},v.set(re,te));let he=J(x);if(he!==T.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[he].usedTimes++;let pe=te[T.__cacheKey];pe!==void 0&&(te[T.__cacheKey].usedTimes--,pe.usedTimes===0&&k(x)),T.__cacheKey=he,T.__webglTexture=te[he].texture}return W}function ve(T,x,W){return Math.floor(Math.floor(T/W)/x)}function Te(T,x,W,re){let he=T.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,W,re,x.data);else{he.sort((Re,L)=>Re.start-L.start);let pe=0;for(let Re=1;Re<he.length;Re++){let L=he[pe],Q=he[Re],ae=L.start+L.count,fe=ve(Q.start,x.width,4),be=ve(L.start,x.width,4);Q.start<=ae+1&&fe===be&&ve(Q.start+Q.count-1,x.width,4)===fe?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++pe,he[pe]=Q)}he.length=pe+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Re=0,L=he.length;Re<L;Re++){let Q=he[Re],ae=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),be=ae%x.width,xe=Math.floor(ae/x.width),We=fe,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,be,xe,We,oe,W,re,x.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function Ve(T,x,W){let re=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(re=i.TEXTURE_3D);let te=ye(T,x),he=x.source;t.bindTexture(re,T.__webglTexture,i.TEXTURE0+W);let pe=n.get(he);if(he.version!==pe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=it.getPrimaries(it.workingColorSpace),Je=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),ze=x.colorSpace===Hn||oe===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=y(x.image,!1,s.maxTextureSize);ee=Ce(x,ee);let ue=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),L=p(x.internalFormat,ue,Re,x.normalized,x.colorSpace,x.isVideoTexture);ce(re,x);let Q,ae=x.mipmaps,fe=x.isVideoTexture!==!0,be=pe.__version===void 0||te===!0,xe=he.dataReady,We=h(x,ee);if(x.isDepthTexture)L=o(x.format===Dn,x.type),be&&(fe?t.texStorage2D(i.TEXTURE_2D,1,L,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,L,ee.width,ee.height,0,ue,Re,null));else if(x.isDataTexture)if(ae.length>0){fe&&be&&t.texStorage2D(i.TEXTURE_2D,We,L,ae[0].width,ae[0].height);for(let oe=0,Je=ae.length;oe<Je;oe++)Q=ae[oe],fe?xe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,ue,Re,Q.data):t.texImage2D(i.TEXTURE_2D,oe,L,Q.width,Q.height,0,ue,Re,Q.data);x.generateMipmaps=!1}else fe?(be&&t.texStorage2D(i.TEXTURE_2D,We,L,ee.width,ee.height),xe&&Te(x,ee,ue,Re)):t.texImage2D(i.TEXTURE_2D,0,L,ee.width,ee.height,0,ue,Re,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){fe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,L,ae[0].width,ae[0].height,ee.depth);for(let oe=0,Je=ae.length;oe<Je;oe++)if(Q=ae[oe],x.format!==Gt)if(ue!==null)if(fe){if(xe)if(x.layerUpdates.size>0){let ze=yl(Q.width,Q.height,x.format,x.type);for(let Pe of x.layerUpdates){let qe=Q.data.subarray(Pe*ze/Q.data.BYTES_PER_ELEMENT,(Pe+1)*ze/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Pe,Q.width,Q.height,1,ue,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ee.depth,ue,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,L,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ee.depth,ue,Re,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,L,Q.width,Q.height,ee.depth,0,ue,Re,Q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{fe&&be&&t.texStorage2D(i.TEXTURE_2D,We,L,ae[0].width,ae[0].height);for(let oe=0,Je=ae.length;oe<Je;oe++)Q=ae[oe],x.format!==Gt?ue!==null?fe?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,ue,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,L,Q.width,Q.height,0,Q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?xe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,ue,Re,Q.data):t.texImage2D(i.TEXTURE_2D,oe,L,Q.width,Q.height,0,ue,Re,Q.data)}else if(x.isDataArrayTexture)if(fe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,L,ee.width,ee.height,ee.depth),xe)if(x.layerUpdates.size>0){let oe=yl(ee.width,ee.height,x.format,x.type);for(let Je of x.layerUpdates){let ze=ee.data.subarray(Je*oe/ee.data.BYTES_PER_ELEMENT,(Je+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ee.width,ee.height,1,ue,Re,ze)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Re,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,ee.width,ee.height,ee.depth,0,ue,Re,ee.data);else if(x.isData3DTexture)fe?(be&&t.texStorage3D(i.TEXTURE_3D,We,L,ee.width,ee.height,ee.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Re,ee.data)):t.texImage3D(i.TEXTURE_3D,0,L,ee.width,ee.height,ee.depth,0,ue,Re,ee.data);else if(x.isFramebufferTexture){if(be)if(fe)t.texStorage2D(i.TEXTURE_2D,We,L,ee.width,ee.height);else{let oe=ee.width,Je=ee.height;for(let ze=0;ze<We;ze++)t.texImage2D(i.TEXTURE_2D,ze,L,oe,Je,0,ue,Re,null),oe>>=1,Je>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),d.add(x),oe.onpaint=qe=>{let xt=qe.changedElements;for(let on of d)xt.includes(on.image)&&(on.needsUpdate=!0)},oe.requestPaint();return}let Je;try{Je=oe.getElementImageDefaultSize(ee)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;oe.requestPaint();return}let ze=Math.ceil(Je.width),Pe=Math.ceil(Je.height);if(ze===0||Pe===0)return;(be||T.__width!==ze||T.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=ze,T.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:ze,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&be){let oe=Ue(ae[0]);t.texStorage2D(i.TEXTURE_2D,We,L,oe.width,oe.height)}for(let oe=0,Je=ae.length;oe<Je;oe++)Q=ae[oe],fe?xe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ue,Re,Q):t.texImage2D(i.TEXTURE_2D,oe,L,ue,Re,Q);x.generateMipmaps=!1}else if(fe){if(be){let oe=Ue(ee);t.texStorage2D(i.TEXTURE_2D,We,L,oe.width,oe.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Re,ee)}else t.texImage2D(i.TEXTURE_2D,0,L,ue,Re,ee);R(x)&&x.mipmapsAutoUpdate===!0&&D(re),pe.__version=he.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function rt(T,x,W){if(x.image.length!==6)return;let re=ye(T,x),te=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+W);let he=n.get(te);if(te.version!==he.__version||re===!0){t.activeTexture(i.TEXTURE0+W);let pe=it.getPrimaries(it.workingColorSpace),$=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),ee=x.colorSpace===Hn||pe===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=x.isCompressedTexture||x.image[0].isCompressedTexture,Re=x.image[0]&&x.image[0].isDataTexture,L=[];for(let Pe=0;Pe<6;Pe++)!ue&&!Re?L[Pe]=y(x.image[Pe],!0,s.maxCubemapSize):L[Pe]=Re?x.image[Pe].image:x.image[Pe],L[Pe]=Ce(x,L[Pe]);let Q=L[0],ae=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),be=p(x.internalFormat,ae,fe,x.normalized,x.colorSpace),xe=x.isVideoTexture!==!0,We=he.__version===void 0||re===!0,oe=te.dataReady,Je=h(x,Q);ce(i.TEXTURE_CUBE_MAP,x);let ze;if(x.isDepthTexture){if(be=o(x.format===Dn,x.type),We)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,Q.width,Q.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,be,Q.width,Q.height,0,ae,fe,null)}else if(ue){xe&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,be,Q.width,Q.height);for(let Pe=0;Pe<6;Pe++){ze=L[Pe].mipmaps;for(let qe=0;qe<ze.length;qe++){let xt=ze[qe];x.format!==Gt?ae!==null?xe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,0,0,xt.width,xt.height,ae,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,be,xt.width,xt.height,0,xt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,0,0,xt.width,xt.height,ae,fe,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,be,xt.width,xt.height,0,ae,fe,xt.data)}}}else{if(ze=x.mipmaps,xe&&We){ze.length>0&&Je++;let Pe=Ue(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,be,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Re){xe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,L[Pe].width,L[Pe].height,ae,fe,L[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,be,L[Pe].width,L[Pe].height,0,ae,fe,L[Pe].data);for(let qe=0;qe<ze.length;qe++){let on=ze[qe].image[Pe].image;xe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,0,0,on.width,on.height,ae,fe,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,be,on.width,on.height,0,ae,fe,on.data)}}else{xe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ae,fe,L[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,be,ae,fe,L[Pe]);for(let qe=0;qe<ze.length;qe++){let xt=ze[qe];xe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,0,0,ae,fe,xt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,be,ae,fe,xt.image[Pe])}}}R(x)&&x.mipmapsAutoUpdate===!0&&D(i.TEXTURE_CUBE_MAP),he.__version=te.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ee(T,x,W,re,te,he){let pe=r.convert(W.format,W.colorSpace),$=r.convert(W.type),ee=p(W.internalFormat,pe,$,W.normalized,W.colorSpace),ue=n.get(x),Re=n.get(W);if(Re.__renderTarget=x,!ue.__hasExternalTextures){let L=Math.max(1,x.width>>he),Q=Math.max(1,x.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,ee,L,Q,x.depth,0,pe,$,null):t.texImage2D(te,he,ee,L,Q,0,pe,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ne(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,Re.__webglTexture,0,Ke(x)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,Re.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(T,x,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let re=x.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=o(x.stencilBuffer,te),pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(x),he,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,T)}else{let re=x.textures;for(let te=0;te<re.length;te++){let he=re[te],pe=r.convert(he.format,he.colorSpace),$=r.convert(he.type),ee=p(he.internalFormat,pe,$,he.normalized,he.colorSpace);ne(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(x),ee,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(x),ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ee,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(T,x,W){let re=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(x.depthTexture);te.__renderTarget=x;let he=re?x.depthTexture.image[0]:x.depthTexture.image;(!te.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),re?K(x.depthTexture,0):ie(x.depthTexture,0);let pe=te.__webglTexture,$=Ke(x),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ue=x.depthTexture.format===Dn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===xn)ne(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ee,pe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ee,pe,0);else if(x.depthTexture.format===Dn)ne(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ee,pe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(T){let x=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let re=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),re){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=re}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)de(x.__webglFramebuffer[re],T,re);else T.texture.mipmaps.length>0?de(x.__webglFramebuffer[0],T,0):de(x.__webglFramebuffer,T,0);else if(W){x.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[re]),x.__webglDepthbuffer[re]===void 0)x.__webglDepthbuffer[re]=i.createRenderbuffer(),tt(x.__webglDepthbuffer[re],T,!1);else{let te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),tt(x.__webglDepthbuffer,T,!1);else{let te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(T,x,W){let re=n.get(T);x!==void 0&&Ee(re.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&De(T)}function Qe(T){let x=T.texture,W=n.get(T),re=n.get(x);T.addEventListener("dispose",C),b(T);let te=T.textures,he=T.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=x.version,a.memory.textures++),he){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let ee=0;ee<x.mipmaps.length;ee++)W.__webglFramebuffer[$][ee]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pe)for(let $=0,ee=te.length;$<ee;$++){let ue=n.get(te[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ne(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let ee=te[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ue=r.convert(ee.format,ee.colorSpace),Re=r.convert(ee.type),L=p(ee.internalFormat,ue,Re,ee.normalized,ee.colorSpace,T.isXRRenderTarget===!0),Q=Ke(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(W.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ce(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)Ee(W.__webglFramebuffer[$][ee],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else Ee(W.__webglFramebuffer[$],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);R(x)?D(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,ee=te.length;$<ee;$++){let ue=te[$],Re=n.get(ue),L=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Re.__webglTexture),ce(L,ue),Ee(W.__webglFramebuffer,T,ue,i.COLOR_ATTACHMENT0+$,L,0),R(ue)&&D(L)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),ce($,x),x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)Ee(W.__webglFramebuffer[ee],T,x,i.COLOR_ATTACHMENT0,$,ee);else Ee(W.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,$,0);R(x)?D($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&De(T)}function z(T){let x=T.textures;for(let W=0,re=x.length;W<re;W++){let te=x[W];if(R(te)&&te.mipmapsAutoUpdate===!0){let he=I(T),pe=n.get(te).__webglTexture;t.bindTexture(he,pe),D(he),t.unbindTexture()}}}let at=[];function Be(T){if(T.samples>0){if(ne(T)===!1){let x=T.textures,W=T.width,re=T.height,te=i.COLOR_BUFFER_BIT,he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(T),$=x.length>1;if($)for(let ue=0;ue<x.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let Re=n.get(x[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,W,re,0,0,W,re,te,i.NEAREST),c===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&at.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<x.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let Re=n.get(x[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ke(T){return Math.min(s.maxSamples,T.samples)}function ne(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ot(T){let x=a.render.frame;A.get(T)!==x&&(A.set(T,x),T.update())}function Ce(T,x){let W=T.colorSpace,re=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==hs&&W!==Hn&&(it.getTransfer(W)===At?(re!==Gt||te!==Nt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",W)),x}function Ue(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(f.width=T.naturalWidth||T.width,f.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(f.width=T.displayWidth,f.height=T.displayHeight):(f.width=T.width,f.height=T.height),f}this.allocateTextureUnit=Ne,this.resetTextureUnits=O,this.getTextureUnits=q,this.setTextureUnits=se,this.setTexture2D=ie,this.setTexture2DArray=Ae,this.setTexture3D=ge,this.setTextureCube=K,this.rebindTextures=Oe,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ne,this.dispose=V}function o_(i,e){function t(n,s=Hn){let r,a=it.getTransfer(s);if(n===Nt)return i.UNSIGNED_BYTE;if(n===ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===cl)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===la)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===dl)return i.RGB;if(n===Gt)return i.RGBA;if(n===xn)return i.DEPTH_COMPONENT;if(n===Dn)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===fa)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===ha)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===Is||n===Ls||n===Ns||n===ks)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===pa||n===ma||n===_a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===va||n===ba||n===wa||n===xa||n===zs||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===va)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wa)return r.COMPRESSED_R11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zs)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ya||n===Sa||n===Ma||n===Da||n===Ta||n===Ea||n===Ca||n===Ra||n===Ia||n===La||n===Na||n===ka||n===za||n===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Oa||n===Ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fa)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ha||n===Us||n===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Us)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kl=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,f=null,A=null,d=null,u=null,v=null,_=null,M=typeof XRWebGLBinding<"u",g=new Nl,m={},y=t.getContextAttributes(),R=null,D=null,I=[],p=[],o=new et,h=null,b=null,w=new Bt;w.viewport=new mt;let S=new Bt;S.viewport=new mt;let C=[w,S],E=new ra,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=I[J];return ie===void 0&&(ie=new ji,I[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=I[J];return ie===void 0&&(ie=new ji,I[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=I[J];return ie===void 0&&(ie=new ji,I[J]=ie),ie.getHandSpace()};function H(J){let ie=p.indexOf(J.inputSource);if(ie===-1)return;let Ae=I[ie];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,f||a),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let J=0;J<I.length;J++){let ie=p[J];ie!==null&&(p[J]=null,I[J].disconnect(ie))}N=null,V=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(R),v=null,u=null,d=null,s=null,D=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(h),e.setSize(o.width,o.height,!1),b!==null){let J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return u!==null?u:v},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),h=e.getPixelRatio(),e.getSize(o),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ge=null,K=null;y.depth&&(K=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Dn:xn,ge=y.stencil?yi:pn);let Z={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Z),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),D=new Kt(u.textureWidth,u.textureHeight,{format:Gt,type:Nt,depthTexture:new Bn(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),D=new Kt(v.framebufferWidth,v.framebufferHeight,{format:Gt,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(c),f=null,a=await s.requestReferenceSpace(l),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(J){for(let ie=0;ie<J.removed.length;ie++){let Ae=J.removed[ie],ge=p.indexOf(Ae);ge>=0&&(p[ge]=null,I[ge].disconnect(Ae))}for(let ie=0;ie<J.added.length;ie++){let Ae=J.added[ie],ge=p.indexOf(Ae);if(ge===-1){for(let Z=0;Z<I.length;Z++)if(Z>=p.length){p.push(Ae),ge=Z;break}else if(p[Z]===null){p[Z]=Ae,ge=Z;break}if(ge===-1)break}let K=I[ge];K&&K.connect(Ae)}}function F(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ie=J.near,Ae=J.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),E.near=S.near=w.near=ie,E.far=S.far=w.far=Ae,(N!==E.near||V!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,V=E.far),E.layers.mask=J.layers.mask|6,w.layers.mask=E.layers.mask&-5,S.layers.mask=E.layers.mask&-3;let ge=J.parent,K=E.cameras;F(E,ge);for(let Z=0;Z<K.length;Z++)F(K[Z],ge);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),O(J,E,ge)};function O(J,ie,Ae){Ae===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Or*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&v===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(J){return m[J]};let q=null;function se(J,ie){if(A=ie.getViewerPose(f||a),_=ie,A!==null){let Ae=A.views;v!==null&&(e.setRenderTargetFramebuffer(D,v.framebuffer),e.setRenderTarget(D));let ge=!1;Ae.length!==E.cameras.length&&(E.cameras.length=0,ge=!0);for(let le=0;le<Ae.length;le++){let ce=Ae[le],ye=null;if(v!==null)ye=v.getViewport(ce);else{let Te=d.getViewSubImage(u,ce);ye=Te.viewport,le===0&&(e.setRenderTargetTextures(D,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(D))}let ve=C[le];ve===void 0&&(ve=new Bt,ve.layers.enable(le),ve.viewport=new mt,C[le]=ve),ve.matrix.fromArray(ce.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(ce.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ye.x,ye.y,ye.width,ye.height),le===0&&(E.matrix.copy(ve.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ge===!0&&E.cameras.push(ve)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let le=d.getDepthInformation(Ae[0]);le&&le.isValid&&le.texture&&g.init(le,s.renderState)}if(K&&K.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let le=0;le<Ae.length;le++){let ce=Ae[le].camera;if(ce){let ye=m[ce];ye||(ye=new xs,m[ce]=ye);let ve=d.getCameraImage(ce);ye.sourceTexture=ve}}}}for(let Ae=0;Ae<I.length;Ae++){let ge=p[Ae],K=I[Ae];ge!==null&&K!==void 0&&K.update(ge,ie,f||a)}q&&q(J,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}let Ne=new HA;Ne.setAnimationLoop(se),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},A_=new pt,QA=new Ye;QA.set(-1,0,0,0,1,0,0,0,1);function f_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,wl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,R,D){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),A(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&v(g,m,D)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,y,R):m.isSpriteMaterial?f(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),R=y.envMap,D=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(D)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(QA),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function A(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function v(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,e,t,n){let s={},r={};function a(y,R){let D=R.program;n.uniformBlockBinding(y,D,s[y.id])}function l(y,R){let D=s[y.id];D===void 0&&(_(y),D=c(y),s[y.id]=D,y.addEventListener("dispose",g));let I=R.program;n.updateUBOMapping(y,I);let p=e.render.frame;r[y.id]!==p&&(f(y),r[y.id]=p)}function c(y){let R=i.createBuffer(),D=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,D,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function f(y){let R=s[y.id],D=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let p=0,o=D.length;p<o;p++){let h=D[p];if(Array.isArray(h))for(let b=0,w=h.length;b<w;b++)A(h[b],p,b,I);else A(h,p,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(y,R,D,I){if(u(y,R,D,I)===!0){let p=y.__offset,o=y.value;if(Array.isArray(o)){let h=0;for(let b=0;b<o.length;b++){let w=o[b],S=M(w,!0);d(w,y.__data,h),h+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else d(o,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,p,y.__data)}}function d(y,R,D){typeof y=="number"||typeof y=="boolean"?R[D]=y:y.isMatrix3?(R[D]=y.elements[0],R[D+1]=y.elements[1],R[D+2]=y.elements[2],R[D+3]=0,R[D+4]=y.elements[3],R[D+5]=y.elements[4],R[D+6]=y.elements[5],R[D+7]=0,R[D+8]=y.elements[6],R[D+9]=y.elements[7],R[D+10]=y.elements[8],R[D+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-D),D):y.toArray(R,D)}function u(y,R,D,I){let p=y.value,o=R+"_"+D;if(Array.isArray(p)){I[o]===void 0&&(I[o]=[]);let h=I[o],b=!1;for(let w=0;w<p.length;w++)v(p[w],h,w)===!0&&(b=!0);return b}return v(p,I,o)}function v(y,R,D){if(R[D]===void 0)return typeof y=="number"||typeof y=="boolean"?R[D]=y:ArrayBuffer.isView(y)?R[D]=y.slice():R[D]=y.clone(),!0;{let I=R[D];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return R[D]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function _(y){let R=y.uniforms,D=0,I=16;for(let o=0,h=R.length;o<h;o++){let b=Array.isArray(R[o])?R[o]:[R[o]];for(let w=0,S=b.length;w<S;w++){let C=b[w],E=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(R[o])||Array.isArray(C.value),V=D;for(let k=0,B=E.length;k<B;k++){let F=E[k],O=M(F,N),q=D%I,se=q%O.boundary,Ne=q+se;D+=se,Ne!==0&&I-Ne<O.storage&&(D+=I-Ne),k===0&&(V=D),D+=O.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((D-V)/Float32Array.BYTES_PER_ELEMENT),C.__offset=V}}let p=D%I;return p>0&&(D+=I-p),y.__size=D,y.__cache={},this}function M(y,R){let D={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(D.boundary=4,D.storage=4):y.isVector2?(D.boundary=8,D.storage=8):y.isVector3||y.isColor?(D.boundary=16,D.storage=12):y.isVector4?(D.boundary=16,D.storage=16):y.isMatrix3?(D.boundary=16,D.storage=48):y.isMatrix4?(D.boundary=16,D.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(D.boundary=16,D.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:m}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function u_(){return Tn===null&&(Tn=new jn(d_,16,16,ni,mn),Tn.name="DFG_LUT",Tn.minFilter=Vt,Tn.magFilter=Vt,Tn.wrapS=bn,Tn.wrapT=bn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var ts=class{constructor(e={}){let{canvas:t=dA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:v=Nt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=v,g=new Set([da,ha,fa]),m=new Set([Nt,pn,$i,yi,ca,Aa]),y=new Uint32Array(4),R=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,p=null,o=[],h=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,S=!1,C=null,E=null,N=null,V=null;this._outputColorSpace=bt;let H=0,k=0,B=null,F=-1,O=null,q=new mt,se=new mt,Ne=null,J=new je(0),ie=0,Ae=t.width,ge=t.height,K=1,Z=null,we=null,le=new mt(0,0,Ae,ge),ce=new mt(0,0,Ae,ge),ye=!1,ve=new qn,Te=new Wr,Ve=!1,rt=!1,Ee=new pt,tt=new X,de=new mt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Qe(){return B===null?K:1}let z=n;function at(P,U){return t.getContext(P,U)}let Be,Ke,ne,ot,Ce,Ue,T,x,W,re,te,he,pe,$,ee,ue,Re,L,Q,ae,fe,be,xe;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:A,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),z===null){let U="webgl2";if(z=at(U,P),z===null)throw at(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(P){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),He("WebGLRenderer: "+P.message),P}function We(){Be=new Sp(z),Be.init(),fe=new o_(z,Be),Ke=new up(z,Be,e,fe),ne=new r_(z,Be),Ke.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),E=z.createFramebuffer(),N=z.createFramebuffer(),V=z.createFramebuffer(),ot=new Tp(z),Ce=new Xm,Ue=new a_(z,Be,ne,Ce,Ke,fe,ot),T=new yp(w),x=new Dh(z),be=new hp(z,x),W=new Mp(z,x,ot,be),re=new Cp(z,W,x,be,ot),L=new Ep(z,Ke,Ue),ee=new pp(Ce),te=new Gm(w,T,Be,Ke,be,ee),he=new f_(w,Ce),pe=new Jm,$=new $m(Be),Re=new fp(w,T,ne,re,_,c),ue=new s_(w,re,Ke),xe=new h_(z,ot,Ke,ne),Q=new dp(z,Be,ot),ae=new Dp(z,Be,ot),ot.programs=te.programs,w.capabilities=Ke,w.extensions=Be,w.properties=Ce,w.renderLists=pe,w.shadowMap=ue,w.state=ne,w.info=ot}M!==Nt&&(b=new Ip(M,t.width,t.height,l,s,r));let oe=new kl(w,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=Be.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Be.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P===void 0||P===K||(K=P,this.setSize(Ae,ge,!1))},this.getSize=function(P){return P.set(Ae,ge)},this.setSize=function(P,U,j=!0){if(oe.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=P,ge=U,t.width=Math.floor(P*K),t.height=Math.floor(U*K),j===!0&&(t.style.width=P+"px",t.style.height=U+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,P,U)},this.getDrawingBufferSize=function(P){return P.set(Ae*K,ge*K).floor()},this.setDrawingBufferSize=function(P,U,j){Ae=P,ge=U,K=j,t.width=Math.floor(P*j),t.height=Math.floor(U*j),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,P,U)},this.setEffects=function(P){if(M===Nt){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let U=0;U<P.length;U++)if(P[U].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(le)},this.setViewport=function(P,U,j,G){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,U,j,G),ne.viewport(q.copy(le).multiplyScalar(Qe()).round())},this.getScissor=function(P){return P.copy(ce)},this.setScissor=function(P,U,j,G){P.isVector4?ce.set(P.x,P.y,P.z,P.w):ce.set(P,U,j,G),ne.scissor(se.copy(ce).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(P){ne.setScissorTest(ye=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){we=P},this.getClearColor=function(P){return P.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(P=!0,U=!0,j=!0){let G=0;if(P){let Y=!1;if(B!==null){let me=B.texture.format;Y=g.has(me)}if(Y){let me=B.texture.type,Ie=m.has(me),_e=Re.getClearColor(),Me=Re.getClearAlpha(),Fe=_e.r,Ge=_e.g,nt=_e.b;Ie?(y[0]=Fe,y[1]=Ge,y[2]=nt,y[3]=Me,z.clearBufferuiv(z.COLOR,0,y)):(R[0]=Fe,R[1]=Ge,R[2]=nt,R[3]=Me,z.clearBufferiv(z.COLOR,0,R))}else G|=z.COLOR_BUFFER_BIT}U&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),b!==null&&b.dispose(),Re.dispose(),pe.dispose(),$.dispose(),Ue.dispose(),Ce.dispose(),T.dispose(),re.dispose(),W.dispose(),be.dispose(),xe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",jl),oe.removeEventListener("sessionend",ql),ri.stop()};function Je(P){P.preventDefault(),vl("WebGLRenderer: Context Lost."),S=!0}function ze(){vl("WebGLRenderer: Context Restored."),S=!1;let P=ot.autoReset,U=ue.enabled,j=ue.autoUpdate,G=ue.needsUpdate,Y=ue.type;We(),ot.autoReset=P,ue.enabled=U,ue.autoUpdate=j,ue.needsUpdate=G,ue.type=Y}function Pe(P){He("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qe(P){let U=P.target;U.removeEventListener("dispose",qe),xt(U)}function xt(P){on(P),Ce.remove(P)}function on(P){let U=Ce.get(P).programs;U!==void 0&&(U.forEach(function(j){te.releaseProgram(j)}),(P.isShaderMaterial||P.isNodeMaterial)&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,U,j,G,Y,me){U===null&&(U=De);let Ie=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=Ff(P,U,j,G,Y);ne.setMaterial(G,Ie);let Me=j.index,Fe=1;if(G.wireframe===!0){if(Me=W.getWireframeAttribute(j),Me===void 0)return;Fe=2}let Ge=j.drawRange,nt=j.attributes.position,ke=Ge.start*Fe,$e=(Ge.start+Ge.count)*Fe;me!==null&&(ke=Math.max(ke,me.start*Fe),$e=Math.min($e,(me.start+me.count)*Fe)),Me!==null?(ke=Math.max(ke,0),$e=Math.min($e,Me.count)):nt!=null&&(ke=Math.max(ke,0),$e=Math.min($e,nt.count));let vt=$e-ke;if(vt<0||vt===1/0)return;be.setup(Y,G,_e,j,Me);let ut,dt=Q;if(Me!==null&&(ut=x.get(Me),dt=ae,dt.setIndex(ut)),Y.isMesh)G.wireframe===!0?(ne.setLineWidth(G.wireframeLinewidth*Qe()),dt.setMode(z.LINES)):dt.setMode(z.TRIANGLES);else if(Y.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),ne.setLineWidth(Ct*Qe()),Y.isLineSegments?dt.setMode(z.LINES):Y.isLineLoop?dt.setMode(z.LINE_LOOP):dt.setMode(z.LINE_STRIP)}else Y.isPoints?dt.setMode(z.POINTS):Y.isSprite&&dt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ct=Y._multiDrawStarts,Le=Y._multiDrawCounts,Ot=Y._multiDrawCount,ct=Me?x.get(Me).bytesPerElement:1,ai=Ce.get(G).currentProgram.getUniforms();for(let Rt=0;Rt<Ot;Rt++)ai.setValue(z,"_gl_DrawID",Rt),dt.render(Ct[Rt]/ct,Le[Rt])}else if(Y.isInstancedMesh)dt.renderInstances(ke,vt,Y.count);else if(j.isInstancedBufferGeometry){let Ct=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Le=Math.min(j.instanceCount,Ct);dt.renderInstances(ke,vt,Le)}else dt.render(ke,vt)};function Jl(P,U,j,G){C!==null&&P.isNodeMaterial&&C.setObject(G,P),Ve===!0&&ee.setState(P,j,!1),P.transparent===!0&&P.side===sn&&P.forceSinglePass===!1?(P.side=Wt,P.needsUpdate=!0,as(P,U,G),P.side=ei,P.needsUpdate=!0,as(P,U,G),P.side=sn):as(P,U,G)}this.compile=function(P,U,j=null){j===null&&(j=P),C!==null&&C.renderStart(P,U,j),p=$.get(j),p.init(U),h.push(p),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==j&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(),C!==null&&C.updateLights(p.state.lightsArray),rt=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,rt),Ve===!0&&ee.setGlobalState(this.clippingPlanes,U),C!==null&&ue.render(p.state.shadowsArray,j,U);let G=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let Ie=0;Ie<me.length;Ie++){let _e=me[Ie];Jl(_e,j,U,Y),G.add(_e)}else Jl(me,j,U,Y),G.add(me)}),p=h.pop(),C!==null&&C.renderEnd(),G},this.compileAsync=function(P,U,j=null){let G=this.compile(P,U,j);return new Promise(Y=>{function me(){if(G.forEach(function(Ie){let Me=Ce.get(Ie).currentProgram;(Me===void 0||Me.isReady())&&G.delete(Ie)}),G.size===0){Y(P);return}setTimeout(me,10)}Be.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let lo=null;function zf(P){lo&&lo(P)}function jl(){ri.stop()}function ql(){ri.start()}let ri=new HA;ri.setAnimationLoop(zf),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(P){lo=P,oe.setAnimationLoop(P),P===null?ri.stop():ri.start()},oe.addEventListener("sessionstart",jl),oe.addEventListener("sessionend",ql),this.render=function(P,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;C!==null&&C.renderStart(P,U);let j=oe.enabled===!0&&oe.isPresenting===!0,G=b!==null&&(B===null||j)&&b.begin(w,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,U,B),p=$.get(P,h.length),p.init(U),p.state.textureUnits=Ue.getTextureUnits(),h.push(p),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Te.setFromArrayCamera(U):ve.setFromProjectionMatrix(Ee,nn,U.reversedDepth),rt=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,rt),I=pe.get(P,o.length),I.init(),o.push(I),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=w.xr.getDepthSensingMesh();Ie!==null&&co(Ie,U,-1/0,w.sortObjects)}co(P,U,0,w.sortObjects),I.finish(),C!==null&&C.updateLights(p.state.lightsArray),w.sortObjects===!0&&I.sort(Z,we),Oe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Oe&&Re.addToRenderList(I,P),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ee.beginShadows();let Y=p.state.shadowsArray;if(ue.render(Y,P,U),Ve===!0&&ee.endShadows(),(G&&b.hasRenderPass())===!1){let Ie=I.opaque,_e=I.transmissive;if(p.setupLights(),U.isArrayCamera){let Me=U.cameras;if(_e.length>0)for(let Fe=0,Ge=Me.length;Fe<Ge;Fe++){let nt=Me[Fe];Kl(Ie,_e,P,nt)}Oe&&Re.render(P);for(let Fe=0,Ge=Me.length;Fe<Ge;Fe++){let nt=Me[Fe];Zl(I,P,nt,nt.viewport)}}else _e.length>0&&Kl(Ie,_e,P,U),Oe&&Re.render(P),Zl(I,P,U)}B!==null&&k===0&&(Ue.updateMultisampleRenderTarget(B),Ue.updateRenderTargetMipmap(B)),G&&b.end(w),P.isScene===!0&&P.onAfterRender(w,P,U),be.resetDefaultState(),F=-1,O=null,h.pop(),h.length>0?(p=h[h.length-1],Ue.setTextureUnits(p.state.textureUnits),Ve===!0&&ee.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,o.pop(),o.length>0?I=o[o.length-1]:I=null,C!==null&&C.renderEnd()};function co(P,U,j,G){if(P.visible===!1)return;if(P.layers.test(U.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(U);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){let Ie=U.isArrayCamera?Te:ve;if(!P.frustumCulled||P.intersectsFrustum(Ie)){G&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ee);let _e=re.update(P),Me=P.material;Me.visible&&I.push(P,_e,Me,j,de.z,null,U)}}else if(P.isMesh||P.isLine||P.isPoints){let Ie=U.isArrayCamera?Te:ve;if(!P.frustumCulled||P.intersectsFrustum(Ie)){let _e=re.update(P),Me=P.material;if(G&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),de.copy(_e.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(Ee)),Array.isArray(Me)){let Fe=_e.groups;for(let Ge=0,nt=Fe.length;Ge<nt;Ge++){let ke=Fe[Ge],$e=Me[ke.materialIndex];$e&&$e.visible&&I.push(P,_e,$e,j,de.z,ke,U)}}else Me.visible&&I.push(P,_e,Me,j,de.z,null,U)}}}let me=P.children;for(let Ie=0,_e=me.length;Ie<_e;Ie++)co(me[Ie],U,j,G)}function Zl(P,U,j,G){let{opaque:Y,transmissive:me,transparent:Ie}=P;p.setupLightsView(j),Ve===!0&&ee.setGlobalState(w.clippingPlanes,j),G&&ne.viewport(q.copy(G)),Y.length>0&&Ks(Y,U,j),me.length>0&&Ks(me,U,j),Ie.length>0&&Ks(Ie,U,j),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Kl(P,U,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[G.id]===void 0){let ke=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");p.state.transmissionRenderTarget[G.id]=new Kt(1,1,{generateMipmaps:!0,type:ke?mn:Nt,minFilter:en,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=p.state.transmissionRenderTarget[G.id],Ie=G.viewport||q;me.setSize(Ie.z*w.transmissionResolutionScale,Ie.w*w.transmissionResolutionScale);let _e=w.getRenderTarget(),Me=w.getActiveCubeFace(),Fe=w.getActiveMipmapLevel();w.setRenderTarget(me),w.getClearColor(J),ie=w.getClearAlpha(),ie<1&&w.setClearColor(16777215,.5),w.clear(),Oe&&Re.render(j);let Ge=w.toneMapping;w.toneMapping=Mn;let nt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Ve===!0&&ee.setGlobalState(w.clippingPlanes,G),Ks(P,j,G),Ue.updateMultisampleRenderTarget(me),Ue.updateRenderTargetMipmap(me),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let $e=0,vt=U.length;$e<vt;$e++){let ut=U[$e],{object:dt,geometry:Ct,material:Le,group:Ot}=ut;if(Le.side===sn&&dt.layers.test(G.layers)){let ct=Le.side;Le.side=Wt,Le.needsUpdate=!0,Ql(dt,j,G,Ct,Le,Ot),Le.side=ct,Le.needsUpdate=!0,ke=!0}}ke===!0&&(Ue.updateMultisampleRenderTarget(me),Ue.updateRenderTargetMipmap(me))}w.setRenderTarget(_e,Me,Fe),w.setClearColor(J,ie),nt!==void 0&&(G.viewport=nt),w.toneMapping=Ge}function Ks(P,U,j){let G=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,me=P.length;Y<me;Y++){let Ie=P[Y],{object:_e,geometry:Me,group:Fe}=Ie,Ge=Ie.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),_e.layers.test(j.layers)&&Ql(_e,U,j,Me,Ge,Fe)}}function Ql(P,U,j,G,Y,me){C!==null&&Y.isNodeMaterial&&C.setObject(P,Y),P.onBeforeRender(w,U,j,G,Y,me),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(w,U,j,G,P,me),Y.transparent===!0&&Y.side===sn&&Y.forceSinglePass===!1?(Y.side=Wt,Y.needsUpdate=!0,w.renderBufferDirect(j,U,G,Y,P,me),Y.side=ei,Y.needsUpdate=!0,w.renderBufferDirect(j,U,G,Y,P,me),Y.side=sn):w.renderBufferDirect(j,U,G,Y,P,me),P.onAfterRender(w,U,j,G,Y,me)}function $l(P){let U=0;for(let j of P)j.texture!==null&&U++;return U}function as(P,U,j){U.isScene!==!0&&(U=De);let G=Ce.get(P),Y=p.state.lights,me=p.state.shadowsArray,Ie=Y.state.version,_e=te.getParameters(P,Y.state,me,U,j,p.state.lightProbeGridArray),Me=te.getProgramCacheKey(_e),Fe=G.programs;G.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Ge=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;G.envMap=T.get(P.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&P.envMap===null?U.environmentRotation:P.envMapRotation,Fe===void 0&&(P.addEventListener("dispose",qe),Fe=new Map,G.programs=Fe,G.programVariants=new Map);let nt=Fe.get(Me);if(nt!==void 0){if(G.currentProgram===nt&&G.lightsStateVersion===Ie)return tc(P,_e),nt}else _e.uniforms=te.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,j,_e),P.onBeforeCompile(_e,w),nt=te.acquireProgram(_e,Me),Fe.set(Me,nt),G.uniforms=_e.uniforms;let ke=G.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ke.clippingPlanes=ee.uniform),tc(P,_e),G.needsLights=Bf(P),G.lightsStateVersion=Ie,G.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.sunLights.value=Y.state.sun,ke.sunLightShadows.value=Y.state.sunShadow,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.sunShadowMatrix.value=Y.state.sunShadowMatrix,ke.sunShadowCascade.value=Y.state.sunShadowCascade,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=$l(p.state.lightProbeGridArray),G.currentProgram=nt,G.uniformsList=null,nt}function Uf(P,U,j,G,Y){let me=Ce.get(P),Ie=me.currentProgram.id+","+G+","+Y,_e=me.programVariants.get(Ie);return _e===void 0?(_e=as(P,U,j),me.programVariants.set(Ie,_e)):(me.currentProgram=_e,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=Y),_e}function ec(P){if(P.uniformsList===null){let U=P.currentProgram.getUniforms();P.uniformsList=es.seqWithValue(U.seq,P.uniforms)}return P.uniformsList}function tc(P,U){let j=Ce.get(P);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Ff(P,U,j,G,Y){U.isScene!==!0&&(U=De),Ue.resetTextureUnits();let me=U.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,_e=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:it.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=T.get(G.envMap||Ie,Me),Ge=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,nt=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!j.morphAttributes.position,$e=!!j.morphAttributes.normal,vt=!!j.morphAttributes.color,ut=Mn;G.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ut=w.toneMapping);let dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ct=dt!==void 0?dt.length:0,Le=Ce.get(G),Ot=p.state.lights;if(Ve===!0&&(rt===!0||P!==O)){let _t=P===O&&G.id===F;ee.setState(G,P,_t)}let ct=!1,ai=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Ot.state.version||Y.isBatchedMesh&&Le.batching===!1||!Y.isBatchedMesh&&Le.batching===!0||Y.isBatchedMesh&&Le.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Le.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Le.instancing===!1||!Y.isInstancedMesh&&Le.instancing===!0||Y.isSkinnedMesh&&Le.skinning===!1||!Y.isSkinnedMesh&&Le.skinning===!0||Y.isInstancedMesh&&Le.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Le.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Le.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Le.instancingMorph===!1&&Y.morphTexture!==null||Le.envMap!==Fe||G.fog===!0&&Le.fog!==me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ee.numPlanes||Le.numIntersection!==ee.numIntersection)||Le.vertexAlphas!==Ge||Le.vertexTangents!==nt||Le.morphTargets!==ke||Le.morphNormals!==$e||Le.morphColors!==vt||Le.morphTargetsCount!==Ct||Le.numLightProbeGrids!==$l(p.state.lightProbeGridArray)?ct=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==ut)&&(ai=!0):(ct=!0,Le.__version=G.version);let Rt=Le.currentProgram;(ct===!0||ai===!0)&&(Rt=ai===!0?Uf(G,U,Y,_e,ut):as(G,U,Y),C&&G.isNodeMaterial&&C.onUpdateProgram(G,Rt,Le));let Qs=!1,Wn=!1,oi=!1,lt=Rt.getUniforms(),Dt=Le.uniforms;if(ne.useProgram(Rt.program)&&(Qs=!0,Wn=!0,oi=!0),G.id!==F&&(F=G.id,Wn=!0),Qs||O!==P){ne.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),lt.setValue(z,"projectionMatrix",P.projectionMatrix),lt.setValue(z,"viewMatrix",P.matrixWorldInverse);let yt=lt.map.cameraPosition;yt!==void 0&&yt.setValue(z,tt.setFromMatrixPosition(P.matrixWorld)),Ke.logarithmicDepthBuffer&&lt.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&lt.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),O!==P&&(O=P,Wn=!0,oi=!0)}if(Le.needsLights&&(Ot.state.sunShadowMap.length>0&&lt.setValue(z,"sunShadowMap",Ot.state.sunShadowMap,Ue),Ot.state.directionalShadowMap.length>0&&lt.setValue(z,"directionalShadowMap",Ot.state.directionalShadowMap,Ue),Ot.state.spotShadowMap.length>0&&lt.setValue(z,"spotShadowMap",Ot.state.spotShadowMap,Ue),Ot.state.pointShadowMap.length>0&&lt.setValue(z,"pointShadowMap",Ot.state.pointShadowMap,Ue)),Y.isSkinnedMesh){lt.setOptional(z,Y,"bindMatrix"),lt.setOptional(z,Y,"bindMatrixInverse");let _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),lt.setValue(z,"boneTexture",_t.boneTexture,Ue))}Y.isBatchedMesh&&(lt.setOptional(z,Y,"batchingTexture"),lt.setValue(z,"batchingTexture",Y._matricesTexture,Ue),lt.setOptional(z,Y,"batchingIdTexture"),lt.setValue(z,"batchingIdTexture",Y._indirectTexture,Ue),lt.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(z,"batchingColorTexture",Y._colorsTexture,Ue));let ln=j.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&L.update(Y,j,Rt),(Wn||Le.receiveShadow!==Y.receiveShadow)&&(Le.receiveShadow=Y.receiveShadow,lt.setValue(z,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Dt.envMapIntensity.value=U.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=u_()),Wn){if(lt.setValue(z,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&Of(Dt,oi),me&&G.fog===!0&&he.refreshFogUniforms(Dt,me),he.refreshMaterialUniforms(Dt,G,K,ge,p.state.transmissionRenderTarget[P.id]),Le.needsLights&&Le.numLightProbeGrids>0){let _t=D,yt=0;for(let _n of p.state.lightProbeGridArray)_n.texture!==null&&(_t.textures[yt]=_n.texture,_t.min[yt]=_n.boundingBox.min,_t.max[yt]=_n.boundingBox.max,_t.resolution[yt]=_n.resolution,_t.intensity[yt]=_n.intensity,yt++);for(let _n in _t)_t[_n].length=yt;Dt.probesSH.value=_t.textures,Dt.probesMin.value=_t.min,Dt.probesMax.value=_t.max,Dt.probesResolution.value=_t.resolution,Dt.probesIntensity.value=_t.intensity}es.upload(z,ec(Le),Dt,Ue)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(es.upload(z,ec(Le),Dt,Ue),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&lt.setValue(z,"center",Y.center),lt.setValue(z,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(z,"normalMatrix",Y.normalMatrix),lt.setValue(z,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){let _t=G.uniformsGroups;for(let yt=0,_n=_t.length;yt<_n;yt++){let ic=_t[yt];xe.update(ic,Rt),xe.bind(ic,Rt)}}return Rt}function Of(P,U){P.ambientLightColor.needsUpdate=U,P.sunLights.needsUpdate=U,P.sunLightShadows.needsUpdate=U,P.directionalLights.needsUpdate=U,P.directionalLightShadows.needsUpdate=U,P.pointLights.needsUpdate=U,P.pointLightShadows.needsUpdate=U,P.spotLights.needsUpdate=U,P.spotLightShadows.needsUpdate=U,P.rectAreaLights.needsUpdate=U,P.hemisphereLights.needsUpdate=U}function Bf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,U,j){let G=Ce.get(P);G.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ce.get(P.texture).__webglTexture=U,Ce.get(P.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,U){let j=Ce.get(P);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(P,U=0,j=0){B=P,H=U,k=j;let G=null,Y=!1,me=!1;if(P){let _e=Ce.get(P);if(_e.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),q.copy(P.viewport),se.copy(P.scissor),Ne=P.scissorTest,ne.viewport(q),ne.scissor(se),ne.setScissorTest(Ne),F=-1;return}else if(_e.__webglFramebuffer===void 0)Ue.setupRenderTarget(P);else if(_e.__hasExternalTextures)Ue.rebindTextures(P,Ce.get(P.texture).__webglTexture,Ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ge=P.depthTexture;if(_e.__boundDepthTexture!==Ge){if(Ge!==null&&Ce.has(Ge)&&(P.width!==Ge.image.width||P.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(P)}}let Me=P.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Fe=Ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?G=Fe[U][j]:G=Fe[U],Y=!0):P.samples>0&&Ue.useMultisampledRTT(P)===!1?G=Ce.get(P).__webglMultisampledFramebuffer:Array.isArray(Fe)?G=Fe[j]:G=Fe,q.copy(P.viewport),se.copy(P.scissor),Ne=P.scissorTest}else q.copy(le).multiplyScalar(K).round(),se.copy(ce).multiplyScalar(K).round(),Ne=ye;if(j!==0&&(G=E),ne.bindFramebuffer(z.FRAMEBUFFER,G)&&ne.drawBuffers(P,G),ne.viewport(q),ne.scissor(se),ne.setScissorTest(Ne),Y){let _e=Ce.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,j)}else if(me){let _e=U;for(let Me=0;Me<P.textures.length;Me++){let Fe=Ce.get(P.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Fe.__webglTexture,j,_e)}}else if(P!==null&&j!==0){let _e=Ce.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,j)}F=-1};function nc(P){let U=Ce.get(P);return(U.__readFormat!==P.format||U.__readType!==P.type)&&(U.__readFormat=P.format,U.__readType=P.type,U.__formatReadable=Ke.textureFormatReadable(P.format),U.__typeReadable=Ke.textureTypeReadable(P.type)),U}this.readRenderTargetPixels=function(P,U,j,G,Y,me,Ie,_e=0){if(!(P&&P.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Me=Me[Ie]),Array.isArray(Me)&&(Me=Me[0]),Me){let Fe=ne.getBoundFramebuffer(z.READ_FRAMEBUFFER);ne.bindFramebuffer(z.READ_FRAMEBUFFER,Me);try{let Ge=P.textures[_e],nt=Ge.format,ke=Ge.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let $e=nc(Ge);if($e.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=P.width-G&&j>=0&&j<=P.height-Y&&z.readPixels(U,j,G,Y,fe.convert(nt),fe.convert(ke),me)}finally{ne.bindFramebuffer(z.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(P,U,j,G,Y,me,Ie,_e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Me=Me[Ie]),Array.isArray(Me)&&(Me=Me[0]),Me)if(U>=0&&U<=P.width-G&&j>=0&&j<=P.height-Y){let Fe=ne.getBoundFramebuffer(z.READ_FRAMEBUFFER);ne.bindFramebuffer(z.READ_FRAMEBUFFER,Me);let Ge=P.textures[_e],nt=Ge.format,ke=Ge.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let $e=nc(Ge);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,vt),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),z.readPixels(U,j,G,Y,fe.convert(nt),fe.convert(ke),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(z.READ_FRAMEBUFFER,Fe);let ut=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pA(z,ut,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(vt),z.deleteSync(ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,U=null,j=0){let G=Math.pow(2,-j),Y=Math.floor(P.image.width*G),me=Math.floor(P.image.height*G),Ie=U!==null?U.x:0,_e=U!==null?U.y:0;Ue.setTexture2D(P,0),ne.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ie,_e,Y,me),ne.unbindTexture()},this.copyTextureToTexture=function(P,U,j=null,G=null,Y=0,me=0){let Ie,_e,Me,Fe,Ge,nt,ke,$e,vt,ut=P.isCompressedTexture?P.mipmaps[me]:P.image;if(j!==null)Ie=j.max.x-j.min.x,_e=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,Ge=j.min.y,nt=j.isBox3?j.min.z:0;else{let lt=Math.pow(2,-Y);Ie=Math.floor(P.width*lt),_e=Math.floor(P.height*lt),P.isDataArrayTexture?Me=ut.depth:P.isData3DTexture?Me=Math.floor(ut.depth*lt):Me=1,Fe=0,Ge=0,nt=0}G!==null?(ke=G.x,$e=G.y,vt=G.z):(ke=0,$e=0,vt=0);let dt=fe.convert(U.format),Ct=fe.convert(U.type),Le;U.isData3DTexture?(Ue.setTexture3D(U,0),Le=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ue.setTexture2DArray(U,0),Le=z.TEXTURE_2D_ARRAY):(Ue.setTexture2D(U,0),Le=z.TEXTURE_2D),ne.activeTexture(z.TEXTURE0),ne.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),ne.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ne.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let Ot=ne.getParameter(z.UNPACK_ROW_LENGTH),ct=ne.getParameter(z.UNPACK_IMAGE_HEIGHT),ai=ne.getParameter(z.UNPACK_SKIP_PIXELS),Rt=ne.getParameter(z.UNPACK_SKIP_ROWS),Qs=ne.getParameter(z.UNPACK_SKIP_IMAGES);ne.pixelStorei(z.UNPACK_ROW_LENGTH,ut.width),ne.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut.height),ne.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),ne.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),ne.pixelStorei(z.UNPACK_SKIP_IMAGES,nt);let Wn=P.isDataArrayTexture||P.isData3DTexture,oi=U.isDataArrayTexture||U.isData3DTexture;if(P.isDepthTexture){let lt=Ce.get(P),Dt=Ce.get(U),ln=Ce.get(lt.__renderTarget),_t=Ce.get(Dt.__renderTarget);ne.bindFramebuffer(z.READ_FRAMEBUFFER,ln.__webglFramebuffer),ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let yt=0;yt<Me;yt++)Wn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,Y,nt+yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(U).__webglTexture,me,vt+yt)),z.blitFramebuffer(Fe,Ge,Fe+Ie,Ge+_e,ke,$e,ke+Ie,$e+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);ne.bindFramebuffer(z.READ_FRAMEBUFFER,null),ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Ce.has(P)){let lt=Ce.get(P),Dt=Ce.get(U);ne.bindFramebuffer(z.READ_FRAMEBUFFER,N),ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let ln=0;ln<Me;ln++)Wn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.__webglTexture,Y,nt+ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,lt.__webglTexture,Y),oi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.__webglTexture,me,vt+ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,me),Y!==0?z.blitFramebuffer(Fe,Ge,Fe+Ie,Ge+_e,ke,$e,ke+Ie,$e+_e,z.COLOR_BUFFER_BIT,z.NEAREST):oi?z.copyTexSubImage3D(Le,me,ke,$e,vt+ln,Fe,Ge,Ie,_e):z.copyTexSubImage2D(Le,me,ke,$e,Fe,Ge,Ie,_e);ne.bindFramebuffer(z.READ_FRAMEBUFFER,null),ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else oi?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Le,me,ke,$e,vt,Ie,_e,Me,dt,Ct,ut.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,me,ke,$e,vt,ut.width,ut.height,Me,dt,ut.data):z.texSubImage3D(Le,me,ke,$e,vt,Ie,_e,Me,dt,Ct,ut):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,me,ke,$e,Ie,_e,dt,Ct,ut.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,me,ke,$e,ut.width,ut.height,dt,ut.data):z.texSubImage2D(z.TEXTURE_2D,me,ke,$e,Ie,_e,dt,Ct,ut);ne.pixelStorei(z.UNPACK_ROW_LENGTH,Ot),ne.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),ne.pixelStorei(z.UNPACK_SKIP_PIXELS,ai),ne.pixelStorei(z.UNPACK_SKIP_ROWS,Rt),ne.pixelStorei(z.UNPACK_SKIP_IMAGES,Qs),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),ne.unbindTexture()},this.initRenderTarget=function(P){Ce.get(P).__webglFramebuffer===void 0&&Ue.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ue.setTextureCube(P,0):P.isData3DTexture?Ue.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ue.setTexture2DArray(P,0):Ue.setTexture2D(P,0),ne.unbindTexture()},this.resetState=function(){H=0,k=0,B=null,ne.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function zl(i,e,t){return i[1]*e*t+(t-1-i[2])*e+i[0]+1}function Ul(i){let e=i[3],t=i[4].split("+"),n=/(_stairs|_door|_trapdoor|_button|_gate|_sign|furnace|chest|ladder|piston|observer|dispenser|dropper|bed)$/.test(e),s=t.find(A=>["left","right","back","front"].includes(A))||null,r=t.find(A=>["top","bottom","upper","lower","double"].includes(A))||null,a=e.endsWith("_door"),l=a?t.includes("hinge_left")?"left":t.includes("hinge_right")?"right":"unknown":null,c=a||e.endsWith("trapdoor")?t.includes("open")?!0:t.includes("closed")?!1:null:null,f={left:"\u2190",right:"\u2192",front:"\u2193",back:"\u2191"}[s]||(n?"?":"");return{direction:s,directionRole:e.endsWith("_stairs")?"ascent":a?"front":n?"facing":null,arrow:f,half:r,hinge:l,open:c,needsCheck:i[6]!=="checked"||n&&!s||l==="unknown"||a&&c===null}}var Fl={smooth_quartz:"e6e9e8",gray_concrete:"454f5b",smooth_quartz_slab:"edf0ee",smooth_quartz_stairs:"dce4e6",andesite_slab:"929fa7",gray_stained_glass_pane:"90b4c6",cyan_stained_glass:"4dcad5",polished_deepslate_wall:"566371",brown_wool:"945635",cyan_concrete:"14afc6",black_stained_glass_pane:"506b7e",stone_slab:"afbcc0",black_carpet:"212934",polished_granite:"a5705c",acacia_trapdoor:"bf6536",lantern:"ffb544",gray_wool:"717b83",iron_trapdoor:"d3dadd",white_carpet:"ffffff",sea_lantern:"fff2ac",dark_oak_trapdoor:"573622",dark_oak_door:"845130",polished_andesite:"a4abad",gray_carpet:"737988",cyan_carpet:"229fa6",light_gray_carpet:"afb1b6",black_wool:"232631",water:"1ba9de",red_carpet:"db5751",grass_block:"82ae4c",flower_pot:"b76845",orange_tulip:"ff951e",red_tulip:"fa3529",white_tulip:"fffde7",poppy:"eb3232",dandelion:"ffdc26",black_stained_glass:"4b4c51",mangrove_trapdoor:"ae4336",oak_leaves:"6da330",cherry_leaves:"e7a5af",iron_bars:"bdbdc0",ladder:"b88853",chest:"ae6835",pale_oak_slab:"e8dfd9",pale_oak_stairs:"e8dfd9",azure_bluet:"f6edcd",stone:"7e7e7e",stone_bricks:"9a9ca2",cobblestone:"6a6c68",smooth_stone:"9e9e9e",deepslate_tiles:"4a4b51",deepslate_bricks:"505157",cobbled_deepslate:"4d4d50",polished_deepslate:"484849",blackstone:"2a2328",oak_planks:"a2824e",spruce_planks:"87643b",birch_planks:"c0af79",acacia_planks:"a85a32",dark_oak_planks:"422b14",cherry_planks:"e2b2ac",bamboo_planks:"c1ad50",end_stone:"dbde9e",stripped_oak_log:"b19056",stripped_spruce_log:"91703f",stripped_dark_oak_log:"5f452a",stripped_birch_log:"c4b076",oak_log:"6d5532",spruce_log:"4a3218",stripped_spruce_wood:"91703f",barrel:"86643a",bricks:"966153",mud_bricks:"96694b",terracotta:"985e43",white_concrete:"cfd5d6",white_wool:"e9ecec",polished_diorite:"c0c1c2",light_gray_concrete:"7d7d73",black_concrete:"080a0f",brown_concrete:"603b1f",red_wool:"a02722",red_concrete:"8e2020",yellow_concrete:"f0af15",hay_block:"a58b0c",blue_concrete:"2c2e8f",light_blue_concrete:"2389c6",green_concrete:"495b24",sandstone:"dfd6aa",sand:"dbcfa3",gravel:"837f7e",dirt:"866043",dirt_path:"947941",prismarine:"639c97",lime_wool:"7cb518",light_gray_wool:"b9bbb8",stripped_birch_wood:"d9c795",stripped_oak_wood:"b19056",lightning_rod:"c46d54",jungle_slab:"a07351",mushroom_stem:"e4dbc9",mangrove_log:"5d3128",dead_brain_coral_block:"8d8179",dark_oak_fence:"4e341d",dark_oak_fence_gate:"4e341d",note_block:"5d3a28",brown_banner:"a35a2b",black_banner:"2a2326",red_banner:"b52d27",orange_banner:"f39a2b",snow:"f7fbfb",ochre_froglight:"f8e9b0",shroomlight:"f29a4a",birch_leaves:"6f8f4a",jungle_planks:"a07351",mangrove_planks:"763531",lectern:"ae8a53",bookshelf:"8a6a43",crafting_table:"7d5a38",loom:"9a7a55",mossy_cobblestone:"6b7a5c",mossy_stone_bricks:"737a69",andesite:"888889",diorite:"bdbcbd",tuff:"6c6d66",polished_tuff:"626864",tuff_bricks:"62675f",red_terracotta:"8f3d2f",brown_terracotta:"4d3324",white_terracotta:"d2b2a1",packed_mud:"8e6b50",smooth_sandstone:"e0d6aa",cut_sandstone:"dacfa0",birch_log:"d8d7d2",jungle_log:"554419",acacia_log:"676157",dark_oak_log:"3c2f1a",cherry_log:"371f2b",stripped_cherry_log:"d79299",stripped_jungle_log:"ab8555",stripped_acacia_log:"b0603c",stripped_mangrove_log:"783730",spruce_leaves:"3f6340",azalea_leaves:"5a7431",jungle_leaves:"4d8a24",lime_carpet:"70b919",composter:"704a20",smoker:"6b6a67",furnace:"6e6e6e",anvil:"484848",coarse_dirt:"77553b",podzol:"7d5b3e",redstone_lamp:"ffcf87",moss_block:"596d2d",farmland:"815535",water_cauldron:"4a494a",calcite:"dfe0dc",quartz_block:"ebe5de",quartz_pillar:"ebe6e0",scaffolding:"aa844a"},p_=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|trapdoor|door|pressure_plate|button|sign|wood)$/,"");if(e!==i)return[e,e+"s",e+"_planks",e+"_log",e+"_block"].find(t=>Fl[t])},Gs=i=>"#"+(Fl[i]||Fl[p_(i)]||(/glass|ice|water/.test(i)?"7eceeb":/oak|spruce|wood|planks/.test(i)?"ae8050":/leaves|grass/.test(i)?"78ac61":/quartz|white/.test(i)?"f2f2ed":"869aaa")),m_=(i,e)=>"rgb("+[1,3,5].map(t=>Math.round(parseInt(i.slice(t,t+2),16)*e)).join(",")+")",Ws=(i,e,t)=>i*16384+e*128+t;function $A(i,e){let t=i.getContext("2d"),n,s=!1,r=-.33,a=.44,l=1,c=0,f=0,A,d=[],u=!1,v=()=>{u||(u=!0,requestAnimationFrame(()=>{u=!1,M()}))};function _(){r=-.33,a=.44,l=1,c=f=0,v()}function M(){if(!n)return;let{cells:y,W:R,H:D,D:I,focus:p,mark:o,chosen:h}=n,b=er(y,p),w=Math.min(2,devicePixelRatio),S=i.clientWidth,C=i.clientHeight;i.width=S*w,i.height=C*w,t.scale(w,w);let E=s?1:Math.cos(r),N=s?0:Math.sin(r),V=s?1:Math.sin(a),H=s?0:Math.cos(a),k=Math.abs(R*E)+Math.abs(I*N),B=Math.abs(R*N)+Math.abs(I*E),F=Math.min(S/(k+4),C/(B*V+D*H+4.7))*l,O=(K,Z,we)=>{let le=Math.max(R,D,I)*2.4,ce=s?1:le/Math.max(le*.25,le-(K-R/2)*N*H+(we-I/2)*E*H-(Z-D/2)*V);return[S/2+c+F*ce*((K-R/2)*E+(we-I/2)*N),C/2+f+F*ce*((K-R/2)*N*V-(we-I/2)*E*V-(Z-D/2)*H)]};function q(K,Z,we,le=.6){t.beginPath(),t.moveTo(...K[0]);for(let ce=1;ce<K.length;ce++)t.lineTo(...K[ce]);t.closePath(),Z&&(t.fillStyle=Z,t.fill()),we&&(t.lineWidth=le,t.strokeStyle=we,t.stroke())}for(let K=-40;K<=Math.max(R,I)+40;K++){let Z=K%5?"#91b6d015":"#9cbfdd29";q([O(K,0,-45),O(K,0,I+45)],null,Z),q([O(-45,0,K),O(R+45,0,K)],null,Z)}q([O(0,0,0),O(R,0,0),O(R,0,I),O(0,0,I)],"#0a141b80","#73c8b899",1);let se=O(R/2,0,-1.25);t.font="bold 11px Segoe UI, sans-serif",t.textAlign="center",t.fillStyle="#85e8d2",t.fillText("\u25B2  \uC815\uBA74",...se);let Ne=new Map(y.map(K=>[Ws(...K),K])),J=K=>K&&!/glass|water|slab|stairs|wall|fence|door|carpet|lantern$|flower/.test(K[3]),ie=K=>-K[0]*N*H+K[2]*E*H-K[1]*V,Ae=y.map(K=>[ie(K),K]).sort((K,Z)=>Z[0]-K[0]);d=[];let ge=[];for(let[,K]of Ae){let tt=function(De,Oe){q(De,m_(rt,Oe),Te||Ee?"#45ffcc":Ve?"#b8eafa91":"#18263744",Te?1.8:.55),(!p||Ee||Te)&&d.push([De,K]),Te&&ge.push(De)},de=function(De,Oe,Qe,z,at,Be){let Ke=Z+De,ne=Z+z,ot=we+Oe,Ce=we+at,Ue=le+Qe,T=le+Be,x=N>0?ne:Ke,W=E>0?Ue:T;s||(tt([O(x,ot,Ue),O(x,ot,T),O(x,Ce,T),O(x,Ce,Ue)],.69),tt([O(Ke,ot,W),O(ne,ot,W),O(ne,Ce,W),O(Ke,Ce,W)],.86)),tt([O(Ke,Ce,Ue),O(ne,Ce,Ue),O(ne,Ce,T),O(Ke,Ce,T)],1)},[Z,we,le,ce,ye,,ve]=K,Te=h&&Z===h[0]&&we===h[1]&&le===h[2],Ve=/glass|water/.test(ce);if(!s&&!Te&&J(K)&&J(Ne.get(Ws(Z,we+1,le)))&&J(Ne.get(Ws(Z+Math.sign(N),we,le)))&&J(Ne.get(Ws(Z,we,le-Math.sign(E)))))continue;let rt=Te?"#67ffca":o&&ve==="guess"?"#ef994c":Gs(ce),Ee=p&&b(K);if(t.globalAlpha=p&&!Ee&&!Te?.105:s||Te?1:Ve?ce==="water"?.69:.46:1,s){de(0,0,0,1,1,1);let[De,Oe]=O(Z+.5,we,le+.5),Qe=String(zl(K,R,I)),z=Ul(K),at=Math.min(15,Math.max(5,F*.32));t.fillStyle=parseInt(rt.slice(1,3),16)+parseInt(rt.slice(3,5),16)+parseInt(rt.slice(5),16)>435?"#0b1924":"#fff",t.font="bold "+at+"px Arial,sans-serif";let Be=z.arrow+(z.half?{top:"\u4E0A",bottom:"\u4E0B",double:"=",upper:"\u4E0A",lower:"\u4E0B"}[z.half]:"");t.fillText(Qe,De,Oe+(Be?-.09:.12)*F,F*.92),Be&&(t.font="bold "+Math.min(22,F*.44)+"px Arial,sans-serif",t.fillText(Be,De,Oe+F*.36,F*.9))}else if(ce.endsWith("_slab")&&ye!=="double")de(0,ye==="top"?.5:0,0,1,ye==="top"?1:.5,1);else if(ce.endsWith("_stairs")){let De=ye.includes("top"),Oe=ye.split("+")[0];de(0,De?.5:0,0,1,De?1:.5,1),de(Oe==="right"?.5:0,De?0:.5,Oe==="back"?.5:0,Oe==="left"?.5:1,De?.5:1,Oe==="front"?.5:1)}else if(/pane|door/.test(ce)){let De=ye.includes("left")||ye.includes("right")||!ye&&[1,-1].some(Oe=>Ne.get(Ws(Z,we,le+Oe))?.[3]===ce);ce.endsWith("trapdoor")&&!ye.includes("open")?de(0,.84,0,1,1,1):De?de(.42,0,0,.58,1,1):de(0,0,.42,1,1,.58)}else ce.endsWith("carpet")?de(0,0,0,1,.08,1):ce.endsWith("wall")?de(.1,0,.1,.9,1,.9):ce.endsWith("_fence")?de(.3,0,.3,.7,1,.7):["lantern","flower_pot","azure_bluet"].includes(ce)?de(.26,ce==="lantern"?.4:0,.26,.74,ce==="lantern"?1:.5,.74):de(0,0,0,1,1,1)}t.globalAlpha=1;for(let K of ge)q(K,null,"#39ffd5",1.7)}function g(y,R){for(let D=d.length-1;D>=0;D--){let[I,p]=d[D],o=!1;for(let h=0,b=I.length-1;h<I.length;b=h++){let[w,S]=I[h],[C,E]=I[b];S>R!=E>R&&y<(C-w)*(R-S)/(E-S)+w&&(o=!o)}if(o)return e(p)}e(null)}i.onpointerdown=y=>{i.setPointerCapture(y.pointerId),A=[y.clientX,y.clientY,r,a,c,f,y.shiftKey||s||y.button===2]},i.onpointermove=y=>{if(!A)return;let R=y.clientX-A[0],D=y.clientY-A[1];A[6]?(c=A[4]+R,f=A[5]+D):(r=A[2]+R*.009,a=Math.max(.08,Math.min(1.52,A[3]-D*.008))),v()},i.oncontextmenu=y=>y.preventDefault(),i.onpointerup=y=>{A&&Math.hypot(y.clientX-A[0],y.clientY-A[1])<4&&g(y.offsetX,y.offsetY),A=null},i.onpointercancel=()=>A=null;let m=y=>{l=Math.max(.4,Math.min(12,l*y)),v()};return i.onwheel=y=>{y.preventDefault(),m(y.deltaY<0?1.12:1/1.12)},new ResizeObserver(v).observe(i),{set:y=>{n=y,s=y.flat,v()},reset:_,scale:m}}var ef={acacia_leaves:"////AEnMLf////8A//z+AE3RMv9Gxiz//v/+AD6pJv9N0TL/////AP///gBIySz/////AEvPMv/+//8A+/r9AP//+wBFxi3/Sc0w/////wBHzy7/Oagm/0vPMP85oSL//Pv8AETLKf////8APqgm/0zNMf/7+fkA////AEXIKf9Fyyv//v/9AEzQMv83oiP/RMot/////wA+tCf/+fr6AEnMLP89rCv/RMst/0jQMP9Ftyz//v//AEjLLf/9//8A+vn6AEXLLv////8APrQm/03UM/86pCT/R74u/0LFJ/8+pSf/QsQn/////wBAtij/QLMn/zqsJf9KzjP/SNEv/////wBCtSr/R8su/0i+MP9Brir/QLAm/0K5LP85sST/NaAg/0K1Kv87pib/O7Ak/0S6K/9CtSn/OqQk/////wA/xSj/Scwt/0jOMP9HzS3/OaEi/z/FJP8/sSf/QLIo/0W6Lv////8ASM8s/0nMMP9AtCX/R80v//7//wBHyCz/+/v7AD2nJ/89sif/Qr0s/////wD///8ATdEw/zulJf9Dsin/Rbcq/zmfIf9LzzD/////ADumJ/9I0jD/+/r7AP///wBDxyj/Qrcp/z2xJ/9ItTL/TNM1/zmmI/9Jyi3/Rbss/0K5Lf9Iziz/O6Yo/0LIJ/86qSb/QbAt/0HHKv////8APaom/zekJf9CtSj///7/AETKKv9CuCr/+/38AErOMP9FzSz/QLcq/0C4LP9Jyy7/Rsor/03UNv////8ARsku/////wBFzSz/RM4t/0KyJ/9Jzy7/RLYp/0K1Kv////8ARbcs/0W4LP9BtCj/QbUr//7+/wBLzi////7+AP/9/gA7pyf/OKUi/0a5Lf89tSn/QLYp/0GxJf9Guiv/S9M0/zujIf9CtSj/Qbgr/0S6Kv86pCT/Rcgq/z+zKP9IzjD/QLIp/03VMv9CuCn/PrAl/0nMMP9Btyf/PbUo/z+pKP9EzCv/PaUk/zuyJ/89oiX/Ss4v/03UM/88sSf/////AD+1Jv9FuCv/SLgt/0rNL/9CrCr/QrQn/0TIK/9IzC//NJod/0jGK/9Dyin/Q8kp/////wD9/v8APK4k//z9/wBJzy//QLMm/0G3Kf9K0TP/////AEPGJ/8/tCv/Qbgo//7+/wBIyyv/PrAm/z2xJ/9HzjD/OaMj/////wBFySr/////AD60Jv9K0C3/Pagp/0rOL/////8APLEn/0G4KP9N1TT/Ss0t/z6zJ/89sSf/RMQo/////wBKzi//////AP///wBN0TT///7+AEjMLf////8ANaAg/0PFKP89qCj/+/r6AEbJKv/3+PcA////AEK3K/////8A////AA==",acacia_sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJKIA/yGnAP8jtgD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABO4BP8rsgD/LqcA/wAAAAB2bDf/gX0u/yyuAP8eqQD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHrgA/ymzAP8AAAAAgGE+/wAAAACKaUj/I68A/wAAAAAepgD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH64A/3tvRv+Hbiv/NpgA/wAAAAB7civ/J6cA/wAAAAArnQD/eWY2/yOgAP8xpgD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHZxMP9sZUf/fGE8/ySiAP9xdzT/hXJA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBuKv9xbTP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABebyr/fWQ8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAe3Az/4NsO/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHV2MP99ZDz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHlrPf9/Zzv/e21A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACVbDz/cnco/4J6M/91dzf/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+fD7/gHg3/3ZpM/96cjX/gHI5/3l5NP8AAAAAAAAAAAAAAAAAAAAAAAAAAA==",acacia_tree:"d2tg/11aVf9gXVj/XFhT/15aVf9gXVj/fHBl/1xZU/9cWVT/Z2Fe/15bVf9bWFP/XlpV/2BdWP97b2T/XltW/3ZsYv9jX1j/W1hT/15ZVf9hXFn/W1hS/3htZP9jX1j/YV1W/19bVv9bWFP/XVpV/2NeW/9iX1f/dWph/15bVf9kYFn/cGhf/2FdVv9kX1n/Yl1Z/1lWUf9hXlb/dWxj/3NrYv9jX1j/X1tU/19cV/9iXVf/c2ph/2FdVv9fXFf/YF1Y/2NeWP9yaWD/cmlf/2VhWv9hXlb/Y19Y/2lkXP9gXFX/cmlg/3NpX/9iXlf/cGde/2RgWf9dWFT/YF1Y/2FeWP9kXlv/Yl5X/2FdVv90a2L/cWlg/3ZsYv9yaWD/W1hS/2ZhWf94bWT/c2ti/19cVP9eW1b/ZF9c/2BdV/9dWlT/ZF1b/11aVf9cWVT/Yl5X/2ljXP90aWD/Z2Bc/11aVf9uZl3/YV1W/2RgWf9bWFP/XFlU/15ZVf9lYlr/XVpV/19aVv9cV1P/XltV/2NfWP91a2H/Y19Y/2RfWf9gW1f/X1tU/1xZVP9iXVn/XFlU/15bVv9gXFX/dGth/15bVv9iX1f/Zl9b/2JfV/9zamD/dmxi/2BdWP92bGL/Yl1a/1xZVP9eW1b/ZF5b/19cV/9eW1X/dWth/2NgWP9jX1j/c2ph/3FpYP9zamH/YV1W/2NeWP9eW1b/dmxi/2BbVf9fXFf/XVpV/2RdW/9gXVj/Yl9X/3ZsYv9fXFf/dWth/2BcVf9iXlf/ZF9Z/1xZVP9kXlv/W1hS/2JfV/91a2H/YF1V/1lWUf9fWlb/ZWJa/3FoX/9iXlf/X1xX/3RqYP9hXVb/XltW/2NeWv9eW1b/YVtY/1xZVP9dWlX/d21j/3VrYf9gXVX/Y19Y/3FoX/9iXlf/XFlU/2BbV/9hXVb/dmxi/2JfV/9fW1b/XVpV/2BbVf9hXlb/Yl9X/2ZgWP95b2X/dGth/3JpYP9nYVn/XltW/15bVf9kX1z/XFlU/3dtY/9waF//YV5W/1tYU/9tZFr/c2pg/3FpYP9za2L/ZGBZ/2ZhW/9jX1j/cGde/2RhWf9jX1j/X1pW/15ZVf9iXlf/Yl5X/3FoXv9gXFX/ZF5X/2lkXP9hXVb/Y2BY/11aVf9hXFn/XFlU/2FeVv9zamH/cmph/2FdVv9gW1j/XVpV/15bVv9hXFb/cmlf/3JqYf9zamH/YV5W/2BcVf9gW1f/WlVR/1xZU/9ZVlH/ZF9Z/2JeV/9xaF7/X1pW/15bVv9ZVlH/ZF5b/2VgWf9mYVr/YVxV/3RrYf9yaV//ZF9c/1lWUf9bWFL/W1hS/2ReW/9dWlX/ZF9Y/w==",acacia_tree_top:"d2tg/11aVf9gXVj/XFhT/15aVf9gXVj/fHBl/1xZU/9cWVT/Z2Fe/15bVf9bWFP/XlpV/2BdWP97b2T/XltW/3ZsYv9jX1j/W1hT/15ZVf/rgj7/6X06/+uAOv/qfjv/64E8/+6CP//rfzv/6Hw5/2NeW/9iX1f/dWph/15bVf9kYFn/cGhf/2FdVv/pgDz/6n46/+yofv/oo3z/56N5/+yofv/vq4D/7Kh+/+p+O//thED/c2ph/2FdVv9fXFf/YF1Y/2NeWP/sgDz/6H06/++sgf/xrYL/y3Qf/9B2If/PdSL/0HYi/+qle//oo3n/8YVC/+t/PP9dWFT/YF1Y/2FeWP/uhD//7IA8/++rgP/tqX//1X4o/850IP/rqX//7Kl+/9F3I//KcB3/5qJ5/+ynff/tgj//53s4/2BdV/9dWlT/53s4/++rgf/ppnv/zXYh/8x0Hv/tqn//7qqA/+6pf//qqH7/03kk/8huGv/sqH//66h9//OHQ/9lYlr/XVpV/+h+Of/wrIH/zXMf/8lyHf/qp3z/76uB/+ynff/opnz/5qN4/+unff/WfCf/zXMf/+mle//rfzz/dGth/15bVv/qfjv/7qyC/8lvHP/opHr/6qd8/+ele//sqH7/76uA/+ijfP/no3n/7Kh+/8t0H//tq4H/7IA9/2NgWP9jX1j/7YQ//+qmfP/OdB//7Kh+/+qme//ppHr/6KR6/+umfP/no3r/56V7/+unfv/QdiL/66l//+d7OP9fXFf/dWth/+6CP//sqH7/0Hkk/81zHv/oo3n/7Kh9/+yofv/vq4D/5aF4/+upf//OdiD/03km/+6qgP/rgTz/X1xX/3RqYP/yhkL/7quA/+2pfv/RdyL/znci/+unff/uqn//7Kl+/+ynfv/Ibhr/z3Uh/+qle//qpnz/64E8/2BbV/9hXVb/7IA8/+V3Nf/vq4H/6qV8/9J6I//QdiP/6qV8/+upf//NdiH/1Hom/+ypfv/uqoD/7YE+/+p+O/9kX1z/XFlU/3dtY//xhUL/6H87/+6qgP/tqX//y3Qf/9F6Jf/McB7/0Xci/+2qf//npXv/6X06/+l9Ov9jX1j/X1pW/15ZVf9iXlf/Yl5X/+t/O//rgj7/4551/+ynff/ppXv/66d9/+ejef/moXf/7YE9/+qBPf9zamH/cmph/2FdVv9gW1j/XVpV/15bVv9hXFb/6oE9//CEQP/tgz7/6n47/++EQf/yiUT/5386/+p+Ov9ZVlH/ZF9Z/2JeV/9xaF7/X1pW/15bVv9ZVlH/ZF5b/2VgWf9mYVr/YVxV/3RrYf9yaV//ZF9c/1lWUf9bWFL/W1hS/2ReW/9dWlX/ZF9Y/w==",acacia_wood:"2oM5/96FQf/cgjv/2nw+/9yCO//cgjv/3II7/9yCO//WhD//3II7/76QbP/ag0L/qVc0/9yCO/++kGz/3oA9/92JPv/cgjv/3II7/96DQ//ej0P/3pRC/9qAOP/efDv/2nc5/96QQP/aeTr/2IM7/7FZPv/cgjv/3II7/9yCO/+pVzT/nVcy/7BfPf+pYDn/sV44/6lXNP+pVzT/rF88/6pXM/+2XTr/qVc0/7FVNf+pVzT/olEv/6lXNP+nVDH/3IdA/9t8Ov/afDT/04E5/6xgPv/agDn/3oE8/9yCO//cgjv/3n49/9yCO//cgjv/3oA8/9yCO//efjz/2306/9yCO//cgjv/vpBs/9yCO/+qVDT/3oI4/76QbP/cgjv/14dA/9yCO//dfTr/3II7/9uJP//egjz/3nU2/96IQv/cgjv/3n0+/9eDOf/ehj7/qVc0/9p/Pv/egTn/2IU+/96FOf/cgjv/2303/9h7OP/edTz/3II7/9ODQP/afjb/o1Yx/6paMP+pXTr/rFo2/6ZaMf+uWDH/qlY0/7FaN/+pVzT/qFYz/6lXNP+iWSr/q1s2/6RaM/+uVzP/p1Qx/958Of/bfj7/2X87/9yCO//egj3/3II7/9yCO//dfDz/2nM3/96ANf+pVCv/3olB/9iBNf/ZfDT/3II7/9yCO//cgjv/3II7/9F2OP/Zezn/1oc3/9yCO//egzf/3II7/76QbP/aejL/olAw/9yCO/++kGz/3og7/9l/O//ZgTn/3II7/9t4Ov/egUT/3oA5/9yCO//Zfzn/1ng1/95+Pf/egj7/2IU+/65eOf/eiT//3II7/9yCO//YeDf/3II7/7BaNP+pVzT/sFQ1/6lXNP+pVzT/qVc0/6dOLf+oYjb/qVc0/6RPMf+oVjb/qVc0/6lXNP+pVzT/qVc0/6VaLP/UgT3/3II7/9yCO//cgjv/3II7/9yCO/+pVzT/2X85/9yCO//cgjv/3II7/9eAOv/afDf/3II7/9yCO//cgjv/2301/9yCO//ehj//3oM8/76QbP/agDv/rE40/9yCO/++kGz/2oM+/9eFOv/cfjj/3II7/9yCO//agDv/3no2/96EO//Ygzv/3oA9/9l2Pf/cgjv/3ok7/65ZMv/cgjv/2IM9/9yCO//cgjv/3II7/96OSP/cgjv/3II7/9yCO/+pVzT/qVc0/6xUNP+xYzP/qVc0/6hcNP+mWjb/qVc0/6hULv+pVzT/pF4z/6lXNP+rWzj/sVky/61WMv+kXTL/3INB/96AOv/XgED/2X89/9yCO//cgjv/03k3/9l8Of/dezr/14M2/95/NP/cgjv/qVc0/9aDOP/afDb/2n43/w==",apple:"J4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwAAAAAAAAAAAAAAAAAdwzD/AAAAAAAAAAAAAAAAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwCHWBsAAAAAAAAAAAAAAAAAAAAAAJZYHv8dwzD/AAAAACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAh1gbAAAAAAAAAAAAAAAAAJZYHv9yv0kAAAAAAAAAAAAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwAAAAAAxi8p/8YvKf+WWB7/xi8p/8YvKf8AAAAAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwCHWBsAxi8p//9TR//qSkH/xi8p/+pKQf//a2b/xi8p/yeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAh1gbAMYvKf//U0f//1NH/+pKQf//a2b//1NH/8YvKf8niSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwDGLyn/6kpB//9TR///U0f//1NH//9TR//GLyn/J4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwCHWBsAAAAAAMYvKf/qSkH/6kpB//9TR//GLyn/AAAAACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAh1gbAAAAAAAAAAAAxi8p/8YvKf/GLyn/AAAAAAAAAAAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwCHWBsAh1gbAIdYGwCHWBsAh1gbAIdYGwCHWBsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAA==",aspen_leaves:"8O/wAA2bAP/l6OwAD8YA/wefAP8NrQD/8PDwAAuEAP/w8PAA8PDwAA/GAP8GjQD/8PDwAPDw8AAToQX/6/DuAPDw8ADw8PAACpAA/+nq6AANiAD/DKQA/xC9Af8DpwD/DZIA/wnMAP/o7+cAC6YA/wyvAP8NlwD/8PDwAA/GAP8JlQD/CYcA/waVAP8QvQD/B5UA/w/GAP/t7+4AD8YA/w/GAP8KzAD/DLoA/wuqAP8JqQD/CqwA/wiOAP/w8PAA7+rqAAmpAP8OuwD/EMwA/wm5AP/w8PAACqYA//Dw8AAJuQD/C8gA/wyrAP8FpQD/ENAA/w21AP/w8PAACZMA/wqQAP8IqgD/C7QA/wfEAP8IwAD/CKYA/wmjAP8CqAD/DI0A/waDAP8GiQD/BcwA/wvJAP8PtgD/DKIA/+vq5ADw8PAACIUA/wmLAP8BjwD/C5AA/waJAP8IlgD/DZUA/wmNAP8JiwD/CZAA/wmtAP8FxAD/DcUA/w6oAP8JrgD/7/DuAA2NAP8NiAD/C5sA/weSAP8IkwD/BpAA/+3w7wAIjAD/CbEA/wSbAP8EkAD/CaEA/wWnAP/r8O4A8PDwAAiNAP8IngD/Cc8A//Dw8AAQtgD/8PDwAA2vAP8GtQD/5eXqAObv6QAJiwD/DYkA/wmWAP8IywD/Er0D/wSHAP/r8O4ACc4A/wm6AP8JwwD/8PDwAAquAP8LrwD/C8MA/wKeAP8HqAD/8PDwAAuVAP8GzgD/DrwA/wvCAP/w8PAA6+TsAAvAAP8JzAD/D64A/wuxAP/t6ewADNAA/wnHAP8HxgD/8O7rAAuvAP/w8PAAC8kA/wzHAP/u6+8AA48A/wSPAP8DjwD/Ca4A/wmvAP/m6+sABbEA/wmhAP8JwAD/DMcA/wuaAP8NqQD/BI4A/waLAP8KpQD/CJoA//Dw8AACjgD/CYgA/wqYAP8FjQD/BaMA/wKpAP8MugD/CqcA/wiRAP8DjwD/CY8A/wWOAP8IrgD/DLYA/wqsAP8FlAD/7+/wAAycAP8NxQD/CqoA/xKyA/8IjQD/DI0A/wiYAP/w8PAACYcA/wiqAP8JrAD/DMUA/wmjAP8NrgD/6uzlAPDv8AAP0QD/D8MA/wfCAP8JogD/B5AA/wWPAP/s6eoAD7gA/+rt7wALigD/CrwA/w/TAP8OzgD/B7UA/+3w7wAJiwD/6+ztAA29AP8JxAD/C6UA/weuAP8ItAD/CsIA/w69AP8LvQD/CY8A/wqqAP8LywD/BskA/wWRAP8JiwD/8PDwAA/GAP/w8PAAD6gA/werAP/w8PAA7+/wAAbIAP8GwQD/7ervAA/GAP/w8PAADakA/xKqAP/o6OgA7ujvAA==",aspen_sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKqMA/yagAP8snwD/LpsA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALJ0A/yOlAP8cowD/NKQA/yejAP8upAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmpgD/IaoA/yajAP8moAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACKmAP8kqAD/AAAAAAAAAAAjowD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJqMA/wAAAADKyL//xcO3/wAAAADRycL/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKqMA/8i/u/8AAAAAxrq5/8bBv//Tz77/AAAAACKnAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzcXA/8K6sf/Ixrz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJqMA/wAAAADEvbf/zsm9/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwb20/8/Gvv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANLGwf/Vx8D/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADRxcX/x721/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwLv/zsa+/8rBuv/IyLv/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADW0sn/0sm9/9DMvv/OyLr/ysC9/9POw/8AAAAAAAAAAAAAAAAAAAAAAAAAAA==",aspen_tree:"+fv6//b5+P/39/j/nJ6c/5qdmf/08/X/9vn3//f6+P/6+Pn/8fP0//j29f/v8O//+vv7//n5+P/3+Pn/+/36/+Xl5f+VlZX/l5ea/5OTl/+enpz/mZ2c/5ianP/o6Oj/5+jo//nz9P/s7er/mZea/5+hnv/w8e//+/38/+rs6//38/f/6ufq//Hz8f+bmZr/nJyd/+/u7P/g3+H/9PXz//v+/P/19fX/9ff4/+bm5//k4ub/9vLz//v6+v/6+/v///////Tx8//09PT/7ezu/+rp6//5+Pr/+fj5//r6+//8/Pz/9vb2//f39v/6+vn/+vr4//77+//z9fP/+fz6//Hv8v/5+fj/+/n6//T09f/7+Pr/9/f2//X29f/z8fX/+/r4/5aYmP+TkZP/nJmZ//f7+f/y9fP/9/b3//j6+v/z8PL/9vn0//r7+//3+ff/9vf3//Px8/+WlJP/npuc/5iZm/+XmZn/oaGe/56dnv+XmJv/lZWV/56goP/49vf/7/Hw//z5/P/6+Pn/9/b2//T09f/u8O7/5+jo/+zr6//m5OX/mJeZ/5iYmv+bmpv/7/Dv/+Th5f/o4+b//v39//b59//o6un/nZ6f/5aXl/+Yl5j/7ezq//Tz9f/59vn/9/f4/+Xk5P/r7Or/5unr//f39P/y8fP/+/v5//38+v/v8vP/+vr5/+jq6P/p6On/6Ojr//Pz8//7+Pv/9/X4//Pw8//59/j/9fb2//f29P/29vf/+/v3//Dy8//7/Pv/+Pj4//v7/P/29Pj/+fn5//X29f/29ff/9vr5//b09P/r6uj/nZyd/5ucmf/r6ej/9PLz//f29//6+vn/8vPy//37/f+ZmJn/nJuc/5WVl//59/n/9fr5//H19f/x8PL/+vr6/+zu7v/q6ur/+vv5//v7+//39/f/+fj3//n4+P+UmJv/mZmY/5mZmP+bm5z/lZSV/5mbm/+Zmpr/7e7t//b49f/6+ff/+Pr4//r8+//18vT/6+zs/6Cgnf+TlpX/7evq/5ydm/+ZnZr/nZ6d/+bo5v/l5OX/6u3p//X19f/4+Pn/+vv6//z8+v/19PX/+Pr5//n6+f/y8fD/6+np//j4+f/x8PD/7Onr/+fk6P/w7vH/+vr5/+/w9P/5/P7/+fn6/5iZlv+UlJb/7+/w//v5+f/6+vz/8fHv//v8+f/09Pb/7O/t/52Zmv+TkpX/6OTo//Tz9v/v8PD/l5WX/5SWlP+Wlpf/n56f/5aXmP+Uk5L/7+3t//v9+v/y8/D/9fT1//b6+f/s7u7/6enq//f4+P/3+vj////9/+Xn6f/z9PP/mJaV/5iYmP/z9fP/7O7r//n4+f////7/9/b3/w==",aspen_tree_top:"9PP2//j8+P/4+fv/5O7o/+798v/09fX/9PX0/5eZl/+XmZf/5OXr//Xy8f/v7vL//v////b49f/4+ff//P/8/9nb3P+XmZf/l5mX//H68v/WvHr/1rx6/9a8ev/WvHr/1rx6/9a8ev/WvHr/1rx6//j+9P/4/Pf/+vr6/+vv6v/79vn/5t/l//b58//WvHr/1rx6//Dbjf/w243/8NuN//Dbjf/w243/8NuN/9a8ev/WvHr/9/b1/5eZl/////////////Pu8P/WvHr/1rx6//Dbjf/w243/waVw/8GlcP/BpXD/waVw//Dbjf/w243/1rx6/9a8ev/8/vv//Pr6/+nn7P/WvHr/1rx6//Dbjf/w243/waVw/8GlcP/w243/8NuN/8GlcP/BpXD/8NuN//Dbjf/WvHr/1rx6///////89vf/1rx6//Dbjf/w243/waVw/8GlcP/w243/8NuN//Dbjf/w243/waVw/8GlcP/w243/8NuN/9a8ev/y8fP/l5mX/9a8ev/w243/waVw/8GlcP/w243/8NuN//Dbjf/w243/8NuN//Dbjf/BpXD/waVw//Dbjf/WvHr//f79//b8+f/WvHr/8NuN/8GlcP/w243/8NuN//Dbjf/w243/8NuN//Dbjf/w243/8NuN/8GlcP/w243/1rx6///////x9vX/1rx6//Dbjf/BpXD/8NuN//Dbjf/w243/8NuN//Dbjf/w243/8NuN//Dbjf/BpXD/8NuN/9a8ev+XmZf/8fXz/9a8ev/w243/waVw/8GlcP/w243/8NuN//Dbjf/w243/8NuN//Dbjf/BpXD/waVw//Dbjf/WvHr/8/Xz///+///WvHr/8NuN//Dbjf/BpXD/waVw//Dbjf/w243/8NuN//Dbjf/BpXD/waVw//Dbjf/w243/1rx6//jy9//s8+z/1rx6/9a8ev/w243/8NuN/8GlcP/BpXD/8NuN//Dbjf/BpXD/waVw//Dbjf/w243/1rx6/9a8ev/8//v/7Ofo//n+9v/WvHr/1rx6//Dbjf/w243/waVw/8GlcP/BpXD/waVw//Dbjf/w243/1rx6/9a8ev/29fT/4d/h/5eZl//q6ej/4N/k/9a8ev/WvHr/3quA//Dbjf/w243/8NuN//Dbjf/w243/1rx6/9a8ev/5/Pv/7u3s/5eZl//4+vn/6u3r//H57//3//f/1rx6/9a8ev/WvHr/1rx6/9a8ev/WvHr/1rx6/9a8ev////7/6ejr//b59v/09PX/9/L1//P29v/v8/H/l5mX//Ly8//4/vz///37/+jr7//5/Pr/l5mX//X+9P/09fP/9fTy/5eZl/+XmZf/8vTz/w==",aspen_wood:"48mA/+/Oif/lyYL/4cOB/+XJgv/lyYL/5cmC/+XJgv/gyIP/5cmC/87AnP/kyYb/rI5k/+XJgv/OwJz/6MiD/+fPhf/lyYL/5cmC//DLif/u1Yz/8NuN/+LHfv/kxID/4L99//PYi//hwX//4ciB/7KQa//lyYL/5cmC/+XJgv+sjmT/oYhf/7SWbf+ulWn/tJZp/6yOZP+sjmT/sJRr/62PZP+3lmv/rI5k/7GOZf+sjmT/pIZd/6yOZP+pimD/5s2G/+LDf//ixXz/3sZ//7CUbP/jx4D/68qD/+XJgv/lyYL/5caC/+XJgv/lyYL/6cmD/+XJgv/mx4L/48WA/+XJgv/lyYL/zsCc/+XJgv+sjGT/6MuB/87AnP/lyYL/4cqE/+XJgv/jxX//5cmC/+bPhv/qy4T/5cB8/+zPif/lyYL/58aD/+DIf//rzob/rI5k/+PGg//nyoH/48uE/+nOgv/lyYL/48Z+/97BfP/jv3//5cmC/93Fgv/jx37/potg/66SY/+tkmn/sJJn/6qQYv+xkmT/q4xj/7OTaP+sjmT/q41j/6yOZP+mjlz/rpFm/6eNYv+vj2T/qoxh/+nGgP/jxYL/4cWA/+XJgv/qyoT/5cmC/+XJgv/jw4D/37x7/+fKf/+rjV3/6M+I/+DHfP/hxXz/5cmC/+XJgv/lyYL/5cmC/9i7ev/gwn7/4cx//+XJgv/pzIH/5cmC/87AnP/gwnn/o4Vd/+XJgv/OwJz/7tGG/+HFgP/hx3//5cmC/+HAfv/px4f/5smB/+XJgv/gxX7/3b96/+XGgv/nyYP/48uE/7GUaf/s0Yf/5cmC/+XJgv/ev3v/5cmC/7OUZ/+sjmT/r4xk/6yOZP+sjmT/rI5k/6iHXf+ul2j/rI5k/6aGX/+qjGT/rI5k/6yOZP+sjmT/rI5k/6mQXv/dxID/5cmC/+XJgv/lyYL/5cmC/+XJgv+sjmT/4MV+/+XJgv/lyYL/5cmC/9/Ff//hw3z/5cmC/+XJgv/lyYL/48Z9/+XJgv/ozYX/6cyE/87AnP/jx4H/q4Zh/+XJgv/OwJz/48mD/+HKgf/kx3//5cmC/+XJgv/jx4H/58V+/+nNhP/hyIH/5siD/969fv/lyYL/7NKG/7GSZf/lyYL/4ciC/+XJgv/lyYL/5cmC//HUj//lyYL/5cmC/+XJgv+sjmT/rI5k/66NZP+1m2j/rI5k/6ySZf+qj2X/rI5k/6mLXv+sjmT/qZJk/6yOZP+ukWf/s5Nl/66OY/+pkWL/5MiF/+jJgv/fxIL/4cWB/+XJgv/lyYL/2r56/9/Cff/jw3//4Mh9/+bJfv/lyYL/rI5k/+DJf//ixX3/4sZ+/w==",book:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/8xaQf/MWkH/mUQw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/mUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/mUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/mUQw/8xaQf/MWkH/zFpB/8xaQf+ZRDD/zFpB/5lEMP9/OCj/AAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/mUQw/8xaQf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP/MWkH/zFpB/8xaQf+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAH84KP+ZRDD/zFpB/8xaQf/MWkH/mUQw/8xaQf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP/MWkH/zFpB/5lEMP+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/mUQw/8xaQf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/87Ozv+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",book_written:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAElJSf9JSUn/SUlJ/5lEMP/MWkH/zFpB/8xaQf/MWkH/mUQw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJSUn/9/f3//f39/9JSUn/mUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASUlJ//f39//39/f/2NjY/0lJSf+ZRDD/mUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP9JSUn/2NjY/9jY2P/39/f/SUlJ/8xaQf+ZRDD/zFpB/5lEMP9/OCj/AAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/0lJSf/39/f/9/f3/0lJSf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP/MWkH/SUlJ/9jY2P/Y2Nj/SUlJ/5lEMP//////fzgo/wAAAAAAAAAAAAAAAH84KP+ZRDD/zFpB/8xaQf/MWkH/mUQw/8xaQf9JSUn/2NjY/0lJSf//////fzgo/wAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP/MWkH/zFpB/5lEMP+ZRDD/zFpB/0lJSf/39/f/SUlJ/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/mUQw/8xaQf/MWkH/zFpB/5lEMP//////SUlJ/xkZGf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/87Ozv+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAGRkZ/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",bookshelf:"07lz/864bv/IrGf/zrNs/9GybP/TunH/07hy/9SycP/Os2z/ybBp/86zbP/Oqmb/0LRr/8yyaf/KsGj/ya9o/8+3bP89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/8KqZ//UuWv/PT09/z5rOv8+azr/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf9bgJb/W4CW/z09Pf/Sum//zrJr/z09Pf8+azr/M5ZP/z09Pf+lZzX/pWc1/6VnNf+lZzX/pWc1/z09Pf89PT3/W4CW/2mUrf89PT3/zKtn/8+2bP89PT3/Pms6/zOWT/89PT3/pWc1/8yGTf/Mhk3/zIZN/8yGTf89PT3/PT09/1uAlv9plK3/PT09/8ywav/Msmv/PT09/z5rOv8zlk//PT09/z09Pf+ZRDD/mUQw/5lEMP+ZRDD/mUQw/z09Pf9bgJb/aZSt/z09Pf/Qs2v/1bpu/z09Pf8+azr/M5ZP/z09Pf89PT3/mUQw/8xaQf/MWkH/zFpB/8xaQf89PT3/W4CW/2mUrf89PT3/zrJq/8WuaP/gkEv/4JFL/9+LSf/hjk3/5ZhT/+CPS//ikkz/4I9J/9+STv/ejEr/5ZVP/92IRf/biUb/5JdN/8+uZ//NsWv/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf/OsGf/yqxo/z09Pf89PT3/PT09/5lEMP9bgJb/W4CW/z09Pf8+azr/Pms6/z09Pf+lZzX/pWc1/6VnNf89PT3/zrJu/8aqZv89PT3/PT09/5lEMP/MWkH/W4CW/2mUrf89PT3/Pms6/zOWT/89PT3/pWc1/8yGTf/Mhk3/PT09/8+vaf/Mr2n/PT09/5lEMP+ZRDD/mUQw/1uAlv9plK3/PT09/z5rOv8zlk//PT09/6VnNf/Mhk3/zIZN/z09Pf/TuWv/zbFr/5lEMP+ZRDD/zFpB/z09Pf9bgJb/aZSt/z09Pf8+azr/M5ZP/z09Pf+lZzX/zIZN/8yGTf89PT3/0bFs/9S2cP+ZRDD/zFpB/z09Pf89PT3/W4CW/2mUrf89PT3/Pms6/zOWT/89PT3/pWc1/8yGTf/Mhk3/PT09/9G0bv/Ps2v/4JFL/+GRS//bkEn/4JVO/9uNR//Wh0X/3o9N/92PR//biUP/4pRQ/+OOTP/hkUr/4JFL/9iJSf/Mr2j/zbRs/86wa//JsGj/0bRq/9W+dv/Ns2b/0rlu/8utaP/IrWb/zK1q/9GybP/OtG7/zrNr/8SkXf/Qs2r/1LZy/w==",brick:"7k03/+1aSP/tWkj/61E+/6o0JP/oSzb/6UYw/+lPPf/qUT7/7VpI/+1aSP/tUz7/qjQk/+NJNf/uSzT/7kgy/+5IMv/uSDL/7kky/+1aSP+qNCT/7ks1/+tUPf/sSjP/7kgy/+5IMv/uSzX/7VpI/6o0JP/rVD3/61Q9/+1LNf/tSDH/7k44/+5KNP/tWkj/qjQk/+xJM//uTDX/61Q9/+tUPf/lSDP/7k03/+1ZR/+qNCT/7Ucw/+NINP/rVD3/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/+1UQf/kSDP/7VI9/+5KNP/tUj7/7VE9/+5SPv/sUDz/qjQk/+1YRf/tWkj/61E+/+1bSf/uSzT/7VlG/+1YRf/uSzX/7kkz/+tPOv/uSjT/7ko0/+RIM//uSzX/7VI+/6o0JP/lSDP/7ko0/+5KNP/uTDX/7kw1/+5LNf/tVkP/5Ugz/+5LNf/jRzL/7koz/+ZJM//uSjT/7VI9/+1SPv+qNCT/7ks0/+5JMv/uSjT/7ks0/+5NNv/lSDP/5kk0/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP/oTDj/7kkz/+1aSP/sUj//qjQk/+tONf/oWEP/6FhD/+hYQ//oUTr/6FE6/+pTPP+qNCT/6U46/+5JM//tU0D/7kky/+lHMf/uSTL/7VpI/6o0JP/uSTP/6Ucu/+tUPf/uSjT/7ko0/+5JM//oWEP/qjQk/+1HMP/oRjH/7kky/+1UQf/uSDH/7VVD/+1aSP+qNCT/7kkz/+5KM//uSzX/7ks1/+lSO//pRy7/6FQ+/6o0JP/uSDH/61Q9/+lHMf+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/7kky/+tNN//oRzT/6kw2/+pMNv/rUT3/7VpI/+tRPf+qNCT/7ko0/+5RPf/uSTP/7kky/+xPO//tWkj/7kgy/+5IMf/rVD3/7kgx/+hHNP/pRzH/7koz/+5JMv/tWkj/qjQk/+5IMv/uSjP/7VA9/+5JMv/iRzP/7koz/+1aSP/mRzL/7kky/+lHMf/uSTL/61Q9/+tUPf/uSDL/7VpI/6o0JP/tRzH/7VA9/+5IMf/iRzP/7kkz/+5KM//tWkj/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/w==",cactus_side:"Gmki/yOrMv8pnzn/Iq48/yaIHP8mrTb/KKo+/y2hO/8ijR3/H6g5/ymiPv8mqzn/Iag1/xuSDv8dpD3/Gmki/xppIv8sqzX/Iaw2/yiJFv8kjhb/Iq43/yGyLf8hrTT/HYoV/ySuL/8irzL/IKgs/ySMEf8riQ//KaU0/xppIv8aaSL/H6U4/yKvKP8hihr/KooW/yOrM/8drjP/JKcv/yaNE/8jqTf/G6c0/x+oP/8gkg3/HIgW/yWuMv8aaSL/Gmki/xusPP8krTr/IYoa/yWQD/8bsSr/Iawu/ymIIP8ikBT/IqY2/yJmE/9/7oT/ImYT/yOQEv8ppTP/Gmki/xppIv8upTX/I6Y4/yGPF/8hqzP/KKU1/ySqNf8kkhP/JI8U/y2qM/8ZrjP/H6sy/yONDv8ppjj/Hq46/xppIv8aaSL/I6Q7/yJmE/9/7oT/ImYT/ymoOv8drDH/J4QZ/yaPGv8kjBr/KaY8/yaMIP8ckBT/JKs2/yqmNv8aaSL/Gmki/xyoNv8nhBj/Iogc/yKsPf8opS//HosZ/yauNf8brzr/I4Ma/x+NGf8ckR3/JIYU/yakM/8grzb/Gmki/xppIv8hqTD/HJcW/yOMD/8grTv/Jao3/yWmO/8ejhX/I44U/yKoNf8oixr/JIQU/yeKFP8ZgRj/IKlB/xppIv8aaSL/G649/x+sO/8ohhv/GpAa/yGKGP8jqjv/ImYT/3/uhP8iZhP/I4Qc/xmRH/8miw3/KYoV/yOtMP8aaSL/Gmki/x+KE/8mqzT/Joca/yKOE/8ckRX/JKk4/y6IEf8dqjP/J6ND/x+HI/8lkRb/HY0P/yKTGv8fqTH/Gmki/xppIv8qhQ//JKw2/yqFH/8oiBn/HJEZ/ySHGP8oiCH/Hqk6/ySJGv8gjBn/Ho8T/yCLHv8nqDL/IqU7/xppIv8aaSL/IoQV/yWpL/8fqzr/KYkL/yCsLf8epzf/II8W/ymGF/8kjRv/IKc4/x2NFv8ckRz/JaYu/yeiNv8aaSL/Gmki/x6LEf8hqzD/Gq04/yWNFP8soTT/Gosg/x6sOv8ajxj/JqQ4/yaqPf8mjyD/ImYT/3/uhP8iZhP/Gmki/xppIv8cjyD/GYse/yJmE/9/7oT/ImYT/yOLH/8pqzT/JIgW/yaqOf8nqjv/Jas6/x2yNP8mixb/G6s4/xppIv8aaSL/GYwY/ymOF/8WjR7/JIkV/xmTGv8lixb/K6Q6/yWMFP8okhb/Iq41/yeqOP8lqyv/G5AU/yKrL/8aaSL/Gmki/x6KE/8jihf/H60x/yOsNP8cihj/IIwS/yijPf8XrkX/JIoY/yKoP/8esDP/IqE//yGLG/8ksSr/Gmki/w==",cactus_top:"LKQ//ymlOv8sihL/JqU2/yasMP8uqjj/JIwX/ymiPP8rozz/I6c//y2tMf8zqin/I6o5/yqMHP8toj//K6Y5/yGqOv8sihH/H6w2/yuoPP8qp0P/LKkt/ySpRP8orjv/KKhC/yWSE/8op0D/KK40/ymnN/8mqkD/Kao+/yyGFP8xpzj/K6Yz/zakNv8uojb/J44W/yyLEv8siRr/JYsR/yOOIP8rhhj/J4wR/ymLGv8qqDv/KK42/yarOf8qqDn/J6M3/ySkQv8mqTP/KogV/0W5R/9Hu1P/QL1V/0W6Uv89vlf/QMFQ/0a6Uf9IuVr/KYoX/yetO/8mrjj/KaI9/xuoQv8mrzj/LYoa/zm/Uf9Dvk//SLhQ/zKCIP8mkw3/L4oM/yyFGP9Hv1H/O7tX/0O7V/8uiA7/NKZA/xixN/8qhhn/Kas6/ySSEv9Eu0//QrhI/yWKIP9Evlb/QbxV/0LEU/9HvlH/MYcV/1WzTv9Au03/MocX/yekNP8kqTj/Kqc6/y6mQf8xhhD/PLpU/xuTGf9MwUf/PsJX/zzIVf9PvU//RMBY/0S3Zf8ljRv/Q71P/y+JEf8opj3/LYcf/yirP/8drkD/JI8V/0S6R/8six7/RMBU/z6/Uv9HwU7/PrxT/0y4X/9FwmD/MoYV/0C5VP8pihX/JqY+/yqoPf8sp0D/Iqo7/y6GGv9BvVT/MIUN/028Vv9IvFH/Q71P/02+T/8/yEf/RcVO/yyKGP9DwEj/LIYb/y2kP/8mrTf/JIsd/ymkPf8kiR3/Trpc/ymKIP88w1b/Q8NX/0G6VP9Dw0r/RcFR/0G/VP8nixb/Pr5S/y+NFP8zoTz/KKg9/yefQf8nrjn/J4sU/z68Uv8+vVf/Kogf/z3CT/9Iwkr/Rb9N/0u7V/8ijBn/Qr5P/0O+Uf8thhj/JKM7/zCfNv8oqTj/KqQy/y+JFf9FvEr/Pb1a/z+5Tf8uiBP/LYsV/yaRHv8oihH/RbtH/0S8Xf9Jv1T/IZIV/yavM/8wozj/MqY5/yyjNf8pqDv/I5AX/z+/WP9IuVr/Qb5S/0G3Vv84wk7/Pblc/0i1V/9Av0v/KYUb/yeoOP8rojr/Kao5/zCiP/8spkT/MKA2/yumM/8xfRP/KYoS/yqKGv8yhBX/K4gb/zCMGf8ljBT/KIsO/zOnNP8spyz/MaI+/ymQEP8uoTj/KY0a/yelMf8irzb/Kaky/y2qN/8opzn/H6w5/yapO/8krDz/LKc4/ymlOf8tqTr/LK09/y2gQ/8qoUH/K6s5/yqhQf8trDn/Ja0+/yOnRP8hqDr/K6g7/zCnPf8orTz/K4wW/y6uL/8npzv/JKwx/ySLFv8qpEH/KKk+/w==",chest_front:"g2I4/4JhN/+DYjj/hGM5/4NiOP+FZDr/hWQ6/4ppP/+FZDr/hmU7/4ZlO/+DYjj/hmU7/4RjOf+CYTf/hWQ6/4JhN//NsWr/0bVu/86ya//NsWr/zbFq/8uvaP/MsGn/zLBp/86ya//Osmv/y69o/82xav/Ps2z/z7Ns/4JhN/+HZjz/z7Ns/8uvaP/Ps2z/zrJr/8+zbP/RtW7/0bVu/8+zbP/NsWr/07dw/8+zbP/QtG3/zrJr/86ya/+DYjj/hGM5/82xav/NsWr/0LRt/8ywaf/NsWr/zrJr/8+zbP/NsWr/y69o/82xav/RtW7/z7Ns/8+zbP/Osmv/gF81/4RjOf/NsWr/z7Ns/8ywaf/QtG3/y69o/82xav/BwcH/wcHB/8quZ//MsGn/zrJr/86ya//Krmf/z7Ns/4NiOP+HZjz/gF81/4VkOv+GZTv/hGM5/4ZlO//BwcH/5eXl/+Xl5f/BwcH/hmU7/4RjOf9/XjT/gWA2/4RjOf+DYjj/hWQ6/7SbXf+2nV//tZxe/7SbXf/BwcH/5eXl/6CgoP+goKD/5eXl/8HBwf+1nF7/s5pc/7SbXf+4n2H/gmE3/4FgNv+1nF7/saN//7WcXv+1nF7/wcHB/+Xl5f+goKD/oKCg/+Xl5f/BwcH/t55g/7WcXv+2qIT/s5pc/4NiOP+BYDb/tZxe/7eeYP+2nV//sZha/7eeYP/BwcH/wcHB/8HBwf/BwcH/tJtd/7adX/+zmlz/tp1f/7SbXf+DYjj/hmU7/7WcXv+3nmD/tJtd/7SbXf+2nV//splb/7OaXP+zmlz/tZxe/7WcXv+2nV//t55g/7GYWv+3nmD/g2I4/4FgNv+ojFT/qIxU/6mNVf+qjlb/qIxU/6iMVP+milL/popS/6iMVP+pjVX/qIxU/6eLU/+ojFT/qY1V/4FgNv+CYTf/tJtd/7eeYP+0m13/tZxe/7OaXP+4n2H/tp1f/7eeYP+0m13/tZxe/7OaXP+3nmD/s5pc/7uiZP+GZTv/g2I4/7WcXv+3nmD/tJtd/7OaXP+2nV//t55g/7eeYP+3nmD/tp1f/7WcXv+1nF7/tZxe/7ifYf+zmlz/hWQ6/4FgNv+2nV//tKaC/7OaXP+zmlz/s5pc/7WcXv+3nmD/tp1f/7KZW/+1nF7/tJtd/7WcXv+3qYX/tp1f/4RjOf+FZDr/tZxe/7eeYP+zmlz/tZxe/7WcXv+2nV//uJ9h/7GYWv+ymVv/tZxe/7SbXf+3nmD/sJdZ/7eeYP+FZDr/hGM5/4RjOf+FZDr/hWQ6/4RjOf+EYzn/hmU7/4RjOf+EYzn/g2I4/4JhN/+EYzn/hGM5/4JhN/+GZTv/g2I4/w==",chest_side:"g2I4/4JhN/+DYjj/hGM5/4NiOP+FZDr/hWQ6/4ppP/+FZDr/hmU7/4ZlO/+DYjj/hmU7/4RjOf+CYTf/hWQ6/4JhN//NsWr/0bVu/86ya//NsWr/zbFq/8uvaP/MsGn/zLBp/86ya//Osmv/y69o/82xav/Ps2z/z7Ns/4JhN/+HZjz/z7Ns/8uvaP/Ps2z/zrJr/8+zbP/RtW7/0bVu/8+zbP/NsWr/07dw/8+zbP/QtG3/zrJr/86ya/+DYjj/hGM5/82xav/NsWr/0LRt/8ywaf/NsWr/zrJr/8+zbP/NsWr/y69o/82xav/RtW7/z7Ns/8+zbP/Osmv/gF81/4RjOf/NsWr/z7Ns/8ywaf/QtG3/y69o/82xav/Ps2z/0LRt/8quZ//MsGn/zrJr/86ya//Krmf/z7Ns/4NiOP+HZjz/gF81/4VkOv+GZTv/hGM5/4ZlO/+DYjj/f140/4JhN/+GZTv/hmU7/4RjOf9/XjT/gWA2/4RjOf+DYjj/hWQ6/7SbXf+2nV//tZxe/7SbXf+0m13/t55g/7adX/+1nF7/tZxe/7WcXv+1nF7/s5pc/7SbXf+4n2H/gmE3/4FgNv+1nF7/saN//7WcXv+1nF7/s5pc/7eeYP+2nV//tZxe/7eeYP+zmlz/t55g/7WcXv+2qIT/s5pc/4NiOP+BYDb/tZxe/7eeYP+2nV//sZha/7eeYP+2nV//t55g/7adX/+ymVv/tJtd/7adX/+zmlz/tp1f/7SbXf+DYjj/hmU7/7WcXv+3nmD/tJtd/7SbXf+2nV//splb/7OaXP+zmlz/tZxe/7WcXv+2nV//t55g/7GYWv+3nmD/g2I4/4FgNv+ojFT/qIxU/6mNVf+qjlb/qIxU/6iMVP+milL/popS/6iMVP+pjVX/qIxU/6eLU/+ojFT/qY1V/4FgNv+CYTf/tJtd/7eeYP+0m13/tZxe/7OaXP+4n2H/tp1f/7eeYP+0m13/tZxe/7OaXP+3nmD/s5pc/7uiZP+GZTv/g2I4/7WcXv+3nmD/tJtd/7OaXP+2nV//t55g/7eeYP+3nmD/tp1f/7WcXv+1nF7/tZxe/7ifYf+zmlz/hWQ6/4FgNv+2nV//tKaC/7OaXP+zmlz/s5pc/7WcXv+3nmD/tp1f/7KZW/+1nF7/tJtd/7WcXv+3qYX/tp1f/4RjOf+FZDr/tZxe/7eeYP+zmlz/tZxe/7WcXv+2nV//uJ9h/7GYWv+ymVv/tZxe/7SbXf+3nmD/sJdZ/7eeYP+FZDr/hGM5/4RjOf+FZDr/hWQ6/4RjOf+EYzn/hmU7/4RjOf+EYzn/g2I4/4JhN/+EYzn/hGM5/4JhN/+GZTv/g2I4/w==",chest_top:"gmE3/4BfNf+EYzn/hGM5/4NiOP+DYjj/gmE3/4VkOv+DYjj/gmE3/4BfNf+AXzX/f140/4FgNv+EYzn/gmE3/4JhN//QtG3/zrJr/9G1bv/Osmv/0rZv/9O3cP/Osmv/zrJr/9C0bf/QtG3/zbFq/9G1bv/QtG3/z7Ns/4JhN/+DYjj/y69o/6+hff/Lr2j/z7Ns/86ya//QtG3/0LRt/82xav/Ps2z/0bVu/86ya//Osmv/saN//8ywaf+DYjj/g2I4/9G1bv/QtG3/0rZv/8+zbP/Osmv/0LRt/9C0bf/QtG3/z7Ns/8+zbP/QtG3/zLBp/82xav/QtG3/hGM5/4BfNf/QtG3/1bly/8+zbP/QtG3/0LRt/86ya//NsWr/0LRt/9K2b//QtG3/0LRt/8uvaP/Ps2z/0bVu/4JhN/+AXzX/zbFq/86ya//Osmv/0LRt/86ya//QtG3/z7Ns/86ya//QtG3/zrJr/9G1bv/MsGn/zbFq/8ywaf+DYjj/g2I4/86ya//QtG3/zrJr/9G1bv/RtW7/0LRt/9G1bv/Ps2z/zbFq/86ya//QtG3/zrJr/82xav/Ps2z/hGM5/4ZlO//RtW7/0rZv/8+zbP/RtW7/0LRt/8ywaf/Ps2z/z7Ns/8+zbP/QtG3/z7Ns/8+zbP/RtW7/zLBp/4VkOv+EYzn/zrJr/9K2b//NsWr/zrJr/9C0bf/RtW7/y69o/86ya//Osmv/0LRt/8+zbP/Ps2z/z7Ns/9G1bv+BYDb/hGM5/9G1bv/Osmv/0bVu/8+zbP/Osmv/zrJr/8+zbP/RtW7/z7Ns/9C0bf/RtW7/zbFq/9C0bf/RtW7/gmE3/4JhN//NsWr/zLBp/82xav/RtW7/0bVu/8ywaf/Osmv/zrJr/8+zbP/Osmv/z7Ns/86ya//Ps2z/0LRt/4FgNv+CYTf/zrJr/8+zbP/Stm//0LRt/9K2b//Osmv/zbFq/9G1bv/Tt3D/zLBp/9G1bv/Ps2z/0LRt/8+zbP+FZDr/hmU7/8+zbP/MsGn/zrJr/9C0bf/QtG3/0LRt/8+zbP/QtG3/zrJr/82xav/QtG3/zrJr/8+zbP/QtG3/gmE3/4VkOv/QtG3/r6F9/82xav/NsWr/zrJr/8+zbP/QtG3/z7Ns/82xav/Osmv/zLBp/82xav+won7/1bly/4JhN/+CYTf/zrJr/82xav/RtW7/0bVu/86ya//NsWr/0rZv/9K2b//Osmv/0bVu/8+zbP/QtG3/zbFq/9C0bf+IZz3/hWQ6/4FgNv+DYjj/gmE3/4JhN/+DYjj/gF81/4NiOP+DYjj/gmE3/4NiOP+CYTf/hGM5/4RjOf+EYzn/gWA2/w==",clay:"xsXQ/8zG0v/GxdH/zsTQ/8bBz//Jw9D/y8PT/8vF0f/Lw9H/yMTR/8jCzv/Jw9D/ysbV/8nEz//Iv87/y8LR/8jEz//Jwc3/ysPS/8fC0v/Lw9X/ysXS/8fF0v/JxtT/ycXT/8jE0//KxM//y8XS/8fE0v/HxNL/zMbS/8nGz//Iw9H/xsTP/8rF0f/LxtL/yMTO/8jG0f/Jws//y8PQ/8jE0P/IwdT/ysXS/8rE0v/JxNL/ysTQ/8rF0P/IxND/ycPT/8nG0f/IxND/ycPR/8jDzv/Mw9D/zMLP/8rG1f/IwtL/ycbP/8jE0P/IxM//yMPR/8rD0//Ix9L/y8fR/8jD0//IwdH/ycXS/8zF0v/GxM3/yMLP/8jF0P/JxtL/ycbP/8nFz//JxNH/ycTQ/8fAzv/Lxc//x8XQ/8vH0//Hw8//yMXU/8nFz//JwtH/ysbR/8rE0f/Mw9P/ycPR/8nGz//Iws//x8XS/8nC0f/IxND/ycTT/8zFzv/KwtP/x8TQ/8fC0P/KxtH/ysLN/8nA0P/GxdD/xsPQ/8fB0//LxND/y8fT/8jG0P/GwNH/ycLR/8vG0P/HwtH/y8TQ/8nD0P/JxND/xr/R/8nGz//NyNL/yMTR/8vH0//Lxs//ysTR/8vF0v/Gw9D/x8XQ/8vD0v/JxNL/ysTO/8vIz//Iws7/yL/O/8nF0f/Gw8//yMHP/8nF0f/IxNP/ysHO/8jD0f/Iw9H/ycTP/8TF0f/JwtD/x77S/8nEz//Hw9D/ysLR/8jF0v/IxNH/ysXV/8vF0P/Hws3/ycXS/8fA0P/Jx9P/zMTQ/8nGzv/Jw8//yMXT/8zI0P/Ix9L/xcDS/8zF0//IwdD/yMPR/8vB0v/KxdD/x8fS/8rD0P/Iv8//x8HR/8vE0v/LxNL/x8TQ/8nA0//KxND/zcXQ/8vH0//JxND/y8XS/8nF1P/KxNL/xcTO/8rG0//Kx9T/x8TR/8fE0P/KxtH/yMLR/8fHz//LxdX/ycXS/8rG0P/KxdD/zsTT/8nDz//MxNL/x8PO/8XE0f/FwdD/y8TR/8fEzv/Kw9D/ysPQ/8vF0P/KxdL/ycHP/8fB0P/Nyc//yb/O/8jG0//HwdP/ysbV/8bBz//Lx9H/ysjT/8vF1P/KxNH/zMbS/8XB0v/LxtD/yMLS/8rF0P/JxdH/x8TP/8fD0P/LxdD/zMbT/8jC0P/Iw9P/ysbR/8jIzv/Kw8//y8bP/8zF0//Gw9T/zcTQ/8rG0f/OxNP/ycPQ/8rG0//KxdL/ycXT/8zE0P/Jw9L/y8LP/8vG0v/Ix9L/xsPS/8jD0f/KxdP/y8bT/8vF0v/HvtL/y8bQ/8nI0f/GwtL/ycTQ/w==",clay_lump:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADa3+z/2t/s/6evwv+nr8L/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnr8L/2t/s/9rf7P/a3+z/p6/C/6evwv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnr8L/2t/s/9rf7P/a3+z/p6/C/6evwv+DjaL/b3aH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAp6/C/6evwv/a3+z/p6/C/6evwv+DjaL/g42i/292h/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIONov+nr8L/p6/C/6evwv+DjaL/g42i/292h/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABvdof/g42i/4ONov+DjaL/b3aH/292h/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG92h/9vdof/b3aH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",coal_block:"JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8vLy//LCws/y4uLv8sLCz/LS0t/ywsLP8rKyv/LCws/ywsLP8rKyv/MDAw/yoqKv8oKCj/Kioq/yQkJP8kJCT/LCws/y0tLf8qKir/LS0t/ysrK/8qKir/LS0t/zk5Of8wMDD/KCgo/y0tLf8sLCz/KSkp/zAwMP8kJCT/JCQk/ywsLP8uLi7/OTk5/ykpKf8rKyv/LCws/y4uLv8uLi7/OTk5/y0tLf8sLCz/LS0t/ywsLP8tLS3/JCQk/yQkJP8oKCj/LS0t/y4uLv8tLS3/LCws/ysrK/8rKyv/LS0t/ysrK/8tLS3/LCws/ysrK/85OTn/MDAw/yQkJP8kJCT/Li4u/ywsLP8tLS3/LCws/ysrK/8pKSn/LS0t/y8vL/8sLCz/LS0t/ywsLP8uLi7/LS0t/ysrK/8kJCT/JCQk/ywsLP8rKyv/Ly8v/ysrK/8tLS3/OTk5/y4uLv8rKyv/LCws/ywsLP8tLS3/LCws/y0tLf8tLS3/JCQk/yQkJP8tLS3/Li4u/ywsLP8sLCz/Kysr/ysrK/8pKSn/LCws/ysrK/8sLCz/LCws/ywsLP8wMDD/MTEx/yQkJP8kJCT/LS0t/y4uLv8sLCz/LCws/y8vL/8oKCj/MDAw/ysrK/8pKSn/LS0t/ywsLP8pKSn/KSkp/y0tLf8kJCT/JCQk/yoqKv85OTn/Li4u/ywsLP8sLCz/Ly8v/ygoKP85OTn/Kysr/ywsLP8sLCz/LCws/zk5Of8tLS3/JCQk/yQkJP8tLS3/LCws/zk5Of8tLS3/LS0t/ywsLP8sLCz/MDAw/ywsLP8sLCz/Kysr/yoqKv8oKCj/KSkp/yQkJP8kJCT/LCws/ysrK/8qKir/LCws/yoqKv8sLCz/Kysr/ywsLP8sLCz/LS0t/ywsLP8uLi7/LCws/ywsLP8kJCT/JCQk/ysrK/8sLCz/Kysr/y0tLf8uLi7/LS0t/ywsLP8sLCz/Ly8v/zk5Of8tLS3/Kysr/y4uLv8sLCz/JCQk/yQkJP8tLS3/LCws/ysrK/85OTn/MDAw/y0tLf8qKir/Kysr/y0tLf8qKir/OTk5/ywsLP8sLCz/Kysr/yQkJP8kJCT/LCws/ysrK/8wMDD/LS0t/y4uLv8rKyv/LCws/y4uLv8rKyv/LS0t/yoqKv8qKir/LS0t/y0tLf8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/w==",coal_lump:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACljIz/pYyM/4dycv+HcnL/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHcnL/pYyM/6WMjP+ljIz/h3Jy/4dycv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHcnL/pYyM/6WMjP+ljIz/h3Jy/4dycv9mVlb/SkpK/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAh3Jy/4dycv+ljIz/h3Jy/4dycv9mVlb/ZlZW/0pKSv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGZWVv+HcnL/h3Jy/4dycv9mVlb/ZlZW/0pKSv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABKSkr/ZlZW/2ZWVv9mVlb/SkpK/0pKSv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEpKSv9KSkr/SkpK/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",cobble:"YmJh/1xcXP99fX3/fHx8/1tcW/9cXFz/XVxc/19fXv+AgID/d3d4/1hYWf+QkJD/i4uL/1tbXP9XV1f/eXl5/4mKiv+Lior/XmBe/1tbWv+KiYr/iIeI/4WFhv+MjIz/VlVV/1hYWP+AgH//eXl5/3p7e/+OjY3/XV1d/1paWf9/gH//jY2M/11dXf+Bg4H/e3x7/318fP93d3j/e3t7/4uLi/9aWVn/e3p6/35+fv9cXFz/XV1c/11cXP+AgID/fn9+/3p5ev+Liov/YGBg/319fv98fXz/WFdX/1paWv9cXFz/WFdY/319ff9aW1v/ioqK/5OTk/+Li4v/YGBf/3x7e/95eXj/iYqJ/1pZWf9YWFn/X15e/42Ojf+UlZT/X19f/1dXWP9hYWL/e3t8/3x8fP95eHn/k5KR/1lZWv9+fn7/iouL/1ZXV/9aWVr/kpKS/19fX/95eXn/d3Z2/42Njf9bW1v/W1tb/15dXf93d3f/XFxc/1paWf9bXFz/Xl5e/1ZWVv+Jior/iIiI/3t7e/+NjYz/Xl9f/3t6ev97e3v/XFxc/4qLi/+EhYX/Wlpa/4qLi/+QkI//jIyM/1hYWP+AgID/fn5+/4KDgv99fXz/kI+Q/1xdXf9ZWVr/XFtc/3p5ev96enr/jo6O/15gX/+IiIn/dXR0/31+fv9jYmL/gYGA/31+ff9/gID/kZCQ/1pZWv9cXFz/V1dW/39/fv9/fn7/iomK/1lZWP9YWVn/fHx7/3x8fP9YV1j/i4uK/1hZWP9ZWFn/enp6/1RTVP+JiYr/jY2N/42Njf9cXVz/WVhY/1paW/9XVlj/fHx8/3l4ef9aWVr/j4+P/3t7e/+LjIz/Xl5d/1pbW/9gYGD/fXx7/318ff94eHn/iIeI/5KRkf+Liov/Wlpa/1ZXV/9aW1v/fHx8/318fP93dnf/XFtb/1hXWP+PkI//X19f/3x8e/9/gID/d3h5/4OEhP97enr/iYmJ/1VUVP9aWlr/dHR0/3l7ev97fHz/YWFh/19eX/+Qj4//fH18/1taWv9eXl3/e3t7/3p6ev99fn7/Xl9f/19fXv+IiIj/iYmJ/2RlZf97enr/fXx8/4+Qj/9ZWVn/eXh4/1ZWVv+TlJT/jYyM/1laWv9ZWln/VlZX/2BgYP+Cg4L/dnZ3/359ff+Ojo3/Wlpa/15dXf9+fn7/i4qK/1paWv+Li4z/f4B//31+fv+Pj4//W1xb/4mIiP9WVVX/XF1c/3l4eP9/f3//e3x7/1dWVv+Liov/fHx8/4uKiv9eXV3/WFhY/3Z3d/98fHz/WVlZ/3l6ef92dXb/j46O/4SEhf9ZWlv/Wlpa/15fXf95enn/f35+/w==",copper_block:"2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/7yQdP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9a1nP/JoYb/2KeM/9injP/Yp4z/yZt+/8mbfv/JoYb/yaGG/9jBr/+8kHT/2KeM/9injP/JoYb/yaGG/8mhhv/WtZz/1rWc/8mhhv/Yp4z/2KeM/9injP/Jm37/yZt+/8mhhv/Ywa//vJB0/9a1nP/Yp4z/2KeM/8mhhv/JoYb/yaGG/9a1nP/WtZz/yaGG/9injP/Yp4z/2KeM/8mbfv/Jm37/2MGv/7yQdP/WtZz/1rWc/9injP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9a1nP/JoYb/2KeM/9injP/Yp4z/yZt+/9jBr/+8kHT/yaGG/9a1nP/WtZz/2KeM/9injP/JoYb/yaGG/8mhhv/WtZz/1rWc/8mhhv/Yp4z/2KeM/9injP/Ywa//vJB0/8mhhv/JoYb/1rWc/9a1nP/Yp4z/2KeM/8mhhv/JoYb/yaGG/9a1nP/WtZz/yaGG/9injP/Yp4z/2MGv/7yQdP/JoYb/yaGG/8mhhv/WtZz/1rWc/9injP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9a1nP/JoYb/2KeM/9jBr/+8kHT/yZt+/8mhhv/JoYb/yaGG/9a1nP/WtZz/2KeM/9injP/JoYb/yaGG/8mhhv/WtZz/1rWc/8mhhv/Ywa//vJB0/8mbfv/Jm37/yaGG/8mhhv/JoYb/1rWc/9a1nP/Yp4z/2KeM/8mhhv/JoYb/yaGG/9a1nP/WtZz/2MGv/7yQdP/Yp4z/yZt+/8mbfv/JoYb/yaGG/8mhhv/WtZz/1rWc/9injP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9jBr/+8kHT/2KeM/9injP/Jm37/yZt+/8mhhv/JoYb/yaGG/9a1nP/WtZz/2KeM/9injP/JoYb/yaGG/8mhhv/Ywa//vJB0/8mbfv/Yp4z/2KeM/8mbfv/Jm37/yaGG/8mhhv/JoYb/1rWc/9a1nP/Yp4z/2KeM/8mhhv/JoYb/2MGv/7yQdP/JoYb/yZt+/9injP/Yp4z/yZt+/8mbfv/JoYb/yaGG/8mhhv/WtZz/1rWc/9injP/Yp4z/yaGG/9jBr/+8kHT/yaGG/8mhhv/Jm37/2KeM/9injP/Jm37/yZt+/8mhhv/JoYb/yaGG/9a1nP/WtZz/2KeM/9injP/Ywa//vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/w==",copper_ingot:"2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2NjYANjY2ADFjEv/xYxL/9jY2ADY2NgA2NjYANjY2ADY2NgAMzNFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMWMS//FjEv/6t+y/+DQmP/FjEv/2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAxYxL/8WMS//g0Jj/6t+y//Lt5v/q37L/4NCY/8WMS//Y2NgA2NjYANjY2ADY2NgAAAAAAAAAAADFjEv/xYxL/+rfsv/g0Jj/5dqu/+DQmP/q37L/8u3m/+rfsv/g0Jj/xYxL/9jY2ADY2NgA2NjYAAAAAADFjEv/28uS/+rfsv/y7eb/6t+y/+DQmP/l2q7/4NCY/+rfsv/y7eb/xYxL/8WMS//FjEv/2NjYANjY2ADFjEv/xYxL/9vLkv/by5L/6t+y//Lt5v/q37L/4NCY/+Xarv/FjEv/xYxL/8y7cv/q14P/9a5c/8WMS//FjEv/6teD/8y7cv/FjEv/28uS/9vLkv/q37L/8u3m/8WMS//FjEv/zLty/+rXg//q14P/9a5c/9qSPv/FjEv/xYxL//WuXP/q14P/zLty/8WMS//by5L/xYxL/8WMS//Mu3L/6teD/+rXg//1rlz/9a5c/9qSPv/FjEv/2NjYANjY2ADFjEv/9a5c/+rXg//Mu3L/xYxL/8y7cv/q14P/6teD//WuXP/1rlz/2pI+/8WMS//FjEv/2NjYANjY2AAzM0UAAAAAAMWMS//1rlz/6teD/8WMS//q14P/9a5c//WuXP/akj7/xYxL/8WMS//Y2NgA2NjYANjY2ADY2NgAAAAAADMzRQAAAAAAxYxL//WuXP/FjEv/9a5c/9qSPv/FjEv/xYxL/9jY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAMzNFAAAAAADFjEv/xYxL/8WMS//FjEv/2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAzM0UAAAAAAAAAAAAAAAAA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAzM0UAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAA==",desert_sand:"/695//+2f///r3P//8SY//+gdP//rG7//6lw//+mdP//tnr//7Nr//+5fP//sH///8SY///Mt///tYj//6GC//+mc///sXz//6Z6//+jcf//qnv//6uE//+qh///r3v//6lx//+rc///qHv//6Z2//+gZ///xJj//61t//+peP//rXP//6N0//+tev//q3j//6x6//+scf//pHz//6Z1///Ij///zLf//7CG//+tdv//r3z//69q///Hrv//rm7//6By//+ycf//qnv//6p2//+qd///tnH//7Fu//+nfP//olz//8SY///Io///p3///7Ft//+hdv//pWT//6tz//+qdv//p3///55+///EmP//rYH//6h6//+ddP//sXj//6Vo//+mc///nXT//8eg///Env//rW7//6Jv//+mff//xqr//5+B//+lbv//yK7//8SY//+6mP//nHf//697//+obf//nXT//66E//+yeP//o3r//6Zn//+3dP//r3H//7F4//+mdv//rYL//6p2//+ngf//qnb//7B///+tbv//qXL//593//+tif//pm///7Zx//+lg///q3P//7F7//+mef//pXD//6N0//+ndP//r3f//6Z2//+mef//tpb//6t0//+lcP//o3D//6h5//+ve///rG7//6F2//+sbv//p3v//5eD//+kdv//rnD//51u//+se///tnr//7ei///EsP//tXf//8SY//+qdv//rH///692//+kdf//r3H//6p7//+yd///qn7//6p4//+qgP//vaz//7F8//+le///r2r//6Ju///BoP//xJn//7R4//+oev//pW7//6J3//+0e///vZr//76X//+mc///qmb//7F8//+lcf//pHX//614//+sdP//p3v//8Wa///Dpv//qGz//7+g//+qb///o3H//6lp///Apf//yK7//6uE//+vc///oHX//6Vk//+vfP//sXr//6Vw//+raP//qXj//6Z9//+2cf//qnb//62A//+ydf//m3P//72l///Hrv//oHv//6B0//+0fP//qnv//7V3//+obf//qX3//7R1//+ndf//qoH//6Z2//+mdv//pm///7Fu//+mc///vJ7//65u//+pfv//rXf//616//++nf//u57//7B1//+jcf//qG3//558//+ucP//l27//6d7//+qe///tHL//6Bz///EmP//rHX//51e//+0av//r3v//6Rt//+oZv//om7//8SY//+8qf//tnr//7J3//+rdP//xJj//6hv//+tgP//tHX//8SY//+lgv//o3b//6Z2//+ndf//rX7//656//+hd///qnX//8SY/w==",desert_sandstone:"/6Jk//+aav//kGX//5Fo//+FXP//mHn//51+//+whv//kWT//5tn//+obf//iF3//4hi//+Se///qID//7h///+YX///n2P//4hS//+hWv//nV7//5VX//+EU///f0z//4lX//+eYf//lmT//6R9//+vh///r3v//6Vj//+nbP//tYX//6d+//+9if//r2j//7Ro//+uZP//pFz//6Fi//+XW///lmD//59m//+lZv//pFz//6Bd//++iP//vYj//4JX//+kfv//nXv//7B///+OX///poT//6+Y//+4k///tHj//6Fa//+fXf//i13//6SA//+eeP//qoT//4dh//+CV///f1v//5Fd//+KYv//hlD//4xX//+TWf//jl3//4xf//+daf//lGn//5Bn//9+Xf//gmD//4Fc//+BXf//qGf//6Bd//+mY///qWD//7mE//+5hP//r2L//6lg//+kYv//n2b//6Vj//+cYv//lVr//6Fi//+qZv//rmr//7lq///Giv//uYT//5x6//+KXf//j2n//6Br//+WZP//l1///59j//+UVP//pmj//6t6//+2g///zqP//76J//+9h///u4D//6R+//+LXP//g1n//59o//+DYv//iF///6yI//+5hv//tIP//5tn//+ibv//g17//4Rf//98X///pWT//7Zr//+uY///qGH//5VV//+gXf//nl///59j//+dYf//j2P//4Rg//+CY///jWb//5Bj//+OZ///k2D//66U//+hgP//kmH//5Rf//+fYv//ilX//6Vb//+iYv//n2b//41Z//+cX///nFz//6Jd//+sa///pmv//5lf//+DWv//hF///3hg//+HYf//jmT//51+//+ff///sIP//7Z///+kf///pH3//6Bk//+qdv//x5///8ec//+3hP//ml3//41P//+eWv//qGH//5xf//+fY///l1///59g//+UXP//ilf//4Rd//+HYf//fVr//5Ne//+gZ///lmD//65j//+0e///onb//6eC//+faf//sWj//7N///+kfP//nnz//5Rq//+ZZf//klv//6to//+TXv//qG3//5Zs//+wh///tYD//6lo//+lcf//flv//35Y//+dZv//q2f//69o//+9bf//smL//6db//+lWv//uG3//51e//+IVP//noH//5R4//+pf///ilj//6Fj//+hYf//kGf//41g//+TZP//pmP//76C//+qe///m37//5t+//+nfv//toL//5Bh//+gZP//g1r//6Z+//+yiv//r3v//5db//+KVf//qX7//5p7//+igP//glf//5lb//+KWP//mnD//6eC/w==",diamond:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WJeq/1iXqv9Yl6r/WJeq/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/Z9Tl/7r9//+6/f//uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/Z9Tl/1iXqv9n1OX/Z9Tl/2fU5f9Yl6r/Z9Tl/1iXqv////8A////AP///wD///8A////AP///wD///8AWJeq/2fU5f+6/f//WJeq/1iXqv9Yl6r/uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/Z9Tl/7r9//+6/f//uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9n1OX/uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWJeq/2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/////AP///wD///8A////AP///wD///8A////ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/AA==",diamond_block:"RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/84uOL/RoOT/7r9//+6/f//uv3//7r9//+6/f//uv3//7r9//+6/f//uv3//7r9//9Gg5P/f+X0/0aDk/9Gg5P/OLji/zi44v9Gg5P/uv3//7r9//+6/f//uv3//7r9//+6/f//uv3//7r9//9Gg5P/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/OLji/0aDk/+6/f//RoOT/0aDk/9Gg5P/RoOT/7r9//9Gg5P/f+X0/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Gg5P/f+X0/3/l9P9/5fT/f+X0/0aDk/9Gg5P/OLji/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0aDk/9/5fT/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/0aDk/9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0aDk/9/5fT/f+X0/0aDk/9Gg5P/OLji/zi44v9Gg5P/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Gg5P/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/zi44v9Gg5P/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/f+X0/0aDk/9Gg5P/OLji/zi44v84uOL/OLji/0aDk/9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/OLji/0aDk/8wncH/RoOT/0aDk/9Gg5P/RoOT/zCdwf9Gg5P/f+X0/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/0aDk/8wncH/MJ3B/zCdwf8wncH/MJ3B/zCdwf8wncH/MJ3B/0aDk/9/5fT/f+X0/0aDk/9Gg5P/OLji/0aDk/8wncH/MJ3B/zCdwf8wncH/MJ3B/zCdwf8wncH/MJ3B/zCdwf8wncH/RoOT/3/l9P9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/w==",dirt:"i2xS/4lqUP+Rclj/i2xS/4VmTP+TdFr/lXZc/4tsUv+HaE7/jW5U/4tsUv+DZEr/i2xS/5h5X/+LbFL/jW5U/4VmTP+LbFL/kXJY/4tsUv+TdFr/j3BW/4BhR/+LbFL/i2xS/4tsUv+FZkz/kXJY/4prUf+PcFb/i2xS/5JzWf+LbFL/i2xS/4JjSf+IaU//hmdN/4prUf+LbFL/i2xS/49wVv+Ob1X/iHls/4tsUv+LbFL/h2hO/4tsUv+Rclj/j3BW/4tsUv+LbFL/i2xS/4prUf+LbFL/fl9F/45vVf+LbFL/i2xS/4tsUv+Ob1X/jm9V/4hpT/+PcFb/i2xS/4lqUP+LbFL/i2xS/4RlS/+IaU//jm9V/5d4Xv+LbFL/hGVL/4tsUv+QcVf/kHFX/41uVP+GZ03/iGlP/4tsUv+LbFL/i2xS/4h5bP+LbFL/i2xS/4lqUP+Rclj/iWpQ/45vVf+GZ03/i2xS/4tsUv+IaU//i2xS/4tsUv+Ka1H/i2xS/4xtU/+Vdlz/i2xS/4tsUv+PcFb/i2xS/41uVP+Sc1n/jW5U/5V2XP+LbFL/iGlP/4tsUv+MbVP/i2xS/49wVv+LbFL/i2xS/4tsUv+LbFL/i2xS/49wVv+LbFL/i2xS/4tsUv+Ob1X/i2xS/4tsUv+LbFL/i2xS/4ZnTf+LbFL/kXJY/4tsUv+MbVP/i2xS/45vVf+LbFL/gWJI/4h5bP+LbFL/i2xS/49wVv+LbFL/kHFX/5FyWP+GZ03/i2xS/45vVf+Wd13/i2xS/35fRf+FZkz/jG1T/49wVv+LbFL/i2xS/4lqUP+LbFL/hWZM/4tsUv9/YEb/imtR/4tsUv+LbFL/knNZ/4tsUv+LbFL/h2hO/4tsUv+LbFL/h2hO/4tsUv+MbVP/i2xS/4prUf+LbFL/jG1T/4prUf+TdFr/i2xS/4tsUv+Ob1X/hmdN/49wVv+Rclj/i2xS/4tsUv+LbFL/i2xS/4tsUv+QcVf/i2xS/4tsUv+FZkz/l3he/49wVv+JalD/i2xS/4BhR/+LbFL/kHFX/5FyWP+Ka1H/i2xS/4tsUv+GZ03/kXJY/4tsUv+CY0n/g2RK/4lqUP+LbFL/fl9F/4tsUv+Ka1H/kHFX/4prUf+FZkz/iGlP/5FyWP+GZ03/iWpQ/4tsUv+LbFL/i2xS/4VmTP+LbFL/hmdN/49wVv+JalD/iHls/4tsUv+LbFL/i2xS/4tsUv+LbFL/gWJI/5FyWP+MbVP/iHls/4lqUP+LbFL/iWpQ/4NkSv+LbFL/i2xS/4tsUv+LbFL/i2xS/4tsUv+Ka1H/i2xS/4tsUv+QcVf/imtR/5h5X/+TdFr/jW5U/w==",dry_grass:"sZZV/5iMU/+SgVH/l4ZU/4p6Tv+YjVX/sZNT/4+DUv+Uilb/mYtT/7KWVv+xkVP/mI9V/7GUVP+WiFL/lohT/7GVVP+vj1P/j4FR/4t+T/+xk1T/l45V/5eMVP+vkVL/lIVR/6uSVP+VhVH/spdY/7GVVP+ymFf/r49T/7KYVf+XiVT/kIJS/4h3Tf+ymFX/spNW/4+DUf+ylFX/sZhW/6uMUf+ViFX/sJdW/5mNVf+ThVT/mItV/6+SU/+XilX/mIlV/5iMU/+yl1f/spdX/7KXVf+mlFj/i4BP/5eJU/+yllb/jX1R/7OZV/+ZjFb/mo5V/46AUP+WiVT/sZRU/4l3TP+wlVX/mo9V/7KYVv+bkVf/lYhW/7KYVv+xlFT/spdX/42AUP+YilT/mYxW/5qPVv+Me07/l4pT/5iNVf+Hd0z/inpN/5iKVP+ShlX/lYhS/7CRUf+Me07/l4ZT/7GTVP+ymFf/sJBU/5mPVv+YjFP/lohS/7KXV/+PgFH/koNS/5aJVP+ckFj/iXhM/4p5Tf+ViFP/spdW/7GUVf+WhlL/sZhW/5WKU/+LfE//spdX/46BUf+OfU//sZZU/7CVVf+yklT/sZNU/4t+T/+NeU7/spZW/6+RUv+Zj1X/jHtP/5iLVv+xk1T/k4RP/7GUVP+ylFP/kYJS/5aLU/+xllb/mY5W/4t7Tv+vlFP/r5BU/5aIUv+zmFj/l4hT/5SFUv+YjFT/kYNP/7KXV/+VhVH/l4ZU/7KWVv+ViFP/l4tT/5WHVv+LflH/l4hU/5eKVv+Yi1b/sZdX/49/Uf+XiVP/j4FQ/4x/UP+WiVP/mI1W/5CEUv+TiFX/mo9V/5aHU/+PgVD/sZRU/5mOV/+XilT/loZS/7KUVf+Yj1b/koVT/4h0Sv+Pg1H/intO/5KFUv+OgVH/sZBT/7KYVv+ylVb/splX/5mLVv+QglH/mIhU/42DU/+wklP/spRV/7GYVv+Hdkr/j4NR/5mPVf+XiVP/k4RP/5eKVv+Th1T/sZJU/7CUUv+IeE7/mpJX/5OHU/+LgFD/i3lO/7CQU/+bkFf/sJRU/5GFU/+wlFX/mI1V/7GWVf+xllX/mIpT/7KWVv+VhlP/jYBR/5SIVv+YilX/inpP/7CTVf+Mfk//mI1V/7GUU/+wklP/sJFU/7CSVP+ShFL/mItV/7GTVP+Sg1D/spRU/5KBUP+Hd0v/rpBS/5iNV/+Le1D/h3RJ/6+RU/+XjlT/jIFQ/4x7T/+LeE//k4dS/5aLVP+zmVf/joBQ/7CTVv+RgU3/lYZR/5eMVP+vklP/sJFT/4+DUv+xl1X/inlM/4l4S/+RhVP/l4pU/5iNVf+vkVP/mIlV/w==",flint:"iYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8A////AP///wD///8ARERE/////wD///8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wD///8ARERE/+Dg4P9ERET/////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AERERP/BwcH/iYmJ/0RERP////8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8A////AERERP/BwcH/iYmJ/2tra/9ERET/////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AOPHgABERET/wcHB/4mJif9ra2v/RERE/////wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wBERET/iYmJ/4mJif9ra2v/a2tr/0RERP////8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8ARERE/4mJif9ra2v/a2tr/0RERP////8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wBERET/RERE/0RERP////8A////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AiYmJAA==",furnace_bottom:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv+CgoL/fn5+/35+fv9+fn7/fn5+/4KCgv9+fn7/fn5+/319ff99fX3/fX19/35+fv+CgoL/goKC/1ZWVv9WVlb/fn5+/35+fv9/f3//fn5+/35+fv9/f3//fn5+/35+fv+CgoL/goKC/4KCgv99fX3/fn5+/39/f/9WVlb/VlZW/319ff9+fn7/fn5+/35+fv99fX3/fn5+/35+fv9+fn7/fn5+/319ff9+fn7/f39//35+fv99fX3/VlZW/1ZWVv99fX3/f39//39/f/9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/35+fv9+fn7/f39//1ZWVv9WVlb/goKC/35+fv9+fn7/f39//39/f/9+fn7/fn5+/4KCgv9+fn7/f39//4KCgv+CgoL/fn5+/35+fv9WVlb/VlZW/39/f/9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/35+fv9/f3//f39//35+fv99fX3/VlZW/1ZWVv9/f3//goKC/4KCgv9/f3//fn5+/319ff99fX3/fX19/319ff99fX3/fX19/319ff99fX3/fX19/1ZWVv9WVlb/fX19/319ff9+fn7/fX19/35+fv9/f3//f39//39/f/9+fn7/fn5+/319ff99fX3/fX19/4KCgv9WVlb/VlZW/35+fv9+fn7/goKC/35+fv9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/39/f/9/f3//VlZW/1ZWVv9+fn7/fn5+/35+fv9+fn7/fn5+/319ff99fX3/fn5+/35+fv9+fn7/goKC/4KCgv99fX3/fX19/1ZWVv9WVlb/fX19/39/f/9+fn7/fn5+/4KCgv9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/4KCgv9WVlb/VlZW/4KCgv+CgoL/goKC/39/f/9+fn7/fn5+/39/f/9/f3//f39//4KCgv+CgoL/f39//35+fv9+fn7/VlZW/1ZWVv+CgoL/fn5+/35+fv9/f3//f39//35+fv9+fn7/fX19/35+fv99fX3/fn5+/319ff99fX3/fX19/1ZWVv9WVlb/fn5+/39/f/9+fn7/fn5+/35+fv99fX3/fX19/319ff9+fn7/fX19/35+fv99fX3/fX19/319ff9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",furnace_front:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+Ojo7/jo6O/46Ojv+Pj4//jo6O/46Ojv8tLS3/LS0t/y0tLf8tLS3/kpKS/5KSkv+NjY3/j4+P/4+Pj/+Ojo7/jY2N/42Njf+Ojo7/jo6O/46Ojv8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf+Ojo7/j4+P/46Ojv+NjY3/jo6O/46Ojv+NjY3/kJCQ/5CQkP8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/46Ojv+Ojo7/j4+P/46Ojv+Ojo7/kpKS/46Ojv+Ojo7/ODg4/zg4OP84ODj/ODg4/zg4OP84ODj/ODg4/zg4OP+SkpL/jo6O/46Ojv+QkJD/jY2N/4+Pj/+Ojo7/j4+P/5KSkv+SkpL/j4+P/46Ojv+Ojo7/jo6O/46Ojv+Pj4//j4+P/46Ojv+NjY3/kpKS/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9/f3//fHx8/1ZWVv9+fn7/fHx8/319ff+BgYH/gICA/4CAgP9+fn7/VlZW/3t7e/97e3v/e3t7/4aGhv9+fn7/fX19/35+fv9WVlb/hoaG/35+fv8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf9+fn7/fX19/4CAgP+AgID/f39//4CAgP99fX3/VlZW/319ff8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/4aGhv98fHz/fHx8/319ff9WVlb/VlZW/1ZWVv8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/VlZW/1ZWVv9WVlb/e3t7/4aGhv+Ghob/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/39/f/9WVlb/fn5+/35+fv+Ghob/f39//zg4OP84ODj/ODg4/zg4OP84ODj/ODg4/zg4OP84ODj/ODg4/zg4OP98fHz/VlZW/35+fv+Ghob/fn5+/4GBgf9/f3//f39//319ff9WVlb/fHx8/3x8fP99fX3/fHx8/319ff98fHz/e3t7/1ZWVv98fHz/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",furnace_side:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+Ojo7/jo6O/46Ojv+Pj4//jo6O/46Ojv+Pj4//j4+P/46Ojv+SkpL/kpKS/5KSkv+NjY3/j4+P/4+Pj/+Ojo7/jY2N/42Njf+Ojo7/jo6O/46Ojv+NjY3/jo6O/4+Pj/+Ojo7/jo6O/42Njf+Ojo7/j4+P/46Ojv+NjY3/jo6O/46Ojv+NjY3/kJCQ/5CQkP+Ojo7/j4+P/42Njf+NjY3/jo6O/4+Pj/+Ojo7/jo6O/46Ojv+Ojo7/j4+P/46Ojv+Ojo7/kpKS/46Ojv+Ojo7/kJCQ/5CQkP+Ojo7/j4+P/5KSkv+Pj4//kJCQ/5KSkv+SkpL/jo6O/46Ojv+QkJD/jY2N/4+Pj/+Ojo7/j4+P/5KSkv+SkpL/j4+P/46Ojv+Ojo7/jo6O/46Ojv+Pj4//j4+P/46Ojv+NjY3/kpKS/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9/f3//fHx8/1ZWVv9+fn7/fHx8/319ff+BgYH/gICA/4CAgP9+fn7/VlZW/3t7e/97e3v/e3t7/4aGhv9+fn7/fX19/35+fv9WVlb/hoaG/35+fv99fX3/fX19/3x8fP98fHz/fX19/1ZWVv9+fn7/fX19/4CAgP+AgID/f39//4CAgP99fX3/VlZW/319ff99fX3/fX19/3x8fP98fHz/fX19/319ff9WVlb/hoaG/4aGhv98fHz/fHx8/319ff9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/e3t7/4aGhv+Ghob/hoaG/4CAgP9+fn7/VlZW/4CAgP+CgoL/goKC/4aGhv+Ghob/gYGB/39/f/9WVlb/fn5+/35+fv+Ghob/f39//35+fv+AgID/gICA/1ZWVv9+fn7/e3t7/319ff98fHz/fX19/3x8fP98fHz/VlZW/35+fv+Ghob/fn5+/4GBgf9/f3//f39//319ff9WVlb/fHx8/3x8fP99fX3/fHx8/319ff98fHz/e3t7/1ZWVv98fHz/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",furnace_top:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/1ZWVv9WVlb/d3d3/35+fv9/f3//fn5+/35+fv9/f3//fn5+/35+fv+CgoL/goKC/4KCgv99fX3/fn5+/5iYmP9WVlb/VlZW/3d3d/9+fn7/fn5+/35+fv99fX3/fn5+/35+fv9+fn7/fn5+/319ff9+fn7/f39//35+fv+YmJj/VlZW/1ZWVv93d3f/f39//39/f/9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/35+fv9+fn7/mJiY/1ZWVv9WVlb/d3d3/35+fv9+fn7/f39//39/f/9+fn7/fn5+/4KCgv9+fn7/f39//4KCgv+CgoL/fn5+/5iYmP9WVlb/VlZW/3d3d/9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/35+fv9/f3//f39//35+fv+YmJj/VlZW/1ZWVv93d3f/goKC/4KCgv9/f3//fn5+/319ff99fX3/fX19/319ff99fX3/fX19/319ff99fX3/mJiY/1ZWVv9WVlb/d3d3/319ff9+fn7/fX19/35+fv9/f3//f39//39/f/9+fn7/fn5+/319ff99fX3/fX19/5iYmP9WVlb/VlZW/3d3d/9+fn7/goKC/35+fv9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/39/f/+YmJj/VlZW/1ZWVv93d3f/fn5+/35+fv9+fn7/fn5+/319ff99fX3/fn5+/35+fv9+fn7/goKC/4KCgv99fX3/mJiY/1ZWVv9WVlb/d3d3/39/f/9+fn7/fn5+/4KCgv9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/5iYmP9WVlb/VlZW/3d3d/+CgoL/goKC/39/f/9+fn7/fn5+/39/f/9/f3//f39//4KCgv+CgoL/f39//35+fv+YmJj/VlZW/1ZWVv93d3f/fn5+/35+fv9/f3//f39//35+fv9+fn7/fX19/35+fv99fX3/fn5+/319ff99fX3/mJiY/1ZWVv9WVlb/d3d3/3d3d/93d3f/d3d3/3d3d/93d3f/d3d3/3d3d/93d3f/d3d3/3d3d/93d3f/d3d3/5iYmP9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",glass:"//////////////////////////////////////////////////////////////////////////////////////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////////////////////////////////////////////////////////////////////////////////w==",gold_block:"8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH/8m5Uf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lgdf/gzlr/7Nph/+zaYf/s2mH/1sNT/9bDU//gzlr/4M5a//Lkh//JuVH/7Nph/+zaYf/gzlr/4M5a/+DOWv/y4HX/8uB1/+DOWv/s2mH/7Nph/+zaYf/Ww1P/1sNT/+DOWv/y5If/yblR//Lgdf/s2mH/7Nph/+DOWv/gzlr/4M5a//Lgdf/y4HX/4M5a/+zaYf/s2mH/7Nph/9bDU//Ww1P/8uSH/8m5Uf/y4HX/8uB1/+zaYf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lgdf/gzlr/7Nph/+zaYf/s2mH/1sNT//Lkh//JuVH/4M5a//Lgdf/y4HX/7Nph/+zaYf/gzlr/4M5a/+DOWv/y4HX/8uB1/+DOWv/s2mH/7Nph/+zaYf/y5If/yblR/+DOWv/gzlr/8uB1//Lgdf/s2mH/7Nph/+DOWv/gzlr/4M5a//Lgdf/y4HX/4M5a/+zaYf/s2mH/8uSH/8m5Uf/gzlr/4M5a/+DOWv/y4HX/8uB1/+zaYf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lgdf/gzlr/7Nph//Lkh//JuVH/1sNT/+DOWv/gzlr/4M5a//Lgdf/y4HX/7Nph/+zaYf/gzlr/4M5a/+DOWv/y4HX/8uB1/+DOWv/y5If/yblR/9bDU//Ww1P/4M5a/+DOWv/gzlr/8uB1//Lgdf/s2mH/7Nph/+DOWv/gzlr/4M5a//Lgdf/y4HX/8uSH/8m5Uf/s2mH/1sNT/9bDU//gzlr/4M5a/+DOWv/y4HX/8uB1/+zaYf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lkh//JuVH/7Nph/+zaYf/Ww1P/1sNT/+DOWv/gzlr/4M5a//Lgdf/y4HX/7Nph/+zaYf/gzlr/4M5a/+DOWv/y5If/yblR/9bDU//s2mH/7Nph/9bDU//Ww1P/4M5a/+DOWv/gzlr/8uB1//Lgdf/s2mH/7Nph/+DOWv/gzlr/8uSH/8m5Uf/gzlr/1sNT/+zaYf/s2mH/1sNT/9bDU//gzlr/4M5a/+DOWv/y4HX/8uB1/+zaYf/s2mH/4M5a//Lkh//JuVH/4M5a/+DOWv/Ww1P/7Nph/+zaYf/Ww1P/1sNT/+DOWv/gzlr/4M5a//Lgdf/y4HX/7Nph/+zaYf/y5If/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/w==",gold_ingot:"2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2NjYANjY2ABoYRn/aGEZ/9jY2ADY2NgA2NjYANjY2ADY2NgAMzpFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhhGf9oYRn/6OeP/+jabP9oYRn/2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAaGEZ/2hhGf/o2mz/6OeP/+fqwP/o54//6Nps/2hhGf/Y2NgA2NjYANjY2ADY2NgAAAAAAAAAAABoYRn/aGEZ/+jnj//o2mz/69s+/+jabP/o54//5+rA/+jnj//o2mz/aGEZ/9jY2ADY2NgA2NjYAAAAAABoYRn/69s+/+jnj//n6sD/6OeP/+jabP/r2z7/6Nps/+jnj//n6sD/aGEZ/2hhGf9oYRn/2NjYANjY2ABoYRn/aGEZ/+vbPv/r2z7/6OeP/+fqwP/o54//6Nps/+vbPv9oYRn/aGEZ/+Hjef/q21X/18Y0/2hhGf9oYRn/6ttV/+Hjef9oYRn/69s+/+vbPv/o54//5+rA/2hhGf9oYRn/4eN5/+rbVf/q21X/18Y0/7ilL/9oYRn/aGEZ/9fGNP/q21X/4eN5/2hhGf/r2z7/aGEZ/2hhGf/h43n/6ttV/+rbVf/XxjT/18Y0/7ilL/9oYRn/2NjYANjY2ABoYRn/18Y0/+rbVf/h43n/aGEZ/+Hjef/q21X/6ttV/9fGNP/XxjT/uKUv/2hhGf9oYRn/2NjYANjY2AAzOkUAAAAAAGhhGf/XxjT/6ttV/2hhGf/q21X/18Y0/9fGNP+4pS//aGEZ/2hhGf/Y2NgA2NjYANjY2ADY2NgAAAAAADM6RQAAAAAAaGEZ/9fGNP9oYRn/18Y0/7ilL/9oYRn/aGEZ/9jY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAMzpFAAAAAABoYRn/aGEZ/2hhGf9oYRn/2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAzOkUAAAAAAAAAAAAAAAAA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAzOkUAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAA==",grass:"AKYs/wCYMP8AmzD/AJgw/wCLJf8AmTD/AJMs/wCXHv8AmCD/AJoy/wCeKf8Aoij/AJgw/wCqLv8Aky7/AJgw/wCmLP8AqC7/AJce/wCbIf8AlTD/AJYv/wCTLv8Apiz/AJYu/wCmLP8AmDD/AKku/wCjK/8ArDH/AKku/wCdJP8AlS7/AJwj/wCMJP8ArzP/AKYs/wCXHv8AmTD/AKgt/wCVK/8Alx7/AKYs/wCTLv8Alx7/AJgw/wCmLP8AmDD/AJgw/wCSLP8Aqi//AKgs/wCjKv8AmDD/AJce/wCYMP8Aqi//AIwl/wCeJf8AmjD/AJMn/wCXHv8AmDD/AKYs/wCMI/8AqC//AJIt/wChKv8AljH/AJUe/wCaMv8Apiz/AKYs/wCTHv8AljD/AJgw/wCVLv8AjCP/AJMu/wCZM/8Ajib/AJsg/wCYMP8AlyH/AJYv/wCfN/8AiyL/AJYv/wCWL/8Ali//AKkw/wCNLP8AmjH/AJgw/wCUMP8Alh//AJce/wCTLP8AjSr/AJAm/wCMIf8AmTH/AKYs/wCaMf8AmDD/AKUr/wCZMP8Alx7/AKYs/wCXHv8AiCH/AJgx/wCmLP8Apiz/AJw0/wCXHv8AjCP/AJMt/wCmLP8Ajyv/AIwh/wCWLv8Aqy7/AJgx/wCoLv8Apyz/AJsf/wCWL/8Apiz/AJYu/wCbIP8Apiz/AKUq/wCTLv8AlC//AJgw/wCWL/8AmjD/AJsy/wCaNP8AmS//AJIt/wCWL/8Ali//AJUv/wCUH/8AlyH/AJIt/wCPLP8AmC7/AJYv/wCWH/8AmC//AJYh/wCVH/8AmC//AJs2/wCcI/8AlSH/AJgw/wCPLP8Alx7/AJ82/wCYMP8AmC//AJgw/wCmLP8AmC//AJkh/wCJIf8Alx7/AIwh/wCZMP8AmR//AIIc/wCWL/8Aoir/AJsl/wCSLf8AniP/AJox/wCXHv8Apiz/AKYs/wCfNf8AiyL/AJgd/wCWL/8Akiz/AJkw/wCXMf8AliH/AKsv/wCoLf8AjCP/AJkw/wCXHv8Alx7/AI0o/wCqMP8AmC//AKMq/wCbI/8ApS3/AJUs/wCZIv8AmjD/AJQw/wCTLP8AmDD/AJYf/wCaIv8AlS7/AIgh/wCULf8Alx7/AJYv/wCpLv8AqCz/AKow/wCmLv8Alh//AJAp/wCcNv8AmDD/AJYv/wCTLv8AiB7/AKYs/wCYMP8AiSH/AIgh/wCmLP8Ali//AJce/wCMJP8AiSH/AJsy/wCWLv8Ajib/AJce/wCTLf8AmDD/AJUv/wCZMf8Apiz/AKYs/wCaIv8AnTL/AIwj/wCLJv8AmyP/AJUt/wCYMP8AqCv/AJUs/w==",grass_side:"AKYs/wCYMP8AmzD/AJgw/wCLJf8AmTD/AJMs/wCXHv8AmCD/AJoy/wCeKf8Aoij/AJgw/wCqLv8Aky7/AJgw/wCmLP8AqC7/AJce/wCbIf8AlTD/AJYv/wCTLv8Apiz/AJYu/wCmLP8AmDD/AKku/wCjK/8ArDH/AKku/wCdJP8AlS7/AJwj/wCMJP8ArzP/AKYs/wCXHv8AmTD/AKgt/wCVK/8Alx7/AKYs/wCTLv8Alx7/AJgw/wCmLP8AmDD/AJgw/wCSLP8Aqi//AKgs/wCjKv8AmDD/AJce/wCYMP8Aqi//AIwl/wCeJf8AmjD/AJMn/wCXHv8AmDD/AKYs/wCMI/8AqC//AJIt/wChKv8AljH/AJUe/wCaMv8Apiz/AKYs/wCTHv8AljD/AJgw/wCVLv8AjCP/AJMu/wCZM/8Ajib/AJsg/wCYMP8AlyH/AJYv/wCfN/8AiyL/AJYv/wCWL/8Ali//AKkw/wCNLP8AmjH/AJgw/wCUMP8Alh//AJce/wCTLP8AjSr/AJAm/wCMIf8AmTH/AKYs/wCaMf8AmDD/AKUr/wCZMP8Alx7/AKYs/wCXHv8AiCH/AJgx/wCmLP8Apiz/AJw0/wCXHv8AjCP/AJMt/wCmLP8Ajyv/AIwh/wCWLv8Aqy7/AJgx/wCoLv8Apyz/AJsf/wCWL/8Apiz/AJYu/wCbIP8Apiz/AKUq/wCTLv8AlC//AJgw/wCWL/8AmjD/AJsy/wCaNP8AmS//AJIt/wCWL/8Ali//AJUv/wCUH/8AlyH/AJIt/wCPLP8AmC7/AJYv/wCWH/8AmC//AJYh/wCVH/8AmC//AJs2/wCcI/8AlSH/AJgw/wCPLP8Alx7/AJ82/wCYMP8AmC//AJgw/wCmLP8AmC//AJkh/wCYMP8Alx7/AIwh/wCZMP8AmR//AJgw/wCWL/8Aoir/AIUg/wCYMP8AniP/AJox/wCXHv8Apiz/AKYs/wCFIP8AhSD/AJgd/wCWL/8Akiz/AJkw/wCFIP8AliH/AIUg/////wAAhSD/AIUg/wCXHv8Alx7/AIUg/wCFIP////8A////AACFIP8ApS3/AJUs/wCFIP////8AAIUg/////wD///8A////AP///wAAhSD/AIUg/////wD///8A////AP///wD///8AAIUg/wCFIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",gravel:"4MWp/93Cpv/bwKT/2r+j/9vApP/hxqr/48is/9m+ov/XvKD/58yw/9zBpf/ix6v/3MGl/9e8oP/cwaX/28Ck/9S5nf/ZvqL/4MWp/9/EqP/UuZ3/07ic/9vApP/XvKD/38So/9vApP/hxqr/2L2h/9/EqP/dwqb/1ruf/93Cpv/cwaX/28Ck/93Cpv/UuZ3/07ic/9O4nP/ZvqL/0reb/9a7n//ZvqL/3MGl/9e8oP/XvKD/3MGl/9vApP/cwaX/1Lmd/9S5nf/TuJz/28Ck/9a7n//XvKD/0reb/9S5nf/gxan/07ic/9O4nP/ew6f/1bqe/9a7n//YvaH/2L2h/+HGqv/ZvqL/2r+j/9m+ov/XvKD/2L2h/9vApP/ew6f/28Ck/9a7n//av6P/3sOn/9O4nP/Vup7/17yg/9q/o//bwKT/2r+j/9zBpf/TuJz/5Mmt/97Dp//gxan/2b6i/9i9of/av6P/1bqe/9/EqP/ZvqL/1bqe/+DFqf/pzrL/17yg/+HGqv/Vup7/1ruf/93Cpv/Rtpr/38So/93Cpv/av6P/17yg/9i9of/hxqr/2r+j/9O4nP/cwaX/3sOn/+DFqf/dwqb/28Ck/9a7n//ew6f/2r+j/9zBpf/TuJz/3MGl/9m+ov/ZvqL/28Ck/9W6nv/bwKT/17yg/9/EqP/XvKD/5cqu/9K3m//TuJz/28Ck/97Dp//UuZ3/07ic/9zBpf/Wu5//3MGl/9O4nP/TuJz/4caq/97Dp//Wu5//0baa/9a7n//TuJz/07ic/93Cpv/Vup7/3MGl/93Cpv/ZvqL/1ruf/9q/o//fxKj/4caq/9vApP/UuZ3/48is/9vApP/ZvqL/07ic/97Dp//TuJz/4MWp/+DFqf/dwqb/2b6i/9i9of/gxan/07ic/9W6nv/cwaX/17yg/93Cpv/TuJz/3cKm/9a7n//Wu5//2b6i/9m+ov/gxan/4ser/97Dp//bwKT/3MGl/9W6nv/bwKT/4MWp/9m+ov/av6P/4MWp/9zBpf/ZvqL/28Ck/9q/o//av6P/2b6i/9m+ov/av6P/38So/9vApP/cwaX/3cKm/93Cpv/Wu5//2L2h/9q/o//TuJz/07ic/+PIrP/dwqb/0baa/9zBpf/TuJz/3sOn/+DFqf/ZvqL/07ic/9O4nP/TuJz/2r+j/9a7n//TuJz/07ic/9a7n//gxan/3MGl/9W6nv/gxan/4MWp/+LHq//YvaH/4MWp/93Cpv/av6P/28Ck/97Dp//av6P/3sOn/9i9of/bwKT/3cKm/9S5nf/dwqb/2L2h/+TJrf/av6P/4ser/+DFqf/fxKj/3sOn/9q/o//kya3/2b6i/w==",ice:"mNXv/77c7v+f3On/l9nt/4rZ6v/Y3e3/0OHt/97g6v+p3er/ntvq/7nZ6f+g2uz/nd3u/8He7f+d3e7/l9zt/5Pc7v+V1+3/u97q/5jZ7f+T1+//ktns/57e6//U3uz/093q/6fd7/+b2ez/tdjt/5zb6f+b4Ov/weDr/6Hg7P+S3e3/k9vs/5Pb7f+53e3/mtzv/5Dc7f+Q2Ov/ntrq/9Pc7P/X3O3/odru/5rZ7/+13O3/m9zt/53d7P+/4Ov/v9/r/5bd7P+b3O3/l9vs/7vd7f+V3+n/kNzr/5Ha6f+d3Or/2N3t/9Te7f+m3u3/nt7r/7fa6/+e2+r/n97s/5zd6f+93+j/nN3p/5zc6/+Y2+z/vd3s/5bb7f+R2er/j9bp/53Y6v/V4O7/0eLv/6bg7f+d3O3/u9zu/53b7f+e2+n/odzp/7/g6v+b2+7/mtjs/5fW6/+83On/ltvs/5LY6v+Q1+r/m9zu/8/h7v/R4u7/ptzu/5zd7//B2+3/vtrs/6HZ6f+g3ev/wN3t/5fa6/+U2e7/ldft/7zb6/+X2+v/jtbr/5DX6/+a2+7/0OHt/9Hg7f+k3uz/ndvr/57Y6/+72uv/ndrs/57f7f+/3u7/k93w/5XZ7P+V2er/u9zq/5bX6/+N2ev/jtjr/57e6//S3+v/1N/q/53b6/+e2ev/ntrr/7vc6v+e3e7/nN3t/77g7/+W3Oz/ltzq/5ba6f+63Or/lNns/47Y7v+Q2ez/ndvs/9Ph7P+n3vD/0N3u/6fd7f+e2ur/utnq/53c7P+e3O//v93v/5Pc6/+V3ej/lNrp/7zb6/+X2u3/ktvr/5LW7P+a3e3/1uLu/9bi7v/P3+//pt3s/5za6/+82ur/ndrv/5/d7v++3+z/lt3o/5Xb7P+Y2+3/vd3v/5nb7v+R2Oz/k9Xt/6fe8P+n3vD/z+Dv/9Li7P+p3ur/ntzr/7zb7/+g3O//ntzs/8Lg7f+W3ev/l9zt/5bb7f++2+7/l9nq/5HW7f+K0+v/j9bs/5rd7f/S4u7/0uDt/6Xg7f+f2+3/vNvv/5/b7P+g2+v/w9zt/5Te7f+W3u//ktrt/77b6/+S2uz/ktrr/4zW6/+O2Oz/m93u/87f7v/U3uz/qN7t/57a7v+92ur/n9nr/5ze7P++4PD/ld7w/5fb7/+Y2e3/vdrs/57c7v+V2+r/j9rr/5Dc7f+a3O3/097s/9fg6v+p3ur/ntzs/7vb7P+c2+v/nN3t/8Pe6/+d3e7/mNnu/5fX7/+82+7/sd/s/5Xd7P+K2er/kdrq/6Te6//V4O7/1d7q/6De6/+b3ur/v97q/6Hc6f+d3e7/xdvr/53d7v+U1+7/ltfw/w==",jungleleaves:"////AABZIwYJkQr/////AASMBf////8A////AP///wD///8AAFgp/////wAAhQX/C5MN/////wAMlA3/////AABXJAYUnBX/AHUv/wBYKf8EmR39AGgw/wBdN/////8AAFYy/gBYKf8AdS//AHUv/wWOFf8AbRT/AF0S/QyUDf8QmBH/AHUv/wCAM/8AdS//AIYX/wB3MP8AaTj/////AABrO/8AdS//AIAz/wB1L/8AgDP/AGkb/wBdFP8BiQL/AFUu/wBYKf8AdS//AIAz/wKJE/8AZhf/AFAb/wBgKv8AWij/AHUv/wB1L/8AgDP/AHUv/wCAM/8AhBz/////AP///wAAZDT/AHoi/wOKFf8AeA3/AHEU/wBtFP8CiBL/AIAR/wB1L/8AgDP/AHUv/wCAM/8AdS//AIMK/wiSCf////8A////AABgK/8AdS//AHUv/wCAHf8AgQn/C5MM/wySDf////8AD5Ya/wCAM/8AdS//AIAz/w6UFP8VnRX/////AABhM/8AgDP/AHUv/wCAM/8AdS//////AAiRCv8Olhj/Bo0Q/wSKCP8Bhwb/AIYM/wCAM/////8AA4wU/////wAAgDP/AHUv/wCAM/8AdS//AHUv/wBzBv8Gjg3/AH8k/wB1Iv8AgAv/CpAP/wGKDf8AWCn/AHE1/wBYKv////8AAHUv/wCAM/8AdS//AIAz/wB1L/8AgxT/AIIT/wB1L/////8AAHMX/wBvFP8AXxj/AFsr/wBhN/////8AAH4H/wCAM/8AdS//AIAz/wBYK/8AYDL/AFgm/wB1L/8AgDP/AHUv/wBnFf8Aahz/AHUv/wB1L/////8A////AACJBv8AgDP/AHgS/wBdI/8AXzH/////AP///wAAgDP/AHUv/wB0Cv8AexD/AIAz/wB1L/8AgDP/AHUv/wBZMP////8AEJwU/xCVFP8AchX/AHUv/wBaLf////8AAFoa/wB2C/8Bhwj/AIAz/wB1L/8AgDP/AHUv/wB1L/////8A////AAWRBf////8AAHUv/wCAM/8AdS//AGAh/wBtH/8AiBP/AIUM/wB1L/8AgDP/AHUv/wCAM/8AdS//A4kH/wBcDf8Cigv/AIgF/wCADP8AdS//AIAz/wBXHP8AZC3/AGUv/wBYKf8AgDP/AHUv/wCAM/8AhQz/C5IP/xGXEP8AXxH/AHQS/wBkDv8NlQ7/E5sU/wCJFvr///8AAGE4/wBaNP8AWC//AIAz/wCGAf8AZRX/AIMJ/wmVCv8Jlwf/AGYU/wBuFf8AbRX/////AAaOB/////8AAF4y/v///wAARiX/////AAiQCf////8AAHgU/wBvD/////8ACZEK/w==",junglesapling:"AAQAAAYFAAAEAAIAAAcEAP79/QD59fUA////AP37/gD///8A/vv9AP///wD+/vwAAgIAAAECAAAFBQAABgICAAAAAAAAAAAABgMFAAACAAD49/0A////AP///wD5+PkA////AP7++wD9+v4A+v39AAAAAAAAAAAAAwIDAAAAAwAAAAAAAAAAAAIAAQAEAAIA////AP7+/QDz8fkA+/b9APv4+gD///8A+fv0AP7+/QAAAQAAAAAAAAUABQAAAAAAAQMCAAIAAAAFAgAAAAAAAP///wD///8A////APb7/QDz7/IA/P7+AP///wD///8AAAAAAAQCAwAAAAAAAAAAAAAABAAAAAAAAQIAAAECAwD///8A////AP///wD///8A/v37AP79+QD79vsA/v76AAAAAAAAAgIAAAAAAAAAAAAEBgIAAAMAAAAAAAACAAAA9/j9AP///wAAix3/AIwM/wB9J/////8A+/X9APn79gADAAAAAAAAAAMGAAAAAAAABAIAAAAABAAAAAAAAAkGAP///wAAfiX/AIYi/wCOC/8Ahij/AIsc//7++QD///8AAAAAAAIAAgAAAAAAAwMAAAAAAAAABAEAAwEBAAMDAAD///8A////AACFH/8AiBj/dGsS/////wAAfCj/////AAAAAAACAAAAAAACAAIAAAAAAAAAAAMBAAAAAwAAAAAA////AACFLP/79PwAb2UQ/29iDf8Aihv/AIUn/wCALf8AAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAACGIP95aA///fz+AHNlDv9yXwv/dGcR/wCNHP////8AAAAAAAAKAgAAAAAAAAABAAAAAAAEAgAAAwMAAAADAAD///8A/P76AHJiC/9uZg3/aGAH//r79AD++v4A/vv9AAACAAAAAAAAAgMBAAAAAAADAAAAAAAAAAAAAAAAAQAA+/z+AP///wD5/v4AbF8M/3VlD/////8A+/v+AP37/gAAAQMAAAACAAAAAAAAAAAAAQAAAAAAAAAAAAAABQQBAP78/gD9/voA/v39AG5iDP9sYgr//f7+AP7+/QD5+PcABAYEAAIAAAAAAAAAAAADAAAAAAAGBwIAAAICAAAAAAD///8A9PXwAP75/gB0bRf/dGIO//j3+AD///8A////AAIAAAAAAAEAAAAAAAAAAAADAAAAAAAAAAMEAAAAAQAA/f79AP79/gBrYQ7/cGUN/3JkD/91Zw7//f78APv+/QAAAAAAAgEAAAEBAAACBAQAAQMAAAAAAAADBwgAAAUCAPz09wB1YxH/dWAN/3BqE/9uWQn/cWUQ/3VtE//+/v0AAAMBAAEAAAAAAAAAAwAAAA==",jungletree:"e1kg/41rNP+CYCj/mHY//5NxOv97WSD/clIc/3lXHv97WSD/bU8b/3BRHP92VR7/eVce/3ZVHv92VR7/elgf/3pYH/92VR7/flwj/3tZIP99WyL/e1kg/3ZVHv97Vh//flEh/3pSHf90Rhv/c0Ia/3VGGv9+VyP/b0UZ/3NPHP91VB7/clIc/3tZIP90VB3/d1Ye/5p4Qf+Zd0D/g2Eo/5BuN/+AXiX/eVce/3RUHf99WyL/gV8m/35cI/98WiH/e1Uf/3dJG/96Uh3/d0gb/3hFGv96Shv/eFMd/3pZH/92VR7/dlUe/3lYHv9+XCP/kG42/4JgKP+Vczz/m3lC/3ZVHv92VR7/dFQd/3dWHv96WR//eVce/4JgJ/+AXiX/f10k/4JgJ/93Vh7/f10k/3dWHv92VR7/dlUe/3dVHv+jgUr/nHpD/4tpMf+ObDX/hWMr/517RP+HZS3/b1Ab/3BRHP92Uh3/b0MZ/3ZHG/98VB//glUl/4RfKP+JZy7/h2Us/3xaIf9qTRr/elgf/31bIv95Vx7/dlUe/3pYH/90VB3/cFEc/35cI/97WiD/fFoh/3tZIP93Vh7/eVce/3lXHv97ViD/d0cb/3tKHP9yTBv/dEkb/3lVHv93Vh7/g2Eo/6aETf+ph1D/l3U+/39dJf+IZi3/lXM8/4RiKv9+XCP/fVsi/3ZVHv93Vh7/gF4l/31bIv90VB3/d1Ye/3JSHP95Vx7/dlId/3ZHG/95SRv/eVQe/2xOG/9vUBv/elkf/3lXHv9/XST/m3lC/6qIUf+beUL/imgw/5VzPP+BXyb/f10k/39dJP97WSD/d1Ye/3ZVHv+GZCv/oX9I/4NhKP99WyL/elgf/3pYH/96WB//elgf/3pVHv93Rxv/e0oc/3tTHv9+USH/flki/3lXHv95Vx7/elgf/39dJP+Vczz/gF4l/35ZI/97Shz/e0oc/3tWIP93Vh7/f10k/3pYH/96WB//eVce/3RUHf+DYSj/o4FK/5x6Q/+TcTr/fVsi/3pYH/92VR7/dFQd/3dWHv96WB//eVce/3RUHf90VB3/elgf/3tZIP93Vh7/dlUe/3dWHv97WSD/dlUe/3lTHv9+Th//eUkb/3BNG/97WSD/nXtE/5h2P/9+XCT/fVki/3dHG/92RBr/d0gb/3VOHP90Rxr/ekkb/3xXIf97WSD/elgf/3xaIf96WB//d1Ye/3pYH/9/XST/fFsh/3pZH/95Vx7/d1Ye/3lXHv96WB//fFoh/3pYH/93Vh7/fFoh/49tNv+BXyb/d1Md/3tKHP90Rhv/d1Md/3lXHv98WiH/gV8m/4VjKv+XdT7/i2kw/5x6Q/+jgUr/qIZP/w==",jungletree_top:"e1kg/41rNP+CYCj/mHY//5NxOv97WSD/clIc/3lXHv97WSD/bU8b/3BRHP92VR7/eVce/3ZVHv92VR7/elgf/3pYH/92VR7/flwj/3tZIP/BuE7/vbZJ/7+3Sf++t0r/wbpN/8O8T/+/t0r/vLVI/3VGGv9+VyP/b0UZ/3NPHP91VB7/clIc/3tZIP++tUv/vrZJ/83HhP/GvX7/xsB9/83HhP/Qyob/zceE/763Sv/DulD/gV8m/35cI/98WiH/e1Uf/3dJG//AuEv/vLNJ/9DLhv/SzIj/n6Iv/6OnMv+kpjL/o6Yy/8rEgP/Iwn7/xr9S/7+4S/+Vczz/m3lC/3ZVHv/EvVD/wLhL/9DKhv/OyIX/qK05/6GkMP/NxoX/zciD/6WoNP+eoCz/xbx9/83Hg//CuU//u7NG/3dVHv+jgUr/u7NG/9DKh//JxH//oaQx/5+jL//OyYT/z8mG/8/Jhf/LxIP/pqo1/5qdKf/Mw4T/y8aB/8nBVP+JZy7/h2Us/722Sf/Ry4f/oKMv/5yfLP/KxYD/0MqH/83Hg//JwoH/xcB8/8vFgv+prTj/oKMv/8nDgP+/uEv/eVce/3lXHv++t0r/0MmI/52fK//Iwn//ysWA/8jBgP/Nx4T/0MqG/8a9fv/GwH3/zceE/5+iL//PyIf/wLlM/4RiKv9+XCP/w71P/8rEgf+gpC//zceE/8rEgP/Jw3//yMJ//8vFgf/GvX7/yMGA/8vCg/+jpjL/zcaF/7uzRv9vUBv/elkf/8O8T//Nx4T/pag1/5+jLv/Iwn7/zceD/83HhP/Qyob/xLt8/83Ghf+hpTH/qas3/8/Jhv/Buk3/oX9I/4NhKP/IwFP/z8qF/87IhP+kqDP/oqUy/8vFgv/PyYX/zciD/83HhP+anSn/oqUx/8rEgP/KxIH/wbpN/39dJP+Vczz/wLhL/7mvQ//Qyof/ysSB/6WqNf+lpzP/ysSB/83Ghf+hpDH/qKs3/83Ig//PyYb/wrtO/763Sv+TcTr/fVsi/3pYH//Gv1L/vbRK/8/Jhv/OyIX/n6Iv/6apNv+goS3/pKgz/87JhP/IwYD/vbZJ/722Sf97WSD/dlUe/3lTHv9+Th//eUkb/7+3Sv/BuE7/wrt5/83Hg//Jw4D/y8WC/8bAff/Fv3z/wrpN/7+2TP90Rxr/ekkb/3xXIf97WSD/elgf/3xaIf96WB//v7ZM/8W9UP/DvE//vrdK/8S7Uf/Iv1X/vbdJ/762Sf96WB//fFoh/3pYH/93Vh7/fFoh/49tNv+BXyb/d1Md/3tKHP90Rhv/d1Md/3lXHv98WiH/gV8m/4VjKv+XdT7/i2kw/5x6Q/+jgUr/qIZP/w==",junglewood:"lZk3/62qR/+bnTv/mJc5/5udO/+bnTv/m507/5udO/+UmDr/m507/3+AT/+bnD//X1YY/5udO/9/gE//oqA+/5qfP/+bnTv/m507/66pR/+lqUj/oqxK/5WYNf+dnDr/mJY1/62xSv+XlTb/lJc5/2VXHv+bnTv/m507/5udO/9fVhj/VVAU/2VdHv9gXBv/Zl8b/19WGP9fVhj/Ylwe/2BYF/9pXh7/X1YY/2RYGf9fVhj/WE8R/19WGP9cUxP/m54//5qZN/+XmDP/jpI0/2JaIP+Ymjj/pqU+/5udO/+bnTv/n588/5udO/+bnTv/o6E9/5udO/+fnzz/mpo3/5udO/+bnTv/f4BP/5udO/9eVRb/n6E7/3+AT/+bnTv/kpc7/5udO/+bmzj/m507/5mfP/+kpD//nZg1/6enRf+bnTv/oZ49/5GWNv+kpUH/X1YY/5qZO/+enzr/lZk7/5+jPf+bnTv/mJk1/5WVNP+cljj/m507/5CTOf+XmTX/WVQU/2BbFf9fWRz/Yloa/1xYFP9jWxf/XlUW/2VdGv9fVhj/XVQW/19WGP9ZWA//YVoZ/1lUFP9iWRj/XFQU/6OgO/+amDr/l5g4/5udO/+koj7/m507/5udO/+cmjr/lZAy/5yfOP9eWBD/nqFD/5KXM/+VlzP/m507/5udO/+bnTv/m507/42MMP+XlzX/jpc1/5udO/+eoTr/m507/3+AT/+WlzD/V00S/5udO/9/gE//pqlC/5eYOP+Ulzb/m507/5iUNv+koEP/nZ46/5udO/+Ulzb/kpIv/5+fPP+fnzz/lZk7/2NcG/+jpkP/m507/5udO/+VlDL/m507/2NbGf9fVhj/YlYY/19WGP9fVhj/X1YY/1tTEP9gXhr/X1YY/1lPE/9cUhf/X1YY/19WGP9fVhj/X1YY/1pYD/+Pkjb/m507/5udO/+bnTv/m507/5udO/9fVhj/lJc2/5udO/+bnTv/m507/5OWNv+XlzT/m507/5udO/+bnTv/mJk0/5udO/+doD//oaI+/3+AT/+amzr/XlAV/5udO/9/gE//mJs7/5GXOP+bnDj/m507/5udO/+amzr/n503/6CiPv+Ulzn/n588/5WRNv+bnTv/oaZA/2JaGP+bnTv/lJc6/5udO/+bnTv/m507/6+vTf+bnTv/m507/5udO/9fVhj/X1YY/2JYGP9mYxr/X1YY/19aGP9cVxj/X1YY/1xVEv9fVhj/WlgW/19WGP9iWhv/ZVwX/2FZF/9aVxT/nJ0//6GgPf+Vljr/l5g6/5udO/+bnTv/j5Ax/5aWNf+cmzn/kJY0/5qeNv+bnTv/X1YY/5GXNv+YmTX/l5g1/w==",ladder_wood:"jW9C/5ByRf+Rc0b/kHJF/5ByRf+SdEf/kHJF/5ByRf+Udkn/kXNG/5N1SP+PcUT/kHJF/5ByRf+MbkH/lHZJ/5Z4S//funj/3bh2/9m0cv/ZtHL/27Z0/924dv/duHb/3Ld1/9m0cv/XsnD/2rVz/9u2dP/XsnD/3Ld1/41vQv+OcEP/i21A/41vQv+Vd0r/l3lM/5J0R/+PcUT/jW9C/5Z4S/+Rc0b/jG5B/5V3Sv+QckX/j3FE/49xRP+WeEv/AAAAAI5wQ/++nWP/jW9C/wICAgAFBQUABgYGAAMDAwAAAAAAAwMDAAAAAAABAQEAkXNG/8Wkav+Rc0b/AAAAAJFzRv+Rc0b/jnBD/5ByRf+Vd0r/knRH/5ByRf+PcUT/kHJF/5N1SP+OcEP/jnBD/5ByRf+OcEP/jW9C/45wQ/+QckX/4Lt5/9eycP/btnT/1rFv/9y3df/Ys3H/1rFv/9u2dP/atXP/1rFv/9izcf/Ys3H/3bh2/9Gsav+LbUD/knRH/45wQ/+XeUz/j3FE/45wQ/+Udkn/kXNG/5FzRv+PcUT/jnBD/5J0R/+TdUj/jG5B/5V3Sv+XeUz/jnBD/wEBAQCSdEf/wqFn/45wQ/8AAAAAAAAAAAAAAAACAgIABAQEAAAAAAAAAAAABAQEAI9xRP/Domj/knRH/wEBAQCSdEf/k3VI/45wQ/+MbkH/i21A/5R2Sf+TdUj/jnBD/49xRP+TdUj/lHZJ/5N1SP+XeUz/jnBD/45wQ/+SdEf/kXNG/9+6eP/XsnD/0q1r/9axb//duHb/1bBu/9+6eP/euXf/3Ld1/9izcf/atXP/3bh2/9y3df/euXf/kHJF/5d5TP+QckX/lHZJ/5R2Sf+OcEP/jnBD/5R2Sf+KbD//kHJF/5N1SP+QckX/kHJF/5J0R/+QckX/j3FE/5FzRv8CAgIAjG5B/8GgZv+Rc0b/AwMDAAAAAAACAgIAAQEBAAEBAQAAAAAAAQEBAAMDAwCPcUT/vp1j/49xRP8AAAAAj3FE/5J0R/+OcEP/lHZJ/5J0R/+Rc0b/lHZJ/5FzRv+Vd0r/l3lM/5R2Sf+SdEf/kXNG/49xRP+XeUz/knRH/49xRP/btnT/1rFv/9y3df/Ys3H/37p4/965d//duHb/4r17/924dv/gu3n/3Ld1/+G8ev/euXf/3Ld1/5R2Sf+TdUj/jnBD/41vQv+TdUj/jG5B/5N1SP+TdUj/knRH/5FzRv+Udkn/k3VI/4xuQf+Vd0r/kXNG/5FzRv+PcUT/AgICAI1vQv/Eo2n/kHJF/wAAAAACAgIAAgICAAAAAAACAgIAAwMDAAAAAAAAAAAAlHZJ/7+eZP+Rc0b/BgYGAA==",lava:"uDMM/7s5DP+5Ngf/vDwL/8pBEP/YRxP/50cT/+1JGf/mRhv/1kYe/8dGIf/CPxb/w0EV/8RGGP/CQhb/vj8U/7g8Cv+2Mgb/uDoG/75ABf/USAn/3kcM/+tLE//vSxf/6EcZ/99EG//IRR7/w0AX/8RBE//GRRH/xEQT/8REFf+2Mgb/xUsC/+1WAP/0WQD/6EsA/+lOAP/uVQz/7lAS/+hGE//ZQxb/2kca/+hqFP/aXQX/y0wH/8dHD//HSBX/zFIK/+ZXAP/vXgD/9GwA//eTAP/zbgD/8mEA/+1RCP/bRA//0kEU/9dLGf/jYw7/6XEB/+ptAP/xYwz/yU0T/9NWC//sWwH/8mIA//OZAP/4pwD/+4sA//R+AP/xVgT/2kgP/9NFF//OShf/31gJ/+dtA//scAP/71UJ/+9PD//PUA3/7FsB//NoAP/ynwD/+ZoA//iOAP/1iAD/8VgC/+xQEf/hSxr/0U0f/99NDP/mYgj/6l4I/+pKC//nSA7/xkkQ/91SAv/rWwD/8o8A//OZAP/0hwD/8V0A/+9NBf/sSw//71Ac/+dLG//mShf/6lUS/+BDEf/bQhH/4kMQ/7xBEv/KSxH/7VcA//RiAP/1cgD/9GMA//JaCP/0UhL/9U0X/+tJFf/tTRj/7k4Y/85IGf/QQhT/zEES/81AE//tQRj/60US//BVDv/0XgH/92oC//NdA//1WBX/9FAX//FMFf/yUBP/8lQT//JVFf/fVBn/vTgM/8Q9Ef/HPxL/60QX//FMGf/yURT/9FoO//NTB//3XRT/7EwX/+tIF//uShT/8l8P//NlAP/ziwD/8FsA/+NaFv++OQ3/xEES//BNHP/wTBj/8EwV/+1JEv/yTBT/tzwY/946GP/nQhr/8k4X//JsC//zhwD/9JoA/++OAP/tUgD/yUYP/8FCD//tRxn/7UoZ/+xIFf/sRxX/5z4V/7w6GP+8Ohn/wUAa/8BKF//0agb/9aAA//ORAP/vjgD/6UgA/+ZHBP/oQg//5EQa/99EF//rRhj/4EAW/8RBGP+/Phr/vT0a/7w4Ff++PxP/7WUJ//FmAP/0kAD/8mUA//JVAP/4Wxn/6UYQ/9VDGP/NQBj/0zgW/9w8F//DQBr/wEAa/7w8GP+9Pxn/vDsS/7tEEP/sVQD/8V0A//VcAP/2XRX/9FIV//FNFv+8OhP/tjYV/7c1Gf+7Oh7/uzwd/7s6Fv+7PRb/ujoX/71AHP+2OA//604B//FZAP/yWwX/7FEN/+tLE//sRhP/uTgS/7g2Ff+1NR7/uTkg/7g5Hv+6ORX/uTgU/7s7Gf+2Nxj/tkAg/7U7Gv/EVhz/wkMM/+ZGDv/oRhH/6UUS/w==",leaves:"5f/wABt3M/8hgRr/OYcg///5/gDe/+EAIYEa/yRzLv/8/88AF2sU/xdrFP/q//8A9//+ACiCI/8wggD/EJQP/+H5+wAhgRr/F2sU/xdrFP8lkgX/F2sU/xdrFP8hgRr/4f/0ABOcCP8fgBD/FZcW/xKIIv8LgC3/IYEa///07QAAfhj/F2sU/xdrFP8ZmBT/C5ca/xCMRf8XaxT/F2sU/0FvAP8qlib/IYEa/+//5AA3eAD/IYEa/xdrFP8XaxT/89r/ACCOHP8iiTf/JogY/yGBGv8njh//FY4i//73/QAAjQP/F2sU/xdrFP8hgRr/MIgA/xdrFP8XaxT/GqEZ/zRzBv8hgRr/DIU6/yGBGv8XaxT/F2sU/wmLCv8cfiX/IYEa//r2/wAXaxT/F2sU/yyTCv/l//QAJ4ZW///X/AAXaxT/F2sU/yGBGv8XaxT/F2sU/wyIIf8mcCL/IYEa/xdrFP8XaxT/AJsK/xGQCf/7//8AIYEa/xGLIP//4uAA6v/zABdrFP8XaxT/H5kh///y/QAhgRr/+vz5ABdrFP8XaxT/4v//ABaPCv/l7+8AIYEa/xdrFP8XaxT/IYUT/x6iAP//7fAAEZI1/xqJK/8hgRr/F2sU/xdrFP8RgB7/I5QW/yGBGv9Kehb/Co4i/xdrFP8XaxT/CZYA////6wDz7eAA1f7/ABGRHf8JhCv/F2sU/xdrFP8eeCD//9/lABdrFP8XaxT/IYEa/xCCE/8SgSD/6P/xADt8E//w//wAGXQl/yGBGv//+OIADbAK/yN/Bf8PhCP/9f/XAA+DGv///tMAF2sU/xdrFP8cnw7/9/LsACBxMf8hgRr/F341/xdrFP8XaxT/IYEa//n/7AAfdi//IYEa/wB/K/8Vihv/CI4J/xuMO///8OYAEYQP/yGGDP8XaxT/F2sU/yGBGv//7NUAF2sU/xdrFP8BhRb/IYEa/xdrFP8XaxT/QnIg/yGBGv8NkQP/OH4r///u/wAhgRr/EX0z/xdrFP8XaxT/F4AO/xqhAP8kkRf/G5wI/xdrFP8XaxT/7uT/ACGBGv8XaxT/F2sU/xmHJv8hgRr/F2sU/xdrFP/v/P8AGogl///u/wAhgRr///j7AACcGf8edy7/IYEa//z/7wAXaxT/F2sU/yWRGv8TmRD/F2sU/xdrFP8gdy3/IYEa//3//wAhgRr/F2sU/xdrFP88iwP/F2sU/xdrFP8hgRr/BpQa/xpyNf8fhiz/IYEa/x+CHf9Efh3/F2sU/xdrFP8hgRr/F2sU/xdrFP8Rbhf///3/AP/05AAXaxT/F2sU///o6wAhlQj/IYEa/xdrFP8XaxT/CpUk////9AAXaxT/F2sU/w==",mineral_coal:"/f39AP39/QD5+fkA+/v7APr6+gD7+/sA+vr6AP///wD8/PwA////APv7+wD///8A////AP///wD///8A+vr6APz8/ADPyAEAzMUAAPn5+QD///8A////AP7+/gDRygMAysMAAP///wDMxQAA0MkCAMzFAADLxAAA+fn5AP39/QD///8AzscAAM/IAQD///8A9/f3AP///wD///8A0MkCANHKAwD///8A+fn5AP///wAzMzP/+/v7AP///wD///8A////AMzFAAA1NTX/+Pj4AP///wDPyAEANDQ0/zAwMP8wMDD/////AP///wA1NTX/MTEx/zExMf////8A/Pz8AP///wD///8A/v7+AP39/QD5+fkAMzMz/zQ0NP8yMjL/LCws//z8/AAzMzP/NDQ0/zQ0NP////8A/v7+AP///wD///8A+fn5AP///wD///8ANTU1/zMzM/80NDT/NDQ0/////wD5+fkA/Pz8ADMzM/8wMDD//v7+AP///wD///8A////AP///wD///8A/v7+APn5+QA3Nzf/////AP///wAyMjL/MTEx/y8vL/////8A/v7+APz8/AD///8A0MkCAP///wD///8ANjY2/////wD///8A////AP///wAzMzP/MDAw/zQ0NP84ODj/MTEx/////wA4ODj//v7+AMjBAAD+/v4A////ADY2Nv8zMzP/Nzc3/////wD///8ALS0t//z8/AD+/v4AMTEx/////wD8/PwA////AP///wDKwwAA////AP///wAyMjL/NTU1//39/QD///8A/f39AP///wD///8A////AP///wD+/v4A////AP///wD8/PwAzscAAP///wD7+/sA/f39AP///wD6+voA////AP///wD///8A////ADExMf8zMzP/Li4u/zg4OP////8A////AMvEAAD9/f0A/f39APv7+wAzMzP/MzMz/zIyMv80NDT/+/v7AP7+/gAyMjL/MjIy/y0tLf////8A+fn5AP39/QDPyAEA+vr6AP39/QD///8ANTU1/zU1Nf80NDT/MTEx/zAwMP/+/v4A/Pz8ADAwMP8xMTH//v7+AP7+/gD9/f0A/f39APf39wDLxAAA////AP7+/gD///8AMzMz/zQ0NP/6+voA+vr6APz8/AD8/PwA////AP///wD///8A0ssEAPj4+AD///8A0MkCAP///wD8/PwA+/v7AP7+/gD///8A////ADQ0NP/QyQIA/v7+AP///wDUzQYAzMUAAMvEAAD+/v4A////APv7+wD9/f0A////AP///wD///8A////AP///wD8/PwA+fn5APz8/AD7+/sA/Pz8AP///wD///8A////AA==",mineral_copper:"euf4AHrn+AB65/gAeuf4AHrn+AB65/gAeuf4AP///wD///8Aeuf4AHrn+AB65/gAeuf4AHrn+AB65/gAeuf4AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDxqVX/8alV//GpVf////8A////AP///wD///8A////AP///wD///8A8alV//GpVf////8A////AN2kY//dpGP/3aRj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDxqVX/8alV//GpVf/xqVX/////AP///wD///8A////AP///wDxqVX/8alV//GpVf/xqVX/////AP///wDdpGP/3aRj/92kY/////8A////AP///wD///8A////AP///wD///8A////AP///wDdpGP/3aRj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDxqVX/8alV//GpVf////8A////AP///wD///8A////AP///wD///8A8alV//GpVf/xqVX/8alV/////wD///8A////AP///wDdpGP/3aRj/92kY/////8A////AP///wD///8A////AP///wD///8A3aRj/92kY//dpGP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHrn+AB65/gAeuf4AHrn+AB65/gA////AP///wD///8A////AP///wD///8A////APGpVf/xqVX/////AP///wD///8A////AP///wD///8A////APGpVf/xqVX/8alV/////wD///8A3aRj/92kY//dpGP/////AP///wD///8A////APGpVf/xqVX/8alV/////wB65/gAeuf4AHrn+AD///8A8alV//GpVf/xqVX/8alV//GpVf/xqVX/////AP///wD///8A3aRj/////wD///8Aeuf4AHrn+AB65/gA////AP///wDdpGP/3aRj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB65/gAeuf4AHrn+AB65/gAeuf4AHrn+AD///8Aeuf4AHrn+AB65/gAeuf4AHrn+AB65/gAeuf4AHrn+AD///8A////AP///wD///8A////AP///wD///8A////AA==",mineral_diamond:"/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8ALTo9P+06PT//Pz8//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P9s2/f/bNv3/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwAtOj0/7To9P/8/Pz//Pz8APz8/AD8/PwAXsDY/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwAXsDY/2zb9/9s2/f/bNv3/17A2P/8/PwA/Pz8APz8/ABewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj/bNv3/17A2P/8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P/8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AC06PT/tOj0//z8/P/8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj/bNv3/2zb9/9s2/f/XsDY//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P9s2/f/XsDY//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AC06PT/tOj0/7To9P+06PT//Pz8//z8/AD8/PwAXsDY//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj/bNv3/2zb9/9s2/f/bNv3/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P9s2/f/bNv3/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwAXsDY/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AA==",mineral_gold:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AOncJP/p3CT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDp3CT/zsAA/+ncJP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AkIkA/87AAP/OwAD/6dwk/////wD///8A////AP///wD///8A////AP///wD///8AkIkA/+ncJP/p3CT/////AP///wCQiQD/zsAA/+ncJP////8A////AOncJP/OwAD/////AP///wD///8A////AJCJAP/OwAD/zsAA/+ncJP////8AkIkA/87AAP+QiQD/////AOncJP/OwAD/zsAA/87AAP////8A////AP///wD///8AkIkA/87AAP/OwAD/6dwk/////wCQiQD/////AP///wDp3CT/zsAA/87AAP+QiQD/////AP///wD///8A////AP///wCQiQD/zsAA/+ncJP////8A////AP///wDp3CT/zsAA/87AAP+QiQD/////AP///wD///8A////AP///wD///8A////AJCJAP+QiQD/////AP///wD///8AkIkA/87AAP+QiQD/6+vrAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDp3CT/////AP///wCQiQD/6+vrAP///wD///8A////AP///wD///8A6+vrAP///wDp3CT/////AP///wDp3CT/zsAA/+ncJP////8A////AP///wDp3CT/6dwk/+vr6wD///8A////AOvr6wDp3CT/zsAA/+ncJP/r6+sAkIkA/5CJAP+QiQD/6dwk/////wDp3CT/zsAA/5CJAP/r6+sA////AP///wDr6+sAkIkA/5CJAP////8A6+vrAOvr6wDr6+sA////AP///wDp3CT/zsAA/87AAP+QiQD/6+vrAP///wD///8A////AP///wD///8A6+vrAOvr6wDr6+sA6+vrAP///wD///8A////AJCJAP+QiQD/////AOvr6wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",mineral_iron:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBoaGj/aGho/2hoaP////8A////AP///wD///8A////AP///wD///8A////AGhoaP9oaGj/////AP///wBoaGj/y8vL/+vr6//r6+v/aGho/////wD///8A////AP///wD///8A////AGhoaP/Ly8v/6+vr/2hoaP////8AaGho/8vLy//Ly8v/6+vr/2hoaP9oaGj/////AP///wD///8A////AP///wD///8AaGho/2hoaP////8A////AP///wBoaGj/aGho/2hoaP9oaGj/6+vr/2hoaP////8A////AP///wD///8A////AP///wD///8AaGho/2hoaP////8A////AP///wD///8A////AGhoaP////8A////AP///wD///8A////AP///wD///8AaGho/+vr6//Ly8v/aGho/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AGhoaP/Ly8v/6+vr/2hoaP////8A////AGhoaP////8A////AP///wD///8A////AP///wD///8A////ANqSPgDakj4AaGho/2hoaP////8A////AGhoaP/r6+v/aGho/////wD///8A////AP///wD///8A////AP///wD///8AaGho/////wD///8A////AP///wBoaGj/y8vL/2hoaP////8A////AP///wD///8A////AP///wD///8AaGho/+vr6/9oaGj/////AP///wD///8AaGho/+vr6/9oaGj/////AP///wD///8A////AP///wD///8A////AP///wBoaGj/////AP///wD///8A////AP///wBoaGj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",mossycobble:"YmJh/1RjW/8dolv/EqZX/x+VS/9RZVf/XFxb/19fXv+AgID/d3d4/1NcV/9AmmP/fI2D/1pbW/9XV1f/eXl5/4mKiv+Jion/Tm1c/xeaVf8oomH/NZ9Z/3eIfv+LjIv/VlVV/1hYWP9/gH7/bX10/zuTX/9/j4X/WGBb/1laWP92g3z/hY+I/1tdW/91hnz/b4B2/26AdP80jFv/dH14/4uLi/9aWVn/e3p6/3x+ff9PaFj/KYdM/yuCSf9zhHr/M5xj/zqXZP+Ei4j/YGBg/319fv9zf3j/I4ZK/1RfWP9cXFz/V1dX/3CBeP9KaVf/Q6di/4SWiv99jYP/MIxb/3N+eP9xfHX/gYyG/1lZWf9XWFj/VGVY/ziUYP+KlY7/Xl9e/0phVf8YnFb/D6RV/2GGcP93eHj/kpKQ/1RdWv9+fn7/g4yI/yyLWP9KaFj/dJaA/y2KPP8wlVT/b3ly/4WNiP8jhEr/FZxU/xWdVP85l17/U2Ra/1laWP9bXFz/Xl5e/1VWVv9wj3//E6hY/wunU/8Vqlb/LYpW/25+dP95e3r/UmJY/zeXXf8wl1b/I5JQ/zuVZf+CkYf/i4yL/1hYWP+AgID/cYJ5/x6jXP8bolr/Y5d7/ymETP8phVD/UmNZ/3F8dv9yfHb/hI+I/1dlXf96ioH/OpBW/3CDeP9cZ1//eoN7/3WAeP9yhHr/e5KG/yaCWf9RZFr/TV9U/zWSXf80nFn/fIyD/1dZVv9RX1j/enx5/3CAd/8kjVr/OJ9Y/zaER/8uiUz/b351/05YU/85lmb/g46I/4yNjP9WYVr/T2BW/yeBUf9Ca1T/Jp5e/2SBcv9YWVj/f5GI/3N+dv+DjYb/VmVa/zSDU/9SaFv/NYhe/3V9ev94eHn/iIeI/5GRkP9xjn7/D6FR/w+hVP8dlVX/ZoJz/zyGX/93dnf/XFtb/1dXV/+BkYb/Ln1L/25+c/9yhHr/a3x0/3uFf/96enn/dY2A/xGeU/8/dFf/MZFV/zWaXP9uf3b/YWFh/19eX/+Qj4//dH93/yWGRf9Fclj/HqFb/ySeXP8zk1b/WWJd/1xfXP9rj3v/PaZs/1ptYv90fXf/fHx7/4+Qj/9YWVj/cnt1/0xeU/85nFz/F6hY/xWcVP8ijEf/TF1T/19gX/96hX7/M5JV/3CCd/+Njoz/Wlpa/15dXf9+fn7/hIyG/yiPUf85kmT/b4N2/2aGcv89n1j/UWNW/4iIh/9WVVX/VWFb/zGSYP92gXv/So1j/0J+XP+Liov/fHx8/4qKif9TZlv/J4NU/255dP97fHv/VV1X/3h6eP92dXb/j46O/3uFgP8kgEr/QYBd/15fXf95enn/f35+/w==",obsidian:"DhIk/wsPI/8KEzn/GyA6/w4UJ/8SFyn/Dxg9/w0QJP8QEyb/DBMm/w4VKf8RFSf/FRs1/xIZKf8RFyj/DBAj/xEXKv8OFif/CxAm/xIbP/8NEyf/ERYp/w0XO/8XHTX/Ehkq/xAVKf8RFSn/FBgo/w4WPP8YHzf/FBkq/w0QJP8aIzv/DREk/w4TJv8OEiP/DREl/xQaLP8PEiX/DBY8/wwVO/8LECP/DhEl/wwUJf8PEij/DBM7/xohPP8MEiX/FB1D/xYYMv8QFCb/ERo//w0TJ/8RFyn/DREl/wwRJ/8LDiL/ERUo/w0TKP8NFDv/FRop/xAUKP8PFSb/DRMk/xAWJ/8PGTz/HyY//wsWO/8VGTT/DBEl/wsRJf8SGSr/DRIk/wsMIf8QFCj/DhY8/xceNf8NFCb/EBkp/wcLH/8LECP/DRIl/w4RJf8KDSH/EBo//xoeOf8PFin/DA8j/w8WJ/8OEib/DBEk/w0SJv8PGD3/Dhc+/w8UJ/8OEyX/CBAj/xEWJ/8FCh//EBUn/w0UJv8RGz//ERY+/w0QI/8QGj//DRAk/woPI/8REyf/DhMm/w8WJv8WGSz/FBor/xEWKP8QFCr/DhQo/xcdOP8KDSP/DhIm/xAVKf8PFSn/DhMm/xAYPP8NESX/CREl/xQYKf8LECL/CQ8i/xIYKv8QFSn/DBIn/xIXKf8UHkH/Fxw1/wsPIv8PFSb/EBco/xAVJv8LDiP/Dg4l/xAVKP8YGzb/DA8i/w8UJv8NESb/Ehkr/xUeQv8RFSj/DRQm/wYPN/8VGjb/DxQo/wwQIv8QGCf/Ehs//xAWKP8PFCb/Exs//xkfOf8KDyP/CxAi/xEXKf8SHD3/GyE6/w4TJf8PFSb/ERUn/w8VJ/8RFyr/Cgwi/wkQN/8WGzb/DRQn/wsSJv8TGT//HCI7/w4TJv8HDCD/CxIl/w0VOv8LFTr/Exgq/wkPIv8OEyf/DBIl/w8VKP8NEib/DRc+/xcfOv8PFSb/FBkr/xAWJv8TGCj/Ehgq/w0RJP8LDyT/DhQm/w0RJP8LFDn/Cw0i/woOI/8PFSf/DhQo/w4TJf8MFTv/EBg+/xEVKf8WGjX/EBUn/w4UJf8VGjX/CQwj/xEVJ/8OEyX/Eh5A/xQdNv8LESP/EBco/xAXKP8XHjf/DA8k/xMZLP8OEyj/DBU6/xYaM/8KDCH/EBs+/xYeOP8PEyb/CxEk/xEXKf8UGz//GB86/w4SJP8PFCj/Dxc8/xofOv8SFSn/ERco/w4TI/8NFDr/ERUp/w4TJv8QGT7/GB43/w4SJf8QFSf/CQ4h/wwUOf8NGDv/DxQm/wwRJP8MFDn/GB45/xATJ/8JDCD/DREm/w==",paper:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8//////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8///////8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8//////////////////z8/P/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8/////////////////////////////Pz8//////wD///8A////AP///wD///8A////AP///wD///8APz8//////////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8APz8//////////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8APz8//////////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8APz8//9PT0////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wA/Pz//09PT/////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AD8/P//T09P//////9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8//9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wA/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",pine_needles:"2NfkAABxSv/u+vAA/f3vAABhRP/X6eUA5fDsAABjRv/0+/sAAFg1/wBCG/8AgUb/5ub0AABfRP/47PgAAGhM/wBcSf/58PYAADse/wB7Rv8Aa07/AG0y/wAwFP8AQCT/AGhP/+jy5gAAaEn/AHhY/wBgOv////8AAG48//n9/QD9+v0AAF4+/+La5wAAQy//AGo8/wAvGP8AWCD/AD8n/wBhMv8AQy7/ADod/wBPNv8APSf/AE8v//j9/AAAQ0r/AFos/wA/Lf8Ab0b/AFk+/wA8Jv8AUy3/AF0+/wB5T/8APSH/AGk1/wBhVP8ANSb/AGM7//397gAAfUL/////AABGHP8AdTb/+OzxAABoRv8AYCL/AGxD//v98wAAZCL/AGM7/wA2MP8AUy3/AFMs/wA0Hv8ALB7/AGdG//v39ADu6/YAADch/wB+Qv8Abl7/ACYa/wBhQ/8AWC3/AD4e/wBTMf8AY0D/AFgs/////wAAUz//AGY5/wA8KP8AZj7/AFkv/wA/Lf8ANRr/////AABTLP8ASjP/AE0s/wB+Yf8ANCv/AEQt/wB2S/8AYTf/AFoz/wBPKv8AaUL/9uj2AP///wAAPiP/ADge/wBLO/8AdFz/AFxG/wBTLf8AVD//AG5M//v1+wAAaz3/ADoj/wBnU/8Aekr/ADks/wBxP/8AOC7/3dDlAABZMv8Ac0H/AFwt/wBcL/8Abj3/AFo2//rz9wAAVTr/AFkv/wCCRv8AWzr/AEEu/wBXQf/7+PAA2tfdAABeQP/47uoAAFs7/wA4Ff8AcVj/AF8x/wBrSf8AUzH/ADwm/wBTOf8AVzT/AF40/wA8JP8ANxr/AGtG/wBdOv/o4eYAAGU8/wBPKf8AUz7/AGQ0/wBWMP8AOSP/AHZL/wBKJP/o3t0AAHc9/wBXOP8AdVn/AEch/wBPPv/26OwAAE0y/wA6Iv8AWkf/AFxA/wA9If8AWUn/AGZG/wB2PP/1+/cAAFQz/+n59wAATTX/ADks/wBgLP/9/fgAAGRQ/9fd5wAAOif/AEs7//38/QAAX03/AFEv/wB0Rf8AVTT/AE49/wBdO/8APjn/ADIk/wB2Wf8ASBz/3eHxAPjt+AAAVCb/AF0p/wAsH/8AVD//AEYo/wBjPv8AWz7/ADMl/wBhUP8ALR//AHVJ/wA3I/8ASDT/ADYe/wBcTf8AYVf/6uP0AAAxIP8AZT3/+f34AABkS/8ARjX/9u/xAAB6Pf8AOiT/AIFE/wBEIv8ASx7/AEAj/wBoSP////8A+Ov4AABpNf/e7PMA9PTzAABfSv8AWzv/9/39AABtKv/9/fwAAGg6/wBpNP8AaUT/9OD0AABOPf/l4/MAAGY4/w==",pine_sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgoKAAAAAAAAAAAAAAAAAAMDAwAAAAAAGBgYAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAURn/AgICAA0NDQAHBwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDw8ABAQEAAUFBQAAAAAABF4i/wAAAAAHBwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYGBgAAAAAAAAAAAANhIf8AWR3/BQUFAAMDAwAHBwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsLCwAAAAAABQUFAABZFf8DXR//CWIb/woKCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFBQUACQkJAAAAAAAKaib/AFMX/wBIEv8AWRT/AAAAAAUFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVhr/BmAl/wNfIP8Uczb/C3Eo/wBgFP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKCgABAQEAAFcV/wBXFP8FYx7/AFYa/wBbG/8NaC7/FRUVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAaSoA/3AwBP8CAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4xAv91KwD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",pine_tree:"YTAi/14tH/9sNyj/Xy4g/18uIP9gLyH/YzIk/2EwIv9rOCn/YTAi/14tH/9jMiT/cj0u/18uIP9gLyH/bDco/1wrHf9fLiD/cz4v/18uIP9yPS7/YzIk/14tH/9gLyH/aTYn/10sHv9gLyH/Xy4g/18uIP9iMSP/bjkq/2EwIv9eLR//XSwe/204Kf9eLR//cTwt/2EwIv94QzP/YC8h/2k2J/9gLyH/YzIk/2IxI/9hMCL/Xy4g/3I9Lv9kMyX/YC8h/10sHv9cKx3/bjkq/14tH/9hMCL/ajco/14tH/9rOCn/XSwe/2QzJf9yPS7/YjEj/245Kv9fLiD/Xy4g/18uIP9fLiD/XCsd/3I9Lv9gLyH/XCsd/2o3KP9eLR//azgp/2IxI/9eLR//cz4v/18uIP9xPC3/YjEj/2EwIv9hMCL/Xy4g/2IxI/92QTH/YTAi/18uIP9fLiD/cTwt/2EwIv9eLR//ajYo/247LP9eLR//ajco/2k2J/9gLyH/YjEj/2EwIv9cKx3/bDkq/2Y1J/9hMCL/YTAi/2czJf9eLR//aTUn/2AvIf9qNyj/YTAi/2AvIf9hMCL/YC8h/2EwIv91QDD/YC8h/2IxI/9eLR//aDQm/14tH/9mMiT/Xy4g/2o2KP9pNSf/aTYn/2EwIv9uOyz/Xy4g/2AvIf9dLB7/aTYn/2AvIf9fLiD/Xy4g/2czJf9rNyn/YjEj/2g0Jv9fLiD/ZjIk/18uIP9hMCL/aTYn/2AvIf9gLyH/XCsd/3E8LP9gLyH/YTAi/2IxI/9hMCL/bzor/2MyJP9nMyX/Xi0f/14tH/9kMyX/YC8h/2o3KP9sOSr/YC8h/2AvIf9iMSP/aTYn/14tH/9cKx3/YTAi/3A7LP9iMSP/cTwt/2g0Jv9gLyH/YC8h/2o3KP9iMSP/Xi0f/2o3KP9iMSP/YC8h/286K/9gLyH/XSwe/2IxI/9pNif/YC8h/2IxI/9iMSP/YC8h/18uIP9iMSP/Xy4g/2AvIf9cKx3/bDco/2MyJP9vOiv/YC8h/2IxI/9rOCn/aDUm/10sHv9gLyH/YjEj/2o3KP9gLyH/YC8h/14tH/9fLiD/cj0u/3VAMf9eLR//Xi0f/14tH/9gLyH/bTor/14tH/9jMiT/YC8h/2AvIf9qNyj/bjkq/2AvIf9fLiD/YTAi/3I9Lv9eLR//bDco/2IxI/9hMCL/YTAi/18uIP9mMyT/YC8h/2AvIf9mMyT/Xi0f/3VAMP9gLyH/YjEj/2EwIv9gLyH/YC8h/3I9Lv9eLR//bzor/2AvIf9fLiD/Wyoc/18uIP9hMCL/YjEj/14tH/9yPS7/Xi0f/2QzJf9yPS7/Xi0f/w==",pine_tree_top:"Xish/1woIP9gLiH/YC0g/2AtIP9jLh//ZC8j/2E2Jf9iLB3/ZTUm/2AxIf9hJyD/ZTIk/2gvJP9xOir/XSkd/2YyJv9eLB3/aDko/10yHf9kUS7/ZlIv/2tVNv9eSSv/X0st/1xLKv9aSCb/ZVE0/2o0JP9lJRv/Yi4g/2IyIf9mMST/YzMj/2s7Lv9kUC3/YFAu/5R2Tf+Tdk3/l35R/5d4TP+Vf1P/mH1Q/2dTLf9qWDT/YjUn/2ErG/9dNCD/ajAl/2cxJ/9hSyr/Y00n/5Z8T/+dgVL/Z1cz/2VOK/9iTCz/aU4v/490TP+YelD/alcu/2RTL/9qNiX/ZS8k/2QzJf9lUy3/Y1Av/493S/+Ze1P/a1gz/2NRLv+XgFD/kXVN/2RQLf9rVTD/lXtQ/5h5Uv9fUCr/YlEv/2czIf9iMCL/YUor/5d/Vf+YfVP/YVEt/2RNLP+dgFH/nH9U/5t8Uf+afFH/ZVQu/2ZTM/+VfE//knRM/2RTMf9oMyX/Yiwd/2ZQLv+dflX/aEss/19OLf+gglP/nYJV/5R7TP+afVH/lXZJ/5Z7UP9oVC//ZFMu/5V8S/9lUTD/Yy0f/14gFv9hSir/knNK/2NPMP+WfU//k3lN/5d8Tf+Td03/lXlO/5N2TP+Rd03/mYBU/2hPL/+Ve03/YlAt/18uHv9eMyD/Zkso/5N1Tv9oVDH/ln5P/5l9Uf+WeE3/lHVO/5J6UP+ZfFD/knhM/5J7TP9kTiz/kXVL/19PKv9lKBz/YC8e/2hVMv+VfU3/alQx/2JOL/+SdU3/kXdM/5d5Uf+SeE7/l31Q/5uEUv9mUy7/ZlEt/5Z+T/9lTC7/Xy4k/1srH/9jTy7/mHdM/5x7T/9oUjL/ZlAu/5F4Tv+eglT/nH9R/41zTP9hTCv/ZFAq/5V8TP+Wdkv/ZVAt/2YzJf9cLiP/ZE8q/2ZVMf+eg1T/mn5T/2JTMP9iTjD/lXZM/5l/Uv9mUjD/YE0q/5p/Uf+SeVD/YU8t/2hUMv9iKR//azQo/2gzI/9lUy7/ZlQw/5eBT/+UflD/aVcz/2dSLf9gTCz/ZlQy/5d4Tv+TfU7/YE0o/2NRLP9eLh7/YzAj/18tH/9XJRn/aDQg/2lTLf9eTCz/mH1O/5N6T/+Rdkv/k3dO/5l+UP+agVH/XUwq/2xaNv9mMiL/Yiwf/2UtIP9iKB//WCQV/2w4Jv9gIxn/ZlMx/2hWM/9lUSr/YUwp/11KKP9lTSv/ZVIu/19KK/9oPCb/ZDUk/2k1Jf9dKB//azYm/1wpHf9oNyb/aC8g/14nHv9lLRz/Zy8f/2o8Kf9fMiP/Xywf/2EtI/9eKh3/Yy0f/2MwHf9lLSL/XzAf/w==",pine_wood:"aVcw/3xmQf9qWDL/ZFAu/2pYMv9qWDL/algy/2pYMv9lVTH/algy/1RKOP9rWDX/PCkU/2pYMv9USjj/blk0/3JiOv9qWDL/algy/21XOf9rWz3/bWFA/2ZULf9oUy//YEso/2tcPv9iTCr/Z1Yw/0MtGv9qWDL/algy/2pYMv88KRT/NCUR/0MwGv8/Lxf/Qy8Y/zwpFP88KRT/QS4Z/zwpFP9ELxf/PCkU/z8oE/88KRT/NiQR/zwpFP86JRL/cF85/2VQLP9mUiv/Y1Is/0EuGf9nVS//c144/2pYMv9qWDL/alUx/2pYMv9qWDL/cFo1/2pYMv9rVjL/Z1Mu/2pYMv9qWDL/VEo4/2pYMv87JxL/cF01/1RKOP9qWDL/aFgz/2pYMv9nUy7/algy/3JhOv9yXjj/ZEwo/3hkP/9qWDL/bFYy/2ZVLf92Yjv/PCkU/2dUMf9uWjP/a1o0/3NhOP9qWDL/Z1Ms/19MJ/9jTCr/algy/2JSLv9nVS3/NycS/z4tFf8+LBb/PysV/zsqFP9CLhb/OiYS/0EsFf88KRT/PCkU/zwpFP81KBL/PywV/zgoEv89KRP/OicT/25YMv9nUzD/ZVIt/2pYMv9zXTj/algy/2pYMv9nUi//Xkcl/21aMf85JxL/dGM9/2VUK/9kUir/algy/2pYMv9qWDL/algy/1ZDIf9hTSn/Z1gv/2pYMv9xXjX/algy/1RKOP9hTCb/NyMR/2pYMv9USjj/e2g//2VSLf9mVC7/algy/2FMKf9uWDf/bFgx/2pYMv9kUiz/XEgj/2pVMf9sWDP/a1o0/0EuF/95Zz//algy/2pYMv9dSCT/algy/0IuFv88KRT/QCoV/zwpFP88KRT/PCkU/zYkEf9AMBb/PCkU/zgjEf86JhL/PCkU/zwpFP88KRT/PCkU/zkrFP9eTir/algy/2pYMv9qWDL/algy/2pYMv88KRT/ZFIs/2pYMv9qWDL/algy/2NSLf9hTSj/algy/2pYMv9qWDL/Z1Ms/2pYMv9xXzn/cl43/1RKOP9oVTD/NiUR/2pYMv9USjj/aFcy/2hXMP9pVS7/algy/2pYMv9wXzn/a1Uv/3JgOP9nVjD/a1cy/11HJv9qWDL/eWc//zwpE/9qWDL/Z1Yw/2pYMv9qWDL/dGM9/2pYMv9qWDL/algy/2pYMv88KRT/PCkU/zsnEv82JRH/PCkU/z4tFf88KRP/PCkU/zYlEf88KRT/PSwV/zwpFP9BLhj/QCwV/zsnEv86KxP/alc0/29bNf9kUS7/ZlMu/2pYMv9qWDL/XEkk/2BNKP9nUi7/ZVQs/2tYL/9qWDL/PCkU/2ZWLv9mUiv/ZVMs/w==",sand:"8NOq//PYsP/y1Kj/9d++/+rHof/x06b/8NCl/+jKov/z2a7/8dqo//Tcsf/y1K7/9d++/+7ey//y1LH/58Sk/+3NpP/z1q7/6sum/+rJof/y0av/7s6s//DNrf/y1Kz/8tKn//LTqP/pzaf/7syl/+7Lnv/1377/8tWm//HPqP/u06j/6smi//DSqv/y0qr/7tCp//DTp//syqf/8M6m//Pjvf/u3sv/8tKw//LUqv/y06z/89in//bgyv/u1ab/68ih//HYqv/y0av/8NKp/+/QqP/03Kz/89ip//HNqf/tzZr/9d++//bhxP/xzar/89io/+/JpP/xz5//7dGm//LSqf/xzar/68Sj//Xfvv/y0a3/7s6o/+7Gof/x1av/782f/+zNpP/sxqH/8d/B//Tewf/x1ab/7cmf//DLp//238j/78an//HOo//w3cf/9d++//LXuv/vxqP/8tSs/+zOof/oxJ//8tGu//PXrf/tyKT/7c6f//Pdrv/z16r/8tWr//HNpv/tz6v/8tKp/+7Lqf/y0qn/8tSu//PXqP/x0KX/7sej/+7Orv/myqD/9Nys/+/Kqv/y06j/7dSr//DLpv/wzKL/68mi/+jLov/v1Kr/7syl//DLpv/y1rn/8tKo//DMov/xzaT/8c6o//LUrP/w06b/8Mmk//LUpv/tzKf/7b+k//DLpf/t1Kf/6sWd/+/Sq//x2a7/89W+//Haxv/z2a3/9d++/+vQp//y0az/8tWq//DNpv/z16r/8tGr//LXrP/xz6r/8tGp/+7Pq//z18T/8dSr/+7Kpv/z2Kf/8Muh//Pbv//037//89it/+rMpv/rzKH/7sql//PYrv/v2Lv/8tu8//HPpv/q0qD/89au/+/Mo//wzab/7dCn//LUqf/tzKf/8N+///XdxP/y06X/9Nq///LSpv/wy6P/8tSk//Pawf/w3cf/8tCu//LVqf/wyqT/8NCg//LTrP/q0qn/6sqg//LVpP/xz6j/8Mun//TcrP/y0qn/8tKt/+7Wqv/vxqH/79a+//bgyv/rxqT/8Mmj//PXrv/y0av/89mt//HQo//ozKf/8dms//HPp//uzqv/68uk//HNpv/tz6T/89ip/+zNpP/s1br/8tWn//HOqv/y06r/7NCo/+/YvP/w1rv/89is//DLo//s0KP/78al//LVqP/vxZ7/58ql//LRq//z2av/7sih//Xfvv/t0af/7cqZ//Tcqf/y1Kz/5cid//LTov/wy6H/9d++//TXwv/z2a7/89es//HSqP/1377/8dCk//LTrv/z2az/9d++/+/Jqf/tyqT/7Myl//DPp//u0qz/8tOr//DKpf/w0Kf/9d++/w==",sandstone:"8Nip/+3RqP/oy6L/7Myl/+TFnP/mzKz/6tCw//Xdu//szaT/9NWq//fdsP/myJ7/6ceg/+THqv/y2bb/9eS7//HVpv/z2Kn/4seY//Papv/z2Kf/7dGg/+DEl//dwJL/5cib/+/Wp//r0KX/69Sx//bcuv/z3rb/9Nyr//Tbrv/14Lz/7tez//vmwP/z4K7/+uay//jjr//y26f/8Nio/+3To//u0aT/9Neq//jdrf/03Kj/8tmn//nnwP/35sD/4sOZ/+7Vs//oz67/8963/+XKoP/u1bX/7Ni///Hgwf/347j/8tqm//PZp//qy6D/7dSz/+nRrv/x2bj/5MWe/+LDmf/hwJn/686h/+rJof/gxZb/58ud/+rRof/ozKD/5sqg//HVqv/sz6f/68yk/+C/mf/kwpz/4cGa/+TCm//z3a3/8dmn//Tdq//z36v/+OS9//jkvf/5467/896q//Xbqv/w1qn/992s/+/Vp//s0aH/9dmp//jgrv/64rH/+Om0//frw//45L3/586t/+jKn//ry6X/8Nar/+nPpP/s0qT/8dip/+vRn//03K3/8du0//fjvP/77c7/++jC//jmv//5573/7dWz/+XKnv/fwZj/8dap/+PCnf/mx57/9du7//jkvv/14bv/79Sp//LXrf/gwZr/5cSd/927mP/y2qr/9eWy//jirv/03qv/7dKg//HZp//x16f/8tip/+/Vpv/py6L/4sKc/+PBnP/oyaL/5sui/+fKo//v0KT/8Nm+/+3Ssv/pzaL/7tCj//XYqf/nypz/9N2o//Taqv/016r/68yf//LWpv/x1qX/89uo//jgsP/43a//7dOk/+PDmv/kxJ3/3bmX/+bGn//pyqL/69Cw/+nQsP/23rn/9+K6/+3WtP/r1LH/7tao//Hcs//56cv/+enK//bjvf/11qb/686b//XZpv/236z/8Nam/+/XqP/s0qT/8dio/+7So//nyZz/48Sc/+bGn//ZupT/6M6h//HXqv/t0aT/+OKu//fiuP/p1K//79i2//LXq//45LH/9+G6/+7Ws//t0rH/8NCo/+7Tp//s0KH/9+Cv/+fOof/13bD/7s+o/+7buf/y4Lj/9d6u//PZsP/dvZf/2ryV//DVqP/z3q3/9uKw//rqtv/35K7/8t6o//Hcp//86Lb/8Nem/+nKm//oz7D/6cys//Tatv/oyp3/8tmp//LYqP/rzKT/7cyi/+7OpP/13av/++m///Hbtf/pzq//6c6v//DXtP/14rv/7M6j//HXqf/jw5r/7NWy//bevf/y3rb/7tOj/+jKnP/x2bT/6c6u/+/VtP/jw5n/79Wk/+fKnf/q0Kr/7ta1/w==",sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALIcA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALXUT/x6CEf8AAAAAK4QM/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKYsK/yJ/Cv8ohQz/JIoI/yKFDP8ffwb/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJIQK/yOEDf8rfw3/HooH/yeACf8sfQn/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmfAz/KHsB/ySEDP8oegD/JngE/wAAAAApgQn/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqhxD/JIUO/yaCC/8jhgr/K4MI/ymICf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACOBC/8oeQT/JH8K/5lRAf8lgQz/IYIN/yWBEf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACt4CP8neQz/nU0J/5hFEv+hQAX/I4kF/yR9B/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACaDB/+gQAz/m0QJ/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlUoR/5VJAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJFLBP+bQQD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",snow:"9vv///j8///4/P//9//9//j7///0////9P37//f9/v/3/P3/+f79//j8/f/2////9/7///b//P/2//z/9v3///P//v/5/f//+/v///f9///1/f//+vz8//b+/v/2+v7/9vr9//j9///4/v3/9Pz///f7/P/4+/7/9f3///b9///4/f7/9vz///n//f/6/f//9v/8//T+///4/P7/+P3///n8///6/P//9/z///r8///5////9/7///v6///5/fz/9v/8//T7///t7fz/+f7+//b+/v/0////9vz///f+///2/P//8fv///n////t7fz/+Pz///b8///1+v//+Pv///X9/v/5/P//+v7///b//f/1/P3/8/v///r+///4+f//9f7///n9/v/6/Pz/9vz///r8///7/f//+Pz///b9/v/4+///8/3+//n+///5+///+v75//f9///z////+vz8//b9///3/P7/9v/8//X8/P/4+v3/9//+//f8///4////+Pv+//b9/f/2/v//+vz8//n8///1/P//9f////n7///2////9f7+//r9///2/v3/+f/+//X+///3//7/+P////T9///5/f//9f3///n//P/4/v7/+fv///f8///2////+Pz///b7/f/1+/7/+P////j////4//7/9/////v8///6////9fv9//j7///6/P//+fr///b//P/0//7/9/3+//X////6+P//+fz+//r9///2////+f3+//j4///5/v//+fj///f////4////9v////z7/f/5/Pv/9v/8//f8///2/P//+v////b//v/0/v3/9P/9//j8/f/t7fz/+f7+//b9/v/2//z/9v/+//v7///t7fz/8/n///X7///3////+vz8//f7///2+v//9Pv///f9///5/f7/9Pz///z+///2/v7/+P////j+///4/f//+Pv///P3///3/P//9v79//b////5/f3/9f7///P9///2//7/9f////X7///3/P//+P////r8/P/z+f//9f39//j5///2/P//9/v+//T//P/0////+f/+//j8///2+/7//Pz///b7///3+/7/9v39//r+/v/z+v7/+Pv///f8/f/6/f//9v7///f7///4/f7/7e38//r7///6////9v3///v//P/4/P//9vz///b+/P/5/f//9v7+//v+///6/P//9v3///b9///4//7/9/7///j9/v/3////9v/8//f8/v/3/v//8/z///n7/f/3/v//9f3///v////4/f7/+P79//f8/P/1//3/+Pr///n9///5/f//9/////b8/P/0/v//+v7///f+/P/2/P//+vv//w==",snowball:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/tbXM/7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/9/3///f9///3/f//tbXM/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/9/3///f9///3/f//9/3///f9//+1tcz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtbXM/+Hh///3/f//9/3///f9///3/f//tbXM/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALW1zP/h4f//4eH//+Hh///3/f//9/3//7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtbXM/+Hh///h4f//4eH//7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/tbXM/7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",steel_block:"09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/62trf/Jycn/wcHB/8HBwf/BwcH/0dHR/9HR0f/BwcH/ycnJ/8nJyf/Jycn/u7u7/7u7u//BwcH/wcHB/9PT0/+tra3/ycnJ/8nJyf/BwcH/wcHB/8HBwf/R0dH/0dHR/8HBwf/Jycn/ycnJ/8nJyf+7u7v/u7u7/8HBwf/T09P/ra2t/9HR0f/Jycn/ycnJ/8HBwf/BwcH/wcHB/9HR0f/R0dH/wcHB/8nJyf/Jycn/ycnJ/7u7u/+7u7v/09PT/62trf/R0dH/0dHR/8nJyf/Jycn/wcHB/8HBwf/BwcH/0dHR/9HR0f/BwcH/ycnJ/8nJyf/Jycn/u7u7/9PT0/+tra3/wcHB/9HR0f/R0dH/ycnJ/8nJyf/BwcH/wcHB/8HBwf/R0dH/0dHR/8HBwf/Jycn/ycnJ/8nJyf/T09P/ra2t/8HBwf/BwcH/0dHR/9HR0f/Jycn/ycnJ/8HBwf/BwcH/wcHB/9HR0f/R0dH/wcHB/8nJyf/Jycn/09PT/62trf/BwcH/wcHB/8HBwf/R0dH/0dHR/8nJyf/Jycn/wcHB/8HBwf/BwcH/0dHR/9HR0f/BwcH/ycnJ/9PT0/+tra3/u7u7/8HBwf/BwcH/wcHB/9HR0f/R0dH/ycnJ/8nJyf/BwcH/wcHB/8HBwf/R0dH/0dHR/8HBwf/T09P/ra2t/7u7u/+7u7v/wcHB/8HBwf/BwcH/0dHR/9HR0f/Jycn/ycnJ/8HBwf/BwcH/wcHB/9HR0f/R0dH/09PT/62trf/Jycn/u7u7/7u7u//BwcH/wcHB/8HBwf/R0dH/0dHR/8nJyf/Jycn/wcHB/8HBwf/BwcH/0dHR/9PT0/+tra3/ycnJ/8nJyf+7u7v/u7u7/8HBwf/BwcH/wcHB/9HR0f/R0dH/ycnJ/8nJyf/BwcH/wcHB/8HBwf/T09P/ra2t/7u7u//Jycn/ycnJ/7u7u/+7u7v/wcHB/8HBwf/BwcH/0dHR/9HR0f/Jycn/ycnJ/8HBwf/BwcH/09PT/62trf/BwcH/u7u7/8nJyf/Jycn/u7u7/7u7u//BwcH/wcHB/8HBwf/R0dH/0dHR/8nJyf/Jycn/wcHB/9PT0/+tra3/wcHB/8HBwf+7u7v/ycnJ/8nJyf+7u7v/u7u7/8HBwf/BwcH/wcHB/9HR0f/R0dH/ycnJ/8nJyf/T09P/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/w==",steel_ingot:"6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6+vrAOvr6wBycnL/cnJy/+vr6wDr6+sA6+vrAOvr6wDr6+sAQ0NDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHJycv9ycnL/0NDQ/8PDw/9ycnL/6+vrAOvr6wDr6+sA6+vrAOvr6wAAAAAAAAAAAAAAAAAAAAAAcnJy/3Jycv/Dw8P/0NDQ/+zs7P/Q0ND/w8PD/3Jycv/r6+sA6+vrAOvr6wDr6+sAAAAAAAAAAABycnL/cnJy/9DQ0P/Dw8P/tbW1/8PDw//Q0ND/7Ozs/9DQ0P/Dw8P/cnJy/+vr6wDr6+sA6+vrAAAAAABycnL/tbW1/9DQ0P/s7Oz/0NDQ/8PDw/+1tbX/w8PD/9DQ0P/s7Oz/cnJy/3Jycv9ycnL/6+vrAOvr6wBycnL/cnJy/7W1tf+1tbX/0NDQ/+zs7P/Q0ND/w8PD/7W1tf9ycnL/cnJy/9DQ0P+9vb3/o6Oj/3Jycv9ycnL/vb29/9DQ0P9ycnL/tbW1/7W1tf/Q0ND/7Ozs/3Jycv9ycnL/0NDQ/729vf+9vb3/o6Oj/4SEhP9ycnL/cnJy/6Ojo/+9vb3/0NDQ/3Jycv+1tbX/cnJy/3Jycv/Q0ND/vb29/729vf+jo6P/o6Oj/4SEhP9ycnL/6+vrAOvr6wBycnL/o6Oj/729vf/Q0ND/cnJy/9DQ0P+9vb3/vb29/6Ojo/+jo6P/hISE/3Jycv9ycnL/6+vrAOvr6wBDQ0MAAAAAAHJycv+jo6P/vb29/3Jycv+9vb3/o6Oj/6Ojo/+EhIT/cnJy/3Jycv/r6+sA6+vrAOvr6wDr6+sAAAAAAENDQwAAAAAAcnJy/6Ojo/9ycnL/o6Oj/4SEhP9ycnL/cnJy/+vr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAAAAAAAAAAAAQ0NDAAAAAABycnL/cnJy/3Jycv9ycnL/6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wAAAAAAAAAAAAAAAABDQ0MAAAAAAAAAAAAAAAAA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sAAAAAAAAAAAAAAAAAAAAAAAAAAABDQ0MAAAAAAAAAAADr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAA==",stick:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/ekkj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",stone:"fHx8/3x8fP+MjIz/dnZ2/3p6ev93d3f/e3t7/3Z2dv90dHT/fX19/3V1df9vb2//b29v/3R0dP9zc3P/c3Nz/4yMjP+MjIz/gICA/3x8fP97e3v/e3t7/4yMjP99fX3/f39//3t7e/96enr/enp6/4CAgP+MjIz/jIyM/4SEhP96enr/e3t7/319ff+Dg4P/fn5+/319ff+Dg4P/gICA/39/f/+MjIz/jIyM/4yMjP95eXn/gYGB/4SEhP+MjIz/fX19/3p6ev99fX3/fX19/319ff96enr/fX19/4CAgP9/f3//f39//3p6ev99fX3/goKC/319ff97e3v/eXl5/3p6ev96enr/hoaG/4aGhv97e3v/gICA/3p6ev96enr/fX19/4ODg/98fHz/e3t7/319ff99fX3/goKC/3t7e/+MjIz/jIyM/3t7e/97e3v/hoaG/4SEhP98fHz/gICA/4yMjP+AgID/hISE/4yMjP+MjIz/f39//319ff+FhYX/hISE/4ODg/99fX3/gICA/4yMjP+MjIz/gICA/319ff97e3v/e3t7/319ff+Dg4P/goKC/3x8fP94eHj/d3d3/4ODg/+Ghob/jIyM/4yMjP+FhYX/f39//3p6ev94eHj/eHh4/3h4eP92dnb/enp6/3d3d/90dHT/cnJy/3V1df98fHz/eXl5/3p6ev9/f3//enp6/3t7e/+FhYX/g4OD/4ODg/9+fn7/f39//3d3d/90dHT/d3d3/4yMjP+MjIz/fX19/319ff9/f3//jIyM/39/f/98fHz/e3t7/3p6ev96enr/fHx8/4ODg/9+fn7/fX19/4ODg/+Dg4P/gYGB/3Z2dv97e3v/f39//3t7e/97e3v/e3t7/3p6ev95eXn/e3t7/3t7e/98fHz/jIyM/4yMjP95eXn/eXl5/3d3d/99fX3/enp6/4ODg/98fHz/fX19/4yMjP+BgYH/gYGB/4yMjP+MjIz/f39//319ff+AgID/fHx8/4yMjP+AgID/enp6/4yMjP+MjIz/jIyM/4ODg/99fX3/fX19/4KCgv+Hh4f/hoaG/4yMjP+MjIz/hISE/4CAgP9/f3//fn5+/4yMjP+MjIz/gICA/319ff+Dg4P/goKC/3t7e/9+fn7/d3d3/319ff96enr/e3t7/3l5ef94eHj/dXV1/3Z2dv9+fn7/fn5+/4SEhP+BgYH/gICA/3t7e/94eHj/eXl5/3d3d/98fHz/d3d3/3t7e/95eXn/d3d3/3d3d/95eXn/g4OD/4KCgv9/f3//jIyM/4CAgP+Dg4P/jIyM/4yMjP+MjIz/hoaG/4yMjP96enr/e3t7/4GBgf+MjIz/jIyM/w==",stone_brick:"paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/29vb/+Ghob/f39//319ff99fX3/fX19/4aGhv99fX3/fn5+/3x8fP98fHz/fHx8/39/f/+Ghob/hoaG/6Wlpf9vb2//fX19/35+fv+AgID/fn5+/35+fv+AgID/f39//35+fv+Ghob/hoaG/4aGhv98fHz/f39//4CAgP+lpaX/b29v/3x8fP9+fn7/fn5+/35+fv98fHz/fX19/39/f/9+fn7/fn5+/3x8fP99fX3/gICA/319ff98fHz/paWl/29vb/98fHz/goKC/4KCgv99fX3/f39//3x8fP98fHz/fX19/4CAgP99fX3/fX19/319ff99fX3/gICA/6Wlpf9vb2//hoaG/319ff99fX3/goKC/4GBgf99fX3/f39//4aGhv9/f3//gYGB/4aGhv+Ghob/fn5+/319ff+lpaX/b29v/4CAgP99fX3/f39//4aGhv+Ghob/f39//319ff99fX3/fX19/319ff+AgID/gICA/319ff98fHz/paWl/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/29vb/+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/fn5+/35+fv9+fn7/hoaG/35+fv99fX3/fX19/6Wlpf9vb2//fX19/4CAgP9+fn7/fX19/4CAgP+AgID/f39//3x8fP99fX3/fn5+/319ff99fX3/fX19/3x8fP+lpaX/b29v/319ff99fX3/hoaG/4aGhv98fHz/fHx8/3t7e/9+fn7/fHx8/4CAgP99fX3/fn5+/4aGhv9/f3//paWl/29vb/+Ghob/fn5+/319ff9/f3//fX19/4aGhv9/f3//fHx8/4aGhv+Ghob/hoaG/4CAgP9+fn7/fn5+/6Wlpf9vb2//goKC/4aGhv+Ghob/gYGB/39/f/9+fn7/fn5+/4aGhv+Ghob/f39//35+fv+AgID/gICA/319ff+lpaX/b29v/319ff98fHz/fX19/3x8fP98fHz/e3t7/3t7e/9+fn7/fn5+/4GBgf9/f3//f39//319ff98fHz/paWl/29vb/99fX3/fHx8/319ff98fHz/e3t7/3t7e/98fHz/b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/w==",tool_diamondaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wBZuMb/WbjG/1m4xv////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AFm4xv9ZuMb/uv3//7r9//+6/f//WbjG/////wD///8A////AP///wD///8A////AAAAAAD///8A////AFm4xv9n1OX/Z9Tl/2fU5f+6/f//WbjG/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wBYl6r/WbjG/2fU5f9n1OX/uv3//1m4xv8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wBYl6r/WbjG/1m4xv9n1OX/Z9Tl/2fU5f+6/f//WJeq/55kN/96SSP/////AP///wD///8A////AAAAAAD///8AWJeq/1m4xv9ZuMb/WbjG/2fU5f9n1OX/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wAAAAAA////AFiXqv9ZuMb/WJeq/1iXqv9ZuMb/WbjG/2fU5f9n1OX/uv3//1iXqv////8A////AP///wD///8AAAAAAP///wD///8AWJeq/wAAAAD///8AWJeq/1m4xv9ZuMb/Z9Tl/1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/9Yl6r/WbjG/1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AFiXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_diamondpick:"////AP///wD///8A////AP///wD///8AWbjG/1m4xv9ZuMb/WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWJeq/1m4xv9n1OX/Z9Tl/7r9//9ZuMb/WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WJeq/1iXqv9ZuMb/Z9Tl/7r9//9ZuMb/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWJeq/1m4xv9n1OX/uv3//1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WbjG/2fU5f+6/f//WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/1iXqv9ZuMb/Z9Tl/1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8AWJeq/1m4xv+6/f//WbjG/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wBYl6r/Z9Tl/1m4xv////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8AWJeq/2fU5f9ZuMb/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AFiXqv9ZuMb/WbjG/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8AWJeq/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_diamondshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBZuMb/WbjG/1m4xv9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFm4xv9ZuMb/uv3//7r9//+6/f//Z9Tl/1m4xv////8A////AP///wD///8A////AP///wD///8A////AFm4xv9Yl6r/uv3//7r9//9n1OX/Z9Tl/7r9//9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WbjG/2fU5f9n1OX/Z9Tl/2fU5f+6/f//WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/2fU5f+6/f//uv3//1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WJeq/1m4xv9n1OX/uv3//1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9Yl6r/WbjG/1iXqv9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFiXqv9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_diamondsword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9Yl6r/WJeq/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/uv3//1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WbjG/1iXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9n1OX/WJeq/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WJeq/2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9Yl6r/Z9Tl/1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFiXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wDLy8v/y8vL/8vLy/////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AMvLy//Ly8v/6+vr/+vr6//r6+v/y8vL/////wD///8A////AP///wD///8A////AAAAAAD///8A////AMvLy//h4eH/4eHh/+Hh4f/r6+v/y8vL/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wCUlJT/y8vL/+Hh4f/h4eH/6+vr/8vLy/8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wCUlJT/y8vL/8vLy//h4eH/4eHh/+Hh4f/r6+v/lJSU/55kN/96SSP/////AP///wD///8A////AAAAAAD///8AlJSU/8vLy//Ly8v/y8vL/+Hh4f/h4eH/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wAAAAAA////AJSUlP/Ly8v/lJSU/5SUlP/Ly8v/y8vL/+Hh4f/h4eH/6+vr/5SUlP////8A////AP///wD///8AAAAAAP///wD///8AlJSU/wAAAAD///8AlJSU/8vLy//Ly8v/4eHh/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/+UlJT/y8vL/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AJSUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelpick:"////AP///wD///8A////AP///wD///8Ay8vL/8vLy//Ly8v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AlJSU/8vLy//h4eH/4eHh/+vr6//Ly8v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wCUlJT/lJSU/5SUlP/Ly8v/4eHh/+vr6//Ly8v/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AlJSU/8vLy//h4eH/6+vr/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCUlJT/y8vL/+Hh4f/r6+v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/5SUlP/Ly8v/4eHh/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8AlJSU/8vLy//r6+v/y8vL/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wCUlJT/4eHh/8vLy/////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8AlJSU/+Hh4f/Ly8v/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AJSUlP/Ly8v/y8vL/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8AlJSU/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDLy8v/y8vL/8vLy//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AMvLy//Ly8v/6+vr/+vr6//r6+v/4eHh/8vLy/////8A////AP///wD///8A////AP///wD///8A////AMvLy/+vr6//6+vr/+vr6//h4eH/4eHh/+vr6//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wCvr6//y8vL/+Hh4f/h4eH/4eHh/+Hh4f/r6+v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AK+vr//Ly8v/4eHh/+Hh4f/r6+v/6+vr/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/r6+v/8vLy//h4eH/6+vr/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/+vr6//y8vL/6+vr//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AK+vr//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelsword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP+UlJT/lJSU/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/6+vr/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wCUlJT/////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wCUlJT/y8vL/5SUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/h4eH/lJSU/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/lJSU/+Hh4f+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/+UlJT/4eHh/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AJSUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stoneaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wBod3r/aHd6/2h3ev////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AGh3ev9od3r/oLi8/6C4vP+guLz/aHd6/////wD///8A////AP///wD///8A////AAAAAAD///8A////AGh3ev+goKD/oKCg/6CgoP+guLz/aHd6/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wBYZmj/aHd6/6CgoP+goKD/oLi8/2h3ev8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wBYZmj/aHd6/2h3ev+goKD/oKCg/6CgoP+guLz/WGZo/55kN/96SSP/////AP///wD///8A////AAAAAAD///8AWGZo/2h3ev9od3r/aHd6/6CgoP+goKD/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wAAAAAA////AFhmaP9od3r/WGZo/1hmaP9od3r/aHd6/6CgoP+goKD/oLi8/1hmaP////8A////AP///wD///8AAAAAAP///wD///8AWGZo/wAAAAD///8AWGZo/2h3ev9od3r/oKCg/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/9YZmj/aHd6/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AFhmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stonepick:"////AP///wD///8A////AP///wD///8AaHd6/2h3ev9od3r/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWGZo/2h3ev+goKD/oKCg/6C4vP9od3r/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYZmj/WGZo/1hmaP9od3r/oKCg/6C4vP9od3r/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWGZo/2h3ev+goKD/oLi8/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYZmj/aHd6/6CgoP+guLz/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/1hmaP9od3r/oKCg/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8AWGZo/2h3ev+guLz/aHd6/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wBYZmj/oKCg/2h3ev////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8AWGZo/6CgoP9od3r/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AFhmaP9od3r/aHd6/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8AWGZo/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stoneshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBod3r/aHd6/2h3ev9od3r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AGh3ev9od3r/oLi8/6C4vP+guLz/oKCg/2h3ev////8A////AP///wD///8A////AP///wD///8A////AGh3ev9YZmj/oLi8/6C4vP+goKD/oKCg/6C4vP9od3r/////AP///wD///8A////AP///wD///8A////AP///wBYZmj/aHd6/6CgoP+goKD/oKCg/6CgoP+guLz/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6CgoP+guLz/oLi8/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WGZo/2h3ev+goKD/oLi8/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9YZmj/aHd6/1hmaP9od3r/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFhmaP9od3r/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stonesword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9YZmj/WGZo/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oLi8/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wBYZmj/////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wBYZmj/aHd6/1hmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP+goKD/WGZo/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WGZo/6CgoP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9YZmj/oKCg/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFhmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wCJVjD/iVYw/4lWMP////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AIlWMP+JVjD/24pM/9uKTP/bikz/iVYw/////wD///8A////AP///wD///8A////AAAAAAD///8A////AIlWMP+8d0L/vHdC/7x3Qv/bikz/iVYw/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wB3QCD/iVYw/7x3Qv+8d0L/24pM/4lWMP8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wB3QCD/iVYw/4lWMP+8d0L/vHdC/7x3Qv/bikz/d0Ag/55kN/96SSP/////AP///wD///8A////AAAAAAD///8Ad0Ag/4lWMP+JVjD/iVYw/7x3Qv+8d0L/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wAAAAAA////AHdAIP+JVjD/d0Ag/3dAIP+JVjD/iVYw/7x3Qv+8d0L/24pM/3dAIP////8A////AP///wD///8AAAAAAP///wD///8Ad0Ag/wAAAAD///8Ad0Ag/4lWMP+JVjD/vHdC/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/93QCD/iVYw/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AHdAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodpick:"////AP///wD///8A////AP///wD///8AiVYw/4lWMP+JVjD/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Ad0Ag/4lWMP+8d0L/vHdC/9uKTP+JVjD/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB3QCD/d0Ag/3dAIP+JVjD/vHdC/9uKTP+JVjD/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Ad0Ag/4lWMP+8d0L/24pM/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB3QCD/iVYw/7x3Qv/bikz/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3dAIP+JVjD/vHdC/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8Ad0Ag/4lWMP/bikz/iVYw/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wB3QCD/vHdC/4lWMP////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8Ad0Ag/7x3Qv+JVjD/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AHdAIP+JVjD/iVYw/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8Ad0Ag/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCJVjD/iVYw/4lWMP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AIlWMP+JVjD/24pM/9uKTP/bikz/vHdC/4lWMP////8A////AP///wD///8A////AP///wD///8A////AIlWMP93QCD/24pM/9uKTP+8d0L/vHdC/9uKTP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wB3QCD/iVYw/7x3Qv+8d0L/vHdC/7x3Qv/bikz/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/7x3Qv/bikz/24pM/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/d0Ag/4lWMP+8d0L/24pM/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/93QCD/iVYw/3dAIP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AHdAIP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodsword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP93QCD/d0Ag/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/24pM/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wB3QCD/////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wB3QCD/iVYw/3dAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+8d0L/d0Ag/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/d0Ag/7x3Qv93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/93QCD/vHdC/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AHdAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tree:"YUEi/14+H/9sSSj/Xz8g/18/IP9gQCH/Y0Mk/2FBIv9rSin/YUEi/14+H/9jQyT/ck8u/18/IP9gQCH/bEko/1w8Hf9fPyD/c1Av/18/IP9yTy7/Y0Mk/14+H/9gQCH/aUgn/109Hv9gQCH/Xz8g/18/IP9iQiP/bksq/2FBIv9ePh//XT0e/21KKf9ePh//cU4t/2FBIv94VTP/YEAh/2lIJ/9gQCH/Y0Mk/2JCI/9hQSL/Xz8g/3JPLv9kRCX/YEAh/109Hv9cPB3/bksq/14+H/9hQSL/akko/14+H/9rSin/XT0e/2REJf9yTy7/YkIj/25LKv9fPyD/Xz8g/18/IP9fPyD/XDwd/3JPLv9gQCH/XDwd/2pJKP9ePh//a0op/2JCI/9ePh//c1Av/18/IP9xTi3/YkIj/2FBIv9hQSL/Xz8g/2JCI/92UzH/YUEi/18/IP9fPyD/cU4t/2FBIv9ePh//akgo/25NLP9ePh//akko/2lIJ/9gQCH/YkIj/2FBIv9cPB3/bEsq/2ZGJ/9hQSL/YUEi/2dFJf9ePh//aUcn/2BAIf9qSSj/YUEi/2BAIf9hQSL/YEAh/2FBIv91UjD/YEAh/2JCI/9ePh//aEYm/14+H/9mRCT/Xz8g/2pIKP9pRyf/aUgn/2FBIv9uTSz/Xz8g/2BAIf9dPR7/aUgn/2BAIf9fPyD/Xz8g/2dFJf9rSSn/YkIj/2hGJv9fPyD/ZkQk/18/IP9hQSL/aUgn/2BAIf9gQCH/XDwd/3FOLP9gQCH/YUEi/2JCI/9hQSL/b0wr/2NDJP9nRSX/Xj4f/14+H/9kRCX/YEAh/2pJKP9sSyr/YEAh/2BAIf9iQiP/aUgn/14+H/9cPB3/YUEi/3BNLP9iQiP/cU4t/2hGJv9gQCH/YEAh/2pJKP9iQiP/Xj4f/2pJKP9iQiP/YEAh/29MK/9gQCH/XT0e/2JCI/9pSCf/YEAh/2JCI/9iQiP/YEAh/18/IP9iQiP/Xz8g/2BAIf9cPB3/bEko/2NDJP9vTCv/YEAh/2JCI/9rSin/aEcm/109Hv9gQCH/YkIj/2pJKP9gQCH/YEAh/14+H/9fPyD/ck8u/3VSMf9ePh//Xj4f/14+H/9gQCH/bUwr/14+H/9jQyT/YEAh/2BAIf9qSSj/bksq/2BAIf9fPyD/YUEi/3JPLv9ePh//bEko/2JCI/9hQSL/YUEi/18/IP9mRST/YEAh/2BAIf9mRST/Xj4f/3VSMP9gQCH/YkIj/2FBIv9gQCH/YEAh/3JPLv9ePh//b0wr/2BAIf9fPyD/Wzsc/18/IP9hQSL/YkIj/14+H/9yTy7/Xj4f/2REJf9yTy7/Xj4f/w==",tree_top:"Xjsh/1w4IP9gPyH/YD4g/2A+IP9jQB//ZEAj/2FGJf9iPh3/ZUYm/2BCIf9hOCD/ZUMk/2hBJP9xTSr/XTod/2ZDJv9ePR3/aEoo/11DHf/ilE7/4JBL/+KTS//hkUz/4pRN/+SVT//hkkv/349K/2pHJP9lORv/YkAg/2JDIf9mQyT/Y0Qj/2tLLv/gkkz/4JBK/+a0iP/jsIb/4a+D/+a0iP/pt4r/5rSI/+CRS//kllD/YkUn/2E+G/9dRCD/akIl/2dCJ//ik0z/3o9K/+q5jP/ruYz/xIUw/8iHMv/HhjL/yIgz/+Wyhv/jsIT/55hS/+GSTP9qSCX/ZUAk/2REJf/ll1D/4pNM/+m3iv/ntYn/zY85/8aGMf/mtYn/57aJ/8mJNP/Cgi7/4a+E/+e0iP/jlE//3o5J/2dGIf9iQSL/3o5J/+m3i//ks4b/xocy/8WGMP/ot4r/6LaK/+m2iv/ltIj/y4s1/8CAK//ntYr/5rWI/+maU/9oRSX/Yj4d/9+RSv/quIv/xYUw/8KDLv/ltIf/6beL/+e0iP/jsob/4bCD/+Wzh//OjTj/xYUw/+Oxhf/hkkz/Yz8f/14zFv/gkUv/6biM/8GALP/isIT/5bSH/+Kxhf/mtIj/6beK/+Owhv/hr4P/5rSI/8SFMP/ot4v/4pNN/18/Hv9eRCD/45ZP/+Syhv/GhjD/5rSI/+Syhf/ksYX/4rCE/+azh//isIX/4rGF/+a0if/IiDP/5rWJ/92OSP9lOxz/YEEe/+SVT//mtIj/yYo1/8WFL//jsIT/5rSH/+a0iP/pt4r/4K6D/+a1if/HiDL/y4s3/+i2iv/ilE3/Xz4k/1s7H//omVL/6biL/+e1iP/JiTP/x4gz/+Wzh//oton/57aJ/+e0if/AgCv/x4cy/+Wyhv/ksob/4pRN/2ZEJf9cPSP/4pNM/9uKRf/pt4v/5bKH/8qLNP/IiDT/5bKH/+a1if/GhzL/zIw3/+e2if/otor/45RO/+CRS/9iOx//a0Yo/2hFI//nmFL/35FL/+i2iv/ntYn/xIUw/8qLNv/Egi//yYgz/+i3iv/isYX/35BK/+CQS/9ePx7/Y0Ej/18+H/9XNhn/aEcg/+GRS//ilE7/3quA/+e0iP/jsYX/5bOH/+Gvg//hroL/45RN/+GTTf9mRCL/Yj4f/2U/IP9iOh//WDYV/2xLJv9gNhn/4ZNN/+aWUP/klk//4JFL/+WWUf/om1T/3pFL/+CRSv9oTib/ZEYk/2lHJf9dOR//a0gm/1w6Hf9oSSb/aEIg/144Hv9lQBz/Z0If/2pNKf9fQiP/Xz0f/2E+I/9eOx3/Yz8f/2NDHf9lPyL/X0Ef/w==",wood:"zLJp/9u6df/Osmv/yatp/86ya//Osmv/zrJr/86ya//JsWz/zrJr/7Smgv/Nsm//iWtB/86ya/+0poL/0bFs/9K6cP/Osmv/zrJr/9u2dP/bwnn/38p8/8qvZv/MrGj/x6Zk/+LHev/IqGb/yrFq/49tSP/Osmv/zrJr/86ya/+Ja0H/fWQ7/5FzSv+Lckb/kXNG/4lrQf+Ja0H/jXFI/4psQf+Uc0j/iWtB/45rQv+Ja0H/gGI5/4lrQf+FZjz/0Ldw/8qrZ//KrWT/xq5n/41xSf/MsGn/1bRt/86ya//Osmv/zq9r/86ya//Osmv/07Nt/86ya//PsGv/y61o/86ya//Osmv/tKaC/86ya/+IaED/0rVr/7Smgv/Osmv/yrNt/86ya//LrWf/zrJr/9G6cf/UtW7/zKdj/9e6dP/Osmv/0K9s/8iwZ//WuXH/iWtB/8yvbP/RtGv/zbVu/9S5bf/Osmv/y65m/8WoY//Kpmb/zrJr/8Wtav/MsGf/gmc8/4tvQP+Kb0b/jW9E/4dtP/+Ob0H/h2g//5BwRf+Ja0H/h2k//4lrQf+Cajj/i25D/4NpPv+MbEH/hmg9/9Kvaf/LrWr/ya1o/86ya//UtG7/zrJr/86ya//Lq2j/xaJh/9G0af+HaTn/07pz/8ivZP/JrWT/zrJr/86ya//Osmv/zrJr/72gX//HqWX/yrVo/86ya//Ttmv/zrJr/7Smgv/HqWD/f2E5/86ya/+0poL/2r1y/8mtaP/Jr2f/zrJr/8inZf/SsHD/z7Jq/86ya//IrWb/w6Vg/86va//Qsmz/zbVu/45xRv/YvXP/zrJr/86ya//EpWH/zrJr/5BxRP+Ja0H/i2hA/4lrQf+Ja0H/iWtB/4RjOf+LdEX/iWtB/4JiO/+GaED/iWtB/4lrQf+Ja0H/iWtB/4VsOv/Eq2f/zrJr/86ya//Osmv/zrJr/86ya/+Ja0H/yK1m/86ya//Osmv/zrJr/8etZ//IqmP/zrJr/86ya//Osmv/y65l/86ya//St2//07Zu/7Smgv/MsGr/h2I9/86ya/+0poL/zLJs/8qzav/NsGj/zrJr/86ya//MsGr/0K5n/9S4b//KsWr/z7Fs/8SjZP/Osmv/2L5y/45vQv/Osmv/yrFr/86ya//Osmv/zrJr/97BfP/Osmv/zrJr/86ya/+Ja0H/iWtB/4tqQf+TeUb/iWtB/4lvQv+HbEL/iWtB/4VnOv+Ja0H/hm9B/4lrQf+LbkT/kHBC/4trQP+Gbj//zbFu/9KzbP/HrGr/ya1p/86ya//Osmv/wKRg/8apZP/Lq2f/yLBl/8+yZ//Osmv/iWtB/8myaP/KrWX/yq5m/w=="},tf={"b/stone":"stone","b/dirt":"dirt","b/gravel":"gravel","b/sand":"sand","b/sandstone":"sandstone","b/clay":"clay","b/obsidian":"obsidian","b/cobblestone":"cobble","b/gold_block":"gold_block","b/iron_block":"steel_block","b/copper_block":"copper_block","b/coal_block":"coal_block","b/diamond_block":"diamond_block","b/glass":"glass","b/bookshelf":"bookshelf","b/lava":"lava","b/ice":"ice","b/snow_block":"snow","b/cactus_side":"cactus_side","b/cactus_top":"cactus_top","b/chest_front":"chest_front","b/chest_top":"chest_top","b/chest_side":"chest_side","b/furnace_front":"furnace_front","b/furnace_side":"furnace_side","b/furnace_top":"furnace_top","b/furnace_bottom":"furnace_bottom","b/mossy_cobblestone":"mossycobble","b/stone_bricks":"stone_brick","b/bricks":"brick","b/grass_block_top":"grass","b/grass_block_side":"grass_side","b/red_sand":"desert_sand","b/red_sandstone":"desert_sandstone","b/flowing_lava":"lava","b/ladder":"ladder_wood","b/stonebrick":"stone_brick","b/brick_block":"brick","b/grass_path_top":"dry_grass","b/coal_ore":"mineral_coal","b/iron_ore":"mineral_iron","b/copper_ore":"mineral_copper","b/diamond_ore":"mineral_diamond","b/gold_ore":"mineral_gold","b/oak_log":"tree","b/oak_log_top":"tree_top","b/oak_planks":"wood","b/oak_sapling":"sapling","b/oak_leaves":"leaves","b/birch_log":"aspen_tree","b/birch_log_top":"aspen_tree_top","b/birch_planks":"aspen_wood","b/birch_sapling":"aspen_sapling","b/birch_leaves":"aspen_leaves","b/spruce_log":"pine_tree","b/spruce_log_top":"pine_tree_top","b/spruce_planks":"pine_wood","b/spruce_sapling":"pine_sapling","b/spruce_leaves":"pine_needles","b/acacia_log":"acacia_tree","b/acacia_log_top":"acacia_tree_top","b/acacia_planks":"acacia_wood","b/acacia_sapling":"acacia_sapling","b/acacia_leaves":"acacia_leaves","b/jungle_log":"jungletree","b/jungle_log_top":"jungletree_top","b/jungle_planks":"junglewood","b/jungle_sapling":"junglesapling","b/jungle_leaves":"jungleleaves","i/wooden_sword":"tool_woodsword","i/wooden_shovel":"tool_woodshovel","i/wooden_axe":"tool_woodaxe","i/wooden_pickaxe":"tool_woodpick","i/stone_sword":"tool_stonesword","i/stone_shovel":"tool_stoneshovel","i/stone_axe":"tool_stoneaxe","i/stone_pickaxe":"tool_stonepick","i/iron_sword":"tool_steelsword","i/iron_shovel":"tool_steelshovel","i/iron_axe":"tool_steelaxe","i/iron_pickaxe":"tool_steelpick","i/diamond_sword":"tool_diamondsword","i/diamond_shovel":"tool_diamondshovel","i/diamond_axe":"tool_diamondaxe","i/diamond_pickaxe":"tool_diamondpick","i/stick":"stick","i/apple":"apple","i/diamond":"diamond","i/book":"book","i/flint":"flint","i/paper":"paper","i/snowball":"snowball","i/gold_ingot":"gold_ingot","i/iron_ingot":"steel_ingot","i/coal":"coal_lump","i/copper_ingot":"copper_ingot","i/clay_ball":"clay_lump","i/written_book":"book_written"},nf={grass_side:"dirt",mineral_coal:"stone",mineral_iron:"stone",mineral_copper:"stone",mineral_diamond:"stone",mineral_gold:"stone"};function sf(){let i=Object.keys(tf),e=new Uint8Array(i.length*1024);return i.forEach((t,n)=>{let s=tf[t],r=atob(ef[s]),a=nf[s]&&atob(ef[nf[s]]);for(let l=0;l<1024;l++)e[n*1024+l]=(a&&!r.charCodeAt(l|3)?a:r).charCodeAt(l)}),{names:i,px:e,name:"The Pixel Pack \xB7 CC0"}}var __={grass_block_top:"grass_top",grass_block_side:"grass_side_carried",furnace_front:"furnace_front_off",mossy_cobblestone:"cobblestone_mossy",stone_bricks:"stonebrick",bricks:"brick",brick_block:"brick",lava:"lava_still",flowing_lava:"lava_flow",snow_block:"snow",sandstone:"sandstone_normal",red_sandstone:"red_sandstone_normal"},g_=new Set(["planks_jungle","log_jungle","log_jungle_top","gravel","brick","red_sand","red_sandstone_normal","clay"]);function rf(i,e){let{names:t,px:n}=sf(),s=new Set;for(let[r,a]of t.entries()){if(!a.startsWith("b/"))continue;let l=a.slice(2),c=__[l]||l.replace(/^(oak|spruce|birch|acacia|jungle)_(log|leaves|planks|sapling)(_top)?$/,"$2_$1$3"),f=i.get(c);f===void 0||g_.has(c)||(e.set(n.subarray(r*1024,(r+1)*1024),f*1024),s.add(c))}return s}var $a={oak:"oak",spruce:"spruce",birch:"birch",jungle:"jungle",acacia:"acacia",dark_oak:"big_oak"},af={andesite:"stone_andesite",polished_andesite:"stone_andesite_smooth",diorite:"stone_diorite",polished_diorite:"stone_diorite_smooth",granite:"stone_granite",polished_granite:"stone_granite_smooth",stone_brick:"stonebrick",stone_bricks:"stonebrick",mossy_stone_brick:"stonebrick_mossy",mossy_stone_bricks:"stonebrick_mossy",cracked_stone_bricks:"stonebrick_cracked",mossy_cobblestone:"cobblestone_mossy",deepslate_tile:"deepslate_tiles",deepslate_brick:"deepslate_bricks",mud_brick:"mud_bricks",tuff_brick:"tuff_bricks",brick:"brick",bricks:"brick",smooth_quartz:"quartz_block_bottom",dead_brain_coral_block:"coral_pink_dead",dead_tube_coral_block:"coral_blue_dead",dead_bubble_coral_block:"coral_purple_dead",dead_fire_coral_block:"coral_red_dead",dead_horn_coral_block:"coral_yellow_dead",note_block:"noteblock",snow_block:"snow",terracotta:"hardened_clay",smooth_sandstone:"sandstone_top",glass:"glass",iron_block:"iron_block",flowering_azalea_leaves:"azalea_leaves_flowers",packed_mud:"packed_mud",soul_sand:"soul_sand",honeycomb_block:"honeycomb",nether_brick:"nether_brick",nether_bricks:"nether_brick",dirt:"dirt",coarse_dirt:"coarse_dirt",moss_block:"moss_block",prismarine:"prismarine_rough",dripstone_block:"dripstone_block",mushroom_stem:"mushroom_block_skin_stem",brown_mushroom_block:"mushroom_block_skin_brown",red_mushroom_block:"mushroom_block_skin_red",purpur:"purpur_block",quartz:"quartz_block_side",smooth_stone:"stone_slab_top",netherite_block:"netherite_block",target:"target_side"},v_={azure_bluet:"flower_houstonia",red_tulip:"flower_tulip_red",orange_tulip:"flower_tulip_orange",white_tulip:"flower_tulip_white",pink_tulip:"flower_tulip_pink",poppy:"flower_rose",dandelion:"flower_dandelion",blue_orchid:"flower_blue_orchid",allium:"flower_allium",oxeye_daisy:"flower_oxeye_daisy",cornflower:"flower_cornflower",lily_of_the_valley:"flower_lily_of_the_valley",short_grass:"tallgrass",fern:"fern",dead_bush:"deadbush",cobweb:"web",sweet_berry_bush:"sweet_berry_bush_stage3",spruce_sapling:"sapling_spruce",oak_sapling:"sapling_oak",cherry_sapling:"cherry_sapling",birch_sapling:"sapling_birch",jungle_sapling:"sapling_jungle",acacia_sapling:"sapling_acacia",dark_oak_sapling:"sapling_roofed_oak",rose_bush:["double_plant_rose_bottom","double_plant_rose_top"],lilac:["double_plant_syringa_bottom","double_plant_syringa_top"],peony:["double_plant_paeonia_bottom","double_plant_paeonia_top"],large_fern:["double_plant_fern_bottom","double_plant_fern_top"],tall_grass:["double_plant_grass_bottom","double_plant_grass_top"],sunflower:["double_plant_sunflower_bottom","double_plant_sunflower_top"],sugar_cane:"reeds",red_mushroom:"mushroom_red",brown_mushroom:"mushroom_brown",wheat:"wheat_stage_7",vine:"vine",seagrass:"seagrass",fire:"fire_0",soul_fire:"soul_fire_0",carrots:"carrots_stage_3"},Cn=i=>v_[i]||(/_coral$/.test(i)?"coral_plant":null),Xs=i=>i.replace("light_gray","silver");function b_(i){if(af[i])return af[i];let e;return(e=i.match(/^(.+)_planks$/))?$a[e[1]]?"planks_"+$a[e[1]]:i:(e=i.match(/^(.+)_(wool|carpet)$/))?"wool_colored_"+Xs(e[1]):(e=i.match(/^(.+)_concrete$/))?"concrete_"+Xs(e[1]):(e=i.match(/^(.+)_concrete_powder$/))?"concrete_powder_"+Xs(e[1]):(e=i.match(/^(.+)_terracotta$/))&&!/glazed/.test(i)?"hardened_clay_stained_"+Xs(e[1]):(e=i.match(/^(.+)_stained_glass$/))?"glass_"+Xs(e[1]):(e=i.match(/^(oak|spruce|birch|jungle|acacia|dark_oak)_leaves$/))?"leaves_"+$a[e[1]]:i}var w_=i=>/^(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|pale_oak|bamboo|crimson|warped)$/.test(i),lf=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|pressure_plate|button)$/,"");return e===i?i:w_(e)?e+"_planks":e},x_=["front","back","left","right"],of={front:"back",back:"front",left:"right",right:"left"},zt=i=>i.split("+").find(e=>x_.includes(e))||"",Js=i=>(i.match(/axis_([xyz])/)||[])[1]||"y",ii=i=>/unlit|off|extinguished|lit[=_]false|waterlogged[=_]true/.test(i);function js(i,e=""){i=lf(i);let t=l=>({u:l,d:l,front:l,back:l,left:l,right:l}),n=(l,c,f=c)=>({...t(l),u:c,d:f}),s;if((s=i.match(/^(stripped_)?(.+)_(log|wood|stem|hyphae)$/))&&i!=="mushroom_stem"){let[,l,c,f]=s,A=$a[c],d=l?/mangrove|cherry|pale_oak/.test(c)?"stripped_"+c+"_log_side":"stripped_"+c+"_"+(f==="wood"?"log":f):A?"log_"+A:c+"_log_side",u=l?"stripped_"+c+"_"+(f==="wood"?"log":f)+"_top":A?"log_"+A+"_top":c+"_log_top";if(/wood|hyphae/.test(f))return t(d);let v=t(d);for(let _ of{x:["left","right"],y:["u","d"],z:["front","back"]}[Js(e)])v[_]=u;return v}let r=zt(e)||"front",a=(l,c,f,A,d=c)=>({...n(c,f,A),[r]:l,[of[r]]:d});switch(i){case"podzol":return n("dirt_podzol_side","dirt_podzol_top","dirt");case"grass_block":return n("grass_side_carried","grass_top","dirt");case"dirt_path":return n("grass_path_side","grass_path_top","dirt");case"farmland":return n("dirt","farmland_wet","dirt");case"sandstone":return n("sandstone_normal","sandstone_top","sandstone_bottom");case"hay_block":{let l=t("hay_block_side");for(let c of{x:["left","right"],y:["u","d"],z:["front","back"]}[Js(e)])l[c]="hay_block_top";return l}case"barrel":return/up/.test(e)||!zt(e)?n("barrel_side","barrel_top","barrel_bottom"):{...t("barrel_side"),[r]:"barrel_top",[of[r]]:"barrel_bottom"};case"loom":return a("loom_front","loom_side","loom_top","loom_bottom");case"crafting_table":return a("crafting_table_front","crafting_table_side","crafting_table_top","planks_oak");case"bookshelf":return n("bookshelf","planks_oak");case"chiseled_bookshelf":return a("chiseled_bookshelf_occupied","chiseled_bookshelf_side","chiseled_bookshelf_top","chiseled_bookshelf_top");case"furnace":return a("furnace_front_off","furnace_side","furnace_top","furnace_top");case"smoker":return a("smoker_front_off","smoker_side","smoker_top","smoker_bottom");case"blast_furnace":return a("blast_furnace_front_off","blast_furnace_side","blast_furnace_top","blast_furnace_top");case"cartography_table":return a("cartography_table_side3","cartography_table_side1","cartography_table_top","planks_big_oak");case"fletching_table":return a("fletcher_table_side1","fletcher_table_side2","fletcher_table_top","planks_birch");case"smithing_table":return a("smithing_table_front","smithing_table_side","smithing_table_top","smithing_table_bottom");case"beehive":return a("beehive_front","beehive_side","beehive_top","beehive_top");case"composter":return n("composter_side","composter_top","composter_bottom");case"hopper":return n("hopper_outside","hopper_top");case"grindstone":return t("grindstone_side");case"cauldron":case"water_cauldron":return n("cauldron_side","cauldron_top","cauldron_bottom");case"scaffolding":return n("scaffolding_side","scaffolding_top","scaffolding_bottom");case"redstone_lamp":return t(/lit/.test(e)?"redstone_lamp_on":"redstone_lamp_off");case"nether_portal":case"portal":return t("portal");case"campfire":case"soul_campfire":return t(i);case"flowing_water":return t("water_flow_grey");case"flowing_lava":return t("lava_flow");case"water":return t("water_still_grey");case"dispenser":{let l=/(^|\+)up/.test(e)?"u":/(^|\+)down/.test(e)?"d":"";return l?{...t("furnace_top"),[l]:"dispenser_front_vertical"}:a("dispenser_front_horizontal","furnace_side","furnace_top","furnace_top")}case"redstone_wire":return t("redstone_dust_cross");case"repeater":case"comparator":return n("stone_slab_top",i+"_off");case"piston":return n("piston_side","planks_oak","piston_bottom");case"sticky_piston":return n("piston_side","piston_top_sticky","piston_bottom");case"lava":return t("lava_still");case"honey_block":return n("honey_side","honey_top","honey_bottom");case"lever":return t("lever");case"redstone_torch":return t("redstone_torch_on");case"tnt":return n("tnt_side","tnt_top","tnt_bottom");case"melon":return n("melon_side","melon_top");case"pumpkin":return n("pumpkin_side","pumpkin_top");case"carved_pumpkin":return a("pumpkin_face_off","pumpkin_side","pumpkin_top","pumpkin_top");case"jack_o_lantern":return a("pumpkin_face_on","pumpkin_side","pumpkin_top","pumpkin_top");case"bamboo_block":return n("bamboo_block","bamboo_block_top");case"quartz_block":return n("quartz_block_side","quartz_block_top");case"quartz_pillar":return n("quartz_block_lines","quartz_block_lines_top");case"chiseled_tuff":return n("chiseled_tuff","chiseled_tuff_top");case"deepslate":return n("deepslate","deepslate_top");case"basalt":return n("basalt_side","basalt_top");case"polished_basalt":return n("polished_basalt_side","polished_basalt_top");case"blackstone":return n("blackstone","blackstone_top");case"ochre_froglight":return n("ochre_froglight_side","ochre_froglight_top");case"cactus":return n("cactus_side","cactus_top","cactus_bottom");case"tinted_glass":return t("tinted_glass")}if(s=i.match(/^(.+)_trapdoor$/))return t(i==="oak_trapdoor"?"trapdoor":i);if(s=i.match(/^(.+)_door$/)){let l=e.includes("upper")?"upper":"lower",c=s[1]==="oak"?"wood":s[1];return t(/^(wood|spruce|birch|jungle|acacia|dark_oak|iron)$/.test(c)?"door_"+c+"_"+l:s[1]+"_door_"+(l==="upper"?"top":"bottom"))}return t(b_(i))}var Ys="#77ab2f",P_="#8fbf5a",Mi=i=>/^stripped_warped_stem/.test(i)?"#48b1ae":/^redstone_dust/.test(i)?"#e0180f":/^(grass_top|tallgrass|fern|double_plant_(fern|grass)_(top|bottom))$/.test(i)?P_:{leaves_oak:Ys,leaves_jungle:Ys,leaves_acacia:Ys,leaves_big_oak:Ys,vine:Ys,leaves_birch:"#80a755",leaves_spruce:"#619961",mangrove_leaves:"#92c648",water_still_grey:"#3f76e4"}[i]||"";var Ol=Object.freeze({__proto__:null,fire_0:1,campfire:1,soul_fire_0:2,soul_campfire:2,portal:3,water_still_grey:4,water_flow_grey:4,lava_still:5,lava_flow:5,end_portal:6});function cf(i,e){let t=i===3||i===4;return new Qt({defines:{EFFECT:i},transparent:t,depthWrite:!t,uniforms:{time:e},vertexShader:`
      attribute vec3 tile;
      attribute vec3 color;
      varying vec2 face;
      varying vec3 w, shade;
      void main(){
        face=tile.xy;
        shade=color;
        w=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float time;
      varying vec2 face;
      varying vec3 w, shade;
      float grain(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
      }
      float mist(vec2 p){
        vec2 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);
        return mix(mix(grain(i),grain(i+vec2(1,0)),t.x),mix(grain(i+vec2(0,1)),grain(i+1.),t.x),t.y);
      }
      void main(){
        float opacity=1.;
        vec3 c;
        #if EFFECT <= 2
          vec2 p=floor(face*16.)/16.;
          float hot=mist(vec2(p.x*5.+w.x+w.z*2.,p.y*3.+time*3.));
          float strength=hot*.65+.5-(1.-p.y)*.85-abs(p.x-.5)*.69;
          if(strength<.015)discard;
          c=mix(EFFECT==1?vec3(1.,.19,.015):vec3(.02,.38,.68),
                EFFECT==1?vec3(1.,.99,.53):vec3(.65,1.,.98),smoothstep(.08,.66,strength));
        #elif EFFECT == 3
          vec2 p=floor(vec2(w.x+w.z,w.y)*16.)/16.;
          float a=mist(p*2.+vec2(time*.4,-time*.65));
          float swirl=sin(a*10.+p.y*3.+time*1.3+mist(p*5.-time*.2));
          c=mix(vec3(.25,.042,.51),vec3(.82,.34,.98),.25+.32*swirl+.37*a);
          opacity=.86;
        #elif EFFECT == 6
          vec2 p=floor((w.xz+w.y)*24.+vec2(.4,.7)*time);
          float r=grain(p);
          c=mix(vec3(.012,.038,.08),vec3(.37,.94,.83),step(.964,r)*(.55+.43*cos(time+r*350.)))+vec3(.04,.01,.075)*mist(p/10.+time*.17);
        #else
          vec2 p=floor((w.xz+vec2(.45,1.)*w.y)*16.)/16.;
          float age=time*(EFFECT==4?.42:.21);
          float r=mist(p*2.8+vec2(age,-age))*.64+mist(p*5.1+vec2(-age,.35*age))*.36;
          if(EFFECT==4){
            float foam=1.-smoothstep(.0,.056,abs(r-.64));
            opacity=.69;
            c=vec3(.16,.51,.81)*(.80+.42*r)+foam*vec3(.11,.22,.19);
          }else c=mix(vec3(.69,.105,.012),vec3(1.,.68,.075),smoothstep(.27,.73,r))+vec3(.12,.11,.02)*step(.72,r);
        #endif
        gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(2.2))*shade,opacity);
        #include <colorspace_fragment>
      }`})}function Af(i,e,t,n){let s=[],r=[];for(let[f,A,d,u,v]of i){let _=/^(soul_)?campfire$/.test(u);if(_?ii(v):!/^(nether_)?portal$/.test(u))continue;let M=_?14:3;for(let g=0;g<M;g++)s.push(f+.5-e/2,A+(_?.75:.1),t/2-d-.5),r.push(g/M,f*31+d*59+A+g*13,_?1:0);if(r.length>=12288)break}if(!s.length)return null;let a=new Tt;a.setAttribute("position",new wt(s,3)),a.setAttribute("seed",new wt(r,3));let l=new Qt({transparent:!0,depthWrite:!1,uniforms:{time:n,height:{value:720}},vertexShader:`
      attribute vec3 seed;
      uniform float time,height;
      varying vec4 ink;
      void main(){
        bool smoke=seed.z>.5;
        float age=fract(time*(smoke?.32:.75)+seed.x+fract(seed.y*.017));
        vec3 p=position;
        p.y+=age*(smoke?4.2:1.);
        p.xz+=vec2(sin(seed.y*5.+age*4.),cos(seed.y+age*4.))*(smoke?.17+.24*age:.18+.74*age);
        if(smoke)p.x+=.42*age*age;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        float size=smoke?.17+.58*age:.085;
        gl_PointSize=clamp(size*height*projectionMatrix[1][1]*.5/gl_Position.w,1.,128.);
        ink=vec4(smoke?vec3(.92,.89,.84):vec3(.91,.28,1.),sin(age*3.14159)*(smoke?.5:.95));
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        vec2 p=(floor(gl_PointCoord*6.)+.5)/6.-.5;
        if(length(p)>.5)discard;
        gl_FragColor=ink;
      }`}),c=new vs(a,l);return c.frustumCulled=!1,c.onBeforeRender=f=>{l.uniforms.height.value=f.domElement.height},c.userData={worn:!0,pick:!1},c.renderOrder=5,c}var y_=["black","red","green","brown","blue","purple","cyan","light_gray","gray","pink","lime","yellow","light_blue","magenta","orange","white"],Bl={white:[249,255,254],light_gray:[157,157,151],gray:[71,79,82],black:[29,29,33],brown:[131,84,50],red:[176,46,38],orange:[249,128,29],yellow:[254,216,61],lime:[128,199,31],green:[94,124,22],cyan:[22,156,156],light_blue:[58,179,218],blue:[60,68,170],purple:[137,50,184],magenta:[199,78,189],pink:[243,139,170]},S_={bs:["\uC544\uB798 \uB760"],ts:["\uC704 \uB760"],ls:["\uC67C\uCABD \uB760"],rs:["\uC624\uB978\uCABD \uB760"],cs:["\uAC00\uC6B4\uB370 \uC138\uB85C\uB760"],ms:["\uAC00\uC6B4\uB370 \uAC00\uB85C\uB760"],drs:["\uB0B4\uB824\uAC00\uB294 \uBE57\uAE08"],dls:["\uC62C\uB77C\uAC00\uB294 \uBE57\uAE08"],ss:["\uAC00\uB294 \uC138\uB85C\uC904"],cr:["\uC5D1\uC2A4\uC790"],sc:["\uC2ED\uC790"],ld:["\uC67C\uCABD \uC704 \uB300\uAC01"],rud:["\uC624\uB978\uCABD \uC704 \uB300\uAC01"],lud:["\uC67C\uCABD \uC544\uB798 \uB300\uAC01"],rd:["\uC624\uB978\uCABD \uC544\uB798 \uB300\uAC01"],vh:["\uC67C\uCABD \uC808\uBC18"],vhr:["\uC624\uB978\uCABD \uC808\uBC18"],hh:["\uC704 \uC808\uBC18"],hhb:["\uC544\uB798 \uC808\uBC18"],bl:["\uC67C\uCABD \uC544\uB798 \uB124\uBAA8"],br:["\uC624\uB978\uCABD \uC544\uB798 \uB124\uBAA8"],tl:["\uC67C\uCABD \uC704 \uB124\uBAA8"],tr:["\uC624\uB978\uCABD \uC704 \uB124\uBAA8"],bt:["\uC544\uB798 \uC138\uBAA8"],tt:["\uC704 \uC138\uBAA8"],bts:["\uC544\uB798 \uD1B1\uB2C8"],tts:["\uC704 \uD1B1\uB2C8"],mc:["\uAC00\uC6B4\uB370 \uC6D0"],mr:["\uAC00\uC6B4\uB370 \uB9C8\uB984\uBAA8"],bo:["\uD14C\uB450\uB9AC"],gra:["\uC704\uBD80\uD130 \uBC88\uC9D0"],gru:["\uC544\uB798\uBD80\uD130 \uBC88\uC9D0"],cbo:["\uBB3C\uACB0 \uD14C\uB450\uB9AC","bordure_indented_banner_pattern"],bri:["\uBCBD\uB3CC","field_masoned_banner_pattern"],cre:["\uD06C\uB9AC\uD37C","creeper_banner_pattern"],sku:["\uD574\uACE8","skull_banner_pattern"],flo:["\uAF43","flower_banner_pattern"],moj:["\uBAA8\uC7A5","mojang_banner_pattern"],glb:["\uC9C0\uAD6C","globe_banner_pattern"],pig:["\uB3FC\uC9C0\uCF54","piglin_banner_pattern"],flw:["\uD750\uB984","flow_banner_pattern"],gus:["\uB3CC\uD48D","guster_banner_pattern"]},ff={shoji:"ss_white+ms_brown",moon:"ss_light_gray+bri_black+cbo_white+bo_black+ms_black",lamp:"ss_orange+bri_red+cbo_yellow+bo_red+gra_orange+mc_yellow"},M_=6,D_=RegExp("^("+Object.keys(S_).join("|")+")_("+y_.join("|")+")$");function to(i=""){let e=[];for(let t of String(i).split("+")){let n=/^art_(\w+)$/.exec(t),s=n&&Object.hasOwn(ff,n[1])?ff[n[1]].split("+"):[t];for(let r of s){let a=D_.exec(r);a&&e.push([a[1],a[2]])}}return e.slice(0,M_)}var Ut=.75,eo=(i,e,t)=>i<e||i>t?0:i===e||i===t?Ut:1,T_=[9,7,6,6,4,4,2,1,1,0,0,1,1,2,4,4,2,1,1,0],E_=[0,2,3,4,4,5];function Jt(i,e,t){let n=Math.min(e,19-e),s=Math.min(t,39-t),r=t>>1;switch(i){case"ss":return[0,Ut,1,Ut,0][e%5];case"ms":return eo(t,17,22);case"cs":return eo(e,7,12);case"ls":return e<6?1:e===6?Ut:0;case"rs":return Jt("ls",19-e,t);case"ts":return t<13?1:t===13?Ut:0;case"bs":return Jt("ts",e,39-t);case"bo":return n<2||s<2?1:n===2||s===2?Ut:0;case"sc":return Math.max(eo(e,8,11),eo(t,18,21));case"vh":return e<10?1:e===10?.5:0;case"vhr":return Jt("vh",19-e,t);case"hh":return t<20?1:t===20?.5:0;case"hhb":return Jt("hh",e,39-t);case"tl":return e>9||t>13?0:e===9||t===13?Ut:1;case"tr":return Jt("tl",19-e,t);case"bl":return Jt("tl",e,39-t);case"br":return Jt("tl",19-e,39-t);case"ld":return e<19-r?1:e===19-r?Ut:0;case"rud":return Jt("ld",19-e,t);case"lud":return Jt("ld",e,39-t);case"rd":return Jt("ld",19-e,39-t);case"drs":{let a=e-r;return a===3||a===-3?Ut:Math.abs(a)<3?1:0}case"dls":return Jt("drs",19-e,t);case"cr":{let a=l=>l===2||l===-2?Ut:Math.abs(l)<2?1:0;return Math.max(a(e-r),a(19-e-r))}case"bt":{if(t<20)return 0;let a=9-(t-19>>1);return t===39||n>a?1:n===a?Ut:0}case"tt":return Jt("bt",e,39-t);case"bts":{let a=39-t,l=e%7,c=[-1,-1,0,0,1,1,2][a];if(a>6)return 0;if(a<2)return a===1&&l===6?0:1;let f=Math.min(l,5-l);return l===6||f<c?0:f===c?Ut:1}case"tts":return Jt("bts",e,39-t);case"mc":{let a=t<20?t-14:25-t;if(a<0)return 0;let l=9-E_[a];return n<l?0:n===l||a===0?Ut:1}case"mr":{if(s<8)return 0;let a=9-(s-7>>1);return n<a?0:n===a?Ut:1}case"gra":return 1-t/39;case"gru":return t/39;case"cbo":{let a=T_[s];return n<a?1:n===a||n===a+1&&/^(1|4|6|13|16)$/.test(s)?Ut:0}case"bri":{let a=t%4;if(a===3)return 0;let l=(e+(t%8>3?3:0))%6;return l===5?0:a===2||a===1&&l===4?Ut:1}}return 0}var Vl=new Map;function hf(i,e){let t=i+"|"+e.map(r=>r.join("_")).join("+");if(Vl.has(t))return Vl.get(t);let n=new Uint8Array(800*4),s=Bl[i]||Bl.white;for(let r=0;r<40;r++)for(let a=0;a<20;a++){let l=[...s];for(let[f,A]of e){let d=Jt(f,a,r),u=Bl[A];if(d)for(let v=0;v<3;v++)l[v]+=(u[v]-l[v])*d}let c=(r*20+a)*4;n.set([l[0]+.5,l[1]+.5,l[2]+.5,255],c)}return Vl.set(t,n),n}var df={left:[-1,0,0],right:[1,0,0],d:[0,-1,0],u:[0,1,0],front:[0,0,-1],back:[0,0,1]},uf=["left","right","d","u","front","back"],Ft={front:"back",back:"front",left:"right",right:"left",u:"d",d:"u"},si={back:"left",left:"front",front:"right",right:"back"},C_=/(_slab|_stairs|_wall|_fence|_fence_gate|_trapdoor|_door|_pane|_carpet|_button|_pressure_plate|_sign|_banner|_candle|_bed|_head|_skull|_leaves|_coral|_coral_fan|_sapling|_tulip|_shelf)$|^(iron_bars|water|lava|flowing_water|flowing_lava|portal|nether_portal|end_portal|lantern|soul_lantern|torch|wall_torch|soul_torch|redstone_torch|candle|chain|iron_chain|campfire|soul_campfire|lectern|flower_pot|ladder|vine|hopper|cauldron|water_cauldron|chest|ender_chest|decorated_pot|bamboo|dirt_path|farmland|composter|bell|grindstone|anvil|stonecutter|brewing_stand|lever|lightning_rod|end_rod|cobweb|scaffolding|item_frame|glow_item_frame|cake|sea_pickle|turtle_egg|lily_pad|snow|glow_lichen|hanging_roots|spore_blossom|pointed_dripstone|big_dripleaf|azalea|flowering_azalea|moss_carpet|pink_petals|leaf_litter|sugar_cane|tripwire_hook|armor_stand|painting|player_head|conduit|beacon|enchanting_table|cactus|rail|air|barrier|redstone_wire|repeater|comparator|piston|sticky_piston)$/,no=(i,e)=>/_slab$/.test(i)?e.includes("double"):!C_.test(i)&&!Cn(i)&&!/glass$/.test(i),pf=(i,e)=>no(i,e)||/glass$/.test(i);function qs(i,{turn:e=0}={}){let t=li(i),n=new Map(i.map(a=>[a[0]*65536+a[1]*256+a[2],a])),s=(a,l,c)=>n.get(a*65536+l*256+c),r=[];for(let a of i){let _=function(o,h,b,w,S,C,E=v,N={}){let V=typeof E=="string"?()=>E:J=>E[J],H=o/16,k=h/16,B=b/16,F=w/16,O=S/16,q=C/16,se={front:[[H,O,B,H,k,B,F,k,B,F,O,B],o,16-S,w,16-h],back:[[F,O,q,F,k,q,H,k,q,H,O,q],16-w,16-S,16-o,16-h],left:[[H,O,q,H,k,q,H,k,B,H,O,B],16-C,16-S,16-b,16-h],right:[[F,O,B,F,k,B,F,k,q,F,O,q],b,16-S,C,16-h],u:[[H,O,q,H,O,B,F,O,B,F,O,q],o,16-C,w,16-b],d:[[H,k,B,H,k,q,F,k,q,F,k,B],o,b,w,C]},Ne={left:o<=0,right:w>=16,d:h<=0,u:S>=16,front:b<=0,back:C>=16};for(let J of uf){if(N.only&&!N.only.includes(J))continue;let ie=V(J);if(!ie)continue;if(Ne[J]&&!N.keep){let ve=u(J);if(ve&&(no(ve[3],ve[4])||ve[3]===A&&/glass$|^(flowing_)?(water|lava)$/.test(A)))continue}let[Ae,...ge]=se[J],[K,Z,we,le]=N.uv?.[J]||N.uv?.all||ge,ce=[K,Z,K,le,we,le,we,Z],ye=N.rot?.[J]||0;(J==="u"||J==="d")&&!N.uv&&!N.rot&&(ye=J==="u"?e:(4-e)%4);for(let ve=0;ve<ye;ve++)ce=ce.map((Te,Ve)=>Ve%2?16-ce[Ve-1]:ce[Ve+1]);N.flip&&(ce=ce.map((ve,Te)=>Te%2?ve:16-ve)),r.push([ie,M(Ae,N.tilt),ce.map(ve=>ve/16),Mi(ie),J,a])}},M=function(o,h){let b=o.slice();if(h){let[w,S,C,E,N]=h,V=Math.sin(S*Math.PI/180),H=Math.cos(S*Math.PI/180);for(let k=0;k<12;k+=3){let B=b[k]-C/16,F=b[k+1]-E/16,O=b[k+2]-N/16,[q,se,Ne]=w==="x"?[B,F*H-O*V,F*V+O*H]:w==="z"?[B*H-F*V,B*V+F*H,O]:[B*H+O*V,F,O*H-B*V];b[k]=q+C/16,b[k+1]=se+E/16,b[k+2]=Ne+N/16}}for(let w=0;w<12;w+=3)b[w]+=l,b[w+1]+=c,b[w+2]+=f;return b},[l,c,f,A,d]=a,u=(o,h=0)=>{let[b,w,S]=df[o];return s(l+b,c+w+h,f+S)},v=js(A,d),g=(o,h,b=[0,0,0,1,1,1,1,0])=>r.push([h,M(o.map(w=>w/16)),b,Mi(h),"x",a]),m=(o,h=0,b=16,w=7.2)=>{let S=8-w,C=8+w;g([S,b,S,S,h,S,C,h,C,C,b,C],o),g([S,b,C,S,h,C,C,h,S,C,b,S],o)},y=(o,h,b,w,S,C,E,N,V)=>{let H={front:[h,w,S,E],back:[16-S,16-E,16-h,16-w],left:[w,16-S,E,16-h],right:[16-E,h,16-w,S]}[o];_(H[0],b,H[1],H[2],C,H[3],N,V)},R=zt(d),D=/(^|\+)top/.test(d),I=(o,h)=>o?pf(o[3],o[4])?!/^(melon|pumpkin|carved_pumpkin|jack_o_lantern|barrier)$/.test(o[3]):/_stairs$/.test(o[3])?zt(o[4])===Ft[h]:!1:!1,p=(o,h)=>/_fence_gate$/.test(o[3])&&/left|right/.test(zt(o[4])||"front")!==/left|right/.test(h);if(/_slab$/.test(A))d.includes("double")?_(0,0,0,16,16,16):_(0,D?8:0,0,16,D?16:8,16);else if(/_stairs$/.test(A)){let o=R||"back",h=q=>/(^|\+)top/.test(q[4])===D,b=q=>q&&/_stairs$/.test(q[3])&&h(q),w=q=>{let se=u(q);return!b(se)||zt(se[4])!==o},S="straight",C="",E=u(o),N=u(Ft[o]),V=q=>/left|right/.test(zt(q[4]))!==/left|right/.test(o);b(E)&&V(E)&&w(Ft[zt(E[4])])?(S="outer",C=zt(E[4])):b(N)&&V(N)&&w(zt(N[4]))&&(S="inner",C=zt(N[4]));let H=D?0:8,k=D?8:16,B=q=>({left:[0,0,8,16],right:[8,0,16,16],front:[0,0,16,8],back:[0,8,16,16]})[q],F=(q,se)=>[Math.max(q[0],se[0]),Math.max(q[1],se[1]),Math.min(q[2],se[2]),Math.min(q[3],se[3])];_(0,D?8:0,0,16,D?16:8,16);let O=q=>_(q[0],H,q[1],q[2],k,q[3]);S==="outer"?O(F(B(o),B(C))):(O(B(o)),S==="inner"&&O(F(B(Ft[o]),B(C))))}else if(/_fence$/.test(A)){if(_(6,0,6,10,16,10),!/(^|\+)post/.test(d))for(let o of["front","back","left","right"]){let h=u(o);if(!(!h||!(/_fence$/.test(h[3])&&/nether/.test(h[3])===/nether/.test(A)||p(h,o)||I(h,o))))for(let[b,w]of[[6,9],[12,15]])y(o,7,b,0,9,w,6)}}else if(/_fence_gate$/.test(A)){let o=R||"front",h=/(^|\+)open/.test(d),b=[u(si[o]),u(Ft[si[o]])].some(S=>S&&/_wall$/.test(S[3]))?-3:0,w=(S,C,E,N,V,H)=>y(o,S,C+b,E,N,V+b,H,v,{keep:1});if(w(0,5,7,2,16,9),w(14,5,7,16,16,9),h)for(let S of[0,14])w(S,6,13,S+2,15,15),w(S,6,9,S+2,9,13),w(S,12,9,S+2,15,13);else{w(6,6,7,10,15,9);for(let S of[2,10])w(S,6,7,S+4,9,9),w(S,12,7,S+4,15,9)}}else if(/_wall$/.test(A)){let o=["front","back","left","right"].filter(S=>{let C=u(S);return C&&(/_wall$|_pane$|^iron_bars$/.test(C[3])||p(C,S)||I(C,S))}),h=u("u"),b=o.length===2&&Ft[o[0]]===o[1],w=h&&pf(h[3],h[4]);(!b||h&&!w&&!/_wall$/.test(h[3]))&&_(4,0,4,12,16,12);for(let S of o)y(S,5,0,0,11,w||h&&/_wall$/.test(h[3])?16:14,b?8:5)}else if(/_pane$/.test(A)||A==="iron_bars"){let o=A==="iron_bars"?"iron_bars":A==="glass_pane"?"glass":"glass_"+A.replace("_stained_glass_pane","").replace("light_gray","silver"),h=A==="iron_bars"?"iron_bars":A==="glass_pane"?"glass_pane_top":"glass_pane_top_"+A.replace("_stained_glass_pane","").replace("light_gray","silver"),b=["front","back","left","right"].filter(C=>{let E=u(C);return E&&(/_pane$|_wall$|^iron_bars$/.test(E[3])||I(E,C))}),w=C=>u(C)?.[3]===A,S=(C,E,N)=>{let V=/left|right/.test(C);y(C,7,0,E,9,16,N,o,{only:V?["front","back"]:["left","right"],keep:1}),y(C,7,0,E,9,16,N,h,{only:["u","d"].filter(k=>!w(k)),uv:{all:[7,0,9,16]},keep:1})};if(!b.length)_(7,0,7,9,16,9,h,{uv:{all:[7,0,9,16]}});else{for(let C of b)S(C,0,b.includes(Ft[C])?8:9);b.length===1&&y(b[0],7,0,7,9,16,9,h,{only:[Ft[b[0]]],uv:{all:[7,0,9,16]},keep:1})}}else if(/trapdoor$/.test(A)){let o=R||"front",h={u:{front:0,left:3,back:2,right:1}[o],d:{front:0,left:1,back:2,right:3}[o]};/(^|\+)open/.test(d)?y(o,0,0,13,16,16,16):_(0,D?13:0,0,16,D?16:3,16,v,{rot:h,uv:{front:[0,0,16,3],back:[0,0,16,3],left:[0,0,16,3],right:[0,0,16,3]}})}else if(/_door$/.test(A)){let o=R||"front",h=d.includes("hinge_right");/(^|\+)open/.test(d)&&(o=h?si[o]:Ft[si[o]]),y(o,0,0,0,16,16,3,v,{keep:1,flip:h})}else if(/_leaves$/.test(A))_(0,0,0,16,16,16);else if(/_carpet$/.test(A))_(0,0,0,16,1,16);else if(A==="snow")_(0,0,0,16,2,16);else if(/^(flowing_)?(water|lava)$/.test(A)){let o=u("u")?.[3]?.replace(/^flowing_/,"")===A.replace(/^flowing_/,"");_(0,0,0,16,o?16:14,16,v,{only:o?["front","back","left","right"]:void 0})}else if(/^(nether_)?portal$/.test(A)){let o=/^(axis[_=])?z$/.test(d)||!/^(axis[_=])?x$/.test(d)&&["front","back"].some(h=>/^(nether_)?portal$/.test(u(h)?.[3]));g(o?[8,16,16,8,0,16,8,0,0,8,16,0]:[0,16,8,0,0,8,16,0,8,16,16,8],"portal")}else if(A==="end_portal")_(0,0,0,16,12,16,"end_portal");else if(A==="wheat"||A==="carrots")for(let o of[4,12])g([0,15,o,0,-1,o,16,-1,o,16,15,o],Cn(A)),g([o,15,0,o,-1,0,o,-1,16,o,15,16],Cn(A));else if(A==="dirt_path"||A==="farmland")_(0,0,0,16,15,16);else if(/_pressure_plate$/.test(A))_(1,0,1,15,1,15);else if(/_button$/.test(A))R?y(R,5,6,14,11,10,16):D?_(5,14,6,11,16,10):_(5,0,6,11,2,10);else if(/_banner$/.test(A)){let o="banner:"+A.replace("_banner",""),h=to(d),b=!/standing/.test(d),w=s(l,c-1,f);if(h.length){let S="cloth:"+A.replace("_banner","")+"|"+h.map(E=>E.join("_")).join("+"),C=w&&/_banner$/.test(w[3])&&zt(w[4])===zt(d)?-3:-14;b?y(R||"front",1.35,C,14.7,14.65,13,15.3,S,{uv:{all:[0,0,16,(13-C)/27*16]},keep:1}):(_(7.4,0,7.4,8.6,28,8.6,"planks_oak"),y(R||"front",1.35,1.5,6.7,14.65,28.5,7.3,S,{uv:{all:[0,0,16,16]},keep:1}))}else/standing/.test(d)?(_(7.4,0,7.4,8.6,28,8.6,"planks_oak"),y(R||"front",1.35,1.5,6.7,14.65,28.5,7.3,o,{uv:{all:[0,0,16,16]},keep:1})):y(R||"front",1.35,-14,14.7,14.65,13,15.3,o,{uv:{all:[0,0,16,16]},keep:1})}else if(/_sign$/.test(A)){let o="planks_"+(A.startsWith("spruce")?"spruce":A.startsWith("dark_oak")?"big_oak":A.split("_")[0]);/hanging/.test(A)?(y(R||"front",1,0,7,15,10,9,o),y(R||"front",3,10,7.9,4,16,8.1,"chain2"),y(R||"front",12,10,7.9,13,16,8.1,"chain2")):/standing/.test(d)?(_(7.3,0,7.3,8.7,9,8.7,o),y(R||"front",0,9,7.3,16,17,8.7,o,{keep:1})):y(R||"front",0,4.5,14.3,16,12.5,15.7,o,{keep:1})}else if(/lantern$/.test(A)&&!/jack|sea/.test(A)){let o=/hanging/.test(d)?1:0,h=[0,2,6,9],b=[1,0,5,2];_(5,o,5,11,o+7,11,A,{uv:{front:h,back:h,left:h,right:h,u:[0,9,6,15],d:[0,9,6,15]},keep:1}),_(6,o+7,6,10,o+9,10,A,{uv:{front:b,back:b,left:b,right:b,u:[1,10,5,14],d:[1,10,5,14]}});let w=1.06,S=(C,E,N,V)=>{g([8-w,E,8-w,8-w,C,8-w,8+w,C,8+w,8+w,E,8+w],A,[11/16,N,11/16,V,14/16,V,14/16,N]),g([8-w,E,8+w,8-w,C,8+w,8+w,C,8-w,8+w,E,8-w],A,[11/16,N,11/16,V,14/16,V,14/16,N])};o?S(10,16,6/16,12/16):S(9,11,10/16,12/16)}else if(/chain$/.test(A)){let o=Js(d),h=1.06,b=[[0,3],[3,6]];for(let[w,S]of[[0,1],[1,-1]]){let[C,E]=b[w].map(V=>V/16),N=[8-h,16,8-h*S,8-h,0,8-h*S,8+h,0,8+h*S,8+h,16,8+h*S];g(o==="y"?N:N.map((V,H)=>o==="x"?N[[1,0,2][H%3]+H-H%3]:N[[0,2,1][H%3]+H-H%3]),"chain2",[C,0,C,1,E,1,E,0])}}else if(/campfire$/.test(A)){let o=!ii(d),h="campfire_log",b=o?A+"_log_lit":h,w=[0,0,16,4],S=[0,4,4,8],C={front:S,back:S,left:w,right:w,u:w,d:w},E={front:w,back:w,left:S,right:S,u:w,d:w};_(1,0,0,5,4,16,h,{uv:C,rot:{u:1,d:1}}),_(11,0,0,15,4,16,h,{uv:C,rot:{u:1,d:1}}),_(0,3,11,16,7,15,b,{uv:E}),_(0,3,1,16,7,5,b,{uv:E}),_(5,0,0,11,1,16,b,{uv:{all:[0,8,6,16]}}),o&&m(A,1,17,6.8)}else if(/torch$/.test(A)){let o=A==="soul_torch"?"soul_torch":/redstone/.test(A)?"redstone_torch_on":"torch_on",h={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,14,9,16]};if(!R)_(7,0,7,9,10,9,o,{uv:h});else{let[,,b]=[0,0,{left:1,right:-1,front:1,back:-1}[R]],w=/left|right/.test(R)?"z":"x",[S,C]=w==="z"?[8+8*b,8]:[8,8+8*b];_(S-1,3.5,C-1,S+1,13.5,C+1,o,{uv:h,keep:1,tilt:[w,w==="z"?22.5*b:-22.5*b,S,3.5,C]})}}else if(/candle$/.test(A)){let o=+(d.match(/\d/)||[1])[0],h=A+(/unlit/.test(d)?"":"_lit"),b=[[[7,7,6]],[[5,7,5],[9,6,6]],[[7,9,3],[5,6,5],[8,5,6]],[[5,5,3],[8,5,5],[5,8,5],[8,8,6]]][Math.min(4,o)-1];for(let[w,S,C]of b)_(w,0,S,w+2,C,S+2,h,{uv:{front:[0,8,2,8+C],back:[0,8,2,8+C],left:[0,8,2,8+C],right:[0,8,2,8+C],u:[0,6,2,8],d:[0,6,2,8]}})}else if(A==="grindstone"){let o=R||"front",h={...js("grindstone_round"),left:"grindstone_side",right:"grindstone_side"};/left|right/.test(o)&&Object.assign(h,{left:"grindstone_round",right:"grindstone_round",front:"grindstone_side",back:"grindstone_side"}),y(o,5,2,2,11,14,14,h,{uv:{all:[0,0,16,16]}});for(let w of[2,11])y(o,w,7,6,w+3,16,10,"planks_big_oak"),y(o,w,6,5,w+3,11,11,"grindstone_pivot")}else if(A==="lectern"){let o=R||"front";_(0,0,0,16,2,16,{u:"lectern_base",d:"planks_oak",front:"lectern_base",back:"lectern_base",left:"lectern_base",right:"lectern_base"},{uv:{front:[0,14,16,16],back:[0,14,16,16],left:[0,14,16,16],right:[0,14,16,16]}}),y(o,4,2,4,12,15,12,{[o]:"lectern_front",[Ft[o]]:"lectern_front",[si[o]]:"lectern_sides",[Ft[si[o]]]:"lectern_sides"},{uv:{[o]:[0,0,8,13],[Ft[o]]:[8,3,16,16],[si[o]]:[2,8,15,16],[Ft[si[o]]]:[2,8,15,16]},rot:{}});let h=/left|right/.test(o)?"z":"x",b={front:22.5,back:-22.5,left:-22.5,right:22.5}[o]*-1;y(o,0,12,3,16,16,16,{u:"lectern_top",d:"planks_oak",front:"lectern_sides",back:"lectern_sides",left:"lectern_sides",right:"lectern_sides"},{keep:1,uv:{front:[0,0,16,4],back:[0,0,16,4],left:[0,4,13,8],right:[0,4,13,8],u:[0,1,16,14],d:[0,0,16,13]},rot:{u:{front:0,left:3,back:2,right:1}[o]},tilt:[h,b,8,14,8]})}else if(A==="flower_pot"){_(5,0,5,11,6,11,"flower_pot"),_(6,3.9,6,10,4,10,"dirt",{only:["u"]});let o=d.replace(/^potted_/,"");if(o){let h=Cn(o)||Cn(o+"_sapling");o==="cactus"?_(6,4,6,10,16,10,"cactus_side"):o==="bamboo"?(_(7,0,7,9,16,9,"bamboo_stem",{uv:{all:[0,0,2,16]}}),m("bamboo_singleleaf",2,16)):/azalea/.test(o)?(m((/flowering/.test(o),"azalea_plant"),4,16,6),_(4,8,4,12,15,12,/flowering/.test(o)?"flowering_azalea_side":"azalea_side")):h&&m(Array.isArray(h)?h[0]:h,4,20)}}else if(A==="bamboo")_(6.5,0,6.5,9.5,16,9.5,"bamboo_stem",{uv:{all:[0,0,3,16],u:[13,0,16,3],d:[13,0,16,3]}}),(/leaf|large/.test(d)||!u("u"))&&m("bamboo_leaf");else if(/^(flowering_)?azalea$/.test(A))m("azalea_plant",0,16,6),_(0,5,0,16,16,16,{u:A==="azalea"?"azalea_top":"flowering_azalea_top",front:A+"_side",back:A+"_side",left:A+"_side",right:A+"_side"},{keep:1});else if(A==="lily_pad")_(0,0,0,16,.25,16,"waterlily",{only:["u","d"],uv:{all:[0,0,16,16]},keep:1});else if(A==="pink_petals")_(0,0,0,16,.4,16,"pink_petals",{only:["u"],uv:{u:[0,0,16,16]}});else if(A==="ladder")y(R||"front",0,0,15.2,16,16,15.3,"ladder",{keep:1,only:["front","back","left","right"].filter(o=>o===(R||"front")||o===Ft[R||"front"])});else if(A==="vine")for(let o of d.split("+").filter(h=>df[h]))y(o,0,0,.8,16,16,.9,"vine",{keep:1,only:[o,Ft[o]]});else if(Cn(A)){let o=Cn(A);Array.isArray(o)?(m(o[0]),u("u")?.[3]!==A&&!/upper/.test(d)?m(o[1],16,32):/upper/.test(d)&&(r.length-=2,m(o[1]))):m(o)}else if(A==="hopper")_(0,10,0,16,16,16,{u:"hopper_top",d:"hopper_outside",front:"hopper_outside",back:"hopper_outside",left:"hopper_outside",right:"hopper_outside"},{keep:1}),_(4,4,4,12,10,12,"hopper_outside"),R?y(R,6,4,0,10,8,4,"hopper_outside"):_(6,0,6,10,4,10,"hopper_outside");else if(/chest$/.test(A)){let o=R,h=t.get(a)?.side,{body:[b,w,S,C],lock:E}=ho(h,o),N={u:"chest_top",d:"chest_top",front:"chest_side",back:"chest_side",left:"chest_side",right:"chest_side"};!h&&o&&(N[o]="chest_front");let V={keep:1,only:uf.filter(H=>H!==h)};_(b,0,w,S,14,C,N,V),E&&_(E[0],7,E[1],E[2],11,E[3],"iron_block",V)}else if(A==="decorated_pot")_(1,0,1,15,16,15,"decorated_pot_side",{keep:1,uv:{all:[0,0,16,16],u:[0,0,14,14],d:[0,0,14,14]}}),_(5,16,5,11,17,11,"hardened_clay"),_(4,17,4,12,20,12,"hardened_clay");else if(/^(water_)?cauldron$/.test(A)){_(0,3,0,16,16,16,v,{keep:1});for(let[o,h]of[[0,0],[12,0],[0,12],[12,12]])_(o,0,h,o+4,3,h+4,"cauldron_side");A!=="cauldron"&&_(2,14,2,14,15.9,14,"water_still_grey",{only:["u"]})}else if(A==="lightning_rod")_(7,0,7,9,12,9,"lightning_rod",{uv:{all:[0,4,2,16],u:[2,0,4,2],d:[2,0,4,2]}}),_(6,12,6,10,16,10,"lightning_rod",{uv:{all:[0,0,4,4],u:[4,0,8,4]}});else if(/_bed$/.test(A))_(0,3,0,16,9,16,"wool_colored_"+A.replace("_bed","").replace("light_gray","silver")),/head/.test(d)&&y(R||"back",1,9,.5,15,9.6,8,"wool_colored_white");else if(A==="enchanting_table")_(0,0,0,16,12,16,{u:"enchanting_table_top",d:"obsidian",front:"enchanting_table_side",back:"enchanting_table_side",left:"enchanting_table_side",right:"enchanting_table_side"});else if(/anvil$/.test(A)){let o=/left|right/.test(R)?"left":"front";_(2,0,2,14,4,14,"anvil_base"),y(o,4,4,3,12,5,13,"anvil_base"),y(o,6,5,4,10,10,12,"anvil_base"),y(o,3,10,0,13,16,16,"anvil_base",{keep:1})}else if(A==="stonecutter")_(0,0,0,16,9,16,{u:"stonecutter2_top",d:"stonecutter2_bottom",front:"stonecutter2_side",back:"stonecutter2_side",left:"stonecutter2_side",right:"stonecutter2_side"});else if(/_(head|skull)$/.test(A))R&&!/floor/.test(d)?y(R,4,4,8,12,12,16,"planks_big_oak"):_(4,0,4,12,8,12,"planks_big_oak");else if(/item_frame$/.test(A))y(R||"front",2,2,15,14,14,16,"item_frame");else if(/_shelf$/.test(A))y(R||"front",0,0,11,16,16,16,A);else if(A==="lever"){let o={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,6,9,8]};R?(y(R,5,4,13,11,12,16,"cobblestone"),y(R,7,7,5,9,9,13,"lever",{uv:{all:[7,8,9,16]}})):(_(5,0,4,11,3,12,"cobblestone"),_(7,3,7,9,12,9,"lever",{uv:o}))}else if(A==="redstone_wire"){let o=w=>{let S=u(w);return S&&/^(redstone_wire|repeater|comparator|redstone_torch|lever|redstone_block|dispenser|observer)$/.test(S[3])},h=o("left")||o("right"),b=o("front")||o("back");h===b?_(0,0,0,16,.3,16,"redstone_dust_cross",{only:["u"]}):_(0,0,0,16,.3,16,"redstone_dust_line",{only:["u"],rot:{u:h?1:0}})}else if(A==="repeater"||A==="comparator"){let o=R||"front",h={front:[7,6,9,11],back:[7,6,9,11],left:[7,6,9,11],right:[7,6,9,11],u:[7,6,9,8]},b={front:0,left:3,back:2,right:1}[o];_(0,0,0,16,2,16,{u:A+"_off",d:"stone_slab_top",front:"stone_slab_top",back:"stone_slab_top",left:"stone_slab_top",right:"stone_slab_top"},{rot:{u:b}});let w=(S,C)=>y(o,S,2,C,S+2,7,C+2,"redstone_torch_off",{uv:h});A==="repeater"?(w(7,2),w(7,4+2*+(/delay_(\d)/.exec(d)?.[1]||1))):(w(7,2),w(4,11),w(10,11))}else if(/^(sticky_)?piston$/.test(A)){let o=/(^|\+)up/.test(d)?"u":/(^|\+)down/.test(d)?"d":R||"u",h={u:"d",d:"u",...Ft}[o],b={};for(let S of["u","d","front","back","left","right"])b[S]=S===o?A==="piston"?"planks_oak":"piston_top_sticky":S===h?"piston_bottom":"piston_side";let w=o==="u"?{}:o==="d"?{front:2,back:2,left:2,right:2}:{front:{u:0,d:2,left:1,right:3},back:{u:2,d:0,left:3,right:1},left:{u:3,d:3,front:3,back:1},right:{u:1,d:1,front:1,back:3}}[o];_(0,0,0,16,16,16,b,{rot:w})}else if(A==="end_rod")_(7,0,7,9,16,9,"quartz_block_side");else if(A==="bell")_(5,4,5,11,11,11,"gold_block"),_(4,4,4,12,6,12,"gold_block"),_(7,11,7,9,16,9,"planks_big_oak");else{let o=A.match(/_(log|wood|stem)$|^(hay_block|.*basalt|.*pillar)$/),h=o?Js(d):"y",b=h==="x"?{front:1,back:1,u:1,d:1}:h==="z"?{left:1,right:1}:null;/^(loom|crafting_table|furnace|smoker|blast_furnace|cartography_table|chiseled_bookshelf|beehive|barrel)$/.test(A)?_(0,0,0,16,16,16,v,{rot:{u:{front:0,left:3,back:2,right:1}[R||"front"]}}):_(0,0,0,16,16,16,v,b?{rot:b}:{})}}return r}var an=`
acacia_shelf acacia_trapdoor amethyst_block amethyst_cluster ancient_debris_side ancient_debris_top angler_pottery_pattern anvil_base
anvil_top_damaged_0 anvil_top_damaged_1 anvil_top_damaged_2 archer_pottery_pattern arms_up_pottery_pattern azalea_leaves azalea_leaves_flowers
azalea_leaves_flowers_opaque azalea_leaves_opaque azalea_plant azalea_side azalea_top bamboo_block bamboo_block_top bamboo_door_bottom bamboo_door_top
bamboo_fence bamboo_fence_gate bamboo_leaf bamboo_mosaic bamboo_planks bamboo_sapling bamboo_shelf bamboo_singleleaf bamboo_small_leaf bamboo_stem
bamboo_trapdoor barrel_bottom barrel_side barrel_top barrel_top_open barrier basalt_side basalt_top beacon bed_feet_end bed_feet_side bed_feet_top
bed_head_end bed_head_side bed_head_top bedrock bee_nest_bottom bee_nest_front bee_nest_front_honey bee_nest_side bee_nest_top beehive_front
beehive_front_honey beehive_side beehive_top beetroots_stage_0 beetroots_stage_1 beetroots_stage_2 beetroots_stage_3 bell_bottom bell_side bell_top
big_dripleaf_side1 big_dripleaf_side2 big_dripleaf_stem big_dripleaf_top birch_shelf birch_trapdoor black_candle black_candle_lit blackstone
blackstone_top blade_pottery_pattern blast_furnace_front_off blast_furnace_front_on blast_furnace_side blast_furnace_top blue_candle blue_candle_lit
blue_ice bone_block_side bone_block_top bookshelf border brewer_pottery_pattern brewing_stand brewing_stand_base brick brittle_ice_0 brittle_ice_1
brittle_ice_2 brittle_ice_3 brown_candle brown_candle_lit bubble_column_down_top_a bubble_column_down_top_b bubble_column_down_top_c
bubble_column_down_top_d bubble_column_inner_a bubble_column_inner_b bubble_column_outer_a bubble_column_outer_b bubble_column_outer_c
bubble_column_outer_d bubble_column_outer_e bubble_column_outer_f bubble_column_outer_g bubble_column_outer_h bubble_column_up_top_a
bubble_column_up_top_b bubble_column_up_top_c bubble_column_up_top_d budding_amethyst burn_pottery_pattern bush cactus_bottom cactus_flower
cactus_side cactus_top cake_bottom cake_inner cake_side cake_top calcite calcite_pillar_side calcite_pillar_top calibrated_sculk_sensor_amethyst
calibrated_sculk_sensor_input_side calibrated_sculk_sensor_top camera_back camera_front camera_side camera_top campfire campfire_log campfire_log_lit
candle candle_lit carried_waterlily carrots_stage3 carrots_stage_0 carrots_stage_1 carrots_stage_2 carrots_stage_3 cartography_table_side1
cartography_table_side2 cartography_table_side3 cartography_table_top cauldron_bottom cauldron_inner cauldron_side cauldron_top cauldron_water
cauldron_water_placeholder cave_vines_body cave_vines_body_berries cave_vines_head cave_vines_head_berries chain1 chain2 chain_command_block_back
chain_command_block_conditional chain_command_block_front chain_command_block_side cherry_door_bottom cherry_door_top cherry_leaves
cherry_leaves_opaque cherry_log_side cherry_log_top cherry_planks cherry_sapling cherry_shelf cherry_trapdoor chest_front chest_side chest_top
chiseled_bookshelf_empty chiseled_bookshelf_occupied chiseled_bookshelf_side chiseled_bookshelf_top chiseled_cinnabar chiseled_copper
chiseled_deepslate chiseled_nether_bricks chiseled_packed_ice chiseled_polished_blackstone chiseled_resin_bricks chiseled_soulshale chiseled_sulfur
chiseled_tuff chiseled_tuff_bricks chiseled_tuff_bricks_top chiseled_tuff_top chorus_flower chorus_flower_dead chorus_plant cinnabar cinnabar_bricks
clay coal_block coal_ore coarse_dirt cobbled_deepslate cobblestone cobblestone_mossy cocoa_stage_0 cocoa_stage_1 cocoa_stage_2 command_block
command_block_back command_block_conditional command_block_front command_block_side comparator_off comparator_on compost compost_ready
composter_bottom composter_side composter_top concrete_black concrete_blue concrete_brown concrete_cyan concrete_gray concrete_green
concrete_light_blue concrete_lime concrete_magenta concrete_orange concrete_pink concrete_powder_black concrete_powder_blue concrete_powder_brown
concrete_powder_cyan concrete_powder_gray concrete_powder_green concrete_powder_light_blue concrete_powder_lime concrete_powder_magenta
concrete_powder_orange concrete_powder_pink concrete_powder_purple concrete_powder_red concrete_powder_silver concrete_powder_white
concrete_powder_yellow concrete_purple concrete_red concrete_silver concrete_white concrete_yellow conduit_cage conduit_wind_horizontal
conduit_wind_vertical copper_bars copper_block copper_bulb copper_bulb_lit copper_bulb_lit_powered copper_bulb_powered copper_chain1 copper_chain2
copper_chest_inventory_front copper_chest_inventory_side copper_chest_inventory_top copper_door_bottom copper_door_top copper_grate copper_lantern
copper_ore copper_torch copper_trapdoor coral_blue coral_blue_dead coral_fan_blue coral_fan_blue_dead coral_fan_pink coral_fan_pink_dead
coral_fan_purple coral_fan_purple_dead coral_fan_red coral_fan_red_dead coral_fan_yellow coral_fan_yellow_dead coral_pink coral_pink_dead
coral_plant_blue coral_plant_blue_dead coral_plant_pink coral_plant_pink_dead coral_plant_purple coral_plant_purple_dead coral_plant_red
coral_plant_red_dead coral_plant_yellow coral_plant_yellow_dead coral_purple coral_purple_dead coral_red coral_red_dead coral_yellow coral_yellow_dead
cracked_deepslate_bricks cracked_deepslate_tiles cracked_nether_bricks cracked_polished_blackstone_bricks crafter_bottom crafter_east
crafter_east_crafting crafter_east_triggered crafter_north crafter_north_crafting crafter_south crafter_south_triggered crafter_top
crafter_top_crafting crafter_top_triggered crafter_west crafter_west_crafting crafter_west_triggered crafting_table_front crafting_table_side
crafting_table_top creaking_heart_side_active creaking_heart_side_dormant creaking_heart_side_inactive creaking_heart_top_active
creaking_heart_top_dormant creaking_heart_top_inactive crimson_fungus crimson_nylium_side crimson_nylium_top crimson_roots crimson_roots_pot
crimson_shelf crying_obsidian cut_copper cyan_candle cyan_candle_lit danger_pottery_pattern dark_oak_shelf dark_oak_trapdoor
daylight_detector_inverted_top daylight_detector_side daylight_detector_top deadbush decorated_pot_base decorated_pot_side deepslate deepslate_bricks
deepslate_coal_ore deepslate_copper_ore deepslate_diamond_ore deepslate_emerald_ore deepslate_gold_ore deepslate_iron_ore deepslate_lapis_ore
deepslate_redstone_ore deepslate_tiles deepslate_top diamond_block diamond_ore dirt dirt_podzol_side dirt_podzol_top dirt_with_roots
dispenser_front_horizontal dispenser_front_vertical door_acacia_lower door_acacia_upper door_birch_lower door_birch_upper door_dark_oak_lower
door_dark_oak_upper door_iron_lower door_iron_upper door_jungle_lower door_jungle_upper door_spruce_lower door_spruce_upper door_wood_lower
door_wood_upper double_plant_fern_bottom double_plant_fern_carried double_plant_fern_top double_plant_grass_bottom double_plant_grass_carried
double_plant_grass_top double_plant_paeonia_bottom double_plant_paeonia_top double_plant_rose_bottom double_plant_rose_top double_plant_sunflower_back
double_plant_sunflower_bottom double_plant_sunflower_front double_plant_sunflower_top double_plant_syringa_bottom double_plant_syringa_top dragon_egg
dried_ghast_state_1_back dried_ghast_state_1_bottom dried_ghast_state_1_front dried_ghast_state_1_left dried_ghast_state_1_right
dried_ghast_state_1_tentacles dried_ghast_state_1_top dried_ghast_state_2_back dried_ghast_state_2_bottom dried_ghast_state_2_front
dried_ghast_state_2_left dried_ghast_state_2_right dried_ghast_state_2_tentacles dried_ghast_state_2_top dried_ghast_state_3_back
dried_ghast_state_3_bottom dried_ghast_state_3_front dried_ghast_state_3_left dried_ghast_state_3_right dried_ghast_state_3_tentacles
dried_ghast_state_3_top dried_ghast_state_4_back dried_ghast_state_4_bottom dried_ghast_state_4_front dried_ghast_state_4_left
dried_ghast_state_4_right dried_ghast_state_4_tentacles dried_ghast_state_4_top dried_kelp_side_a dried_kelp_side_b dried_kelp_top dripstone_block
dropper_front_horizontal dropper_front_vertical emerald_block emerald_ore enchanting_table_bottom enchanting_table_side enchanting_table_top
end_bricks end_gateway end_portal end_rod end_stone ender_chest_front ender_chest_side ender_chest_top endframe_eye endframe_side endframe_top
explorer_pottery_pattern exposed_chiseled_copper exposed_copper exposed_copper_bars exposed_copper_bulb exposed_copper_bulb_lit
exposed_copper_bulb_lit_powered exposed_copper_bulb_powered exposed_copper_chain1 exposed_copper_chain2 exposed_copper_chest_inventory_front
exposed_copper_chest_inventory_side exposed_copper_chest_inventory_top exposed_copper_door_bottom exposed_copper_door_top exposed_copper_grate
exposed_copper_lantern exposed_copper_trapdoor exposed_cut_copper exposed_lightning_rod eyeblossom_blooming eyeblossom_dormant
eyeblossom_eyes_blooming eyeblossom_stem_blooming farmland_dry farmland_wet fern fern_carried fire_0 fire_0_placeholder fire_1 fire_1_placeholder
firefly_bush firefly_bush_firefly fletcher_table_side1 fletcher_table_side2 fletcher_table_top flow_pottery_pattern flower_allium flower_blue_orchid
flower_cornflower flower_dandelion flower_houstonia flower_lily_of_the_valley flower_oxeye_daisy flower_paeonia flower_pot flower_rose
flower_rose_blue flower_tulip_orange flower_tulip_pink flower_tulip_red flower_tulip_white flower_wither_rose flowering_azalea_side
flowering_azalea_top friend_pottery_pattern frogspawn frosted_ice_0 frosted_ice_1 frosted_ice_2 frosted_ice_3 furnace_front_off furnace_front_on
furnace_side furnace_top gilded_blackstone glass glass_black glass_blue glass_brown glass_cyan glass_gray glass_green glass_light_blue glass_lime
glass_magenta glass_orange glass_pane_top glass_pane_top_black glass_pane_top_blue glass_pane_top_brown glass_pane_top_cyan glass_pane_top_gray
glass_pane_top_green glass_pane_top_light_blue glass_pane_top_lime glass_pane_top_magenta glass_pane_top_orange glass_pane_top_pink
glass_pane_top_purple glass_pane_top_red glass_pane_top_silver glass_pane_top_white glass_pane_top_yellow glass_pink glass_purple glass_red
glass_silver glass_white glass_yellow glazed_terracotta_black glazed_terracotta_blue glazed_terracotta_brown glazed_terracotta_cyan
glazed_terracotta_gray glazed_terracotta_green glazed_terracotta_light_blue glazed_terracotta_lime glazed_terracotta_magenta glazed_terracotta_orange
glazed_terracotta_pink glazed_terracotta_purple glazed_terracotta_red glazed_terracotta_silver glazed_terracotta_white glazed_terracotta_yellow
glow_item_frame glow_lichen glowing_obsidian glowstone gold_block gold_ore golden_dandelion grass_block_snow grass_carried grass_path_side
grass_path_top grass_side grass_side_carried grass_side_snowed grass_top gravel gray_candle gray_candle_lit green_candle green_candle_lit
grindstone_pivot grindstone_round grindstone_side guster_pottery_pattern hanging_roots hardened_clay hardened_clay_stained_black
hardened_clay_stained_blue hardened_clay_stained_brown hardened_clay_stained_cyan hardened_clay_stained_gray hardened_clay_stained_green
hardened_clay_stained_light_blue hardened_clay_stained_lime hardened_clay_stained_magenta hardened_clay_stained_orange hardened_clay_stained_pink
hardened_clay_stained_purple hardened_clay_stained_red hardened_clay_stained_silver hardened_clay_stained_white hardened_clay_stained_yellow
hay_block_side hay_block_top heart_pottery_pattern heartbreak_pottery_pattern heavy_core honey_bottom honey_side honey_top honeycomb hopper_inside
hopper_outside hopper_top howl_pottery_pattern ice ice_crystal ice_packed icicle_base icicle_frustrum icicle_middle icicle_side icicle_tip
icicle_tip_merge icicle_top iron_bars iron_block iron_ore iron_trapdoor itemframe_background jigsaw_back jigsaw_front jigsaw_lock jigsaw_side
jukebox_bottom jukebox_side jukebox_top jungle_shelf jungle_trapdoor kelp_a kelp_b kelp_c kelp_d kelp_top kelp_top_bulb ladder lantern lapis_block
lapis_ore large_amethyst_bud lava_flow lava_placeholder lava_still leaf_litter leaves_acacia leaves_acacia_carried leaves_acacia_opaque leaves_big_oak
leaves_big_oak_carried leaves_big_oak_opaque leaves_birch leaves_birch_carried leaves_birch_opaque leaves_jungle leaves_jungle_carried
leaves_jungle_opaque leaves_oak leaves_oak_carried leaves_oak_opaque leaves_spruce leaves_spruce_carried leaves_spruce_opaque lectern_base
lectern_front lectern_sides lectern_top lever light_blue_candle light_blue_candle_lit light_gray_candle light_gray_candle_lit lightning_rod
lightning_rod_powered lime_candle lime_candle_lit lodestone_side lodestone_top log_acacia log_acacia_top log_big_oak log_big_oak_top log_birch
log_birch_top log_jungle log_jungle_top log_oak log_oak_top log_spruce log_spruce_top loom_bottom loom_front loom_side loom_top magenta_candle
magenta_candle_lit magma mangrove_door_bottom mangrove_door_top mangrove_leaves mangrove_leaves_carried mangrove_leaves_opaque mangrove_log_side
mangrove_log_top mangrove_planks mangrove_propagule mangrove_propagule_hanging mangrove_roots_side mangrove_roots_top mangrove_shelf mangrove_trapdoor
medium_amethyst_bud melon_side melon_stem_connected melon_stem_disconnected melon_top miner_pottery_pattern mob_spawner moss_block
mourner_pottery_pattern mud mud_bricks muddy_mangrove_roots_side muddy_mangrove_roots_top mushroom_block_inside mushroom_block_skin_brown
mushroom_block_skin_red mushroom_block_skin_stem mushroom_brown mushroom_red mycelium_side mycelium_top nether_brick nether_gold_ore nether_sprouts
nether_wart_block nether_wart_stage_0 nether_wart_stage_1 nether_wart_stage_2 netherite_block netherrack noteblock oak_shelf observer_back
observer_back_lit observer_front observer_side observer_top obsidian ochre_froglight_side ochre_froglight_top orange_candle orange_candle_lit
orange_poplar_leaves orange_poplar_leaves_opaque oxidized_chiseled_copper oxidized_copper oxidized_copper_bars oxidized_copper_bulb
oxidized_copper_bulb_lit oxidized_copper_bulb_lit_powered oxidized_copper_bulb_powered oxidized_copper_chain1 oxidized_copper_chain2
oxidized_copper_chest_inventory_front oxidized_copper_chest_inventory_side oxidized_copper_chest_inventory_top oxidized_copper_door_bottom
oxidized_copper_door_top oxidized_copper_grate oxidized_copper_lantern oxidized_copper_trapdoor oxidized_cut_copper oxidized_lightning_rod
packed_ice_bricks packed_mud pale_hanging_moss_middle pale_hanging_moss_tip pale_moss pale_moss_block pale_moss_carpet_side_base
pale_moss_carpet_side_tip pale_oak_door_bottom pale_oak_door_top pale_oak_leaves pale_oak_leaves_opaque pale_oak_log_side pale_oak_log_top
pale_oak_planks pale_oak_sapling pale_oak_shelf pale_oak_trapdoor pearlescent_froglight_side pearlescent_froglight_top pink_candle pink_candle_lit
pink_petals pink_petals_stem piston_bottom piston_inner piston_side piston_top_sticky pitcher_crop_bottom pitcher_crop_bottom_stage_1
pitcher_crop_bottom_stage_2 pitcher_crop_bottom_stage_3 pitcher_crop_bottom_stage_4 pitcher_crop_side pitcher_crop_top pitcher_crop_top_stage_3
pitcher_crop_top_stage_4 planks_acacia planks_big_oak planks_birch planks_jungle planks_oak planks_spruce plenty_pottery_pattern
pointed_dripstone_down_base pointed_dripstone_down_frustum pointed_dripstone_down_merge pointed_dripstone_down_middle pointed_dripstone_down_tip
pointed_dripstone_up_base pointed_dripstone_up_frustum pointed_dripstone_up_merge pointed_dripstone_up_middle pointed_dripstone_up_tip
polished_basalt_side polished_basalt_top polished_blackstone polished_blackstone_bricks polished_calcite polished_calcite_bricks
polished_calcite_slab_side polished_cinnabar polished_deepslate polished_sulfur polished_tuff poplar_door_bottom poplar_door_top poplar_log_side
poplar_log_top poplar_planks poplar_sapling poplar_shelf poplar_trapdoor portal portal_placeholder potatoes_stage_0 potatoes_stage_1 potatoes_stage_2
potatoes_stage_3 potent_sulfur potted_azalea_bush_plant potted_azalea_bush_side potted_azalea_bush_top potted_flowering_azalea_bush_plant
potted_flowering_azalea_bush_side potted_flowering_azalea_bush_top powder_snow prismarine_bricks prismarine_dark prismarine_rough
prize_pottery_pattern pumpkin_face_off pumpkin_face_on pumpkin_side pumpkin_stem_connected pumpkin_stem_disconnected pumpkin_top purple_candle
purple_candle_lit purpur_block purpur_pillar purpur_pillar_top quartz_block_bottom quartz_block_chiseled quartz_block_chiseled_top quartz_block_lines
quartz_block_lines_top quartz_block_side quartz_block_top quartz_bricks quartz_ore rail_activator rail_activator_powered rail_detector
rail_detector_powered rail_golden rail_golden_powered rail_normal_turned raw_copper_block raw_gold_block raw_iron_block reactor_core_stage_0
reactor_core_stage_1 reactor_core_stage_2 red_candle red_candle_lit red_nether_brick red_poplar_leaves red_poplar_leaves_opaque red_sand
red_sandstone_bottom red_sandstone_carved red_sandstone_normal red_sandstone_smooth red_sandstone_top red_shrub redstone_block redstone_dust_cross
redstone_dust_line redstone_lamp_off redstone_lamp_on redstone_ore redstone_torch_off redstone_torch_on reeds reinforced_deepslate_bottom
reinforced_deepslate_side reinforced_deepslate_top repeater_off repeater_on repeating_command_block_back repeating_command_block_conditional
repeating_command_block_front repeating_command_block_side resin_block resin_bricks resin_clump respawn_anchor_bottom respawn_anchor_side0
respawn_anchor_side1 respawn_anchor_side2 respawn_anchor_side3 respawn_anchor_side4 respawn_anchor_top respawn_anchor_top_off sand sandstone_bottom
sandstone_carved sandstone_normal sandstone_smooth sandstone_top sapling_acacia sapling_birch sapling_jungle sapling_oak sapling_roofed_oak
sapling_spruce scaffolding_bottom scaffolding_side scaffolding_top scrape_pottery_pattern sculk sculk_catalyst_bottom sculk_catalyst_side
sculk_catalyst_side_bloom sculk_catalyst_top sculk_catalyst_top_bloom sculk_sensor_bottom sculk_sensor_side sculk_sensor_tendril_active
sculk_sensor_tendril_inactive sculk_sensor_top sculk_shrieker_bottom sculk_shrieker_can_summon_inner_top sculk_shrieker_inner_top sculk_shrieker_side
sculk_shrieker_top sculk_vein sea_lantern sea_pickle seagrass seagrass_carried seagrass_doubletall_bottom_a seagrass_doubletall_bottom_b
seagrass_doubletall_top_a seagrass_doubletall_top_b sheaf_pottery_pattern shelf_mushroom_large shelf_mushroom_small shelter_pottery_pattern
short_dry_grass shroomlight shulker_top_black shulker_top_blue shulker_top_brown shulker_top_cyan shulker_top_gray shulker_top_green
shulker_top_light_blue shulker_top_lime shulker_top_magenta shulker_top_orange shulker_top_pink shulker_top_purple shulker_top_red shulker_top_silver
shulker_top_undyed shulker_top_white shulker_top_yellow skull_pottery_pattern slime small_amethyst_bud small_dripleaf_side small_dripleaf_stem_bottom
small_dripleaf_stem_top small_dripleaf_top smithing_table_bottom smithing_table_front smithing_table_side smithing_table_top smoker_bottom
smoker_front_off smoker_front_on smoker_side smoker_top smooth_basalt sniffer_egg_not_cracked_bottom sniffer_egg_not_cracked_east
sniffer_egg_not_cracked_north sniffer_egg_not_cracked_south sniffer_egg_not_cracked_top sniffer_egg_not_cracked_west
sniffer_egg_slightly_cracked_bottom sniffer_egg_slightly_cracked_east sniffer_egg_slightly_cracked_north sniffer_egg_slightly_cracked_south
sniffer_egg_slightly_cracked_top sniffer_egg_slightly_cracked_west sniffer_egg_very_cracked_bottom sniffer_egg_very_cracked_east
sniffer_egg_very_cracked_north sniffer_egg_very_cracked_south sniffer_egg_very_cracked_top sniffer_egg_very_cracked_west snort_pottery_pattern snow
snow_bricks soul_campfire soul_campfire_log_lit soul_fire_0 soul_fire_1 soul_lantern soul_sand soul_soil soul_torch sponge sponge_wet spore_blossom
spore_blossom_base spruce_shelf spruce_trapdoor stone stone_andesite stone_andesite_smooth stone_diorite stone_diorite_smooth stone_granite
stone_granite_smooth stone_slab_side stone_slab_top stonebrick stonebrick_carved stonebrick_cracked stonebrick_mossy stonecutter2_bottom
stonecutter2_saw stonecutter2_side stonecutter2_top stonecutter_bottom stonecutter_other_side stonecutter_side stonecutter_top straw_bed
stripped_acacia_log stripped_acacia_log_top stripped_bamboo_block stripped_bamboo_block_top stripped_birch_log stripped_birch_log_top
stripped_cherry_log_side stripped_cherry_log_top stripped_dark_oak_log stripped_dark_oak_log_top stripped_jungle_log stripped_jungle_log_top
stripped_mangrove_log_side stripped_mangrove_log_top stripped_oak_log stripped_oak_log_top stripped_pale_oak_log_side stripped_pale_oak_log_top
stripped_poplar_log_side stripped_poplar_log_top stripped_poplar_side_log stripped_spruce_log stripped_spruce_log_top structure_air structure_block
structure_block_corner structure_block_data structure_block_export structure_block_load structure_block_save structure_void sulfur sulfur_bricks
sulfur_spike_down_base sulfur_spike_down_frustum sulfur_spike_down_middle sulfur_spike_down_tip sulfur_spike_down_tip_merge sulfur_spike_up_base
sulfur_spike_up_frustum sulfur_spike_up_middle sulfur_spike_up_tip sulfur_spike_up_tip_merge suspicious_gravel_0 suspicious_gravel_1
suspicious_gravel_2 suspicious_gravel_3 suspicious_sand_0 suspicious_sand_1 suspicious_sand_2 suspicious_sand_3 sweet_berry_bush_stage0
sweet_berry_bush_stage1 sweet_berry_bush_stage2 sweet_berry_bush_stage3 tall_dry_grass tallgrass tallgrass_carried target_side target_top tinted_glass
tnt_bottom tnt_side tnt_top torch_on torchflower torchflower_crop_stage_0 torchflower_crop_stage_1 trapdoor trapped_chest_front trial_spawner_bottom
trial_spawner_side trial_spawner_side_active trial_spawner_side_active_ominous trial_spawner_side_inactive trial_spawner_side_inactive_ominous
trial_spawner_top trial_spawner_top_active trial_spawner_top_active_ominous trial_spawner_top_ejecting_reward
trial_spawner_top_ejecting_reward_ominous trial_spawner_top_inactive trial_spawner_top_inactive_ominous trial_spawner_top_open trip_wire
trip_wire_source tuff tuff_bricks turtle_egg_not_cracked turtle_egg_slightly_cracked turtle_egg_very_cracked twisting_vines_base twisting_vines_bottom
vault_bottom vault_bottom_ominous vault_front_ejecting vault_front_ejecting_ominous vault_front_off vault_front_off_ominous vault_front_on
vault_front_on_ominous vault_side_off vault_side_off_ominous vault_side_on vault_side_on_ominous vault_top vault_top_ejecting
vault_top_ejecting_ominous vault_top_ominous verdant_froglight_side verdant_froglight_top vine vine_carried warped_fungus warped_nylium_side
warped_nylium_top warped_roots warped_roots_pot warped_shelf warped_wart_block water_flow water_flow_grey water_placeholder water_still
water_still_grey waterlily weathered_chiseled_copper weathered_copper weathered_copper_bars weathered_copper_bulb weathered_copper_bulb_lit
weathered_copper_bulb_lit_powered weathered_copper_bulb_powered weathered_copper_chain1 weathered_copper_chain2 weathered_copper_chest_inventory_front
weathered_copper_chest_inventory_side weathered_copper_chest_inventory_top weathered_copper_door_bottom weathered_copper_door_top
weathered_copper_grate weathered_copper_lantern weathered_copper_trapdoor weathered_cut_copper weathered_lightning_rod web weeping_vines
weeping_vines_base weeping_vines_bottom weeping_vines_plant wheat_stage_0 wheat_stage_1 wheat_stage_2 wheat_stage_3 wheat_stage_4 wheat_stage_5
wheat_stage_6 wheat_stage_7 white_candle white_candle_lit wildflowers wildflowers_stem wool_colored_black wool_colored_blue wool_colored_brown
wool_colored_cyan wool_colored_gray wool_colored_green wool_colored_light_blue wool_colored_lime wool_colored_magenta wool_colored_orange
wool_colored_pink wool_colored_purple wool_colored_red wool_colored_silver wool_colored_white wool_colored_yellow yellow_candle yellow_candle_lit
yellow_poplar_leaves yellow_poplar_leaves_opaque
`.trim().split(/\s+/);var Hl=new Map;function R_(i){if(Hl.has(i))return Hl.get(i);let[e,t]=i.slice(6).split("|"),n=new jn(hf(e,to(t)),20,40,Gt);return Object.assign(n,{colorSpace:bt,magFilter:ft,minFilter:en,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),Hl.set(i,n),n}function mf(i,{W:e,D:t,mark:n}){let s=new Map;for(let r of i){let a=r[0]+(n&&r[5][6]==="guess"?"!":"");s.has(a)||s.set(a,[]),s.get(a).push(r)}return[...s].map(([r,a])=>{let l=[],c=[],f=[];a.forEach(([,v,_],M)=>{for(let m=0;m<4;m++)l.push(v[m*3]-e/2,v[m*3+1],t/2-v[m*3+2]),c.push(_[m*2],_[m*2+1]);let g=M*4;f.push(g,g+1,g+2,g,g+2,g+3)});let A=new Tt;A.setAttribute("position",new wt(l,3)),A.setAttribute("uv",new wt(c,2)),A.setIndex(f),A.computeVertexNormals();let d=r.endsWith("!"),u=new Et(A,new Ps({map:R_(d?r.slice(0,-1):r),color:d?"#ff9b3a":"#ffffff"}));return u.castShadow=u.receiveShadow=!0,u.userData={rows:a.map(v=>v[5]),worn:!0,pick:!0},u})}var Wl="9c563639d573368662bfaa47fcfe60403895f423ad7f493a645454534949493494949548484857c483977e483975a732c5646f3da5b6838a536a2b65c6e2b55e762d4667d3037f903a68b8e3eac7b2557bfab518cfba596cfbb58574bb29abeaa4e7c1ad5075c5924ab7a54c4648b23872b42ab5e90148c7b355774553146c5132887653a45d4422ad50000249494e5515156876ddd7e82331d9802d1b88f17175b0a18bf976654faf7475f555555da17f58bb78e4cdc3984cdc4974dccaa04bf9d7e4b9a5824899d7e4c8b391595428a295438b29545832755d5c1e6bd942affde5618fdeb6f74b622c2627d3075b732e4708e347b09c6a5cfc29df26253a54a3134a2a242952a242a5814b3b66c6c6bd746e6ac6c6b6cb5150515394ca164155b3a74a8fd3e5e2d02d2ceb35755f3cdb5392f47e493977a6551f756a6a5976253792b7fd291b7fd391b5fb58caff757046295946034f80d5f8c80d5f8c80d5f8c80d5f8c43c3ff743c3ff760cdffa60cdffa60cdffa60cdffa60cdffa60cdffa60cdffa60cdffa59c5f5b59c5f5b59c5f5b59c5f5b8460bbd7f493a678797898eaa55fd2798795a832f9567f2b7863e21286553dfcb987aff8dfd6fdfe0dd6d9dad8adddedb9c7a0e1c3c4666f1c4f65e664a22a7e5617b353535a363636adfa642f4f4b44a6c5534de8c999debd2aef4366243527c2672d6e28335782853972264527c267463222a523e2ae442c144675743f28282d131313534a494b54a494a5cdcdcd2cdcdcd25866265696b2885a6d29669712a83239494353b4c5829d91e82a293d85a597d83a194de2b0aa5dfaba56e5adc2de2a3bdd37212c3b98d89fe3b3ad5a4768ffcb83825e2b3ac57b5b29a7b5a268835e2585a472af795e46eaf8e566b2915959337377b8654a736363752e171b489a8eea3631397c954198214e4f5bbaa5b7595e57763676076f726b65e635b7977998f613d5fa5e395e998534e59438366a1a6b3210101036a6a69a77563b84d4d517807f80a6e765f985873e8926f38c9c5e2cdb38a70cae836beb3856adb5886cdb1866cda6a2a0fb0a09ec593d183755d38f754820670462099963346080a0f02d2f8f0603c2001577880373a3e0495b2402489c705ea9180a9309f0e061010d6658f0191b2034649a727e5536225949d24d5155261772d14ab5d537dbd2a2c154b93e384203e599b548438b22a8363329b9b943e2e3e43e9c737364209c08e212107d7d730cfd5d60f1af150a69278c888888088888809c51377c06c5069c5739bd8976bfd8966af9d5639b964e3659950385bc6b507be6a4e7bc694d6b5674d7c16d537c06c4f6a06e4dc7d7e786756e49fbf6a5073157cf7827b787335cd17807a768cb549a7857d798a0219f98d878289f232e67d76738ceb73d5867e797cf5b9f77c767273053c58766f6c6c65598a867d796a118a08857d797a7262f689807c6d1ba3f78f87825b821b46847c776a323305847c786d8c8426867e7a84141418353535528141832c262c64f4f4f57f725dd81725dc81725dc726d65b686052e7b7061b7e7161a706364f8c6464b736364f81735fd82745fd82735fd816a46f81673ff78492ac9654318664231852443f899542d866412d6493c3678d2c1ed6b1b1b6831f1f57e082a47f082948234533210a3cbbf6b517117c7c62b9387e7f493a642332124b321746a6d71f433724383745ff6b4f2958d4f41482493b3505053747474774a4a4ca5c5d599536a6bd4e6858c73674ec6b645fb505b73869494b83737375575759662ede49798d8d986604377b583995c3f18490684d97a7a7af636262ba35c397a85f3d8d0c290bdcd2b0e49311854d34195c4c3c38c2c1c199e724f8a4785596a503166a503168b6c3e88d6f4288484847476d2647d7e7d98080808537e2d4979597757655ef827f8bf62542678342258378023639871f6f6c536732811b6897c7ef9a7d93f0d091029389896888181594888889c8f8f59c8f8f577757549489896a89f9f69d97976aaa1a18b1a7a74b0a6a64918e8e3a9a0a06bdb7b76b4aeae6bfb8b89c5bfbf4c5bfbf4aba9a93bfb8b85ebe8e85e6e0e05e6e6e6bf0efef3f0efef3e0dddd2ece9e9426311e826311e8323b27b866c5d67a7a7af626161b2acb58b6c8874a0f0b196322e39f814b55fdae0a2711191f508131b5d0c6bbfdcdf9e51f2f2ad111e2282a3a3d524463ec97a37bf5b7961f79463779b77656a17e685866c596876c5a9c29164bc39063c886a5997c655358269555a37c6b7a37a6969f796669976647a47b6a7a27e69596856aba17d6969b7a6569f786878c7e7af6c6265eee8a265857d80f8f67478522c0f47c7d7c93c5c335d58e35fdda247fd99736fd99736f58532b99e98707c0a782fad9b6ffc5b485a7c473879f89b8f2fa2a8b507993b94ac2bfa9cd7ff7baf5ffb3ca8ff8a8796f7c45352814126835887ef5d8e1fa639d4ef5a812175ea547f292d1746f7149b707a4087d483976e5f57b8cb5fd38cb5fd48ab4fc487b2fc45c5b5bf79715ef797878c6e6e6e9382b269b0d6db81919190334cb20664c3304c7f9904c4c4c0667f3306699d807fcc190b24cd80d87f330aad2d961818180314aab1624a3114a7b9314a4a4a1627b3116293d117bc5181ab4ad11d17b311e97ba027b3dab193313119393931f6f6f62dddd311f27fa507f3fb2099333309999990ffffff0e5e5330441e2082f418bb786a56a34777de535a5eb758e43f5fa5d1fa3c637dd064c099b935caeb9bb676e3098cb63c35890a6a8fbcd4cbfeac059d946740f70837a451030d6ac8354ff6d03e791866b8a06625faa9785f4e772a38965437947a4139b9b9b57f6b42888888809393936847f7f6505e615767a6cf4960154657316a492e1538e8e8e78c8c8c77f493a6a1735c8985e44025171004a3c5b04d33240575b5b13a2a2404c532a0716d8a0687635196586d1a254261a24e4f176465618f3d2f1876b621d2b2a11ba85231a689266a68b0c47b473877c4839752565edf192125fbbc3a7fbb9356e5941eb313135343424454c4a4c47d4839792b8fe2a5c4fc88eb4fa39cbbf8898b8f789ebcf89a4c3fc8b6cdfb9a0bdf888eb4fa3898b88bdcdcdc688817b6cbcaca475432b6221b253504651f2d262ff3e363ff5635226794d35870483289c7a4a4996e4d957832b457832b457832b457832b4578a2c4578a2c47d6137a6b5c55e1f438c36b768d8a17ecbfd05c155dd7e27cd9691a7abababa95949492d740b2848282a97979792c730c38b8a8ba828182741562a57a787a69d9a8f83d720eb8f8c869909090a2665094838183b7e7e7eb2f4c2f5686868da3794a9826538b9675447ae8a5356f5d43a238ac5746a2caf767970898937efc56f536ffffff062ac1767cb51fa77787bb9395998676157597593753c2f1a3442d162d9d7d2fc1b387c5544194966d47a6d55337977a49a3b261136d502f54c3c245947752c926548a8e775cfa12e997b646a2d8e3f1fc70302e471312f5828181c4c64267787777d544329367312a3763631460af5456d8746e4b3c2634b3c2736e2d2a36f2f2a59e78cae72921e78e8e8eb9a9a9ad6f911f7804a3a6242e3f6596e2d47d483973c393d289684f5443b302463b2d3caaa7839570511c82f2d8cbc5ba29a755cbd94b44f72584896f636532c161a373372ac14978527303034761316774111376f12138433d4056226265593b2989174447484646a4c44449686767f4645459626262d0f0b196f5e9b69fbf5ce6db64097e3831bdbc56187c35817654a284752a3856407b65546846da879a688889967848836ca3d756243e78654539f858509e84751a185750997f852a085852a1837508c70c54a1847509a7e74f9a80885a6ed98e6b5036368626676c6656b706966b70696676c66670766e7c7bebdfd8d0cff757a73a6a6f68c584e4b6c7bdbcfe4dad886e6a649e4dad96e6dcdbbece1e58f6f0f06d0668eada8397ef7b5db7a9a9a946161619616161b6e6961b7b965df643a2548e9b579738150b6b7d4b9687e5dab27e518c2a66748fb98ab7a90bdba85a324432b143c0af796a073518a2834f87355314774536881675a781675978b705f582685a7896d5e581675a781675978b705f582685a7896d5e559585c863636583531395302b326d9dad9bd4d5d5cd4d5d4c993a3764849497bcaa5b6626864494877d7988c8174f3d2b2887a6ec96897f68f4f26994887f495887e7590cc07590cc073b8229645842b6568130655872f7d3d16135d6c2b560772f4657b30364683896e7246a7378469f8fdfd163ac9e8345c4c562a29297b47387965411fd79835fc4731888b8b8bd9a9a9adc67718769229f67d22916aa7eaa6ac82ac6ac80ab5ede6e01e8e3da3e8e3d93ece7e03ebe6df3ece6df2ece6df2ebe5de376423ef73574af8f574ad7b695af896759c8a6e4af9a6e4ad82735ac9a6a4f9dea92fba6886bd79adb8d8f1c1d813122749927244b5412fc46070949a2c2769f2d255bf67212ba621c4b7611c5bb631d5bd66204b5621f27a23165b019056f1f1f15f0f0f055f371ea8f663df8c6e6e865462ccab4f2cf95c165a4f5250b666d65f50534fda09d9cea99d9cb806da7e7f6dabd816fb0c816eabdd963197ce58187df701b8210a3cb28183fa2a1b41c2d1c42d2f1e43d322044e4d19969221634bdbcfa33d8ca9a6d8cb9b6d8cb9c6dacea05e0d6aa2777618480a150e30511154e6b2973d5b1f72d3c255c2ad506c3ad507aa844987f493a60d1c223596d6de4d5e5af4d6561f0f202680f222880d1c2230a272f6098387d0e3d48807465440d1c2231f4142f1e3737f4b655ffc7cdaa408313b7acc8bff5a6128c337e095337f0852e760452e760453a8a0e53a8a0e57d48397b478479b0704077f493a6bb9f6c9f19347d19191e22c2e8c46a422421479873373b3e34f6520131a4d4464ad174ae36a44ea6a093e67a9e567209c48c1f1e37c7c7368b618b4d8dddd5f8bd1d27c4738770c05c48463c0a6c803105f7a2d561792e45f782e5401c18239252763723245393b4746b6a689584b3ac766143d675c4c9555451b49484e549191a25e493145c4d3355d4e34487694445a4f34447191a35a442f559483155a4932581613e5594c33546191a356412e656442f6554530678593a753473167946377f9fefe1eef9f945ad1d5f436866f38ccd1f38ccd1f476372f513e3354c3a2f46d735afc4c04b5abb5466cf619fc718e3256953302684f3047e7e7e488888958487867bdbcbdcc1c1c3b95675679a6b597a8a8a879f9f9f67a7a7a67877788767676673796977676767dededec6b5a4eb7b776f7606060b717171f797a79f727474f9b811b3af5d3c2a65b343c1ad507b29f49bc5b0763bfac745d791952dda59e64939241422c172ab85553a67b52478363016d2c2b3b190564a0824d6f6eeed3ebe3e26a5998c1988b814a69c882745a342715732300baff0594a5af443a46f4f4251f463b47f453a47f564858fff00000beaf664bba85b7b7aa5f6baae606bbae606bcaf616b9ad606b7aa5f6baae606bbae606bcaf616b9ad606827d7c7817c7b77e797877c77768dacc9f5d9cb9d5d6c7976d3c19172b5a386305e3a53c58386444e336c5ac7b992919274b71284e5b0a8fe2aa9ef2c272e3a74335ab65854f8f3e36c8b7140f65654dd1d62436416d4cc7d633997c5a2892a3b4c736424da36424da2e42529304453b283a4a73f4f5bb3f515ca315464a2f353ee213846e395363b314a5b92f343de818181a8f857656c6d67762675f7e4e3c0bdad7b2ed0cca5f14887a5148f7c52c2b3832c2b3833c4042c324348b33424ac384146c3c3f42c344448b37454bd37454bd3f4342c2e474cb37464fa2b2f37d2d2f33c4549478d3ebd0be5f4e487474749486d2744a6d588493e3c62b72654148a7c515897b5348d86317787935a85fe0a9a9a94748bff27388fd1a4a4a45868686969976f76c996e5557b5e55c7f6389c9d6399e9c6295e7d628486b5c44b6e5d56b946d769966d668966a66b8f6676e976e66a996f5618765c6d996e66d916c6618e697e5e9ea769010028413297620629285100c90980103068008307850d40b830d4258512640811388e8525aa798499d2d9daedad9ceeedd675ba9a9a9415151a335399d27248293158a9123f44482556e1c23aafd9470b91a3be45b44f176144ee8dac57a2aad4a1272328e8e873eaeced4f9c6283d1a532ad9b84bfd786288dd882b7";var Di=16,Rn=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},_f={flower_houstonia:["#eef0e4","#e8cf4a"],flower_tulip_red:["#c8321f"],flower_tulip_orange:["#e07f2c"],flower_tulip_white:["#e9efe9"],flower_tulip_pink:["#e3a6cc"],flower_rose:["#c4271f","#3a1212"],flower_dandelion:["#f7cf32"],flower_blue_orchid:["#2fa8e0","#e8f6ff"],flower_allium:["#b878e6"],flower_oxeye_daisy:["#f0f2ee","#efc93a"],flower_cornflower:["#4a6fe0","#2b3f9c"],flower_lily_of_the_valley:["#f4f8f6"],mushroom_red:["#cc2f24","#f3e6e0"],mushroom_brown:["#94704f"]},I_={rose:"#c4271f",syringa:"#c9a0d8",paeonia:"#e2b3df",fern:"",grass:"",sunflower:"#f2c02a"};function gf(){let i=new Uint8Array(an.length*Di*Di*4);return an.forEach((e,t)=>{let n=Wl.slice(t*7,t*7+7),s=[0,2,4].map(p=>parseInt(n.slice(p,p+2),16)),r=parseInt(n[6],16)*3/128,a=Rn(e)||1,l=()=>(a=(Math.imul(a,48271)>>>0)%2147483647||7)/2147483647;for(let p=0;p<5;p++)l();let c=(p,o)=>(t*Di*Di+(o&15)*Di+(p&15))*4,f=p=>[1,3,5].map(o=>parseInt(p.slice(o,o+2),16)),A=(p,o,h=1,b=s,w=255)=>{if(p<0||o<0||p>15||o>15)return;let S=c(p,o);for(let C=0;C<3;C++)i[S+C]=Math.max(0,Math.min(255,b[C]*h));i[S+3]=w},d=p=>{for(let o=0;o<Di;o++)for(let h=0;h<Di;h++){let b=p(h,o);b===null?A(h,o,0,s,0):Array.isArray(b)?A(h,o,b[0],b[1],b[2]??255):A(h,o,b)}},u=(p,o=1,h=1)=>{let b=Array.from({length:256},()=>l()*2-1);return(w,S)=>1+p*b[(S/h|0)*16+(w/o|0)&255]},v=(p,o,h,b,w,S=1)=>{for(let C=o;C<b;C++)for(let E=p;E<h;E++)A(E,C,S*(1+(l()-.5)*.06),w)},_=p=>{let o=u(.07,4,1),h=u(.035),b=[3,11,6,14].map(S=>S),w=[0,.03,-.03,.015];return(S,C)=>{p&&([S,C]=[C,S]);let E=C>>2,N=C&3;return(1.05+w[E])*o(S+E*5,C)*h(S,C)*(N===3?.8:N===0?1.04:1)*(S===b[E]&&N<3?.86:1)}},M=(p,o=.62,h=.16)=>{let b=Array.from({length:p},(S,C)=>[C%4*4+l()*3.4,(C/4|0)*16/Math.ceil(p/4)+l()*3,1+(l()-.5)*h*2]),w=u(.05);return(S,C)=>{let E=99,N=99,V=1;for(let[H,k,B]of b){let F=Math.min(Math.abs(S-H),16-Math.abs(S-H)),O=Math.min(Math.abs(C-k),16-Math.abs(C-k)),q=Math.hypot(F,O*1.15);q<E?(N=E,E=q,V=B):q<N&&(N=q)}return(N-E<.85?o:V*1.1)*w(S,C)}},g=(p,o,h=.72,b=1.1,w=o/2)=>{let S=u(r*.35+.025,2,1),C=Array.from({length:16},()=>1+(l()-.5)*.1);return(E,N)=>{let V=N/p|0,H=E+(V&1?w:0)&15,k=H/o|0,B=H%o===o-1,F=N%p===p-1;return B||F?h*S(E,N):C[V*4+k&15]*S(E,N)*(N%p===0||H%o===0?b:1.02)}},m=(p=1)=>{let o=u(r*.7*p+.015,4,1),h=u(r*.5*p+.015,2,2);return(b,w)=>o(b+w*3,w)*h(b,w)},y=(p=1)=>{let o=u(Math.max(.05,r*1.1)*p),h=u(r*.5,2,2);return(b,w)=>o(b,w)*h(b,w)},R=(p,o=1.1,h=.84)=>(b,w)=>p(b,w)*(w===0||b===0?o:w===15||b===15?h:1),D=p=>p.match(/(?:door_)?(acacia|birch|big_oak|dark_oak|iron|jungle|spruce|cherry|mangrove|pale_oak|bamboo|copper|poplar)/),I;if(/^glass(_|$)/.test(e)&&!/pane/.test(e)){let p=e==="glass";d((o,h)=>o===0||h===0||o===15||h===15?[1,p?[206,228,233]:s.map(b=>b*1.12),p?255:210]:o+h===7||o+h===8&&o>1&&o<6||o+h===21&&o>8&&o<13?[1,p?[240,250,252]:s.map(b=>b*1.25+14),p?255:170]:p?null:[1,s,122])}else if(/^glass_pane_top/.test(e))d(()=>[1.05,s.reduce((p,o)=>p+o)<60?[40,40,44]:s]);else if(e==="tinted_glass")d((p,o)=>[p===0||o===0||p===15||o===15?.8:1.1,s]);else if(e==="iron_bars"||/copper_bars/.test(e))d((p,o)=>p%4===1||p%4===2&&o%15<1?[p%4===1?1.05:.8,s]:o===0||o===15?[.85,s]:p%4===2?[.7,s]:null);else if(/^(leaves_|.*_leaves)/.test(e)){let p=/azalea/.test(e)?[100,134,48]:/birch/.test(e)?[96,128,62]:/spruce/.test(e)?[62,98,62]:/oak|jungle|acacia|mangrove/.test(e)&&!/pale/.test(e)?[72,118,38]:s,o=/opaque/.test(e),h=u(.24),b=u(.12,2,2),w=/flowers/.test(e);d((S,C)=>{let E=h(S,C)*b(S,C);return w&&h(C,S)>1.17?[1,[206,116,198]]:E<.8&&!o?null:[E*1.02,p]})}else if(e==="grass_top"||e==="grass_carried"){let p=u(.12),o=u(.05,3,2);d((h,b)=>[p(h,b)*o(h,b),[122,174,76]])}else if(/^grass_side/.test(e)||e==="grass_block_snow"){let p=u(.15),o=/snow/.test(e)?[240,250,252]:[122,174,76],h=Array.from({length:16},()=>3+(l()*2.2|0));d((b,w)=>w<h[b]?[p(b,w),o]:[p(b,w),[134,96,67]])}else if(/^(planks_|.*_planks$)|^bamboo_mosaic/.test(e))d(_());else if(/_shelf$/.test(e))d(_());else if(/^stripped_.*_top$|^(log_.*_top|.*_log_top)$/.test(e)){let p=/^stripped/.test(e),o=e.replace(/^stripped_|^log_|_log|_top/g,""),h=u(.05),b=an.indexOf("log_"+o)+1||an.indexOf(o+"_log_side")+1,w=b?[0,2,4].map(S=>parseInt(Wl.slice((b-1)*7+S,(b-1)*7+S+2),16)):s.map(S=>S*.6);d((S,C)=>{let E=Math.max(Math.abs(S-7.5),Math.abs(C-7.5))|0;return E===7?[h(S,C)*(p?.86:1),p?s:w]:[h(S,C)*(E%2?1.08:.93)*(E===0?.85:1),s.map(N=>p?N:N*1.05)]})}else if(/^stripped_.*log|^stripped_bamboo/.test(e)){let p=u(.06,1,6),o=u(.03);d((h,b)=>p(h,b)*o(h,b)*(h===0||h===15?.9:1.01))}else if(e==="log_birch"){let p=u(.04);d((o,h)=>{let b=Rn(e+":"+(h>>1)*7+(o>>2)*131)%7;return b<2&&(o+b)%4<3&&(h&1)===0?[.9,[62,60,56]]:[p(o,h),[216,214,206]]})}else if(/^log_|_log_side$|_log$/.test(e)){let p=Array.from({length:16},()=>1+(l()-.5)*.5),o=u(.16,1,4),h=u(.07);d((b,w)=>p[b]*o(b,w)*h(b,w))}else if(/^(brick|red_nether_brick|nether_brick|chiseled_nether_bricks|resin_bricks)$/.test(e)){let p=g(4,8,.74,1.08),o=e==="brick"?[152,134,124]:s.map(h=>h*.55);d((h,b)=>{let w=b/4|0,S=h+(w&1?4:0)&15;return b%4===3||S%8===7?[1,o]:p(h,b)*1.02})}else if(/^stonebrick|^(tuff_bricks|quartz_bricks|end_bricks|polished_blackstone_bricks|cracked_polished_blackstone_bricks|prismarine_bricks|packed_ice_bricks|snow_bricks|cinnabar_bricks|sulfur_bricks|polished_calcite_bricks)$/.test(e)){let p=g(8,8,.7,1.12,4),o=u(.5,2,2);d((h,b)=>/mossy/.test(e)&&o(h,b)>1.12?[p(h,b),[88,108,52]]:p(h,b))}else if(/^(cracked_)?deepslate_bricks$/.test(e))d(g(8,8,.62,1.2,4));else if(/^(cracked_)?deepslate_tiles$|^prismarine_dark$/.test(e))d(g(4,8,.62,1.22,4));else if(e==="mud_bricks")d(g(4,8,.78,1.08));else if(/^cobble|^sandstone_bottom|^prismarine_rough/.test(e)){let p=M(14);d((o,h)=>/mossy/.test(e)&&Rn("m"+(o>>2)+(h>>2))%3===0?[p(o,h),[92,112,58]]:p(o,h))}else if(/^(sandstone_normal|red_sandstone_normal|sandstone_carved|red_sandstone_carved)$/.test(e)){let p=u(.03,3,1);d((o,h)=>p(o,h)*(h<2?1.05:h===4||h===5?.9:h===11?.93:h===15?.86:1))}else if(/^concrete_powder/.test(e))d(y(.8));else if(/^concrete_/.test(e)){let p=u(.012,2,2);d((o,h)=>p(o,h))}else if(/^hardened_clay/.test(e)){let p=u(.02,5,1);d((o,h)=>p(o,h))}else if(/^wool_/.test(e)){let p=u(.045,2,2),o=u(.03);d((h,b)=>p(h,b)*o(h,b)*(b%4===3?.95:1.02))}else if(/^stone_(andesite|diorite|granite)_smooth$|^polished_|^(quartz_block_(side|top|bottom)|iron_block|gold_block|diamond_block|emerald_block|lapis_block|copper_block|netherite_block|stone_slab_top|chiseled_.*|.*cut_copper|purpur_block|quartz_block_chiseled)$/.test(e))d(R(m(.45),/quartz/.test(e)?1.03:1.12,/quartz/.test(e)?.95:.8));else if(e==="stone_slab_side")d(R(m(.4),1.1,.8));else if(/^quartz_block_lines$|_pillar$|^bone_block_side$/.test(e))d((p,o)=>p%4===0?.88:p%4===1?1.05:1);else if(/^stone$|^stone_|^deepslate$|^tuff$|^calcite$|^blackstone|basalt|^end_stone|^netherrack|^dripstone|^packed_mud|^mud$/.test(e))d(m());else if(/^(sand|red_sand|gravel|dirt|coarse_dirt|clay|moss_block|pale_moss_block|soul_sand|soul_soil|dirt_podzol_top|mycelium_top|grass_path_top|obsidian|snow|powder_snow|farmland.*|dirt_with_roots|suspicious.*)$/.test(e)){let p=y(),o=/^farmland/.test(e);d((h,b)=>p(h,b)*(o&&(b&3)===3?.78:1))}else if(/^grass_path_side|_podzol_side|mycelium_side/.test(e)){let p=u(.13);d((o,h)=>h<3?[p(o,h),[148,121,65]]:[p(o,h),[134,96,67]])}else if(/_ore$/.test(e)){let p=m();d((o,h)=>Rn(e+(o>>1)+(h>>1))%6===0?[1.25,s]:[p(o,h),/deepslate/.test(e)?[78,78,82]:[126,126,126]])}else if(e==="bookshelf"||/^chiseled_bookshelf_occ/.test(e)){let p=_(),o=["#8c2f2a","#3c5d8f","#4f7a3a","#8a6b34","#6b4a86","#b89a5a"];d((h,b)=>(b&7)===0||(b&7)===7?[p(h,b),[160,130,80]]:(b&7)===1&&Rn(e+(h>>1)+(b>>3))%3===0?[.45,[90,70,40]]:[h&1?.92:1.08,f(o[Rn("b"+(h>>1)+(b>>3))%6])])}else if(/^(ladder)$/.test(e))d((p,o)=>p===2||p===3||p===12||p===13?[p%2?.85:1.05,[158,124,72]]:o%4===1||o%4===2?[o%4===1?1.1:.82,[158,124,72]]:null);else if(e==="web")d((p,o)=>p===o||p+o===15||(Math.abs(p-7.5)+Math.abs(o-7.5)|0)%5===0?[1,[232,234,236]]:null);else if(e==="vine"||/cave_vines|weeping|twisting|hanging_moss|hanging_roots/.test(e)){let p=u(.3);d((o,h)=>p(o,h)>.92&&(o*5+h*3)%7<4?[p(o,h),e==="vine"?[66,108,34]:s]:null)}else if(/^(reeds|bamboo_stem|cactus_side)$/.test(e)){let p=u(.08);d(e==="reeds"?(o,h)=>[2,3,7,8,12,13].includes(o)?[(o%5===2?1.1:.85)*(h%5===0?.8:1),s]:null:(o,h)=>p(o,h)*(e==="cactus_side"?o%4===1?.8:1.06:h%6===0?.8:1))}else if(/^bamboo_(leaf|singleleaf|small_leaf)$/.test(e))d((p,o)=>Math.abs(o-5-Math.abs(p-8)*.5)<1.4||Math.abs(o-10+Math.abs(p-7)*.4)<1.2?[1+p%2*.1,[94,142,40]]:null);else if(e==="lantern"||/_lantern$/.test(e)&&e!=="sea_lantern"){let p=e==="soul_lantern";d((o,h)=>o<6&&h>=2&&h<9?o===0||o===5||h===2||h===8?[1,[74,82,100]]:[1,h<4?p?[190,246,250]:[255,232,150]:p?[110,214,224]:[252,178,72]]:o>0&&o<5&&h<2?[1,[88,96,116]]:o<6&&h>=9&&h<15?[o===0||o===5||h===9||h===14?.8:1,[84,92,112]]:o>=11&&o<14&&h>=1&&h<12?o===12?h%4===1?[1,[92,100,120]]:null:h%4===1?null:[1,[82,90,110]]:null)}else if(/chain[12]$/.test(e))d((p,o)=>p<6?p%3===1?(o+(p>2?2:0))%4===0?[1,[74,80,98]]:null:(o+(p>2?2:0))%4===0?null:[1,[62,68,86]]:null);else if(/^(torch_on|soul_torch|redstone_torch_on|redstone_torch_off|copper_torch)$/.test(e)){let p=/soul/.test(e)?[130,230,235]:/redstone_torch_on/.test(e)?[255,70,40]:/off/.test(e)?[90,30,20]:[255,214,100];d((o,h)=>o<7||o>8||h<6?null:h<8?[1,h===6?p.map(b=>Math.min(255,b+40)):p]:[o===7?1.08:.88,[122,94,54]])}else if(/candle/.test(e))d((p,o)=>[o<7?1.1:1,s]);else if(/campfire_log/.test(e)){let p=u(.12,2,1),o=/lit/.test(e),h=/soul/.test(e);d((b,w)=>w>=8?[p(b,w),o&&p(b,w)>1.04?h?[80,210,220]:[240,130,40]:[74,66,60]]:b<4&&w>=4?[b+w&1?.9:1.1,[168,134,82]]:o&&p(b,w)>1.05?[1,h?[80,210,220]:[236,122,36]]:[p(b,w),[84,62,36]])}else if(/^(campfire|soul_campfire|fire_|soul_fire)/.test(e)){let p=/soul/.test(e);d((o,h)=>{let b=13-Math.abs(o-7.5)*1.5+Rn(e+o)%4;return 15-h<b?[1,15-h<b*.45?p?[210,250,250]:[255,236,130]:p?[70,200,215]:[240,120,30]]:null})}else if((I=e.match(/^(?:door_)?(.+?)_(?:door_)?(upper|lower|top|bottom)$/))&&/door/.test(e)){let p=/upper|top/.test(I[2]),o=D(e),h=/iron/.test(e),b=/door_wood/.test(e)?[148,116,66]:s,w=_(),S=/birch|cherry|wood|iron|acacia|pale|poplar/.test(e);d((C,E)=>C<2||C>13||(p?E<2:E>13)?[w(E,C)*(C===0?1.1:C===15?.8:1),b]:p&&E>2&&E<10&&C!==7&&C!==8?S&&o||e==="door_wood_upper"||h?E===6?[.9,b]:null:[E===3||E===9||C===2||C===9?.72:1.08,b]:!p&&E===1&&(C===12||C===3&&!1)?[1,[70,66,60]]:[(E===3||E===12||C===3||C===12)&&!p?.74:w(C,E),b])}else if(/trapdoor$/.test(e)){let p=e==="trapdoor"?[140,110,62]:s,o=/^trapdoor$|jungle|acacia|cherry|iron|copper|bamboo/.test(e),h=_();d((b,w)=>b<3||b>12||w<3||w>12||(b===7||b===8||w===7||w===8)?[h(b,w)*(b===0||w===0?1.1:b===15||w===15||b===12&&w>2&&w<13||w===12&&b>2&&b<13?.78:1),p]:o?null:[h(b,w)*.86,p])}else if(/^chest_|^trapped_chest|^ender_chest|copper_chest/.test(e)){let p=_(),o=/ender/.test(e)?[44,60,62]:/copper/.test(e)?s:[160,112,44];d((h,b)=>h===0||b===0||h===15||b===15?[.42,o]:/front/.test(e)&&h>6&&h<9&&b>3&&b<8?[1,[196,196,190]]:!/top/.test(e)&&b===5?[.5,o]:[p(h,b),o])}else if(/^barrel_/.test(e)){let p=_(!/top|bottom/.test(e));d((o,h)=>/top/.test(e)?o===0||h===0||o===15||h===15?.7:Math.hypot(o-7.5,h-7.5)<(/open/.test(e)?5:2)?.45:p(o,h):h===2||h===3||h===12||h===13?[h%2?.8:1,[92,84,74]]:p(o,h))}else if(/^crafting_table/.test(e)){let p=_();d((o,h)=>/top/.test(e)?o<2||h<2||o>13||h>13?[.62,[118,78,46]]:o%4===1||h%4===1?[.8,[150,104,62]]:[p(o,h),[180,134,84]]:h<3?[.8,[118,78,46]]:o>2&&o<6&&h>5&&h<11?[1,[150,150,150]]:o>9&&o<13&&h>4&&h<12?[.6,[96,70,44]]:[p(o,h),[160,124,76]])}else if(/^(furnace|smoker|blast_furnace|dispenser|dropper)_/.test(e)){let p=M(12,.8,.08),o=/smoker/.test(e),h=/_on$/.test(e);d((b,w)=>/front/.test(e)&&b>3&&b<12&&w>7&&w<14?[1,h?w>10?[252,180,60]:[120,60,24]:[38,36,36]]:/front/.test(e)&&w>2&&w<5&&b>3&&b<12?[.5,s]:o&&w>12?[.8,[96,72,46]]:[p(b,w),s])}else if(/^(cauldron|hopper|anvil)/.test(e))d(R(m(.4),1.2,.8));else if(/^composter/.test(e))d(_(!0));else if(/^(hay_block_side)$/.test(e)){let p=u(.14,1,4);d((o,h)=>h>3&&h<6||h>10&&h<13?[h%2?.9:1.1,[150,62,30]]:p(o,h))}else if(e==="hay_block_top"){let p=u(.16);d((o,h)=>p(o,h)*((Math.max(Math.abs(o-7.5),Math.abs(h-7.5))|0)%3?1:.85))}else if(/^(sea_lantern|glowstone|shroomlight|redstone_lamp_on|redstone_lamp_off|.*froglight.*)$/.test(e)){let p=M(e==="sea_lantern"?9:12,e==="sea_lantern"?.84:.76,.14),o=e==="glowstone"?[226,178,104]:s;d((h,b)=>[p(h,b)*(e==="sea_lantern"&&Math.max(Math.abs(h-7.5),Math.abs(b-7.5))<4?1.14:1),o])}else if(/^(pumpkin|melon)_/.test(e)&&!/stem/.test(e)){let p=u(.05),o=/face/.test(e),h=/_on$/.test(e);d((b,w)=>o&&(w>4&&w<8&&(b>2&&b<6||b>9&&b<13)||w>9&&w<13&&b>2&&b<13&&(b+w)%5>0)?[1,h?[255,214,96]:[78,40,12]]:p(b,w)*(/top/.test(e)?1:b%4===3?.78:1.06))}else if(_f[e]){let[p,o]=_f[e].map(f),h=/mushroom/.test(e)?8:9;d((b,w)=>{let S=Math.hypot(b-7.5,w-6);return/mushroom/.test(e)?w>6&&w<11&&Math.abs(b-7.5)<w-4?[1,o&&(b+w)%4===0?o:p]:w>=11&&b>5&&b<10?[1,[214,200,184]]:null:S<1.1&&o?[1,o]:S<3.1?[(b+w)%3?1.05:.84,p]:w>h-1&&(b===7||b===8&&w>12)?[1,[74,128,44]]:w>11&&Math.abs(b-7.5)<4&&w-Math.abs(b-7.5)>10.5?[.9,[84,138,48]]:null})}else if(I=e.match(/^double_plant_(\w+)_(bottom|top|carried|front|back)$/)){let p=I_[I[1]],o=u(.22),h=p&&f(p);d((b,w)=>{let S=o(b,w),C=I[2]==="bottom";if(I[1]==="sunflower"&&!C){let N=Math.hypot(b-7.5,w-8);return N<3?[1,[96,58,22]]:N<6?[S,h]:null}if(h&&(C?w<9:w>2)&&S>1.1)return[1,h];let E=C?6.4:5.8*Math.min(1,w/6+.15);return Math.abs(b-7.5)<E&&S>.9&&(b+(w/3|0))%3?[S,[80,130,44]]:null})}else if(/^sapling_|_sapling$|^(tallgrass.*|fern.*|bush|deadbush|sweet_berry_bush.*|azalea_plant|short_dry_grass|tall_dry_grass|crimson_roots|warped_roots|nether_sprouts|firefly_bush)$/.test(e)){let p=u(.24),o=/tallgrass|fern|bush$|azalea/.test(e)&&e!=="deadbush"?[96,150,58]:s,h=/sapling/.test(e);d((b,w)=>{let S=p(b,w);if(/berry/.test(e)&&S>1.2)return[1,[196,40,34]];if(h)return w>11?b===7||b===8?[1,[104,78,46]]:null:Math.hypot(b-7.5,(w-6)*.9)<5.4&&S>.86?[S,o]:null;let C=Math.abs(b-7.5);return(b*7+(w>>2))%3!==0&&w>2+C*.8+Rn(e+b)%5?[S,o]:null})}else if(/^(wheat|carrots|potatoes|beetroots)_stage/.test(e)){let p=u(.2),o=/7|_3/.test(e),h=/wheat/.test(e);d((b,w)=>(b%4<2||!h&&b%3<2)&&w>(o?2:8)+Rn(e+b)%4?[p(b,w),h&&o?[212,180,76]:[86,142,44]]:null)}else if(/^(coral_plant|coral_fan)/.test(e)){let p=u(.25);d((o,h)=>p(o,h)>.92&&Math.abs(o-7.5)<7-h*.3?[p(o,h),s]:null)}else if(/^(pink_petals|wildflowers|leaf_litter)$/.test(e))d((p,o)=>Rn(e+(p>>1)+","+(o>>1))%3===0?[1+(p&1)*.08,s]:null);else if(/waterlily$/.test(e)){let p=u(.12);d((o,h)=>{let b=Math.hypot(o-7.5,h-7.5);return b>7||o>7&&Math.abs(h-7.5)<(o-7)*.45?null:[p(o,h)*(b>6?.82:1),[58,124,44]]})}else if(e==="flower_pot"){let p=u(.05);d((o,h)=>p(o,h)*(h<12?1.05:.95))}else if(/^(redstone_dust|repeater|comparator|rail_|lever|trip_wire)/.test(e))/rail_/.test(e)?d((p,o)=>p===2||p===3||p===12||p===13?[p%2?.8:1.1,[170,166,158]]:o%4<2?[1,[120,90,52]]:null):d((p,o)=>/dust/.test(e)&&Math.abs(p-7.5)>2&&Math.abs(o-7.5)>2?null:[1,s]);else if(/^purple|^bed_/.test(e))d((p,o)=>[1,s]);else{let p=/side|front|top|bottom/.test(e)?R(m(.7),1.1,.82):m();d((o,h)=>p(o,h))}}),{data:i,index:new Map(an.map((e,t)=>[e,t])),used:new Set(an)}}var L_="https://raw.githubusercontent.com/Mojang/bedrock-samples/v1.26.70.3/resource_pack/textures/blocks/",N_=new Set("azalea_leaves azalea_leaves_flowers cactus_bottom cactus_side cactus_top cherry_leaves double_plant_fern_bottom double_plant_fern_top double_plant_grass_bottom double_plant_grass_top double_plant_syringa_bottom double_plant_syringa_top fern fern_carried grass_side grass_side_snowed grindstone_pivot grindstone_round grindstone_side kelp_a kelp_b kelp_c kelp_d kelp_top kelp_top_bulb leaves_acacia leaves_acacia_carried leaves_big_oak leaves_big_oak_carried leaves_birch leaves_birch_carried leaves_jungle leaves_jungle_carried leaves_oak leaves_oak_carried leaves_spruce leaves_spruce_carried mangrove_leaves mangrove_leaves_carried pale_oak_leaves reeds scaffolding_bottom scaffolding_side scaffolding_top seagrass_doubletall_bottom_a seagrass_doubletall_bottom_b seagrass_doubletall_top_a seagrass_doubletall_top_b stonecutter2_saw tallgrass tallgrass_carried".split(" ")),k_=i=>(/candle(_lit)?$/.test(i)?"candles/":/deepslate/.test(i)?"deepslate/":"")+i+(N_.has(i)?".tga":".png"),z_=async i=>{let e=await globalThis.caches?.open("ppada-blocks-1").catch(()=>null),t=await e?.match(i);if(t)return t.arrayBuffer();let n=await fetch(i,{credentials:"omit",referrerPolicy:"no-referrer"});if(!n.ok)throw Error(n.status);return e?.put(i,n.clone()).catch(()=>{}),n.arrayBuffer()};function U_(i){let e=new Uint8Array(i),t=e[12]|e[13]<<8,n=e[14]|e[15]<<8,s=e[16]>>3,r=e[2]===10,a=new Uint8ClampedArray(t*n*4);if(e[2]!==2&&!r||s!==3&&s!==4)throw Error("TGA");let l=18+e[0],c=0,f=A=>{let d=e[17]&32?Math.floor(c/t):n-1-Math.floor(c/t),u=(d*t+c%t)*4;a[u]=e[A+2],a[u+1]=e[A+1],a[u+2]=e[A],a[u+3]=s===4?e[A+3]:255,c++};for(;c<t*n;){if(!r){f(l),l+=s;continue}let A=e[l++],d=(A&127)+1;for(let u=0;u<d&&c<t*n;u++)f(l),A<128&&(l+=s);A>127&&(l+=s)}return{width:t,height:n,data:a}}async function F_(i){let e=await createImageBitmap(new Blob([i],{type:"image/png"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=Object.assign(document.createElement("canvas"),{width:e.width,height:e.height}),n=t.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),n.getImageData(0,0,e.width,e.height)}async function vf(i){let e=k_(i),t=await z_(L_+e),{width:n,data:s}=e.endsWith(".tga")?U_(t):await F_(t),r=n/16;if(!Number.isInteger(r))throw Error("\uD06C\uAE30");let a=new Uint8Array(1024);for(let l=0;l<16;l++)for(let c=0;c<16;c++){let f=(l*r*n+c*r)*4;a.set(s.subarray(f,f+4),(l*16+c)*4)}return a}var Gl={white:"#e9ecec",light_gray:"#9d9d97",gray:"#474f52",black:"#1d1d21",brown:"#835432",red:"#b02e26",orange:"#f9801d",yellow:"#fed83d",lime:"#80c71f",green:"#5e7c16",cyan:"#169c9c",light_blue:"#3ab3da",blue:"#3c44aa",purple:"#8932b8",magenta:"#c74ebd",pink:"#f38baa"},ht=16,Xt=null,Xl=new Set,Ti=()=>Xt||O_();function O_(){let{data:i,index:e,used:t}=gf(),n=[...Object.keys(Gl).map(a=>"banner:"+a),"plain"],s=new Uint8Array(i.length+n.length*ht*ht*4);s.set(i),n.forEach((a,l)=>xf(s,i.length+l*ht*ht*4,a));let r=new Map(e);n.forEach((a,l)=>r.set(a,e.size+l));for(let a of["","_top"])r.set("stripped_warped_stem"+a,r.get("stripped_birch_log"+a));return Xt={tex:Pf(s,e.size+n.length),index:r,data:s,used:t,own:!0},Xt}function xf(i,e,t){let n=t==="plain"?[255,255,255]:[1,3,5].map(s=>parseInt(Gl[t.slice(7)].slice(s,s+2),16));for(let s=0;s<ht*ht;s++){let r=s%ht,a=Math.floor(s/ht),l=t==="plain"?1:(r===0||r===15||a===15?.8:1)-(r*7+a*5)%3*.02;for(let c=0;c<3;c++)i[e+s*4+c]=n[c]*l;i[e+s*4+3]=255}}function Pf(i,e){let t=new mi(i,ht,ht,e);return Object.assign(t,{format:Gt,type:Nt,colorSpace:bt,magFilter:ft,minFilter:en,generateMipmaps:!0,anisotropy:4,needsUpdate:!0})}var so=i=>Xl.add(i),io=new Map;async function yf(i){if(Ti(),!Xt.own)return!1;let e=Xt,t=new Set(["grass_top","dirt",...qs(i,{}).map(s=>s[0])]),n=[];for(let s of t)B_.has(s)&&(io.has(s)||io.set(s,vf(s).then(r=>{e.data.set(r,e.index.get(s)*ht*ht*4),e.used.delete(s),e.fresh=!0},()=>setTimeout(()=>io.delete(s),6e4))),n.push(io.get(s)));if(await Promise.all(n),!e.fresh||Xt!==e)return!1;e.fresh=!1,e.tex.needsUpdate=!0;for(let s of Xl)s();return!0}var B_=new Set(an);async function Sf(i,e=!1){let t=await createImageBitmap(i),n=t.width/ht;if(n!==40||an.length>n*(t.height/ht))throw new Error("\uADF8\uB9BC \uBB36\uC74C\uC774 \uB2E4\uB985\uB2C8\uB2E4");let s=Object.assign(document.createElement("canvas"),{width:t.width,height:t.height}),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,s.width,s.height).data,l=[...an,...Object.keys(Gl).map(u=>"banner:"+u),"plain"],c=new Uint8Array(l.length*ht*ht*4),f=new Map(l.map((u,v)=>[u,v]));l.forEach((u,v)=>{let _=v*ht*ht*4;if(v<an.length){let M=v%n*ht,g=Math.floor(v/n)*ht;for(let m=0;m<ht;m++){let y=((g+m)*s.width+M)*4;c.set(a.subarray(y,y+ht*4),_+m*ht*4)}return}xf(c,_,u)});for(let u of["","_top"])f.set("stripped_warped_stem"+u,f.get("stripped_birch_log"+u));let A=e?rf(f,c):new Set,d=Pf(c,l.length);Xt?.tex.dispose(),Xt={tex:d,index:f,data:c,used:A};for(let u of Xl)u()}var bf=i=>new je(i);function Mf(i){Ti();let e=Cn(i),t=Array.isArray(e)?e[1]:e||js(i).front;/_banner$/.test(i)&&(t="banner:"+i.replace("_banner","")),i==="glass_pane"?t="glass":/_stained_glass_pane$/.test(i)&&(t="glass_"+i.replace("_stained_glass_pane","").replace("light_gray","silver"));let n=Xt.index.get(t);if(n===void 0)return null;let s=Object.assign(document.createElement("canvas"),{width:ht,height:ht}),r=s.getContext("2d"),a=r.createImageData(ht,ht),l=n*ht*ht*4,c=Xt.used.has(t)?"":Mi(t),f=c?[1,3,5].map(A=>parseInt(c.slice(A,A+2),16)/255):[1,1,1];for(let A=0;A<a.data.length;A++)a.data[A]=Xt.data[l+A]*(A%4<3?f[A%4]:1);return r.putImageData(a,0,0),s.style.cssText="position:static;cursor:inherit;width:100%;height:100%;display:block;border-radius:inherit;image-rendering:pixelated",s}function wf(i){let e=new un({vertexColors:!0,transparent:i,depthWrite:!i,opacity:i?.72:1});return e.onBeforeCompile=t=>{t.uniforms.tiles={value:Xt.tex},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 tile;varying vec3 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTile=tile;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tiles;varying vec3 vTile;`).replace("#include <map_fragment>",`vec4 bit=texture(tiles,vec3(vTile.xy,floor(vTile.z+.5)));${i?"":"if(bit.a<.42)discard;bit.a=1.;"}diffuseColor*=bit;`)},e.customProgramCacheKey=()=>i?"worn-clear":"worn",e}var V_=/^water|^glass_|^(ice|slime|honey_)/;function ro(i,{W:e,D:t,focus:n,mark:s,light:r,clock:a={value:0},turn:l=0}){Ti();let c=er(i,n),f=n?i.filter(c):i,A=n?i.filter(m=>!c(m)):[],d=[],u=(m,y)=>{let R=m.length;for(let B of m)B[4]==="x"&&R++;let D=new Float32Array(R*12),I=new Float32Array(R*12),p=new Float32Array(R*12),o=new Float32Array(R*12),h=new Uint32Array(R*6),b=new Array(R),w=new Map,S=new Map,C=[1,1,1,0],E=[0,0,0,0],N=0,V=(B,F)=>{let[O,q,se,Ne,J,ie]=B,Ae=J==="x",ge=S.get(O);ge||S.set(O,ge=[Xt.index.get(O),Ol[O]||Xt.used.has(O)]);let K=ge[0],Z=ge[1]?"#ffffff":Ne||"#ffffff";K===void 0&&(K=Xt.index.get("plain"),Z=Gs(ie[3]));let we=s&&ie[6]==="guess",le=we?Z+"?":Z,ce=w.get(le);ce||(ce=bf(Z),we&&ce.multiply(bf("#ff9b3a")),w.set(le,ce));let ye=N*12;for(let Ee=0;Ee<4;Ee++){let tt=ye+Ee*3,de=q[Ee*3],De=q[Ee*3+1],Oe=q[Ee*3+2];D[tt]=de-e/2,D[tt+1]=De,D[tt+2]=t/2-Oe,p[tt]=se[Ee*2],p[tt+1]=se[Ee*2+1],p[tt+2]=K,r&&r.shade(de,De,Oe,F||Ae?"x":J,ie[0],ie[1],ie[2],C),E[Ee]=C[3],o[tt]=ce.r*C[0]**2.2,o[tt+1]=ce.g*C[1]**2.2,o[tt+2]=ce.b*C[2]**2.2}let ve=0,Te=1,Ve=0;if(!Ae){let Ee=D[ye+3]-D[ye],tt=D[ye+4]-D[ye+1],de=D[ye+5]-D[ye+2],De=D[ye+6]-D[ye],Oe=D[ye+7]-D[ye+1],Qe=D[ye+8]-D[ye+2];ve=tt*Qe-de*Oe,Te=de*De-Ee*Qe,Ve=Ee*Oe-tt*De;let z=Math.hypot(ve,Te,Ve)||1;ve/=z,Te/=z,Ve/=z}for(let Ee=0;Ee<4;Ee++)I[ye+Ee*3]=ve,I[ye+Ee*3+1]=Te,I[ye+Ee*3+2]=Ve;let rt=F?[0,2,1,0,3,2]:E[0]+E[2]<E[1]+E[3]-.01?[1,2,3,1,3,0]:[0,1,2,0,2,3];for(let Ee=0;Ee<6;Ee++)h[N*6+Ee]=N*4+rt[Ee];b[N++]=ie};for(let B of m)V(B,0),B[4]==="x"&&V(B,1);let H=new Tt;for(let[B,F]of[["position",D],["normal",I],["tile",p],["color",o]])H.setAttribute(B,new Zt(F,3));H.setIndex(new Zt(h,1));let k=new Et(H,y);return k.userData={rows:b,worn:!0,pick:!0},k},v=qs(f,{turn:l}),_=[],M=[],g=new Map;for(let m of v){let y=Ol[m[0]];y?(g.has(y)||g.set(y,[]),g.get(y).push(m)):m[0].startsWith("cloth:")||(V_.test(m[0])?M:_).push(m)}for(let[m,y]of g){let R=u(y,cf(m,a));R.userData.animated=!0,R.renderOrder=m===4?1:0,d.push(R)}if(g.size&&!s){let m=Af(f,e,t,a);m&&d.push(m)}if(_.length&&d.push(u(_,wf(!1))),M.length){let m=u(M,wf(!0));m.renderOrder=2,d.push(m)}if(d.push(...mf(v.filter(m=>m[0].startsWith("cloth:")),{W:e,D:t,mark:s})),A.length){let m=u(qs(A,{turn:l}),new un({color:10466500,transparent:!0,opacity:.045,depthWrite:!1}));m.userData.pick=!1,m.renderOrder=3,d.push(m)}return d}var Zs={left:1,right:2,d:4,u:8,front:16,back:32},H_={u:1,d:.5,front:.8,back:.8,left:.6,right:.6,x:1},W_=(i,e)=>/^(sea_lantern|glowstone|shroomlight|jack_o_lantern|lantern|copper_lantern|beacon|conduit|end_portal|fire|lava|flowing_lava)$|froglight$/.test(i)?15:i==="campfire"?ii(e)?0:15:i==="soul_campfire"?ii(e)?0:10:/^(torch|wall_torch|copper_torch|end_rod)$/.test(i)?14:/^soul_(lantern|torch|fire|wall_torch)$/.test(i)?10:i==="redstone_lamp"?/(^|\+)lit/.test(e)?15:0:/^(furnace|smoker|blast_furnace)$/.test(i)?/(^|\+)lit/.test(e)?13:0:/candle$/.test(i)?ii(e)?0:3*+(e.match(/\d/)||[1])[0]:/redstone.*torch/.test(i)?7:/portal$/.test(i)?11:0,G_=(i,e)=>no(i,e)&&!/_leaves$/.test(i)?63:/_slab$/.test(i)?/(^|\+)top/.test(e)?Zs.u:Zs.d:/_stairs$/.test(i)?(/(^|\+)top/.test(e)?Zs.u:Zs.d)|Zs[zt(e)||"back"]:/^(farmland|dirt_path)$/.test(i)?63:0;function Ef(i,{W:e,H:t,D:n,floor:s=0,low:r=new Map},a=17){let l=e+a*2,c=t+4,f=n+a*2,A=l*c*f,d=new Uint8Array(A),u=new Uint8Array(A),v=new Uint8Array(A),_=new Uint8Array(A),M=(k,B,F)=>k+a+(F+a)*l+(B+1)*l*f,g=(k,B,F)=>k>=-a&&k<e+a&&F>=-a&&F<n+a&&B>=-1&&B<t+3;for(let k=-a;k<n+a;k++)for(let B=-a;B<e+a;B++){let F=r.get(B+","+k)??s;for(let O=-1;O<F;O++)d[M(B,O,k)]=63}let m=[];for(let[k,B,F,O,q=""]of i){let se=M(k,B,F);d[se]=G_(O,q),/_leaves$|^(flowing_)?water$|^ice$|^cobweb$/.test(O)&&(u[se]=1);let Ne=W_(O,q);Ne&&(_[se]=Ne,m.push(se))}let y=[-1,1,-l*f,l*f,-l,l],R=(k,B)=>{for(let F=0;F<B.length;F++){let O=B[F],q=k[O],se=d[O];if(q<2)continue;let Ne=O%l,J=(O/l|0)%f,ie=O/(l*f)|0;for(let Ae=0;Ae<6;Ae++){if(Ae===0?Ne===0:Ae===1?Ne===l-1:Ae===2?ie===0:Ae===3?ie===c-1:Ae===4?J===0:J===f-1)continue;let ge=O+y[Ae];if(se!==63&&se&1<<Ae||d[ge]&1<<(Ae^1))continue;let K=k===v&&Ae===2&&q===15&&!u[ge]?15:q-1-u[ge];K>k[ge]&&(k[ge]=K,B.push(ge))}}};R(_,m);let D=l*f;for(let k=0;k<D;k++)for(let B=k+D*(c-1),F=!0;B>=0&&!(!F&&(d[B]&8||u[B])||(v[B]=15,F=!1,d[B]!==63&&d[B]&4));B-=D);m=[];for(let k=0;k<A;k++)if(v[k]===15){let B=k%l,F=(k/l|0)%f;(B>0&&v[k-1]<14||B<l-1&&v[k+1]<14||F>0&&v[k-l]<14||F<f-1&&v[k+l]<14||k>=D&&v[k-D]<14)&&m.push(k)}R(v,m);let I=(k,B,F)=>g(k,B,F)&&d[M(k,B,F)]===63,p=[0,0,0],o=[0,0,0],h=[0,0,0],b=[0,0,0],w=0,S=0,C=0,E=0,N=0,V=(k,B,F,O,q)=>{if(!O)return;if(C+=O*(q?.2:1),q){w+=O*E,S+=O*N;return}if(!g(k,B,F)){w+=O*15,S+=O*N;return}let se=M(k,B,F);w+=O*(v[se]||E),S+=O*(_[se]||N)};function H(k,B,F,O,q,se,Ne,J=[0,0,0,0]){w=0,S=0,C=0;let ie=g(q,se,Ne)?M(q,se,Ne):-1;if(O==="x")w=ie<0?15:v[ie],S=ie<0?0:_[ie],C=1;else{o[0]=k,o[1]=B,o[2]=F,p[0]=h[0]=q,p[1]=h[1]=se,p[2]=h[2]=Ne;let K=O==="left"||O==="right"?0:O==="u"||O==="d"?1:2,Z=K===0?1:0,we=K===2?1:2;p[K]=O==="right"||O==="u"||O==="back"?Math.floor(o[K]+.002):Math.ceil(o[K]-.002)-1,O==="u"&&p[1]===se&&ie>=0&&d[ie]===63&&p[1]++;let le=Math.max(0,Math.min(1,o[Z]-h[Z])),ce=Math.max(0,Math.min(1,o[we]-h[we])),ye=Math.abs(le-.5),ve=Math.abs(ce-.5),Te=g(p[0],p[1],p[2])?M(p[0],p[1],p[2]):-1,Ve=Te>=0&&d[Te]===63;E=Te<0?15:v[Te],N=Te<0?0:_[Te],Ve&&(E=Math.max(E,ie<0?15:v[ie]),N=Math.max(N,ie<0?0:_[ie])),V(p[0],p[1],p[2],(1-ye)*(1-ve),!1),b[0]=p[0],b[1]=p[1],b[2]=p[2],b[Z]+=le<.5?-1:1;let rt=I(b[0],b[1],b[2]);V(b[0],b[1],b[2],ye*(1-ve),rt),b[we]+=ce<.5?-1:1;let Ee=I(b[0],b[1],b[2]),tt=b[Z];b[Z]=p[Z];let de=I(b[0],b[1],b[2]);V(b[0],b[1],b[2],(1-ye)*ve,de),b[Z]=tt,V(b[0],b[1],b[2],ye*ve,rt&&de||Ee)}let Ae=H_[O]*C,ge=X_(w,S);return J[0]=ge[0]*Ae,J[1]=ge[1]*Ae,J[2]=ge[2]*Ae,J[3]=C*100+w+S,J}return{shade:H}}var Df=new Map,X_=(i,e)=>{let t=Math.round(i*32),n=Math.round(e*32),s=t*1024+n,r=Df.get(s);return r||Df.set(s,r=Y_(t/32,n/32)),r},Tf=i=>{let e=Math.max(0,Math.min(1,i/15));return e/(4-3*e)};function Y_(i,e){let t=Tf(i),n=Tf(e)*1.45;return[n,n*((n*.6+.4)*.6+.4),n*(n*n*.6+.4)].map(s=>(s=s+t,s=s+(.75-s)*.04,s=Math.max(0,Math.min(1,s)),s=s+(1-(1-s)**4-s)*.5,Math.max(0,Math.min(1,s+(.75-s)*.04))/.99))}var rs=96,ao=new Map,ss;so(()=>ao.clear());var J_=i=>/_door$/.test(i)?[[0,0,0,i,"front+lower"],[0,1,0,i,"front+upper"]]:/_stairs$/.test(i)?[[0,0,0,i,"right+bottom"]]:/_slab$/.test(i)?[[0,0,0,i,"bottom"]]:/_trapdoor$/.test(i)?[[0,0,0,i,"front+bottom"]]:/_(log|wood|stem|hyphae|pillar|block)$|^(basalt|hay_block|chain)$/.test(i)?[[0,0,0,i,"axis_y"]]:/(^|_)(chest|furnace|smoker|barrel|observer|dispenser|dropper|lectern|loom|sign|ladder|button|banner|pumpkin|jack_o_lantern)$/.test(i)?[[0,0,0,i,"front"]]:/_pane$|^iron_bars$|_fence$|_wall$/.test(i)?[[0,0,0,i,""],[1,0,0,i,""]]:/^(rose_bush|lilac|peony|sunflower|large_fern|tall_grass)$/.test(i)?[[0,0,0,i,"lower"],[0,1,0,i,"upper"]]:[[0,0,0,i,""]],j_={u:1,d:.5,front:.82,back:.82,left:.62,right:.62,x:1},q_={shade:(i,e,t,n,s,r,a,l=[0,0,0,0])=>(l[0]=l[1]=l[2]=j_[n],l[3]=0,l)};function Rf(i){if(i=i.replace(/:.*/,""),ao.has(i))return Cf(ao.get(i));ss||=new ts({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),ss.setSize(rs,rs,!1),ss.outputColorSpace=bt;let e=J_(i).map(d=>[...d,0,"seen",""]),t=[0,1].map(d=>Math.max(...e.map(u=>u[d]))+1),n=new _i,s=ro(e,{W:t[0],D:1,focus:"",light:q_});n.add(new bi(16777215,13158600,2.4),...s);let r=new Sn;for(let d of s)d.userData.cloud||(d.geometry?.computeBoundingBox?.(),d.geometry?.boundingBox&&r.union(d.geometry.boundingBox));r.isEmpty()&&r.set(new X(-.5,0,-.5),new X(.5,1,.5));let a=r.getCenter(new X),l=new X(.62,.62,1).normalize(),c=new wi(-1,1,1,-1,.1,20);c.position.copy(a).addScaledVector(l,6),c.lookAt(a),c.updateMatrixWorld();let f=.42;for(let d of[r.min.x,r.max.x])for(let u of[r.min.y,r.max.y])for(let v of[r.min.z,r.max.z]){let _=new X(d,u,v).applyMatrix4(c.matrixWorldInverse);f=Math.max(f,Math.abs(_.x),Math.abs(_.y))}Object.assign(c,{left:-f*1.04,right:f*1.04,top:f*1.04,bottom:-f*1.04}),c.updateProjectionMatrix(),ss.setClearColor(0,0),ss.render(n,c);let A=Object.assign(document.createElement("canvas"),{width:rs,height:rs});A.getContext("2d").drawImage(ss.domElement,0,0);for(let d of s)d.geometry?.dispose?.(),d.material?.dispose?.();return ao.set(i,A),Cf(A)}function Cf(i){let e=Object.assign(document.createElement("canvas"),{width:rs,height:rs});return e.getContext("2d").drawImage(i,0,0),e.style.cssText="position:static;cursor:inherit;width:100%;height:100%;display:block",e}var Yl=Object.fromEntries("smooth_quartz \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBE14\uB85D gray_concrete \uD68C\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 smooth_quartz_slab \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBC18_\uBE14\uB85D andesite_slab \uC548\uC0B0\uC554_\uBC18_\uBE14\uB85D gray_stained_glass_pane \uD68C\uC0C9_\uC0C9\uC720\uB9AC\uD310 jungle_planks \uC815\uAE00\uB098\uBB34_\uD310\uC790 cyan_stained_glass \uCCAD\uB85D\uC0C9_\uC0C9\uC720\uB9AC smooth_quartz_stairs \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uACC4\uB2E8 polished_deepslate_wall \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uB2F4\uC7A5 brown_wool \uAC08\uC0C9_\uC591\uD138 cyan_concrete \uCCAD\uB85D\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 black_stained_glass_pane \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC\uD310 stone_slab \uB3CC_\uBC18_\uBE14\uB85D black_carpet \uAC80\uC740\uC0C9_\uC591\uD0C4\uC790 polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554 acacia_trapdoor \uC544\uCE74\uC2DC\uC544\uB098\uBB34_\uB2E4\uB77D\uBB38 lantern \uB79C\uD134 gray_wool \uD68C\uC0C9_\uC591\uD138 iron_trapdoor \uCCA0_\uB2E4\uB77D\uBB38 white_carpet \uD770\uC0C9_\uC591\uD0C4\uC790 sea_lantern \uBC14\uB2E4_\uB79C\uD134 dark_oak_trapdoor \uC9D9\uC740_\uCC38\uB098\uBB34_\uB2E4\uB77D\uBB38 polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554 gray_carpet \uD68C\uC0C9_\uC591\uD0C4\uC790 cyan_carpet \uCCAD\uB85D\uC0C9_\uC591\uD0C4\uC790 light_gray_carpet \uD68C\uBC31\uC0C9_\uC591\uD0C4\uC790 black_wool \uAC80\uC740\uC0C9_\uC591\uD138 water \uBB3C dark_oak_door \uC9D9\uC740_\uCC38\uB098\uBB34_\uBB38 flower_pot \uD654\uBD84 red_carpet \uBE68\uAC04\uC0C9_\uC591\uD0C4\uC790 grass_block \uC794\uB514_\uBE14\uB85D azure_bluet \uC120\uC560\uAE30\uBCC4\uAF43 oak_leaves \uCC38\uB098\uBB34_\uC78E red_tulip \uBE68\uAC04\uC0C9_\uD2A4\uB9BD stone \uB3CC polished_deepslate \uC724\uB098\uB294_\uC2EC\uCE35\uC554 oak_planks \uCC38\uB098\uBB34_\uD310\uC790 spruce_planks \uAC00\uBB38\uBE44\uB098\uBB34_\uD310\uC790 bricks \uBCBD\uB3CC glass \uC720\uB9AC glass_pane \uC720\uB9AC\uD310 white_wool \uD770\uC0C9_\uC591\uD138 red_wool \uBE68\uAC04\uC0C9_\uC591\uD138 poppy \uC591\uADC0\uBE44 dandelion \uBBFC\uB4E4\uB808 white_tulip \uD770\uC0C9_\uD2A4\uB9BD orange_tulip \uC8FC\uD669\uC0C9_\uD2A4\uB9BD black_stained_glass \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC pale_oak_slab \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uBC18_\uBE14\uB85D pale_oak_stairs \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uACC4\uB2E8 ladder \uC0AC\uB2E4\uB9AC iron_bars \uCCA0\uCC3D cherry_leaves \uBC9A\uB098\uBB34_\uC78E mangrove_trapdoor \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34_\uB2E4\uB77D\uBB38 chest \uC0C1\uC790".match(/\S+ \S+/g).map(i=>i.split(" "))),oo=Object.fromEntries("redstone_wire \uB808\uB4DC\uC2A4\uD1A4_\uAC00\uB8E8|repeater \uB808\uB4DC\uC2A4\uD1A4_\uC911\uACC4\uAE30|comparator \uB808\uB4DC\uC2A4\uD1A4_\uBE44\uAD50\uAE30|piston \uD53C\uC2A4\uD1A4|sticky_piston \uB048\uB048\uC774_\uD53C\uC2A4\uD1A4|obsidian \uD751\uC694\uC11D|slime \uC2AC\uB77C\uC784_\uBE14\uB85D|honey_block \uAFC0_\uBE14\uB85D|redstone_torch \uB808\uB4DC\uC2A4\uD1A4_\uD683\uBD88|redstone_block \uB808\uB4DC\uC2A4\uD1A4_\uBE14\uB85D|lever \uB808\uBC84|hopper \uD638\uD37C|lava \uC6A9\uC554|dispenser \uBC1C\uC0AC\uAE30|oak_button \uCC38\uB098\uBB34_\uBC84\uD2BC|quartz_block \uC11D\uC601_\uBE14\uB85D|white_concrete_powder \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8_\uAC00\uB8E8|anvil \uBAA8\uB8E8|shroomlight \uBC84\uC12F\uBD88|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|light_gray_banner \uD68C\uBC31\uC0C9_\uD604\uC218\uB9C9|green_banner \uCD08\uB85D\uC0C9_\uD604\uC218\uB9C9|deepslate_tile_wall \uC2EC\uCE35\uC554_\uD0C0\uC77C_\uB2F4\uC7A5|dark_oak_sign \uC9D9\uC740_\uCC38\uB098\uBB34_\uD45C\uC9C0\uD310|spruce_sign \uAC00\uBB38\uBE44\uB098\uBB34_\uD45C\uC9C0\uD310|andesite_wall \uC548\uC0B0\uC554_\uB2F4\uC7A5|grindstone \uC22B\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|packed_mud \uB2E4\uC9C4_\uC9C4\uD759|mud_brick_wall \uC9C4\uD759_\uBCBD\uB3CC_\uB2F4\uC7A5|granite \uD654\uAC15\uC554|polished_diorite_stairs \uC724\uB098\uB294_\uC12C\uB85D\uC554_\uACC4\uB2E8|tuff_brick_slab \uC751\uD68C\uC554_\uBCBD\uB3CC_\uBC18_\uBE14\uB85D|polished_deepslate_slab \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uBC18_\uBE14\uB85D|andesite \uC548\uC0B0\uC554|azalea_leaves \uC9C4\uB2EC\uB798_\uC78E|allium \uC54C\uB9AC\uC6C0|bamboo \uB300\uB098\uBB34|barrel \uD1B5|birch_leaves \uC790\uC791\uB098\uBB34_\uC78E|spruce_leaves \uAC00\uBB38\uBE44\uB098\uBB34_\uC78E|black_banner \uAC80\uC740\uC0C9_\uD604\uC218\uB9C9|brown_banner \uAC08\uC0C9_\uD604\uC218\uB9C9|orange_banner \uC8FC\uD669\uC0C9_\uD604\uC218\uB9C9|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|blue_orchid \uD30C\uB780\uC0C9_\uB09C\uCD08|calcite \uBC29\uD574\uC11D|campfire \uBAA8\uB2E5\uBD88|chain \uC0AC\uC2AC|cherry_log \uBC9A\uB098\uBB34_\uC6D0\uBAA9|cobbled_deepslate \uC2EC\uCE35\uC554_\uC870\uC57D\uB3CC|cobblestone \uC870\uC57D\uB3CC|cobweb \uAC70\uBBF8\uC904|deepslate_brick \uC2EC\uCE35\uC554_\uBCBD\uB3CC|deepslate_tile \uC2EC\uCE35\uC554_\uD0C0\uC77C|deepslate_tiles \uC2EC\uCE35\uC554_\uD0C0\uC77C|dead_brain_coral_block \uC8FD\uC740_\uB1CC_\uC0B0\uD638_\uBE14\uB85D|decorated_pot \uC7A5\uC2DD\uB41C_\uB3C4\uC790\uAE30|dark_oak \uC9D9\uC740_\uCC38\uB098\uBB34|fern \uACE0\uC0AC\uB9AC|large_fern \uD070_\uACE0\uC0AC\uB9AC|glass_pane \uC720\uB9AC\uD310|gravel \uC790\uAC08|hay_block \uAC74\uCD08_\uB354\uBBF8|jungle \uC815\uAE00\uB098\uBB34|lectern \uB3C5\uC11C\uB300|light_gray_wool \uD68C\uBC31\uC0C9_\uC591\uD138|lime_wool \uC5F0\uB450\uC0C9_\uC591\uD138|lightning_rod \uD53C\uB8B0\uCE68|lilac \uB77C\uC77C\uB77D|loom \uBCA0\uD2C0|mossy_cobblestone \uC774\uB07C_\uB080_\uC870\uC57D\uB3CC|mud_brick \uC9C4\uD759_\uBCBD\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|mushroom_stem \uBC84\uC12F_\uC790\uB8E8|note_block \uC18C\uB9AC_\uBE14\uB85D|oak \uCC38\uB098\uBB34|podzol \uD68C\uBC31\uD1A0|polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554|polished_diorite \uC724\uB098\uB294_\uC12C\uB85D\uC554|polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554|polished_tuff \uC724\uB098\uB294_\uC751\uD68C\uC554|redstone_lamp \uB808\uB4DC\uC2A4\uD1A4_\uC870\uBA85|rose_bush \uC7A5\uBBF8_\uB364\uBD88|sandstone \uC0AC\uC554|smooth_stone \uB9E4\uB044\uB7EC\uC6B4_\uB3CC|spruce \uAC00\uBB38\uBE44\uB098\uBB34|stone \uB3CC|stone_brick \uC11D\uC7AC_\uBCBD\uB3CC|stone_bricks \uC11D\uC7AC_\uBCBD\uB3CC|torch \uD683\uBD88|tuff \uC751\uD68C\uC554|tuff_bricks \uC751\uD68C\uC554_\uBCBD\uB3CC|white_concrete \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8|birch \uC790\uC791\uB098\uBB34|mangrove \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34|crafting_table \uC81C\uC791\uB300".split("|").map(i=>i.split(" ")));Object.assign(Yl,{nether_portal:"\uC9C0\uC625\uBB38",portal:"\uC9C0\uC625\uBB38",end_portal:"\uC5D4\uB4DC \uCC28\uC6D0\uBB38",fire:"\uBD88",soul_fire:"\uC601\uD63C \uBD88",soul_campfire:"\uC601\uD63C \uBAA8\uB2E5\uBD88",wheat:"\uBC00",carrots:"\uB2F9\uADFC",sugar_cane:"\uC0AC\uD0D5\uC218\uC218",flowing_water:"\uD750\uB974\uB294 \uBB3C",flowing_lava:"\uD750\uB974\uB294 \uC6A9\uC554"});Object.assign(Yl,Object.fromEntries("glowstone \uBC1C\uAD11\uC11D|snow_block \uB208 \uBE14\uB85D|coal_block \uC11D\uD0C4 \uBE14\uB85D|nether_brick_slab \uB124\uB354 \uBCBD\uB3CC \uBC18 \uBE14\uB85D|coarse_dirt \uAC70\uCE5C \uD759|jack_o_lantern \uC7AD\uC624\uB79C\uD134|pumpkin \uD638\uBC15|carved_pumpkin \uC870\uAC01\uB41C \uD638\uBC15|furnace \uD654\uB85C|smoker \uD6C8\uC5F0\uAE30|blast_furnace \uC6A9\uAD11\uB85C|quartz_stairs \uC11D\uC601 \uACC4\uB2E8|quartz_slab \uC11D\uC601 \uBC18 \uBE14\uB85D|quartz_pillar \uC11D\uC601 \uAE30\uB465|stone_button \uB3CC \uBC84\uD2BC|melon \uC218\uBC15|cornflower \uC218\uB808\uAD6D\uD654|oxeye_daisy \uB370\uC774\uC9C0|dirt_path \uD759\uAE38|dirt \uD759|sand \uBAA8\uB798|lily_pad \uC218\uB828\uC78E|farmland \uACBD\uC791\uC9C0|iron_block \uCCA0 \uBE14\uB85D|gold_block \uAE08 \uBE14\uB85D|bookshelf \uCC45\uC7A5|cauldron \uAC00\uB9C8\uC1A5|prismarine_bricks \uD504\uB9AC\uC988\uBA38\uB9B0 \uBCBD\uB3CC|brick_wall \uBCBD\uB3CC \uB2F4\uC7A5|terracotta \uD14C\uB77C\uCF54\uD0C0|clay \uC810\uD1A0|acacia_door \uC544\uCE74\uC2DC\uC544\uB098\uBB34 \uBB38".split("|").map(i=>[i.slice(0,i.indexOf(" ")),i.slice(i.indexOf(" ")+1)])));var If={white:"\uD770\uC0C9",orange:"\uC8FC\uD669\uC0C9",magenta:"\uC790\uD64D\uC0C9",light_blue:"\uD558\uB298\uC0C9",yellow:"\uB178\uB780\uC0C9",lime:"\uC5F0\uB450\uC0C9",pink:"\uBD84\uD64D\uC0C9",gray:"\uD68C\uC0C9",light_gray:"\uD68C\uBC31\uC0C9",cyan:"\uCCAD\uB85D\uC0C9",purple:"\uBCF4\uB77C\uC0C9",blue:"\uD30C\uB780\uC0C9",brown:"\uAC08\uC0C9",green:"\uCD08\uB85D\uC0C9",red:"\uBE68\uAC04\uC0C9",black:"\uAC80\uC740\uC0C9"},Lf={wool:"\uC591\uD138",carpet:"\uC591\uD0C4\uC790",concrete:"\uCF58\uD06C\uB9AC\uD2B8",concrete_powder:"\uCF58\uD06C\uB9AC\uD2B8 \uAC00\uB8E8",terracotta:"\uD14C\uB77C\uCF54\uD0C0",glazed_terracotta:"\uC720\uC57D \uBC14\uB978 \uD14C\uB77C\uCF54\uD0C0",stained_glass:"\uC0C9\uC720\uB9AC",stained_glass_pane:"\uC0C9\uC720\uB9AC\uD310",bed:"\uCE68\uB300",banner:"\uD604\uC218\uB9C9"},Z_="stairs \uACC4\uB2E8|slab \uBC18_\uBE14\uB85D|wall \uB2F4\uC7A5|fence_gate \uC6B8\uD0C0\uB9AC_\uBB38|fence \uC6B8\uD0C0\uB9AC|trapdoor \uB2E4\uB77D\uBB38|door \uBB38|planks \uD310\uC790|log \uC6D0\uBAA9|wood \uB098\uBB34".split("|").map(i=>i.split(" "));function K_(i){let e=i.match(/^(light_blue|light_gray|[a-z]+)_(.+)$/);if(e&&If[e[1]]&&Lf[e[2]])return If[e[1]]+" "+Lf[e[2]];let t=i.startsWith("stripped_")?"\uAECD\uC9C8_\uBC97\uAE34_":"";if(t&&(i=i.slice(9)),oo[i])return t+oo[i];for(let[n,s]of Z_)if(i.endsWith("_"+n)&&oo[i.slice(0,-n.length-1)])return t+oo[i.slice(0,-n.length-1)]+"_"+s}var Nf=i=>(Yl[i]||K_(i))?.replaceAll("_"," ")||i;function $_(i){let e=new Map;for(let[t,n,s]of i){let r=e.get(n);r?(t<r[0]&&(r[0]=t),t>=r[1]&&(r[1]=t+1),s<r[2]&&(r[2]=s),s>=r[3]&&(r[3]=s+1)):e.set(n,[t,t+1,s,s+1])}return[...e].flatMap(([t,[n,s,r,a]])=>[t,t+1].flatMap(l=>[[n,l,r],[s,l,r],[n,l,a],[s,l,a]]))}var kf=.42;function eg(i,e){let t=document.createElement("canvas");t.setAttribute("aria-label","\uC6D0\uADFC \uBAA8\uD615 \xB7 \uBE14\uB85D \uC120\uD0DD"),t.style.display="none",i.after(t);let n=$A(i,e),s=t.getContext("webgl2",{alpha:!0,antialias:!0});if(!s)return i.dataset.fallback="true",n;let r=new ts({canvas:t,context:s,alpha:!0,antialias:!0});r.setPixelRatio(Math.min(2,devicePixelRatio)),r.outputColorSpace=bt;let a=new _i,l=new Bt(30,1,.1,1800);a.add(new bi(16777215,13158600,2.1));let c=new Ds(16777215,.9);a.add(c,c.target);let f=new Ts,A=new Et(new vi(1400,1400),new un({vertexColors:!0}));a.add(A);let d=A.geometry,u=new Et(new Tt,new un({vertexColors:!0,side:sn}));a.add(u);let v=16,_,M=0,g=new Map;function m(){let{cells:Z,W:we,D:le,H:ce,ground:ye,villa:ve}=D;if(M=ve&&ce>1?1:ye||0,g=new Map,!ve&&ye>0)for(let[Ve,rt,Ee]of Z)rt<ye&&g.set(Ve+","+Ee,Math.min(rt,g.get(Ve+","+Ee)??rt));let Te=0;for(let Ve of Z)Ve[1]>Te&&(Te=Ve[1]);_=Ef(Z,{W:we,H:Math.max(ce,Te+1,M+1),D:le,floor:M,low:g})}function y(){let{W:Z,D:we}=D;A.geometry!==d&&A.geometry.dispose(),u.geometry.dispose();let le=Z/2,ce=we/2,ye=de=>de**2.2,ve={p:[],c:[],t:[],i:[]},Te={p:[],c:[],t:[],i:[]},Ve=(de,De,Oe,Qe)=>{let z=de.p.length/3;for(let Be=0;Be<4;Be++)de.p.push(De[Be][0]-le,De[Be][1],ce-De[Be][2]),de.c.push(...Oe[Be].slice(0,3).map(ye)),de.t.push(...Qe[Be]);let at=Oe.map(Be=>Be[3]??0);de.i.push(...at[0]+at[2]<at[1]+at[3]-.01?[z+1,z+2,z+3,z+1,z+3,z]:[z,z+1,z+2,z,z+2,z+3])},rt=_.shade(-99,M,-99,"u",-99,M-1,-99),Ee=(de,De,Oe,Qe)=>Ve(ve,[[de,M,Qe],[de,M,De],[Oe,M,De],[Oe,M,Qe]],[rt,rt,rt,rt],[[de,-Qe],[de,-De],[Oe,-De],[Oe,-Qe]]);Ee(-700,-700,700,-v),Ee(-700,we+v,700,700),Ee(-700,-v,-v,we+v),Ee(Z+v,-v,700,we+v);for(let de=-v;de<Z+v;de++)for(let De=-v;De<we+v;De++){let Oe=g.get(de+","+De)??M,Qe=Oe===M?ve:Te,z=[[de,Oe,De+1],[de,Oe,De],[de+1,Oe,De],[de+1,Oe,De+1]];if(Ve(Qe,z,z.map(at=>_.shade(at[0],at[1],at[2],"u",de,Oe-1,De)),[[0,0],[0,1],[1,1],[1,0]]),Qe!==ve)for(let[at,Be,Ke,ne,ot]of[[de-1,De,"right",[de,De],[de,De+1]],[de+1,De,"left",[de+1,De+1],[de+1,De]],[de,De-1,"back",[de+1,De],[de,De]],[de,De+1,"front",[de,De+1],[de+1,De+1]]])for(let Ce=Oe;Ce<(g.get(at+","+Be)??M);Ce++){let Ue=[[ne[0],Ce+1,ne[1]],[ne[0],Ce,ne[1]],[ot[0],Ce,ot[1]],[ot[0],Ce+1,ot[1]]];Ve(Te,Ue,Ue.map(T=>_.shade(T[0],T[1],T[2],Ke,at,Ce,Be)),[[0,0],[0,1],[1,1],[1,0]])}}let tt=({p:de,c:De,t:Oe,i:Qe})=>{let z=new Tt;return z.setAttribute("position",new wt(de,3)),z.setAttribute("color",new wt(De,3)),z.setAttribute("uv",new wt(Oe,2)),z.setIndex(Qe),z};A.geometry=tt(ve),u.geometry=tt(Te),u.visible=g.size>0}a.fog=new ps(13821684,.0039),t.style.background="linear-gradient(#96c6f1,#d2e6f4 22%,#c5d9ba)";let R=[],D,I=1,p=-.31256,o=null,h=.11635,b=[],w,S=0,C=0,E=!1,N={value:0},V,H=!1,k=!0;function B(){V=null,!(!H||!k||D?.flat||document.hidden||!t.clientWidth)&&(N.value=performance.now()/1e3,Ae(!0),F())}function F(){!V&&H&&k&&!D?.flat&&!document.hidden&&(V=setTimeout(()=>requestAnimationFrame(B),1e3/24))}document.addEventListener("visibilitychange",F);function O(){H=!1;for(let Te of R)a.remove(Te),Te.userData.worn?(Te.geometry.dispose(),Te.material.dispose()):Te.dispose();R=[];let{cells:Z,W:we,H:le,D:ce,focus:ye}=D,ve=Math.max(we,ce,le);A.position.y=u.position.y=-.012,a.fog.density=.102/ve,c.position.set(-ve*1.3,ve*1.8,ve*.84),c.target.position.set(0,le/2,0),A.visible=!ye,q(Z)}function q(Z){let{W:we,D:le,chosen:ce,focus:ye,mark:ve}=D;if(m(),R=ro(Z,{W:we,D:le,focus:ye,mark:ve,light:ye?null:_,clock:N,turn:D.turn||0}),H=R.some(Te=>Te.userData.animated),F(),ce){let Te=new Et(new Zn(1.03,1.03,1.03),new un({color:6946765,transparent:!0,opacity:.42,depthWrite:!1}));Te.position.set(ce[0]+.5-we/2,ce[1]+.5,le/2-ce[2]-.5),Te.userData={worn:!0,pick:!1},Te.renderOrder=4,R.push(Te)}A.material.map!==J()&&(A.material.map=J(),A.material.color.set(Ti().used.has("grass_top")?Ti().own?"#ffffff":"#e9d7be":Mi("grass_top")),A.material.needsUpdate=!0,u.material.map=Ne,u.material.needsUpdate=!0),y();for(let Te of R)a.add(Te)}let se,Ne;function J(){return se||(Ne?.dispose(),Ne=ie("dirt"),se=ie("grass_top"))}function ie(Z){let{index:we,data:le}=Ti(),ce=we.get(Z)*1024,ye=new jn(le.slice(ce,ce+1024),16,16);return Object.assign(ye,{colorSpace:bt,magFilter:ft,minFilter:en,generateMipmaps:!0,anisotropy:8,wrapS:pi,wrapT:pi,needsUpdate:!0})}so(()=>{se?.dispose(),se=null,D&&!D.flat&&t.isConnected&&(O(),ge())});function Ae(Z=!1){if(!D||D.flat||!t.clientWidth||!t.clientHeight)return;if(Z)return r.render(a,l);F();let we=t.clientWidth,le=t.clientHeight;(t.width!==Math.floor(we*r.getPixelRatio())||t.height!==Math.floor(le*r.getPixelRatio()))&&r.setSize(we,le,!1),l.aspect=we/le;let ce=D.villa&&D.full;l.fov=ce?2*Math.atan(le/2/(1395.7*Math.min(we/1280,le/720)))*180/Math.PI:30,l.updateProjectionMatrix();let{W:ye,H:ve,D:Te}=D,Ve=o??h,rt=new X(Math.sin(p)*Math.cos(Ve),Math.sin(Ve),Math.cos(p)*Math.cos(Ve)),Ee=new X(Math.cos(p),0,-Math.sin(p)),tt=new X().crossVectors(rt,Ee),de=1,De=b.map(([at,Be,Ke])=>{let ne=new X(at-ye/2,Be-ve/2,Te/2-Ke);return[ne.dot(Ee),ne.dot(tt),ne.dot(rt)]}),Oe=Math.tan(l.fov*Math.PI/360),Qe=[0,0];for(let at=0;at<8;at++){de=1;for(let[Be,Ke,ne]of De)de=Math.max(de,ne+Math.max(Math.abs(Be-Qe[0])/l.aspect,Math.abs(Ke-Qe[1]))/Oe*1.135);if(ce)break;for(let Be of[0,1]){let Ke=De.map(ne=>(ne[Be]-Qe[Be])/(de-ne[2]));Qe[Be]+=(Ke.reduce((ne,ot)=>Math.max(ne,ot))+Ke.reduce((ne,ot)=>Math.min(ne,ot)))/2*de}}let z=ce?new X(17.65-ye/2,7.176,Te/2-15.5):new X(0,ve*.5,0).addScaledVector(Ee,Qe[0]).addScaledVector(tt,Qe[1]);ce&&(de=58.091),z.addScaledVector(Ee,S).addScaledVector(tt,C),l.position.copy(z).addScaledVector(rt,de/I),l.lookAt(z),r.render(a,l)}function ge(){E||(E=!0,requestAnimationFrame(()=>{E=!1,Ae()}))}new ResizeObserver(ge).observe(t);let K=Z=>{if(D?.flat)return n.scale(Z);I=Math.max(.42,Math.min(6,I*Z)),ge()};return t.onwheel=Z=>{Z.preventDefault(),K(Z.deltaY<0?1.1:1/1.1)},t.oncontextmenu=Z=>Z.preventDefault(),t.onpointerdown=Z=>{t.setPointerCapture(Z.pointerId),w=[Z.clientX,Z.clientY,p,o??h,S,C,Z.shiftKey||Z.button===2]},t.onpointermove=Z=>{if(!w)return;let we=Z.clientX-w[0],le=Z.clientY-w[1];if(w[6]){let ce=Math.max(D.W,D.H,D.D)/t.clientWidth/I;S=w[4]-we*ce,C=w[5]+le*ce}else p=w[2]-we*.008,o=Math.max(.035,Math.min(1.56,w[3]+le*.006));ge()},t.onpointerup=Z=>{if(w&&Math.hypot(Z.clientX-w[0],Z.clientY-w[1])<5){f.setFromCamera({x:Z.offsetX/t.clientWidth*2-1,y:1-Z.offsetY/t.clientHeight*2},l);let we=f.intersectObjects(R.filter(le=>le.userData.pick),!1)[0];e(we?we.object.userData.worn?we.object.userData.rows[we.faceIndex>>1]:we.object.userData.rows[we.instanceId][7]:null)}w=null},t.onpointercancel=()=>w=null,{animate(Z){k=Z,F()},set(Z){Z.villa!==D?.villa&&o===null&&(p=Z.villa?-.31256:kf),D=Z,b=$_(Z.bounds||Z.cells),Z.full&&(h=Z.bounds?.44:Z.villa?.11635:Z.H*3<Math.max(Z.W,Z.D)?.78:.36),t.style.display=Z.flat?"none":"block",t.parentElement.classList.toggle("real",!Z.flat),i.style.display=Z.flat?"block":"none",Z.flat?n.set(Z):(O(),ge())},reset(){S=C=0,I=1,p=D?.villa?-.31256:kf,o=null,n.reset(),ge()},scale:K,snap(){return Ae(),t.toDataURL("image/webp",.86)}}}var Zw=i=>{let e=li(i);return i.map(t=>$s(t,e))};export{fo as bare,Gs as color,Rf as icon,Zw as kinds,Nf as name,yf as official,Mf as picture,eg as viewer,Sf as wear};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
