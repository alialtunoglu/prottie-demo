(()=>{var Xc=0,el=1,qc=2;var Vs=1,Yc=2,ns=3,ei=0,Ge=1,Fe=2,_i=0,is=1,nl=2,il=3,sl=4,Zc=5;var xi=100,Jc=101,$c=102,Kc=103,Qc=104,jc=200,th=201,eh=202,nh=203,rl=204,al=205,ih=206,sh=207,rh=208,ah=209,oh=210,lh=211,ch=212,hh=213,uh=214,Br=0,zr=1,kr=2,Wi=3,Vr=4,Gr=5,Hr=6,Wr=7,ol=0,dh=1,fh=2,En=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,pl=7;var ml=300,zn=301,ni=302,Gs=303,Hs=304,Xi=1e3,nn=1001,Xr=1002,ue=1003,_a=1004;var gl=1005;var be=1006,ph=1007;var kn=1008;var qe=1009,_l=1010,xl=1011,ss=1012,xa=1013,mn=1014,je=1015,gn=1016,va=1017,ya=1018,vi=1020,vl=35902,yl=35899,Ml=1021,Sl=1022,tn=1023,Tn=1026,Rn=1027,Ma=1028,Sa=1029,ii=1030,ba=1031;var Ta=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,Aa=35840,wa=35841,Ea=35842,Ra=35843,Ca=36196,Pa=37492,Ia=37496,La=37488,Da=37489,Zs=37490,Na=37491,Ua=37808,Fa=37809,Oa=37810,Ba=37811,za=37812,ka=37813,Va=37814,Ga=37815,Ha=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,Za=37821,Ja=36492,$a=36494,Ka=36495,Qa=36283,ja=36284,Js=36285,to=36286;var Ms=2300,qr=2301,Ur=2302,Zo=2303,Jo=2400,$o=2401,Ko=2402;var mh=3200;var eo=0,gh=1,Vn="",Se="srgb",Ss="srgb-linear",bs="linear",Kt="srgb";var Fr=7680;var _h=519,xh=512,vh=513,yh=514,bl=515,Mh=516,Sh=517,Tl=518,Al=519,bh=35044,$s=35048;var wl="300 es",sn=2e3,qi=2001;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wu.Float16Array=Float16Array);function Xu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=Yi("canvas");return i.style.display="block",i}var gc={},Zi=null;function El(...i){let t="THREE."+i.shift();Zi?Zi("log",t,...i):console.log(t,...i)}function Ah(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Ah(i);let t="THREE."+i.shift();if(Zi)Zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=Ah(i);let t="THREE."+i.shift();if(Zi)Zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){let t=i.join(" ");t in gc||(gc[t]=!0,Nt(...i))}function wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eh={[Br]:Br,[kr]:Hr,[Vr]:Vr,[Wi]:Gr,[zr]:zr,[Hr]:kr,[Wr]:Wr,[Gr]:Wi},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,Yr=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function Ao(i,t,e){return(1-e)*i+e*t}function no(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dl=class Dl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dl.prototype.isVector2=!0;var Ot=Dl,rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(g!==v||l!==d||c!==m||h!==_){let u=l*d+c*m+h*_+g*v;u<0&&(d=-d,m=-m,_=-_,v=-v,u=-u);let f=1-o;if(u<.9995){let M=Math.acos(u),w=Math.sin(M);f=Math.sin(f*M)/w,o=Math.sin(o*M)/w,l=l*f+d*o,c=c*f+m*o,h=h*f+_*o,g=g*f+v*o}else{l=l*f+d*o,c=c*f+m*o,h=h*f+_*o,g=g*f+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=M,c*=M,h*=M,g*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*g+l*m-c*d,t[e+1]=l*_+h*d+c*g-o*m,t[e+2]=c*_+h*m+o*d-l*g,t[e+3]=h*_-o*g-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*g+c*m*_,this._y=c*m*g-d*h*_,this._z=c*h*_+d*m*g,this._w=c*h*g-d*m*_;break;case"YXZ":this._x=d*h*g+c*m*_,this._y=c*m*g-d*h*_,this._z=c*h*_-d*m*g,this._w=c*h*g+d*m*_;break;case"ZXY":this._x=d*h*g-c*m*_,this._y=c*m*g+d*h*_,this._z=c*h*_+d*m*g,this._w=c*h*g-d*m*_;break;case"ZYX":this._x=d*h*g-c*m*_,this._y=c*m*g+d*h*_,this._z=c*h*_-d*m*g,this._w=c*h*g+d*m*_;break;case"YZX":this._x=d*h*g+c*m*_,this._y=c*m*g+d*h*_,this._z=c*h*_-d*m*g,this._w=c*h*g-d*m*_;break;case"XZY":this._x=d*h*g-c*m*_,this._y=c*m*g-d*h*_,this._z=c*h*_+d*m*g,this._w=c*h*g+d*m*_;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],g=e[10],d=n+o+g;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nl=class Nl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nl.prototype.isVector3=!0;var V=Nl,wo=new V,_c=new rn,Ul=class Ul{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],d=n[2],m=n[5],_=n[8],v=s[0],u=s[3],f=s[6],M=s[1],w=s[4],T=s[7],E=s[2],b=s[5],p=s[8];return r[0]=a*v+o*M+l*E,r[3]=a*u+o*w+l*b,r[6]=a*f+o*T+l*p,r[1]=c*v+h*M+g*E,r[4]=c*u+h*w+g*b,r[7]=c*f+h*T+g*p,r[2]=d*v+m*M+_*E,r[5]=d*u+m*w+_*b,r[8]=d*f+m*T+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=h*a-o*c,d=o*l-h*r,m=c*r-a*l,_=e*g+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=g*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ul.prototype.isMatrix3=!0;var Ut=Ul,Eo=new Ut,xc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ju(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:bs,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}var qt=Ju();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=Yi("canvas")),Ri.width=t.width,Ri.height=t.height;let s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$u=0,Ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Ku=0,Co=new V,Ve=class i extends An{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nn,s=nn,r=be,a=kn,o=tn,l=qe,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ks(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=ml;Ve.DEFAULT_ANISOTROPY=1;var Fl=class Fl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],g=l[8],d=l[1],m=l[5],_=l[9],v=l[2],u=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(g-v)<.01&&Math.abs(_-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(g+v)<.1&&Math.abs(_+u)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,T=(m+1)/2,E=(f+1)/2,b=(h+d)/4,p=(g+v)/4,S=(_+u)/4;return w>T&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=p/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((u-_)*(u-_)+(g-v)*(g-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(u-_)/M,this.y=(g-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;var ne=Fl,Jr=class extends An{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ji(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Jr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ts=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ga=class ga{constructor(t,e,n,s,r,a,o,l,c,h,g,d,m,_,v,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,g,d,m,_,v,u)}set(t,e,n,s,r,a,o,l,c,h,g,d,m,_,v,u){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=g,f[14]=d,f[3]=m,f[7]=_,f[11]=v,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*g,_=o*h,v=o*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=m+_*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*g,_=c*h,v=c*g;e[0]=d+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*g,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*g,_=c*h,v=c*g;e[0]=d-v*o,e[4]=-a*g,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*g,_=o*h,v=o*g;e[0]=l*h,e[4]=_*c-m,e[8]=d*c+v,e[1]=l*g,e[5]=v*c+d,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-d*g,e[8]=_*g+m,e[1]=g,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*g+_,e[10]=d-v*g}else if(t.order==="XZY"){let d=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=d*g+v,e[5]=a*h,e[9]=m*g-_,e[2]=_*g-m,e[6]=o*h,e[10]=v*g+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qu,t,ju)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Xn.crossVectors(n,Je),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Xn.crossVectors(n,Je)),Xn.normalize(),cr.crossVectors(Je,Xn),s[0]=Xn.x,s[4]=cr.x,s[8]=Je.x,s[1]=Xn.y,s[5]=cr.y,s[9]=Je.y,s[2]=Xn.z,s[6]=cr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],d=n[9],m=n[13],_=n[2],v=n[6],u=n[10],f=n[14],M=n[3],w=n[7],T=n[11],E=n[15],b=s[0],p=s[4],S=s[8],P=s[12],R=s[1],I=s[5],F=s[9],L=s[13],U=s[2],B=s[6],q=s[10],O=s[14],Z=s[3],H=s[7],$=s[11],rt=s[15];return r[0]=a*b+o*R+l*U+c*Z,r[4]=a*p+o*I+l*B+c*H,r[8]=a*S+o*F+l*q+c*$,r[12]=a*P+o*L+l*O+c*rt,r[1]=h*b+g*R+d*U+m*Z,r[5]=h*p+g*I+d*B+m*H,r[9]=h*S+g*F+d*q+m*$,r[13]=h*P+g*L+d*O+m*rt,r[2]=_*b+v*R+u*U+f*Z,r[6]=_*p+v*I+u*B+f*H,r[10]=_*S+v*F+u*q+f*$,r[14]=_*P+v*L+u*O+f*rt,r[3]=M*b+w*R+T*U+E*Z,r[7]=M*p+w*I+T*B+E*H,r[11]=M*S+w*F+T*q+E*$,r[15]=M*P+w*L+T*O+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],g=t[6],d=t[10],m=t[14],_=t[3],v=t[7],u=t[11],f=t[15],M=l*m-c*d,w=o*m-c*g,T=o*d-l*g,E=a*m-c*h,b=a*d-l*h,p=a*g-o*h;return e*(v*M-u*w+f*T)-n*(_*M-u*E+f*b)+s*(_*w-v*E+f*p)-r*(_*T-v*b+u*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=t[9],d=t[10],m=t[11],_=t[12],v=t[13],u=t[14],f=t[15],M=e*o-n*a,w=e*l-s*a,T=e*c-r*a,E=n*l-s*o,b=n*c-r*o,p=s*c-r*l,S=h*v-g*_,P=h*u-d*_,R=h*f-m*_,I=g*u-d*v,F=g*f-m*v,L=d*f-m*u,U=M*L-w*F+T*I+E*R-b*P+p*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*L-l*F+c*I)*B,t[1]=(s*F-n*L-r*I)*B,t[2]=(v*p-u*b+f*E)*B,t[3]=(d*b-g*p-m*E)*B,t[4]=(l*R-a*L-c*P)*B,t[5]=(e*L-s*R+r*P)*B,t[6]=(u*T-_*p-f*w)*B,t[7]=(h*p-d*T+m*w)*B,t[8]=(a*F-o*R+c*S)*B,t[9]=(n*R-e*F-r*S)*B,t[10]=(_*b-v*T+f*M)*B,t[11]=(g*T-h*b-m*M)*B,t[12]=(o*P-a*I-l*S)*B,t[13]=(e*I-n*P+s*S)*B,t[14]=(v*w-_*E-u*M)*B,t[15]=(h*E-g*w+d*M)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,g=o+o,d=r*c,m=r*h,_=r*g,v=a*h,u=a*g,f=o*g,M=l*c,w=l*h,T=l*g,E=n.x,b=n.y,p=n.z;return s[0]=(1-(v+f))*E,s[1]=(m+T)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(m-T)*b,s[5]=(1-(d+f))*b,s[6]=(u+M)*b,s[7]=0,s[8]=(_+w)*p,s[9]=(u-M)*p,s[10]=(1-(d+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length(),o=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,h=1/o,g=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=g,cn.elements[9]*=g,cn.elements[10]*=g,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=sn,l=!1){let c=this.elements,h=2*r/(e-t),g=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===sn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===qi)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=sn,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===sn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===qi)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ga.prototype.isMatrix4=!0;var se=ga,Ci=new V,cn=new se,Qu=new V(0,0,0),ju=new V(1,1,1),Xn=new V,cr=new V,Je=new V,yc=new se,Mc=new rn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},td=0,Sc=new V,Pi=new rn,In=new se,hr=new V,ms=new V,ed=new V,nd=new rn,bc=new V(1,0,0),Tc=new V(0,1,0),Ac=new V(0,0,1),wc={type:"added"},id={type:"removed"},Ii={type:"childadded",child:null},Po={type:"childremoved",child:null},Io=!0,Lo=!0,Ne=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new On,n=new rn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ut}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(bc,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return Sc.copy(t).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bc,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(ms,hr,this.up):In.lookAt(hr,ms,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(In),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(id),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),g=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=t}};Ne.DEFAULT_UP=new V(0,1,0);var ke=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,n),f=this._getHandJoint(c,v);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=h.position.distanceTo(g.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ci={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=qu(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=Rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return qt.workingToColorSpace(De.copy(this),t),Math.round(Yt(De.r*255,0,255))*65536+Math.round(Yt(De.g*255,0,255))*256+Math.round(Yt(De.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Se){qt.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(ci),hn.s===0&&(hn.h=ci.h),ci.s===0&&(ci.h=hn.h);let n=Ao(hn.h,ci.h,e),s=Ao(hn.s,ci.s,e),r=Ao(hn.l,ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new kt;kt.NAMES=Rh;var Ki=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},un=new V,Ln=new V,No=new V,Dn=new V,Li=new V,Di=new V,Ec=new V,Uo=new V,Fo=new V,Oo=new V,Bo=new ne,zo=new ne,ko=new ne,ws=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Ln.subVectors(n,e),No.subVectors(t,e);let a=un.dot(un),o=un.dot(Ln),l=un.dot(No),c=Ln.dot(Ln),h=Ln.dot(No),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let d=1/g,m=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Ln.subVectors(t,e),un.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Li.subVectors(s,n),Di.subVectors(r,n),Uo.subVectors(t,n);let l=Li.dot(Uo),c=Di.dot(Uo);if(l<=0&&c<=0)return e.copy(n);Fo.subVectors(t,s);let h=Li.dot(Fo),g=Di.dot(Fo);if(h>=0&&g<=h)return e.copy(s);let d=l*g-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Li,a);Oo.subVectors(t,r);let m=Li.dot(Oo),_=Di.dot(Oo);if(_>=0&&m<=_)return e.copy(r);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Di,o);let u=h*_-m*g;if(u<=0&&g-h>=0&&m-_>=0)return Ec.subVectors(r,s),o=(g-h)/(g-h+(m-_)),e.copy(s).addScaledVector(Ec,o);let f=1/(u+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gs),dr.subVectors(this.max,gs),Ni.subVectors(t.a,gs),Ui.subVectors(t.b,gs),Fi.subVectors(t.c,gs),!Vo(rd,Ni,Ui,Fi,dr)))return!1;qn.subVectors(Ui,Ni),Yn.subVectors(Fi,Ui),hi.subVectors(Ni,Fi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-hi.z,hi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,hi.z,0,-hi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-hi.y,hi.x,0];return Vo(e,Ni,Ui,Fi,dr)?(fr.crossVectors(qn,Yn),e=[fr.x,fr.y,fr.z],Vo(e,Ni,Ui,Fi,dr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new V,new V,new V,new V,new V,new V,new V,new V],dn=new V,ur=new wn,Ni=new V,Ui=new V,Fi=new V,qn=new V,Yn=new V,hi=new V,gs=new V,dr=new V,fr=new V,ui=new V,rd=[1,0,0,0,1,0,0,0,1];function Vo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _e=new V,pr=new Ot,ad=0,pn=class extends An{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.array)}};var Es=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},od=new wn,_s=new V,Go=new V,Jn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Go)),this.expandByPoint(_s.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ld=0,en=new se,Ho=new Ne,Oi=new V,$e=new wn,xs=new wn,Mn=new V,mr=new V,gr=new V,an=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Rs:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,$e.min),gr.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(mr),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(mr.addVectors($e.min,xs.min),gr.addVectors($e.max,xs.max),$e.expandByPoint(mr),$e.expandByPoint(gr)):($e.expandByPoint(xs.min),$e.expandByPoint(xs.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(t,c),Mn.add(Oi)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new V,l[P]=new V;let h=new V,g=new V,d=new V,m=new Ot,_=new Ot,v=new Ot,u=new V,f=new V;function M(P,R,I){c[P]=c[R]=c[I]=1,h.fromBufferAttribute(n,P),g.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),m.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),g.sub(h),d.sub(h),_.sub(m),v.sub(m);let F=1/(_.x*v.y-v.x*_.y);isFinite(F)&&(u.copy(g).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(F),f.copy(d).multiplyScalar(_.x).addScaledVector(g,-v.x).multiplyScalar(F),o[P].add(u),o[R].add(u),o[I].add(u),l[P].add(f),l[R].add(f),l[I].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let I=w[P],F=I.start,L=I.count;for(let U=F,B=Math.min(t.count,F+L);U<B;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let T=new V,E=new V,b=new V,p=new V;function S(P){b.fromBufferAttribute(s,P),p.copy(b);let R=o[P];T.copy(R),T.sub(b.multiplyScalar(b.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),E.crossVectors(p,R);let F=E.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,g=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),v=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,g=o.normalized,d=new c.constructor(l.length*h),m=0,_=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[_++]=c[m++]}return new pn(d,h,g)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,d=c.length;g<d;g++){let m=c[g];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],g=r[c];for(let d=0,m=g.length;d<m;d++)h.push(g[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=new V,cd=new V,hd=new Ut,fn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wo.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hd.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ud=0,$n=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=is,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Un=new V,Xo=new V,_r=new V,xr=new V,Kr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),xr.copy(this.origin).sub(Xo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_r),o=xr.dot(this.direction),l=-xr.dot(_r),c=xr.lengthSq(),h=Math.abs(1-a*a),g,d,m,_;if(h>0)if(g=a*l-o,d=a*o-l,_=r*h,g>=0)if(d>=-_)if(d<=_){let v=1/h;g*=v,d*=v,m=g*(g+a*d+2*o)+d*(a*g+d+2*l)+c}else d=r,g=Math.max(0,-(a*d+o)),m=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(a*d+o)),m=-g*g+d*(d+2*l)+c;else d<=-_?(g=Math.max(0,-(-a*r+o)),d=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+d*(d+2*l)+c):d<=_?(g=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(g=Math.max(0,-(a*r+o)),d=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+d*(d+2*l)+c);else d=a>0?-r:r,g=Math.max(0,-(a*d+o)),m=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Xo).addScaledVector(_r,d),m}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-d.z)*g,l=(t.max.z-d.z)*g):(o=(t.max.z-d.z)*g,l=(t.min.z-d.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=t.x-a.x,d=t.y-a.y,m=t.z-a.z,_=e.x-a.x,v=e.y-a.y,u=e.z-a.z,f=n.x-a.x,M=n.y-a.y,w=n.z-a.z,T=Math.abs(l),E=Math.abs(c),b=Math.abs(h),p,S,P,R,I,F,L,U,B,q,O,Z;if(T>=E&&T>=b?(P=l,F=g,B=_,Z=f,l>=0?(p=c,S=h,R=d,I=m,L=v,U=u,q=M,O=w):(p=h,S=c,R=m,I=d,L=u,U=v,q=w,O=M)):E>=b?(P=c,F=d,B=v,Z=M,c>=0?(p=h,S=l,R=m,I=g,L=u,U=_,q=w,O=f):(p=l,S=h,R=g,I=m,L=_,U=u,q=f,O=w)):(P=h,F=m,B=u,Z=w,h>=0?(p=l,S=c,R=g,I=d,L=_,U=v,q=f,O=M):(p=c,S=l,R=d,I=g,L=v,U=_,q=M,O=f)),P===0)return null;let H=p/P,$=S/P,rt=1/P,ht=R-H*F,wt=I-$*F,W=L-H*B,nt=U-$*B,gt=q-H*Z,Mt=O-$*Z,ot=gt*nt-Mt*W,Rt=ht*Mt-wt*gt,Qt=W*wt-nt*ht;if(s){if(ot<0||Rt<0||Qt<0)return null}else if((ot<0||Rt<0||Qt<0)&&(ot>0||Rt>0||Qt>0))return null;let Et=ot+Rt+Qt;if(Et===0)return null;let Wt=rt*(ot*F+Rt*B+Qt*Z);return(Et>0?Wt<0:Wt>0)?null:this.at(Wt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qr=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rc=new se,di=new Kr,vr=new Jn,Cc=new V,yr=new V,Mr=new V,Sr=new V,Pc=new V,Ic=new V,Lc=new V,br=new Ot,Tr=new Ot,Ar=new Ot,qo=new ne,wr=new ne,Dc=new V,Er=new V,Ue=class extends Ne{constructor(t=new an,e=new Qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(qo.fromBufferAttribute(a[c],e),o?wr.addScaledVector(qo,g):wr.addScaledVector(qo.sub(n),g))}n.add(wr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(vr.containsPoint(di.origin)===!1&&(di.intersectSphere(vr,Cc)===null||di.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),di.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let u=d[_],f=a[u.materialIndex],M=Math.max(u.start,m.start),w=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let T=M,E=w;T<E;T+=3){let b=o.getX(T),p=o.getX(T+1),S=o.getX(T+2);s=Rr(this,f,t,n,c,h,g,b,p,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let u=_,f=v;u<f;u+=3){let M=o.getX(u),w=o.getX(u+1),T=o.getX(u+2);s=Rr(this,a,t,n,c,h,g,M,w,T),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let u=d[_],f=a[u.materialIndex],M=Math.max(u.start,m.start),w=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let T=M,E=w;T<E;T+=3){let b=T,p=T+1,S=T+2;s=Rr(this,f,t,n,c,h,g,b,p,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let u=_,f=v;u<f;u+=3){let M=u,w=u+1,T=u+2;s=Rr(this,a,t,n,c,h,g,M,w,T),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function dd(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:i}}function Rr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,yr),i.getVertexAttribute("position",l,Mr),i.getVertexAttribute("position",c,Sr);let h=dd(i,t,e,n,yr,Mr,Sr,Dc);if(h){let g=new V;ws.getBarycoord(Dc,yr,Mr,Sr,g),s&&(i.getVertexAttribute("uv",o,br),i.getVertexAttribute("uv",l,Tr),i.getVertexAttribute("uv",c,Ar),h.uv=new Ot().addScaledVector(br,g.x).addScaledVector(Tr,g.y).addScaledVector(Ar,g.z)),r&&(i.getVertexAttribute("uv1",o,br),i.getVertexAttribute("uv1",l,Tr),i.getVertexAttribute("uv1",c,Ar),h.uv1=new Ot().addScaledVector(br,g.x).addScaledVector(Tr,g.y).addScaledVector(Ar,g.z)),a&&(i.getVertexAttribute("normal",o,Pc),i.getVertexAttribute("normal",l,Ic),i.getVertexAttribute("normal",c,Lc),h.normal=new V().addScaledVector(Pc,g.x).addScaledVector(Ic,g.y).addScaledVector(Lc,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};ws.getNormal(yr,Mr,Sr,d.normal),h.face=d,h.barycoord=g}return h}var pi=class extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ue,h=ue,g,d){super(null,a,o,l,c,h,s,r,g,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bi=new se,Nc=new se,Cr=[],Uc=new wn,fd=new se,vs=new Ue,ys=new Jn,Ps=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Uc.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Uc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ys.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),t.ray.intersectsSphere(ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Nc.multiplyMatrices(n,Bi),vs.matrixWorld=Nc,vs.raycast(t,Cr);for(let a=0,o=Cr.length;a<o;a++){let l=Cr[a];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,Ma,je));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fi=new Jn,pd=new Ot(.5,.5),Pr=new V,Kn=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],d=r[6],m=r[7],_=r[8],v=r[9],u=r[10],f=r[11],M=r[12],w=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,f-_,E-M).normalize(),s[1].setComponents(c+a,m+h,f+_,E+M).normalize(),s[2].setComponents(c+o,m+g,f+v,E+w).normalize(),s[3].setComponents(c-o,m-g,f-v,E-w).normalize(),n)s[4].setComponents(l,d,u,T).normalize(),s[5].setComponents(c-l,m-d,f-u,E-T).normalize();else if(s[4].setComponents(c-l,m-d,f-u,E-T).normalize(),e===sn)s[5].setComponents(c+l,m+d,f+u,E+T).normalize();else if(e===qi)s[5].setComponents(l,d,u,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);let e=pd.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fc=new se,jr=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kn),n[s].setFromProjectionMatrix(Fc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Is=class extends Ve{constructor(t=[],e=zn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Bn=class extends Ve{constructor(t,e,n=mn,s,r,a,o=ue,l=ue,c,h=Tn,g=1){if(h!==Tn&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:g};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ls=class extends Bn{constructor(t,e=mn,n=zn,s,r,a=ue,o=ue,l,c=Tn){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ds=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qi=class i extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(g,2));function _(v,u,f,M,w,T,E,b,p,S,P){let R=T/p,I=E/S,F=T/2,L=E/2,U=b/2,B=p+1,q=S+1,O=0,Z=0,H=new V;for(let $=0;$<q;$++){let rt=$*I-L;for(let ht=0;ht<B;ht++){let wt=ht*R-F;H[v]=wt*M,H[u]=rt*w,H[f]=U,c.push(H.x,H.y,H.z),H[v]=0,H[u]=0,H[f]=b>0?1:-1,h.push(H.x,H.y,H.z),g.push(ht/p),g.push(1-$/S),O+=1}}for(let $=0;$<S;$++)for(let rt=0;rt<p;rt++){let ht=d+rt+B*$,wt=d+rt+B*($+1),W=d+(rt+1)+B*($+1),nt=d+(rt+1)+B*$;l.push(ht,wt,nt),l.push(wt,W,nt),Z+=6}o.addGroup(m,Z,P),m+=Z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ta=class i extends an{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let w=new V,T=new V,E=new V;for(let b=0;b<e.length;b+=3)m(e[b+0],w),m(e[b+1],T),m(e[b+2],E),l(w,T,E,M)}function l(M,w,T,E){let b=E+1,p=[];for(let S=0;S<=b;S++){p[S]=[];let P=M.clone().lerp(T,S/b),R=w.clone().lerp(T,S/b),I=b-S;for(let F=0;F<=I;F++)F===0&&S===b?p[S][F]=P:p[S][F]=P.clone().lerp(R,F/I)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let R=Math.floor(P/2);P%2===0?(d(p[S][R+1]),d(p[S+1][R]),d(p[S][R])):(d(p[S][R+1]),d(p[S+1][R+1]),d(p[S+1][R]))}}function c(M){let w=new V;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(M),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function h(){let M=new V;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let T=u(M)/2/Math.PI+.5,E=f(M)/Math.PI+.5;a.push(T,1-E)}_(),g()}function g(){for(let M=0;M<a.length;M+=6){let w=a[M+0],T=a[M+2],E=a[M+4],b=Math.max(w,T,E),p=Math.min(w,T,E);b>.9&&p<.1&&(w<.2&&(a[M+0]+=1),T<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,w){let T=M*3;w.x=t[T+0],w.y=t[T+1],w.z=t[T+2]}function _(){let M=new V,w=new V,T=new V,E=new V,b=new Ot,p=new Ot,S=new Ot;for(let P=0,R=0;P<r.length;P+=9,R+=6){M.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),T.set(r[P+6],r[P+7],r[P+8]),b.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(M).add(w).add(T).divideScalar(3);let I=u(E);v(b,R+0,M,I),v(p,R+2,w,I),v(S,R+4,T,I)}}function v(M,w,T,E){E<0&&M.x===1&&(a[w]=M.x-1),T.x===0&&T.z===0&&(a[w]=E/2/Math.PI+.5)}function u(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ns=class i extends ta{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mi=class i extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=t/o,d=e/l,m=[],_=[],v=[],u=[];for(let f=0;f<h;f++){let M=f*d-a;for(let w=0;w<c;w++){let T=w*g-r;_.push(T,-M,0),v.push(0,0,1),u.push(w/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let w=M+c*f,T=M+c*(f+1),E=M+1+c*(f+1),b=M+1+c*f;m.push(w,T,b),m.push(T,E,b)}this.setIndex(m),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oc(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function md(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Ch={clone:yi,merge:Oe},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ea=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var na=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ia=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sa=class extends Qn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $o:r=t,o=2*e-n;break;case Ko:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $o:a=t,l=2*n-e;break;case Ko:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),v=_*_,u=v*_,f=-d*u+2*d*v-d*_,M=(1+d)*u+(-1.5-2*d)*v+(-.5+d)*_+1,w=(-1-m)*u+(1.5+m)*v+.5*_,T=m*u-m*v;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+M*a[c+E]+w*a[l+E]+T*a[g+E];return r}},ra=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),g=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*h;return r}},aa=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oa=class extends Qn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let _=(n-e)/(s-e),v=1-_;for(let u=0;u!==o;++u)r[u]=a[c+u]*v+a[l+u]*_;return r}let d=o*2,m=t-1;for(let _=0;_!==o;++_){let v=a[c+_],u=a[l+_],f=m*d+_*2,M=g[f],w=g[f+1],T=t*d+_*2,E=h[T],b=h[T+1],p=vd(n,e,M,E,s);r[_]=Ph(p,v,w,b,u)}return r}};function Ph(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ph(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zi(e,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zi(t.times,Array),values:zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ir(t.settings)&&(n.settings={inTangents:zi(t.settings.inTangents,Array),outTangents:zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case qr:e=this.InterpolantFactoryMethodLinear;break;case Ur:e=this.InterpolantFactoryMethodSmooth;break;case Zo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Ur;case this.InterpolantFactoryMethodBezier:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ir(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ir(this.settings)&&(zc(this.settings.inTangents,t),zc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,d=g-n,m=g+n;for(let _=0;_!==n;++_){let v=e[g+_];if(v!==e[d+_]||v!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=qr;var jn=class extends Qe{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Ms;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="color";var ca=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};ca.prototype.ValueTypeName="number";var ha=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Us=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends Qe{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Ms;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Qe{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="vector";var Or={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(kc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var da=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,d=c.length;g<d;g+=2){let m=c[g],_=c[g+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ih=new da,ts=class{constructor(t){this.manager=t!==void 0?t:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,fa=class extends ts{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Or.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let g=ki.get(a);g===void 0&&(g=[],ki.set(a,g)),g.push({onLoad:e,onError:s})}return a}let o=Yi("img");function l(){h(),e&&e(this);let g=ki.get(this)||[];for(let d=0;d<g.length;d++){let m=g[d];m.onLoad&&m.onLoad(this)}ki.delete(this),r.manager.itemEnd(t)}function c(g){h(),s&&s(g),Or.remove(`image:${t}`);let d=ki.get(this)||[];for(let m=0;m<d.length;m++){let _=d[m];_.onError&&_.onError(g)}ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Or.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var gi=class extends ts{constructor(t){super(t)}load(t,e,n,s){let r=new Ve,a=new fa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Fs=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Os=class extends Fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yo=new se,Vc=new V,Gc=new V,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lr=new V,Dr=new rn,Sn=new V,Bs=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lr,Dr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lr,Dr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zn=new V,Hc=new Ot,Wc=new Ot,ze=class extends Bs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Wc),e.subVectors(Wc,Hc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zs=class extends Bs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qo=class extends pa{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Qo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vi=-90,Gi=1,es=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Vi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new ze(Vi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new ze(Vi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new ze(Vi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new ze(Vi,Gi,t,e);l.layers=this.layers,this.add(l);let c=new ze(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ma=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pl="\\[\\]\\.:\\/",yd=new RegExp("["+Pl+"]","g"),Il="[^"+Pl+"]",Md="[^"+Pl.replace("\\.","")+"]",Sd=/((?:WC+[\/:])*)/.source.replace("WC",Il),bd=/(WCOD+)?/.source.replace("WCOD",Md),Td=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),wd=new RegExp("^"+Sd+bd+Td+Ad+"$"),Ed=["material","materials","bones","map"],Nr=["__proto__","constructor","prototype"],jo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yd,"")}static parseTrackName(t){let e=wd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ed.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nr.includes(n)||Nr.includes(e.objectIndex)||Nr.includes(s)||Nr.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=jo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y0=new Float32Array(1);var Ol=class Ol{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ol.prototype.isMatrix2=!0;var tl=Ol;function Ll(i,t,e,n){let s=Rd(n);switch(e){case Ml:return i*t;case Ma:return i*t/s.components*s.byteLength;case Sa:return i*t/s.components*s.byteLength;case ii:return i*t*2/s.components*s.byteLength;case ba:return i*t*2/s.components*s.byteLength;case Sl:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case Ta:return i*t*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ra:return Math.max(i,16)*Math.max(t,8)/4;case Aa:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Ca:case Pa:case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Zs:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ja:case $a:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qa:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Js:case to:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rd(i){switch(i){case qe:case _l:return{byteLength:1,components:1};case ss:case xl:case gn:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case mn:case xa:case je:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pd(i){let t=new WeakMap;function e(l,c){let h=l.array,g=l.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,g),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let g=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,g);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let v=d[m],u=d[_];u.start<=v.start+v.count+1?v.count=Math.max(v.count,u.start+u.count-v.start):(++m,d[m]=u)}d.length=m+1;for(let _=0,v=d.length;_<v;_++){let u=d[_];i.bufferSubData(h,u.start*g.BYTES_PER_ELEMENT,g,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`vec3 transformedNormal = objectNormal;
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
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bf=`#ifdef USE_ANISOTROPY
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,Cf=`uniform sampler2D dfgLUT;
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
}`,Pf=`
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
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
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform float backgroundBlurriness;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Id,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Nd,alphatest_fragment:Ud,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:Bd,batching_pars_vertex:zd,batching_vertex:kd,begin_vertex:Vd,beginnormal_vertex:Gd,bsdfs:Hd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Jd,color_fragment:$d,color_pars_fragment:Kd,color_pars_vertex:Qd,color_vertex:jd,common:tf,defaultnormal_vertex:ef,displacementmap_pars_vertex:nf,displacementmap_vertex:sf,emissivemap_fragment:rf,emissivemap_pars_fragment:af,colorspace_fragment:of,colorspace_pars_fragment:lf,envmap_fragment:cf,envmap_common_pars_fragment:hf,envmap_pars_fragment:uf,envmap_pars_vertex:df,envmap_physical_pars_fragment:bf,envmap_vertex:ff,fog_vertex:pf,fog_pars_vertex:mf,fog_fragment:gf,fog_pars_fragment:_f,gradientmap_pars_fragment:xf,lightmap_pars_fragment:vf,lights_lambert_fragment:yf,lights_lambert_pars_fragment:Mf,lights_pars_begin:Sf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Af,lights_phong_fragment:wf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Rf,lights_physical_pars_fragment:Cf,lights_fragment_begin:Pf,lights_fragment_maps:If,lights_fragment_end:Lf,lightprobes_pars_fragment:Df,logdepthbuf_fragment:Nf,logdepthbuf_pars_fragment:Uf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Of,map_fragment:Bf,map_pars_fragment:zf,map_particle_fragment:kf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Gf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:Zf,normal_fragment_begin:Jf,normal_fragment_maps:$f,normal_pars_fragment:Kf,normal_pars_vertex:Qf,normal_vertex:jf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:xp,skinning_vertex:vp,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:bp,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:wp,uv_pars_fragment:Ep,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Pp,background_vert:Ip,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Np,cube_vert:Up,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distance_vert:zp,distance_frag:kp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:Hp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:Jp,meshmatcap_frag:$p,meshnormal_vert:Kp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},tr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Is(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:_i});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=be),new es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ro=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new es(1,10,null),this._boxMesh=new Ue(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zn||t.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ao(i,t,e){return new tr(i,{minFilter:kn,generateMipmaps:t,type:gn,colorSpace:Ss,depthBuffer:e})}function as(i,t,e){return new on({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Ge,blending:_i,depthTest:!1,depthWrite:!1})}function Lh(i){return as(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dh(i){return as(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var um=256,Nh=256,dm=512,kl=class{constructor(t){this._cubeMapGenerator=new ro(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(no(6/r),16),um),o=Math.min(2*a,Nh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ao(a,!1,!1),n.texture.minFilter=be);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fm());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(g.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zn||t.mapping===ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(no(s),Nh),dm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fm(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Pn={basic:{uniforms:Oe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Oe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Oe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Oe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Oe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Oe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Oe([xt.points,xt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Oe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Oe([xt.common,xt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Oe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Oe([xt.sprite,xt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Oe([xt.common,xt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Oe([xt.lights,xt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Pn.physical={uniforms:Oe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var io={r:0,b:0,g:0},pm=new se,tu=new Ut;tu.set(-1,0,0,0,1,0,0,0,1);function mm(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,h=null,g=0,d=null,m=new WeakMap,_=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let p=b.mapping;(p===zn||p===ni||p===Gs||p===Hs)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=u(E):b=t.get(b)}return b}function u(E){let b=E.background,p=m.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p));let S=E.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new kl(i)),p.renderTarget=_.fromTexture(b,S,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function f(E){let b=!1,p=v(E);p===null?w(a,o):p&&p.isColor&&(w(p,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let p=v(b);p&&p.isCubeTexture?(c===void 0&&(c=new Ue(new Qi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:yi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tu),c.material.toneMapped=qt.getTransfer(p.colorSpace)!==Kt,(h!==p||g!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,g=p.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ue(new mi(2,2),new on({name:"BackgroundMaterial",uniforms:yi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(p.colorSpace)!==Kt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||g!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,g=p.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,b){E.getRGB(io,Cl(i)),e.buffers.color.setClear(io.r,io.g,io.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:f,addToRenderList:M,dispose:T}}function gm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,F,L,U,B){let q=!1,O=g(I,U,L,F);r!==O&&(r=O,c(r.object)),q=m(I,U,L,B),q&&_(I,U,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,T(I,F,L,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function g(I,F,L,U){let B=U.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let O=I.isInstancedMesh===!0?I.id:0,Z=q[O];Z===void 0&&(Z={},q[O]=Z);let H=Z[L.id];H===void 0&&(H={},Z[L.id]=H);let $=H[B];return $===void 0&&($=d(l()),H[B]=$),$}function d(I){let F=[],L=[],U=[];for(let B=0;B<e;B++)F[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:U,object:I,attributes:{},index:null}}function m(I,F,L,U){let B=r.attributes,q=F.attributes,O=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let rt=B[H],ht=q[H];if(ht===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function _(I,F,L,U){let B={},q=F.attributes,O=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let rt=q[H];rt===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),B[H]=ht,O++}r.attributes=B,r.attributesNum=O,r.index=U}function v(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function u(I){f(I,0)}function f(I,F){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),B[I]!==F&&(i.vertexAttribDivisor(I,F),B[I]=F)}function M(){let I=r.newAttributes,F=r.enabledAttributes;for(let L=0,U=F.length;L<U;L++)F[L]!==I[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function w(I,F,L,U,B,q,O){O===!0?i.vertexAttribIPointer(I,F,L,B,q):i.vertexAttribPointer(I,F,L,U,B,q)}function T(I,F,L,U){v();let B=U.attributes,q=L.getAttributes(),O=F.defaultAttributeValues;for(let Z in q){let H=q[Z];if(H.location>=0){let $=B[Z];if($===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let rt=$.normalized,ht=$.itemSize,wt=t.get($);if(wt===void 0)continue;let W=wt.buffer,nt=wt.type,gt=wt.bytesPerElement,Mt=nt===i.INT||nt===i.UNSIGNED_INT||$.gpuType===xa;if($.isInterleavedBufferAttribute){let ot=$.data,Rt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Qt=$.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Et=0;Et<H.locationSize;Et++)f(H.location+Et,ot.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Et=0;Et<H.locationSize;Et++)u(H.location+Et);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Et=0;Et<H.locationSize;Et++)w(H.location+Et,ht/H.locationSize,nt,rt,Rt*gt,(Qt+ht/H.locationSize*Et)*gt,Mt)}else{if($.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)f(H.location+ot,$.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<H.locationSize;ot++)u(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ot=0;ot<H.locationSize;ot++)w(H.location+ot,ht/H.locationSize,nt,rt,ht*gt,ht/H.locationSize*ot*gt,Mt)}}else if(O!==void 0){let rt=O[Z];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}M()}function E(){P();for(let I in n){let F=n[I];for(let L in F){let U=F[L];for(let B in U){let q=U[B];for(let O in q)h(q[O].object),delete q[O];delete U[B]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let L in F){let U=F[L];for(let B in U){let q=U[B];for(let O in q)h(q[O].object),delete q[O];delete U[B]}}delete n[I.id]}function p(I){for(let F in n){let L=n[F];for(let U in L){let B=L[U];if(B[I.id]===void 0)continue;let q=B[I.id];for(let O in q)h(q[O].object),delete q[O];delete B[I.id]}}}function S(I){for(let F in n){let L=n[F],U=I.isInstancedMesh===!0?I.id:0,B=L[U];if(B!==void 0){for(let q in B){let O=B[q];for(let Z in O)h(O[Z].object),delete O[Z];delete B[q]}delete L[U],Object.keys(L).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:u,disableUnusedAttributes:M}}function _m(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==tn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==qe&&p!==je&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:T,maxSamples:E,samples:b}}function vm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let m=g.length!==0||d||n!==0||s;return s=d,n=g.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){e=h(g,d,0)},this.setState=function(g,d,m){let _=g.clippingPlanes,v=g.clipIntersection,u=g.clipShadows,f=i.get(g);if(!s||_===null||_.length===0||r&&!u)r?h(null):c();else{let M=r?0:n,w=M*4,T=f.clippingState||null;l.value=T,T=h(_,d,w,m);for(let E=0;E!==w;++E)T[E]=e[E];f.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,d,m,_){let v=g!==null?g.length:0,u=null;if(v!==0){if(u=l.value,_!==!0||u===null){let f=m+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(u===null||u.length<f)&&(u=new Float32Array(f));for(let w=0,T=m;w!==v;++w,T+=4)a.copy(g[w]).applyMatrix4(M,o),a.normal.toArray(u,T),u[T+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}var Uh=256,ym=3,Mm=20,eu=256,nu=16,Sm=3,bm=new V,Tm=new kt,oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ro(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=bm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Tm));let u=new es(n,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uh,no(t))}_fromTexture(t,e){t.mapping===zn||t.mapping===ni?this._setSize(t.image.length===0?Uh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ao(t,!1,!1),n=Math.log2(t)-ym;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ao(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Am(),this._integrationMaterial=wm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(eu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Em());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Am(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eu}u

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
	`)}function wm(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nu}},`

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
	`)}function Em(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mm}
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
	`)}function Rm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Gs||m===Hs)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new tr(_.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===Gs||m===Hs,v=m===zn||m===ni;if(_||v){let u=e.get(d),f=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new oo(i)),u=_?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let M=d.image;return _&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new oo(i)),u=_?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function o(d,m){return m===Gs?d.mapping=zn:m===Hs&&(d.mapping=ni),d}function l(d){let m=0,_=6;for(let v=0;v<_;v++)d[v]!==void 0&&m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Cm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Pm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let u in _.attributes)t.remove(_.attributes[u]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let u in v)t.update(v[u],i.ARRAY_BUFFER)}function g(_){let v=_.index,u=_.attributes.position,f=0;if(u===void 0)return;let M=v!==null?v.count:u.count-1,w=u.count>=65535?Rs:Es,T=new w(Math.ceil(M/3)*6,1),E=T.array;if(v!==null){let p=v.array;f=v.version;for(let S=0,P=0;S<M;S+=3){let R=p[S+0],I=p[S+1],F=p[S+2];E[P++]=R,E[P++]=I,E[P++]=I,E[P++]=F,E[P++]=F,E[P++]=R}}else{f=u.version;for(let p=0,S=0;p<M;p+=3){let P=p+0,R=p+1,I=p+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=I,E[S++]=I,E[S++]=P}}T.version=f;let b=r.get(_);b&&t.remove(b),r.set(_,T)}function d(_){let v=r.get(_);if(v){let u=_.index;u!==null&&v.version<u.version&&g(_)}else g(_);return r.get(_)}function m(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Im(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*a),e.update(d,n,1)}function c(g,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,g*a,m),e.update(d,n,m))}function h(g,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,m);let v=0;for(let u=0;u<m;u++)v+=d[u];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dm(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==g){let P=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;m===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let T=o.attributes.position.count*w,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*E*4*g),p=new Ts(b,T,E,g);p.type=je,p.needsUpdate=!0;let S=w*4;for(let R=0;R<g;R++){let I=u[R],F=f[R],L=M[R],U=T*E*4*R;for(let B=0;B<I.count;B++){let q=B*S;m===!0&&(s.fromBufferAttribute(I,B),b[U+q+0]=s.x,b[U+q+1]=s.y,b[U+q+2]=s.z,b[U+q+3]=0),_===!0&&(s.fromBufferAttribute(F,B),b[U+q+4]=s.x,b[U+q+5]=s.y,b[U+q+6]=s.z,b[U+q+7]=0),v===!0&&(s.fromBufferAttribute(L,B),b[U+q+8]=s.x,b[U+q+9]=s.y,b[U+q+10]=s.z,b[U+q+11]=L.itemSize===4?s.w:1)}}d={count:g,texture:p,size:new Ot(T,E)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Nm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,d=t.get(c,g);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Um={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function Fm(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let g=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,g),m=new zs(-1,1,1,-1,0,1),_=null,v=null,u=!1,f,M=null,w=[],T=!1,E=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(b,p)}},this.setEffects=function(b){w=b,T=w.length>0&&w[0].isRenderPass===!0;let p=a.width,S=a.height;w.length>0&&o===null&&(o=new Ke(p,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(p,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Bn(p,S),r===!0&&(c.format=Rn,c.type=vi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let I=w[R];I.setSize&&I.setSize(p,S),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,p){if(u||b.toneMapping===En&&w.length===0)return!1;if(M=p,p!==null){let S=p.width,P=p.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return T===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=En,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=f,u=!0;let p=performance.now(),S=(p-E)/1e3;E=p;let P=a,R=o;for(let I=0;I<w.length;I++){let F=w[I];F.enabled!==!1&&(F.render(b,R,P,S),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(_!==b.outputColorSpace||v!==b.toneMapping){_=b.outputColorSpace,v=b.toneMapping,g.defines={},qt.getTransfer(_)===Kt&&(g.defines.SRGB_TRANSFER="");let I=Um[v];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(M),b.render(d,m),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var iu=new Ve,su=new Bn(1,1),ru=new Ls(1),au=new Ts,ou=new $r,lu=new Is,Fh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),kh=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function co(i,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),ye(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),ye(e,n)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),ye(e,n)}}function Wm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function ho(i){return i.version===0&&(i.compareFunction=Al,i.needsUpdate=!0),i}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ho(su):r=iu,e.setTexture2D(t||r,s)}function jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ou,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ho(ru):r=lu,e.setTextureCube(t||r,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||au,s)}function ng(i){switch(i){case 5126:return Om;case 35664:return Bm;case 35665:return zm;case 35666:return km;case 35674:return Vm;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return Jm;case 36295:return $m;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(i,t){i.uniform1fv(this.addr,t)}function sg(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function rg(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function ag(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lg(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hg(i,t){i.uniform1iv(this.addr,t)}function ug(i,t){i.uniform2iv(this.addr,t)}function dg(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function pg(i,t){i.uniform1uiv(this.addr,t)}function mg(i,t){i.uniform2uiv(this.addr,t)}function gg(i,t){i.uniform3uiv(this.addr,t)}function _g(i,t){i.uniform4uiv(this.addr,t)}function xg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ho(su):a=iu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ou,r[a])}function yg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ho(ru):a=lu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mg(i,t,e){let n=this.cache,s=t.length,r=co(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||au,r[a])}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Vh(i,t){i.seq.push(t),i.map[t.id]=t}function bg(i,t,e){let n=i.name,s=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),a=Bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vh(e,c===void 0?new Vl(o,i,t):new Gl(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Hl(o),Vh(e,g)),e=g}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tg=37297,Ag=0;function wg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hh=new Ut;function Eg(i){qt._getMatrix(Hh,qt.workingColorSpace,i);let t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case bs:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(t),o)}else return r}function Rg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function Pg(i,t){let e=Cg[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var so=new V;function Ig(){qt.getLuminanceCoefficients(so);let i=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function js(i){return i!==""}function Xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(Ug,Fg)}function Fg(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wl(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Og,Bg)}function Bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zg={[Vs]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function kg(i){return zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vg={[ni]:"ENVMAP_MODE_REFRACTION"};function Gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hg={[ol]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[fh]:"ENVMAP_BLENDING_ADD"};function Wg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[i.combine]||"ENVMAP_BLENDING_NONE"}function Xg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gg(e),g=Wg(e),d=Lg(e),m=Dg(r),_=s.createProgram(),v,u,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(js).join(`
`),u.length>0&&(u+=`
`)):(v=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),u=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Vt.tonemapping_pars_fragment:"",e.toneMapping!==En?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=Wl(a),a=Xh(a,e),a=qh(a,e),o=Wl(o),o=Xh(o,e),o=qh(o,e),a=Yh(a),o=Yh(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=f+v+a,w=f+u+o,T=Gh(s,s.VERTEX_SHADER,M),E=Gh(s,s.FRAGMENT_SHADER,w);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(E)||"",U=I.trim(),B=F.trim(),q=L.trim(),O=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{let H=Wh(s,T,"vertex"),$=Wh(s,E,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+H+`
`+$)}else U!==""?Nt("WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(Z=!1);Z&&(R.diagnostics={runnable:O,programLog:U,vertexShader:{log:B,prefix:v},fragmentShader:{log:q,prefix:u}})}s.deleteShader(T),s.deleteShader(E),p=new rs(s,_),S=Ng(s,_)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,Tg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var qg=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}};function Yg(i){return i===ii||i===Zs||i===Js}function Zg(i,t,e,n,s,r){let a=new As,o=new Xl,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,S,P,R,I,F){let L=R.fog,U=I.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||B,q),Z=d[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&Nt("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,rt=$!==void 0?$.length:0,ht=0;U.morphAttributes.position!==void 0&&(ht=1),U.morphAttributes.normal!==void 0&&(ht=2),U.morphAttributes.color!==void 0&&(ht=3);let wt,W,nt,gt;if(Z){let _t=Pn[Z];wt=_t.vertexShader,W=_t.fragmentShader}else{wt=p.vertexShader,W=p.fragmentShader;let _t=o.getVertexShaderStage(p),zt=o.getFragmentShaderStage(p);o.update(p,_t,zt),nt=_t.id,gt=zt.id}let Mt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Rt=I.isInstancedMesh===!0,Qt=I.isBatchedMesh===!0,Et=!!p.map,Wt=!!p.matcap,Gt=!!O,Bt=Gt&&O.isPMREMTexture===!0,he=!!p.aoMap,te=!!p.lightMap,we=!!p.bumpMap&&p.wireframe===!1,jt=!!p.normalMap,Ee=!!p.displacementMap,me=!!p.emissiveMap,Re=!!p.metalnessMap,ge=!!p.roughnessMap,Ce=p.anisotropy>0,N=p.clearcoat>0,We=p.diffuseRoughness>0,re=p.dispersion>0,ee=p.retroreflectivity>0,ut=p.iridescence>0,de=p.sheen>0,Pt=p.transmission>0,st=Ce&&!!p.anisotropyMap,A=N&&!!p.clearcoatMap,x=N&&!!p.clearcoatNormalMap,z=N&&!!p.clearcoatRoughnessMap,tt=We&&!!p.diffuseRoughnessMap,Q=ut&&!!p.iridescenceMap,lt=ut&&!!p.iridescenceThicknessMap,dt=de&&!!p.sheenColorMap,J=de&&!!p.sheenRoughnessMap,K=!!p.specularMap,it=!!p.specularColorMap,yt=!!p.specularIntensityMap,C=Pt&&!!p.transmissionMap,Y=Pt&&!!p.thicknessMap,j=!!p.gradientMap,at=!!p.alphaMap,ct=p.alphaTest>0,ft=!!p.alphaHash,It=!!p.extensions,et=En;p.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ft=Bt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Tt={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:wt,fragmentShader:W,defines:p.defines,customVertexShaderID:nt,customFragmentShaderID:gt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:Qt,batchingColor:Qt&&I._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&I.instanceColor!==null,instancingMorph:Rt&&I.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Et,matcap:Wt,envMap:Gt,envMapMode:Gt&&O.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?Ft.length-1:null,envMapSize:Bt?Ft[0].width:null,aoMap:he,lightMap:te,bumpMap:we,normalMap:jt,displacementMap:Ee,emissiveMap:me,normalMapObjectSpace:jt&&p.normalMapType===gh,normalMapTangentSpace:jt&&p.normalMapType===eo,packedNormalMap:jt&&p.normalMapType===eo&&Yg(p.normalMap.format),metalnessMap:Re,roughnessMap:ge,anisotropy:Ce,anisotropyMap:st,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:We,diffuseRoughnessMap:tt,dispersion:re,retroreflection:ee,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:de,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:K,specularColorMap:it,specularIntensityMap:yt,transmission:Pt,transmissionMap:C,thicknessMap:Y,gradientMap:j,opaque:p.transparent===!1&&p.blending===is&&p.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:ft,combine:p.combine,mapUv:Et&&m(p.map.channel),aoMapUv:he&&m(p.aoMap.channel),lightMapUv:te&&m(p.lightMap.channel),bumpMapUv:we&&m(p.bumpMap.channel),normalMapUv:jt&&m(p.normalMap.channel),displacementMapUv:Ee&&m(p.displacementMap.channel),emissiveMapUv:me&&m(p.emissiveMap.channel),metalnessMapUv:Re&&m(p.metalnessMap.channel),roughnessMapUv:ge&&m(p.roughnessMap.channel),anisotropyMapUv:st&&m(p.anisotropyMap.channel),clearcoatMapUv:A&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(p.sheenRoughnessMap.channel),specularMapUv:K&&m(p.specularMap.channel),specularColorMapUv:it&&m(p.specularColorMap.channel),specularIntensityMapUv:yt&&m(p.specularIntensityMap.channel),transmissionMapUv:C&&m(p.transmissionMap.channel),thicknessMapUv:Y&&m(p.thicknessMap.channel),alphaMapUv:at&&m(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(jt||Ce),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Et||at),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&jt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&p.map.isVideoTexture===!0&&qt.getTransfer(p.map.colorSpace)===Kt,decodeVideoTextureEmissive:me&&p.emissiveMap.isVideoTexture===!0&&qt.getTransfer(p.emissiveMap.colorSpace)===Kt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Fe,flipSided:p.side===Ge,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:It&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&p.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function v(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)S.push(P),S.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(u(S,p),f(S,p)),S.push(p.customProgramCacheKey),S.join()}function u(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function f(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let S=d[p.type],P;if(S){let R=Pn[S];P=Ch.clone(R.uniforms)}else P=p.uniforms;return P}function w(p,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Xg(i,S,p,s),c.push(P),h.set(S,P)),P}function T(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:b}}function Jg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,v,u,f){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:u,group:f},i[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=_,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=u,M.group=f),t++,M}function l(d,m,_,v,u,f,M){M.reversedDepth===!0&&(u=-u);let w=o(d,m,_,v,u,f);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(d,m,_,v,u,f){let M=o(d,m,_,v,u,f);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,m){e.length>1&&e.sort(d||$g),n.length>1&&n.sort(m||Jh),s.length>1&&s.sort(m||Jh)}function g(){for(let d=t,m=i.length;d<m;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function Kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new kt};break;case"SpotLight":e={position:new V,direction:new V,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t0=0;function e0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n0(i){let t=new Qg,e=jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new se,a=new se;function o(c){let h=0,g=0,d=0,m=0,_=0,v=0,u=0,f=0,M=0,w=0,T=0,E=0,b=0,p=0,S=0,P=0;c.sort(e0);for(let I=0,F=c.length;I<F;I++){let L=c[I],U=L.color,B=L.intensity,q=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ii?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*B,g+=U.g*B,d+=U.b*B;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[_]=$,n.sunShadowMap[_]=O;let rt=H.getViewportCount();for(let ht=0;ht<rt;ht++)n.sunShadowMatrix[v+ht]=H.getMatrix(ht),n.sunShadowCascade[v+ht]=H._cascadeData[ht];v+=rt,_++}n.sun[m]=Z,m++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.directionalShadow[u]=$,n.directionalShadowMap[u]=O,n.directionalShadowMatrix[u]=L.shadow.matrix,E++}n.directional[u]=Z,u++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(U).multiplyScalar(B),Z.distance=q,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[M]=Z;let H=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,H.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[M]=H.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=O,p++}M++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(U).multiplyScalar(B),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Z,w++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,n.pointShadow[f]=$,n.pointShadowMap[f]=O,n.pointShadowMatrix[f]=L.shadow.matrix,b++}n.point[f]=Z,f++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(B),Z.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[T]=Z,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=d;let R=n.hash;(R.sunLength!==m||R.directionalLength!==u||R.pointLength!==f||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==p||R.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=u,n.spot.length=M,n.rectArea.length=w,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,R.sunLength=m,R.directionalLength=u,R.pointLength=f,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=p,R.numSpotMaps=S,n.version=t0++)}function l(c,h){let g=0,d=0,m=0,_=0,v=0,u=0,f=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let T=c[M];if(T.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(f),g++}else if(T.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(T.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(T.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(f),m++}else if(T.isHemisphereLight){let E=n.hemi[u];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(f),u++}}}return{setup:o,setupView:l,state:n}}function Kh(i){let t=new n0(i),e=[],n=[],s=[];function r(g){h.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function i0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kh(i),t.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`,a0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],o0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Qh=new se,Qs=new V,zl=new V;function l0(i,t,e){let n=new Kn,s=new Ot,r=new Ot,a=new ne,o=new na,l=new ia,c={},h=e.maxTextureSize,g={[ei]:Ge,[Ge]:ei,[Fe]:Fe},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:s0,fragmentShader:r0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new an;_.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(_,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let f=this.type;this.render=function(b,p,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===Yc&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(_i),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=f!==this.type;L&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let q=b[U],O=q.shadow;if(O===void 0){Nt("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ns){if(q.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ke(s.x,s.y,{format:ii,type:gn,minFilter:be,magFilter:be,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Bn(s.x,s.y,je),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=Tn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ue,O.map.depthTexture.magFilter=ue}else q.isPointLight?(O.map=new tr(s.x),O.map.depthTexture=new Ls(s.x,mn)):(O.map=new Ke(s.x,s.y),O.map.depthTexture=new Bn(s.x,s.y,mn)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=Tn,this.type===Vs?(O.map.depthTexture.compareFunction=H?Tl:bl,O.map.depthTexture.minFilter=be,O.map.depthTexture.magFilter=be):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ue,O.map.depthTexture.magFilter=ue);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,S);let rt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let ht=0;ht<$;ht++){let wt=O.getCamera(ht);if(q.isPointLight){let W=O.camera,nt=O.matrix,gt=q.distance||W.far;gt!==W.far&&(W.far=gt,W.updateProjectionMatrix()),Qs.setFromMatrixPosition(q.matrixWorld),W.position.copy(Qs),zl.copy(W.position),zl.add(a0[ht]),W.up.copy(o0[ht]),W.lookAt(zl),W.updateMatrixWorld(),nt.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Qh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Qh,W.coordinateSystem,W.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(O.map),i.clear());let W=O.getViewport(ht);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a)}n=O.getFrustum(ht),T(p,S,wt,q,rt,this.type)}O.isPointLightShadow!==!0&&this.type===ns&&M(O,S),O.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(P,R,I)};function M(b,p){let S=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ke(s.x,s.y,{format:ii,type:gn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,S,m,v,null)}function w(b,p,S,P){let R=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=R.uuid,L=p.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let B=U[L];B===void 0&&(B=R.clone(),U[L]=B,p.addEventListener("dispose",E)),R=B}if(R.visible=p.visible,R.wireframe=p.wireframe,P===ns?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:g[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function T(b,p,S,P,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ns)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let U=t.update(b),B=b.material;if(Array.isArray(B)){let q=U.groups;for(let O=0,Z=q.length;O<Z;O++){let H=q[O],$=B[H.materialIndex];if($&&$.visible){let rt=w(b,$,P,I);b.onBeforeShadow(i,b,p,S,U,rt,H),i.renderBufferDirect(S,null,U,rt,b,H),b.onAfterShadow(i,b,p,S,U,rt,H)}}}else if(B.visible){let q=w(b,B,P,I);b.onBeforeShadow(i,b,p,S,U,q,null),i.renderBufferDirect(S,null,U,q,b,null),b.onAfterShadow(i,b,p,S,U,q,null)}}let L=b.children;for(let U=0,B=L.length;U<B;U++)T(L[U],p,S,P,R,I)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function c0(i,t){function e(){let C=!1,Y=new ne,j=null,at=new ne(0,0,0,0);return{setMask:function(ct){j!==ct&&!C&&(i.colorMask(ct,ct,ct,ct),j=ct)},setLocked:function(ct){C=ct},setClear:function(ct,ft,It,et,Ft){Ft===!0&&(ct*=et,ft*=et,It*=et),Y.set(ct,ft,It,et),at.equals(Y)===!1&&(i.clearColor(ct,ft,It,et),at.copy(Y))},reset:function(){C=!1,j=null,at.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,j=null,at=null,ct=null;return{setReversed:function(ft){if(Y!==ft){let It=t.get("EXT_clip_control");ft?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Y=ft;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return Y},setTest:function(ft){ft?ot(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(ft){j!==ft&&!C&&(i.depthMask(ft),j=ft)},setFunc:function(ft){if(Y&&(ft=Eh[ft]),at!==ft){switch(ft){case Br:i.depthFunc(i.NEVER);break;case zr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Vr:i.depthFunc(i.EQUAL);break;case Gr:i.depthFunc(i.GEQUAL);break;case Hr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=ft}},setLocked:function(ft){C=ft},setClear:function(ft){ct!==ft&&(ct=ft,Y&&(ft=1-ft),i.clearDepth(ft))},reset:function(){C=!1,j=null,at=null,ct=null,Y=!1}}}function s(){let C=!1,Y=null,j=null,at=null,ct=null,ft=null,It=null,et=null,Ft=null;return{setTest:function(Tt){C||(Tt?ot(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!C&&(i.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,_t,zt){(j!==Tt||at!==_t||ct!==zt)&&(i.stencilFunc(Tt,_t,zt),j=Tt,at=_t,ct=zt)},setOp:function(Tt,_t,zt){(ft!==Tt||It!==_t||et!==zt)&&(i.stencilOp(Tt,_t,zt),ft=Tt,It=_t,et=zt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Ft!==Tt&&(i.clearStencil(Tt),Ft=Tt)},reset:function(){C=!1,Y=null,j=null,at=null,ct=null,ft=null,It=null,et=null,Ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},g={},d={},m=new WeakMap,_=[],v=null,u=!1,f=null,M=null,w=null,T=null,E=null,b=null,p=null,S=new kt(0,0,0),P=0,R=!1,I=null,F=null,L=null,U=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=Z>=2);let $=null,rt={},ht=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),W=new ne().fromArray(ht),nt=new ne().fromArray(wt);function gt(C,Y,j,at){let ct=new Uint8Array(4),ft=i.createTexture();i.bindTexture(C,ft),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<j;It++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(Y+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ft}let Mt={};Mt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(Wi),jt(!1),Ee(el),ot(i.CULL_FACE),te(_i);function ot(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Rt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Qt(C,Y){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[C]===Y?!1:(i.bindFramebuffer(C,Y),d[C]=Y,!0)}function Et(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function Wt(C,Y){let j=_,at=!1;if(C){j=m.get(Y),j===void 0&&(j=[],m.set(Y,j));let ct=C.textures;if(j.length!==ct.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,It=ct.length;ft<It;ft++)j[ft]=i.COLOR_ATTACHMENT0+ft;j.length=ct.length,at=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,at=!0);at&&i.drawBuffers(j)}function Gt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let Bt={[xi]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};Bt[Kc]=i.MIN,Bt[Qc]=i.MAX;let he={[jc]:i.ZERO,[th]:i.ONE,[eh]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function te(C,Y,j,at,ct,ft,It,et,Ft,Tt){if(C===_i){u===!0&&(Rt(i.BLEND),u=!1);return}if(u===!1&&(ot(i.BLEND),u=!0),C!==Zc){if(C!==f||Tt!==R){if((M!==xi||E!==xi)&&(i.blendEquation(i.FUNC_ADD),M=xi,E=xi),Tt)switch(C){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",C);break}else switch(C){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",C);break}w=null,T=null,b=null,p=null,S.set(0,0,0),P=0,f=C,R=Tt}return}ct=ct||Y,ft=ft||j,It=It||at,(Y!==M||ct!==E)&&(i.blendEquationSeparate(Bt[Y],Bt[ct]),M=Y,E=ct),(j!==w||at!==T||ft!==b||It!==p)&&(i.blendFuncSeparate(he[j],he[at],he[ft],he[It]),w=j,T=at,b=ft,p=It),(et.equals(S)===!1||Ft!==P)&&(i.blendColor(et.r,et.g,et.b,Ft),S.copy(et),P=Ft),f=C,R=!1}function we(C,Y){C.side===Fe?Rt(i.CULL_FACE):ot(i.CULL_FACE);let j=C.side===Ge;Y&&(j=!j),jt(j),C.blending===is&&C.transparent===!1?te(_i):te(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let at=C.stencilWrite;o.setTest(at),at&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Re(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(C){I!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),I=C)}function Ee(C){C!==Xc?(ot(i.CULL_FACE),C!==F&&(C===el?i.cullFace(i.BACK):C===qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),F=C}function me(C){C!==L&&(O&&i.lineWidth(C),L=C)}function Re(C,Y,j){C?(ot(i.POLYGON_OFFSET_FILL),(U!==Y||B!==j)&&(U=Y,B=j,a.getReversed()&&(Y=-Y,j=-j),i.polygonOffset(Y,j))):Rt(i.POLYGON_OFFSET_FILL)}function ge(C){C?ot(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Ce(C){C===void 0&&(C=i.TEXTURE0+q-1),$!==C&&(i.activeTexture(C),$=C)}function N(C,Y,j){j===void 0&&($===null?j=i.TEXTURE0+q-1:j=$);let at=rt[j];at===void 0&&(at={type:void 0,texture:void 0},rt[j]=at),(at.type!==C||at.texture!==Y)&&($!==j&&(i.activeTexture(j),$=j),i.bindTexture(C,Y||Mt[C]),at.type=C,at.texture=Y)}function We(){let C=rt[$];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function ut(){try{i.texSubImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function de(){try{i.texSubImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function z(){try{i.texImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Q(C){return g[C]!==void 0?g[C]:i.getParameter(C)}function lt(C,Y){g[C]!==Y&&(i.pixelStorei(C,Y),g[C]=Y)}function dt(C){W.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),W.copy(C))}function J(C){nt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),nt.copy(C))}function K(C,Y){let j=c.get(Y);j===void 0&&(j=new WeakMap,c.set(Y,j));let at=j.get(C);at===void 0&&(at=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,at,at),j.set(C,at))}function it(C,Y,j){let ct=c.get(Y).get(C);l[ct]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,j),l[ct]=j)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},$=null,rt={},d={},l={},m=new WeakMap,_=[],v=null,u=!1,f=null,M=null,w=null,T=null,E=null,b=null,p=null,S=new kt(0,0,0),P=0,R=!1,I=null,F=null,L=null,U=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Rt,bindFramebuffer:Qt,getBoundFramebuffer:Et,drawBuffers:Wt,useProgram:Gt,setBlending:te,setMaterial:we,setFlipSided:jt,setCullFace:Ee,setLineWidth:me,setPolygonOffset:Re,setScissorTest:ge,activeTexture:Ce,bindTexture:N,unbindTexture:We,compressedTexImage2D:re,compressedTexImage3D:ee,texImage2D:z,texImage3D:tt,pixelStorei:lt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:it,texStorage2D:A,texStorage3D:x,texSubImage2D:ut,texSubImage3D:de,compressedTexSubImage2D:Pt,compressedTexSubImage3D:st,scissor:dt,viewport:J,reset:yt}}function h0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,g=new Set,d,m=new WeakMap,_=new Set,v=new FinalizationRegistry(A=>_.delete(A)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,x){return u?new OffscreenCanvas(A,x):Yi("canvas")}function M(A,x,z){let tt=1,Q=st(A);if((Q.width>z||Q.height>z)&&(tt=z/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(tt*Q.width),dt=Math.floor(tt*Q.height);d===void 0&&(d=f(lt,dt));let J=x?f(lt,dt):d;return J.width=lt,J.height=dt,J.getContext("2d").drawImage(A,0,0,lt,dt),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+dt+")."),J}else return"data"in A&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function w(A){return A.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,x,z,tt,Q,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;tt&&(dt=t.get("EXT_texture_norm16"),dt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),z===i.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),x===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),z===i.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),z===i.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let K=lt?bs:qt.getTransfer(Q);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=K===Kt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),z===i.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(A,x){let z;return A?x===null||x===mn||x===vi?z=i.DEPTH24_STENCIL8:x===je?z=i.DEPTH32F_STENCIL8:x===ss&&(z=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mn||x===vi?z=i.DEPTH_COMPONENT24:x===je?z=i.DEPTH_COMPONENT32F:x===ss&&(z=i.DEPTH_COMPONENT16),z}function S(A,x){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ue&&A.minFilter!==be?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function P(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),v.register(A,x,x)}function R(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),v.unregister(x))}function I(A){L(A.target)}function F(A){U(A.target)}function L(A){A.removeEventListener("dispose",I),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&g.delete(A)}function U(A){A.removeEventListener("dispose",F),R(A),Z(A)}function B(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):L(x))}_.clear(),g.clear()}function q(A){let x=n.get(A);if(x.__webglInit===void 0)return;let z=A.source,tt=m.get(z);if(tt){let Q=tt[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(A),Object.keys(tt).length===0&&m.delete(z)}n.remove(A)}function O(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let z=A.source,tt=m.get(z);delete tt[x.__cacheKey],a.memory.textures--}function Z(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&L(z),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let lt=0;lt<x.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=A.textures;for(let Q=0,lt=tt.length;Q<lt;Q++){let dt=n.get(tt[Q]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(tt[Q])}n.remove(A)}let H=0;function $(){H=0}function rt(){return H}function ht(A){H=A}function wt(){let A=H;return A>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function W(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function nt(A,x){let z=n.get(A);if(A.isVideoTexture&&de(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let tt=A.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{te(z,A,x);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function gt(A,x){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){te(z,A,x);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Mt(A,x){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){te(z,A,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function ot(A,x){let z=n.get(A);if(A.version>0&&z.__version!==A.version){we(z,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Rt={[Xi]:i.REPEAT,[nn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},Qt={[ue]:i.NEAREST,[_a]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[ph]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Et={[xh]:i.NEVER,[Al]:i.ALWAYS,[vh]:i.LESS,[bl]:i.LEQUAL,[yh]:i.EQUAL,[Tl]:i.GEQUAL,[Mh]:i.GREATER,[Sh]:i.NOTEQUAL};function Wt(A,x){let z=x.magFilter,tt=x.minFilter;if(x.type===je&&x.format!==Tn&&x.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((z!==ue||tt!==ue&&tt!==_a)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ue,tt=tt!==ue&&tt!==be&&x.mipmaps.length>0?_a:ue),i.texParameteri(A,i.TEXTURE_WRAP_S,Rt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Rt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Rt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Qt[z]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Qt[tt]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ue||x.minFilter!==gl&&x.minFilter!==kn||x.type===je&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Gt(A,x){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",I),P(x));let tt=x.source,Q=m.get(tt);Q===void 0&&(Q={},m.set(tt,Q));let lt=W(x);if(lt!==A.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[lt].usedTimes++;let dt=Q[A.__cacheKey];dt!==void 0&&(Q[A.__cacheKey].usedTimes--,dt.usedTimes===0&&O(x)),A.__cacheKey=lt,A.__webglTexture=Q[lt].texture}return z}function Bt(A,x,z){return Math.floor(Math.floor(A/z)/x)}function he(A,x,z,tt){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,tt,x.data);else{lt.sort((yt,C)=>yt.start-C.start);let dt=0;for(let yt=1;yt<lt.length;yt++){let C=lt[dt],Y=lt[yt],j=C.start+C.count,at=Bt(Y.start,x.width,4),ct=Bt(C.start,x.width,4);Y.start<=j+1&&at===ct&&Bt(Y.start+Y.count-1,x.width,4)===at?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++dt,lt[dt]=Y)}lt.length=dt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),it=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let yt=0,C=lt.length;yt<C;yt++){let Y=lt[yt],j=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ct=j%x.width,ft=Math.floor(j/x.width),It=at,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,ct,ft,It,et,z,tt,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,it)}}function te(A,x,z){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let Q=Gt(A,x),lt=x.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+z);let dt=n.get(lt);if(lt.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=qt.getPrimaries(qt.workingColorSpace),Ft=x.colorSpace===Vn?null:qt.getPrimaries(x.colorSpace),Tt=x.colorSpace===Vn||et===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=M(x.image,!1,s.maxTextureSize);K=Pt(x,K);let it=r.convert(x.format,x.colorSpace),yt=r.convert(x.type),C=b(x.internalFormat,it,yt,x.normalized,x.colorSpace,x.isVideoTexture);Wt(tt,x);let Y,j=x.mipmaps,at=x.isVideoTexture!==!0,ct=dt.__version===void 0||Q===!0,ft=lt.dataReady,It=S(x,K);if(x.isDepthTexture)C=p(x.format===Rn,x.type),ct&&(at?e.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,it,yt,null));else if(x.isDataTexture)if(j.length>0){at&&ct&&e.texStorage2D(i.TEXTURE_2D,It,C,j[0].width,j[0].height);for(let et=0,Ft=j.length;et<Ft;et++)Y=j[et],at?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,it,yt,Y.data):e.texImage2D(i.TEXTURE_2D,et,C,Y.width,Y.height,0,it,yt,Y.data);x.generateMipmaps=!1}else at?(ct&&e.texStorage2D(i.TEXTURE_2D,It,C,K.width,K.height),ft&&he(x,K,it,yt)):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,it,yt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){at&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,C,j[0].width,j[0].height,K.depth);for(let et=0,Ft=j.length;et<Ft;et++)if(Y=j[et],x.format!==tn)if(it!==null)if(at){if(ft)if(x.layerUpdates.size>0){let Tt=Ll(Y.width,Y.height,x.format,x.type);for(let _t of x.layerUpdates){let zt=Y.data.subarray(_t*Tt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Tt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,_t,Y.width,Y.height,1,it,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,K.depth,it,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,C,Y.width,Y.height,K.depth,0,Y.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,K.depth,it,yt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,C,Y.width,Y.height,K.depth,0,it,yt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(i.TEXTURE_2D,It,C,j[0].width,j[0].height);for(let et=0,Ft=j.length;et<Ft;et++)Y=j[et],x.format!==tn?it!==null?at?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,it,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,et,C,Y.width,Y.height,0,Y.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,it,yt,Y.data):e.texImage2D(i.TEXTURE_2D,et,C,Y.width,Y.height,0,it,yt,Y.data)}else if(x.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,C,K.width,K.height,K.depth),ft)if(x.layerUpdates.size>0){let et=Ll(K.width,K.height,x.format,x.type);for(let Ft of x.layerUpdates){let Tt=K.data.subarray(Ft*et/K.data.BYTES_PER_ELEMENT,(Ft+1)*et/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,K.width,K.height,1,it,yt,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,it,yt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,it,yt,K.data);else if(x.isData3DTexture)at?(ct&&e.texStorage3D(i.TEXTURE_3D,It,C,K.width,K.height,K.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,it,yt,K.data)):e.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,it,yt,K.data);else if(x.isFramebufferTexture){if(ct)if(at)e.texStorage2D(i.TEXTURE_2D,It,C,K.width,K.height);else{let et=K.width,Ft=K.height;for(let Tt=0;Tt<It;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,C,et,Ft,0,it,yt,null),et>>=1,Ft>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==et){et.appendChild(K),g.add(x),et.onpaint=zt=>{let fe=zt.changedElements;for(let Xe of g)fe.includes(Xe.image)&&(Xe.needsUpdate=!0)},et.requestPaint();return}let Ft;try{Ft=et.getElementImageDefaultSize(K)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;et.requestPaint();return}let Tt=Math.ceil(Ft.width),_t=Math.ceil(Ft.height);if(Tt===0||_t===0)return;(ct||A.__width!==Tt||A.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Tt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(at&&ct){let et=st(j[0]);e.texStorage2D(i.TEXTURE_2D,It,C,et.width,et.height)}for(let et=0,Ft=j.length;et<Ft;et++)Y=j[et],at?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,it,yt,Y):e.texImage2D(i.TEXTURE_2D,et,C,it,yt,Y);x.generateMipmaps=!1}else if(at){if(ct){let et=st(K);e.texStorage2D(i.TEXTURE_2D,It,C,et.width,et.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it,yt,K)}else e.texImage2D(i.TEXTURE_2D,0,C,it,yt,K);w(x)&&x.mipmapsAutoUpdate===!0&&T(tt),dt.__version=lt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function we(A,x,z){if(x.image.length!==6)return;let tt=Gt(A,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let lt=n.get(Q);if(Q.version!==lt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let dt=qt.getPrimaries(qt.workingColorSpace),J=x.colorSpace===Vn?null:qt.getPrimaries(x.colorSpace),K=x.colorSpace===Vn||dt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let it=x.isCompressedTexture||x.image[0].isCompressedTexture,yt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let _t=0;_t<6;_t++)!it&&!yt?C[_t]=M(x.image[_t],!0,s.maxCubemapSize):C[_t]=yt?x.image[_t].image:x.image[_t],C[_t]=Pt(x,C[_t]);let Y=C[0],j=r.convert(x.format,x.colorSpace),at=r.convert(x.type),ct=b(x.internalFormat,j,at,x.normalized,x.colorSpace),ft=x.isVideoTexture!==!0,It=lt.__version===void 0||tt===!0,et=Q.dataReady,Ft=S(x,Y);Wt(i.TEXTURE_CUBE_MAP,x);let Tt;if(x.isDepthTexture){if(ct=p(x.format===Rn,x.type),It)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,Y.width,Y.height,0,j,at,null)}else if(it){ft&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ct,Y.width,Y.height);for(let _t=0;_t<6;_t++){Tt=C[_t].mipmaps;for(let zt=0;zt<Tt.length;zt++){let fe=Tt[zt];x.format!==tn?j!==null?ft?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,fe.width,fe.height,j,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,ct,fe.width,fe.height,0,fe.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,fe.width,fe.height,j,at,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,ct,fe.width,fe.height,0,j,at,fe.data)}}}else{if(Tt=x.mipmaps,ft&&It){Tt.length>0&&Ft++;let _t=st(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ct,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(yt){ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,C[_t].width,C[_t].height,j,at,C[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,C[_t].width,C[_t].height,0,j,at,C[_t].data);for(let zt=0;zt<Tt.length;zt++){let Xe=Tt[zt].image[_t].image;ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,Xe.width,Xe.height,j,at,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,ct,Xe.width,Xe.height,0,j,at,Xe.data)}}else{ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,j,at,C[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ct,j,at,C[_t]);for(let zt=0;zt<Tt.length;zt++){let fe=Tt[zt];ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,j,at,fe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,ct,j,at,fe.image[_t])}}}w(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function jt(A,x,z,tt,Q,lt){let dt=r.convert(z.format,z.colorSpace),J=r.convert(z.type),K=b(z.internalFormat,dt,J,z.normalized,z.colorSpace),it=n.get(x),yt=n.get(z);if(yt.__renderTarget=x,!it.__hasExternalTextures){let C=Math.max(1,x.width>>lt),Y=Math.max(1,x.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,K,C,Y,x.depth,0,dt,J,null):e.texImage2D(Q,lt,K,C,Y,0,dt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Q,yt.__webglTexture,0,ee(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Q,yt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(A,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let tt=x.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,lt=p(x.stencilBuffer,Q),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),lt,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,A)}else{let tt=x.textures;for(let Q=0;Q<tt.length;Q++){let lt=tt[Q],dt=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),K=b(lt.internalFormat,dt,J,lt.normalized,lt.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),K,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(A,x,z){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let lt=tt?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),tt?ot(x.depthTexture,0):nt(x.depthTexture,0);let dt=Q.__webglTexture,J=ee(x),K=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,it=x.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Tn)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,K,dt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,it,K,dt,0);else if(x.depthTexture.format===Rn)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,K,dt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,it,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(A){let x=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=tt}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)me(x.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?me(x.__webglFramebuffer[0],A,0):me(x.__webglFramebuffer,A,0);else if(z){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ee(x.__webglDepthbuffer[tt],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ee(x.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,x,z){let tt=n.get(A);x!==void 0&&jt(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Re(A)}function Ce(A){let x=A.texture,z=n.get(A),tt=n.get(x);A.addEventListener("dispose",F),P(A);let Q=A.textures,lt=A.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let K=0;K<x.mipmaps.length;K++)z.__webglFramebuffer[J][K]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(dt)for(let J=0,K=Q.length;J<K;J++){let it=n.get(Q[J]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let it=r.convert(K.format,K.colorSpace),yt=r.convert(K.type),C=b(K.internalFormat,it,yt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)jt(z.__webglFramebuffer[J][K],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else jt(z.__webglFramebuffer[J],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,K=Q.length;J<K;J++){let it=Q[J],yt=n.get(it),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,yt.__webglTexture),Wt(C,it),jt(z.__webglFramebuffer,A,it,i.COLOR_ATTACHMENT0+J,C,0),w(it)&&T(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),Wt(J,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)jt(z.__webglFramebuffer[K],A,x,i.COLOR_ATTACHMENT0,J,K);else jt(z.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,J,0);w(x)?T(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Re(A)}function N(A){let x=A.textures;for(let z=0,tt=x.length;z<tt;z++){let Q=x[z];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let lt=E(A),dt=n.get(Q).__webglTexture;e.bindTexture(lt,dt),T(lt),e.unbindTexture()}}}let We=[];function re(A){if(A.samples>0){if(ut(A)===!1){let x=A.textures,z=A.width,tt=A.height,Q=i.COLOR_BUFFER_BIT,lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(A),J=x.length>1;if(J)for(let it=0;it<x.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let it=0;it<x.length;it++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[it]);let yt=n.get(x[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,z,tt,0,0,z,tt,Q,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+it),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&We.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let it=0;it<x.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,dt.__webglColorRenderbuffer[it]);let yt=n.get(x[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ee(A){return Math.min(s.maxSamples,A.samples)}function ut(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Pt(A,x){let z=A.colorSpace,tt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ss&&z!==Vn&&(qt.getTransfer(z)===Kt?(tt!==tn||Q!==qe)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",z)),x}function st(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=$,this.getTextureUnits=rt,this.setTextureUnits=ht,this.setTexture2D=nt,this.setTexture2DArray=gt,this.setTexture3D=Mt,this.setTextureCube=ot,this.rebindTextures=ge,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=ut,this.dispose=B}function u0(i,t){function e(n,s=Vn){let r,a=qt.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===tn)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===Ma)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===wa||n===Ea||n===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Zs||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ca||n===Pa)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ia)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===La)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zs)return r.COMPRESSED_RG11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===$a||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===ja||n===Js||n===to)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends An{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,d=null,m=null,_=null,v=typeof XRWebGLBinding<"u",u=new Yl,f={},M=e.getContextAttributes(),w=null,T=null,E=[],b=[],p=new Ot,S=null,P=null,R=new ze;R.viewport=new ne;let I=new ze;I.viewport=new ne;let F=[R,I],L=new ma,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=E[W];return nt===void 0&&(nt=new $i,E[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=E[W];return nt===void 0&&(nt=new $i,E[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=E[W];return nt===void 0&&(nt=new $i,E[W]=nt),nt.getHandSpace()};function q(W){let nt=b.indexOf(W.inputSource);if(nt===-1)return;let gt=E[nt];gt!==void 0&&(gt.update(W.inputSource,W.frame,c||a),gt.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let W=0;W<E.length;W++){let nt=b[W];nt!==null&&(b[W]=null,E[W].disconnect(nt))}U=null,B=null,u.reset();for(let W in f)delete f[W];if(t.setRenderTarget(w),m=null,d=null,g=null,s=null,T=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return g===null&&v&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Mt=null,ot=null;M.depth&&(ot=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=M.stencil?Rn:Tn,Mt=M.stencil?vi:mn);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Ke(d.textureWidth,d.textureHeight,{format:tn,type:qe,depthTexture:new Bn(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Ke(m.framebufferWidth,m.framebufferHeight,{format:tn,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Z(W){for(let nt=0;nt<W.removed.length;nt++){let gt=W.removed[nt],Mt=b.indexOf(gt);Mt>=0&&(b[Mt]=null,E[Mt].disconnect(gt))}for(let nt=0;nt<W.added.length;nt++){let gt=W.added[nt],Mt=b.indexOf(gt);if(Mt===-1){for(let Rt=0;Rt<E.length;Rt++)if(Rt>=b.length){b.push(gt),Mt=Rt;break}else if(b[Rt]===null){b[Rt]=gt,Mt=Rt;break}if(Mt===-1)break}let ot=E[Mt];ot&&ot.connect(gt)}}function H(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let nt=W.near,gt=W.far;u.texture!==null&&(u.depthNear>0&&(nt=u.depthNear),u.depthFar>0&&(gt=u.depthFar)),L.near=I.near=R.near=nt,L.far=I.far=R.far=gt,(U!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=W.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Mt=W.parent,ot=L.cameras;H(L,Mt);for(let Rt=0;Rt<ot.length;Rt++)H(ot[Rt],Mt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),$(W,L,Mt)};function $(W,nt,gt){gt===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(gt.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Yr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(L)},this.getCameraTexture=function(W){return f[W]};let rt=null;function ht(W,nt){if(h=nt.getViewerPose(c||a),_=nt,h!==null){let gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let Mt=!1;gt.length!==L.cameras.length&&(L.cameras.length=0,Mt=!0);for(let Et=0;Et<gt.length;Et++){let Wt=gt[Et],Gt=null;if(m!==null)Gt=m.getViewport(Wt);else{let he=g.getViewSubImage(d,Wt);Gt=he.viewport,Et===0&&(t.setRenderTargetTextures(T,he.colorTexture,he.depthStencilTexture),t.setRenderTarget(T))}let Bt=F[Et];Bt===void 0&&(Bt=new ze,Bt.layers.enable(Et),Bt.viewport=new ne,F[Et]=Bt),Bt.matrix.fromArray(Wt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Wt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Et===0&&(L.matrix.copy(Bt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Mt===!0&&L.cameras.push(Bt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){g=n.getBinding();let Et=g.getDepthInformation(gt[0]);Et&&Et.isValid&&Et.texture&&u.init(Et,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),g=n.getBinding();for(let Et=0;Et<gt.length;Et++){let Wt=gt[Et].camera;if(Wt){let Gt=f[Wt];Gt||(Gt=new Ds,f[Wt]=Gt);let Bt=g.getCameraImage(Wt);Gt.sourceTexture=Bt}}}}for(let gt=0;gt<E.length;gt++){let Mt=b[gt],ot=E[gt];Mt!==null&&ot!==void 0&&ot.update(Mt,nt,c||a)}rt&&rt(W,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}let wt=new jh;wt.setAnimationLoop(ht),this.setAnimationLoop=function(W){rt=W},this.dispose=function(){}}},p0=new se,cu=new Ut;cu.set(-1,0,0,0,1,0,0,0,1);function m0(i,t){function e(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,Cl(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,M,w,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(u,f):f.isMeshLambertMaterial?(r(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(u,f),g(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(u,f),d(u,f),f.isMeshPhysicalMaterial&&m(u,f,T)):f.isMeshMatcapMaterial?(r(u,f),_(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),v(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,M,w):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,e(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===Ge&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,e(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===Ge&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,e(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,e(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let M=t.get(f),w=M.envMap,T=M.envMapRotation;w&&(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(cu),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,M,w){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*M,u.scale.value=w*.5,f.map&&(u.map.value=f.map,e(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function g(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function d(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function m(u,f,M){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ge&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,f){f.matcap&&(u.matcap.value=f.matcap)}function v(u,f){let M=t.get(f).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g0(i,t,e,n){let s={},r={};function a(M,w){let T=w.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,w){let T=s[M.id];T===void 0&&(_(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",u));let E=w.program;n.updateUBOMapping(M,E);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let w=i.createBuffer(),T=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],T=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,p=T.length;b<p;b++){let S=T[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],b,P,E);else h(S,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,T,E){if(d(M,w,T,E)===!0){let b=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let P=0;P<p.length;P++){let R=p[P],I=v(R,!0);g(R,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function g(M,w,T){typeof M=="number"||typeof M=="boolean"?w[T]=M:M.isMatrix3?(w[T]=M.elements[0],w[T+1]=M.elements[1],w[T+2]=M.elements[2],w[T+3]=0,w[T+4]=M.elements[3],w[T+5]=M.elements[4],w[T+6]=M.elements[5],w[T+7]=0,w[T+8]=M.elements[6],w[T+9]=M.elements[7],w[T+10]=M.elements[8],w[T+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-T),T):M.toArray(w,T)}function d(M,w,T,E){let b=M.value,p=w+"_"+T;if(Array.isArray(b)){E[p]===void 0&&(E[p]=[]);let S=E[p],P=!1;for(let R=0;R<b.length;R++)m(b[R],S,R)===!0&&(P=!0);return P}return m(b,E,p)}function m(M,w,T){if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:ArrayBuffer.isView(M)?w[T]=M.slice():w[T]=M.clone(),!0;{let E=w[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function _(M){let w=M.uniforms,T=0,E=16;for(let p=0,S=w.length;p<S;p++){let P=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,I=P.length;R<I;R++){let F=P[R],L=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(w[p])||Array.isArray(F.value),B=T;for(let O=0,Z=L.length;O<Z;O++){let H=L[O],$=v(H,U),rt=T%E,ht=rt%$.boundary,wt=rt+ht;T+=ht,wt!==0&&E-wt<$.storage&&(T+=E-wt),O===0&&(B=T),T+=$.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((T-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let b=T%E;return b>0&&(T+=E-b),M.__size=T,M.__cache={},this}function v(M,w){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function u(M){let w=M.target;w.removeEventListener("dispose",u),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var _0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function x0(){return Cn===null&&(Cn=new pi(_0,16,16,ii,gn),Cn.name="DFG_LUT",Cn.minFilter=be,Cn.magFilter=be,Cn.wrapS=nn,Cn.wrapT=nn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var lo=class{constructor(t={}){let{canvas:e=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:m=qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=m,u=new Set([Ta,ba,Sa]),f=new Set([qe,mn,ss,vi,va,ya]),M=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,p=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,F=null,L=null,U=null,B=null;this._outputColorSpace=Se;let q=0,O=0,Z=null,H=-1,$=null,rt=new ne,ht=new ne,wt=null,W=new kt(0),nt=0,gt=e.width,Mt=e.height,ot=1,Rt=null,Qt=null,Et=new ne(0,0,gt,Mt),Wt=new ne(0,0,gt,Mt),Gt=!1,Bt=new Kn,he=new jr,te=!1,we=!1,jt=new se,Ee=new V,me=new ne,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ce(){return Z===null?ot:1}let N=n;function We(y,D){return e.getContext(y,D)}let re,ee,ut,de,Pt,st,A,x,z,tt,Q,lt,dt,J,K,it,yt,C,Y,j,at,ct,ft;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){let D="webgl2";if(N=We(D,y),N===null)throw We(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(y){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Lt("WebGLRenderer: "+y.message),y}function It(){re=new Cm(N),re.init(),at=new u0(N,re),ee=new xm(N,re,t,at),ut=new c0(N,re),ee.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),L=N.createFramebuffer(),U=N.createFramebuffer(),B=N.createFramebuffer(),de=new Lm(N),Pt=new Jg,st=new h0(N,re,ut,Pt,ee,at,de),A=new Rm(R),x=new Pd(N),ct=new gm(N,x),z=new Pm(N,x,de,ct),tt=new Nm(N,z,x,ct,de),C=new Dm(N,ee,st),K=new vm(Pt),Q=new Zg(R,A,re,ee,ct,K),lt=new m0(R,Pt),dt=new Kg,J=new i0(re),yt=new mm(R,A,ut,tt,_,l),it=new l0(R,tt,ee),ft=new g0(N,de,ee,ut),Y=new _m(N,re,de),j=new Im(N,re,de),de.programs=Q.programs,R.capabilities=ee,R.extensions=re,R.properties=Pt,R.renderLists=dt,R.shadowMap=it,R.state=ut,R.info=de}v!==qe&&(P=new Fm(v,e.width,e.height,o,s,r));let et=new Zl(R,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(y){y===void 0||y===ot||(ot=y,this.setSize(gt,Mt,!1))},this.getSize=function(y){return y.set(gt,Mt)},this.setSize=function(y,D,X=!0){if(et.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=y,Mt=D,e.width=Math.floor(y*ot),e.height=Math.floor(D*ot),X===!0&&(e.style.width=y+"px",e.style.height=D+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(gt*ot,Mt*ot).floor()},this.setDrawingBufferSize=function(y,D,X){gt=y,Mt=D,ot=X,e.width=Math.floor(y*X),e.height=Math.floor(D*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(v===qe){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(rt)},this.getViewport=function(y){return y.copy(Et)},this.setViewport=function(y,D,X,k){y.isVector4?Et.set(y.x,y.y,y.z,y.w):Et.set(y,D,X,k),ut.viewport(rt.copy(Et).multiplyScalar(Ce()).round())},this.getScissor=function(y){return y.copy(Wt)},this.setScissor=function(y,D,X,k){y.isVector4?Wt.set(y.x,y.y,y.z,y.w):Wt.set(y,D,X,k),ut.scissor(ht.copy(Wt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(y){ut.setScissorTest(Gt=y)},this.setOpaqueSort=function(y){Rt=y},this.setTransparentSort=function(y){Qt=y},this.getClearColor=function(y){return y.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,X=!0){let k=0;if(y){let G=!1;if(Z!==null){let pt=Z.texture.format;G=u.has(pt)}if(G){let pt=Z.texture.type,St=f.has(pt),mt=yt.getClearColor(),vt=yt.getClearAlpha(),Ct=mt.r,Dt=mt.g,Xt=mt.b;St?(M[0]=Ct,M[1]=Dt,M[2]=Xt,M[3]=vt,N.clearBufferuiv(N.COLOR,0,M)):(w[0]=Ct,w[1]=Dt,w[2]=Xt,w[3]=vt,N.clearBufferiv(N.COLOR,0,w))}else k|=N.COLOR_BUFFER_BIT}D&&(k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),yt.dispose(),dt.dispose(),J.dispose(),st.dispose(),Pt.dispose(),A.dispose(),tt.dispose(),z.dispose(),ct.dispose(),ft.dispose(),Q.dispose(),et.dispose(),et.removeEventListener("sessionstart",ac),et.removeEventListener("sessionend",oc),ai.stop()};function Ft(y){y.preventDefault(),El("WebGLRenderer: Context Lost."),I=!0}function Tt(){El("WebGLRenderer: Context Restored."),I=!1;let y=de.autoReset,D=it.enabled,X=it.autoUpdate,k=it.needsUpdate,G=it.type;It(),de.autoReset=y,it.enabled=D,it.autoUpdate=X,it.needsUpdate=k,it.type=G}function _t(y){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){let D=y.target;D.removeEventListener("dispose",zt),fe(D)}function fe(y){Xe(y),Pt.remove(y)}function Xe(y){let D=Pt.get(y).programs;D!==void 0&&(D.forEach(function(X){Q.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,X,k,G,pt){D===null&&(D=Re);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=ku(y,D,X,k,G);ut.setMaterial(k,St);let vt=X.index,Ct=1;if(k.wireframe===!0){if(vt=z.getWireframeAttribute(X),vt===void 0)return;Ct=2}let Dt=X.drawRange,Xt=X.attributes.position,At=Dt.start*Ct,Ht=(Dt.start+Dt.count)*Ct;pt!==null&&(At=Math.max(At,pt.start*Ct),Ht=Math.min(Ht,(pt.start+pt.count)*Ct)),vt!==null?(At=Math.max(At,0),Ht=Math.min(Ht,vt.count)):Xt!=null&&(At=Math.max(At,0),Ht=Math.min(Ht,Xt.count));let pe=Ht-At;if(pe<0||pe===1/0)return;ct.setup(G,k,mt,X,vt);let ae,ie=Y;if(vt!==null&&(ae=x.get(vt),ie=j,ie.setIndex(ae)),G.isMesh)k.wireframe===!0?(ut.setLineWidth(k.wireframeLinewidth*Ce()),ie.setMode(N.LINES)):ie.setMode(N.TRIANGLES);else if(G.isLine){let Pe=k.linewidth;Pe===void 0&&(Pe=1),ut.setLineWidth(Pe*Ce()),G.isLineSegments?ie.setMode(N.LINES):G.isLineLoop?ie.setMode(N.LINE_LOOP):ie.setMode(N.LINE_STRIP)}else G.isPoints?ie.setMode(N.POINTS):G.isSprite&&ie.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ie.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Pe=G._multiDrawStarts,bt=G._multiDrawCounts,Be=G._multiDrawCount,$t=vt?x.get(vt).bytesPerElement:1,oi=Pt.get(k).currentProgram.getUniforms();for(let Ie=0;Ie<Be;Ie++)oi.setValue(N,"_gl_DrawID",Ie),ie.render(Pe[Ie]/$t,bt[Ie])}else if(G.isInstancedMesh)ie.renderInstances(At,pe,G.count);else if(X.isInstancedBufferGeometry){let Pe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,bt=Math.min(X.instanceCount,Pe);ie.renderInstances(At,pe,bt)}else ie.render(At,pe)};function fs(y,D,X,k){F!==null&&y.isNodeMaterial&&F.setObject(k,y),te===!0&&K.setState(y,X,!1),y.transparent===!0&&y.side===Fe&&y.forceSinglePass===!1?(y.side=Ge,y.needsUpdate=!0,ps(y,D,k),y.side=ei,y.needsUpdate=!0,ps(y,D,k),y.side=Fe):ps(y,D,k)}this.compile=function(y,D,X=null){X===null&&(X=y),F!==null&&F.renderStart(y,D,X),b=J.get(X),b.init(D),S.push(b),X.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),we=this.localClippingEnabled,te=K.init(this.clippingPlanes,we),te===!0&&K.setGlobalState(this.clippingPlanes,D),F!==null&&it.render(b.state.shadowsArray,X,D);let k=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let mt=pt[St];fs(mt,X,D,G),k.add(mt)}else fs(pt,X,D,G),k.add(pt)}),b=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(y,D,X=null){let k=this.compile(y,D,X);return new Promise(G=>{function pt(){if(k.forEach(function(St){let vt=Pt.get(St).currentProgram;(vt===void 0||vt.isReady())&&k.delete(St)}),k.size===0){G(y);return}setTimeout(pt,10)}re.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ze=null;function ar(y){Ze&&Ze(y)}function ac(){ai.stop()}function oc(){ai.start()}let ai=new jh;ai.setAnimationLoop(ar),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(y){Ze=y,et.setAnimationLoop(y),y===null?ai.stop():ai.start()},et.addEventListener("sessionstart",ac),et.addEventListener("sessionend",oc),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(y,D);let X=et.enabled===!0&&et.isPresenting===!0,k=P!==null&&(Z===null||X)&&P.begin(R,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(D),D=et.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,D,Z),b=J.get(y,S.length),b.init(D),b.state.textureUnits=st.getTextureUnits(),S.push(b),jt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?he.setFromArrayCamera(D):Bt.setFromProjectionMatrix(jt,sn,D.reversedDepth),we=this.localClippingEnabled,te=K.init(this.clippingPlanes,we),E=dt.get(y,p.length),E.init(),p.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&bo(St,D,-1/0,R.sortObjects)}bo(y,D,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Rt,Qt),ge=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ge&&yt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),te===!0&&K.beginShadows();let G=b.state.shadowsArray;if(it.render(G,y,D),te===!0&&K.endShadows(),(k&&P.hasRenderPass())===!1){let St=E.opaque,mt=E.transmissive;if(b.setupLights(),D.isArrayCamera){let vt=D.cameras;if(mt.length>0)for(let Ct=0,Dt=vt.length;Ct<Dt;Ct++){let Xt=vt[Ct];cc(St,mt,y,Xt)}ge&&yt.render(y);for(let Ct=0,Dt=vt.length;Ct<Dt;Ct++){let Xt=vt[Ct];lc(E,y,Xt,Xt.viewport)}}else mt.length>0&&cc(St,mt,y,D),ge&&yt.render(y),lc(E,y,D)}Z!==null&&O===0&&(st.updateMultisampleRenderTarget(Z),st.updateRenderTargetMipmap(Z)),k&&P.end(R),y.isScene===!0&&y.onAfterRender(R,y,D),ct.resetDefaultState(),H=-1,$=null,S.pop(),S.length>0?(b=S[S.length-1],st.setTextureUnits(b.state.textureUnits),te===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,F!==null&&F.renderEnd()};function bo(y,D,X,k){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let St=D.isArrayCamera?he:Bt;if(!y.frustumCulled||y.intersectsFrustum(St)){k&&me.setFromMatrixPosition(y.matrixWorld).applyMatrix4(jt);let mt=tt.update(y),vt=y.material;vt.visible&&E.push(y,mt,vt,X,me.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let St=D.isArrayCamera?he:Bt;if(!y.frustumCulled||y.intersectsFrustum(St)){let mt=tt.update(y),vt=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),me.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),me.copy(mt.boundingSphere.center)),me.applyMatrix4(y.matrixWorld).applyMatrix4(jt)),Array.isArray(vt)){let Ct=mt.groups;for(let Dt=0,Xt=Ct.length;Dt<Xt;Dt++){let At=Ct[Dt],Ht=vt[At.materialIndex];Ht&&Ht.visible&&E.push(y,mt,Ht,X,me.z,At,D)}}else vt.visible&&E.push(y,mt,vt,X,me.z,null,D)}}}let pt=y.children;for(let St=0,mt=pt.length;St<mt;St++)bo(pt[St],D,X,k)}function lc(y,D,X,k){let{opaque:G,transmissive:pt,transparent:St}=y;b.setupLightsView(X),te===!0&&K.setGlobalState(R.clippingPlanes,X),k&&ut.viewport(rt.copy(k)),G.length>0&&or(G,D,X),pt.length>0&&or(pt,D,X),St.length>0&&or(St,D,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function cc(y,D,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let At=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new Ke(1,1,{generateMipmaps:!0,type:At?gn:qe,minFilter:kn,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let pt=b.state.transmissionRenderTarget[k.id],St=k.viewport||rt;pt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),vt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(W),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),ge&&yt.render(X);let Dt=R.toneMapping;R.toneMapping=En;let Xt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),te===!0&&K.setGlobalState(R.clippingPlanes,k),or(y,X,k),st.updateMultisampleRenderTarget(pt),st.updateRenderTargetMipmap(pt),re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Ht=0,pe=D.length;Ht<pe;Ht++){let ae=D[Ht],{object:ie,geometry:Pe,material:bt,group:Be}=ae;if(bt.side===Fe&&ie.layers.test(k.layers)){let $t=bt.side;bt.side=Ge,bt.needsUpdate=!0,hc(ie,X,k,Pe,bt,Be),bt.side=$t,bt.needsUpdate=!0,At=!0}}At===!0&&(st.updateMultisampleRenderTarget(pt),st.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,vt,Ct),R.setClearColor(W,nt),Xt!==void 0&&(k.viewport=Xt),R.toneMapping=Dt}function or(y,D,X){let k=D.isScene===!0?D.overrideMaterial:null;for(let G=0,pt=y.length;G<pt;G++){let St=y[G],{object:mt,geometry:vt,group:Ct}=St,Dt=St.material;Dt.allowOverride===!0&&k!==null&&(Dt=k),mt.layers.test(X.layers)&&hc(mt,D,X,vt,Dt,Ct)}}function hc(y,D,X,k,G,pt){F!==null&&G.isNodeMaterial&&F.setObject(y,G),y.onBeforeRender(R,D,X,k,G,pt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,D,X,k,y,pt),G.transparent===!0&&G.side===Fe&&G.forceSinglePass===!1?(G.side=Ge,G.needsUpdate=!0,R.renderBufferDirect(X,D,k,G,y,pt),G.side=ei,G.needsUpdate=!0,R.renderBufferDirect(X,D,k,G,y,pt),G.side=Fe):R.renderBufferDirect(X,D,k,G,y,pt),y.onAfterRender(R,D,X,k,G,pt)}function uc(y){let D=0;for(let X of y)X.texture!==null&&D++;return D}function ps(y,D,X){D.isScene!==!0&&(D=Re);let k=Pt.get(y),G=b.state.lights,pt=b.state.shadowsArray,St=G.state.version,mt=Q.getParameters(y,G.state,pt,D,X,b.state.lightProbeGridArray),vt=Q.getProgramCacheKey(mt),Ct=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Dt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=A.get(y.envMap||k.environment,Dt),k.envMapRotation=k.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Ct===void 0&&(y.addEventListener("dispose",zt),Ct=new Map,k.programs=Ct,k.programVariants=new Map);let Xt=Ct.get(vt);if(Xt!==void 0){if(k.currentProgram===Xt&&k.lightsStateVersion===St)return fc(y,mt),Xt}else mt.uniforms=Q.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,X,mt),y.onBeforeCompile(mt,R),Xt=Q.acquireProgram(mt,vt),Ct.set(vt,Xt),k.uniforms=mt.uniforms;let At=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=K.uniform),fc(y,mt),k.needsLights=Gu(y),k.lightsStateVersion=St,k.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=uc(b.state.lightProbeGridArray),k.currentProgram=Xt,k.uniformsList=null,Xt}function zu(y,D,X,k,G){let pt=Pt.get(y),St=pt.currentProgram.id+","+k+","+G,mt=pt.programVariants.get(St);return mt===void 0?(mt=ps(y,D,X),pt.programVariants.set(St,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=k,pt.toneMapping=G),mt}function dc(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=rs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function fc(y,D){let X=Pt.get(y);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function ku(y,D,X,k,G){D.isScene!==!0&&(D=Re),st.resetTextureUnits();let pt=D.fog,St=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,mt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qt.workingColorSpace,vt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ct=A.get(k.envMap||St,vt),Dt=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),At=!!X.morphAttributes.position,Ht=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color,ae=En;k.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ae=R.toneMapping);let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pe=ie!==void 0?ie.length:0,bt=Pt.get(k),Be=b.state.lights;if(te===!0&&(we===!0||y!==$)){let oe=y===$&&k.id===H;K.setState(k,y,oe)}let $t=!1,oi=!1;k.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Be.state.version||G.isBatchedMesh&&bt.batching===!1||!G.isBatchedMesh&&bt.batching===!0||G.isBatchedMesh&&bt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&bt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&bt.instancing===!1||!G.isInstancedMesh&&bt.instancing===!0||G.isSkinnedMesh&&bt.skinning===!1||!G.isSkinnedMesh&&bt.skinning===!0||G.isInstancedMesh&&bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&bt.instancingMorph===!1&&G.morphTexture!==null||bt.envMap!==Ct||k.fog===!0&&bt.fog!==pt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==K.numPlanes||bt.numIntersection!==K.numIntersection)||bt.vertexAlphas!==Dt||bt.vertexTangents!==Xt||bt.morphTargets!==At||bt.morphNormals!==Ht||bt.morphColors!==pe||bt.morphTargetsCount!==Pe||bt.numLightProbeGrids!==uc(b.state.lightProbeGridArray)?$t=!0:(bt.outputColorSpace!==mt||bt.toneMapping!==ae)&&(oi=!0):($t=!0,bt.__version=k.version);let Ie=bt.currentProgram;($t===!0||oi===!0)&&(Ie=oi===!0?zu(k,D,G,mt,ae):ps(k,D,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Ie,bt));let lr=!1,Wn=!1,li=!1,Jt=Ie.getUniforms(),Me=bt.uniforms;if(ut.useProgram(Ie.program)&&(lr=!0,Wn=!0,li=!0),k.id!==H&&(H=k.id,Wn=!0),lr||$!==y){ut.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Jt.setValue(N,"projectionMatrix",y.projectionMatrix),Jt.setValue(N,"viewMatrix",y.matrixWorldInverse);let xe=Jt.map.cameraPosition;xe!==void 0&&xe.setValue(N,Ee.setFromMatrixPosition(y.matrixWorld)),ee.logarithmicDepthBuffer&&Jt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Jt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),$!==y&&($=y,Wn=!0,li=!0)}if(bt.needsLights&&(Be.state.sunShadowMap.length>0&&Jt.setValue(N,"sunShadowMap",Be.state.sunShadowMap,st),Be.state.directionalShadowMap.length>0&&Jt.setValue(N,"directionalShadowMap",Be.state.directionalShadowMap,st),Be.state.spotShadowMap.length>0&&Jt.setValue(N,"spotShadowMap",Be.state.spotShadowMap,st),Be.state.pointShadowMap.length>0&&Jt.setValue(N,"pointShadowMap",Be.state.pointShadowMap,st)),G.isSkinnedMesh){Jt.setOptional(N,G,"bindMatrix"),Jt.setOptional(N,G,"bindMatrixInverse");let oe=G.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),Jt.setValue(N,"boneTexture",oe.boneTexture,st))}G.isBatchedMesh&&(Jt.setOptional(N,G,"batchingTexture"),Jt.setValue(N,"batchingTexture",G._matricesTexture,st),Jt.setOptional(N,G,"batchingIdTexture"),Jt.setValue(N,"batchingIdTexture",G._indirectTexture,st),Jt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Jt.setValue(N,"batchingColorTexture",G._colorsTexture,st));let ln=X.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&C.update(G,X,Ie),(Wn||bt.receiveShadow!==G.receiveShadow)&&(bt.receiveShadow=G.receiveShadow,Jt.setValue(N,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Me.envMapIntensity.value=D.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=x0()),Wn){if(Jt.setValue(N,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&Vu(Me,li),pt&&k.fog===!0&&lt.refreshFogUniforms(Me,pt),lt.refreshMaterialUniforms(Me,k,ot,Mt,b.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let oe=T,xe=0;for(let yn of b.state.lightProbeGridArray)yn.texture!==null&&(oe.textures[xe]=yn.texture,oe.min[xe]=yn.boundingBox.min,oe.max[xe]=yn.boundingBox.max,oe.resolution[xe]=yn.resolution,oe.intensity[xe]=yn.intensity,xe++);for(let yn in oe)oe[yn].length=xe;Me.probesSH.value=oe.textures,Me.probesMin.value=oe.min,Me.probesMax.value=oe.max,Me.probesResolution.value=oe.resolution,Me.probesIntensity.value=oe.intensity}rs.upload(N,dc(bt),Me,st)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(rs.upload(N,dc(bt),Me,st),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Jt.setValue(N,"center",G.center),Jt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Jt.setValue(N,"normalMatrix",G.normalMatrix),Jt.setValue(N,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let oe=k.uniformsGroups;for(let xe=0,yn=oe.length;xe<yn;xe++){let mc=oe[xe];ft.update(mc,Ie),ft.bind(mc,Ie)}}return Ie}function Vu(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Gu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,D,X){let k=Pt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Pt.get(y.texture).__webglTexture=D,Pt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let X=Pt.get(y);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,X=0){Z=y,q=D,O=X;let k=null,G=!1,pt=!1;if(y){let mt=Pt.get(y);if(mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(N.FRAMEBUFFER,mt.__webglFramebuffer),rt.copy(y.viewport),ht.copy(y.scissor),wt=y.scissorTest,ut.viewport(rt),ut.scissor(ht),ut.setScissorTest(wt),H=-1;return}else if(mt.__webglFramebuffer===void 0)st.setupRenderTarget(y);else if(mt.__hasExternalTextures)st.rebindTextures(y,Pt.get(y.texture).__webglTexture,Pt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Dt=y.depthTexture;if(mt.__boundDepthTexture!==Dt){if(Dt!==null&&Pt.has(Dt)&&(y.width!==Dt.image.width||y.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(y)}}let vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(pt=!0);let Ct=Pt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ct[D])?k=Ct[D][X]:k=Ct[D],G=!0):y.samples>0&&st.useMultisampledRTT(y)===!1?k=Pt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[X]:k=Ct,rt.copy(y.viewport),ht.copy(y.scissor),wt=y.scissorTest}else rt.copy(Et).multiplyScalar(ot).round(),ht.copy(Wt).multiplyScalar(ot).round(),wt=Gt;if(X!==0&&(k=L),ut.bindFramebuffer(N.FRAMEBUFFER,k)&&ut.drawBuffers(y,k),ut.viewport(rt),ut.scissor(ht),ut.setScissorTest(wt),G){let mt=Pt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,X)}else if(pt){let mt=D;for(let vt=0;vt<y.textures.length;vt++){let Ct=Pt.get(y.textures[vt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,X,mt)}}else if(y!==null&&X!==0){let mt=Pt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,X)}H=-1};function pc(y){let D=Pt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=ee.textureFormatReadable(y.format),D.__typeReadable=ee.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,X,k,G,pt,St,mt=0){if(!(y&&y.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,vt);try{let Dt=y.textures[mt],Xt=Dt.format,At=Dt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let Ht=pc(Dt);if(Ht.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-k&&X>=0&&X<=y.height-G&&N.readPixels(D,X,k,G,at.convert(Xt),at.convert(At),pt)}finally{ut.bindFramebuffer(N.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(y,D,X,k,G,pt,St,mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt)if(D>=0&&D<=y.width-k&&X>=0&&X<=y.height-G){let Ct=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,vt);let Dt=y.textures[mt],Xt=Dt.format,At=Dt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let Ht=pc(Dt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(D,X,k,G,at.convert(Xt),at.convert(At),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(N.READ_FRAMEBUFFER,Ct);let ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wh(N,ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pe),N.deleteSync(ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,X=0){let k=Math.pow(2,-X),G=Math.floor(y.image.width*k),pt=Math.floor(y.image.height*k),St=D!==null?D.x:0,mt=D!==null?D.y:0;st.setTexture2D(y,0),ut.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,St,mt,G,pt),ut.unbindTexture()},this.copyTextureToTexture=function(y,D,X=null,k=null,G=0,pt=0){let St,mt,vt,Ct,Dt,Xt,At,Ht,pe,ae=y.isCompressedTexture?y.mipmaps[pt]:y.image;if(X!==null)St=X.max.x-X.min.x,mt=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Dt=X.min.y,Xt=X.isBox3?X.min.z:0;else{let Jt=Math.pow(2,-G);St=Math.floor(y.width*Jt),mt=Math.floor(y.height*Jt),y.isDataArrayTexture?vt=ae.depth:y.isData3DTexture?vt=Math.floor(ae.depth*Jt):vt=1,Ct=0,Dt=0,Xt=0}k!==null?(At=k.x,Ht=k.y,pe=k.z):(At=0,Ht=0,pe=0);let ie=at.convert(D.format),Pe=at.convert(D.type),bt;D.isData3DTexture?(st.setTexture3D(D,0),bt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(st.setTexture2DArray(D,0),bt=N.TEXTURE_2D_ARRAY):(st.setTexture2D(D,0),bt=N.TEXTURE_2D),ut.activeTexture(N.TEXTURE0),ut.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),ut.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ut.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Be=ut.getParameter(N.UNPACK_ROW_LENGTH),$t=ut.getParameter(N.UNPACK_IMAGE_HEIGHT),oi=ut.getParameter(N.UNPACK_SKIP_PIXELS),Ie=ut.getParameter(N.UNPACK_SKIP_ROWS),lr=ut.getParameter(N.UNPACK_SKIP_IMAGES);ut.pixelStorei(N.UNPACK_ROW_LENGTH,ae.width),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae.height),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Ct),ut.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,Xt);let Wn=y.isDataArrayTexture||y.isData3DTexture,li=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Jt=Pt.get(y),Me=Pt.get(D),ln=Pt.get(Jt.__renderTarget),oe=Pt.get(Me.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,ln.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let xe=0;xe<vt;xe++)Wn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(y).__webglTexture,G,Xt+xe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(D).__webglTexture,pt,pe+xe)),N.blitFramebuffer(Ct,Dt,Ct+St,Dt+mt,At,Ht,At+St,Ht+mt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Pt.has(y)){let Jt=Pt.get(y),Me=Pt.get(D);ut.bindFramebuffer(N.READ_FRAMEBUFFER,U),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let ln=0;ln<vt;ln++)Wn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,G,Xt+ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,G),li?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,pt,pe+ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,pt),G!==0?N.blitFramebuffer(Ct,Dt,Ct+St,Dt+mt,At,Ht,At+St,Ht+mt,N.COLOR_BUFFER_BIT,N.NEAREST):li?N.copyTexSubImage3D(bt,pt,At,Ht,pe+ln,Ct,Dt,St,mt):N.copyTexSubImage2D(bt,pt,At,Ht,Ct,Dt,St,mt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else li?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(bt,pt,At,Ht,pe,St,mt,vt,ie,Pe,ae.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(bt,pt,At,Ht,pe,ae.width,ae.height,vt,ie,ae.data):N.texSubImage3D(bt,pt,At,Ht,pe,St,mt,vt,ie,Pe,ae):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,At,Ht,St,mt,ie,Pe,ae.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,At,Ht,ae.width,ae.height,ie,ae.data):N.texSubImage2D(N.TEXTURE_2D,pt,At,Ht,St,mt,ie,Pe,ae);ut.pixelStorei(N.UNPACK_ROW_LENGTH,Be),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,oi),ut.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,lr),pt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(bt),ut.unbindTexture()},this.initRenderTarget=function(y){Pt.get(y).__webglFramebuffer===void 0&&st.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?st.setTextureCube(y,0):y.isData3DTexture?st.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?st.setTexture2DArray(y,0):st.setTexture2D(y,0),ut.unbindTexture()},this.resetState=function(){q=0,O=0,Z=null,ut.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var v0=[[[-56,-8,70],[-38,-4,83],[-19,-3,82],[0,-8,72],[19,-12,60],[37,-10,46],[55,-8,37],[72,-6,29],[92,-5,23]],[[-59,5,76],[-41,3,86],[-22,1,80],[-3,-2,76],[16,-4,66],[35,-5,55],[55,-6,46],[73,-7,33],[94,-7,22]],[[-52,2,70],[-34,1,83],[-16,0,81],[2,-2,79],[20,-4,69],[38,-7,56],[56,-8,43],[75,-4,32],[96,1,20]],[[-58,-1,79],[-40,0,86],[-21,-1,76],[-2,-4,71],[17,-6,61],[37,-5,51],[55,-3,43],[74,-2,32],[94,-1,21]]],{min:uo,max:fo,exp:hu}=Math;function y0(i,t,e,n,s){return t+.5*s*(e-i+s*(2*i-5*t+4*e-n+s*(3*(t-e)+n-i)))}function uu(i,t){let e=v0[i],n=t.h/355,s=[.646,.747,.607,.632][i],r=180,a=2,o=new Float32Array(r*r),l=new Float32Array(r*r);for(let d=0;d<r;d++)for(let m=0;m<r;m++){let _=t.light(m*a*n,d*a*n),v=i===1?fo(_,.55)+.4/(1+hu((_-.35)*20)):_;o[d*r+m]=Math.tanh((v-s)*4.6)*11}let c=Array.from({length:13},(d,m)=>hu(-((m-6)**2)/5)),h=c.reduce((d,m)=>d+m);for(let[d,m,_,v]of[[o,l,1,0],[l,o,0,1]])for(let u=0;u<r;u++)for(let f=0;f<r;f++){let M=0;for(let w=-6;w<=6;w++){let T=fo(0,uo(r-1,f+w*_)),E=fo(0,uo(r-1,u+w*v));M+=d[E*r+T]*c[w+6]}m[u*r+f]=M/h}function g(d,m){let _=Math.floor(d/a),v=Math.floor(m/a),u=d/a-_,f=m/a-v,M=_+v*r;return(o[M]*(1-u)+o[M+1]*u)*(1-f)+(o[M+r]*(1-u)+o[M+r+1]*u)*f}return function(m,_){let v=(_+1)*4,u=uo(7,Math.floor(v)),f=v-u,M=e[fo(0,u-1)],w=e[u],T=e[u+1],E=e[uo(8,u+2)],b=I=>y0(M[I],w[I],T[I],E[I],f),p=b(1)+m*b(2),S=b(0),P=240+.77125*p-.63654*S,R=93+.63654*p+.77125*S;return[P*n/t.w,1-R/355,g(P,R)]}}var $l=new V(-.501,.656,.565),po=`
varying vec3 vView,vN;
const vec3 KEY=vec3(-.501,.656,.565);
const vec3 SIDE=vec3(.900,.180,.397);
const vec3 BACK=vec3(.720,.420,-.552);

// One rectangular softbox seen in a reflection. Roughness widens its edges and
// lowers its peak by the same amount.
float softbox(vec3 r,vec3 k,vec3 u,vec2 s,float e){
 float w=dot(r,k);
 if(w<=.02)return 0.;
 vec2 q=abs(vec2(dot(r,u),dot(r,cross(k,u))))/w;
 vec2 m=1.-smoothstep(s-e,s+e,q);
 vec2 n=s/(s+.5*e);
 return m.x*m.y*n.x*n.y*smoothstep(.02,.35,w);
}
vec3 studio(vec3 r,float rough){
 float e=.05+rough*1.05;
 vec3 c=mix(vec3(.090,.052,.030),vec3(.31,.285,.255),smoothstep(-.7,.9,r.y));
 c+=vec3(1.,.965,.90)*22.*softbox(r,KEY,vec3(.7482,0.,.6635),vec2(.46,.20),e);
 c+=vec3(1.,.88,.72)*15.*softbox(r,SIDE,vec3(.4036,0.,-.9149),vec2(.10,.75),e);
 c+=vec3(1.,.80,.56)*5.*softbox(r,BACK,vec3(-.6084,0.,-.7936),vec2(.30,.30),e);
 return c;
}
// w is a per-channel wrap: dense dairy lets red travel further than blue, so
// the terminator turns warm instead of grey.
vec3 lit(vec3 N,vec3 w,float sh,float ao){
 vec3 key=clamp((dot(N,KEY)+w)/(1.+w),0.,1.);
 vec3 back=clamp((dot(N,BACK)+w)/(1.+w),0.,1.);
 vec3 fill=mix(vec3(.285,.200,.135),vec3(.470,.455,.440),N.y*.5+.5);
 return vec3(1.,.955,.885)*.98*key*mix(w*.4,vec3(1.),sh)*mix(1.,ao,.55)
  +vec3(1.,.78,.50)*.55*back*ao
  +vec3(1.,.93,.84)*.17*max(dot(N,SIDE),0.)*ao
  +fill*ao;
}
// Relief from a scalar height, in view units.
vec3 bump(vec3 N,vec3 pos,float h){
 vec3 dx=dFdx(pos),dy=dFdy(pos);
 vec3 r1=cross(dy,N),r2=cross(N,dx);
 float det=dot(dx,r1);
 vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
 return normalize(abs(det)*N-g+N*1e-12);
}
// Highlights roll off, midtones keep the exact ingredient colour.
vec3 finish(vec3 c){
 c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.07),vec3(0.));
 vec3 e=max(c-.7,vec3(0.));
 c=min(c,vec3(.7))+.3*(1.-exp(-e/.3));
 return mix(12.92*c,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(vec3(.0031308),c));
}
`,du=`
uniform vec3 uKeyL;
varying vec3 vP;
float rimLine(float c){return 180.+140.*c+6.*(4.*c*c*c-3.*c);}
float hood(vec3 p,vec3 l){
 float k=.0576;
 float A=max(dot(l.xz,l.xz)-k*l.y*l.y,.04);
 float B=dot(p.xz,l.xz)-k*p.y*l.y;
 float C=min(dot(p.xz,p.xz)-k*p.y*p.y,-1.);
 float s=(-B+sqrt(max(B*B-A*C,0.)))/A;
 if(p.y+s*l.y>636.){
  A=max(dot(l.xz,l.xz),.04);
  B=dot(p.xz,l.xz);
  C=min(dot(p.xz,p.xz)-23104.,-1.);
  s=(-B+sqrt(max(B*B-A*C,0.)))/A;
 }
 vec3 h=p+s*l;
 float lip=800.-rimLine(clamp(h.z/max(length(h.xz),1.),-1.,1.));
 float w=8.+.10*s;
 return smoothstep(-w,w,h.y-lip);
}
float dome(vec3 p,vec3 l){
 vec3 r=vec3(112.,150.,112.);
 vec3 q=(p-vec3(0.,570.,0.))/r;
 vec3 m=normalize(l/r);
 float b=dot(q,m);
 float d=sqrt(max(dot(q,q)-b*b,0.));
 return b<0.?smoothstep(.72,1.12,d):1.;
}
`,M0=`
attribute vec4 skin;
varying vec3 vView,vN,vP,vTl,vTa;
varying vec2 vCell;
varying vec4 vSkin;
void main(){
 vCell=uv;
 vSkin=skin;
 vec4 mv=modelViewMatrix*vec4(position,1.);
 vView=mv.xyz;
 vN=normalMatrix*normal;
 // Up the cone, and around it: the frame of the flat waffle sheet.
 vTl=normalMatrix*(position+vec3(0.,1.61,0.));
 vTa=normalMatrix*vec3(position.z+1e-5,0.,-position.x);
 vP=position/.003975+vec3(0.,400.,0.);
 gl_Position=projectionMatrix*mv;
}`,S0=po+du+`
uniform sampler2D uMap,uRelief,uNoise;
uniform vec3 uBounce;
varying vec3 vTl,vTa;
varying vec2 vCell;
varying vec4 vSkin;
// The photographed plate holds eight by eight cells. Fold exactly on the centre
// line of its outer ridges, so the repeat never shows a doubled or cut bar.
vec2 tile(vec2 c){
 vec2 m=1.-abs(mod(c*.125,2.)-1.);
 return mix(vec2(.00638,.00797),vec2(.99362,.97528),m);
}
float rise(vec2 c){
 vec2 r=texture2D(uRelief,tile(c)).rg;
 return r.x*3.9+r.y*1.2;
}
void main(){
 float plain=vSkin.x,inner=vSkin.y;
 vec3 V=normalize(-vView);
 vec2 at=tile(vCell);
 vec2 h=texture2D(uRelief,at).rg;
 float z0=h.x*3.9+h.y*1.2;
 const float E=.022;
 vec2 g=vec2(rise(vCell+vec2(E,0.))-z0,rise(vCell+vec2(0.,E))-z0)/(E*38.75)*(1.-plain);
 vec2 t=vCell/max(length(vCell),.001);
 vec3 N=normalize(vN);
 N=normalize(N-normalize(vTl)*dot(g,t)-normalize(vTa)*dot(g,vec2(t.y,-t.x)));

 vec2 w=vP.xz*vP.xz;
 float side=smoothstep(.3,.7,w.x/(w.x+w.y+1.));
 vec4 broad=mix(texture2D(uNoise,vP.xy*.0031),texture2D(uNoise,vP.zy*.0031+vec2(.41,.17)),side);
 vec4 fine=mix(texture2D(uNoise,vP.xy*.0115),texture2D(uNoise,vP.zy*.0115+vec2(.23,.57)),side);
 // Follow the diagonal cut across the rounded lip. Its baked grain has
 // two scales, so the profile keeps the same crumb as the waffle faces.
 vec2 cut=vec2(vP.x,.68*(vP.y-620.)-.69*vP.z);
 vec2 crustUV=tile(cut*.029+vec2(4.28,4.62)+.22*(broad.rg-.5));
 float crust=texture2D(uMap,crustUV).r;
 float pore=(1.-smoothstep(.095,.32,fine.b))*.33+(.5-fine.g)*.72;
 N=bump(N,vView,((fine.r-.5)*1.6+(crust-.65)*1.15-pore)*plain*.003975);

 // Grade the plate from orange towards the golden wafer of the pack shots.
 vec3 tex=texture2D(uMap,vec2(at.x,1.-at.y)).rgb;
 float l=dot(tex,vec3(.2126,.7152,.0722));
 vec3 baked=tex*mix(vec3(1.10,1.80,2.70),vec3(.94,.97,1.25),smoothstep(.14,.46,l));
 vec3 crumb=mix(vec3(.33,.086,.012),vec3(.98,.50,.109),
                 smoothstep(.26,1.,crust+.23*(fine.r-.5)-.48*pore));
 crumb*=.9+.2*broad.r;
 vec3 col=mix(baked,crumb,plain);
 float toast=clamp(vSkin.w+.55*smoothstep(.52,.86,broad.r)+.55*(1.-smoothstep(15.,125.,vP.y)),0.,1.);
 col*=mix(vec3(1.04),vec3(.74,.55,.38),toast);

 float depth=800.-vP.y-rimLine(vP.z/max(length(vP.xz),1.));
 float ao=vSkin.z*mix(mix(.80,1.,smoothstep(0.,.75,h.x)),1.,plain);
 ao*=1.-inner*(.29+.45*smoothstep(0.,22.,depth));
 float sh=1.;
 if(inner>.01)sh=mix(1.,hood(vP,uKeyL)*dome(vP,uKeyL),inner);

 vec3 L=lit(N,vec3(.20,.11,.05),sh,ao)+uBounce*inner*.25*ao;
 vec3 c=col*L;
 // A thin crisp wall glows where the rear lamp shines through it.
 c+=col*vec3(1.,.50,.16)*.30*inner*max(dot(-N,BACK),0.)*(1.-smoothstep(0.,110.,depth));
 float nv=clamp(dot(N,V),0.,1.);
 float F=.006+.016*h.x*(1.-plain)+.09*pow(1.-nv,5.);
 c+=studio(reflect(-V,N),mix(.66,.50,h.x))*F*ao*sh;
 gl_FragColor=vec4(finish(c),1.);
}`,b0=`
attribute vec4 photo;
varying float vRidge; varying vec4 vPhoto; varying vec3 vView,vN,vP;
void main(){
 vPhoto=photo; vRidge=uv.x;
 vec4 mv=modelViewMatrix*vec4(position,1.);
 vView=mv.xyz;
 vN=normalMatrix*normal;
 vP=position/.003975+vec3(0.,400.,0.);
 gl_Position=projectionMatrix*mv;
}`,T0=po+du+`
uniform sampler2D uNoise;
uniform vec3 uBase,uScatter;
uniform float uRough;
varying float vRidge; varying vec4 vPhoto;
#ifdef PHOTOGRAPH
 uniform sampler2D uPhoto;
#else
 uniform vec3 uDeep,uFleck;
 uniform float uPhase;
#endif
void main(){
 vec3 V=normalize(-vView);
 vec2 uv=vPhoto.xy;
 vec4 g=texture2D(uNoise,vP.xz*.0098+vP.y*.0018);
 #ifdef PHOTOGRAPH
  // Isolate the small pores and flecks from the broader modelled folds.
  vec3 albedo=texture2D(uPhoto,uv).rgb;
  vec3 soft=texture2D(uPhoto,uv,1.45).rgb;
  float detail=clamp(dot(albedo-soft,vec3(.32,.54,.14)),-.18,.18);
  float gloss=smoothstep(.15,.58,dot(soft,vec3(.4,.5,.1)));
 #else
  // The same sealed geometry remains usable if a product shot is missing.
  float ripple=cos(14.*uv.y+9.*uv.x+.7*sin(5.*uv.x-3.*uv.y)+uPhase);
  float fleck=smoothstep(.75,.95,g.a)*(1.-smoothstep(.18,.32,g.b));
  vec3 albedo=mix(mix(uDeep,uBase,smoothstep(-1.,.75,ripple)),uFleck,fleck);
  float detail=(g.r-.5)*.2-fleck*.15;
  float gloss=.64;
 #endif
 vec3 N=bump(normalize(vN),vView,(detail*.38*(1.-vPhoto.w)+(g.g-.5)*.13)*.003975);
 float nv=clamp(dot(N,V),0.,1.);
 float r=vPhoto.z;
 float curl=vPhoto.w;
 albedo=mix(albedo,uBase*(.89+.14*g.r+.064*g.g),curl);
 float groove=smoothstep(.0,.87,-vRidge);
 albedo*=1.+.13*vRidge-.23*groove;
 // Occlusion follows the actual cut, including its high back and shallow front.
 float contact=smoothstep(.865,1.,r);
 float occlusion=(1.-.48*contact-.12*smoothstep(.72,.995,r))*(1.-.28*groove);
 float sh=mix(1.,hood(vP,uKeyL),smoothstep(.58,.98,r));
 float rough=clamp(uRough+(g.g-.5)*.10+.095*(1.-gloss),.17,.48);
 vec3 lighting=mix(.43,.10,curl)+mix(.49,.90,curl)*lit(N,uScatter,sh,occlusion);
 vec3 c=albedo*lighting*mix(.36,1.,occlusion)*mix(.77,1.,sh);
 c*=.75+.30*smoothstep(.0,.79,nv);
 // Moist edges take a moving studio reflection, while coarse cookie and
 // nut inclusions retain their softer finish.
 float F=.018+.032*curl+.011*gloss+.044*pow(1.-nv,4.);
 c+=studio(reflect(-V,N),rough)*F*occlusion*mix(.39,1.,sh);
 c+=uBase*vec3(1.,.63,.31)*.050*contact;
 gl_FragColor=vec4(finish(c),1.);
}`,fu=`
varying vec3 vView,vN;
varying vec2 vMap;
#ifdef SOFT
attribute float fade;
varying float vFade;
#endif
void main(){
 vMap=uv;
#ifdef SOFT
 vFade=fade;
#endif
 vec4 mv=modelViewMatrix*vec4(position,1.);
 vView=mv.xyz;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*mv;
}`,pu=po+`
uniform sampler2D uMap;
uniform vec2 uBlur;
varying vec2 vMap;
#ifdef SOFT
varying float vFade;
#endif
void main(){
 float far=mix(.60,1.,smoothstep(-12.4,-10.8,vView.z));
#ifdef SOFT
 vec2 o=vec2(uBlur.x,uBlur.x*.45);
 vec3 c=texture2D(uMap,vMap+o,uBlur.y).rgb+texture2D(uMap,vMap-o,uBlur.y).rgb;
 c+=texture2D(uMap,vMap+vec2(-o.y,o.x),uBlur.y).rgb+texture2D(uMap,vMap+vec2(o.y,-o.x),uBlur.y).rgb;
 gl_FragColor=vec4(finish(c*.25*far),smoothstep(0.,1.,vFade)*.95);
#else
 vec4 t=texture2D(uMap,vMap);
 if(t.a<.43)discard;
 vec3 N=normalize(vN),V=normalize(-vView);
 float key=smoothstep(.15,.95,dot(N,KEY)*.5+.5);
 vec3 c=t.rgb*mix(vec3(.60,.55,.52),vec3(1.15,1.12,1.06),key);
 c+=t.rgb*vec3(1.,.78,.50)*.55*max(dot(N,BACK),0.);
 c+=studio(reflect(-V,N),.30)*.016;
 gl_FragColor=vec4(finish(c*far),1.);
#endif
}`,A0=`
attribute vec3 tint;
varying vec3 vView,vN,vTint;
void main(){
 vTint=tint;
#ifdef USE_INSTANCING
 vec4 at=instanceMatrix*vec4(position,1.);
 vec3 n=mat3(instanceMatrix)*normal;
#else
 vec4 at=vec4(position,1.);
 vec3 n=normal;
#endif
 vec4 mv=modelViewMatrix*at;
 vView=mv.xyz;
 vN=normalMatrix*n;
 gl_Position=projectionMatrix*mv;
}`,w0=po+`
varying vec3 vTint;
void main(){
 vec3 N=normalize(vN+vec3(0.,0.,1e-6));
 float far=mix(.62,1.,smoothstep(-12.2,-10.8,vView.z));
 gl_FragColor=vec4(finish(vTint*lit(N,vec3(.24,.16,.08),1.,1.)*far),1.);
}`,E0=`
varying vec2 vXY;
void main(){
 vXY=position.xy;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,R0=`
uniform vec4 uAxis;
uniform float uSize,uFade;
varying vec2 vXY;
void main(){
 vec2 pa=vXY-uAxis.xy,ba=uAxis.zw-uAxis.xy;
 float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.);
 float d=length(pa-ba*h)-mix(.02,.54,h)*uSize;
 float a=1.-smoothstep(-.36,.56,d);
 a*=a*.44*uFade;
 a+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
 if(a<.002)discard;
 gl_FragColor=vec4(.060,.026,.014,a);
}`;function C0(){let t=new Uint8Array(262144),e=9127,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=v=>v*v*(3-2*v),r=v=>{let u=Float32Array.from({length:v*v},()=>n());return(f,M)=>{let w=f*v/256,T=M*v/256,E=Math.floor(w),b=Math.floor(T),p=s(w-E),S=s(T-b),P=b%v*v,R=(b+1)%v*v,I=E%v,F=(E+1)%v,L=u[P+I],U=u[P+F],B=u[R+I],q=u[R+F];return L+(U-L)*p+(B-L)*S+(L-U-B+q)*p*S}},a=r(4),o=r(8),l=r(16),c=r(64),h=r(128),g=24,d=256/g,m=Array.from({length:g*g},()=>[n(),n(),n()]),_=v=>Math.max(0,Math.min(255,Math.round(v*255)));for(let v=0,u=0;v<256;v++)for(let f=0;f<256;f++,u+=4){let M=f/d,w=v/d,T=Math.floor(M),E=Math.floor(w),b=9,p=0;for(let S=E-1;S<=E+1;S++)for(let P=T-1;P<=T+1;P++){let R=m[(S+g)%g*g+(P+g)%g],I=Math.hypot(P+R[0]-M,S+R[1]-w);I<b&&(b=I,p=R[2])}t[u]=_(.5+1.35*(.55*a(f,v)+.3*o(f,v)+.15*l(f,v)-.5)),t[u+1]=_(.6*c(f,v)+.4*h(f,v)),t[u+2]=_(b),t[u+3]=_(p)}return Kl(t,256,!0)}function Kl(i,t,e){let n=new pi(i,t,t,tn);return n.wrapS=n.wrapT=e?Xi:nn,n.magFilter=be,n.minFilter=kn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var Jl=[{base:11840328,deep:8483360,fleck:6257180,scatter:[.42,.4,.22],rough:.29},{base:14469806,deep:12163704,fleck:2825496,scatter:[.46,.38,.3],rough:.37},{base:14518063,deep:9648150,fleck:13208133,scatter:[.48,.34,.18],rough:.24},{base:13141939,deep:8860277,fleck:5905493,scatter:[.46,.3,.42],rough:.27}],nr=i=>new kt(i);function mu(){let i=C0();return{textures:new Set([i]),bounce:Jl.map(t=>nr(t.base)),uniforms:{uNoise:{value:i},uKeyL:{value:$l.clone()},uBounce:{value:nr(Jl[0].base)}}}}var ls=(i,t,e,n,s)=>new on({uniforms:{...i.uniforms,...n},vertexShader:t,fragmentShader:e,...s}),gu=(i,t,e)=>ls(i,M0,S0,{uMap:{value:t},uRelief:{value:e}});function _u(i,t,e){let n=Jl[t];return ls(i,b0,T0,{uBase:{value:nr(n.base)},uScatter:{value:new V(...n.scatter)},uRough:{value:n.rough},...e?{uPhoto:{value:e}}:{uDeep:{value:nr(n.deep)},uFleck:{value:nr(n.fleck)},uPhase:{value:t*.49}}},{defines:e?{PHOTOGRAPH:""}:{}})}var xu=(i,t)=>ls(i,fu,pu,{uMap:{value:t},uBlur:{value:new Ot}},{side:Fe}),Ql=(i,t,e,n)=>ls(i,fu,pu,{uMap:{value:t},uBlur:{value:new Ot(e,n)}},{defines:{SOFT:""},side:Fe,transparent:!0,depthWrite:!1}),vu=i=>ls(i,A0,w0,{}),yu=i=>ls(i,E0,R0,{uAxis:{value:new ne(0,-1,0,1)},uSize:{value:1},uFade:{value:0}},{transparent:!0,depthWrite:!1});var{max:He,min:vn,PI:jl}=Math,Ae=jl*2,mo=i=>He(0,vn(i,1));function Zt(i){return i=mo(i),i*i*(3-2*i)}function Mu(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function bi(i,t,e,n=!1){let s=[],r=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=i;h++){let g=h/i,d=c/t,[m,_,v,u,f=g,M=d]=e(g,d);if(s.push(m,_,v),r.push(f,M),u&&a.push(u.r,u.g,u.b),h&&c){let w=c*(i+1)+h,T=w-i-2;o.push(T,T+1,w,w,w-1,T)}}let l=new an;for(let[c,h,g]of[["position",s,3],["uv",r,2],["color",a,3]])h.length&&l.setAttribute(c,new ce(h,g));if(l.setIndex(o),l.computeVertexNormals(),n){let c=l.attributes.normal;for(let h=0;h<=t;h++){let g=h*(i+1),d=g+i,m=new V().fromBufferAttribute(c,g).add(new V().fromBufferAttribute(c,d)).normalize();c.setXYZ(g,m.x,m.y,m.z),c.setXYZ(d,m.x,m.y,m.z)}}return l}function Ti(i,t,e){let n=new Ue(i,t);return e&&e.add(n),n}function vo(i){let{width:t,height:e}=i.image,n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i.image,0,0);let{data:r}=s.getImageData(0,0,t,e);n.width=n.height=0;let a=(o,l)=>(t*vn(e-1,He(0,Math.round(l)))+vn(t-1,He(0,Math.round(o))))*4;return{w:t,h:e,opaque:(o,l)=>r[a(o,l)+3]>75,light:(o,l)=>{let c=a(o,l);return(r[c]+2*r[c+1]+r[c+2])/1020}}}var{sin:Te,cos:_n,abs:Su,hypot:cs,sqrt:go,exp:_o,atan2:P0,round:hs}=Math,Si=3.18/800,xn=(i,t,e)=>i+(t-i)*e,bu=i=>.24*i-38*Zt((i-636)/150)+5*(1-_o(-i/5))*_o(-i/60),Tu=(i,t=1)=>180+146*i+24*(i*i-1)*i*t**4,Au=(i,t)=>1.6*Te(3*i+1)+1.2*Te(5*i-t*6),xo=i=>go(_n(17*i+.7*Te(3*i)+.35*Te(8*i+1))**2+.05)-.66;function I0(i){let{w:t,h:e,light:n}=vo(i),s=512,r=t/s/4,a=new Float32Array(s*s);for(let g=0,d=0;g<s;g++)for(let m=0;m<s;m++,d++){let _=(m+.5)/s*t-.5,v=(g+.5)/s*e-.5;a[d]=.25*(n(_-r,v-r)+n(_+r,v-r)+n(_-r,v+r)+n(_+r,v+r))}let o=(g,d)=>{let m=new Float32Array(s*s),_=new Float32Array(s*s);for(let[v,u,f,M]of[[g,m,1,0],[m,_,0,1]])for(let w=0;w<s;w++)for(let T=0;T<s;T++){let E=0;for(let b=-d;b<=d;b++)E+=v[vn(s-1,He(0,w+b*M))*s+vn(s-1,He(0,T+b*f))];u[w*s+T]=E/(2*d+1)}return _},l=o(a,2),c=o(o(a.map(g=>Zt((g-.41)/.17)),2),2),h=new Uint8Array(s*s*4);for(let g=0;g<s*s;g++)h[g*4]=hs(mo(c[g])*255),h[g*4+1]=hs(mo(.5+(a[g]-l[g])*1.6)*255),h[g*4+3]=255;return Kl(h,s,!1)}function wu(i,t){i.needsUpdate=!0;let e=I0(i);t.textures.add(e);let n=200,s=10,r=26,a=n+s+r,o=336,l=9,c=o-l,h=.62,g=[],d=[],m=f=>1-Zt((Su(f-hs(f))-.06)/.1),_=bi(o,a,(f,M)=>{let w=hs(f*o),T=hs(M*a),E=vn(1,T/n),b=mo((T-n)/s)*jl,p=He(0,(T-n-s)/r),S=vn(1,E*4),P=He(9,114*E),R=vn(.55,8/P),I=Ae+.3-.55*(1-E)+(2.2*Te(E*71)+1.3*Te(E*163+1))*S/P,F=I-Ae-h,L=He(0,(w-c)/l),U=L?I-R*(1-L):xn(F,I-R,w/c),B=Zt((U-F-Ae)/.38),q=Tu(_n(U))-11*xo(U+.11*B)+5*B,O=(p?xn(q,430,p):xn(800,q,E))-5*Te(b),Z=800-O,H=Zt(1-(O-q)/34),$=bu(Z)+Zt(E*3)*Au(U,E)+H*(2.5+4.5*xo(U+.11*B+.046)),rt=6.5*S*B*go(1-L*L),ht=$+rt-4*L*L*S,wt=$+rt*H-7*S,W=xn(ht,wt,(1-_n(b))/2),nt=(U-F-h)*P,gt=T<=n,Mt=gt?He(1-Zt((O-q)/20),Zt(L*2.5)):1,ot=U*.2334+.05,Rt=1.0284*Z/38.75,Qt=Te(ot)*Rt,Et=_n(ot)*Rt;return g.push((He(m(Qt),m(Et))-.35)*5*(1-Mt)*vn(1,Z/80)),d.push(Mt,Zt((T-n)/s),gt?xn(.42,1,Zt(nt/15)):1,.35*L+.4*(gt?1-Zt((O-q)/8):1-Zt(p*7))),[W*Te(U)*Si,(400-O)*Si,W*_n(U)*Si,null,Qt,Et]}),v=_.attributes.position;for(let f=0;f<v.count;f++){let M=v.getX(f),w=v.getZ(f),T=cs(M,w);if(T>1e-5){let E=1+g[f]*Si/T;v.setX(f,M*E),v.setZ(f,w*E)}}_.setAttribute("skin",new ce(d,4));let u=Ti(_,gu(t,i,e));return u.frustumCulled=!1,u}var Mi=[[16,88,-60,52,0],[17,74,-61,35,0],[20,60,-64,25,.1],[25,49,-66,18,.4],[33,41,-68,13,.92],[42,39,-69,9.6,1.59],[48,43,-69,7.6,2.35],[48,50,-69,6.9,3.26],[43,54,-68,5.4,4.13],[34,56,-67,0,4.74]];function L0(i){let t=vn(Mi.length-2,Math.floor(i)),e=i-t,n=Mi[He(0,t-1)],s=Mi[t],r=Mi[t+1],a=Mi[vn(Mi.length-1,t+2)];return s.map((o,l)=>o+.5*e*(r[l]-n[l]+e*(2*n[l]-5*o+4*r[l]-a[l]+e*(3*(o-r[l])+a[l]-n[l]))))}function Eu(i,t,e){let n=e?uu(i,vo(e)):null,s=[],r=176,a=108,o=Array.from({length:r+1},(h,g)=>L0(He(0,(g-a)/(r-a))*(Mi.length-1))),l=12,c=bi(256,r+l,(h,g)=>{let d=hs(g*(r+l))-l,m=He(0,-d/l),_=h*Ae,v=Te(_),u=_n(_),f=He(0,d),[M,w,T,E,b]=o[f],p=-.135*v-.525*u,S=go(1-.135**2-.525**2+p*p)-p,P=f<a?xn(S,.35,f/a):E*.35/52,R=v*P-.135,I=u*P-.525,F=cs(R,I),L=P0(R,I),U=1-Zt((P-.125)/.225),B=9*_+10.4*P-.85+.01*(w-88)+.32*Te(2*_+P*4),q=B+.3*Te(B)-.34*_n(B),O=2*go(.52+.48*_n(q))-1.24,Z=Zt((E-3)/14),H=E*(1+(.07+.135*Z)*O+.014*Te(3*_+w*.11)),[$,rt,ht]=n?n(R,I):[R,I,5*_n(14*I+9*R+.7*Te(5*R-3*I)+i*.49)],wt=Zt((F-.8)/.2),W=Zt((F-.91)/.09),nt=Zt((F-.68)/.32)*_o(-((L+.035)**2)/.13),gt=_o(-((L+.065)**4)/38e-5),Mt=Tu(I,F)+W*xn(2.4-8*xo(L),-3,nt),ot=(1-Zt((P-.54)/.75))*(1-Zt((F-.63)/.3)),Rt=(ht*(1-.34*ot)+O*(8+4*Zt((u+.5)/.9))*ot*Zt((P-.16)/.28))*(1-wt),Qt=Mt-(1-F*F)*38-.66*Rt,Et=bu(800-Mt)-3.3+wt*Au(L,1)+W*(2.5+3.3*xo(L+.046)),Wt=1-Zt((P-.12)/.18);s.push($,rt,F*(1-U)*(1-nt*.5),He(Wt,nt*.82));let Gt=xn(R*Et,-M+H*v*_n(b),U),Bt=xn(Qt,w+H*(-v*Te(b)+u*.7*Zt((E-13)/39)),U),he=xn(I*Et+.67*Rt,T-17+H*u,U),te=m*jl,jt=nt*(11+16*gt)*(1+.32*Te(te))+m*6,Ee=nt*(16+11*_n(te)+3*gt);return[(Gt-18*R*m)*Si,(400-Bt-jt)*Si,(he+Ee-18*I*m)*Si,null,O*xn(ot,.35+.65*Z,U),Wt]},!0);return c.setAttribute("photo",new ce(s,4)),Ti(c,_u(t,i,e))}function Ru(i,t,[e,n,s],r){let a=Array.from({length:9},()=>{let _=i()-.5,v=i()-.5,u=i()-.5,f=cs(_,v,u)||1;return[_/f,v/f,u/f,.56+.38*i()]}),o=(_,v,u)=>{let f=cs(_,v,u),M=.35,w=0,T=0;for(let b=0;b<a.length;b++){let p=a[b],S=(_*p[0]+v*p[1]+u*p[2])/(f*p[3]);if(S>0){let P=S**12;M+=P,P>w&&(w=P,T=b)}}let E=M**(-1/12)/f;return[_*E*e,v*E*n,u*E*s,T]},l=r.map(_=>new kt(_)),h=new Ns(1,t).attributes.position,g=[],d=[],m=[];for(let _=0;_<h.count;_++){let v=h.getX(_),u=h.getY(_),f=h.getZ(_),[M,w,T]=Su(u)<.9?[-f,0,v]:[0,f,-u],E=cs(M,w,T);M/=E,w/=E,T/=E;let b=u*T-f*w,p=f*M-v*T,S=v*w-u*M,P=.03,R=o(v,u,f),I=o(v+M*P,u+w*P,f+T*P),F=o(v+b*P,u+p*P,f+S*P),L=I[0]-R[0],U=I[1]-R[1],B=I[2]-R[2],q=F[0]-R[0],O=F[1]-R[1],Z=F[2]-R[2],H=U*Z-B*O,$=B*q-L*Z,rt=L*O-U*q,ht=cs(H,$,rt)||1,wt=l[R[3]%l.length],W=.92+.12*Te(v*9+u*7+f*11);g.push(R[0],R[1],R[2]),d.push(H/ht,$/ht,rt/ht),m.push(wt.r*W,wt.g*W,wt.b*W)}return{position:g,normal:d,tint:m}}function Cu({position:i,normal:t,tint:e}){let n=new an;return n.setAttribute("position",new ce(i,3)),n.setAttribute("normal",new ce(t,3)),n.setAttribute("tint",new ce(e,3)),n}var{sin:Ye,cos:si,max:Ai,PI:ic,round:sc}=Math,tc=[[[325,206,165,.83],[185,501,143,.84],[960,971,175,.81],[590,1058,171,.34]],[[254,761,255,.42],[752,754,254,.44],[1138,792,242,.36]],[[401,131,159,.63],[257,395,153,.84],[821,1015,168,.83],[517,1125,154,.71]],[[259,259,244,.98],[757,258,241,.98],[1262,265,258,.48],[758,262,236,.98]]],ri=64;function D0({opaque:i},[t,e,n]){return Array.from({length:ri},(s,r)=>{let a=Ae*r/ri,o=si(a),l=-Ye(a),c=0;for(;c<n&&!(!i(t+o*c,e+l*c)&&!i(t+o*(c+1),e+l*(c+1)));c++);return Ai(1,c-1)})}function N0({w:i,h:t},[e,n,,s],r){let a=Ai(...r);return bi(ri,22,(o,l)=>{let c=Ae*o,h=(l-.5)*ic,g=r[sc(o*ri)%ri]*si(h),d=g*si(c),m=g*Ye(c);return[d/a,m/a,Ye(h)*s*.73,null,(e+d)/i,1-(n-m)/t]},!0)}var U0=[[0,1,0],[.6,1,.6],[1,.58,.78],[1.36,0,.8]];function F0({w:i,h:t},[e,n],s){let r=Ai(...s),a=[],o=bi(ri,3,(l,c)=>{let[h,g,d]=U0[sc(c*3)],m=Ae*l,_=s[sc(l*ri)%ri],v=_*si(m),u=_*Ye(m);return a.push(g),[v*h/r,u*h/r,0,null,(e+v*d)/i,1-(n-u*d)/t]});return o.setAttribute("fade",new ce(a,1)),o}var ec=1,O0=2,Pu=[[-1.02,.73,.16,.209,0],[1.39,.63,-.58,.158,1],[1.08,-.42,.3,.226,2],[-1.31,-.42,-.25,.136,1],[-.82,.05,.48,.068,3],[.24,-1.03,.4,.103,3],[1.54,-.86,-.68,.084,0],[1.49,1.18,.31,.115,3],[-1.03,-1.23,.54,.052,1],[1.93,-.1,.62,.282,0],[-.44,1.27,-1.45,.092,0,ec],[.47,-.86,-1.5,.12,1,ec],[1.95,.98,-1.6,.128,2,ec],[2.24,.52,1.9,.235,1,O0]],B0=[14721093,12876332,15712368],z0=[[10205242,7641375,12159826],[3350811,4862762,2365460],[15252852,15914390,13999180],[16115657,8007536,15126432]];function Iu(i,t,e){let n=vo(i),s=Mu(730+t*40),r=tc[t].map(m=>D0(n,m)),a=new Map,o=(m,_,v)=>{let u=m+_;return a.has(u)||a.set(u,v(n,tc[t][_],r[_])),a.get(u)},l=xu(e,i),c=[null,Ql(e,i,.003,2.3),Ql(e,i,.0056,3.3)],h=new ke,g=[];for(let[m,_,v,u,f,M=0]of Pu){let w=f%tc[t].length,T=M?Ti(o("haze",w,F0),c[M],h):Ti(o("lump",w,N0),l,h);T.frustumCulled=!1,g.push({x:m,y:_,z:v,s:u,seed:s()*Ae,node:T})}let d=vu(e);for(let m of[B0,z0[t]]){let v=new Ps(Cu(Ru(s,1,[1,.62,.82],m)),d,24);v.instanceMatrix.setUsage($s),v.frustumCulled=!1,h.add(v);for(let u=0;u<24;u++){let[f,M]=Pu[(u*7+3)%10];g.push({x:f+s()*.72-.36,y:M+s()*.74-.37,z:s()*1.5-.75,s:.008+.03*s()**3,seed:s()*Ae,swarm:v,index:u})}}return h.userData.items=g,h.visible=!1,h}var nc=(i,t,e)=>Zt((i-t)/(e-t)),yo=new Ne,us={x:.34,y:.64,z:.12};function Lu(i,{seconds:t,motion:e,turn:n,open:s,wave:r,speed:a,px:o,py:l,compact:c,aspect:h,sku:g,gain:d,distance:m}){let _=i.userData;_.born??(_.born=t),t<_.born&&(_.born=-1);let v=e?nc(t-_.born,0,.8):1,u=n-Math.floor(n),f=Ai(0,Ye(ic*u))**6,M=(u<.5?1:-1)*f*2.5,w=si(M),T=Ye(M),E=1-.8*f,b=v*(1-nc(f,.24,.94));for(let{x:p,y:S,z:P,s:R,seed:I,node:F,swarm:L,index:U}of i.userData.items){let B=t*(.4+.11*si(I))+I,q=r*(.33+P*.12),O=nc(s,.48+I*.022,.91+I*.014),Z=.07*(Ye(n*Ae*2+I)-Ye(I)),H=(1+.1*a)*(L?1:.26+.74*O),$=p+q*S+.06*Ye(B)+Z+o*P*.15-us.x,rt=P+.12*Ye(B*.7)-us.z,ht=(us.x+($*w+rt*T)*E)*H,wt=(us.y+(S-q*p+.075*si(B*1.26)+Z+l*P*.15-us.y)*E)*H+.25*Ye(O*ic),W=us.z+(rt*w-$*T)*E;if(!c&&ht<0&&wt>-.78&&wt<.93){let Rt=Zt((wt+.78)*5)*Zt((.93-wt)*5),Qt=-Ai(.61,h*(g===3?.63:.78))+((g===3?.18:0)+R)*.7;ht+=Ai(0,Qt-ht)*Rt}let nt=(m-W*d)/m,gt=F||yo;gt.position.set(ht*nt,wt*nt,W);let Mt=R*b*(L?.4+.6*O:.03+.97*O);gt.scale.setScalar(Ai(Mt,1e-5));let ot=r*.84+(1-O)*1.5+M*.6;L?(yo.rotation.set(B*.9+r*2,B*.6+I,ot),yo.updateMatrix(),L.setMatrixAt(U,yo.matrix),L.instanceMatrix.needsUpdate=!0):(F.rotation.set(.26*Ye(B)+r*.16,.3*si(B*.8)+r*.19,.5*Ye(I)+.29*Ye(B*.9)+ot),F.visible=O>.002&&b>.004)}}var Du="data:image/webp;base64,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";var{sin:Gn,cos:rc,abs:Nu,PI:V0,pow:G0,min:H0,max:Uu}=Math,Hn=(i,t,e)=>Zt((i-t)/(e-t));function Fu(i,t){let e=new ke;i.add(e);let n=!1,s=-1,r=new gi().load(Du,()=>{n=!0,t()});r.colorSpace=Se,r.anisotropy=4;let a=new ji({map:r,alphaTest:.46,roughness:.46,side:Fe});a.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if (!gl_FrontFacing) diffuseColor.rgb = vec3(.60,.58,.55);`)};let o=new ji({map:r,alphaTest:.46,roughness:.36,side:Fe});o.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(.54,.53,.51);`)};let l=3.84,c=1.56,h=m=>.923+.003*Gn(8*m)+.0019*Gn(51*m)+.0014*Gn(131*m),g=[];for(let m of[!1,!0]){let _=new ke;e.add(_);let v=(.923-.5)*l;for(let u of[!0,!1]){let f=u?1:-1,M=[],w=bi(m?16:88,90,(E,b)=>{let p=h(b),S=m?p+E*(1-p):E*p,P=Uu(0,1-Nu(S-.923)/.015)*Hn(b,.844,.965),R=(S-.5)*l-v,I=(b-.5)*c-.088*P,F=Nu(S-p)*l,L=Hn(H0(S,1-S),.047,.16),U=G0(Uu(0,Gn(V0*b)),.54),B=(.5+.5*rc(Ae*S*47))*.025*(1-L),q=.011*Gn(S*127+Gn(4*b)*3)+.009*Gn(S*72+b*8),O=(.31+.36*Hn(S,.1,.73))*U*L,Z=f*(.008+B+O+q*(1-.82*U)*L);return M.push({x:R,y:I,z:Z,v:b,dist:F}),[R,I,Z,null,S,b]});w.attributes.position.setUsage($s);let T=Ti(w,u?a:o,_);T.frustumCulled=!1,g.push({right:m,half:_,side:f,geometry:w,buffers:M,hinge:v})}}function d(m){if(m===s)return;s=m;let _=Hn(m,0,.155)*(1-Hn(m,.34,.57)),v=Hn(m,.105,.423)*1.3,u=Hn(m,.39,.68),f=Hn(m,.441,.782),M=Hn(m,.692,1);for(let{right:w,half:T,side:E,geometry:b,buffers:p,hinge:S}of g){let P=b.attributes.position,R=w?1:-1;w?(T.position.set(S+u*(1.4+1.9*u),u*(2.3-.9*u),u*.52),T.rotation.set(-u*.65,-u*.89,u*1.49)):(T.position.set(S-2.69*f,-.14*f-4.48*M*M,-.71*M),T.rotation.set(.21*f,-.18*f,.37*f+.26*M));for(let I=0;I<P.count;I++){let{x:F,y:L,z:U,v:B,dist:q}=p[I],O=Zt((v-(1-B))/.29),Z=1-Zt(q/(w?.31:.48)),H=O*Z,$=H*(w?1.22:.69),rt=(.011*Gn(41*q-18*B)+.01*rc(26*q+11*B))*(H+.42*_)*Z,ht=_*(.08-.014*F*F),wt=O*(w?.13+.158*B:.024+.065*B),W=F+R*(wt+Z*.16*(1-rc($)))+_*(.027*F+.034*L),nt=L+ht+O*(w?.185*(.7+B)+.071*F:-.048)+rt*.25,gt=U*(1-.18*H)+E*(rt+.102*Gn($))+.055*H+.07*_*L;P.setXYZ(I,W,nt,gt)}P.needsUpdate=!0,b.computeVertexNormals()}}return(m,_,v,u)=>(e.visible=m<.9999&&n,e.visible&&(e.position.set(v,0,.06),e.rotation.set(u*.036,.055*u,.283+u*.014),e.scale.setScalar(_),d(m)),n)}var{sin:Mo,cos:Ou,abs:ds,min:wi,max:W0,exp:Bu,floor:So}=Math,ir=[0,2,1,3],sr=(i,t,e)=>Zt((i-t)/(e-t)),Ei=(i,t,e)=>i+(t-i)*e,rr=11;function X0(i){i.add(new Os(16777215,16771798,1.17));for(let[t,e,n,s,r]of[[-3,5,3,16775662,2.15],[2.3,2,-3.6,16774105,2.8],[3,-.6,1,16775407,.56],[-2,-1,-2,16764828,.9]]){let a=new ks(s,r);a.position.set(t,e,n),i.add(a)}}function q0(i,t){let e=document.createElement("canvas"),n=i.parentElement.querySelectorAll(".backdrop i"),s=-1,r=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!r)return null;let a=new lo({canvas:e,context:r,alpha:!0,antialias:!0});a.autoClear=!1;let o=new Ki,l=new Ki,c=new ze(2*Math.atan(2/rr)*180/Math.PI,1,2,40);c.position.z=rr,X0(o);let h=mu(),{uKeyL:g,uBounce:d}=h.uniforms,m=new ke,_=new ke;m.rotation.order="ZXY",l.add(m,_);let v=new Ue(new mi(9,7),yu(h));v.position.z=-2,v.frustumCulled=!1,l.add(v);let u=(rr+2)/rr,f=[],M=[],w=new Set,T=new Set,E=0,b=!1,p=!1,S=!0,P=!1,R=0,I=0,F=!1,L=-1,U=0,B=0,q=1,O=1,Z=0,H=0,$=0,rt=0,ht=0,wt=0,W=1,nt=1,gt=.63,Mt=2,ot=0,Rt=t?Fu(o,ge):null,Qt=new gi,Et=new Map;function Wt(st){return Et.has(st)||Et.set(st,new Promise((A,x)=>{let z=Qt.load(window.prottieFileAssets?.[st]||"media/"+st+".webp",A,void 0,x);z.colorSpace=Se,z.anisotropy=8,w.add(z)})),Et.get(st)}let Gt=1,Bt=0,he,te=Promise.resolve(),we=st=>te=te.then(()=>new Promise(A=>setTimeout(()=>{try{b||(st(),ge())}catch(x){console.warn("\xDCr\xFCn y\xFCzeyi haz\u0131rlanamad\u0131",x)}A()},0))),jt=st=>{b||console.warn("\xDCr\xFCn y\xFCzeyi y\xFCklenemedi",st)};function Ee(st){T.has(st)||(T.add(st),Promise.all([Wt("wafer"),Wt("cone"+st).catch(()=>null)]).then(([A,x])=>we(()=>{he||(he=wu(A,h),m.add(he)),f[st]=Eu(st,h,x),f[st].visible=!1,m.add(f[st])})).catch(jt),Wt(st%2?"pieces":"cone"+st).then(A=>we(()=>{M[st]=Iu(A,st,h),_.add(M[st])})).catch(jt))}i.append(e);function me(){let st=i.clientWidth,A=i.clientHeight;if(!A||!st||ht===st&&wt===A)return;ht=st,wt=A,F=st<=760,nt=st/A,Re(),gt=F?.533:nt<1.28?.68:.636;let x=F?.508:.471;W=F?wi(.714,nt*1.48,(A-335)/A*1.24):wi(.989,nt*.806),c.aspect=nt,c.setViewOffset(st,A,(.5-gt)*st,(.5-x)*A,st,A),c.updateProjectionMatrix(),ge()}function Re(){a.setPixelRatio(wi(Mt,devicePixelRatio,Math.sqrt(32e5/(ht*wt)))),a.setSize(ht,wt,!1)}function ge(){!b&&!P&&p&&!document.hidden&&!E&&(E=requestAnimationFrame(re))}let Ce=new V,N=new V,We=new rn;function re(st){if(E=0,!p||b||P||document.hidden)return;let A=R?(st-R)*.001:.016,x=wi(.063,A||.016);R=st,S&&Mt>1.5&&f[ir[L]]&&(ot=A>.03&&A<.2?ot+1:W0(0,ot-2),ot>70&&(Mt=1.5,Re()));let z=1-Bu(-x*10);U+=S?(B-U)*z:B-U,O+=S?(q-O)*z:q-O,ds(q-O)<5e-4&&(O=q),$+=(Z-$)*z*.4,rt+=(H-rt)*z*.4,S&&(I+=x);let tt=Mo(I*1.31),Q=wi(.815,W,F?nt*.87:nt*.625),lt=F?-.132*nt:0,dt=Rt&&Rt(O,Q,lt,tt),J=dt&&O<.9999,K=sr(O,.41,.68),it=sr(O,.68,.975),yt=K*(1-it),C=S?Mo(U*Ae):0,Y=U-So(U),j=S?So(U)+Ei(Y,Zt(Y),.54):L,at=S?wi(1,ds(B-U)*5):0,ct=ir[Math.round(j)],ft=So(j)+sr(j%1,.25,.75);(ds(s-ft)>.001||Number.isInteger(ft)&&ft!==s)&&(n.forEach((Ze,ar)=>{Ze.style.transition="none",Ze.style.opacity=ar===So(ft)?1:ar===Math.ceil(ft)?ft%1:0}),s=ft);let It=W*(1+.026*at),et=Ei(Q*.83,It,it);m.scale.set(et*Ei(1,1.08,it),et*Ei(1,.95,it),et*Ei(1,1.08,it)),m.position.set(lt*(1-it)+Q*.543*yt+.064*W*C,Q*.148*yt+W*.034*tt*it,-.03+.22*it),m.visible=O>.09,Gt=wi(1,Gt+x/2.4),Bt*=Bu(-x*12);let Ft=j+(Gt<1?Zt(Gt):0)+Bt*(1-sr(ds(j-Math.round(j)),.09,.43)),Tt=sr(-Ou(Ft*Ae),.26,.98),_t=(Ft*Ae+.046*Mo(I*.63)+$*.105)*it;m.rotation.set(Ei((.105+.026*Ou(I*.79))*it+.045*C+.045*rt,-.3,Tt*it),_t,Ei(-Math.PI/2+.283+tt*.014,-.675-.085*C+.03*Mo(I*.76)+$*.045,it));for(let Ze of ir)f[Ze]&&(f[Ze].visible=Ze===ct),M[Ze]&&(M[Ze].visible=Ze===ct);d.value.copy(h.bounce[ct]),g.value.copy($l).applyQuaternion(We.copy(m.quaternion).invert()),m.updateMatrix(),Ce.set(0,-1.56,0).applyMatrix4(m.matrix),N.set(0,.88,0).applyMatrix4(m.matrix);let{uAxis:zt,uSize:fe,uFade:Xe}=v.material.uniforms;zt.value.set(Ce.x+.2*W,Ce.y-.2*W,N.x+.46*W,N.y-.4*W).multiplyScalar(u),fe.value=et*u,Xe.value=f[ct]?it:0,v.visible=Xe.value>.01,_.scale.setScalar(W),M[ct]&&Lu(M[ct],{seconds:I,motion:S,turn:j,open:O,wave:C,speed:at,px:$,py:rt,compact:F,aspect:nt,sku:ct,gain:W,distance:rr});let fs=(J||!!f[ct])&&(!Rt||O===1||dt);fs&&(a.clear(),J&&a.render(o,c),a.render(l,c)),i.classList.toggle("ready",fs),S&&ge()}let ee=()=>{R=0,ge()},ut=st=>{st.preventDefault(),P=!0,i.classList.remove("ready");let A=i.querySelector(".standin");A&&(A.hidden=!1)},de=()=>{P=!1,ee()},Pt=new ResizeObserver(me);return Pt.observe(i),me(),document.addEventListener("visibilitychange",ee),e.addEventListener("webglcontextlost",ut),e.addEventListener("webglcontextrestored",de),{rotate(){S&&O>.96&&Gt===1&&(Gt=0,ge())},move(st,A){Z=st,H=A},sync(st,A,x,z,tt,Q){if((!z||!tt)&&(Gt=1,Bt=0),Gt<1&&ds(st-B)>1e-4&&(Bt=Zt(Gt)-Math.round(Gt),Gt=1),S=z,B=st,q=x,(Q||!p||L===-1)&&(U=st,O=x),ds(U-B)>1.2&&(U=B+Math.sign(U-B)*.88),S||(I=$=rt=0),p=tt,L=A,p&&(Ee(ir[A]),x>.25))for(let lt of ir)Ee(lt);ge()},dispose(){b=!0,cancelAnimationFrame(E),Pt.disconnect(),document.removeEventListener("visibilitychange",ee),e.removeEventListener("webglcontextlost",ut),e.removeEventListener("webglcontextrestored",de);for(let st of[o,l])st.traverse(A=>{A.isMesh&&(w.add(A.geometry),w.add(A.material),A.material.map&&w.add(A.material.map),A.isInstancedMesh&&w.add(A))});h.textures.forEach(st=>w.add(st)),w.forEach(st=>st.dispose()),a.dispose(),a.forceContextLoss(),e.remove()}}}window.mountCone=q0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
