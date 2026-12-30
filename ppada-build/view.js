import {blockLens,showBlockEdges} from './block-lens.js?v=units2'
var cc=i=>new Set(String(i||"").toLowerCase().split(/[+,\s]+/)),Zf=["unlit","off","extinguished","unpowered","inactive","lit=false","lit_false","powered=false","powered_false","waterlogged","waterlogged=true","waterlogged_true"],Kf=["lit","on","powered","active","burning","triggered","lit=true","lit_true","powered=true","powered_true"],Ac=/^(soul_)?campfire$|redstone_torch$|^redstone_lamp$|^(furnace|smoker|blast_furnace)$|candle$|copper_bulb$|redstone_ore$/,Qf=/^(repeater|comparator|lever|observer|lightning_rod|redstone_wire|daylight_detector|sculk_sensor|calibrated_sculk_sensor|trial_spawner|vault|(powered|golden|activator|detector)_rail)$|_button$|pressure_plate$/,$f=/^(soul_)?campfire$|redstone_torch$/;function gn(i){let e=i.match(/^(lit|unlit|powered|unpowered)_(redstone_lamp|redstone_torch|furnace|smoker|blast_furnace|repeater|comparator|(?:deepslate_)?redstone_ore)$/);return e?[e[2],/^un/.test(e[1])?"off":"on"]:[i.replace(/^waxed_(?=.*copper)/,""),""]}function fc(i,e=""){let[t,n]=gn(i);if(!Ac.test(t)&&!Qf.test(t))return"";if(n)return n;let s=cc(e);return Zf.some(r=>s.has(r))&&!(s.has("waterlogged")&&!/campfire|candle/.test(t))?"off":Kf.some(r=>s.has(r))||$f.test(t)?"on":"off"}var ci=(i,e)=>fc(i,e)==="on",In=(i,e,t=0)=>+(new RegExp("(?:^|\\+)"+e+"[_=]?(\\d+)").exec(i||"")?.[1]??t);function hc(i,e){let t=fc(i,e);return!t||t==="off"&&!Ac.test(gn(i)[0])?"":":"+t}function dc(i,e=""){let[t]=gn(i),n=ci(i,e),s=cc(e);return/^(sea_lantern|glowstone|shroomlight|jack_o_lantern|lantern|beacon|conduit|end_portal|end_gateway|fire|lava|flowing_lava|lava_cauldron)$|froglight$|copper_lantern$/.test(t)?15:t==="campfire"?n?15:0:t==="soul_campfire"?n?10:0:/^(torch|wall_torch|copper_torch|end_rod)$/.test(t)?14:/^soul_(lantern|torch|fire|wall_torch)$|^crying_obsidian$/.test(t)?10:t==="redstone_lamp"?n?15:0:/copper_bulb$/.test(t)?n?/^exposed/.test(t)?12:/^weathered/.test(t)?8:/^oxidized/.test(t)?4:15:0:/^(furnace|smoker|blast_furnace)$/.test(t)?n?13:0:/candle$/.test(t)?n?3*Math.min(4,As(e)):0:/redstone_torch$/.test(t)?n?7:0:/redstone_ore$/.test(t)?n?9:0:t==="respawn_anchor"?[0,3,7,11,15][Math.min(4,In(e,"charges"))]:t==="sea_pickle"?s.has("dry")||s.has("dead")||s.has("off")?0:3+3*Math.min(4,As(e)):/^cave_vines/.test(t)?s.has("berries")||/berries/.test(t)?14:0:/portal$/.test(t)?11:/^(ender_chest|enchanting_table|glow_lichen)$/.test(t)?7:t==="trial_spawner"?n?8:4:t==="vault"?n?12:6:/^amethyst_cluster$/.test(t)?5:t==="magma_block"?3:/^(brewing_stand|end_portal_frame|dragon_egg|brown_mushroom)$/.test(t)?1:0}var As=i=>+(/(?:^|\+)(?:candles_?|count_?|pickles_?)?([1-4])(?:\+|$)/.exec(i||"")?.[1]||1);var mo=["left","right","front","back"],_o=i=>i.replace(/:(big|small|unknown|on|off)$/,"");function Ai(i){let e=new Map,t=new Map;for(let n of i){let[s,r,a,o,A]=n;if(!/(^|_)chest$/.test(o)||o==="ender_chest")continue;let f=(A||"").split("+"),d=f.find(v=>mo.includes(v));if(t.set(n,{size:d||f.includes("single")?"small":"unknown",facing:d}),!d||f.includes("single"))continue;let h=["front","back"].includes(d)?0:2,c=[o,d,r,h===0?a:s].join();e.has(c)||e.set(c,{axis:h,line:[]}),e.get(c).line.push(n)}for(let{axis:n,line:s}of e.values()){s.sort((r,a)=>r[n]-a[n]);for(let r=0;r+1<s.length;r++){let a=s[r],o=s[r+1];if(a[n]+1!==o[n])continue;let A=r+1;for(;A+1<s.length&&s[A+1][n]===s[A][n]+1;)A++;if(A>r+1){for(let d=r;d<=A;d++)t.get(s[d]).size="unknown";r=A;continue}let{facing:f}=t.get(a);t.set(a,{size:"big",side:mo[n+1],facing:f,mate:o}),t.set(o,{size:"big",side:mo[n],facing:f,mate:a}),r++}}return t}function nr(i,e){let t=e.get(i);return i[3]+(t?":"+t.size:hc(i[3],i[4]))}function ir(i,e){if(!e||_o(e)===e)return n=>n[3]===e;let t=Ai(i);return n=>nr(n,t)===e}function go(i,e){let t=i==="left"?0:1,n=i==="right"?16:15,s=i==="front"?0:1,r=i==="back"?16:15,[a,o]=i?["left","front"].includes(i)?[0,1]:[15,16]:[7,9];return{body:[t,s,n,r],lock:{left:[0,a,1,o],right:[15,a,16,o],back:[a,15,o,16],front:[a,0,o,1]}[e]||null}}var _g=Number.isInteger;var Gc=0,Qo=1,Xc=2;var Ls=1,Yc=2,$i=3,ti=0,Wt=1,sn=2,yi=0,es=1,$o=2,el=3,tl=4,Jc=5;var Si=100,jc=101,qc=102,Zc=103,Kc=104,Qc=200,$c=201,eA=202,tA=203,nl=204,il=205,nA=206,iA=207,sA=208,rA=209,aA=210,oA=211,lA=212,cA=213,AA=214,Lr=0,Nr=1,kr=2,Xi=3,zr=4,Ur=5,Fr=6,Or=7,ca=0,fA=1,hA=2,Dn=0,sl=1,rl=2,al=3,ol=4,ll=5,cl=6,Al=7;var fl=300,Hn=301,ni=302,Ns=303,ks=304,_i=1e3,wn=1001,Br=1002,ht=1003,Aa=1004;var hl=1005;var Vt=1006,dA=1007;var en=1008;var Nt=1009,dl=1010,ul=1011,ts=1012,fa=1013,pn=1014,rn=1015,mn=1016,ha=1017,da=1018,Mi=1020,pl=35902,ml=35899,_l=1021,gl=1022,Gt=1023,Pn=1026,Tn=1027,vl=1028,ua=1029,ii=1030,pa=1031;var ma=1033,zs=33776,Us=33777,Fs=33778,Os=33779,_a=35840,ga=35841,va=35842,ba=35843,wa=36196,xa=37492,Pa=37496,ya=37488,Sa=37489,Bs=37490,Ma=37491,Da=37808,Ta=37809,Ea=37810,Ca=37811,Ra=37812,Ia=37813,La=37814,Na=37815,ka=37816,za=37817,Ua=37818,Fa=37819,Oa=37820,Ba=37821,Va=36492,Ha=36494,Wa=36495,Ga=36283,Xa=36284,Vs=36285,Ya=36286;var ps=2300,Vr=2301,Rr=2302,Wo=2303,Go=2400,Xo=2401,Yo=2402;var uA=3200;var Ja=0,pA=1,Wn="",bt="srgb",ms="srgb-linear",_s="linear",ft="srgb";var Ir=7680;var mA=519,_A=512,gA=513,vA=514,bl=515,bA=516,wA=517,wl=518,xl=519,xA=35044;var Pl="300 es",nn=2e3,Yi=2001;function eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var th={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(th.Float16Array=Float16Array);function nh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function PA(){let i=gs("canvas");return i.style.display="block",i}var uc={},Ji=null;function yl(...i){let e="THREE."+i.shift();Ji?Ji("log",e,...i):console.log(e,...i)}function yA(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=yA(i);let e="THREE."+i.shift();if(Ji)Ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=yA(i);let e="THREE."+i.shift();if(Ji)Ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xn(...i){let e=i.join(" ");e in uc||(uc[e]=!0,Xe(...i))}function SA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var MA={[Lr]:Lr,[kr]:Fr,[zr]:zr,[Xi]:Ur,[Nr]:Nr,[Fr]:kr,[Or]:Or,[Ur]:Xi},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vo=Math.PI/180,Hr=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function bo(i,e,t){return(1-t)*i+t*e}function ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var tt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let A=n[s+0],f=n[s+1],d=n[s+2],h=n[s+3],c=r[a+0],v=r[a+1],w=r[a+2],T=r[a+3];if(h!==T||A!==c||f!==v||d!==w){let u=A*c+f*v+d*w+h*T;u<0&&(c=-c,v=-v,w=-w,T=-T,u=-u);let g=1-o;if(u<.9995){let E=Math.acos(u),L=Math.sin(E);g=Math.sin(g*E)/L,o=Math.sin(o*E)/L,A=A*g+c*o,f=f*g+v*o,d=d*g+w*o,h=h*g+T*o}else{A=A*g+c*o,f=f*g+v*o,d=d*g+w*o,h=h*g+T*o;let E=1/Math.sqrt(A*A+f*f+d*d+h*h);A*=E,f*=E,d*=E,h*=E}}e[t]=A,e[t+1]=f,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],A=n[s+1],f=n[s+2],d=n[s+3],h=r[a],c=r[a+1],v=r[a+2],w=r[a+3];return e[t]=o*w+d*h+A*v-f*c,e[t+1]=A*w+d*c+f*h-o*v,e[t+2]=f*w+d*v+o*c-A*h,e[t+3]=d*w-o*h-A*c-f*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,A=Math.sin,f=o(n/2),d=o(s/2),h=o(r/2),c=A(n/2),v=A(s/2),w=A(r/2);switch(a){case"XYZ":this._x=c*d*h+f*v*w,this._y=f*v*h-c*d*w,this._z=f*d*w+c*v*h,this._w=f*d*h-c*v*w;break;case"YXZ":this._x=c*d*h+f*v*w,this._y=f*v*h-c*d*w,this._z=f*d*w-c*v*h,this._w=f*d*h+c*v*w;break;case"ZXY":this._x=c*d*h-f*v*w,this._y=f*v*h+c*d*w,this._z=f*d*w+c*v*h,this._w=f*d*h-c*v*w;break;case"ZYX":this._x=c*d*h-f*v*w,this._y=f*v*h+c*d*w,this._z=f*d*w-c*v*h,this._w=f*d*h+c*v*w;break;case"YZX":this._x=c*d*h+f*v*w,this._y=f*v*h+c*d*w,this._z=f*d*w-c*v*h,this._w=f*d*h-c*v*w;break;case"XZY":this._x=c*d*h-f*v*w,this._y=f*v*h-c*d*w,this._z=f*d*w+c*v*h,this._w=f*d*h+c*v*w;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],A=t[9],f=t[2],d=t[6],h=t[10],c=n+o+h;if(c>0){let v=.5/Math.sqrt(c+1);this._w=.25/v,this._x=(d-A)*v,this._y=(r-f)*v,this._z=(a-s)*v}else if(n>o&&n>h){let v=2*Math.sqrt(1+n-o-h);this._w=(d-A)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+f)/v}else if(o>h){let v=2*Math.sqrt(1+o-n-h);this._w=(r-f)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(A+d)/v}else{let v=2*Math.sqrt(1+h-n-o);this._w=(a-s)/v,this._x=(r+f)/v,this._y=(A+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,A=t._y,f=t._z,d=t._w;return this._x=n*d+a*o+s*f-r*A,this._y=s*d+a*A+r*o-n*f,this._z=r*d+a*f+n*A-s*o,this._w=a*d-n*o-s*A-r*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-t;if(o<.9995){let f=Math.acos(o),d=Math.sin(f);A=Math.sin(A*f)/d,t=Math.sin(t*f)/d,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,A=e.w,f=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+A*f+a*h-o*d,this.y=n+A*d+o*f-r*h,this.z=s+A*h+r*d-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,A=t.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new X,pc=new Sn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,A,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,f)}set(e,t,n,s,r,a,o,A,f){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=A,d[6]=n,d[7]=a,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],A=n[6],f=n[1],d=n[4],h=n[7],c=n[2],v=n[5],w=n[8],T=s[0],u=s[3],g=s[6],E=s[1],L=s[4],D=s[7],C=s[2],m=s[5],l=s[8];return r[0]=a*T+o*E+A*C,r[3]=a*u+o*L+A*m,r[6]=a*g+o*D+A*l,r[1]=f*T+d*E+h*C,r[4]=f*u+d*L+h*m,r[7]=f*g+d*D+h*l,r[2]=c*T+v*E+w*C,r[5]=c*u+v*L+w*m,r[8]=c*g+v*D+w*l,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],f=e[7],d=e[8];return t*a*d-t*o*f-n*r*d+n*o*A+s*r*f-s*a*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],f=e[7],d=e[8],h=d*a-o*f,c=o*A-d*r,v=f*r-a*A,w=t*h+n*c+s*v;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=h*T,e[1]=(s*f-d*n)*T,e[2]=(o*n-s*a)*T,e[3]=c*T,e[4]=(d*t-s*A)*T,e[5]=(s*r-o*t)*T,e[6]=v*T,e[7]=(n*A-f*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let A=Math.cos(r),f=Math.sin(r);return this.set(n*A,n*f,-n*(A*a+f*o)+a+e,-s*f,s*A,-s*(-f*a+A*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xo.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xo.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xo=new Ye,mc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ah(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:_s,toXYZ:mc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:mc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var st=ah();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ri===void 0&&(Ri=gs("canvas")),Ri.width=e.width,Ri.height=e.height;let s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oh=0,ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var lh=0,yo=new X,Yt=class i extends yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=Vt,a=en,o=Gt,A=Nt,f=i.DEFAULT_ANISOTROPY,d=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Hs(),this.name="",this.source=new ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=A,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yo).x}get height(){return this.source.getSize(yo).y}get depth(){return this.source.getSize(yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=fl;Yt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,f=A[0],d=A[4],h=A[8],c=A[1],v=A[5],w=A[9],T=A[2],u=A[6],g=A[10];if(Math.abs(d-c)<.01&&Math.abs(h-T)<.01&&Math.abs(w-u)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+T)<.1&&Math.abs(w+u)<.1&&Math.abs(f+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(f+1)/2,D=(v+1)/2,C=(g+1)/2,m=(d+c)/4,l=(h+T)/4,_=(w+u)/4;return L>D&&L>C?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=m/n,r=l/n):D>C?D<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(D),n=m/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=l/r,s=_/r),this.set(n,s,r,t),this}let E=Math.sqrt((u-w)*(u-w)+(h-T)*(h-T)+(c-d)*(c-d));return Math.abs(E)<.001&&(E=1),this.x=(u-w)/E,this.y=(h-T)/E,this.z=(c-d)/E,this.w=Math.acos((f+v+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gr=class extends yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],A=o.images?o.images[0]:o.image;A.width=e,A.height=t,A.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Gr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gi=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ht,this.minFilter=ht,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ht,this.minFilter=ht,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,A,f,d,h,c,v,w,T,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,f,d,h,c,v,w,T,u)}set(e,t,n,s,r,a,o,A,f,d,h,c,v,w,T,u){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=A,g[2]=f,g[6]=d,g[10]=h,g[14]=c,g[3]=v,g[7]=w,g[11]=T,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ii.setFromMatrixColumn(e,0).length(),r=1/Ii.setFromMatrixColumn(e,1).length(),a=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),f=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let c=a*d,v=a*h,w=o*d,T=o*h;t[0]=A*d,t[4]=-A*h,t[8]=f,t[1]=v+w*f,t[5]=c-T*f,t[9]=-o*A,t[2]=T-c*f,t[6]=w+v*f,t[10]=a*A}else if(e.order==="YXZ"){let c=A*d,v=A*h,w=f*d,T=f*h;t[0]=c+T*o,t[4]=w*o-v,t[8]=a*f,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=v*o-w,t[6]=T+c*o,t[10]=a*A}else if(e.order==="ZXY"){let c=A*d,v=A*h,w=f*d,T=f*h;t[0]=c-T*o,t[4]=-a*h,t[8]=w+v*o,t[1]=v+w*o,t[5]=a*d,t[9]=T-c*o,t[2]=-a*f,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let c=a*d,v=a*h,w=o*d,T=o*h;t[0]=A*d,t[4]=w*f-v,t[8]=c*f+T,t[1]=A*h,t[5]=T*f+c,t[9]=v*f-w,t[2]=-f,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let c=a*A,v=a*f,w=o*A,T=o*f;t[0]=A*d,t[4]=T-c*h,t[8]=w*h+v,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-f*d,t[6]=v*h+w,t[10]=c-T*h}else if(e.order==="XZY"){let c=a*A,v=a*f,w=o*A,T=o*f;t[0]=A*d,t[4]=-h,t[8]=f*d,t[1]=c*h+T,t[5]=a*d,t[9]=v*h-w,t[2]=w*h-v,t[6]=o*d,t[10]=T*h+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,Ah)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Xn.crossVectors(n,jt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Xn.crossVectors(n,jt)),Xn.normalize(),sr.crossVectors(jt,Xn),s[0]=Xn.x,s[4]=sr.x,s[8]=jt.x,s[1]=Xn.y,s[5]=sr.y,s[9]=jt.y,s[2]=Xn.z,s[6]=sr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],A=n[8],f=n[12],d=n[1],h=n[5],c=n[9],v=n[13],w=n[2],T=n[6],u=n[10],g=n[14],E=n[3],L=n[7],D=n[11],C=n[15],m=s[0],l=s[4],_=s[8],p=s[12],b=s[1],S=s[5],M=s[9],P=s[13],I=s[2],O=s[6],H=s[10],k=s[14],B=s[3],U=s[7],V=s[11],ee=s[15];return r[0]=a*m+o*b+A*I+f*B,r[4]=a*l+o*S+A*O+f*U,r[8]=a*_+o*M+A*H+f*V,r[12]=a*p+o*P+A*k+f*ee,r[1]=d*m+h*b+c*I+v*B,r[5]=d*l+h*S+c*O+v*U,r[9]=d*_+h*M+c*H+v*V,r[13]=d*p+h*P+c*k+v*ee,r[2]=w*m+T*b+u*I+g*B,r[6]=w*l+T*S+u*O+g*U,r[10]=w*_+T*M+u*H+g*V,r[14]=w*p+T*P+u*k+g*ee,r[3]=E*m+L*b+D*I+C*B,r[7]=E*l+L*S+D*O+C*U,r[11]=E*_+L*M+D*H+C*V,r[15]=E*p+L*P+D*k+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],A=e[9],f=e[13],d=e[2],h=e[6],c=e[10],v=e[14],w=e[3],T=e[7],u=e[11],g=e[15],E=A*v-f*c,L=o*v-f*h,D=o*c-A*h,C=a*v-f*d,m=a*c-A*d,l=a*h-o*d;return t*(T*E-u*L+g*D)-n*(w*E-u*C+g*m)+s*(w*L-T*C+g*l)-r*(w*D-T*m+u*l)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],A=e[2],f=e[6],d=e[10];return t*(a*d-o*f)-n*(r*d-o*A)+s*(r*f-a*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],f=e[7],d=e[8],h=e[9],c=e[10],v=e[11],w=e[12],T=e[13],u=e[14],g=e[15],E=t*o-n*a,L=t*A-s*a,D=t*f-r*a,C=n*A-s*o,m=n*f-r*o,l=s*f-r*A,_=d*T-h*w,p=d*u-c*w,b=d*g-v*w,S=h*u-c*T,M=h*g-v*T,P=c*g-v*u,I=E*P-L*M+D*S+C*b-m*p+l*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(o*P-A*M+f*S)*O,e[1]=(s*M-n*P-r*S)*O,e[2]=(T*l-u*m+g*C)*O,e[3]=(c*m-h*l-v*C)*O,e[4]=(A*b-a*P-f*p)*O,e[5]=(t*P-s*b+r*p)*O,e[6]=(u*D-w*l-g*L)*O,e[7]=(d*l-c*D+v*L)*O,e[8]=(a*M-o*b+f*_)*O,e[9]=(n*b-t*M-r*_)*O,e[10]=(w*m-T*D+g*E)*O,e[11]=(h*D-d*m-v*E)*O,e[12]=(o*p-a*S-A*_)*O,e[13]=(t*S-n*p+s*_)*O,e[14]=(T*L-w*C-u*E)*O,e[15]=(d*C-h*L+c*E)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,A=e.z,f=r*a,d=r*o;return this.set(f*a+n,f*o-s*A,f*A+s*o,0,f*o+s*A,d*o+n,d*A-s*a,0,f*A-s*o,d*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,A=t._w,f=r+r,d=a+a,h=o+o,c=r*f,v=r*d,w=r*h,T=a*d,u=a*h,g=o*h,E=A*f,L=A*d,D=A*h,C=n.x,m=n.y,l=n.z;return s[0]=(1-(T+g))*C,s[1]=(v+D)*C,s[2]=(w-L)*C,s[3]=0,s[4]=(v-D)*m,s[5]=(1-(c+g))*m,s[6]=(u+E)*m,s[7]=0,s[8]=(w+L)*l,s[9]=(u-E)*l,s[10]=(1-(c+T))*l,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ii.set(s[0],s[1],s[2]).length(),o=Ii.set(s[4],s[5],s[6]).length(),A=Ii.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let f=1/a,d=1/o,h=1/A;return cn.elements[0]*=f,cn.elements[1]*=f,cn.elements[2]*=f,cn.elements[4]*=d,cn.elements[5]*=d,cn.elements[6]*=d,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=A,this}makePerspective(e,t,n,s,r,a,o=nn,A=!1){let f=this.elements,d=2*r/(t-e),h=2*r/(n-s),c=(t+e)/(t-e),v=(n+s)/(n-s),w,T;if(A)w=r/(a-r),T=a*r/(a-r);else if(o===nn)w=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Yi)w=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=c,f[12]=0,f[1]=0,f[5]=h,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=w,f[14]=T,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=nn,A=!1){let f=this.elements,d=2/(t-e),h=2/(n-s),c=-(t+e)/(t-e),v=-(n+s)/(n-s),w,T;if(A)w=1/(a-r),T=a/(a-r);else if(o===nn)w=-2/(a-r),T=-(a+r)/(a-r);else if(o===Yi)w=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=d,f[4]=0,f[8]=0,f[12]=c,f[1]=0,f[5]=h,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=w,f[14]=T,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ii=new X,cn=new pt,ch=new X(0,0,0),Ah=new X(1,1,1),Xn=new X,sr=new X,jt=new X,gc=new pt,vc=new Sn,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],A=s[1],f=s[5],d=s[9],h=s[2],c=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,f),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(A,f)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,v),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,v),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(rt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,f),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var qi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fh=0,bc=new X,Li=new Sn,Ln=new pt,rr=new X,fs=new X,hh=new X,dh=new Sn,wc=new X(1,0,0),xc=new X(0,1,0),Pc=new X(0,0,1),yc={type:"added"},uh={type:"removed"},Ni={type:"childadded",child:null},So={type:"childremoved",child:null},Mo=!0,Do=!0,Ht=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new On,n=new Sn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ye}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=Do,this.matrixWorldNeedsUpdate=!1,this.layers=new qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rr.copy(e):rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(fs,rr,this.up):Ln.lookAt(rr,fs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Ln),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uh),So.child=e,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,hh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,dh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let f=0,d=A.length;f<d;f++){let h=A[f];r(e.shapes,h)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,f=this.material.length;A<f;A++)o.push(r(e.materials,this.material[A]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),f=a(e.textures),d=a(e.images),h=a(e.shapes),c=a(e.skeletons),v=a(e.animations),w=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),f.length>0&&(n.textures=f),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),v.length>0&&(n.animations=v),w.length>0&&(n.nodes=w)}return n.object=s,n;function a(o){let A=[];for(let f in o){let d=o[f];delete d.metadata,A.push(d)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Do}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Do=e}};Ht.DEFAULT_UP=new X(0,1,0);var mi=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},ph={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let T of e.hand.values()){let u=t.getJointPose(T,n),g=this._getHandJoint(f,T);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let d=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],c=d.position.distanceTo(h.position),v=.02,w=.005;f.inputState.pinching&&c>v+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&c<=v-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},DA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},fi={h:0,s:0,l:0};function To(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ih(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=To(a,r,e+1/3),this.g=To(a,r,e),this.b=To(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=DA[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return st.workingToColorSpace(Lt.copy(this),e),Math.round(rt(Lt.r*255,0,255))*65536+Math.round(rt(Lt.g*255,0,255))*256+Math.round(rt(Lt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),A,f,d=(o+a)/2;if(o===a)A=0,f=0;else{let h=a-o;switch(f=d<=.5?h/(a+o):h/(2-a-o),a){case n:A=(s-r)/h+(s<r?6:0);break;case s:A=(r-n)/h+2;break;case r:A=(n-s)/h+4;break}A/=6}return e.h=A,e.s=f,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=bt){st.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,s=Lt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(fi),An.s===0&&(An.h=fi.h),fi.s===0&&(fi.h=An.h);let n=bo(An.h,fi.h,t),s=bo(An.s,fi.s,t),r=bo(An.l,fi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new je;je.NAMES=DA;var vs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new X,Nn=new X,Eo=new X,kn=new X,ki=new X,zi=new X,Sc=new X,Co=new X,Ro=new X,Io=new X,Lo=new mt,No=new mt,ko=new mt,bs=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Nn.subVectors(n,t),Eo.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Nn),A=fn.dot(Eo),f=Nn.dot(Nn),d=Nn.dot(Eo),h=a*f-o*o;if(h===0)return r.set(0,0,0),null;let c=1/h,v=(f*A-o*d)*c,w=(a*d-o*A)*c;return r.set(1-v-w,w,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,A){return this.getBarycoord(e,t,n,s,kn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,kn.x),A.addScaledVector(a,kn.y),A.addScaledVector(o,kn.z),A)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lo.setScalar(0),No.setScalar(0),ko.setScalar(0),Lo.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),ko.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(No,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Nn.subVectors(e,t),fn.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),fn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),zi.subVectors(r,n),Co.subVectors(e,n);let A=ki.dot(Co),f=zi.dot(Co);if(A<=0&&f<=0)return t.copy(n);Ro.subVectors(e,s);let d=ki.dot(Ro),h=zi.dot(Ro);if(d>=0&&h<=d)return t.copy(s);let c=A*h-d*f;if(c<=0&&A>=0&&d<=0&&A-d>0)return a=A/(A-d),t.copy(n).addScaledVector(ki,a);Io.subVectors(e,r);let v=ki.dot(Io),w=zi.dot(Io);if(w>=0&&v<=w)return t.copy(r);let T=v*f-A*w;if(T<=0&&f>=0&&w<=0)return o=f/(f-w),t.copy(n).addScaledVector(zi,o);let u=d*w-v*h;if(u<=0&&h-d>=0&&v-w>=0)return Sc.subVectors(r,s),o=(h-d)/(h-d+(v-w)),t.copy(s).addScaledVector(Sc,o);let g=1/(u+T+c);return a=T*g,o=c*g,t.copy(n).addScaledVector(ki,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),or.subVectors(this.max,hs),Ui.subVectors(e.a,hs),Fi.subVectors(e.b,hs),Oi.subVectors(e.c,hs),!zo(mh,Ui,Fi,Oi,or)))return!1;Yn.subVectors(Fi,Ui),Jn.subVectors(Oi,Fi),hi.subVectors(Ui,Oi);let t=[0,-Yn.z,Yn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,Yn.z,0,-Yn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-Yn.y,Yn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return zo(t,Ui,Fi,Oi,or)?(lr.crossVectors(Yn,Jn),t=[lr.x,lr.y,lr.z],zo(t,Ui,Fi,Oi,or)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new X,new X,new X,new X,new X,new X,new X,new X],hn=new X,ar=new Mn,Ui=new X,Fi=new X,Oi=new X,Yn=new X,Jn=new X,hi=new X,hs=new X,or=new X,lr=new X,di=new X,mh=[1,0,0,0,1,0,0,0,1];function zo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),A=e.dot(di),f=t.dot(di),d=n.dot(di);if(Math.max(-Math.max(A,f,d),Math.min(A,f,d))>o)return!1}return!0}var Pt=new X,cr=new tt,_h=0,Zt=class extends yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_h++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xA,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rh(e,this.array)}};var ws=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xs=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gh=new Mn,ds=new X,Uo=new X,bi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Uo)),this.expandByPoint(ds.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vh=0,tn=new pt,Fo=new Ht,Bi=new X,qt=new Mn,us=new Mn,vn=new X,Ar=new X,fr=new X,Tt=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?xs:ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,qt.min),fr.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Ar),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ar.addVectors(qt.min,us.min),fr.addVectors(qt.max,us.max),qt.expandByPoint(Ar),qt.expandByPoint(fr)):(qt.expandByPoint(us.min),qt.expandByPoint(us.max))}qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],A=this.morphTargetsRelative;for(let f=0,d=o.count;f<d;f++)vn.fromBufferAttribute(o,f),A&&(Bi.fromBufferAttribute(e,f),vn.add(Bi)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],A=[],f=new Uint8Array(n.count);for(let p=0;p<n.count;p++)o[p]=new X,A[p]=new X;let d=new X,h=new X,c=new X,v=new tt,w=new tt,T=new tt,u=new X,g=new X;function E(p,b,S){f[p]=f[b]=f[S]=1,d.fromBufferAttribute(n,p),h.fromBufferAttribute(n,b),c.fromBufferAttribute(n,S),v.fromBufferAttribute(r,p),w.fromBufferAttribute(r,b),T.fromBufferAttribute(r,S),h.sub(d),c.sub(d),w.sub(v),T.sub(v);let M=1/(w.x*T.y-T.x*w.y);isFinite(M)&&(u.copy(h).multiplyScalar(T.y).addScaledVector(c,-w.y).multiplyScalar(M),g.copy(c).multiplyScalar(w.x).addScaledVector(h,-T.x).multiplyScalar(M),o[p].add(u),o[b].add(u),o[S].add(u),A[p].add(g),A[b].add(g),A[S].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let p=0,b=L.length;p<b;++p){let S=L[p],M=S.start,P=S.count;for(let I=M,O=Math.min(e.count,M+P);I<O;I+=3)E(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let D=new X,C=new X,m=new X,l=new X;function _(p){m.fromBufferAttribute(s,p),l.copy(m);let b=o[p];D.copy(b),D.sub(m.multiplyScalar(m.dot(b))).normalize(),D.lengthSq()===0&&(Math.abs(l.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(l,D).normalize()),C.crossVectors(l,b);let M=C.dot(A[p])<0?-1:1;a.setXYZW(p,D.x,D.y,D.z,M)}for(let p=0,b=n.count;p<b;++p)f[p]&&_(p);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,v=n.count;c<v;c++)n.setXYZ(c,0,0,0);let s=new X,r=new X,a=new X,o=new X,A=new X,f=new X,d=new X,h=new X;if(e)for(let c=0,v=e.count;c<v;c+=3){let w=e.getX(c+0),T=e.getX(c+1),u=e.getX(c+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,u),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,w),A.fromBufferAttribute(n,T),f.fromBufferAttribute(n,u),o.add(d),A.add(d),f.add(d),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(T,A.x,A.y,A.z),n.setXYZ(u,f.x,f.y,f.z)}else for(let c=0,v=t.count;c<v;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,A){let f=o.array,d=o.itemSize,h=o.normalized,c=new f.constructor(A.length*d),v=0,w=0;for(let T=0,u=A.length;T<u;T++){o.isInterleavedBufferAttribute?v=A[T]*o.data.stride+o.offset:v=A[T]*d;for(let g=0;g<d;g++)c[w++]=f[v++]}return new Zt(c,d,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let A=s[o],f=e(A,n);t.setAttribute(o,f)}let r=this.morphAttributes;for(let o in r){let A=[],f=r[o];for(let d=0,h=f.length;d<h;d++){let c=f[d],v=e(c,n);A.push(v)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let f in A)A[f]!==void 0&&(e[f]=A[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let f=n[A];e.data.attributes[A]=f.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let f=this.morphAttributes[A],d=[];for(let h=0,c=f.length;h<c;h++){let v=f[h];d.push(v.toJSON(e.data))}d.length>0&&(s[A]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(t))}let r=e.morphAttributes;for(let f in r){let d=[],h=r[f];for(let c=0,v=h.length;c<v;c++)d.push(h[c].clone(t));this.morphAttributes[f]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,d=a.length;f<d;f++){let h=a[f];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oo=new X,bh=new X,wh=new Ye,dn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oo.subVectors(n,t).cross(bh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wh.getNormalMatrix(e),s=this.coplanarPoint(Oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xh=0,Bn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=es,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Un=new X,Bo=new X,hr=new X,dr=new X,Ki=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bo.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(Bo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=dr.dot(this.direction),A=-dr.dot(hr),f=dr.lengthSq(),d=Math.abs(1-a*a),h,c,v,w;if(d>0)if(h=a*A-o,c=a*o-A,w=r*d,h>=0)if(c>=-w)if(c<=w){let T=1/d;h*=T,c*=T,v=h*(h+a*c+2*o)+c*(a*h+c+2*A)+f}else c=r,h=Math.max(0,-(a*c+o)),v=-h*h+c*(c+2*A)+f;else c=-r,h=Math.max(0,-(a*c+o)),v=-h*h+c*(c+2*A)+f;else c<=-w?(h=Math.max(0,-(-a*r+o)),c=h>0?-r:Math.min(Math.max(-r,-A),r),v=-h*h+c*(c+2*A)+f):c<=w?(h=0,c=Math.min(Math.max(-r,-A),r),v=c*(c+2*A)+f):(h=Math.max(0,-(a*r+o)),c=h>0?r:Math.min(Math.max(-r,-A),r),v=-h*h+c*(c+2*A)+f);else c=a>0?-r:r,h=Math.max(0,-(a*c+o)),v=-h*h+c*(c+2*A)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bo).addScaledVector(hr,c),v}intersectSphere(e,t){if(e.radius<0)return null;Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,A,f=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return f>=0?(n=(e.min.x-c.x)*f,s=(e.max.x-c.x)*f):(n=(e.max.x-c.x)*f,s=(e.min.x-c.x)*f),d>=0?(r=(e.min.y-c.y)*d,a=(e.max.y-c.y)*d):(r=(e.max.y-c.y)*d,a=(e.min.y-c.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-c.z)*h,A=(e.max.z-c.z)*h):(o=(e.max.z-c.z)*h,A=(e.min.z-c.z)*h),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,A=o.x,f=o.y,d=o.z,h=e.x-a.x,c=e.y-a.y,v=e.z-a.z,w=t.x-a.x,T=t.y-a.y,u=t.z-a.z,g=n.x-a.x,E=n.y-a.y,L=n.z-a.z,D=Math.abs(A),C=Math.abs(f),m=Math.abs(d),l,_,p,b,S,M,P,I,O,H,k,B;if(D>=C&&D>=m?(p=A,M=h,O=w,B=g,A>=0?(l=f,_=d,b=c,S=v,P=T,I=u,H=E,k=L):(l=d,_=f,b=v,S=c,P=u,I=T,H=L,k=E)):C>=m?(p=f,M=c,O=T,B=E,f>=0?(l=d,_=A,b=v,S=h,P=u,I=w,H=L,k=g):(l=A,_=d,b=h,S=v,P=w,I=u,H=g,k=L)):(p=d,M=v,O=u,B=L,d>=0?(l=A,_=f,b=h,S=c,P=w,I=T,H=g,k=E):(l=f,_=A,b=c,S=h,P=T,I=w,H=E,k=g)),p===0)return null;let U=l/p,V=_/p,ee=1/p,ne=b-U*M,Ae=S-V*M,J=P-U*O,se=I-V*O,re=H-U*B,me=k-V*B,Z=re*se-me*J,q=ne*me-Ae*re,we=J*Ae-se*ne;if(s){if(Z<0||q<0||we<0)return null}else if((Z<0||q<0||we<0)&&(Z>0||q>0||we>0))return null;let ce=Z+q+we;if(ce===0)return null;let he=ee*(Z*M+q*O+we*B);return(ce>0?he<0:he>0)?null:this.at(he/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mc=new pt,ui=new Ki,ur=new bi,Dc=new X,pr=new X,mr=new X,_r=new X,Tc=new X,Ec=new X,Cc=new X,gr=new tt,vr=new tt,br=new tt,Vo=new mt,wr=new mt,Rc=new X,xr=new X,Et=class extends Ht{constructor(e=new Tt,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(a&&A){wr.setScalar(0);for(let f=0,d=a.length;f<d;f++){let h=A[f];h!==0&&(Vo.fromBufferAttribute(a[f],t),o?wr.addScaledVector(Vo,h):wr.addScaledVector(Vo.sub(n),h))}n.add(wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(ur.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ur,Dc)===null||ui.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,f=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,c=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,T=c.length;w<T;w++){let u=c[w],g=a[u.materialIndex],E=Math.max(u.start,v.start),L=Math.min(o.count,Math.min(u.start+u.count,v.start+v.count));for(let D=E,C=L;D<C;D+=3){let m=o.getX(D),l=o.getX(D+1),_=o.getX(D+2);s=Pr(this,g,e,n,f,d,h,m,l,_),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let w=Math.max(0,v.start),T=Math.min(o.count,v.start+v.count);for(let u=w,g=T;u<g;u+=3){let E=o.getX(u),L=o.getX(u+1),D=o.getX(u+2);s=Pr(this,a,e,n,f,d,h,E,L,D),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let w=0,T=c.length;w<T;w++){let u=c[w],g=a[u.materialIndex],E=Math.max(u.start,v.start),L=Math.min(A.count,Math.min(u.start+u.count,v.start+v.count));for(let D=E,C=L;D<C;D+=3){let m=D,l=D+1,_=D+2;s=Pr(this,g,e,n,f,d,h,m,l,_),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let w=Math.max(0,v.start),T=Math.min(A.count,v.start+v.count);for(let u=w,g=T;u<g;u+=3){let E=u,L=u+1,D=u+2;s=Pr(this,a,e,n,f,d,h,E,L,D),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Ph(i,e,t,n,s,r,a,o){let A;if(e.side===Wt?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,e.side===ti,o),A===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(xr);return f<t.near||f>t.far?null:{distance:f,point:xr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,A,f){i.getVertexAttribute("position",o,pr),i.getVertexAttribute("position",A,mr),i.getVertexAttribute("position",f,_r);let d=Ph(i,e,t,n,pr,mr,_r,Rc);if(d){let h=new X;bs.getBarycoord(Rc,pr,mr,_r,h),s&&(i.getVertexAttribute("uv",o,gr),i.getVertexAttribute("uv",A,vr),i.getVertexAttribute("uv",f,br),d.uv=new tt().addScaledVector(gr,h.x).addScaledVector(vr,h.y).addScaledVector(br,h.z)),r&&(i.getVertexAttribute("uv1",o,gr),i.getVertexAttribute("uv1",A,vr),i.getVertexAttribute("uv1",f,br),d.uv1=new tt().addScaledVector(gr,h.x).addScaledVector(vr,h.y).addScaledVector(br,h.z)),a&&(i.getVertexAttribute("normal",o,Tc),i.getVertexAttribute("normal",A,Ec),i.getVertexAttribute("normal",f,Cc),d.normal=new X().addScaledVector(Tc,h.x).addScaledVector(Ec,h.y).addScaledVector(Cc,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a:o,b:A,c:f,normal:new X,materialIndex:0};bs.getNormal(pr,mr,_r,c.normal),d.face=c,d.barycoord=h}return d}var qn=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,A,f=ht,d=ht,h,c){super(null,a,o,A,f,d,s,r,h,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=new bi,yh=new tt(.5,.5),yr=new X,Zn=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],A=r[2],f=r[3],d=r[4],h=r[5],c=r[6],v=r[7],w=r[8],T=r[9],u=r[10],g=r[11],E=r[12],L=r[13],D=r[14],C=r[15];if(s[0].setComponents(f-a,v-d,g-w,C-E).normalize(),s[1].setComponents(f+a,v+d,g+w,C+E).normalize(),s[2].setComponents(f+o,v+h,g+T,C+L).normalize(),s[3].setComponents(f-o,v-h,g-T,C-L).normalize(),n)s[4].setComponents(A,c,u,D).normalize(),s[5].setComponents(f-A,v-c,g-u,C-D).normalize();else if(s[4].setComponents(f-A,v-c,g-u,C-D).normalize(),t===nn)s[5].setComponents(f+A,v+c,g+u,C+D).normalize();else if(t===Yi)s[5].setComponents(A,c,u,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=yh.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new pt,Yr=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zn),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lc=new pt,Jo=new Ki,Sr=new bi,Mr=new X,Ps=class extends Ht{constructor(e=new Tt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;Lc.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(Lc);let o=r/s.getMaxScaleOnAxis(),A=o*o,f=n.index,h=n.attributes.position;if(f!==null){let c=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let w=c,T=v;w<T;w++){let u=f.getX(w);Mr.fromBufferAttribute(h,u),Nc(Mr,u,A,s,e,t,this)}}else{let c=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let w=c,T=v;w<T;w++)Mr.fromBufferAttribute(h,w),Nc(Mr,w,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(i,e,t,n,s,r,a){let o=Jo.distanceSqToPoint(i);if(o<t){let A=new X;Jo.closestPointToPoint(i,A),A.applyMatrix4(n);let f=s.ray.origin.distanceTo(A);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(o),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ys=class extends Yt{constructor(e=[],t=Hn,n,s,r,a,o,A,f,d){super(e,t,n,s,r,a,o,A,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Vn=class extends Yt{constructor(e,t,n=pn,s,r,a,o=ht,A=ht,f,d=Pn,h=1){if(d!==Pn&&d!==Tn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:h};super(c,s,r,a,o,A,d,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ss=class extends Vn{constructor(e,t=pn,n=Hn,s,r,a=ht,o=ht,A,f=Pn){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,A,f),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ms=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],f=[],d=[],h=[],c=0,v=0;w("z","y","x",-1,-1,n,t,e,a,r,0),w("z","y","x",1,-1,n,t,-e,a,r,1),w("x","z","y",1,1,e,n,t,s,a,2),w("x","z","y",1,-1,e,n,-t,s,a,3),w("x","y","z",1,-1,e,t,n,s,r,4),w("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(h,2));function w(T,u,g,E,L,D,C,m,l,_,p){let b=D/l,S=C/_,M=D/2,P=C/2,I=m/2,O=l+1,H=_+1,k=0,B=0,U=new X;for(let V=0;V<H;V++){let ee=V*S-P;for(let ne=0;ne<O;ne++){let Ae=ne*b-M;U[T]=Ae*E,U[u]=ee*L,U[g]=I,f.push(U.x,U.y,U.z),U[T]=0,U[u]=0,U[g]=m>0?1:-1,d.push(U.x,U.y,U.z),h.push(ne/l),h.push(1-V/_),k+=1}}for(let V=0;V<_;V++)for(let ee=0;ee<l;ee++){let ne=c+ee+O*V,Ae=c+ee+O*(V+1),J=c+(ee+1)+O*(V+1),se=c+(ee+1)+O*V;A.push(ne,Ae,se),A.push(Ae,J,se),B+=6}o.addGroup(v,B,p),v+=B,c+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),A=Math.floor(s),f=o+1,d=A+1,h=e/o,c=t/A,v=[],w=[],T=[],u=[];for(let g=0;g<d;g++){let E=g*c-a;for(let L=0;L<f;L++){let D=L*h-r;w.push(D,-E,0),T.push(0,0,1),u.push(L/o),u.push(1-g/A)}}for(let g=0;g<A;g++)for(let E=0;E<o;E++){let L=E+f*g,D=E+f*(g+1),C=E+1+f*(g+1),m=E+1+f*g;v.push(L,D,m),v.push(D,C,m)}this.setIndex(v),this.setAttribute("position",new wt(w,3)),this.setAttribute("normal",new wt(T,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kc(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let s in n)e[s]=n[s]}return e}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var TA={clone:Di,merge:kt},Mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mh,this.fragmentShader=Dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=Sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jr=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ds=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qr=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zr=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kr=class extends Qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xo:r=e,o=2*t-n;break;case Yo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case Xo:a=e,A=2*n-t;break;case Yo:a=1,A=n+s[1]-s[0];break;default:a=e-1,A=t}let f=(n-t)*.5,d=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(A-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,f=A-o,d=this._offsetPrev,h=this._offsetNext,c=this._weightPrev,v=this._weightNext,w=(n-t)/(s-t),T=w*w,u=T*w,g=-c*u+2*c*T-c*w,E=(1+c)*u+(-1.5-2*c)*T+(-.5+c)*w+1,L=(-1-v)*u+(1.5+v)*T+.5*w,D=v*u-v*T;for(let C=0;C!==o;++C)r[C]=g*a[d+C]+E*a[f+C]+L*a[A+C]+D*a[h+C];return r}},Qr=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,f=A-o,d=(n-t)/(s-t),h=1-d;for(let c=0;c!==o;++c)r[c]=a[f+c]*h+a[A+c]*d;return r}},$r=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ea=class extends Qn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,f=A-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let w=(n-t)/(s-t),T=1-w;for(let u=0;u!==o;++u)r[u]=a[f+u]*T+a[A+u]*w;return r}let c=o*2,v=e-1;for(let w=0;w!==o;++w){let T=a[f+w],u=a[A+w],g=v*c+w*2,E=h[g],L=h[g+1],D=e*c+w*2,C=d[D],m=d[D+1],l=Eh(n,t,E,C,s);r[w]=EA(l,T,L,m,u)}return r}};function EA(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Th(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Eh(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=EA(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let A=Th(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var $t=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Dr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case Rr:t=this.InterpolantFactoryMethodSmooth;break;case Wo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Rr;case this.InterpolantFactoryMethodBezier:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Dr(this.settings)&&(zc(this.settings.inTangents,e),zc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Dr(this.settings)&&(Uc(this.settings.inTangents,e),Uc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){He("KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){He("KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(s!==void 0&&nh(s))for(let o=0,A=s.length;o!==A;++o){let f=s[o];if(isNaN(f)){He("KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rr,r=e.length-1,a=1;for(let o=1;o<r;++o){let A=!1,f=e[o],d=e[o+1];if(f!==d&&(o!==1||f!==e[0]))if(s)A=!0;else{let h=o*n,c=h-n,v=h+n;for(let w=0;w!==n;++w){let T=t[h+w];if(T!==t[c+w]||T!==t[v+w]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let h=o*n,c=a*n;for(let v=0;v!==n;++v)t[c+v]=t[h+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,A=a*n,f=0;f!==n;++f)t[A+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Dr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=Vr;var $n=class extends $t{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=ps;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";var na=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="number";var ia=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(s-t),f=e*o;for(let d=f+o;f!==d;f+=4)Sn.slerpFlat(r,0,a,f-o,a,f,A);return r}},Ts=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends $t{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=ps;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="vector";var ra=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,A,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),A?A(d):d},this.setURLModifier=function(d){return A=d,this},this.addHandler=function(d,h){return f.push(d,h),this},this.removeHandler=function(d){let h=f.indexOf(d);return h!==-1&&f.splice(h,2),this},this.getHandler=function(d){for(let h=0,c=f.length;h<c;h+=2){let v=f[h],w=f[h+1];if(v.global&&(v.lastIndex=0),v.test(d))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},CA=new ra,aa=class{constructor(e){this.manager=e!==void 0?e:CA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xi=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ho=new pt,Fc=new X,Oc=new X,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Nt,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ho,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,f=s?s.y/r.y:0;e.coordinateSystem===Yi||e.reversedDepth?t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),t.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tr=new X,Er=new Sn,bn=new X,Cs=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tr,Er,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Er,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tr,Er,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Er,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},jn=new X,Bc=new tt,Vc=new tt,Bt=class extends Cs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,Vc),t.subVectors(Vc,Bc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,f=a.fullHeight;r+=a.offsetX*s/A,t-=a.offsetY*n/f,s*=a.width/A,n*=a.height/f}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pi=class extends Cs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,a=r+f*this.view.width,o-=d*this.view.offsetY,A=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jo=class extends oa{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new jo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hi=-90,Wi=1,Qi=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Hi,Wi,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Hi,Wi,e,t);r.layers=this.layers,this.add(r);let a=new Bt(Hi,Wi,e,t);a.layers=this.layers,this.add(a);let o=new Bt(Hi,Wi,e,t);o.layers=this.layers,this.add(o);let A=new Bt(Hi,Wi,e,t);A.layers=this.layers,this.add(A);let f=new Bt(Hi,Wi,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,A]=t;for(let f of t)this.remove(f);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Yi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,f,d]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,c,v),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},la=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dl="\\[\\]\\.:\\/",Ch=new RegExp("["+Dl+"]","g"),Tl="[^"+Dl+"]",Rh="[^"+Dl.replace("\\.","")+"]",Ih=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Lh=/(WCOD+)?/.source.replace("WCOD",Rh),Nh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),kh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),zh=new RegExp("^"+Ih+Lh+Nh+kh+"$"),Uh=["material","materials","bones","map"],Cr=["__proto__","constructor","prototype"],qo=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ch,"")}static parseTrackName(e){let t=zh.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cr.includes(n)||Cr.includes(t.objectIndex)||Cr.includes(s)||Cr.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===f){f=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[s];if(a===void 0){let f=t.nodeName;He("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=qo;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vg=new Float32Array(1);var Hc=new pt,Is=class{constructor(e,t,n=0,s=1/0){this.ray=new Ki(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new qi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,n=[]){return Zo(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zo(e[s],this,n,t);return n.sort(Wc),n}};function Wc(i,e){return i.distance-e.distance}function Zo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zo(r[a],e,t,!0)}}var Ko=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function El(i,e,t,n){let s=Fh(n);switch(t){case _l:return i*e;case vl:return i*e/s.components*s.byteLength;case ua:return i*e/s.components*s.byteLength;case ii:return i*e*2/s.components*s.byteLength;case pa:return i*e*2/s.components*s.byteLength;case gl:return i*e*3/s.components*s.byteLength;case Gt:return i*e*4/s.components*s.byteLength;case ma:return i*e*4/s.components*s.byteLength;case zs:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:case ba:return Math.max(i,16)*Math.max(e,8)/4;case _a:case va:return Math.max(i,8)*Math.max(e,8)/2;case wa:case xa:case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Bs:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Va:case Ha:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ga:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vs:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fh(i){switch(i){case Nt:case dl:return{byteLength:1,components:1};case ts:case ul:case mn:return{byteLength:2,components:1};case ha:case da:return{byteLength:2,components:4};case pn:case fa:case rn:return{byteLength:4,components:1};case pl:case ml:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function QA(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bh(i){let e=new WeakMap;function t(A,f){let d=A.array,h=A.usage,c=d.byteLength,v=i.createBuffer();i.bindBuffer(f,v),i.bufferData(f,d,h),A.onUploadCallback();let w;if(d instanceof Float32Array)w=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)w=i.HALF_FLOAT;else if(d instanceof Uint16Array)w=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)w=i.SHORT;else if(d instanceof Uint32Array)w=i.UNSIGNED_INT;else if(d instanceof Int32Array)w=i.INT;else if(d instanceof Int8Array)w=i.BYTE;else if(d instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:w,bytesPerElement:d.BYTES_PER_ELEMENT,version:A.version,size:c}}function n(A,f,d){let h=f.array,c=f.updateRanges;if(i.bindBuffer(d,A),c.length===0)i.bufferSubData(d,0,h);else{c.sort(s);let v=0;for(let w=1;w<c.length;w++){let T=c[v],u=c[w];u.start<=T.start+T.count+1?T.count=Math.max(T.count,u.start+u.count-T.start):(++v,c[v]=u)}c.length=v+1;for(let w=0,T=c.length;w<T;w++){let u=c[w];i.bufferSubData(d,u.start*h.BYTES_PER_ELEMENT,h,u.start,u.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(A,f){return A.start-f.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function a(A){A.isInterleavedBufferAttribute&&(A=A.data);let f=e.get(A);f&&(i.deleteBuffer(f.buffer),e.delete(A))}function o(A,f){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let h=e.get(A);(!h||h.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let d=e.get(A);if(d===void 0)e.set(A,t(A,f));else if(d.version<A.version){if(d.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,A,f),d.version=A.version}}return{get:r,remove:a,update:o}}var Vh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jh=`#ifdef USE_AOMAP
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
#endif`,jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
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
#endif`,Zh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$h=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ed=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,fd=`vec3 transformedNormal = objectNormal;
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
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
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
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Id=`#ifdef USE_ANISOTROPY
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
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ud=`PhysicalMaterial material;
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
#endif`,Fd=`uniform sampler2D dfgLUT;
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
}`,Od=`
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,Kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eu=`#if defined( USE_MORPHCOLORS )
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
#endif`,tu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nu=`#ifdef USE_MORPHTARGETS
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
#endif`,iu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,su=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ru=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cu=`#ifdef USE_NORMALMAP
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
#endif`,Au=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,du=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Su=`float getShadowMask() {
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
}`,Mu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Du=`#ifdef USE_SKINNING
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
#endif`,Tu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eu=`#ifdef USE_SKINNING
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
#endif`,Cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ru=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nu=`#ifdef USE_TRANSMISSION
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
#endif`,ku=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ou=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vu=`uniform sampler2D t2D;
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
}`,Hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wu=`uniform float backgroundBlurriness;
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
}`,Gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`#include <common>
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
}`,Ju=`#if DEPTH_PACKING == 3200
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
}`,ju=`#define DISTANCE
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
}`,qu=`#define DISTANCE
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
}`,Zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ku=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`uniform float scale;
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
}`,$u=`uniform vec3 diffuse;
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
}`,ep=`#include <common>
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
}`,tp=`uniform vec3 diffuse;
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
}`,np=`#define LAMBERT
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define MATCAP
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
}`,rp=`#define MATCAP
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
}`,ap=`#define NORMAL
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
}`,op=`#define NORMAL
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
}`,lp=`#define PHONG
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
}`,cp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,fp=`#define STANDARD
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
}`,hp=`#define TOON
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
}`,dp=`#define TOON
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
}`,up=`uniform float size;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,_p=`uniform vec3 color;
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
}`,gp=`uniform float rotation;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Vh,alphahash_pars_fragment:Hh,alphamap_fragment:Wh,alphamap_pars_fragment:Gh,alphatest_fragment:Xh,alphatest_pars_fragment:Yh,aomap_fragment:Jh,aomap_pars_fragment:jh,batching_pars_vertex:qh,batching_vertex:Zh,begin_vertex:Kh,beginnormal_vertex:Qh,bsdfs:$h,iridescence_fragment:ed,bumpmap_pars_fragment:td,clipping_planes_fragment:nd,clipping_planes_pars_fragment:id,clipping_planes_pars_vertex:sd,clipping_planes_vertex:rd,color_fragment:ad,color_pars_fragment:od,color_pars_vertex:ld,color_vertex:cd,common:Ad,defaultnormal_vertex:fd,displacementmap_pars_vertex:hd,displacementmap_vertex:dd,emissivemap_fragment:ud,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:_d,envmap_fragment:gd,envmap_common_pars_fragment:vd,envmap_pars_fragment:bd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Id,envmap_vertex:xd,fog_vertex:Pd,fog_pars_vertex:yd,fog_fragment:Sd,fog_pars_fragment:Md,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Td,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Cd,lights_pars_begin:Rd,lights_toon_fragment:Ld,lights_toon_pars_fragment:Nd,lights_phong_fragment:kd,lights_phong_pars_fragment:zd,lights_physical_fragment:Ud,lights_physical_pars_fragment:Fd,lights_fragment_begin:Od,lights_fragment_maps:Bd,lights_fragment_end:Vd,lightprobes_pars_fragment:Hd,logdepthbuf_fragment:Wd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:Yd,map_fragment:Jd,map_pars_fragment:jd,map_particle_fragment:qd,map_particle_pars_fragment:Zd,metalnessmap_fragment:Kd,metalnessmap_pars_fragment:Qd,morphinstance_vertex:$d,morphcolor_vertex:eu,morphnormal_vertex:tu,morphtarget_pars_vertex:nu,morphtarget_vertex:iu,normal_fragment_begin:su,normal_fragment_maps:ru,normal_pars_fragment:au,normal_pars_vertex:ou,normal_vertex:lu,normalmap_pars_fragment:cu,clearcoat_normal_fragment_begin:Au,clearcoat_normal_fragment_maps:fu,clearcoat_pars_fragment:hu,iridescence_pars_fragment:du,opaque_fragment:uu,packing:pu,premultiplied_alpha_fragment:mu,project_vertex:_u,dithering_fragment:gu,dithering_pars_fragment:vu,roughnessmap_fragment:bu,roughnessmap_pars_fragment:wu,shadowmap_pars_fragment:xu,shadowmap_pars_vertex:Pu,shadowmap_vertex:yu,shadowmask_pars_fragment:Su,skinbase_vertex:Mu,skinning_pars_vertex:Du,skinning_vertex:Tu,skinnormal_vertex:Eu,specularmap_fragment:Cu,specularmap_pars_fragment:Ru,tonemapping_fragment:Iu,tonemapping_pars_fragment:Lu,transmission_fragment:Nu,transmission_pars_fragment:ku,uv_pars_fragment:zu,uv_pars_vertex:Uu,uv_vertex:Fu,worldpos_vertex:Ou,background_vert:Bu,background_frag:Vu,backgroundCube_vert:Hu,backgroundCube_frag:Wu,cube_vert:Gu,cube_frag:Xu,depth_vert:Yu,depth_frag:Ju,distance_vert:ju,distance_frag:qu,equirect_vert:Zu,equirect_frag:Ku,linedashed_vert:Qu,linedashed_frag:$u,meshbasic_vert:ep,meshbasic_frag:tp,meshlambert_vert:np,meshlambert_frag:ip,meshmatcap_vert:sp,meshmatcap_frag:rp,meshnormal_vert:ap,meshnormal_frag:op,meshphong_vert:lp,meshphong_frag:cp,meshphysical_vert:Ap,meshphysical_frag:fp,meshtoon_vert:hp,meshtoon_frag:dp,points_vert:up,points_frag:pp,shadow_vert:mp,shadow_frag:_p,sprite_vert:gp,sprite_frag:vp},Xs=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ys(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:yi});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===en&&(t.minFilter=Vt),new Qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ka=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qi(1,10,null),this._boxMesh=new Et(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hn||e.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=IA(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=RA(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=IA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=RA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qa(i,e,t){return new Xs(i,{minFilter:en,generateMipmaps:e,type:mn,colorSpace:ms,depthBuffer:t})}function ss(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Wt,blending:yi,depthTest:!1,depthWrite:!1})}function RA(i){return ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function IA(i){return ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bp=256,LA=256,wp=512,Il=class{constructor(e){this._cubeMapGenerator=new Ka(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ja(6/r),16),bp),o=Math.min(2*a,LA),A=2/o,f=2/a,d=Math.max(Math.sqrt(Math.max(r*r-f*f/3-A*A/6,0)),.25*f);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Qa(a,!1,!1),n.texture.minFilter=Vt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xp());let c=this._blurMaterial.uniforms;return c.envMap.value=h.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(h.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*d/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hn||e.mapping===ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ja(s),LA),wp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xp(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Cn={basic:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:kt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:kt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:kt([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:kt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:kt([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:kt([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:kt([Se.common,Se.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:kt([Se.lights,Se.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Cn.physical={uniforms:kt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var qa={r:0,b:0,g:0},Pp=new pt,$A=new Ye;$A.set(-1,0,0,0,1,0,0,0,1);function yp(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,A,f,d=null,h=0,c=null,v=new WeakMap,w=null;function T(C){let m=C.isScene===!0?C.background:null;if(m&&m.isTexture){let l=m.mapping;(l===Hn||l===ni||l===Ns||l===ks)&&C.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=u(C):m=e.get(m)}return m}function u(C){let m=C.background,l=v.get(C);l===void 0&&(l={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){l.texture.removeEventListener("dispose",l.onTextureDispose),l.texture=null,l.renderTarget.dispose(),l.renderTarget=null}},v.set(C,l));let _=C.backgroundBlurriness;if(l.texture!==m||l.version!==m.pmremVersion||l.blurriness!==_){let p=m.image;if(!(p&&(m.isCubeTexture===!0?p.length===6&&p.includes(void 0)===!1:p.height>0)))return null;w===null&&(w=new Il(i)),l.renderTarget=w.fromTexture(m,_,l.renderTarget),l.texture!==m&&(l.texture!==null&&l.texture.removeEventListener("dispose",l.onTextureDispose),m.addEventListener("dispose",l.onTextureDispose),l.texture=m),l.version=m.pmremVersion,l.blurriness=_}return l.renderTarget.texture}function g(C){let m=!1,l=T(C);l===null?L(a,o):l&&l.isColor&&(L(l,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(C,m){let l=T(m);l&&l.isCubeTexture?(f===void 0&&(f=new Et(new Kn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Di(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(_,p,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=l,f.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(m.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply($A),f.material.toneMapped=st.getTransfer(l.colorSpace)!==ft,(d!==l||h!==l.version||c!==i.toneMapping)&&(f.material.needsUpdate=!0,d=l,h=l.version,c=i.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):l&&l.isTexture&&(A===void 0&&(A=new Et(new wi(2,2),new Qt({name:"BackgroundMaterial",uniforms:Di(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=l,A.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,A.material.toneMapped=st.getTransfer(l.colorSpace)!==ft,l.matrixAutoUpdate===!0&&l.updateMatrix(),A.material.uniforms.uvTransform.value.copy(l.matrix),(d!==l||h!==l.version||c!==i.toneMapping)&&(A.material.needsUpdate=!0,d=l,h=l.version,c=i.toneMapping),A.layers.enableAll(),C.unshift(A,A.geometry,A.material,0,0,null))}function L(C,m){C.getRGB(qa,Ml(i)),t.buffers.color.setClear(qa.r,qa.g,qa.b,m,r)}function D(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),v=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return a},setClearColor:function(C,m=1){a.set(C),o=m,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,L(a,o)},render:g,addToRenderList:E,dispose:D}}function Sp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(S,M,P,I,O){let H=!1,k=h(S,I,P,M);r!==k&&(r=k,f(r.object)),H=v(S,I,P,O),H&&w(S,I,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,D(S,M,P,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function A(){return i.createVertexArray()}function f(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function h(S,M,P,I){let O=I.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let k=S.isInstancedMesh===!0?S.id:0,B=H[k];B===void 0&&(B={},H[k]=B);let U=B[P.id];U===void 0&&(U={},B[P.id]=U);let V=U[O];return V===void 0&&(V=c(A()),U[O]=V),V}function c(S){let M=[],P=[],I=[];for(let O=0;O<t;O++)M[O]=0,P[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:P,attributeDivisors:I,object:S,attributes:{},index:null}}function v(S,M,P,I){let O=r.attributes,H=M.attributes,k=0,B=P.getAttributes();for(let U in B)if(B[U].location>=0){let ee=O[U],ne=H[U];if(ne===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),ee===void 0||ee.attribute!==ne||ne&&ee.data!==ne.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function w(S,M,P,I){let O={},H=M.attributes,k=0,B=P.getAttributes();for(let U in B)if(B[U].location>=0){let ee=H[U];ee===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor));let ne={};ne.attribute=ee,ee&&ee.data&&(ne.data=ee.data),O[U]=ne,k++}r.attributes=O,r.attributesNum=k,r.index=I}function T(){let S=r.newAttributes;for(let M=0,P=S.length;M<P;M++)S[M]=0}function u(S){g(S,0)}function g(S,M){let P=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;P[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),O[S]!==M&&(i.vertexAttribDivisor(S,M),O[S]=M)}function E(){let S=r.newAttributes,M=r.enabledAttributes;for(let P=0,I=M.length;P<I;P++)M[P]!==S[P]&&(i.disableVertexAttribArray(P),M[P]=0)}function L(S,M,P,I,O,H,k){k===!0?i.vertexAttribIPointer(S,M,P,O,H):i.vertexAttribPointer(S,M,P,I,O,H)}function D(S,M,P,I){T();let O=I.attributes,H=P.getAttributes(),k=M.defaultAttributeValues;for(let B in H){let U=H[B];if(U.location>=0){let V=O[B];if(V===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let ee=V.normalized,ne=V.itemSize,Ae=e.get(V);if(Ae===void 0)continue;let J=Ae.buffer,se=Ae.type,re=Ae.bytesPerElement,me=se===i.INT||se===i.UNSIGNED_INT||V.gpuType===fa;if(V.isInterleavedBufferAttribute){let Z=V.data,q=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,we=V.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ce=0;ce<U.locationSize;ce++)g(U.location+ce,Z.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<U.locationSize;ce++)u(U.location+ce);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ce=0;ce<U.locationSize;ce++)L(U.location+ce,ne/U.locationSize,se,ee,q*re,(we+ne/U.locationSize*ce)*re,me)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<U.locationSize;Z++)g(U.location+Z,V.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<U.locationSize;Z++)u(U.location+Z);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Z=0;Z<U.locationSize;Z++)L(U.location+Z,ne/U.locationSize,se,ee,ne*re,ne/U.locationSize*Z*re,me)}}else if(k!==void 0){let ee=k[B];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(U.location,ee);break;case 3:i.vertexAttrib3fv(U.location,ee);break;case 4:i.vertexAttrib4fv(U.location,ee);break;default:i.vertexAttrib1fv(U.location,ee)}}}}E()}function C(){p();for(let S in n){let M=n[S];for(let P in M){let I=M[P];for(let O in I){let H=I[O];for(let k in H)d(H[k].object),delete H[k];delete I[O]}}delete n[S]}}function m(S){if(n[S.id]===void 0)return;let M=n[S.id];for(let P in M){let I=M[P];for(let O in I){let H=I[O];for(let k in H)d(H[k].object),delete H[k];delete I[O]}}delete n[S.id]}function l(S){for(let M in n){let P=n[M];for(let I in P){let O=P[I];if(O[S.id]===void 0)continue;let H=O[S.id];for(let k in H)d(H[k].object),delete H[k];delete O[S.id]}}}function _(S){for(let M in n){let P=n[M],I=S.isInstancedMesh===!0?S.id:0,O=P[I];if(O!==void 0){for(let H in O){let k=O[H];for(let B in k)d(k[B].object),delete k[B];delete O[H]}delete P[I],Object.keys(P).length===0&&delete n[M]}}}function p(){b(),a=!0,r!==s&&(r=s,f(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:p,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:m,releaseStatesOfObject:_,releaseStatesOfProgram:l,initAttributes:T,enableAttribute:u,disableUnusedAttributes:E}}function Mp(i,e,t){let n;function s(A){n=A}function r(A,f){i.drawArrays(n,A,f),t.update(f,n,1)}function a(A,f,d){d!==0&&(i.drawArraysInstanced(n,A,f,d),t.update(f,n,d))}function o(A,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,f,0,d);let c=0;for(let v=0;v<d;v++)c+=f[v];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let l=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(l){return!(l!==Gt&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(l){let _=l===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(l!==Nt&&l!==rn&&!_&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",d=A(f);d!==f&&(Xe("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),m=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:c,reversedDepthBuffer:h,maxTextures:v,maxVertexTextures:w,maxTextureSize:T,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:D,maxSamples:C,samples:m}}function Tp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new dn,o=new Ye,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){let v=h.length!==0||c||n!==0||s;return s=c,n=h.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,c){t=d(h,c,0)},this.setState=function(h,c,v){let w=h.clippingPlanes,T=h.clipIntersection,u=h.clipShadows,g=i.get(h);if(!s||w===null||w.length===0||r&&!u)r?d(null):f();else{let E=r?0:n,L=E*4,D=g.clippingState||null;A.value=D,D=d(w,c,L,v);for(let C=0;C!==L;++C)D[C]=t[C];g.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function f(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,c,v,w){let T=h!==null?h.length:0,u=null;if(T!==0){if(u=A.value,w!==!0||u===null){let g=v+T*4,E=c.matrixWorldInverse;o.getNormalMatrix(E),(u===null||u.length<g)&&(u=new Float32Array(g));for(let L=0,D=v;L!==T;++L,D+=4)a.copy(h[L]).applyMatrix4(E,o),a.normal.toArray(u,D),u[D+3]=a.constant}A.value=u,A.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,u}}var NA=256,Ep=3,Cp=20,ef=256,tf=16,Rp=3,Ip=new X,Lp=new je,$a=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ka(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ip}=r,A=this._renderer;this._setSize(a);let f=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=A.autoClear,c=A.autoClearColor,v=A.autoClearDepth,w=A.autoClearStencil,T=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,T===null&&(e.background=A.getClearColor(Lp));let u=new Qi(n,s,d);return u.position.copy(o),u.update(A,e),A.autoClear=h,A.autoClearColor=c,A.autoClearDepth=v,A.autoClearStencil=w,e.background=T,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(NA,ja(e))}_fromTexture(e,t){e.mapping===Hn||e.mapping===ni?this._setSize(e.image.length===0?NA:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qa(e,!1,!1),n=Math.log2(e)-Ep;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Np(),this._integrationMaterial=kp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rp)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let A=o>0?Math.log2(t)+.5*Math.log2(6/(ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Np(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function kp(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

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
	`)}function zp(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cp}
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
	`)}function Up(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,v=!1){return c==null?null:v?a(c):r(c)}function r(c){if(c&&c.isTexture){let v=c.mapping;if(v===Ns||v===ks)if(e.has(c)){let w=e.get(c).texture;return o(w,c.mapping)}else{let w=c.image;if(w&&w.height>0){let T=new Xs(w.height);return T.fromEquirectangularTexture(i,c),e.set(c,T),c.addEventListener("dispose",f),o(T.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let v=c.mapping,w=v===Ns||v===ks,T=v===Hn||v===ni;if(w||T){let u=t.get(c),g=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new $a(i)),u=w?n.fromEquirectangular(c,u):n.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{let E=c.image;return w&&E&&E.height>0||T&&E&&A(E)?(n===null&&(n=new $a(i)),u=w?n.fromEquirectangular(c):n.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",d),u.texture):null}}}return c}function o(c,v){return v===Ns?c.mapping=Hn:v===ks&&(c.mapping=ni),c}function A(c){let v=0,w=6;for(let T=0;T<w;T++)c[T]!==void 0&&v++;return v===w}function f(c){let v=c.target;v.removeEventListener("dispose",f);let w=e.get(v);w!==void 0&&(e.delete(v),w.dispose())}function d(c){let v=c.target;v.removeEventListener("dispose",d);let w=t.get(v);w!==void 0&&(t.delete(v),w.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Fp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function Op(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(w=>delete s[w]);function o(w){A(w.target)}function A(w){w.index!==null&&e.remove(w.index);for(let u in w.attributes)e.remove(w.attributes[u]);w.removeEventListener("dispose",o),delete s[w.id],a.unregister(w);let T=r.get(w);T&&(e.remove(T),r.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function f(w,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function d(w){let T=w.attributes;for(let u in T)e.update(T[u],i.ARRAY_BUFFER)}function h(w){let T=w.index,u=w.attributes.position,g=0;if(u===void 0)return;let E=T!==null?T.count:u.count-1,L=u.count>=65535?xs:ws,D=new L(Math.ceil(E/3)*6,1),C=D.array;if(T!==null){let l=T.array;g=T.version;for(let _=0,p=0;_<E;_+=3){let b=l[_+0],S=l[_+1],M=l[_+2];C[p++]=b,C[p++]=S,C[p++]=S,C[p++]=M,C[p++]=M,C[p++]=b}}else{g=u.version;for(let l=0,_=0;l<E;l+=3){let p=l+0,b=l+1,S=l+2;C[_++]=p,C[_++]=b,C[_++]=b,C[_++]=S,C[_++]=S,C[_++]=p}}D.version=g;let m=r.get(w);m&&e.remove(m),r.set(w,D)}function c(w){let T=r.get(w);if(T){let u=w.index;u!==null&&T.version<u.version&&h(w)}else h(w);return r.get(w)}function v(){for(let w in s){let T=s[w].deref();T!==void 0&&A(T)}}return{get:f,update:d,getWireframeAttribute:c,dispose:v}}function Bp(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function A(h,c){i.drawElements(n,c,r,h*a),t.update(c,n,1)}function f(h,c,v){v!==0&&(i.drawElementsInstanced(n,c,r,h*a,v),t.update(c,n,v))}function d(h,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,h,0,v);let T=0;for(let u=0;u<v;u++)T+=c[u];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=f,this.renderMultiDraw=d}function Vp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hp(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,A){let f=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,c=n.get(o);if(c===void 0||c.count!==h){let p=function(){l.dispose(),n.delete(o),o.removeEventListener("dispose",p)};c!==void 0&&c.texture.dispose();let v=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],L=0;v===!0&&(L=1),w===!0&&(L=2),T===!0&&(L=3);let D=o.attributes.position.count*L,C=1;D>e.maxTextureSize&&(C=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let m=new Float32Array(D*C*4*h),l=new gi(m,D,C,h);l.type=rn,l.needsUpdate=!0;let _=L*4;for(let b=0;b<h;b++){let S=u[b],M=g[b],P=E[b],I=D*C*4*b;for(let O=0;O<S.count;O++){let H=O*_;v===!0&&(s.fromBufferAttribute(S,O),m[I+H+0]=s.x,m[I+H+1]=s.y,m[I+H+2]=s.z,m[I+H+3]=0),w===!0&&(s.fromBufferAttribute(M,O),m[I+H+4]=s.x,m[I+H+5]=s.y,m[I+H+6]=s.z,m[I+H+7]=0),T===!0&&(s.fromBufferAttribute(P,O),m[I+H+8]=s.x,m[I+H+9]=s.y,m[I+H+10]=s.z,m[I+H+11]=P.itemSize===4?s.w:1)}}c={count:h,texture:l,size:new tt(D,C)},n.set(o,c),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let T=0;T<f.length;T++)v+=f[T];let w=o.morphTargetsRelative?1:1-v;A.getUniforms().setValue(i,"morphTargetBaseInfluence",w),A.getUniforms().setValue(i,"morphTargetInfluences",f)}A.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Wp(i,e,t,n,s){let r=new WeakMap;function a(f){let d=s.render.frame,h=f.geometry,c=e.get(f,h);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",A)===!1&&f.addEventListener("dispose",A),r.get(f)!==d&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,d))),f.isSkinnedMesh){let v=f.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return c}function o(){r=new WeakMap}function A(f){let d=f.target;d.removeEventListener("dispose",A),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Gp={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[cl]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[ll]:"CUSTOM_TONE_MAPPING"};function Xp(i,e,t,n,s,r){let a=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,f=null,d=new Tt;d.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new wt([0,2,0,0,2,0],2));let h=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Et(d,h),v=new Pi(-1,1,1,-1,0,1),w=null,T=null,u=!1,g,E=null,L=[],D=!1,C=performance.now();this.setSize=function(m,l){a.setSize(m,l),o!==null&&o.setSize(m,l),A!==null&&A.setSize(m,l);for(let _=0;_<L.length;_++){let p=L[_];p.setSize&&p.setSize(m,l)}},this.setEffects=function(m){L=m,D=L.length>0&&L[0].isRenderPass===!0;let l=a.width,_=a.height;L.length>0&&o===null&&(o=new Kt(l,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}),A=new Kt(l,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let p=s===!0&&L.some(b=>b.needsDepthTexture===!0);p!==(a.depthTexture!==null)&&(p===!0&&f===null&&(f=new Vn(l,_),r===!0&&(f.format=Tn,f.type=Mi)),a.dispose(),a.depthTexture=p?f:null,a.resolveDepthBuffer=p,a.storeMultisampledDepthBuffer=p);for(let b=0;b<L.length;b++){let S=L[b];S.setSize&&S.setSize(l,_),p&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(f)}},this.begin=function(m,l){if(u||m.toneMapping===Dn&&L.length===0)return!1;if(E=l,l!==null){let _=l.width,p=l.height;(a.width!==_||a.height!==p)&&this.setSize(_,p)}return D===!1&&m.setRenderTarget(a),g=m.toneMapping,m.toneMapping=Dn,!0},this.hasRenderPass=function(){return D},this.end=function(m){m.toneMapping=g,u=!0;let l=performance.now(),_=(l-C)/1e3;C=l;let p=a,b=o;for(let S=0;S<L.length;S++){let M=L[S];M.enabled!==!1&&(M.render(m,b,p,_),M.needsSwap!==!1&&(p=b,b=b===o?A:o))}if(w!==m.outputColorSpace||T!==m.toneMapping){w=m.outputColorSpace,T=m.toneMapping,h.defines={},st.getTransfer(w)===ft&&(h.defines.SRGB_TRANSFER="");let S=Gp[T];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=p.texture,m.setRenderTarget(E),m.render(c,v),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),f!==null&&f.dispose(),d.dispose(),h.dispose()}}var nf=new Yt,sf=new Vn(1,1),rf=new Ss(1),af=new gi,of=new Xr,lf=new ys,kA=[],zA=[],UA=new Float32Array(16),FA=new Float32Array(9),OA=new Float32Array(4);function rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kA[s];if(r===void 0&&(r=new Float32Array(s),kA[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eo(i,e){let t=zA[e];t===void 0&&(t=new Int32Array(e),zA[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Zp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;OA.set(n),i.uniformMatrix2fv(this.addr,!1,OA),Mt(t,n)}}function Kp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;FA.set(n),i.uniformMatrix3fv(this.addr,!1,FA),Mt(t,n)}}function Qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;UA.set(n),i.uniformMatrix4fv(this.addr,!1,UA),Mt(t,n)}}function $p(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function to(i){return i.version===0&&(i.compareFunction=xl,i.needsUpdate=!0),i}function om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=to(sf):r=nf,t.setTexture2D(e||r,s)}function lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||of,s)}function cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=to(rf):r=lf,t.setTextureCube(e||r,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||af,s)}function fm(i){switch(i){case 5126:return Yp;case 35664:return Jp;case 35665:return jp;case 35666:return qp;case 35674:return Zp;case 35675:return Kp;case 35676:return Qp;case 5124:case 35670:return $p;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return Am}}function hm(i,e){i.uniform1fv(this.addr,e)}function dm(i,e){let t=rs(e,this.size,2);i.uniform2fv(this.addr,t)}function um(i,e){let t=rs(e,this.size,3);i.uniform3fv(this.addr,t)}function pm(i,e){let t=rs(e,this.size,4);i.uniform4fv(this.addr,t)}function mm(i,e){let t=rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _m(i,e){let t=rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gm(i,e){let t=rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vm(i,e){i.uniform1iv(this.addr,e)}function bm(i,e){i.uniform2iv(this.addr,e)}function wm(i,e){i.uniform3iv(this.addr,e)}function xm(i,e){i.uniform4iv(this.addr,e)}function Pm(i,e){i.uniform1uiv(this.addr,e)}function ym(i,e){i.uniform2uiv(this.addr,e)}function Sm(i,e){i.uniform3uiv(this.addr,e)}function Mm(i,e){i.uniform4uiv(this.addr,e)}function Dm(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=to(sf):a=nf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tm(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||of,r[a])}function Em(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=to(rf):a=lf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cm(i,e,t){let n=this.cache,s=e.length,r=eo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||af,r[a])}function Rm(i){switch(i){case 5126:return hm;case 35664:return dm;case 35665:return um;case 35666:return pm;case 35674:return mm;case 35675:return _m;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return xm;case 5125:return Pm;case 36294:return ym;case 36295:return Sm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Cm}}var Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fm(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rm(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function BA(i,e){i.seq.push(e),i.map[e.id]=e}function Im(i,e,t){let n=i.name,s=n.length;for(Cl.lastIndex=0;;){let r=Cl.exec(n),a=Cl.lastIndex,o=r[1],A=r[2]==="]",f=r[3];if(A&&(o=o|0),f===void 0||f==="["&&a+2===s){BA(t,f===void 0?new Ll(o,i,e):new Nl(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new kl(o),BA(t,h)),t=h}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),A=e.getUniformLocation(t,o.name);Im(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function VA(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lm=37297,Nm=0;function km(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var HA=new Ye;function zm(i){st._getMatrix(HA,st.workingColorSpace,i);let e=`mat3( ${HA.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case _s:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function WA(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+km(i.getShaderSource(e),o)}else return r}function Um(i,e){let t=zm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fm={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[ol]:"ACESFilmic",[cl]:"AgX",[Al]:"Neutral",[ll]:"Custom"};function Om(i,e){let t=Fm[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new X;function Bm(){st.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Hm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gs(i){return i!==""}function GA(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function XA(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(i){return i.replace(Gm,Xm)}function Xm(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zl(t)}var Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function YA(i){return i.replace(Ym,Jm)}function Jm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function JA(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var jm={[Ls]:"SHADOWMAP_TYPE_PCF",[$i]:"SHADOWMAP_TYPE_VSM"};function qm(i){return jm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zm={[ni]:"ENVMAP_MODE_REFRACTION"};function Km(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qm={[ca]:"ENVMAP_BLENDING_MULTIPLY",[fA]:"ENVMAP_BLENDING_MIX",[hA]:"ENVMAP_BLENDING_ADD"};function $m(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qm[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,A=qm(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Km(t),h=$m(t),c=Vm(t),v=Hm(r),w=s.createProgram(),T,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Gs).join(`
`),T.length>0&&(T+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Gs).join(`
`),u.length>0&&(u+=`
`)):(T=[JA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),u=[JA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Om("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),a=zl(a),a=GA(a,t),a=XA(a,t),o=zl(o),o=GA(o,t),o=XA(o,t),a=YA(a),o=YA(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,T=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,u=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=g+T+a,L=g+u+o,D=VA(s,s.VERTEX_SHADER,E),C=VA(s,s.FRAGMENT_SHADER,L);s.attachShader(w,D),s.attachShader(w,C),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function m(b){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(w)||"",M=s.getShaderInfoLog(D)||"",P=s.getShaderInfoLog(C)||"",I=S.trim(),O=M.trim(),H=P.trim(),k=!0,B=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,D,C);else{let U=WA(s,D,"vertex"),V=WA(s,C,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+U+`
`+V)}else I!==""?Xe("WebGLProgram: Program Info Log:",I):(O===""||H==="")&&(B=!1);B&&(b.diagnostics={runnable:k,programLog:I,vertexShader:{log:O,prefix:T},fragmentShader:{log:H,prefix:u}})}s.deleteShader(D),s.deleteShader(C),l=new ns(s,w),_=Wm(s,w)}let l;this.getUniforms=function(){return l===void 0&&m(this),l};let _;this.getAttributes=function(){return _===void 0&&m(this),_};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(w,Lm)),p},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nm++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=D,this.fragmentShader=C,this}var t_=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(i){return i===ii||i===Bs||i===Vs}function i_(i,e,t,n,s,r){let a=new qi,o=new Ul,A=new Set,f=[],d=new Map,h=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(l){return A.add(l),l===0?"uv":`uv${l}`}function w(l,_,p,b,S,M){let P=b.fog,I=S.geometry,O=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?b.environment:null,H=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,k=e.get(l.envMap||O,H),B=c[l.type],U=n.precision;l.precision!==null&&(U=n.getMaxPrecision(l.precision),U!==l.precision&&Xe("WebGLProgram.getParameters:",l.precision,"not supported, using",U,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=V!==void 0?V.length:0,ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let Ae,J,se,re;if(B){let Pe=Cn[B];Ae=Pe.vertexShader,J=Pe.fragmentShader}else{Ae=l.vertexShader,J=l.fragmentShader;let Pe=o.getVertexShaderStage(l),qe=o.getFragmentShaderStage(l);o.update(l,Pe,qe),se=Pe.id,re=qe.id}let me=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),q=S.isInstancedMesh===!0,we=S.isBatchedMesh===!0,ce=!!l.map,he=!!l.matcap,ye=!!k,Me=ye&&k.isPMREMTexture===!0,Ce=!!l.aoMap,ze=!!l.lightMap,Qe=!!l.bumpMap&&l.wireframe===!1,Te=!!l.normalMap,nt=!!l.displacementMap,ue=!!l.emissiveMap,Ee=!!l.metalnessMap,Be=!!l.roughnessMap,$e=l.anisotropy>0,z=l.clearcoat>0,ot=l.diffuseRoughness>0,Ve=l.dispersion>0,Ke=l.retroreflectivity>0,ie=l.iridescence>0,lt=l.sheen>0,Re=l.transmission>0,Fe=$e&&!!l.anisotropyMap,R=z&&!!l.clearcoatMap,x=z&&!!l.clearcoatNormalMap,W=z&&!!l.clearcoatRoughnessMap,ae=ot&&!!l.diffuseRoughnessMap,te=ie&&!!l.iridescenceMap,de=ie&&!!l.iridescenceThicknessMap,_e=lt&&!!l.sheenColorMap,Q=lt&&!!l.sheenRoughnessMap,$=!!l.specularMap,pe=!!l.specularColorMap,Ie=!!l.specularIntensityMap,N=Re&&!!l.transmissionMap,K=Re&&!!l.thicknessMap,oe=!!l.gradientMap,fe=!!l.alphaMap,be=l.alphaTest>0,xe=!!l.alphaHash,We=!!l.extensions,le=Dn;l.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(le=i.toneMapping);let Je=Me?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ue={shaderID:B,shaderType:l.type,shaderName:l.name,vertexShader:Ae,fragmentShader:J,defines:l.defines,customVertexShaderID:se,customFragmentShaderID:re,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:U,batching:we,batchingColor:we&&S._colorsTexture!==null,instancing:q,instancingColor:q&&S.instanceColor!==null,instancingMorph:q&&S.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:ce,matcap:he,envMap:ye,envMapMode:ye&&k.mapping,envMapPMREM:Me,envMapMaxLod:Me?Je.length-1:null,envMapSize:Me?Je[0].width:null,aoMap:Ce,lightMap:ze,bumpMap:Qe,normalMap:Te,displacementMap:nt,emissiveMap:ue,normalMapObjectSpace:Te&&l.normalMapType===pA,normalMapTangentSpace:Te&&l.normalMapType===Ja,packedNormalMap:Te&&l.normalMapType===Ja&&n_(l.normalMap.format),metalnessMap:Ee,roughnessMap:Be,anisotropy:$e,anisotropyMap:Fe,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:ot,diffuseRoughnessMap:ae,dispersion:Ve,retroreflection:Ke,iridescence:ie,iridescenceMap:te,iridescenceThicknessMap:de,sheen:lt,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:$,specularColorMap:pe,specularIntensityMap:Ie,transmission:Re,transmissionMap:N,thicknessMap:K,gradientMap:oe,opaque:l.transparent===!1&&l.blending===es&&l.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:xe,combine:l.combine,mapUv:ce&&v(l.map.channel),aoMapUv:Ce&&v(l.aoMap.channel),lightMapUv:ze&&v(l.lightMap.channel),bumpMapUv:Qe&&v(l.bumpMap.channel),normalMapUv:Te&&v(l.normalMap.channel),displacementMapUv:nt&&v(l.displacementMap.channel),emissiveMapUv:ue&&v(l.emissiveMap.channel),metalnessMapUv:Ee&&v(l.metalnessMap.channel),roughnessMapUv:Be&&v(l.roughnessMap.channel),anisotropyMapUv:Fe&&v(l.anisotropyMap.channel),clearcoatMapUv:R&&v(l.clearcoatMap.channel),clearcoatNormalMapUv:x&&v(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&v(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&v(l.diffuseRoughnessMap.channel),iridescenceMapUv:te&&v(l.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(l.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(l.sheenColorMap.channel),sheenRoughnessMapUv:Q&&v(l.sheenRoughnessMap.channel),specularMapUv:$&&v(l.specularMap.channel),specularColorMapUv:pe&&v(l.specularColorMap.channel),specularIntensityMapUv:Ie&&v(l.specularIntensityMap.channel),transmissionMapUv:N&&v(l.transmissionMap.channel),thicknessMapUv:K&&v(l.thicknessMap.channel),alphaMapUv:fe&&v(l.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||$e),vertexNormals:!!I.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!I.attributes.uv&&(ce||fe),fog:!!P,useFog:l.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ne,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:l.dithering,shadowMapEnabled:i.shadowMap.enabled&&p.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:ce&&l.map.isVideoTexture===!0&&st.getTransfer(l.map.colorSpace)===ft,decodeVideoTextureEmissive:ue&&l.emissiveMap.isVideoTexture===!0&&st.getTransfer(l.emissiveMap.colorSpace)===ft,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===sn,flipSided:l.side===Wt,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:We&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&l.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return Ue.vertexUv1s=A.has(1),Ue.vertexUv2s=A.has(2),Ue.vertexUv3s=A.has(3),A.clear(),Ue}function T(l){let _=[];if(l.shaderID?_.push(l.shaderID):(_.push(l.customVertexShaderID),_.push(l.customFragmentShaderID)),l.defines!==void 0)for(let p in l.defines)_.push(p),_.push(l.defines[p]);return l.isRawShaderMaterial===!1&&(u(_,l),g(_,l)),_.push(l.customProgramCacheKey),_.join()}function u(l,_){l.push(_.precision),l.push(_.outputColorSpace),l.push(_.envMapMode),l.push(_.envMapPMREM),l.push(_.envMapMaxLod),l.push(_.envMapSize),l.push(_.mapUv),l.push(_.alphaMapUv),l.push(_.lightMapUv),l.push(_.aoMapUv),l.push(_.bumpMapUv),l.push(_.normalMapUv),l.push(_.displacementMapUv),l.push(_.emissiveMapUv),l.push(_.metalnessMapUv),l.push(_.roughnessMapUv),l.push(_.anisotropyMapUv),l.push(_.clearcoatMapUv),l.push(_.clearcoatNormalMapUv),l.push(_.clearcoatRoughnessMapUv),l.push(_.diffuseRoughnessMapUv),l.push(_.iridescenceMapUv),l.push(_.iridescenceThicknessMapUv),l.push(_.sheenColorMapUv),l.push(_.sheenRoughnessMapUv),l.push(_.specularMapUv),l.push(_.specularColorMapUv),l.push(_.specularIntensityMapUv),l.push(_.transmissionMapUv),l.push(_.thicknessMapUv),l.push(_.combine),l.push(_.fogExp2),l.push(_.sizeAttenuation),l.push(_.morphTargetsCount),l.push(_.numSunLights),l.push(_.numDirLights),l.push(_.numPointLights),l.push(_.numSpotLights),l.push(_.numSpotLightMaps),l.push(_.numHemiLights),l.push(_.numRectAreaLights),l.push(_.numSunLightShadows),l.push(_.numDirLightShadows),l.push(_.numPointLightShadows),l.push(_.numSpotLightShadows),l.push(_.numSpotLightShadowsWithMaps),l.push(_.numLightProbeGrids),l.push(_.shadowMapType),l.push(_.toneMapping),l.push(_.numClippingPlanes),l.push(_.numClipIntersection),l.push(_.depthPacking)}function g(l,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),l.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),l.push(a.mask)}function E(l){let _=c[l.type],p;if(_){let b=Cn[_];p=TA.clone(b.uniforms)}else p=l.uniforms;return p}function L(l,_){let p=d.get(_);return p!==void 0?++p.usedTimes:(p=new e_(i,_,l,s),f.push(p),d.set(_,p)),p}function D(l){if(--l.usedTimes===0){let _=f.indexOf(l);f[_]=f[f.length-1],f.pop(),d.delete(l.cacheKey),l.destroy()}}function C(l){o.remove(l)}function m(){o.dispose()}return{getParameters:w,getProgramCacheKey:T,getUniforms:E,acquireProgram:L,releaseProgram:D,releaseShaderCache:C,programs:f,dispose:m}}function s_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qA(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c){let v=0;return c.isInstancedMesh&&(v+=2),c.isSkinnedMesh&&(v+=1),v}function o(c,v,w,T,u,g){let E=i[e];return E===void 0?(E={id:c.id,object:c,geometry:v,material:w,materialVariant:a(c),groupOrder:T,renderOrder:c.renderOrder,z:u,group:g},i[e]=E):(E.id=c.id,E.object=c,E.geometry=v,E.material=w,E.materialVariant=a(c),E.groupOrder=T,E.renderOrder=c.renderOrder,E.z=u,E.group=g),e++,E}function A(c,v,w,T,u,g,E){E.reversedDepth===!0&&(u=-u);let L=o(c,v,w,T,u,g);w.transmission>0?n.push(L):w.transparent===!0?s.push(L):t.push(L)}function f(c,v,w,T,u,g){let E=o(c,v,w,T,u,g);w.transmission>0?n.unshift(E):w.transparent===!0?s.unshift(E):t.unshift(E)}function d(c,v){t.length>1&&t.sort(c||r_),n.length>1&&n.sort(v||jA),s.length>1&&s.sort(v||jA)}function h(){for(let c=e,v=i.length;c<v;c++){let w=i[c];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:f,finish:h,sort:d}}function a_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qA,i.set(n,[a])):s>=r.length?(a=new qA,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new je};break;case"SpotLight":t={position:new X,direction:new X,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c_=0;function A_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function f_(i){let e=new o_,t=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new pt,a=new pt;function o(f){let d=0,h=0,c=0,v=0,w=0,T=0,u=0,g=0,E=0,L=0,D=0,C=0,m=0,l=0,_=0,p=0;f.sort(A_);for(let S=0,M=f.length;S<M;S++){let P=f[S],I=P.color,O=P.intensity,H=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ii?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=I.r*O,h+=I.g*O,c+=I.b*O;else if(P.isSunLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[w]=V,n.sunShadowMap[w]=k;let ee=U.getViewportCount();for(let ne=0;ne<ee;ne++)n.sunShadowMatrix[T+ne]=U.getMatrix(ne),n.sunShadowCascade[T+ne]=U._cascadeData[ne];T+=ee,w++}n.sun[v]=B,v++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=P.shadow.matrix,C++}n.directional[u]=B,u++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(I).multiplyScalar(O),B.distance=H,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[E]=B;let U=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,U.updateMatrices(P),P.castShadow&&p++),n.spotLightMatrix[E]=U.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.spotShadow[E]=V,n.spotShadowMap[E]=k,l++}E++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(I).multiplyScalar(O),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[L]=B,L++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let U=P.shadow,V=t.get(P);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,m++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(O),B.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[D]=B,D++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=c;let b=n.hash;(b.sunLength!==v||b.directionalLength!==u||b.pointLength!==g||b.spotLength!==E||b.rectAreaLength!==L||b.hemiLength!==D||b.numSunShadows!==w||b.numDirectionalShadows!==C||b.numPointShadows!==m||b.numSpotShadows!==l||b.numSpotMaps!==_)&&(n.sun.length=v,n.directional.length=u,n.spot.length=E,n.rectArea.length=L,n.point.length=g,n.hemi.length=D,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=m,n.pointShadowMap.length=m,n.pointShadowMatrix.length=m,n.spotShadow.length=l,n.spotShadowMap.length=l,n.spotLightMatrix.length=l+_-p,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=p,b.sunLength=v,b.directionalLength=u,b.pointLength=g,b.spotLength=E,b.rectAreaLength=L,b.hemiLength=D,b.numSunShadows=w,b.numDirectionalShadows=C,b.numPointShadows=m,b.numSpotShadows=l,b.numSpotMaps=_,n.version=c_++)}function A(f,d){let h=0,c=0,v=0,w=0,T=0,u=0,g=d.matrixWorldInverse;for(let E=0,L=f.length;E<L;E++){let D=f[E];if(D.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(g),h++}else if(D.isDirectionalLight){let C=n.directional[c];C.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),c++}else if(D.isSpotLight){let C=n.spot[w];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),w++}else if(D.isRectAreaLight){let C=n.rectArea[T];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(D.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),T++}else if(D.isPointLight){let C=n.point[v];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(g),v++}else if(D.isHemisphereLight){let C=n.hemi[u];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(g),u++}}}return{setup:o,setupView:A,state:n}}function ZA(i){let e=new f_(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function A(){e.setup(t),s.sort((h,c)=>h.priority-c.priority||h.id-c.id)}function f(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:A,setupLightsView:f,pushLight:a,pushShadow:o}}function h_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ZA(i),e.set(s,[o])):r>=a.length?(o=new ZA(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`,p_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],m_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],KA=new pt,Ws=new X,Rl=new X;function __(i,e,t){let n=new Zn,s=new tt,r=new tt,a=new mt,o=new qr,A=new Zr,f={},d=t.maxTextureSize,h={[ti]:Wt,[Wt]:ti,[sn]:sn},c=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:d_,fragmentShader:u_}),v=c.clone();v.defines.HORIZONTAL_PASS=1;let w=new Tt;w.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Et(w,c),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let g=this.type;this.render=function(m,l,_){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||m.length===0)return;this.type===Yc&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let p=i.getRenderTarget(),b=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),M=i.state;M.setBlending(yi),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let P=g!==this.type;P&&l.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=m.length;I<O;I++){let H=m[I],k=H.shadow;if(k===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=U,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$i){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Kt(s.x,s.y,{format:ii,type:mn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Vn(s.x,s.y,rn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Pn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ht,k.map.depthTexture.magFilter=ht}else H.isPointLight?(k.map=new Xs(s.x),k.map.depthTexture=new Ss(s.x,pn)):(k.map=new Kt(s.x,s.y),k.map.depthTexture=new Vn(s.x,s.y,pn)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Pn,this.type===Ls?(k.map.depthTexture.compareFunction=U?wl:bl,k.map.depthTexture.minFilter=Vt,k.map.depthTexture.magFilter=Vt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ht,k.map.depthTexture.magFilter=ht);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,_);let ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let ne=0;ne<V;ne++){let Ae=k.getCamera(ne);if(H.isPointLight){let J=k.camera,se=k.matrix,re=H.distance||J.far;re!==J.far&&(J.far=re,J.updateProjectionMatrix()),Ws.setFromMatrixPosition(H.matrixWorld),J.position.copy(Ws),Rl.copy(J.position),Rl.add(p_[ne]),J.up.copy(m_[ne]),J.lookAt(Rl),J.updateMatrixWorld(),se.makeTranslation(-Ws.x,-Ws.y,-Ws.z),KA.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(KA,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(ne);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),M.viewport(a)}n=k.getFrustum(ne),D(l,_,Ae,H,ee,this.type)}k.isPointLightShadow!==!0&&this.type===$i&&E(k,_),k.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(p,b,S)};function E(m,l){let _=e.update(T);c.defines.VSM_SAMPLES!==m.blurSamples&&(c.defines.VSM_SAMPLES=m.blurSamples,v.defines.VSM_SAMPLES=m.blurSamples,c.needsUpdate=!0,v.needsUpdate=!0),m.mapPass===null?m.mapPass=new Kt(s.x,s.y,{format:ii,type:mn}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),c.uniforms.shadow_pass.value=m.map.depthTexture,c.uniforms.resolution.value.set(m.map.width,m.map.height),c.uniforms.radius.value=m.radius,i.setRenderTarget(m.mapPass),i.clear(),i.renderBufferDirect(l,null,_,c,T,null),v.uniforms.shadow_pass.value=m.mapPass.texture,v.uniforms.resolution.value.set(m.map.width,m.map.height),v.uniforms.radius.value=m.radius,i.setRenderTarget(m.map),i.clear(),i.renderBufferDirect(l,null,_,v,T,null)}function L(m,l,_,p){let b=null,S=_.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(S!==void 0)b=S;else if(b=_.isPointLight===!0?A:o,i.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){let M=b.uuid,P=l.uuid,I=f[M];I===void 0&&(I={},f[M]=I);let O=I[P];O===void 0&&(O=b.clone(),I[P]=O,l.addEventListener("dispose",C)),b=O}if(b.visible=l.visible,b.wireframe=l.wireframe,p===$i?b.side=l.shadowSide!==null?l.shadowSide:l.side:b.side=l.shadowSide!==null?l.shadowSide:h[l.side],b.alphaMap=l.alphaMap,b.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,b.map=l.map,b.clipShadows=l.clipShadows,b.clippingPlanes=l.clippingPlanes,b.clipIntersection=l.clipIntersection,b.displacementMap=l.displacementMap,b.displacementScale=l.displacementScale,b.displacementBias=l.displacementBias,b.wireframeLinewidth=l.wireframeLinewidth,b.linewidth=l.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let M=i.properties.get(b);M.light=_}return b}function D(m,l,_,p,b,S){if(m.visible===!1)return;if(m.layers.test(b)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&S===$i)&&(!m.frustumCulled||m.intersectsFrustum(n))){m.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,m.matrixWorld);let I=e.update(m),O=m.material;if(Array.isArray(O)){let H=I.groups;for(let k=0,B=H.length;k<B;k++){let U=H[k],V=O[U.materialIndex];if(V&&V.visible){let ee=L(m,V,p,S);m.onBeforeShadow(i,m,l,_,I,ee,U),i.renderBufferDirect(_,null,I,ee,m,U),m.onAfterShadow(i,m,l,_,I,ee,U)}}}else if(O.visible){let H=L(m,O,p,S);m.onBeforeShadow(i,m,l,_,I,H,null),i.renderBufferDirect(_,null,I,H,m,null),m.onAfterShadow(i,m,l,_,I,H,null)}}let P=m.children;for(let I=0,O=P.length;I<O;I++)D(P[I],l,_,p,b,S)}function C(m){m.target.removeEventListener("dispose",C);for(let _ in f){let p=f[_],b=m.target.uuid;b in p&&(p[b].dispose(),delete p[b])}}}function g_(i,e){function t(){let N=!1,K=new mt,oe=null,fe=new mt(0,0,0,0);return{setMask:function(be){oe!==be&&!N&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){N=be},setClear:function(be,xe,We,le,Je){Je===!0&&(be*=le,xe*=le,We*=le),K.set(be,xe,We,le),fe.equals(K)===!1&&(i.clearColor(be,xe,We,le),fe.copy(K))},reset:function(){N=!1,oe=null,fe.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,oe=null,fe=null,be=null;return{setReversed:function(xe){if(K!==xe){let We=e.get("EXT_clip_control");xe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),K=xe;let le=be;be=null,this.setClear(le)}},getReversed:function(){return K},setTest:function(xe){xe?Z(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(xe){oe!==xe&&!N&&(i.depthMask(xe),oe=xe)},setFunc:function(xe){if(K&&(xe=MA[xe]),fe!==xe){switch(xe){case Lr:i.depthFunc(i.NEVER);break;case Nr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case zr:i.depthFunc(i.EQUAL);break;case Ur:i.depthFunc(i.GEQUAL);break;case Fr:i.depthFunc(i.GREATER);break;case Or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=xe}},setLocked:function(xe){N=xe},setClear:function(xe){be!==xe&&(be=xe,K&&(xe=1-xe),i.clearDepth(xe))},reset:function(){N=!1,oe=null,fe=null,be=null,K=!1}}}function s(){let N=!1,K=null,oe=null,fe=null,be=null,xe=null,We=null,le=null,Je=null;return{setTest:function(Ue){N||(Ue?Z(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Ue){K!==Ue&&!N&&(i.stencilMask(Ue),K=Ue)},setFunc:function(Ue,Pe,qe){(oe!==Ue||fe!==Pe||be!==qe)&&(i.stencilFunc(Ue,Pe,qe),oe=Ue,fe=Pe,be=qe)},setOp:function(Ue,Pe,qe){(xe!==Ue||We!==Pe||le!==qe)&&(i.stencilOp(Ue,Pe,qe),xe=Ue,We=Pe,le=qe)},setLocked:function(Ue){N=Ue},setClear:function(Ue){Je!==Ue&&(i.clearStencil(Ue),Je=Ue)},reset:function(){N=!1,K=null,oe=null,fe=null,be=null,xe=null,We=null,le=null,Je=null}}}let r=new t,a=new n,o=new s,A={},f=new WeakMap,d={},h={},c={},v=new WeakMap,w=[],T=null,u=!1,g=null,E=null,L=null,D=null,C=null,m=null,l=null,_=new je(0,0,0),p=0,b=!1,S=null,M=null,P=null,I=null,O=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=B>=2);let V=null,ee={},ne=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),J=new mt().fromArray(ne),se=new mt().fromArray(Ae);function re(N,K,oe,fe){let be=new Uint8Array(4),xe=i.createTexture();i.bindTexture(N,xe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<oe;We++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(K+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return xe}let me={};me[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Xi),Te(!1),nt(Qo),Z(i.CULL_FACE),ze(yi);function Z(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function q(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function we(N,K){return N===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===K&&c[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),c[i.DRAW_FRAMEBUFFER]=K,c[i.READ_FRAMEBUFFER]=K,!0):c[N]===K?!1:(i.bindFramebuffer(N,K),c[N]=K,!0)}function ce(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),c[N]||null}function he(N,K){let oe=w,fe=!1;if(N){oe=v.get(K),oe===void 0&&(oe=[],v.set(K,oe));let be=N.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,We=be.length;xe<We;xe++)oe[xe]=i.COLOR_ATTACHMENT0+xe;oe.length=be.length,fe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,fe=!0);fe&&i.drawBuffers(oe)}function ye(N){return T!==N?(i.useProgram(N),T=N,!0):!1}let Me={[Si]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};Me[Zc]=i.MIN,Me[Kc]=i.MAX;let Ce={[Qc]:i.ZERO,[$c]:i.ONE,[eA]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[aA]:i.SRC_ALPHA_SATURATE,[sA]:i.DST_COLOR,[nA]:i.DST_ALPHA,[tA]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[rA]:i.ONE_MINUS_DST_COLOR,[iA]:i.ONE_MINUS_DST_ALPHA,[oA]:i.CONSTANT_COLOR,[lA]:i.ONE_MINUS_CONSTANT_COLOR,[cA]:i.CONSTANT_ALPHA,[AA]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(N,K,oe,fe,be,xe,We,le,Je,Ue){if(N===yi){u===!0&&(q(i.BLEND),u=!1);return}if(u===!1&&(Z(i.BLEND),u=!0),N!==Jc){if(N!==g||Ue!==b){if((E!==Si||C!==Si)&&(i.blendEquation(i.FUNC_ADD),E=Si,C=Si),Ue)switch(N){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case el:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}L=null,D=null,m=null,l=null,_.set(0,0,0),p=0,g=N,b=Ue}return}be=be||K,xe=xe||oe,We=We||fe,(K!==E||be!==C)&&(i.blendEquationSeparate(Me[K],Me[be]),E=K,C=be),(oe!==L||fe!==D||xe!==m||We!==l)&&(i.blendFuncSeparate(Ce[oe],Ce[fe],Ce[xe],Ce[We]),L=oe,D=fe,m=xe,l=We),(le.equals(_)===!1||Je!==p)&&(i.blendColor(le.r,le.g,le.b,Je),_.copy(le),p=Je),g=N,b=!1}function Qe(N,K){N.side===sn?q(i.CULL_FACE):Z(i.CULL_FACE);let oe=N.side===Wt;K&&(oe=!oe),Te(oe),N.blending===es&&N.transparent===!1?ze(yi):ze(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let fe=N.stencilWrite;o.setTest(fe),fe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function nt(N){N!==Gc?(Z(i.CULL_FACE),N!==M&&(N===Qo?i.cullFace(i.BACK):N===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),M=N}function ue(N){N!==P&&(k&&i.lineWidth(N),P=N)}function Ee(N,K,oe){N?(Z(i.POLYGON_OFFSET_FILL),(I!==K||O!==oe)&&(I=K,O=oe,a.getReversed()&&(K=-K,oe=-oe),i.polygonOffset(K,oe))):q(i.POLYGON_OFFSET_FILL)}function Be(N){N?Z(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function $e(N){N===void 0&&(N=i.TEXTURE0+H-1),V!==N&&(i.activeTexture(N),V=N)}function z(N,K,oe){oe===void 0&&(V===null?oe=i.TEXTURE0+H-1:oe=V);let fe=ee[oe];fe===void 0&&(fe={type:void 0,texture:void 0},ee[oe]=fe),(fe.type!==N||fe.texture!==K)&&(V!==oe&&(i.activeTexture(oe),V=oe),i.bindTexture(N,K||me[N]),fe.type=N,fe.texture=K)}function ot(){let N=ee[V];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function ie(){try{i.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function lt(){try{i.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function x(){try{i.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function ae(){try{i.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function de(N,K){h[N]!==K&&(i.pixelStorei(N,K),h[N]=K)}function _e(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Q(N){se.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function $(N,K){let oe=f.get(K);oe===void 0&&(oe=new WeakMap,f.set(K,oe));let fe=oe.get(N);fe===void 0&&(fe=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,fe,fe),oe.set(N,fe))}function pe(N,K,oe){let be=f.get(K).get(N);A[be]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,oe),A[be]=oe)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},V=null,ee={},c={},A={},v=new WeakMap,w=[],T=null,u=!1,g=null,E=null,L=null,D=null,C=null,m=null,l=null,_=new je(0,0,0),p=0,b=!1,S=null,M=null,P=null,I=null,O=null,J.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:q,bindFramebuffer:we,getBoundFramebuffer:ce,drawBuffers:he,useProgram:ye,setBlending:ze,setMaterial:Qe,setFlipSided:Te,setCullFace:nt,setLineWidth:ue,setPolygonOffset:Ee,setScissorTest:Be,activeTexture:$e,bindTexture:z,unbindTexture:ot,compressedTexImage2D:Ve,compressedTexImage3D:Ke,texImage2D:W,texImage3D:ae,pixelStorei:de,getParameter:te,updateUBOMapping:$,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:x,texSubImage2D:ie,texSubImage3D:lt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Fe,scissor:_e,viewport:Q,reset:Ie}}function v_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new tt,d=new WeakMap,h=new Set,c,v=new WeakMap,w=new Set,T=new FinalizationRegistry(R=>w.delete(R)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return u?new OffscreenCanvas(R,x):gs("canvas")}function E(R,x,W){let ae=1,te=Fe(R);if((te.width>W||te.height>W)&&(ae=W/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(ae*te.width),_e=Math.floor(ae*te.height);c===void 0&&(c=g(de,_e));let Q=x?g(de,_e):c;return Q.width=de,Q.height=_e,Q.getContext("2d").drawImage(R,0,0,de,_e),Xe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+_e+")."),Q}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function L(R){return R.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function D(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(R,x,W,ae,te,de=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),W===i.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),x===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),x===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),W===i.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(W===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),W===i.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let $=de?_s:st.getTransfer(te);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=$===ft?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),W===i.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function l(R,x){let W;return R?x===null||x===pn||x===Mi?W=i.DEPTH24_STENCIL8:x===rn?W=i.DEPTH32F_STENCIL8:x===ts&&(W=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===Mi?W=i.DEPTH_COMPONENT24:x===rn?W=i.DEPTH_COMPONENT32F:x===ts&&(W=i.DEPTH_COMPONENT16),W}function _(R,x){return L(R)===!0||R.isFramebufferTexture&&R.minFilter!==ht&&R.minFilter!==Vt?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function p(R){let x=new WeakRef(R);n.get(R).__ref=x,w.add(x),T.register(R,x,x)}function b(R){let x=n.get(R).__ref;x!==void 0&&(w.delete(x),T.unregister(x))}function S(R){P(R.target)}function M(R){I(R.target)}function P(R){R.removeEventListener("dispose",S),b(R),H(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function I(R){R.removeEventListener("dispose",M),b(R),B(R)}function O(){for(let R of w){let x=R.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):P(x))}w.clear(),h.clear()}function H(R){let x=n.get(R);if(x.__webglInit===void 0)return;let W=R.source,ae=v.get(W);if(ae){let te=ae[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(R),Object.keys(ae).length===0&&v.delete(W)}n.remove(R)}function k(R){let x=n.get(R);i.deleteTexture(x.__webglTexture);let W=R.source,ae=v.get(W);delete ae[x.__cacheKey],a.memory.textures--}function B(R){let x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&P(W),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let de=0;de<x.__webglFramebuffer[te].length;de++)i.deleteFramebuffer(x.__webglFramebuffer[te][de]);else i.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)i.deleteFramebuffer(x.__webglFramebuffer[te]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ae=R.textures;for(let te=0,de=ae.length;te<de;te++){let _e=n.get(ae[te]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(R)}let U=0;function V(){U=0}function ee(){return U}function ne(R){U=R}function Ae(){let R=U;return R>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function J(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function se(R,x){let W=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ae=R.image;if(ae===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(W,R,x);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+x)}function re(R,x){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ze(W,R,x);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+x)}function me(R,x){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ze(W,R,x);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+x)}function Z(R,x){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Qe(W,R,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+x)}let q={[_i]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},we={[ht]:i.NEAREST,[Aa]:i.NEAREST_MIPMAP_NEAREST,[hl]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[dA]:i.LINEAR_MIPMAP_NEAREST,[en]:i.LINEAR_MIPMAP_LINEAR},ce={[_A]:i.NEVER,[xl]:i.ALWAYS,[gA]:i.LESS,[bl]:i.LEQUAL,[vA]:i.EQUAL,[wl]:i.GEQUAL,[bA]:i.GREATER,[wA]:i.NOTEQUAL};function he(R,x){let W=x.magFilter,ae=x.minFilter;if(x.type===rn&&x.format!==Pn&&x.format!==Tn&&e.has("OES_texture_float_linear")===!1&&((W!==ht||ae!==ht&&ae!==Aa)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ht,ae=ae!==ht&&ae!==Vt&&x.mipmaps.length>0?Aa:ht),i.texParameteri(R,i.TEXTURE_WRAP_S,q[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,q[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,q[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,we[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,we[ae]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ht||x.minFilter!==hl&&x.minFilter!==en||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ye(R,x){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",S),p(x));let ae=x.source,te=v.get(ae);te===void 0&&(te={},v.set(ae,te));let de=J(x);if(de!==R.__cacheKey){te[de]===void 0&&(te[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[de].usedTimes++;let _e=te[R.__cacheKey];_e!==void 0&&(te[R.__cacheKey].usedTimes--,_e.usedTimes===0&&k(x)),R.__cacheKey=de,R.__webglTexture=te[de].texture}return W}function Me(R,x,W){return Math.floor(Math.floor(R/W)/x)}function Ce(R,x,W,ae){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,W,ae,x.data);else{de.sort((Ie,N)=>Ie.start-N.start);let _e=0;for(let Ie=1;Ie<de.length;Ie++){let N=de[_e],K=de[Ie],oe=N.start+N.count,fe=Me(K.start,x.width,4),be=Me(N.start,x.width,4);K.start<=oe+1&&fe===be&&Me(K.start+K.count-1,x.width,4)===fe?N.count=Math.max(N.count,K.start+K.count-N.start):(++_e,de[_e]=K)}de.length=_e+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ie=0,N=de.length;Ie<N;Ie++){let K=de[Ie],oe=Math.floor(K.start/4),fe=Math.ceil(K.count/4),be=oe%x.width,xe=Math.floor(oe/x.width),We=fe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,be,xe,We,le,W,ae,x.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ze(R,x,W){let ae=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=i.TEXTURE_3D);let te=ye(R,x),de=x.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+W);let _e=n.get(de);if(de.version!==_e.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let le=st.getPrimaries(st.workingColorSpace),Je=x.colorSpace===Wn?null:st.getPrimaries(x.colorSpace),Ue=x.colorSpace===Wn||le===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=E(x.image,!1,s.maxTextureSize);$=Re(x,$);let pe=r.convert(x.format,x.colorSpace),Ie=r.convert(x.type),N=m(x.internalFormat,pe,Ie,x.normalized,x.colorSpace,x.isVideoTexture);he(ae,x);let K,oe=x.mipmaps,fe=x.isVideoTexture!==!0,be=_e.__version===void 0||te===!0,xe=de.dataReady,We=_(x,$);if(x.isDepthTexture)N=l(x.format===Tn,x.type),be&&(fe?t.texStorage2D(i.TEXTURE_2D,1,N,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,N,$.width,$.height,0,pe,Ie,null));else if(x.isDataTexture)if(oe.length>0){fe&&be&&t.texStorage2D(i.TEXTURE_2D,We,N,oe[0].width,oe[0].height);for(let le=0,Je=oe.length;le<Je;le++)K=oe[le],fe?xe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,pe,Ie,K.data):t.texImage2D(i.TEXTURE_2D,le,N,K.width,K.height,0,pe,Ie,K.data);x.generateMipmaps=!1}else fe?(be&&t.texStorage2D(i.TEXTURE_2D,We,N,$.width,$.height),xe&&Ce(x,$,pe,Ie)):t.texImage2D(i.TEXTURE_2D,0,N,$.width,$.height,0,pe,Ie,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){fe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,N,oe[0].width,oe[0].height,$.depth);for(let le=0,Je=oe.length;le<Je;le++)if(K=oe[le],x.format!==Gt)if(pe!==null)if(fe){if(xe)if(x.layerUpdates.size>0){let Ue=El(K.width,K.height,x.format,x.type);for(let Pe of x.layerUpdates){let qe=K.data.subarray(Pe*Ue/K.data.BYTES_PER_ELEMENT,(Pe+1)*Ue/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Pe,K.width,K.height,1,pe,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,$.depth,pe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,N,K.width,K.height,$.depth,0,K.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,$.depth,pe,Ie,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,N,K.width,K.height,$.depth,0,pe,Ie,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{fe&&be&&t.texStorage2D(i.TEXTURE_2D,We,N,oe[0].width,oe[0].height);for(let le=0,Je=oe.length;le<Je;le++)K=oe[le],x.format!==Gt?pe!==null?fe?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,le,N,K.width,K.height,0,K.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?xe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,pe,Ie,K.data):t.texImage2D(i.TEXTURE_2D,le,N,K.width,K.height,0,pe,Ie,K.data)}else if(x.isDataArrayTexture)if(fe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,N,$.width,$.height,$.depth),xe)if(x.layerUpdates.size>0){let le=El($.width,$.height,x.format,x.type);for(let Je of x.layerUpdates){let Ue=$.data.subarray(Je*le/$.data.BYTES_PER_ELEMENT,(Je+1)*le/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,$.width,$.height,1,pe,Ie,Ue)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,Ie,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,$.width,$.height,$.depth,0,pe,Ie,$.data);else if(x.isData3DTexture)fe?(be&&t.texStorage3D(i.TEXTURE_3D,We,N,$.width,$.height,$.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,Ie,$.data)):t.texImage3D(i.TEXTURE_3D,0,N,$.width,$.height,$.depth,0,pe,Ie,$.data);else if(x.isFramebufferTexture){if(be)if(fe)t.texStorage2D(i.TEXTURE_2D,We,N,$.width,$.height);else{let le=$.width,Je=$.height;for(let Ue=0;Ue<We;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,N,le,Je,0,pe,Ie,null),le>>=1,Je>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==le){le.appendChild($),h.add(x),le.onpaint=qe=>{let xt=qe.changedElements;for(let on of h)xt.includes(on.image)&&(on.needsUpdate=!0)},le.requestPaint();return}let Je;try{Je=le.getElementImageDefaultSize($)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;le.requestPaint();return}let Ue=Math.ceil(Je.width),Pe=Math.ceil(Je.height);if(Ue===0||Pe===0)return;(be||R.__width!==Ue||R.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ue,R.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ue,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(fe&&be){let le=Fe(oe[0]);t.texStorage2D(i.TEXTURE_2D,We,N,le.width,le.height)}for(let le=0,Je=oe.length;le<Je;le++)K=oe[le],fe?xe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,pe,Ie,K):t.texImage2D(i.TEXTURE_2D,le,N,pe,Ie,K);x.generateMipmaps=!1}else if(fe){if(be){let le=Fe($);t.texStorage2D(i.TEXTURE_2D,We,N,le.width,le.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ie,$)}else t.texImage2D(i.TEXTURE_2D,0,N,pe,Ie,$);L(x)&&x.mipmapsAutoUpdate===!0&&D(ae),_e.__version=de.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Qe(R,x,W){if(x.image.length!==6)return;let ae=ye(R,x),te=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let de=n.get(te);if(te.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let _e=st.getPrimaries(st.workingColorSpace),Q=x.colorSpace===Wn?null:st.getPrimaries(x.colorSpace),$=x.colorSpace===Wn||_e===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=x.isCompressedTexture||x.image[0].isCompressedTexture,Ie=x.image[0]&&x.image[0].isDataTexture,N=[];for(let Pe=0;Pe<6;Pe++)!pe&&!Ie?N[Pe]=E(x.image[Pe],!0,s.maxCubemapSize):N[Pe]=Ie?x.image[Pe].image:x.image[Pe],N[Pe]=Re(x,N[Pe]);let K=N[0],oe=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),be=m(x.internalFormat,oe,fe,x.normalized,x.colorSpace),xe=x.isVideoTexture!==!0,We=de.__version===void 0||ae===!0,le=te.dataReady,Je=_(x,K);he(i.TEXTURE_CUBE_MAP,x);let Ue;if(x.isDepthTexture){if(be=l(x.format===Tn,x.type),We)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,K.width,K.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,be,K.width,K.height,0,oe,fe,null)}else if(pe){xe&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,be,K.width,K.height);for(let Pe=0;Pe<6;Pe++){Ue=N[Pe].mipmaps;for(let qe=0;qe<Ue.length;qe++){let xt=Ue[qe];x.format!==Gt?oe!==null?xe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,0,0,xt.width,xt.height,oe,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,be,xt.width,xt.height,0,xt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,0,0,xt.width,xt.height,oe,fe,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe,be,xt.width,xt.height,0,oe,fe,xt.data)}}}else{if(Ue=x.mipmaps,xe&&We){Ue.length>0&&Je++;let Pe=Fe(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,be,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Ie){xe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,N[Pe].width,N[Pe].height,oe,fe,N[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,be,N[Pe].width,N[Pe].height,0,oe,fe,N[Pe].data);for(let qe=0;qe<Ue.length;qe++){let on=Ue[qe].image[Pe].image;xe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,0,0,on.width,on.height,oe,fe,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,be,on.width,on.height,0,oe,fe,on.data)}}else{xe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,oe,fe,N[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,be,oe,fe,N[Pe]);for(let qe=0;qe<Ue.length;qe++){let xt=Ue[qe];xe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,0,0,oe,fe,xt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe+1,be,oe,fe,xt.image[Pe])}}}L(x)&&x.mipmapsAutoUpdate===!0&&D(i.TEXTURE_CUBE_MAP),de.__version=te.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Te(R,x,W,ae,te,de){let _e=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),$=m(W.internalFormat,_e,Q,W.normalized,W.colorSpace),pe=n.get(x),Ie=n.get(W);if(Ie.__renderTarget=x,!pe.__hasExternalTextures){let N=Math.max(1,x.width>>de),K=Math.max(1,x.height>>de);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,de,$,N,K,x.depth,0,_e,Q,null):t.texImage2D(te,de,$,N,K,0,_e,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ie(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,Ie.__webglTexture,0,Ke(x)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,Ie.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(R,x,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){let ae=x.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,de=l(x.stencilBuffer,te),_e=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(x),de,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(x),de,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,de,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,R)}else{let ae=x.textures;for(let te=0;te<ae.length;te++){let de=ae[te],_e=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),$=m(de.internalFormat,_e,Q,de.normalized,de.colorSpace);ie(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(x),$,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(R,x,W){let ae=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(x.depthTexture);te.__renderTarget=x;let de=ae?x.depthTexture.image[0]:x.depthTexture.image;(!te.__webglTexture||de.width!==x.width||de.height!==x.height)&&(de.width=x.width,de.height=x.height,x.depthTexture.needsUpdate=!0),ae?Z(x.depthTexture,0):se(x.depthTexture,0);let _e=te.__webglTexture,Q=Ke(x),$=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,pe=x.depthTexture.format===Tn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Pn)ie(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,$,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,$,_e,0);else if(x.depthTexture.format===Tn)ie(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,$,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,$,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(R){let x=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ae){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=ae}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)ue(x.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?ue(x.__webglFramebuffer[0],R,0):ue(x.__webglFramebuffer,R,0);else if(W){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]===void 0)x.__webglDepthbuffer[ae]=i.createRenderbuffer(),nt(x.__webglDepthbuffer[ae],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),nt(x.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(R,x,W){let ae=n.get(R);x!==void 0&&Te(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ee(R)}function $e(R){let x=R.texture,W=n.get(R),ae=n.get(x);R.addEventListener("dispose",M),p(R);let te=R.textures,de=R.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=x.version,a.memory.textures++),de){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let $=0;$<x.mipmaps.length;$++)W.__webglFramebuffer[Q][$]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_e)for(let Q=0,$=te.length;Q<$;Q++){let pe=n.get(te[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ie(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let $=te[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let pe=r.convert($.format,$.colorSpace),Ie=r.convert($.type),N=m($.internalFormat,pe,Ie,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),K=Ke(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),he(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)Te(W.__webglFramebuffer[Q][$],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else Te(W.__webglFramebuffer[Q],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);L(x)?D(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,$=te.length;Q<$;Q++){let pe=te[Q],Ie=n.get(pe),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ie.__webglTexture),he(N,pe),Te(W.__webglFramebuffer,R,pe,i.COLOR_ATTACHMENT0+Q,N,0),L(pe)&&D(N)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),he(Q,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)Te(W.__webglFramebuffer[$],R,x,i.COLOR_ATTACHMENT0,Q,$);else Te(W.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,Q,0);L(x)?D(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ee(R)}function z(R){let x=R.textures;for(let W=0,ae=x.length;W<ae;W++){let te=x[W];if(L(te)&&te.mipmapsAutoUpdate===!0){let de=C(R),_e=n.get(te).__webglTexture;t.bindTexture(de,_e),D(de),t.unbindTexture()}}}let ot=[];function Ve(R){if(R.samples>0){if(ie(R)===!1){let x=R.textures,W=R.width,ae=R.height,te=i.COLOR_BUFFER_BIT,de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(R),Q=x.length>1;if(Q)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let Ie=n.get(x[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,te,i.NEAREST),A===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ot.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let Ie=n.get(x[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&A){let x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ke(R){return Math.min(s.maxSamples,R.samples)}function ie(R){let x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function lt(R){let x=a.render.frame;d.get(R)!==x&&(d.set(R,x),R.update())}function Re(R,x){let W=R.colorSpace,ae=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ms&&W!==Wn&&(st.getTransfer(W)===ft?(ae!==Gt||te!==Nt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",W)),x}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(f.width=R.naturalWidth||R.width,f.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(f.width=R.displayWidth,f.height=R.displayHeight):(f.width=R.width,f.height=R.height),f}this.allocateTextureUnit=Ae,this.resetTextureUnits=V,this.getTextureUnits=ee,this.setTextureUnits=ne,this.setTexture2D=se,this.setTexture2DArray=re,this.setTexture3D=me,this.setTextureCube=Z,this.rebindTextures=Be,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ie,this.dispose=O}function b_(i,e){function t(n,s=Wn){let r,a=st.getTransfer(s);if(n===Nt)return i.UNSIGNED_BYTE;if(n===ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dl)return i.BYTE;if(n===ul)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===fa)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===gl)return i.RGB;if(n===Gt)return i.RGBA;if(n===Pn)return i.DEPTH_COMPONENT;if(n===Tn)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===ua)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===zs||n===Us||n===Fs||n===Os)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===ga||n===va||n===ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===xa||n===Pa||n===ya||n===Sa||n===Bs||n===Ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===xa)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ya)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bs)return r.COMPRESSED_RG11_EAC;if(n===Ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Ta||n===Ea||n===Ca||n===Ra||n===Ia||n===La||n===Na||n===ka||n===za||n===Ua||n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===Ha||n===Wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Va)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Xa||n===Vs||n===Ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ms(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:w_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",A=1,f=null,d=null,h=null,c=null,v=null,w=null,T=typeof XRWebGLBinding<"u",u=new Ol,g={},E=t.getContextAttributes(),L=null,D=null,C=[],m=[],l=new tt,_=null,p=null,b=new Bt;b.viewport=new mt;let S=new Bt;S.viewport=new mt;let M=[b,S],P=new la,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=C[J];return se===void 0&&(se=new Zi,C[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=C[J];return se===void 0&&(se=new Zi,C[J]=se),se.getGripSpace()},this.getHand=function(J){let se=C[J];return se===void 0&&(se=new Zi,C[J]=se),se.getHandSpace()};function H(J){let se=m.indexOf(J.inputSource);if(se===-1)return;let re=C[se];re!==void 0&&(re.update(J.inputSource,J.frame,f||a),re.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let J=0;J<C.length;J++){let se=m[J];se!==null&&(m[J]=null,C[J].disconnect(se))}I=null,O=null,u.reset();for(let J in g)delete g[J];if(e.setRenderTarget(L),v=null,c=null,h=null,s=null,D=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(l.width,l.height,!1),p!==null){let J=p.camera;J.fov=p.fov,J.zoom=p.zoom,J.updateProjectionMatrix(),p=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return c!==null?c:v},this.getBinding=function(){return h===null&&T&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),E.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(l),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,me=null,Z=null;E.depth&&(Z=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=E.stencil?Tn:Pn,me=E.stencil?Mi:pn);let q={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};h=this.getBinding(),c=h.createProjectionLayer(q),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),D=new Kt(c.textureWidth,c.textureHeight,{format:Gt,type:Nt,depthTexture:new Vn(c.textureWidth,c.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),D=new Kt(v.framebufferWidth,v.framebufferHeight,{format:Gt,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(A),f=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function B(J){for(let se=0;se<J.removed.length;se++){let re=J.removed[se],me=m.indexOf(re);me>=0&&(m[me]=null,C[me].disconnect(re))}for(let se=0;se<J.added.length;se++){let re=J.added[se],me=m.indexOf(re);if(me===-1){for(let q=0;q<C.length;q++)if(q>=m.length){m.push(re),me=q;break}else if(m[q]===null){m[q]=re,me=q;break}if(me===-1)break}let Z=C[me];Z&&Z.connect(re)}}function U(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let se=J.near,re=J.far;u.texture!==null&&(u.depthNear>0&&(se=u.depthNear),u.depthFar>0&&(re=u.depthFar)),P.near=S.near=b.near=se,P.far=S.far=b.far=re,(I!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,O=P.far),P.layers.mask=J.layers.mask|6,b.layers.mask=P.layers.mask&-5,S.layers.mask=P.layers.mask&-3;let me=J.parent,Z=P.cameras;U(P,me);for(let q=0;q<Z.length;q++)U(Z[q],me);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),p===null&&J.isPerspectiveCamera&&(p={camera:J,fov:J.fov,zoom:J.zoom}),V(J,P,me)};function V(J,se,re){re===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(re.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Hr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&v===null))return A},this.setFoveation=function(J){A=J,c!==null&&(c.fixedFoveation=J),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=J)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(P)},this.getCameraTexture=function(J){return g[J]};let ee=null;function ne(J,se){if(d=se.getViewerPose(f||a),w=se,d!==null){let re=d.views;v!==null&&(e.setRenderTargetFramebuffer(D,v.framebuffer),e.setRenderTarget(D));let me=!1;re.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let ce=0;ce<re.length;ce++){let he=re[ce],ye=null;if(v!==null)ye=v.getViewport(he);else{let Ce=h.getViewSubImage(c,he);ye=Ce.viewport,ce===0&&(e.setRenderTargetTextures(D,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(D))}let Me=M[ce];Me===void 0&&(Me=new Bt,Me.layers.enable(ce),Me.viewport=new mt,M[ce]=Me),Me.matrix.fromArray(he.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(he.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(ye.x,ye.y,ye.width,ye.height),ce===0&&(P.matrix.copy(Me.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(Me)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){h=n.getBinding();let ce=h.getDepthInformation(re[0]);ce&&ce.isValid&&ce.texture&&u.init(ce,s.renderState)}if(Z&&Z.includes("camera-access")&&T){e.state.unbindTexture(),h=n.getBinding();for(let ce=0;ce<re.length;ce++){let he=re[ce].camera;if(he){let ye=g[he];ye||(ye=new Ms,g[he]=ye);let Me=h.getCameraImage(he);ye.sourceTexture=Me}}}}for(let re=0;re<C.length;re++){let me=m[re],Z=C[re];me!==null&&Z!==void 0&&Z.update(me,se,f||a)}ee&&ee(J,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),w=null}let Ae=new QA;Ae.setAnimationLoop(ne),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}},P_=new pt,cf=new Ye;cf.set(-1,0,0,0,1,0,0,0,1);function y_(i,e){function t(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Ml(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,E,L,D){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),h(u,g)):g.isMeshPhongMaterial?(r(u,g),d(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),c(u,g),g.isMeshPhysicalMaterial&&v(u,g,D)):g.isMeshMatcapMaterial?(r(u,g),w(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),T(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?A(u,g,E,L):g.isSpriteMaterial?f(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,t(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===Wt&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,t(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===Wt&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,t(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,t(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let E=e.get(g),L=E.envMap,D=E.envMapRotation;L&&(u.envMap.value=L,u.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(D)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(cf),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function A(u,g,E,L){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*E,u.scale.value=L*.5,g.map&&(u.map.value=g.map,t(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function f(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function d(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function h(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function c(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function v(u,g,E){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,u.specularIntensityMapTransform))}function w(u,g){g.matcap&&(u.matcap.value=g.matcap)}function T(u,g){let E=e.get(g).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={};function a(E,L){let D=L.program;n.uniformBlockBinding(E,D,s[E.id])}function o(E,L){let D=s[E.id];D===void 0&&(w(E),D=A(E),s[E.id]=D,E.addEventListener("dispose",u));let C=L.program;n.updateUBOMapping(E,C);let m=e.render.frame;r[E.id]!==m&&(f(E),r[E.id]=m)}function A(E){let L=i.createBuffer(),D=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function f(E){let L=s[E.id],D=E.uniforms,C=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let m=0,l=D.length;m<l;m++){let _=D[m];if(Array.isArray(_))for(let p=0,b=_.length;p<b;p++)d(_[p],m,p,C);else d(_,m,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,L,D,C){if(c(E,L,D,C)===!0){let m=E.__offset,l=E.value;if(Array.isArray(l)){let _=0;for(let p=0;p<l.length;p++){let b=l[p],S=T(b,!0);h(b,E.__data,_),_+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(l,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,m,E.__data)}}function h(E,L,D){typeof E=="number"||typeof E=="boolean"?L[D]=E:E.isMatrix3?(L[D]=E.elements[0],L[D+1]=E.elements[1],L[D+2]=E.elements[2],L[D+3]=0,L[D+4]=E.elements[3],L[D+5]=E.elements[4],L[D+6]=E.elements[5],L[D+7]=0,L[D+8]=E.elements[6],L[D+9]=E.elements[7],L[D+10]=E.elements[8],L[D+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-D),D):E.toArray(L,D)}function c(E,L,D,C){let m=E.value,l=L+"_"+D;if(Array.isArray(m)){C[l]===void 0&&(C[l]=[]);let _=C[l],p=!1;for(let b=0;b<m.length;b++)v(m[b],_,b)===!0&&(p=!0);return p}return v(m,C,l)}function v(E,L,D){if(L[D]===void 0)return typeof E=="number"||typeof E=="boolean"?L[D]=E:ArrayBuffer.isView(E)?L[D]=E.slice():L[D]=E.clone(),!0;{let C=L[D];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return L[D]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(C.equals(E)===!1)return C.copy(E),!0}}return!1}function w(E){let L=E.uniforms,D=0,C=16;for(let l=0,_=L.length;l<_;l++){let p=Array.isArray(L[l])?L[l]:[L[l]];for(let b=0,S=p.length;b<S;b++){let M=p[b],P=Array.isArray(M.value)?M.value:[M.value],I=Array.isArray(L[l])||Array.isArray(M.value),O=D;for(let k=0,B=P.length;k<B;k++){let U=P[k],V=T(U,I),ee=D%C,ne=ee%V.boundary,Ae=ee+ne;D+=ne,Ae!==0&&C-Ae<V.storage&&(D+=C-Ae),k===0&&(O=D),D+=V.storage}let H=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new H((D-O)/Float32Array.BYTES_PER_ELEMENT),M.__offset=O}}let m=D%C;return m>0&&(D+=C-m),E.__size=D,E.__cache={},this}function T(E,L){let D={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(D.boundary=4,D.storage=4):E.isVector2?(D.boundary=8,D.storage=8):E.isVector3||E.isColor?(D.boundary=16,D.storage=12):E.isVector4?(D.boundary=16,D.storage=16):E.isMatrix3?(D.boundary=16,D.storage=48):E.isMatrix4?(D.boundary=16,D.storage=64):E.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(D.boundary=16,D.storage=E.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function u(E){let L=E.target;L.removeEventListener("dispose",u),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function g(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:g}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function D_(){return En===null&&(En=new qn(M_,16,16,ii,mn),En.name="DFG_LUT",En.minFilter=Vt,En.magFilter=Vt,En.wrapS=wn,En.wrapT=wn,En.generateMipmaps=!1,En.needsUpdate=!0),En}var is=class{constructor(e={}){let{canvas:t=PA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:v=Nt}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=a;let T=v,u=new Set([ma,pa,ua]),g=new Set([Nt,pn,ts,Mi,ha,da]),E=new Uint32Array(4),L=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,m=null,l=[],_=[],p=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,S=!1,M=null,P=null,I=null,O=null;this._outputColorSpace=bt;let H=0,k=0,B=null,U=-1,V=null,ee=new mt,ne=new mt,Ae=null,J=new je(0),se=0,re=t.width,me=t.height,Z=1,q=null,we=null,ce=new mt(0,0,re,me),he=new mt(0,0,re,me),ye=!1,Me=new Zn,Ce=new Yr,ze=!1,Qe=!1,Te=new pt,nt=new X,ue=new mt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function $e(){return B===null?Z:1}let z=n;function ot(y,F){return t.getContext(y,F)}let Ve,Ke,ie,lt,Re,Fe,R,x,W,ae,te,de,_e,Q,$,pe,Ie,N,K,oe,fe,be,xe;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),z===null){let F="webgl2";if(z=ot(F,y),z===null)throw ot(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(y){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),He("WebGLRenderer: "+y.message),y}function We(){Ve=new Fp(z),Ve.init(),fe=new b_(z,Ve),Ke=new Dp(z,Ve,e,fe),ie=new g_(z,Ve),Ke.reversedDepthBuffer&&c&&ie.buffers.depth.setReversed(!0),P=z.createFramebuffer(),I=z.createFramebuffer(),O=z.createFramebuffer(),lt=new Vp(z),Re=new s_,Fe=new v_(z,Ve,ie,Re,Ke,fe,lt),R=new Up(b),x=new Bh(z),be=new Sp(z,x),W=new Op(z,x,lt,be),ae=new Wp(z,W,x,be,lt),N=new Hp(z,Ke,Fe),$=new Tp(Re),te=new i_(b,R,Ve,Ke,be,$),de=new y_(b,Re),_e=new a_,Q=new h_(Ve),Ie=new yp(b,R,ie,ae,w,A),pe=new __(b,ae,Ke),xe=new S_(z,lt,Ke,ie),K=new Mp(z,Ve,lt),oe=new Bp(z,Ve,lt),lt.programs=te.programs,b.capabilities=Ke,b.extensions=Ve,b.properties=Re,b.renderLists=_e,b.shadowMap=pe,b.state=ie,b.info=lt}T!==Nt&&(p=new Xp(T,t.width,t.height,o,s,r));let le=new Bl(b,z);this.xr=le,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=Ve.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ve.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(y){y===void 0||y===Z||(Z=y,this.setSize(re,me,!1))},this.getSize=function(y){return y.set(re,me)},this.setSize=function(y,F,j=!0){if(le.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}re=y,me=F,t.width=Math.floor(y*Z),t.height=Math.floor(F*Z),j===!0&&(t.style.width=y+"px",t.style.height=F+"px"),p!==null&&p.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(re*Z,me*Z).floor()},this.setDrawingBufferSize=function(y,F,j){re=y,me=F,Z=j,t.width=Math.floor(y*j),t.height=Math.floor(F*j),p!==null&&p.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(T===Nt){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}p.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(ce)},this.setViewport=function(y,F,j,G){y.isVector4?ce.set(y.x,y.y,y.z,y.w):ce.set(y,F,j,G),ie.viewport(ee.copy(ce).multiplyScalar($e()).round())},this.getScissor=function(y){return y.copy(he)},this.setScissor=function(y,F,j,G){y.isVector4?he.set(y.x,y.y,y.z,y.w):he.set(y,F,j,G),ie.scissor(ne.copy(he).multiplyScalar($e()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(y){ie.setScissorTest(ye=y)},this.setOpaqueSort=function(y){q=y},this.setTransparentSort=function(y){we=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,j=!0){let G=0;if(y){let Y=!1;if(B!==null){let ge=B.texture.format;Y=u.has(ge)}if(Y){let ge=B.texture.type,Le=g.has(ge),ve=Ie.getClearColor(),De=Ie.getClearAlpha(),Oe=ve.r,Ge=ve.g,it=ve.b;Le?(E[0]=Oe,E[1]=Ge,E[2]=it,E[3]=De,z.clearBufferuiv(z.COLOR,0,E)):(L[0]=Oe,L[1]=Ge,L[2]=it,L[3]=De,z.clearBufferiv(z.COLOR,0,L))}else G|=z.COLOR_BUFFER_BIT}F&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),M=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),p!==null&&p.dispose(),Ie.dispose(),_e.dispose(),Q.dispose(),Fe.dispose(),Re.dispose(),R.dispose(),ae.dispose(),W.dispose(),be.dispose(),xe.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",$l),le.removeEventListener("sessionend",ec),ai.stop()};function Je(y){y.preventDefault(),yl("WebGLRenderer: Context Lost."),S=!0}function Ue(){yl("WebGLRenderer: Context Restored."),S=!1;let y=lt.autoReset,F=pe.enabled,j=pe.autoUpdate,G=pe.needsUpdate,Y=pe.type;We(),lt.autoReset=y,pe.enabled=F,pe.autoUpdate=j,pe.needsUpdate=G,pe.type=Y}function Pe(y){He("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qe(y){let F=y.target;F.removeEventListener("dispose",qe),xt(F)}function xt(y){on(y),Re.remove(y)}function on(y){let F=Re.get(y).programs;F!==void 0&&(F.forEach(function(j){te.releaseProgram(j)}),(y.isShaderMaterial||y.isNodeMaterial)&&te.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,j,G,Y,ge){F===null&&(F=Ee);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=Jf(y,F,j,G,Y);ie.setMaterial(G,Le);let De=j.index,Oe=1;if(G.wireframe===!0){if(De=W.getWireframeAttribute(j),De===void 0)return;Oe=2}let Ge=j.drawRange,it=j.attributes.position,ke=Ge.start*Oe,et=(Ge.start+Ge.count)*Oe;ge!==null&&(ke=Math.max(ke,ge.start*Oe),et=Math.min(et,(ge.start+ge.count)*Oe)),De!==null?(ke=Math.max(ke,0),et=Math.min(et,De.count)):it!=null&&(ke=Math.max(ke,0),et=Math.min(et,it.count));let vt=et-ke;if(vt<0||vt===1/0)return;be.setup(Y,G,ve,j,De);let ut,dt=K;if(De!==null&&(ut=x.get(De),dt=oe,dt.setIndex(ut)),Y.isMesh)G.wireframe===!0?(ie.setLineWidth(G.wireframeLinewidth*$e()),dt.setMode(z.LINES)):dt.setMode(z.TRIANGLES);else if(Y.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),ie.setLineWidth(Ct*$e()),Y.isLineSegments?dt.setMode(z.LINES):Y.isLineLoop?dt.setMode(z.LINE_LOOP):dt.setMode(z.LINE_STRIP)}else Y.isPoints?dt.setMode(z.POINTS):Y.isSprite&&dt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ct=Y._multiDrawStarts,Ne=Y._multiDrawCounts,Ot=Y._multiDrawCount,At=De?x.get(De).bytesPerElement:1,oi=Re.get(G).currentProgram.getUniforms();for(let Rt=0;Rt<Ot;Rt++)oi.setValue(z,"_gl_DrawID",Rt),dt.render(Ct[Rt]/At,Ne[Rt])}else if(Y.isInstancedMesh)dt.renderInstances(ke,vt,Y.count);else if(j.isInstancedBufferGeometry){let Ct=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ne=Math.min(j.instanceCount,Ct);dt.renderInstances(ke,vt,Ne)}else dt.render(ke,vt)};function Ql(y,F,j,G){M!==null&&y.isNodeMaterial&&M.setObject(G,y),ze===!0&&$.setState(y,j,!1),y.transparent===!0&&y.side===sn&&y.forceSinglePass===!1?(y.side=Wt,y.needsUpdate=!0,cs(y,F,G),y.side=ti,y.needsUpdate=!0,cs(y,F,G),y.side=sn):cs(y,F,G)}this.compile=function(y,F,j=null){j===null&&(j=y),M!==null&&M.renderStart(y,F,j),m=Q.get(j),m.init(F),_.push(m),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),y!==j&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(),M!==null&&M.updateLights(m.state.lightsArray),Qe=this.localClippingEnabled,ze=$.init(this.clippingPlanes,Qe),ze===!0&&$.setGlobalState(this.clippingPlanes,F),M!==null&&pe.render(m.state.shadowsArray,j,F);let G=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Le=0;Le<ge.length;Le++){let ve=ge[Le];Ql(ve,j,F,Y),G.add(ve)}else Ql(ge,j,F,Y),G.add(ge)}),m=_.pop(),M!==null&&M.renderEnd(),G},this.compileAsync=function(y,F,j=null){let G=this.compile(y,F,j);return new Promise(Y=>{function ge(){if(G.forEach(function(Le){let De=Re.get(Le).currentProgram;(De===void 0||De.isReady())&&G.delete(Le)}),G.size===0){Y(y);return}setTimeout(ge,10)}Ve.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let uo=null;function Xf(y){uo&&uo(y)}function $l(){ai.stop()}function ec(){ai.start()}let ai=new QA;ai.setAnimationLoop(Xf),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(y){uo=y,le.setAnimationLoop(y),y===null?ai.stop():ai.start()},le.addEventListener("sessionstart",$l),le.addEventListener("sessionend",ec),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;M!==null&&M.renderStart(y,F);let j=le.enabled===!0&&le.isPresenting===!0,G=p!==null&&(B===null||j)&&p.begin(b,B);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(p===null||p.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,F,B),m=Q.get(y,_.length),m.init(F),m.state.textureUnits=Fe.getTextureUnits(),_.push(m),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ce.setFromArrayCamera(F):Me.setFromProjectionMatrix(Te,nn,F.reversedDepth),Qe=this.localClippingEnabled,ze=$.init(this.clippingPlanes,Qe),C=_e.get(y,l.length),C.init(),l.push(C),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Le=b.xr.getDepthSensingMesh();Le!==null&&po(Le,F,-1/0,b.sortObjects)}po(y,F,0,b.sortObjects),C.finish(),M!==null&&M.updateLights(m.state.lightsArray),b.sortObjects===!0&&C.sort(q,we),Be=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Be&&Ie.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),ze===!0&&$.beginShadows();let Y=m.state.shadowsArray;if(pe.render(Y,y,F),ze===!0&&$.endShadows(),(G&&p.hasRenderPass())===!1){let Le=C.opaque,ve=C.transmissive;if(m.setupLights(),F.isArrayCamera){let De=F.cameras;if(ve.length>0)for(let Oe=0,Ge=De.length;Oe<Ge;Oe++){let it=De[Oe];nc(Le,ve,y,it)}Be&&Ie.render(y);for(let Oe=0,Ge=De.length;Oe<Ge;Oe++){let it=De[Oe];tc(C,y,it,it.viewport)}}else ve.length>0&&nc(Le,ve,y,F),Be&&Ie.render(y),tc(C,y,F)}B!==null&&k===0&&(Fe.updateMultisampleRenderTarget(B),Fe.updateRenderTargetMipmap(B)),G&&p.end(b),y.isScene===!0&&y.onAfterRender(b,y,F),be.resetDefaultState(),U=-1,V=null,_.pop(),_.length>0?(m=_[_.length-1],Fe.setTextureUnits(m.state.textureUnits),ze===!0&&$.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,l.pop(),l.length>0?C=l[l.length-1]:C=null,M!==null&&M.renderEnd()};function po(y,F,j,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){let Le=F.isArrayCamera?Ce:Me;if(!y.frustumCulled||y.intersectsFrustum(Le)){G&&ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Te);let ve=ae.update(y),De=y.material;De.visible&&C.push(y,ve,De,j,ue.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Le=F.isArrayCamera?Ce:Me;if(!y.frustumCulled||y.intersectsFrustum(Le)){let ve=ae.update(y),De=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ue.copy(y.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ue.copy(ve.boundingSphere.center)),ue.applyMatrix4(y.matrixWorld).applyMatrix4(Te)),Array.isArray(De)){let Oe=ve.groups;for(let Ge=0,it=Oe.length;Ge<it;Ge++){let ke=Oe[Ge],et=De[ke.materialIndex];et&&et.visible&&C.push(y,ve,et,j,ue.z,ke,F)}}else De.visible&&C.push(y,ve,De,j,ue.z,null,F)}}}let ge=y.children;for(let Le=0,ve=ge.length;Le<ve;Le++)po(ge[Le],F,j,G)}function tc(y,F,j,G){let{opaque:Y,transmissive:ge,transparent:Le}=y;m.setupLightsView(j),ze===!0&&$.setGlobalState(b.clippingPlanes,j),G&&ie.viewport(ee.copy(G)),Y.length>0&&er(Y,F,j),ge.length>0&&er(ge,F,j),Le.length>0&&er(Le,F,j),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function nc(y,F,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[G.id]===void 0){let ke=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[G.id]=new Kt(1,1,{generateMipmaps:!0,type:ke?mn:Nt,minFilter:en,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ge=m.state.transmissionRenderTarget[G.id],Le=G.viewport||ee;ge.setSize(Le.z*b.transmissionResolutionScale,Le.w*b.transmissionResolutionScale);let ve=b.getRenderTarget(),De=b.getActiveCubeFace(),Oe=b.getActiveMipmapLevel();b.setRenderTarget(ge),b.getClearColor(J),se=b.getClearAlpha(),se<1&&b.setClearColor(16777215,.5),b.clear(),Be&&Ie.render(j);let Ge=b.toneMapping;b.toneMapping=Dn;let it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),ze===!0&&$.setGlobalState(b.clippingPlanes,G),er(y,j,G),Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let et=0,vt=F.length;et<vt;et++){let ut=F[et],{object:dt,geometry:Ct,material:Ne,group:Ot}=ut;if(Ne.side===sn&&dt.layers.test(G.layers)){let At=Ne.side;Ne.side=Wt,Ne.needsUpdate=!0,ic(dt,j,G,Ct,Ne,Ot),Ne.side=At,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge))}b.setRenderTarget(ve,De,Oe),b.setClearColor(J,se),it!==void 0&&(G.viewport=it),b.toneMapping=Ge}function er(y,F,j){let G=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,ge=y.length;Y<ge;Y++){let Le=y[Y],{object:ve,geometry:De,group:Oe}=Le,Ge=Le.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),ve.layers.test(j.layers)&&ic(ve,F,j,De,Ge,Oe)}}function ic(y,F,j,G,Y,ge){M!==null&&Y.isNodeMaterial&&M.setObject(y,Y),y.onBeforeRender(b,F,j,G,Y,ge),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(b,F,j,G,y,ge),Y.transparent===!0&&Y.side===sn&&Y.forceSinglePass===!1?(Y.side=Wt,Y.needsUpdate=!0,b.renderBufferDirect(j,F,G,Y,y,ge),Y.side=ti,Y.needsUpdate=!0,b.renderBufferDirect(j,F,G,Y,y,ge),Y.side=sn):b.renderBufferDirect(j,F,G,Y,y,ge),y.onAfterRender(b,F,j,G,Y,ge)}function sc(y){let F=0;for(let j of y)j.texture!==null&&F++;return F}function cs(y,F,j){F.isScene!==!0&&(F=Ee);let G=Re.get(y),Y=m.state.lights,ge=m.state.shadowsArray,Le=Y.state.version,ve=te.getParameters(y,Y.state,ge,F,j,m.state.lightProbeGridArray),De=te.getProgramCacheKey(ve),Oe=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Ge=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=R.get(y.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",qe),Oe=new Map,G.programs=Oe,G.programVariants=new Map);let it=Oe.get(De);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===Le)return ac(y,ve),it}else ve.uniforms=te.getUniforms(y),M!==null&&y.isNodeMaterial&&M.build(y,j,ve),y.onBeforeCompile(ve,b),it=te.acquireProgram(ve,De),Oe.set(De,it),G.uniforms=ve.uniforms;let ke=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ke.clippingPlanes=$.uniform),ac(y,ve),G.needsLights=qf(y),G.lightsStateVersion=Le,G.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.sunLights.value=Y.state.sun,ke.sunLightShadows.value=Y.state.sunShadow,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.sunShadowMatrix.value=Y.state.sunShadowMatrix,ke.sunShadowCascade.value=Y.state.sunShadowCascade,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=sc(m.state.lightProbeGridArray),G.currentProgram=it,G.uniformsList=null,it}function Yf(y,F,j,G,Y){let ge=Re.get(y),Le=ge.currentProgram.id+","+G+","+Y,ve=ge.programVariants.get(Le);return ve===void 0?(ve=cs(y,F,j),ge.programVariants.set(Le,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=Y),ve}function rc(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=ns.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function ac(y,F){let j=Re.get(y);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Jf(y,F,j,G,Y){F.isScene!==!0&&(F=Ee),Fe.resetTextureUnits();let ge=F.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,ve=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:st.workingColorSpace,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=R.get(G.envMap||Le,De),Ge=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,vt=!!j.morphAttributes.color,ut=Dn;G.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ut=b.toneMapping);let dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ct=dt!==void 0?dt.length:0,Ne=Re.get(G),Ot=m.state.lights;if(ze===!0&&(Qe===!0||y!==V)){let _t=y===V&&G.id===U;$.setState(G,y,_t)}let At=!1,oi=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Ot.state.version||Y.isBatchedMesh&&Ne.batching===!1||!Y.isBatchedMesh&&Ne.batching===!0||Y.isBatchedMesh&&Ne.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ne.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ne.instancing===!1||!Y.isInstancedMesh&&Ne.instancing===!0||Y.isSkinnedMesh&&Ne.skinning===!1||!Y.isSkinnedMesh&&Ne.skinning===!0||Y.isInstancedMesh&&Ne.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ne.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ne.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ne.instancingMorph===!1&&Y.morphTexture!==null||Ne.envMap!==Oe||G.fog===!0&&Ne.fog!==ge||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==$.numPlanes||Ne.numIntersection!==$.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==it||Ne.morphTargets!==ke||Ne.morphNormals!==et||Ne.morphColors!==vt||Ne.morphTargetsCount!==Ct||Ne.numLightProbeGrids!==sc(m.state.lightProbeGridArray)?At=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==ut)&&(oi=!0):(At=!0,Ne.__version=G.version);let Rt=Ne.currentProgram;(At===!0||oi===!0)&&(Rt=oi===!0?Yf(G,F,Y,ve,ut):cs(G,F,Y),M&&G.isNodeMaterial&&M.onUpdateProgram(G,Rt,Ne));let tr=!1,Gn=!1,li=!1,ct=Rt.getUniforms(),Dt=Ne.uniforms;if(ie.useProgram(Rt.program)&&(tr=!0,Gn=!0,li=!0),G.id!==U&&(U=G.id,Gn=!0),tr||V!==y){ie.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ct.setValue(z,"projectionMatrix",y.projectionMatrix),ct.setValue(z,"viewMatrix",y.matrixWorldInverse);let yt=ct.map.cameraPosition;yt!==void 0&&yt.setValue(z,nt.setFromMatrixPosition(y.matrixWorld)),Ke.logarithmicDepthBuffer&&ct.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),V!==y&&(V=y,Gn=!0,li=!0)}if(Ne.needsLights&&(Ot.state.sunShadowMap.length>0&&ct.setValue(z,"sunShadowMap",Ot.state.sunShadowMap,Fe),Ot.state.directionalShadowMap.length>0&&ct.setValue(z,"directionalShadowMap",Ot.state.directionalShadowMap,Fe),Ot.state.spotShadowMap.length>0&&ct.setValue(z,"spotShadowMap",Ot.state.spotShadowMap,Fe),Ot.state.pointShadowMap.length>0&&ct.setValue(z,"pointShadowMap",Ot.state.pointShadowMap,Fe)),Y.isSkinnedMesh){ct.setOptional(z,Y,"bindMatrix"),ct.setOptional(z,Y,"bindMatrixInverse");let _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),ct.setValue(z,"boneTexture",_t.boneTexture,Fe))}Y.isBatchedMesh&&(ct.setOptional(z,Y,"batchingTexture"),ct.setValue(z,"batchingTexture",Y._matricesTexture,Fe),ct.setOptional(z,Y,"batchingIdTexture"),ct.setValue(z,"batchingIdTexture",Y._indirectTexture,Fe),ct.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ct.setValue(z,"batchingColorTexture",Y._colorsTexture,Fe));let ln=j.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&N.update(Y,j,Rt),(Gn||Ne.receiveShadow!==Y.receiveShadow)&&(Ne.receiveShadow=Y.receiveShadow,ct.setValue(z,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Dt.envMapIntensity.value=F.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=D_()),Gn){if(ct.setValue(z,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights&&jf(Dt,li),ge&&G.fog===!0&&de.refreshFogUniforms(Dt,ge),de.refreshMaterialUniforms(Dt,G,Z,me,m.state.transmissionRenderTarget[y.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let _t=D,yt=0;for(let _n of m.state.lightProbeGridArray)_n.texture!==null&&(_t.textures[yt]=_n.texture,_t.min[yt]=_n.boundingBox.min,_t.max[yt]=_n.boundingBox.max,_t.resolution[yt]=_n.resolution,_t.intensity[yt]=_n.intensity,yt++);for(let _n in _t)_t[_n].length=yt;Dt.probesSH.value=_t.textures,Dt.probesMin.value=_t.min,Dt.probesMax.value=_t.max,Dt.probesResolution.value=_t.resolution,Dt.probesIntensity.value=_t.intensity}ns.upload(z,rc(Ne),Dt,Fe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ns.upload(z,rc(Ne),Dt,Fe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(z,"center",Y.center),ct.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ct.setValue(z,"normalMatrix",Y.normalMatrix),ct.setValue(z,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){let _t=G.uniformsGroups;for(let yt=0,_n=_t.length;yt<_n;yt++){let lc=_t[yt];xe.update(lc,Rt),xe.bind(lc,Rt)}}return Rt}function jf(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function qf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(y,F,j){let G=Re.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Re.get(y.texture).__webglTexture=F,Re.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let j=Re.get(y);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,j=0){B=y,H=F,k=j;let G=null,Y=!1,ge=!1;if(y){let ve=Re.get(y);if(ve.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(z.FRAMEBUFFER,ve.__webglFramebuffer),ee.copy(y.viewport),ne.copy(y.scissor),Ae=y.scissorTest,ie.viewport(ee),ie.scissor(ne),ie.setScissorTest(Ae),U=-1;return}else if(ve.__webglFramebuffer===void 0)Fe.setupRenderTarget(y);else if(ve.__hasExternalTextures)Fe.rebindTextures(y,Re.get(y.texture).__webglTexture,Re.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ge=y.depthTexture;if(ve.__boundDepthTexture!==Ge){if(Ge!==null&&Re.has(Ge)&&(y.width!==Ge.image.width||y.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(y)}}let De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ge=!0);let Oe=Re.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?G=Oe[F][j]:G=Oe[F],Y=!0):y.samples>0&&Fe.useMultisampledRTT(y)===!1?G=Re.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[j]:G=Oe,ee.copy(y.viewport),ne.copy(y.scissor),Ae=y.scissorTest}else ee.copy(ce).multiplyScalar(Z).round(),ne.copy(he).multiplyScalar(Z).round(),Ae=ye;if(j!==0&&(G=P),ie.bindFramebuffer(z.FRAMEBUFFER,G)&&ie.drawBuffers(y,G),ie.viewport(ee),ie.scissor(ne),ie.setScissorTest(Ae),Y){let ve=Re.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,j)}else if(ge){let ve=F;for(let De=0;De<y.textures.length;De++){let Oe=Re.get(y.textures[De]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+De,Oe.__webglTexture,j,ve)}}else if(y!==null&&j!==0){let ve=Re.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,j)}U=-1};function oc(y){let F=Re.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=Ke.textureFormatReadable(y.format),F.__typeReadable=Ke.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,j,G,Y,ge,Le,ve=0){if(!(y&&y.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Re.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),Array.isArray(De)&&(De=De[0]),De){let Oe=ie.getBoundFramebuffer(z.READ_FRAMEBUFFER);ie.bindFramebuffer(z.READ_FRAMEBUFFER,De);try{let Ge=y.textures[ve],it=Ge.format,ke=Ge.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let et=oc(Ge);if(et.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&j>=0&&j<=y.height-Y&&z.readPixels(F,j,G,Y,fe.convert(it),fe.convert(ke),ge)}finally{ie.bindFramebuffer(z.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,F,j,G,Y,ge,Le,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Re.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),Array.isArray(De)&&(De=De[0]),De)if(F>=0&&F<=y.width-G&&j>=0&&j<=y.height-Y){let Oe=ie.getBoundFramebuffer(z.READ_FRAMEBUFFER);ie.bindFramebuffer(z.READ_FRAMEBUFFER,De);let Ge=y.textures[ve],it=Ge.format,ke=Ge.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ve);let et=oc(Ge);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,vt),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(F,j,G,Y,fe.convert(it),fe.convert(ke),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(z.READ_FRAMEBUFFER,Oe);let ut=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await SA(z,ut,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(vt),z.deleteSync(ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,j=0){let G=Math.pow(2,-j),Y=Math.floor(y.image.width*G),ge=Math.floor(y.image.height*G),Le=F!==null?F.x:0,ve=F!==null?F.y:0;Fe.setTexture2D(y,0),ie.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Le,ve,Y,ge),ie.unbindTexture()},this.copyTextureToTexture=function(y,F,j=null,G=null,Y=0,ge=0){let Le,ve,De,Oe,Ge,it,ke,et,vt,ut=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(j!==null)Le=j.max.x-j.min.x,ve=j.max.y-j.min.y,De=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,Ge=j.min.y,it=j.isBox3?j.min.z:0;else{let ct=Math.pow(2,-Y);Le=Math.floor(y.width*ct),ve=Math.floor(y.height*ct),y.isDataArrayTexture?De=ut.depth:y.isData3DTexture?De=Math.floor(ut.depth*ct):De=1,Oe=0,Ge=0,it=0}G!==null?(ke=G.x,et=G.y,vt=G.z):(ke=0,et=0,vt=0);let dt=fe.convert(F.format),Ct=fe.convert(F.type),Ne;F.isData3DTexture?(Fe.setTexture3D(F,0),Ne=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Fe.setTexture2DArray(F,0),Ne=z.TEXTURE_2D_ARRAY):(Fe.setTexture2D(F,0),Ne=z.TEXTURE_2D),ie.activeTexture(z.TEXTURE0),ie.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ie.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ie.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Ot=ie.getParameter(z.UNPACK_ROW_LENGTH),At=ie.getParameter(z.UNPACK_IMAGE_HEIGHT),oi=ie.getParameter(z.UNPACK_SKIP_PIXELS),Rt=ie.getParameter(z.UNPACK_SKIP_ROWS),tr=ie.getParameter(z.UNPACK_SKIP_IMAGES);ie.pixelStorei(z.UNPACK_ROW_LENGTH,ut.width),ie.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut.height),ie.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),ie.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),ie.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let Gn=y.isDataArrayTexture||y.isData3DTexture,li=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let ct=Re.get(y),Dt=Re.get(F),ln=Re.get(ct.__renderTarget),_t=Re.get(Dt.__renderTarget);ie.bindFramebuffer(z.READ_FRAMEBUFFER,ln.__webglFramebuffer),ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let yt=0;yt<De;yt++)Gn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.get(y).__webglTexture,Y,it+yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,ge,vt+yt)),z.blitFramebuffer(Oe,Ge,Oe+Le,Ge+ve,ke,et,ke+Le,et+ve,z.DEPTH_BUFFER_BIT,z.NEAREST);ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||Re.has(y)){let ct=Re.get(y),Dt=Re.get(F);ie.bindFramebuffer(z.READ_FRAMEBUFFER,I),ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let ln=0;ln<De;ln++)Gn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.__webglTexture,Y,it+ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,Y),li?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.__webglTexture,ge,vt+ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,ge),Y!==0?z.blitFramebuffer(Oe,Ge,Oe+Le,Ge+ve,ke,et,ke+Le,et+ve,z.COLOR_BUFFER_BIT,z.NEAREST):li?z.copyTexSubImage3D(Ne,ge,ke,et,vt+ln,Oe,Ge,Le,ve):z.copyTexSubImage2D(Ne,ge,ke,et,Oe,Ge,Le,ve);ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else li?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(Ne,ge,ke,et,vt,Le,ve,De,dt,Ct,ut.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,ge,ke,et,vt,ut.width,ut.height,De,dt,ut.data):z.texSubImage3D(Ne,ge,ke,et,vt,Le,ve,De,dt,Ct,ut):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,ke,et,Le,ve,dt,Ct,ut.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,ke,et,ut.width,ut.height,dt,ut.data):z.texSubImage2D(z.TEXTURE_2D,ge,ke,et,Le,ve,dt,Ct,ut);ie.pixelStorei(z.UNPACK_ROW_LENGTH,Ot),ie.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),ie.pixelStorei(z.UNPACK_SKIP_PIXELS,oi),ie.pixelStorei(z.UNPACK_SKIP_ROWS,Rt),ie.pixelStorei(z.UNPACK_SKIP_IMAGES,tr),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),ie.unbindTexture()},this.initRenderTarget=function(y){Re.get(y).__webglFramebuffer===void 0&&Fe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Fe.setTextureCube(y,0):y.isData3DTexture?Fe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Fe.setTexture2DArray(y,0):Fe.setTexture2D(y,0),ie.unbindTexture()},this.resetState=function(){H=0,k=0,B=null,ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Vl(i,e,t){return i[1]*e*t+(t-1-i[2])*e+i[0]+1}function Hl(i){let e=i[3],t=i[4].split("+"),n=/(_stairs|_door|_trapdoor|_button|_gate|_sign|furnace|chest|ladder|piston|observer|dispenser|dropper|bed)$/.test(e),s=t.find(d=>["left","right","back","front"].includes(d))||null,r=t.find(d=>["top","bottom","upper","lower","double"].includes(d))||null,a=e.endsWith("_door"),o=a?t.includes("hinge_left")?"left":t.includes("hinge_right")?"right":"unknown":null,A=a||e.endsWith("trapdoor")?t.includes("open")?!0:t.includes("closed")?!1:null:null,f={left:"\u2190",right:"\u2192",front:"\u2193",back:"\u2191"}[s]||(n?"?":"");return{direction:s,directionRole:e.endsWith("_stairs")?"ascent":a?"front":n?"facing":null,arrow:f,half:r,hinge:o,open:A,needsCheck:i[6]!=="checked"||n&&!s||o==="unknown"||a&&A===null}}var Wl={smooth_quartz:"e6e9e8",gray_concrete:"454f5b",smooth_quartz_slab:"edf0ee",smooth_quartz_stairs:"dce4e6",andesite_slab:"929fa7",gray_stained_glass_pane:"90b4c6",cyan_stained_glass:"4dcad5",polished_deepslate_wall:"566371",brown_wool:"945635",cyan_concrete:"14afc6",black_stained_glass_pane:"506b7e",stone_slab:"afbcc0",black_carpet:"212934",polished_granite:"a5705c",acacia_trapdoor:"bf6536",lantern:"ffb544",gray_wool:"717b83",iron_trapdoor:"d3dadd",white_carpet:"ffffff",sea_lantern:"fff2ac",dark_oak_trapdoor:"573622",dark_oak_door:"845130",polished_andesite:"a4abad",gray_carpet:"737988",cyan_carpet:"229fa6",light_gray_carpet:"afb1b6",black_wool:"232631",water:"1ba9de",red_carpet:"db5751",grass_block:"82ae4c",flower_pot:"b76845",orange_tulip:"ff951e",red_tulip:"fa3529",white_tulip:"fffde7",poppy:"eb3232",dandelion:"ffdc26",black_stained_glass:"4b4c51",mangrove_trapdoor:"ae4336",oak_leaves:"6da330",cherry_leaves:"e7a5af",iron_bars:"bdbdc0",ladder:"b88853",chest:"ae6835",pale_oak_slab:"e8dfd9",pale_oak_stairs:"e8dfd9",azure_bluet:"f6edcd",stone:"7e7e7e",stone_bricks:"9a9ca2",cobblestone:"6a6c68",smooth_stone:"9e9e9e",deepslate_tiles:"4a4b51",deepslate_bricks:"505157",cobbled_deepslate:"4d4d50",polished_deepslate:"484849",blackstone:"2a2328",oak_planks:"a2824e",spruce_planks:"87643b",birch_planks:"c0af79",acacia_planks:"a85a32",dark_oak_planks:"422b14",cherry_planks:"e2b2ac",bamboo_planks:"c1ad50",end_stone:"dbde9e",stripped_oak_log:"b19056",stripped_spruce_log:"91703f",stripped_dark_oak_log:"5f452a",stripped_birch_log:"c4b076",oak_log:"6d5532",spruce_log:"4a3218",stripped_spruce_wood:"91703f",barrel:"86643a",bricks:"966153",mud_bricks:"96694b",terracotta:"985e43",white_concrete:"cfd5d6",white_wool:"e9ecec",polished_diorite:"c0c1c2",light_gray_concrete:"7d7d73",black_concrete:"080a0f",brown_concrete:"603b1f",red_wool:"a02722",red_concrete:"8e2020",yellow_concrete:"f0af15",hay_block:"a58b0c",blue_concrete:"2c2e8f",light_blue_concrete:"2389c6",green_concrete:"495b24",sandstone:"dfd6aa",sand:"dbcfa3",gravel:"837f7e",dirt:"866043",dirt_path:"947941",prismarine:"639c97",lime_wool:"7cb518",light_gray_wool:"b9bbb8",stripped_birch_wood:"d9c795",stripped_oak_wood:"b19056",lightning_rod:"c46d54",jungle_slab:"a07351",mushroom_stem:"e4dbc9",mangrove_log:"5d3128",dead_brain_coral_block:"8d8179",dark_oak_fence:"4e341d",dark_oak_fence_gate:"4e341d",note_block:"5d3a28",brown_banner:"a35a2b",black_banner:"2a2326",red_banner:"b52d27",orange_banner:"f39a2b",snow:"f7fbfb",ochre_froglight:"f8e9b0",shroomlight:"f29a4a",birch_leaves:"6f8f4a",jungle_planks:"a07351",mangrove_planks:"763531",lectern:"ae8a53",bookshelf:"8a6a43",crafting_table:"7d5a38",loom:"9a7a55",mossy_cobblestone:"6b7a5c",mossy_stone_bricks:"737a69",andesite:"888889",diorite:"bdbcbd",tuff:"6c6d66",polished_tuff:"626864",tuff_bricks:"62675f",red_terracotta:"8f3d2f",brown_terracotta:"4d3324",white_terracotta:"d2b2a1",packed_mud:"8e6b50",smooth_sandstone:"e0d6aa",cut_sandstone:"dacfa0",birch_log:"d8d7d2",jungle_log:"554419",acacia_log:"676157",dark_oak_log:"3c2f1a",cherry_log:"371f2b",stripped_cherry_log:"d79299",stripped_jungle_log:"ab8555",stripped_acacia_log:"b0603c",stripped_mangrove_log:"783730",spruce_leaves:"3f6340",azalea_leaves:"5a7431",jungle_leaves:"4d8a24",lime_carpet:"70b919",composter:"704a20",smoker:"6b6a67",furnace:"6e6e6e",anvil:"484848",coarse_dirt:"77553b",podzol:"7d5b3e",redstone_lamp:"ffcf87",moss_block:"596d2d",farmland:"815535",water_cauldron:"4a494a",calcite:"dfe0dc",quartz_block:"ebe5de",quartz_pillar:"ebe6e0",scaffolding:"aa844a"},T_=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|trapdoor|door|pressure_plate|button|sign|wood)$/,"");if(e!==i)return[e,e+"s",e+"_planks",e+"_log",e+"_block"].find(t=>Wl[t])},js=i=>"#"+(({warped_planks:"308781",cyan_glazed_terracotta:"338f9e",dark_prismarine:"345e52",oxidized_cut_copper:"4da58c"})[i]||Wl[i]||Wl[T_(i)]||(/glass|ice|water/.test(i)?"7eceeb":/oak|spruce|wood|planks/.test(i)?"ae8050":/leaves|grass/.test(i)?"78ac61":/quartz|white/.test(i)?"f2f2ed":"869aaa")),E_=(i,e)=>"rgb("+[1,3,5].map(t=>Math.round(parseInt(i.slice(t,t+2),16)*e)).join(",")+")",Js=(i,e,t)=>i*16384+e*128+t;function Af(i,e){let t=i.getContext("2d"),n,s=!1,r=-.33,a=.44,o=1,A=0,f=0,d,h=[],c=!1,v=()=>{c||(c=!0,requestAnimationFrame(()=>{c=!1,T()}))};function w(){r=-.33,a=.44,o=1,A=f=0,v()}function T(){if(!n)return;let{cells:E,W:L,H:D,D:C,focus:m,mark:l,chosen:_}=n,p=ir(E,m),b=Math.min(2,devicePixelRatio),S=i.clientWidth,M=i.clientHeight;i.width=S*b,i.height=M*b,t.scale(b,b);let P=s?1:Math.cos(r),I=s?0:Math.sin(r),O=s?1:Math.sin(a),H=s?0:Math.cos(a),k=Math.abs(L*P)+Math.abs(C*I),B=Math.abs(L*I)+Math.abs(C*P),U=Math.min(S/(k+4),M/(B*O+D*H+4.7))*o,V=(Z,q,we)=>{let ce=Math.max(L,D,C)*2.4,he=s?1:ce/Math.max(ce*.25,ce-(Z-L/2)*I*H+(we-C/2)*P*H-(q-D/2)*O);return[S/2+A+U*he*((Z-L/2)*P+(we-C/2)*I),M/2+f+U*he*((Z-L/2)*I*O-(we-C/2)*P*O-(q-D/2)*H)]};function ee(Z,q,we,ce=.6){t.beginPath(),t.moveTo(...Z[0]);for(let he=1;he<Z.length;he++)t.lineTo(...Z[he]);t.closePath(),q&&(t.fillStyle=q,t.fill()),we&&(t.lineWidth=ce,t.strokeStyle=we,t.stroke())}for(let Z=-40;Z<=Math.max(L,C)+40;Z++){let q=Z%5?"#91b6d015":"#9cbfdd29";ee([V(Z,0,-45),V(Z,0,C+45)],null,q),ee([V(-45,0,Z),V(L+45,0,Z)],null,q)}ee([V(0,0,0),V(L,0,0),V(L,0,C),V(0,0,C)],"#0a141b80","#73c8b899",1);let ne=V(L/2,0,-1.25);t.font="bold 11px Segoe UI, sans-serif",t.textAlign="center",t.fillStyle="#85e8d2",t.fillText("\u25B2  \uC815\uBA74",...ne);let Ae=new Map(E.map(Z=>[Js(...Z),Z])),J=Z=>Z&&!/glass|water|slab|stairs|wall|fence|door|carpet|lantern$|flower/.test(Z[3]),se=Z=>-Z[0]*I*H+Z[2]*P*H-Z[1]*O,re=E.map(Z=>[se(Z),Z]).sort((Z,q)=>q[0]-Z[0]);h=[];let me=[];for(let[,Z]of re){let nt=function(Ee,Be){ee(Ee,E_(Qe,Be),Ce||Te?"#45ffcc":ze?"#b8eafa91":"#18263744",Ce?1.8:.55),(!m||Te||Ce)&&h.push([Ee,Z]),Ce&&me.push(Ee)},ue=function(Ee,Be,$e,z,ot,Ve){let Ke=q+Ee,ie=q+z,lt=we+Be,Re=we+ot,Fe=ce+$e,R=ce+Ve,x=I>0?ie:Ke,W=P>0?Fe:R;s||(nt([V(x,lt,Fe),V(x,lt,R),V(x,Re,R),V(x,Re,Fe)],.69),nt([V(Ke,lt,W),V(ie,lt,W),V(ie,Re,W),V(Ke,Re,W)],.86)),nt([V(Ke,Re,Fe),V(ie,Re,Fe),V(ie,Re,R),V(Ke,Re,R)],1)},[q,we,ce,he,ye,,Me]=Z,Ce=_&&q===_[0]&&we===_[1]&&ce===_[2],ze=/glass|water/.test(he);if(!s&&!Ce&&J(Z)&&J(Ae.get(Js(q,we+1,ce)))&&J(Ae.get(Js(q+Math.sign(I),we,ce)))&&J(Ae.get(Js(q,we,ce-Math.sign(P)))))continue;let Qe=Ce?"#67ffca":l&&Me==="guess"?"#ef994c":js(he),Te=m&&p(Z);if(t.globalAlpha=m&&!Te&&!Ce?.105:s||Ce?1:ze?he==="water"?.69:.46:1,s){ue(0,0,0,1,1,1);let[Ee,Be]=V(q+.5,we,ce+.5),$e=String(Vl(Z,L,C)),z=Hl(Z),ot=Math.min(15,Math.max(5,U*.32));t.fillStyle=parseInt(Qe.slice(1,3),16)+parseInt(Qe.slice(3,5),16)+parseInt(Qe.slice(5),16)>435?"#0b1924":"#fff",t.font="bold "+ot+"px Arial,sans-serif";let Ve=z.arrow+(z.half?{top:"\u4E0A",bottom:"\u4E0B",double:"=",upper:"\u4E0A",lower:"\u4E0B"}[z.half]:"");t.fillText($e,Ee,Be+(Ve?-.09:.12)*U,U*.92),Ve&&(t.font="bold "+Math.min(22,U*.44)+"px Arial,sans-serif",t.fillText(Ve,Ee,Be+U*.36,U*.9))}else if(he.endsWith("_slab")&&ye!=="double")ue(0,ye==="top"?.5:0,0,1,ye==="top"?1:.5,1);else if(he.endsWith("_stairs")){let Ee=ye.includes("top"),Be=ye.split("+")[0];ue(0,Ee?.5:0,0,1,Ee?1:.5,1),ue(Be==="right"?.5:0,Ee?0:.5,Be==="back"?.5:0,Be==="left"?.5:1,Ee?.5:1,Be==="front"?.5:1)}else if(/pane|door/.test(he)){let Ee=ye.includes("left")||ye.includes("right")||!ye&&[1,-1].some(Be=>Ae.get(Js(q,we,ce+Be))?.[3]===he);he.endsWith("trapdoor")&&!ye.includes("open")?ue(0,.84,0,1,1,1):Ee?ue(.42,0,0,.58,1,1):ue(0,0,.42,1,1,.58)}else he.endsWith("carpet")?ue(0,0,0,1,.08,1):he.endsWith("wall")?ue(.1,0,.1,.9,1,.9):he.endsWith("_fence")?ue(.3,0,.3,.7,1,.7):["lantern","flower_pot","azure_bluet"].includes(he)?ue(.26,he==="lantern"?.4:0,.26,.74,he==="lantern"?1:.5,.74):ue(0,0,0,1,1,1)}t.globalAlpha=1;for(let Z of me)ee(Z,null,"#39ffd5",1.7)}function u(E,L){for(let D=h.length-1;D>=0;D--){let[C,m]=h[D],l=!1;for(let _=0,p=C.length-1;_<C.length;p=_++){let[b,S]=C[_],[M,P]=C[p];S>L!=P>L&&E<(M-b)*(L-S)/(P-S)+b&&(l=!l)}if(l)return e(m)}e(null)}i.onpointerdown=E=>{i.setPointerCapture(E.pointerId),d=[E.clientX,E.clientY,r,a,A,f,E.shiftKey||s||E.button===2]},i.onpointermove=E=>{if(!d)return;let L=E.clientX-d[0],D=E.clientY-d[1];d[6]?(A=d[4]+L,f=d[5]+D):(r=d[2]+L*.009,a=Math.max(.08,Math.min(1.52,d[3]-D*.008))),v()},i.oncontextmenu=E=>E.preventDefault(),i.onpointerup=E=>{d&&Math.hypot(E.clientX-d[0],E.clientY-d[1])<4&&u(E.offsetX,E.offsetY),d=null},i.onpointercancel=()=>d=null;let g=E=>{o=Math.max(.4,Math.min(12,o*E)),v()};return i.onwheel=E=>{E.preventDefault(),g(E.deltaY<0?1.12:1/1.12)},new ResizeObserver(v).observe(i),{set:E=>{n=E,s=E.flat,v()},reset:w,scale:g}}var ff={acacia_leaves:"////AEnMLf////8A//z+AE3RMv9Gxiz//v/+AD6pJv9N0TL/////AP///gBIySz/////AEvPMv/+//8A+/r9AP//+wBFxi3/Sc0w/////wBHzy7/Oagm/0vPMP85oSL//Pv8AETLKf////8APqgm/0zNMf/7+fkA////AEXIKf9Fyyv//v/9AEzQMv83oiP/RMot/////wA+tCf/+fr6AEnMLP89rCv/RMst/0jQMP9Ftyz//v//AEjLLf/9//8A+vn6AEXLLv////8APrQm/03UM/86pCT/R74u/0LFJ/8+pSf/QsQn/////wBAtij/QLMn/zqsJf9KzjP/SNEv/////wBCtSr/R8su/0i+MP9Brir/QLAm/0K5LP85sST/NaAg/0K1Kv87pib/O7Ak/0S6K/9CtSn/OqQk/////wA/xSj/Scwt/0jOMP9HzS3/OaEi/z/FJP8/sSf/QLIo/0W6Lv////8ASM8s/0nMMP9AtCX/R80v//7//wBHyCz/+/v7AD2nJ/89sif/Qr0s/////wD///8ATdEw/zulJf9Dsin/Rbcq/zmfIf9LzzD/////ADumJ/9I0jD/+/r7AP///wBDxyj/Qrcp/z2xJ/9ItTL/TNM1/zmmI/9Jyi3/Rbss/0K5Lf9Iziz/O6Yo/0LIJ/86qSb/QbAt/0HHKv////8APaom/zekJf9CtSj///7/AETKKv9CuCr/+/38AErOMP9FzSz/QLcq/0C4LP9Jyy7/Rsor/03UNv////8ARsku/////wBFzSz/RM4t/0KyJ/9Jzy7/RLYp/0K1Kv////8ARbcs/0W4LP9BtCj/QbUr//7+/wBLzi////7+AP/9/gA7pyf/OKUi/0a5Lf89tSn/QLYp/0GxJf9Guiv/S9M0/zujIf9CtSj/Qbgr/0S6Kv86pCT/Rcgq/z+zKP9IzjD/QLIp/03VMv9CuCn/PrAl/0nMMP9Btyf/PbUo/z+pKP9EzCv/PaUk/zuyJ/89oiX/Ss4v/03UM/88sSf/////AD+1Jv9FuCv/SLgt/0rNL/9CrCr/QrQn/0TIK/9IzC//NJod/0jGK/9Dyin/Q8kp/////wD9/v8APK4k//z9/wBJzy//QLMm/0G3Kf9K0TP/////AEPGJ/8/tCv/Qbgo//7+/wBIyyv/PrAm/z2xJ/9HzjD/OaMj/////wBFySr/////AD60Jv9K0C3/Pagp/0rOL/////8APLEn/0G4KP9N1TT/Ss0t/z6zJ/89sSf/RMQo/////wBKzi//////AP///wBN0TT///7+AEjMLf////8ANaAg/0PFKP89qCj/+/r6AEbJKv/3+PcA////AEK3K/////8A////AA==",acacia_sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJKIA/yGnAP8jtgD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABO4BP8rsgD/LqcA/wAAAAB2bDf/gX0u/yyuAP8eqQD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHrgA/ymzAP8AAAAAgGE+/wAAAACKaUj/I68A/wAAAAAepgD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH64A/3tvRv+Hbiv/NpgA/wAAAAB7civ/J6cA/wAAAAArnQD/eWY2/yOgAP8xpgD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHZxMP9sZUf/fGE8/ySiAP9xdzT/hXJA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBuKv9xbTP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABebyr/fWQ8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAe3Az/4NsO/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHV2MP99ZDz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHlrPf9/Zzv/e21A/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACVbDz/cnco/4J6M/91dzf/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+fD7/gHg3/3ZpM/96cjX/gHI5/3l5NP8AAAAAAAAAAAAAAAAAAAAAAAAAAA==",acacia_tree:"d2tg/11aVf9gXVj/XFhT/15aVf9gXVj/fHBl/1xZU/9cWVT/Z2Fe/15bVf9bWFP/XlpV/2BdWP97b2T/XltW/3ZsYv9jX1j/W1hT/15ZVf9hXFn/W1hS/3htZP9jX1j/YV1W/19bVv9bWFP/XVpV/2NeW/9iX1f/dWph/15bVf9kYFn/cGhf/2FdVv9kX1n/Yl1Z/1lWUf9hXlb/dWxj/3NrYv9jX1j/X1tU/19cV/9iXVf/c2ph/2FdVv9fXFf/YF1Y/2NeWP9yaWD/cmlf/2VhWv9hXlb/Y19Y/2lkXP9gXFX/cmlg/3NpX/9iXlf/cGde/2RgWf9dWFT/YF1Y/2FeWP9kXlv/Yl5X/2FdVv90a2L/cWlg/3ZsYv9yaWD/W1hS/2ZhWf94bWT/c2ti/19cVP9eW1b/ZF9c/2BdV/9dWlT/ZF1b/11aVf9cWVT/Yl5X/2ljXP90aWD/Z2Bc/11aVf9uZl3/YV1W/2RgWf9bWFP/XFlU/15ZVf9lYlr/XVpV/19aVv9cV1P/XltV/2NfWP91a2H/Y19Y/2RfWf9gW1f/X1tU/1xZVP9iXVn/XFlU/15bVv9gXFX/dGth/15bVv9iX1f/Zl9b/2JfV/9zamD/dmxi/2BdWP92bGL/Yl1a/1xZVP9eW1b/ZF5b/19cV/9eW1X/dWth/2NgWP9jX1j/c2ph/3FpYP9zamH/YV1W/2NeWP9eW1b/dmxi/2BbVf9fXFf/XVpV/2RdW/9gXVj/Yl9X/3ZsYv9fXFf/dWth/2BcVf9iXlf/ZF9Z/1xZVP9kXlv/W1hS/2JfV/91a2H/YF1V/1lWUf9fWlb/ZWJa/3FoX/9iXlf/X1xX/3RqYP9hXVb/XltW/2NeWv9eW1b/YVtY/1xZVP9dWlX/d21j/3VrYf9gXVX/Y19Y/3FoX/9iXlf/XFlU/2BbV/9hXVb/dmxi/2JfV/9fW1b/XVpV/2BbVf9hXlb/Yl9X/2ZgWP95b2X/dGth/3JpYP9nYVn/XltW/15bVf9kX1z/XFlU/3dtY/9waF//YV5W/1tYU/9tZFr/c2pg/3FpYP9za2L/ZGBZ/2ZhW/9jX1j/cGde/2RhWf9jX1j/X1pW/15ZVf9iXlf/Yl5X/3FoXv9gXFX/ZF5X/2lkXP9hXVb/Y2BY/11aVf9hXFn/XFlU/2FeVv9zamH/cmph/2FdVv9gW1j/XVpV/15bVv9hXFb/cmlf/3JqYf9zamH/YV5W/2BcVf9gW1f/WlVR/1xZU/9ZVlH/ZF9Z/2JeV/9xaF7/X1pW/15bVv9ZVlH/ZF5b/2VgWf9mYVr/YVxV/3RrYf9yaV//ZF9c/1lWUf9bWFL/W1hS/2ReW/9dWlX/ZF9Y/w==",acacia_tree_top:"d2tg/11aVf9gXVj/XFhT/15aVf9gXVj/fHBl/1xZU/9cWVT/Z2Fe/15bVf9bWFP/XlpV/2BdWP97b2T/XltW/3ZsYv9jX1j/W1hT/15ZVf/rgj7/6X06/+uAOv/qfjv/64E8/+6CP//rfzv/6Hw5/2NeW/9iX1f/dWph/15bVf9kYFn/cGhf/2FdVv/pgDz/6n46/+yofv/oo3z/56N5/+yofv/vq4D/7Kh+/+p+O//thED/c2ph/2FdVv9fXFf/YF1Y/2NeWP/sgDz/6H06/++sgf/xrYL/y3Qf/9B2If/PdSL/0HYi/+qle//oo3n/8YVC/+t/PP9dWFT/YF1Y/2FeWP/uhD//7IA8/++rgP/tqX//1X4o/850IP/rqX//7Kl+/9F3I//KcB3/5qJ5/+ynff/tgj//53s4/2BdV/9dWlT/53s4/++rgf/ppnv/zXYh/8x0Hv/tqn//7qqA/+6pf//qqH7/03kk/8huGv/sqH//66h9//OHQ/9lYlr/XVpV/+h+Of/wrIH/zXMf/8lyHf/qp3z/76uB/+ynff/opnz/5qN4/+unff/WfCf/zXMf/+mle//rfzz/dGth/15bVv/qfjv/7qyC/8lvHP/opHr/6qd8/+ele//sqH7/76uA/+ijfP/no3n/7Kh+/8t0H//tq4H/7IA9/2NgWP9jX1j/7YQ//+qmfP/OdB//7Kh+/+qme//ppHr/6KR6/+umfP/no3r/56V7/+unfv/QdiL/66l//+d7OP9fXFf/dWth/+6CP//sqH7/0Hkk/81zHv/oo3n/7Kh9/+yofv/vq4D/5aF4/+upf//OdiD/03km/+6qgP/rgTz/X1xX/3RqYP/yhkL/7quA/+2pfv/RdyL/znci/+unff/uqn//7Kl+/+ynfv/Ibhr/z3Uh/+qle//qpnz/64E8/2BbV/9hXVb/7IA8/+V3Nf/vq4H/6qV8/9J6I//QdiP/6qV8/+upf//NdiH/1Hom/+ypfv/uqoD/7YE+/+p+O/9kX1z/XFlU/3dtY//xhUL/6H87/+6qgP/tqX//y3Qf/9F6Jf/McB7/0Xci/+2qf//npXv/6X06/+l9Ov9jX1j/X1pW/15ZVf9iXlf/Yl5X/+t/O//rgj7/4551/+ynff/ppXv/66d9/+ejef/moXf/7YE9/+qBPf9zamH/cmph/2FdVv9gW1j/XVpV/15bVv9hXFb/6oE9//CEQP/tgz7/6n47/++EQf/yiUT/5386/+p+Ov9ZVlH/ZF9Z/2JeV/9xaF7/X1pW/15bVv9ZVlH/ZF5b/2VgWf9mYVr/YVxV/3RrYf9yaV//ZF9c/1lWUf9bWFL/W1hS/2ReW/9dWlX/ZF9Y/w==",acacia_wood:"2oM5/96FQf/cgjv/2nw+/9yCO//cgjv/3II7/9yCO//WhD//3II7/76QbP/ag0L/qVc0/9yCO/++kGz/3oA9/92JPv/cgjv/3II7/96DQ//ej0P/3pRC/9qAOP/efDv/2nc5/96QQP/aeTr/2IM7/7FZPv/cgjv/3II7/9yCO/+pVzT/nVcy/7BfPf+pYDn/sV44/6lXNP+pVzT/rF88/6pXM/+2XTr/qVc0/7FVNf+pVzT/olEv/6lXNP+nVDH/3IdA/9t8Ov/afDT/04E5/6xgPv/agDn/3oE8/9yCO//cgjv/3n49/9yCO//cgjv/3oA8/9yCO//efjz/2306/9yCO//cgjv/vpBs/9yCO/+qVDT/3oI4/76QbP/cgjv/14dA/9yCO//dfTr/3II7/9uJP//egjz/3nU2/96IQv/cgjv/3n0+/9eDOf/ehj7/qVc0/9p/Pv/egTn/2IU+/96FOf/cgjv/2303/9h7OP/edTz/3II7/9ODQP/afjb/o1Yx/6paMP+pXTr/rFo2/6ZaMf+uWDH/qlY0/7FaN/+pVzT/qFYz/6lXNP+iWSr/q1s2/6RaM/+uVzP/p1Qx/958Of/bfj7/2X87/9yCO//egj3/3II7/9yCO//dfDz/2nM3/96ANf+pVCv/3olB/9iBNf/ZfDT/3II7/9yCO//cgjv/3II7/9F2OP/Zezn/1oc3/9yCO//egzf/3II7/76QbP/aejL/olAw/9yCO/++kGz/3og7/9l/O//ZgTn/3II7/9t4Ov/egUT/3oA5/9yCO//Zfzn/1ng1/95+Pf/egj7/2IU+/65eOf/eiT//3II7/9yCO//YeDf/3II7/7BaNP+pVzT/sFQ1/6lXNP+pVzT/qVc0/6dOLf+oYjb/qVc0/6RPMf+oVjb/qVc0/6lXNP+pVzT/qVc0/6VaLP/UgT3/3II7/9yCO//cgjv/3II7/9yCO/+pVzT/2X85/9yCO//cgjv/3II7/9eAOv/afDf/3II7/9yCO//cgjv/2301/9yCO//ehj//3oM8/76QbP/agDv/rE40/9yCO/++kGz/2oM+/9eFOv/cfjj/3II7/9yCO//agDv/3no2/96EO//Ygzv/3oA9/9l2Pf/cgjv/3ok7/65ZMv/cgjv/2IM9/9yCO//cgjv/3II7/96OSP/cgjv/3II7/9yCO/+pVzT/qVc0/6xUNP+xYzP/qVc0/6hcNP+mWjb/qVc0/6hULv+pVzT/pF4z/6lXNP+rWzj/sVky/61WMv+kXTL/3INB/96AOv/XgED/2X89/9yCO//cgjv/03k3/9l8Of/dezr/14M2/95/NP/cgjv/qVc0/9aDOP/afDb/2n43/w==",apple:"J4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwAAAAAAAAAAAAAAAAAdwzD/AAAAAAAAAAAAAAAAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwCHWBsAAAAAAAAAAAAAAAAAAAAAAJZYHv8dwzD/AAAAACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAh1gbAAAAAAAAAAAAAAAAAJZYHv9yv0kAAAAAAAAAAAAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwAAAAAAxi8p/8YvKf+WWB7/xi8p/8YvKf8AAAAAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwCHWBsAxi8p//9TR//qSkH/xi8p/+pKQf//a2b/xi8p/yeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAh1gbAMYvKf//U0f//1NH/+pKQf//a2b//1NH/8YvKf8niSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwDGLyn/6kpB//9TR///U0f//1NH//9TR//GLyn/J4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwCHWBsAAAAAAMYvKf/qSkH/6kpB//9TR//GLyn/AAAAACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAh1gbAAAAAAAAAAAAxi8p/8YvKf/GLyn/AAAAAAAAAAAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAIdYGwCHWBsAh1gbAIdYGwCHWBsAh1gbAIdYGwCHWBsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krACeJKwAniSsAJ4krAA==",aspen_leaves:"8O/wAA2bAP/l6OwAD8YA/wefAP8NrQD/8PDwAAuEAP/w8PAA8PDwAA/GAP8GjQD/8PDwAPDw8AAToQX/6/DuAPDw8ADw8PAACpAA/+nq6AANiAD/DKQA/xC9Af8DpwD/DZIA/wnMAP/o7+cAC6YA/wyvAP8NlwD/8PDwAA/GAP8JlQD/CYcA/waVAP8QvQD/B5UA/w/GAP/t7+4AD8YA/w/GAP8KzAD/DLoA/wuqAP8JqQD/CqwA/wiOAP/w8PAA7+rqAAmpAP8OuwD/EMwA/wm5AP/w8PAACqYA//Dw8AAJuQD/C8gA/wyrAP8FpQD/ENAA/w21AP/w8PAACZMA/wqQAP8IqgD/C7QA/wfEAP8IwAD/CKYA/wmjAP8CqAD/DI0A/waDAP8GiQD/BcwA/wvJAP8PtgD/DKIA/+vq5ADw8PAACIUA/wmLAP8BjwD/C5AA/waJAP8IlgD/DZUA/wmNAP8JiwD/CZAA/wmtAP8FxAD/DcUA/w6oAP8JrgD/7/DuAA2NAP8NiAD/C5sA/weSAP8IkwD/BpAA/+3w7wAIjAD/CbEA/wSbAP8EkAD/CaEA/wWnAP/r8O4A8PDwAAiNAP8IngD/Cc8A//Dw8AAQtgD/8PDwAA2vAP8GtQD/5eXqAObv6QAJiwD/DYkA/wmWAP8IywD/Er0D/wSHAP/r8O4ACc4A/wm6AP8JwwD/8PDwAAquAP8LrwD/C8MA/wKeAP8HqAD/8PDwAAuVAP8GzgD/DrwA/wvCAP/w8PAA6+TsAAvAAP8JzAD/D64A/wuxAP/t6ewADNAA/wnHAP8HxgD/8O7rAAuvAP/w8PAAC8kA/wzHAP/u6+8AA48A/wSPAP8DjwD/Ca4A/wmvAP/m6+sABbEA/wmhAP8JwAD/DMcA/wuaAP8NqQD/BI4A/waLAP8KpQD/CJoA//Dw8AACjgD/CYgA/wqYAP8FjQD/BaMA/wKpAP8MugD/CqcA/wiRAP8DjwD/CY8A/wWOAP8IrgD/DLYA/wqsAP8FlAD/7+/wAAycAP8NxQD/CqoA/xKyA/8IjQD/DI0A/wiYAP/w8PAACYcA/wiqAP8JrAD/DMUA/wmjAP8NrgD/6uzlAPDv8AAP0QD/D8MA/wfCAP8JogD/B5AA/wWPAP/s6eoAD7gA/+rt7wALigD/CrwA/w/TAP8OzgD/B7UA/+3w7wAJiwD/6+ztAA29AP8JxAD/C6UA/weuAP8ItAD/CsIA/w69AP8LvQD/CY8A/wqqAP8LywD/BskA/wWRAP8JiwD/8PDwAA/GAP/w8PAAD6gA/werAP/w8PAA7+/wAAbIAP8GwQD/7ervAA/GAP/w8PAADakA/xKqAP/o6OgA7ujvAA==",aspen_sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKqMA/yagAP8snwD/LpsA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALJ0A/yOlAP8cowD/NKQA/yejAP8upAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmpgD/IaoA/yajAP8moAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACKmAP8kqAD/AAAAAAAAAAAjowD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJqMA/wAAAADKyL//xcO3/wAAAADRycL/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKqMA/8i/u/8AAAAAxrq5/8bBv//Tz77/AAAAACKnAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzcXA/8K6sf/Ixrz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJqMA/wAAAADEvbf/zsm9/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwb20/8/Gvv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANLGwf/Vx8D/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADRxcX/x721/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAwLv/zsa+/8rBuv/IyLv/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADW0sn/0sm9/9DMvv/OyLr/ysC9/9POw/8AAAAAAAAAAAAAAAAAAAAAAAAAAA==",aspen_tree:"+fv6//b5+P/39/j/nJ6c/5qdmf/08/X/9vn3//f6+P/6+Pn/8fP0//j29f/v8O//+vv7//n5+P/3+Pn/+/36/+Xl5f+VlZX/l5ea/5OTl/+enpz/mZ2c/5ianP/o6Oj/5+jo//nz9P/s7er/mZea/5+hnv/w8e//+/38/+rs6//38/f/6ufq//Hz8f+bmZr/nJyd/+/u7P/g3+H/9PXz//v+/P/19fX/9ff4/+bm5//k4ub/9vLz//v6+v/6+/v///////Tx8//09PT/7ezu/+rp6//5+Pr/+fj5//r6+//8/Pz/9vb2//f39v/6+vn/+vr4//77+//z9fP/+fz6//Hv8v/5+fj/+/n6//T09f/7+Pr/9/f2//X29f/z8fX/+/r4/5aYmP+TkZP/nJmZ//f7+f/y9fP/9/b3//j6+v/z8PL/9vn0//r7+//3+ff/9vf3//Px8/+WlJP/npuc/5iZm/+XmZn/oaGe/56dnv+XmJv/lZWV/56goP/49vf/7/Hw//z5/P/6+Pn/9/b2//T09f/u8O7/5+jo/+zr6//m5OX/mJeZ/5iYmv+bmpv/7/Dv/+Th5f/o4+b//v39//b59//o6un/nZ6f/5aXl/+Yl5j/7ezq//Tz9f/59vn/9/f4/+Xk5P/r7Or/5unr//f39P/y8fP/+/v5//38+v/v8vP/+vr5/+jq6P/p6On/6Ojr//Pz8//7+Pv/9/X4//Pw8//59/j/9fb2//f29P/29vf/+/v3//Dy8//7/Pv/+Pj4//v7/P/29Pj/+fn5//X29f/29ff/9vr5//b09P/r6uj/nZyd/5ucmf/r6ej/9PLz//f29//6+vn/8vPy//37/f+ZmJn/nJuc/5WVl//59/n/9fr5//H19f/x8PL/+vr6/+zu7v/q6ur/+vv5//v7+//39/f/+fj3//n4+P+UmJv/mZmY/5mZmP+bm5z/lZSV/5mbm/+Zmpr/7e7t//b49f/6+ff/+Pr4//r8+//18vT/6+zs/6Cgnf+TlpX/7evq/5ydm/+ZnZr/nZ6d/+bo5v/l5OX/6u3p//X19f/4+Pn/+vv6//z8+v/19PX/+Pr5//n6+f/y8fD/6+np//j4+f/x8PD/7Onr/+fk6P/w7vH/+vr5/+/w9P/5/P7/+fn6/5iZlv+UlJb/7+/w//v5+f/6+vz/8fHv//v8+f/09Pb/7O/t/52Zmv+TkpX/6OTo//Tz9v/v8PD/l5WX/5SWlP+Wlpf/n56f/5aXmP+Uk5L/7+3t//v9+v/y8/D/9fT1//b6+f/s7u7/6enq//f4+P/3+vj////9/+Xn6f/z9PP/mJaV/5iYmP/z9fP/7O7r//n4+f////7/9/b3/w==",aspen_tree_top:"9PP2//j8+P/4+fv/5O7o/+798v/09fX/9PX0/5eZl/+XmZf/5OXr//Xy8f/v7vL//v////b49f/4+ff//P/8/9nb3P+XmZf/l5mX//H68v/WvHr/1rx6/9a8ev/WvHr/1rx6/9a8ev/WvHr/1rx6//j+9P/4/Pf/+vr6/+vv6v/79vn/5t/l//b58//WvHr/1rx6//Dbjf/w243/8NuN//Dbjf/w243/8NuN/9a8ev/WvHr/9/b1/5eZl/////////////Pu8P/WvHr/1rx6//Dbjf/w243/waVw/8GlcP/BpXD/waVw//Dbjf/w243/1rx6/9a8ev/8/vv//Pr6/+nn7P/WvHr/1rx6//Dbjf/w243/waVw/8GlcP/w243/8NuN/8GlcP/BpXD/8NuN//Dbjf/WvHr/1rx6///////89vf/1rx6//Dbjf/w243/waVw/8GlcP/w243/8NuN//Dbjf/w243/waVw/8GlcP/w243/8NuN/9a8ev/y8fP/l5mX/9a8ev/w243/waVw/8GlcP/w243/8NuN//Dbjf/w243/8NuN//Dbjf/BpXD/waVw//Dbjf/WvHr//f79//b8+f/WvHr/8NuN/8GlcP/w243/8NuN//Dbjf/w243/8NuN//Dbjf/w243/8NuN/8GlcP/w243/1rx6///////x9vX/1rx6//Dbjf/BpXD/8NuN//Dbjf/w243/8NuN//Dbjf/w243/8NuN//Dbjf/BpXD/8NuN/9a8ev+XmZf/8fXz/9a8ev/w243/waVw/8GlcP/w243/8NuN//Dbjf/w243/8NuN//Dbjf/BpXD/waVw//Dbjf/WvHr/8/Xz///+///WvHr/8NuN//Dbjf/BpXD/waVw//Dbjf/w243/8NuN//Dbjf/BpXD/waVw//Dbjf/w243/1rx6//jy9//s8+z/1rx6/9a8ev/w243/8NuN/8GlcP/BpXD/8NuN//Dbjf/BpXD/waVw//Dbjf/w243/1rx6/9a8ev/8//v/7Ofo//n+9v/WvHr/1rx6//Dbjf/w243/waVw/8GlcP/BpXD/waVw//Dbjf/w243/1rx6/9a8ev/29fT/4d/h/5eZl//q6ej/4N/k/9a8ev/WvHr/3quA//Dbjf/w243/8NuN//Dbjf/w243/1rx6/9a8ev/5/Pv/7u3s/5eZl//4+vn/6u3r//H57//3//f/1rx6/9a8ev/WvHr/1rx6/9a8ev/WvHr/1rx6/9a8ev////7/6ejr//b59v/09PX/9/L1//P29v/v8/H/l5mX//Ly8//4/vz///37/+jr7//5/Pr/l5mX//X+9P/09fP/9fTy/5eZl/+XmZf/8vTz/w==",aspen_wood:"48mA/+/Oif/lyYL/4cOB/+XJgv/lyYL/5cmC/+XJgv/gyIP/5cmC/87AnP/kyYb/rI5k/+XJgv/OwJz/6MiD/+fPhf/lyYL/5cmC//DLif/u1Yz/8NuN/+LHfv/kxID/4L99//PYi//hwX//4ciB/7KQa//lyYL/5cmC/+XJgv+sjmT/oYhf/7SWbf+ulWn/tJZp/6yOZP+sjmT/sJRr/62PZP+3lmv/rI5k/7GOZf+sjmT/pIZd/6yOZP+pimD/5s2G/+LDf//ixXz/3sZ//7CUbP/jx4D/68qD/+XJgv/lyYL/5caC/+XJgv/lyYL/6cmD/+XJgv/mx4L/48WA/+XJgv/lyYL/zsCc/+XJgv+sjGT/6MuB/87AnP/lyYL/4cqE/+XJgv/jxX//5cmC/+bPhv/qy4T/5cB8/+zPif/lyYL/58aD/+DIf//rzob/rI5k/+PGg//nyoH/48uE/+nOgv/lyYL/48Z+/97BfP/jv3//5cmC/93Fgv/jx37/potg/66SY/+tkmn/sJJn/6qQYv+xkmT/q4xj/7OTaP+sjmT/q41j/6yOZP+mjlz/rpFm/6eNYv+vj2T/qoxh/+nGgP/jxYL/4cWA/+XJgv/qyoT/5cmC/+XJgv/jw4D/37x7/+fKf/+rjV3/6M+I/+DHfP/hxXz/5cmC/+XJgv/lyYL/5cmC/9i7ev/gwn7/4cx//+XJgv/pzIH/5cmC/87AnP/gwnn/o4Vd/+XJgv/OwJz/7tGG/+HFgP/hx3//5cmC/+HAfv/px4f/5smB/+XJgv/gxX7/3b96/+XGgv/nyYP/48uE/7GUaf/s0Yf/5cmC/+XJgv/ev3v/5cmC/7OUZ/+sjmT/r4xk/6yOZP+sjmT/rI5k/6iHXf+ul2j/rI5k/6aGX/+qjGT/rI5k/6yOZP+sjmT/rI5k/6mQXv/dxID/5cmC/+XJgv/lyYL/5cmC/+XJgv+sjmT/4MV+/+XJgv/lyYL/5cmC/9/Ff//hw3z/5cmC/+XJgv/lyYL/48Z9/+XJgv/ozYX/6cyE/87AnP/jx4H/q4Zh/+XJgv/OwJz/48mD/+HKgf/kx3//5cmC/+XJgv/jx4H/58V+/+nNhP/hyIH/5siD/969fv/lyYL/7NKG/7GSZf/lyYL/4ciC/+XJgv/lyYL/5cmC//HUj//lyYL/5cmC/+XJgv+sjmT/rI5k/66NZP+1m2j/rI5k/6ySZf+qj2X/rI5k/6mLXv+sjmT/qZJk/6yOZP+ukWf/s5Nl/66OY/+pkWL/5MiF/+jJgv/fxIL/4cWB/+XJgv/lyYL/2r56/9/Cff/jw3//4Mh9/+bJfv/lyYL/rI5k/+DJf//ixX3/4sZ+/w==",book:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/8xaQf/MWkH/mUQw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/mUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/mUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/mUQw/8xaQf/MWkH/zFpB/8xaQf+ZRDD/zFpB/5lEMP9/OCj/AAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/mUQw/8xaQf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP/MWkH/zFpB/8xaQf+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAH84KP+ZRDD/zFpB/8xaQf/MWkH/mUQw/8xaQf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP/MWkH/zFpB/5lEMP+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/mUQw/8xaQf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/87Ozv+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",book_written:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAElJSf9JSUn/SUlJ/5lEMP/MWkH/zFpB/8xaQf/MWkH/mUQw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJSUn/9/f3//f39/9JSUn/mUQw/5lEMP/MWkH/zFpB/8xaQf+ZRDD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASUlJ//f39//39/f/2NjY/0lJSf+ZRDD/mUQw/5lEMP/MWkH/zFpB/5lEMP8AAAAAAAAAAAAAAAAAAAAAmUQw/5lEMP9JSUn/2NjY/9jY2P/39/f/SUlJ/8xaQf+ZRDD/zFpB/5lEMP9/OCj/AAAAAAAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/0lJSf/39/f/9/f3/0lJSf/MWkH/zFpB/5lEMP//////fzgo/wAAAAAAAAAAmUQw/5lEMP/MWkH/zFpB/5lEMP/MWkH/SUlJ/9jY2P/Y2Nj/SUlJ/5lEMP//////fzgo/wAAAAAAAAAAAAAAAH84KP+ZRDD/zFpB/8xaQf/MWkH/mUQw/8xaQf9JSUn/2NjY/0lJSf//////fzgo/wAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP/MWkH/zFpB/5lEMP+ZRDD/zFpB/0lJSf/39/f/SUlJ/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/mUQw/8xaQf/MWkH/zFpB/5lEMP//////SUlJ/xkZGf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/87Ozv+ZRDD/zFpB/5lEMP//////fzgo/wAAAAAAAAAAGRkZ/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/OCj/zs7O/5lEMP//////fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH84KP/Ozs7/fzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfzgo/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",bookshelf:"07lz/864bv/IrGf/zrNs/9GybP/TunH/07hy/9SycP/Os2z/ybBp/86zbP/Oqmb/0LRr/8yyaf/KsGj/ya9o/8+3bP89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/8KqZ//UuWv/PT09/z5rOv8+azr/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf9bgJb/W4CW/z09Pf/Sum//zrJr/z09Pf8+azr/M5ZP/z09Pf+lZzX/pWc1/6VnNf+lZzX/pWc1/z09Pf89PT3/W4CW/2mUrf89PT3/zKtn/8+2bP89PT3/Pms6/zOWT/89PT3/pWc1/8yGTf/Mhk3/zIZN/8yGTf89PT3/PT09/1uAlv9plK3/PT09/8ywav/Msmv/PT09/z5rOv8zlk//PT09/z09Pf+ZRDD/mUQw/5lEMP+ZRDD/mUQw/z09Pf9bgJb/aZSt/z09Pf/Qs2v/1bpu/z09Pf8+azr/M5ZP/z09Pf89PT3/mUQw/8xaQf/MWkH/zFpB/8xaQf89PT3/W4CW/2mUrf89PT3/zrJq/8WuaP/gkEv/4JFL/9+LSf/hjk3/5ZhT/+CPS//ikkz/4I9J/9+STv/ejEr/5ZVP/92IRf/biUb/5JdN/8+uZ//NsWv/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf89PT3/PT09/z09Pf/OsGf/yqxo/z09Pf89PT3/PT09/5lEMP9bgJb/W4CW/z09Pf8+azr/Pms6/z09Pf+lZzX/pWc1/6VnNf89PT3/zrJu/8aqZv89PT3/PT09/5lEMP/MWkH/W4CW/2mUrf89PT3/Pms6/zOWT/89PT3/pWc1/8yGTf/Mhk3/PT09/8+vaf/Mr2n/PT09/5lEMP+ZRDD/mUQw/1uAlv9plK3/PT09/z5rOv8zlk//PT09/6VnNf/Mhk3/zIZN/z09Pf/TuWv/zbFr/5lEMP+ZRDD/zFpB/z09Pf9bgJb/aZSt/z09Pf8+azr/M5ZP/z09Pf+lZzX/zIZN/8yGTf89PT3/0bFs/9S2cP+ZRDD/zFpB/z09Pf89PT3/W4CW/2mUrf89PT3/Pms6/zOWT/89PT3/pWc1/8yGTf/Mhk3/PT09/9G0bv/Ps2v/4JFL/+GRS//bkEn/4JVO/9uNR//Wh0X/3o9N/92PR//biUP/4pRQ/+OOTP/hkUr/4JFL/9iJSf/Mr2j/zbRs/86wa//JsGj/0bRq/9W+dv/Ns2b/0rlu/8utaP/IrWb/zK1q/9GybP/OtG7/zrNr/8SkXf/Qs2r/1LZy/w==",brick:"7k03/+1aSP/tWkj/61E+/6o0JP/oSzb/6UYw/+lPPf/qUT7/7VpI/+1aSP/tUz7/qjQk/+NJNf/uSzT/7kgy/+5IMv/uSDL/7kky/+1aSP+qNCT/7ks1/+tUPf/sSjP/7kgy/+5IMv/uSzX/7VpI/6o0JP/rVD3/61Q9/+1LNf/tSDH/7k44/+5KNP/tWkj/qjQk/+xJM//uTDX/61Q9/+tUPf/lSDP/7k03/+1ZR/+qNCT/7Ucw/+NINP/rVD3/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/+1UQf/kSDP/7VI9/+5KNP/tUj7/7VE9/+5SPv/sUDz/qjQk/+1YRf/tWkj/61E+/+1bSf/uSzT/7VlG/+1YRf/uSzX/7kkz/+tPOv/uSjT/7ko0/+RIM//uSzX/7VI+/6o0JP/lSDP/7ko0/+5KNP/uTDX/7kw1/+5LNf/tVkP/5Ugz/+5LNf/jRzL/7koz/+ZJM//uSjT/7VI9/+1SPv+qNCT/7ks0/+5JMv/uSjT/7ks0/+5NNv/lSDP/5kk0/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP/oTDj/7kkz/+1aSP/sUj//qjQk/+tONf/oWEP/6FhD/+hYQ//oUTr/6FE6/+pTPP+qNCT/6U46/+5JM//tU0D/7kky/+lHMf/uSTL/7VpI/6o0JP/uSTP/6Ucu/+tUPf/uSjT/7ko0/+5JM//oWEP/qjQk/+1HMP/oRjH/7kky/+1UQf/uSDH/7VVD/+1aSP+qNCT/7kkz/+5KM//uSzX/7ks1/+lSO//pRy7/6FQ+/6o0JP/uSDH/61Q9/+lHMf+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/7kky/+tNN//oRzT/6kw2/+pMNv/rUT3/7VpI/+tRPf+qNCT/7ko0/+5RPf/uSTP/7kky/+xPO//tWkj/7kgy/+5IMf/rVD3/7kgx/+hHNP/pRzH/7koz/+5JMv/tWkj/qjQk/+5IMv/uSjP/7VA9/+5JMv/iRzP/7koz/+1aSP/mRzL/7kky/+lHMf/uSTL/61Q9/+tUPf/uSDL/7VpI/6o0JP/tRzH/7VA9/+5IMf/iRzP/7kkz/+5KM//tWkj/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/6o0JP+qNCT/qjQk/w==",cactus_side:"Gmki/yOrMv8pnzn/Iq48/yaIHP8mrTb/KKo+/y2hO/8ijR3/H6g5/ymiPv8mqzn/Iag1/xuSDv8dpD3/Gmki/xppIv8sqzX/Iaw2/yiJFv8kjhb/Iq43/yGyLf8hrTT/HYoV/ySuL/8irzL/IKgs/ySMEf8riQ//KaU0/xppIv8aaSL/H6U4/yKvKP8hihr/KooW/yOrM/8drjP/JKcv/yaNE/8jqTf/G6c0/x+oP/8gkg3/HIgW/yWuMv8aaSL/Gmki/xusPP8krTr/IYoa/yWQD/8bsSr/Iawu/ymIIP8ikBT/IqY2/yJmE/9/7oT/ImYT/yOQEv8ppTP/Gmki/xppIv8upTX/I6Y4/yGPF/8hqzP/KKU1/ySqNf8kkhP/JI8U/y2qM/8ZrjP/H6sy/yONDv8ppjj/Hq46/xppIv8aaSL/I6Q7/yJmE/9/7oT/ImYT/ymoOv8drDH/J4QZ/yaPGv8kjBr/KaY8/yaMIP8ckBT/JKs2/yqmNv8aaSL/Gmki/xyoNv8nhBj/Iogc/yKsPf8opS//HosZ/yauNf8brzr/I4Ma/x+NGf8ckR3/JIYU/yakM/8grzb/Gmki/xppIv8hqTD/HJcW/yOMD/8grTv/Jao3/yWmO/8ejhX/I44U/yKoNf8oixr/JIQU/yeKFP8ZgRj/IKlB/xppIv8aaSL/G649/x+sO/8ohhv/GpAa/yGKGP8jqjv/ImYT/3/uhP8iZhP/I4Qc/xmRH/8miw3/KYoV/yOtMP8aaSL/Gmki/x+KE/8mqzT/Joca/yKOE/8ckRX/JKk4/y6IEf8dqjP/J6ND/x+HI/8lkRb/HY0P/yKTGv8fqTH/Gmki/xppIv8qhQ//JKw2/yqFH/8oiBn/HJEZ/ySHGP8oiCH/Hqk6/ySJGv8gjBn/Ho8T/yCLHv8nqDL/IqU7/xppIv8aaSL/IoQV/yWpL/8fqzr/KYkL/yCsLf8epzf/II8W/ymGF/8kjRv/IKc4/x2NFv8ckRz/JaYu/yeiNv8aaSL/Gmki/x6LEf8hqzD/Gq04/yWNFP8soTT/Gosg/x6sOv8ajxj/JqQ4/yaqPf8mjyD/ImYT/3/uhP8iZhP/Gmki/xppIv8cjyD/GYse/yJmE/9/7oT/ImYT/yOLH/8pqzT/JIgW/yaqOf8nqjv/Jas6/x2yNP8mixb/G6s4/xppIv8aaSL/GYwY/ymOF/8WjR7/JIkV/xmTGv8lixb/K6Q6/yWMFP8okhb/Iq41/yeqOP8lqyv/G5AU/yKrL/8aaSL/Gmki/x6KE/8jihf/H60x/yOsNP8cihj/IIwS/yijPf8XrkX/JIoY/yKoP/8esDP/IqE//yGLG/8ksSr/Gmki/w==",cactus_top:"LKQ//ymlOv8sihL/JqU2/yasMP8uqjj/JIwX/ymiPP8rozz/I6c//y2tMf8zqin/I6o5/yqMHP8toj//K6Y5/yGqOv8sihH/H6w2/yuoPP8qp0P/LKkt/ySpRP8orjv/KKhC/yWSE/8op0D/KK40/ymnN/8mqkD/Kao+/yyGFP8xpzj/K6Yz/zakNv8uojb/J44W/yyLEv8siRr/JYsR/yOOIP8rhhj/J4wR/ymLGv8qqDv/KK42/yarOf8qqDn/J6M3/ySkQv8mqTP/KogV/0W5R/9Hu1P/QL1V/0W6Uv89vlf/QMFQ/0a6Uf9IuVr/KYoX/yetO/8mrjj/KaI9/xuoQv8mrzj/LYoa/zm/Uf9Dvk//SLhQ/zKCIP8mkw3/L4oM/yyFGP9Hv1H/O7tX/0O7V/8uiA7/NKZA/xixN/8qhhn/Kas6/ySSEv9Eu0//QrhI/yWKIP9Evlb/QbxV/0LEU/9HvlH/MYcV/1WzTv9Au03/MocX/yekNP8kqTj/Kqc6/y6mQf8xhhD/PLpU/xuTGf9MwUf/PsJX/zzIVf9PvU//RMBY/0S3Zf8ljRv/Q71P/y+JEf8opj3/LYcf/yirP/8drkD/JI8V/0S6R/8six7/RMBU/z6/Uv9HwU7/PrxT/0y4X/9FwmD/MoYV/0C5VP8pihX/JqY+/yqoPf8sp0D/Iqo7/y6GGv9BvVT/MIUN/028Vv9IvFH/Q71P/02+T/8/yEf/RcVO/yyKGP9DwEj/LIYb/y2kP/8mrTf/JIsd/ymkPf8kiR3/Trpc/ymKIP88w1b/Q8NX/0G6VP9Dw0r/RcFR/0G/VP8nixb/Pr5S/y+NFP8zoTz/KKg9/yefQf8nrjn/J4sU/z68Uv8+vVf/Kogf/z3CT/9Iwkr/Rb9N/0u7V/8ijBn/Qr5P/0O+Uf8thhj/JKM7/zCfNv8oqTj/KqQy/y+JFf9FvEr/Pb1a/z+5Tf8uiBP/LYsV/yaRHv8oihH/RbtH/0S8Xf9Jv1T/IZIV/yavM/8wozj/MqY5/yyjNf8pqDv/I5AX/z+/WP9IuVr/Qb5S/0G3Vv84wk7/Pblc/0i1V/9Av0v/KYUb/yeoOP8rojr/Kao5/zCiP/8spkT/MKA2/yumM/8xfRP/KYoS/yqKGv8yhBX/K4gb/zCMGf8ljBT/KIsO/zOnNP8spyz/MaI+/ymQEP8uoTj/KY0a/yelMf8irzb/Kaky/y2qN/8opzn/H6w5/yapO/8krDz/LKc4/ymlOf8tqTr/LK09/y2gQ/8qoUH/K6s5/yqhQf8trDn/Ja0+/yOnRP8hqDr/K6g7/zCnPf8orTz/K4wW/y6uL/8npzv/JKwx/ySLFv8qpEH/KKk+/w==",chest_front:"g2I4/4JhN/+DYjj/hGM5/4NiOP+FZDr/hWQ6/4ppP/+FZDr/hmU7/4ZlO/+DYjj/hmU7/4RjOf+CYTf/hWQ6/4JhN//NsWr/0bVu/86ya//NsWr/zbFq/8uvaP/MsGn/zLBp/86ya//Osmv/y69o/82xav/Ps2z/z7Ns/4JhN/+HZjz/z7Ns/8uvaP/Ps2z/zrJr/8+zbP/RtW7/0bVu/8+zbP/NsWr/07dw/8+zbP/QtG3/zrJr/86ya/+DYjj/hGM5/82xav/NsWr/0LRt/8ywaf/NsWr/zrJr/8+zbP/NsWr/y69o/82xav/RtW7/z7Ns/8+zbP/Osmv/gF81/4RjOf/NsWr/z7Ns/8ywaf/QtG3/y69o/82xav/BwcH/wcHB/8quZ//MsGn/zrJr/86ya//Krmf/z7Ns/4NiOP+HZjz/gF81/4VkOv+GZTv/hGM5/4ZlO//BwcH/5eXl/+Xl5f/BwcH/hmU7/4RjOf9/XjT/gWA2/4RjOf+DYjj/hWQ6/7SbXf+2nV//tZxe/7SbXf/BwcH/5eXl/6CgoP+goKD/5eXl/8HBwf+1nF7/s5pc/7SbXf+4n2H/gmE3/4FgNv+1nF7/saN//7WcXv+1nF7/wcHB/+Xl5f+goKD/oKCg/+Xl5f/BwcH/t55g/7WcXv+2qIT/s5pc/4NiOP+BYDb/tZxe/7eeYP+2nV//sZha/7eeYP/BwcH/wcHB/8HBwf/BwcH/tJtd/7adX/+zmlz/tp1f/7SbXf+DYjj/hmU7/7WcXv+3nmD/tJtd/7SbXf+2nV//splb/7OaXP+zmlz/tZxe/7WcXv+2nV//t55g/7GYWv+3nmD/g2I4/4FgNv+ojFT/qIxU/6mNVf+qjlb/qIxU/6iMVP+milL/popS/6iMVP+pjVX/qIxU/6eLU/+ojFT/qY1V/4FgNv+CYTf/tJtd/7eeYP+0m13/tZxe/7OaXP+4n2H/tp1f/7eeYP+0m13/tZxe/7OaXP+3nmD/s5pc/7uiZP+GZTv/g2I4/7WcXv+3nmD/tJtd/7OaXP+2nV//t55g/7eeYP+3nmD/tp1f/7WcXv+1nF7/tZxe/7ifYf+zmlz/hWQ6/4FgNv+2nV//tKaC/7OaXP+zmlz/s5pc/7WcXv+3nmD/tp1f/7KZW/+1nF7/tJtd/7WcXv+3qYX/tp1f/4RjOf+FZDr/tZxe/7eeYP+zmlz/tZxe/7WcXv+2nV//uJ9h/7GYWv+ymVv/tZxe/7SbXf+3nmD/sJdZ/7eeYP+FZDr/hGM5/4RjOf+FZDr/hWQ6/4RjOf+EYzn/hmU7/4RjOf+EYzn/g2I4/4JhN/+EYzn/hGM5/4JhN/+GZTv/g2I4/w==",chest_side:"g2I4/4JhN/+DYjj/hGM5/4NiOP+FZDr/hWQ6/4ppP/+FZDr/hmU7/4ZlO/+DYjj/hmU7/4RjOf+CYTf/hWQ6/4JhN//NsWr/0bVu/86ya//NsWr/zbFq/8uvaP/MsGn/zLBp/86ya//Osmv/y69o/82xav/Ps2z/z7Ns/4JhN/+HZjz/z7Ns/8uvaP/Ps2z/zrJr/8+zbP/RtW7/0bVu/8+zbP/NsWr/07dw/8+zbP/QtG3/zrJr/86ya/+DYjj/hGM5/82xav/NsWr/0LRt/8ywaf/NsWr/zrJr/8+zbP/NsWr/y69o/82xav/RtW7/z7Ns/8+zbP/Osmv/gF81/4RjOf/NsWr/z7Ns/8ywaf/QtG3/y69o/82xav/Ps2z/0LRt/8quZ//MsGn/zrJr/86ya//Krmf/z7Ns/4NiOP+HZjz/gF81/4VkOv+GZTv/hGM5/4ZlO/+DYjj/f140/4JhN/+GZTv/hmU7/4RjOf9/XjT/gWA2/4RjOf+DYjj/hWQ6/7SbXf+2nV//tZxe/7SbXf+0m13/t55g/7adX/+1nF7/tZxe/7WcXv+1nF7/s5pc/7SbXf+4n2H/gmE3/4FgNv+1nF7/saN//7WcXv+1nF7/s5pc/7eeYP+2nV//tZxe/7eeYP+zmlz/t55g/7WcXv+2qIT/s5pc/4NiOP+BYDb/tZxe/7eeYP+2nV//sZha/7eeYP+2nV//t55g/7adX/+ymVv/tJtd/7adX/+zmlz/tp1f/7SbXf+DYjj/hmU7/7WcXv+3nmD/tJtd/7SbXf+2nV//splb/7OaXP+zmlz/tZxe/7WcXv+2nV//t55g/7GYWv+3nmD/g2I4/4FgNv+ojFT/qIxU/6mNVf+qjlb/qIxU/6iMVP+milL/popS/6iMVP+pjVX/qIxU/6eLU/+ojFT/qY1V/4FgNv+CYTf/tJtd/7eeYP+0m13/tZxe/7OaXP+4n2H/tp1f/7eeYP+0m13/tZxe/7OaXP+3nmD/s5pc/7uiZP+GZTv/g2I4/7WcXv+3nmD/tJtd/7OaXP+2nV//t55g/7eeYP+3nmD/tp1f/7WcXv+1nF7/tZxe/7ifYf+zmlz/hWQ6/4FgNv+2nV//tKaC/7OaXP+zmlz/s5pc/7WcXv+3nmD/tp1f/7KZW/+1nF7/tJtd/7WcXv+3qYX/tp1f/4RjOf+FZDr/tZxe/7eeYP+zmlz/tZxe/7WcXv+2nV//uJ9h/7GYWv+ymVv/tZxe/7SbXf+3nmD/sJdZ/7eeYP+FZDr/hGM5/4RjOf+FZDr/hWQ6/4RjOf+EYzn/hmU7/4RjOf+EYzn/g2I4/4JhN/+EYzn/hGM5/4JhN/+GZTv/g2I4/w==",chest_top:"gmE3/4BfNf+EYzn/hGM5/4NiOP+DYjj/gmE3/4VkOv+DYjj/gmE3/4BfNf+AXzX/f140/4FgNv+EYzn/gmE3/4JhN//QtG3/zrJr/9G1bv/Osmv/0rZv/9O3cP/Osmv/zrJr/9C0bf/QtG3/zbFq/9G1bv/QtG3/z7Ns/4JhN/+DYjj/y69o/6+hff/Lr2j/z7Ns/86ya//QtG3/0LRt/82xav/Ps2z/0bVu/86ya//Osmv/saN//8ywaf+DYjj/g2I4/9G1bv/QtG3/0rZv/8+zbP/Osmv/0LRt/9C0bf/QtG3/z7Ns/8+zbP/QtG3/zLBp/82xav/QtG3/hGM5/4BfNf/QtG3/1bly/8+zbP/QtG3/0LRt/86ya//NsWr/0LRt/9K2b//QtG3/0LRt/8uvaP/Ps2z/0bVu/4JhN/+AXzX/zbFq/86ya//Osmv/0LRt/86ya//QtG3/z7Ns/86ya//QtG3/zrJr/9G1bv/MsGn/zbFq/8ywaf+DYjj/g2I4/86ya//QtG3/zrJr/9G1bv/RtW7/0LRt/9G1bv/Ps2z/zbFq/86ya//QtG3/zrJr/82xav/Ps2z/hGM5/4ZlO//RtW7/0rZv/8+zbP/RtW7/0LRt/8ywaf/Ps2z/z7Ns/8+zbP/QtG3/z7Ns/8+zbP/RtW7/zLBp/4VkOv+EYzn/zrJr/9K2b//NsWr/zrJr/9C0bf/RtW7/y69o/86ya//Osmv/0LRt/8+zbP/Ps2z/z7Ns/9G1bv+BYDb/hGM5/9G1bv/Osmv/0bVu/8+zbP/Osmv/zrJr/8+zbP/RtW7/z7Ns/9C0bf/RtW7/zbFq/9C0bf/RtW7/gmE3/4JhN//NsWr/zLBp/82xav/RtW7/0bVu/8ywaf/Osmv/zrJr/8+zbP/Osmv/z7Ns/86ya//Ps2z/0LRt/4FgNv+CYTf/zrJr/8+zbP/Stm//0LRt/9K2b//Osmv/zbFq/9G1bv/Tt3D/zLBp/9G1bv/Ps2z/0LRt/8+zbP+FZDr/hmU7/8+zbP/MsGn/zrJr/9C0bf/QtG3/0LRt/8+zbP/QtG3/zrJr/82xav/QtG3/zrJr/8+zbP/QtG3/gmE3/4VkOv/QtG3/r6F9/82xav/NsWr/zrJr/8+zbP/QtG3/z7Ns/82xav/Osmv/zLBp/82xav+won7/1bly/4JhN/+CYTf/zrJr/82xav/RtW7/0bVu/86ya//NsWr/0rZv/9K2b//Osmv/0bVu/8+zbP/QtG3/zbFq/9C0bf+IZz3/hWQ6/4FgNv+DYjj/gmE3/4JhN/+DYjj/gF81/4NiOP+DYjj/gmE3/4NiOP+CYTf/hGM5/4RjOf+EYzn/gWA2/w==",clay:"xsXQ/8zG0v/GxdH/zsTQ/8bBz//Jw9D/y8PT/8vF0f/Lw9H/yMTR/8jCzv/Jw9D/ysbV/8nEz//Iv87/y8LR/8jEz//Jwc3/ysPS/8fC0v/Lw9X/ysXS/8fF0v/JxtT/ycXT/8jE0//KxM//y8XS/8fE0v/HxNL/zMbS/8nGz//Iw9H/xsTP/8rF0f/LxtL/yMTO/8jG0f/Jws//y8PQ/8jE0P/IwdT/ysXS/8rE0v/JxNL/ysTQ/8rF0P/IxND/ycPT/8nG0f/IxND/ycPR/8jDzv/Mw9D/zMLP/8rG1f/IwtL/ycbP/8jE0P/IxM//yMPR/8rD0//Ix9L/y8fR/8jD0//IwdH/ycXS/8zF0v/GxM3/yMLP/8jF0P/JxtL/ycbP/8nFz//JxNH/ycTQ/8fAzv/Lxc//x8XQ/8vH0//Hw8//yMXU/8nFz//JwtH/ysbR/8rE0f/Mw9P/ycPR/8nGz//Iws//x8XS/8nC0f/IxND/ycTT/8zFzv/KwtP/x8TQ/8fC0P/KxtH/ysLN/8nA0P/GxdD/xsPQ/8fB0//LxND/y8fT/8jG0P/GwNH/ycLR/8vG0P/HwtH/y8TQ/8nD0P/JxND/xr/R/8nGz//NyNL/yMTR/8vH0//Lxs//ysTR/8vF0v/Gw9D/x8XQ/8vD0v/JxNL/ysTO/8vIz//Iws7/yL/O/8nF0f/Gw8//yMHP/8nF0f/IxNP/ysHO/8jD0f/Iw9H/ycTP/8TF0f/JwtD/x77S/8nEz//Hw9D/ysLR/8jF0v/IxNH/ysXV/8vF0P/Hws3/ycXS/8fA0P/Jx9P/zMTQ/8nGzv/Jw8//yMXT/8zI0P/Ix9L/xcDS/8zF0//IwdD/yMPR/8vB0v/KxdD/x8fS/8rD0P/Iv8//x8HR/8vE0v/LxNL/x8TQ/8nA0//KxND/zcXQ/8vH0//JxND/y8XS/8nF1P/KxNL/xcTO/8rG0//Kx9T/x8TR/8fE0P/KxtH/yMLR/8fHz//LxdX/ycXS/8rG0P/KxdD/zsTT/8nDz//MxNL/x8PO/8XE0f/FwdD/y8TR/8fEzv/Kw9D/ysPQ/8vF0P/KxdL/ycHP/8fB0P/Nyc//yb/O/8jG0//HwdP/ysbV/8bBz//Lx9H/ysjT/8vF1P/KxNH/zMbS/8XB0v/LxtD/yMLS/8rF0P/JxdH/x8TP/8fD0P/LxdD/zMbT/8jC0P/Iw9P/ysbR/8jIzv/Kw8//y8bP/8zF0//Gw9T/zcTQ/8rG0f/OxNP/ycPQ/8rG0//KxdL/ycXT/8zE0P/Jw9L/y8LP/8vG0v/Ix9L/xsPS/8jD0f/KxdP/y8bT/8vF0v/HvtL/y8bQ/8nI0f/GwtL/ycTQ/w==",clay_lump:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADa3+z/2t/s/6evwv+nr8L/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnr8L/2t/s/9rf7P/a3+z/p6/C/6evwv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnr8L/2t/s/9rf7P/a3+z/p6/C/6evwv+DjaL/b3aH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAp6/C/6evwv/a3+z/p6/C/6evwv+DjaL/g42i/292h/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIONov+nr8L/p6/C/6evwv+DjaL/g42i/292h/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABvdof/g42i/4ONov+DjaL/b3aH/292h/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG92h/9vdof/b3aH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",coal_block:"JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8vLy//LCws/y4uLv8sLCz/LS0t/ywsLP8rKyv/LCws/ywsLP8rKyv/MDAw/yoqKv8oKCj/Kioq/yQkJP8kJCT/LCws/y0tLf8qKir/LS0t/ysrK/8qKir/LS0t/zk5Of8wMDD/KCgo/y0tLf8sLCz/KSkp/zAwMP8kJCT/JCQk/ywsLP8uLi7/OTk5/ykpKf8rKyv/LCws/y4uLv8uLi7/OTk5/y0tLf8sLCz/LS0t/ywsLP8tLS3/JCQk/yQkJP8oKCj/LS0t/y4uLv8tLS3/LCws/ysrK/8rKyv/LS0t/ysrK/8tLS3/LCws/ysrK/85OTn/MDAw/yQkJP8kJCT/Li4u/ywsLP8tLS3/LCws/ysrK/8pKSn/LS0t/y8vL/8sLCz/LS0t/ywsLP8uLi7/LS0t/ysrK/8kJCT/JCQk/ywsLP8rKyv/Ly8v/ysrK/8tLS3/OTk5/y4uLv8rKyv/LCws/ywsLP8tLS3/LCws/y0tLf8tLS3/JCQk/yQkJP8tLS3/Li4u/ywsLP8sLCz/Kysr/ysrK/8pKSn/LCws/ysrK/8sLCz/LCws/ywsLP8wMDD/MTEx/yQkJP8kJCT/LS0t/y4uLv8sLCz/LCws/y8vL/8oKCj/MDAw/ysrK/8pKSn/LS0t/ywsLP8pKSn/KSkp/y0tLf8kJCT/JCQk/yoqKv85OTn/Li4u/ywsLP8sLCz/Ly8v/ygoKP85OTn/Kysr/ywsLP8sLCz/LCws/zk5Of8tLS3/JCQk/yQkJP8tLS3/LCws/zk5Of8tLS3/LS0t/ywsLP8sLCz/MDAw/ywsLP8sLCz/Kysr/yoqKv8oKCj/KSkp/yQkJP8kJCT/LCws/ysrK/8qKir/LCws/yoqKv8sLCz/Kysr/ywsLP8sLCz/LS0t/ywsLP8uLi7/LCws/ywsLP8kJCT/JCQk/ysrK/8sLCz/Kysr/y0tLf8uLi7/LS0t/ywsLP8sLCz/Ly8v/zk5Of8tLS3/Kysr/y4uLv8sLCz/JCQk/yQkJP8tLS3/LCws/ysrK/85OTn/MDAw/y0tLf8qKir/Kysr/y0tLf8qKir/OTk5/ywsLP8sLCz/Kysr/yQkJP8kJCT/LCws/ysrK/8wMDD/LS0t/y4uLv8rKyv/LCws/y4uLv8rKyv/LS0t/yoqKv8qKir/LS0t/y0tLf8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/yQkJP8kJCT/JCQk/w==",coal_lump:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACljIz/pYyM/4dycv+HcnL/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHcnL/pYyM/6WMjP+ljIz/h3Jy/4dycv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHcnL/pYyM/6WMjP+ljIz/h3Jy/4dycv9mVlb/SkpK/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAh3Jy/4dycv+ljIz/h3Jy/4dycv9mVlb/ZlZW/0pKSv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGZWVv+HcnL/h3Jy/4dycv9mVlb/ZlZW/0pKSv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABKSkr/ZlZW/2ZWVv9mVlb/SkpK/0pKSv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEpKSv9KSkr/SkpK/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",cobble:"YmJh/1xcXP99fX3/fHx8/1tcW/9cXFz/XVxc/19fXv+AgID/d3d4/1hYWf+QkJD/i4uL/1tbXP9XV1f/eXl5/4mKiv+Lior/XmBe/1tbWv+KiYr/iIeI/4WFhv+MjIz/VlVV/1hYWP+AgH//eXl5/3p7e/+OjY3/XV1d/1paWf9/gH//jY2M/11dXf+Bg4H/e3x7/318fP93d3j/e3t7/4uLi/9aWVn/e3p6/35+fv9cXFz/XV1c/11cXP+AgID/fn9+/3p5ev+Liov/YGBg/319fv98fXz/WFdX/1paWv9cXFz/WFdY/319ff9aW1v/ioqK/5OTk/+Li4v/YGBf/3x7e/95eXj/iYqJ/1pZWf9YWFn/X15e/42Ojf+UlZT/X19f/1dXWP9hYWL/e3t8/3x8fP95eHn/k5KR/1lZWv9+fn7/iouL/1ZXV/9aWVr/kpKS/19fX/95eXn/d3Z2/42Njf9bW1v/W1tb/15dXf93d3f/XFxc/1paWf9bXFz/Xl5e/1ZWVv+Jior/iIiI/3t7e/+NjYz/Xl9f/3t6ev97e3v/XFxc/4qLi/+EhYX/Wlpa/4qLi/+QkI//jIyM/1hYWP+AgID/fn5+/4KDgv99fXz/kI+Q/1xdXf9ZWVr/XFtc/3p5ev96enr/jo6O/15gX/+IiIn/dXR0/31+fv9jYmL/gYGA/31+ff9/gID/kZCQ/1pZWv9cXFz/V1dW/39/fv9/fn7/iomK/1lZWP9YWVn/fHx7/3x8fP9YV1j/i4uK/1hZWP9ZWFn/enp6/1RTVP+JiYr/jY2N/42Njf9cXVz/WVhY/1paW/9XVlj/fHx8/3l4ef9aWVr/j4+P/3t7e/+LjIz/Xl5d/1pbW/9gYGD/fXx7/318ff94eHn/iIeI/5KRkf+Liov/Wlpa/1ZXV/9aW1v/fHx8/318fP93dnf/XFtb/1hXWP+PkI//X19f/3x8e/9/gID/d3h5/4OEhP97enr/iYmJ/1VUVP9aWlr/dHR0/3l7ev97fHz/YWFh/19eX/+Qj4//fH18/1taWv9eXl3/e3t7/3p6ev99fn7/Xl9f/19fXv+IiIj/iYmJ/2RlZf97enr/fXx8/4+Qj/9ZWVn/eXh4/1ZWVv+TlJT/jYyM/1laWv9ZWln/VlZX/2BgYP+Cg4L/dnZ3/359ff+Ojo3/Wlpa/15dXf9+fn7/i4qK/1paWv+Li4z/f4B//31+fv+Pj4//W1xb/4mIiP9WVVX/XF1c/3l4eP9/f3//e3x7/1dWVv+Liov/fHx8/4uKiv9eXV3/WFhY/3Z3d/98fHz/WVlZ/3l6ef92dXb/j46O/4SEhf9ZWlv/Wlpa/15fXf95enn/f35+/w==",copper_block:"2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/9jBr//Ywa//2MGv/7yQdP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9a1nP/JoYb/2KeM/9injP/Yp4z/yZt+/8mbfv/JoYb/yaGG/9jBr/+8kHT/2KeM/9injP/JoYb/yaGG/8mhhv/WtZz/1rWc/8mhhv/Yp4z/2KeM/9injP/Jm37/yZt+/8mhhv/Ywa//vJB0/9a1nP/Yp4z/2KeM/8mhhv/JoYb/yaGG/9a1nP/WtZz/yaGG/9injP/Yp4z/2KeM/8mbfv/Jm37/2MGv/7yQdP/WtZz/1rWc/9injP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9a1nP/JoYb/2KeM/9injP/Yp4z/yZt+/9jBr/+8kHT/yaGG/9a1nP/WtZz/2KeM/9injP/JoYb/yaGG/8mhhv/WtZz/1rWc/8mhhv/Yp4z/2KeM/9injP/Ywa//vJB0/8mhhv/JoYb/1rWc/9a1nP/Yp4z/2KeM/8mhhv/JoYb/yaGG/9a1nP/WtZz/yaGG/9injP/Yp4z/2MGv/7yQdP/JoYb/yaGG/8mhhv/WtZz/1rWc/9injP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9a1nP/JoYb/2KeM/9jBr/+8kHT/yZt+/8mhhv/JoYb/yaGG/9a1nP/WtZz/2KeM/9injP/JoYb/yaGG/8mhhv/WtZz/1rWc/8mhhv/Ywa//vJB0/8mbfv/Jm37/yaGG/8mhhv/JoYb/1rWc/9a1nP/Yp4z/2KeM/8mhhv/JoYb/yaGG/9a1nP/WtZz/2MGv/7yQdP/Yp4z/yZt+/8mbfv/JoYb/yaGG/8mhhv/WtZz/1rWc/9injP/Yp4z/yaGG/8mhhv/JoYb/1rWc/9jBr/+8kHT/2KeM/9injP/Jm37/yZt+/8mhhv/JoYb/yaGG/9a1nP/WtZz/2KeM/9injP/JoYb/yaGG/8mhhv/Ywa//vJB0/8mbfv/Yp4z/2KeM/8mbfv/Jm37/yaGG/8mhhv/JoYb/1rWc/9a1nP/Yp4z/2KeM/8mhhv/JoYb/2MGv/7yQdP/JoYb/yZt+/9injP/Yp4z/yZt+/8mbfv/JoYb/yaGG/8mhhv/WtZz/1rWc/9injP/Yp4z/yaGG/9jBr/+8kHT/yaGG/8mhhv/Jm37/2KeM/9injP/Jm37/yZt+/8mhhv/JoYb/yaGG/9a1nP/WtZz/2KeM/9injP/Ywa//vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/7yQdP+8kHT/vJB0/w==",copper_ingot:"2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2NjYANjY2ADFjEv/xYxL/9jY2ADY2NgA2NjYANjY2ADY2NgAMzNFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMWMS//FjEv/6t+y/+DQmP/FjEv/2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAxYxL/8WMS//g0Jj/6t+y//Lt5v/q37L/4NCY/8WMS//Y2NgA2NjYANjY2ADY2NgAAAAAAAAAAADFjEv/xYxL/+rfsv/g0Jj/5dqu/+DQmP/q37L/8u3m/+rfsv/g0Jj/xYxL/9jY2ADY2NgA2NjYAAAAAADFjEv/28uS/+rfsv/y7eb/6t+y/+DQmP/l2q7/4NCY/+rfsv/y7eb/xYxL/8WMS//FjEv/2NjYANjY2ADFjEv/xYxL/9vLkv/by5L/6t+y//Lt5v/q37L/4NCY/+Xarv/FjEv/xYxL/8y7cv/q14P/9a5c/8WMS//FjEv/6teD/8y7cv/FjEv/28uS/9vLkv/q37L/8u3m/8WMS//FjEv/zLty/+rXg//q14P/9a5c/9qSPv/FjEv/xYxL//WuXP/q14P/zLty/8WMS//by5L/xYxL/8WMS//Mu3L/6teD/+rXg//1rlz/9a5c/9qSPv/FjEv/2NjYANjY2ADFjEv/9a5c/+rXg//Mu3L/xYxL/8y7cv/q14P/6teD//WuXP/1rlz/2pI+/8WMS//FjEv/2NjYANjY2AAzM0UAAAAAAMWMS//1rlz/6teD/8WMS//q14P/9a5c//WuXP/akj7/xYxL/8WMS//Y2NgA2NjYANjY2ADY2NgAAAAAADMzRQAAAAAAxYxL//WuXP/FjEv/9a5c/9qSPv/FjEv/xYxL/9jY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAMzNFAAAAAADFjEv/xYxL/8WMS//FjEv/2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAzM0UAAAAAAAAAAAAAAAAA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAzM0UAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAA==",desert_sand:"/695//+2f///r3P//8SY//+gdP//rG7//6lw//+mdP//tnr//7Nr//+5fP//sH///8SY///Mt///tYj//6GC//+mc///sXz//6Z6//+jcf//qnv//6uE//+qh///r3v//6lx//+rc///qHv//6Z2//+gZ///xJj//61t//+peP//rXP//6N0//+tev//q3j//6x6//+scf//pHz//6Z1///Ij///zLf//7CG//+tdv//r3z//69q///Hrv//rm7//6By//+ycf//qnv//6p2//+qd///tnH//7Fu//+nfP//olz//8SY///Io///p3///7Ft//+hdv//pWT//6tz//+qdv//p3///55+///EmP//rYH//6h6//+ddP//sXj//6Vo//+mc///nXT//8eg///Env//rW7//6Jv//+mff//xqr//5+B//+lbv//yK7//8SY//+6mP//nHf//697//+obf//nXT//66E//+yeP//o3r//6Zn//+3dP//r3H//7F4//+mdv//rYL//6p2//+ngf//qnb//7B///+tbv//qXL//593//+tif//pm///7Zx//+lg///q3P//7F7//+mef//pXD//6N0//+ndP//r3f//6Z2//+mef//tpb//6t0//+lcP//o3D//6h5//+ve///rG7//6F2//+sbv//p3v//5eD//+kdv//rnD//51u//+se///tnr//7ei///EsP//tXf//8SY//+qdv//rH///692//+kdf//r3H//6p7//+yd///qn7//6p4//+qgP//vaz//7F8//+le///r2r//6Ju///BoP//xJn//7R4//+oev//pW7//6J3//+0e///vZr//76X//+mc///qmb//7F8//+lcf//pHX//614//+sdP//p3v//8Wa///Dpv//qGz//7+g//+qb///o3H//6lp///Apf//yK7//6uE//+vc///oHX//6Vk//+vfP//sXr//6Vw//+raP//qXj//6Z9//+2cf//qnb//62A//+ydf//m3P//72l///Hrv//oHv//6B0//+0fP//qnv//7V3//+obf//qX3//7R1//+ndf//qoH//6Z2//+mdv//pm///7Fu//+mc///vJ7//65u//+pfv//rXf//616//++nf//u57//7B1//+jcf//qG3//558//+ucP//l27//6d7//+qe///tHL//6Bz///EmP//rHX//51e//+0av//r3v//6Rt//+oZv//om7//8SY//+8qf//tnr//7J3//+rdP//xJj//6hv//+tgP//tHX//8SY//+lgv//o3b//6Z2//+ndf//rX7//656//+hd///qnX//8SY/w==",desert_sandstone:"/6Jk//+aav//kGX//5Fo//+FXP//mHn//51+//+whv//kWT//5tn//+obf//iF3//4hi//+Se///qID//7h///+YX///n2P//4hS//+hWv//nV7//5VX//+EU///f0z//4lX//+eYf//lmT//6R9//+vh///r3v//6Vj//+nbP//tYX//6d+//+9if//r2j//7Ro//+uZP//pFz//6Fi//+XW///lmD//59m//+lZv//pFz//6Bd//++iP//vYj//4JX//+kfv//nXv//7B///+OX///poT//6+Y//+4k///tHj//6Fa//+fXf//i13//6SA//+eeP//qoT//4dh//+CV///f1v//5Fd//+KYv//hlD//4xX//+TWf//jl3//4xf//+daf//lGn//5Bn//9+Xf//gmD//4Fc//+BXf//qGf//6Bd//+mY///qWD//7mE//+5hP//r2L//6lg//+kYv//n2b//6Vj//+cYv//lVr//6Fi//+qZv//rmr//7lq///Giv//uYT//5x6//+KXf//j2n//6Br//+WZP//l1///59j//+UVP//pmj//6t6//+2g///zqP//76J//+9h///u4D//6R+//+LXP//g1n//59o//+DYv//iF///6yI//+5hv//tIP//5tn//+ibv//g17//4Rf//98X///pWT//7Zr//+uY///qGH//5VV//+gXf//nl///59j//+dYf//j2P//4Rg//+CY///jWb//5Bj//+OZ///k2D//66U//+hgP//kmH//5Rf//+fYv//ilX//6Vb//+iYv//n2b//41Z//+cX///nFz//6Jd//+sa///pmv//5lf//+DWv//hF///3hg//+HYf//jmT//51+//+ff///sIP//7Z///+kf///pH3//6Bk//+qdv//x5///8ec//+3hP//ml3//41P//+eWv//qGH//5xf//+fY///l1///59g//+UXP//ilf//4Rd//+HYf//fVr//5Ne//+gZ///lmD//65j//+0e///onb//6eC//+faf//sWj//7N///+kfP//nnz//5Rq//+ZZf//klv//6to//+TXv//qG3//5Zs//+wh///tYD//6lo//+lcf//flv//35Y//+dZv//q2f//69o//+9bf//smL//6db//+lWv//uG3//51e//+IVP//noH//5R4//+pf///ilj//6Fj//+hYf//kGf//41g//+TZP//pmP//76C//+qe///m37//5t+//+nfv//toL//5Bh//+gZP//g1r//6Z+//+yiv//r3v//5db//+KVf//qX7//5p7//+igP//glf//5lb//+KWP//mnD//6eC/w==",diamond:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WJeq/1iXqv9Yl6r/WJeq/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/Z9Tl/7r9//+6/f//uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/Z9Tl/1iXqv9n1OX/Z9Tl/2fU5f9Yl6r/Z9Tl/1iXqv////8A////AP///wD///8A////AP///wD///8AWJeq/2fU5f+6/f//WJeq/1iXqv9Yl6r/uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/Z9Tl/7r9//+6/f//uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9n1OX/uv3//2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWJeq/2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/////AP///wD///8A////AP///wD///8A////ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/ALr9/wC6/f8Auv3/AA==",diamond_block:"RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/84uOL/RoOT/7r9//+6/f//uv3//7r9//+6/f//uv3//7r9//+6/f//uv3//7r9//9Gg5P/f+X0/0aDk/9Gg5P/OLji/zi44v9Gg5P/uv3//7r9//+6/f//uv3//7r9//+6/f//uv3//7r9//9Gg5P/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/OLji/0aDk/+6/f//RoOT/0aDk/9Gg5P/RoOT/7r9//9Gg5P/f+X0/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Gg5P/f+X0/3/l9P9/5fT/f+X0/0aDk/9Gg5P/OLji/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0aDk/9/5fT/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/0aDk/9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0aDk/9/5fT/f+X0/0aDk/9Gg5P/OLji/zi44v9Gg5P/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Gg5P/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/RoOT/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/zi44v9Gg5P/SMfy/0jH8v9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/f+X0/0aDk/9Gg5P/OLji/zi44v84uOL/OLji/0aDk/9Ix/L/SMfy/0jH8v9Ix/L/RoOT/3/l9P9/5fT/f+X0/3/l9P9Gg5P/RoOT/zi44v84uOL/OLji/0aDk/8wncH/RoOT/0aDk/9Gg5P/RoOT/zCdwf9Gg5P/f+X0/3/l9P9/5fT/RoOT/0aDk/84uOL/OLji/0aDk/8wncH/MJ3B/zCdwf8wncH/MJ3B/zCdwf8wncH/MJ3B/0aDk/9/5fT/f+X0/0aDk/9Gg5P/OLji/0aDk/8wncH/MJ3B/zCdwf8wncH/MJ3B/zCdwf8wncH/MJ3B/zCdwf8wncH/RoOT/3/l9P9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/0aDk/9Gg5P/RoOT/w==",dirt:"i2xS/4lqUP+Rclj/i2xS/4VmTP+TdFr/lXZc/4tsUv+HaE7/jW5U/4tsUv+DZEr/i2xS/5h5X/+LbFL/jW5U/4VmTP+LbFL/kXJY/4tsUv+TdFr/j3BW/4BhR/+LbFL/i2xS/4tsUv+FZkz/kXJY/4prUf+PcFb/i2xS/5JzWf+LbFL/i2xS/4JjSf+IaU//hmdN/4prUf+LbFL/i2xS/49wVv+Ob1X/iHls/4tsUv+LbFL/h2hO/4tsUv+Rclj/j3BW/4tsUv+LbFL/i2xS/4prUf+LbFL/fl9F/45vVf+LbFL/i2xS/4tsUv+Ob1X/jm9V/4hpT/+PcFb/i2xS/4lqUP+LbFL/i2xS/4RlS/+IaU//jm9V/5d4Xv+LbFL/hGVL/4tsUv+QcVf/kHFX/41uVP+GZ03/iGlP/4tsUv+LbFL/i2xS/4h5bP+LbFL/i2xS/4lqUP+Rclj/iWpQ/45vVf+GZ03/i2xS/4tsUv+IaU//i2xS/4tsUv+Ka1H/i2xS/4xtU/+Vdlz/i2xS/4tsUv+PcFb/i2xS/41uVP+Sc1n/jW5U/5V2XP+LbFL/iGlP/4tsUv+MbVP/i2xS/49wVv+LbFL/i2xS/4tsUv+LbFL/i2xS/49wVv+LbFL/i2xS/4tsUv+Ob1X/i2xS/4tsUv+LbFL/i2xS/4ZnTf+LbFL/kXJY/4tsUv+MbVP/i2xS/45vVf+LbFL/gWJI/4h5bP+LbFL/i2xS/49wVv+LbFL/kHFX/5FyWP+GZ03/i2xS/45vVf+Wd13/i2xS/35fRf+FZkz/jG1T/49wVv+LbFL/i2xS/4lqUP+LbFL/hWZM/4tsUv9/YEb/imtR/4tsUv+LbFL/knNZ/4tsUv+LbFL/h2hO/4tsUv+LbFL/h2hO/4tsUv+MbVP/i2xS/4prUf+LbFL/jG1T/4prUf+TdFr/i2xS/4tsUv+Ob1X/hmdN/49wVv+Rclj/i2xS/4tsUv+LbFL/i2xS/4tsUv+QcVf/i2xS/4tsUv+FZkz/l3he/49wVv+JalD/i2xS/4BhR/+LbFL/kHFX/5FyWP+Ka1H/i2xS/4tsUv+GZ03/kXJY/4tsUv+CY0n/g2RK/4lqUP+LbFL/fl9F/4tsUv+Ka1H/kHFX/4prUf+FZkz/iGlP/5FyWP+GZ03/iWpQ/4tsUv+LbFL/i2xS/4VmTP+LbFL/hmdN/49wVv+JalD/iHls/4tsUv+LbFL/i2xS/4tsUv+LbFL/gWJI/5FyWP+MbVP/iHls/4lqUP+LbFL/iWpQ/4NkSv+LbFL/i2xS/4tsUv+LbFL/i2xS/4tsUv+Ka1H/i2xS/4tsUv+QcVf/imtR/5h5X/+TdFr/jW5U/w==",dry_grass:"sZZV/5iMU/+SgVH/l4ZU/4p6Tv+YjVX/sZNT/4+DUv+Uilb/mYtT/7KWVv+xkVP/mI9V/7GUVP+WiFL/lohT/7GVVP+vj1P/j4FR/4t+T/+xk1T/l45V/5eMVP+vkVL/lIVR/6uSVP+VhVH/spdY/7GVVP+ymFf/r49T/7KYVf+XiVT/kIJS/4h3Tf+ymFX/spNW/4+DUf+ylFX/sZhW/6uMUf+ViFX/sJdW/5mNVf+ThVT/mItV/6+SU/+XilX/mIlV/5iMU/+yl1f/spdX/7KXVf+mlFj/i4BP/5eJU/+yllb/jX1R/7OZV/+ZjFb/mo5V/46AUP+WiVT/sZRU/4l3TP+wlVX/mo9V/7KYVv+bkVf/lYhW/7KYVv+xlFT/spdX/42AUP+YilT/mYxW/5qPVv+Me07/l4pT/5iNVf+Hd0z/inpN/5iKVP+ShlX/lYhS/7CRUf+Me07/l4ZT/7GTVP+ymFf/sJBU/5mPVv+YjFP/lohS/7KXV/+PgFH/koNS/5aJVP+ckFj/iXhM/4p5Tf+ViFP/spdW/7GUVf+WhlL/sZhW/5WKU/+LfE//spdX/46BUf+OfU//sZZU/7CVVf+yklT/sZNU/4t+T/+NeU7/spZW/6+RUv+Zj1X/jHtP/5iLVv+xk1T/k4RP/7GUVP+ylFP/kYJS/5aLU/+xllb/mY5W/4t7Tv+vlFP/r5BU/5aIUv+zmFj/l4hT/5SFUv+YjFT/kYNP/7KXV/+VhVH/l4ZU/7KWVv+ViFP/l4tT/5WHVv+LflH/l4hU/5eKVv+Yi1b/sZdX/49/Uf+XiVP/j4FQ/4x/UP+WiVP/mI1W/5CEUv+TiFX/mo9V/5aHU/+PgVD/sZRU/5mOV/+XilT/loZS/7KUVf+Yj1b/koVT/4h0Sv+Pg1H/intO/5KFUv+OgVH/sZBT/7KYVv+ylVb/splX/5mLVv+QglH/mIhU/42DU/+wklP/spRV/7GYVv+Hdkr/j4NR/5mPVf+XiVP/k4RP/5eKVv+Th1T/sZJU/7CUUv+IeE7/mpJX/5OHU/+LgFD/i3lO/7CQU/+bkFf/sJRU/5GFU/+wlFX/mI1V/7GWVf+xllX/mIpT/7KWVv+VhlP/jYBR/5SIVv+YilX/inpP/7CTVf+Mfk//mI1V/7GUU/+wklP/sJFU/7CSVP+ShFL/mItV/7GTVP+Sg1D/spRU/5KBUP+Hd0v/rpBS/5iNV/+Le1D/h3RJ/6+RU/+XjlT/jIFQ/4x7T/+LeE//k4dS/5aLVP+zmVf/joBQ/7CTVv+RgU3/lYZR/5eMVP+vklP/sJFT/4+DUv+xl1X/inlM/4l4S/+RhVP/l4pU/5iNVf+vkVP/mIlV/w==",flint:"iYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAImJiQCJiYkAiYmJAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8A////AP///wD///8ARERE/////wD///8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wD///8ARERE/+Dg4P9ERET/////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AERERP/BwcH/iYmJ/0RERP////8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8A////AERERP/BwcH/iYmJ/2tra/9ERET/////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AOPHgABERET/wcHB/4mJif9ra2v/RERE/////wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wBERET/iYmJ/4mJif9ra2v/a2tr/0RERP////8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8ARERE/4mJif9ra2v/a2tr/0RERP////8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wBERET/RERE/0RERP////8A////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AiYmJAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AImJiQD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCJiYkA////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AiYmJAA==",furnace_bottom:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv+CgoL/fn5+/35+fv9+fn7/fn5+/4KCgv9+fn7/fn5+/319ff99fX3/fX19/35+fv+CgoL/goKC/1ZWVv9WVlb/fn5+/35+fv9/f3//fn5+/35+fv9/f3//fn5+/35+fv+CgoL/goKC/4KCgv99fX3/fn5+/39/f/9WVlb/VlZW/319ff9+fn7/fn5+/35+fv99fX3/fn5+/35+fv9+fn7/fn5+/319ff9+fn7/f39//35+fv99fX3/VlZW/1ZWVv99fX3/f39//39/f/9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/35+fv9+fn7/f39//1ZWVv9WVlb/goKC/35+fv9+fn7/f39//39/f/9+fn7/fn5+/4KCgv9+fn7/f39//4KCgv+CgoL/fn5+/35+fv9WVlb/VlZW/39/f/9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/35+fv9/f3//f39//35+fv99fX3/VlZW/1ZWVv9/f3//goKC/4KCgv9/f3//fn5+/319ff99fX3/fX19/319ff99fX3/fX19/319ff99fX3/fX19/1ZWVv9WVlb/fX19/319ff9+fn7/fX19/35+fv9/f3//f39//39/f/9+fn7/fn5+/319ff99fX3/fX19/4KCgv9WVlb/VlZW/35+fv9+fn7/goKC/35+fv9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/39/f/9/f3//VlZW/1ZWVv9+fn7/fn5+/35+fv9+fn7/fn5+/319ff99fX3/fn5+/35+fv9+fn7/goKC/4KCgv99fX3/fX19/1ZWVv9WVlb/fX19/39/f/9+fn7/fn5+/4KCgv9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/4KCgv9WVlb/VlZW/4KCgv+CgoL/goKC/39/f/9+fn7/fn5+/39/f/9/f3//f39//4KCgv+CgoL/f39//35+fv9+fn7/VlZW/1ZWVv+CgoL/fn5+/35+fv9/f3//f39//35+fv9+fn7/fX19/35+fv99fX3/fn5+/319ff99fX3/fX19/1ZWVv9WVlb/fn5+/39/f/9+fn7/fn5+/35+fv99fX3/fX19/319ff9+fn7/fX19/35+fv99fX3/fX19/319ff9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",furnace_front:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+Ojo7/jo6O/46Ojv+Pj4//jo6O/46Ojv8tLS3/LS0t/y0tLf8tLS3/kpKS/5KSkv+NjY3/j4+P/4+Pj/+Ojo7/jY2N/42Njf+Ojo7/jo6O/46Ojv8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf+Ojo7/j4+P/46Ojv+NjY3/jo6O/46Ojv+NjY3/kJCQ/5CQkP8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/46Ojv+Ojo7/j4+P/46Ojv+Ojo7/kpKS/46Ojv+Ojo7/ODg4/zg4OP84ODj/ODg4/zg4OP84ODj/ODg4/zg4OP+SkpL/jo6O/46Ojv+QkJD/jY2N/4+Pj/+Ojo7/j4+P/5KSkv+SkpL/j4+P/46Ojv+Ojo7/jo6O/46Ojv+Pj4//j4+P/46Ojv+NjY3/kpKS/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9/f3//fHx8/1ZWVv9+fn7/fHx8/319ff+BgYH/gICA/4CAgP9+fn7/VlZW/3t7e/97e3v/e3t7/4aGhv9+fn7/fX19/35+fv9WVlb/hoaG/35+fv8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf9+fn7/fX19/4CAgP+AgID/f39//4CAgP99fX3/VlZW/319ff8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/4aGhv98fHz/fHx8/319ff9WVlb/VlZW/1ZWVv8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/VlZW/1ZWVv9WVlb/e3t7/4aGhv+Ghob/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/y0tLf8tLS3/LS0t/39/f/9WVlb/fn5+/35+fv+Ghob/f39//zg4OP84ODj/ODg4/zg4OP84ODj/ODg4/zg4OP84ODj/ODg4/zg4OP98fHz/VlZW/35+fv+Ghob/fn5+/4GBgf9/f3//f39//319ff9WVlb/fHx8/3x8fP99fX3/fHx8/319ff98fHz/e3t7/1ZWVv98fHz/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",furnace_side:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+Ojo7/jo6O/46Ojv+Pj4//jo6O/46Ojv+Pj4//j4+P/46Ojv+SkpL/kpKS/5KSkv+NjY3/j4+P/4+Pj/+Ojo7/jY2N/42Njf+Ojo7/jo6O/46Ojv+NjY3/jo6O/4+Pj/+Ojo7/jo6O/42Njf+Ojo7/j4+P/46Ojv+NjY3/jo6O/46Ojv+NjY3/kJCQ/5CQkP+Ojo7/j4+P/42Njf+NjY3/jo6O/4+Pj/+Ojo7/jo6O/46Ojv+Ojo7/j4+P/46Ojv+Ojo7/kpKS/46Ojv+Ojo7/kJCQ/5CQkP+Ojo7/j4+P/5KSkv+Pj4//kJCQ/5KSkv+SkpL/jo6O/46Ojv+QkJD/jY2N/4+Pj/+Ojo7/j4+P/5KSkv+SkpL/j4+P/46Ojv+Ojo7/jo6O/46Ojv+Pj4//j4+P/46Ojv+NjY3/kpKS/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9/f3//fHx8/1ZWVv9+fn7/fHx8/319ff+BgYH/gICA/4CAgP9+fn7/VlZW/3t7e/97e3v/e3t7/4aGhv9+fn7/fX19/35+fv9WVlb/hoaG/35+fv99fX3/fX19/3x8fP98fHz/fX19/1ZWVv9+fn7/fX19/4CAgP+AgID/f39//4CAgP99fX3/VlZW/319ff99fX3/fX19/3x8fP98fHz/fX19/319ff9WVlb/hoaG/4aGhv98fHz/fHx8/319ff9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/e3t7/4aGhv+Ghob/hoaG/4CAgP9+fn7/VlZW/4CAgP+CgoL/goKC/4aGhv+Ghob/gYGB/39/f/9WVlb/fn5+/35+fv+Ghob/f39//35+fv+AgID/gICA/1ZWVv9+fn7/e3t7/319ff98fHz/fX19/3x8fP98fHz/VlZW/35+fv+Ghob/fn5+/4GBgf9/f3//f39//319ff9WVlb/fHx8/3x8fP99fX3/fHx8/319ff98fHz/e3t7/1ZWVv98fHz/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",furnace_top:"VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/5iYmP+YmJj/mJiY/1ZWVv9WVlb/d3d3/35+fv9/f3//fn5+/35+fv9/f3//fn5+/35+fv+CgoL/goKC/4KCgv99fX3/fn5+/5iYmP9WVlb/VlZW/3d3d/9+fn7/fn5+/35+fv99fX3/fn5+/35+fv9+fn7/fn5+/319ff9+fn7/f39//35+fv+YmJj/VlZW/1ZWVv93d3f/f39//39/f/9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/35+fv9+fn7/mJiY/1ZWVv9WVlb/d3d3/35+fv9+fn7/f39//39/f/9+fn7/fn5+/4KCgv9+fn7/f39//4KCgv+CgoL/fn5+/5iYmP9WVlb/VlZW/3d3d/9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/35+fv9/f3//f39//35+fv+YmJj/VlZW/1ZWVv93d3f/goKC/4KCgv9/f3//fn5+/319ff99fX3/fX19/319ff99fX3/fX19/319ff99fX3/mJiY/1ZWVv9WVlb/d3d3/319ff9+fn7/fX19/35+fv9/f3//f39//39/f/9+fn7/fn5+/319ff99fX3/fX19/5iYmP9WVlb/VlZW/3d3d/9+fn7/goKC/35+fv9+fn7/fn5+/319ff99fX3/fn5+/39/f/9+fn7/fn5+/39/f/+YmJj/VlZW/1ZWVv93d3f/fn5+/35+fv9+fn7/fn5+/319ff99fX3/fn5+/35+fv9+fn7/goKC/4KCgv99fX3/mJiY/1ZWVv9WVlb/d3d3/39/f/9+fn7/fn5+/4KCgv9+fn7/fn5+/4KCgv+CgoL/fn5+/35+fv9+fn7/fn5+/5iYmP9WVlb/VlZW/3d3d/+CgoL/goKC/39/f/9+fn7/fn5+/39/f/9/f3//f39//4KCgv+CgoL/f39//35+fv+YmJj/VlZW/1ZWVv93d3f/fn5+/35+fv9/f3//f39//35+fv9+fn7/fX19/35+fv99fX3/fn5+/319ff99fX3/mJiY/1ZWVv9WVlb/d3d3/3d3d/93d3f/d3d3/3d3d/93d3f/d3d3/3d3d/93d3f/d3d3/3d3d/93d3f/d3d3/5iYmP9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/1ZWVv9WVlb/VlZW/w==",glass:"//////////////////////////////////////////////////////////////////////////////////////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A//////////////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP//////////////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD//////////////////////////////////////////////////////////////////////////////////////////w==",gold_block:"8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH//Lkh//y5If/8uSH/8m5Uf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lgdf/gzlr/7Nph/+zaYf/s2mH/1sNT/9bDU//gzlr/4M5a//Lkh//JuVH/7Nph/+zaYf/gzlr/4M5a/+DOWv/y4HX/8uB1/+DOWv/s2mH/7Nph/+zaYf/Ww1P/1sNT/+DOWv/y5If/yblR//Lgdf/s2mH/7Nph/+DOWv/gzlr/4M5a//Lgdf/y4HX/4M5a/+zaYf/s2mH/7Nph/9bDU//Ww1P/8uSH/8m5Uf/y4HX/8uB1/+zaYf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lgdf/gzlr/7Nph/+zaYf/s2mH/1sNT//Lkh//JuVH/4M5a//Lgdf/y4HX/7Nph/+zaYf/gzlr/4M5a/+DOWv/y4HX/8uB1/+DOWv/s2mH/7Nph/+zaYf/y5If/yblR/+DOWv/gzlr/8uB1//Lgdf/s2mH/7Nph/+DOWv/gzlr/4M5a//Lgdf/y4HX/4M5a/+zaYf/s2mH/8uSH/8m5Uf/gzlr/4M5a/+DOWv/y4HX/8uB1/+zaYf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lgdf/gzlr/7Nph//Lkh//JuVH/1sNT/+DOWv/gzlr/4M5a//Lgdf/y4HX/7Nph/+zaYf/gzlr/4M5a/+DOWv/y4HX/8uB1/+DOWv/y5If/yblR/9bDU//Ww1P/4M5a/+DOWv/gzlr/8uB1//Lgdf/s2mH/7Nph/+DOWv/gzlr/4M5a//Lgdf/y4HX/8uSH/8m5Uf/s2mH/1sNT/9bDU//gzlr/4M5a/+DOWv/y4HX/8uB1/+zaYf/s2mH/4M5a/+DOWv/gzlr/8uB1//Lkh//JuVH/7Nph/+zaYf/Ww1P/1sNT/+DOWv/gzlr/4M5a//Lgdf/y4HX/7Nph/+zaYf/gzlr/4M5a/+DOWv/y5If/yblR/9bDU//s2mH/7Nph/9bDU//Ww1P/4M5a/+DOWv/gzlr/8uB1//Lgdf/s2mH/7Nph/+DOWv/gzlr/8uSH/8m5Uf/gzlr/1sNT/+zaYf/s2mH/1sNT/9bDU//gzlr/4M5a/+DOWv/y4HX/8uB1/+zaYf/s2mH/4M5a//Lkh//JuVH/4M5a/+DOWv/Ww1P/7Nph/+zaYf/Ww1P/1sNT/+DOWv/gzlr/4M5a//Lgdf/y4HX/7Nph/+zaYf/y5If/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/8m5Uf/JuVH/yblR/w==",gold_ingot:"2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2NjYANjY2ABoYRn/aGEZ/9jY2ADY2NgA2NjYANjY2ADY2NgAMzpFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhhGf9oYRn/6OeP/+jabP9oYRn/2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAAAAAAaGEZ/2hhGf/o2mz/6OeP/+fqwP/o54//6Nps/2hhGf/Y2NgA2NjYANjY2ADY2NgAAAAAAAAAAABoYRn/aGEZ/+jnj//o2mz/69s+/+jabP/o54//5+rA/+jnj//o2mz/aGEZ/9jY2ADY2NgA2NjYAAAAAABoYRn/69s+/+jnj//n6sD/6OeP/+jabP/r2z7/6Nps/+jnj//n6sD/aGEZ/2hhGf9oYRn/2NjYANjY2ABoYRn/aGEZ/+vbPv/r2z7/6OeP/+fqwP/o54//6Nps/+vbPv9oYRn/aGEZ/+Hjef/q21X/18Y0/2hhGf9oYRn/6ttV/+Hjef9oYRn/69s+/+vbPv/o54//5+rA/2hhGf9oYRn/4eN5/+rbVf/q21X/18Y0/7ilL/9oYRn/aGEZ/9fGNP/q21X/4eN5/2hhGf/r2z7/aGEZ/2hhGf/h43n/6ttV/+rbVf/XxjT/18Y0/7ilL/9oYRn/2NjYANjY2ABoYRn/18Y0/+rbVf/h43n/aGEZ/+Hjef/q21X/6ttV/9fGNP/XxjT/uKUv/2hhGf9oYRn/2NjYANjY2AAzOkUAAAAAAGhhGf/XxjT/6ttV/2hhGf/q21X/18Y0/9fGNP+4pS//aGEZ/2hhGf/Y2NgA2NjYANjY2ADY2NgAAAAAADM6RQAAAAAAaGEZ/9fGNP9oYRn/18Y0/7ilL/9oYRn/aGEZ/9jY2ADY2NgA2NjYANjY2ADY2NgA2NjYAAAAAAAAAAAAMzpFAAAAAABoYRn/aGEZ/2hhGf9oYRn/2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2AAAAAAAAAAAAAAAAAAzOkUAAAAAAAAAAAAAAAAA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAzOkUAAAAAAAAAAADY2NgA2NjYANjY2ADY2NgA2NjYANjY2ADY2NgA2NjYAA==",grass:"AKYs/wCYMP8AmzD/AJgw/wCLJf8AmTD/AJMs/wCXHv8AmCD/AJoy/wCeKf8Aoij/AJgw/wCqLv8Aky7/AJgw/wCmLP8AqC7/AJce/wCbIf8AlTD/AJYv/wCTLv8Apiz/AJYu/wCmLP8AmDD/AKku/wCjK/8ArDH/AKku/wCdJP8AlS7/AJwj/wCMJP8ArzP/AKYs/wCXHv8AmTD/AKgt/wCVK/8Alx7/AKYs/wCTLv8Alx7/AJgw/wCmLP8AmDD/AJgw/wCSLP8Aqi//AKgs/wCjKv8AmDD/AJce/wCYMP8Aqi//AIwl/wCeJf8AmjD/AJMn/wCXHv8AmDD/AKYs/wCMI/8AqC//AJIt/wChKv8AljH/AJUe/wCaMv8Apiz/AKYs/wCTHv8AljD/AJgw/wCVLv8AjCP/AJMu/wCZM/8Ajib/AJsg/wCYMP8AlyH/AJYv/wCfN/8AiyL/AJYv/wCWL/8Ali//AKkw/wCNLP8AmjH/AJgw/wCUMP8Alh//AJce/wCTLP8AjSr/AJAm/wCMIf8AmTH/AKYs/wCaMf8AmDD/AKUr/wCZMP8Alx7/AKYs/wCXHv8AiCH/AJgx/wCmLP8Apiz/AJw0/wCXHv8AjCP/AJMt/wCmLP8Ajyv/AIwh/wCWLv8Aqy7/AJgx/wCoLv8Apyz/AJsf/wCWL/8Apiz/AJYu/wCbIP8Apiz/AKUq/wCTLv8AlC//AJgw/wCWL/8AmjD/AJsy/wCaNP8AmS//AJIt/wCWL/8Ali//AJUv/wCUH/8AlyH/AJIt/wCPLP8AmC7/AJYv/wCWH/8AmC//AJYh/wCVH/8AmC//AJs2/wCcI/8AlSH/AJgw/wCPLP8Alx7/AJ82/wCYMP8AmC//AJgw/wCmLP8AmC//AJkh/wCJIf8Alx7/AIwh/wCZMP8AmR//AIIc/wCWL/8Aoir/AJsl/wCSLf8AniP/AJox/wCXHv8Apiz/AKYs/wCfNf8AiyL/AJgd/wCWL/8Akiz/AJkw/wCXMf8AliH/AKsv/wCoLf8AjCP/AJkw/wCXHv8Alx7/AI0o/wCqMP8AmC//AKMq/wCbI/8ApS3/AJUs/wCZIv8AmjD/AJQw/wCTLP8AmDD/AJYf/wCaIv8AlS7/AIgh/wCULf8Alx7/AJYv/wCpLv8AqCz/AKow/wCmLv8Alh//AJAp/wCcNv8AmDD/AJYv/wCTLv8AiB7/AKYs/wCYMP8AiSH/AIgh/wCmLP8Ali//AJce/wCMJP8AiSH/AJsy/wCWLv8Ajib/AJce/wCTLf8AmDD/AJUv/wCZMf8Apiz/AKYs/wCaIv8AnTL/AIwj/wCLJv8AmyP/AJUt/wCYMP8AqCv/AJUs/w==",grass_side:"AKYs/wCYMP8AmzD/AJgw/wCLJf8AmTD/AJMs/wCXHv8AmCD/AJoy/wCeKf8Aoij/AJgw/wCqLv8Aky7/AJgw/wCmLP8AqC7/AJce/wCbIf8AlTD/AJYv/wCTLv8Apiz/AJYu/wCmLP8AmDD/AKku/wCjK/8ArDH/AKku/wCdJP8AlS7/AJwj/wCMJP8ArzP/AKYs/wCXHv8AmTD/AKgt/wCVK/8Alx7/AKYs/wCTLv8Alx7/AJgw/wCmLP8AmDD/AJgw/wCSLP8Aqi//AKgs/wCjKv8AmDD/AJce/wCYMP8Aqi//AIwl/wCeJf8AmjD/AJMn/wCXHv8AmDD/AKYs/wCMI/8AqC//AJIt/wChKv8AljH/AJUe/wCaMv8Apiz/AKYs/wCTHv8AljD/AJgw/wCVLv8AjCP/AJMu/wCZM/8Ajib/AJsg/wCYMP8AlyH/AJYv/wCfN/8AiyL/AJYv/wCWL/8Ali//AKkw/wCNLP8AmjH/AJgw/wCUMP8Alh//AJce/wCTLP8AjSr/AJAm/wCMIf8AmTH/AKYs/wCaMf8AmDD/AKUr/wCZMP8Alx7/AKYs/wCXHv8AiCH/AJgx/wCmLP8Apiz/AJw0/wCXHv8AjCP/AJMt/wCmLP8Ajyv/AIwh/wCWLv8Aqy7/AJgx/wCoLv8Apyz/AJsf/wCWL/8Apiz/AJYu/wCbIP8Apiz/AKUq/wCTLv8AlC//AJgw/wCWL/8AmjD/AJsy/wCaNP8AmS//AJIt/wCWL/8Ali//AJUv/wCUH/8AlyH/AJIt/wCPLP8AmC7/AJYv/wCWH/8AmC//AJYh/wCVH/8AmC//AJs2/wCcI/8AlSH/AJgw/wCPLP8Alx7/AJ82/wCYMP8AmC//AJgw/wCmLP8AmC//AJkh/wCYMP8Alx7/AIwh/wCZMP8AmR//AJgw/wCWL/8Aoir/AIUg/wCYMP8AniP/AJox/wCXHv8Apiz/AKYs/wCFIP8AhSD/AJgd/wCWL/8Akiz/AJkw/wCFIP8AliH/AIUg/////wAAhSD/AIUg/wCXHv8Alx7/AIUg/wCFIP////8A////AACFIP8ApS3/AJUs/wCFIP////8AAIUg/////wD///8A////AP///wAAhSD/AIUg/////wD///8A////AP///wD///8AAIUg/wCFIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",gravel:"4MWp/93Cpv/bwKT/2r+j/9vApP/hxqr/48is/9m+ov/XvKD/58yw/9zBpf/ix6v/3MGl/9e8oP/cwaX/28Ck/9S5nf/ZvqL/4MWp/9/EqP/UuZ3/07ic/9vApP/XvKD/38So/9vApP/hxqr/2L2h/9/EqP/dwqb/1ruf/93Cpv/cwaX/28Ck/93Cpv/UuZ3/07ic/9O4nP/ZvqL/0reb/9a7n//ZvqL/3MGl/9e8oP/XvKD/3MGl/9vApP/cwaX/1Lmd/9S5nf/TuJz/28Ck/9a7n//XvKD/0reb/9S5nf/gxan/07ic/9O4nP/ew6f/1bqe/9a7n//YvaH/2L2h/+HGqv/ZvqL/2r+j/9m+ov/XvKD/2L2h/9vApP/ew6f/28Ck/9a7n//av6P/3sOn/9O4nP/Vup7/17yg/9q/o//bwKT/2r+j/9zBpf/TuJz/5Mmt/97Dp//gxan/2b6i/9i9of/av6P/1bqe/9/EqP/ZvqL/1bqe/+DFqf/pzrL/17yg/+HGqv/Vup7/1ruf/93Cpv/Rtpr/38So/93Cpv/av6P/17yg/9i9of/hxqr/2r+j/9O4nP/cwaX/3sOn/+DFqf/dwqb/28Ck/9a7n//ew6f/2r+j/9zBpf/TuJz/3MGl/9m+ov/ZvqL/28Ck/9W6nv/bwKT/17yg/9/EqP/XvKD/5cqu/9K3m//TuJz/28Ck/97Dp//UuZ3/07ic/9zBpf/Wu5//3MGl/9O4nP/TuJz/4caq/97Dp//Wu5//0baa/9a7n//TuJz/07ic/93Cpv/Vup7/3MGl/93Cpv/ZvqL/1ruf/9q/o//fxKj/4caq/9vApP/UuZ3/48is/9vApP/ZvqL/07ic/97Dp//TuJz/4MWp/+DFqf/dwqb/2b6i/9i9of/gxan/07ic/9W6nv/cwaX/17yg/93Cpv/TuJz/3cKm/9a7n//Wu5//2b6i/9m+ov/gxan/4ser/97Dp//bwKT/3MGl/9W6nv/bwKT/4MWp/9m+ov/av6P/4MWp/9zBpf/ZvqL/28Ck/9q/o//av6P/2b6i/9m+ov/av6P/38So/9vApP/cwaX/3cKm/93Cpv/Wu5//2L2h/9q/o//TuJz/07ic/+PIrP/dwqb/0baa/9zBpf/TuJz/3sOn/+DFqf/ZvqL/07ic/9O4nP/TuJz/2r+j/9a7n//TuJz/07ic/9a7n//gxan/3MGl/9W6nv/gxan/4MWp/+LHq//YvaH/4MWp/93Cpv/av6P/28Ck/97Dp//av6P/3sOn/9i9of/bwKT/3cKm/9S5nf/dwqb/2L2h/+TJrf/av6P/4ser/+DFqf/fxKj/3sOn/9q/o//kya3/2b6i/w==",ice:"mNXv/77c7v+f3On/l9nt/4rZ6v/Y3e3/0OHt/97g6v+p3er/ntvq/7nZ6f+g2uz/nd3u/8He7f+d3e7/l9zt/5Pc7v+V1+3/u97q/5jZ7f+T1+//ktns/57e6//U3uz/093q/6fd7/+b2ez/tdjt/5zb6f+b4Ov/weDr/6Hg7P+S3e3/k9vs/5Pb7f+53e3/mtzv/5Dc7f+Q2Ov/ntrq/9Pc7P/X3O3/odru/5rZ7/+13O3/m9zt/53d7P+/4Ov/v9/r/5bd7P+b3O3/l9vs/7vd7f+V3+n/kNzr/5Ha6f+d3Or/2N3t/9Te7f+m3u3/nt7r/7fa6/+e2+r/n97s/5zd6f+93+j/nN3p/5zc6/+Y2+z/vd3s/5bb7f+R2er/j9bp/53Y6v/V4O7/0eLv/6bg7f+d3O3/u9zu/53b7f+e2+n/odzp/7/g6v+b2+7/mtjs/5fW6/+83On/ltvs/5LY6v+Q1+r/m9zu/8/h7v/R4u7/ptzu/5zd7//B2+3/vtrs/6HZ6f+g3ev/wN3t/5fa6/+U2e7/ldft/7zb6/+X2+v/jtbr/5DX6/+a2+7/0OHt/9Hg7f+k3uz/ndvr/57Y6/+72uv/ndrs/57f7f+/3u7/k93w/5XZ7P+V2er/u9zq/5bX6/+N2ev/jtjr/57e6//S3+v/1N/q/53b6/+e2ev/ntrr/7vc6v+e3e7/nN3t/77g7/+W3Oz/ltzq/5ba6f+63Or/lNns/47Y7v+Q2ez/ndvs/9Ph7P+n3vD/0N3u/6fd7f+e2ur/utnq/53c7P+e3O//v93v/5Pc6/+V3ej/lNrp/7zb6/+X2u3/ktvr/5LW7P+a3e3/1uLu/9bi7v/P3+//pt3s/5za6/+82ur/ndrv/5/d7v++3+z/lt3o/5Xb7P+Y2+3/vd3v/5nb7v+R2Oz/k9Xt/6fe8P+n3vD/z+Dv/9Li7P+p3ur/ntzr/7zb7/+g3O//ntzs/8Lg7f+W3ev/l9zt/5bb7f++2+7/l9nq/5HW7f+K0+v/j9bs/5rd7f/S4u7/0uDt/6Xg7f+f2+3/vNvv/5/b7P+g2+v/w9zt/5Te7f+W3u//ktrt/77b6/+S2uz/ktrr/4zW6/+O2Oz/m93u/87f7v/U3uz/qN7t/57a7v+92ur/n9nr/5ze7P++4PD/ld7w/5fb7/+Y2e3/vdrs/57c7v+V2+r/j9rr/5Dc7f+a3O3/097s/9fg6v+p3ur/ntzs/7vb7P+c2+v/nN3t/8Pe6/+d3e7/mNnu/5fX7/+82+7/sd/s/5Xd7P+K2er/kdrq/6Te6//V4O7/1d7q/6De6/+b3ur/v97q/6Hc6f+d3e7/xdvr/53d7v+U1+7/ltfw/w==",jungleleaves:"////AABZIwYJkQr/////AASMBf////8A////AP///wD///8AAFgp/////wAAhQX/C5MN/////wAMlA3/////AABXJAYUnBX/AHUv/wBYKf8EmR39AGgw/wBdN/////8AAFYy/gBYKf8AdS//AHUv/wWOFf8AbRT/AF0S/QyUDf8QmBH/AHUv/wCAM/8AdS//AIYX/wB3MP8AaTj/////AABrO/8AdS//AIAz/wB1L/8AgDP/AGkb/wBdFP8BiQL/AFUu/wBYKf8AdS//AIAz/wKJE/8AZhf/AFAb/wBgKv8AWij/AHUv/wB1L/8AgDP/AHUv/wCAM/8AhBz/////AP///wAAZDT/AHoi/wOKFf8AeA3/AHEU/wBtFP8CiBL/AIAR/wB1L/8AgDP/AHUv/wCAM/8AdS//AIMK/wiSCf////8A////AABgK/8AdS//AHUv/wCAHf8AgQn/C5MM/wySDf////8AD5Ya/wCAM/8AdS//AIAz/w6UFP8VnRX/////AABhM/8AgDP/AHUv/wCAM/8AdS//////AAiRCv8Olhj/Bo0Q/wSKCP8Bhwb/AIYM/wCAM/////8AA4wU/////wAAgDP/AHUv/wCAM/8AdS//AHUv/wBzBv8Gjg3/AH8k/wB1Iv8AgAv/CpAP/wGKDf8AWCn/AHE1/wBYKv////8AAHUv/wCAM/8AdS//AIAz/wB1L/8AgxT/AIIT/wB1L/////8AAHMX/wBvFP8AXxj/AFsr/wBhN/////8AAH4H/wCAM/8AdS//AIAz/wBYK/8AYDL/AFgm/wB1L/8AgDP/AHUv/wBnFf8Aahz/AHUv/wB1L/////8A////AACJBv8AgDP/AHgS/wBdI/8AXzH/////AP///wAAgDP/AHUv/wB0Cv8AexD/AIAz/wB1L/8AgDP/AHUv/wBZMP////8AEJwU/xCVFP8AchX/AHUv/wBaLf////8AAFoa/wB2C/8Bhwj/AIAz/wB1L/8AgDP/AHUv/wB1L/////8A////AAWRBf////8AAHUv/wCAM/8AdS//AGAh/wBtH/8AiBP/AIUM/wB1L/8AgDP/AHUv/wCAM/8AdS//A4kH/wBcDf8Cigv/AIgF/wCADP8AdS//AIAz/wBXHP8AZC3/AGUv/wBYKf8AgDP/AHUv/wCAM/8AhQz/C5IP/xGXEP8AXxH/AHQS/wBkDv8NlQ7/E5sU/wCJFvr///8AAGE4/wBaNP8AWC//AIAz/wCGAf8AZRX/AIMJ/wmVCv8Jlwf/AGYU/wBuFf8AbRX/////AAaOB/////8AAF4y/v///wAARiX/////AAiQCf////8AAHgU/wBvD/////8ACZEK/w==",junglesapling:"AAQAAAYFAAAEAAIAAAcEAP79/QD59fUA////AP37/gD///8A/vv9AP///wD+/vwAAgIAAAECAAAFBQAABgICAAAAAAAAAAAABgMFAAACAAD49/0A////AP///wD5+PkA////AP7++wD9+v4A+v39AAAAAAAAAAAAAwIDAAAAAwAAAAAAAAAAAAIAAQAEAAIA////AP7+/QDz8fkA+/b9APv4+gD///8A+fv0AP7+/QAAAQAAAAAAAAUABQAAAAAAAQMCAAIAAAAFAgAAAAAAAP///wD///8A////APb7/QDz7/IA/P7+AP///wD///8AAAAAAAQCAwAAAAAAAAAAAAAABAAAAAAAAQIAAAECAwD///8A////AP///wD///8A/v37AP79+QD79vsA/v76AAAAAAAAAgIAAAAAAAAAAAAEBgIAAAMAAAAAAAACAAAA9/j9AP///wAAix3/AIwM/wB9J/////8A+/X9APn79gADAAAAAAAAAAMGAAAAAAAABAIAAAAABAAAAAAAAAkGAP///wAAfiX/AIYi/wCOC/8Ahij/AIsc//7++QD///8AAAAAAAIAAgAAAAAAAwMAAAAAAAAABAEAAwEBAAMDAAD///8A////AACFH/8AiBj/dGsS/////wAAfCj/////AAAAAAACAAAAAAACAAIAAAAAAAAAAAMBAAAAAwAAAAAA////AACFLP/79PwAb2UQ/29iDf8Aihv/AIUn/wCALf8AAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAACGIP95aA///fz+AHNlDv9yXwv/dGcR/wCNHP////8AAAAAAAAKAgAAAAAAAAABAAAAAAAEAgAAAwMAAAADAAD///8A/P76AHJiC/9uZg3/aGAH//r79AD++v4A/vv9AAACAAAAAAAAAgMBAAAAAAADAAAAAAAAAAAAAAAAAQAA+/z+AP///wD5/v4AbF8M/3VlD/////8A+/v+AP37/gAAAQMAAAACAAAAAAAAAAAAAQAAAAAAAAAAAAAABQQBAP78/gD9/voA/v39AG5iDP9sYgr//f7+AP7+/QD5+PcABAYEAAIAAAAAAAAAAAADAAAAAAAGBwIAAAICAAAAAAD///8A9PXwAP75/gB0bRf/dGIO//j3+AD///8A////AAIAAAAAAAEAAAAAAAAAAAADAAAAAAAAAAMEAAAAAQAA/f79AP79/gBrYQ7/cGUN/3JkD/91Zw7//f78APv+/QAAAAAAAgEAAAEBAAACBAQAAQMAAAAAAAADBwgAAAUCAPz09wB1YxH/dWAN/3BqE/9uWQn/cWUQ/3VtE//+/v0AAAMBAAEAAAAAAAAAAwAAAA==",jungletree:"e1kg/41rNP+CYCj/mHY//5NxOv97WSD/clIc/3lXHv97WSD/bU8b/3BRHP92VR7/eVce/3ZVHv92VR7/elgf/3pYH/92VR7/flwj/3tZIP99WyL/e1kg/3ZVHv97Vh//flEh/3pSHf90Rhv/c0Ia/3VGGv9+VyP/b0UZ/3NPHP91VB7/clIc/3tZIP90VB3/d1Ye/5p4Qf+Zd0D/g2Eo/5BuN/+AXiX/eVce/3RUHf99WyL/gV8m/35cI/98WiH/e1Uf/3dJG/96Uh3/d0gb/3hFGv96Shv/eFMd/3pZH/92VR7/dlUe/3lYHv9+XCP/kG42/4JgKP+Vczz/m3lC/3ZVHv92VR7/dFQd/3dWHv96WR//eVce/4JgJ/+AXiX/f10k/4JgJ/93Vh7/f10k/3dWHv92VR7/dlUe/3dVHv+jgUr/nHpD/4tpMf+ObDX/hWMr/517RP+HZS3/b1Ab/3BRHP92Uh3/b0MZ/3ZHG/98VB//glUl/4RfKP+JZy7/h2Us/3xaIf9qTRr/elgf/31bIv95Vx7/dlUe/3pYH/90VB3/cFEc/35cI/97WiD/fFoh/3tZIP93Vh7/eVce/3lXHv97ViD/d0cb/3tKHP9yTBv/dEkb/3lVHv93Vh7/g2Eo/6aETf+ph1D/l3U+/39dJf+IZi3/lXM8/4RiKv9+XCP/fVsi/3ZVHv93Vh7/gF4l/31bIv90VB3/d1Ye/3JSHP95Vx7/dlId/3ZHG/95SRv/eVQe/2xOG/9vUBv/elkf/3lXHv9/XST/m3lC/6qIUf+beUL/imgw/5VzPP+BXyb/f10k/39dJP97WSD/d1Ye/3ZVHv+GZCv/oX9I/4NhKP99WyL/elgf/3pYH/96WB//elgf/3pVHv93Rxv/e0oc/3tTHv9+USH/flki/3lXHv95Vx7/elgf/39dJP+Vczz/gF4l/35ZI/97Shz/e0oc/3tWIP93Vh7/f10k/3pYH/96WB//eVce/3RUHf+DYSj/o4FK/5x6Q/+TcTr/fVsi/3pYH/92VR7/dFQd/3dWHv96WB//eVce/3RUHf90VB3/elgf/3tZIP93Vh7/dlUe/3dWHv97WSD/dlUe/3lTHv9+Th//eUkb/3BNG/97WSD/nXtE/5h2P/9+XCT/fVki/3dHG/92RBr/d0gb/3VOHP90Rxr/ekkb/3xXIf97WSD/elgf/3xaIf96WB//d1Ye/3pYH/9/XST/fFsh/3pZH/95Vx7/d1Ye/3lXHv96WB//fFoh/3pYH/93Vh7/fFoh/49tNv+BXyb/d1Md/3tKHP90Rhv/d1Md/3lXHv98WiH/gV8m/4VjKv+XdT7/i2kw/5x6Q/+jgUr/qIZP/w==",jungletree_top:"e1kg/41rNP+CYCj/mHY//5NxOv97WSD/clIc/3lXHv97WSD/bU8b/3BRHP92VR7/eVce/3ZVHv92VR7/elgf/3pYH/92VR7/flwj/3tZIP/BuE7/vbZJ/7+3Sf++t0r/wbpN/8O8T/+/t0r/vLVI/3VGGv9+VyP/b0UZ/3NPHP91VB7/clIc/3tZIP++tUv/vrZJ/83HhP/GvX7/xsB9/83HhP/Qyob/zceE/763Sv/DulD/gV8m/35cI/98WiH/e1Uf/3dJG//AuEv/vLNJ/9DLhv/SzIj/n6Iv/6OnMv+kpjL/o6Yy/8rEgP/Iwn7/xr9S/7+4S/+Vczz/m3lC/3ZVHv/EvVD/wLhL/9DKhv/OyIX/qK05/6GkMP/NxoX/zciD/6WoNP+eoCz/xbx9/83Hg//CuU//u7NG/3dVHv+jgUr/u7NG/9DKh//JxH//oaQx/5+jL//OyYT/z8mG/8/Jhf/LxIP/pqo1/5qdKf/Mw4T/y8aB/8nBVP+JZy7/h2Us/722Sf/Ry4f/oKMv/5yfLP/KxYD/0MqH/83Hg//JwoH/xcB8/8vFgv+prTj/oKMv/8nDgP+/uEv/eVce/3lXHv++t0r/0MmI/52fK//Iwn//ysWA/8jBgP/Nx4T/0MqG/8a9fv/GwH3/zceE/5+iL//PyIf/wLlM/4RiKv9+XCP/w71P/8rEgf+gpC//zceE/8rEgP/Jw3//yMJ//8vFgf/GvX7/yMGA/8vCg/+jpjL/zcaF/7uzRv9vUBv/elkf/8O8T//Nx4T/pag1/5+jLv/Iwn7/zceD/83HhP/Qyob/xLt8/83Ghf+hpTH/qas3/8/Jhv/Buk3/oX9I/4NhKP/IwFP/z8qF/87IhP+kqDP/oqUy/8vFgv/PyYX/zciD/83HhP+anSn/oqUx/8rEgP/KxIH/wbpN/39dJP+Vczz/wLhL/7mvQ//Qyof/ysSB/6WqNf+lpzP/ysSB/83Ghf+hpDH/qKs3/83Ig//PyYb/wrtO/763Sv+TcTr/fVsi/3pYH//Gv1L/vbRK/8/Jhv/OyIX/n6Iv/6apNv+goS3/pKgz/87JhP/IwYD/vbZJ/722Sf97WSD/dlUe/3lTHv9+Th//eUkb/7+3Sv/BuE7/wrt5/83Hg//Jw4D/y8WC/8bAff/Fv3z/wrpN/7+2TP90Rxr/ekkb/3xXIf97WSD/elgf/3xaIf96WB//v7ZM/8W9UP/DvE//vrdK/8S7Uf/Iv1X/vbdJ/762Sf96WB//fFoh/3pYH/93Vh7/fFoh/49tNv+BXyb/d1Md/3tKHP90Rhv/d1Md/3lXHv98WiH/gV8m/4VjKv+XdT7/i2kw/5x6Q/+jgUr/qIZP/w==",junglewood:"lZk3/62qR/+bnTv/mJc5/5udO/+bnTv/m507/5udO/+UmDr/m507/3+AT/+bnD//X1YY/5udO/9/gE//oqA+/5qfP/+bnTv/m507/66pR/+lqUj/oqxK/5WYNf+dnDr/mJY1/62xSv+XlTb/lJc5/2VXHv+bnTv/m507/5udO/9fVhj/VVAU/2VdHv9gXBv/Zl8b/19WGP9fVhj/Ylwe/2BYF/9pXh7/X1YY/2RYGf9fVhj/WE8R/19WGP9cUxP/m54//5qZN/+XmDP/jpI0/2JaIP+Ymjj/pqU+/5udO/+bnTv/n588/5udO/+bnTv/o6E9/5udO/+fnzz/mpo3/5udO/+bnTv/f4BP/5udO/9eVRb/n6E7/3+AT/+bnTv/kpc7/5udO/+bmzj/m507/5mfP/+kpD//nZg1/6enRf+bnTv/oZ49/5GWNv+kpUH/X1YY/5qZO/+enzr/lZk7/5+jPf+bnTv/mJk1/5WVNP+cljj/m507/5CTOf+XmTX/WVQU/2BbFf9fWRz/Yloa/1xYFP9jWxf/XlUW/2VdGv9fVhj/XVQW/19WGP9ZWA//YVoZ/1lUFP9iWRj/XFQU/6OgO/+amDr/l5g4/5udO/+koj7/m507/5udO/+cmjr/lZAy/5yfOP9eWBD/nqFD/5KXM/+VlzP/m507/5udO/+bnTv/m507/42MMP+XlzX/jpc1/5udO/+eoTr/m507/3+AT/+WlzD/V00S/5udO/9/gE//pqlC/5eYOP+Ulzb/m507/5iUNv+koEP/nZ46/5udO/+Ulzb/kpIv/5+fPP+fnzz/lZk7/2NcG/+jpkP/m507/5udO/+VlDL/m507/2NbGf9fVhj/YlYY/19WGP9fVhj/X1YY/1tTEP9gXhr/X1YY/1lPE/9cUhf/X1YY/19WGP9fVhj/X1YY/1pYD/+Pkjb/m507/5udO/+bnTv/m507/5udO/9fVhj/lJc2/5udO/+bnTv/m507/5OWNv+XlzT/m507/5udO/+bnTv/mJk0/5udO/+doD//oaI+/3+AT/+amzr/XlAV/5udO/9/gE//mJs7/5GXOP+bnDj/m507/5udO/+amzr/n503/6CiPv+Ulzn/n588/5WRNv+bnTv/oaZA/2JaGP+bnTv/lJc6/5udO/+bnTv/m507/6+vTf+bnTv/m507/5udO/9fVhj/X1YY/2JYGP9mYxr/X1YY/19aGP9cVxj/X1YY/1xVEv9fVhj/WlgW/19WGP9iWhv/ZVwX/2FZF/9aVxT/nJ0//6GgPf+Vljr/l5g6/5udO/+bnTv/j5Ax/5aWNf+cmzn/kJY0/5qeNv+bnTv/X1YY/5GXNv+YmTX/l5g1/w==",ladder_wood:"jW9C/5ByRf+Rc0b/kHJF/5ByRf+SdEf/kHJF/5ByRf+Udkn/kXNG/5N1SP+PcUT/kHJF/5ByRf+MbkH/lHZJ/5Z4S//funj/3bh2/9m0cv/ZtHL/27Z0/924dv/duHb/3Ld1/9m0cv/XsnD/2rVz/9u2dP/XsnD/3Ld1/41vQv+OcEP/i21A/41vQv+Vd0r/l3lM/5J0R/+PcUT/jW9C/5Z4S/+Rc0b/jG5B/5V3Sv+QckX/j3FE/49xRP+WeEv/AAAAAI5wQ/++nWP/jW9C/wICAgAFBQUABgYGAAMDAwAAAAAAAwMDAAAAAAABAQEAkXNG/8Wkav+Rc0b/AAAAAJFzRv+Rc0b/jnBD/5ByRf+Vd0r/knRH/5ByRf+PcUT/kHJF/5N1SP+OcEP/jnBD/5ByRf+OcEP/jW9C/45wQ/+QckX/4Lt5/9eycP/btnT/1rFv/9y3df/Ys3H/1rFv/9u2dP/atXP/1rFv/9izcf/Ys3H/3bh2/9Gsav+LbUD/knRH/45wQ/+XeUz/j3FE/45wQ/+Udkn/kXNG/5FzRv+PcUT/jnBD/5J0R/+TdUj/jG5B/5V3Sv+XeUz/jnBD/wEBAQCSdEf/wqFn/45wQ/8AAAAAAAAAAAAAAAACAgIABAQEAAAAAAAAAAAABAQEAI9xRP/Domj/knRH/wEBAQCSdEf/k3VI/45wQ/+MbkH/i21A/5R2Sf+TdUj/jnBD/49xRP+TdUj/lHZJ/5N1SP+XeUz/jnBD/45wQ/+SdEf/kXNG/9+6eP/XsnD/0q1r/9axb//duHb/1bBu/9+6eP/euXf/3Ld1/9izcf/atXP/3bh2/9y3df/euXf/kHJF/5d5TP+QckX/lHZJ/5R2Sf+OcEP/jnBD/5R2Sf+KbD//kHJF/5N1SP+QckX/kHJF/5J0R/+QckX/j3FE/5FzRv8CAgIAjG5B/8GgZv+Rc0b/AwMDAAAAAAACAgIAAQEBAAEBAQAAAAAAAQEBAAMDAwCPcUT/vp1j/49xRP8AAAAAj3FE/5J0R/+OcEP/lHZJ/5J0R/+Rc0b/lHZJ/5FzRv+Vd0r/l3lM/5R2Sf+SdEf/kXNG/49xRP+XeUz/knRH/49xRP/btnT/1rFv/9y3df/Ys3H/37p4/965d//duHb/4r17/924dv/gu3n/3Ld1/+G8ev/euXf/3Ld1/5R2Sf+TdUj/jnBD/41vQv+TdUj/jG5B/5N1SP+TdUj/knRH/5FzRv+Udkn/k3VI/4xuQf+Vd0r/kXNG/5FzRv+PcUT/AgICAI1vQv/Eo2n/kHJF/wAAAAACAgIAAgICAAAAAAACAgIAAwMDAAAAAAAAAAAAlHZJ/7+eZP+Rc0b/BgYGAA==",lava:"uDMM/7s5DP+5Ngf/vDwL/8pBEP/YRxP/50cT/+1JGf/mRhv/1kYe/8dGIf/CPxb/w0EV/8RGGP/CQhb/vj8U/7g8Cv+2Mgb/uDoG/75ABf/USAn/3kcM/+tLE//vSxf/6EcZ/99EG//IRR7/w0AX/8RBE//GRRH/xEQT/8REFf+2Mgb/xUsC/+1WAP/0WQD/6EsA/+lOAP/uVQz/7lAS/+hGE//ZQxb/2kca/+hqFP/aXQX/y0wH/8dHD//HSBX/zFIK/+ZXAP/vXgD/9GwA//eTAP/zbgD/8mEA/+1RCP/bRA//0kEU/9dLGf/jYw7/6XEB/+ptAP/xYwz/yU0T/9NWC//sWwH/8mIA//OZAP/4pwD/+4sA//R+AP/xVgT/2kgP/9NFF//OShf/31gJ/+dtA//scAP/71UJ/+9PD//PUA3/7FsB//NoAP/ynwD/+ZoA//iOAP/1iAD/8VgC/+xQEf/hSxr/0U0f/99NDP/mYgj/6l4I/+pKC//nSA7/xkkQ/91SAv/rWwD/8o8A//OZAP/0hwD/8V0A/+9NBf/sSw//71Ac/+dLG//mShf/6lUS/+BDEf/bQhH/4kMQ/7xBEv/KSxH/7VcA//RiAP/1cgD/9GMA//JaCP/0UhL/9U0X/+tJFf/tTRj/7k4Y/85IGf/QQhT/zEES/81AE//tQRj/60US//BVDv/0XgH/92oC//NdA//1WBX/9FAX//FMFf/yUBP/8lQT//JVFf/fVBn/vTgM/8Q9Ef/HPxL/60QX//FMGf/yURT/9FoO//NTB//3XRT/7EwX/+tIF//uShT/8l8P//NlAP/ziwD/8FsA/+NaFv++OQ3/xEES//BNHP/wTBj/8EwV/+1JEv/yTBT/tzwY/946GP/nQhr/8k4X//JsC//zhwD/9JoA/++OAP/tUgD/yUYP/8FCD//tRxn/7UoZ/+xIFf/sRxX/5z4V/7w6GP+8Ohn/wUAa/8BKF//0agb/9aAA//ORAP/vjgD/6UgA/+ZHBP/oQg//5EQa/99EF//rRhj/4EAW/8RBGP+/Phr/vT0a/7w4Ff++PxP/7WUJ//FmAP/0kAD/8mUA//JVAP/4Wxn/6UYQ/9VDGP/NQBj/0zgW/9w8F//DQBr/wEAa/7w8GP+9Pxn/vDsS/7tEEP/sVQD/8V0A//VcAP/2XRX/9FIV//FNFv+8OhP/tjYV/7c1Gf+7Oh7/uzwd/7s6Fv+7PRb/ujoX/71AHP+2OA//604B//FZAP/yWwX/7FEN/+tLE//sRhP/uTgS/7g2Ff+1NR7/uTkg/7g5Hv+6ORX/uTgU/7s7Gf+2Nxj/tkAg/7U7Gv/EVhz/wkMM/+ZGDv/oRhH/6UUS/w==",leaves:"5f/wABt3M/8hgRr/OYcg///5/gDe/+EAIYEa/yRzLv/8/88AF2sU/xdrFP/q//8A9//+ACiCI/8wggD/EJQP/+H5+wAhgRr/F2sU/xdrFP8lkgX/F2sU/xdrFP8hgRr/4f/0ABOcCP8fgBD/FZcW/xKIIv8LgC3/IYEa///07QAAfhj/F2sU/xdrFP8ZmBT/C5ca/xCMRf8XaxT/F2sU/0FvAP8qlib/IYEa/+//5AA3eAD/IYEa/xdrFP8XaxT/89r/ACCOHP8iiTf/JogY/yGBGv8njh//FY4i//73/QAAjQP/F2sU/xdrFP8hgRr/MIgA/xdrFP8XaxT/GqEZ/zRzBv8hgRr/DIU6/yGBGv8XaxT/F2sU/wmLCv8cfiX/IYEa//r2/wAXaxT/F2sU/yyTCv/l//QAJ4ZW///X/AAXaxT/F2sU/yGBGv8XaxT/F2sU/wyIIf8mcCL/IYEa/xdrFP8XaxT/AJsK/xGQCf/7//8AIYEa/xGLIP//4uAA6v/zABdrFP8XaxT/H5kh///y/QAhgRr/+vz5ABdrFP8XaxT/4v//ABaPCv/l7+8AIYEa/xdrFP8XaxT/IYUT/x6iAP//7fAAEZI1/xqJK/8hgRr/F2sU/xdrFP8RgB7/I5QW/yGBGv9Kehb/Co4i/xdrFP8XaxT/CZYA////6wDz7eAA1f7/ABGRHf8JhCv/F2sU/xdrFP8eeCD//9/lABdrFP8XaxT/IYEa/xCCE/8SgSD/6P/xADt8E//w//wAGXQl/yGBGv//+OIADbAK/yN/Bf8PhCP/9f/XAA+DGv///tMAF2sU/xdrFP8cnw7/9/LsACBxMf8hgRr/F341/xdrFP8XaxT/IYEa//n/7AAfdi//IYEa/wB/K/8Vihv/CI4J/xuMO///8OYAEYQP/yGGDP8XaxT/F2sU/yGBGv//7NUAF2sU/xdrFP8BhRb/IYEa/xdrFP8XaxT/QnIg/yGBGv8NkQP/OH4r///u/wAhgRr/EX0z/xdrFP8XaxT/F4AO/xqhAP8kkRf/G5wI/xdrFP8XaxT/7uT/ACGBGv8XaxT/F2sU/xmHJv8hgRr/F2sU/xdrFP/v/P8AGogl///u/wAhgRr///j7AACcGf8edy7/IYEa//z/7wAXaxT/F2sU/yWRGv8TmRD/F2sU/xdrFP8gdy3/IYEa//3//wAhgRr/F2sU/xdrFP88iwP/F2sU/xdrFP8hgRr/BpQa/xpyNf8fhiz/IYEa/x+CHf9Efh3/F2sU/xdrFP8hgRr/F2sU/xdrFP8Rbhf///3/AP/05AAXaxT/F2sU///o6wAhlQj/IYEa/xdrFP8XaxT/CpUk////9AAXaxT/F2sU/w==",mineral_coal:"/f39AP39/QD5+fkA+/v7APr6+gD7+/sA+vr6AP///wD8/PwA////APv7+wD///8A////AP///wD///8A+vr6APz8/ADPyAEAzMUAAPn5+QD///8A////AP7+/gDRygMAysMAAP///wDMxQAA0MkCAMzFAADLxAAA+fn5AP39/QD///8AzscAAM/IAQD///8A9/f3AP///wD///8A0MkCANHKAwD///8A+fn5AP///wAzMzP/+/v7AP///wD///8A////AMzFAAA1NTX/+Pj4AP///wDPyAEANDQ0/zAwMP8wMDD/////AP///wA1NTX/MTEx/zExMf////8A/Pz8AP///wD///8A/v7+AP39/QD5+fkAMzMz/zQ0NP8yMjL/LCws//z8/AAzMzP/NDQ0/zQ0NP////8A/v7+AP///wD///8A+fn5AP///wD///8ANTU1/zMzM/80NDT/NDQ0/////wD5+fkA/Pz8ADMzM/8wMDD//v7+AP///wD///8A////AP///wD///8A/v7+APn5+QA3Nzf/////AP///wAyMjL/MTEx/y8vL/////8A/v7+APz8/AD///8A0MkCAP///wD///8ANjY2/////wD///8A////AP///wAzMzP/MDAw/zQ0NP84ODj/MTEx/////wA4ODj//v7+AMjBAAD+/v4A////ADY2Nv8zMzP/Nzc3/////wD///8ALS0t//z8/AD+/v4AMTEx/////wD8/PwA////AP///wDKwwAA////AP///wAyMjL/NTU1//39/QD///8A/f39AP///wD///8A////AP///wD+/v4A////AP///wD8/PwAzscAAP///wD7+/sA/f39AP///wD6+voA////AP///wD///8A////ADExMf8zMzP/Li4u/zg4OP////8A////AMvEAAD9/f0A/f39APv7+wAzMzP/MzMz/zIyMv80NDT/+/v7AP7+/gAyMjL/MjIy/y0tLf////8A+fn5AP39/QDPyAEA+vr6AP39/QD///8ANTU1/zU1Nf80NDT/MTEx/zAwMP/+/v4A/Pz8ADAwMP8xMTH//v7+AP7+/gD9/f0A/f39APf39wDLxAAA////AP7+/gD///8AMzMz/zQ0NP/6+voA+vr6APz8/AD8/PwA////AP///wD///8A0ssEAPj4+AD///8A0MkCAP///wD8/PwA+/v7AP7+/gD///8A////ADQ0NP/QyQIA/v7+AP///wDUzQYAzMUAAMvEAAD+/v4A////APv7+wD9/f0A////AP///wD///8A////AP///wD8/PwA+fn5APz8/AD7+/sA/Pz8AP///wD///8A////AA==",mineral_copper:"euf4AHrn+AB65/gAeuf4AHrn+AB65/gAeuf4AP///wD///8Aeuf4AHrn+AB65/gAeuf4AHrn+AB65/gAeuf4AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDxqVX/8alV//GpVf////8A////AP///wD///8A////AP///wD///8A8alV//GpVf////8A////AN2kY//dpGP/3aRj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDxqVX/8alV//GpVf/xqVX/////AP///wD///8A////AP///wDxqVX/8alV//GpVf/xqVX/////AP///wDdpGP/3aRj/92kY/////8A////AP///wD///8A////AP///wD///8A////AP///wDdpGP/3aRj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDxqVX/8alV//GpVf////8A////AP///wD///8A////AP///wD///8A8alV//GpVf/xqVX/8alV/////wD///8A////AP///wDdpGP/3aRj/92kY/////8A////AP///wD///8A////AP///wD///8A3aRj/92kY//dpGP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHrn+AB65/gAeuf4AHrn+AB65/gA////AP///wD///8A////AP///wD///8A////APGpVf/xqVX/////AP///wD///8A////AP///wD///8A////APGpVf/xqVX/8alV/////wD///8A3aRj/92kY//dpGP/////AP///wD///8A////APGpVf/xqVX/8alV/////wB65/gAeuf4AHrn+AD///8A8alV//GpVf/xqVX/8alV//GpVf/xqVX/////AP///wD///8A3aRj/////wD///8Aeuf4AHrn+AB65/gA////AP///wDdpGP/3aRj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB65/gAeuf4AHrn+AB65/gAeuf4AHrn+AD///8Aeuf4AHrn+AB65/gAeuf4AHrn+AB65/gAeuf4AHrn+AD///8A////AP///wD///8A////AP///wD///8A////AA==",mineral_diamond:"/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8ALTo9P+06PT//Pz8//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P9s2/f/bNv3/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwAtOj0/7To9P/8/Pz//Pz8APz8/AD8/PwAXsDY/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwAXsDY/2zb9/9s2/f/bNv3/17A2P/8/PwA/Pz8APz8/ABewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj/bNv3/17A2P/8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P/8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AC06PT/tOj0//z8/P/8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj/bNv3/2zb9/9s2/f/XsDY//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P9s2/f/XsDY//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AC06PT/tOj0/7To9P+06PT//Pz8//z8/AD8/PwAXsDY//z8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj/bNv3/2zb9/9s2/f/bNv3/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AF7A2P9s2/f/bNv3/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwAXsDY/2zb9/9ewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/ABewNj//Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8APz8/AD8/PwA/Pz8AA==",mineral_gold:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AOncJP/p3CT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDp3CT/zsAA/+ncJP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AkIkA/87AAP/OwAD/6dwk/////wD///8A////AP///wD///8A////AP///wD///8AkIkA/+ncJP/p3CT/////AP///wCQiQD/zsAA/+ncJP////8A////AOncJP/OwAD/////AP///wD///8A////AJCJAP/OwAD/zsAA/+ncJP////8AkIkA/87AAP+QiQD/////AOncJP/OwAD/zsAA/87AAP////8A////AP///wD///8AkIkA/87AAP/OwAD/6dwk/////wCQiQD/////AP///wDp3CT/zsAA/87AAP+QiQD/////AP///wD///8A////AP///wCQiQD/zsAA/+ncJP////8A////AP///wDp3CT/zsAA/87AAP+QiQD/////AP///wD///8A////AP///wD///8A////AJCJAP+QiQD/////AP///wD///8AkIkA/87AAP+QiQD/6+vrAP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDp3CT/////AP///wCQiQD/6+vrAP///wD///8A////AP///wD///8A6+vrAP///wDp3CT/////AP///wDp3CT/zsAA/+ncJP////8A////AP///wDp3CT/6dwk/+vr6wD///8A////AOvr6wDp3CT/zsAA/+ncJP/r6+sAkIkA/5CJAP+QiQD/6dwk/////wDp3CT/zsAA/5CJAP/r6+sA////AP///wDr6+sAkIkA/5CJAP////8A6+vrAOvr6wDr6+sA////AP///wDp3CT/zsAA/87AAP+QiQD/6+vrAP///wD///8A////AP///wD///8A6+vrAOvr6wDr6+sA6+vrAP///wD///8A////AJCJAP+QiQD/////AOvr6wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",mineral_iron:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBoaGj/aGho/2hoaP////8A////AP///wD///8A////AP///wD///8A////AGhoaP9oaGj/////AP///wBoaGj/y8vL/+vr6//r6+v/aGho/////wD///8A////AP///wD///8A////AGhoaP/Ly8v/6+vr/2hoaP////8AaGho/8vLy//Ly8v/6+vr/2hoaP9oaGj/////AP///wD///8A////AP///wD///8AaGho/2hoaP////8A////AP///wBoaGj/aGho/2hoaP9oaGj/6+vr/2hoaP////8A////AP///wD///8A////AP///wD///8AaGho/2hoaP////8A////AP///wD///8A////AGhoaP////8A////AP///wD///8A////AP///wD///8AaGho/+vr6//Ly8v/aGho/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AGhoaP/Ly8v/6+vr/2hoaP////8A////AGhoaP////8A////AP///wD///8A////AP///wD///8A////ANqSPgDakj4AaGho/2hoaP////8A////AGhoaP/r6+v/aGho/////wD///8A////AP///wD///8A////AP///wD///8AaGho/////wD///8A////AP///wBoaGj/y8vL/2hoaP////8A////AP///wD///8A////AP///wD///8AaGho/+vr6/9oaGj/////AP///wD///8AaGho/+vr6/9oaGj/////AP///wD///8A////AP///wD///8A////AP///wBoaGj/////AP///wD///8A////AP///wBoaGj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",mossycobble:"YmJh/1RjW/8dolv/EqZX/x+VS/9RZVf/XFxb/19fXv+AgID/d3d4/1NcV/9AmmP/fI2D/1pbW/9XV1f/eXl5/4mKiv+Jion/Tm1c/xeaVf8oomH/NZ9Z/3eIfv+LjIv/VlVV/1hYWP9/gH7/bX10/zuTX/9/j4X/WGBb/1laWP92g3z/hY+I/1tdW/91hnz/b4B2/26AdP80jFv/dH14/4uLi/9aWVn/e3p6/3x+ff9PaFj/KYdM/yuCSf9zhHr/M5xj/zqXZP+Ei4j/YGBg/319fv9zf3j/I4ZK/1RfWP9cXFz/V1dX/3CBeP9KaVf/Q6di/4SWiv99jYP/MIxb/3N+eP9xfHX/gYyG/1lZWf9XWFj/VGVY/ziUYP+KlY7/Xl9e/0phVf8YnFb/D6RV/2GGcP93eHj/kpKQ/1RdWv9+fn7/g4yI/yyLWP9KaFj/dJaA/y2KPP8wlVT/b3ly/4WNiP8jhEr/FZxU/xWdVP85l17/U2Ra/1laWP9bXFz/Xl5e/1VWVv9wj3//E6hY/wunU/8Vqlb/LYpW/25+dP95e3r/UmJY/zeXXf8wl1b/I5JQ/zuVZf+CkYf/i4yL/1hYWP+AgID/cYJ5/x6jXP8bolr/Y5d7/ymETP8phVD/UmNZ/3F8dv9yfHb/hI+I/1dlXf96ioH/OpBW/3CDeP9cZ1//eoN7/3WAeP9yhHr/e5KG/yaCWf9RZFr/TV9U/zWSXf80nFn/fIyD/1dZVv9RX1j/enx5/3CAd/8kjVr/OJ9Y/zaER/8uiUz/b351/05YU/85lmb/g46I/4yNjP9WYVr/T2BW/yeBUf9Ca1T/Jp5e/2SBcv9YWVj/f5GI/3N+dv+DjYb/VmVa/zSDU/9SaFv/NYhe/3V9ev94eHn/iIeI/5GRkP9xjn7/D6FR/w+hVP8dlVX/ZoJz/zyGX/93dnf/XFtb/1dXV/+BkYb/Ln1L/25+c/9yhHr/a3x0/3uFf/96enn/dY2A/xGeU/8/dFf/MZFV/zWaXP9uf3b/YWFh/19eX/+Qj4//dH93/yWGRf9Fclj/HqFb/ySeXP8zk1b/WWJd/1xfXP9rj3v/PaZs/1ptYv90fXf/fHx7/4+Qj/9YWVj/cnt1/0xeU/85nFz/F6hY/xWcVP8ijEf/TF1T/19gX/96hX7/M5JV/3CCd/+Njoz/Wlpa/15dXf9+fn7/hIyG/yiPUf85kmT/b4N2/2aGcv89n1j/UWNW/4iIh/9WVVX/VWFb/zGSYP92gXv/So1j/0J+XP+Liov/fHx8/4qKif9TZlv/J4NU/255dP97fHv/VV1X/3h6eP92dXb/j46O/3uFgP8kgEr/QYBd/15fXf95enn/f35+/w==",obsidian:"DhIk/wsPI/8KEzn/GyA6/w4UJ/8SFyn/Dxg9/w0QJP8QEyb/DBMm/w4VKf8RFSf/FRs1/xIZKf8RFyj/DBAj/xEXKv8OFif/CxAm/xIbP/8NEyf/ERYp/w0XO/8XHTX/Ehkq/xAVKf8RFSn/FBgo/w4WPP8YHzf/FBkq/w0QJP8aIzv/DREk/w4TJv8OEiP/DREl/xQaLP8PEiX/DBY8/wwVO/8LECP/DhEl/wwUJf8PEij/DBM7/xohPP8MEiX/FB1D/xYYMv8QFCb/ERo//w0TJ/8RFyn/DREl/wwRJ/8LDiL/ERUo/w0TKP8NFDv/FRop/xAUKP8PFSb/DRMk/xAWJ/8PGTz/HyY//wsWO/8VGTT/DBEl/wsRJf8SGSr/DRIk/wsMIf8QFCj/DhY8/xceNf8NFCb/EBkp/wcLH/8LECP/DRIl/w4RJf8KDSH/EBo//xoeOf8PFin/DA8j/w8WJ/8OEib/DBEk/w0SJv8PGD3/Dhc+/w8UJ/8OEyX/CBAj/xEWJ/8FCh//EBUn/w0UJv8RGz//ERY+/w0QI/8QGj//DRAk/woPI/8REyf/DhMm/w8WJv8WGSz/FBor/xEWKP8QFCr/DhQo/xcdOP8KDSP/DhIm/xAVKf8PFSn/DhMm/xAYPP8NESX/CREl/xQYKf8LECL/CQ8i/xIYKv8QFSn/DBIn/xIXKf8UHkH/Fxw1/wsPIv8PFSb/EBco/xAVJv8LDiP/Dg4l/xAVKP8YGzb/DA8i/w8UJv8NESb/Ehkr/xUeQv8RFSj/DRQm/wYPN/8VGjb/DxQo/wwQIv8QGCf/Ehs//xAWKP8PFCb/Exs//xkfOf8KDyP/CxAi/xEXKf8SHD3/GyE6/w4TJf8PFSb/ERUn/w8VJ/8RFyr/Cgwi/wkQN/8WGzb/DRQn/wsSJv8TGT//HCI7/w4TJv8HDCD/CxIl/w0VOv8LFTr/Exgq/wkPIv8OEyf/DBIl/w8VKP8NEib/DRc+/xcfOv8PFSb/FBkr/xAWJv8TGCj/Ehgq/w0RJP8LDyT/DhQm/w0RJP8LFDn/Cw0i/woOI/8PFSf/DhQo/w4TJf8MFTv/EBg+/xEVKf8WGjX/EBUn/w4UJf8VGjX/CQwj/xEVJ/8OEyX/Eh5A/xQdNv8LESP/EBco/xAXKP8XHjf/DA8k/xMZLP8OEyj/DBU6/xYaM/8KDCH/EBs+/xYeOP8PEyb/CxEk/xEXKf8UGz//GB86/w4SJP8PFCj/Dxc8/xofOv8SFSn/ERco/w4TI/8NFDr/ERUp/w4TJv8QGT7/GB43/w4SJf8QFSf/CQ4h/wwUOf8NGDv/DxQm/wwRJP8MFDn/GB45/xATJ/8JDCD/DREm/w==",paper:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8//////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8///////8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8//////////////////z8/P/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8/////////////////////////////Pz8//////wD///8A////AP///wD///8A////AP///wD///8APz8//////////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8APz8//////////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8APz8//////////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8APz8//9PT0////////////////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wA/Pz//09PT/////////////////9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AD8/P//T09P//////9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8APz8//9PT0/8/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wA/Pz//////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",pine_needles:"2NfkAABxSv/u+vAA/f3vAABhRP/X6eUA5fDsAABjRv/0+/sAAFg1/wBCG/8AgUb/5ub0AABfRP/47PgAAGhM/wBcSf/58PYAADse/wB7Rv8Aa07/AG0y/wAwFP8AQCT/AGhP/+jy5gAAaEn/AHhY/wBgOv////8AAG48//n9/QD9+v0AAF4+/+La5wAAQy//AGo8/wAvGP8AWCD/AD8n/wBhMv8AQy7/ADod/wBPNv8APSf/AE8v//j9/AAAQ0r/AFos/wA/Lf8Ab0b/AFk+/wA8Jv8AUy3/AF0+/wB5T/8APSH/AGk1/wBhVP8ANSb/AGM7//397gAAfUL/////AABGHP8AdTb/+OzxAABoRv8AYCL/AGxD//v98wAAZCL/AGM7/wA2MP8AUy3/AFMs/wA0Hv8ALB7/AGdG//v39ADu6/YAADch/wB+Qv8Abl7/ACYa/wBhQ/8AWC3/AD4e/wBTMf8AY0D/AFgs/////wAAUz//AGY5/wA8KP8AZj7/AFkv/wA/Lf8ANRr/////AABTLP8ASjP/AE0s/wB+Yf8ANCv/AEQt/wB2S/8AYTf/AFoz/wBPKv8AaUL/9uj2AP///wAAPiP/ADge/wBLO/8AdFz/AFxG/wBTLf8AVD//AG5M//v1+wAAaz3/ADoj/wBnU/8Aekr/ADks/wBxP/8AOC7/3dDlAABZMv8Ac0H/AFwt/wBcL/8Abj3/AFo2//rz9wAAVTr/AFkv/wCCRv8AWzr/AEEu/wBXQf/7+PAA2tfdAABeQP/47uoAAFs7/wA4Ff8AcVj/AF8x/wBrSf8AUzH/ADwm/wBTOf8AVzT/AF40/wA8JP8ANxr/AGtG/wBdOv/o4eYAAGU8/wBPKf8AUz7/AGQ0/wBWMP8AOSP/AHZL/wBKJP/o3t0AAHc9/wBXOP8AdVn/AEch/wBPPv/26OwAAE0y/wA6Iv8AWkf/AFxA/wA9If8AWUn/AGZG/wB2PP/1+/cAAFQz/+n59wAATTX/ADks/wBgLP/9/fgAAGRQ/9fd5wAAOif/AEs7//38/QAAX03/AFEv/wB0Rf8AVTT/AE49/wBdO/8APjn/ADIk/wB2Wf8ASBz/3eHxAPjt+AAAVCb/AF0p/wAsH/8AVD//AEYo/wBjPv8AWz7/ADMl/wBhUP8ALR//AHVJ/wA3I/8ASDT/ADYe/wBcTf8AYVf/6uP0AAAxIP8AZT3/+f34AABkS/8ARjX/9u/xAAB6Pf8AOiT/AIFE/wBEIv8ASx7/AEAj/wBoSP////8A+Ov4AABpNf/e7PMA9PTzAABfSv8AWzv/9/39AABtKv/9/fwAAGg6/wBpNP8AaUT/9OD0AABOPf/l4/MAAGY4/w==",pine_sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgoKAAAAAAAAAAAAAAAAAAMDAwAAAAAAGBgYAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAURn/AgICAA0NDQAHBwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDw8ABAQEAAUFBQAAAAAABF4i/wAAAAAHBwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYGBgAAAAAAAAAAAANhIf8AWR3/BQUFAAMDAwAHBwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsLCwAAAAAABQUFAABZFf8DXR//CWIb/woKCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFBQUACQkJAAAAAAAKaib/AFMX/wBIEv8AWRT/AAAAAAUFBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVhr/BmAl/wNfIP8Uczb/C3Eo/wBgFP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKCgABAQEAAFcV/wBXFP8FYx7/AFYa/wBbG/8NaC7/FRUVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAaSoA/3AwBP8CAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG4xAv91KwD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",pine_tree:"YTAi/14tH/9sNyj/Xy4g/18uIP9gLyH/YzIk/2EwIv9rOCn/YTAi/14tH/9jMiT/cj0u/18uIP9gLyH/bDco/1wrHf9fLiD/cz4v/18uIP9yPS7/YzIk/14tH/9gLyH/aTYn/10sHv9gLyH/Xy4g/18uIP9iMSP/bjkq/2EwIv9eLR//XSwe/204Kf9eLR//cTwt/2EwIv94QzP/YC8h/2k2J/9gLyH/YzIk/2IxI/9hMCL/Xy4g/3I9Lv9kMyX/YC8h/10sHv9cKx3/bjkq/14tH/9hMCL/ajco/14tH/9rOCn/XSwe/2QzJf9yPS7/YjEj/245Kv9fLiD/Xy4g/18uIP9fLiD/XCsd/3I9Lv9gLyH/XCsd/2o3KP9eLR//azgp/2IxI/9eLR//cz4v/18uIP9xPC3/YjEj/2EwIv9hMCL/Xy4g/2IxI/92QTH/YTAi/18uIP9fLiD/cTwt/2EwIv9eLR//ajYo/247LP9eLR//ajco/2k2J/9gLyH/YjEj/2EwIv9cKx3/bDkq/2Y1J/9hMCL/YTAi/2czJf9eLR//aTUn/2AvIf9qNyj/YTAi/2AvIf9hMCL/YC8h/2EwIv91QDD/YC8h/2IxI/9eLR//aDQm/14tH/9mMiT/Xy4g/2o2KP9pNSf/aTYn/2EwIv9uOyz/Xy4g/2AvIf9dLB7/aTYn/2AvIf9fLiD/Xy4g/2czJf9rNyn/YjEj/2g0Jv9fLiD/ZjIk/18uIP9hMCL/aTYn/2AvIf9gLyH/XCsd/3E8LP9gLyH/YTAi/2IxI/9hMCL/bzor/2MyJP9nMyX/Xi0f/14tH/9kMyX/YC8h/2o3KP9sOSr/YC8h/2AvIf9iMSP/aTYn/14tH/9cKx3/YTAi/3A7LP9iMSP/cTwt/2g0Jv9gLyH/YC8h/2o3KP9iMSP/Xi0f/2o3KP9iMSP/YC8h/286K/9gLyH/XSwe/2IxI/9pNif/YC8h/2IxI/9iMSP/YC8h/18uIP9iMSP/Xy4g/2AvIf9cKx3/bDco/2MyJP9vOiv/YC8h/2IxI/9rOCn/aDUm/10sHv9gLyH/YjEj/2o3KP9gLyH/YC8h/14tH/9fLiD/cj0u/3VAMf9eLR//Xi0f/14tH/9gLyH/bTor/14tH/9jMiT/YC8h/2AvIf9qNyj/bjkq/2AvIf9fLiD/YTAi/3I9Lv9eLR//bDco/2IxI/9hMCL/YTAi/18uIP9mMyT/YC8h/2AvIf9mMyT/Xi0f/3VAMP9gLyH/YjEj/2EwIv9gLyH/YC8h/3I9Lv9eLR//bzor/2AvIf9fLiD/Wyoc/18uIP9hMCL/YjEj/14tH/9yPS7/Xi0f/2QzJf9yPS7/Xi0f/w==",pine_tree_top:"Xish/1woIP9gLiH/YC0g/2AtIP9jLh//ZC8j/2E2Jf9iLB3/ZTUm/2AxIf9hJyD/ZTIk/2gvJP9xOir/XSkd/2YyJv9eLB3/aDko/10yHf9kUS7/ZlIv/2tVNv9eSSv/X0st/1xLKv9aSCb/ZVE0/2o0JP9lJRv/Yi4g/2IyIf9mMST/YzMj/2s7Lv9kUC3/YFAu/5R2Tf+Tdk3/l35R/5d4TP+Vf1P/mH1Q/2dTLf9qWDT/YjUn/2ErG/9dNCD/ajAl/2cxJ/9hSyr/Y00n/5Z8T/+dgVL/Z1cz/2VOK/9iTCz/aU4v/490TP+YelD/alcu/2RTL/9qNiX/ZS8k/2QzJf9lUy3/Y1Av/493S/+Ze1P/a1gz/2NRLv+XgFD/kXVN/2RQLf9rVTD/lXtQ/5h5Uv9fUCr/YlEv/2czIf9iMCL/YUor/5d/Vf+YfVP/YVEt/2RNLP+dgFH/nH9U/5t8Uf+afFH/ZVQu/2ZTM/+VfE//knRM/2RTMf9oMyX/Yiwd/2ZQLv+dflX/aEss/19OLf+gglP/nYJV/5R7TP+afVH/lXZJ/5Z7UP9oVC//ZFMu/5V8S/9lUTD/Yy0f/14gFv9hSir/knNK/2NPMP+WfU//k3lN/5d8Tf+Td03/lXlO/5N2TP+Rd03/mYBU/2hPL/+Ve03/YlAt/18uHv9eMyD/Zkso/5N1Tv9oVDH/ln5P/5l9Uf+WeE3/lHVO/5J6UP+ZfFD/knhM/5J7TP9kTiz/kXVL/19PKv9lKBz/YC8e/2hVMv+VfU3/alQx/2JOL/+SdU3/kXdM/5d5Uf+SeE7/l31Q/5uEUv9mUy7/ZlEt/5Z+T/9lTC7/Xy4k/1srH/9jTy7/mHdM/5x7T/9oUjL/ZlAu/5F4Tv+eglT/nH9R/41zTP9hTCv/ZFAq/5V8TP+Wdkv/ZVAt/2YzJf9cLiP/ZE8q/2ZVMf+eg1T/mn5T/2JTMP9iTjD/lXZM/5l/Uv9mUjD/YE0q/5p/Uf+SeVD/YU8t/2hUMv9iKR//azQo/2gzI/9lUy7/ZlQw/5eBT/+UflD/aVcz/2dSLf9gTCz/ZlQy/5d4Tv+TfU7/YE0o/2NRLP9eLh7/YzAj/18tH/9XJRn/aDQg/2lTLf9eTCz/mH1O/5N6T/+Rdkv/k3dO/5l+UP+agVH/XUwq/2xaNv9mMiL/Yiwf/2UtIP9iKB//WCQV/2w4Jv9gIxn/ZlMx/2hWM/9lUSr/YUwp/11KKP9lTSv/ZVIu/19KK/9oPCb/ZDUk/2k1Jf9dKB//azYm/1wpHf9oNyb/aC8g/14nHv9lLRz/Zy8f/2o8Kf9fMiP/Xywf/2EtI/9eKh3/Yy0f/2MwHf9lLSL/XzAf/w==",pine_wood:"aVcw/3xmQf9qWDL/ZFAu/2pYMv9qWDL/algy/2pYMv9lVTH/algy/1RKOP9rWDX/PCkU/2pYMv9USjj/blk0/3JiOv9qWDL/algy/21XOf9rWz3/bWFA/2ZULf9oUy//YEso/2tcPv9iTCr/Z1Yw/0MtGv9qWDL/algy/2pYMv88KRT/NCUR/0MwGv8/Lxf/Qy8Y/zwpFP88KRT/QS4Z/zwpFP9ELxf/PCkU/z8oE/88KRT/NiQR/zwpFP86JRL/cF85/2VQLP9mUiv/Y1Is/0EuGf9nVS//c144/2pYMv9qWDL/alUx/2pYMv9qWDL/cFo1/2pYMv9rVjL/Z1Mu/2pYMv9qWDL/VEo4/2pYMv87JxL/cF01/1RKOP9qWDL/aFgz/2pYMv9nUy7/algy/3JhOv9yXjj/ZEwo/3hkP/9qWDL/bFYy/2ZVLf92Yjv/PCkU/2dUMf9uWjP/a1o0/3NhOP9qWDL/Z1Ms/19MJ/9jTCr/algy/2JSLv9nVS3/NycS/z4tFf8+LBb/PysV/zsqFP9CLhb/OiYS/0EsFf88KRT/PCkU/zwpFP81KBL/PywV/zgoEv89KRP/OicT/25YMv9nUzD/ZVIt/2pYMv9zXTj/algy/2pYMv9nUi//Xkcl/21aMf85JxL/dGM9/2VUK/9kUir/algy/2pYMv9qWDL/algy/1ZDIf9hTSn/Z1gv/2pYMv9xXjX/algy/1RKOP9hTCb/NyMR/2pYMv9USjj/e2g//2VSLf9mVC7/algy/2FMKf9uWDf/bFgx/2pYMv9kUiz/XEgj/2pVMf9sWDP/a1o0/0EuF/95Zz//algy/2pYMv9dSCT/algy/0IuFv88KRT/QCoV/zwpFP88KRT/PCkU/zYkEf9AMBb/PCkU/zgjEf86JhL/PCkU/zwpFP88KRT/PCkU/zkrFP9eTir/algy/2pYMv9qWDL/algy/2pYMv88KRT/ZFIs/2pYMv9qWDL/algy/2NSLf9hTSj/algy/2pYMv9qWDL/Z1Ms/2pYMv9xXzn/cl43/1RKOP9oVTD/NiUR/2pYMv9USjj/aFcy/2hXMP9pVS7/algy/2pYMv9wXzn/a1Uv/3JgOP9nVjD/a1cy/11HJv9qWDL/eWc//zwpE/9qWDL/Z1Yw/2pYMv9qWDL/dGM9/2pYMv9qWDL/algy/2pYMv88KRT/PCkU/zsnEv82JRH/PCkU/z4tFf88KRP/PCkU/zYlEf88KRT/PSwV/zwpFP9BLhj/QCwV/zsnEv86KxP/alc0/29bNf9kUS7/ZlMu/2pYMv9qWDL/XEkk/2BNKP9nUi7/ZVQs/2tYL/9qWDL/PCkU/2ZWLv9mUiv/ZVMs/w==",sand:"8NOq//PYsP/y1Kj/9d++/+rHof/x06b/8NCl/+jKov/z2a7/8dqo//Tcsf/y1K7/9d++/+7ey//y1LH/58Sk/+3NpP/z1q7/6sum/+rJof/y0av/7s6s//DNrf/y1Kz/8tKn//LTqP/pzaf/7syl/+7Lnv/1377/8tWm//HPqP/u06j/6smi//DSqv/y0qr/7tCp//DTp//syqf/8M6m//Pjvf/u3sv/8tKw//LUqv/y06z/89in//bgyv/u1ab/68ih//HYqv/y0av/8NKp/+/QqP/03Kz/89ip//HNqf/tzZr/9d++//bhxP/xzar/89io/+/JpP/xz5//7dGm//LSqf/xzar/68Sj//Xfvv/y0a3/7s6o/+7Gof/x1av/782f/+zNpP/sxqH/8d/B//Tewf/x1ab/7cmf//DLp//238j/78an//HOo//w3cf/9d++//LXuv/vxqP/8tSs/+zOof/oxJ//8tGu//PXrf/tyKT/7c6f//Pdrv/z16r/8tWr//HNpv/tz6v/8tKp/+7Lqf/y0qn/8tSu//PXqP/x0KX/7sej/+7Orv/myqD/9Nys/+/Kqv/y06j/7dSr//DLpv/wzKL/68mi/+jLov/v1Kr/7syl//DLpv/y1rn/8tKo//DMov/xzaT/8c6o//LUrP/w06b/8Mmk//LUpv/tzKf/7b+k//DLpf/t1Kf/6sWd/+/Sq//x2a7/89W+//Haxv/z2a3/9d++/+vQp//y0az/8tWq//DNpv/z16r/8tGr//LXrP/xz6r/8tGp/+7Pq//z18T/8dSr/+7Kpv/z2Kf/8Muh//Pbv//037//89it/+rMpv/rzKH/7sql//PYrv/v2Lv/8tu8//HPpv/q0qD/89au/+/Mo//wzab/7dCn//LUqf/tzKf/8N+///XdxP/y06X/9Nq///LSpv/wy6P/8tSk//Pawf/w3cf/8tCu//LVqf/wyqT/8NCg//LTrP/q0qn/6sqg//LVpP/xz6j/8Mun//TcrP/y0qn/8tKt/+7Wqv/vxqH/79a+//bgyv/rxqT/8Mmj//PXrv/y0av/89mt//HQo//ozKf/8dms//HPp//uzqv/68uk//HNpv/tz6T/89ip/+zNpP/s1br/8tWn//HOqv/y06r/7NCo/+/YvP/w1rv/89is//DLo//s0KP/78al//LVqP/vxZ7/58ql//LRq//z2av/7sih//Xfvv/t0af/7cqZ//Tcqf/y1Kz/5cid//LTov/wy6H/9d++//TXwv/z2a7/89es//HSqP/1377/8dCk//LTrv/z2az/9d++/+/Jqf/tyqT/7Myl//DPp//u0qz/8tOr//DKpf/w0Kf/9d++/w==",sandstone:"8Nip/+3RqP/oy6L/7Myl/+TFnP/mzKz/6tCw//Xdu//szaT/9NWq//fdsP/myJ7/6ceg/+THqv/y2bb/9eS7//HVpv/z2Kn/4seY//Papv/z2Kf/7dGg/+DEl//dwJL/5cib/+/Wp//r0KX/69Sx//bcuv/z3rb/9Nyr//Tbrv/14Lz/7tez//vmwP/z4K7/+uay//jjr//y26f/8Nio/+3To//u0aT/9Neq//jdrf/03Kj/8tmn//nnwP/35sD/4sOZ/+7Vs//oz67/8963/+XKoP/u1bX/7Ni///Hgwf/347j/8tqm//PZp//qy6D/7dSz/+nRrv/x2bj/5MWe/+LDmf/hwJn/686h/+rJof/gxZb/58ud/+rRof/ozKD/5sqg//HVqv/sz6f/68yk/+C/mf/kwpz/4cGa/+TCm//z3a3/8dmn//Tdq//z36v/+OS9//jkvf/5467/896q//Xbqv/w1qn/992s/+/Vp//s0aH/9dmp//jgrv/64rH/+Om0//frw//45L3/586t/+jKn//ry6X/8Nar/+nPpP/s0qT/8dip/+vRn//03K3/8du0//fjvP/77c7/++jC//jmv//5573/7dWz/+XKnv/fwZj/8dap/+PCnf/mx57/9du7//jkvv/14bv/79Sp//LXrf/gwZr/5cSd/927mP/y2qr/9eWy//jirv/03qv/7dKg//HZp//x16f/8tip/+/Vpv/py6L/4sKc/+PBnP/oyaL/5sui/+fKo//v0KT/8Nm+/+3Ssv/pzaL/7tCj//XYqf/nypz/9N2o//Taqv/016r/68yf//LWpv/x1qX/89uo//jgsP/43a//7dOk/+PDmv/kxJ3/3bmX/+bGn//pyqL/69Cw/+nQsP/23rn/9+K6/+3WtP/r1LH/7tao//Hcs//56cv/+enK//bjvf/11qb/686b//XZpv/236z/8Nam/+/XqP/s0qT/8dio/+7So//nyZz/48Sc/+bGn//ZupT/6M6h//HXqv/t0aT/+OKu//fiuP/p1K//79i2//LXq//45LH/9+G6/+7Ws//t0rH/8NCo/+7Tp//s0KH/9+Cv/+fOof/13bD/7s+o/+7buf/y4Lj/9d6u//PZsP/dvZf/2ryV//DVqP/z3q3/9uKw//rqtv/35K7/8t6o//Hcp//86Lb/8Nem/+nKm//oz7D/6cys//Tatv/oyp3/8tmp//LYqP/rzKT/7cyi/+7OpP/13av/++m///Hbtf/pzq//6c6v//DXtP/14rv/7M6j//HXqf/jw5r/7NWy//bevf/y3rb/7tOj/+jKnP/x2bT/6c6u/+/VtP/jw5n/79Wk/+fKnf/q0Kr/7ta1/w==",sapling:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALIcA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALXUT/x6CEf8AAAAAK4QM/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKYsK/yJ/Cv8ohQz/JIoI/yKFDP8ffwb/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJIQK/yOEDf8rfw3/HooH/yeACf8sfQn/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmfAz/KHsB/ySEDP8oegD/JngE/wAAAAApgQn/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqhxD/JIUO/yaCC/8jhgr/K4MI/ymICf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACOBC/8oeQT/JH8K/5lRAf8lgQz/IYIN/yWBEf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACt4CP8neQz/nU0J/5hFEv+hQAX/I4kF/yR9B/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACaDB/+gQAz/m0QJ/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlUoR/5VJAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJFLBP+bQQD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",snow:"9vv///j8///4/P//9//9//j7///0////9P37//f9/v/3/P3/+f79//j8/f/2////9/7///b//P/2//z/9v3///P//v/5/f//+/v///f9///1/f//+vz8//b+/v/2+v7/9vr9//j9///4/v3/9Pz///f7/P/4+/7/9f3///b9///4/f7/9vz///n//f/6/f//9v/8//T+///4/P7/+P3///n8///6/P//9/z///r8///5////9/7///v6///5/fz/9v/8//T7///t7fz/+f7+//b+/v/0////9vz///f+///2/P//8fv///n////t7fz/+Pz///b8///1+v//+Pv///X9/v/5/P//+v7///b//f/1/P3/8/v///r+///4+f//9f7///n9/v/6/Pz/9vz///r8///7/f//+Pz///b9/v/4+///8/3+//n+///5+///+v75//f9///z////+vz8//b9///3/P7/9v/8//X8/P/4+v3/9//+//f8///4////+Pv+//b9/f/2/v//+vz8//n8///1/P//9f////n7///2////9f7+//r9///2/v3/+f/+//X+///3//7/+P////T9///5/f//9f3///n//P/4/v7/+fv///f8///2////+Pz///b7/f/1+/7/+P////j////4//7/9/////v8///6////9fv9//j7///6/P//+fr///b//P/0//7/9/3+//X////6+P//+fz+//r9///2////+f3+//j4///5/v//+fj///f////4////9v////z7/f/5/Pv/9v/8//f8///2/P//+v////b//v/0/v3/9P/9//j8/f/t7fz/+f7+//b9/v/2//z/9v/+//v7///t7fz/8/n///X7///3////+vz8//f7///2+v//9Pv///f9///5/f7/9Pz///z+///2/v7/+P////j+///4/f//+Pv///P3///3/P//9v79//b////5/f3/9f7///P9///2//7/9f////X7///3/P//+P////r8/P/z+f//9f39//j5///2/P//9/v+//T//P/0////+f/+//j8///2+/7//Pz///b7///3+/7/9v39//r+/v/z+v7/+Pv///f8/f/6/f//9v7///f7///4/f7/7e38//r7///6////9v3///v//P/4/P//9vz///b+/P/5/f//9v7+//v+///6/P//9v3///b9///4//7/9/7///j9/v/3////9v/8//f8/v/3/v//8/z///n7/f/3/v//9f3///v////4/f7/+P79//f8/P/1//3/+Pr///n9///5/f//9/////b8/P/0/v//+v7///f+/P/2/P//+vv//w==",snowball:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/tbXM/7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/9/3///f9///3/f//tbXM/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/9/3///f9///3/f//9/3///f9//+1tcz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtbXM/+Hh///3/f//9/3///f9///3/f//tbXM/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALW1zP/h4f//4eH//+Hh///3/f//9/3//7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtbXM/+Hh///h4f//4eH//7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1tcz/tbXM/7W1zP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",steel_block:"09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/9PT0//T09P/09PT/62trf/Jycn/wcHB/8HBwf/BwcH/0dHR/9HR0f/BwcH/ycnJ/8nJyf/Jycn/u7u7/7u7u//BwcH/wcHB/9PT0/+tra3/ycnJ/8nJyf/BwcH/wcHB/8HBwf/R0dH/0dHR/8HBwf/Jycn/ycnJ/8nJyf+7u7v/u7u7/8HBwf/T09P/ra2t/9HR0f/Jycn/ycnJ/8HBwf/BwcH/wcHB/9HR0f/R0dH/wcHB/8nJyf/Jycn/ycnJ/7u7u/+7u7v/09PT/62trf/R0dH/0dHR/8nJyf/Jycn/wcHB/8HBwf/BwcH/0dHR/9HR0f/BwcH/ycnJ/8nJyf/Jycn/u7u7/9PT0/+tra3/wcHB/9HR0f/R0dH/ycnJ/8nJyf/BwcH/wcHB/8HBwf/R0dH/0dHR/8HBwf/Jycn/ycnJ/8nJyf/T09P/ra2t/8HBwf/BwcH/0dHR/9HR0f/Jycn/ycnJ/8HBwf/BwcH/wcHB/9HR0f/R0dH/wcHB/8nJyf/Jycn/09PT/62trf/BwcH/wcHB/8HBwf/R0dH/0dHR/8nJyf/Jycn/wcHB/8HBwf/BwcH/0dHR/9HR0f/BwcH/ycnJ/9PT0/+tra3/u7u7/8HBwf/BwcH/wcHB/9HR0f/R0dH/ycnJ/8nJyf/BwcH/wcHB/8HBwf/R0dH/0dHR/8HBwf/T09P/ra2t/7u7u/+7u7v/wcHB/8HBwf/BwcH/0dHR/9HR0f/Jycn/ycnJ/8HBwf/BwcH/wcHB/9HR0f/R0dH/09PT/62trf/Jycn/u7u7/7u7u//BwcH/wcHB/8HBwf/R0dH/0dHR/8nJyf/Jycn/wcHB/8HBwf/BwcH/0dHR/9PT0/+tra3/ycnJ/8nJyf+7u7v/u7u7/8HBwf/BwcH/wcHB/9HR0f/R0dH/ycnJ/8nJyf/BwcH/wcHB/8HBwf/T09P/ra2t/7u7u//Jycn/ycnJ/7u7u/+7u7v/wcHB/8HBwf/BwcH/0dHR/9HR0f/Jycn/ycnJ/8HBwf/BwcH/09PT/62trf/BwcH/u7u7/8nJyf/Jycn/u7u7/7u7u//BwcH/wcHB/8HBwf/R0dH/0dHR/8nJyf/Jycn/wcHB/9PT0/+tra3/wcHB/8HBwf+7u7v/ycnJ/8nJyf+7u7v/u7u7/8HBwf/BwcH/wcHB/9HR0f/R0dH/ycnJ/8nJyf/T09P/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/62trf+tra3/ra2t/w==",steel_ingot:"6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6+vrAOvr6wBycnL/cnJy/+vr6wDr6+sA6+vrAOvr6wDr6+sAQ0NDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHJycv9ycnL/0NDQ/8PDw/9ycnL/6+vrAOvr6wDr6+sA6+vrAOvr6wAAAAAAAAAAAAAAAAAAAAAAcnJy/3Jycv/Dw8P/0NDQ/+zs7P/Q0ND/w8PD/3Jycv/r6+sA6+vrAOvr6wDr6+sAAAAAAAAAAABycnL/cnJy/9DQ0P/Dw8P/tbW1/8PDw//Q0ND/7Ozs/9DQ0P/Dw8P/cnJy/+vr6wDr6+sA6+vrAAAAAABycnL/tbW1/9DQ0P/s7Oz/0NDQ/8PDw/+1tbX/w8PD/9DQ0P/s7Oz/cnJy/3Jycv9ycnL/6+vrAOvr6wBycnL/cnJy/7W1tf+1tbX/0NDQ/+zs7P/Q0ND/w8PD/7W1tf9ycnL/cnJy/9DQ0P+9vb3/o6Oj/3Jycv9ycnL/vb29/9DQ0P9ycnL/tbW1/7W1tf/Q0ND/7Ozs/3Jycv9ycnL/0NDQ/729vf+9vb3/o6Oj/4SEhP9ycnL/cnJy/6Ojo/+9vb3/0NDQ/3Jycv+1tbX/cnJy/3Jycv/Q0ND/vb29/729vf+jo6P/o6Oj/4SEhP9ycnL/6+vrAOvr6wBycnL/o6Oj/729vf/Q0ND/cnJy/9DQ0P+9vb3/vb29/6Ojo/+jo6P/hISE/3Jycv9ycnL/6+vrAOvr6wBDQ0MAAAAAAHJycv+jo6P/vb29/3Jycv+9vb3/o6Oj/6Ojo/+EhIT/cnJy/3Jycv/r6+sA6+vrAOvr6wDr6+sAAAAAAENDQwAAAAAAcnJy/6Ojo/9ycnL/o6Oj/4SEhP9ycnL/cnJy/+vr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAAAAAAAAAAAAQ0NDAAAAAABycnL/cnJy/3Jycv9ycnL/6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wAAAAAAAAAAAAAAAABDQ0MAAAAAAAAAAAAAAAAA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sAAAAAAAAAAAAAAAAAAAAAAAAAAABDQ0MAAAAAAAAAAADr6+sA6+vrAOvr6wDr6+sA6+vrAOvr6wDr6+sA6+vrAA==",stick:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/ekkj/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",stone:"fHx8/3x8fP+MjIz/dnZ2/3p6ev93d3f/e3t7/3Z2dv90dHT/fX19/3V1df9vb2//b29v/3R0dP9zc3P/c3Nz/4yMjP+MjIz/gICA/3x8fP97e3v/e3t7/4yMjP99fX3/f39//3t7e/96enr/enp6/4CAgP+MjIz/jIyM/4SEhP96enr/e3t7/319ff+Dg4P/fn5+/319ff+Dg4P/gICA/39/f/+MjIz/jIyM/4yMjP95eXn/gYGB/4SEhP+MjIz/fX19/3p6ev99fX3/fX19/319ff96enr/fX19/4CAgP9/f3//f39//3p6ev99fX3/goKC/319ff97e3v/eXl5/3p6ev96enr/hoaG/4aGhv97e3v/gICA/3p6ev96enr/fX19/4ODg/98fHz/e3t7/319ff99fX3/goKC/3t7e/+MjIz/jIyM/3t7e/97e3v/hoaG/4SEhP98fHz/gICA/4yMjP+AgID/hISE/4yMjP+MjIz/f39//319ff+FhYX/hISE/4ODg/99fX3/gICA/4yMjP+MjIz/gICA/319ff97e3v/e3t7/319ff+Dg4P/goKC/3x8fP94eHj/d3d3/4ODg/+Ghob/jIyM/4yMjP+FhYX/f39//3p6ev94eHj/eHh4/3h4eP92dnb/enp6/3d3d/90dHT/cnJy/3V1df98fHz/eXl5/3p6ev9/f3//enp6/3t7e/+FhYX/g4OD/4ODg/9+fn7/f39//3d3d/90dHT/d3d3/4yMjP+MjIz/fX19/319ff9/f3//jIyM/39/f/98fHz/e3t7/3p6ev96enr/fHx8/4ODg/9+fn7/fX19/4ODg/+Dg4P/gYGB/3Z2dv97e3v/f39//3t7e/97e3v/e3t7/3p6ev95eXn/e3t7/3t7e/98fHz/jIyM/4yMjP95eXn/eXl5/3d3d/99fX3/enp6/4ODg/98fHz/fX19/4yMjP+BgYH/gYGB/4yMjP+MjIz/f39//319ff+AgID/fHx8/4yMjP+AgID/enp6/4yMjP+MjIz/jIyM/4ODg/99fX3/fX19/4KCgv+Hh4f/hoaG/4yMjP+MjIz/hISE/4CAgP9/f3//fn5+/4yMjP+MjIz/gICA/319ff+Dg4P/goKC/3t7e/9+fn7/d3d3/319ff96enr/e3t7/3l5ef94eHj/dXV1/3Z2dv9+fn7/fn5+/4SEhP+BgYH/gICA/3t7e/94eHj/eXl5/3d3d/98fHz/d3d3/3t7e/95eXn/d3d3/3d3d/95eXn/g4OD/4KCgv9/f3//jIyM/4CAgP+Dg4P/jIyM/4yMjP+MjIz/hoaG/4yMjP96enr/e3t7/4GBgf+MjIz/jIyM/w==",stone_brick:"paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/29vb/+Ghob/f39//319ff99fX3/fX19/4aGhv99fX3/fn5+/3x8fP98fHz/fHx8/39/f/+Ghob/hoaG/6Wlpf9vb2//fX19/35+fv+AgID/fn5+/35+fv+AgID/f39//35+fv+Ghob/hoaG/4aGhv98fHz/f39//4CAgP+lpaX/b29v/3x8fP9+fn7/fn5+/35+fv98fHz/fX19/39/f/9+fn7/fn5+/3x8fP99fX3/gICA/319ff98fHz/paWl/29vb/98fHz/goKC/4KCgv99fX3/f39//3x8fP98fHz/fX19/4CAgP99fX3/fX19/319ff99fX3/gICA/6Wlpf9vb2//hoaG/319ff99fX3/goKC/4GBgf99fX3/f39//4aGhv9/f3//gYGB/4aGhv+Ghob/fn5+/319ff+lpaX/b29v/4CAgP99fX3/f39//4aGhv+Ghob/f39//319ff99fX3/fX19/319ff+AgID/gICA/319ff98fHz/paWl/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/paWl/29vb/+lpaX/paWl/6Wlpf+lpaX/paWl/6Wlpf+lpaX/fn5+/35+fv9+fn7/hoaG/35+fv99fX3/fX19/6Wlpf9vb2//fX19/4CAgP9+fn7/fX19/4CAgP+AgID/f39//3x8fP99fX3/fn5+/319ff99fX3/fX19/3x8fP+lpaX/b29v/319ff99fX3/hoaG/4aGhv98fHz/fHx8/3t7e/9+fn7/fHx8/4CAgP99fX3/fn5+/4aGhv9/f3//paWl/29vb/+Ghob/fn5+/319ff9/f3//fX19/4aGhv9/f3//fHx8/4aGhv+Ghob/hoaG/4CAgP9+fn7/fn5+/6Wlpf9vb2//goKC/4aGhv+Ghob/gYGB/39/f/9+fn7/fn5+/4aGhv+Ghob/f39//35+fv+AgID/gICA/319ff+lpaX/b29v/319ff98fHz/fX19/3x8fP98fHz/e3t7/3t7e/9+fn7/fn5+/4GBgf9/f3//f39//319ff98fHz/paWl/29vb/99fX3/fHx8/319ff98fHz/e3t7/3t7e/98fHz/b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/29vb/9vb2//b29v/w==",tool_diamondaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wBZuMb/WbjG/1m4xv////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AFm4xv9ZuMb/uv3//7r9//+6/f//WbjG/////wD///8A////AP///wD///8A////AAAAAAD///8A////AFm4xv9n1OX/Z9Tl/2fU5f+6/f//WbjG/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wBYl6r/WbjG/2fU5f9n1OX/uv3//1m4xv8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wBYl6r/WbjG/1m4xv9n1OX/Z9Tl/2fU5f+6/f//WJeq/55kN/96SSP/////AP///wD///8A////AAAAAAD///8AWJeq/1m4xv9ZuMb/WbjG/2fU5f9n1OX/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wAAAAAA////AFiXqv9ZuMb/WJeq/1iXqv9ZuMb/WbjG/2fU5f9n1OX/uv3//1iXqv////8A////AP///wD///8AAAAAAP///wD///8AWJeq/wAAAAD///8AWJeq/1m4xv9ZuMb/Z9Tl/1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/9Yl6r/WbjG/1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AFiXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_diamondpick:"////AP///wD///8A////AP///wD///8AWbjG/1m4xv9ZuMb/WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWJeq/1m4xv9n1OX/Z9Tl/7r9//9ZuMb/WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WJeq/1iXqv9ZuMb/Z9Tl/7r9//9ZuMb/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWJeq/1m4xv9n1OX/uv3//1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WbjG/2fU5f+6/f//WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/1iXqv9ZuMb/Z9Tl/1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8AWJeq/1m4xv+6/f//WbjG/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wBYl6r/Z9Tl/1m4xv////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8AWJeq/2fU5f9ZuMb/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AFiXqv9ZuMb/WbjG/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8AWJeq/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_diamondshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBZuMb/WbjG/1m4xv9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFm4xv9ZuMb/uv3//7r9//+6/f//Z9Tl/1m4xv////8A////AP///wD///8A////AP///wD///8A////AFm4xv9Yl6r/uv3//7r9//9n1OX/Z9Tl/7r9//9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WbjG/2fU5f9n1OX/Z9Tl/2fU5f+6/f//WbjG/////wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/2fU5f+6/f//uv3//1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WJeq/1m4xv9n1OX/uv3//1m4xv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9Yl6r/WbjG/1iXqv9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFiXqv9ZuMb/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_diamondsword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9Yl6r/WJeq/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/uv3//1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/////AFiXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wBYl6r/WbjG/1iXqv9ZuMb/Z9Tl/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFiXqv9n1OX/WJeq/7r9//9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WJeq/2fU5f9Yl6r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9Yl6r/Z9Tl/1iXqv////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFiXqv////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wDLy8v/y8vL/8vLy/////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AMvLy//Ly8v/6+vr/+vr6//r6+v/y8vL/////wD///8A////AP///wD///8A////AAAAAAD///8A////AMvLy//h4eH/4eHh/+Hh4f/r6+v/y8vL/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wCUlJT/y8vL/+Hh4f/h4eH/6+vr/8vLy/8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wCUlJT/y8vL/8vLy//h4eH/4eHh/+Hh4f/r6+v/lJSU/55kN/96SSP/////AP///wD///8A////AAAAAAD///8AlJSU/8vLy//Ly8v/y8vL/+Hh4f/h4eH/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wAAAAAA////AJSUlP/Ly8v/lJSU/5SUlP/Ly8v/y8vL/+Hh4f/h4eH/6+vr/5SUlP////8A////AP///wD///8AAAAAAP///wD///8AlJSU/wAAAAD///8AlJSU/8vLy//Ly8v/4eHh/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/+UlJT/y8vL/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AJSUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelpick:"////AP///wD///8A////AP///wD///8Ay8vL/8vLy//Ly8v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AlJSU/8vLy//h4eH/4eHh/+vr6//Ly8v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wCUlJT/lJSU/5SUlP/Ly8v/4eHh/+vr6//Ly8v/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AlJSU/8vLy//h4eH/6+vr/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCUlJT/y8vL/+Hh4f/r6+v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/5SUlP/Ly8v/4eHh/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8AlJSU/8vLy//r6+v/y8vL/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wCUlJT/4eHh/8vLy/////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8AlJSU/+Hh4f/Ly8v/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AJSUlP/Ly8v/y8vL/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8AlJSU/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wDLy8v/y8vL/8vLy//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AMvLy//Ly8v/6+vr/+vr6//r6+v/4eHh/8vLy/////8A////AP///wD///8A////AP///wD///8A////AMvLy/+vr6//6+vr/+vr6//h4eH/4eHh/+vr6//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wCvr6//y8vL/+Hh4f/h4eH/4eHh/+Hh4f/r6+v/y8vL/////wD///8A////AP///wD///8A////AP///wD///8A////AK+vr//Ly8v/4eHh/+Hh4f/r6+v/6+vr/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/r6+v/8vLy//h4eH/6+vr/8vLy/////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/+vr6//y8vL/6+vr//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AK+vr//Ly8v/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_steelsword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP+UlJT/lJSU/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/6+vr/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wCUlJT/////AJSUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wCUlJT/y8vL/5SUlP/Ly8v/4eHh/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AJSUlP/h4eH/lJSU/+vr6/+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/lJSU/+Hh4f+UlJT/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/+UlJT/4eHh/5SUlP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AJSUlP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stoneaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wBod3r/aHd6/2h3ev////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AGh3ev9od3r/oLi8/6C4vP+guLz/aHd6/////wD///8A////AP///wD///8A////AAAAAAD///8A////AGh3ev+goKD/oKCg/6CgoP+guLz/aHd6/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wBYZmj/aHd6/6CgoP+goKD/oLi8/2h3ev8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wBYZmj/aHd6/2h3ev+goKD/oKCg/6CgoP+guLz/WGZo/55kN/96SSP/////AP///wD///8A////AAAAAAD///8AWGZo/2h3ev9od3r/aHd6/6CgoP+goKD/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wAAAAAA////AFhmaP9od3r/WGZo/1hmaP9od3r/aHd6/6CgoP+goKD/oLi8/1hmaP////8A////AP///wD///8AAAAAAP///wD///8AWGZo/wAAAAD///8AWGZo/2h3ev9od3r/oKCg/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/9YZmj/aHd6/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AFhmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stonepick:"////AP///wD///8A////AP///wD///8AaHd6/2h3ev9od3r/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWGZo/2h3ev+goKD/oKCg/6C4vP9od3r/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYZmj/WGZo/1hmaP9od3r/oKCg/6C4vP9od3r/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8AWGZo/2h3ev+goKD/oLi8/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBYZmj/aHd6/6CgoP+guLz/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/1hmaP9od3r/oKCg/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8AWGZo/2h3ev+guLz/aHd6/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wBYZmj/oKCg/2h3ev////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8AWGZo/6CgoP9od3r/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AFhmaP9od3r/aHd6/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8AWGZo/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stoneshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wBod3r/aHd6/2h3ev9od3r/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AGh3ev9od3r/oLi8/6C4vP+guLz/oKCg/2h3ev////8A////AP///wD///8A////AP///wD///8A////AGh3ev9YZmj/oLi8/6C4vP+goKD/oKCg/6C4vP9od3r/////AP///wD///8A////AP///wD///8A////AP///wBYZmj/aHd6/6CgoP+goKD/oKCg/6CgoP+guLz/aHd6/////wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6CgoP+guLz/oLi8/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WGZo/2h3ev+goKD/oLi8/2h3ev////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9YZmj/aHd6/1hmaP9od3r/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFhmaP9od3r/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_stonesword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9YZmj/WGZo/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oLi8/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wBYZmj/////AFhmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wBYZmj/aHd6/1hmaP9od3r/oKCg/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AFhmaP+goKD/WGZo/6C4vP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/WGZo/6CgoP9YZmj/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/9YZmj/oKCg/1hmaP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AFhmaP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodaxe:"////AP///wAAAAAA////AP///wD///8A////AP///wCJVjD/iVYw/4lWMP////8A////AP///wD///8A////AP///wD///8AAAAAAP///wD///8A////AIlWMP+JVjD/24pM/9uKTP/bikz/iVYw/////wD///8A////AP///wD///8A////AAAAAAD///8A////AIlWMP+8d0L/vHdC/7x3Qv/bikz/iVYw/wAAAAD///8A////AP///wD///8A////AP///wAAAAAA////AP///wB3QCD/iVYw/7x3Qv+8d0L/24pM/4lWMP8AAAAAekkj/55kN/////8A////AP///wD///8AAAAAAP///wB3QCD/iVYw/4lWMP+8d0L/vHdC/7x3Qv/bikz/d0Ag/55kN/96SSP/////AP///wD///8A////AAAAAAD///8Ad0Ag/4lWMP+JVjD/iVYw/7x3Qv+8d0L/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wAAAAAA////AHdAIP+JVjD/d0Ag/3dAIP+JVjD/iVYw/7x3Qv+8d0L/24pM/3dAIP////8A////AP///wD///8AAAAAAP///wD///8Ad0Ag/wAAAAD///8Ad0Ag/4lWMP+JVjD/vHdC/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/93QCD/iVYw/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AHdAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/55kN/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHpJI/96SSP/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodpick:"////AP///wD///8A////AP///wD///8AiVYw/4lWMP+JVjD/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Ad0Ag/4lWMP+8d0L/vHdC/9uKTP+JVjD/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB3QCD/d0Ag/3dAIP+JVjD/vHdC/9uKTP+JVjD/nmQ3/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Ad0Ag/4lWMP+8d0L/24pM/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB3QCD/iVYw/7x3Qv/bikz/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3dAIP+JVjD/vHdC/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8Ad0Ag/4lWMP/bikz/iVYw/////wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wB3QCD/vHdC/4lWMP////8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8Ad0Ag/7x3Qv+JVjD/////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AHdAIP+JVjD/iVYw/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8Ad0Ag/////wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodshovel:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wCJVjD/iVYw/4lWMP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AIlWMP+JVjD/24pM/9uKTP/bikz/vHdC/4lWMP////8A////AP///wD///8A////AP///wD///8A////AIlWMP93QCD/24pM/9uKTP+8d0L/vHdC/9uKTP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wB3QCD/iVYw/7x3Qv+8d0L/vHdC/7x3Qv/bikz/iVYw/////wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/7x3Qv/bikz/24pM/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/d0Ag/4lWMP+8d0L/24pM/4lWMP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/93QCD/iVYw/3dAIP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AHdAIP+JVjD/////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tool_woodsword:"////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP93QCD/d0Ag/////wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/24pM/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wB3QCD/////AHdAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wB3QCD/iVYw/3dAIP+JVjD/vHdC/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AHdAIP+8d0L/d0Ag/9uKTP93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/d0Ag/7x3Qv93QCD/////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/93QCD/vHdC/3dAIP////8A////AP///wD///8A////AP///wD///8A////AP///wB6SSP/nmQ3/3pJI/////8A////AHdAIP////8A////AP///wD///8A////AP///wD///8A////AP///wD///8Aekkj/3pJI/////8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AP///wD///8A////AA==",tree:"YUEi/14+H/9sSSj/Xz8g/18/IP9gQCH/Y0Mk/2FBIv9rSin/YUEi/14+H/9jQyT/ck8u/18/IP9gQCH/bEko/1w8Hf9fPyD/c1Av/18/IP9yTy7/Y0Mk/14+H/9gQCH/aUgn/109Hv9gQCH/Xz8g/18/IP9iQiP/bksq/2FBIv9ePh//XT0e/21KKf9ePh//cU4t/2FBIv94VTP/YEAh/2lIJ/9gQCH/Y0Mk/2JCI/9hQSL/Xz8g/3JPLv9kRCX/YEAh/109Hv9cPB3/bksq/14+H/9hQSL/akko/14+H/9rSin/XT0e/2REJf9yTy7/YkIj/25LKv9fPyD/Xz8g/18/IP9fPyD/XDwd/3JPLv9gQCH/XDwd/2pJKP9ePh//a0op/2JCI/9ePh//c1Av/18/IP9xTi3/YkIj/2FBIv9hQSL/Xz8g/2JCI/92UzH/YUEi/18/IP9fPyD/cU4t/2FBIv9ePh//akgo/25NLP9ePh//akko/2lIJ/9gQCH/YkIj/2FBIv9cPB3/bEsq/2ZGJ/9hQSL/YUEi/2dFJf9ePh//aUcn/2BAIf9qSSj/YUEi/2BAIf9hQSL/YEAh/2FBIv91UjD/YEAh/2JCI/9ePh//aEYm/14+H/9mRCT/Xz8g/2pIKP9pRyf/aUgn/2FBIv9uTSz/Xz8g/2BAIf9dPR7/aUgn/2BAIf9fPyD/Xz8g/2dFJf9rSSn/YkIj/2hGJv9fPyD/ZkQk/18/IP9hQSL/aUgn/2BAIf9gQCH/XDwd/3FOLP9gQCH/YUEi/2JCI/9hQSL/b0wr/2NDJP9nRSX/Xj4f/14+H/9kRCX/YEAh/2pJKP9sSyr/YEAh/2BAIf9iQiP/aUgn/14+H/9cPB3/YUEi/3BNLP9iQiP/cU4t/2hGJv9gQCH/YEAh/2pJKP9iQiP/Xj4f/2pJKP9iQiP/YEAh/29MK/9gQCH/XT0e/2JCI/9pSCf/YEAh/2JCI/9iQiP/YEAh/18/IP9iQiP/Xz8g/2BAIf9cPB3/bEko/2NDJP9vTCv/YEAh/2JCI/9rSin/aEcm/109Hv9gQCH/YkIj/2pJKP9gQCH/YEAh/14+H/9fPyD/ck8u/3VSMf9ePh//Xj4f/14+H/9gQCH/bUwr/14+H/9jQyT/YEAh/2BAIf9qSSj/bksq/2BAIf9fPyD/YUEi/3JPLv9ePh//bEko/2JCI/9hQSL/YUEi/18/IP9mRST/YEAh/2BAIf9mRST/Xj4f/3VSMP9gQCH/YkIj/2FBIv9gQCH/YEAh/3JPLv9ePh//b0wr/2BAIf9fPyD/Wzsc/18/IP9hQSL/YkIj/14+H/9yTy7/Xj4f/2REJf9yTy7/Xj4f/w==",tree_top:"Xjsh/1w4IP9gPyH/YD4g/2A+IP9jQB//ZEAj/2FGJf9iPh3/ZUYm/2BCIf9hOCD/ZUMk/2hBJP9xTSr/XTod/2ZDJv9ePR3/aEoo/11DHf/ilE7/4JBL/+KTS//hkUz/4pRN/+SVT//hkkv/349K/2pHJP9lORv/YkAg/2JDIf9mQyT/Y0Qj/2tLLv/gkkz/4JBK/+a0iP/jsIb/4a+D/+a0iP/pt4r/5rSI/+CRS//kllD/YkUn/2E+G/9dRCD/akIl/2dCJ//ik0z/3o9K/+q5jP/ruYz/xIUw/8iHMv/HhjL/yIgz/+Wyhv/jsIT/55hS/+GSTP9qSCX/ZUAk/2REJf/ll1D/4pNM/+m3iv/ntYn/zY85/8aGMf/mtYn/57aJ/8mJNP/Cgi7/4a+E/+e0iP/jlE//3o5J/2dGIf9iQSL/3o5J/+m3i//ks4b/xocy/8WGMP/ot4r/6LaK/+m2iv/ltIj/y4s1/8CAK//ntYr/5rWI/+maU/9oRSX/Yj4d/9+RSv/quIv/xYUw/8KDLv/ltIf/6beL/+e0iP/jsob/4bCD/+Wzh//OjTj/xYUw/+Oxhf/hkkz/Yz8f/14zFv/gkUv/6biM/8GALP/isIT/5bSH/+Kxhf/mtIj/6beK/+Owhv/hr4P/5rSI/8SFMP/ot4v/4pNN/18/Hv9eRCD/45ZP/+Syhv/GhjD/5rSI/+Syhf/ksYX/4rCE/+azh//isIX/4rGF/+a0if/IiDP/5rWJ/92OSP9lOxz/YEEe/+SVT//mtIj/yYo1/8WFL//jsIT/5rSH/+a0iP/pt4r/4K6D/+a1if/HiDL/y4s3/+i2iv/ilE3/Xz4k/1s7H//omVL/6biL/+e1iP/JiTP/x4gz/+Wzh//oton/57aJ/+e0if/AgCv/x4cy/+Wyhv/ksob/4pRN/2ZEJf9cPSP/4pNM/9uKRf/pt4v/5bKH/8qLNP/IiDT/5bKH/+a1if/GhzL/zIw3/+e2if/otor/45RO/+CRS/9iOx//a0Yo/2hFI//nmFL/35FL/+i2iv/ntYn/xIUw/8qLNv/Egi//yYgz/+i3iv/isYX/35BK/+CQS/9ePx7/Y0Ej/18+H/9XNhn/aEcg/+GRS//ilE7/3quA/+e0iP/jsYX/5bOH/+Gvg//hroL/45RN/+GTTf9mRCL/Yj4f/2U/IP9iOh//WDYV/2xLJv9gNhn/4ZNN/+aWUP/klk//4JFL/+WWUf/om1T/3pFL/+CRSv9oTib/ZEYk/2lHJf9dOR//a0gm/1w6Hf9oSSb/aEIg/144Hv9lQBz/Z0If/2pNKf9fQiP/Xz0f/2E+I/9eOx3/Yz8f/2NDHf9lPyL/X0Ef/w==",wood:"zLJp/9u6df/Osmv/yatp/86ya//Osmv/zrJr/86ya//JsWz/zrJr/7Smgv/Nsm//iWtB/86ya/+0poL/0bFs/9K6cP/Osmv/zrJr/9u2dP/bwnn/38p8/8qvZv/MrGj/x6Zk/+LHev/IqGb/yrFq/49tSP/Osmv/zrJr/86ya/+Ja0H/fWQ7/5FzSv+Lckb/kXNG/4lrQf+Ja0H/jXFI/4psQf+Uc0j/iWtB/45rQv+Ja0H/gGI5/4lrQf+FZjz/0Ldw/8qrZ//KrWT/xq5n/41xSf/MsGn/1bRt/86ya//Osmv/zq9r/86ya//Osmv/07Nt/86ya//PsGv/y61o/86ya//Osmv/tKaC/86ya/+IaED/0rVr/7Smgv/Osmv/yrNt/86ya//LrWf/zrJr/9G6cf/UtW7/zKdj/9e6dP/Osmv/0K9s/8iwZ//WuXH/iWtB/8yvbP/RtGv/zbVu/9S5bf/Osmv/y65m/8WoY//Kpmb/zrJr/8Wtav/MsGf/gmc8/4tvQP+Kb0b/jW9E/4dtP/+Ob0H/h2g//5BwRf+Ja0H/h2k//4lrQf+Cajj/i25D/4NpPv+MbEH/hmg9/9Kvaf/LrWr/ya1o/86ya//UtG7/zrJr/86ya//Lq2j/xaJh/9G0af+HaTn/07pz/8ivZP/JrWT/zrJr/86ya//Osmv/zrJr/72gX//HqWX/yrVo/86ya//Ttmv/zrJr/7Smgv/HqWD/f2E5/86ya/+0poL/2r1y/8mtaP/Jr2f/zrJr/8inZf/SsHD/z7Jq/86ya//IrWb/w6Vg/86va//Qsmz/zbVu/45xRv/YvXP/zrJr/86ya//EpWH/zrJr/5BxRP+Ja0H/i2hA/4lrQf+Ja0H/iWtB/4RjOf+LdEX/iWtB/4JiO/+GaED/iWtB/4lrQf+Ja0H/iWtB/4VsOv/Eq2f/zrJr/86ya//Osmv/zrJr/86ya/+Ja0H/yK1m/86ya//Osmv/zrJr/8etZ//IqmP/zrJr/86ya//Osmv/y65l/86ya//St2//07Zu/7Smgv/MsGr/h2I9/86ya/+0poL/zLJs/8qzav/NsGj/zrJr/86ya//MsGr/0K5n/9S4b//KsWr/z7Fs/8SjZP/Osmv/2L5y/45vQv/Osmv/yrFr/86ya//Osmv/zrJr/97BfP/Osmv/zrJr/86ya/+Ja0H/iWtB/4tqQf+TeUb/iWtB/4lvQv+HbEL/iWtB/4VnOv+Ja0H/hm9B/4lrQf+LbkT/kHBC/4trQP+Gbj//zbFu/9KzbP/HrGr/ya1p/86ya//Osmv/wKRg/8apZP/Lq2f/yLBl/8+yZ//Osmv/iWtB/8myaP/KrWX/yq5m/w=="},hf={"b/stone":"stone","b/dirt":"dirt","b/gravel":"gravel","b/sand":"sand","b/sandstone":"sandstone","b/clay":"clay","b/obsidian":"obsidian","b/cobblestone":"cobble","b/gold_block":"gold_block","b/iron_block":"steel_block","b/copper_block":"copper_block","b/coal_block":"coal_block","b/diamond_block":"diamond_block","b/glass":"glass","b/bookshelf":"bookshelf","b/lava":"lava","b/ice":"ice","b/snow_block":"snow","b/cactus_side":"cactus_side","b/cactus_top":"cactus_top","b/chest_front":"chest_front","b/chest_top":"chest_top","b/chest_side":"chest_side","b/furnace_front":"furnace_front","b/furnace_side":"furnace_side","b/furnace_top":"furnace_top","b/furnace_bottom":"furnace_bottom","b/mossy_cobblestone":"mossycobble","b/stone_bricks":"stone_brick","b/bricks":"brick","b/grass_block_top":"grass","b/grass_block_side":"grass_side","b/red_sand":"desert_sand","b/red_sandstone":"desert_sandstone","b/flowing_lava":"lava","b/ladder":"ladder_wood","b/stonebrick":"stone_brick","b/brick_block":"brick","b/grass_path_top":"dry_grass","b/coal_ore":"mineral_coal","b/iron_ore":"mineral_iron","b/copper_ore":"mineral_copper","b/diamond_ore":"mineral_diamond","b/gold_ore":"mineral_gold","b/oak_log":"tree","b/oak_log_top":"tree_top","b/oak_planks":"wood","b/oak_sapling":"sapling","b/oak_leaves":"leaves","b/birch_log":"aspen_tree","b/birch_log_top":"aspen_tree_top","b/birch_planks":"aspen_wood","b/birch_sapling":"aspen_sapling","b/birch_leaves":"aspen_leaves","b/spruce_log":"pine_tree","b/spruce_log_top":"pine_tree_top","b/spruce_planks":"pine_wood","b/spruce_sapling":"pine_sapling","b/spruce_leaves":"pine_needles","b/acacia_log":"acacia_tree","b/acacia_log_top":"acacia_tree_top","b/acacia_planks":"acacia_wood","b/acacia_sapling":"acacia_sapling","b/acacia_leaves":"acacia_leaves","b/jungle_log":"jungletree","b/jungle_log_top":"jungletree_top","b/jungle_planks":"junglewood","b/jungle_sapling":"junglesapling","b/jungle_leaves":"jungleleaves","i/wooden_sword":"tool_woodsword","i/wooden_shovel":"tool_woodshovel","i/wooden_axe":"tool_woodaxe","i/wooden_pickaxe":"tool_woodpick","i/stone_sword":"tool_stonesword","i/stone_shovel":"tool_stoneshovel","i/stone_axe":"tool_stoneaxe","i/stone_pickaxe":"tool_stonepick","i/iron_sword":"tool_steelsword","i/iron_shovel":"tool_steelshovel","i/iron_axe":"tool_steelaxe","i/iron_pickaxe":"tool_steelpick","i/diamond_sword":"tool_diamondsword","i/diamond_shovel":"tool_diamondshovel","i/diamond_axe":"tool_diamondaxe","i/diamond_pickaxe":"tool_diamondpick","i/stick":"stick","i/apple":"apple","i/diamond":"diamond","i/book":"book","i/flint":"flint","i/paper":"paper","i/snowball":"snowball","i/gold_ingot":"gold_ingot","i/iron_ingot":"steel_ingot","i/coal":"coal_lump","i/copper_ingot":"copper_ingot","i/clay_ball":"clay_lump","i/written_book":"book_written"},df={grass_side:"dirt",mineral_coal:"stone",mineral_iron:"stone",mineral_copper:"stone",mineral_diamond:"stone",mineral_gold:"stone"};function uf(){let i=Object.keys(hf),e=new Uint8Array(i.length*1024);return i.forEach((t,n)=>{let s=hf[t],r=atob(ff[s]),a=df[s]&&atob(ff[df[s]]);for(let o=0;o<1024;o++)e[n*1024+o]=(a&&!r.charCodeAt(o|3)?a:r).charCodeAt(o)}),{names:i,px:e,name:"The Pixel Pack \xB7 CC0"}}var C_={grass_block_top:"grass_top",grass_block_side:"grass_side_carried",furnace_front:"furnace_front_off",mossy_cobblestone:"cobblestone_mossy",stone_bricks:"stonebrick",bricks:"brick",brick_block:"brick",lava:"lava_still",flowing_lava:"lava_flow",snow_block:"snow",sandstone:"sandstone_normal",red_sandstone:"red_sandstone_normal"},R_=new Set(["planks_jungle","log_jungle","log_jungle_top","gravel","brick","red_sand","red_sandstone_normal","clay"]);function pf(i,e){let{names:t,px:n}=uf(),s=new Set;for(let[r,a]of t.entries()){if(!a.startsWith("b/"))continue;let o=a.slice(2),A=C_[o]||o.replace(/^(oak|spruce|birch|acacia|jungle)_(log|leaves|planks|sapling)(_top)?$/,"$2_$1$3"),f=i.get(A);f===void 0||R_.has(A)||(e.set(n.subarray(r*1024,(r+1)*1024),f*1024),s.add(A))}return s}var Gl=Object.freeze({__proto__:null,fire_0:1,campfire:1,soul_fire_0:2,soul_campfire:2,portal:3,water_still_grey:4,water_flow_grey:4,lava_still:5,lava_flow:5,end_portal:6});function mf(i,e){let t=i===3||i===4;return new Qt({defines:{EFFECT:i},transparent:t,depthWrite:!t,uniforms:{time:e},vertexShader:`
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
      }`})}function _f(i,e,t,n){let s=[],r=[];for(let[f,d,h,c,v]of i){let w=/^(soul_)?campfire$/.test(c);if(w?!ci(c,v):!/^(nether_)?portal$/.test(c))continue;let T=w?14:3;for(let u=0;u<T;u++)s.push(f+.5-e/2,d+(w?.75:.1),t/2-h-.5),r.push(u/T,f*31+h*59+d+u*13,w?1:0);if(r.length>=12288)break}if(!s.length)return null;let a=new Tt;a.setAttribute("position",new wt(s,3)),a.setAttribute("seed",new wt(r,3));let o=new Qt({transparent:!0,depthWrite:!1,uniforms:{time:n,height:{value:720}},vertexShader:`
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
      }`}),A=new Ps(a,o);return A.frustumCulled=!1,A.onBeforeRender=f=>{o.uniforms.height.value=f.domElement.height},A.userData={worn:!0,pick:!1},A.renderOrder=5,A}var I_=["black","red","green","brown","blue","purple","cyan","light_gray","gray","pink","lime","yellow","light_blue","magenta","orange","white"],Xl={white:[249,255,254],light_gray:[157,157,151],gray:[71,79,82],black:[29,29,33],brown:[131,84,50],red:[176,46,38],orange:[249,128,29],yellow:[254,216,61],lime:[128,199,31],green:[94,124,22],cyan:[22,156,156],light_blue:[58,179,218],blue:[60,68,170],purple:[137,50,184],magenta:[199,78,189],pink:[243,139,170]},L_={bs:["\uC544\uB798 \uB760"],ts:["\uC704 \uB760"],ls:["\uC67C\uCABD \uB760"],rs:["\uC624\uB978\uCABD \uB760"],cs:["\uAC00\uC6B4\uB370 \uC138\uB85C\uB760"],ms:["\uAC00\uC6B4\uB370 \uAC00\uB85C\uB760"],drs:["\uB0B4\uB824\uAC00\uB294 \uBE57\uAE08"],dls:["\uC62C\uB77C\uAC00\uB294 \uBE57\uAE08"],ss:["\uAC00\uB294 \uC138\uB85C\uC904"],cr:["\uC5D1\uC2A4\uC790"],sc:["\uC2ED\uC790"],ld:["\uC67C\uCABD \uC704 \uB300\uAC01"],rud:["\uC624\uB978\uCABD \uC704 \uB300\uAC01"],lud:["\uC67C\uCABD \uC544\uB798 \uB300\uAC01"],rd:["\uC624\uB978\uCABD \uC544\uB798 \uB300\uAC01"],vh:["\uC67C\uCABD \uC808\uBC18"],vhr:["\uC624\uB978\uCABD \uC808\uBC18"],hh:["\uC704 \uC808\uBC18"],hhb:["\uC544\uB798 \uC808\uBC18"],bl:["\uC67C\uCABD \uC544\uB798 \uB124\uBAA8"],br:["\uC624\uB978\uCABD \uC544\uB798 \uB124\uBAA8"],tl:["\uC67C\uCABD \uC704 \uB124\uBAA8"],tr:["\uC624\uB978\uCABD \uC704 \uB124\uBAA8"],bt:["\uC544\uB798 \uC138\uBAA8"],tt:["\uC704 \uC138\uBAA8"],bts:["\uC544\uB798 \uD1B1\uB2C8"],tts:["\uC704 \uD1B1\uB2C8"],mc:["\uAC00\uC6B4\uB370 \uC6D0"],mr:["\uAC00\uC6B4\uB370 \uB9C8\uB984\uBAA8"],bo:["\uD14C\uB450\uB9AC"],gra:["\uC704\uBD80\uD130 \uBC88\uC9D0"],gru:["\uC544\uB798\uBD80\uD130 \uBC88\uC9D0"],cbo:["\uBB3C\uACB0 \uD14C\uB450\uB9AC","bordure_indented_banner_pattern"],bri:["\uBCBD\uB3CC","field_masoned_banner_pattern"],cre:["\uD06C\uB9AC\uD37C","creeper_banner_pattern"],sku:["\uD574\uACE8","skull_banner_pattern"],flo:["\uAF43","flower_banner_pattern"],moj:["\uBAA8\uC7A5","mojang_banner_pattern"],glb:["\uC9C0\uAD6C","globe_banner_pattern"],pig:["\uB3FC\uC9C0\uCF54","piglin_banner_pattern"],flw:["\uD750\uB984","flow_banner_pattern"],gus:["\uB3CC\uD48D","guster_banner_pattern"]},gf={shoji:"ss_white+ms_brown",moon:"ss_light_gray+bri_black+cbo_white+bo_black+ms_black",lamp:"ss_orange+bri_red+cbo_yellow+bo_red+gra_orange+mc_yellow"},N_=6,k_=RegExp("^("+Object.keys(L_).join("|")+")_("+I_.join("|")+")$");function io(i=""){let e=[];for(let t of String(i).split("+")){let n=/^art_(\w+)$/.exec(t),s=n&&Object.hasOwn(gf,n[1])?gf[n[1]].split("+"):[t];for(let r of s){let a=k_.exec(r);a&&e.push([a[1],a[2]])}}return e.slice(0,N_)}var zt=.75,no=(i,e,t)=>i<e||i>t?0:i===e||i===t?zt:1,z_=[9,7,6,6,4,4,2,1,1,0,0,1,1,2,4,4,2,1,1,0],U_=[0,2,3,4,4,5];function Jt(i,e,t){let n=Math.min(e,19-e),s=Math.min(t,39-t),r=t>>1;switch(i){case"ss":return[0,zt,1,zt,0][e%5];case"ms":return no(t,17,22);case"cs":return no(e,7,12);case"ls":return e<6?1:e===6?zt:0;case"rs":return Jt("ls",19-e,t);case"ts":return t<13?1:t===13?zt:0;case"bs":return Jt("ts",e,39-t);case"bo":return n<2||s<2?1:n===2||s===2?zt:0;case"sc":return Math.max(no(e,8,11),no(t,18,21));case"vh":return e<10?1:e===10?.5:0;case"vhr":return Jt("vh",19-e,t);case"hh":return t<20?1:t===20?.5:0;case"hhb":return Jt("hh",e,39-t);case"tl":return e>9||t>13?0:e===9||t===13?zt:1;case"tr":return Jt("tl",19-e,t);case"bl":return Jt("tl",e,39-t);case"br":return Jt("tl",19-e,39-t);case"ld":return e<19-r?1:e===19-r?zt:0;case"rud":return Jt("ld",19-e,t);case"lud":return Jt("ld",e,39-t);case"rd":return Jt("ld",19-e,39-t);case"drs":{let a=e-r;return a===3||a===-3?zt:Math.abs(a)<3?1:0}case"dls":return Jt("drs",19-e,t);case"cr":{let a=o=>o===2||o===-2?zt:Math.abs(o)<2?1:0;return Math.max(a(e-r),a(19-e-r))}case"bt":{if(t<20)return 0;let a=9-(t-19>>1);return t===39||n>a?1:n===a?zt:0}case"tt":return Jt("bt",e,39-t);case"bts":{let a=39-t,o=e%7,A=[-1,-1,0,0,1,1,2][a];if(a>6)return 0;if(a<2)return a===1&&o===6?0:1;let f=Math.min(o,5-o);return o===6||f<A?0:f===A?zt:1}case"tts":return Jt("bts",e,39-t);case"mc":{let a=t<20?t-14:25-t;if(a<0)return 0;let o=9-U_[a];return n<o?0:n===o||a===0?zt:1}case"mr":{if(s<8)return 0;let a=9-(s-7>>1);return n<a?0:n===a?zt:1}case"gra":return 1-t/39;case"gru":return t/39;case"cbo":{let a=z_[s];return n<a?1:n===a||n===a+1&&/^(1|4|6|13|16)$/.test(s)?zt:0}case"bri":{let a=t%4;if(a===3)return 0;let o=(e+(t%8>3?3:0))%6;return o===5?0:a===2||a===1&&o===4?zt:1}}return 0}var Yl=new Map;function vf(i,e){let t=i+"|"+e.map(r=>r.join("_")).join("+");if(Yl.has(t))return Yl.get(t);let n=new Uint8Array(800*4),s=Xl[i]||Xl.white;for(let r=0;r<40;r++)for(let a=0;a<20;a++){let o=[...s];for(let[f,d]of e){let h=Jt(f,a,r),c=Xl[d];if(h)for(let v=0;v<3;v++)o[v]+=(c[v]-o[v])*h}let A=(r*20+a)*4;n.set([o[0]+.5,o[1]+.5,o[2]+.5,255],A)}return Yl.set(t,n),n}var so={oak:"oak",spruce:"spruce",birch:"birch",jungle:"jungle",acacia:"acacia",dark_oak:"big_oak"},bf={andesite:"stone_andesite",polished_andesite:"stone_andesite_smooth",diorite:"stone_diorite",polished_diorite:"stone_diorite_smooth",granite:"stone_granite",polished_granite:"stone_granite_smooth",stone_brick:"stonebrick",stone_bricks:"stonebrick",mossy_stone_brick:"stonebrick_mossy",mossy_stone_bricks:"stonebrick_mossy",cracked_stone_bricks:"stonebrick_cracked",mossy_cobblestone:"cobblestone_mossy",deepslate_tile:"deepslate_tiles",deepslate_brick:"deepslate_bricks",mud_brick:"mud_bricks",tuff_brick:"tuff_bricks",brick:"brick",bricks:"brick",smooth_quartz:"quartz_block_bottom",dead_brain_coral_block:"coral_pink_dead",dead_tube_coral_block:"coral_blue_dead",dead_bubble_coral_block:"coral_purple_dead",dead_fire_coral_block:"coral_red_dead",dead_horn_coral_block:"coral_yellow_dead",note_block:"noteblock",snow_block:"snow",terracotta:"hardened_clay",smooth_sandstone:"sandstone_top",glass:"glass",iron_block:"iron_block",flowering_azalea_leaves:"azalea_leaves_flowers",packed_mud:"packed_mud",soul_sand:"soul_sand",honeycomb_block:"honeycomb",nether_brick:"nether_brick",nether_bricks:"nether_brick",dirt:"dirt",coarse_dirt:"coarse_dirt",moss_block:"moss_block",prismarine:"prismarine_rough",dripstone_block:"dripstone_block",mushroom_stem:"mushroom_block_skin_stem",brown_mushroom_block:"mushroom_block_skin_brown",red_mushroom_block:"mushroom_block_skin_red",purpur:"purpur_block",quartz:"quartz_block_side",smooth_stone:"stone_slab_top",netherite_block:"netherite_block",target:"target_side"},F_={azure_bluet:"flower_houstonia",red_tulip:"flower_tulip_red",orange_tulip:"flower_tulip_orange",white_tulip:"flower_tulip_white",pink_tulip:"flower_tulip_pink",poppy:"flower_rose",dandelion:"flower_dandelion",blue_orchid:"flower_blue_orchid",allium:"flower_allium",oxeye_daisy:"flower_oxeye_daisy",cornflower:"flower_cornflower",lily_of_the_valley:"flower_lily_of_the_valley",short_grass:"tallgrass",fern:"fern",dead_bush:"deadbush",cobweb:"web",sweet_berry_bush:"sweet_berry_bush_stage3",spruce_sapling:"sapling_spruce",oak_sapling:"sapling_oak",cherry_sapling:"cherry_sapling",birch_sapling:"sapling_birch",jungle_sapling:"sapling_jungle",acacia_sapling:"sapling_acacia",dark_oak_sapling:"sapling_roofed_oak",rose_bush:["double_plant_rose_bottom","double_plant_rose_top"],lilac:["double_plant_syringa_bottom","double_plant_syringa_top"],peony:["double_plant_paeonia_bottom","double_plant_paeonia_top"],large_fern:["double_plant_fern_bottom","double_plant_fern_top"],tall_grass:["double_plant_grass_bottom","double_plant_grass_top"],sunflower:["double_plant_sunflower_bottom","double_plant_sunflower_top"],sugar_cane:"reeds",red_mushroom:"mushroom_red",brown_mushroom:"mushroom_brown",wheat:"wheat_stage_7",vine:"vine",seagrass:"seagrass",fire:"fire_0",soul_fire:"soul_fire_0",carrots:"carrots_stage_3"},si=i=>F_[i]||(/_coral$/.test(i)?"coral_plant":null),qs=i=>i.replace("light_gray","silver");function O_(i){
 if(i==='cyan_glazed_terracotta')return 'glazed_terracotta_cyan'
 if(i==='dark_prismarine')return 'prismarine_dark'
 if(i==='stone_brick')return 'stonebrick'
 if(i==='mossy_stone_brick')return 'stonebrick_mossy'
 if(bf[i])return bf[i];let e;return(e=i.match(/^(.+)_planks$/))?so[e[1]]?"planks_"+so[e[1]]:i:(e=i.match(/^(.+)_(wool|carpet)$/))?"wool_colored_"+qs(e[1]):(e=i.match(/^(.+)_concrete$/))?"concrete_"+qs(e[1]):(e=i.match(/^(.+)_concrete_powder$/))?"concrete_powder_"+qs(e[1]):(e=i.match(/^(.+)_terracotta$/))&&!/glazed/.test(i)?"hardened_clay_stained_"+qs(e[1]):(e=i.match(/^(.+)_stained_glass$/))?"glass_"+qs(e[1]):(e=i.match(/^(oak|spruce|birch|jungle|acacia|dark_oak)_leaves$/))?"leaves_"+so[e[1]]:i}var B_=i=>/^(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|pale_oak|bamboo|crimson|warped)$/.test(i),xf=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|pressure_plate|button)$/,"");return e===i?i:B_(e)?e+"_planks":e},V_=["front","back","left","right"],wf={front:"back",back:"front",left:"right",right:"left"},Ut=i=>i.split("+").find(e=>V_.includes(e))||"",Ks=i=>(i.match(/axis_([xyz])/)||[])[1]||"y";function as(i,e=""){let t=ci(i,e),n=t?"_on":"_off";i=xf(gn(i)[0]);let s=f=>({u:f,d:f,front:f,back:f,left:f,right:f}),r=(f,d,h=d)=>({...s(f),u:d,d:h}),a;if((a=i.match(/^(stripped_)?(.+)_(log|wood|stem|hyphae)$/))&&i!=="mushroom_stem"){let[,f,d,h]=a,c=so[d],v=f?/mangrove|cherry|pale_oak/.test(d)?"stripped_"+d+"_log_side":"stripped_"+d+"_"+(h==="wood"?"log":h):c?"log_"+c:d+"_log_side",w=f?"stripped_"+d+"_"+(h==="wood"?"log":h)+"_top":c?"log_"+c+"_top":d+"_log_top";if(/wood|hyphae/.test(h))return s(v);let T=s(v);for(let u of{x:["left","right"],y:["u","d"],z:["front","back"]}[Ks(e)])T[u]=w;return T}let o=Ut(e)||"front",A=(f,d,h,c,v=d)=>({...r(d,h,c),[o]:f,[wf[o]]:v});switch(i){case"podzol":return r("dirt_podzol_side","dirt_podzol_top","dirt");case"grass_block":return r("grass_side_carried","grass_top","dirt");case"dirt_path":return r("grass_path_side","grass_path_top","dirt");case"farmland":return r("dirt",/dry|moisture[_=]?0/.test(e)?"farmland_dry":"farmland_wet","dirt");case"sandstone":return r("sandstone_normal","sandstone_top","sandstone_bottom");case"hay_block":{let f=s("hay_block_side");for(let d of{x:["left","right"],y:["u","d"],z:["front","back"]}[Ks(e)])f[d]="hay_block_top";return f}case"barrel":{let f=/(^|\+)open/.test(e)?"barrel_top_open":"barrel_top";return/up/.test(e)||!Ut(e)?r("barrel_side",f,"barrel_bottom"):{...s("barrel_side"),[o]:f,[wf[o]]:"barrel_bottom"}}case"loom":return A("loom_front","loom_side","loom_top","loom_bottom");case"crafting_table":return A("crafting_table_front","crafting_table_side","crafting_table_top","planks_oak");case"bookshelf":return r("bookshelf","planks_oak");case"chiseled_bookshelf":return A(/empty/.test(e)?"chiseled_bookshelf_empty":"chiseled_bookshelf_occupied","chiseled_bookshelf_side","chiseled_bookshelf_top","chiseled_bookshelf_top");case"furnace":return A("furnace_front"+n,"furnace_side","furnace_top","furnace_top");case"smoker":return A("smoker_front"+n,"smoker_side","smoker_top","smoker_bottom");case"blast_furnace":return A("blast_furnace_front"+n,"blast_furnace_side","blast_furnace_top","blast_furnace_top");case"cartography_table":return A("cartography_table_side3","cartography_table_side1","cartography_table_top","planks_big_oak");case"fletching_table":return A("fletcher_table_side1","fletcher_table_side2","fletcher_table_top","planks_birch");case"smithing_table":return A("smithing_table_front","smithing_table_side","smithing_table_top","smithing_table_bottom");case"beehive":return A("beehive_front"+(In(e,"honey(?:_level)?")>4?"_honey":""),"beehive_side","beehive_top","beehive_top");case"bee_nest":return A("bee_nest_front"+(In(e,"honey(?:_level)?")>4?"_honey":""),"bee_nest_side","bee_nest_top","bee_nest_bottom");case"observer":return A("observer_front","observer_side","observer_top","observer_top","observer_back"+(t?"_lit":""));case"dropper":return A("dropper_front_horizontal","furnace_side","furnace_top","furnace_top");case"respawn_anchor":{let f=Math.min(4,In(e,"charges"));return r("respawn_anchor_side"+f,f?"respawn_anchor_top":"respawn_anchor_top_off","respawn_anchor_bottom")}case"daylight_detector":return r("daylight_detector_side",/inverted/.test(e)?"daylight_detector_inverted_top":"daylight_detector_top","daylight_detector_side");case"sculk_sensor":return r("sculk_sensor_side","sculk_sensor_top","sculk_sensor_bottom");case"end_portal_frame":return r("endframe_side","endframe_top","end_stone");case"trial_spawner":return r(t?"trial_spawner_side_active":"trial_spawner_side_inactive",t?"trial_spawner_top_active":"trial_spawner_top_inactive","trial_spawner_bottom");case"vault":return A("vault_front"+n,"vault_side"+n,"vault_top","vault_bottom");case"crafter":return r("crafter_north",t?"crafter_top_triggered":"crafter_top","crafter_bottom");case"copper_bulb":case"exposed_copper_bulb":case"weathered_copper_bulb":case"oxidized_copper_bulb":return s(i+(t?"_lit":"")+(/(^|\+)powered/.test(e)?"_powered":""));case"redstone_ore":return s("redstone_ore");case"deepslate_redstone_ore":return s("deepslate_redstone_ore");case"composter":return r("composter_side","composter_top","composter_bottom");case"hopper":return r("hopper_outside","hopper_top");case"grindstone":return s("grindstone_side");case"cauldron":case"water_cauldron":return r("cauldron_side","cauldron_top","cauldron_bottom");case"scaffolding":return r("scaffolding_side","scaffolding_top","scaffolding_bottom");case"redstone_lamp":return s("redstone_lamp"+n);case"nether_portal":case"portal":return s("portal");case"campfire":case"soul_campfire":return s(i);case"flowing_water":return s("water_flow_grey");case"flowing_lava":return s("lava_flow");case"water":return s("water_still_grey");case"dispenser":{let f=/(^|\+)up/.test(e)?"u":/(^|\+)down/.test(e)?"d":"";return f?{...s("furnace_top"),[f]:"dispenser_front_vertical"}:A("dispenser_front_horizontal","furnace_side","furnace_top","furnace_top")}case"redstone_wire":return s("redstone_dust_cross");case"repeater":case"comparator":return r("stone_slab_top",i+n);case"piston":return r("piston_side","planks_oak","piston_bottom");case"sticky_piston":return r("piston_side","piston_top_sticky","piston_bottom");case"lava":return s("lava_still");case"honey_block":return r("honey_side","honey_top","honey_bottom");case"lever":return s("lever");case"redstone_torch":return s("redstone_torch"+n);case"tnt":return r("tnt_side","tnt_top","tnt_bottom");case"melon":return r("melon_side","melon_top");case"pumpkin":return r("pumpkin_side","pumpkin_top");case"carved_pumpkin":return A("pumpkin_face_off","pumpkin_side","pumpkin_top","pumpkin_top");case"jack_o_lantern":return A("pumpkin_face_on","pumpkin_side","pumpkin_top","pumpkin_top");case"bamboo_block":return r("bamboo_block","bamboo_block_top");case"quartz_block":return r("quartz_block_side","quartz_block_top");case"quartz_pillar":return r("quartz_block_lines","quartz_block_lines_top");case"chiseled_tuff":return r("chiseled_tuff","chiseled_tuff_top");case"deepslate":return r("deepslate","deepslate_top");case"basalt":return r("basalt_side","basalt_top");case"polished_basalt":return r("polished_basalt_side","polished_basalt_top");case"blackstone":return r("blackstone","blackstone_top");case"ochre_froglight":return r("ochre_froglight_side","ochre_froglight_top");case"cactus":return r("cactus_side","cactus_top","cactus_bottom");case"tinted_glass":return s("tinted_glass")}if(a=i.match(/^(.+)_trapdoor$/))return s(i==="oak_trapdoor"?"trapdoor":i);if(a=i.match(/^(.+)_door$/)){let f=e.includes("upper")?"upper":"lower",d=a[1]==="oak"?"wood":a[1];return s(/^(wood|spruce|birch|jungle|acacia|dark_oak|iron)$/.test(d)?"door_"+d+"_"+f:a[1]+"_door_"+(f==="upper"?"top":"bottom"))}return s(O_(i))}var Zs="#77ab2f",H_="#8fbf5a",Ti=i=>i==="crimson_planks"?"#ac4387":/^stripped_warped_stem/.test(i)?"#48b1ae":/^redstone_dust/.test(i)?"#e0180f":/^(grass_top|tallgrass|fern|double_plant_(fern|grass)_(top|bottom))$/.test(i)?H_:{leaves_oak:Zs,leaves_jungle:Zs,leaves_acacia:Zs,leaves_big_oak:Zs,vine:Zs,leaves_birch:"#80a755",leaves_spruce:"#619961",mangrove_leaves:"#92c648",water_still_grey:"#3f76e4"}[i]||"";var Pf={left:[-1,0,0],right:[1,0,0],d:[0,-1,0],u:[0,1,0],front:[0,0,-1],back:[0,0,1]},yf=["left","right","d","u","front","back"],Ft={front:"back",back:"front",left:"right",right:"left",u:"d",d:"u"},ri={back:"left",left:"front",front:"right",right:"back"},W_=/(_rail|_slab|_stairs|_wall|_fence|_fence_gate|_trapdoor|_door|_pane|_carpet|_button|_pressure_plate|_sign|_banner|_candle|_bed|_head|_skull|_leaves|_coral|_coral_fan|_sapling|_tulip|_shelf)$|^(rail|daylight_detector|end_portal_frame|(calibrated_)?sculk_sensor|sea_pickle|cave_vines.*|potatoes|beetroots?|nether_wart|iron_bars|water|lava|flowing_water|flowing_lava|portal|nether_portal|end_portal|lantern|soul_lantern|torch|wall_torch|soul_torch|redstone_torch|candle|chain|iron_chain|campfire|soul_campfire|lectern|flower_pot|ladder|vine|hopper|cauldron|water_cauldron|chest|ender_chest|decorated_pot|bamboo|dirt_path|farmland|composter|bell|grindstone|anvil|stonecutter|brewing_stand|lever|lightning_rod|end_rod|cobweb|scaffolding|item_frame|glow_item_frame|cake|sea_pickle|turtle_egg|lily_pad|snow|glow_lichen|hanging_roots|spore_blossom|pointed_dripstone|big_dripleaf|azalea|flowering_azalea|moss_carpet|pink_petals|leaf_litter|sugar_cane|tripwire_hook|armor_stand|painting|player_head|conduit|beacon|enchanting_table|cactus|rail|air|barrier|redstone_wire|repeater|comparator|piston|sticky_piston)$/,G_=(i,e)=>/_slab$/.test(i)?e.includes("double"):!W_.test(i)&&!si(i)&&!/glass$/.test(i),ro=(i,e="")=>G_(gn(i)[0],e),Sf=(i,e)=>ro(i,e)||/glass$/.test(i);function Qs(i,{turn:e=0}={}){let t=Ai(i),n=new Map(i.map(a=>[a[0]*65536+a[1]*256+a[2],a])),s=(a,o,A)=>n.get(a*65536+o*256+A),r=[];for(let a of i){let u=function(p,b,S,M,P,I,O=T,H={}){let k=typeof O=="string"?()=>O:re=>O[re],B=p/16,U=b/16,V=S/16,ee=M/16,ne=P/16,Ae=I/16,J={front:[[B,ne,V,B,U,V,ee,U,V,ee,ne,V],p,16-P,M,16-b],back:[[ee,ne,Ae,ee,U,Ae,B,U,Ae,B,ne,Ae],16-M,16-P,16-p,16-b],left:[[B,ne,Ae,B,U,Ae,B,U,V,B,ne,V],16-I,16-P,16-S,16-b],right:[[ee,ne,V,ee,U,V,ee,U,Ae,ee,ne,Ae],S,16-P,I,16-b],u:[[B,ne,Ae,B,ne,V,ee,ne,V,ee,ne,Ae],p,16-I,M,16-S],d:[[B,U,V,B,U,Ae,ee,U,Ae,ee,U,V],p,S,M,I]},se={left:p<=0,right:M>=16,d:b<=0,u:P>=16,front:S<=0,back:I>=16};for(let re of yf){if(H.only&&!H.only.includes(re))continue;let me=k(re);if(!me)continue;if(se[re]&&!H.keep){let ze=w(re);if(ze&&(ro(ze[3],ze[4])||ze[3]===c&&/glass$|^(flowing_)?(water|lava)$/.test(c)))continue}let[Z,...q]=J[re],[we,ce,he,ye]=H.uv?.[re]||H.uv?.all||q,Me=[we,ce,we,ye,he,ye,he,ce],Ce=H.rot?.[re]||0;(re==="u"||re==="d")&&!H.uv&&!H.rot&&(Ce=re==="u"?e:(4-e)%4);for(let ze=0;ze<Ce;ze++)Me=Me.map((Qe,Te)=>Te%2?16-Me[Te-1]:Me[Te+1]);H.flip&&(Me=Me.map((ze,Qe)=>Qe%2?ze:16-ze)),r.push([me,g(Z,H.tilt),Me.map(ze=>ze/16),Ti(me),re,a])}},g=function(p,b){let S=p.slice();if(b){let[M,P,I,O,H]=b,k=Math.sin(P*Math.PI/180),B=Math.cos(P*Math.PI/180);for(let U=0;U<12;U+=3){let V=S[U]-I/16,ee=S[U+1]-O/16,ne=S[U+2]-H/16,[Ae,J,se]=M==="x"?[V,ee*B-ne*k,ee*k+ne*B]:M==="z"?[V*B-ee*k,V*k+ee*B,ne]:[V*B+ne*k,ee,ne*B-V*k];S[U]=Ae+I/16,S[U+1]=J+O/16,S[U+2]=se+H/16}}for(let M=0;M<12;M+=3)S[M]+=o,S[M+1]+=A,S[M+2]+=f;return S},[o,A,f,d,h=""]=a,c=gn(d)[0],v=ci(d,h),w=(p,b=0)=>{let[S,M,P]=Pf[p];return s(o+S,A+M+b,f+P)},T=as(d,h),E=(p,b,S=[0,0,0,1,1,1,1,0])=>r.push([b,g(p.map(M=>M/16)),S,Ti(b),"x",a]),L=(p,b=0,S=16,M=7.2)=>{let P=8-M,I=8+M;E([P,S,P,P,b,P,I,b,I,I,S,I],p),E([P,S,I,P,b,I,I,b,P,I,S,P],p)},D=(p,b,S,M,P,I,O,H,k)=>{let B={front:[b,M,P,O],back:[16-P,16-O,16-b,16-M],left:[M,16-P,O,16-b],right:[16-O,b,16-M,P]}[p];u(B[0],S,B[1],B[2],I,B[3],H,k)},C=Ut(h),m=/(^|\+)top/.test(h),l=(p,b)=>p?Sf(p[3],p[4])?!/^(melon|pumpkin|carved_pumpkin|jack_o_lantern|barrier)$/.test(p[3]):/_stairs$/.test(p[3])?Ut(p[4])===Ft[b]:!1:!1,_=(p,b)=>/_fence_gate$/.test(p[3])&&/left|right/.test(Ut(p[4])||"front")!==/left|right/.test(b);if(/_slab$/.test(c))h.includes("double")?u(0,0,0,16,16,16):u(0,m?8:0,0,16,m?16:8,16);else if(/_stairs$/.test(c)){let p=C||"back",b=Ae=>/(^|\+)top/.test(Ae[4])===m,S=Ae=>Ae&&/_stairs$/.test(Ae[3])&&b(Ae),M=Ae=>{let J=w(Ae);return!S(J)||Ut(J[4])!==p},P="straight",I="",O=w(p),H=w(Ft[p]),k=Ae=>/left|right/.test(Ut(Ae[4]))!==/left|right/.test(p);S(O)&&k(O)&&M(Ft[Ut(O[4])])?(P="outer",I=Ut(O[4])):S(H)&&k(H)&&M(Ut(H[4]))&&(P="inner",I=Ut(H[4]));let B=m?0:8,U=m?8:16,V=Ae=>({left:[0,0,8,16],right:[8,0,16,16],front:[0,0,16,8],back:[0,8,16,16]})[Ae],ee=(Ae,J)=>[Math.max(Ae[0],J[0]),Math.max(Ae[1],J[1]),Math.min(Ae[2],J[2]),Math.min(Ae[3],J[3])];u(0,m?8:0,0,16,m?16:8,16);let ne=Ae=>u(Ae[0],B,Ae[1],Ae[2],U,Ae[3]);P==="outer"?ne(ee(V(p),V(I))):(ne(V(p)),P==="inner"&&ne(ee(V(Ft[p]),V(I))))}else if(/_fence$/.test(c)){if(u(6,0,6,10,16,10),!/(^|\+)post/.test(h))for(let p of["front","back","left","right"]){let b=w(p);if(!(!b||!(/_fence$/.test(b[3])&&/nether/.test(b[3])===/nether/.test(c)||_(b,p)||l(b,p))))for(let[S,M]of[[6,9],[12,15]])D(p,7,S,0,9,M,6)}}else if(/_fence_gate$/.test(c)){let p=C||"front",b=/(^|\+)open/.test(h),S=[w(ri[p]),w(Ft[ri[p]])].some(P=>P&&/_wall$/.test(P[3]))?-3:0,M=(P,I,O,H,k,B)=>D(p,P,I+S,O,H,k+S,B,T,{keep:1});if(M(0,5,7,2,16,9),M(14,5,7,16,16,9),b)for(let P of[0,14])M(P,6,13,P+2,15,15),M(P,6,9,P+2,9,13),M(P,12,9,P+2,15,13);else{M(6,6,7,10,15,9);for(let P of[2,10])M(P,6,7,P+4,9,9),M(P,12,7,P+4,15,9)}}else if(/_wall$/.test(c)){let p=["front","back","left","right"].filter(P=>{let I=w(P);return I&&(/_wall$|_pane$|^iron_bars$/.test(I[3])||_(I,P)||l(I,P))}),b=w("u"),S=p.length===2&&Ft[p[0]]===p[1],M=b&&Sf(b[3],b[4]);(!S||b&&!M&&!/_wall$/.test(b[3]))&&u(4,0,4,12,16,12);for(let P of p)D(P,5,0,0,11,M||b&&/_wall$/.test(b[3])?16:14,S?8:5)}else if(/_pane$/.test(c)||c==="iron_bars"){let p=c==="iron_bars"?"iron_bars":c==="glass_pane"?"glass":"glass_"+c.replace("_stained_glass_pane","").replace("light_gray","silver"),b=c==="iron_bars"?"iron_bars":c==="glass_pane"?"glass_pane_top":"glass_pane_top_"+c.replace("_stained_glass_pane","").replace("light_gray","silver"),S=["front","back","left","right"].filter(I=>{let O=w(I);return O&&(/_pane$|_wall$|^iron_bars$/.test(O[3])||l(O,I))}),M=I=>w(I)?.[3]===c,P=(I,O,H)=>{let k=/left|right/.test(I);D(I,7,0,O,9,16,H,p,{only:k?["front","back"]:["left","right"],keep:1}),D(I,7,0,O,9,16,H,b,{only:["u","d"].filter(U=>!M(U)),uv:{all:[7,0,9,16]},keep:1})};if(!S.length)u(7,0,7,9,16,9,b,{uv:{all:[7,0,9,16]}});else{for(let I of S)P(I,0,S.includes(Ft[I])?8:9);S.length===1&&D(S[0],7,0,7,9,16,9,b,{only:[Ft[S[0]]],uv:{all:[7,0,9,16]},keep:1})}}else if(/trapdoor$/.test(c)){let p=C||"front",b={u:{front:0,left:3,back:2,right:1}[p],d:{front:0,left:1,back:2,right:3}[p]};/(^|\+)open/.test(h)?D(p,0,0,13,16,16,16):u(0,m?13:0,0,16,m?16:3,16,T,{rot:b,uv:{front:[0,0,16,3],back:[0,0,16,3],left:[0,0,16,3],right:[0,0,16,3]}})}else if(/_door$/.test(c)){let p=C||"front",b=h.includes("hinge_right");/(^|\+)open/.test(h)&&(p=b?ri[p]:Ft[ri[p]]),D(p,0,0,0,16,16,3,T,{keep:1,flip:b})}else if(/_leaves$/.test(c))u(0,0,0,16,16,16);else if(/_carpet$/.test(c))u(0,0,0,16,1,16);else if(c==="snow")u(0,0,0,16,2,16);else if(/^(flowing_)?(water|lava)$/.test(c)){let p=w("u")?.[3]?.replace(/^flowing_/,"")===c.replace(/^flowing_/,"");u(0,0,0,16,p?16:14,16,T,{only:p?["front","back","left","right"]:void 0})}else if(/^(nether_)?portal$/.test(c)){let p=/^(axis[_=])?z$/.test(h)||!/^(axis[_=])?x$/.test(h)&&["front","back"].some(b=>/^(nether_)?portal$/.test(w(b)?.[3]));E(p?[8,16,16,8,0,16,8,0,0,8,16,0]:[0,16,8,0,0,8,16,0,8,16,16,8],"portal")}else if(c==="end_portal")u(0,0,0,16,12,16,"end_portal");else if(c==="dirt_path"||c==="farmland")u(0,0,0,16,15,16);else if(/_pressure_plate$/.test(c))u(1,0,1,15,v?.5:1,15);else if(/_button$/.test(c)){let p=v?1:2;C?D(C,5,6,16-p,11,10,16):m?u(5,16-p,6,11,16,10):u(5,0,6,11,p,10)}else if(/_banner$/.test(c)){let p="banner:"+c.replace("_banner",""),b=io(h),S=!/standing/.test(h),M=s(o,A-1,f);if(b.length){let P="cloth:"+c.replace("_banner","")+"|"+b.map(O=>O.join("_")).join("+"),I=M&&/_banner$/.test(M[3])&&Ut(M[4])===Ut(h)?-3:-14;S?D(C||"front",1.35,I,14.7,14.65,13,15.3,P,{uv:{all:[0,0,16,(13-I)/27*16]},keep:1}):(u(7.4,0,7.4,8.6,28,8.6,"planks_oak"),D(C||"front",1.35,1.5,6.7,14.65,28.5,7.3,P,{uv:{all:[0,0,16,16]},keep:1}))}else/standing/.test(h)?(u(7.4,0,7.4,8.6,28,8.6,"planks_oak"),D(C||"front",1.35,1.5,6.7,14.65,28.5,7.3,p,{uv:{all:[0,0,16,16]},keep:1})):D(C||"front",1.35,-14,14.7,14.65,13,15.3,p,{uv:{all:[0,0,16,16]},keep:1})}else if(/_sign$/.test(c)){let p="planks_"+(c.startsWith("spruce")?"spruce":c.startsWith("dark_oak")?"big_oak":c.split("_")[0]);/hanging/.test(c)?(D(C||"front",1,0,7,15,10,9,p),D(C||"front",3,10,7.9,4,16,8.1,"chain2"),D(C||"front",12,10,7.9,13,16,8.1,"chain2")):/standing/.test(h)?(u(7.3,0,7.3,8.7,9,8.7,p),D(C||"front",0,9,7.3,16,17,8.7,p,{keep:1})):D(C||"front",0,4.5,14.3,16,12.5,15.7,p,{keep:1})}else if(/lantern$/.test(c)&&!/jack|sea/.test(c)){let p=/hanging/.test(h)?1:0,b=[0,2,6,9],S=[1,0,5,2];u(5,p,5,11,p+7,11,c,{uv:{front:b,back:b,left:b,right:b,u:[0,9,6,15],d:[0,9,6,15]},keep:1}),u(6,p+7,6,10,p+9,10,c,{uv:{front:S,back:S,left:S,right:S,u:[1,10,5,14],d:[1,10,5,14]}});let M=1.06,P=(I,O,H,k)=>{E([8-M,O,8-M,8-M,I,8-M,8+M,I,8+M,8+M,O,8+M],c,[11/16,H,11/16,k,14/16,k,14/16,H]),E([8-M,O,8+M,8-M,I,8+M,8+M,I,8-M,8+M,O,8-M],c,[11/16,H,11/16,k,14/16,k,14/16,H])};p?P(10,16,6/16,12/16):P(9,11,10/16,12/16)}else if(/chain$/.test(c)){let p=Ks(h),b=1.06,S=[[0,3],[3,6]];for(let[M,P]of[[0,1],[1,-1]]){let[I,O]=S[M].map(k=>k/16),H=[8-b,16,8-b*P,8-b,0,8-b*P,8+b,0,8+b*P,8+b,16,8+b*P];E(p==="y"?H:H.map((k,B)=>p==="x"?H[[1,0,2][B%3]+B-B%3]:H[[0,2,1][B%3]+B-B%3]),"chain2",[I,0,I,1,O,1,O,0])}}else if(/campfire$/.test(c)){let p=v,b="campfire_log",S=p?c+"_log_lit":b,M=[0,0,16,4],P=[0,4,4,8],I={front:P,back:P,left:M,right:M,u:M,d:M},O={front:M,back:M,left:P,right:P,u:M,d:M};u(1,0,0,5,4,16,b,{uv:I,rot:{u:1,d:1}}),u(11,0,0,15,4,16,b,{uv:I,rot:{u:1,d:1}}),u(0,3,11,16,7,15,S,{uv:O}),u(0,3,1,16,7,5,S,{uv:O}),u(5,0,0,11,1,16,S,{uv:{all:[0,8,6,16]}}),p&&L(c,1,17,6.8)}else if(/torch$/.test(c)){let p=c==="soul_torch"?"soul_torch":/redstone/.test(c)?"redstone_torch"+(v?"_on":"_off"):c==="copper_torch"?"copper_torch":"torch_on",b={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,14,9,16]};if(!C)u(7,0,7,9,10,9,p,{uv:b});else{let[,,S]=[0,0,{left:1,right:-1,front:1,back:-1}[C]],M=/left|right/.test(C)?"z":"x",[P,I]=M==="z"?[8+8*S,8]:[8,8+8*S];u(P-1,3.5,I-1,P+1,13.5,I+1,p,{uv:b,keep:1,tilt:[M,M==="z"?22.5*S:-22.5*S,P,3.5,I]})}}else if(/candle$/.test(c)){let p=As(h),b=c+(v?"_lit":""),S=[[[7,7,6]],[[5,7,5],[9,6,6]],[[7,9,3],[5,6,5],[8,5,6]],[[5,5,3],[8,5,5],[5,8,5],[8,8,6]]][Math.min(4,p)-1];for(let[M,P,I]of S)if(u(M,0,P,M+2,I,P+2,b,{uv:{front:[0,8,2,8+I],back:[0,8,2,8+I],left:[0,8,2,8+I],right:[0,8,2,8+I],u:[0,6,2,8],d:[0,6,2,8]}}),v)for(let O of[0,1])E(O?[M+1,I+5,P-.4,M+1,I+.6,P-.4,M+1,I+.6,P+2.4,M+1,I+5,P+2.4]:[M-.4,I+5,P+1,M-.4,I+.6,P+1,M+2.4,I+.6,P+1,M+2.4,I+5,P+1],"fire_0")}else if(c==="grindstone"){let p=C||"front",b={...as("grindstone_round"),left:"grindstone_side",right:"grindstone_side"};/left|right/.test(p)&&Object.assign(b,{left:"grindstone_round",right:"grindstone_round",front:"grindstone_side",back:"grindstone_side"}),D(p,5,2,2,11,14,14,b,{uv:{all:[0,0,16,16]}});for(let M of[2,11])D(p,M,7,6,M+3,16,10,"planks_big_oak"),D(p,M,6,5,M+3,11,11,"grindstone_pivot")}else if(c==="lectern"){let p=C||"front";u(0,0,0,16,2,16,{u:"lectern_base",d:"planks_oak",front:"lectern_base",back:"lectern_base",left:"lectern_base",right:"lectern_base"},{uv:{front:[0,14,16,16],back:[0,14,16,16],left:[0,14,16,16],right:[0,14,16,16]}}),D(p,4,2,4,12,15,12,{[p]:"lectern_front",[Ft[p]]:"lectern_front",[ri[p]]:"lectern_sides",[Ft[ri[p]]]:"lectern_sides"},{uv:{[p]:[0,0,8,13],[Ft[p]]:[8,3,16,16],[ri[p]]:[2,8,15,16],[Ft[ri[p]]]:[2,8,15,16]},rot:{}});let b=/left|right/.test(p)?"z":"x",S={front:22.5,back:-22.5,left:-22.5,right:22.5}[p]*-1;D(p,0,12,3,16,16,16,{u:"lectern_top",d:"planks_oak",front:"lectern_sides",back:"lectern_sides",left:"lectern_sides",right:"lectern_sides"},{keep:1,uv:{front:[0,0,16,4],back:[0,0,16,4],left:[0,4,13,8],right:[0,4,13,8],u:[0,1,16,14],d:[0,0,16,13]},rot:{u:{front:0,left:3,back:2,right:1}[p]},tilt:[b,S,8,14,8]})}else if(c==="flower_pot"){u(5,0,5,11,6,11,"flower_pot"),u(6,3.9,6,10,4,10,"dirt",{only:["u"]});let p=h.replace(/^potted_/,"");if(p){let b=si(p)||si(p+"_sapling");p==="cactus"?u(6,4,6,10,16,10,"cactus_side"):p==="bamboo"?(u(7,0,7,9,16,9,"bamboo_stem",{uv:{all:[0,0,2,16]}}),L("bamboo_singleleaf",2,16)):/azalea/.test(p)?(L((/flowering/.test(p),"azalea_plant"),4,16,6),u(4,8,4,12,15,12,/flowering/.test(p)?"flowering_azalea_side":"azalea_side")):b&&L(Array.isArray(b)?b[0]:b,4,20)}}else if(c==="bamboo")u(6.5,0,6.5,9.5,16,9.5,"bamboo_stem",{uv:{all:[0,0,3,16],u:[13,0,16,3],d:[13,0,16,3]}}),(/leaf|large/.test(h)||!w("u"))&&L("bamboo_leaf");else if(/^(flowering_)?azalea$/.test(c))L("azalea_plant",0,16,6),u(0,5,0,16,16,16,{u:c==="azalea"?"azalea_top":"flowering_azalea_top",front:c+"_side",back:c+"_side",left:c+"_side",right:c+"_side"},{keep:1});else if(/^(powered_|golden_|activator_|detector_)?rail$/.test(c)){let p={rail:"rail_normal",powered_rail:"rail_golden",golden_rail:"rail_golden",activator_rail:"rail_activator",detector_rail:"rail_detector"}[c],b=/left|right|east|west|axis_x/.test(h);u(0,0,0,16,.9,16,p+(v&&p!=="rail_normal"?"_powered":""),{only:["u"],uv:{u:[0,0,16,16]},rot:{u:b?1:0}})}else if(c==="daylight_detector")u(0,0,0,16,6,16);else if(c==="end_portal_frame")u(0,0,0,16,13,16),/eye/.test(h)&&!/no_eye/.test(h)&&u(4,13,4,12,16,12,"endframe_eye",{uv:{all:[4,0,12,3],u:[4,4,12,12]}});else if(c==="sculk_sensor"||c==="calibrated_sculk_sensor"){u(0,0,0,16,8,16,as("sculk_sensor"));let p="sculk_sensor_tendril_"+(v?"active":"inactive");for(let[b,S]of[[3,3],[13,3],[3,13],[13,13]])E([b-4,16,S-4,b-4,8,S-4,b+4,8,S+4,b+4,16,S+4],p,[0,.5,0,1,.5,1,.5,.5])}else if(c==="sea_pickle"){let p=!/dry|dead|off/.test(h),b=[[[6,6,6]],[[3,3,6],[8,8,4]],[[6,9,6],[2,2,4],[9,3,6]],[[2,2,6],[9,10,4],[9,2,6],[2,8,7]]][Math.min(4,As(h))-1];for(let[S,M,P]of b)u(S,0,M,S+4,P,M+4,"sea_pickle",{uv:{front:[4,5,8,5+P],back:[0,5,4,5+P],left:[8,5,12,5+P],right:[12,5,16,5+P],u:[4,1,8,5],d:[8,1,12,5]}}),p&&E([S,P+4,M+2,S,P,M+2,S+4,P,M+2,S+4,P+4,M+2],"sea_pickle",[1/16,0,1/16,4/16,3/16,4/16,3/16,0])}else if(/^cave_vines/.test(c))L(/body|plant/.test(c)||w("d")?.[3]?.startsWith("cave_vines")?"cave_vines_body"+(/berries/.test(c+h)?"_berries":""):"cave_vines_head"+(/berries/.test(c+h)?"_berries":""));else if(/^(wheat|carrots|potatoes|beetroots?|nether_wart)$/.test(c)){let p=/wart|beet/.test(c)?3:7,b=Math.min(p,In(h,"(?:age|growth)",p)),S=[0,0,1,1,2,2,2,3][b],M=c==="wheat"?"wheat_stage_"+b:c==="nether_wart"?"nether_wart_stage_"+[0,1,1,2][b]:/beet/.test(c)?"beetroots_stage_"+b:c+"_stage_"+S;for(let P of[4,12])E([0,15,P,0,-1,P,16,-1,P,16,15,P],M),E([P,15,0,P,-1,0,P,-1,16,P,15,16],M)}else if(c==="composter"){u(0,0,0,16,16,16,T);let p=Math.min(8,In(h,"(?:level|fill)"));p&&u(2,0,2,14,16.02,14,p>7?"compost_ready":"compost",{only:["u"],keep:1,uv:{u:[2,2,14,14]}})}else if(c==="lily_pad")u(0,0,0,16,.25,16,"waterlily",{only:["u","d"],uv:{all:[0,0,16,16]},keep:1});else if(c==="pink_petals")u(0,0,0,16,.4,16,"pink_petals",{only:["u"],uv:{u:[0,0,16,16]}});else if(c==="ladder")D(C||"front",0,0,15.2,16,16,15.3,"ladder",{keep:1,only:["front","back","left","right"].filter(p=>p===(C||"front")||p===Ft[C||"front"])});else if(c==="vine")for(let p of h.split("+").filter(b=>Pf[b]))D(p,0,0,.8,16,16,.9,"vine",{keep:1,only:[p,Ft[p]]});else if(si(c)){let p=si(c);Array.isArray(p)?(L(p[0]),w("u")?.[3]!==c&&!/upper/.test(h)?L(p[1],16,32):/upper/.test(h)&&(r.length-=2,L(p[1]))):L(p)}else if(c==="hopper")u(0,10,0,16,16,16,{u:"hopper_top",d:"hopper_outside",front:"hopper_outside",back:"hopper_outside",left:"hopper_outside",right:"hopper_outside"},{keep:1}),u(4,4,4,12,10,12,"hopper_outside"),C?D(C,6,4,0,10,8,4,"hopper_outside"):u(6,0,6,10,4,10,"hopper_outside");else if(/chest$/.test(c)){let p=C,b=t.get(a)?.side,{body:[S,M,P,I],lock:O}=go(b,p),H={u:"chest_top",d:"chest_top",front:"chest_side",back:"chest_side",left:"chest_side",right:"chest_side"};!b&&p&&(H[p]="chest_front");let k={keep:1,only:yf.filter(B=>B!==b)};u(S,0,M,P,14,I,H,k),O&&u(O[0],7,O[1],O[2],11,O[3],"iron_block",k)}else if(c==="decorated_pot")u(1,0,1,15,16,15,"decorated_pot_side",{keep:1,uv:{all:[0,0,16,16],u:[0,0,14,14],d:[0,0,14,14]}}),u(5,16,5,11,17,11,"hardened_clay"),u(4,17,4,12,20,12,"hardened_clay");else if(/^(water_|lava_|powder_snow_)?cauldron$/.test(c)){u(0,3,0,16,16,16,T,{keep:1});for(let[b,S]of[[0,0],[12,0],[0,12],[12,12]])u(b,0,S,b+4,3,S+4,"cauldron_side");let p=Math.min(6,In(h,"(?:level|fill|fill_level)",/water|lava|powder/.test(c+h)?6:0));p&&u(2,4+p*1.8,2,14,5+p*1.8,14,/lava/.test(c+h)?"lava_still":/powder/.test(c+h)?"snow":"water_still_grey",{only:["u"]})}else if(c==="lightning_rod")u(7,0,7,9,12,9,"lightning_rod",{uv:{all:[0,4,2,16],u:[2,0,4,2],d:[2,0,4,2]}}),u(6,12,6,10,16,10,"lightning_rod",{uv:{all:[0,0,4,4],u:[4,0,8,4]}});else if(/_bed$/.test(c))u(0,3,0,16,9,16,"wool_colored_"+c.replace("_bed","").replace("light_gray","silver")),/head/.test(h)&&D(C||"back",1,9,.5,15,9.6,8,"wool_colored_white");else if(c==="enchanting_table")u(0,0,0,16,12,16,{u:"enchanting_table_top",d:"obsidian",front:"enchanting_table_side",back:"enchanting_table_side",left:"enchanting_table_side",right:"enchanting_table_side"});else if(/anvil$/.test(c)){let p=/left|right/.test(C)?"left":"front";u(2,0,2,14,4,14,"anvil_base"),D(p,4,4,3,12,5,13,"anvil_base"),D(p,6,5,4,10,10,12,"anvil_base"),D(p,3,10,0,13,16,16,"anvil_base",{keep:1})}else if(c==="stonecutter")u(0,0,0,16,9,16,{u:"stonecutter2_top",d:"stonecutter2_bottom",front:"stonecutter2_side",back:"stonecutter2_side",left:"stonecutter2_side",right:"stonecutter2_side"});else if(/_(head|skull)$/.test(c))C&&!/floor/.test(h)?D(C,4,4,8,12,12,16,"planks_big_oak"):u(4,0,4,12,8,12,"planks_big_oak");else if(/item_frame$/.test(c))D(C||"front",2,2,15,14,14,16,"item_frame");else if(/_shelf$/.test(c))D(C||"front",0,0,11,16,16,16,c);else if(c==="lever"){let p={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,6,9,8]};C?(D(C,5,4,13,11,12,16,"cobblestone"),D(C,7,v?2:10,6,9,v?6:14,13,"lever",{uv:{all:[7,6,9,13]}})):(u(5,0,4,11,3,12,"cobblestone"),u(7,2,7,9,12,9,"lever",{uv:p,tilt:["x",v?42:-42,8,2,8]}))}else if(c==="redstone_wire"){let p=M=>{let P=w(M);return P&&/^(redstone_wire|repeater|comparator|redstone_torch|lever|redstone_block|dispenser|observer)$/.test(P[3])},b=p("left")||p("right"),S=p("front")||p("back");b===S?u(0,0,0,16,.3,16,"redstone_dust_cross",{only:["u"]}):u(0,0,0,16,.3,16,"redstone_dust_line",{only:["u"],rot:{u:b?1:0}}),r.length&&(r[r.length-1][3]=v?"#ff2b14":"#5c0c06")}else if(c==="repeater"||c==="comparator"){let p=C||"front",b={front:[7,6,9,11],back:[7,6,9,11],left:[7,6,9,11],right:[7,6,9,11],u:[7,6,9,8]},S={front:0,left:3,back:2,right:1}[p];u(0,0,0,16,2,16,{u:c+(v?"_on":"_off"),d:"stone_slab_top",front:"stone_slab_top",back:"stone_slab_top",left:"stone_slab_top",right:"stone_slab_top"},{rot:{u:S}});let M=(P,I)=>D(p,P,2,I,P+2,7,I+2,"redstone_torch"+(v?"_on":"_off"),{uv:b});c==="repeater"?(M(7,2),M(7,4+2*+(/delay_(\d)/.exec(h)?.[1]||1))):(M(7,2),M(4,11),M(10,11))}else if(/^(sticky_)?piston$/.test(c)){let p=/(^|\+)up/.test(h)?"u":/(^|\+)down/.test(h)?"d":C||"u",b={u:"d",d:"u",...Ft}[p],S={};for(let P of["u","d","front","back","left","right"])S[P]=P===p?c==="piston"?"planks_oak":"piston_top_sticky":P===b?"piston_bottom":"piston_side";let M=p==="u"?{}:p==="d"?{front:2,back:2,left:2,right:2}:{front:{u:0,d:2,left:1,right:3},back:{u:2,d:0,left:3,right:1},left:{u:3,d:3,front:3,back:1},right:{u:1,d:1,front:1,back:3}}[p];u(0,0,0,16,16,16,S,{rot:M})}else if(c==="end_rod")u(7,0,7,9,16,9,"quartz_block_side");else if(c==="bell")u(5,4,5,11,11,11,"gold_block"),u(4,4,4,12,6,12,"gold_block"),u(7,11,7,9,16,9,"planks_big_oak");else{let p=c.match(/_(log|wood|stem)$|^(hay_block|.*basalt|.*pillar)$/),b=p?Ks(h):"y",S=b==="x"?{front:1,back:1,u:1,d:1}:b==="z"?{left:1,right:1}:null;/^(loom|crafting_table|furnace|smoker|blast_furnace|cartography_table|chiseled_bookshelf|beehive|barrel)$/.test(c)?u(0,0,0,16,16,16,T,{rot:{u:{front:0,left:3,back:2,right:1}[C||"front"]}}):u(0,0,0,16,16,16,T,S?{rot:S}:{})}}return r}var an=`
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
`.trim().split(/\s+/);var Jl=new Map;function X_(i){if(Jl.has(i))return Jl.get(i);let[e,t]=i.slice(6).split("|"),n=new qn(vf(e,io(t)),20,40,Gt);return Object.assign(n,{colorSpace:bt,magFilter:ht,minFilter:en,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),Jl.set(i,n),n}function Mf(i,{W:e,D:t,mark:n}){let s=new Map;for(let r of i){let a=r[0]+(n&&r[5][6]==="guess"?"!":"");s.has(a)||s.set(a,[]),s.get(a).push(r)}return[...s].map(([r,a])=>{let o=[],A=[],f=[];a.forEach(([,v,w],T)=>{for(let g=0;g<4;g++)o.push(v[g*3]-e/2,v[g*3+1],t/2-v[g*3+2]),A.push(w[g*2],w[g*2+1]);let u=T*4;f.push(u,u+1,u+2,u,u+2,u+3)});let d=new Tt;d.setAttribute("position",new wt(o,3)),d.setAttribute("uv",new wt(A,2)),d.setIndex(f),d.computeVertexNormals();let h=r.endsWith("!"),c=new Et(d,new Ds({map:X_(h?r.slice(0,-1):r),color:h?"#ff9b3a":"#ffffff"}));return c.castShadow=c.receiveShadow=!0,c.userData={rows:a.map(v=>v[5]),worn:!0,pick:!0},c})}var jl="9c563639d573368662bfaa47fcfe60403895f423ad7f493a645454534949493494949548484857c483977e483975a732c5646f3da5b6838a536a2b65c6e2b55e762d4667d3037f903a68b8e3eac7b2557bfab518cfba596cfbb58574bb29abeaa4e7c1ad5075c5924ab7a54c4648b23872b42ab5e90148c7b355774553146c5132887653a45d4422ad50000249494e5515156876ddd7e82331d9802d1b88f17175b0a18bf976654faf7475f555555da17f58bb78e4cdc3984cdc4974dccaa04bf9d7e4b9a5824899d7e4c8b391595428a295438b29545832755d5c1e6bd942affde5618fdeb6f74b622c2627d3075b732e4708e347b09c6a5cfc29df26253a54a3134a2a242952a242a5814b3b66c6c6bd746e6ac6c6b6cb5150515394ca164155b3a74a8fd3e5e2d02d2ceb35755f3cdb5392f47e493977a6551f756a6a5976253792b7fd291b7fd391b5fb58caff757046295946034f80d5f8c80d5f8c80d5f8c80d5f8c43c3ff743c3ff760cdffa60cdffa60cdffa60cdffa60cdffa60cdffa60cdffa60cdffa59c5f5b59c5f5b59c5f5b59c5f5b8460bbd7f493a678797898eaa55fd2798795a832f9567f2b7863e21286553dfcb987aff8dfd6fdfe0dd6d9dad8adddedb9c7a0e1c3c4666f1c4f65e664a22a7e5617b353535a363636adfa642f4f4b44a6c5534de8c999debd2aef4366243527c2672d6e28335782853972264527c267463222a523e2ae442c144675743f28282d131313534a494b54a494a5cdcdcd2cdcdcd25866265696b2885a6d29669712a83239494353b4c5829d91e82a293d85a597d83a194de2b0aa5dfaba56e5adc2de2a3bdd37212c3b98d89fe3b3ad5a4768ffcb83825e2b3ac57b5b29a7b5a268835e2585a472af795e46eaf8e566b2915959337377b8654a736363752e171b489a8eea3631397c954198214e4f5bbaa5b7595e57763676076f726b65e635b7977998f613d5fa5e395e998534e59438366a1a6b3210101036a6a69a77563b84d4d517807f80a6e765f985873e8926f38c9c5e2cdb38a70cae836beb3856adb5886cdb1866cda6a2a0fb0a09ec593d183755d38f754820670462099963346080a0f02d2f8f0603c2001577880373a3e0495b2402489c705ea9180a9309f0e061010d6658f0191b2034649a727e5536225949d24d5155261772d14ab5d537dbd2a2c154b93e384203e599b548438b22a8363329b9b943e2e3e43e9c737364209c08e212107d7d730cfd5d60f1af150a69278c888888088888809c51377c06c5069c5739bd8976bfd8966af9d5639b964e3659950385bc6b507be6a4e7bc694d6b5674d7c16d537c06c4f6a06e4dc7d7e786756e49fbf6a5073157cf7827b787335cd17807a768cb549a7857d798a0219f98d878289f232e67d76738ceb73d5867e797cf5b9f77c767273053c58766f6c6c65598a867d796a118a08857d797a7262f689807c6d1ba3f78f87825b821b46847c776a323305847c786d8c8426867e7a84141418353535528141832c262c64f4f4f57f725dd81725dc81725dc726d65b686052e7b7061b7e7161a706364f8c6464b736364f81735fd82745fd82735fd816a46f81673ff78492ac9654318664231852443f899542d866412d6493c3678d2c1ed6b1b1b6831f1f57e082a47f082948234533210a3cbbf6b517117c7c62b9387e7f493a642332124b321746a6d71f433724383745ff6b4f2958d4f41482493b3505053747474774a4a4ca5c5d599536a6bd4e6858c73674ec6b645fb505b73869494b83737375575759662ede49798d8d986604377b583995c3f18490684d97a7a7af636262ba35c397a85f3d8d0c290bdcd2b0e49311854d34195c4c3c38c2c1c199e724f8a4785596a503166a503168b6c3e88d6f4288484847476d2647d7e7d98080808537e2d4979597757655ef827f8bf62542678342258378023639871f6f6c536732811b6897c7ef9a7d93f0d091029389896888181594888889c8f8f59c8f8f577757549489896a89f9f69d97976aaa1a18b1a7a74b0a6a64918e8e3a9a0a06bdb7b76b4aeae6bfb8b89c5bfbf4c5bfbf4aba9a93bfb8b85ebe8e85e6e0e05e6e6e6bf0efef3f0efef3e0dddd2ece9e9426311e826311e8323b27b866c5d67a7a7af626161b2acb58b6c8874a0f0b196322e39f814b55fdae0a2711191f508131b5d0c6bbfdcdf9e51f2f2ad111e2282a3a3d524463ec97a37bf5b7961f79463779b77656a17e685866c596876c5a9c29164bc39063c886a5997c655358269555a37c6b7a37a6969f796669976647a47b6a7a27e69596856aba17d6969b7a6569f786878c7e7af6c6265eee8a265857d80f8f67478522c0f47c7d7c93c5c335d58e35fdda247fd99736fd99736f58532b99e98707c0a782fad9b6ffc5b485a7c473879f89b8f2fa2a8b507993b94ac2bfa9cd7ff7baf5ffb3ca8ff8a8796f7c45352814126835887ef5d8e1fa639d4ef5a812175ea547f292d1746f7149b707a4087d483976e5f57b8cb5fd38cb5fd48ab4fc487b2fc45c5b5bf79715ef797878c6e6e6e9382b269b0d6db81919190334cb20664c3304c7f9904c4c4c0667f3306699d807fcc190b24cd80d87f330aad2d961818180314aab1624a3114a7b9314a4a4a1627b3116293d117bc5181ab4ad11d17b311e97ba027b3dab193313119393931f6f6f62dddd311f27fa507f3fb2099333309999990ffffff0e5e5330441e2082f418bb786a56a34777de535a5eb758e43f5fa5d1fa3c637dd064c099b935caeb9bb676e3098cb63c35890a6a8fbcd4cbfeac059d946740f70837a451030d6ac8354ff6d03e791866b8a06625faa9785f4e772a38965437947a4139b9b9b57f6b42888888809393936847f7f6505e615767a6cf4960154657316a492e1538e8e8e78c8c8c77f493a6a1735c8985e44025171004a3c5b04d33240575b5b13a2a2404c532a0716d8a0687635196586d1a254261a24e4f176465618f3d2f1876b621d2b2a11ba85231a689266a68b0c47b473877c4839752565edf192125fbbc3a7fbb9356e5941eb313135343424454c4a4c47d4839792b8fe2a5c4fc88eb4fa39cbbf8898b8f789ebcf89a4c3fc8b6cdfb9a0bdf888eb4fa3898b88bdcdcdc688817b6cbcaca475432b6221b253504651f2d262ff3e363ff5635226794d35870483289c7a4a4996e4d957832b457832b457832b457832b4578a2c4578a2c47d6137a6b5c55e1f438c36b768d8a17ecbfd05c155dd7e27cd9691a7abababa95949492d740b2848282a97979792c730c38b8a8ba828182741562a57a787a69d9a8f83d720eb8f8c869909090a2665094838183b7e7e7eb2f4c2f5686868da3794a9826538b9675447ae8a5356f5d43a238ac5746a2caf767970898937efc56f536ffffff062ac1767cb51fa77787bb9395998676157597593753c2f1a3442d162d9d7d2fc1b387c5544194966d47a6d55337977a49a3b261136d502f54c3c245947752c926548a8e775cfa12e997b646a2d8e3f1fc70302e471312f5828181c4c64267787777d544329367312a3763631460af5456d8746e4b3c2634b3c2736e2d2a36f2f2a59e78cae72921e78e8e8eb9a9a9ad6f911f7804a3a6242e3f6596e2d47d483973c393d289684f5443b302463b2d3caaa7839570511c82f2d8cbc5ba29a755cbd94b44f72584896f636532c161a373372ac14978527303034761316774111376f12138433d4056226265593b2989174447484646a4c44449686767f4645459626262d0f0b196f5e9b69fbf5ce6db64097e3831bdbc56187c35817654a284752a3856407b65546846da879a688889967848836ca3d756243e78654539f858509e84751a185750997f852a085852a1837508c70c54a1847509a7e74f9a80885a6ed98e6b5036368626676c6656b706966b70696676c66670766e7c7bebdfd8d0cff757a73a6a6f68c584e4b6c7bdbcfe4dad886e6a649e4dad96e6dcdbbece1e58f6f0f06d0668eada8397ef7b5db7a9a9a946161619616161b6e6961b7b965df643a2548e9b579738150b6b7d4b9687e5dab27e518c2a66748fb98ab7a90bdba85a324432b143c0af796a073518a2834f87355314774536881675a781675978b705f582685a7896d5e581675a781675978b705f582685a7896d5e559585c863636583531395302b326d9dad9bd4d5d5cd4d5d4c993a3764849497bcaa5b6626864494877d7988c8174f3d2b2887a6ec96897f68f4f26994887f495887e7590cc07590cc073b8229645842b6568130655872f7d3d16135d6c2b560772f4657b30364683896e7246a7378469f8fdfd163ac9e8345c4c562a29297b47387965411fd79835fc4731888b8b8bd9a9a9adc67718769229f67d22916aa7eaa6ac82ac6ac80ab5ede6e01e8e3da3e8e3d93ece7e03ebe6df3ece6df2ece6df2ebe5de376423ef73574af8f574ad7b695af896759c8a6e4af9a6e4ad82735ac9a6a4f9dea92fba6886bd79adb8d8f1c1d813122749927244b5412fc46070949a2c2769f2d255bf67212ba621c4b7611c5bb631d5bd66204b5621f27a23165b019056f1f1f15f0f0f055f371ea8f663df8c6e6e865462ccab4f2cf95c165a4f5250b666d65f50534fda09d9cea99d9cb806da7e7f6dabd816fb0c816eabdd963197ce58187df701b8210a3cb28183fa2a1b41c2d1c42d2f1e43d322044e4d19969221634bdbcfa33d8ca9a6d8cb9b6d8cb9c6dacea05e0d6aa2777618480a150e30511154e6b2973d5b1f72d3c255c2ad506c3ad507aa844987f493a60d1c223596d6de4d5e5af4d6561f0f202680f222880d1c2230a272f6098387d0e3d48807465440d1c2231f4142f1e3737f4b655ffc7cdaa408313b7acc8bff5a6128c337e095337f0852e760452e760453a8a0e53a8a0e57d48397b478479b0704077f493a6bb9f6c9f19347d19191e22c2e8c46a422421479873373b3e34f6520131a4d4464ad174ae36a44ea6a093e67a9e567209c48c1f1e37c7c7368b618b4d8dddd5f8bd1d27c4738770c05c48463c0a6c803105f7a2d561792e45f782e5401c18239252763723245393b4746b6a689584b3ac766143d675c4c9555451b49484e549191a25e493145c4d3355d4e34487694445a4f34447191a35a442f559483155a4932581613e5594c33546191a356412e656442f6554530678593a753473167946377f9fefe1eef9f945ad1d5f436866f38ccd1f38ccd1f476372f513e3354c3a2f46d735afc4c04b5abb5466cf619fc718e3256953302684f3047e7e7e488888958487867bdbcbdcc1c1c3b95675679a6b597a8a8a879f9f9f67a7a7a67877788767676673796977676767dededec6b5a4eb7b776f7606060b717171f797a79f727474f9b811b3af5d3c2a65b343c1ad507b29f49bc5b0763bfac745d791952dda59e64939241422c172ab85553a67b52478363016d2c2b3b190564a0824d6f6eeed3ebe3e26a5998c1988b814a69c882745a342715732300baff0594a5af443a46f4f4251f463b47f453a47f564858fff00000beaf664bba85b7b7aa5f6baae606bbae606bcaf616b9ad606b7aa5f6baae606bbae606bcaf616b9ad606827d7c7817c7b77e797877c77768dacc9f5d9cb9d5d6c7976d3c19172b5a386305e3a53c58386444e336c5ac7b992919274b71284e5b0a8fe2aa9ef2c272e3a74335ab65854f8f3e36c8b7140f65654dd1d62436416d4cc7d633997c5a2892a3b4c736424da36424da2e42529304453b283a4a73f4f5bb3f515ca315464a2f353ee213846e395363b314a5b92f343de818181a8f857656c6d67762675f7e4e3c0bdad7b2ed0cca5f14887a5148f7c52c2b3832c2b3833c4042c324348b33424ac384146c3c3f42c344448b37454bd37454bd3f4342c2e474cb37464fa2b2f37d2d2f33c4549478d3ebd0be5f4e487474749486d2744a6d588493e3c62b72654148a7c515897b5348d86317787935a85fe0a9a9a94748bff27388fd1a4a4a45868686969976f76c996e5557b5e55c7f6389c9d6399e9c6295e7d628486b5c44b6e5d56b946d769966d668966a66b8f6676e976e66a996f5618765c6d996e66d916c6618e697e5e9ea769010028413297620629285100c90980103068008307850d40b830d4258512640811388e8525aa798499d2d9daedad9ceeedd675ba9a9a9415151a335399d27248293158a9123f44482556e1c23aafd9470b91a3be45b44f176144ee8dac57a2aad4a1272328e8e873eaeced4f9c6283d1a532ad9b84bfd786288dd882b7";var Ei=16,Rn=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Df={flower_houstonia:["#eef0e4","#e8cf4a"],flower_tulip_red:["#c8321f"],flower_tulip_orange:["#e07f2c"],flower_tulip_white:["#e9efe9"],flower_tulip_pink:["#e3a6cc"],flower_rose:["#c4271f","#3a1212"],flower_dandelion:["#f7cf32"],flower_blue_orchid:["#2fa8e0","#e8f6ff"],flower_allium:["#b878e6"],flower_oxeye_daisy:["#f0f2ee","#efc93a"],flower_cornflower:["#4a6fe0","#2b3f9c"],flower_lily_of_the_valley:["#f4f8f6"],mushroom_red:["#cc2f24","#f3e6e0"],mushroom_brown:["#94704f"]},Y_={rose:"#c4271f",syringa:"#c9a0d8",paeonia:"#e2b3df",fern:"",grass:"",sunflower:"#f2c02a"};function Tf(){let i=new Uint8Array(an.length*Ei*Ei*4);return an.forEach((e,t)=>{let n=jl.slice(t*7,t*7+7),s=[0,2,4].map(m=>parseInt(n.slice(m,m+2),16)),r=parseInt(n[6],16)*3/128,a=Rn(e)||1,o=()=>(a=(Math.imul(a,48271)>>>0)%2147483647||7)/2147483647;for(let m=0;m<5;m++)o();let A=(m,l)=>(t*Ei*Ei+(l&15)*Ei+(m&15))*4,f=m=>[1,3,5].map(l=>parseInt(m.slice(l,l+2),16)),d=(m,l,_=1,p=s,b=255)=>{if(m<0||l<0||m>15||l>15)return;let S=A(m,l);for(let M=0;M<3;M++)i[S+M]=Math.max(0,Math.min(255,p[M]*_));i[S+3]=b},h=m=>{for(let l=0;l<Ei;l++)for(let _=0;_<Ei;_++){let p=m(_,l);p===null?d(_,l,0,s,0):Array.isArray(p)?d(_,l,p[0],p[1],p[2]??255):d(_,l,p)}},c=(m,l=1,_=1)=>{let p=Array.from({length:256},()=>o()*2-1);return(b,S)=>1+m*p[(S/_|0)*16+(b/l|0)&255]},v=(m,l,_,p,b,S=1)=>{for(let M=l;M<p;M++)for(let P=m;P<_;P++)d(P,M,S*(1+(o()-.5)*.06),b)},w=m=>{let l=c(.07,4,1),_=c(.035),p=[3,11,6,14].map(S=>S),b=[0,.03,-.03,.015];return(S,M)=>{m&&([S,M]=[M,S]);let P=M>>2,I=M&3;return(1.05+b[P])*l(S+P*5,M)*_(S,M)*(I===3?.8:I===0?1.04:1)*(S===p[P]&&I<3?.86:1)}},T=(m,l=.62,_=.16)=>{let p=Array.from({length:m},(S,M)=>[M%4*4+o()*3.4,(M/4|0)*16/Math.ceil(m/4)+o()*3,1+(o()-.5)*_*2]),b=c(.05);return(S,M)=>{let P=99,I=99,O=1;for(let[H,k,B]of p){let U=Math.min(Math.abs(S-H),16-Math.abs(S-H)),V=Math.min(Math.abs(M-k),16-Math.abs(M-k)),ee=Math.hypot(U,V*1.15);ee<P?(I=P,P=ee,O=B):ee<I&&(I=ee)}return(I-P<.85?l:O*1.1)*b(S,M)}},u=(m,l,_=.72,p=1.1,b=l/2)=>{let S=c(r*.35+.025,2,1),M=Array.from({length:16},()=>1+(o()-.5)*.1);return(P,I)=>{let O=I/m|0,H=P+(O&1?b:0)&15,k=H/l|0,B=H%l===l-1,U=I%m===m-1;return B||U?_*S(P,I):M[O*4+k&15]*S(P,I)*(I%m===0||H%l===0?p:1.02)}},g=(m=1)=>{let l=c(r*.7*m+.015,4,1),_=c(r*.5*m+.015,2,2);return(p,b)=>l(p+b*3,b)*_(p,b)},E=(m=1)=>{let l=c(Math.max(.05,r*1.1)*m),_=c(r*.5,2,2);return(p,b)=>l(p,b)*_(p,b)},L=(m,l=1.1,_=.84)=>(p,b)=>m(p,b)*(b===0||p===0?l:b===15||p===15?_:1),D=m=>m.match(/(?:door_)?(acacia|birch|big_oak|dark_oak|iron|jungle|spruce|cherry|mangrove|pale_oak|bamboo|copper|poplar)/),C;
 if(e==='glazed_terracotta_cyan'){
   h((x,y)=>[1,[[36,66,79],[37,139,146],[93,209,199],[48,111,132]][(Math.floor((x+y+1)/4)+Math.floor((x-y+16)/4)*2)%4]])
   return
 }
 if(e==='oxidized_cut_copper'||e==='weathered_cut_copper'||e==='prismarine_dark'){
   const base=e==='prismarine_dark'?[46,95,81]:e==='weathered_cut_copper'?[111,155,112]:[78,176,148],step=e==='prismarine_dark'?4:8
   h((x,y)=>[(x%step===step-1||y%step===step-1?.72:x%step===0||y%step===0?1.12:1)*(.92+.16*o()),base])
   return
 }
 if(e==='coral_pink_dead'||e==='coral_purple_dead'){
   const f=e==='coral_pink_dead'?1:1.6
   h((x,y)=>[.97+o()*.1+(Math.abs(Math.sin(x*.6*f+Math.cos(y*f))+Math.cos(y*.65*f+Math.sin(x)))<.48?.17:-.09),[144,137,135]])
   return
 }
 if(/^glass(_|$)/.test(e)&&!/pane/.test(e)){let m=e==="glass";h((l,_)=>l===0||_===0||l===15||_===15?[1,m?[206,228,233]:s.map(p=>p*1.12),m?255:210]:l+_===7||l+_===8&&l>1&&l<6||l+_===21&&l>8&&l<13?[1,m?[240,250,252]:s.map(p=>p*1.25+14),m?255:170]:m?null:[1,s,122])}else if(/^glass_pane_top/.test(e))h(()=>[1.05,s.reduce((m,l)=>m+l)<60?[40,40,44]:s]);else if(e==="tinted_glass")h((m,l)=>[m===0||l===0||m===15||l===15?.8:1.1,s]);else if(e==="iron_bars"||/copper_bars/.test(e))h((m,l)=>m%4===1||m%4===2&&l%15<1?[m%4===1?1.05:.8,s]:l===0||l===15?[.85,s]:m%4===2?[.7,s]:null);else if(/^(leaves_|.*_leaves)/.test(e)){let m=/azalea/.test(e)?[100,134,48]:/birch/.test(e)?[96,128,62]:/spruce/.test(e)?[62,98,62]:/oak|jungle|acacia|mangrove/.test(e)&&!/pale/.test(e)?[72,118,38]:s,l=/opaque/.test(e),_=c(.24),p=c(.12,2,2),b=/flowers/.test(e);h((S,M)=>{let P=_(S,M)*p(S,M);return b&&_(M,S)>1.17?[1,[206,116,198]]:P<.8&&!l?null:[P*1.02,m]})}else if(e==="grass_top"||e==="grass_carried"){let m=c(.12),l=c(.05,3,2);h((_,p)=>[m(_,p)*l(_,p),[122,174,76]])}else if(/^grass_side/.test(e)||e==="grass_block_snow"){let m=c(.15),l=/snow/.test(e)?[240,250,252]:[122,174,76],_=Array.from({length:16},()=>3+(o()*2.2|0));h((p,b)=>b<_[p]?[m(p,b),l]:[m(p,b),[134,96,67]])}else if(/^(planks_|.*_planks$)|^bamboo_mosaic/.test(e))h(w());else if(/_shelf$/.test(e))h(w());else if(/^stripped_.*_top$|^(log_.*_top|.*_log_top)$/.test(e)){let m=/^stripped/.test(e),l=e.replace(/^stripped_|^log_|_log|_top/g,""),_=c(.05),p=an.indexOf("log_"+l)+1||an.indexOf(l+"_log_side")+1,b=p?[0,2,4].map(S=>parseInt(jl.slice((p-1)*7+S,(p-1)*7+S+2),16)):s.map(S=>S*.6);h((S,M)=>{let P=Math.max(Math.abs(S-7.5),Math.abs(M-7.5))|0;return P===7?[_(S,M)*(m?.86:1),m?s:b]:[_(S,M)*(P%2?1.08:.93)*(P===0?.85:1),s.map(I=>m?I:I*1.05)]})}else if(/^stripped_.*log|^stripped_bamboo/.test(e)){let m=c(.06,1,6),l=c(.03);h((_,p)=>m(_,p)*l(_,p)*(_===0||_===15?.9:1.01))}else if(e==="log_birch"){let m=c(.04);h((l,_)=>{let p=Rn(e+":"+(_>>1)*7+(l>>2)*131)%7;return p<2&&(l+p)%4<3&&(_&1)===0?[.9,[62,60,56]]:[m(l,_),[216,214,206]]})}else if(/^log_|_log_side$|_log$/.test(e)){let m=Array.from({length:16},()=>1+(o()-.5)*.5),l=c(.16,1,4),_=c(.07);h((p,b)=>m[p]*l(p,b)*_(p,b))}else if(/^(brick|red_nether_brick|nether_brick|chiseled_nether_bricks|resin_bricks)$/.test(e)){let m=u(4,8,.74,1.08),l=e==="brick"?[152,134,124]:s.map(_=>_*.55);h((_,p)=>{let b=p/4|0,S=_+(b&1?4:0)&15;return p%4===3||S%8===7?[1,l]:m(_,p)*1.02})}else if(/^stonebrick|^(tuff_bricks|quartz_bricks|end_bricks|polished_blackstone_bricks|cracked_polished_blackstone_bricks|prismarine_bricks|packed_ice_bricks|snow_bricks|cinnabar_bricks|sulfur_bricks|polished_calcite_bricks)$/.test(e)){let m=u(8,8,.7,1.12,4),l=c(.5,2,2);h((_,p)=>/mossy/.test(e)&&l(_,p)>1.12?[m(_,p),[88,108,52]]:m(_,p))}else if(/^(cracked_)?deepslate_bricks$/.test(e))h(u(8,8,.62,1.2,4));else if(/^(cracked_)?deepslate_tiles$|^prismarine_dark$/.test(e))h(u(4,8,.62,1.22,4));else if(e==="mud_bricks")h(u(4,8,.78,1.08));else if(/^cobble|^sandstone_bottom|^prismarine_rough/.test(e)){let m=T(14);h((l,_)=>/mossy/.test(e)&&Rn("m"+(l>>2)+(_>>2))%3===0?[m(l,_),[92,112,58]]:m(l,_))}else if(/^(sandstone_normal|red_sandstone_normal|sandstone_carved|red_sandstone_carved)$/.test(e)){let m=c(.03,3,1);h((l,_)=>m(l,_)*(_<2?1.05:_===4||_===5?.9:_===11?.93:_===15?.86:1))}else if(/^concrete_powder/.test(e))h(E(.8));else if(/^concrete_/.test(e)){let m=c(.012,2,2);h((l,_)=>m(l,_))}else if(/^hardened_clay/.test(e)){let m=c(.02,5,1);h((l,_)=>m(l,_))}else if(/^wool_/.test(e)){let m=c(.045,2,2),l=c(.03);h((_,p)=>m(_,p)*l(_,p)*(p%4===3?.95:1.02))}else if(/^stone_(andesite|diorite|granite)_smooth$|^polished_|^(quartz_block_(side|top|bottom)|iron_block|gold_block|diamond_block|emerald_block|lapis_block|copper_block|netherite_block|stone_slab_top|chiseled_.*|.*cut_copper|purpur_block|quartz_block_chiseled)$/.test(e))h(L(g(.45),/quartz/.test(e)?1.03:1.12,/quartz/.test(e)?.95:.8));else if(e==="stone_slab_side")h(L(g(.4),1.1,.8));else if(/^quartz_block_lines$|_pillar$|^bone_block_side$/.test(e))h((m,l)=>m%4===0?.88:m%4===1?1.05:1);else if(/^stone$|^stone_|^deepslate$|^tuff$|^calcite$|^blackstone|basalt|^end_stone|^netherrack|^dripstone|^packed_mud|^mud$/.test(e))h(g());else if(/^(sand|red_sand|gravel|dirt|coarse_dirt|clay|moss_block|pale_moss_block|soul_sand|soul_soil|dirt_podzol_top|mycelium_top|grass_path_top|obsidian|snow|powder_snow|farmland.*|dirt_with_roots|suspicious.*)$/.test(e)){let m=E(),l=/^farmland/.test(e);h((_,p)=>m(_,p)*(l&&(p&3)===3?.78:1))}else if(/^grass_path_side|_podzol_side|mycelium_side/.test(e)){let m=c(.13);h((l,_)=>_<3?[m(l,_),[148,121,65]]:[m(l,_),[134,96,67]])}else if(/_ore$/.test(e)){let m=g();h((l,_)=>Rn(e+(l>>1)+(_>>1))%6===0?[1.25,s]:[m(l,_),/deepslate/.test(e)?[78,78,82]:[126,126,126]])}else if(e==="bookshelf"||/^chiseled_bookshelf_occ/.test(e)){let m=w(),l=["#8c2f2a","#3c5d8f","#4f7a3a","#8a6b34","#6b4a86","#b89a5a"];h((_,p)=>(p&7)===0||(p&7)===7?[m(_,p),[160,130,80]]:(p&7)===1&&Rn(e+(_>>1)+(p>>3))%3===0?[.45,[90,70,40]]:[_&1?.92:1.08,f(l[Rn("b"+(_>>1)+(p>>3))%6])])}else if(/^(ladder)$/.test(e))h((m,l)=>m===2||m===3||m===12||m===13?[m%2?.85:1.05,[158,124,72]]:l%4===1||l%4===2?[l%4===1?1.1:.82,[158,124,72]]:null);else if(e==="web")h((m,l)=>m===l||m+l===15||(Math.abs(m-7.5)+Math.abs(l-7.5)|0)%5===0?[1,[232,234,236]]:null);else if(e==="vine"||/cave_vines|weeping|twisting|hanging_moss|hanging_roots/.test(e)){let m=c(.3);h((l,_)=>m(l,_)>.92&&(l*5+_*3)%7<4?[m(l,_),e==="vine"?[66,108,34]:s]:null)}else if(/^(reeds|bamboo_stem|cactus_side)$/.test(e)){let m=c(.08);h(e==="reeds"?(l,_)=>[2,3,7,8,12,13].includes(l)?[(l%5===2?1.1:.85)*(_%5===0?.8:1),s]:null:(l,_)=>m(l,_)*(e==="cactus_side"?l%4===1?.8:1.06:_%6===0?.8:1))}else if(/^bamboo_(leaf|singleleaf|small_leaf)$/.test(e))h((m,l)=>Math.abs(l-5-Math.abs(m-8)*.5)<1.4||Math.abs(l-10+Math.abs(m-7)*.4)<1.2?[1+m%2*.1,[94,142,40]]:null);else if(e==="lantern"||/_lantern$/.test(e)&&e!=="sea_lantern"){let m=e==="soul_lantern";h((l,_)=>l<6&&_>=2&&_<9?l===0||l===5||_===2||_===8?[1,[74,82,100]]:[1,_<4?m?[190,246,250]:[255,232,150]:m?[110,214,224]:[252,178,72]]:l>0&&l<5&&_<2?[1,[88,96,116]]:l<6&&_>=9&&_<15?[l===0||l===5||_===9||_===14?.8:1,[84,92,112]]:l>=11&&l<14&&_>=1&&_<12?l===12?_%4===1?[1,[92,100,120]]:null:_%4===1?null:[1,[82,90,110]]:null)}else if(/chain[12]$/.test(e))h((m,l)=>m<6?m%3===1?(l+(m>2?2:0))%4===0?[1,[74,80,98]]:null:(l+(m>2?2:0))%4===0?null:[1,[62,68,86]]:null);else if(/^(torch_on|soul_torch|redstone_torch_on|redstone_torch_off|copper_torch)$/.test(e)){let m=/soul/.test(e)?[130,230,235]:/redstone_torch_on/.test(e)?[255,70,40]:/off/.test(e)?[90,30,20]:[255,214,100];h((l,_)=>l<7||l>8||_<6?null:_<8?[1,_===6?m.map(p=>Math.min(255,p+40)):m]:[l===7?1.08:.88,[122,94,54]])}else if(/candle/.test(e))h((m,l)=>[l<7?1.1:1,s]);else if(/campfire_log/.test(e)){let m=c(.12,2,1),l=/lit/.test(e),_=/soul/.test(e);h((p,b)=>b>=8?[m(p,b),l&&m(p,b)>1.04?_?[80,210,220]:[240,130,40]:[74,66,60]]:p<4&&b>=4?[p+b&1?.9:1.1,[168,134,82]]:l&&m(p,b)>1.05?[1,_?[80,210,220]:[236,122,36]]:[m(p,b),[84,62,36]])}else if(/^(campfire|soul_campfire|fire_|soul_fire)/.test(e)){let m=/soul/.test(e);h((l,_)=>{let p=13-Math.abs(l-7.5)*1.5+Rn(e+l)%4;return 15-_<p?[1,15-_<p*.45?m?[210,250,250]:[255,236,130]:m?[70,200,215]:[240,120,30]]:null})}else if((C=e.match(/^(?:door_)?(.+?)_(?:door_)?(upper|lower|top|bottom)$/))&&/door/.test(e)){let m=/upper|top/.test(C[2]),l=D(e),_=/iron/.test(e),p=/door_wood/.test(e)?[148,116,66]:s,b=w(),S=/birch|cherry|wood|iron|acacia|pale|poplar/.test(e);h((M,P)=>M<2||M>13||(m?P<2:P>13)?[b(P,M)*(M===0?1.1:M===15?.8:1),p]:m&&P>2&&P<10&&M!==7&&M!==8?S&&l||e==="door_wood_upper"||_?P===6?[.9,p]:null:[P===3||P===9||M===2||M===9?.72:1.08,p]:!m&&P===1&&(M===12||M===3&&!1)?[1,[70,66,60]]:[(P===3||P===12||M===3||M===12)&&!m?.74:b(M,P),p])}else if(/trapdoor$/.test(e)){let m=e==="trapdoor"?[140,110,62]:s,l=/^trapdoor$|jungle|acacia|cherry|iron|copper|bamboo/.test(e),_=w();h((p,b)=>p<3||p>12||b<3||b>12||(p===7||p===8||b===7||b===8)?[_(p,b)*(p===0||b===0?1.1:p===15||b===15||p===12&&b>2&&b<13||b===12&&p>2&&p<13?.78:1),m]:l?null:[_(p,b)*.86,m])}else if(/^chest_|^trapped_chest|^ender_chest|copper_chest/.test(e)){let m=w(),l=/ender/.test(e)?[44,60,62]:/copper/.test(e)?s:[160,112,44];h((_,p)=>_===0||p===0||_===15||p===15?[.42,l]:/front/.test(e)&&_>6&&_<9&&p>3&&p<8?[1,[196,196,190]]:!/top/.test(e)&&p===5?[.5,l]:[m(_,p),l])}else if(/^barrel_/.test(e)){let m=w(!/top|bottom/.test(e));h((l,_)=>/top/.test(e)?l===0||_===0||l===15||_===15?.7:Math.hypot(l-7.5,_-7.5)<(/open/.test(e)?5:2)?.45:m(l,_):_===2||_===3||_===12||_===13?[_%2?.8:1,[92,84,74]]:m(l,_))}else if(/^crafting_table/.test(e)){let m=w();h((l,_)=>/top/.test(e)?l<2||_<2||l>13||_>13?[.62,[118,78,46]]:l%4===1||_%4===1?[.8,[150,104,62]]:[m(l,_),[180,134,84]]:_<3?[.8,[118,78,46]]:l>2&&l<6&&_>5&&_<11?[1,[150,150,150]]:l>9&&l<13&&_>4&&_<12?[.6,[96,70,44]]:[m(l,_),[160,124,76]])}else if(/^(furnace|smoker|blast_furnace|dispenser|dropper)_/.test(e)){let m=T(12,.8,.08),l=/smoker/.test(e),_=/_on$/.test(e);h((p,b)=>/front/.test(e)&&p>3&&p<12&&b>7&&b<14?[1,_?b>10?[252,180,60]:[120,60,24]:[38,36,36]]:/front/.test(e)&&b>2&&b<5&&p>3&&p<12?[.5,s]:l&&b>12?[.8,[96,72,46]]:[m(p,b),s])}else if(/^(cauldron|hopper|anvil)/.test(e))h(L(g(.4),1.2,.8));else if(/^composter/.test(e))h(w(!0));else if(/^(hay_block_side)$/.test(e)){let m=c(.14,1,4);h((l,_)=>_>3&&_<6||_>10&&_<13?[_%2?.9:1.1,[150,62,30]]:m(l,_))}else if(e==="hay_block_top"){let m=c(.16);h((l,_)=>m(l,_)*((Math.max(Math.abs(l-7.5),Math.abs(_-7.5))|0)%3?1:.85))}else if(/^(sea_lantern|glowstone|shroomlight|redstone_lamp_on|redstone_lamp_off|.*froglight.*)$/.test(e)){let m=T(e==="sea_lantern"?9:12,e==="sea_lantern"?.84:.76,.14),l=e==="glowstone"?[226,178,104]:s;h((_,p)=>[m(_,p)*(e==="sea_lantern"&&Math.max(Math.abs(_-7.5),Math.abs(p-7.5))<4?1.14:1),l])}else if(/^(pumpkin|melon)_/.test(e)&&!/stem/.test(e)){let m=c(.05),l=/face/.test(e),_=/_on$/.test(e);h((p,b)=>l&&(b>4&&b<8&&(p>2&&p<6||p>9&&p<13)||b>9&&b<13&&p>2&&p<13&&(p+b)%5>0)?[1,_?[255,214,96]:[78,40,12]]:m(p,b)*(/top/.test(e)?1:p%4===3?.78:1.06))}else if(Df[e]){let[m,l]=Df[e].map(f),_=/mushroom/.test(e)?8:9;h((p,b)=>{let S=Math.hypot(p-7.5,b-6);return/mushroom/.test(e)?b>6&&b<11&&Math.abs(p-7.5)<b-4?[1,l&&(p+b)%4===0?l:m]:b>=11&&p>5&&p<10?[1,[214,200,184]]:null:S<1.1&&l?[1,l]:S<3.1?[(p+b)%3?1.05:.84,m]:b>_-1&&(p===7||p===8&&b>12)?[1,[74,128,44]]:b>11&&Math.abs(p-7.5)<4&&b-Math.abs(p-7.5)>10.5?[.9,[84,138,48]]:null})}else if(C=e.match(/^double_plant_(\w+)_(bottom|top|carried|front|back)$/)){let m=Y_[C[1]],l=c(.22),_=m&&f(m);h((p,b)=>{let S=l(p,b),M=C[2]==="bottom";if(C[1]==="sunflower"&&!M){let I=Math.hypot(p-7.5,b-8);return I<3?[1,[96,58,22]]:I<6?[S,_]:null}if(_&&(M?b<9:b>2)&&S>1.1)return[1,_];let P=M?6.4:5.8*Math.min(1,b/6+.15);return Math.abs(p-7.5)<P&&S>.9&&(p+(b/3|0))%3?[S,[80,130,44]]:null})}else if(/^sapling_|_sapling$|^(tallgrass.*|fern.*|bush|deadbush|sweet_berry_bush.*|azalea_plant|short_dry_grass|tall_dry_grass|crimson_roots|warped_roots|nether_sprouts|firefly_bush)$/.test(e)){let m=c(.24),l=/tallgrass|fern|bush$|azalea/.test(e)&&e!=="deadbush"?[96,150,58]:s,_=/sapling/.test(e);h((p,b)=>{let S=m(p,b);if(/berry/.test(e)&&S>1.2)return[1,[196,40,34]];if(_)return b>11?p===7||p===8?[1,[104,78,46]]:null:Math.hypot(p-7.5,(b-6)*.9)<5.4&&S>.86?[S,l]:null;let M=Math.abs(p-7.5);return(p*7+(b>>2))%3!==0&&b>2+M*.8+Rn(e+p)%5?[S,l]:null})}else if(/^(wheat|carrots|potatoes|beetroots)_stage/.test(e)){let m=c(.2),l=/7|_3/.test(e),_=/wheat/.test(e);h((p,b)=>(p%4<2||!_&&p%3<2)&&b>(l?2:8)+Rn(e+p)%4?[m(p,b),_&&l?[212,180,76]:[86,142,44]]:null)}else if(/^(coral_plant|coral_fan)/.test(e)){let m=c(.25);h((l,_)=>m(l,_)>.92&&Math.abs(l-7.5)<7-_*.3?[m(l,_),s]:null)}else if(/^(pink_petals|wildflowers|leaf_litter)$/.test(e))h((m,l)=>Rn(e+(m>>1)+","+(l>>1))%3===0?[1+(m&1)*.08,s]:null);else if(/waterlily$/.test(e)){let m=c(.12);h((l,_)=>{let p=Math.hypot(l-7.5,_-7.5);return p>7||l>7&&Math.abs(_-7.5)<(l-7)*.45?null:[m(l,_)*(p>6?.82:1),[58,124,44]]})}else if(e==="flower_pot"){let m=c(.05);h((l,_)=>m(l,_)*(_<12?1.05:.95))}else if(/^(redstone_dust|repeater|comparator|rail_|lever|trip_wire)/.test(e))/rail_/.test(e)?h((m,l)=>m===2||m===3||m===12||m===13?[m%2?.8:1.1,[170,166,158]]:l%4<2?[1,[120,90,52]]:null):h((m,l)=>/dust/.test(e)&&Math.abs(m-7.5)>2&&Math.abs(l-7.5)>2?null:[1,s]);else if(/^purple|^bed_/.test(e))h((m,l)=>[1,s]);else{let m=/side|front|top|bottom/.test(e)?L(g(.7),1.1,.82):g();h((l,_)=>m(l,_))}}),{data:i,index:new Map(an.map((e,t)=>[e,t])),used:new Set(an)}}var J_="https://raw.githubusercontent.com/Mojang/bedrock-samples/v1.26.70.3/resource_pack/textures/blocks/",j_=new Set("azalea_leaves azalea_leaves_flowers cactus_bottom cactus_side cactus_top cherry_leaves double_plant_fern_bottom double_plant_fern_top double_plant_grass_bottom double_plant_grass_top double_plant_syringa_bottom double_plant_syringa_top fern fern_carried grass_side grass_side_snowed grindstone_pivot grindstone_round grindstone_side kelp_a kelp_b kelp_c kelp_d kelp_top kelp_top_bulb leaves_acacia leaves_acacia_carried leaves_big_oak leaves_big_oak_carried leaves_birch leaves_birch_carried leaves_jungle leaves_jungle_carried leaves_oak leaves_oak_carried leaves_spruce leaves_spruce_carried mangrove_leaves mangrove_leaves_carried pale_oak_leaves reeds scaffolding_bottom scaffolding_side scaffolding_top seagrass_doubletall_bottom_a seagrass_doubletall_bottom_b seagrass_doubletall_top_a seagrass_doubletall_top_b stonecutter2_saw tallgrass tallgrass_carried".split(" ")),q_=i=>(/candle(_lit)?$/.test(i)?"candles/":/deepslate/.test(i)?"deepslate/":"")+i+(j_.has(i)?".tga":".png"),Z_=async i=>{let e=await globalThis.caches?.open("ppada-blocks-1").catch(()=>null),t=await e?.match(i);if(t)return t.arrayBuffer();let n=await fetch(i,{credentials:"omit",referrerPolicy:"no-referrer"});if(!n.ok)throw Error(n.status);return e?.put(i,n.clone()).catch(()=>{}),n.arrayBuffer()};function K_(i){let e=new Uint8Array(i),t=e[12]|e[13]<<8,n=e[14]|e[15]<<8,s=e[16]>>3,r=e[2]===10,a=new Uint8ClampedArray(t*n*4);if(e[2]!==2&&!r||s!==3&&s!==4)throw Error("TGA");let o=18+e[0],A=0,f=d=>{let h=e[17]&32?Math.floor(A/t):n-1-Math.floor(A/t),c=(h*t+A%t)*4;a[c]=e[d+2],a[c+1]=e[d+1],a[c+2]=e[d],a[c+3]=s===4?e[d+3]:255,A++};for(;A<t*n;){if(!r){f(o),o+=s;continue}let d=e[o++],h=(d&127)+1;for(let c=0;c<h&&A<t*n;c++)f(o),d<128&&(o+=s);d>127&&(o+=s)}return{width:t,height:n,data:a}}async function Q_(i){let e=await createImageBitmap(new Blob([i],{type:"image/png"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=Object.assign(document.createElement("canvas"),{width:e.width,height:e.height}),n=t.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),n.getImageData(0,0,e.width,e.height)}async function Ef(i){let e=q_(i),t=await Z_(J_+e),{width:n,data:s}=e.endsWith(".tga")?K_(t):await Q_(t),r=n/16;if(!Number.isInteger(r))throw Error("\uD06C\uAE30");let a=new Uint8Array(1024);for(let o=0;o<16;o++)for(let A=0;A<16;A++){let f=(o*r*n+A*r)*4;a.set(s.subarray(f,f+4),(o*16+A)*4)}return a}var ql={white:"#e9ecec",light_gray:"#9d9d97",gray:"#474f52",black:"#1d1d21",brown:"#835432",red:"#b02e26",orange:"#f9801d",yellow:"#fed83d",lime:"#80c71f",green:"#5e7c16",cyan:"#169c9c",light_blue:"#3ab3da",blue:"#3c44aa",purple:"#8932b8",magenta:"#c74ebd",pink:"#f38baa"},at=16,Xt=null,Zl=new Set,Ci=()=>Xt||$_();function $_(){let{data:i,index:e,used:t}=Tf(),n=[...Object.keys(ql).map(a=>"banner:"+a),"warped_planks","plain","rail_normal"],s=new Uint8Array(i.length+n.length*at*at*4);s.set(i),n.forEach((a,o)=>a!=="rail_normal"&&If(s,i.length+o*at*at*4,a)),s.copyWithin(i.length+(n.length-1)*at*at*4,e.get("rail_detector")*at*at*4,(e.get("rail_detector")+1)*at*at*4);let r=new Map(e);n.forEach((a,o)=>r.set(a,e.size+o));for(let a of["","_top"])r.set("stripped_warped_stem"+a,r.get("stripped_birch_log"+a));if(!r.has("crimson_planks"))r.set("crimson_planks",r.get("planks_birch"));return Xt={tex:Lf(s,e.size+n.length),index:r,data:s,used:t,own:!0},Xt}function If(i,e,t){
 if(t==="warped_planks"){
  for(let k=0;k<256;k++){
    const x=k%16,y=k>>4,light=(y%4===3||(x+(y>>2)*5)%16===0)?.64:1+((x*23+y*17)%13-6)*.018
    i.set([46*light,137*light,129*light,255],e+4*k)
  }
  return
 }
 let n=t==="plain"?[255,255,255]:[1,3,5].map(s=>parseInt(ql[t.slice(7)].slice(s,s+2),16));for(let s=0;s<at*at;s++){let r=s%at,a=Math.floor(s/at),o=t==="plain"?1:(r===0||r===15||a===15?.8:1)-(r*7+a*5)%3*.02;for(let A=0;A<3;A++)i[e+s*4+A]=n[A]*o;i[e+s*4+3]=255}}function Lf(i,e){let t=new gi(i,at,at,e);return Object.assign(t,{format:Gt,type:Nt,colorSpace:bt,magFilter:ht,minFilter:en,generateMipmaps:!0,anisotropy:4,needsUpdate:!0})}var oo=i=>Zl.add(i),ao=new Map;async function Nf(i,winter=false){if(Ci(),!Xt.own)return!1;let e=Xt,t=new Set(["grass_top","dirt",...(winter?["snow"]:[]),...Qs(i,{}).map(s=>s[0])]),n=[];for(let s of t)eg.has(s)&&(ao.has(s)||ao.set(s,Ef(s).then(r=>{e.data.set(r,e.index.get(s)*at*at*4),e.used.delete(s),e.fresh=!0},()=>setTimeout(()=>ao.delete(s),6e4))),n.push(ao.get(s)));if(await Promise.all(n),!e.fresh||Xt!==e)return!1;e.fresh=!1,e.tex.needsUpdate=!0;for(let s of Zl)s();return!0}var eg=new Set([...an,"rail_normal"]);async function kf(i,e=!1){let t=await createImageBitmap(i),n=t.width/at;if(n!==40||an.length>n*(t.height/at))throw new Error("\uADF8\uB9BC \uBB36\uC74C\uC774 \uB2E4\uB985\uB2C8\uB2E4");let s=Object.assign(document.createElement("canvas"),{width:t.width,height:t.height}),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,s.width,s.height).data,o=[...an,...Object.keys(ql).map(c=>"banner:"+c),"plain"],A=new Uint8Array(o.length*at*at*4),f=new Map(o.map((c,v)=>[c,v]));o.forEach((c,v)=>{let w=v*at*at*4;if(v<an.length){let T=v%n*at,u=Math.floor(v/n)*at;for(let g=0;g<at;g++){let E=((u+g)*s.width+T)*4;A.set(a.subarray(E,E+at*4),w+g*at*4)}return}If(A,w,c)});for(let c of["","_top"])f.set("stripped_warped_stem"+c,f.get("stripped_birch_log"+c));f.set("rail_normal",f.get("rail_detector"));let d=e?pf(f,A):new Set,h=Lf(A,o.length);if(!f.has("crimson_planks"))f.set("crimson_planks",f.get("planks_birch"));Xt?.tex.dispose(),Xt={tex:h,index:f,data:A,used:d};for(let c of Zl)c()}var Cf=i=>new je(i);function zf(i){Ci();let e=si(i),t=Array.isArray(e)?e[1]:e||as(i).front;/_banner$/.test(i)&&(t="banner:"+i.replace("_banner","")),i==="glass_pane"?t="glass":/_stained_glass_pane$/.test(i)&&(t="glass_"+i.replace("_stained_glass_pane","").replace("light_gray","silver"));let n=Xt.index.get(t);if(n===void 0)return null;let s=Object.assign(document.createElement("canvas"),{width:at,height:at}),r=s.getContext("2d"),a=r.createImageData(at,at),o=n*at*at*4,A=Xt.used.has(t)?"":Ti(t),f=A?[1,3,5].map(d=>parseInt(A.slice(d,d+2),16)/255):[1,1,1];for(let d=0;d<a.data.length;d++)a.data[d]=Xt.data[o+d]*(d%4<3?f[d%4]:1);return r.putImageData(a,0,0),s.style.cssText="position:static;cursor:inherit;width:100%;height:100%;display:block;border-radius:inherit;image-rendering:pixelated",s}

// Keep a separate GPU texture for the winter model. Never overwrite the
// user's atlas. Rebuild after official tiles arrive or PC textures change.
let winterAtlas
function winterTiles(base) {
  if (winterAtlas?.source === base && winterAtlas.version === base.tex.version) return winterAtlas
  const data = base.data.slice()
  const used = new Set([...base.used, ...pf(base.index, data)])
  const tex = Lf(data, data.length / 1024)
  winterAtlas?.tex.dispose()
  return winterAtlas = {source: base, version: base.tex.version, index: base.index, data, used, tex}
}
function Rf(i,tiles){let e=new un({vertexColors:!0,transparent:i,depthWrite:!i,opacity:i?.72:1});return e.onBeforeCompile=t=>{t.uniforms.tiles={value:tiles.tex},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 tile;varying vec3 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTile=tile;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tiles;varying vec3 vTile;`).replace("#include <map_fragment>",`vec4 bit=texture(tiles,vec3(vTile.xy,floor(vTile.z+.5)));${i?"":"if(bit.a<.42)discard;bit.a=1.;"}diffuseColor*=bit;`)},e.customProgramCacheKey=()=>i?"worn-clear":"worn",e}var tg=/^water|^glass_|^(ice|slime|honey_)/;function lo(i,{W:e,D:t,focus:n,mark:s,light:r,clock:a={value:0},turn:o=0,winter=false}){const tiles=winter?winterTiles(Ci()):Ci();let A=ir(i,n),f=n?i.filter(A):i,d=n?i.filter(g=>!A(g)):[],h=[],c=(g,E)=>{let L=g.length;for(let B of g)B[4]==="x"&&L++;let D=new Float32Array(L*12),C=new Float32Array(L*12),m=new Float32Array(L*12),l=new Float32Array(L*12),_=new Uint32Array(L*6),p=new Array(L),b=new Map,S=new Map,M=[1,1,1,0],P=[0,0,0,0],I=0,O=(B,U)=>{let[V,ee,ne,Ae,J,se]=B,re=J==="x",me=S.get(V);me||S.set(V,me=[tiles.index.get(V),Gl[V]||tiles.used.has(V)]);let Z=me[0],q=me[1]?"#ffffff":Ae||"#ffffff";Z===void 0&&(Z=tiles.index.get("plain"),q=js(se[3]));let we=s&&se[6]==="guess",ce=we?q+"?":q,he=b.get(ce);he||(he=Cf(q),we&&he.multiply(Cf("#ff9b3a")),b.set(ce,he));let ye=I*12;for(let Te=0;Te<4;Te++){let nt=ye+Te*3,ue=ee[Te*3],Ee=ee[Te*3+1],Be=ee[Te*3+2];D[nt]=ue-e/2,D[nt+1]=Ee,D[nt+2]=t/2-Be,m[nt]=ne[Te*2],m[nt+1]=ne[Te*2+1],m[nt+2]=Z,r&&r.shade(ue,Ee,Be,U||re?"x":J,se[0],se[1],se[2],M),P[Te]=M[3],l[nt]=he.r*M[0]**2.2,l[nt+1]=he.g*M[1]**2.2,l[nt+2]=he.b*M[2]**2.2}let Me=0,Ce=1,ze=0;if(!re){let Te=D[ye+3]-D[ye],nt=D[ye+4]-D[ye+1],ue=D[ye+5]-D[ye+2],Ee=D[ye+6]-D[ye],Be=D[ye+7]-D[ye+1],$e=D[ye+8]-D[ye+2];Me=nt*$e-ue*Be,Ce=ue*Ee-Te*$e,ze=Te*Be-nt*Ee;let z=Math.hypot(Me,Ce,ze)||1;Me/=z,Ce/=z,ze/=z}for(let Te=0;Te<4;Te++)C[ye+Te*3]=Me,C[ye+Te*3+1]=Ce,C[ye+Te*3+2]=ze;let Qe=U?[0,2,1,0,3,2]:P[0]+P[2]<P[1]+P[3]-.01?[1,2,3,1,3,0]:[0,1,2,0,2,3];for(let Te=0;Te<6;Te++)_[I*6+Te]=I*4+Qe[Te];p[I++]=se};for(let B of g)O(B,0),B[4]==="x"&&O(B,1);let H=new Tt;for(let[B,U]of[["position",D],["normal",C],["tile",m],["color",l]])H.setAttribute(B,new Zt(U,3));H.setIndex(new Zt(_,1));let k=new Et(H,E);return k.userData={rows:p,worn:!0,pick:!0},k},v=Qs(f,{turn:o}),w=[],T=[],u=new Map;for(let g of v){let E=Gl[g[0]];E?(u.has(E)||u.set(E,[]),u.get(E).push(g)):g[0].startsWith("cloth:")||(tg.test(g[0])?T:w).push(g)}for(let[g,E]of u){let L=c(E,mf(g,a));L.userData.animated=!0,L.renderOrder=g===4?1:0,h.push(L)}if(u.size&&!s){let g=_f(f,e,t,a);g&&h.push(g)}if(w.length&&h.push(c(w,Rf(!1,tiles))),T.length){let g=c(T,Rf(!0,tiles));g.renderOrder=2,h.push(g)}if(h.push(...Mf(v.filter(g=>g[0].startsWith("cloth:")),{W:e,D:t,mark:s})),d.length){let g=c(Qs(d,{turn:o}),new un({color:10466500,transparent:!0,opacity:.045,depthWrite:!1}));g.userData.pick=!1,g.renderOrder=3,h.push(g)}return h}var $s={left:1,right:2,d:4,u:8,front:16,back:32},ng={u:1,d:.5,front:.8,back:.8,left:.6,right:.6,x:1},ig=(i,e)=>ro(i,e)&&!/_leaves$/.test(i)?63:/_slab$/.test(i)?/(^|\+)top/.test(e)?$s.u:$s.d:/_stairs$/.test(i)?(/(^|\+)top/.test(e)?$s.u:$s.d)|$s[Ut(e)||"back"]:/^(farmland|dirt_path)$/.test(i)?63:0;function Of(i,{W:e,H:t,D:n,floor:s=0,low:r=new Map},a=17){let o=e+a*2,A=t+4,f=n+a*2,d=o*A*f,h=new Uint8Array(d),c=new Uint8Array(d),v=new Uint8Array(d),w=new Uint8Array(d),T=(k,B,U)=>k+a+(U+a)*o+(B+1)*o*f,u=(k,B,U)=>k>=-a&&k<e+a&&U>=-a&&U<n+a&&B>=-1&&B<t+3;for(let k=-a;k<n+a;k++)for(let B=-a;B<e+a;B++){let U=r.get(B+","+k)??s;for(let V=-1;V<U;V++)h[T(B,V,k)]=63}let g=[];for(let[k,B,U,V,ee=""]of i){let ne=T(k,B,U);h[ne]=ig(V,ee),/_leaves$|^(flowing_)?water$|^ice$|^cobweb$/.test(V)&&(c[ne]=1);let Ae=dc(V,ee);Ae&&(w[ne]=Ae,g.push(ne))}let E=[-1,1,-o*f,o*f,-o,o],L=(k,B)=>{for(let U=0;U<B.length;U++){let V=B[U],ee=k[V],ne=h[V];if(ee<2)continue;let Ae=V%o,J=(V/o|0)%f,se=V/(o*f)|0;for(let re=0;re<6;re++){if(re===0?Ae===0:re===1?Ae===o-1:re===2?se===0:re===3?se===A-1:re===4?J===0:J===f-1)continue;let me=V+E[re];if(ne!==63&&ne&1<<re||h[me]&1<<(re^1))continue;let Z=k===v&&re===2&&ee===15&&!c[me]?15:ee-1-c[me];Z>k[me]&&(k[me]=Z,B.push(me))}}};L(w,g);let D=o*f;for(let k=0;k<D;k++)for(let B=k+D*(A-1),U=!0;B>=0&&!(!U&&(h[B]&8||c[B])||(v[B]=15,U=!1,h[B]!==63&&h[B]&4));B-=D);g=[];for(let k=0;k<d;k++)if(v[k]===15){let B=k%o,U=(k/o|0)%f;(B>0&&v[k-1]<14||B<o-1&&v[k+1]<14||U>0&&v[k-o]<14||U<f-1&&v[k+o]<14||k>=D&&v[k-D]<14)&&g.push(k)}L(v,g);let C=(k,B,U)=>u(k,B,U)&&h[T(k,B,U)]===63,m=[0,0,0],l=[0,0,0],_=[0,0,0],p=[0,0,0],b=0,S=0,M=0,P=0,I=0,O=(k,B,U,V,ee)=>{if(!V)return;if(M+=V*(ee?.2:1),ee){b+=V*P,S+=V*I;return}if(!u(k,B,U)){b+=V*15,S+=V*I;return}let ne=T(k,B,U);b+=V*(v[ne]||P),S+=V*(w[ne]||I)};function H(k,B,U,V,ee,ne,Ae,J=[0,0,0,0]){b=0,S=0,M=0;let se=u(ee,ne,Ae)?T(ee,ne,Ae):-1;if(V==="x")b=se<0?15:v[se],S=se<0?0:w[se],M=1;else{l[0]=k,l[1]=B,l[2]=U,m[0]=_[0]=ee,m[1]=_[1]=ne,m[2]=_[2]=Ae;let Z=V==="left"||V==="right"?0:V==="u"||V==="d"?1:2,q=Z===0?1:0,we=Z===2?1:2;m[Z]=V==="right"||V==="u"||V==="back"?Math.floor(l[Z]+.002):Math.ceil(l[Z]-.002)-1,V==="u"&&m[1]===ne&&se>=0&&h[se]===63&&m[1]++;let ce=Math.max(0,Math.min(1,l[q]-_[q])),he=Math.max(0,Math.min(1,l[we]-_[we])),ye=Math.abs(ce-.5),Me=Math.abs(he-.5),Ce=u(m[0],m[1],m[2])?T(m[0],m[1],m[2]):-1,ze=Ce>=0&&h[Ce]===63;P=Ce<0?15:v[Ce],I=Ce<0?0:w[Ce],ze&&(P=Math.max(P,se<0?15:v[se]),I=Math.max(I,se<0?0:w[se])),O(m[0],m[1],m[2],(1-ye)*(1-Me),!1),p[0]=m[0],p[1]=m[1],p[2]=m[2],p[q]+=ce<.5?-1:1;let Qe=C(p[0],p[1],p[2]);O(p[0],p[1],p[2],ye*(1-Me),Qe),p[we]+=he<.5?-1:1;let Te=C(p[0],p[1],p[2]),nt=p[q];p[q]=m[q];let ue=C(p[0],p[1],p[2]);O(p[0],p[1],p[2],(1-ye)*Me,ue),p[q]=nt,O(p[0],p[1],p[2],ye*Me,Qe&&ue||Te)}let re=ng[V]*M,me=sg(b,S);return J[0]=me[0]*re,J[1]=me[1]*re,J[2]=me[2]*re,J[3]=M*100+b+S,J}return{shade:H}}var Uf=new Map,sg=(i,e)=>{let t=Math.round(i*32),n=Math.round(e*32),s=t*1024+n,r=Uf.get(s);return r||Uf.set(s,r=rg(t/32,n/32)),r},Ff=i=>{let e=Math.max(0,Math.min(1,i/15));return e/(4-3*e)};function rg(i,e){let t=Ff(i),n=Ff(e)*1.45;return[n,n*((n*.6+.4)*.6+.4),n*(n*n*.6+.4)].map(s=>(s=s+t,s=s+(.75-s)*.04,s=Math.max(0,Math.min(1,s)),s=s+(1-(1-s)**4-s)*.5,Math.max(0,Math.min(1,s+(.75-s)*.04))/.99))}var ls=96,co=new Map,os;oo(()=>co.clear());var ag=(i,e)=>e&&/furnace|smoker|vault/.test(i)?[[0,0,0,i,"front+"+e]]:e?[[0,0,0,i,e]]:/(repeater|comparator)$/.test(i)?[[0,0,0,i,"back+delay_2"]]:/_door$/.test(i)?[[0,0,0,i,"front+lower"],[0,1,0,i,"front+upper"]]:/_stairs$/.test(i)?[[0,0,0,i,"right+bottom"]]:/_slab$/.test(i)?[[0,0,0,i,"bottom"]]:/_trapdoor$/.test(i)?[[0,0,0,i,"front+bottom"]]:/_(log|wood|stem|hyphae|pillar|block)$|^(basalt|hay_block|chain)$/.test(i)?[[0,0,0,i,"axis_y"]]:/(^|_)(chest|furnace|smoker|barrel|observer|dispenser|dropper|lectern|loom|sign|ladder|button|banner|pumpkin|jack_o_lantern)$/.test(i)?[[0,0,0,i,"front"]]:/_pane$|^iron_bars$|_fence$|_wall$/.test(i)?[[0,0,0,i,""],[1,0,0,i,""]]:/^(rose_bush|lilac|peony|sunflower|large_fern|tall_grass)$/.test(i)?[[0,0,0,i,"lower"],[0,1,0,i,"upper"]]:[[0,0,0,i,""]],og={u:1,d:.5,front:.82,back:.82,left:.62,right:.62,x:1},lg={shade:(i,e,t,n,s,r,a,o=[0,0,0,0])=>(o[0]=o[1]=o[2]=og[n],o[3]=0,o)};function Vf(i,winter=false){const cacheKey=winter?"winter/"+i:i;let e=/:(on|off)$/.exec(i)?.[1]||"";if(co.has(cacheKey))return Bf(co.get(cacheKey));os||=new is({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),os.setSize(ls,ls,!1),os.outputColorSpace=bt;let t=ag(i.replace(/:.*/,""),e).map(c=>[...c,0,"seen",""]),n=[0,1].map(c=>Math.max(...t.map(v=>v[c]))+1),s=new vi,r=lo(t,{W:n[0],D:1,focus:"",light:lg,winter});s.add(new xi(16777215,13158600,2.4),...r);let a=new Mn;for(let c of r)c.userData.cloud||(c.geometry?.computeBoundingBox?.(),c.geometry?.boundingBox&&a.union(c.geometry.boundingBox));a.isEmpty()&&a.set(new X(-.5,0,-.5),new X(.5,1,.5));let o=a.getCenter(new X),A=new X(.62,.62,1).normalize(),f=new Pi(-1,1,1,-1,.1,20);f.position.copy(o).addScaledVector(A,6),f.lookAt(o),f.updateMatrixWorld();let d=.42;for(let c of[a.min.x,a.max.x])for(let v of[a.min.y,a.max.y])for(let w of[a.min.z,a.max.z]){let T=new X(c,v,w).applyMatrix4(f.matrixWorldInverse);d=Math.max(d,Math.abs(T.x),Math.abs(T.y))}Object.assign(f,{left:-d*1.04,right:d*1.04,top:d*1.04,bottom:-d*1.04}),f.updateProjectionMatrix(),os.setClearColor(0,0),os.render(s,f);let h=Object.assign(document.createElement("canvas"),{width:ls,height:ls});h.getContext("2d").drawImage(os.domElement,0,0);for(let c of r)c.geometry?.dispose?.(),c.material?.dispose?.();return co.set(cacheKey,h),Bf(h)}function Bf(i){let e=Object.assign(document.createElement("canvas"),{width:ls,height:ls});return e.getContext("2d").drawImage(i,0,0),e.style.cssText="position:static;cursor:inherit;width:100%;height:100%;display:block",e}var ho=Object.fromEntries("smooth_quartz \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBE14\uB85D gray_concrete \uD68C\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 smooth_quartz_slab \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBC18_\uBE14\uB85D andesite_slab \uC548\uC0B0\uC554_\uBC18_\uBE14\uB85D gray_stained_glass_pane \uD68C\uC0C9_\uC0C9\uC720\uB9AC\uD310 jungle_planks \uC815\uAE00\uB098\uBB34_\uD310\uC790 cyan_stained_glass \uCCAD\uB85D\uC0C9_\uC0C9\uC720\uB9AC smooth_quartz_stairs \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uACC4\uB2E8 polished_deepslate_wall \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uB2F4\uC7A5 brown_wool \uAC08\uC0C9_\uC591\uD138 cyan_concrete \uCCAD\uB85D\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 black_stained_glass_pane \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC\uD310 stone_slab \uB3CC_\uBC18_\uBE14\uB85D black_carpet \uAC80\uC740\uC0C9_\uC591\uD0C4\uC790 polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554 acacia_trapdoor \uC544\uCE74\uC2DC\uC544\uB098\uBB34_\uB2E4\uB77D\uBB38 lantern \uB79C\uD134 gray_wool \uD68C\uC0C9_\uC591\uD138 iron_trapdoor \uCCA0_\uB2E4\uB77D\uBB38 white_carpet \uD770\uC0C9_\uC591\uD0C4\uC790 sea_lantern \uBC14\uB2E4_\uB79C\uD134 dark_oak_trapdoor \uC9D9\uC740_\uCC38\uB098\uBB34_\uB2E4\uB77D\uBB38 polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554 gray_carpet \uD68C\uC0C9_\uC591\uD0C4\uC790 cyan_carpet \uCCAD\uB85D\uC0C9_\uC591\uD0C4\uC790 light_gray_carpet \uD68C\uBC31\uC0C9_\uC591\uD0C4\uC790 black_wool \uAC80\uC740\uC0C9_\uC591\uD138 water \uBB3C dark_oak_door \uC9D9\uC740_\uCC38\uB098\uBB34_\uBB38 flower_pot \uD654\uBD84 red_carpet \uBE68\uAC04\uC0C9_\uC591\uD0C4\uC790 grass_block \uC794\uB514_\uBE14\uB85D azure_bluet \uC120\uC560\uAE30\uBCC4\uAF43 oak_leaves \uCC38\uB098\uBB34_\uC78E red_tulip \uBE68\uAC04\uC0C9_\uD2A4\uB9BD stone \uB3CC polished_deepslate \uC724\uB098\uB294_\uC2EC\uCE35\uC554 oak_planks \uCC38\uB098\uBB34_\uD310\uC790 spruce_planks \uAC00\uBB38\uBE44\uB098\uBB34_\uD310\uC790 bricks \uBCBD\uB3CC glass \uC720\uB9AC glass_pane \uC720\uB9AC\uD310 white_wool \uD770\uC0C9_\uC591\uD138 red_wool \uBE68\uAC04\uC0C9_\uC591\uD138 poppy \uC591\uADC0\uBE44 dandelion \uBBFC\uB4E4\uB808 white_tulip \uD770\uC0C9_\uD2A4\uB9BD orange_tulip \uC8FC\uD669\uC0C9_\uD2A4\uB9BD black_stained_glass \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC pale_oak_slab \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uBC18_\uBE14\uB85D pale_oak_stairs \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uACC4\uB2E8 ladder \uC0AC\uB2E4\uB9AC iron_bars \uCCA0\uCC3D cherry_leaves \uBC9A\uB098\uBB34_\uC78E mangrove_trapdoor \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34_\uB2E4\uB77D\uBB38 chest \uC0C1\uC790".match(/\S+ \S+/g).map(i=>i.split(" "))),Ao=Object.fromEntries("redstone_wire \uB808\uB4DC\uC2A4\uD1A4_\uAC00\uB8E8|repeater \uB808\uB4DC\uC2A4\uD1A4_\uC911\uACC4\uAE30|comparator \uB808\uB4DC\uC2A4\uD1A4_\uBE44\uAD50\uAE30|piston \uD53C\uC2A4\uD1A4|sticky_piston \uB048\uB048\uC774_\uD53C\uC2A4\uD1A4|obsidian \uD751\uC694\uC11D|slime \uC2AC\uB77C\uC784_\uBE14\uB85D|honey_block \uAFC0_\uBE14\uB85D|redstone_torch \uB808\uB4DC\uC2A4\uD1A4_\uD683\uBD88|redstone_block \uB808\uB4DC\uC2A4\uD1A4_\uBE14\uB85D|lever \uB808\uBC84|hopper \uD638\uD37C|lava \uC6A9\uC554|dispenser \uBC1C\uC0AC\uAE30|oak_button \uCC38\uB098\uBB34_\uBC84\uD2BC|quartz_block \uC11D\uC601_\uBE14\uB85D|white_concrete_powder \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8_\uAC00\uB8E8|anvil \uBAA8\uB8E8|shroomlight \uBC84\uC12F\uBD88|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|light_gray_banner \uD68C\uBC31\uC0C9_\uD604\uC218\uB9C9|green_banner \uCD08\uB85D\uC0C9_\uD604\uC218\uB9C9|deepslate_tile_wall \uC2EC\uCE35\uC554_\uD0C0\uC77C_\uB2F4\uC7A5|dark_oak_sign \uC9D9\uC740_\uCC38\uB098\uBB34_\uD45C\uC9C0\uD310|spruce_sign \uAC00\uBB38\uBE44\uB098\uBB34_\uD45C\uC9C0\uD310|andesite_wall \uC548\uC0B0\uC554_\uB2F4\uC7A5|grindstone \uC22B\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|packed_mud \uB2E4\uC9C4_\uC9C4\uD759|mud_brick_wall \uC9C4\uD759_\uBCBD\uB3CC_\uB2F4\uC7A5|granite \uD654\uAC15\uC554|polished_diorite_stairs \uC724\uB098\uB294_\uC12C\uB85D\uC554_\uACC4\uB2E8|tuff_brick_slab \uC751\uD68C\uC554_\uBCBD\uB3CC_\uBC18_\uBE14\uB85D|polished_deepslate_slab \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uBC18_\uBE14\uB85D|andesite \uC548\uC0B0\uC554|azalea_leaves \uC9C4\uB2EC\uB798_\uC78E|allium \uC54C\uB9AC\uC6C0|bamboo \uB300\uB098\uBB34|barrel \uD1B5|birch_leaves \uC790\uC791\uB098\uBB34_\uC78E|spruce_leaves \uAC00\uBB38\uBE44\uB098\uBB34_\uC78E|black_banner \uAC80\uC740\uC0C9_\uD604\uC218\uB9C9|brown_banner \uAC08\uC0C9_\uD604\uC218\uB9C9|orange_banner \uC8FC\uD669\uC0C9_\uD604\uC218\uB9C9|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|blue_orchid \uD30C\uB780\uC0C9_\uB09C\uCD08|calcite \uBC29\uD574\uC11D|campfire \uBAA8\uB2E5\uBD88|chain \uC0AC\uC2AC|cherry_log \uBC9A\uB098\uBB34_\uC6D0\uBAA9|cobbled_deepslate \uC2EC\uCE35\uC554_\uC870\uC57D\uB3CC|cobblestone \uC870\uC57D\uB3CC|cobweb \uAC70\uBBF8\uC904|deepslate_brick \uC2EC\uCE35\uC554_\uBCBD\uB3CC|deepslate_tile \uC2EC\uCE35\uC554_\uD0C0\uC77C|deepslate_tiles \uC2EC\uCE35\uC554_\uD0C0\uC77C|dead_brain_coral_block \uC8FD\uC740_\uB1CC_\uC0B0\uD638_\uBE14\uB85D|decorated_pot \uC7A5\uC2DD\uB41C_\uB3C4\uC790\uAE30|dark_oak \uC9D9\uC740_\uCC38\uB098\uBB34|fern \uACE0\uC0AC\uB9AC|large_fern \uD070_\uACE0\uC0AC\uB9AC|glass_pane \uC720\uB9AC\uD310|gravel \uC790\uAC08|hay_block \uAC74\uCD08_\uB354\uBBF8|jungle \uC815\uAE00\uB098\uBB34|lectern \uB3C5\uC11C\uB300|light_gray_wool \uD68C\uBC31\uC0C9_\uC591\uD138|lime_wool \uC5F0\uB450\uC0C9_\uC591\uD138|lightning_rod \uD53C\uB8B0\uCE68|lilac \uB77C\uC77C\uB77D|loom \uBCA0\uD2C0|mossy_cobblestone \uC774\uB07C_\uB080_\uC870\uC57D\uB3CC|mud_brick \uC9C4\uD759_\uBCBD\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|mushroom_stem \uBC84\uC12F_\uC790\uB8E8|note_block \uC18C\uB9AC_\uBE14\uB85D|oak \uCC38\uB098\uBB34|podzol \uD68C\uBC31\uD1A0|polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554|polished_diorite \uC724\uB098\uB294_\uC12C\uB85D\uC554|polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554|polished_tuff \uC724\uB098\uB294_\uC751\uD68C\uC554|redstone_lamp \uB808\uB4DC\uC2A4\uD1A4_\uC870\uBA85|rose_bush \uC7A5\uBBF8_\uB364\uBD88|sandstone \uC0AC\uC554|smooth_stone \uB9E4\uB044\uB7EC\uC6B4_\uB3CC|spruce \uAC00\uBB38\uBE44\uB098\uBB34|stone \uB3CC|stone_brick \uC11D\uC7AC_\uBCBD\uB3CC|stone_bricks \uC11D\uC7AC_\uBCBD\uB3CC|torch \uD683\uBD88|tuff \uC751\uD68C\uC554|tuff_bricks \uC751\uD68C\uC554_\uBCBD\uB3CC|white_concrete \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8|birch \uC790\uC791\uB098\uBB34|mangrove \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34|crafting_table \uC81C\uC791\uB300".split("|").map(i=>i.split(" ")));Object.assign(ho,{nether_portal:"\uC9C0\uC625\uBB38",portal:"\uC9C0\uC625\uBB38",end_portal:"\uC5D4\uB4DC \uCC28\uC6D0\uBB38",fire:"\uBD88",soul_fire:"\uC601\uD63C \uBD88",soul_campfire:"\uC601\uD63C \uBAA8\uB2E5\uBD88",wheat:"\uBC00",carrots:"\uB2F9\uADFC",sugar_cane:"\uC0AC\uD0D5\uC218\uC218",flowing_water:"\uD750\uB974\uB294 \uBB3C",flowing_lava:"\uD750\uB974\uB294 \uC6A9\uC554"});Object.assign(ho,Object.fromEntries("glowstone \uBC1C\uAD11\uC11D|snow_block \uB208 \uBE14\uB85D|coal_block \uC11D\uD0C4 \uBE14\uB85D|nether_brick_slab \uB124\uB354 \uBCBD\uB3CC \uBC18 \uBE14\uB85D|coarse_dirt \uAC70\uCE5C \uD759|jack_o_lantern \uC7AD\uC624\uB79C\uD134|pumpkin \uD638\uBC15|carved_pumpkin \uC870\uAC01\uB41C \uD638\uBC15|furnace \uD654\uB85C|smoker \uD6C8\uC5F0\uAE30|blast_furnace \uC6A9\uAD11\uB85C|quartz_stairs \uC11D\uC601 \uACC4\uB2E8|quartz_slab \uC11D\uC601 \uBC18 \uBE14\uB85D|quartz_pillar \uC11D\uC601 \uAE30\uB465|stone_button \uB3CC \uBC84\uD2BC|melon \uC218\uBC15|cornflower \uC218\uB808\uAD6D\uD654|oxeye_daisy \uB370\uC774\uC9C0|dirt_path \uD759\uAE38|dirt \uD759|sand \uBAA8\uB798|lily_pad \uC218\uB828\uC78E|farmland \uACBD\uC791\uC9C0|iron_block \uCCA0 \uBE14\uB85D|gold_block \uAE08 \uBE14\uB85D|bookshelf \uCC45\uC7A5|cauldron \uAC00\uB9C8\uC1A5|prismarine_bricks \uD504\uB9AC\uC988\uBA38\uB9B0 \uBCBD\uB3CC|brick_wall \uBCBD\uB3CC \uB2F4\uC7A5|terracotta \uD14C\uB77C\uCF54\uD0C0|clay \uC810\uD1A0|acacia_door \uC544\uCE74\uC2DC\uC544\uB098\uBB34 \uBB38".split("|").map(i=>[i.slice(0,i.indexOf(" ")),i.slice(i.indexOf(" ")+1)])));var fo={white:"\uD770\uC0C9",orange:"\uC8FC\uD669\uC0C9",magenta:"\uC790\uD64D\uC0C9",light_blue:"\uD558\uB298\uC0C9",yellow:"\uB178\uB780\uC0C9",lime:"\uC5F0\uB450\uC0C9",pink:"\uBD84\uD64D\uC0C9",gray:"\uD68C\uC0C9",light_gray:"\uD68C\uBC31\uC0C9",cyan:"\uCCAD\uB85D\uC0C9",purple:"\uBCF4\uB77C\uC0C9",blue:"\uD30C\uB780\uC0C9",brown:"\uAC08\uC0C9",green:"\uCD08\uB85D\uC0C9",red:"\uBE68\uAC04\uC0C9",black:"\uAC80\uC740\uC0C9"},Hf={wool:"\uC591\uD138",carpet:"\uC591\uD0C4\uC790",concrete:"\uCF58\uD06C\uB9AC\uD2B8",concrete_powder:"\uCF58\uD06C\uB9AC\uD2B8 \uAC00\uB8E8",terracotta:"\uD14C\uB77C\uCF54\uD0C0",glazed_terracotta:"\uC720\uC57D \uBC14\uB978 \uD14C\uB77C\uCF54\uD0C0",stained_glass:"\uC0C9\uC720\uB9AC",stained_glass_pane:"\uC0C9\uC720\uB9AC\uD310",bed:"\uCE68\uB300",banner:"\uD604\uC218\uB9C9"},cg="stairs \uACC4\uB2E8|slab \uBC18_\uBE14\uB85D|wall \uB2F4\uC7A5|fence_gate \uC6B8\uD0C0\uB9AC_\uBB38|fence \uC6B8\uD0C0\uB9AC|trapdoor \uB2E4\uB77D\uBB38|door \uBB38|planks \uD310\uC790|log \uC6D0\uBAA9|wood \uB098\uBB34".split("|").map(i=>i.split(" "));function Ag(i){let e=i.match(/^(light_blue|light_gray|[a-z]+)_(.+)$/);if(e&&fo[e[1]]&&e[2]==="candle")return fo[e[1]]+" \uC591\uCD08";if(e&&fo[e[1]]&&Hf[e[2]])return fo[e[1]]+" "+Hf[e[2]];let t=i.startsWith("stripped_")?"\uAECD\uC9C8_\uBC97\uAE34_":"";if(t&&(i=i.slice(9)),Ao[i])return t+Ao[i];for(let[n,s]of cg)if(i.endsWith("_"+n)&&Ao[i.slice(0,-n.length-1)])return t+Ao[i.slice(0,-n.length-1)]+"_"+s}Object.assign(ho,{redstone_lamp:"\uB808\uB4DC\uC2A4\uD1A4 \uB7A8\uD504",soul_campfire:"\uC601\uD63C \uBAA8\uB2E5\uBD88",candle:"\uC591\uCD08",copper_bulb:"\uAD6C\uB9AC \uC804\uAD6C",exposed_copper_bulb:"\uB178\uCD9C\uB41C \uAD6C\uB9AC \uC804\uAD6C",weathered_copper_bulb:"\uD48D\uD654\uB41C \uAD6C\uB9AC \uC804\uAD6C",oxidized_copper_bulb:"\uC0B0\uD654\uB41C \uAD6C\uB9AC \uC804\uAD6C",respawn_anchor:"\uB9AC\uC2A4\uD3F0 \uC815\uBC15\uAE30",sea_pickle:"\uBD88\uC6B0\uB801\uC265\uC774",observer:"\uAD00\uCE21\uAE30",dropper:"\uACF5\uAE09\uAE30",daylight_detector:"\uD587\uBE5B \uAC10\uC9C0\uAE30",rail:"\uB808\uC77C",powered_rail:"\uC804\uB3D9 \uB808\uC77C",golden_rail:"\uC804\uB3D9 \uB808\uC77C",activator_rail:"\uD65C\uC131\uD654 \uB808\uC77C",detector_rail:"\uD0D0\uC9C0 \uB808\uC77C",redstone_ore:"\uB808\uB4DC\uC2A4\uD1A4 \uAD11\uC11D",potatoes:"\uAC10\uC790",beetroots:"\uBE44\uD2B8",composter:"\uD1F4\uBE44\uD1B5",beehive:"\uBC8C\uD1B5",bee_nest:"\uBC8C\uC9D1",sculk_sensor:"\uC2A4\uCEEC\uD06C \uAC10\uC9C0\uCCB4",end_portal_frame:"\uC5D4\uB4DC \uCC28\uC6D0\uBB38 \uD2C0",torch:"\uD683\uBD88",soul_torch:"\uC601\uD63C \uD683\uBD88",soul_lantern:"\uC601\uD63C \uB79C\uD134"});var Wf=i=>(ho[i]||Ag(i))?.replaceAll("_"," "),Kl=i=>{const ko={cyan_glazed_terracotta:"청록색 유광 테라코타",warped_planks:"뒤틀린 판자",warped_wart_block:"뒤틀린 사마귀 블록",dark_prismarine:"짙은 프리즈머린",weathered_cut_copper:"녹슨 깎인 구리",oxidized_cut_copper:"산화된 깎인 구리",oxidized_cut_copper_stairs:"산화된 깎인 구리 계단",stripped_warped_stem:"껍질 벗긴 뒤틀린 자루",stone_brick_wall:"석재 벽돌 담장"};if(ko[i])return ko[i];let e=/^(.+):(on|off)$/.exec(i);return e?Kl(e[1])+(e[2]==="on"?" (\uCF1C\uC9D0)":" (\uAEBC\uC9D0)"):Wf(i)||Wf(gn(i)[0])||i};function hg(i){let e=new Map;for(let[t,n,s]of i){let r=e.get(n);r?(t<r[0]&&(r[0]=t),t>=r[1]&&(r[1]=t+1),s<r[2]&&(r[2]=s),s>=r[3]&&(r[3]=s+1)):e.set(n,[t,t+1,s,s+1])}return[...e].flatMap(([t,[n,s,r,a]])=>[t,t+1].flatMap(o=>[[n,o,r],[s,o,r],[n,o,a],[s,o,a]]))}var Gf=.42;function dg(i,e){const lens=blockLens(Pi);let t=document.createElement("canvas");t.setAttribute("aria-label","\uC6D0\uADFC \uBAA8\uD615 \xB7 \uBE14\uB85D \uC120\uD0DD"),t.style.display="none",i.after(t);let n=Af(i,e),s=t.getContext("webgl2",{alpha:!0,antialias:!0});if(!s)return i.dataset.fallback="true",n;let r=new is({canvas:t,context:s,alpha:!0,antialias:!0});r.setPixelRatio(Math.min(2,devicePixelRatio)),r.outputColorSpace=bt;let a=new vi,o=new Bt(30,1,.1,1800);a.add(new xi(16777215,13158600,2.1));let A=new Rs(16777215,.9);a.add(A,A.target);let f=new Is,d=new Et(new wi(1400,1400),new un({vertexColors:!0}));a.add(d);let h=d.geometry,c=new Et(new Tt,new un({vertexColors:!0,side:sn}));a.add(c);let v=16,w,T=0,u=new Map;function g(){let{cells:q,W:we,D:ce,H:he,ground:ye,villa:Me}=D;if(T=Me&&he>1?1:ye||0,u=new Map,!Me&&ye>0)for(let[ze,Qe,Te]of q)Qe<ye&&u.set(ze+","+Te,Math.min(Qe,u.get(ze+","+Te)??Qe));let Ce=0;for(let ze of q)ze[1]>Ce&&(Ce=ze[1]);w=Of(q,{W:we,H:Math.max(he,Ce+1,T+1),D:ce,floor:T,low:u})}function E(){let{W:q,D:we}=D;d.geometry!==h&&d.geometry.dispose(),c.geometry.dispose();let ce=q/2,he=we/2,ye=ue=>ue**2.2,Me={p:[],c:[],t:[],i:[]},Ce={p:[],c:[],t:[],i:[]},ze=(ue,Ee,Be,$e)=>{let z=ue.p.length/3;for(let Ve=0;Ve<4;Ve++)ue.p.push(Ee[Ve][0]-ce,Ee[Ve][1],he-Ee[Ve][2]),ue.c.push(...Be[Ve].slice(0,3).map(ye)),ue.t.push(...$e[Ve]);let ot=Be.map(Ve=>Ve[3]??0);ue.i.push(...ot[0]+ot[2]<ot[1]+ot[3]-.01?[z+1,z+2,z+3,z+1,z+3,z]:[z,z+1,z+2,z,z+2,z+3])},Qe=w.shade(-99,T,-99,"u",-99,T-1,-99),Te=(ue,Ee,Be,$e)=>ze(Me,[[ue,T,$e],[ue,T,Ee],[Be,T,Ee],[Be,T,$e]],[Qe,Qe,Qe,Qe],[[ue,-$e],[ue,-Ee],[Be,-Ee],[Be,-$e]]);Te(-700,-700,700,-v),Te(-700,we+v,700,700),Te(-700,-v,-v,we+v),Te(q+v,-v,700,we+v);for(let ue=-v;ue<q+v;ue++)for(let Ee=-v;Ee<we+v;Ee++){let Be=u.get(ue+","+Ee)??T,$e=Be===T?Me:Ce,z=[[ue,Be,Ee+1],[ue,Be,Ee],[ue+1,Be,Ee],[ue+1,Be,Ee+1]];if(ze($e,z,z.map(ot=>w.shade(ot[0],ot[1],ot[2],"u",ue,Be-1,Ee)),[[0,0],[0,1],[1,1],[1,0]]),$e!==Me)for(let[ot,Ve,Ke,ie,lt]of[[ue-1,Ee,"right",[ue,Ee],[ue,Ee+1]],[ue+1,Ee,"left",[ue+1,Ee+1],[ue+1,Ee]],[ue,Ee-1,"back",[ue+1,Ee],[ue,Ee]],[ue,Ee+1,"front",[ue,Ee+1],[ue+1,Ee+1]]])for(let Re=Be;Re<(u.get(ot+","+Ve)??T);Re++){let Fe=[[ie[0],Re+1,ie[1]],[ie[0],Re,ie[1]],[lt[0],Re,lt[1]],[lt[0],Re+1,lt[1]]];ze(Ce,Fe,Fe.map(R=>w.shade(R[0],R[1],R[2],Ke,ot,Re,Ve)),[[0,0],[0,1],[1,1],[1,0]])}}let nt=({p:ue,c:Ee,t:Be,i:$e})=>{let z=new Tt;return z.setAttribute("position",new wt(ue,3)),z.setAttribute("color",new wt(Ee,3)),z.setAttribute("uv",new wt(Be,2)),z.setIndex($e),z};d.geometry=nt(Me),c.geometry=nt(Ce),c.visible=u.size>0}a.fog=new vs(13821684,.0039),t.style.background="linear-gradient(#96c6f1,#d2e6f4 22%,#c5d9ba)";let L=[],D,C=1,m=-.31256,l=null,_=.11635,p=[],b,S=0,M=0,P=!1,I={value:0},O,H=!1,k=!0;function B(){O=null,!(!H||!k||D?.flat||document.hidden||!t.clientWidth)&&(I.value=performance.now()/1e3,re(!0),U())}function U(){!O&&H&&k&&!D?.flat&&!document.hidden&&(O=setTimeout(()=>requestAnimationFrame(B),1e3/24))}document.addEventListener("visibilitychange",U);function V(){H=!1;for(let Ce of L)a.remove(Ce),Ce.userData.worn?(Ce.geometry.dispose(),Ce.material.dispose()):Ce.dispose();L=[];let{cells:q,W:we,H:ce,D:he,focus:ye}=D,Me=Math.max(we,he,ce);d.position.y=c.position.y=-.012,a.fog.density=.102/Me,A.position.set(-Me*1.3,Me*1.8,Me*.84),A.target.position.set(0,ce/2,0),d.visible=!ye,ee(q)}function ee(q){let{W:we,D:ce,chosen:he,focus:ye,mark:Me}=D;if(g(),L=lo(q,{W:we,D:ce,focus:ye,mark:Me,light:ye?null:w,clock:I,turn:D.turn||0,winter:D.winter}),H=L.some(Ce=>Ce.userData.animated),U(),he){let Ce=new Et(new Kn(1.03,1.03,1.03),new un({color:6946765,transparent:!0,opacity:.42,depthWrite:!1}));Ce.position.set(he[0]+.5-we/2,he[1]+.5,ce/2-he[2]-.5),Ce.userData={worn:!0,pick:!1},Ce.renderOrder=4,L.push(Ce)}d.material.map!==J()&&(d.material.map=J(),d.material.color.set(D.winter?"#edf3ff":Ci().used.has("grass_top")?Ci().own?"#ffffff":"#e9d7be":Ti("grass_top")),d.material.needsUpdate=!0,c.material.map=Ae,c.material.needsUpdate=!0),E();showBlockEdges(L,D.edges);for(let Ce of L)a.add(Ce)}let ne,Ae,winterGround;function J(){if(winterGround!==D.winter){ne?.dispose();ne=null;winterGround=D.winter}return ne||(Ae?.dispose(),Ae=se("dirt"),ne=se(D.winter?"snow":"grass_top"))}function se(q){let{index:we,data:ce}=Ci(),he=we.get(q)*1024,ye=new qn(ce.slice(he,he+1024),16,16);return Object.assign(ye,{colorSpace:bt,magFilter:ht,minFilter:en,generateMipmaps:!0,anisotropy:8,wrapS:_i,wrapT:_i,needsUpdate:!0})}oo(()=>{ne?.dispose(),ne=null,D&&!D.flat&&t.isConnected&&(V(),me())});function re(q=!1){if(!D||D.flat||!t.clientWidth||!t.clientHeight)return;if(q)return r.render(a,lens.camera(o));U();let we=t.clientWidth,ce=t.clientHeight;(t.width!==Math.floor(we*r.getPixelRatio())||t.height!==Math.floor(ce*r.getPixelRatio()))&&r.setSize(we,ce,!1),o.aspect=we/ce;if(lens.active)return r.render(a,lens.fit(t,D,C,S,M));let he=D.villa&&D.full;o.fov=he?2*Math.atan(ce/2/(1395.7*Math.min(we/1280,ce/720)))*180/Math.PI:30,o.updateProjectionMatrix();let{W:ye,H:Me,D:Ce}=D,ze=l??_,Qe=new X(Math.sin(m)*Math.cos(ze),Math.sin(ze),Math.cos(m)*Math.cos(ze)),Te=new X(Math.cos(m),0,-Math.sin(m)),nt=new X().crossVectors(Qe,Te),ue=1,Ee=p.map(([ot,Ve,Ke])=>{let ie=new X(ot-ye/2,Ve-Me/2,Ce/2-Ke);return[ie.dot(Te),ie.dot(nt),ie.dot(Qe)]}),Be=Math.tan(o.fov*Math.PI/360),$e=[0,0];for(let ot=0;ot<8;ot++){ue=1;for(let[Ve,Ke,ie]of Ee)ue=Math.max(ue,ie+Math.max(Math.abs(Ve-$e[0])/o.aspect,Math.abs(Ke-$e[1]))/Be*1.135);if(he)break;for(let Ve of[0,1]){let Ke=Ee.map(ie=>(ie[Ve]-$e[Ve])/(ue-ie[2]));$e[Ve]+=(Ke.reduce((ie,lt)=>Math.max(ie,lt))+Ke.reduce((ie,lt)=>Math.min(ie,lt)))/2*ue}}let z=he?new X(17.65-ye/2,7.176,Ce/2-15.5):new X(0,Me*.5,0).addScaledVector(Te,$e[0]).addScaledVector(nt,$e[1]);he&&(ue=58.091),z.addScaledVector(Te,S).addScaledVector(nt,M),o.position.copy(z).addScaledVector(Qe,ue/C),o.lookAt(z),r.render(a,o)}function me(){P||(P=!0,requestAnimationFrame(()=>{P=!1,re()}))}new ResizeObserver(me).observe(t);let Z=q=>{if(D?.flat)return n.scale(q);C=Math.max(.42,Math.min(6,C*q)),me()};return t.onwheel=q=>{q.preventDefault(),Z(q.deltaY<0?1.1:1/1.1)},t.oncontextmenu=q=>q.preventDefault(),t.onpointerdown=q=>{t.setPointerCapture(q.pointerId),b=[q.clientX,q.clientY,m,l??_,S,M,q.shiftKey||q.button===2]},t.onpointermove=q=>{if(!b)return;let we=q.clientX-b[0],ce=q.clientY-b[1];if(b[6]){let he=Math.max(D.W,D.H,D.D)/t.clientWidth/C;S=b[4]-we*he,M=b[5]+ce*he}else if(Math.hypot(we,ce)>=5)lens.active&&t.dispatchEvent(new CustomEvent("orbit",{bubbles:true})),lens.set(false),m=b[2]-we*.008,l=Math.max(.035,Math.min(1.56,b[3]+ce*.006));me()},t.onpointerup=q=>{if(b&&Math.hypot(q.clientX-b[0],q.clientY-b[1])<5){f.setFromCamera({x:q.offsetX/t.clientWidth*2-1,y:1-q.offsetY/t.clientHeight*2},lens.camera(o));let we=f.intersectObjects(L.filter(ce=>ce.userData.pick),!1)[0];e(we?we.object.userData.worn?we.object.userData.rows[we.faceIndex>>1]:we.object.userData.rows[we.instanceId][7]:null)}b=null},t.onpointercancel=()=>b=null,{get straight(){return lens.active},animate(q){k=q,U()},set(q){(q.villa!==D?.villa||q.winter!==D?.winter)&&l===null&&(m=q.winter?0:q.villa?-.31256:Gf),D=q,p=hg(q.bounds||q.cells),q.full&&(_=q.bounds?.44:q.winter?.082:q.villa?.11635:q.H*3<Math.max(q.W,q.D)?.78:.36),t.style.display=q.flat?"none":"block",t.parentElement.classList.toggle("real",!q.flat),i.style.display=q.flat?"block":"none",q.flat?n.set(q):(V(),me())},reset(){lens.set(false);S=M=0,C=1,m=D?.winter?0:D?.villa?-.31256:Gf,l=null,n.reset(),me()},scale:Z,get profile(){return lens.side},front(side=false){lens.set(true,side);m=side?Math.PI/2:0,l=0,C=1,S=M=0,me()},snap(){return re(),t.toDataURL("image/webp",.86)}}}var px=i=>{let e=Ai(i);return i.map(t=>nr(t,e))};export{_o as bare,js as color,Vf as icon,px as kinds,Kl as name,Nf as official,zf as picture,dg as viewer,kf as wear};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
