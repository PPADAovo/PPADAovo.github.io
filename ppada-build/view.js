var Bu=/(lantern|torch|candle|chain|banner|tulip|bluet|orchid|allium|cornflower|daisy|lilac|peony|sunflower|rose_bush|poppy|dandelion|fern|grass|bush|azalea|vine|bamboo|sapling|flower_pot|ladder|lever|head|skull|pickle|roots|petals|berries)$/;function zu(i,e){return e?e===i?!0:/pane$|wall$|iron_bars$/.test(e)?i!=="iron_bars":/_fence_gate$/.test(e)?!0:!Bu.test(e)&&!/(door|carpet|water|leaves|slab|stairs|campfire|lectern|sign|banner|button|path)$/.test(e):!1}function So(i,e){let t={left:[-1,0],right:[1,0],front:[0,-1],back:[0,1]};return Object.keys(t).filter(n=>zu(i,e(...t[n])))}function hc(i,e,t,n,s,r=1,a=!0){let l=t.split("+")[0],c=(o,h,p,f,d,x,w,_="plain")=>i(o,h,p,f,d,x,w,_);if(e.endsWith("pane")||e.endsWith("_wall")||e==="iron_bars"){let m=function(y,R,A,C){if(f){for(let g of[0,.45,.94])c(y,g,R,A,g+.06,C,"#c9c8c3");for(let g of[.06,.5,.94]){let u=y+(A-y)*g,b=R+(C-R)*g;c(u-.034,0,b-.034,u+.034,1,b+.034,"#d4d7d5")}}else if(i(y,0,R,A,1,C),!p&&!n(0,0,1)&&i(y,.969,R,A,1,C,"#b4bec6","rim"),e==="glass_pane"){let g=A-y>C-R;i(y,0,R,A,.045,C,"#c4d6de","plain"),g?i(y,0,R,y+.045,1,C,"#c4d6de","plain"):i(y,0,R,A,1,R+.045,"#c4d6de","plain")}},o=So(e,n),h=y=>o.includes(y),p=e.endsWith("_wall"),f=e==="iron_bars",d=p?.25:.4375,x=1-d,w=h("left")||h("right"),_=h("front")||h("back");(w||!_)&&m(h("left")?0:d,d,h("right")?1:x,x),_&&m(d,h("front")?0:d,x,h("back")?1:x),p&&(w===_||o.length!==2)&&i(.1875,0,.1875,.8125,1,.8125)}else if(e.endsWith("_fence")){let o=So(e,n),h=p=>o.includes(p);i(.375,0,.375,.625,1,.625);for(let[p,f]of[[.375,.5625],[.75,.9375]])h("left")&&i(0,p,.4375,.375,f,.5625),h("right")&&i(.625,p,.4375,1,f,.5625),h("front")&&i(.4375,p,0,.5625,f,.375),h("back")&&i(.4375,p,.625,.5625,f,1)}else if(e.endsWith("_fence_gate")){let o=/left|right/.test(l),h=(p,f,d,x)=>o?i(.44,f,p,.56,x,d):i(p,f,.44,d,x,.56);for(let p of[0,.875])h(p,.31,p+.125,1);for(let p of[.38,.75])h(.125,p,.875,p+.18);h(.42,.38,.58,.93)}else if(e.endsWith("_banner")){let o=l==="back"||l==="right",h=/left|right/.test(l),p=(f,d,x,w,_,m)=>{let y=o?.02:.93-_,R=o?.07+_:.98;h?c(y,d,f,R,w,x,m):c(f,d,y,x,w,R,m)};if(e==="brown_banner"){p(.04,0,.96,1,0,"#a35a2b");for(let f of[.14,.33,.52,.71])p(f,.08,f+.13,.92,.01,"#efe6d6")}else e==="black_banner"?(p(.04,.02,.96,.98,0,"#2a2326"),p(.2,.2,.8,.8,.01,"#efe9dd"),p(.36,.36,.64,.64,.02,"#2a2326")):p(.04,0,.96,1,0,{red_banner:"#b52d27",white_banner:"#f0f0ec",orange_banner:"#f39a2b"}[e]||"#8a8f97")}else if(e==="lectern"){i(0,0,0,1,.125,1),i(.25,.125,.25,.75,.86,.75);let o={left:[0,0,.45,1],right:[.55,0,1,1],back:[0,.55,1,1]}[l]||[0,0,1,.45];i(0,.8,0,1,.98,1),i(o[0],.98,o[1],o[2],1.1,o[3])}else if(/torch$/.test(e)){let o={left:[.36,0],right:[-.36,0],front:[0,.36],back:[0,-.36]}[l]||[0,0],h=l?.2:0;c(.44+o[0],h,.44+o[1],.56+o[0],h+.56,.56+o[1],"#8a6136"),c(.43+o[0],h+.56,.43+o[1],.57+o[0],h+.7,.57+o[1],"#ffd76a","glow")}else if(/candle$/.test(e))c(.42,0,.42,.58,.36,.58,"#eedfae"),c(.47,.36,.47,.53,.5,.53,"#ffd76a","glow");else if(e==="chain")/left|right/.test(l)?c(0,.45,.45,1,.55,.55,"#3d4454"):/front|back/.test(l)?c(.45,.45,0,.55,.55,1,"#3d4454"):c(.44,0,.44,.56,1,.56,"#3d4454");else if(/campfire$/.test(e)){for(let o of[.06,.69])c(0,0,o,1,.25,o+.25,"#5d4326","wood");for(let o of[.06,.69])c(o,.19,0,o+.25,.44,1,"#5d4326","wood");c(.3,.2,.3,.7,.62,.7,"#ffb347","glow")}else if(/^(rose_bush|lilac|peony|sunflower|blue_orchid|allium|cornflower|oxeye_daisy|lily_of_the_valley|fern|large_fern|short_grass|tall_grass|dead_bush|flowering_azalea|sweet_berry_bush|pink_petals|.*_sapling|bamboo)$/.test(e)){let o={rose_bush:"#d8312b",lilac:"#c79bd6",peony:"#e6b7e0",sunflower:"#f5c928",blue_orchid:"#37b6e8",allium:"#b661d0",cornflower:"#5a7fe6",oxeye_daisy:"#f4f4ee",lily_of_the_valley:"#ffffff",flowering_azalea:"#d977c9",sweet_berry_bush:"#c33a2c",pink_petals:"#f3a9cf"}[e],h=e==="dead_bush"?"#84603b":"#5c9a3a";if(e==="pink_petals")c(.05,0,.05,.95,.06,.95,o);else{let p=/bush|lilac|peony|fern|grass|azalea/.test(e);if(e==="bamboo")c(.42,0,.42,.58,1,.58,"#6fa32f");else for(let[f,d]of p?[[.25,.3],[.7,.25],[.5,.55],[.28,.75],[.74,.7]]:[[.5,.5]])c(f-.06,0,d-.06,f+.06,.62+(f*7+d*3)%.25,d+.06,h);if(o)for(let[f,d,x]of p?[[.25,.7,.3],[.7,.85,.25],[.5,.95,.55],[.28,.6,.75],[.74,.8,.7]]:[[.5,.68,.5]])c(f-.13,d-.1,x-.13,f+.13,d+.1,x+.13,o)}}else if(e.endsWith("trapdoor"))if(t.includes("open")){let o=/left|right/.test(l),h=/left|front/.test(l),p=(f,d,x,w,_=0,m=.1875,y,R)=>{let A=h?1-m:_,C=h?1-_:m;o?i(A,d,f,C,w,x,y,R):i(f,d,A,x,w,C,y,R)};if(e==="acacia_trapdoor"){for(let f of[0,.84])p(0,f,1,f+.16);for(let f=0;f<5;f++)p(f*.222,.16,f*.222+.112,.84)}else if(e==="mangrove_trapdoor"){p(0,0,1,1),a?p(.325,.325,.675,.675,.186,.193,"#fffdeb","glow"):p(.325,.325,.675,.675,.186,.193,"#5a1d18","plain");for(let f of[.1,.82])p(f,.1,f+.08,.9,.188,.21,"#a14c37","plain"),p(.1,f,.9,f+.08,.188,.21,"#b45040","plain")}else p(0,0,1,1)}else{let o=t.includes("top")?.8125:0;i(0,o,0,1,o+.1875,1)}else if(e==="redstone_lamp"){c(.04,.04,.04,.96,.96,.96,"#ffd793","glow");for(let o of[0,.93])for(let h of[0,.93])c(o,0,h,o+.07,1,h+.07,"#7a4526"),c(0,o,h,1,o+.07,h+.07,"#7a4526"),c(o,h,0,o+.07,h+.07,1,"#7a4526");for(let o of[.02,.94])c(.46,0,o,.54,1,o+.04,"#a5642f"),c(0,.46,o,1,.54,o+.04,"#a5642f"),c(o,0,.46,o+.04,1,.54,"#a5642f"),c(o,.46,0,o+.04,.54,1,"#a5642f")}else if(e==="flower_pot"){if(c(.32,0,.32,.68,.31,.68,"#a94e32"),c(.28,.27,.28,.72,.39,.72,"#c26746"),c(.32,.39,.32,.68,.395,.68,"#553622"),/tulip|orchid|poppy|dandelion|daisy|cornflower|fern|sapling|azalea|bamboo|cactus/.test(t)){let o={red_tulip:"#e23b2e",orange_tulip:"#f08a2c",white_tulip:"#f2f2ee",pink_tulip:"#eab3d8",blue_orchid:"#37b6e8",poppy:"#e2352c",dandelion:"#f6d430",oxeye_daisy:"#f4f4ee",cornflower:"#5a7fe6"}[t];if(c(.46,.39,.46,.54,.86,.54,"#4f8f35"),o)c(.37,.8,.37,.63,1.02,.63,o);else for(let[h,p]of[[.32,.4],[.68,.36],[.4,.68],[.64,.64],[.5,.5]])c(h-.12,.55,p-.12,h+.12,.95,p+.12,"#5c9a3a")}if(t==="dead_bush"||t==="allium")if(c(.46,.39,.46,.54,1,.54,t==="dead_bush"?"#764527":"#56813b"),t==="allium")c(.3,.8,.3,.7,1.12,.7,"#b661a4");else for(let o=0;o<4;o++){let h=(o%2?1:-1)*(.08+.065*(o>>1));c(.46+h,.53+o*.08,.45,.54+h,.68+o*.09,.55,"#84603b")}}else if(/tulip|poppy|bluet|dandelion/.test(e)){let o={orange_tulip:"#ffaf25",red_tulip:"#ff3522",poppy:"#fc3636",dandelion:"#ffe559"}[e]||"#fffde6",h=e==="poppy"?.51:.68;c(.467,0,.467,.533,h,.533,"#579936");for(let p of[-1,1])for(let f=0;f<3;f++){let d=.5+p*(.09+.082*f);c(d-.081,.08+f*.089,.39,d+.081,.24+f*.089,.6,"#74ba37")}for(let[p,f]of[[.5,.38],[.5,.62],[.38,.5],[.62,.5]])c(p-.104,h-.07,f-.105,p+.104,h+(e.endsWith("tulip")?.25:.097),f+.105,o);c(.416,h,.416,.584,h+.12,.584,"#ffcf43")}else if(e.endsWith("leaves")){let o=e==="cherry_leaves",h=o?["#f9babc","#fab1bc","#ee919f","#e98191"]:/birch|azalea|spruce/.test(e)?["#6f8a3c","#83a047","#5d7a35","#93ab55","#4f6b2f"]:["#619a2b","#8ac631","#61992b","#90bf40","#527f25"];o?c(.08,.02,.08,.92,.98,.92,"#e28091"):i(.04,0,.04,.96,1,.96);let p=()=>(s=s*16807%2147483647,s/2147483647),f=Math.min(138,Math.floor(18e3/r));for(let d=0;d<f;d++){let x=d*2.4,w=p()*.99,_=(.53+p()*.2)*(1-.62*(w-.5)**2),m=.5+Math.cos(x)*_,y=.5+Math.sin(x)*_,R=.048+p()*.085;c(m-R,w-R,y-R,m+R,w+R,y+R,h[Math.floor(p()*h.length)])}}else if(e==="lantern"){let o=t.includes("hanging")||!t?.05:-.2;c(.32,.26+o,.32,.68,.66+o,.68,"#ffe9a0","glow");for(let h of[.2,.66])c(.29,h+o,.29,.71,h+.07+o,.71,"#554a43");c(.4,.73+o,.4,.6,.84+o,.6,"#4c423d"),o>0&&c(.46,.84,.46,.54,1,.54,"#4c423d")}else if(e==="decorated_pot")c(.08,0,.08,.92,.84,.92,"#a8553a"),c(.28,.84,.28,.72,.92,.72,"#8f4530"),c(.22,.92,.22,.78,1.06,.78,"#a8553a");else if(e==="chest")c(.04,0,.04,.96,.85,.96,"#ad642c","wood"),c(.03,.52,.03,.97,.57,.97,"#54351f"),c(.44,.41,0,.56,.66,.05,"#dfbc73");else if(e==="ladder"&&l==="left"){for(let o of[.12,.78])c(.91,0,o,1,1,o+.1,"#92532e");for(let o of[.18,.5,.82])c(.89,o,.12,.98,o+.09,.88,"#b77c49")}else return!1;return!0}var Bg=Number.isInteger;function uc(i,e=""){let t={gray_concrete:"concrete_gray",cyan_concrete:"concrete_cyan",polished_deepslate_wall:"polished_deepslate",polished_andesite:"stone_andesite_smooth",polished_granite:"stone_granite_smooth",stone_slab:"stone_slab_top",andesite_slab:"stone_andesite",jungle_planks:"planks_jungle",grass_block:"grass_top",azure_bluet:"flower_houstonia",red_tulip:"flower_tulip_red",poppy:"flower_rose",oak_leaves:"leaves_oak_opaque",water:"water_still",dark_oak_door:e.includes("upper")?"door_dark_oak_upper":"door_dark_oak_lower"};return i.startsWith("smooth_quartz")?"quartz_block_bottom":/_(wool|carpet)$/.test(i)?"wool_colored_"+i.replace(/_(wool|carpet)$/,"").replace("light_gray","silver"):i.includes("stained_glass")?"glass_"+i.split("_stained")[0]:t[i]||i}var dc=document.documentElement.dataset.bedrock==="1";var Yc=0,il=1,$c=2;var xi=1,Zc=2,as=3,ti=0,Wt=1,En=2,vi=0,os=1,qs=2,sl=3,rl=4,Jc=5;var bi=100,Kc=101,jc=102,Qc=103,eh=104,th=200,nh=201,ih=202,sh=203,al=204,ol=205,rh=206,ah=207,oh=208,lh=209,ch=210,hh=211,uh=212,dh=213,fh=214,Xr=0,qr=1,Yr=2,qi=3,$r=4,Zr=5,Jr=6,Kr=7,Ys=0,ph=1,mh=2,Rn=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,pl=7;var ml=300,Gn=301,ni=302,$s=303,Zs=304,Zn=1e3,bn=1001,jr=1002,ut=1003,ya=1004;var _l=1005;var Ht=1006,_h=1007;var qt=1008;var Nt=1009,gl=1010,xl=1011,ls=1012,Ma=1013,mn=1014,en=1015,_n=1016,Sa=1017,wa=1018,yi=1020,vl=35902,bl=35899,yl=1021,Ml=1022,Xt=1023,Mn=1026,Cn=1027,Ta=1028,Aa=1029,ii=1030,Ea=1031;var Ra=1033,Js=33776,Ks=33777,js=33778,Qs=33779,Ca=35840,Ia=35841,Pa=35842,La=35843,Da=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,er=37490,ka=37491,Ba=37808,za=37809,Va=37810,Ga=37811,Ha=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,$a=37817,Za=37818,Ja=37819,Ka=37820,ja=37821,Qa=36492,eo=36494,to=36495,no=36283,io=36284,tr=36285,so=36286;var Ss=2300,Qr=2301,Gr=2302,Zo=2303,Jo=2400,Ko=2401,jo=2402;var gh=3200;var cs=0,xh=1,Hn="",bt="srgb",ws="srgb-linear",Ts="linear",ht="srgb";var Hr=7680;var vh=519,bh=512,yh=513,Mh=514,Sl=515,Sh=516,wh=517,wl=518,Tl=519,Al=35044;var El="300 es",nn=2e3,Yi=2001;function Vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gu.Float16Array=Float16Array);function Hu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $i(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=$i("canvas");return i.style.display="block",i}var fc={},Zi=null;function As(...i){let e="THREE."+i.shift();Zi?Zi("log",e,...i):console.log(e,...i)}function Ah(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Ah(i);let e="THREE."+i.shift();if(Zi)Zi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Ah(i);let e="THREE."+i.shift();if(Zi)Zi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yn(...i){let e=i.join(" ");e in fc||(fc[e]=!0,We(...i))}function Eh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rh={[Xr]:Xr,[Yr]:Jr,[$r]:$r,[qi]:Zr,[qr]:qr,[Jr]:Yr,[Kr]:Kr,[Zr]:qi},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,ea=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Wu(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ao(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ao(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ao(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],w=r[a+3];if(p!==w||c!==f||o!==d||h!==x){let _=c*f+o*d+h*x+p*w;_<0&&(f=-f,d=-d,x=-x,w=-w,_=-_);let m=1-l;if(_<.9995){let y=Math.acos(_),R=Math.sin(y);m=Math.sin(m*y)/R,l=Math.sin(l*y)/R,c=c*m+f*l,o=o*m+d*l,h=h*m+x*l,p=p*m+w*l}else{c=c*m+f*l,o=o*m+d*l,h=h*m+x*l,p=p*m+w*l;let y=1/Math.sqrt(c*c+o*o+h*h+p*p);c*=y,o*=y,h*=y,p*=y}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],p=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return e[t]=l*x+h*p+c*d-o*f,e[t+1]=c*x+h*f+o*p-l*d,e[t+2]=o*x+h*d+l*f-c*p,e[t+3]=h*x-l*p-c*f-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),p=l(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*p+o*d*x,this._y=o*d*p-f*h*x,this._z=o*h*x+f*d*p,this._w=o*h*p-f*d*x;break;case"YXZ":this._x=f*h*p+o*d*x,this._y=o*d*p-f*h*x,this._z=o*h*x-f*d*p,this._w=o*h*p+f*d*x;break;case"ZXY":this._x=f*h*p-o*d*x,this._y=o*d*p+f*h*x,this._z=o*h*x+f*d*p,this._w=o*h*p-f*d*x;break;case"ZYX":this._x=f*h*p-o*d*x,this._y=o*d*p+f*h*x,this._z=o*h*x-f*d*p,this._w=o*h*p+f*d*x;break;case"YZX":this._x=f*h*p+o*d*x,this._y=o*d*p+f*h*x,this._z=o*h*x-f*d*p,this._w=o*h*p-f*d*x;break;case"XZY":this._x=f*h*p-o*d*x,this._y=o*d*p-f*h*x,this._z=o*h*x+f*d*p,this._w=o*h*p+f*d*x;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],p=t[10],f=n+l+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),p=2*(r*n-a*t);return this.x=t+c*o+a*p-l*h,this.y=n+c*h+l*o-r*p,this.z=s+c*p+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new H,pc=new wn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],p=n[7],f=n[2],d=n[5],x=n[8],w=s[0],_=s[3],m=s[6],y=s[1],R=s[4],A=s[7],C=s[2],g=s[5],u=s[8];return r[0]=a*w+l*y+c*C,r[3]=a*_+l*R+c*g,r[6]=a*m+l*A+c*u,r[1]=o*w+h*y+p*C,r[4]=o*_+h*R+p*g,r[7]=o*m+h*A+p*u,r[2]=f*w+d*y+x*C,r[5]=f*_+d*R+x*g,r[8]=f*m+d*A+x*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],p=h*a-l*o,f=l*c-h*r,d=o*r-a*c,x=t*p+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=p*w,e[1]=(s*o-h*n)*w,e[2]=(l*n-s*a)*w,e[3]=f*w,e[4]=(h*t-s*c)*w,e[5]=(s*r-l*t)*w,e[6]=d*w,e[7]=(n*c-o*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new Ye,mc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:e,whitePoint:n,transfer:Ts,toXYZ:mc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:mc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var it=Xu();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ai===void 0&&(Ai=$i("canvas")),Ai.width=e.width,Ai.height=e.height;let s=Ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$i("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,Ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Yu=0,Co=new H,Dt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=Ht,a=qt,l=Xt,c=Nt,o=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Mi(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=ml;Dt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],p=c[8],f=c[1],d=c[5],x=c[9],w=c[2],_=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(p-w)<.01&&Math.abs(x-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+w)<.1&&Math.abs(x+_)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(o+1)/2,A=(d+1)/2,C=(m+1)/2,g=(h+f)/4,u=(p+w)/4,b=(x+_)/4;return R>A&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=g/n,r=u/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=g/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=u/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((_-x)*(_-x)+(p-w)*(p-w)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(_-x)/y,this.y=(p-w)/y,this.z=(f-h)/y,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,o,h,p,f,d,x,w,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,p,f,d,x,w,_)}set(e,t,n,s,r,a,l,c,o,h,p,f,d,x,w,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=h,m[10]=p,m[14]=f,m[3]=d,m[7]=x,m[11]=w,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),a=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*p,x=l*h,w=l*p;t[0]=c*h,t[4]=-c*p,t[8]=o,t[1]=d+x*o,t[5]=f-w*o,t[9]=-l*c,t[2]=w-f*o,t[6]=x+d*o,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*p,x=o*h,w=o*p;t[0]=f+w*l,t[4]=x*l-d,t[8]=a*o,t[1]=a*p,t[5]=a*h,t[9]=-l,t[2]=d*l-x,t[6]=w+f*l,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*p,x=o*h,w=o*p;t[0]=f-w*l,t[4]=-a*p,t[8]=x+d*l,t[1]=d+x*l,t[5]=a*h,t[9]=w-f*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*p,x=l*h,w=l*p;t[0]=c*h,t[4]=x*o-d,t[8]=f*o+w,t[1]=c*p,t[5]=w*o+f,t[9]=d*o-x,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*o,x=l*c,w=l*o;t[0]=c*h,t[4]=w-f*p,t[8]=x*p+d,t[1]=p,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=d*p+x,t[10]=f-w*p}else if(e.order==="XZY"){let f=a*c,d=a*o,x=l*c,w=l*o;t[0]=c*h,t[4]=-p,t[8]=o*h,t[1]=f*p+w,t[5]=a*h,t[9]=d*p-x,t[2]=x*p-d,t[6]=l*h,t[10]=w*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($u,e,Zu)}lookAt(e,t,n){let s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Xn.crossVectors(n,Zt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Xn.crossVectors(n,Zt)),Xn.normalize(),fr.crossVectors(Zt,Xn),s[0]=Xn.x,s[4]=fr.x,s[8]=Zt.x,s[1]=Xn.y,s[5]=fr.y,s[9]=Zt.y,s[2]=Xn.z,s[6]=fr.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],p=n[5],f=n[9],d=n[13],x=n[2],w=n[6],_=n[10],m=n[14],y=n[3],R=n[7],A=n[11],C=n[15],g=s[0],u=s[4],b=s[8],E=s[12],S=s[1],I=s[5],N=s[9],P=s[13],F=s[2],O=s[6],q=s[10],B=s[14],Y=s[3],k=s[7],W=s[11],le=s[15];return r[0]=a*g+l*S+c*F+o*Y,r[4]=a*u+l*I+c*O+o*k,r[8]=a*b+l*N+c*q+o*W,r[12]=a*E+l*P+c*B+o*le,r[1]=h*g+p*S+f*F+d*Y,r[5]=h*u+p*I+f*O+d*k,r[9]=h*b+p*N+f*q+d*W,r[13]=h*E+p*P+f*B+d*le,r[2]=x*g+w*S+_*F+m*Y,r[6]=x*u+w*I+_*O+m*k,r[10]=x*b+w*N+_*q+m*W,r[14]=x*E+w*P+_*B+m*le,r[3]=y*g+R*S+A*F+C*Y,r[7]=y*u+R*I+A*O+C*k,r[11]=y*b+R*N+A*q+C*W,r[15]=y*E+R*P+A*B+C*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],p=e[6],f=e[10],d=e[14],x=e[3],w=e[7],_=e[11],m=e[15],y=c*d-o*f,R=l*d-o*p,A=l*f-c*p,C=a*d-o*h,g=a*f-c*h,u=a*p-l*h;return t*(w*y-_*R+m*A)-n*(x*y-_*C+m*g)+s*(x*R-w*C+m*u)-r*(x*A-w*g+_*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],p=e[9],f=e[10],d=e[11],x=e[12],w=e[13],_=e[14],m=e[15],y=t*l-n*a,R=t*c-s*a,A=t*o-r*a,C=n*c-s*l,g=n*o-r*l,u=s*o-r*c,b=h*w-p*x,E=h*_-f*x,S=h*m-d*x,I=p*_-f*w,N=p*m-d*w,P=f*m-d*_,F=y*P-R*N+A*I+C*S-g*E+u*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(l*P-c*N+o*I)*O,e[1]=(s*N-n*P-r*I)*O,e[2]=(w*u-_*g+m*C)*O,e[3]=(f*g-p*u-d*C)*O,e[4]=(c*S-a*P-o*E)*O,e[5]=(t*P-s*S+r*E)*O,e[6]=(_*A-x*u-m*R)*O,e[7]=(h*u-f*A+d*R)*O,e[8]=(a*N-l*S+o*b)*O,e[9]=(n*S-t*N-r*b)*O,e[10]=(x*g-w*A+m*y)*O,e[11]=(p*A-h*g-d*y)*O,e[12]=(l*E-a*I-c*b)*O,e[13]=(t*I-n*E+s*b)*O,e[14]=(w*R-x*C-_*y)*O,e[15]=(h*C-p*R+f*y)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,p=l+l,f=r*o,d=r*h,x=r*p,w=a*h,_=a*p,m=l*p,y=c*o,R=c*h,A=c*p,C=n.x,g=n.y,u=n.z;return s[0]=(1-(w+m))*C,s[1]=(d+A)*C,s[2]=(x-R)*C,s[3]=0,s[4]=(d-A)*g,s[5]=(1-(f+m))*g,s[6]=(_+y)*g,s[7]=0,s[8]=(x+R)*u,s[9]=(_-y)*u,s[10]=(1-(f+w))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ei.set(s[0],s[1],s[2]).length(),l=Ei.set(s[4],s[5],s[6]).length(),c=Ei.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ln.copy(this);let o=1/a,h=1/l,p=1/c;return ln.elements[0]*=o,ln.elements[1]*=o,ln.elements[2]*=o,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=p,ln.elements[9]*=p,ln.elements[10]*=p,t.setFromRotationMatrix(ln),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=nn,c=!1){let o=this.elements,h=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),x,w;if(c)x=r/(a-r),w=a*r/(a-r);else if(l===nn)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(l===Yi)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=p,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=x,o[14]=w,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=nn,c=!1){let o=this.elements,h=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),x,w;if(c)x=1/(a-r),w=a/(a-r);else if(l===nn)x=-2/(a-r),w=-(a+r)/(a-r);else if(l===Yi)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=p,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=x,o[14]=w,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ei=new H,ln=new dt,$u=new H(0,0,0),Zu=new H(1,1,1),Xn=new H,fr=new H,Zt=new H,gc=new dt,xc=new wn,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],p=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ju=0,vc=new H,Ri=new wn,Ln=new dt,pr=new H,ps=new H,Ku=new H,ju=new wn,bc=new H(1,0,0),yc=new H(0,1,0),Mc=new H(0,0,1),Sc={type:"added"},Qu={type:"removed"},Ci={type:"childadded",child:null},Io={type:"childremoved",child:null},Po=!0,Lo=!0,Rt=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new fn,n=new wn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ye}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pr.copy(e):pr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ps,pr,this.up):Ln.lookAt(pr,ps,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let p=c[o];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=e}};Rt.DEFAULT_UP=new H(0,1,0);var On=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ed={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let w of e.hand.values()){let _=t.getJointPose(w,n),m=this._getHandJoint(o,w);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=o.joints["index-finger-tip"],p=o.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,x=.005;o.inputState.pinching&&f>d+x?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=d-x&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},hi={h:0,s:0,l:0};function Do(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Wu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Do(a,r,e+1/3),this.g=Do(a,r,e),this.b=Do(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return it.workingToColorSpace(Lt.copy(this),e),Math.round(st(Lt.r*255,0,255))*65536+Math.round(st(Lt.g*255,0,255))*256+Math.round(st(Lt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let p=a-l;switch(o=h<=.5?p/(a+l):p/(2-a-l),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=bt){it.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,s=Lt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cn),this.setHSL(cn.h+e,cn.s+t,cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cn),e.getHSL(hi),cn.s===0&&(cn.h=hi.h),hi.s===0&&(hi.h=cn.h);let n=To(cn.h,hi.h,t),s=To(cn.s,hi.s,t),r=To(cn.l,hi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Xe;Xe.NAMES=Ph;var Es=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new H,Dn=new H,No=new H,Nn=new H,Ii=new H,Pi=new H,wc=new H,Uo=new H,Fo=new H,Oo=new H,ko=new mt,Bo=new mt,zo=new mt,Qi=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Dn.subVectors(n,t),No.subVectors(e,t);let a=hn.dot(hn),l=hn.dot(Dn),c=hn.dot(No),o=Dn.dot(Dn),h=Dn.dot(No),p=a*o-l*l;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(o*c-l*h)*f,x=(a*h-l*c)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(l,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ko.setScalar(0),Bo.setScalar(0),zo.setScalar(0),ko.fromBufferAttribute(e,t),Bo.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Dn.subVectors(e,t),hn.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),hn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ii.subVectors(s,n),Pi.subVectors(r,n),Uo.subVectors(e,n);let c=Ii.dot(Uo),o=Pi.dot(Uo);if(c<=0&&o<=0)return t.copy(n);Fo.subVectors(e,s);let h=Ii.dot(Fo),p=Pi.dot(Fo);if(h>=0&&p<=h)return t.copy(s);let f=c*p-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ii,a);Oo.subVectors(e,r);let d=Ii.dot(Oo),x=Pi.dot(Oo);if(x>=0&&d<=x)return t.copy(r);let w=d*o-c*x;if(w<=0&&o>=0&&x<=0)return l=o/(o-x),t.copy(n).addScaledVector(Pi,l);let _=h*x-d*p;if(_<=0&&p-h>=0&&d-x>=0)return wc.subVectors(r,s),l=(p-h)/(p-h+(d-x)),t.copy(s).addScaledVector(wc,l);let m=1/(_+w+f);return a=w*m,l=f*m,t.copy(n).addScaledVector(Ii,a).addScaledVector(Pi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),_r.subVectors(this.max,ms),Li.subVectors(e.a,ms),Di.subVectors(e.b,ms),Ni.subVectors(e.c,ms),!Vo(td,Li,Di,Ni,_r)))return!1;qn.subVectors(Di,Li),Yn.subVectors(Ni,Di),ui.subVectors(Li,Ni);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return Vo(t,Li,Di,Ni,_r)?(gr.crossVectors(qn,Yn),t=[gr.x,gr.y,gr.z],Vo(t,Li,Di,Ni,_r)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new H,new H,new H,new H,new H,new H,new H,new H],un=new H,mr=new Tn,Li=new H,Di=new H,Ni=new H,qn=new H,Yn=new H,ui=new H,ms=new H,_r=new H,gr=new H,di=new H,td=[1,0,0,0,1,0,0,0,1];function Vo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let l=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=e.dot(di),o=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var Mt=new H,xr=new qe,nd=0,Vt=class extends Sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?ao(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ih(e,this.array)}};var Cs=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=new Tn,_s=new H,Go=new H,Jn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Go)),this.expandByPoint(_s.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,tn=new dt,Ho=new Rt,Ui=new H,Jt=new Tn,gs=new Tn,xn=new H,vr=new H,br=new H,jt=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Is:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ho.lookAt(e),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(vr.addVectors(this.boundingBox.min,Jt.min),br.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(vr),this.boundingBox.expandByPoint(br)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];gs.setFromBufferAttribute(l),this.morphTargetsRelative?(vr.addVectors(Jt.min,gs.min),br.addVectors(Jt.max,gs.max),Jt.expandByPoint(vr),Jt.expandByPoint(br)):(Jt.expandByPoint(gs.min),Jt.expandByPoint(gs.max))}Jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)xn.fromBufferAttribute(l,o),c&&(Ui.fromBufferAttribute(e,o),xn.add(Ui)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let E=0;E<n.count;E++)l[E]=new H,c[E]=new H;let h=new H,p=new H,f=new H,d=new qe,x=new qe,w=new qe,_=new H,m=new H;function y(E,S,I){o[E]=o[S]=o[I]=1,h.fromBufferAttribute(n,E),p.fromBufferAttribute(n,S),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,S),w.fromBufferAttribute(r,I),p.sub(h),f.sub(h),x.sub(d),w.sub(d);let N=1/(x.x*w.y-w.x*x.y);isFinite(N)&&(_.copy(p).multiplyScalar(w.y).addScaledVector(f,-x.y).multiplyScalar(N),m.copy(f).multiplyScalar(x.x).addScaledVector(p,-w.x).multiplyScalar(N),l[E].add(_),l[S].add(_),l[I].add(_),c[E].add(m),c[S].add(m),c[I].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let E=0,S=R.length;E<S;++E){let I=R[E],N=I.start,P=I.count;for(let F=N,O=Math.min(e.count,N+P);F<O;F+=3)y(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let A=new H,C=new H,g=new H,u=new H;function b(E){g.fromBufferAttribute(s,E),u.copy(g);let S=l[E];A.copy(S),A.sub(g.multiplyScalar(g.dot(S))).normalize(),A.lengthSq()===0&&(Math.abs(u.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(u,A).normalize()),C.crossVectors(u,S);let N=C.dot(c[E])<0?-1:1;a.setXYZW(E,A.x,A.y,A.z,N)}for(let E=0,S=n.count;E<S;++E)o[E]&&b(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,l=new H,c=new H,o=new H,h=new H,p=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),w=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,_),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,w),o.fromBufferAttribute(n,_),l.add(h),c.add(h),o.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(_,o.x,o.y,o.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,p=l.normalized,f=new o.constructor(c.length*h),d=0,x=0;for(let w=0,_=c.length;w<_;w++){l.isInterleavedBufferAttribute?d=c[w]*l.data.stride+l.offset:d=c[w]*h;for(let m=0;m<h;m++)f[x++]=o[d++]}return new Vt(f,h,p)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,p=o.length;h<p;h++){let f=o[h],d=e(f,n);c.push(d)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let p=0,f=o.length;p<f;p++){let d=o[p];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],p=r[o];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let p=a[o];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bt=new H,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ao(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){As("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){As("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ih(e,this.data.array)}},Wo=new H,rd=new H,ad=new Ye,dn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wo.subVectors(n,t).cross(rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),s=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,pn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=os,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ol,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},es=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fi,xs=new H,Oi=new H,ki=new H,Bi=new qe,vs=new qe,Lh=new dt,yr=new H,bs=new H,Mr=new H,Ac=new qe,Xo=new qe,Ec=new qe,ts=class extends Rt{constructor(e=new es){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(t,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Ps(n,3,0,!1)),Fi.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=Fi,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Lh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-ki.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Sr(yr.set(-.5,-.5,0),ki,a,Oi,s,r),Sr(bs.set(.5,-.5,0),ki,a,Oi,s,r),Sr(Mr.set(.5,.5,0),ki,a,Oi,s,r),Ac.set(0,0),Xo.set(1,0),Ec.set(1,1);let l=e.ray.intersectTriangle(yr,bs,Mr,!1,xs);if(l===null&&(Sr(bs.set(-.5,.5,0),ki,a,Oi,s,r),Xo.set(0,1),l=e.ray.intersectTriangle(yr,Mr,bs,!1,xs),l===null))return;let c=e.ray.origin.distanceTo(xs);c<e.near||c>e.far||t.push({distance:c,point:xs.clone(),uv:Qi.getInterpolation(xs,yr,bs,Mr,Ac,Xo,Ec,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Sr(i,e,t,n,s,r){Bi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(vs.x=r*Bi.x-s*Bi.y,vs.y=s*Bi.x+r*Bi.y):vs.copy(Bi),i.copy(e),i.x+=vs.x,i.y+=vs.y,i.applyMatrix4(Lh)}var Fn=new H,qo=new H,wr=new H,Tr=new H,Ls=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qo.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),l=Tr.dot(this.direction),c=-Tr.dot(wr),o=Tr.lengthSq(),h=Math.abs(1-a*a),p,f,d,x;if(h>0)if(p=a*c-l,f=a*l-c,x=r*h,p>=0)if(f>=-x)if(f<=x){let w=1/h;p*=w,f*=w,d=p*(p+a*f+2*l)+f*(a*p+f+2*c)+o}else f=r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*c)+o;else f=-r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*c)+o;else f<=-x?(p=Math.max(0,-(-a*r+l)),f=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+f*(f+2*c)+o):f<=x?(p=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+o):(p=Math.max(0,-(a*r+l)),f=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+f*(f+2*c)+o);else f=a>0?-r:r,p=Math.max(0,-(a*f+l)),d=-p*p+f*(f+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(qo).addScaledVector(wr,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return o>=0?(n=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(n=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(l=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,p=e.x-a.x,f=e.y-a.y,d=e.z-a.z,x=t.x-a.x,w=t.y-a.y,_=t.z-a.z,m=n.x-a.x,y=n.y-a.y,R=n.z-a.z,A=Math.abs(c),C=Math.abs(o),g=Math.abs(h),u,b,E,S,I,N,P,F,O,q,B,Y;if(A>=C&&A>=g?(E=c,N=p,O=x,Y=m,c>=0?(u=o,b=h,S=f,I=d,P=w,F=_,q=y,B=R):(u=h,b=o,S=d,I=f,P=_,F=w,q=R,B=y)):C>=g?(E=o,N=f,O=w,Y=y,o>=0?(u=h,b=c,S=d,I=p,P=_,F=x,q=R,B=m):(u=c,b=h,S=p,I=d,P=x,F=_,q=m,B=R)):(E=h,N=d,O=_,Y=R,h>=0?(u=c,b=o,S=p,I=f,P=x,F=w,q=m,B=y):(u=o,b=c,S=f,I=p,P=w,F=x,q=y,B=m)),E===0)return null;let k=u/E,W=b/E,le=1/E,de=S-k*N,Ee=I-W*N,Z=P-k*O,re=F-W*O,ae=q-k*Y,G=B-W*Y,Q=ae*re-G*Z,oe=de*G-Ee*ae,we=Z*Ee-re*de;if(s){if(Q<0||oe<0||we<0)return null}else if((Q<0||oe<0||we<0)&&(Q>0||oe>0||we>0))return null;let ne=Q+oe+we;if(ne===0)return null;let De=le*(Q*N+oe*O+we*Y);return(ne>0?De<0:De>0)?null:this.at(De/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rc=new dt,fi=new Ls,Ar=new Jn,Cc=new H,Er=new H,Rr=new H,Cr=new H,Ic=new H,Pc=new H,Lc=new H,Ir=new qe,Pr=new qe,Lr=new qe,Yo=new mt,Dr=new mt,Dc=new H,Nr=new H,wt=class extends Rt{constructor(e=new jt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Dr.setScalar(0);for(let o=0,h=a.length;o<h;o++){let p=c[o];p!==0&&(Yo.fromBufferAttribute(a[o],t),l?Dr.addScaledVector(Yo,p):Dr.addScaledVector(Yo.sub(n),p))}n.add(Dr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(Ar.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Ar,Cc)===null||fi.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),fi.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let _=f[x],m=a[_.materialIndex],y=Math.max(_.start,d.start),R=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let A=y,C=R;A<C;A+=3){let g=l.getX(A),u=l.getX(A+1),b=l.getX(A+2);s=Ur(this,m,e,n,o,h,p,g,u,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let _=x,m=w;_<m;_+=3){let y=l.getX(_),R=l.getX(_+1),A=l.getX(_+2);s=Ur(this,a,e,n,o,h,p,y,R,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let _=f[x],m=a[_.materialIndex],y=Math.max(_.start,d.start),R=Math.min(c.count,Math.min(_.start+_.count,d.start+d.count));for(let A=y,C=R;A<C;A+=3){let g=A,u=A+1,b=A+2;s=Ur(this,m,e,n,o,h,p,g,u,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),w=Math.min(c.count,d.start+d.count);for(let _=x,m=w;_<m;_+=3){let y=_,R=_+1,A=_+2;s=Ur(this,a,e,n,o,h,p,y,R,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function ld(i,e,t,n,s,r,a,l){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===ti,l),c===null)return null;Nr.copy(l),Nr.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Nr);return o<t.near||o>t.far?null:{distance:o,point:Nr.clone(),object:i}}function Ur(i,e,t,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Er),i.getVertexAttribute("position",c,Rr),i.getVertexAttribute("position",o,Cr);let h=ld(i,e,t,n,Er,Rr,Cr,Dc);if(h){let p=new H;Qi.getBarycoord(Dc,Er,Rr,Cr,p),s&&(i.getVertexAttribute("uv",l,Ir),i.getVertexAttribute("uv",c,Pr),i.getVertexAttribute("uv",o,Lr),h.uv=new qe().addScaledVector(Ir,p.x).addScaledVector(Pr,p.y).addScaledVector(Lr,p.z)),r&&(i.getVertexAttribute("uv1",l,Ir),i.getVertexAttribute("uv1",c,Pr),i.getVertexAttribute("uv1",o,Lr),h.uv1=new qe().addScaledVector(Ir,p.x).addScaledVector(Pr,p.y).addScaledVector(Lr,p.z)),a&&(i.getVertexAttribute("normal",l,Ic),i.getVertexAttribute("normal",c,Pc),i.getVertexAttribute("normal",o,Lc),h.normal=new H().addScaledVector(Ic,p.x).addScaledVector(Pc,p.y).addScaledVector(Lc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new H,materialIndex:0};Qi.getNormal(Er,Rr,Cr,f.normal),h.face=f,h.barycoord=p}return h}var Bn=class extends Dt{constructor(e=null,t=1,n=1,s,r,a,l,c,o=ut,h=ut,p,f){super(null,a,l,c,o,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new dt,Nc=new dt,Fr=[],Uc=new Tn,cd=new dt,ys=new wt,Ms=new Jn,Ns=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Uc.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Uc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Ms.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),Nc.multiplyMatrices(n,zi),ys.matrixWorld=Nc,ys.raycast(e,Fr);for(let a=0,l=Fr.length;a<l;a++){let c=Fr[a];c.instanceId=r,c.object=this,t.push(c)}Fr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,Ta,en));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pi=new Jn,hd=new qe(.5,.5),Or=new H,Kn=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],p=r[5],f=r[6],d=r[7],x=r[8],w=r[9],_=r[10],m=r[11],y=r[12],R=r[13],A=r[14],C=r[15];if(s[0].setComponents(o-a,d-h,m-x,C-y).normalize(),s[1].setComponents(o+a,d+h,m+x,C+y).normalize(),s[2].setComponents(o+l,d+p,m+w,C+R).normalize(),s[3].setComponents(o-l,d-p,m-w,C-R).normalize(),n)s[4].setComponents(c,f,_,A).normalize(),s[5].setComponents(o-c,d-f,m-_,C-A).normalize();else if(s[4].setComponents(o-c,d-f,m-_,C-A).normalize(),t===nn)s[5].setComponents(o+c,d+f,m+_,C+A).normalize();else if(t===Yi)s[5].setComponents(c,f,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=hd.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Or.x=s.normal.x>0?e.max.x:e.min.x,Or.y=s.normal.y>0?e.max.y:e.min.y,Or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fc=new dt,ra=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kn),n[s].setFromProjectionMatrix(Fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Kn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Us=class extends Dt{constructor(e=[],t=Gn,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ns=class extends Dt{constructor(e,t,n,s,r,a,l,c,o){super(e,t,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends Dt{constructor(e,t,n=mn,s,r,a,l=ut,c=ut,o,h=Mn,p=1){if(h!==Mn&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fs=class extends zn{constructor(e,t=mn,n=Gn,s,r,a=ut,l=ut,c,o=Mn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Os=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],p=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(p,2));function x(w,_,m,y,R,A,C,g,u,b,E){let S=A/u,I=C/b,N=A/2,P=C/2,F=g/2,O=u+1,q=b+1,B=0,Y=0,k=new H;for(let W=0;W<q;W++){let le=W*I-P;for(let de=0;de<O;de++){let Ee=de*S-N;k[w]=Ee*y,k[_]=le*R,k[m]=F,o.push(k.x,k.y,k.z),k[w]=0,k[_]=0,k[m]=g>0?1:-1,h.push(k.x,k.y,k.z),p.push(de/u),p.push(1-W/b),B+=1}}for(let W=0;W<b;W++)for(let le=0;le<u;le++){let de=f+le+O*W,Ee=f+le+O*(W+1),Z=f+(le+1)+O*(W+1),re=f+(le+1)+O*W;c.push(de,Ee,re),c.push(Ee,Z,re),Y+=6}l.addGroup(d,Y,E),d+=Y,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _i=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,p=e/l,f=t/c,d=[],x=[],w=[],_=[];for(let m=0;m<h;m++){let y=m*f-a;for(let R=0;R<o;R++){let A=R*p-r;x.push(A,-y,0),w.push(0,0,1),_.push(R/l),_.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<l;y++){let R=y+o*m,A=y+o*(m+1),C=y+1+o*(m+1),g=y+1+o*m;d.push(R,A,g),d.push(A,C,g)}this.setIndex(d),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(w,3)),this.setAttribute("uv",new Gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Si(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Oc(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Si(i[t]);for(let s in n)e[s]=n[s]}return e}function Oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ud(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Dh={clone:Si,merge:Ut},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var is=class extends pn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ys,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gi=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ys,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends jn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ko:r=e,l=2*t-n;break;case jo:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ko:a=e,c=2*n-t;break;case jo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),w=x*x,_=w*x,m=-f*_+2*f*w-f*x,y=(1+f)*_+(-1.5-2*f)*w+(-.5+f)*x+1,R=(-1-d)*_+(1.5+d)*w+.5*x,A=d*_-d*w;for(let C=0;C!==l;++C)r[C]=m*a[h+C]+y*a[o+C]+R*a[c+C]+A*a[p+C];return r}},ha=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*p+a[c+f]*h;return r}},ua=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends jn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-t)/(s-t),w=1-x;for(let _=0;_!==l;++_)r[_]=a[o+_]*w+a[c+_]*x;return r}let f=l*2,d=e-1;for(let x=0;x!==l;++x){let w=a[o+x],_=a[c+x],m=d*f+x*2,y=p[m],R=p[m+1],A=e*f+x*2,C=h[A],g=h[A+1],u=md(n,t,y,C,s);r[x]=Nh(u,w,R,g,_)}return r}};function Nh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function md(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Nh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=pd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),kr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break;case Zo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Gr;case this.InterpolantFactoryMethodBezier:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;kr(this.settings)&&(kc(this.settings.inTangents,e),kc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;kr(this.settings)&&(Bc(this.settings.inTangents,e),Bc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&Hu(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){ze("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let p=l*n,f=p-n,d=p+n;for(let x=0;x!==n;++x){let w=t[p+x];if(w!==t[f+x]||w!==t[d+x]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let p=l*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=Qr;var Qn=class extends Qt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Ss;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)wn.slerpFlat(r,0,a,o-l,a,o,c);return r}},ks=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Qt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ss;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="vector";var Wr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ga=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return o.push(h,p),this},this.removeHandler=function(h){let p=o.indexOf(h);return p!==-1&&o.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=o.length;p<f;p+=2){let d=o[p],x=o[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new ga,ss=class{constructor(e){this.manager=e!==void 0?e:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi=new WeakMap,xa=class extends ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Gi.get(a);p===void 0&&(p=[],Gi.set(a,p)),p.push({onLoad:t,onError:s})}return a}let l=$i("img");function c(){h(),t&&t(this);let p=Gi.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onLoad&&d.onLoad(this)}Gi.delete(this),r.manager.itemEnd(e)}function o(p){h(),s&&s(p),Wr.remove(`image:${e}`);let f=Gi.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(p)}Gi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Wr.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Bs=class extends ss{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,a=new xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vs=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$o=new dt,Vc=new H,Gc=new H,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Nt,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($o,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Yi||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Br=new H,zr=new wn,vn=new H,Gs=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Br,zr,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new H,Hc=new qe,Wc=new qe,zt=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Wc),t.subVectors(Wc,Hc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hs=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qo=class extends va{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Qo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hi=-90,Wi=1,rs=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Hi,Wi,e,t);s.layers=this.layers,this.add(s);let r=new zt(Hi,Wi,e,t);r.layers=this.layers,this.add(r);let a=new zt(Hi,Wi,e,t);a.layers=this.layers,this.add(a);let l=new zt(Hi,Wi,e,t);l.layers=this.layers,this.add(l);let c=new zt(Hi,Wi,e,t);c.layers=this.layers,this.add(c);let o=new zt(Hi,Wi,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ba=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cl="\\[\\]\\.:\\/",_d=new RegExp("["+Cl+"]","g"),Il="[^"+Cl+"]",gd="[^"+Cl.replace("\\.","")+"]",xd=/((?:WC+[\/:])*)/.source.replace("WC",Il),vd=/(WCOD+)?/.source.replace("WCOD",gd),bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Md=new RegExp("^"+xd+vd+bd+yd+"$"),Sd=["material","materials","bones","map"],Vr=["__proto__","constructor","prototype"],el=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(e){let t=Md.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vr.includes(n)||Vr.includes(t.objectIndex)||Vr.includes(s)||Vr.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=el;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gg=new Float32Array(1);var Xc=new dt,Xs=class{constructor(e,t,n=0,s=1/0){this.ray=new Ls(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ki,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return tl(e,this,n,t),n.sort(qc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)tl(e[s],this,n,t);return n.sort(qc),n}};function qc(i,e){return i.distance-e.distance}function tl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)tl(r[a],e,t,!0)}}var nl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Pl(i,e,t,n){let s=wd(n);switch(t){case yl:return i*e;case Ta:return i*e/s.components*s.byteLength;case Aa:return i*e/s.components*s.byteLength;case ii:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case Ml:return i*e*3/s.components*s.byteLength;case Xt:return i*e*4/s.components*s.byteLength;case Ra:return i*e*4/s.components*s.byteLength;case Js:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case La:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case Da:case Na:case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case er:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wd(i){switch(i){case Nt:case gl:return{byteLength:1,components:1};case ls:case xl:case _n:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case mn:case Ma:case en:return{byteLength:4,components:1};case vl:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function iu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ad(i){let e=new WeakMap;function t(c,o){let h=c.array,p=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,h,p),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,o,h){let p=o.array,f=o.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let d=0;for(let x=1;x<f.length;x++){let w=f[d],_=f[x];_.start<=w.start+w.count+1?w.count=Math.max(w.count,_.start+_.count-w.start):(++d,f[d]=_)}f.length=d+1;for(let x=0,w=f.length;x<w;x++){let _=f[x];i.bufferSubData(h,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Vd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vf=`#ifdef USE_ANISOTROPY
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
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,Tf=`uniform sampler2D dfgLUT;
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
}`,Af=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform float backgroundBlurriness;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,$p=`#define NORMAL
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ed,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Id,alphatest_fragment:Pd,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Nd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:kd,bsdfs:Bd,iridescence_fragment:zd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:$d,color_vertex:Zd,common:Jd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:jd,displacementmap_vertex:Qd,emissivemap_fragment:ef,emissivemap_pars_fragment:tf,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:of,envmap_pars_vertex:lf,envmap_physical_pars_fragment:vf,envmap_vertex:cf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:gf,lights_pars_begin:xf,lights_toon_fragment:bf,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:wf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Ef,lights_fragment_end:Rf,lightprobes_pars_fragment:Cf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Nf,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Bf,morphinstance_vertex:zf,morphcolor_vertex:Vf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:$f,normal_vertex:Zf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:op,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:_p,specularmap_fragment:gp,specularmap_pars_fragment:xp,tonemapping_fragment:vp,tonemapping_pars_fragment:bp,transmission_fragment:yp,transmission_pars_fragment:Mp,uv_pars_fragment:Sp,uv_pars_vertex:wp,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Ep,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Ip,cube_vert:Pp,cube_frag:Lp,depth_vert:Dp,depth_frag:Np,distance_vert:Up,distance_frag:Fp,equirect_vert:Op,equirect_frag:kp,linedashed_vert:Bp,linedashed_frag:zp,meshbasic_vert:Vp,meshbasic_frag:Gp,meshlambert_vert:Hp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:$p,meshphong_vert:Zp,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Qp,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},sr=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:vi});r.uniforms.tEquirect.value=t;let a=new wt(s,r),l=t.minFilter;return t.minFilter===qt&&(t.minFilter=Ht),new rs(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},co=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rs(1,10,null),this._boxMesh=new wt(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gn||e.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ho(i,e,t){return new sr(i,{minFilter:qt,generateMipmaps:e,type:_n,colorSpace:ws,depthBuffer:t})}function us(i,e,t){return new An({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Wt,blending:vi,depthTest:!1,depthWrite:!1})}function Fh(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oh(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var om=256,kh=256,lm=512,Nl=class{constructor(e){this._cubeMapGenerator=new co(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ro(6/r),16),om),l=Math.min(2*a,kh),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ho(a,!1,!1),n.texture.minFilter=Ht);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cm());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gn||e.mapping===ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ro(s),kh),lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ho(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cm(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Pn={basic:{uniforms:Ut([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ut([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ut([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ut([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ut([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ut([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ut([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ut([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ut([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ut([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ut([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Ut([Me.common,Me.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Ut([Me.lights,Me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Pn.physical={uniforms:Ut([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var oo={r:0,b:0,g:0},hm=new dt,su=new Ye;su.set(-1,0,0,0,1,0,0,0,1);function um(i,e,t,n,s,r){let a=new Xe(0),l=s===!0?0:1,c,o,h=null,p=0,f=null,d=new WeakMap,x=null;function w(C){let g=C.isScene===!0?C.background:null;if(g&&g.isTexture){let u=g.mapping;(u===Gn||u===ni||u===$s||u===Zs)&&C.backgroundBlurriness>0&&g.isPMREMTexture===!1?g=_(C):g=e.get(g)}return g}function _(C){let g=C.background,u=d.get(C);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},d.set(C,u));let b=C.backgroundBlurriness;if(u.texture!==g||u.version!==g.pmremVersion||u.blurriness!==b){let E=g.image;if(!(E&&(g.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;x===null&&(x=new Nl(i)),u.renderTarget=x.fromTexture(g,b,u.renderTarget),u.texture!==g&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),g.addEventListener("dispose",u.onTextureDispose),u.texture=g),u.version=g.pmremVersion,u.blurriness=b}return u.renderTarget.texture}function m(C){let g=!1,u=w(C);u===null?R(a,l):u&&u.isColor&&(R(u,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,g){let u=w(g);u&&u.isCubeTexture?(o===void 0&&(o=new wt(new Vn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Si(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(b,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=u,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(g.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(su),o.material.toneMapped=it.getTransfer(u.colorSpace)!==ht,(h!==u||p!==u.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=u,p=u.version,f=i.toneMapping),o.layers.enableAll(),C.unshift(o,o.geometry,o.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new wt(new _i(2,2),new An({name:"BackgroundMaterial",uniforms:Si(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=it.getTransfer(u.colorSpace)!==ht,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||p!==u.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,p=u.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function R(C,g){C.getRGB(oo,Rl(i)),t.buffers.color.setClear(oo.r,oo.g,oo.b,g,r)}function A(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,g=1){a.set(C),l=g,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,R(a,l)},render:m,addToRenderList:y,dispose:A}}function dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(I,N,P,F,O){let q=!1,B=p(I,F,P,N);r!==B&&(r=B,o(r.object)),q=d(I,F,P,O),q&&x(I,F,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,A(I,N,P,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function o(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function p(I,N,P,F){let O=F.wireframe===!0,q=n[N.id];q===void 0&&(q={},n[N.id]=q);let B=I.isInstancedMesh===!0?I.id:0,Y=q[B];Y===void 0&&(Y={},q[B]=Y);let k=Y[P.id];k===void 0&&(k={},Y[P.id]=k);let W=k[O];return W===void 0&&(W=f(c()),k[O]=W),W}function f(I){let N=[],P=[],F=[];for(let O=0;O<t;O++)N[O]=0,P[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,N,P,F){let O=r.attributes,q=N.attributes,B=0,Y=P.getAttributes();for(let k in Y)if(Y[k].location>=0){let le=O[k],de=q[k];if(de===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),le===void 0||le.attribute!==de||de&&le.data!==de.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function x(I,N,P,F){let O={},q=N.attributes,B=0,Y=P.getAttributes();for(let k in Y)if(Y[k].location>=0){let le=q[k];le===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(le=I.instanceColor));let de={};de.attribute=le,le&&le.data&&(de.data=le.data),O[k]=de,B++}r.attributes=O,r.attributesNum=B,r.index=F}function w(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function _(I){m(I,0)}function m(I,N){let P=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;P[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),O[I]!==N&&(i.vertexAttribDivisor(I,N),O[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,F=N.length;P<F;P++)N[P]!==I[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function R(I,N,P,F,O,q,B){B===!0?i.vertexAttribIPointer(I,N,P,O,q):i.vertexAttribPointer(I,N,P,F,O,q)}function A(I,N,P,F){w();let O=F.attributes,q=P.getAttributes(),B=N.defaultAttributeValues;for(let Y in q){let k=q[Y];if(k.location>=0){let W=O[Y];if(W===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let le=W.normalized,de=W.itemSize,Ee=e.get(W);if(Ee===void 0)continue;let Z=Ee.buffer,re=Ee.type,ae=Ee.bytesPerElement,G=re===i.INT||re===i.UNSIGNED_INT||W.gpuType===Ma;if(W.isInterleavedBufferAttribute){let Q=W.data,oe=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,we=W.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let ne=0;ne<k.locationSize;ne++)m(k.location+ne,Q.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<k.locationSize;ne++)_(k.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ne=0;ne<k.locationSize;ne++)R(k.location+ne,de/k.locationSize,re,le,oe*ae,(we+de/k.locationSize*ne)*ae,G)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q,W.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<k.locationSize;Q++)_(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Q=0;Q<k.locationSize;Q++)R(k.location+Q,de/k.locationSize,re,le,de*ae,de/k.locationSize*Q*ae,G)}}else if(B!==void 0){let le=B[Y];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(k.location,le);break;case 3:i.vertexAttrib3fv(k.location,le);break;case 4:i.vertexAttrib4fv(k.location,le);break;default:i.vertexAttrib1fv(k.location,le)}}}}y()}function C(){E();for(let I in n){let N=n[I];for(let P in N){let F=N[P];for(let O in F){let q=F[O];for(let B in q)h(q[B].object),delete q[B];delete F[O]}}delete n[I]}}function g(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let P in N){let F=N[P];for(let O in F){let q=F[O];for(let B in q)h(q[B].object),delete q[B];delete F[O]}}delete n[I.id]}function u(I){for(let N in n){let P=n[N];for(let F in P){let O=P[F];if(O[I.id]===void 0)continue;let q=O[I.id];for(let B in q)h(q[B].object),delete q[B];delete O[I.id]}}}function b(I){for(let N in n){let P=n[N],F=I.isInstancedMesh===!0?I.id:0,O=P[F];if(O!==void 0){for(let q in O){let B=O[q];for(let Y in B)h(B[Y].object),delete B[Y];delete O[q]}delete P[F],Object.keys(P).length===0&&delete n[N]}}}function E(){S(),a=!0,r!==s&&(r=s,o(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:g,releaseStatesOfObject:b,releaseStatesOfProgram:u,initAttributes:w,enableAttribute:_,disableUnusedAttributes:y}}function fm(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let f=0;for(let d=0;d<h;d++)f+=o[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function pm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Xt&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(u){let b=u===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Nt&&u!==en&&!b&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(We("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),g=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:A,maxSamples:C,samples:g}}function mm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new dn,l=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,d){let x=p.clippingPlanes,w=p.clipIntersection,_=p.clipShadows,m=i.get(p);if(!s||x===null||x.length===0||r&&!_)r?h(null):o();else{let y=r?0:n,R=y*4,A=m.clippingState||null;c.value=A,A=h(x,f,R,d);for(let C=0;C!==R;++C)A[C]=t[C];m.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,d,x){let w=p!==null?p.length:0,_=null;if(w!==0){if(_=c.value,x!==!0||_===null){let m=d+w*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(_===null||_.length<m)&&(_=new Float32Array(m));for(let R=0,A=d;R!==w;++R,A+=4)a.copy(p[R]).applyMatrix4(y,l),a.normal.toArray(_,A),_[A+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,_}}var Bh=256,_m=3,gm=20,ru=256,au=16,xm=3,vm=new H,bm=new Xe,uo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new co(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=vm}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,w=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(e.background=c.getClearColor(bm));let _=new rs(n,s,h);return _.position.copy(l),_.update(c,e),c.autoClear=p,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=x,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bh,ro(e))}_fromTexture(e,t){e.mapping===Gn||e.mapping===ni?this._setSize(e.image.length===0?Bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ho(e,!1,!1),n=Math.log2(e)-_m;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ho(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ym(),this._integrationMaterial=Mm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/au);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-xm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(ru*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ym(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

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
	`)}function Mm(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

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
	`)}function Sm(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gm}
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
	`)}function wm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===$s||d===Zs)if(e.has(f)){let x=e.get(f).texture;return l(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let w=new sr(x.height);return w.fromEquirectangularTexture(i,f),e.set(f,w),f.addEventListener("dispose",o),l(w.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===$s||d===Zs,w=d===Gn||d===ni;if(x||w){let _=t.get(f),m=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new uo(i)),_=x?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{let y=f.image;return x&&y&&y.height>0||w&&y&&c(y)?(n===null&&(n=new uo(i)),_=x?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",h),_.texture):null}}}return f}function l(f,d){return d===$s?f.mapping=Gn:d===Zs&&(f.mapping=ni),f}function c(f){let d=0,x=6;for(let w=0;w<x;w++)f[w]!==void 0&&d++;return d===x}function o(f){let d=f.target;d.removeEventListener("dispose",o);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Tm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(e.remove(w),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function h(x){let w=x.attributes;for(let _ in w)e.update(w[_],i.ARRAY_BUFFER)}function p(x){let w=x.index,_=x.attributes.position,m=0;if(_===void 0)return;let y=w!==null?w.count:_.count-1,R=_.count>=65535?Is:Cs,A=new R(Math.ceil(y/3)*6,1),C=A.array;if(w!==null){let u=w.array;m=w.version;for(let b=0,E=0;b<y;b+=3){let S=u[b+0],I=u[b+1],N=u[b+2];C[E++]=S,C[E++]=I,C[E++]=I,C[E++]=N,C[E++]=N,C[E++]=S}}else{m=_.version;for(let u=0,b=0;u<y;u+=3){let E=u+0,S=u+1,I=u+2;C[b++]=E,C[b++]=S,C[b++]=S,C[b++]=I,C[b++]=I,C[b++]=E}}A.version=m;let g=r.get(x);g&&e.remove(g),r.set(x,A)}function f(x){let w=r.get(x);if(w){let _=x.index;_!==null&&w.version<_.version&&p(x)}else p(x);return r.get(x)}function d(){for(let x in s){let w=s[x].deref();w!==void 0&&c(w)}}return{get:o,update:h,getWireframeAttribute:f,dispose:d}}function Em(i,e,t){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function o(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*a,d),t.update(f,n,d))}function h(p,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let w=0;for(let _=0;_<d;_++)w+=f[_];t.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function Rm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,e,t){let n=new WeakMap,s=new mt;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==p){let E=function(){u.dispose(),n.delete(l),l.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],R=0;d===!0&&(R=1),x===!0&&(R=2),w===!0&&(R=3);let A=l.attributes.position.count*R,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let g=new Float32Array(A*C*4*p),u=new mi(g,A,C,p);u.type=en,u.needsUpdate=!0;let b=R*4;for(let S=0;S<p;S++){let I=_[S],N=m[S],P=y[S],F=A*C*4*S;for(let O=0;O<I.count;O++){let q=O*b;d===!0&&(s.fromBufferAttribute(I,O),g[F+q+0]=s.x,g[F+q+1]=s.y,g[F+q+2]=s.z,g[F+q+3]=0),x===!0&&(s.fromBufferAttribute(N,O),g[F+q+4]=s.x,g[F+q+5]=s.y,g[F+q+6]=s.z,g[F+q+7]=0),w===!0&&(s.fromBufferAttribute(P,O),g[F+q+8]=s.x,g[F+q+9]=s.y,g[F+q+10]=s.z,g[F+q+11]=P.itemSize===4?s.w:1)}}f={count:p,texture:u,size:new qe(A,C)},n.set(l,f),l.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let w=0;w<o.length;w++)d+=o[w];let x=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Im(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,p=o.geometry,f=e.get(o,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var Pm={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function Lm(i,e,t,n,s,r){let a=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new jt;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let p=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wt(h,p),d=new Hs(-1,1,1,-1,0,1),x=null,w=null,_=!1,m,y=null,R=[],A=!1,C=performance.now();this.setSize=function(g,u){a.setSize(g,u),l!==null&&l.setSize(g,u),c!==null&&c.setSize(g,u);for(let b=0;b<R.length;b++){let E=R[b];E.setSize&&E.setSize(g,u)}},this.setEffects=function(g){R=g,A=R.length>0&&R[0].isRenderPass===!0;let u=a.width,b=a.height;R.length>0&&l===null&&(l=new Kt(u,b,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(u,b,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&R.some(S=>S.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&o===null&&(o=new zn(u,b),r===!0&&(o.format=Cn,o.type=yi)),a.dispose(),a.depthTexture=E?o:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let S=0;S<R.length;S++){let I=R[S];I.setSize&&I.setSize(u,b),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(g,u){if(_||g.toneMapping===Rn&&R.length===0)return!1;if(y=u,u!==null){let b=u.width,E=u.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return A===!1&&g.setRenderTarget(a),m=g.toneMapping,g.toneMapping=Rn,!0},this.hasRenderPass=function(){return A},this.end=function(g){g.toneMapping=m,_=!0;let u=performance.now(),b=(u-C)/1e3;C=u;let E=a,S=l;for(let I=0;I<R.length;I++){let N=R[I];N.enabled!==!1&&(N.render(g,S,E,b),N.needsSwap!==!1&&(E=S,S=S===l?c:l))}if(x!==g.outputColorSpace||w!==g.toneMapping){x=g.outputColorSpace,w=g.toneMapping,p.defines={},it.getTransfer(x)===ht&&(p.defines.SRGB_TRANSFER="");let I=Pm[w];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=E.texture,g.setRenderTarget(y),g.render(f,d),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),p.dispose()}}var ou=new Dt,lu=new zn(1,1),cu=new Fs(1),hu=new mi,uu=new ia,du=new Us,zh=[],Vh=[],Gh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),At(t,n)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),At(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),At(t,n)}}function zm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=Tl,i.needsUpdate=!0),i}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mo(lu):r=ou,t.setTexture2D(e||r,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uu,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mo(cu):r=du,t.setTextureCube(e||r,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hu,s)}function jm(i){switch(i){case 5126:return Dm;case 35664:return Nm;case 35665:return Um;case 35666:return Fm;case 35674:return Om;case 35675:return km;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}function Qm(i,e){i.uniform1fv(this.addr,e)}function e_(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function t_(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function n_(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function i_(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s_(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r_(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a_(i,e){i.uniform1iv(this.addr,e)}function o_(i,e){i.uniform2iv(this.addr,e)}function l_(i,e){i.uniform3iv(this.addr,e)}function c_(i,e){i.uniform4iv(this.addr,e)}function h_(i,e){i.uniform1uiv(this.addr,e)}function u_(i,e){i.uniform2uiv(this.addr,e)}function d_(i,e){i.uniform3uiv(this.addr,e)}function f_(i,e){i.uniform4uiv(this.addr,e)}function p_(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mo(lu):a=ou;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function m_(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uu,r[a])}function __(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mo(cu):a=du;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function g_(i,e,t){let n=this.cache,s=e.length,r=po(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hu,r[a])}function x_(i){switch(i){case 5126:return Qm;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return g_}}var Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}},Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function Xh(i,e){i.seq.push(e),i.map[e.id]=e}function v_(i,e,t){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),a=Ll.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Xh(t,o===void 0?new Ul(l,i,e):new Fl(l,i,e));break}else{let p=t.map[l];p===void 0&&(p=new Ol(l),Xh(t,p)),t=p}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);v_(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b_=37297,y_=0;function M_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Yh=new Ye;function S_(i){it._getMatrix(Yh,it.workingColorSpace,i);let e=`mat3( ${Yh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ts:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $h(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+M_(i.getShaderSource(e),l)}else return r}function w_(i,e){let t=S_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T_={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function A_(i,e){let t=T_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lo=new H;function E_(){it.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),e=lo.y.toFixed(4),t=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function C_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function ir(i){return i!==""}function Zh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(P_,L_)}function L_(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(D_,N_)}function N_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var U_={[xi]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function F_(i){return U_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O_={[ni]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":O_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[Ys]:"ENVMAP_BLENDING_MULTIPLY",[ph]:"ENVMAP_BLENDING_MIX",[mh]:"ENVMAP_BLENDING_ADD"};function z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B_[i.combine]||"ENVMAP_BLENDING_NONE"}function V_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=F_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k_(t),p=z_(t),f=R_(t),d=C_(r),x=s.createProgram(),w,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ir).join(`
`),w.length>0&&(w+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ir).join(`
`),_.length>0&&(_+=`
`)):(w=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),_=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Rn?A_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,w_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=kl(a),a=Zh(a,t),a=Jh(a,t),l=kl(l),l=Zh(l,t),l=Jh(l,t),a=Kh(a),l=Kh(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,_=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=m+w+a,R=m+_+l,A=qh(s,s.VERTEX_SHADER,y),C=qh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,A),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function g(S){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(C)||"",F=I.trim(),O=N.trim(),q=P.trim(),B=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,C);else{let k=$h(s,A,"vertex"),W=$h(s,C,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+k+`
`+W)}else F!==""?We("WebGLProgram: Program Info Log:",F):(O===""||q==="")&&(Y=!1);Y&&(S.diagnostics={runnable:B,programLog:F,vertexShader:{log:O,prefix:w},fragmentShader:{log:q,prefix:_}})}s.deleteShader(A),s.deleteShader(C),u=new hs(s,x),b=I_(s,x)}let u;this.getUniforms=function(){return u===void 0&&g(this),u};let b;this.getAttributes=function(){return b===void 0&&g(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,b_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}var G_=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zl(e),t.set(e,n)),n}},zl=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};function H_(i){return i===ii||i===er||i===tr}function W_(i,e,t,n,s,r){let a=new Ki,l=new Bl,c=new Set,o=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(u){return c.add(u),u===0?"uv":`uv${u}`}function x(u,b,E,S,I,N){let P=S.fog,F=I.geometry,O=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?S.environment:null,q=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,B=e.get(u.envMap||O,q),Y=f[u.type],k=n.precision;u.precision!==null&&(k=n.getMaxPrecision(u.precision),k!==u.precision&&We("WebGLProgram.getParameters:",u.precision,"not supported, using",k,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,le=W!==void 0?W.length:0,de=0;F.morphAttributes.position!==void 0&&(de=1),F.morphAttributes.normal!==void 0&&(de=2),F.morphAttributes.color!==void 0&&(de=3);let Ee,Z,re,ae;if(Y){let be=Pn[Y];Ee=be.vertexShader,Z=be.fragmentShader}else{Ee=u.vertexShader,Z=u.fragmentShader;let be=l.getVertexShaderStage(u),Je=l.getFragmentShaderStage(u);l.update(u,be,Je),re=be.id,ae=Je.id}let G=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),oe=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,ne=!!u.map,De=!!u.matcap,Ae=!!B,Oe=Ae&&B.isPMREMTexture===!0,rt=!!u.aoMap,Be=!!u.lightMap,at=!!u.bumpMap&&u.wireframe===!1,Qe=!!u.normalMap,Ue=!!u.displacementMap,ye=!!u.emissiveMap,Te=!!u.metalnessMap,Ve=!!u.roughnessMap,xe=u.anisotropy>0,D=u.clearcoat>0,je=u.diffuseRoughness>0,$e=u.dispersion>0,et=u.retroreflectivity>0,ce=u.iridescence>0,ot=u.sheen>0,Fe=u.transmission>0,Pe=xe&&!!u.anisotropyMap,T=D&&!!u.clearcoatMap,v=D&&!!u.clearcoatNormalMap,z=D&&!!u.clearcoatRoughnessMap,te=je&&!!u.diffuseRoughnessMap,ee=ce&&!!u.iridescenceMap,ue=ce&&!!u.iridescenceThicknessMap,fe=ot&&!!u.sheenColorMap,K=ot&&!!u.sheenRoughnessMap,J=!!u.specularMap,pe=!!u.specularColorMap,Re=!!u.specularIntensityMap,L=Fe&&!!u.transmissionMap,j=Fe&&!!u.thicknessMap,ie=!!u.gradientMap,he=!!u.alphaMap,ge=u.alphaTest>0,ve=!!u.alphaHash,Ge=!!u.extensions,se=Rn;u.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(se=i.toneMapping);let Ze=Oe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ne={shaderID:Y,shaderType:u.type,shaderName:u.name,vertexShader:Ee,fragmentShader:Z,defines:u.defines,customVertexShaderID:re,customFragmentShaderID:ae,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:k,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:oe,instancingColor:oe&&I.instanceColor!==null,instancingMorph:oe&&I.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:ne,matcap:De,envMap:Ae,envMapMode:Ae&&B.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Ze.length-1:null,envMapSize:Oe?Ze[0].width:null,aoMap:rt,lightMap:Be,bumpMap:at,normalMap:Qe,displacementMap:Ue,emissiveMap:ye,normalMapObjectSpace:Qe&&u.normalMapType===xh,normalMapTangentSpace:Qe&&u.normalMapType===cs,packedNormalMap:Qe&&u.normalMapType===cs&&H_(u.normalMap.format),metalnessMap:Te,roughnessMap:Ve,anisotropy:xe,anisotropyMap:Pe,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:je,diffuseRoughnessMap:te,dispersion:$e,retroreflection:et,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:ot,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:J,specularColorMap:pe,specularIntensityMap:Re,transmission:Fe,transmissionMap:L,thicknessMap:j,gradientMap:ie,opaque:u.transparent===!1&&u.blending===os&&u.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:ve,combine:u.combine,mapUv:ne&&d(u.map.channel),aoMapUv:rt&&d(u.aoMap.channel),lightMapUv:Be&&d(u.lightMap.channel),bumpMapUv:at&&d(u.bumpMap.channel),normalMapUv:Qe&&d(u.normalMap.channel),displacementMapUv:Ue&&d(u.displacementMap.channel),emissiveMapUv:ye&&d(u.emissiveMap.channel),metalnessMapUv:Te&&d(u.metalnessMap.channel),roughnessMapUv:Ve&&d(u.roughnessMap.channel),anisotropyMapUv:Pe&&d(u.anisotropyMap.channel),clearcoatMapUv:T&&d(u.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(u.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(u.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(u.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(u.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(u.sheenRoughnessMap.channel),specularMapUv:J&&d(u.specularMap.channel),specularColorMapUv:pe&&d(u.specularColorMap.channel),specularIntensityMapUv:Re&&d(u.specularIntensityMap.channel),transmissionMapUv:L&&d(u.transmissionMap.channel),thicknessMapUv:j&&d(u.thicknessMap.channel),alphaMapUv:he&&d(u.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Qe||xe),vertexNormals:!!F.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(ne||he),fog:!!P,useFog:u.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||F.attributes.normal===void 0&&Qe===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:ne&&u.map.isVideoTexture===!0&&it.getTransfer(u.map.colorSpace)===ht,decodeVideoTextureEmissive:ye&&u.emissiveMap.isVideoTexture===!0&&it.getTransfer(u.emissiveMap.colorSpace)===ht,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===En,flipSided:u.side===Wt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ge&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&u.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function w(u){let b=[];if(u.shaderID?b.push(u.shaderID):(b.push(u.customVertexShaderID),b.push(u.customFragmentShaderID)),u.defines!==void 0)for(let E in u.defines)b.push(E),b.push(u.defines[E]);return u.isRawShaderMaterial===!1&&(_(b,u),m(b,u)),b.push(u.customProgramCacheKey),b.join()}function _(u,b){u.push(b.precision),u.push(b.outputColorSpace),u.push(b.envMapMode),u.push(b.envMapPMREM),u.push(b.envMapMaxLod),u.push(b.envMapSize),u.push(b.mapUv),u.push(b.alphaMapUv),u.push(b.lightMapUv),u.push(b.aoMapUv),u.push(b.bumpMapUv),u.push(b.normalMapUv),u.push(b.displacementMapUv),u.push(b.emissiveMapUv),u.push(b.metalnessMapUv),u.push(b.roughnessMapUv),u.push(b.anisotropyMapUv),u.push(b.clearcoatMapUv),u.push(b.clearcoatNormalMapUv),u.push(b.clearcoatRoughnessMapUv),u.push(b.diffuseRoughnessMapUv),u.push(b.iridescenceMapUv),u.push(b.iridescenceThicknessMapUv),u.push(b.sheenColorMapUv),u.push(b.sheenRoughnessMapUv),u.push(b.specularMapUv),u.push(b.specularColorMapUv),u.push(b.specularIntensityMapUv),u.push(b.transmissionMapUv),u.push(b.thicknessMapUv),u.push(b.combine),u.push(b.fogExp2),u.push(b.sizeAttenuation),u.push(b.morphTargetsCount),u.push(b.numSunLights),u.push(b.numDirLights),u.push(b.numPointLights),u.push(b.numSpotLights),u.push(b.numSpotLightMaps),u.push(b.numHemiLights),u.push(b.numRectAreaLights),u.push(b.numSunLightShadows),u.push(b.numDirLightShadows),u.push(b.numPointLightShadows),u.push(b.numSpotLightShadows),u.push(b.numSpotLightShadowsWithMaps),u.push(b.numLightProbeGrids),u.push(b.shadowMapType),u.push(b.toneMapping),u.push(b.numClippingPlanes),u.push(b.numClipIntersection),u.push(b.depthPacking)}function m(u,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function y(u){let b=f[u.type],E;if(b){let S=Pn[b];E=Dh.clone(S.uniforms)}else E=u.uniforms;return E}function R(u,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new V_(i,b,u,s),o.push(E),h.set(b,E)),E}function A(u){if(--u.usedTimes===0){let b=o.indexOf(u);o[b]=o[o.length-1],o.pop(),h.delete(u.cacheKey),u.destroy()}}function C(u){l.remove(u)}function g(){l.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:o,dispose:g}}function X_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,x,w,_,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:x,materialVariant:a(f),groupOrder:w,renderOrder:f.renderOrder,z:_,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=x,y.materialVariant=a(f),y.groupOrder=w,y.renderOrder=f.renderOrder,y.z=_,y.group=m),e++,y}function c(f,d,x,w,_,m,y){y.reversedDepth===!0&&(_=-_);let R=l(f,d,x,w,_,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function o(f,d,x,w,_,m){let y=l(f,d,x,w,_,m);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||q_),n.length>1&&n.sort(d||Qh),s.length>1&&s.sort(d||Qh)}function p(){for(let f=e,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:p,sort:h}}function Y_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new eu,i.set(n,[a])):s>=r.length?(a=new eu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Xe};break;case"SpotLight":t={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var J_=0;function K_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j_(i){let e=new $_,t=Z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new dt,a=new dt;function l(o){let h=0,p=0,f=0,d=0,x=0,w=0,_=0,m=0,y=0,R=0,A=0,C=0,g=0,u=0,b=0,E=0;o.sort(K_);for(let I=0,N=o.length;I<N;I++){let P=o[I],F=P.color,O=P.intensity,q=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ii?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*O,p+=F.g*O,f+=F.b*O;else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[x]=W,n.sunShadowMap[x]=B;let le=k.getViewportCount();for(let de=0;de<le;de++)n.sunShadowMatrix[w+de]=k.getMatrix(de),n.sunShadowCascade[w+de]=k._cascadeData[de];w+=le,x++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.directionalShadow[_]=W,n.directionalShadowMap[_]=B,n.directionalShadowMatrix[_]=P.shadow.matrix,C++}n.directional[_]=Y,_++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(F).multiplyScalar(O),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[y]=Y;let k=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,k.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[y]=k.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=B,u++}y++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(F).multiplyScalar(O),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=Y,R++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let k=P.shadow,W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=P.shadow.matrix,g++}n.point[m]=Y,m++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(O),Y.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[A]=Y,A++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let S=n.hash;(S.sunLength!==d||S.directionalLength!==_||S.pointLength!==m||S.spotLength!==y||S.rectAreaLength!==R||S.hemiLength!==A||S.numSunShadows!==x||S.numDirectionalShadows!==C||S.numPointShadows!==g||S.numSpotShadows!==u||S.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=_,n.spot.length=y,n.rectArea.length=R,n.point.length=m,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=g,n.pointShadowMap.length=g,n.pointShadowMatrix.length=g,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,S.sunLength=d,S.directionalLength=_,S.pointLength=m,S.spotLength=y,S.rectAreaLength=R,S.hemiLength=A,S.numSunShadows=x,S.numDirectionalShadows=C,S.numPointShadows=g,S.numSpotShadows=u,S.numSpotMaps=b,n.version=J_++)}function c(o,h){let p=0,f=0,d=0,x=0,w=0,_=0,m=h.matrixWorldInverse;for(let y=0,R=o.length;y<R;y++){let A=o[y];if(A.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),p++}else if(A.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(A.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(A.isRectAreaLight){let C=n.rectArea[w];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),w++}else if(A.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let C=n.hemi[_];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:n}}function tu(i){let e=new j_(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function l(p){n.push(p)}function c(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function o(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Q_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new tu(i),e.set(s,[l])):r>=a.length?(l=new tu(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`,ng=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ig=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],nu=new dt,nr=new H,Dl=new H;function sg(i,e,t){let n=new Kn,s=new qe,r=new qe,a=new mt,l=new oa,c=new la,o={},h=t.maxTextureSize,p={[ti]:Wt,[Wt]:ti,[En]:En},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:eg,fragmentShader:tg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new jt;x.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new wt(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xi;let m=this.type;this.render=function(g,u,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||g.length===0)return;this.type===Zc&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xi);let E=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(vi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&u.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=g.length;F<O;F++){let q=g[F],B=q.shadow;if(B===void 0){We("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===as){if(q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Kt(s.x,s.y,{format:ii,type:_n,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new zn(s.x,s.y,en),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=Mn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ut,B.map.depthTexture.magFilter=ut}else q.isPointLight?(B.map=new sr(s.x),B.map.depthTexture=new Fs(s.x,mn)):(B.map=new Kt(s.x,s.y),B.map.depthTexture=new zn(s.x,s.y,mn)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=Mn,this.type===xi?(B.map.depthTexture.compareFunction=k?wl:Sl,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ut,B.map.depthTexture.magFilter=ut);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,b);let le=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let de=0;de<W;de++){let Ee=B.getCamera(de);if(q.isPointLight){let Z=B.camera,re=B.matrix,ae=q.distance||Z.far;ae!==Z.far&&(Z.far=ae,Z.updateProjectionMatrix()),nr.setFromMatrixPosition(q.matrixWorld),Z.position.copy(nr),Dl.copy(Z.position),Dl.add(ng[de]),Z.up.copy(ig[de]),Z.lookAt(Dl),Z.updateMatrixWorld(),re.makeTranslation(-nr.x,-nr.y,-nr.z),nu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(nu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,de),i.clear();else{de===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(de);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=B.getFrustum(de),A(u,b,Ee,q,le,this.type)}B.isPointLightShadow!==!0&&this.type===as&&y(B,b),B.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(E,S,I)};function y(g,u){let b=e.update(w);f.defines.VSM_SAMPLES!==g.blurSamples&&(f.defines.VSM_SAMPLES=g.blurSamples,d.defines.VSM_SAMPLES=g.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),g.mapPass===null?g.mapPass=new Kt(s.x,s.y,{format:ii,type:_n}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),f.uniforms.shadow_pass.value=g.map.depthTexture,f.uniforms.resolution.value.set(g.map.width,g.map.height),f.uniforms.radius.value=g.radius,i.setRenderTarget(g.mapPass),i.clear(),i.renderBufferDirect(u,null,b,f,w,null),d.uniforms.shadow_pass.value=g.mapPass.texture,d.uniforms.resolution.value.set(g.map.width,g.map.height),d.uniforms.radius.value=g.radius,i.setRenderTarget(g.map),i.clear(),i.renderBufferDirect(u,null,b,d,w,null)}function R(g,u,b,E){let S=null,I=b.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(I!==void 0)S=I;else if(S=b.isPointLight===!0?c:l,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let N=S.uuid,P=u.uuid,F=o[N];F===void 0&&(F={},o[N]=F);let O=F[P];O===void 0&&(O=S.clone(),F[P]=O,u.addEventListener("dispose",C)),S=O}if(S.visible=u.visible,S.wireframe=u.wireframe,E===as?S.side=u.shadowSide!==null?u.shadowSide:u.side:S.side=u.shadowSide!==null?u.shadowSide:p[u.side],S.alphaMap=u.alphaMap,S.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,S.map=u.map,S.clipShadows=u.clipShadows,S.clippingPlanes=u.clippingPlanes,S.clipIntersection=u.clipIntersection,S.displacementMap=u.displacementMap,S.displacementScale=u.displacementScale,S.displacementBias=u.displacementBias,S.wireframeLinewidth=u.wireframeLinewidth,S.linewidth=u.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=b}return S}function A(g,u,b,E,S,I){if(g.visible===!1)return;if(g.layers.test(S)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&I===as)&&(!g.frustumCulled||g.intersectsFrustum(n))){g.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,g.matrixWorld);let F=e.update(g),O=g.material;if(Array.isArray(O)){let q=F.groups;for(let B=0,Y=q.length;B<Y;B++){let k=q[B],W=O[k.materialIndex];if(W&&W.visible){let le=R(g,W,E,I);g.onBeforeShadow(i,g,u,b,F,le,k),i.renderBufferDirect(b,null,F,le,g,k),g.onAfterShadow(i,g,u,b,F,le,k)}}}else if(O.visible){let q=R(g,O,E,I);g.onBeforeShadow(i,g,u,b,F,q,null),i.renderBufferDirect(b,null,F,q,g,null),g.onAfterShadow(i,g,u,b,F,q,null)}}let P=g.children;for(let F=0,O=P.length;F<O;F++)A(P[F],u,b,E,S,I)}function C(g){g.target.removeEventListener("dispose",C);for(let b in o){let E=o[b],S=g.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function rg(i,e){function t(){let L=!1,j=new mt,ie=null,he=new mt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!L&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){L=ge},setClear:function(ge,ve,Ge,se,Ze){Ze===!0&&(ge*=se,ve*=se,Ge*=se),j.set(ge,ve,Ge,se),he.equals(j)===!1&&(i.clearColor(ge,ve,Ge,se),he.copy(j))},reset:function(){L=!1,ie=null,he.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,ie=null,he=null,ge=null;return{setReversed:function(ve){if(j!==ve){let Ge=e.get("EXT_clip_control");ve?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),j=ve;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return j},setTest:function(ve){ve?Q(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ve){ie!==ve&&!L&&(i.depthMask(ve),ie=ve)},setFunc:function(ve){if(j&&(ve=Rh[ve]),he!==ve){switch(ve){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Zr:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ve}},setLocked:function(ve){L=ve},setClear:function(ve){ge!==ve&&(ge=ve,j&&(ve=1-ve),i.clearDepth(ve))},reset:function(){L=!1,ie=null,he=null,ge=null,j=!1}}}function s(){let L=!1,j=null,ie=null,he=null,ge=null,ve=null,Ge=null,se=null,Ze=null;return{setTest:function(Ne){L||(Ne?Q(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ne){j!==Ne&&!L&&(i.stencilMask(Ne),j=Ne)},setFunc:function(Ne,be,Je){(ie!==Ne||he!==be||ge!==Je)&&(i.stencilFunc(Ne,be,Je),ie=Ne,he=be,ge=Je)},setOp:function(Ne,be,Je){(ve!==Ne||Ge!==be||se!==Je)&&(i.stencilOp(Ne,be,Je),ve=Ne,Ge=be,se=Je)},setLocked:function(Ne){L=Ne},setClear:function(Ne){Ze!==Ne&&(i.clearStencil(Ne),Ze=Ne)},reset:function(){L=!1,j=null,ie=null,he=null,ge=null,ve=null,Ge=null,se=null,Ze=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},p={},f={},d=new WeakMap,x=[],w=null,_=!1,m=null,y=null,R=null,A=null,C=null,g=null,u=null,b=new Xe(0,0,0),E=0,S=!1,I=null,N=null,P=null,F=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=Y>=2);let W=null,le={},de=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Z=new mt().fromArray(de),re=new mt().fromArray(Ee);function ae(L,j,ie,he){let ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(L,ve),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ie;Ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(j+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}let G={};G[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Q(i.DEPTH_TEST),a.setFunc(qi),Qe(!1),Ue(il),Q(i.CULL_FACE),Be(vi);function Q(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function oe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function we(L,j){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[L]===j?!1:(i.bindFramebuffer(L,j),f[L]=j,!0)}function ne(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function De(L,j){let ie=x,he=!1;if(L){ie=d.get(j),ie===void 0&&(ie=[],d.set(j,ie));let ge=L.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ge=ge.length;ve<Ge;ve++)ie[ve]=i.COLOR_ATTACHMENT0+ve;ie.length=ge.length,he=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,he=!0);he&&i.drawBuffers(ie)}function Ae(L){return w!==L?(i.useProgram(L),w=L,!0):!1}let Oe={[bi]:i.FUNC_ADD,[Kc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};Oe[Qc]=i.MIN,Oe[eh]=i.MAX;let rt={[th]:i.ZERO,[nh]:i.ONE,[ih]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[ch]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[rh]:i.DST_ALPHA,[sh]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[ah]:i.ONE_MINUS_DST_ALPHA,[hh]:i.CONSTANT_COLOR,[uh]:i.ONE_MINUS_CONSTANT_COLOR,[dh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(L,j,ie,he,ge,ve,Ge,se,Ze,Ne){if(L===vi){_===!0&&(oe(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),L!==Jc){if(L!==m||Ne!==S){if((y!==bi||C!==bi)&&(i.blendEquation(i.FUNC_ADD),y=bi,C=bi),Ne)switch(L){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",L);break}else switch(L){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",L);break}R=null,A=null,g=null,u=null,b.set(0,0,0),E=0,m=L,S=Ne}return}ge=ge||j,ve=ve||ie,Ge=Ge||he,(j!==y||ge!==C)&&(i.blendEquationSeparate(Oe[j],Oe[ge]),y=j,C=ge),(ie!==R||he!==A||ve!==g||Ge!==u)&&(i.blendFuncSeparate(rt[ie],rt[he],rt[ve],rt[Ge]),R=ie,A=he,g=ve,u=Ge),(se.equals(b)===!1||Ze!==E)&&(i.blendColor(se.r,se.g,se.b,Ze),b.copy(se),E=Ze),m=L,S=!1}function at(L,j){L.side===En?oe(i.CULL_FACE):Q(i.CULL_FACE);let ie=L.side===Wt;j&&(ie=!ie),Qe(ie),L.blending===os&&L.transparent===!1?Be(vi):Be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;l.setTest(he),he&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Te(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Ue(L){L!==Yc?(Q(i.CULL_FACE),L!==N&&(L===il?i.cullFace(i.BACK):L===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),N=L}function ye(L){L!==P&&(B&&i.lineWidth(L),P=L)}function Te(L,j,ie){L?(Q(i.POLYGON_OFFSET_FILL),(F!==j||O!==ie)&&(F=j,O=ie,a.getReversed()&&(j=-j,ie=-ie),i.polygonOffset(j,ie))):oe(i.POLYGON_OFFSET_FILL)}function Ve(L){L?Q(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+q-1),W!==L&&(i.activeTexture(L),W=L)}function D(L,j,ie){ie===void 0&&(W===null?ie=i.TEXTURE0+q-1:ie=W);let he=le[ie];he===void 0&&(he={type:void 0,texture:void 0},le[ie]=he),(he.type!==L||he.texture!==j)&&(W!==ie&&(i.activeTexture(ie),W=ie),i.bindTexture(L,j||G[L]),he.type=L,he.texture=j)}function je(){let L=le[W];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function ce(){try{i.texSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function ot(){try{i.texSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function T(){try{i.texStorage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function z(){try{i.texImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function ee(L){return p[L]!==void 0?p[L]:i.getParameter(L)}function ue(L,j){p[L]!==j&&(i.pixelStorei(L,j),p[L]=j)}function fe(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function K(L){re.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),re.copy(L))}function J(L,j){let ie=o.get(j);ie===void 0&&(ie=new WeakMap,o.set(j,ie));let he=ie.get(L);he===void 0&&(he=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,he,he),ie.set(L,he))}function pe(L,j,ie){let ge=o.get(j).get(L);c[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),c[ge]=ie)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},W=null,le={},f={},c={},d=new WeakMap,x=[],w=null,_=!1,m=null,y=null,R=null,A=null,C=null,g=null,u=null,b=new Xe(0,0,0),E=0,S=!1,I=null,N=null,P=null,F=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Q,disable:oe,bindFramebuffer:we,getBoundFramebuffer:ne,drawBuffers:De,useProgram:Ae,setBlending:Be,setMaterial:at,setFlipSided:Qe,setCullFace:Ue,setLineWidth:ye,setPolygonOffset:Te,setScissorTest:Ve,activeTexture:xe,bindTexture:D,unbindTexture:je,compressedTexImage2D:$e,compressedTexImage3D:et,texImage2D:z,texImage3D:te,pixelStorei:ue,getParameter:ee,updateUBOMapping:J,uniformBlockBinding:pe,texStorage2D:T,texStorage3D:v,texSubImage2D:ce,texSubImage3D:ot,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Pe,scissor:fe,viewport:K,reset:Re}}function ag(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new qe,h=new WeakMap,p=new Set,f,d=new WeakMap,x=new Set,w=new FinalizationRegistry(T=>x.delete(T)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return _?new OffscreenCanvas(T,v):$i("canvas")}function y(T,v,z){let te=1,ee=Pe(T);if((ee.width>z||ee.height>z)&&(te=z/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ue=Math.floor(te*ee.width),fe=Math.floor(te*ee.height);f===void 0&&(f=m(ue,fe));let K=v?m(ue,fe):f;return K.width=ue,K.height=fe,K.getContext("2d").drawImage(T,0,0,ue,fe),We("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+fe+")."),K}else return"data"in T&&We("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function R(T){return T.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(T,v,z,te,ee,ue=!1){if(T!==null){if(i[T]!==void 0)return i[T];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),z===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),v===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),z===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),z===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){let J=ue?Ts:it.getTransfer(ee);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=J===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),z===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function u(T,v){let z;return T?v===null||v===mn||v===yi?z=i.DEPTH24_STENCIL8:v===en?z=i.DEPTH32F_STENCIL8:v===ls&&(z=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mn||v===yi?z=i.DEPTH_COMPONENT24:v===en?z=i.DEPTH_COMPONENT32F:v===ls&&(z=i.DEPTH_COMPONENT16),z}function b(T,v){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==ut&&T.minFilter!==Ht?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function E(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),w.register(T,v,v)}function S(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),w.unregister(v))}function I(T){P(T.target)}function N(T){F(T.target)}function P(T){T.removeEventListener("dispose",I),S(T),q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&p.delete(T)}function F(T){T.removeEventListener("dispose",N),S(T),Y(T)}function O(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):P(v))}x.clear(),p.clear()}function q(T){let v=n.get(T);if(v.__webglInit===void 0)return;let z=T.source,te=d.get(z);if(te){let ee=te[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(T),Object.keys(te).length===0&&d.delete(z)}n.remove(T)}function B(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let z=T.source,te=d.get(z);delete te[v.__cacheKey],a.memory.textures--}function Y(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T&&P(z),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let ue=0;ue<v.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(v.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[ee]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=T.textures;for(let ee=0,ue=te.length;ee<ue;ee++){let fe=n.get(te[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[ee])}n.remove(T)}let k=0;function W(){k=0}function le(){return k}function de(T){k=T}function Ee(){let T=k;return T>=s.maxTextures&&We("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function Z(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){let z=n.get(T);if(T.isVideoTexture&&ot(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let te=T.image;if(te===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function ae(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Be(z,T,v);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function G(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Be(z,T,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function Q(T,v){let z=n.get(T);if(T.version>0&&z.__version!==T.version){at(z,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let oe={[Zn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},we={[ut]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[_l]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[_h]:i.LINEAR_MIPMAP_NEAREST,[qt]:i.LINEAR_MIPMAP_LINEAR},ne={[bh]:i.NEVER,[Tl]:i.ALWAYS,[yh]:i.LESS,[Sl]:i.LEQUAL,[Mh]:i.EQUAL,[wl]:i.GEQUAL,[Sh]:i.GREATER,[wh]:i.NOTEQUAL};function De(T,v){let z=v.magFilter,te=v.minFilter;if(v.type===en&&v.format!==Mn&&v.format!==Cn&&e.has("OES_texture_float_linear")===!1&&((z!==ut||te!==ut&&te!==ya)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ut,te=te!==ut&&te!==Ht&&v.mipmaps.length>0?ya:ut),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,we[z]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,we[te]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ut||v.minFilter!==_l&&v.minFilter!==qt||v.type===en&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ae(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",I),E(v));let te=v.source,ee=d.get(te);ee===void 0&&(ee={},d.set(te,ee));let ue=Z(v);if(ue!==T.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[ue].usedTimes++;let fe=ee[T.__cacheKey];fe!==void 0&&(ee[T.__cacheKey].usedTimes--,fe.usedTimes===0&&B(v)),T.__cacheKey=ue,T.__webglTexture=ee[ue].texture}return z}function Oe(T,v,z){return Math.floor(Math.floor(T/z)/v)}function rt(T,v,z,te){let ue=T.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,te,v.data);else{ue.sort((Re,L)=>Re.start-L.start);let fe=0;for(let Re=1;Re<ue.length;Re++){let L=ue[fe],j=ue[Re],ie=L.start+L.count,he=Oe(j.start,v.width,4),ge=Oe(L.start,v.width,4);j.start<=ie+1&&he===ge&&Oe(j.start+j.count-1,v.width,4)===he?L.count=Math.max(L.count,j.start+j.count-L.start):(++fe,ue[fe]=j)}ue.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Re=0,L=ue.length;Re<L;Re++){let j=ue[Re],ie=Math.floor(j.start/4),he=Math.ceil(j.count/4),ge=ie%v.width,ve=Math.floor(ie/v.width),Ge=he,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,ge,ve,Ge,se,z,te,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Be(T,v,z){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);let ee=Ae(T,v),ue=v.source;t.bindTexture(te,T.__webglTexture,i.TEXTURE0+z);let fe=n.get(ue);if(ue.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=it.getPrimaries(it.workingColorSpace),Ze=v.colorSpace===Hn?null:it.getPrimaries(v.colorSpace),Ne=v.colorSpace===Hn||se===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=Fe(v,J);let pe=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),L=g(v.internalFormat,pe,Re,v.normalized,v.colorSpace,v.isVideoTexture);De(te,v);let j,ie=v.mipmaps,he=v.isVideoTexture!==!0,ge=fe.__version===void 0||ee===!0,ve=ue.dataReady,Ge=b(v,J);if(v.isDepthTexture)L=u(v.format===Cn,v.type),ge&&(he?t.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,pe,Re,null));else if(v.isDataTexture)if(ie.length>0){he&&ge&&t.texStorage2D(i.TEXTURE_2D,Ge,L,ie[0].width,ie[0].height);for(let se=0,Ze=ie.length;se<Ze;se++)j=ie[se],he?ve&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,pe,Re,j.data):t.texImage2D(i.TEXTURE_2D,se,L,j.width,j.height,0,pe,Re,j.data);v.generateMipmaps=!1}else he?(ge&&t.texStorage2D(i.TEXTURE_2D,Ge,L,J.width,J.height),ve&&rt(v,J,pe,Re)):t.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,pe,Re,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,L,ie[0].width,ie[0].height,J.depth);for(let se=0,Ze=ie.length;se<Ze;se++)if(j=ie[se],v.format!==Xt)if(pe!==null)if(he){if(ve)if(v.layerUpdates.size>0){let Ne=Pl(j.width,j.height,v.format,v.type);for(let be of v.layerUpdates){let Je=j.data.subarray(be*Ne/j.data.BYTES_PER_ELEMENT,(be+1)*Ne/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,be,j.width,j.height,1,pe,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,J.depth,pe,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,L,j.width,j.height,J.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,J.depth,pe,Re,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,L,j.width,j.height,J.depth,0,pe,Re,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{he&&ge&&t.texStorage2D(i.TEXTURE_2D,Ge,L,ie[0].width,ie[0].height);for(let se=0,Ze=ie.length;se<Ze;se++)j=ie[se],v.format!==Xt?pe!==null?he?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,pe,j.data):t.compressedTexImage2D(i.TEXTURE_2D,se,L,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ve&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,pe,Re,j.data):t.texImage2D(i.TEXTURE_2D,se,L,j.width,j.height,0,pe,Re,j.data)}else if(v.isDataArrayTexture)if(he){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,L,J.width,J.height,J.depth),ve)if(v.layerUpdates.size>0){let se=Pl(J.width,J.height,v.format,v.type);for(let Ze of v.layerUpdates){let Ne=J.data.subarray(Ze*se/J.data.BYTES_PER_ELEMENT,(Ze+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,J.width,J.height,1,pe,Re,Ne)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,Re,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,pe,Re,J.data);else if(v.isData3DTexture)he?(ge&&t.texStorage3D(i.TEXTURE_3D,Ge,L,J.width,J.height,J.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,Re,J.data)):t.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,pe,Re,J.data);else if(v.isFramebufferTexture){if(ge)if(he)t.texStorage2D(i.TEXTURE_2D,Ge,L,J.width,J.height);else{let se=J.width,Ze=J.height;for(let Ne=0;Ne<Ge;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,L,se,Ze,0,pe,Re,null),se>>=1,Ze>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==se){se.appendChild(J),p.add(v),se.onpaint=Je=>{let yt=Je.changedElements;for(let an of p)yt.includes(an.image)&&(an.needsUpdate=!0)},se.requestPaint();return}let Ze;try{Ze=se.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;se.requestPaint();return}let Ne=Math.ceil(Ze.width),be=Math.ceil(Ze.height);if(Ne===0||be===0)return;(ge||T.__width!==Ne||T.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,be,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ne,T.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ne,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(he&&ge){let se=Pe(ie[0]);t.texStorage2D(i.TEXTURE_2D,Ge,L,se.width,se.height)}for(let se=0,Ze=ie.length;se<Ze;se++)j=ie[se],he?ve&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,pe,Re,j):t.texImage2D(i.TEXTURE_2D,se,L,pe,Re,j);v.generateMipmaps=!1}else if(he){if(ge){let se=Pe(J);t.texStorage2D(i.TEXTURE_2D,Ge,L,se.width,se.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Re,J)}else t.texImage2D(i.TEXTURE_2D,0,L,pe,Re,J);R(v)&&v.mipmapsAutoUpdate===!0&&A(te),fe.__version=ue.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function at(T,v,z){if(v.image.length!==6)return;let te=Ae(T,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let ue=n.get(ee);if(ee.version!==ue.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let fe=it.getPrimaries(it.workingColorSpace),K=v.colorSpace===Hn?null:it.getPrimaries(v.colorSpace),J=v.colorSpace===Hn||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,L=[];for(let be=0;be<6;be++)!pe&&!Re?L[be]=y(v.image[be],!0,s.maxCubemapSize):L[be]=Re?v.image[be].image:v.image[be],L[be]=Fe(v,L[be]);let j=L[0],ie=r.convert(v.format,v.colorSpace),he=r.convert(v.type),ge=g(v.internalFormat,ie,he,v.normalized,v.colorSpace),ve=v.isVideoTexture!==!0,Ge=ue.__version===void 0||te===!0,se=ee.dataReady,Ze=b(v,j);De(i.TEXTURE_CUBE_MAP,v);let Ne;if(v.isDepthTexture){if(ge=u(v.format===Cn,v.type),Ge)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,j.width,j.height,0,ie,he,null)}else if(pe){ve&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ge,j.width,j.height);for(let be=0;be<6;be++){Ne=L[be].mipmaps;for(let Je=0;Je<Ne.length;Je++){let yt=Ne[Je];v.format!==Xt?ie!==null?ve?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,yt.width,yt.height,ie,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,ge,yt.width,yt.height,0,yt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,0,0,yt.width,yt.height,ie,he,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je,ge,yt.width,yt.height,0,ie,he,yt.data)}}}else{if(Ne=v.mipmaps,ve&&Ge){Ne.length>0&&Ze++;let be=Pe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ge,be.width,be.height)}for(let be=0;be<6;be++)if(Re){ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,L[be].width,L[be].height,ie,he,L[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,L[be].width,L[be].height,0,ie,he,L[be].data);for(let Je=0;Je<Ne.length;Je++){let an=Ne[Je].image[be].image;ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,an.width,an.height,ie,he,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,ge,an.width,an.height,0,ie,he,an.data)}}else{ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie,he,L[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,ie,he,L[be]);for(let Je=0;Je<Ne.length;Je++){let yt=Ne[Je];ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,0,0,ie,he,yt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Je+1,ge,ie,he,yt.image[be])}}}R(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Qe(T,v,z,te,ee,ue){let fe=r.convert(z.format,z.colorSpace),K=r.convert(z.type),J=g(z.internalFormat,fe,K,z.normalized,z.colorSpace),pe=n.get(v),Re=n.get(z);if(Re.__renderTarget=v,!pe.__hasExternalTextures){let L=Math.max(1,v.width>>ue),j=Math.max(1,v.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,J,L,j,v.depth,0,fe,K,null):t.texImage2D(ee,ue,J,L,j,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ce(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,Re.__webglTexture,0,et(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,Re.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(T,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let te=v.depthTexture,ee=te&&te.isDepthTexture?te.type:null,ue=u(v.stencilBuffer,ee),fe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(v),ue,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,T)}else{let te=v.textures;for(let ee=0;ee<te.length;ee++){let ue=te[ee],fe=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),J=g(ue.internalFormat,fe,K,ue.normalized,ue.colorSpace);ce(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(v),J,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(T,v,z){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(v.depthTexture);ee.__renderTarget=v;let ue=te?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),te?Q(v.depthTexture,0):re(v.depthTexture,0);let fe=ee.__webglTexture,K=et(v),J=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pe=v.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mn)ce(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,fe,0);else if(v.depthTexture.format===Cn)ce(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(T){let v=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=te}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)ye(v.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?ye(v.__webglFramebuffer[0],T,0):ye(v.__webglFramebuffer,T,0);else if(z){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),Ue(v.__webglDepthbuffer[te],T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ue(v.__webglDepthbuffer,T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(T,v,z){let te=n.get(T);v!==void 0&&Qe(te.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Te(T)}function xe(T){let v=T.texture,z=n.get(T),te=n.get(v);T.addEventListener("dispose",N),E(T);let ee=T.textures,ue=T.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[K][J]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,J=ee.length;K<J;K++){let pe=n.get(ee[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ce(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let J=ee[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let pe=r.convert(J.format,J.colorSpace),Re=r.convert(J.type),L=g(J.internalFormat,pe,Re,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),j=et(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),De(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Qe(z.__webglFramebuffer[K][J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Qe(z.__webglFramebuffer[K],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,J=ee.length;K<J;K++){let pe=ee[K],Re=n.get(pe),L=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Re.__webglTexture),De(L,pe),Qe(z.__webglFramebuffer,T,pe,i.COLOR_ATTACHMENT0+K,L,0),R(pe)&&A(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),De(K,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Qe(z.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,K,J);else Qe(z.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,K,0);R(v)?A(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Te(T)}function D(T){let v=T.textures;for(let z=0,te=v.length;z<te;z++){let ee=v[z];if(R(ee)&&ee.mipmapsAutoUpdate===!0){let ue=C(T),fe=n.get(ee).__webglTexture;t.bindTexture(ue,fe),A(ue),t.unbindTexture()}}}let je=[];function $e(T){if(T.samples>0){if(ce(T)===!1){let v=T.textures,z=T.width,te=T.height,ee=i.COLOR_BUFFER_BIT,ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(T),K=v.length>1;if(K)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let Re=n.get(v[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,ee,i.NEAREST),c===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&je.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let Re=n.get(v[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function et(T){return Math.min(s.maxSamples,T.samples)}function ce(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ot(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Fe(T,v){let z=T.colorSpace,te=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ws&&z!==Hn&&(it.getTransfer(z)===ht?(te!==Xt||ee!==Nt)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",z)),v}function Pe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(o.width=T.naturalWidth||T.width,o.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(o.width=T.displayWidth,o.height=T.displayHeight):(o.width=T.width,o.height=T.height),o}this.allocateTextureUnit=Ee,this.resetTextureUnits=W,this.getTextureUnits=le,this.setTextureUnits=de,this.setTexture2D=re,this.setTexture2DArray=ae,this.setTexture3D=G,this.setTextureCube=Q,this.rebindTextures=Ve,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=ce,this.dispose=O}function og(i,e){function t(n,s=Hn){let r,a=it.getTransfer(s);if(n===Nt)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===xl)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===Xt)return i.RGBA;if(n===Mn)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===Ta)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===Js||n===Ks||n===js||n===Qs)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Ia||n===Pa||n===La)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===er||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Na)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===eo||n===to)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===tr||n===so)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,p=null,f=null,d=null,x=null,w=typeof XRWebGLBinding<"u",_=new Vl,m={},y=t.getContextAttributes(),R=null,A=null,C=[],g=[],u=new qe,b=null,E=null,S=new zt;S.viewport=new mt;let I=new zt;I.viewport=new mt;let N=[S,I],P=new ba,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=C[Z];return re===void 0&&(re=new ji,C[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=C[Z];return re===void 0&&(re=new ji,C[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=C[Z];return re===void 0&&(re=new ji,C[Z]=re),re.getHandSpace()};function q(Z){let re=g.indexOf(Z.inputSource);if(re===-1)return;let ae=C[re];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,o||a),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<C.length;Z++){let re=g[Z];re!==null&&(g[Z]=null,C[Z].disconnect(re))}F=null,O=null,_.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(R),d=null,f=null,p=null,s=null,A=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(u.width,u.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(u),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,G=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Cn:Mn,G=y.stencil?yi:mn);let oe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Kt(f.textureWidth,f.textureHeight,{format:Xt,type:Nt,depthTexture:new zn(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Kt(d.framebufferWidth,d.framebufferHeight,{format:Xt,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(Z){for(let re=0;re<Z.removed.length;re++){let ae=Z.removed[re],G=g.indexOf(ae);G>=0&&(g[G]=null,C[G].disconnect(ae))}for(let re=0;re<Z.added.length;re++){let ae=Z.added[re],G=g.indexOf(ae);if(G===-1){for(let oe=0;oe<C.length;oe++)if(oe>=g.length){g.push(ae),G=oe;break}else if(g[oe]===null){g[oe]=ae,G=oe;break}if(G===-1)break}let Q=C[G];Q&&Q.connect(ae)}}function k(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let re=Z.near,ae=Z.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(ae=_.depthFar)),P.near=I.near=S.near=re,P.far=I.far=S.far=ae,(F!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,O=P.far),P.layers.mask=Z.layers.mask|6,S.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let G=Z.parent,Q=P.cameras;k(P,G);for(let oe=0;oe<Q.length;oe++)k(Q[oe],G);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,P,G)};function W(Z,re,ae){ae===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ea*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let le=null;function de(Z,re){if(h=re.getViewerPose(o||a),x=re,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let G=!1;ae.length!==P.cameras.length&&(P.cameras.length=0,G=!0);for(let ne=0;ne<ae.length;ne++){let De=ae[ne],Ae=null;if(d!==null)Ae=d.getViewport(De);else{let rt=p.getViewSubImage(f,De);Ae=rt.viewport,ne===0&&(e.setRenderTargetTextures(A,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(A))}let Oe=N[ne];Oe===void 0&&(Oe=new zt,Oe.layers.enable(ne),Oe.viewport=new mt,N[ne]=Oe),Oe.matrix.fromArray(De.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(De.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ne===0&&(P.matrix.copy(Oe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),G===!0&&P.cameras.push(Oe)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){p=n.getBinding();let ne=p.getDepthInformation(ae[0]);ne&&ne.isValid&&ne.texture&&_.init(ne,s.renderState)}if(Q&&Q.includes("camera-access")&&w){e.state.unbindTexture(),p=n.getBinding();for(let ne=0;ne<ae.length;ne++){let De=ae[ne].camera;if(De){let Ae=m[De];Ae||(Ae=new Os,m[De]=Ae);let Oe=p.getCameraImage(De);Ae.sourceTexture=Oe}}}}for(let ae=0;ae<C.length;ae++){let G=g[ae],Q=C[ae];G!==null&&Q!==void 0&&Q.update(G,re,o||a)}le&&le(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),x=null}let Ee=new iu;Ee.setAnimationLoop(de),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},hg=new dt,fu=new Ye;fu.set(-1,0,0,0,1,0,0,0,1);function ug(i,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,Rl(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,y,R,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),p(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),f(_,m),m.isMeshPhysicalMaterial&&d(_,m,A)):m.isMeshMatcapMaterial?(r(_,m),x(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),w(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&l(_,m)):m.isPointsMaterial?c(_,m,y,R):m.isSpriteMaterial?o(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Wt&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Wt&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let y=e.get(m),R=y.envMap,A=y.envMapRotation;R&&(_.envMap.value=R,_.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(fu),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function l(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function c(_,m,y,R){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*y,_.scale.value=R*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function p(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function f(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function d(_,m,y){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,m){m.matcap&&(_.matcap.value=m.matcap)}function w(_,m){let y=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dg(i,e,t,n){let s={},r={};function a(y,R){let A=R.program;n.uniformBlockBinding(y,A,s[y.id])}function l(y,R){let A=s[y.id];A===void 0&&(x(y),A=c(y),s[y.id]=A,y.addEventListener("dispose",_));let C=R.program;n.updateUBOMapping(y,C);let g=e.render.frame;r[y.id]!==g&&(o(y),r[y.id]=g)}function c(y){let R=i.createBuffer(),A=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function o(y){let R=s[y.id],A=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let g=0,u=A.length;g<u;g++){let b=A[g];if(Array.isArray(b))for(let E=0,S=b.length;E<S;E++)h(b[E],g,E,C);else h(b,g,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,A,C){if(f(y,R,A,C)===!0){let g=y.__offset,u=y.value;if(Array.isArray(u)){let b=0;for(let E=0;E<u.length;E++){let S=u[E],I=w(S,!0);p(S,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,y.__data)}}function p(y,R,A){typeof y=="number"||typeof y=="boolean"?R[A]=y:y.isMatrix3?(R[A]=y.elements[0],R[A+1]=y.elements[1],R[A+2]=y.elements[2],R[A+3]=0,R[A+4]=y.elements[3],R[A+5]=y.elements[4],R[A+6]=y.elements[5],R[A+7]=0,R[A+8]=y.elements[6],R[A+9]=y.elements[7],R[A+10]=y.elements[8],R[A+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-A),A):y.toArray(R,A)}function f(y,R,A,C){let g=y.value,u=R+"_"+A;if(Array.isArray(g)){C[u]===void 0&&(C[u]=[]);let b=C[u],E=!1;for(let S=0;S<g.length;S++)d(g[S],b,S)===!0&&(E=!0);return E}return d(g,C,u)}function d(y,R,A){if(R[A]===void 0)return typeof y=="number"||typeof y=="boolean"?R[A]=y:ArrayBuffer.isView(y)?R[A]=y.slice():R[A]=y.clone(),!0;{let C=R[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function x(y){let R=y.uniforms,A=0,C=16;for(let u=0,b=R.length;u<b;u++){let E=Array.isArray(R[u])?R[u]:[R[u]];for(let S=0,I=E.length;S<I;S++){let N=E[S],P=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(R[u])||Array.isArray(N.value),O=A;for(let B=0,Y=P.length;B<Y;B++){let k=P[B],W=w(k,F),le=A%C,de=le%W.boundary,Ee=le+de;A+=de,Ee!==0&&C-Ee<W.storage&&(A+=C-Ee),B===0&&(O=A),A+=W.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((A-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let g=A%C;return g>0&&(A+=C-g),y.__size=A,y.__cache={},this}function w(y,R){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(y){let R=y.target;R.removeEventListener("dispose",_),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:m}}var fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function pg(){return In===null&&(In=new Bn(fg,16,16,ii,_n),In.name="DFG_LUT",In.minFilter=Ht,In.magFilter=Ht,In.wrapS=bn,In.wrapT=bn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var fo=class{constructor(e={}){let{canvas:t=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let w=d,_=new Set([Ra,Ea,Aa]),m=new Set([Nt,mn,ls,yi,Sa,wa]),y=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,g=null,u=[],b=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1,N=null,P=null,F=null,O=null;this._outputColorSpace=bt;let q=0,B=0,Y=null,k=-1,W=null,le=new mt,de=new mt,Ee=null,Z=new Xe(0),re=0,ae=t.width,G=t.height,Q=1,oe=null,we=null,ne=new mt(0,0,ae,G),De=new mt(0,0,ae,G),Ae=!1,Oe=new Kn,rt=new ra,Be=!1,at=!1,Qe=new dt,Ue=new H,ye=new mt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function xe(){return Y===null?Q:1}let D=n;function je(M,U){return t.getContext(M,U)}let $e,et,ce,ot,Fe,Pe,T,v,z,te,ee,ue,fe,K,J,pe,Re,L,j,ie,he,ge,ve;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",be,!1),D===null){let U="webgl2";if(D=je(U,M),D===null)throw je(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(M){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ze("WebGLRenderer: "+M.message),M}function Ge(){$e=new Tm(D),$e.init(),he=new og(D,$e),et=new pm(D,$e,e,he),ce=new rg(D,$e),et.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),P=D.createFramebuffer(),F=D.createFramebuffer(),O=D.createFramebuffer(),ot=new Rm(D),Fe=new X_,Pe=new ag(D,$e,ce,Fe,et,he,ot),T=new wm(S),v=new Ad(D),ge=new dm(D,v),z=new Am(D,v,ot,ge),te=new Im(D,z,v,ge,ot),L=new Cm(D,et,Pe),J=new mm(Fe),ee=new W_(S,T,$e,et,ge,J),ue=new ug(S,Fe),fe=new Y_,K=new Q_($e),Re=new um(S,T,ce,te,x,c),pe=new sg(S,te,et),ve=new dg(D,ot,et,ce),j=new fm(D,$e,ot),ie=new Em(D,$e,ot),ot.programs=ee.programs,S.capabilities=et,S.extensions=$e,S.properties=Fe,S.renderLists=fe,S.shadowMap=pe,S.state=ce,S.info=ot}w!==Nt&&(E=new Lm(w,t.width,t.height,l,s,r));let se=new Gl(S,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=$e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=$e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(M){M===void 0||M===Q||(Q=M,this.setSize(ae,G,!1))},this.getSize=function(M){return M.set(ae,G)},this.setSize=function(M,U,$=!0){if(se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=M,G=U,t.width=Math.floor(M*Q),t.height=Math.floor(U*Q),$===!0&&(t.style.width=M+"px",t.style.height=U+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(ae*Q,G*Q).floor()},this.setDrawingBufferSize=function(M,U,$){ae=M,G=U,Q=$,t.width=Math.floor(M*$),t.height=Math.floor(U*$),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(w===Nt){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(le)},this.getViewport=function(M){return M.copy(ne)},this.setViewport=function(M,U,$,V){M.isVector4?ne.set(M.x,M.y,M.z,M.w):ne.set(M,U,$,V),ce.viewport(le.copy(ne).multiplyScalar(xe()).round())},this.getScissor=function(M){return M.copy(De)},this.setScissor=function(M,U,$,V){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,U,$,V),ce.scissor(de.copy(De).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(M){ce.setScissorTest(Ae=M)},this.setOpaqueSort=function(M){oe=M},this.setTransparentSort=function(M){we=M},this.getClearColor=function(M){return M.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,$=!0){let V=0;if(M){let X=!1;if(Y!==null){let me=Y.texture.format;X=_.has(me)}if(X){let me=Y.texture.type,Ce=m.has(me),_e=Re.getClearColor(),Se=Re.getClearAlpha(),ke=_e.r,He=_e.g,nt=_e.b;Ce?(y[0]=ke,y[1]=He,y[2]=nt,y[3]=Se,D.clearBufferuiv(D.COLOR,0,y)):(R[0]=ke,R[1]=He,R[2]=nt,R[3]=Se,D.clearBufferiv(D.COLOR,0,R))}else V|=D.COLOR_BUFFER_BIT}U&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),E!==null&&E.dispose(),Re.dispose(),fe.dispose(),K.dispose(),Pe.dispose(),Fe.dispose(),T.dispose(),te.dispose(),z.dispose(),ge.dispose(),ve.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",ec),se.removeEventListener("sessionend",tc),oi.stop()};function Ze(M){M.preventDefault(),As("WebGLRenderer: Context Lost."),I=!0}function Ne(){As("WebGLRenderer: Context Restored."),I=!1;let M=ot.autoReset,U=pe.enabled,$=pe.autoUpdate,V=pe.needsUpdate,X=pe.type;Ge(),ot.autoReset=M,pe.enabled=U,pe.autoUpdate=$,pe.needsUpdate=V,pe.type=X}function be(M){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Je(M){let U=M.target;U.removeEventListener("dispose",Je),yt(U)}function yt(M){an(M),Fe.remove(M)}function an(M){let U=Fe.get(M).programs;U!==void 0&&(U.forEach(function($){ee.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,$,V,X,me){U===null&&(U=Te);let Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=Fu(M,U,$,V,X);ce.setMaterial(V,Ce);let Se=$.index,ke=1;if(V.wireframe===!0){if(Se=z.getWireframeAttribute($),Se===void 0)return;ke=2}let He=$.drawRange,nt=$.attributes.position,Le=He.start*ke,tt=(He.start+He.count)*ke;me!==null&&(Le=Math.max(Le,me.start*ke),tt=Math.min(tt,(me.start+me.count)*ke)),Se!==null?(Le=Math.max(Le,0),tt=Math.min(tt,Se.count)):nt!=null&&(Le=Math.max(Le,0),tt=Math.min(tt,nt.count));let vt=tt-Le;if(vt<0||vt===1/0)return;ge.setup(X,V,_e,$,Se);let pt,ft=j;if(Se!==null&&(pt=v.get(Se),ft=ie,ft.setIndex(pt)),X.isMesh)V.wireframe===!0?(ce.setLineWidth(V.wireframeLinewidth*xe()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(X.isLine){let Ct=V.linewidth;Ct===void 0&&(Ct=1),ce.setLineWidth(Ct*xe()),X.isLineSegments?ft.setMode(D.LINES):X.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else X.isPoints?ft.setMode(D.POINTS):X.isSprite&&ft.setMode(D.TRIANGLES);if(X.isBatchedMesh)if($e.get("WEBGL_multi_draw"))ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ct=X._multiDrawStarts,Ie=X._multiDrawCounts,kt=X._multiDrawCount,ct=Se?v.get(Se).bytesPerElement:1,li=Fe.get(V).currentProgram.getUniforms();for(let It=0;It<kt;It++)li.setValue(D,"_gl_DrawID",It),ft.render(Ct[It]/ct,Ie[It])}else if(X.isInstancedMesh)ft.renderInstances(Le,vt,X.count);else if($.isInstancedBufferGeometry){let Ct=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,Ct);ft.renderInstances(Le,vt,Ie)}else ft.render(Le,vt)};function Ql(M,U,$,V){N!==null&&M.isNodeMaterial&&N.setObject(V,M),Be===!0&&J.setState(M,$,!1),M.transparent===!0&&M.side===En&&M.forceSinglePass===!1?(M.side=Wt,M.needsUpdate=!0,fs(M,U,V),M.side=ti,M.needsUpdate=!0,fs(M,U,V),M.side=En):fs(M,U,V)}this.compile=function(M,U,$=null){$===null&&($=M),N!==null&&N.renderStart(M,U,$),g=K.get($),g.init(U),b.push(g),$.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),M!==$&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights(),N!==null&&N.updateLights(g.state.lightsArray),at=this.localClippingEnabled,Be=J.init(this.clippingPlanes,at),Be===!0&&J.setGlobalState(this.clippingPlanes,U),N!==null&&pe.render(g.state.shadowsArray,$,U);let V=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let _e=me[Ce];Ql(_e,$,U,X),V.add(_e)}else Ql(me,$,U,X),V.add(me)}),g=b.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(M,U,$=null){let V=this.compile(M,U,$);return new Promise(X=>{function me(){if(V.forEach(function(Ce){let Se=Fe.get(Ce).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Ce)}),V.size===0){X(M);return}setTimeout(me,10)}$e.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let yo=null;function Nu(M){yo&&yo(M)}function ec(){oi.stop()}function tc(){oi.start()}let oi=new iu;oi.setAnimationLoop(Nu),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(M){yo=M,se.setAnimationLoop(M),M===null?oi.stop():oi.start()},se.addEventListener("sessionstart",ec),se.addEventListener("sessionend",tc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(M,U);let $=se.enabled===!0&&se.isPresenting===!0,V=E!==null&&(Y===null||$)&&E.begin(S,Y);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,U,Y),g=K.get(M,b.length),g.init(U),g.state.textureUnits=Pe.getTextureUnits(),b.push(g),Qe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?rt.setFromArrayCamera(U):Oe.setFromProjectionMatrix(Qe,nn,U.reversedDepth),at=this.localClippingEnabled,Be=J.init(this.clippingPlanes,at),C=fe.get(M,u.length),C.init(),u.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ce=S.xr.getDepthSensingMesh();Ce!==null&&Mo(Ce,U,-1/0,S.sortObjects)}Mo(M,U,0,S.sortObjects),C.finish(),N!==null&&N.updateLights(g.state.lightsArray),S.sortObjects===!0&&C.sort(oe,we),Ve=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ve&&Re.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),Be===!0&&J.beginShadows();let X=g.state.shadowsArray;if(pe.render(X,M,U),Be===!0&&J.endShadows(),(V&&E.hasRenderPass())===!1){let Ce=C.opaque,_e=C.transmissive;if(g.setupLights(),U.isArrayCamera){let Se=U.cameras;if(_e.length>0)for(let ke=0,He=Se.length;ke<He;ke++){let nt=Se[ke];ic(Ce,_e,M,nt)}Ve&&Re.render(M);for(let ke=0,He=Se.length;ke<He;ke++){let nt=Se[ke];nc(C,M,nt,nt.viewport)}}else _e.length>0&&ic(Ce,_e,M,U),Ve&&Re.render(M),nc(C,M,U)}Y!==null&&B===0&&(Pe.updateMultisampleRenderTarget(Y),Pe.updateRenderTargetMipmap(Y)),V&&E.end(S),M.isScene===!0&&M.onAfterRender(S,M,U),ge.resetDefaultState(),k=-1,W=null,b.pop(),b.length>0?(g=b[b.length-1],Pe.setTextureUnits(g.state.textureUnits),Be===!0&&J.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?C=u[u.length-1]:C=null,N!==null&&N.renderEnd()};function Mo(M,U,$,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)g.pushLight(M),M.castShadow&&g.pushShadow(M);else if(M.isSprite){let Ce=U.isArrayCamera?rt:Oe;if(!M.frustumCulled||M.intersectsFrustum(Ce)){V&&ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Qe);let _e=te.update(M),Se=M.material;Se.visible&&C.push(M,_e,Se,$,ye.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Ce=U.isArrayCamera?rt:Oe;if(!M.frustumCulled||M.intersectsFrustum(Ce)){let _e=te.update(M),Se=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ye.copy(M.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ye.copy(_e.boundingSphere.center)),ye.applyMatrix4(M.matrixWorld).applyMatrix4(Qe)),Array.isArray(Se)){let ke=_e.groups;for(let He=0,nt=ke.length;He<nt;He++){let Le=ke[He],tt=Se[Le.materialIndex];tt&&tt.visible&&C.push(M,_e,tt,$,ye.z,Le,U)}}else Se.visible&&C.push(M,_e,Se,$,ye.z,null,U)}}}let me=M.children;for(let Ce=0,_e=me.length;Ce<_e;Ce++)Mo(me[Ce],U,$,V)}function nc(M,U,$,V){let{opaque:X,transmissive:me,transparent:Ce}=M;g.setupLightsView($),Be===!0&&J.setGlobalState(S.clippingPlanes,$),V&&ce.viewport(le.copy(V)),X.length>0&&ur(X,U,$),me.length>0&&ur(me,U,$),Ce.length>0&&ur(Ce,U,$),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ic(M,U,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[V.id]===void 0){let Le=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[V.id]=new Kt(1,1,{generateMipmaps:!0,type:Le?_n:Nt,minFilter:qt,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=g.state.transmissionRenderTarget[V.id],Ce=V.viewport||le;me.setSize(Ce.z*S.transmissionResolutionScale,Ce.w*S.transmissionResolutionScale);let _e=S.getRenderTarget(),Se=S.getActiveCubeFace(),ke=S.getActiveMipmapLevel();S.setRenderTarget(me),S.getClearColor(Z),re=S.getClearAlpha(),re<1&&S.setClearColor(16777215,.5),S.clear(),Ve&&Re.render($);let He=S.toneMapping;S.toneMapping=Rn;let nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),g.setupLightsView(V),Be===!0&&J.setGlobalState(S.clippingPlanes,V),ur(M,$,V),Pe.updateMultisampleRenderTarget(me),Pe.updateRenderTargetMipmap(me),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let tt=0,vt=U.length;tt<vt;tt++){let pt=U[tt],{object:ft,geometry:Ct,material:Ie,group:kt}=pt;if(Ie.side===En&&ft.layers.test(V.layers)){let ct=Ie.side;Ie.side=Wt,Ie.needsUpdate=!0,sc(ft,$,V,Ct,Ie,kt),Ie.side=ct,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(Pe.updateMultisampleRenderTarget(me),Pe.updateRenderTargetMipmap(me))}S.setRenderTarget(_e,Se,ke),S.setClearColor(Z,re),nt!==void 0&&(V.viewport=nt),S.toneMapping=He}function ur(M,U,$){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,me=M.length;X<me;X++){let Ce=M[X],{object:_e,geometry:Se,group:ke}=Ce,He=Ce.material;He.allowOverride===!0&&V!==null&&(He=V),_e.layers.test($.layers)&&sc(_e,U,$,Se,He,ke)}}function sc(M,U,$,V,X,me){N!==null&&X.isNodeMaterial&&N.setObject(M,X),M.onBeforeRender(S,U,$,V,X,me),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(S,U,$,V,M,me),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=Wt,X.needsUpdate=!0,S.renderBufferDirect($,U,V,X,M,me),X.side=ti,X.needsUpdate=!0,S.renderBufferDirect($,U,V,X,M,me),X.side=En):S.renderBufferDirect($,U,V,X,M,me),M.onAfterRender(S,U,$,V,X,me)}function rc(M){let U=0;for(let $ of M)$.texture!==null&&U++;return U}function fs(M,U,$){U.isScene!==!0&&(U=Te);let V=Fe.get(M),X=g.state.lights,me=g.state.shadowsArray,Ce=X.state.version,_e=ee.getParameters(M,X.state,me,U,$,g.state.lightProbeGridArray),Se=ee.getProgramCacheKey(_e),ke=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let He=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=T.get(M.envMap||V.environment,He),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,ke===void 0&&(M.addEventListener("dispose",Je),ke=new Map,V.programs=ke,V.programVariants=new Map);let nt=ke.get(Se);if(nt!==void 0){if(V.currentProgram===nt&&V.lightsStateVersion===Ce)return oc(M,_e),nt}else _e.uniforms=ee.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,$,_e),M.onBeforeCompile(_e,S),nt=ee.acquireProgram(_e,Se),ke.set(Se,nt),V.uniforms=_e.uniforms;let Le=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=J.uniform),oc(M,_e),V.needsLights=ku(M),V.lightsStateVersion=Ce,V.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=rc(g.state.lightProbeGridArray),V.currentProgram=nt,V.uniformsList=null,nt}function Uu(M,U,$,V,X){let me=Fe.get(M),Ce=me.currentProgram.id+","+V+","+X,_e=me.programVariants.get(Ce);return _e===void 0?(_e=fs(M,U,$),me.programVariants.set(Ce,_e)):(me.currentProgram=_e,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=X),_e}function ac(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=hs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function oc(M,U){let $=Fe.get(M);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Fu(M,U,$,V,X){U.isScene!==!0&&(U=Te),Pe.resetTextureUnits();let me=U.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,_e=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:it.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ke=T.get(V.envMap||Ce,Se),He=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Le=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color,pt=Rn;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(pt=S.toneMapping);let ft=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=ft!==void 0?ft.length:0,Ie=Fe.get(V),kt=g.state.lights;if(Be===!0&&(at===!0||M!==W)){let _t=M===W&&V.id===k;J.setState(V,M,_t)}let ct=!1,li=!1;V.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==kt.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==ke||V.fog===!0&&Ie.fog!==me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==nt||Ie.morphTargets!==Le||Ie.morphNormals!==tt||Ie.morphColors!==vt||Ie.morphTargetsCount!==Ct||Ie.numLightProbeGrids!==rc(g.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==pt)&&(li=!0):(ct=!0,Ie.__version=V.version);let It=Ie.currentProgram;(ct===!0||li===!0)&&(It=li===!0?Uu(V,U,X,_e,pt):fs(V,U,X),N&&V.isNodeMaterial&&N.onUpdateProgram(V,It,Ie));let dr=!1,Wn=!1,ci=!1,lt=It.getUniforms(),Et=Ie.uniforms;if(ce.useProgram(It.program)&&(dr=!0,Wn=!0,ci=!0),V.id!==k&&(k=V.id,Wn=!0),dr||W!==M){ce.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",M.projectionMatrix),lt.setValue(D,"viewMatrix",M.matrixWorldInverse);let St=lt.map.cameraPosition;St!==void 0&&St.setValue(D,Ue.setFromMatrixPosition(M.matrixWorld)),et.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,Wn=!0,ci=!0)}if(Ie.needsLights&&(kt.state.sunShadowMap.length>0&&lt.setValue(D,"sunShadowMap",kt.state.sunShadowMap,Pe),kt.state.directionalShadowMap.length>0&&lt.setValue(D,"directionalShadowMap",kt.state.directionalShadowMap,Pe),kt.state.spotShadowMap.length>0&&lt.setValue(D,"spotShadowMap",kt.state.spotShadowMap,Pe),kt.state.pointShadowMap.length>0&&lt.setValue(D,"pointShadowMap",kt.state.pointShadowMap,Pe)),X.isSkinnedMesh){lt.setOptional(D,X,"bindMatrix"),lt.setOptional(D,X,"bindMatrixInverse");let _t=X.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),lt.setValue(D,"boneTexture",_t.boneTexture,Pe))}X.isBatchedMesh&&(lt.setOptional(D,X,"batchingTexture"),lt.setValue(D,"batchingTexture",X._matricesTexture,Pe),lt.setOptional(D,X,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",X._indirectTexture,Pe),lt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",X._colorsTexture,Pe));let on=$.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&L.update(X,$,It),(Wn||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,lt.setValue(D,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Et.envMapIntensity.value=U.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=pg()),Wn){if(lt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ie.needsLights&&Ou(Et,ci),me&&V.fog===!0&&ue.refreshFogUniforms(Et,me),ue.refreshMaterialUniforms(Et,V,Q,G,g.state.transmissionRenderTarget[M.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let _t=A,St=0;for(let gn of g.state.lightProbeGridArray)gn.texture!==null&&(_t.textures[St]=gn.texture,_t.min[St]=gn.boundingBox.min,_t.max[St]=gn.boundingBox.max,_t.resolution[St]=gn.resolution,_t.intensity[St]=gn.intensity,St++);for(let gn in _t)_t[gn].length=St;Et.probesSH.value=_t.textures,Et.probesMin.value=_t.min,Et.probesMax.value=_t.max,Et.probesResolution.value=_t.resolution,Et.probesIntensity.value=_t.intensity}hs.upload(D,ac(Ie),Et,Pe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(hs.upload(D,ac(Ie),Et,Pe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(D,"center",X.center),lt.setValue(D,"modelViewMatrix",X.modelViewMatrix),lt.setValue(D,"normalMatrix",X.normalMatrix),lt.setValue(D,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let _t=V.uniformsGroups;for(let St=0,gn=_t.length;St<gn;St++){let cc=_t[St];ve.update(cc,It),ve.bind(cc,It)}}return It}function Ou(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function ku(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(M,U,$){let V=Fe.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(M.texture).__webglTexture=U,Fe.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let $=Fe.get(M);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,$=0){Y=M,q=U,B=$;let V=null,X=!1,me=!1;if(M){let _e=Fe.get(M);if(_e.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(D.FRAMEBUFFER,_e.__webglFramebuffer),le.copy(M.viewport),de.copy(M.scissor),Ee=M.scissorTest,ce.viewport(le),ce.scissor(de),ce.setScissorTest(Ee),k=-1;return}else if(_e.__webglFramebuffer===void 0)Pe.setupRenderTarget(M);else if(_e.__hasExternalTextures)Pe.rebindTextures(M,Fe.get(M.texture).__webglTexture,Fe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let He=M.depthTexture;if(_e.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(M.width!==He.image.width||M.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let ke=Fe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?V=ke[U][$]:V=ke[U],X=!0):M.samples>0&&Pe.useMultisampledRTT(M)===!1?V=Fe.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?V=ke[$]:V=ke,le.copy(M.viewport),de.copy(M.scissor),Ee=M.scissorTest}else le.copy(ne).multiplyScalar(Q).round(),de.copy(De).multiplyScalar(Q).round(),Ee=Ae;if($!==0&&(V=P),ce.bindFramebuffer(D.FRAMEBUFFER,V)&&ce.drawBuffers(M,V),ce.viewport(le),ce.scissor(de),ce.setScissorTest(Ee),X){let _e=Fe.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,$)}else if(me){let _e=U;for(let Se=0;Se<M.textures.length;Se++){let ke=Fe.get(M.textures[Se]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Se,ke.__webglTexture,$,_e)}}else if(M!==null&&$!==0){let _e=Fe.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,$)}k=-1};function lc(M){let U=Fe.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=et.textureFormatReadable(M.format),U.__typeReadable=et.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,$,V,X,me,Ce,_e=0){if(!(M&&M.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se){let ke=ce.getBoundFramebuffer(D.READ_FRAMEBUFFER);ce.bindFramebuffer(D.READ_FRAMEBUFFER,Se);try{let He=M.textures[_e],nt=He.format,Le=He.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_e);let tt=lc(He);if(tt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&$>=0&&$<=M.height-X&&D.readPixels(U,$,V,X,he.convert(nt),he.convert(Le),me)}finally{ce.bindFramebuffer(D.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(M,U,$,V,X,me,Ce,_e=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Se=Se[Ce]),Array.isArray(Se)&&(Se=Se[0]),Se)if(U>=0&&U<=M.width-V&&$>=0&&$<=M.height-X){let ke=ce.getBoundFramebuffer(D.READ_FRAMEBUFFER);ce.bindFramebuffer(D.READ_FRAMEBUFFER,Se);let He=M.textures[_e],nt=He.format,Le=He.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_e);let tt=lc(He);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),D.readPixels(U,$,V,X,he.convert(nt),he.convert(Le),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(D.READ_FRAMEBUFFER,ke);let pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Eh(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(vt),D.deleteSync(pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,$=0){let V=Math.pow(2,-$),X=Math.floor(M.image.width*V),me=Math.floor(M.image.height*V),Ce=U!==null?U.x:0,_e=U!==null?U.y:0;Pe.setTexture2D(M,0),ce.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Ce,_e,X,me),ce.unbindTexture()},this.copyTextureToTexture=function(M,U,$=null,V=null,X=0,me=0){let Ce,_e,Se,ke,He,nt,Le,tt,vt,pt=M.isCompressedTexture?M.mipmaps[me]:M.image;if($!==null)Ce=$.max.x-$.min.x,_e=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,He=$.min.y,nt=$.isBox3?$.min.z:0;else{let lt=Math.pow(2,-X);Ce=Math.floor(M.width*lt),_e=Math.floor(M.height*lt),M.isDataArrayTexture?Se=pt.depth:M.isData3DTexture?Se=Math.floor(pt.depth*lt):Se=1,ke=0,He=0,nt=0}V!==null?(Le=V.x,tt=V.y,vt=V.z):(Le=0,tt=0,vt=0);let ft=he.convert(U.format),Ct=he.convert(U.type),Ie;U.isData3DTexture?(Pe.setTexture3D(U,0),Ie=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Pe.setTexture2DArray(U,0),Ie=D.TEXTURE_2D_ARRAY):(Pe.setTexture2D(U,0),Ie=D.TEXTURE_2D),ce.activeTexture(D.TEXTURE0),ce.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),ce.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ce.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let kt=ce.getParameter(D.UNPACK_ROW_LENGTH),ct=ce.getParameter(D.UNPACK_IMAGE_HEIGHT),li=ce.getParameter(D.UNPACK_SKIP_PIXELS),It=ce.getParameter(D.UNPACK_SKIP_ROWS),dr=ce.getParameter(D.UNPACK_SKIP_IMAGES);ce.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),ce.pixelStorei(D.UNPACK_SKIP_ROWS,He),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,nt);let Wn=M.isDataArrayTexture||M.isData3DTexture,ci=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let lt=Fe.get(M),Et=Fe.get(U),on=Fe.get(lt.__renderTarget),_t=Fe.get(Et.__renderTarget);ce.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let St=0;St<Se;St++)Wn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(M).__webglTexture,X,nt+St),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,me,vt+St)),D.blitFramebuffer(ke,He,ke+Ce,He+_e,Le,tt,Le+Ce,tt+_e,D.DEPTH_BUFFER_BIT,D.NEAREST);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Fe.has(M)){let lt=Fe.get(M),Et=Fe.get(U);ce.bindFramebuffer(D.READ_FRAMEBUFFER,F),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,O);for(let on=0;on<Se;on++)Wn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.__webglTexture,X,nt+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,X),ci?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,me,vt+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,me),X!==0?D.blitFramebuffer(ke,He,ke+Ce,He+_e,Le,tt,Le+Ce,tt+_e,D.COLOR_BUFFER_BIT,D.NEAREST):ci?D.copyTexSubImage3D(Ie,me,Le,tt,vt+on,ke,He,Ce,_e):D.copyTexSubImage2D(Ie,me,Le,tt,ke,He,Ce,_e);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ci?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Ie,me,Le,tt,vt,Ce,_e,Se,ft,Ct,pt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,me,Le,tt,vt,pt.width,pt.height,Se,ft,pt.data):D.texSubImage3D(Ie,me,Le,tt,vt,Ce,_e,Se,ft,Ct,pt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,Le,tt,Ce,_e,ft,Ct,pt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,Le,tt,pt.width,pt.height,ft,pt.data):D.texSubImage2D(D.TEXTURE_2D,me,Le,tt,Ce,_e,ft,Ct,pt);ce.pixelStorei(D.UNPACK_ROW_LENGTH,kt),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,li),ce.pixelStorei(D.UNPACK_SKIP_ROWS,It),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,dr),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(Ie),ce.unbindTexture()},this.initRenderTarget=function(M){Fe.get(M).__webglFramebuffer===void 0&&Pe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Pe.setTextureCube(M,0):M.isData3DTexture?Pe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Pe.setTexture2DArray(M,0):Pe.setTexture2D(M,0),ce.unbindTexture()},this.resetState=function(){q=0,B=0,Y=null,ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function Wl(i,e,t){return i[1]*e*t+(t-1-i[2])*e+i[0]+1}function Xl(i){let e=i[3],t=i[4].split("+"),n=/(_stairs|_door|_trapdoor|_button|_gate|_sign|furnace|chest|ladder|piston|observer|dispenser|dropper|bed)$/.test(e),s=t.find(h=>["left","right","back","front"].includes(h))||null,r=t.find(h=>["top","bottom","upper","lower","double"].includes(h))||null,a=e.endsWith("_door"),l=a?t.includes("hinge_left")?"left":t.includes("hinge_right")?"right":"unknown":null,c=a||e.endsWith("trapdoor")?t.includes("open")?!0:t.includes("closed")?!1:null:null,o={left:"\u2190",right:"\u2192",front:"\u2193",back:"\u2191"}[s]||(n?"?":"");return{direction:s,directionRole:e.endsWith("_stairs")?"ascent":a?"front":n?"facing":null,arrow:o,half:r,hinge:l,open:c,needsCheck:i[6]!=="checked"||n&&!s||l==="unknown"||a&&c===null}}var ql={smooth_quartz:"e6e9e8",gray_concrete:"454f5b",smooth_quartz_slab:"edf0ee",smooth_quartz_stairs:"dce4e6",andesite_slab:"929fa7",gray_stained_glass_pane:"90b4c6",cyan_stained_glass:"4dcad5",polished_deepslate_wall:"566371",brown_wool:"945635",cyan_concrete:"14afc6",black_stained_glass_pane:"506b7e",stone_slab:"afbcc0",black_carpet:"212934",polished_granite:"a5705c",acacia_trapdoor:"bf6536",lantern:"ffb544",gray_wool:"717b83",iron_trapdoor:"d3dadd",white_carpet:"ffffff",sea_lantern:"fff2ac",dark_oak_trapdoor:"573622",dark_oak_door:"845130",polished_andesite:"a4abad",gray_carpet:"737988",cyan_carpet:"229fa6",light_gray_carpet:"afb1b6",black_wool:"232631",water:"1ba9de",red_carpet:"db5751",grass_block:"82ae4c",flower_pot:"b76845",orange_tulip:"ff951e",red_tulip:"fa3529",white_tulip:"fffde7",poppy:"eb3232",dandelion:"ffdc26",black_stained_glass:"4b4c51",mangrove_trapdoor:"ae4336",oak_leaves:"6da330",cherry_leaves:"e7a5af",iron_bars:"bdbdc0",ladder:"b88853",chest:"ae6835",pale_oak_slab:"e8dfd9",pale_oak_stairs:"e8dfd9",azure_bluet:"f6edcd",stone:"7e7e7e",stone_bricks:"9a9ca2",cobblestone:"6a6c68",smooth_stone:"9e9e9e",deepslate_tiles:"4a4b51",deepslate_bricks:"505157",cobbled_deepslate:"4d4d50",polished_deepslate:"484849",blackstone:"2a2328",oak_planks:"a2824e",spruce_planks:"87643b",birch_planks:"c0af79",acacia_planks:"a85a32",dark_oak_planks:"422b14",cherry_planks:"e2b2ac",bamboo_planks:"c1ad50",end_stone:"dbde9e",stripped_oak_log:"b19056",stripped_spruce_log:"91703f",stripped_dark_oak_log:"5f452a",stripped_birch_log:"c4b076",oak_log:"6d5532",spruce_log:"4a3218",stripped_spruce_wood:"91703f",barrel:"86643a",bricks:"966153",mud_bricks:"96694b",terracotta:"985e43",white_concrete:"cfd5d6",white_wool:"e9ecec",polished_diorite:"c0c1c2",light_gray_concrete:"7d7d73",black_concrete:"080a0f",brown_concrete:"603b1f",red_wool:"a02722",red_concrete:"8e2020",yellow_concrete:"f0af15",hay_block:"a58b0c",blue_concrete:"2c2e8f",light_blue_concrete:"2389c6",green_concrete:"495b24",sandstone:"dfd6aa",sand:"dbcfa3",gravel:"837f7e",dirt:"866043",dirt_path:"947941",prismarine:"639c97",lime_wool:"7cb518",light_gray_wool:"b9bbb8",stripped_birch_wood:"d9c795",stripped_oak_wood:"b19056",lightning_rod:"c46d54",jungle_slab:"a07351",mushroom_stem:"e4dbc9",stripped_mangrove_log:"ab4030",mangrove_log:"5d3128",dead_brain_coral_block:"8d8179",dark_oak_fence:"4e341d",dark_oak_fence_gate:"4e341d",note_block:"5d3a28",brown_banner:"a35a2b",black_banner:"2a2326",red_banner:"b52d27",orange_banner:"f39a2b",snow:"f7fbfb",ochre_froglight:"f8e9b0",shroomlight:"f29a4a",birch_leaves:"6f8f4a",jungle_planks:"a07351",mangrove_planks:"763531",lectern:"ae8a53",bookshelf:"8a6a43",crafting_table:"7d5a38",loom:"9a7a55",mossy_cobblestone:"6b7a5c",mossy_stone_bricks:"737a69",andesite:"888889",diorite:"bdbcbd",tuff:"6c6d66",polished_tuff:"626864",tuff_bricks:"62675f",red_terracotta:"8f3d2f",brown_terracotta:"4d3324",white_terracotta:"d2b2a1",packed_mud:"8e6b50",smooth_sandstone:"e0d6aa",cut_sandstone:"dacfa0",birch_log:"d8d7d2",jungle_log:"554419",acacia_log:"676157",dark_oak_log:"3c2f1a",cherry_log:"371f2b",stripped_cherry_log:"d79299",stripped_jungle_log:"ab8555",stripped_acacia_log:"b0603c",stripped_mangrove_log:"783730",spruce_leaves:"3f6340",azalea_leaves:"5a7431",jungle_leaves:"4d8a24",lime_carpet:"70b919",composter:"704a20",smoker:"6b6a67",furnace:"6e6e6e",anvil:"484848",coarse_dirt:"77553b",podzol:"7d5b3e",redstone_lamp:"ffcf87",moss_block:"596d2d",farmland:"815535",water_cauldron:"4a494a",calcite:"dfe0dc",quartz_block:"ebe5de",quartz_pillar:"ebe6e0",scaffolding:"aa844a"},mg=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|trapdoor|door|pressure_plate|button|sign|wood)$/,"");if(e!==i)return[e,e+"s",e+"_planks",e+"_log",e+"_block"].find(t=>ql[t])},wi=i=>"#"+(ql[i]||ql[mg(i)]||(/glass|ice|water/.test(i)?"7eceeb":/oak|spruce|wood|planks/.test(i)?"ae8050":/leaves|grass/.test(i)?"78ac61":/quartz|white/.test(i)?"f2f2ed":"869aaa")),_g=(i,e)=>"rgb("+[1,3,5].map(t=>Math.round(parseInt(i.slice(t,t+2),16)*e)).join(",")+")",rr=(i,e,t)=>i*16384+e*128+t;function pu(i,e){let t=i.getContext("2d"),n,s=!1,r=-.33,a=.44,l=1,c=0,o=0,h,p=[],f=!1,d=()=>{f||(f=!0,requestAnimationFrame(()=>{f=!1,w()}))};function x(){r=-.33,a=.44,l=1,c=o=0,d()}function w(){if(!n)return;let{cells:y,W:R,H:A,D:C,focus:g,mark:u,chosen:b}=n,E=Math.min(2,devicePixelRatio),S=i.clientWidth,I=i.clientHeight;i.width=S*E,i.height=I*E,t.scale(E,E);let N=s?1:Math.cos(r),P=s?0:Math.sin(r),F=s?1:Math.sin(a),O=s?0:Math.cos(a),q=Math.abs(R*N)+Math.abs(C*P),B=Math.abs(R*P)+Math.abs(C*N),Y=Math.min(S/(q+4),I/(B*F+A*O+4.7))*l,k=(G,Q,oe)=>{let we=Math.max(R,A,C)*2.4,ne=s?1:we/Math.max(we*.25,we-(G-R/2)*P*O+(oe-C/2)*N*O-(Q-A/2)*F);return[S/2+c+Y*ne*((G-R/2)*N+(oe-C/2)*P),I/2+o+Y*ne*((G-R/2)*P*F-(oe-C/2)*N*F-(Q-A/2)*O)]};function W(G,Q,oe,we=.6){t.beginPath(),t.moveTo(...G[0]);for(let ne=1;ne<G.length;ne++)t.lineTo(...G[ne]);t.closePath(),Q&&(t.fillStyle=Q,t.fill()),oe&&(t.lineWidth=we,t.strokeStyle=oe,t.stroke())}for(let G=-40;G<=Math.max(R,C)+40;G++){let Q=G%5?"#91b6d015":"#9cbfdd29";W([k(G,0,-45),k(G,0,C+45)],null,Q),W([k(-45,0,G),k(R+45,0,G)],null,Q)}W([k(0,0,0),k(R,0,0),k(R,0,C),k(0,0,C)],"#0a141b80","#73c8b899",1);let le=k(R/2,0,-1.25);t.font="bold 11px Segoe UI, sans-serif",t.textAlign="center",t.fillStyle="#85e8d2",t.fillText("\u25B2  \uC815\uBA74",...le);let de=new Map(y.map(G=>[rr(...G),G])),Ee=G=>G&&!/glass|water|slab|stairs|wall|fence|door|carpet|lantern$|flower/.test(G[3]),Z=G=>-G[0]*P*O+G[2]*N*O-G[1]*F,re=y.map(G=>[Z(G),G]).sort((G,Q)=>Q[0]-G[0]);p=[];let ae=[];for(let[,G]of re){let Qe=function(ye,Te){W(ye,_g(Be,Te),Oe||at?"#45ffcc":rt?"#b8eafa91":"#18263744",Oe?1.8:.55),(!g||at||Oe)&&p.push([ye,G]),Oe&&ae.push(ye)},Ue=function(ye,Te,Ve,xe,D,je){let $e=Q+ye,et=Q+xe,ce=oe+Te,ot=oe+D,Fe=we+Ve,Pe=we+je,T=P>0?et:$e,v=N>0?Fe:Pe;s||(Qe([k(T,ce,Fe),k(T,ce,Pe),k(T,ot,Pe),k(T,ot,Fe)],.69),Qe([k($e,ce,v),k(et,ce,v),k(et,ot,v),k($e,ot,v)],.86)),Qe([k($e,ot,Fe),k(et,ot,Fe),k(et,ot,Pe),k($e,ot,Pe)],1)},[Q,oe,we,ne,De,,Ae]=G,Oe=b&&Q===b[0]&&oe===b[1]&&we===b[2],rt=/glass|water/.test(ne);if(!s&&!Oe&&Ee(G)&&Ee(de.get(rr(Q,oe+1,we)))&&Ee(de.get(rr(Q+Math.sign(P),oe,we)))&&Ee(de.get(rr(Q,oe,we-Math.sign(N)))))continue;let Be=Oe?"#67ffca":u&&Ae==="guess"?"#ef994c":wi(ne),at=g&&ne===g;if(t.globalAlpha=g&&!at&&!Oe?.105:s||Oe?1:rt?ne==="water"?.69:.46:1,s){Ue(0,0,0,1,1,1);let[ye,Te]=k(Q+.5,oe,we+.5),Ve=String(Wl(G,R,C)),xe=Xl(G),D=Math.min(15,Math.max(5,Y*.32));t.fillStyle=parseInt(Be.slice(1,3),16)+parseInt(Be.slice(3,5),16)+parseInt(Be.slice(5),16)>435?"#0b1924":"#fff",t.font="bold "+D+"px Arial,sans-serif";let je=xe.arrow+(xe.half?{top:"\u4E0A",bottom:"\u4E0B",double:"=",upper:"\u4E0A",lower:"\u4E0B"}[xe.half]:"");t.fillText(Ve,ye,Te+(je?-.09:.12)*Y,Y*.92),je&&(t.font="bold "+Math.min(22,Y*.44)+"px Arial,sans-serif",t.fillText(je,ye,Te+Y*.36,Y*.9))}else if(ne.endsWith("_slab")&&De!=="double")Ue(0,De==="top"?.5:0,0,1,De==="top"?1:.5,1);else if(ne.endsWith("_stairs")){let ye=De.includes("top"),Te=De.split("+")[0];Ue(0,ye?.5:0,0,1,ye?1:.5,1),Ue(Te==="right"?.5:0,ye?0:.5,Te==="back"?.5:0,Te==="left"?.5:1,ye?.5:1,Te==="front"?.5:1)}else if(/pane|door/.test(ne)){let ye=De.includes("left")||De.includes("right")||!De&&[1,-1].some(Te=>de.get(rr(Q,oe,we+Te))?.[3]===ne);ne.endsWith("trapdoor")&&!De.includes("open")?Ue(0,.84,0,1,1,1):ye?Ue(.42,0,0,.58,1,1):Ue(0,0,.42,1,1,.58)}else ne.endsWith("carpet")?Ue(0,0,0,1,.08,1):ne.endsWith("wall")?Ue(.1,0,.1,.9,1,.9):ne.endsWith("_fence")?Ue(.3,0,.3,.7,1,.7):["lantern","flower_pot","azure_bluet"].includes(ne)?Ue(.26,ne==="lantern"?.4:0,.26,.74,ne==="lantern"?1:.5,.74):Ue(0,0,0,1,1,1)}t.globalAlpha=1;for(let G of ae)W(G,null,"#39ffd5",1.7)}function _(y,R){for(let A=p.length-1;A>=0;A--){let[C,g]=p[A],u=!1;for(let b=0,E=C.length-1;b<C.length;E=b++){let[S,I]=C[b],[N,P]=C[E];I>R!=P>R&&y<(N-S)*(R-I)/(P-I)+S&&(u=!u)}if(u)return e(g)}e(null)}i.onpointerdown=y=>{i.setPointerCapture(y.pointerId),h=[y.clientX,y.clientY,r,a,c,o,y.shiftKey||s||y.button===2]},i.onpointermove=y=>{if(!h)return;let R=y.clientX-h[0],A=y.clientY-h[1];h[6]?(c=h[4]+R,o=h[5]+A):(r=h[2]+R*.009,a=Math.max(.08,Math.min(1.52,h[3]-A*.008))),d()},i.oncontextmenu=y=>y.preventDefault(),i.onpointerup=y=>{h&&Math.hypot(y.clientX-h[0],y.clientY-h[1])<4&&_(y.offsetX,y.offsetY),h=null},i.onpointercancel=()=>h=null;let m=y=>{l=Math.max(.4,Math.min(12,l*y)),d()};return i.onwheel=y=>{y.preventDefault(),m(y.deltaY<0?1.12:1/1.12)},new ResizeObserver(d).observe(i),{set:y=>{n=y,s=y.flat,d()},reset:x,scale:m}}var gg=["black","red","green","brown","blue","purple","cyan","light_gray","gray","pink","lime","yellow","light_blue","magenta","orange","white"],Yl={white:[249,255,254],light_gray:[157,157,151],gray:[71,79,82],black:[29,29,33],brown:[131,84,50],red:[176,46,38],orange:[249,128,29],yellow:[254,216,61],lime:[128,199,31],green:[94,124,22],cyan:[22,156,156],light_blue:[58,179,218],blue:[60,68,170],purple:[137,50,184],magenta:[199,78,189],pink:[243,139,170]},xg={bs:["\uC544\uB798 \uB760"],ts:["\uC704 \uB760"],ls:["\uC67C\uCABD \uB760"],rs:["\uC624\uB978\uCABD \uB760"],cs:["\uAC00\uC6B4\uB370 \uC138\uB85C\uB760"],ms:["\uAC00\uC6B4\uB370 \uAC00\uB85C\uB760"],drs:["\uB0B4\uB824\uAC00\uB294 \uBE57\uAE08"],dls:["\uC62C\uB77C\uAC00\uB294 \uBE57\uAE08"],ss:["\uAC00\uB294 \uC138\uB85C\uC904"],cr:["\uC5D1\uC2A4\uC790"],sc:["\uC2ED\uC790"],ld:["\uC67C\uCABD \uC704 \uB300\uAC01"],rud:["\uC624\uB978\uCABD \uC704 \uB300\uAC01"],lud:["\uC67C\uCABD \uC544\uB798 \uB300\uAC01"],rd:["\uC624\uB978\uCABD \uC544\uB798 \uB300\uAC01"],vh:["\uC67C\uCABD \uC808\uBC18"],vhr:["\uC624\uB978\uCABD \uC808\uBC18"],hh:["\uC704 \uC808\uBC18"],hhb:["\uC544\uB798 \uC808\uBC18"],bl:["\uC67C\uCABD \uC544\uB798 \uB124\uBAA8"],br:["\uC624\uB978\uCABD \uC544\uB798 \uB124\uBAA8"],tl:["\uC67C\uCABD \uC704 \uB124\uBAA8"],tr:["\uC624\uB978\uCABD \uC704 \uB124\uBAA8"],bt:["\uC544\uB798 \uC138\uBAA8"],tt:["\uC704 \uC138\uBAA8"],bts:["\uC544\uB798 \uD1B1\uB2C8"],tts:["\uC704 \uD1B1\uB2C8"],mc:["\uAC00\uC6B4\uB370 \uC6D0"],mr:["\uAC00\uC6B4\uB370 \uB9C8\uB984\uBAA8"],bo:["\uD14C\uB450\uB9AC"],gra:["\uC704\uBD80\uD130 \uBC88\uC9D0"],gru:["\uC544\uB798\uBD80\uD130 \uBC88\uC9D0"],cbo:["\uBB3C\uACB0 \uD14C\uB450\uB9AC","bordure_indented_banner_pattern"],bri:["\uBCBD\uB3CC","field_masoned_banner_pattern"],cre:["\uD06C\uB9AC\uD37C","creeper_banner_pattern"],sku:["\uD574\uACE8","skull_banner_pattern"],flo:["\uAF43","flower_banner_pattern"],moj:["\uBAA8\uC7A5","mojang_banner_pattern"],glb:["\uC9C0\uAD6C","globe_banner_pattern"],pig:["\uB3FC\uC9C0\uCF54","piglin_banner_pattern"],flw:["\uD750\uB984","flow_banner_pattern"],gus:["\uB3CC\uD48D","guster_banner_pattern"]},mu={shoji:"ss_white+ms_brown",moon:"ss_light_gray+bri_black+cbo_white+bo_black+ms_black",lamp:"ss_orange+bri_red+cbo_yellow+bo_red+gra_orange+mc_yellow"},vg=6,bg=RegExp("^("+Object.keys(xg).join("|")+")_("+gg.join("|")+")$");function ar(i=""){let e=[];for(let t of String(i).split("+")){let n=/^art_(\w+)$/.exec(t),s=n&&Object.hasOwn(mu,n[1])?mu[n[1]].split("+"):[t];for(let r of s){let a=bg.exec(r);a&&e.push([a[1],a[2]])}}return e.slice(0,vg)}var Ft=.75,_o=(i,e,t)=>i<e||i>t?0:i===e||i===t?Ft:1,yg=[9,7,6,6,4,4,2,1,1,0,0,1,1,2,4,4,2,1,1,0],Mg=[0,2,3,4,4,5];function Yt(i,e,t){let n=Math.min(e,19-e),s=Math.min(t,39-t),r=t>>1;switch(i){case"ss":return[0,Ft,1,Ft,0][e%5];case"ms":return _o(t,17,22);case"cs":return _o(e,7,12);case"ls":return e<6?1:e===6?Ft:0;case"rs":return Yt("ls",19-e,t);case"ts":return t<13?1:t===13?Ft:0;case"bs":return Yt("ts",e,39-t);case"bo":return n<2||s<2?1:n===2||s===2?Ft:0;case"sc":return Math.max(_o(e,8,11),_o(t,18,21));case"vh":return e<10?1:e===10?.5:0;case"vhr":return Yt("vh",19-e,t);case"hh":return t<20?1:t===20?.5:0;case"hhb":return Yt("hh",e,39-t);case"tl":return e>9||t>13?0:e===9||t===13?Ft:1;case"tr":return Yt("tl",19-e,t);case"bl":return Yt("tl",e,39-t);case"br":return Yt("tl",19-e,39-t);case"ld":return e<19-r?1:e===19-r?Ft:0;case"rud":return Yt("ld",19-e,t);case"lud":return Yt("ld",e,39-t);case"rd":return Yt("ld",19-e,39-t);case"drs":{let a=e-r;return a===3||a===-3?Ft:Math.abs(a)<3?1:0}case"dls":return Yt("drs",19-e,t);case"cr":{let a=l=>l===2||l===-2?Ft:Math.abs(l)<2?1:0;return Math.max(a(e-r),a(19-e-r))}case"bt":{if(t<20)return 0;let a=9-(t-19>>1);return t===39||n>a?1:n===a?Ft:0}case"tt":return Yt("bt",e,39-t);case"bts":{let a=39-t,l=e%7,c=[-1,-1,0,0,1,1,2][a];if(a>6)return 0;if(a<2)return a===1&&l===6?0:1;let o=Math.min(l,5-l);return l===6||o<c?0:o===c?Ft:1}case"tts":return Yt("bts",e,39-t);case"mc":{let a=t<20?t-14:25-t;if(a<0)return 0;let l=9-Mg[a];return n<l?0:n===l||a===0?Ft:1}case"mr":{if(s<8)return 0;let a=9-(s-7>>1);return n<a?0:n===a?Ft:1}case"gra":return 1-t/39;case"gru":return t/39;case"cbo":{let a=yg[s];return n<a?1:n===a||n===a+1&&/^(1|4|6|13|16)$/.test(s)?Ft:0}case"bri":{let a=t%4;if(a===3)return 0;let l=(e+(t%8>3?3:0))%6;return l===5?0:a===2||a===1&&l===4?Ft:1}}return 0}var $l=new Map;function _u(i,e){let t=i+"|"+e.map(r=>r.join("_")).join("+");if($l.has(t))return $l.get(t);let n=new Uint8Array(800*4),s=Yl[i]||Yl.white;for(let r=0;r<40;r++)for(let a=0;a<20;a++){let l=[...s];for(let[o,h]of e){let p=Yt(o,a,r),f=Yl[h];if(p)for(let d=0;d<3;d++)l[d]+=(f[d]-l[d])*p}let c=(r*20+a)*4;n.set([l[0]+.5,l[1]+.5,l[2]+.5,255],c)}return $l.set(t,n),n}var go={oak:"oak",spruce:"spruce",birch:"birch",jungle:"jungle",acacia:"acacia",dark_oak:"big_oak"},gu={andesite:"stone_andesite",polished_andesite:"stone_andesite_smooth",diorite:"stone_diorite",polished_diorite:"stone_diorite_smooth",granite:"stone_granite",polished_granite:"stone_granite_smooth",stone_brick:"stonebrick",stone_bricks:"stonebrick",mossy_stone_brick:"stonebrick_mossy",mossy_stone_bricks:"stonebrick_mossy",cracked_stone_bricks:"stonebrick_cracked",mossy_cobblestone:"cobblestone_mossy",deepslate_tile:"deepslate_tiles",deepslate_brick:"deepslate_bricks",mud_brick:"mud_bricks",tuff_brick:"tuff_bricks",brick:"brick",bricks:"brick",smooth_quartz:"quartz_block_bottom",dead_brain_coral_block:"coral_pink_dead",dead_tube_coral_block:"coral_blue_dead",dead_bubble_coral_block:"coral_purple_dead",dead_fire_coral_block:"coral_red_dead",dead_horn_coral_block:"coral_yellow_dead",note_block:"noteblock",terracotta:"hardened_clay",smooth_sandstone:"sandstone_top",glass:"glass",iron_block:"iron_block",flowering_azalea_leaves:"azalea_leaves_flowers",packed_mud:"packed_mud",soul_sand:"soul_sand",honeycomb_block:"honeycomb",nether_brick:"nether_brick",nether_bricks:"nether_brick",dirt:"dirt",coarse_dirt:"coarse_dirt",moss_block:"moss_block",prismarine:"prismarine_rough",dripstone_block:"dripstone_block",mushroom_stem:"mushroom_block_skin_stem",brown_mushroom_block:"mushroom_block_skin_brown",red_mushroom_block:"mushroom_block_skin_red",purpur:"purpur_block",quartz:"quartz_block_side",smooth_stone:"stone_slab_top",netherite_block:"netherite_block",target:"target_side"},Sg={azure_bluet:"flower_houstonia",red_tulip:"flower_tulip_red",orange_tulip:"flower_tulip_orange",white_tulip:"flower_tulip_white",pink_tulip:"flower_tulip_pink",poppy:"flower_rose",dandelion:"flower_dandelion",blue_orchid:"flower_blue_orchid",allium:"flower_allium",oxeye_daisy:"flower_oxeye_daisy",cornflower:"flower_cornflower",lily_of_the_valley:"flower_lily_of_the_valley",short_grass:"tallgrass",fern:"fern",dead_bush:"deadbush",cobweb:"web",sweet_berry_bush:"sweet_berry_bush_stage3",spruce_sapling:"sapling_spruce",oak_sapling:"sapling_oak",cherry_sapling:"cherry_sapling",birch_sapling:"sapling_birch",jungle_sapling:"sapling_jungle",acacia_sapling:"sapling_acacia",dark_oak_sapling:"sapling_roofed_oak",rose_bush:["double_plant_rose_bottom","double_plant_rose_top"],lilac:["double_plant_syringa_bottom","double_plant_syringa_top"],peony:["double_plant_paeonia_bottom","double_plant_paeonia_top"],large_fern:["double_plant_fern_bottom","double_plant_fern_top"],tall_grass:["double_plant_grass_bottom","double_plant_grass_top"],sunflower:["double_plant_sunflower_bottom","double_plant_sunflower_top"],sugar_cane:"reeds",red_mushroom:"mushroom_red",brown_mushroom:"mushroom_brown",wheat:"wheat_stage_7",vine:"vine",seagrass:"seagrass",fire:"fire_0"},si=i=>Sg[i]||(/_coral$/.test(i)?"coral_plant":null),or=i=>i.replace("light_gray","silver");function wg(i){if(gu[i])return gu[i];let e;return(e=i.match(/^(.+)_planks$/))?go[e[1]]?"planks_"+go[e[1]]:i:(e=i.match(/^(.+)_(wool|carpet)$/))?"wool_colored_"+or(e[1]):(e=i.match(/^(.+)_concrete$/))?"concrete_"+or(e[1]):(e=i.match(/^(.+)_concrete_powder$/))?"concrete_powder_"+or(e[1]):(e=i.match(/^(.+)_terracotta$/))&&!/glazed/.test(i)?"hardened_clay_stained_"+or(e[1]):(e=i.match(/^(.+)_stained_glass$/))?"glass_"+or(e[1]):(e=i.match(/^(oak|spruce|birch|jungle|acacia|dark_oak)_leaves$/))?"leaves_"+go[e[1]]:i}var Tg=i=>/^(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|pale_oak|bamboo|crimson|warped)$/.test(i),vu=i=>{let e=i.replace(/_(wall|fence_gate|fence|stairs|slab|pressure_plate|button)$/,"");return e===i?i:Tg(e)?e+"_planks":e},Ag=["front","back","left","right"],xu={front:"back",back:"front",left:"right",right:"left"},$t=i=>i.split("+").find(e=>Ag.includes(e))||"",cr=i=>(i.match(/axis_([xyz])/)||[])[1]||"y";function xo(i,e=""){i=vu(i);let t=l=>({u:l,d:l,front:l,back:l,left:l,right:l}),n=(l,c,o=c)=>({...t(l),u:c,d:o}),s;if((s=i.match(/^(stripped_)?(.+)_(log|wood|stem|hyphae)$/))&&i!=="mushroom_stem"){let[,l,c,o]=s,h=go[c],p=l?/mangrove|cherry|pale_oak/.test(c)?"stripped_"+c+"_log_side":"stripped_"+c+"_"+(o==="wood"?"log":o):h?"log_"+h:c+"_log_side",f=l?"stripped_"+c+"_"+(o==="wood"?"log":o)+"_top":h?"log_"+h+"_top":c+"_log_top";if(/wood|hyphae/.test(o))return t(p);let d=t(p);for(let x of{x:["left","right"],y:["u","d"],z:["front","back"]}[cr(e)])d[x]=f;return d}let r=$t(e)||"front",a=(l,c,o,h,p=c)=>({...n(c,o,h),[r]:l,[xu[r]]:p});switch(i){case"podzol":return n("dirt_podzol_side","dirt_podzol_top","dirt");case"grass_block":return n("grass_side_carried","grass_top","dirt");case"dirt_path":return n("grass_path_side","grass_path_top","dirt");case"farmland":return n("dirt","farmland_wet","dirt");case"sandstone":return n("sandstone_normal","sandstone_top","sandstone_bottom");case"hay_block":{let l=t("hay_block_side");for(let c of{x:["left","right"],y:["u","d"],z:["front","back"]}[cr(e)])l[c]="hay_block_top";return l}case"barrel":return/up/.test(e)||!$t(e)?n("barrel_side","barrel_top","barrel_bottom"):{...t("barrel_side"),[r]:"barrel_top",[xu[r]]:"barrel_bottom"};case"loom":return a("loom_front","loom_side","loom_top","loom_bottom");case"crafting_table":return a("crafting_table_front","crafting_table_side","crafting_table_top","planks_oak");case"bookshelf":return n("bookshelf","planks_oak");case"chiseled_bookshelf":return a("chiseled_bookshelf_occupied","chiseled_bookshelf_side","chiseled_bookshelf_top","chiseled_bookshelf_top");case"furnace":return a("furnace_front_off","furnace_side","furnace_top","furnace_top");case"smoker":return a("smoker_front_off","smoker_side","smoker_top","smoker_bottom");case"blast_furnace":return a("blast_furnace_front_off","blast_furnace_side","blast_furnace_top","blast_furnace_top");case"cartography_table":return a("cartography_table_side3","cartography_table_side1","cartography_table_top","planks_big_oak");case"fletching_table":return a("fletcher_table_side1","fletcher_table_side2","fletcher_table_top","planks_birch");case"smithing_table":return a("smithing_table_front","smithing_table_side","smithing_table_top","smithing_table_bottom");case"beehive":return a("beehive_front","beehive_side","beehive_top","beehive_top");case"composter":return n("composter_side","composter_top","composter_bottom");case"hopper":return n("hopper_outside","hopper_top");case"cauldron":case"water_cauldron":return n("cauldron_side","cauldron_top","cauldron_bottom");case"scaffolding":return n("scaffolding_side","scaffolding_top","scaffolding_bottom");case"redstone_lamp":return t(/lit/.test(e)?"redstone_lamp_on":"redstone_lamp_off");case"water":return t("water_still_grey");case"dispenser":{let l=/(^|\+)up/.test(e)?"u":/(^|\+)down/.test(e)?"d":"";return l?{...t("furnace_top"),[l]:"dispenser_front_vertical"}:a("dispenser_front_horizontal","furnace_side","furnace_top","furnace_top")}case"redstone_wire":return t("redstone_dust_cross");case"repeater":case"comparator":return n("stone_slab_top",i+"_off");case"piston":return n("piston_side","planks_oak","piston_bottom");case"sticky_piston":return n("piston_side","piston_top_sticky","piston_bottom");case"lava":return t("lava_still");case"honey_block":return n("honey_side","honey_top","honey_bottom");case"lever":return t("lever");case"redstone_torch":return t("redstone_torch_on");case"tnt":return n("tnt_side","tnt_top","tnt_bottom");case"melon":return n("melon_side","melon_top");case"pumpkin":return n("pumpkin_side","pumpkin_top");case"carved_pumpkin":return a("pumpkin_face_off","pumpkin_side","pumpkin_top","pumpkin_top");case"jack_o_lantern":return a("pumpkin_face_on","pumpkin_side","pumpkin_top","pumpkin_top");case"bamboo_block":return n("bamboo_block","bamboo_block_top");case"quartz_block":return n("quartz_block_side","quartz_block_top");case"quartz_pillar":return n("quartz_block_lines","quartz_block_lines_top");case"chiseled_tuff":return n("chiseled_tuff","chiseled_tuff_top");case"deepslate":return n("deepslate","deepslate_top");case"basalt":return n("basalt_side","basalt_top");case"polished_basalt":return n("polished_basalt_side","polished_basalt_top");case"blackstone":return n("blackstone","blackstone_top");case"ochre_froglight":return n("ochre_froglight_side","ochre_froglight_top");case"cactus":return n("cactus_side","cactus_top","cactus_bottom");case"tinted_glass":return t("tinted_glass")}if(s=i.match(/^(.+)_trapdoor$/))return t(i==="oak_trapdoor"?"trapdoor":i);if(s=i.match(/^(.+)_door$/)){let l=e.includes("upper")?"upper":"lower",c=s[1]==="oak"?"wood":s[1];return t(/^(wood|spruce|birch|jungle|acacia|dark_oak|iron)$/.test(c)?"door_"+c+"_"+l:s[1]+"_door_"+(l==="upper"?"top":"bottom"))}return t(wg(i))}var lr="#77ab2f",Eg="#8fbf5a",Ti=i=>/^redstone_dust/.test(i)?"#e0180f":/^(grass_top|tallgrass|fern|double_plant_(fern|grass)_(top|bottom))$/.test(i)?Eg:{leaves_oak:lr,leaves_jungle:lr,leaves_acacia:lr,leaves_big_oak:lr,vine:lr,leaves_birch:"#80a755",leaves_spruce:"#619961",mangrove_leaves:"#92c648",water_still_grey:"#3f76e4"}[i]||"";var bu={left:[-1,0,0],right:[1,0,0],d:[0,-1,0],u:[0,1,0],front:[0,0,-1],back:[0,0,1]},Rg=["left","right","d","u","front","back"],Ot={front:"back",back:"front",left:"right",right:"left",u:"d",d:"u"},ri={back:"left",left:"front",front:"right",right:"back"},Cg=/(_slab|_stairs|_wall|_fence|_fence_gate|_trapdoor|_door|_pane|_carpet|_button|_pressure_plate|_sign|_banner|_candle|_bed|_head|_skull|_leaves|_coral|_coral_fan|_sapling|_tulip|_shelf)$|^(iron_bars|water|lava|lantern|soul_lantern|torch|wall_torch|soul_torch|redstone_torch|candle|chain|iron_chain|campfire|soul_campfire|lectern|flower_pot|ladder|vine|hopper|cauldron|water_cauldron|chest|ender_chest|decorated_pot|bamboo|dirt_path|farmland|composter|bell|grindstone|anvil|stonecutter|brewing_stand|lever|lightning_rod|end_rod|cobweb|scaffolding|item_frame|glow_item_frame|cake|sea_pickle|turtle_egg|lily_pad|snow|glow_lichen|hanging_roots|spore_blossom|pointed_dripstone|big_dripleaf|azalea|flowering_azalea|moss_carpet|pink_petals|leaf_litter|sugar_cane|tripwire_hook|armor_stand|painting|player_head|conduit|beacon|enchanting_table|cactus|rail|air|barrier|redstone_wire|repeater|comparator|piston|sticky_piston)$/,Mu=(i,e)=>/_slab$/.test(i)?e.includes("double"):!Cg.test(i)&&!si(i)&&!/glass$/.test(i),yu=(i,e)=>Mu(i,e)||/glass$/.test(i);function hr(i,{turn:e=0}={}){let t=new Map(i.map(r=>[r[0]*65536+r[1]*256+r[2],r])),n=(r,a,l)=>t.get(r*65536+a*256+l),s=[];for(let r of i){let d=function(g,u,b,E,S,I,N=f,P={}){let F=typeof N=="string"?()=>N:Ee=>N[Ee],O=g/16,q=u/16,B=b/16,Y=E/16,k=S/16,W=I/16,le={front:[[O,k,B,O,q,B,Y,q,B,Y,k,B],g,16-S,E,16-u],back:[[Y,k,W,Y,q,W,O,q,W,O,k,W],16-E,16-S,16-g,16-u],left:[[O,k,W,O,q,W,O,q,B,O,k,B],16-I,16-S,16-b,16-u],right:[[Y,k,B,Y,q,B,Y,q,W,Y,k,W],b,16-S,I,16-u],u:[[O,k,W,O,k,B,Y,k,B,Y,k,W],g,16-I,E,16-b],d:[[O,q,B,O,q,W,Y,q,W,Y,q,B],g,b,E,I]},de={left:g<=0,right:E>=16,d:u<=0,u:S>=16,front:b<=0,back:I>=16};for(let Ee of Rg){if(P.only&&!P.only.includes(Ee))continue;let Z=F(Ee);if(!Z)continue;if(de[Ee]&&!P.keep){let Ae=p(Ee);if(Ae&&(Mu(Ae[3],Ae[4])||Ae[3]===o&&/glass$|^water$/.test(o)))continue}let[re,...ae]=le[Ee],[G,Q,oe,we]=P.uv?.[Ee]||P.uv?.all||ae,ne=[G,Q,G,we,oe,we,oe,Q],De=P.rot?.[Ee]||0;(Ee==="u"||Ee==="d")&&!P.uv&&!P.rot&&(De=Ee==="u"?e:(4-e)%4);for(let Ae=0;Ae<De;Ae++)ne=ne.map((Oe,rt)=>rt%2?16-ne[rt-1]:ne[rt+1]);P.flip&&(ne=ne.map((Ae,Oe)=>Oe%2?Ae:16-Ae)),s.push([Z,x(re,P.tilt),ne.map(Ae=>Ae/16),Ti(Z),Ee,r])}},x=function(g,u){let b=g.slice();if(u){let[E,S,I,N,P]=u,F=Math.sin(S*Math.PI/180),O=Math.cos(S*Math.PI/180);for(let q=0;q<12;q+=3){let B=b[q]-I/16,Y=b[q+1]-N/16,k=b[q+2]-P/16,[W,le,de]=E==="x"?[B,Y*O-k*F,Y*F+k*O]:E==="z"?[B*O-Y*F,B*F+Y*O,k]:[B*O+k*F,Y,k*O-B*F];b[q]=W+I/16,b[q+1]=le+N/16,b[q+2]=de+P/16}}for(let E=0;E<12;E+=3)b[E]+=a,b[E+1]+=l,b[E+2]+=c;return b},[a,l,c,o,h]=r,p=(g,u=0)=>{let[b,E,S]=bu[g];return n(a+b,l+E+u,c+S)},f=xo(o,h),w=(g,u,b=[0,0,0,1,1,1,1,0])=>s.push([u,x(g.map(E=>E/16)),b,Ti(u),"x",r]),_=(g,u=0,b=16,E=7.2)=>{let S=8-E,I=8+E;w([S,b,S,S,u,S,I,u,I,I,b,I],g),w([S,b,I,S,u,I,I,u,S,I,b,S],g)},m=(g,u,b,E,S,I,N,P,F)=>{let O={front:[u,E,S,N],back:[16-S,16-N,16-u,16-E],left:[E,16-S,N,16-u],right:[16-N,u,16-E,S]}[g];d(O[0],b,O[1],O[2],I,O[3],P,F)},y=$t(h),R=/(^|\+)top/.test(h),A=(g,u)=>g?yu(g[3],g[4])?!/^(melon|pumpkin|carved_pumpkin|jack_o_lantern|barrier)$/.test(g[3]):/_stairs$/.test(g[3])?$t(g[4])===Ot[u]:!1:!1,C=(g,u)=>/_fence_gate$/.test(g[3])&&/left|right/.test($t(g[4])||"front")!==/left|right/.test(u);if(/_slab$/.test(o))h.includes("double")?d(0,0,0,16,16,16):d(0,R?8:0,0,16,R?16:8,16);else if(/_stairs$/.test(o)){let g=y||"back",u=W=>/(^|\+)top/.test(W[4])===R,b=W=>W&&/_stairs$/.test(W[3])&&u(W),E=W=>{let le=p(W);return!b(le)||$t(le[4])!==g},S="straight",I="",N=p(g),P=p(Ot[g]),F=W=>/left|right/.test($t(W[4]))!==/left|right/.test(g);b(N)&&F(N)&&E(Ot[$t(N[4])])?(S="outer",I=$t(N[4])):b(P)&&F(P)&&E($t(P[4]))&&(S="inner",I=$t(P[4]));let O=R?0:8,q=R?8:16,B=W=>({left:[0,0,8,16],right:[8,0,16,16],front:[0,0,16,8],back:[0,8,16,16]})[W],Y=(W,le)=>[Math.max(W[0],le[0]),Math.max(W[1],le[1]),Math.min(W[2],le[2]),Math.min(W[3],le[3])];d(0,R?8:0,0,16,R?16:8,16);let k=W=>d(W[0],O,W[1],W[2],q,W[3]);S==="outer"?k(Y(B(g),B(I))):(k(B(g)),S==="inner"&&k(Y(B(Ot[g]),B(I))))}else if(/_fence$/.test(o)){if(d(6,0,6,10,16,10),!/(^|\+)post/.test(h))for(let g of["front","back","left","right"]){let u=p(g);if(!(!u||!(/_fence$/.test(u[3])&&/nether/.test(u[3])===/nether/.test(o)||C(u,g)||A(u,g))))for(let[b,E]of[[6,9],[12,15]])m(g,7,b,0,9,E,6)}}else if(/_fence_gate$/.test(o)){let g=y||"front",u=/(^|\+)open/.test(h),b=[p(ri[g]),p(Ot[ri[g]])].some(S=>S&&/_wall$/.test(S[3]))?-3:0,E=(S,I,N,P,F,O)=>m(g,S,I+b,N,P,F+b,O,f,{keep:1});if(E(0,5,7,2,16,9),E(14,5,7,16,16,9),u)for(let S of[0,14])E(S,6,13,S+2,15,15),E(S,6,9,S+2,9,13),E(S,12,9,S+2,15,13);else{E(6,6,7,10,15,9);for(let S of[2,10])E(S,6,7,S+4,9,9),E(S,12,7,S+4,15,9)}}else if(/_wall$/.test(o)){let g=["front","back","left","right"].filter(S=>{let I=p(S);return I&&(/_wall$|_pane$|^iron_bars$/.test(I[3])||C(I,S)||A(I,S))}),u=p("u"),b=g.length===2&&Ot[g[0]]===g[1],E=u&&yu(u[3],u[4]);(!b||u&&!E&&!/_wall$/.test(u[3]))&&d(4,0,4,12,16,12);for(let S of g)m(S,5,0,0,11,E||u&&/_wall$/.test(u[3])?16:14,b?8:5)}else if(/_pane$/.test(o)||o==="iron_bars"){let g=o==="iron_bars"?"iron_bars":o==="glass_pane"?"glass":"glass_"+o.replace("_stained_glass_pane","").replace("light_gray","silver"),u=o==="iron_bars"?"iron_bars":o==="glass_pane"?"glass_pane_top":"glass_pane_top_"+o.replace("_stained_glass_pane","").replace("light_gray","silver"),b=["front","back","left","right"].filter(I=>{let N=p(I);return N&&(/_pane$|_wall$|^iron_bars$/.test(N[3])||A(N,I))}),E=I=>p(I)?.[3]===o,S=(I,N,P)=>{let F=/left|right/.test(I);m(I,7,0,N,9,16,P,g,{only:F?["front","back"]:["left","right"],keep:1}),m(I,7,0,N,9,16,P,u,{only:["u","d"].filter(q=>!E(q)),uv:{all:[7,0,9,16]},keep:1})};if(!b.length)d(7,0,7,9,16,9,u,{uv:{all:[7,0,9,16]}});else{for(let I of b)S(I,0,b.includes(Ot[I])?8:9);b.length===1&&m(b[0],7,0,7,9,16,9,u,{only:[Ot[b[0]]],uv:{all:[7,0,9,16]},keep:1})}}else if(/trapdoor$/.test(o)){let g=y||"front",u={u:{front:0,left:3,back:2,right:1}[g],d:{front:0,left:1,back:2,right:3}[g]};/(^|\+)open/.test(h)?m(g,0,0,13,16,16,16):d(0,R?13:0,0,16,R?16:3,16,f,{rot:u,uv:{front:[0,0,16,3],back:[0,0,16,3],left:[0,0,16,3],right:[0,0,16,3]}})}else if(/_door$/.test(o)){let g=y||"front",u=h.includes("hinge_right");/(^|\+)open/.test(h)&&(g=u?ri[g]:Ot[ri[g]]),m(g,0,0,0,16,16,3,f,{keep:1,flip:u})}else if(/_leaves$/.test(o))d(0,0,0,16,16,16);else if(/_carpet$/.test(o))d(0,0,0,16,1,16);else if(o==="snow")d(0,0,0,16,2,16);else if(o==="water")d(0,0,0,16,p("u")?.[3]==="water"?16:14,16,f,{only:p("u")?.[3]==="water"?["front","back","left","right"]:void 0});else if(o==="dirt_path"||o==="farmland")d(0,0,0,16,15,16);else if(/_pressure_plate$/.test(o))d(1,0,1,15,1,15);else if(/_button$/.test(o))y?m(y,5,6,14,11,10,16):R?d(5,14,6,11,16,10):d(5,0,6,11,2,10);else if(/_banner$/.test(o)){let g="banner:"+o.replace("_banner",""),u=ar(h),b=!/standing/.test(h),E=n(a,l-1,c);if(u.length){let S="cloth:"+o.replace("_banner","")+"|"+u.map(N=>N.join("_")).join("+"),I=E&&/_banner$/.test(E[3])&&$t(E[4])===$t(h)?-3:-14;b?m(y||"front",1.35,I,14.7,14.65,13,15.3,S,{uv:{all:[0,0,16,(13-I)/27*16]},keep:1}):(d(7.4,0,7.4,8.6,28,8.6,"planks_oak"),m(y||"front",1.35,1.5,6.7,14.65,28.5,7.3,S,{uv:{all:[0,0,16,16]},keep:1}))}else/standing/.test(h)?(d(7.4,0,7.4,8.6,28,8.6,"planks_oak"),m(y||"front",1.35,1.5,6.7,14.65,28.5,7.3,g,{uv:{all:[0,0,16,16]},keep:1})):m(y||"front",1.35,-14,14.7,14.65,13,15.3,g,{uv:{all:[0,0,16,16]},keep:1})}else if(/_sign$/.test(o)){let g="planks_"+(o.startsWith("spruce")?"spruce":o.startsWith("dark_oak")?"big_oak":o.split("_")[0]);/hanging/.test(o)?(m(y||"front",1,0,7,15,10,9,g),m(y||"front",3,10,7.9,4,16,8.1,"chain2"),m(y||"front",12,10,7.9,13,16,8.1,"chain2")):/standing/.test(h)?(d(7.3,0,7.3,8.7,9,8.7,g),m(y||"front",0,9,7.3,16,17,8.7,g,{keep:1})):m(y||"front",0,4.5,14.3,16,12.5,15.7,g,{keep:1})}else if(/lantern$/.test(o)&&!/jack|sea/.test(o)){let g=/hanging/.test(h)?1:0,u=[0,2,6,9],b=[1,0,5,2];d(5,g,5,11,g+7,11,o,{uv:{front:u,back:u,left:u,right:u,u:[0,9,6,15],d:[0,9,6,15]},keep:1}),d(6,g+7,6,10,g+9,10,o,{uv:{front:b,back:b,left:b,right:b,u:[1,10,5,14],d:[1,10,5,14]}});let E=1.06,S=(I,N,P,F)=>{w([8-E,N,8-E,8-E,I,8-E,8+E,I,8+E,8+E,N,8+E],o,[11/16,P,11/16,F,14/16,F,14/16,P]),w([8-E,N,8+E,8-E,I,8+E,8+E,I,8-E,8+E,N,8-E],o,[11/16,P,11/16,F,14/16,F,14/16,P])};g?S(10,16,6/16,12/16):S(9,11,10/16,12/16)}else if(/chain$/.test(o)){let g=cr(h),u=1.06,b=[[0,3],[3,6]];for(let[E,S]of[[0,1],[1,-1]]){let[I,N]=b[E].map(F=>F/16),P=[8-u,16,8-u*S,8-u,0,8-u*S,8+u,0,8+u*S,8+u,16,8+u*S];w(g==="y"?P:P.map((F,O)=>g==="x"?P[[1,0,2][O%3]+O-O%3]:P[[0,2,1][O%3]+O-O%3]),"chain2",[I,0,I,1,N,1,N,0])}}else if(/campfire$/.test(o)){let g=y||"front",u="campfire_log",b=/unlit/.test(h)?u:"campfire_log_lit",E=[0,0,16,4],S=[0,4,4,8],I={front:S,back:S,left:E,right:E,u:E,d:E},N={front:E,back:E,left:S,right:S,u:E,d:E};d(1,0,0,5,4,16,u,{uv:I,rot:{u:1,d:1}}),d(11,0,0,15,4,16,u,{uv:I,rot:{u:1,d:1}}),d(0,3,11,16,7,15,b,{uv:N}),d(0,3,1,16,7,5,b,{uv:N}),d(5,0,0,11,1,16,b,{uv:{all:[0,8,6,16]}}),/unlit/.test(h)||_("campfire",1,17,5.6)}else if(/torch$/.test(o)){let g=o==="soul_torch"?"soul_torch":/redstone/.test(o)?"redstone_torch_on":"torch_on",u={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,14,9,16]};if(!y)d(7,0,7,9,10,9,g,{uv:u});else{let[,,b]=[0,0,{left:1,right:-1,front:1,back:-1}[y]],E=/left|right/.test(y)?"z":"x",[S,I]=E==="z"?[8+8*b,8]:[8,8+8*b];d(S-1,3.5,I-1,S+1,13.5,I+1,g,{uv:u,keep:1,tilt:[E,E==="z"?22.5*b:-22.5*b,S,3.5,I]})}}else if(/candle$/.test(o)){let g=+(h.match(/\d/)||[1])[0],u=o+(/unlit/.test(h)?"":"_lit"),b=[[[7,7,6]],[[5,7,5],[9,6,6]],[[7,9,3],[5,6,5],[8,5,6]],[[5,5,3],[8,5,5],[5,8,5],[8,8,6]]][Math.min(4,g)-1];for(let[E,S,I]of b)d(E,0,S,E+2,I,S+2,u,{uv:{front:[0,8,2,8+I],back:[0,8,2,8+I],left:[0,8,2,8+I],right:[0,8,2,8+I],u:[0,6,2,8],d:[0,6,2,8]}})}else if(o==="lectern"){let g=y||"front";d(0,0,0,16,2,16,{u:"lectern_base",d:"planks_oak",front:"lectern_base",back:"lectern_base",left:"lectern_base",right:"lectern_base"},{uv:{front:[0,14,16,16],back:[0,14,16,16],left:[0,14,16,16],right:[0,14,16,16]}}),m(g,4,2,4,12,15,12,{[g]:"lectern_front",[Ot[g]]:"lectern_front",[ri[g]]:"lectern_sides",[Ot[ri[g]]]:"lectern_sides"},{uv:{[g]:[0,0,8,13],[Ot[g]]:[8,3,16,16],[ri[g]]:[2,8,15,16],[Ot[ri[g]]]:[2,8,15,16]},rot:{}});let u=/left|right/.test(g)?"z":"x",b={front:22.5,back:-22.5,left:-22.5,right:22.5}[g]*-1;m(g,0,12,3,16,16,16,{u:"lectern_top",d:"planks_oak",front:"lectern_sides",back:"lectern_sides",left:"lectern_sides",right:"lectern_sides"},{keep:1,uv:{front:[0,0,16,4],back:[0,0,16,4],left:[0,4,13,8],right:[0,4,13,8],u:[0,1,16,14],d:[0,0,16,13]},rot:{u:{front:0,left:3,back:2,right:1}[g]},tilt:[u,b,8,14,8]})}else if(o==="flower_pot"){d(5,0,5,11,6,11,"flower_pot"),d(6,3.9,6,10,4,10,"dirt",{only:["u"]});let g=h.replace(/^potted_/,"");if(g){let u=si(g)||si(g+"_sapling");g==="cactus"?d(6,4,6,10,16,10,"cactus_side"):g==="bamboo"?(d(7,0,7,9,16,9,"bamboo_stem",{uv:{all:[0,0,2,16]}}),_("bamboo_singleleaf",2,16)):/azalea/.test(g)?(_((/flowering/.test(g),"azalea_plant"),4,16,6),d(4,8,4,12,15,12,/flowering/.test(g)?"flowering_azalea_side":"azalea_side")):u&&_(Array.isArray(u)?u[0]:u,4,20)}}else if(o==="bamboo")d(6.5,0,6.5,9.5,16,9.5,"bamboo_stem",{uv:{all:[0,0,3,16],u:[13,0,16,3],d:[13,0,16,3]}}),(/leaf|large/.test(h)||!p("u"))&&_("bamboo_leaf");else if(/^(flowering_)?azalea$/.test(o))_("azalea_plant",0,16,6),d(0,5,0,16,16,16,{u:o==="azalea"?"azalea_top":"flowering_azalea_top",front:o+"_side",back:o+"_side",left:o+"_side",right:o+"_side"},{keep:1});else if(o==="pink_petals")d(0,0,0,16,.4,16,"pink_petals",{only:["u"],uv:{u:[0,0,16,16]}});else if(o==="ladder")m(y||"front",0,0,15.2,16,16,15.3,"ladder",{keep:1,only:["front","back","left","right"].filter(g=>g===(y||"front")||g===Ot[y||"front"])});else if(o==="vine")for(let g of h.split("+").filter(u=>bu[u]))m(g,0,0,.8,16,16,.9,"vine",{keep:1,only:[g,Ot[g]]});else if(si(o)){let g=si(o);Array.isArray(g)?(_(g[0]),p("u")?.[3]!==o&&!/upper/.test(h)?_(g[1],16,32):/upper/.test(h)&&(s.length-=2,_(g[1]))):_(g)}else if(o==="hopper")d(0,10,0,16,16,16,{u:"hopper_top",d:"hopper_outside",front:"hopper_outside",back:"hopper_outside",left:"hopper_outside",right:"hopper_outside"},{keep:1}),d(4,4,4,12,10,12,"hopper_outside"),y?m(y,6,4,0,10,8,4,"hopper_outside"):d(6,0,6,10,4,10,"hopper_outside");else if(/chest$/.test(o)){let g=y||"front";d(1,0,1,15,14,15,{u:"chest_top",d:"chest_top",front:"chest_side",back:"chest_side",left:"chest_side",right:"chest_side",[g]:"chest_front"},{keep:1}),m(g,7,7,0,9,11,1,"iron_block")}else if(o==="decorated_pot")d(1,0,1,15,16,15,"decorated_pot_side",{keep:1,uv:{all:[0,0,16,16],u:[0,0,14,14],d:[0,0,14,14]}}),d(5,16,5,11,17,11,"hardened_clay"),d(4,17,4,12,20,12,"hardened_clay");else if(/^(water_)?cauldron$/.test(o)){d(0,3,0,16,16,16,f,{keep:1});for(let[g,u]of[[0,0],[12,0],[0,12],[12,12]])d(g,0,u,g+4,3,u+4,"cauldron_side");o!=="cauldron"&&d(2,14,2,14,15.9,14,"water_still_grey",{only:["u"]})}else if(o==="lightning_rod")d(7,0,7,9,12,9,"lightning_rod",{uv:{all:[0,4,2,16],u:[2,0,4,2],d:[2,0,4,2]}}),d(6,12,6,10,16,10,"lightning_rod",{uv:{all:[0,0,4,4],u:[4,0,8,4]}});else if(/_bed$/.test(o))d(0,3,0,16,9,16,"wool_colored_"+o.replace("_bed","").replace("light_gray","silver")),/head/.test(h)&&m(y||"back",1,9,.5,15,9.6,8,"wool_colored_white");else if(o==="enchanting_table")d(0,0,0,16,12,16,{u:"enchanting_table_top",d:"obsidian",front:"enchanting_table_side",back:"enchanting_table_side",left:"enchanting_table_side",right:"enchanting_table_side"});else if(/anvil$/.test(o)){let g=/left|right/.test(y)?"left":"front";d(2,0,2,14,4,14,"anvil_base"),m(g,4,4,3,12,5,13,"anvil_base"),m(g,6,5,4,10,10,12,"anvil_base"),m(g,3,10,0,13,16,16,"anvil_base",{keep:1})}else if(o==="stonecutter")d(0,0,0,16,9,16,{u:"stonecutter2_top",d:"stonecutter2_bottom",front:"stonecutter2_side",back:"stonecutter2_side",left:"stonecutter2_side",right:"stonecutter2_side"});else if(/_(head|skull)$/.test(o))y&&!/floor/.test(h)?m(y,4,4,8,12,12,16,"planks_big_oak"):d(4,0,4,12,8,12,"planks_big_oak");else if(/item_frame$/.test(o))m(y||"front",2,2,15,14,14,16,"item_frame");else if(/_shelf$/.test(o))m(y||"front",0,0,11,16,16,16,o);else if(o==="lever"){let g={front:[7,6,9,16],back:[7,6,9,16],left:[7,6,9,16],right:[7,6,9,16],u:[7,6,9,8],d:[7,6,9,8]};y?(m(y,5,4,13,11,12,16,"cobblestone"),m(y,7,7,5,9,9,13,"lever",{uv:{all:[7,8,9,16]}})):(d(5,0,4,11,3,12,"cobblestone"),d(7,3,7,9,12,9,"lever",{uv:g}))}else if(o==="redstone_wire"){let g=E=>{let S=p(E);return S&&/^(redstone_wire|repeater|comparator|redstone_torch|lever|redstone_block|dispenser|observer)$/.test(S[3])},u=g("left")||g("right"),b=g("front")||g("back");u===b?d(0,0,0,16,.3,16,"redstone_dust_cross",{only:["u"]}):d(0,0,0,16,.3,16,"redstone_dust_line",{only:["u"],rot:{u:u?1:0}})}else if(o==="repeater"||o==="comparator"){let g=y||"front",u={front:[7,6,9,11],back:[7,6,9,11],left:[7,6,9,11],right:[7,6,9,11],u:[7,6,9,8]},b={front:0,left:3,back:2,right:1}[g];d(0,0,0,16,2,16,{u:o+"_off",d:"stone_slab_top",front:"stone_slab_top",back:"stone_slab_top",left:"stone_slab_top",right:"stone_slab_top"},{rot:{u:b}});let E=(S,I)=>m(g,S,2,I,S+2,7,I+2,"redstone_torch_off",{uv:u});o==="repeater"?(E(7,2),E(7,4+2*+(/delay_(\d)/.exec(h)?.[1]||1))):(E(7,2),E(4,11),E(10,11))}else if(/^(sticky_)?piston$/.test(o)){let g=/(^|\+)up/.test(h)?"u":/(^|\+)down/.test(h)?"d":y||"u",u={u:"d",d:"u",...Ot}[g],b={};for(let S of["u","d","front","back","left","right"])b[S]=S===g?o==="piston"?"planks_oak":"piston_top_sticky":S===u?"piston_bottom":"piston_side";let E=g==="u"?{}:g==="d"?{front:2,back:2,left:2,right:2}:{front:{u:0,d:2,left:1,right:3},back:{u:2,d:0,left:3,right:1},left:{u:3,d:3,front:3,back:1},right:{u:1,d:1,front:1,back:3}}[g];d(0,0,0,16,16,16,b,{rot:E})}else if(o==="end_rod")d(7,0,7,9,16,9,"quartz_block_side");else if(o==="bell")d(5,4,5,11,11,11,"gold_block"),d(4,4,4,12,6,12,"gold_block"),d(7,11,7,9,16,9,"planks_big_oak");else{let g=o.match(/_(log|wood|stem)$|^(hay_block|.*basalt|.*pillar)$/),u=g?cr(h):"y",b=u==="x"?{front:1,back:1,u:1,d:1}:u==="z"?{left:1,right:1}:null;/^(loom|crafting_table|furnace|smoker|blast_furnace|cartography_table|chiseled_bookshelf|beehive|barrel)$/.test(o)?d(0,0,0,16,16,16,f,{rot:{u:{front:0,left:3,back:2,right:1}[y||"front"]}}):d(0,0,0,16,16,16,f,b?{rot:b}:{})}}return s}var vo=`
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
`.trim().split(/\s+/);var Jl=i=>/_banner$/.test(i[3])&&ar(i[4]).length>0,Zl=new Map;function Ig(i){if(Zl.has(i))return Zl.get(i);let[e,t]=i.slice(6).split("|"),n=new Bn(_u(e,ar(t)),20,40,Xt);return Object.assign(n,{colorSpace:bt,magFilter:ut,minFilter:qt,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),Zl.set(i,n),n}function Kl(i,{W:e,D:t,mark:n}){let s=new Map;for(let r of i){let a=r[0]+(n&&r[5][6]==="guess"?"!":"");s.has(a)||s.set(a,[]),s.get(a).push(r)}return[...s].map(([r,a])=>{let l=[],c=[],o=[];a.forEach(([,d,x],w)=>{for(let m=0;m<4;m++)l.push(d[m*3]-e/2,d[m*3+1],t/2-d[m*3+2]),c.push(x[m*2],x[m*2+1]);let _=w*4;o.push(_,_+1,_+2,_,_+2,_+3)});let h=new jt;h.setAttribute("position",new Gt(l,3)),h.setAttribute("uv",new Gt(c,2)),h.setIndex(o),h.computeVertexNormals();let p=r.endsWith("!"),f=new wt(h,new gi({map:Ig(p?r.slice(0,-1):r),color:p?"#ff9b3a":"#ffffff"}));return f.castShadow=f.receiveShadow=!0,f.userData={rows:a.map(d=>d[5]),worn:!0,pick:!0},f})}var Su=(i,e)=>Kl(hr(i).filter(t=>t[0].startsWith("cloth:")),e);var wu={white:"#e9ecec",light_gray:"#9d9d97",gray:"#474f52",black:"#1d1d21",brown:"#835432",red:"#b02e26",orange:"#f9801d",yellow:"#fed83d",lime:"#80c71f",green:"#5e7c16",cyan:"#169c9c",light_blue:"#3ab3da",blue:"#3c44aa",purple:"#8932b8",magenta:"#c74ebd",pink:"#f38baa"},xt=16,ai=null,Ru=new Set,jl=()=>ai,Cu=i=>Ru.add(i);async function Iu(i){let e=await createImageBitmap(i),t=e.width/xt;if(t!==40||vo.length>t*(e.height/xt))throw new Error("\uADF8\uB9BC \uBB36\uC74C\uC774 \uB2E4\uB985\uB2C8\uB2E4");let n=Object.assign(document.createElement("canvas"),{width:e.width,height:e.height}),s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,n.width,n.height).data,a=[...vo,...Object.keys(wu).map(h=>"banner:"+h),"plain"],l=new Uint8Array(a.length*xt*xt*4),c=new Map(a.map((h,p)=>[h,p]));a.forEach((h,p)=>{let f=p*xt*xt*4;if(p<vo.length){let x=p%t*xt,w=Math.floor(p/t)*xt;for(let _=0;_<xt;_++){let m=((w+_)*n.width+x)*4;l.set(r.subarray(m,m+xt*4),f+_*xt*4)}return}let d=h==="plain"?[255,255,255]:[1,3,5].map(x=>parseInt(wu[h.slice(7)].slice(x,x+2),16));for(let x=0;x<xt*xt;x++){let w=x%xt,_=Math.floor(x/xt),m=h==="plain"?1:(w===0||w===15||_===15?.8:1)-(w*7+_*5)%3*.02;for(let y=0;y<3;y++)l[f+x*4+y]=d[y]*m;l[f+x*4+3]=255}});let o=new mi(l,xt,xt,a.length);Object.assign(o,{format:Xt,type:Nt,colorSpace:bt,magFilter:ut,minFilter:qt,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),ai={tex:o,index:c,data:l};for(let h of Ru)h()}var Tu=i=>new Xe(i);function Pu(i){if(!ai)return null;let e=si(i),t=Array.isArray(e)?e[1]:e||xo(i).front;/_banner$/.test(i)&&(t="banner:"+i.replace("_banner","")),i==="glass_pane"?t="glass":/_stained_glass_pane$/.test(i)&&(t="glass_"+i.replace("_stained_glass_pane","").replace("light_gray","silver"));let n=ai.index.get(t);if(n===void 0)return null;let s=Object.assign(document.createElement("canvas"),{width:xt,height:xt}),r=s.getContext("2d"),a=r.createImageData(xt,xt),l=n*xt*xt*4,c=Ti(t),o=c?[1,3,5].map(h=>parseInt(c.slice(h,h+2),16)/255):[1,1,1];for(let h=0;h<a.data.length;h++)a.data[h]=ai.data[l+h]*(h%4<3?o[h%4]:1);return r.putImageData(a,0,0),s.style.cssText="position:static;cursor:inherit;width:100%;height:100%;display:block;border-radius:inherit;image-rendering:pixelated",s}function Au(i){let e=new gi({vertexColors:!0,transparent:i,depthWrite:!i,opacity:i?.72:1});return e.onBeforeCompile=t=>{t.uniforms.tiles={value:ai.tex},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 tile;varying vec3 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTile=tile;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tiles;varying vec3 vTile;`).replace("#include <map_fragment>",`vec4 bit=texture(tiles,vec3(vTile.xy,floor(vTile.z+.5)));${i?"":"if(bit.a<.42)discard;bit.a=1.;"}diffuseColor*=bit;`)},e.customProgramCacheKey=()=>i?"worn-clear":"worn",e}var Eu=/^water|^glass_|^(ice|slime|honey_)/;function Lu(i,{W:e,D:t,focus:n,mark:s,turn:r=0}){let a=n?i.filter(d=>d[3]===n):i,l=n?i.filter(d=>d[3]!==n):[],c=[],o=(d,x)=>{let w=d.flatMap(S=>S[4]==="x"?[S,null].map((I,N)=>[S,N]):[[S,0]]),_=w.length,m=new Float32Array(_*12),y=new Float32Array(_*12),R=new Float32Array(_*12),A=new Float32Array(_*12),C=new Uint32Array(_*6),g=new Array(_),u=new Map;w.forEach(([[S,I,N,P,F,O],q],B)=>{let Y=ai.index.get(S),k=P||"#ffffff";Y===void 0&&(Y=ai.index.get("plain"),k=wi(O[3]));let W=s&&O[6]==="guess",le=k+W;if(!u.has(le)){let ae=Tu(k);W&&ae.multiply(Tu("#ff9b3a")),u.set(le,ae)}let de=u.get(le),Ee=[];for(let ae=0;ae<4;ae++){let G=I[ae*3]-e/2,Q=I[ae*3+1],oe=t/2-I[ae*3+2],we=B*12+ae*3;Ee.push([G,Q,oe]),m.set([G,Q,oe],we),R.set([N[ae*2],N[ae*2+1],Y],we),A.set([de.r,de.g,de.b],we)}let Z=[0,1,0];if(F!=="x"){let[ae,G,Q]=[Ee[1].map((we,ne)=>we-Ee[0][ne]),Ee[2].map((we,ne)=>we-Ee[0][ne])].concat(0);Z=[ae[1]*G[2]-ae[2]*G[1],ae[2]*G[0]-ae[0]*G[2],ae[0]*G[1]-ae[1]*G[0]];let oe=Math.hypot(...Z)||1;Z=Z.map(we=>we/oe)}for(let ae=0;ae<4;ae++)y.set(Z,B*12+ae*3);let re=B*4;C.set(q?[re,re+2,re+1,re,re+3,re+2]:[re,re+1,re+2,re,re+2,re+3],B*6),g[B]=O});let b=new jt;for(let[S,I]of[["position",m],["normal",y],["tile",R],["color",A]])b.setAttribute(S,new Vt(I,3));b.setIndex(new Vt(C,1));let E=new wt(b,x);return E.userData={rows:g,worn:!0,pick:!0},E},h=hr(a,{turn:r}),p=h.filter(d=>!Eu.test(d[0])&&!d[0].startsWith("cloth:")),f=h.filter(d=>Eu.test(d[0]));if(p.length){let d=o(p,Au(!1));d.castShadow=d.receiveShadow=!0,c.push(d)}if(f.length){let d=o(f,Au(!0));d.receiveShadow=!0,d.renderOrder=2,c.push(d)}if(c.push(...Kl(h.filter(d=>d[0].startsWith("cloth:")),{W:e,D:t,mark:s})),l.length){let d=o(hr(l,{turn:r}),new sn({color:10466500,transparent:!0,opacity:.045,depthWrite:!1}));d.userData.pick=!1,d.renderOrder=3,c.push(d)}return c}var Pg=Object.fromEntries("smooth_quartz \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBE14\uB85D gray_concrete \uD68C\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 smooth_quartz_slab \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uBC18_\uBE14\uB85D andesite_slab \uC548\uC0B0\uC554_\uBC18_\uBE14\uB85D gray_stained_glass_pane \uD68C\uC0C9_\uC0C9\uC720\uB9AC\uD310 jungle_planks \uC815\uAE00\uB098\uBB34_\uD310\uC790 cyan_stained_glass \uCCAD\uB85D\uC0C9_\uC0C9\uC720\uB9AC smooth_quartz_stairs \uB9E4\uB044\uB7EC\uC6B4_\uC11D\uC601_\uACC4\uB2E8 polished_deepslate_wall \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uB2F4\uC7A5 brown_wool \uAC08\uC0C9_\uC591\uD138 cyan_concrete \uCCAD\uB85D\uC0C9_\uCF58\uD06C\uB9AC\uD2B8 black_stained_glass_pane \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC\uD310 stone_slab \uB3CC_\uBC18_\uBE14\uB85D black_carpet \uAC80\uC740\uC0C9_\uC591\uD0C4\uC790 polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554 acacia_trapdoor \uC544\uCE74\uC2DC\uC544\uB098\uBB34_\uB2E4\uB77D\uBB38 lantern \uB79C\uD134 gray_wool \uD68C\uC0C9_\uC591\uD138 iron_trapdoor \uCCA0_\uB2E4\uB77D\uBB38 white_carpet \uD770\uC0C9_\uC591\uD0C4\uC790 sea_lantern \uBC14\uB2E4_\uB79C\uD134 dark_oak_trapdoor \uC9D9\uC740_\uCC38\uB098\uBB34_\uB2E4\uB77D\uBB38 polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554 gray_carpet \uD68C\uC0C9_\uC591\uD0C4\uC790 cyan_carpet \uCCAD\uB85D\uC0C9_\uC591\uD0C4\uC790 light_gray_carpet \uD68C\uBC31\uC0C9_\uC591\uD0C4\uC790 black_wool \uAC80\uC740\uC0C9_\uC591\uD138 water \uBB3C dark_oak_door \uC9D9\uC740_\uCC38\uB098\uBB34_\uBB38 flower_pot \uD654\uBD84 red_carpet \uBE68\uAC04\uC0C9_\uC591\uD0C4\uC790 grass_block \uC794\uB514_\uBE14\uB85D azure_bluet \uC120\uC560\uAE30\uBCC4\uAF43 oak_leaves \uCC38\uB098\uBB34_\uC78E red_tulip \uBE68\uAC04\uC0C9_\uD2A4\uB9BD stone \uB3CC polished_deepslate \uC724\uB098\uB294_\uC2EC\uCE35\uC554 oak_planks \uCC38\uB098\uBB34_\uD310\uC790 spruce_planks \uAC00\uBB38\uBE44\uB098\uBB34_\uD310\uC790 bricks \uBCBD\uB3CC glass \uC720\uB9AC glass_pane \uC720\uB9AC\uD310 white_wool \uD770\uC0C9_\uC591\uD138 red_wool \uBE68\uAC04\uC0C9_\uC591\uD138 poppy \uC591\uADC0\uBE44 dandelion \uBBFC\uB4E4\uB808 white_tulip \uD770\uC0C9_\uD2A4\uB9BD orange_tulip \uC8FC\uD669\uC0C9_\uD2A4\uB9BD black_stained_glass \uAC80\uC740\uC0C9_\uC0C9\uC720\uB9AC pale_oak_slab \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uBC18_\uBE14\uB85D pale_oak_stairs \uCC3D\uBC31\uD55C_\uCC38\uB098\uBB34_\uACC4\uB2E8 ladder \uC0AC\uB2E4\uB9AC iron_bars \uCCA0\uCC3D cherry_leaves \uBC9A\uB098\uBB34_\uC78E mangrove_trapdoor \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34_\uB2E4\uB77D\uBB38 chest \uC0C1\uC790".match(/\S+ \S+/g).map(i=>i.split(" "))),bo=Object.fromEntries("redstone_wire \uB808\uB4DC\uC2A4\uD1A4_\uAC00\uB8E8|repeater \uB808\uB4DC\uC2A4\uD1A4_\uC911\uACC4\uAE30|comparator \uB808\uB4DC\uC2A4\uD1A4_\uBE44\uAD50\uAE30|piston \uD53C\uC2A4\uD1A4|sticky_piston \uB048\uB048\uC774_\uD53C\uC2A4\uD1A4|obsidian \uD751\uC694\uC11D|slime \uC2AC\uB77C\uC784_\uBE14\uB85D|honey_block \uAFC0_\uBE14\uB85D|redstone_torch \uB808\uB4DC\uC2A4\uD1A4_\uD683\uBD88|redstone_block \uB808\uB4DC\uC2A4\uD1A4_\uBE14\uB85D|lever \uB808\uBC84|hopper \uD638\uD37C|lava \uC6A9\uC554|dispenser \uBC1C\uC0AC\uAE30|oak_button \uCC38\uB098\uBB34_\uBC84\uD2BC|quartz_block \uC11D\uC601_\uBE14\uB85D|white_concrete_powder \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8_\uAC00\uB8E8|anvil \uBAA8\uB8E8|shroomlight \uBC84\uC12F\uBD88|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|light_gray_banner \uD68C\uBC31\uC0C9_\uD604\uC218\uB9C9|green_banner \uCD08\uB85D\uC0C9_\uD604\uC218\uB9C9|deepslate_tile_wall \uC2EC\uCE35\uC554_\uD0C0\uC77C_\uB2F4\uC7A5|dark_oak_sign \uC9D9\uC740_\uCC38\uB098\uBB34_\uD45C\uC9C0\uD310|spruce_sign \uAC00\uBB38\uBE44\uB098\uBB34_\uD45C\uC9C0\uD310|andesite_wall \uC548\uC0B0\uC554_\uB2F4\uC7A5|grindstone \uC22B\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|packed_mud \uB2E4\uC9C4_\uC9C4\uD759|mud_brick_wall \uC9C4\uD759_\uBCBD\uB3CC_\uB2F4\uC7A5|granite \uD654\uAC15\uC554|polished_diorite_stairs \uC724\uB098\uB294_\uC12C\uB85D\uC554_\uACC4\uB2E8|tuff_brick_slab \uC751\uD68C\uC554_\uBCBD\uB3CC_\uBC18_\uBE14\uB85D|polished_deepslate_slab \uC724\uB098\uB294_\uC2EC\uCE35\uC554_\uBC18_\uBE14\uB85D|andesite \uC548\uC0B0\uC554|azalea_leaves \uC9C4\uB2EC\uB798_\uC78E|allium \uC54C\uB9AC\uC6C0|bamboo \uB300\uB098\uBB34|barrel \uD1B5|birch_leaves \uC790\uC791\uB098\uBB34_\uC78E|spruce_leaves \uAC00\uBB38\uBE44\uB098\uBB34_\uC78E|black_banner \uAC80\uC740\uC0C9_\uD604\uC218\uB9C9|brown_banner \uAC08\uC0C9_\uD604\uC218\uB9C9|orange_banner \uC8FC\uD669\uC0C9_\uD604\uC218\uB9C9|red_banner \uBE68\uAC04\uC0C9_\uD604\uC218\uB9C9|blue_orchid \uD30C\uB780\uC0C9_\uB09C\uCD08|calcite \uBC29\uD574\uC11D|campfire \uBAA8\uB2E5\uBD88|chain \uC0AC\uC2AC|cherry_log \uBC9A\uB098\uBB34_\uC6D0\uBAA9|cobbled_deepslate \uC2EC\uCE35\uC554_\uC870\uC57D\uB3CC|cobblestone \uC870\uC57D\uB3CC|cobweb \uAC70\uBBF8\uC904|deepslate_brick \uC2EC\uCE35\uC554_\uBCBD\uB3CC|deepslate_tile \uC2EC\uCE35\uC554_\uD0C0\uC77C|deepslate_tiles \uC2EC\uCE35\uC554_\uD0C0\uC77C|dead_brain_coral_block \uC8FD\uC740_\uB1CC_\uC0B0\uD638_\uBE14\uB85D|decorated_pot \uC7A5\uC2DD\uB41C_\uB3C4\uC790\uAE30|dark_oak \uC9D9\uC740_\uCC38\uB098\uBB34|fern \uACE0\uC0AC\uB9AC|large_fern \uD070_\uACE0\uC0AC\uB9AC|glass_pane \uC720\uB9AC\uD310|gravel \uC790\uAC08|hay_block \uAC74\uCD08_\uB354\uBBF8|jungle \uC815\uAE00\uB098\uBB34|lectern \uB3C5\uC11C\uB300|light_gray_wool \uD68C\uBC31\uC0C9_\uC591\uD138|lime_wool \uC5F0\uB450\uC0C9_\uC591\uD138|lightning_rod \uD53C\uB8B0\uCE68|lilac \uB77C\uC77C\uB77D|loom \uBCA0\uD2C0|mossy_cobblestone \uC774\uB07C_\uB080_\uC870\uC57D\uB3CC|mud_brick \uC9C4\uD759_\uBCBD\uB3CC|mud_bricks \uC9C4\uD759_\uBCBD\uB3CC|mushroom_stem \uBC84\uC12F_\uC790\uB8E8|note_block \uC18C\uB9AC_\uBE14\uB85D|oak \uCC38\uB098\uBB34|podzol \uD68C\uBC31\uD1A0|polished_andesite \uC724\uB098\uB294_\uC548\uC0B0\uC554|polished_diorite \uC724\uB098\uB294_\uC12C\uB85D\uC554|polished_granite \uC724\uB098\uB294_\uD654\uAC15\uC554|polished_tuff \uC724\uB098\uB294_\uC751\uD68C\uC554|redstone_lamp \uB808\uB4DC\uC2A4\uD1A4_\uC870\uBA85|rose_bush \uC7A5\uBBF8_\uB364\uBD88|sandstone \uC0AC\uC554|smooth_stone \uB9E4\uB044\uB7EC\uC6B4_\uB3CC|spruce \uAC00\uBB38\uBE44\uB098\uBB34|stone \uB3CC|stone_brick \uC11D\uC7AC_\uBCBD\uB3CC|stone_bricks \uC11D\uC7AC_\uBCBD\uB3CC|torch \uD683\uBD88|tuff \uC751\uD68C\uC554|tuff_bricks \uC751\uD68C\uC554_\uBCBD\uB3CC|white_concrete \uD558\uC580\uC0C9_\uCF58\uD06C\uB9AC\uD2B8|birch \uC790\uC791\uB098\uBB34|mangrove \uB9F9\uADF8\uB85C\uBE0C\uB098\uBB34|crafting_table \uC81C\uC791\uB300".split("|").map(i=>i.split(" "))),Lg="stairs \uACC4\uB2E8|slab \uBC18_\uBE14\uB85D|wall \uB2F4\uC7A5|fence_gate \uC6B8\uD0C0\uB9AC_\uBB38|fence \uC6B8\uD0C0\uB9AC|trapdoor \uB2E4\uB77D\uBB38|door \uBB38|planks \uD310\uC790|log \uC6D0\uBAA9|wood \uB098\uBB34".split("|").map(i=>i.split(" "));function Dg(i){let e=i.startsWith("stripped_")?"\uAECD\uC9C8_\uBC97\uAE34_":"";if(e&&(i=i.slice(9)),bo[i])return e+bo[i];for(let[t,n]of Lg)if(i.endsWith("_"+t)&&bo[i.slice(0,-t.length-1)])return e+bo[i.slice(0,-t.length-1)]+"_"+n}var Du=i=>(Pg[i]||Dg(i))?.replaceAll("_"," ")||i;function Ug(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=171;function s(){return n=n*16807%2147483647,n/2147483647}let r=i==="grass",a=i==="tile",l=i==="brick"||a,c=i==="wood";t.fillStyle=r?"#92b366":"#fff",t.fillRect(0,0,128,128);for(let h=0;h<(r?6500:a||c?420:1200);h++)t.fillStyle="rgba("+(r&&s()>.5?"224,245,150":"30,35,38")+","+s()*(r?.12:a?.09:l?.2:c?.13:.035)+")",t.fillRect(s()*128,s()*128,r?2:c?18:5,r?4:c?2:5);if(a)for(let[h,p]of[[0,62],[64,126]])t.fillStyle="#0c101566",t.fillRect(0,h+59,128,5),t.fillRect(p-2,h,5,60),t.fillStyle="#ffffff55",t.fillRect(0,h,128,4),t.fillRect((p+3)%128,h,3,58);else if(l||c)for(let h=0;h<128;h+=32)t.fillStyle="#14191f48",t.fillRect(0,h,128,3),t.fillStyle="#ffffff77",t.fillRect(0,h+3,128,2),l&&(t.fillStyle="#14191f46",t.fillRect(h%64?86:26,h,3,32));i==="stone"&&(t.strokeStyle="#8596a044",t.strokeRect(.5,.5,127,127));let o=new ns(e);return o.colorSpace=bt,o.anisotropy=4,r&&(o.wrapS=o.wrapT=Zn,o.repeat.set(86,86)),o}function Fg(i){let e=new Map;for(let[t,n,s]of i){let r=e.get(n);r?(t<r[0]&&(r[0]=t),t>=r[1]&&(r[1]=t+1),s<r[2]&&(r[2]=s),s>=r[3]&&(r[3]=s+1)):e.set(n,[t,t+1,s,s+1])}return[...e].flatMap(([t,[n,s,r,a]])=>[t,t+1].flatMap(l=>[[n,l,r],[s,l,r],[n,l,a],[s,l,a]]))}function Og(i,e){let t=document.createElement("canvas");t.setAttribute("aria-label","\uC6D0\uADFC \uBAA8\uD615 \xB7 \uBE14\uB85D \uC120\uD0DD"),t.style.display="none",i.after(t);let n=pu(i,e),s=t.getContext("webgl2",{alpha:!0,antialias:!0});if(!s)return i.dataset.fallback="true",n;let r=new fo({canvas:t,context:s,alpha:!0,antialias:!0});r.setPixelRatio(Math.min(2,devicePixelRatio)),r.shadowMap.enabled=!0,r.shadowMap.type=xi,r.outputColorSpace=bt;let a=new Rs,l=new zt(30,1,.1,1800),c=new Vs(15988479,15391434,1.8);a.add(c);let o=new Ws(16775925,2.46);o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.normalBias=.035,o.shadow.bias=-15e-5,o.shadow.radius=3,a.add(o,o.target);let h=new On;a.add(h);let p=document.createElement("canvas");p.width=p.height=96;let f=p.getContext("2d"),d=f.createRadialGradient(48,48,0,48,48,48);d.addColorStop(0,"rgba(255,239,171,.72)"),d.addColorStop(.28,"rgba(255,180,91,.36)"),d.addColorStop(1,"rgba(255,160,64,0)"),f.fillStyle=d,f.fillRect(0,0,96,96);let x=new es({map:new ns(p),blending:qs,depthWrite:!1}),w=new Vn,_=new Rt,m=new Xs,y=Object.fromEntries(["brick","tile","wood","stone","quartz","grass"].map(G=>[G,Ug(G)])),R={landscape:new rn({roughness:1}),plain:new rn({roughness:.83}),quartz:new rn({map:y.quartz,roughness:.45}),stone:new rn({map:y.stone,roughness:.84}),brick:new rn({map:y.brick,roughness:.76}),tile:new rn({map:y.tile,roughness:.8}),wood:new rn({map:y.wood,roughness:.8}),glow:new sn({color:16772812}),glass:new is({transparent:!0,opacity:.24,depthWrite:!1,shininess:100,specular:16777215}),water:new is({transparent:!0,opacity:.29,depthWrite:!1,shininess:65,specular:12320767}),rim:new sn({transparent:!0,opacity:.52,depthWrite:!1}),faint:new sn({transparent:!0,opacity:.038,depthWrite:!1}),active:new sn({color:6946765})},A=new wt(new _i(1400,1400),new rn({map:y.grass,color:11852171,roughness:1}));A.rotation.x=-Math.PI/2,A.position.y=-.015,A.receiveShadow=!0,a.add(A),a.fog=new Es(13821684,.0039),t.style.background="linear-gradient(#96c6f1,#d2e6f4 22%,#c5d9ba)";let C=[],g,u=1,b=-.31256,E=null,S=.11635,I=[],N,P=0,F=0,O=!1,q,B=new Map,Y=new Bs;function k(G,Q,oe){if(!dc)return null;let we=uc(G,Q);return/^[a-z0-9_]+$/.test(we)?(B.has(we)||(B.set(we,null),Y.load("/texture/"+we,ne=>{ne.colorSpace=bt,ne.magFilter=ut,ne.minFilter=qt,ne.anisotropy=4,ne.image.height>ne.image.width&&(ne.repeat.y=ne.image.width/ne.image.height,ne.offset.y=1-ne.repeat.y);let De="tex_"+we,Ae=R[oe].clone();Ae.map=ne,Ae.alphaTest=oe==="glass"||oe==="water"?0:.22,oe==="glass"&&(Ae.opacity=G==="black_stained_glass_pane"?.44:.32,Ae.transparent=!0),oe==="water"&&(Ae.opacity=.37,Ae.transparent=!0),R[De]=Ae,B.set(we,De),g&&!g.flat&&(clearTimeout(q),q=setTimeout(()=>{g.flat||(W(),re())},75))},void 0,()=>{})),B.get(we)):null}function W(){for(let Ue of C)a.remove(Ue),Ue.userData.worn?(Ue.geometry.dispose(),Ue.material.dispose()):Ue.dispose();h.clear(),C=[];let{cells:G,W:Q,H:oe,D:we,chosen:ne,focus:De,mark:Ae}=g,Oe=new Map(G.map(Ue=>[Ue.slice(0,3).join(),Ue[3]])),rt={},Be=(Ue,ye,Te)=>Oe.get([Ue,ye,Te].join()),at=Math.max(Q,we,oe);if(A.position.y=g.villa&&oe>1?.985:g.ground>0?g.ground-.09:-.015,a.fog.density=.102/at,o.position.set(-at*1.3,at*1.8,at*.84),o.target.position.set(0,oe/2,0),Object.assign(o.shadow.camera,{left:-at,right:at,top:at,bottom:-at,far:at*6,near:.25}),o.shadow.camera.updateProjectionMatrix(),A.visible=!De,jl())return le(G);let Qe=G.filter(Ue=>Ue[3].endsWith("leaves")).length;for(let Ue of G){let T=function(v=0,z=0,te=0,ee=1,ue=1,fe=1,K=ce,J=ot){Fe&&J===ot&&!(Ae&&je==="guess")&&K===ce&&(J=Fe,K=xe==="grass_block"||xe.endsWith("leaves")?{birch_leaves:"#8c9d58",azalea_leaves:"#7fa04a",spruce_leaves:"#64895f"}[xe]||"#85be54":xe==="water"?"#5daab5":"#ffffff"),J=$e?"active":et?"faint":J,(rt[J]??=[]).push([ye+(v+ee)/2-Q/2,Te+(z+ue)/2,we/2-Ve-(te+fe)/2,ee-v,ue-z,fe-te,$e?"#ffffff":Ae&&je==="guess"?"#ff9b3a":K,Ue])},[ye,Te,Ve,xe,D,,je]=Ue,$e=ne&&ye===ne[0]&&Te===ne[1]&&Ve===ne[2],et=De&&De!==xe;if(!et&&Jl(Ue))continue;let ce=Ae&&je==="guess"?"#ff9b3a":{gray_concrete:"#40434a",polished_deepslate_wall:"#55545a",smooth_quartz:"#f5f3ee",smooth_quartz_stairs:"#f5f3ee",smooth_quartz_slab:"#f5f3ee",cyan_stained_glass:"#88e1f1",gray_stained_glass_pane:"#8498ad",water:"#539ca5",grass_block:"#68933d"}[xe]||wi(xe),ot=xe.includes("quartz")?"quartz":/deepslate_(tile|brick)|stone_brick|tuff_brick|blackstone_brick/.test(xe)?"tile":/deepslate|bricks|cobble|blackstone/.test(xe)?"brick":/planks|oak|acacia|spruce|birch|jungle|cherry|mangrove|bamboo_block|barrel|lectern|_log$|_wood$/.test(xe)&&!/leaves/.test(xe)?"wood":/glass/.test(xe)?"glass":xe==="water"?"water":/lantern|glowstone|froglight|shroomlight|redstone_lamp/.test(xe)?"glow":/stone|andesite|granite|tuff|diorite|terracotta|mud/.test(xe)?"stone":"plain",Fe=/flower_pot|tulip|poppy|dandelion|azure_bluet|lantern$|chest|cherry_leaves|ladder|iron_bars|pale_oak|cyan_stained_glass|black_stained_glass$/.test(xe)&&xe!=="sea_lantern"?null:k(xe,D,ot),Pe=D.split("+")[0];if(!De&&!Ae&&g.full&&h.children.length<100&&(xe==="lantern"||xe==="mangrove_trapdoor"&&g.villa)){let v=Pe==="left"?.24:Pe==="right"?-.24:0,z=Pe==="front"?.24:Pe==="back"?-.24:0,te=new ts(x);te.position.set(ye+.5+v-Q/2,Te+.53,we/2-Ve-.5-z),te.scale.setScalar(xe==="lantern"?1.8:2.05),te.renderOrder=9,h.add(te)}if(!hc(T,xe,D,(v,z,te=0)=>Be(ye+v,Te+te,Ve+z),1+ye+Ve*131+Te*17689,Qe,g.villa))if(xe.endsWith("_slab")&&!D.includes("double"))T(0,D.includes("top")?.5:0,0,1,D.includes("top")?1:.5,1);else if(xe.endsWith("_stairs")){let v=D.includes("top");T(0,v?.5:0,0,1,v?1:.5,1),T(Pe==="right"?.5:0,v?0:.5,Pe==="back"?.5:0,Pe==="left"?.5:1,v?.5:1,Pe==="front"?.5:1)}else if(xe==="water"){if(Be(ye,Te+1,Ve)!==xe&&T(0,.88,0,1,.92,1),[Be(ye-1,Te,Ve),Be(ye+1,Te,Ve),Be(ye,Te,Ve-1),Be(ye,Te,Ve+1)].some(v=>v!==xe)){let v=Be(ye,Te+1,Ve)===xe?1:.92;Be(ye,Te,Ve-1)!==xe&&T(0,0,0,1,v,.008),Be(ye,Te,Ve+1)!==xe&&T(0,0,.992,1,v,1),Be(ye-1,Te,Ve)!==xe&&T(0,0,0,.008,v,1),Be(ye+1,Te,Ve)!==xe&&T(.992,0,0,1,v,1)}}else if(xe.endsWith("_door"))Pe==="left"||Pe==="right"?T(.41,0,0,.59,1,1):T(0,0,.41,1,1,.59);else if(xe.includes("glass")){let v=xe==="cyan_stained_glass"?"#a7e9ef":"#403f44";Be(ye,Te+1,Ve)!==xe&&T(0,.993,0,1,1,1,v),Be(ye,Te-1,Ve)!==xe&&T(0,0,0,1,.007,1,v),Be(ye,Te,Ve-1)!==xe&&T(0,0,0,1,1,.007,v),Be(ye,Te,Ve+1)!==xe&&T(0,0,.993,1,1,1,v),Be(ye-1,Te,Ve)!==xe&&T(0,0,0,.007,1,1,v),Be(ye+1,Te,Ve)!==xe&&T(.993,0,0,1,1,1,v)}else xe.endsWith("carpet")?T(0,0,0,1,.065,1):T()}if(g.villa&&g.full&&!De&&!Ae){let Ue=rt.landscape=[],ye=3725,Te=()=>(ye=ye*16807%2147483647,ye/2147483647);for(let Ve=0;Ve<510;Ve++){let xe=Te()*78-39,D=Te()*53-24;if(Math.abs(xe)<17&&Math.abs(D)<16)continue;let je=Te()<.18;for(let $e=0;$e<10;$e++){let et=.14+Te()*.41;Ue.push([xe+Te()*.68-.34,1+et*.5,D+Te()*.68-.34,.055,et,.062,$e%2?"#4e7837":"#739d40"])}je&&Ue.push([xe,1.46,D,.31,.17,.28,Ve%4?"#ffe958":"#fffdd1"])}}for(let[Ue,ye]of Object.entries(rt)){let Te=new Ns(w,R[Ue],ye.length);Te.castShadow=!R[Ue].transparent,Te.receiveShadow=!R[Ue].transparent,Te.userData.rows=ye,Te.userData.pick=Ue!=="faint"&&Ue!=="landscape",Te.renderOrder=Ue.includes("water")?1:Ue.includes("glass")?2:Ue==="rim"?3:0,ye.forEach(([Ve,xe,D,je,$e,et,ce],ot)=>{_.position.set(Ve,xe,D),_.scale.set(je,$e,et),_.updateMatrix(),Te.setMatrixAt(ot,_.matrix),Te.setColorAt(ot,new Xe(ce))}),a.add(Te),C.push(Te)}for(let Ue of Su(G.filter(ye=>Jl(ye)&&(!De||De===ye[3])),{W:Q,D:we,mark:Ae}))a.add(Ue),C.push(Ue)}function le(G){let{W:Q,D:oe,chosen:we,focus:ne,mark:De}=g;if(C=Lu(G,{W:Q,D:oe,focus:ne,mark:De,turn:g.turn||0}),we){let Ae=new wt(new Vn(1.03,1.03,1.03),new sn({color:6946765,transparent:!0,opacity:.42,depthWrite:!1}));Ae.position.set(we[0]+.5-Q/2,we[1]+.5,oe/2-we[2]-.5),Ae.userData={worn:!0,pick:!1},Ae.renderOrder=4,C.push(Ae)}if(!ne&&!De&&g.full){for(let[Ae,Oe,rt,Be,at]of G)if(/^(soul_)?lantern$/.test(Be)&&h.children.length<100){let Qe=new ts(x);Qe.position.set(Ae+.5-Q/2,Oe+.35,oe/2-rt-.5),Qe.scale.setScalar(1.7),Qe.renderOrder=9,h.add(Qe)}}A.material.map!==Ee()&&(A.material.map=Ee(),A.material.color.set(Ti("grass_top")),A.material.needsUpdate=!0),A.position.y=g.villa?.985:g.ground-.02;for(let Ae of C)a.add(Ae)}let de;function Ee(){if(de)return de;let{index:G,data:Q}=jl(),oe=G.get("grass_top")*1024;return de=new Bn(Q.slice(oe,oe+1024),16,16),Object.assign(de,{colorSpace:bt,magFilter:ut,minFilter:qt,generateMipmaps:!0,anisotropy:8,wrapS:Zn,wrapT:Zn,needsUpdate:!0}),de.repeat.set(1400,1400),de}Cu(()=>{g&&!g.flat&&(W(),re())});function Z(){if(!g||g.flat||!t.clientWidth||!t.clientHeight)return;let G=t.clientWidth,Q=t.clientHeight;(t.width!==Math.floor(G*r.getPixelRatio())||t.height!==Math.floor(Q*r.getPixelRatio()))&&r.setSize(G,Q,!1),l.aspect=G/Q;let oe=g.villa&&g.full;l.fov=oe?2*Math.atan(Q/2/(1395.7*Math.min(G/1280,Q/720)))*180/Math.PI:30,l.updateProjectionMatrix();let{W:we,H:ne,D:De}=g,Ae=E??S,Oe=new H(Math.sin(b)*Math.cos(Ae),Math.sin(Ae),Math.cos(b)*Math.cos(Ae)),rt=new H(Math.cos(b),0,-Math.sin(b)),Be=new H().crossVectors(Oe,rt),at=1,Qe=I.map(([Ve,xe,D])=>{let je=new H(Ve-we/2,xe-ne/2,De/2-D);return[je.dot(rt),je.dot(Be),je.dot(Oe)]}),Ue=Math.tan(l.fov*Math.PI/360),ye=[0,0];for(let Ve=0;Ve<8;Ve++){at=1;for(let[xe,D,je]of Qe)at=Math.max(at,je+Math.max(Math.abs(xe-ye[0])/l.aspect,Math.abs(D-ye[1]))/Ue*1.135);if(oe)break;for(let xe of[0,1]){let D=Qe.map(je=>(je[xe]-ye[xe])/(at-je[2]));ye[xe]+=(D.reduce((je,$e)=>Math.max(je,$e))+D.reduce((je,$e)=>Math.min(je,$e)))/2*at}}let Te=oe?new H(17.65-we/2,7.176,De/2-15.5):new H(0,ne*.5,0).addScaledVector(rt,ye[0]).addScaledVector(Be,ye[1]);oe&&(at=58.091),Te.addScaledVector(rt,P).addScaledVector(Be,F),l.position.copy(Te).addScaledVector(Oe,at/u),l.lookAt(Te),r.render(a,l)}function re(){O||(O=!0,requestAnimationFrame(()=>{O=!1,Z()}))}new ResizeObserver(re).observe(t);let ae=G=>{if(g?.flat)return n.scale(G);u=Math.max(.42,Math.min(6,u*G)),re()};return t.onwheel=G=>{G.preventDefault(),ae(G.deltaY<0?1.1:1/1.1)},t.oncontextmenu=G=>G.preventDefault(),t.onpointerdown=G=>{t.setPointerCapture(G.pointerId),N=[G.clientX,G.clientY,b,E??S,P,F,G.shiftKey||G.button===2]},t.onpointermove=G=>{if(!N)return;let Q=G.clientX-N[0],oe=G.clientY-N[1];if(N[6]){let we=Math.max(g.W,g.H,g.D)/t.clientWidth/u;P=N[4]-Q*we,F=N[5]+oe*we}else b=N[2]-Q*.008,E=Math.max(.035,Math.min(1.56,N[3]+oe*.006));re()},t.onpointerup=G=>{if(N&&Math.hypot(G.clientX-N[0],G.clientY-N[1])<5){m.setFromCamera({x:G.offsetX/t.clientWidth*2-1,y:1-G.offsetY/t.clientHeight*2},l);let Q=m.intersectObjects(C.filter(oe=>oe.userData.pick),!1)[0];e(Q?Q.object.userData.worn?Q.object.userData.rows[Q.faceIndex>>1]:Q.object.userData.rows[Q.instanceId][7]:null)}N=null},t.onpointercancel=()=>N=null,{set(G){g=G,I=Fg(G.cells),G.full&&(S=G.villa?.11635:G.H*3<Math.max(G.W,G.D)?.78:.36),t.style.display=G.flat?"none":"block",t.parentElement.classList.toggle("real",!G.flat),i.style.display=G.flat?"block":"none",G.flat?n.set(G):(W(),re())},reset(){P=F=0,u=1,b=-.31256,E=null,n.reset(),re()},scale:ae}}export{wi as color,Du as name,Pu as picture,Og as viewer,Iu as wear};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
