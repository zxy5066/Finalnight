(()=>{var Bu=0,Vc=1,zu=2;var kr=1,Ta=2,Ls=3,Ri=0,ke=1,Ee=2,qi=0,Ds=1,Wc=2,Xc=3,qc=4,ku=5;var Yi=100,Gu=101,Vu=102,Wu=103,Xu=104,qu=200,Yu=201,$u=202,Zu=203,Yc=204,$c=205,Ju=206,Ku=207,ju=208,Qu=209,tf=210,ef=211,nf=212,sf=213,rf=214,ko=0,Go=1,Vo=2,Ms=3,Wo=4,Xo=5,qo=6,Yo=7,Gr=0,of=1,af=2,$n=0,Zc=1,Jc=2,Kc=3,jc=4,Qc=5,th=6,eh=7;var nh=300,$i=301,Ns=302,Ra=303,Aa=304,ai=1e3,Rn=1001,$o=1002,Oe=1003,lf=1004;var Vr=1005;var ln=1006,Ca=1007;var ui=1008;var un=1009,ih=1010,sh=1011,Us=1012,Pa=1013,zn=1014,Ln=1015,kn=1016,Ia=1017,La=1018,Zi=1020,rh=35902,oh=35899,ah=1021,lh=1022,vn=1023,li=1026,fi=1027,Da=1028,Na=1029,Ai=1030,Ua=1031;var Fa=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ha=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Ga=37492,Va=37496,Wa=37488,Xa=37489,$r=37490,qa=37491,Ya=37808,$a=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,Zr=36285,fl=36286;var or=2300,Zo=2301,Bo=2302,Lc=2303,Dc=2400,Nc=2401,Uc=2402;var cf=3200;var Ji=0,hf=1,di="",He="srgb",ar="srgb-linear",lr="linear",ve="srgb";var zo=7680;var uf=519,ff=512,df=513,pf=514,ch=515,mf=516,gf=517,hh=518,uh=519,fh=35044,Fs=35048;var dh="300 es",An=2e3,vs=2001;function Ap(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xf(){let s=cr("canvas");return s.style.display="block",s}var iu={},Es=null;function hr(...s){let t="THREE."+s.shift();Es?Es("log",t,...s):console.log(t,...s)}function yf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=yf(s);let t="THREE."+s.shift();if(Es)Es("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=yf(s);let t="THREE."+s.shift();if(Es)Es("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ir(...s){let t=s.join(" ");t in iu||(iu[t]=!0,te(...s))}function _f(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mf={[ko]:ko,[Vo]:qo,[Wo]:Wo,[Ms]:Xo,[Go]:Go,[qo]:Vo,[Yo]:Yo,[Xo]:Ms},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,Jo=180/Math.PI;function Ci(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Pp(s,t){return(s%t+t)%t}function oc(s,t,e){return(1-e)*s+e*t}function vf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ef(s,t){if(t.constructor===Float32Array)return s;let e=dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function bf(s,t){if(t.constructor===Float32Array)return s;let e=dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var _h=class _h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var Ct=_h,ze=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],d=n[i+3],h=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==u||f!==p){let m=l*h+c*u+f*p+d*x;m<0&&(h=-h,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+u*a,f=f*g+p*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=y,c*=y,f*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],d=r[o],h=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+f*d+l*u-c*h,t[e+1]=l*p+f*h+c*d-a*u,t[e+2]=c*p+f*u+a*h-l*d,t[e+3]=f*p-a*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),d=a(r/2),h=l(n/2),u=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(f-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=i+l*d+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var A=Mh,ac=new A,su=new ze,vh=class vh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],v=i[4],M=i[7],E=i[2],S=i[5],_=i[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*v+l*S,r[6]=o*g+a*M+l*_,r[1]=c*x+f*y+d*E,r[4]=c*m+f*v+d*S,r[7]=c*g+f*M+d*_,r[2]=h*x+u*y+p*E,r[5]=h*m+u*v+p*S,r[8]=h*g+u*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*o-a*c,h=a*l-f*r,u=c*r-o*l,p=e*d+n*h+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var se=vh,lc=new se,ru=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let s={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ar]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),s}var me=Ip();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var es,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=cr("canvas")),es.width=t.width,es.height=t.height;let i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(cc(i[o].image)):r.push(cc(i[o]))}else r=cc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Dp=0,hc=new A,cn=class s extends Xn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Rn,i=Rn,r=ln,o=ui,a=vn,l=un,c=s.DEFAULT_ANISOTROPY,f=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ci(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=nh;cn.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(u+1)/2,E=(g+1)/2,S=(f+h)/4,_=(d+x)/4,w=(p+m)/4;return v>M&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=_/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(h-f)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var Ce=Eh,jo=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wa=class wa{constructor(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m)}set(t,e,n,i,r,o,a,l,c,f,d,h,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*f,u=o*d,p=a*f,x=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h+x*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=u*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,u=o*d,p=a*f,x=a*d;e[0]=l*f,e[4]=p*c-u,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*f,e[4]=x-h*d,e[8]=p*d+u,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,u=o*c,p=a*l,x=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=o*f,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Up)}lookAt(t,e,n){let i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),gi.crossVectors(n,dn),gi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),gi.crossVectors(n,dn)),gi.normalize(),ho.crossVectors(dn,gi),i[0]=gi.x,i[4]=ho.x,i[8]=dn.x,i[1]=gi.y,i[5]=ho.y,i[9]=dn.y,i[2]=gi.z,i[6]=ho.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],E=n[15],S=i[0],_=i[4],w=i[8],D=i[12],P=i[1],N=i[5],B=i[9],O=i[13],L=i[2],Y=i[6],J=i[10],q=i[14],xt=i[3],tt=i[7],at=i[11],dt=i[15];return r[0]=o*S+a*P+l*L+c*xt,r[4]=o*_+a*N+l*Y+c*tt,r[8]=o*w+a*B+l*J+c*at,r[12]=o*D+a*O+l*q+c*dt,r[1]=f*S+d*P+h*L+u*xt,r[5]=f*_+d*N+h*Y+u*tt,r[9]=f*w+d*B+h*J+u*at,r[13]=f*D+d*O+h*q+u*dt,r[2]=p*S+x*P+m*L+g*xt,r[6]=p*_+x*N+m*Y+g*tt,r[10]=p*w+x*B+m*J+g*at,r[14]=p*D+x*O+m*q+g*dt,r[3]=y*S+v*P+M*L+E*xt,r[7]=y*_+v*N+M*Y+E*tt,r[11]=y*w+v*B+M*J+E*at,r[15]=y*D+v*O+M*q+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*h,v=a*u-c*d,M=a*h-l*d,E=o*u-c*f,S=o*h-l*f,_=o*d-a*f;return e*(x*y-m*v+g*M)-n*(p*y-m*E+g*S)+i*(p*v-x*E+g*_)-r*(p*M-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,v=e*l-i*o,M=e*c-r*o,E=n*l-i*a,S=n*c-r*a,_=i*c-r*l,w=f*x-d*p,D=f*m-h*p,P=f*g-u*p,N=d*m-h*x,B=d*g-u*x,O=h*g-u*m,L=y*O-v*B+M*N+E*P-S*D+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return t[0]=(a*O-l*B+c*N)*Y,t[1]=(i*B-n*O-r*N)*Y,t[2]=(x*_-m*S+g*E)*Y,t[3]=(h*S-d*_-u*E)*Y,t[4]=(l*P-o*O-c*D)*Y,t[5]=(e*O-i*P+r*D)*Y,t[6]=(m*M-p*_-g*v)*Y,t[7]=(f*_-h*M+u*v)*Y,t[8]=(o*B-a*P+c*w)*Y,t[9]=(n*P-e*B-r*w)*Y,t[10]=(p*S-x*M+g*y)*Y,t[11]=(d*M-f*S-u*y)*Y,t[12]=(a*D-o*N-l*w)*Y,t[13]=(e*N-n*D+i*w)*Y,t[14]=(x*v-p*E-m*y)*Y,t[15]=(f*E-d*v+h*y)*Y,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,d=a+a,h=r*c,u=r*f,p=r*d,x=o*f,m=o*d,g=a*d,y=l*c,v=l*f,M=l*d,E=n.x,S=n.y,_=n.z;return i[0]=(1-(x+g))*E,i[1]=(u+M)*E,i[2]=(p-v)*E,i[3]=0,i[4]=(u-M)*S,i[5]=(1-(h+g))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+v)*_,i[9]=(m-y)*_,i[10]=(1-(h+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ns.set(i[0],i[1],i[2]).length(),a=ns.set(i[4],i[5],i[6]).length(),l=ns.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Un.copy(this);let c=1/o,f=1/a,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=f,Un.elements[5]*=f,Un.elements[6]*=f,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=An,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===An)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=An,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),u=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===An)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===vs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wa.prototype.isMatrix4=!0;var le=wa,ns=new A,Un=new le,Np=new A(0,0,0),Up=new A(1,1,1),gi=new A,ho=new A,dn=new A,au=new le,lu=new ze,nn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,cu=new A,is=new ze,ti=new le,uo=new A,qs=new A,Hp=new A,Op=new ze,hu=new A(1,0,0),uu=new A(0,1,0),fu=new A(0,0,1),du={type:"added"},Bp={type:"removed"},ss={type:"childadded",child:null},uc={type:"childremoved",child:null},$e=class s extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new nn,n=new ze,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new se}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(qs,uo,this.up):ti.lookAt(uo,qs,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),is.setFromRotationMatrix(ti),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),ss.child=t,this.dispatchEvent(ss),ss.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new A(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function fc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Pp(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return me.workingToColorSpace(en.copy(this),t),Math.round(fe(en.r*255,0,255))*65536+Math.round(fe(en.g*255,0,255))*256+Math.round(fe(en.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(en.copy(this),e);let n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=He){me.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(fo);let n=oc(xi.h,fo.h,e),i=oc(xi.s,fo.s,e),r=oc(xi.l,fo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Dt;Dt.NAMES=Sf;var ws=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new A,ei=new A,dc=new A,ni=new A,rs=new A,os=new A,pu=new A,pc=new A,mc=new A,gc=new A,xc=new Ce,yc=new Ce,_c=new Ce,ri=class s{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fn.subVectors(t,e),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Fn.subVectors(i,e),ei.subVectors(n,e),dc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ei),l=Fn.dot(dc),c=ei.dot(ei),f=ei.dot(dc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-a*f)*h,p=(o*f-a*l)*h;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return xc.setScalar(0),yc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(t,e,n,i){return Fn.subVectors(n,e),ei.subVectors(t,e),Fn.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Fn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;rs.subVectors(i,n),os.subVectors(r,n),pc.subVectors(t,n);let l=rs.dot(pc),c=os.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,i);let f=rs.dot(mc),d=os.dot(mc);if(f>=0&&d<=f)return e.copy(i);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(rs,o);gc.subVectors(t,r);let u=rs.dot(gc),p=os.dot(gc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(os,a);let m=f*p-u*d;if(m<=0&&d-f>=0&&u-p>=0)return pu.subVectors(r,i),a=(d-f)/(d-f+(u-p)),e.copy(i).addScaledVector(pu,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),mo.subVectors(this.max,Ys),as.subVectors(t.a,Ys),ls.subVectors(t.b,Ys),cs.subVectors(t.c,Ys),yi.subVectors(ls,as),_i.subVectors(cs,ls),Fi.subVectors(as,cs);let e=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!Mc(e,as,ls,cs,mo)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,as,ls,cs,mo))?!1:(go.crossVectors(yi,_i),e=[go.x,go.y,go.z],Mc(e,as,ls,cs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new A,new A,new A,new A,new A,new A,new A,new A],Hn=new A,po=new qn,as=new A,ls=new A,cs=new A,yi=new A,_i=new A,Fi=new A,Ys=new A,mo=new A,go=new A,Hi=new A;function Mc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Hi.fromArray(s,r);let a=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),f=n.dot(Hi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Fe=new A,xo=new Ct,kp=0,Cn=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.array)}};var pr=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=new qn,$s=new A,vc=new A,ci=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($s,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(vc)),this.expandByPoint($s.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,Tn=new le,Ec=new $e,hs=new A,pn=new qn,Zs=new qn,Ye=new A,_e=class s extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(pn.min,Zs.min),pn.expandByPoint(Ye),Ye.addVectors(pn.max,Zs.max),pn.expandByPoint(Ye)):(pn.expandByPoint(Zs.min),pn.expandByPoint(Zs.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ye.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),Ye.add(hs)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new A,l[D]=new A;let f=new A,d=new A,h=new A,u=new Ct,p=new Ct,x=new Ct,m=new A,g=new A;function y(D,P,N){c[D]=c[P]=c[N]=1,f.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,N),d.sub(f),h.sub(f),p.sub(u),x.sub(u);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(B),a[D].add(m),a[P].add(m),a[N].add(m),l[D].add(g),l[P].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,P=v.length;D<P;++D){let N=v[D],B=N.start,O=N.count;for(let L=B,Y=B+O;L<Y;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new A,E=new A,S=new A,_=new A;function w(D){S.fromBufferAttribute(i,D),_.copy(S);let P=a[D];M.copy(P),M.sub(S.multiplyScalar(S.dot(P))).normalize(),E.crossVectors(_,P);let B=E.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,B)}for(let D=0,P=n.count;D<P;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,f=new A,d=new A;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(i,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*f;for(let g=0;g<f;g++)h[p++]=c[u++]}return new Cn(h,f,d)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var on=new A,gr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ef(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.data.array)}},bc=new A,Wp=new A,Xp=new se,On=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=bc.subVectors(n,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(bc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),i=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,gn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Ds,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=class extends gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},us,Js=new A,fs=new A,ds=new A,ps=new Ct,Ks=new Ct,wf=new le,yo=new A,js=new A,_o=new A,gu=new Ct,Sc=new Ct,xu=new Ct,zi=class extends $e{constructor(t=new vi){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ta(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new gr(n,3,0,!1)),us.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ds.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Mo(yo.set(-.5,-.5,0),ds,o,fs,i,r),Mo(js.set(.5,-.5,0),ds,o,fs,i,r),Mo(_o.set(.5,.5,0),ds,o,fs,i,r),gu.set(0,0),Sc.set(1,0),xu.set(1,1);let a=t.ray.intersectTriangle(yo,js,_o,!1,Js);if(a===null&&(Mo(js.set(-.5,.5,0),ds,o,fs,i,r),Sc.set(0,1),a=t.ray.intersectTriangle(yo,_o,js,!1,Js),a===null))return;let l=t.ray.origin.distanceTo(Js);l<t.near||l>t.far||e.push({distance:l,point:Js.clone(),uv:ri.getInterpolation(Js,yo,js,_o,gu,Sc,xu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Mo(s,t,e,n,i,r){ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ks.x=r*ps.x-i*ps.y,Ks.y=i*ps.x+r*ps.y):Ks.copy(ps),s.copy(t),s.x+=Ks.x,s.y+=Ks.y,s.applyMatrix4(wf)}var si=new A,wc=new A,vo=new A,Eo=new A,xr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wc.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Eo.dot(this.direction),l=-Eo.dot(vo),c=Eo.lengthSq(),f=Math.abs(1-o*o),d,h,u,p;if(f>0)if(d=o*l-a,h=o*a-l,p=r*f,d>=0)if(h>=-p)if(h<=p){let x=1/f;d*=x,h*=x,u=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(wc).addScaledVector(vo,h),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=t.x-o.x,h=t.y-o.y,u=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(f),_,w,D,P,N,B,O,L,Y,J,q,xt;if(M>=E&&M>=S?(D=l,B=d,Y=p,xt=g,l>=0?(_=c,w=f,P=h,N=u,O=x,L=m,J=y,q=v):(_=f,w=c,P=u,N=h,O=m,L=x,J=v,q=y)):E>=S?(D=c,B=h,Y=x,xt=y,c>=0?(_=f,w=l,P=u,N=d,O=m,L=p,J=v,q=g):(_=l,w=f,P=d,N=u,O=p,L=m,J=g,q=v)):(D=f,B=u,Y=m,xt=v,f>=0?(_=l,w=c,P=d,N=h,O=p,L=x,J=g,q=y):(_=c,w=l,P=h,N=d,O=x,L=p,J=y,q=g)),D===0)return null;let tt=_/D,at=w/D,dt=1/D,Ut=P-tt*B,_t=N-at*B,z=O-tt*Y,lt=L-at*Y,pt=J-tt*xt,yt=q-at*xt,mt=pt*lt-yt*z,St=Ut*yt-_t*pt,Gt=z*_t-lt*Ut;if(i){if(mt<0||St<0||Gt<0)return null}else if((mt<0||St<0||Gt<0)&&(mt>0||St>0||Gt>0))return null;let Ft=mt+St+Gt;if(Ft===0)return null;let Wt=dt*(mt*B+St*Y+Gt*xt);return(Ft>0?Wt<0:Wt>0)?null:this.at(Wt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Gr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new le,Oi=new xr,bo=new ci,_u=new A,So=new A,wo=new A,To=new A,Tc=new A,Ro=new A,Mu=new A,Ao=new A,X=class extends $e{constructor(t=new _e,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],d=r[l];f!==0&&(Tc.fromBufferAttribute(d,t),o?Ro.addScaledVector(Tc,f):Ro.addScaledVector(Tc.sub(e),f))}e.add(Ro)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(bo.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(bo,_u)===null||Oi.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,E=v;M<E;M+=3){let S=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);i=Co(this,g,t,n,c,f,d,S,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);i=Co(this,o,t,n,c,f,d,y,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,E=v;M<E;M+=3){let S=M,_=M+1,w=M+2;i=Co(this,g,t,n,c,f,d,S,_,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,M=m+2;i=Co(this,o,t,n,c,f,d,y,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Yp(s,t,e,n,i,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ri,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:s}}function Co(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,So),s.getVertexPosition(l,wo),s.getVertexPosition(c,To);let f=Yp(s,t,e,n,So,wo,To,Mu);if(f){let d=new A;ri.getBarycoord(Mu,So,wo,To,d),i&&(f.uv=ri.getInterpolatedAttribute(i,a,l,c,d,new Ct)),r&&(f.uv1=ri.getInterpolatedAttribute(r,a,l,c,d,new Ct)),o&&(f.normal=ri.getInterpolatedAttribute(o,a,l,c,d,new A),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new A,materialIndex:0};ri.getNormal(So,wo,To,h.normal),f.face=h,f.barycoord=d}return f}var ki=class extends cn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Oe,f=Oe,d,h){super(null,o,a,l,c,f,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends Cn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new le,vu=new le,Po=[],Eu=new qn,$p=new le,Qs=new X,tr=new ci,Je=class extends X{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Eu.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),tr.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),vu.multiplyMatrices(n,ms),Qs.matrixWorld=vu,Qs.raycast(t,Po);for(let o=0,a=Po.length;o<a;o++){let l=Po[o];l.instanceId=r,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(i*this.count),i,this.count,Da,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bi=new ci,Zp=new Ct(.5,.5),Io=new A,Ei=class{constructor(t=new On,e=new On,n=new On,i=new On,r=new On,o=new On){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-o,u-f,g-p,E-y).normalize(),i[1].setComponents(c+o,u+f,g+p,E+y).normalize(),i[2].setComponents(c+a,u+d,g+x,E+v).normalize(),i[3].setComponents(c-a,u-d,g-x,E-v).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,u-h,g-m,E-M).normalize();else if(i[4].setComponents(c-l,u-h,g-m,E-M).normalize(),e===An)i[5].setComponents(c+l,u+h,g+m,E+M).normalize();else if(e===vs)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=Zp.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Io.x=i.normal.x>0?t.max.x:t.min.x,Io.y=i.normal.y>0?t.max.y:t.min.y,Io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new le,ea=class s{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ei),n[i].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ei),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var bi=class extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new A,ia=new A,Su=new le,er=new xr,Lo=new ci,Rc=new A,wu=new A,Gi=class extends $e{constructor(t=new _e,e=new bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)na.fromBufferAttribute(e,i-1),ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);t.setAttribute("lineDistance",new jt(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Su.copy(i).invert(),er.copy(t.ray).applyMatrix4(Su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=f.getX(x),y=f.getX(x+1),v=Do(this,t,er,l,g,y,x);v&&e.push(v)}if(this.isLineLoop){let x=f.getX(p-1),m=f.getX(u),g=Do(this,t,er,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,m=p-1;x<m;x+=c){let g=Do(this,t,er,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Do(this,t,er,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Do(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(na.fromBufferAttribute(a,i),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,Rc,wu)>n)return;Rc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Rc);if(!(c<t.near||c>t.far))return{distance:c,point:wu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var _r=class extends cn{constructor(t=[],e=$i,n,i,r,o,a,l,c,f){super(t,e,n,i,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yn=class extends cn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends cn{constructor(t,e,n=zn,i,r,o,a=Oe,l=Oe,c,f=li,d=1){if(f!==li&&f!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends hi{constructor(t,e=zn,n=$i,i,r,o=Oe,a=Oe,l,c=li){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ne=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function p(x,m,g,y,v,M,E,S,_,w,D){let P=M/_,N=E/w,B=M/2,O=E/2,L=S/2,Y=_+1,J=w+1,q=0,xt=0,tt=new A;for(let at=0;at<J;at++){let dt=at*N-O;for(let Ut=0;Ut<Y;Ut++){let _t=Ut*P-B;tt[x]=_t*y,tt[m]=dt*v,tt[g]=L,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[g]=S>0?1:-1,f.push(tt.x,tt.y,tt.z),d.push(Ut/_),d.push(1-at/w),q+=1}}for(let at=0;at<w;at++)for(let dt=0;dt<_;dt++){let Ut=h+dt+Y*at,_t=h+dt+Y*(at+1),z=h+(dt+1)+Y*(at+1),lt=h+(dt+1)+Y*at;l.push(Ut,_t,lt),l.push(_t,z,lt),xt+=6}a.addGroup(u,xt,D),u+=xt,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xn=class s extends _e{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],f=e/2,d=Math.PI/2*t,h=e,u=2*d+h,p=n*2+r,x=i+1,m=new A,g=new A;for(let y=0;y<=p;y++){let v=0,M=0,E=0,S=0;if(y<=n){let D=y/n,P=D*Math.PI/2;M=-f-t*Math.cos(P),E=t*Math.sin(P),S=-t*Math.cos(P),v=D*d}else if(y<=n+r){let D=(y-n)/r;M=-f+D*e,E=t,S=0,v=d+D*h}else{let D=(y-n-r)/n,P=D*Math.PI/2;M=f+t*Math.sin(P),E=t*Math.cos(P),S=t*Math.sin(P),v=d+h+D*d}let _=Math.max(0,Math.min(1,v/u)),w=0;y===0?w=.5/i:y===p&&(w=-.5/i);for(let D=0;D<=i;D++){let P=D/i,N=P*Math.PI*2,B=Math.sin(N),O=Math.cos(N);g.x=-E*O,g.y=M,g.z=E*B,a.push(g.x,g.y,g.z),m.set(-E*O,S,E*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+w,_)}if(y>0){let D=(y-1)*x;for(let P=0;P<i;P++){let N=D+P,B=D+P+1,O=y*x+P,L=y*x+P+1;o.push(N,B,O),o.push(B,L,O)}}}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pn=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,f=new Ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zt=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],d=[],h=[],u=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function y(){let M=new A,E=new A,S=0,_=(e-t)/n;for(let w=0;w<=r;w++){let D=[],P=w/r,N=P*(e-t)+t;for(let B=0;B<=i;B++){let O=B/i,L=O*l+a,Y=Math.sin(L),J=Math.cos(L);E.x=N*Y,E.y=-P*n+m,E.z=N*J,d.push(E.x,E.y,E.z),M.set(Y,_,J).normalize(),h.push(M.x,M.y,M.z),u.push(O,1-P),D.push(p++)}x.push(D)}for(let w=0;w<i;w++)for(let D=0;D<r;D++){let P=x[D][w],N=x[D+1][w],B=x[D+1][w+1],O=x[D][w+1];(t>0||D!==0)&&(f.push(P,N,O),S+=3),(e>0||D!==r-1)&&(f.push(N,B,O),S+=3)}c.addGroup(g,S,0),g+=S}function v(M){let E=p,S=new Ct,_=new A,w=0,D=M===!0?t:e,P=M===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,m*P,0),h.push(0,P,0),u.push(.5,.5),p++;let N=p;for(let B=0;B<=i;B++){let L=B/i*l+a,Y=Math.cos(L),J=Math.sin(L);_.x=D*J,_.y=m*P,_.z=D*Y,d.push(_.x,_.y,_.z),h.push(0,P,0),S.x=Y*.5+.5,S.y=J*.5*P+.5,u.push(S.x,S.y),p++}for(let B=0;B<i;B++){let O=E+B,L=N+B;M===!0?f.push(L,L+1,O):f.push(L+1,L,O),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ke=class s extends Zt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),f(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new A,M=new A,E=new A;for(let S=0;S<e.length;S+=3)u(e[S+0],v),u(e[S+1],M),u(e[S+2],E),l(v,M,E,y)}function l(y,v,M,E){let S=E+1,_=[];for(let w=0;w<=S;w++){_[w]=[];let D=y.clone().lerp(M,w/S),P=v.clone().lerp(M,w/S),N=S-w;for(let B=0;B<=N;B++)B===0&&w===S?_[w][B]=D:_[w][B]=D.clone().lerp(P,B/N)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){let P=Math.floor(D/2);D%2===0?(h(_[w][P+1]),h(_[w+1][P]),h(_[w][P])):(h(_[w][P+1]),h(_[w+1][P+1]),h(_[w+1][P]))}}function c(y){let v=new A;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function f(){let y=new A;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(M,1-E)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],E=o[y+4],S=Math.max(v,M,E),_=Math.min(v,M,E);S>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function u(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let y=new A,v=new A,M=new A,E=new A,S=new Ct,_=new Ct,w=new Ct;for(let D=0,P=0;D<r.length;D+=9,P+=6){y.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),S.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),E.copy(y).add(v).add(M).divideScalar(3);let N=m(E);x(S,P+0,y,N),x(_,P+2,v,N),x(w,P+4,M,N)}}function x(y,v,M,E){E<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Er=class s extends Ts{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let f=n[i],h=n[i+1]-f,u=(o-f)/h;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new le;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(fe(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sa=class extends Rs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,u=(a-o)/f-(l-o)/(f+d)+(l-a)/d;h*=f,u*=f,i(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Tu=new A,Ru=new A,Ac=new ph,Cc=new ph,Pc=new ph,ra=class extends yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%r]:(Ru.subVectors(i[0],i[1]).add(i[0]),c=Ru);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(Tu.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ac.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,p,x,m),Cc.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,p,x,m),Pc.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),Cc.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Pc.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(Ac.calc(l),Cc.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Au(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Jp(s,t){let e=1-s;return e*e*t}function Kp(s,t){return 2*(1-s)*s*t}function jp(s,t){return s*s*t}function sr(s,t,e,n){return Jp(s,t)+Kp(s,e)+jp(s,n)}function Qp(s,t){let e=1-s;return e*e*e*t}function tm(s,t){let e=1-s;return 3*e*e*s*t}function em(s,t){return 3*(1-s)*s*s*t}function nm(s,t){return s*s*s*t}function rr(s,t,e,n,i){return Qp(s,t)+tm(s,e)+em(s,n)+nm(s,i)}var br=class extends yn{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,i.x,r.x,o.x,a.x),rr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends yn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,i.x,r.x,o.x,a.x),rr(t,i.y,r.y,o.y,a.y),rr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends yn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends yn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wr=class extends yn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,i.x,r.x,o.x),sr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends yn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,i.x,r.x,o.x),sr(t,i.y,r.y,o.y),sr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],f=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Au(a,l.x,c.x,f.x,d.x),Au(a,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:ra,CubicBezierCurve:br,CubicBezierCurve3:oa,EllipseCurve:Rs,LineCurve:Sr,LineCurve3:aa,QuadraticBezierCurve:wr,QuadraticBezierCurve3:la,SplineCurve:Tr}),ca=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Fc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Rr=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sr(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new wr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new br(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Tr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Rs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},As=class extends Rr{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Rr().fromJSON(i))}return this}};function im(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Tf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=lm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let f=a,d=l;for(let h=e;h<i;h+=e){let u=s[h],p=s[h+1];u<a&&(a=u),p<l&&(l=p),u>f&&(f=u),p>d&&(d=p)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return Ar(r,o,e,a,l,c,0),o}function Tf(s,t,e,n,i){let r;if(i===_m(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cu(o/n|0,s[o],s[o+1],r);return r&&Cs(r,r.next)&&(Pr(r),r=r.next),r}function Vi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Le(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(s,t,e,n,i,r,o){if(!s)return;!o&&r&&dm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?rm(s,n,i,r):sm(s)){t.push(l.i,s.i,c.i),Pr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=om(Vi(s),t),Ar(s,t,e,n,i,r,2)):o===2&&am(s,t,e,n,i,r):Ar(Vi(s),t,e,n,i,r,1);break}}}function sm(s){let t=s.prev,e=s,n=s.next;if(Le(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=d&&p.y<=u&&nr(i,a,r,l,o,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rm(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Le(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,f=i.y,d=r.y,h=o.y,u=Math.min(a,l,c),p=Math.min(f,d,h),x=Math.max(a,l,c),m=Math.max(f,d,h),g=Hc(u,p,t,e,n),y=Hc(x,m,t,e,n),v=s.prevZ,M=s.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&nr(a,f,l,d,c,h,v.x,v.y)&&Le(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&nr(a,f,l,d,c,h,M.x,M.y)&&Le(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&nr(a,f,l,d,c,h,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&nr(a,f,l,d,c,h,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function om(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Cs(n,i)&&Af(n,e,e.next,i)&&Cr(n,i)&&Cr(i,n)&&(t.push(n.i,e.i,i.i),Pr(e),Pr(e.next),e=s=i),e=e.next}while(e!==s);return Vi(e)}function am(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gm(o,a)){let l=Cf(o,a);o=Vi(o,o.next),l=Vi(l,l.next),Ar(o,t,e,n,i,r,0),Ar(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Tf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(mm(c))}i.sort(cm);for(let r=0;r<i.length;r++)e=hm(i[r],e);return e}function cm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function hm(s,t){let e=um(s,t);if(!e)return t;let n=Cf(e,s);return Vi(n,n.next),Vi(e,e.next)}function um(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Cs(s,e))return e;do{if(Cs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Cr(e,s)&&(d<f||d===f&&(e.x>o.x||e.x===o.x&&fm(o,e)))&&(o=e,f=d)}e=e.next}while(e!==a);return o}function fm(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function dm(s,t,e,n){let i=s;do i.z===0&&(i.z=Hc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,pm(i)}function pm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Hc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function mm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Rf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function nr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Rf(s,t,e,n,i,r,o,a)}function gm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!xm(s,t)&&(Cr(s,t)&&Cr(t,s)&&ym(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||Cs(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Cs(s,t){return s.x===t.x&&s.y===t.y}function Af(s,t,e,n){let i=Uo(Le(s,t,e)),r=Uo(Le(s,t,n)),o=Uo(Le(e,n,s)),a=Uo(Le(e,n,t));return!!(i!==r&&o!==a||i===0&&No(s,e,t)||r===0&&No(s,n,t)||o===0&&No(e,s,n)||a===0&&No(e,t,n))}function No(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Uo(s){return s>0?1:s<0?-1:0}function xm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Cr(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function ym(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Cf(s,t){let e=Oc(s.i,s.x,s.y),n=Oc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(s,t,e,n){let i=Oc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Oc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Bc=class{static triangulate(t,e,n=2){return im(t,e,n)}},Bn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Pu(t),Iu(n,t);let o=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Iu(n,e[l]);let a=Bc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Iu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ir=class s extends _e{constructor(t=new As([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Mm,v,M=!1,E,S,_,w;if(g){v=g.getSpacedPoints(f),M=!0,h=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(f,ct),S=new A,_=new A,w=new A}h||(m=0,u=0,p=0,x=0);let D=a.extractPoints(c),P=D.shape,N=D.holes;if(!Bn.isClockWise(P)){P=P.reverse();for(let ct=0,wt=N.length;ct<wt;ct++){let I=N[ct];Bn.isClockWise(I)&&(N[ct]=I.reverse())}}function O(ct){let I=10000000000000001e-36,V=ct[0];for(let W=1;W<=ct.length;W++){let $=W%ct.length,rt=ct[$],Pt=rt.x-V.x,G=rt.y-V.y,H=Pt*Pt+G*G,T=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(V.x),Math.abs(V.y)),ft=I*T*T;if(H<=ft){ct.splice($,1),W--;continue}V=rt}}O(P),N.forEach(O);let L=N.length,Y=P;for(let ct=0;ct<L;ct++){let wt=N[ct];P=P.concat(wt)}function J(ct,wt,I){return wt||ee("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(wt,I)}let q=P.length;function xt(ct,wt,I){let V,W,$,rt=ct.x-wt.x,Pt=ct.y-wt.y,G=I.x-ct.x,H=I.y-ct.y,T=rt*rt+Pt*Pt,ft=rt*H-Pt*G;if(Math.abs(ft)>Number.EPSILON){let Z=Math.sqrt(T),Mt=Math.sqrt(G*G+H*H),nt=wt.x-Pt/Z,Nt=wt.y+rt/Z,Rt=I.x-H/Mt,gt=I.y+G/Mt,C=((Rt-nt)*H-(gt-Nt)*G)/(rt*H-Pt*G);V=nt+rt*C-ct.x,W=Nt+Pt*C-ct.y;let b=V*V+W*W;if(b<=2)return new Ct(V,W);$=Math.sqrt(b/2)}else{let Z=!1;rt>Number.EPSILON?G>Number.EPSILON&&(Z=!0):rt<-Number.EPSILON?G<-Number.EPSILON&&(Z=!0):Math.sign(Pt)===Math.sign(H)&&(Z=!0),Z?(V=-Pt,W=rt,$=Math.sqrt(T)):(V=rt,W=Pt,$=Math.sqrt(T/2))}return new Ct(V/$,W/$)}let tt=[];for(let ct=0,wt=Y.length,I=wt-1,V=ct+1;ct<wt;ct++,I++,V++)I===wt&&(I=0),V===wt&&(V=0),tt[ct]=xt(Y[ct],Y[I],Y[V]);let at=[],dt,Ut=tt.concat();for(let ct=0,wt=L;ct<wt;ct++){let I=N[ct];dt=[];for(let V=0,W=I.length,$=W-1,rt=V+1;V<W;V++,$++,rt++)$===W&&($=0),rt===W&&(rt=0),dt[V]=xt(I[V],I[$],I[rt]);at.push(dt),Ut=Ut.concat(dt)}let _t;if(m===0)_t=Bn.triangulateShape(Y,N);else{let ct=[],wt=[];for(let I=0;I<m;I++){let V=I/m,W=u*Math.cos(V*Math.PI/2),$=p*Math.sin(V*Math.PI/2)+x;for(let rt=0,Pt=Y.length;rt<Pt;rt++){let G=J(Y[rt],tt[rt],$);St(G.x,G.y,-W),V===0&&ct.push(G)}for(let rt=0,Pt=L;rt<Pt;rt++){let G=N[rt];dt=at[rt];let H=[];for(let T=0,ft=G.length;T<ft;T++){let Z=J(G[T],dt[T],$);St(Z.x,Z.y,-W),V===0&&H.push(Z)}V===0&&wt.push(H)}}_t=Bn.triangulateShape(ct,wt)}let z=_t.length,lt=p+x;for(let ct=0;ct<q;ct++){let wt=h?J(P[ct],Ut[ct],lt):P[ct];M?(_.copy(E.normals[0]).multiplyScalar(wt.x),S.copy(E.binormals[0]).multiplyScalar(wt.y),w.copy(v[0]).add(_).add(S),St(w.x,w.y,w.z)):St(wt.x,wt.y,0)}for(let ct=1;ct<=f;ct++)for(let wt=0;wt<q;wt++){let I=h?J(P[wt],Ut[wt],lt):P[wt];M?(_.copy(E.normals[ct]).multiplyScalar(I.x),S.copy(E.binormals[ct]).multiplyScalar(I.y),w.copy(v[ct]).add(_).add(S),St(w.x,w.y,w.z)):St(I.x,I.y,d/f*ct)}for(let ct=m-1;ct>=0;ct--){let wt=ct/m,I=u*Math.cos(wt*Math.PI/2),V=p*Math.sin(wt*Math.PI/2)+x;for(let W=0,$=Y.length;W<$;W++){let rt=J(Y[W],tt[W],V);St(rt.x,rt.y,d+I)}for(let W=0,$=N.length;W<$;W++){let rt=N[W];dt=at[W];for(let Pt=0,G=rt.length;Pt<G;Pt++){let H=J(rt[Pt],dt[Pt],V);M?St(H.x,H.y+v[f-1].y,v[f-1].x+I):St(H.x,H.y,d+I)}}}pt(),yt();function pt(){let ct=i.length/3;if(h){let wt=0,I=q*wt;for(let V=0;V<z;V++){let W=_t[V];Gt(W[2]+I,W[1]+I,W[0]+I)}wt=f+m*2,I=q*wt;for(let V=0;V<z;V++){let W=_t[V];Gt(W[0]+I,W[1]+I,W[2]+I)}}else{for(let wt=0;wt<z;wt++){let I=_t[wt];Gt(I[2],I[1],I[0])}for(let wt=0;wt<z;wt++){let I=_t[wt];Gt(I[0]+q*f,I[1]+q*f,I[2]+q*f)}}n.addGroup(ct,i.length/3-ct,0)}function yt(){let ct=i.length/3,wt=0;mt(Y,wt),wt+=Y.length;for(let I=0,V=N.length;I<V;I++){let W=N[I];mt(W,wt),wt+=W.length}n.addGroup(ct,i.length/3-ct,1)}function mt(ct,wt){let I=ct.length;for(;--I>=0;){let V=I,W=I-1;W<0&&(W=ct.length-1);for(let $=0,rt=f+m*2;$<rt;$++){let Pt=q*$,G=q*($+1),H=wt+V+Pt,T=wt+W+Pt,ft=wt+W+G,Z=wt+V+G;Ft(H,T,ft,Z)}}}function St(ct,wt,I){l.push(ct),l.push(wt),l.push(I)}function Gt(ct,wt,I){Wt(ct),Wt(wt),Wt(I);let V=i.length/3,W=y.generateTopUV(n,i,V-3,V-2,V-1);Xt(W[0]),Xt(W[1]),Xt(W[2])}function Ft(ct,wt,I,V){Wt(ct),Wt(wt),Wt(V),Wt(wt),Wt(I),Wt(V);let W=i.length/3,$=y.generateSideWallUV(n,i,W-6,W-3,W-2,W-1);Xt($[0]),Xt($[1]),Xt($[3]),Xt($[1]),Xt($[2]),Xt($[3])}function Wt(ct){i.push(l[ct*3+0]),i.push(l[ct*3+1]),i.push(l[ct*3+2])}function Xt(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fc[i.type]().fromJSON(i)),new s(n,t.options)}},Mm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],d=t[n*3+2],h=t[i*3],u=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-d),new Ct(h,1-p),new Ct(x,1-g)]:[new Ct(a,1-l),new Ct(f,1-d),new Ct(u,1-p),new Ct(m,1-g)]}};function vm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class s extends Ts{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Lr=class s extends _e{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,d=new A,h=new Ct,u=new A,p=new A,x=new A,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let y=0;y<=e;y++){let v=n+y*f*i,M=Math.sin(v),E=Math.cos(v);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*M,d.y=t[S].y,d.z=t[S].x*E,o.push(d.x,d.y,d.z),h.x=y/e,h.y=S/(t.length-1),a.push(h.x,h.y);let _=l[3*S+0]*M,w=l[3*S+1],D=l[3*S+0]*E;c.push(_,w,D)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,E=M,S=M+t.length,_=M+t.length+1,w=M+1;r.push(E,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Dr=class s extends Ts{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Be=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,d=t/a,h=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let y=g*h-o;for(let v=0;v<c;v++){let M=v*d-r;p.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;u.push(v,M,S),u.push(M,E,S)}this.setIndex(u),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Wi=class s extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],f=[],d=t,h=(e-t)/i,u=new A,p=new Ct;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,f.push(p.x,p.y)}d+=h}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,M=y+n+1,E=y+n+2,S=y+1;a.push(v,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ge=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new A,h=new A,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let D=w/e,P=i+D*r;d.x=-S*Math.cos(P),d.y=E,d.z=S*Math.sin(P),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(D+_,1-v),y.push(c++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=f[g][y+1],M=f[g][y],E=f[g+1][y],S=f[g+1][y+1];(g!==0||o>0)&&u.push(v,M,S),(g!==n-1||l<Math.PI)&&u.push(M,E,S)}this.setIndex(u),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Te=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],f=[],d=[],h=new A,u=new A,p=new A;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let y=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(u,h).normalize(),f.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,v=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ki(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Lu(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Lu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function sn(s){let t={};for(let e=0;e<s.length;e++){let n=Ki(s[e]);for(let i in n)t[i]=n[i]}return t}function Lu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Em(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Pf={clone:Ki,merge:sn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xi=class extends gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Gr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nr=class extends gn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Dt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=class extends gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ji,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Gr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ua=class extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fa=class extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Si=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Si{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,a=2*e-n;break;case Uc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,l=2*n-e;break;case Uc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-u)*m+(1.5+u)*x+.5*p,M=u*m-u*x;for(let E=0;E!==a;++E)r[E]=g*o[f+E]+y*o[c+E]+v*o[l+E]+M*o[d+E];return r}},pa=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),d=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*f;return r}},ma=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ga=class extends Si{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,u=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=u*h+p*2,y=d[g],v=d[g+1],M=t*h+p*2,E=f[M],S=f[M+1],_=Tm(n,e,y,E,i);r[p]=If(_,x,v,S,m)}return r}};function If(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function wm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Tm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=If(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=wm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Fo(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case Lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Fo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Fo(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Cp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Fo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Du(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Nu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Zo;var wi=class extends Mn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=or;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};xa.prototype.ValueTypeName="color";var ya=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};ya.prototype.ValueTypeName="number";var _a=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ur=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=or;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};Ma.prototype.ValueTypeName="vector";var va=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new va,Ea=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ps=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new le,Uu=new A,Fu=new A,ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===vs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new A,Oo=new ze,Wn=new A,Hr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Oo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Oo,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ho,Oo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Oo,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mi=new A,Hu=new Ct,Ou=new Ct,an=class extends Hr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Ou),e.subVectors(Ou,Hu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Or=class extends Hr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zc=class extends ba{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=-90,ys=1,Is=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(xs,ys,t,e);i.layers=this.layers,this.add(i);let r=new an(xs,ys,t,e);r.layers=this.layers,this.add(r);let o=new an(xs,ys,t,e);o.layers=this.layers,this.add(o);let a=new an(xs,ys,t,e);a.layers=this.layers,this.add(a);let l=new an(xs,ys,t,e);l.layers=this.layers,this.add(l);let c=new an(xs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sa=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",Rm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Am="[^"+gh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Pm=/(WCOD+)?/.source.replace("WCOD",Am),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Dm=new RegExp("^"+Cm+Pm+Im+Lm+"$"),Nm=["material","materials","bones","map"],kc=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(t){let e=Dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=kc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var zr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,te("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var bh=class bh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};bh.prototype.isMatrix2=!0;var Gc=bh;function yh(s,t,e,n){let i=Um(n);switch(e){case ah:return s*t;case Da:return s*t/i.components*i.byteLength;case Na:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case Ua:return s*t*2/i.components*i.byteLength;case lh:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case Fa:return s*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:case za:return Math.max(s,16)*Math.max(t,8)/4;case Ha:case Ba:return Math.max(s,8)*Math.max(t,8)/2;case ka:case Ga:case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Va:case $r:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case al:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zr:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(s){switch(s){case un:case ih:return{byteLength:1,components:1};case Us:case sh:case kn:return{byteLength:2,components:1};case Ia:case La:return{byteLength:2,components:4};case zn:case Pa:case Ln:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function td(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hm(s){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let f=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,f);else{d.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<d.length;u++){let p=d[h],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];s.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Om,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:$m,beginnormal_vertex:Zm,bsdfs:Jm,iridescence_fragment:Km,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:v0,fog_fragment:E0,fog_pars_fragment:b0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:R0,lights_pars_begin:A0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:H0,lights_fragment_end:O0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:Mg,shadowmap_vertex:vg,shadowmask_pars_fragment:Eg,skinbase_vertex:bg,skinning_pars_vertex:Sg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Rg,specularmap_pars_fragment:Ag,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Hg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:zg,cube_vert:kg,cube_frag:Gg,depth_vert:Vg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:$g,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},zt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Jn={basic:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:sn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:sn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:sn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:sn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:sn([zt.points,zt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:sn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:sn([zt.common,zt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:sn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:sn([zt.sprite,zt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:sn([zt.common,zt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:sn([zt.lights,zt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Jn.physical={uniforms:sn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var pl={r:0,b:0,g:0},xx=new le,ed=new se;ed.set(-1,0,0,0,1,0,0,0,1);function yx(s,t,e,n,i,r){let o=new Dt(0),a=i===!0?0:1,l,c,f=null,d=0,h=null;function u(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(y){let v=!1,M=u(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,v){let M=u(v);M&&M.isCubeTexture?(c===void 0&&(c=new X(new ne(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ki(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ed),c.material.toneMapped=me.getTransfer(M.colorSpace)!==ve,(f!==M||d!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,h=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new X(new Be(2,2),new In({name:"BackgroundMaterial",uniforms:Ki(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=me.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(pl,mh(s)),e.buffers.color.setClear(pl.r,pl.g,pl.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function _x(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(N,B,O,L,Y){let J=!1,q=d(N,L,O,B);r!==q&&(r=q,c(r.object)),J=u(N,L,O,Y),J&&p(N,L,O,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(N,B,O,L),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function f(N){return s.deleteVertexArray(N)}function d(N,B,O,L){let Y=L.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let q=N.isInstancedMesh===!0?N.id:0,xt=J[q];xt===void 0&&(xt={},J[q]=xt);let tt=xt[O.id];tt===void 0&&(tt={},xt[O.id]=tt);let at=tt[Y];return at===void 0&&(at=h(l()),tt[Y]=at),at}function h(N){let B=[],O=[],L=[];for(let Y=0;Y<e;Y++)B[Y]=0,O[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:L,object:N,attributes:{},index:null}}function u(N,B,O,L){let Y=r.attributes,J=B.attributes,q=0,xt=O.getAttributes();for(let tt in xt)if(xt[tt].location>=0){let dt=Y[tt],Ut=J[tt];if(Ut===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(Ut=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(Ut=N.instanceColor)),dt===void 0||dt.attribute!==Ut||Ut&&dt.data!==Ut.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function p(N,B,O,L){let Y={},J=B.attributes,q=0,xt=O.getAttributes();for(let tt in xt)if(xt[tt].location>=0){let dt=J[tt];dt===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(dt=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(dt=N.instanceColor));let Ut={};Ut.attribute=dt,dt&&dt.data&&(Ut.data=dt.data),Y[tt]=Ut,q++}r.attributes=Y,r.attributesNum=q,r.index=L}function x(){let N=r.newAttributes;for(let B=0,O=N.length;B<O;B++)N[B]=0}function m(N){g(N,0)}function g(N,B){let O=r.newAttributes,L=r.enabledAttributes,Y=r.attributeDivisors;O[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),Y[N]!==B&&(s.vertexAttribDivisor(N,B),Y[N]=B)}function y(){let N=r.newAttributes,B=r.enabledAttributes;for(let O=0,L=B.length;O<L;O++)B[O]!==N[O]&&(s.disableVertexAttribArray(O),B[O]=0)}function v(N,B,O,L,Y,J,q){q===!0?s.vertexAttribIPointer(N,B,O,Y,J):s.vertexAttribPointer(N,B,O,L,Y,J)}function M(N,B,O,L){x();let Y=L.attributes,J=O.getAttributes(),q=B.defaultAttributeValues;for(let xt in J){let tt=J[xt];if(tt.location>=0){let at=Y[xt];if(at===void 0&&(xt==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),xt==="instanceColor"&&N.instanceColor&&(at=N.instanceColor)),at!==void 0){let dt=at.normalized,Ut=at.itemSize,_t=t.get(at);if(_t===void 0)continue;let z=_t.buffer,lt=_t.type,pt=_t.bytesPerElement,yt=lt===s.INT||lt===s.UNSIGNED_INT||at.gpuType===Pa;if(at.isInterleavedBufferAttribute){let mt=at.data,St=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Gt=at.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ft=0;Ft<tt.locationSize;Ft++)g(tt.location+Ft,mt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ft=0;Ft<tt.locationSize;Ft++)m(tt.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,z);for(let Ft=0;Ft<tt.locationSize;Ft++)v(tt.location+Ft,Ut/tt.locationSize,lt,dt,St*pt,(Gt+Ut/tt.locationSize*Ft)*pt,yt)}else{if(at.isInstancedBufferAttribute){for(let mt=0;mt<tt.locationSize;mt++)g(tt.location+mt,at.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let mt=0;mt<tt.locationSize;mt++)m(tt.location+mt);s.bindBuffer(s.ARRAY_BUFFER,z);for(let mt=0;mt<tt.locationSize;mt++)v(tt.location+mt,Ut/tt.locationSize,lt,dt,Ut*pt,Ut/tt.locationSize*mt*pt,yt)}}else if(q!==void 0){let dt=q[xt];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(tt.location,dt);break;case 3:s.vertexAttrib3fv(tt.location,dt);break;case 4:s.vertexAttrib4fv(tt.location,dt);break;default:s.vertexAttrib1fv(tt.location,dt)}}}}y()}function E(){D();for(let N in n){let B=n[N];for(let O in B){let L=B[O];for(let Y in L){let J=L[Y];for(let q in J)f(J[q].object),delete J[q];delete L[Y]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let O in B){let L=B[O];for(let Y in L){let J=L[Y];for(let q in J)f(J[q].object),delete J[q];delete L[Y]}}delete n[N.id]}function _(N){for(let B in n){let O=n[B];for(let L in O){let Y=O[L];if(Y[N.id]===void 0)continue;let J=Y[N.id];for(let q in J)f(J[q].object),delete J[q];delete Y[N.id]}}}function w(N){for(let B in n){let O=n[B],L=N.isInstancedMesh===!0?N.id:0,Y=O[L];if(Y!==void 0){for(let J in Y){let q=Y[J];for(let xt in q)f(q[xt].object),delete q[xt];delete Y[J]}delete O[L],Object.keys(O).length===0&&delete n[B]}}}function D(){P(),o=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Mx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==vn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==un&&_!==Ln&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(te("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Ex(s){let t=this,e=null,n=0,i=!1,r=!1,o=new On,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||i;return i=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=f(p,h,v,u);for(let E=0;E!==v;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=u;v!==x;++v,M+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var jr=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ne(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:qi});r.uniforms.tEquirect.value=e;let o=new X(i,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=ln),new Is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Df=256,bx=3,Sx=20,nd=256,id=16,wx=3,Tx=new A,Rx=new Dt,gl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new X(new ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Tx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Rx));let m=new Is(n,i,f);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,vf(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===Ns?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nf(t,!1,!1),n=Math.log2(t)-bx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ax(),this._integrationMaterial=Cx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/id);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-wx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(nd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Px());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Nf(s,t,e){return new jr(s,{minFilter:ui,generateMipmaps:t,type:kn,colorSpace:ar,depthBuffer:e})}function Qr(s,t,e){return new In({name:s,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:ke,blending:qi,depthTest:!1,depthWrite:!1})}function Ax(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nd}u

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
	`)}function Cx(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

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
	`)}function Px(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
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
	`)}function Uf(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ix(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Ra||u===Aa)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new jr(p.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,p=u===Ra||u===Aa,x=u===$i||u===Ns;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new gl(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new gl(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,u){return u===Ra?h.mapping=$i:u===Aa&&(h.mapping=Ns),h}function l(h){let u=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&u++;return u===p}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Lx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ir("WebGLRenderer: "+n+" extension not supported."),i}}}function Dx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?mr:pr,M=new v(Math.ceil(y/3)*6,1),E=M.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,D=0;w<y;w+=3){let P=_[w+0],N=_[w+1],B=_[w+2];E[D++]=P,E[D++]=N,E[D++]=N,E[D++]=B,E[D++]=B,E[D++]=P}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){let D=_+0,P=_+1,N=_+2;E[w++]=D,E[w++]=P,E[w++]=P,E[w++]=N,E[w++]=N,E[w++]=D}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Nx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,u){u!==0&&(s.drawElementsInstanced(n,h,r,d*o,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=h[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ux(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fx(s,t,e){let n=new WeakMap,i=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==d){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*d),_=new ur(S,M,E,d);_.type=Ln,_.needsUpdate=!0;let w=v*4;for(let P=0;P<d;P++){let N=m[P],B=g[P],O=y[P],L=M*E*4*P;for(let Y=0;Y<N.count;Y++){let J=Y*w;u===!0&&(i.fromBufferAttribute(N,Y),S[L+J+0]=i.x,S[L+J+1]=i.y,S[L+J+2]=i.z,S[L+J+3]=0),p===!0&&(i.fromBufferAttribute(B,Y),S[L+J+4]=i.x,S[L+J+5]=i.y,S[L+J+6]=i.z,S[L+J+7]=0),x===!0&&(i.fromBufferAttribute(O,Y),S[L+J+8]=i.x,S[L+J+9]=i.y,S[L+J+10]=i.z,S[L+J+11]=O.itemSize===4?i.w:1)}}h={count:d,texture:_,size:new Ct(M,E)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Hx(s,t,e,n,i){let r=new WeakMap;function o(c){let f=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var Ox={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function Bx(s,t,e,n,i,r){let o=new mn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new _e;f.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new jt([0,2,0,0,2,0],2));let d=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new X(f,d),u=new Or(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let _=0;_<v.length;_++){let w=v[_];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){v=E,M=v.length>0&&v[0].isRenderPass===!0;let S=o.width,_=o.height;v.length>0&&a===null&&(a=new mn(S,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(S,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&v.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new hi(S,_),r===!0&&(c.format=fi,c.type=Zi)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<v.length;D++){let P=v[D];P.setSize&&P.setSize(S,_),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===$n&&v.length===0)return!1;if(y=S,S!==null){let _=S.width,w=S.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(E,S){E.toneMapping=g,m=!0;let _=o,w=a;for(let D=0;D<v.length;D++){let P=v[D];P.enabled!==!1&&(P.render(E,w,_,S),P.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},me.getTransfer(p)===ve&&(d.defines.SRGB_TRANSFER="");let D=Ox[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(h,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}var sd=new cn,rd=new hi(1,1),od=new Mr(1),ad=new ur,ld=new Qo,cd=new _r,Hf=[],Of=[],Bf=new Float32Array(16),zf=new Float32Array(9),kf=new Float32Array(4);function Os(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Hf[i];if(r===void 0&&(r=new Float32Array(i),Hf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function yl(s,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function zx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),Ve(e,t)}}function Gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),Ve(e,t)}}function Vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),Ve(e,t)}}function Wx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;kf.set(n),s.uniformMatrix2fv(this.addr,!1,kf),Ve(e,n)}}function Xx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;zf.set(n),s.uniformMatrix3fv(this.addr,!1,zf),Ve(e,n)}}function qx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Bf.set(n),s.uniformMatrix4fv(this.addr,!1,Bf),Ve(e,n)}}function Yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),Ve(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),Ve(e,t)}}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),Ve(e,t)}}function Kx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),Ve(e,t)}}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),Ve(e,t)}}function ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),Ve(e,t)}}function _l(s){return s.version===0&&(s.compareFunction=uh,s.needsUpdate=!0),s}function ey(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=_l(rd):r=sd,e.setTexture2D(t||r,i)}function ny(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ld,i)}function iy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_l(od):r=cd,e.setTextureCube(t||r,i)}function sy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ad,i)}function ry(s){switch(s){case 5126:return zx;case 35664:return kx;case 35665:return Gx;case 35666:return Vx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(s,t){s.uniform1fv(this.addr,t)}function ay(s,t){let e=Os(t,this.size,2);s.uniform2fv(this.addr,e)}function ly(s,t){let e=Os(t,this.size,3);s.uniform3fv(this.addr,e)}function cy(s,t){let e=Os(t,this.size,4);s.uniform4fv(this.addr,e)}function hy(s,t){let e=Os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function uy(s,t){let e=Os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fy(s,t){let e=Os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dy(s,t){s.uniform1iv(this.addr,t)}function py(s,t){s.uniform2iv(this.addr,t)}function my(s,t){s.uniform3iv(this.addr,t)}function gy(s,t){s.uniform4iv(this.addr,t)}function xy(s,t){s.uniform1uiv(this.addr,t)}function yy(s,t){s.uniform2uiv(this.addr,t)}function _y(s,t){s.uniform3uiv(this.addr,t)}function My(s,t){s.uniform4uiv(this.addr,t)}function vy(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=_l(rd):o=sd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Ey(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ld,r[o])}function by(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=_l(od):o=cd;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Sy(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ad,r[o])}function wy(s){switch(s){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return yy;case 36295:return _y;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ry(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Gf(s,t){s.seq.push(t),s.map[t.id]=t}function Ty(s,t,e){let n=s.name,i=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),o=Sh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Gf(e,c===void 0?new Th(a,s,t):new Rh(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Ah(a),Gf(e,d)),e=d}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ty(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Vf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ry=37297,Ay=0;function Cy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wf=new se;function Py(s){me._getMatrix(Wf,me.workingColorSpace,s);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case lr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cy(s.getShaderSource(t),a)}else return r}function Iy(s,t){let e=Py(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[Zc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[jc]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[Qc]:"Custom"};function Dy(s,t){let e=Ly[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new A;function Ny(){me.getLuminanceCoefficients(ml);let s=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Fy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Kr(s){return s!==""}function qf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(s){return s.replace(Oy,By)}function By(s,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(s){return s.replace(zy,ky)}function ky(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gy={[kr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Vy(s){return Gy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[Ns]:"ENVMAP_MODE_REFRACTION"};function Xy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[Gr]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function Yy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":qy[s.combine]||"ENVMAP_BLENDING_NONE"}function $y(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Xy(e),d=Yy(e),h=Uy(e),u=Fy(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(x=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?he.tonemapping_pars_fragment:"",e.toneMapping!==$n?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),o=Ch(o),o=qf(o,e),o=Yf(o,e),a=Ch(a),a=qf(a,e),a=Yf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,v=g+m+a,M=Vf(i,i.VERTEX_SHADER,y),E=Vf(i,i.FRAGMENT_SHADER,v);i.attachShader(p,M),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",B=i.getShaderInfoLog(M)||"",O=i.getShaderInfoLog(E)||"",L=N.trim(),Y=B.trim(),J=O.trim(),q=!0,xt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,E);else{let tt=Xf(i,M,"vertex"),at=Xf(i,E,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+tt+`
`+at)}else L!==""?te("WebGLProgram: Program Info Log:",L):(Y===""||J==="")&&(xt=!1);xt&&(P.diagnostics={runnable:q,programLog:L,vertexShader:{log:Y,prefix:x},fragmentShader:{log:J,prefix:m}})}i.deleteShader(M),i.deleteShader(E),_=new Hs(i,p),w=Hy(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,Ry)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var Zy=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=Zy++,this.code=t,this.usedTimes=0}};function Jy(s){return s===Ai||s===$r||s===Zr}function Ky(s,t,e,n,i,r){let o=new fr,a=new Ph,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,D,P,N,B){let O=P.fog,L=N.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||Y,J),xt=h[_.type],tt=n.precision;_.precision!==null&&(tt=n.getMaxPrecision(_.precision),tt!==_.precision&&te("WebGLProgram.getParameters:",_.precision,"not supported, using",tt,"instead."));let at=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,dt=at!==void 0?at.length:0,Ut=0;L.morphAttributes.position!==void 0&&(Ut=1),L.morphAttributes.normal!==void 0&&(Ut=2),L.morphAttributes.color!==void 0&&(Ut=3);let _t,z,lt,pt;if(xt){let Bt=Jn[xt];_t=Bt.vertexShader,z=Bt.fragmentShader}else{_t=_.vertexShader,z=_.fragmentShader;let Bt=a.getVertexShaderStage(_),ce=a.getFragmentShaderStage(_);a.update(_,Bt,ce),lt=Bt.id,pt=ce.id}let yt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Gt=N.isBatchedMesh===!0,Ft=!!_.map,Wt=!!_.matcap,Xt=!!q,ct=Xt&&q.isPMREMTexture===!0,wt=!!_.aoMap,I=!!_.lightMap,V=!!_.bumpMap&&_.wireframe===!1,W=!!_.normalMap,$=!!_.displacementMap,rt=!!_.emissiveMap,Pt=!!_.metalnessMap,G=!!_.roughnessMap,H=_.anisotropy>0,T=_.clearcoat>0,ft=_.diffuseRoughness>0,Z=_.dispersion>0,Mt=_.retroreflectivity>0,nt=_.iridescence>0,Nt=_.sheen>0,Rt=_.transmission>0,gt=H&&!!_.anisotropyMap,C=T&&!!_.clearcoatMap,b=T&&!!_.clearcoatNormalMap,F=T&&!!_.clearcoatRoughnessMap,ht=ft&&!!_.diffuseRoughnessMap,it=nt&&!!_.iridescenceMap,bt=nt&&!!_.iridescenceThicknessMap,vt=Nt&&!!_.sheenColorMap,st=Nt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,Et=!!_.specularColorMap,U=!!_.specularIntensityMap,ut=Rt&&!!_.transmissionMap,j=Rt&&!!_.thicknessMap,At=!!_.gradientMap,Tt=!!_.alphaMap,Lt=_.alphaTest>0,Vt=!!_.alphaHash,ie=!!_.extensions,It=$n;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(It=s.toneMapping);let Kt=ct?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,oe={shaderID:xt,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:z,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:tt,batching:Gt,batchingColor:Gt&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:Wt,envMap:Xt,envMapMode:Xt&&q.mapping,envMapPMREM:ct,envMapMaxLod:ct?Kt.length-1:null,envMapSize:ct?Kt[0].width:null,aoMap:wt,lightMap:I,bumpMap:V,normalMap:W,displacementMap:$,emissiveMap:rt,normalMapObjectSpace:W&&_.normalMapType===hf,normalMapTangentSpace:W&&_.normalMapType===Ji,packedNormalMap:W&&_.normalMapType===Ji&&Jy(_.normalMap.format),metalnessMap:Pt,roughnessMap:G,anisotropy:H,anisotropyMap:gt,clearcoat:T,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:F,diffuseRoughness:ft,diffuseRoughnessMap:ht,dispersion:Z,retroreflection:Mt,iridescence:nt,iridescenceMap:it,iridescenceThicknessMap:bt,sheen:Nt,sheenColorMap:vt,sheenRoughnessMap:st,specularMap:Q,specularColorMap:Et,specularIntensityMap:U,transmission:Rt,transmissionMap:ut,thicknessMap:j,gradientMap:At,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Lt,alphaHash:Vt,combine:_.combine,mapUv:Ft&&u(_.map.channel),aoMapUv:wt&&u(_.aoMap.channel),lightMapUv:I&&u(_.lightMap.channel),bumpMapUv:V&&u(_.bumpMap.channel),normalMapUv:W&&u(_.normalMap.channel),displacementMapUv:$&&u(_.displacementMap.channel),emissiveMapUv:rt&&u(_.emissiveMap.channel),metalnessMapUv:Pt&&u(_.metalnessMap.channel),roughnessMapUv:G&&u(_.roughnessMap.channel),anisotropyMapUv:gt&&u(_.anisotropyMap.channel),clearcoatMapUv:C&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&u(_.sheenRoughnessMap.channel),specularMapUv:Q&&u(_.specularMap.channel),specularColorMapUv:Et&&u(_.specularColorMap.channel),specularIntensityMapUv:U&&u(_.specularIntensityMap.channel),transmissionMapUv:ut&&u(_.transmissionMap.channel),thicknessMapUv:j&&u(_.thicknessMap.channel),alphaMapUv:Tt&&u(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(W||H),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ft||Tt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&W===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:rt&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ee,flipSided:_.side===ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=h[_.type],D;if(w){let P=Jn[w];D=Pf.clone(P.uniforms)}else D=_.uniforms;return D}function v(_,w){let D=f.get(w);return D!==void 0?++D.usedTimes:(D=new $y(s,w,_,i),c.push(D),f.set(w,D)),D}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function jy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Qy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Jf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Kf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,p,x,m,g){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},s[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=p,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(h,u,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(h,u,p,x,m,g){let y=a(h,u,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function f(h,u){e.length>1&&e.sort(h||Qy),n.length>1&&n.sort(u||Jf),i.length>1&&i.sort(u||Jf)}function d(){for(let h=t,u=s.length;h<u;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:f}}function t_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Kf,s.set(n,[o])):i>=r.length?(o=new Kf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function e_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Dt};break;case"SpotLight":e={position:new A,direction:new A,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function n_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var i_=0;function s_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function r_(s){let t=new e_,e=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new le,o=new le;function a(c){let f=0,d=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,v=0,M=0,E=0,S=0,_=0,w=0,D=0,P=0;c.sort(s_);for(let B=0,O=c.length;B<O;B++){let L=c[B],Y=L.color,J=L.intensity,q=L.distance,xt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ai?xt=L.shadow.map.texture:xt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=Y.r*J,d+=Y.g*J,h+=Y.b*J;else if(L.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(L.sh.coefficients[tt],J);P++}else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[p]=dt,n.sunShadowMap[p]=xt;let Ut=at.getViewportCount();for(let _t=0;_t<Ut;_t++)n.sunShadowMatrix[x+_t]=at.getMatrix(_t),n.sunShadowCascade[x+_t]=at._cascadeData[_t];x+=Ut,p++}n.sun[u]=tt,u++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,n.directionalShadow[m]=dt,n.directionalShadowMap[m]=xt,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=tt,m++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(Y).multiplyScalar(J),tt.distance=q,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,n.spot[y]=tt;let at=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,at.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[y]=at.matrix,L.castShadow){let dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,n.spotShadow[y]=dt,n.spotShadowMap[y]=xt,_++}y++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(Y).multiplyScalar(J),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=tt,v++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let at=L.shadow,dt=e.get(L);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,dt.shadowCameraNear=at.camera.near,dt.shadowCameraFar=at.camera.far,n.pointShadow[g]=dt,n.pointShadowMap[g]=xt,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=tt,g++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(J),tt.groundColor.copy(L.groundColor).multiplyScalar(J),n.hemi[M]=tt,M++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let N=n.hash;(N.sunLength!==u||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==v||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==E||N.numPointShadows!==S||N.numSpotShadows!==_||N.numSpotMaps!==w||N.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,N.sunLength=u,N.directionalLength=m,N.pointLength=g,N.spotLength=y,N.rectAreaLength=v,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=E,N.numPointShadows=S,N.numSpotShadows=_,N.numSpotMaps=w,N.numLightProbes=P,n.version=i_++)}function l(c,f){let d=0,h=0,u=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function jf(s){let t=new r_(s),e=[],n=[],i=[];function r(d){f.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new jf(s),t.set(i,[a])):r>=o.length?(a=new jf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c_=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],h_=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Qf=new le,Jr=new A,wh=new A;function u_(s,t,e){let n=new Ei,i=new Ct,r=new Ct,o=new Ce,a=new ua,l=new fa,c={},f=e.maxTextureSize,d={[Ri]:ke,[ke]:Ri,[Ee]:Ee},h=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new X(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ta&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),B=s.state;B.setBlending(qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=S.length;L<Y;L++){let J=S[L],q=J.shadow;if(q===void 0){te("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let xt=q.getFrameExtents();i.multiply(xt),r.copy(q.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/xt.x),i.x=r.x*xt.x,q.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/xt.y),i.y=r.y*xt.y,q.mapSize.y=r.y));let tt=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=tt,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ls){if(J.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new mn(i.x,i.y,{format:Ai,type:kn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new hi(i.x,i.y,Ln),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=li,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Oe,q.map.depthTexture.magFilter=Oe}else J.isPointLight?(q.map=new jr(i.x),q.map.depthTexture=new Mr(i.x,zn)):(q.map=new mn(i.x,i.y),q.map.depthTexture=new hi(i.x,i.y,zn)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=li,this.type===kr?(q.map.depthTexture.compareFunction=tt?hh:ch,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Oe,q.map.depthTexture.magFilter=Oe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let at=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,w);let dt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Ut=0;Ut<at;Ut++){let _t=q.getCamera(Ut);if(J.isPointLight){let z=q.camera,lt=q.matrix,pt=J.distance||z.far;pt!==z.far&&(z.far=pt,z.updateProjectionMatrix()),Jr.setFromMatrixPosition(J.matrixWorld),z.position.copy(Jr),wh.copy(z.position),wh.add(c_[Ut]),z.up.copy(h_[Ut]),z.lookAt(wh),z.updateMatrixWorld(),lt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Qf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Qf,z.coordinateSystem,z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(q.map),s.clear());let z=q.getViewport(Ut);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),B.viewport(o)}n=q.getFrustum(Ut),M(_,w,_t,J,dt,this.type)}q.isPointLightShadow!==!0&&this.type===Ls&&y(q,w),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,P,N)};function y(S,_){let w=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(i.x,i.y,{format:Ai,type:kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,w,h,x,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,w,u,x,null)}function v(S,_,w,D){let P=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=P.uuid,O=_.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let Y=L[O];Y===void 0&&(Y=P.clone(),L[O]=Y,_.addEventListener("dispose",E)),P=Y}if(P.visible=_.visible,P.wireframe=_.wireframe,D===Ls?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=s.properties.get(P);B.light=w}return P}function M(S,_,w,D,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let L=t.update(S),Y=S.material;if(Array.isArray(Y)){let J=L.groups;for(let q=0,xt=J.length;q<xt;q++){let tt=J[q],at=Y[tt.materialIndex];if(at&&at.visible){let dt=v(S,at,D,N);S.onBeforeShadow(s,S,_,w,L,dt,tt),s.renderBufferDirect(w,null,L,dt,S,tt),S.onAfterShadow(s,S,_,w,L,dt,tt)}}}else if(Y.visible){let J=v(S,Y,D,N);S.onBeforeShadow(s,S,_,w,L,J,null),s.renderBufferDirect(w,null,L,J,S,null),S.onAfterShadow(s,S,_,w,L,J,null)}}let O=S.children;for(let L=0,Y=O.length;L<Y;L++)M(O[L],_,w,D,P,N)}function E(S){S.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function f_(s,t){function e(){let U=!1,ut=new Ce,j=null,At=new Ce(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!U&&(s.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,Lt,Vt,ie,It){It===!0&&(Tt*=ie,Lt*=ie,Vt*=ie),ut.set(Tt,Lt,Vt,ie),At.equals(ut)===!1&&(s.clearColor(Tt,Lt,Vt,ie),At.copy(ut))},reset:function(){U=!1,j=null,At.set(-1,0,0,0)}}}function n(){let U=!1,ut=!1,j=null,At=null,Tt=null;return{setReversed:function(Lt){if(ut!==Lt){let Vt=t.get("EXT_clip_control");Lt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ut=Lt;let ie=Tt;Tt=null,this.setClear(ie)}},getReversed:function(){return ut},setTest:function(Lt){Lt?mt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Lt){j!==Lt&&!U&&(s.depthMask(Lt),j=Lt)},setFunc:function(Lt){if(ut&&(Lt=Mf[Lt]),At!==Lt){switch(Lt){case ko:s.depthFunc(s.NEVER);break;case Go:s.depthFunc(s.ALWAYS);break;case Vo:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Wo:s.depthFunc(s.EQUAL);break;case Xo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=Lt}},setLocked:function(Lt){U=Lt},setClear:function(Lt){Tt!==Lt&&(Tt=Lt,ut&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){U=!1,j=null,At=null,Tt=null,ut=!1}}}function i(){let U=!1,ut=null,j=null,At=null,Tt=null,Lt=null,Vt=null,ie=null,It=null;return{setTest:function(Kt){U||(Kt?mt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Kt){ut!==Kt&&!U&&(s.stencilMask(Kt),ut=Kt)},setFunc:function(Kt,oe,Bt){(j!==Kt||At!==oe||Tt!==Bt)&&(s.stencilFunc(Kt,oe,Bt),j=Kt,At=oe,Tt=Bt)},setOp:function(Kt,oe,Bt){(Lt!==Kt||Vt!==oe||ie!==Bt)&&(s.stencilOp(Kt,oe,Bt),Lt=Kt,Vt=oe,ie=Bt)},setLocked:function(Kt){U=Kt},setClear:function(Kt){It!==Kt&&(s.clearStencil(Kt),It=Kt)},reset:function(){U=!1,ut=null,j=null,At=null,Tt=null,Lt=null,Vt=null,ie=null,It=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,E=null,S=null,_=null,w=new Dt(0,0,0),D=0,P=!1,N=null,B=null,O=null,L=null,Y=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,xt=0,tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=xt>=1):tt.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=xt>=2);let at=null,dt={},Ut=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),z=new Ce().fromArray(Ut),lt=new Ce().fromArray(_t);function pt(U,ut,j,At){let Tt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(U,Lt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<j;Vt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(ut+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return Lt}let yt={};yt[s.TEXTURE_2D]=pt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=pt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=pt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=pt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(s.DEPTH_TEST),o.setFunc(Ms),V(!1),W(Vc),mt(s.CULL_FACE),wt(qi);function mt(U){f[U]!==!0&&(s.enable(U),f[U]=!0)}function St(U){f[U]!==!1&&(s.disable(U),f[U]=!1)}function Gt(U,ut){return h[U]!==ut?(s.bindFramebuffer(U,ut),h[U]=ut,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ut),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ft(U,ut){let j=p,At=!1;if(U){j=u.get(ut),j===void 0&&(j=[],u.set(ut,j));let Tt=U.textures;if(j.length!==Tt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,Vt=Tt.length;Lt<Vt;Lt++)j[Lt]=s.COLOR_ATTACHMENT0+Lt;j.length=Tt.length,At=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,At=!0);At&&s.drawBuffers(j)}function Wt(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let Xt={[Yi]:s.FUNC_ADD,[Gu]:s.FUNC_SUBTRACT,[Vu]:s.FUNC_REVERSE_SUBTRACT};Xt[Wu]=s.MIN,Xt[Xu]=s.MAX;let ct={[qu]:s.ZERO,[Yu]:s.ONE,[$u]:s.SRC_COLOR,[Yc]:s.SRC_ALPHA,[tf]:s.SRC_ALPHA_SATURATE,[ju]:s.DST_COLOR,[Ju]:s.DST_ALPHA,[Zu]:s.ONE_MINUS_SRC_COLOR,[$c]:s.ONE_MINUS_SRC_ALPHA,[Qu]:s.ONE_MINUS_DST_COLOR,[Ku]:s.ONE_MINUS_DST_ALPHA,[ef]:s.CONSTANT_COLOR,[nf]:s.ONE_MINUS_CONSTANT_COLOR,[sf]:s.CONSTANT_ALPHA,[rf]:s.ONE_MINUS_CONSTANT_ALPHA};function wt(U,ut,j,At,Tt,Lt,Vt,ie,It,Kt){if(U===qi){m===!0&&(St(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),U!==ku){if(U!==g||Kt!==P){if((y!==Yi||E!==Yi)&&(s.blendEquation(s.FUNC_ADD),y=Yi,E=Yi),Kt)switch(U){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wc:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}v=null,M=null,S=null,_=null,w.set(0,0,0),D=0,g=U,P=Kt}return}Tt=Tt||ut,Lt=Lt||j,Vt=Vt||At,(ut!==y||Tt!==E)&&(s.blendEquationSeparate(Xt[ut],Xt[Tt]),y=ut,E=Tt),(j!==v||At!==M||Lt!==S||Vt!==_)&&(s.blendFuncSeparate(ct[j],ct[At],ct[Lt],ct[Vt]),v=j,M=At,S=Lt,_=Vt),(ie.equals(w)===!1||It!==D)&&(s.blendColor(ie.r,ie.g,ie.b,It),w.copy(ie),D=It),g=U,P=!1}function I(U,ut){U.side===Ee?St(s.CULL_FACE):mt(s.CULL_FACE);let j=U.side===ke;ut&&(j=!j),V(j),U.blending===Ds&&U.transparent===!1?wt(qi):wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(U){N!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),N=U)}function W(U){U!==Bu?(mt(s.CULL_FACE),U!==B&&(U===Vc?s.cullFace(s.BACK):U===zu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),B=U}function $(U){U!==O&&(q&&s.lineWidth(U),O=U)}function rt(U,ut,j){U?(mt(s.POLYGON_OFFSET_FILL),(L!==ut||Y!==j)&&(L=ut,Y=j,o.getReversed()&&(ut=-ut,j=-j),s.polygonOffset(ut,j))):St(s.POLYGON_OFFSET_FILL)}function Pt(U){U?mt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function G(U){U===void 0&&(U=s.TEXTURE0+J-1),at!==U&&(s.activeTexture(U),at=U)}function H(U,ut,j){j===void 0&&(at===null?j=s.TEXTURE0+J-1:j=at);let At=dt[j];At===void 0&&(At={type:void 0,texture:void 0},dt[j]=At),(At.type!==U||At.texture!==ut)&&(at!==j&&(s.activeTexture(j),at=j),s.bindTexture(U,ut||yt[U]),At.type=U,At.texture=ut)}function T(){let U=dt[at];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ft(){try{s.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Z(){try{s.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function nt(){try{s.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Nt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function gt(){try{s.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function C(){try{s.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function b(){try{s.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function F(){try{s.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function ht(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function it(U,ut){d[U]!==ut&&(s.pixelStorei(U,ut),d[U]=ut)}function bt(U){z.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),z.copy(U))}function vt(U){lt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),lt.copy(U))}function st(U,ut){let j=c.get(ut);j===void 0&&(j=new WeakMap,c.set(ut,j));let At=j.get(U);At===void 0&&(At=s.getUniformBlockIndex(ut,U.name),s.uniformBlockBinding(ut,At,At),j.set(U,At))}function Q(U,ut,j){let Tt=c.get(ut).get(U);l[Tt]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,Tt,j),l[Tt]=j)}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},d={},at=null,dt={},h={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,E=null,S=null,_=null,w=new Dt(0,0,0),D=0,P=!1,N=null,B=null,O=null,L=null,Y=null,z.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:St,bindFramebuffer:Gt,drawBuffers:Ft,useProgram:Wt,setBlending:wt,setMaterial:I,setFlipSided:V,setCullFace:W,setLineWidth:$,setPolygonOffset:rt,setScissorTest:Pt,activeTexture:G,bindTexture:H,unbindTexture:T,compressedTexImage2D:ft,compressedTexImage3D:Z,texImage2D:b,texImage3D:F,pixelStorei:it,getParameter:ht,updateUBOMapping:st,uniformBlockBinding:Q,texStorage2D:gt,texStorage3D:C,texSubImage2D:Mt,texSubImage3D:nt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Rt,scissor:bt,viewport:vt,reset:Et}}function d_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,f=new WeakMap,d=new Set,h,u=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):cr("canvas")}function y(C,b,F){let ht=1,it=gt(C);if((it.width>F||it.height>F)&&(ht=F/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let bt=Math.floor(ht*it.width),vt=Math.floor(ht*it.height);h===void 0&&(h=g(bt,vt));let st=b?g(bt,vt):h;return st.width=bt,st.height=vt,st.getContext("2d").drawImage(C,0,0,bt,vt),te("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+bt+"x"+vt+")."),st}else return"data"in C&&te("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function v(C){return C.generateMipmaps}function M(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,b,F,ht,it,bt=!1){if(C!==null){if(s[C]!==void 0)return s[C];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=b;if(b===s.RED&&(F===s.FLOAT&&(st=s.R32F),F===s.HALF_FLOAT&&(st=s.R16F),F===s.UNSIGNED_BYTE&&(st=s.R8),F===s.UNSIGNED_SHORT&&vt&&(st=vt.R16_EXT),F===s.SHORT&&vt&&(st=vt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.R8UI),F===s.UNSIGNED_SHORT&&(st=s.R16UI),F===s.UNSIGNED_INT&&(st=s.R32UI),F===s.BYTE&&(st=s.R8I),F===s.SHORT&&(st=s.R16I),F===s.INT&&(st=s.R32I)),b===s.RG&&(F===s.FLOAT&&(st=s.RG32F),F===s.HALF_FLOAT&&(st=s.RG16F),F===s.UNSIGNED_BYTE&&(st=s.RG8),F===s.UNSIGNED_SHORT&&vt&&(st=vt.RG16_EXT),F===s.SHORT&&vt&&(st=vt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.RG8UI),F===s.UNSIGNED_SHORT&&(st=s.RG16UI),F===s.UNSIGNED_INT&&(st=s.RG32UI),F===s.BYTE&&(st=s.RG8I),F===s.SHORT&&(st=s.RG16I),F===s.INT&&(st=s.RG32I)),b===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.RGB8UI),F===s.UNSIGNED_SHORT&&(st=s.RGB16UI),F===s.UNSIGNED_INT&&(st=s.RGB32UI),F===s.BYTE&&(st=s.RGB8I),F===s.SHORT&&(st=s.RGB16I),F===s.INT&&(st=s.RGB32I)),b===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),F===s.UNSIGNED_INT&&(st=s.RGBA32UI),F===s.BYTE&&(st=s.RGBA8I),F===s.SHORT&&(st=s.RGBA16I),F===s.INT&&(st=s.RGBA32I)),b===s.RGB&&(F===s.UNSIGNED_SHORT&&vt&&(st=vt.RGB16_EXT),F===s.SHORT&&vt&&(st=vt.RGB16_SNORM_EXT),F===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),b===s.RGBA){let Q=bt?lr:me.getTransfer(it);F===s.FLOAT&&(st=s.RGBA32F),F===s.HALF_FLOAT&&(st=s.RGBA16F),F===s.UNSIGNED_BYTE&&(st=Q===ve?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT&&vt&&(st=vt.RGBA16_EXT),F===s.SHORT&&vt&&(st=vt.RGBA16_SNORM_EXT),F===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(C,b){let F;return C?b===null||b===zn||b===Zi?F=s.DEPTH24_STENCIL8:b===Ln?F=s.DEPTH32F_STENCIL8:b===Us&&(F=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===Zi?F=s.DEPTH_COMPONENT24:b===Ln?F=s.DEPTH_COMPONENT32F:b===Us&&(F=s.DEPTH_COMPONENT16),F}function w(C,b){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),x.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function N(C){O(C.target)}function B(C){L(C.target)}function O(C){C.removeEventListener("dispose",N),P(C),J(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function L(C){C.removeEventListener("dispose",B),P(C),xt(C)}function Y(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):O(b))}p.clear(),d.clear()}function J(C){let b=n.get(C);if(b.__webglInit===void 0)return;let F=C.source,ht=u.get(F);if(ht){let it=ht[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(C),Object.keys(ht).length===0&&u.delete(F)}n.remove(C)}function q(C){let b=n.get(C);s.deleteTexture(b.__webglTexture);let F=C.source,ht=u.get(F);delete ht[b.__cacheKey],o.memory.textures--}function xt(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let F=C.depthTexture;if(F&&F.renderTarget===C&&O(F),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let bt=0;bt<b.__webglFramebuffer[it].length;bt++)s.deleteFramebuffer(b.__webglFramebuffer[it][bt]);else s.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)s.deleteFramebuffer(b.__webglFramebuffer[it]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=C.textures;for(let it=0,bt=ht.length;it<bt;it++){let vt=n.get(ht[it]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(ht[it])}n.remove(C)}let tt=0;function at(){tt=0}function dt(){return tt}function Ut(C){tt=C}function _t(){let C=tt;return C>=i.maxTextures&&te("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),tt+=1,C}function z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function lt(C,b){let F=n.get(C);if(C.isVideoTexture&&Nt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let ht=C.image;if(ht===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{I(F,C,b);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+b)}function pt(C,b){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){I(F,C,b);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+b)}function yt(C,b){let F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){I(F,C,b);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+b)}function mt(C,b){let F=n.get(C);if(C.version>0&&F.__version!==C.version){V(F,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+b)}let St={[ai]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[$o]:s.MIRRORED_REPEAT},Gt={[Oe]:s.NEAREST,[lf]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Ca]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},Ft={[ff]:s.NEVER,[uh]:s.ALWAYS,[df]:s.LESS,[ch]:s.LEQUAL,[pf]:s.EQUAL,[hh]:s.GEQUAL,[mf]:s.GREATER,[gf]:s.NOTEQUAL};function Wt(C,b){if(b.type===Ln&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Ca||b.magFilter===Vr||b.magFilter===ui||b.minFilter===ln||b.minFilter===Ca||b.minFilter===Vr||b.minFilter===ui)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,St[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,St[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,St[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Gt[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Gt[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oe||b.minFilter!==Vr&&b.minFilter!==ui||b.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(C,b){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N),D(b));let ht=b.source,it=u.get(ht);it===void 0&&(it={},u.set(ht,it));let bt=z(b);if(bt!==C.__cacheKey){it[bt]===void 0&&(it[bt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),it[bt].usedTimes++;let vt=it[C.__cacheKey];vt!==void 0&&(it[C.__cacheKey].usedTimes--,vt.usedTimes===0&&q(b)),C.__cacheKey=bt,C.__webglTexture=it[bt].texture}return F}function ct(C,b,F){return Math.floor(Math.floor(C/F)/b)}function wt(C,b,F,ht){let bt=C.updateRanges;if(bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,F,ht,b.data);else{bt.sort((U,ut)=>U.start-ut.start);let vt=0;for(let U=1;U<bt.length;U++){let ut=bt[vt],j=bt[U],At=ut.start+ut.count,Tt=ct(j.start,b.width,4),Lt=ct(ut.start,b.width,4);j.start<=At+1&&Tt===Lt&&ct(j.start+j.count-1,b.width,4)===Tt?ut.count=Math.max(ut.count,j.start+j.count-ut.start):(++vt,bt[vt]=j)}bt.length=vt+1;let st=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),Et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let U=0,ut=bt.length;U<ut;U++){let j=bt[U],At=Math.floor(j.start/4),Tt=Math.ceil(j.count/4),Lt=At%b.width,Vt=Math.floor(At/b.width),ie=Tt,It=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,Vt,ie,It,F,ht,b.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function I(C,b,F){let ht=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=s.TEXTURE_3D);let it=Xt(C,b),bt=b.source;e.bindTexture(ht,C.__webglTexture,s.TEXTURE0+F);let vt=n.get(bt);if(bt.version!==vt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+F),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let It=me.getPrimaries(me.workingColorSpace),Kt=b.colorSpace===di?null:me.getPrimaries(b.colorSpace),oe=b.colorSpace===di||It===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,i.maxTextureSize);Q=Rt(b,Q);let Et=r.convert(b.format,b.colorSpace),U=r.convert(b.type),ut=S(b.internalFormat,Et,U,b.normalized,b.colorSpace,b.isVideoTexture);Wt(ht,b);let j,At=b.mipmaps,Tt=b.isVideoTexture!==!0,Lt=vt.__version===void 0||it===!0,Vt=bt.dataReady,ie=w(b,Q);if(b.isDepthTexture)ut=_(b.format===fi,b.type),Lt&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,ut,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,ut,Q.width,Q.height,0,Et,U,null));else if(b.isDataTexture)if(At.length>0){Tt&&Lt&&e.texStorage2D(s.TEXTURE_2D,ie,ut,At[0].width,At[0].height);for(let It=0,Kt=At.length;It<Kt;It++)j=At[It],Tt?Vt&&e.texSubImage2D(s.TEXTURE_2D,It,0,0,j.width,j.height,Et,U,j.data):e.texImage2D(s.TEXTURE_2D,It,ut,j.width,j.height,0,Et,U,j.data);b.generateMipmaps=!1}else Tt?(Lt&&e.texStorage2D(s.TEXTURE_2D,ie,ut,Q.width,Q.height),Vt&&wt(b,Q,Et,U)):e.texImage2D(s.TEXTURE_2D,0,ut,Q.width,Q.height,0,Et,U,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Tt&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,ut,At[0].width,At[0].height,Q.depth);for(let It=0,Kt=At.length;It<Kt;It++)if(j=At[It],b.format!==vn)if(Et!==null)if(Tt){if(Vt)if(b.layerUpdates.size>0){let oe=yh(j.width,j.height,b.format,b.type);for(let Bt of b.layerUpdates){let ce=j.data.subarray(Bt*oe/j.data.BYTES_PER_ELEMENT,(Bt+1)*oe/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,It,0,0,Bt,j.width,j.height,1,Et,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,It,0,0,0,j.width,j.height,Q.depth,Et,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,It,ut,j.width,j.height,Q.depth,0,j.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,It,0,0,0,j.width,j.height,Q.depth,Et,U,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,It,ut,j.width,j.height,Q.depth,0,Et,U,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Tt&&Lt&&e.texStorage2D(s.TEXTURE_2D,ie,ut,At[0].width,At[0].height);for(let It=0,Kt=At.length;It<Kt;It++)j=At[It],b.format!==vn?Et!==null?Tt?Vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,It,0,0,j.width,j.height,Et,j.data):e.compressedTexImage2D(s.TEXTURE_2D,It,ut,j.width,j.height,0,j.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Vt&&e.texSubImage2D(s.TEXTURE_2D,It,0,0,j.width,j.height,Et,U,j.data):e.texImage2D(s.TEXTURE_2D,It,ut,j.width,j.height,0,Et,U,j.data)}else if(b.isDataArrayTexture)if(Tt){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,ut,Q.width,Q.height,Q.depth),Vt)if(b.layerUpdates.size>0){let It=yh(Q.width,Q.height,b.format,b.type);for(let Kt of b.layerUpdates){let oe=Q.data.subarray(Kt*It/Q.data.BYTES_PER_ELEMENT,(Kt+1)*It/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,Q.width,Q.height,1,Et,U,oe)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Et,U,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,Q.width,Q.height,Q.depth,0,Et,U,Q.data);else if(b.isData3DTexture)Tt?(Lt&&e.texStorage3D(s.TEXTURE_3D,ie,ut,Q.width,Q.height,Q.depth),Vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Et,U,Q.data)):e.texImage3D(s.TEXTURE_3D,0,ut,Q.width,Q.height,Q.depth,0,Et,U,Q.data);else if(b.isFramebufferTexture){if(Lt)if(Tt)e.texStorage2D(s.TEXTURE_2D,ie,ut,Q.width,Q.height);else{let It=Q.width,Kt=Q.height;for(let oe=0;oe<ie;oe++)e.texImage2D(s.TEXTURE_2D,oe,ut,It,Kt,0,Et,U,null),It>>=1,Kt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let It=s.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),Q.parentNode!==It){It.appendChild(Q),d.add(b),It.onpaint=Kt=>{let oe=Kt.changedElements;for(let Bt of d)oe.includes(Bt.image)&&(Bt.needsUpdate=!0)},It.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let oe=s.RGBA,Bt=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,oe,Bt,ce,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(At.length>0){if(Tt&&Lt){let It=gt(At[0]);e.texStorage2D(s.TEXTURE_2D,ie,ut,It.width,It.height)}for(let It=0,Kt=At.length;It<Kt;It++)j=At[It],Tt?Vt&&e.texSubImage2D(s.TEXTURE_2D,It,0,0,Et,U,j):e.texImage2D(s.TEXTURE_2D,It,ut,Et,U,j);b.generateMipmaps=!1}else if(Tt){if(Lt){let It=gt(Q);e.texStorage2D(s.TEXTURE_2D,ie,ut,It.width,It.height)}Vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,U,Q)}else e.texImage2D(s.TEXTURE_2D,0,ut,Et,U,Q);v(b)&&b.mipmapsAutoUpdate===!0&&M(ht),vt.__version=bt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function V(C,b,F){if(b.image.length!==6)return;let ht=Xt(C,b),it=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+F);let bt=n.get(it);if(it.version!==bt.__version||ht===!0){e.activeTexture(s.TEXTURE0+F);let vt=me.getPrimaries(me.workingColorSpace),st=b.colorSpace===di?null:me.getPrimaries(b.colorSpace),Q=b.colorSpace===di||vt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Et=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,ut=[];for(let Bt=0;Bt<6;Bt++)!Et&&!U?ut[Bt]=y(b.image[Bt],!0,i.maxCubemapSize):ut[Bt]=U?b.image[Bt].image:b.image[Bt],ut[Bt]=Rt(b,ut[Bt]);let j=ut[0],At=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Lt=S(b.internalFormat,At,Tt,b.normalized,b.colorSpace),Vt=b.isVideoTexture!==!0,ie=bt.__version===void 0||ht===!0,It=it.dataReady,Kt=w(b,j);Wt(s.TEXTURE_CUBE_MAP,b);let oe;if(b.isDepthTexture){if(Lt=_(b.format===fi,b.type),ie)if(Vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,j.width,j.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,j.width,j.height,0,At,Tt,null)}else if(Et){Vt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Lt,j.width,j.height);for(let Bt=0;Bt<6;Bt++){oe=ut[Bt].mipmaps;for(let ce=0;ce<oe.length;ce++){let Pe=oe[ce];b.format!==vn?At!==null?Vt?It&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce,0,0,Pe.width,Pe.height,At,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce,Lt,Pe.width,Pe.height,0,Pe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce,0,0,Pe.width,Pe.height,At,Tt,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce,Lt,Pe.width,Pe.height,0,At,Tt,Pe.data)}}}else{if(oe=b.mipmaps,Vt&&ie){oe.length>0&&Kt++;let Bt=gt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Lt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(U){Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ut[Bt].width,ut[Bt].height,At,Tt,ut[Bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,ut[Bt].width,ut[Bt].height,0,At,Tt,ut[Bt].data);for(let ce=0;ce<oe.length;ce++){let fn=oe[ce].image[Bt].image;Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce+1,0,0,fn.width,fn.height,At,Tt,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce+1,Lt,fn.width,fn.height,0,At,Tt,fn.data)}}else{Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,At,Tt,ut[Bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,At,Tt,ut[Bt]);for(let ce=0;ce<oe.length;ce++){let Pe=oe[ce];Vt?It&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce+1,0,0,At,Tt,Pe.image[Bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ce+1,Lt,At,Tt,Pe.image[Bt])}}}v(b)&&b.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),bt.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function W(C,b,F,ht,it,bt){let vt=r.convert(F.format,F.colorSpace),st=r.convert(F.type),Q=S(F.internalFormat,vt,st,F.normalized,F.colorSpace),Et=n.get(b),U=n.get(F);if(U.__renderTarget=b,!Et.__hasExternalTextures){let ut=Math.max(1,b.width>>bt),j=Math.max(1,b.height>>bt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,bt,Q,ut,j,b.depth,0,vt,st,null):e.texImage2D(it,bt,Q,ut,j,0,vt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),nt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,it,U.__webglTexture,0,Mt(b)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,it,U.__webglTexture,bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(C,b,F){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){let ht=b.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,bt=_(b.stencilBuffer,it),vt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;nt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(b),bt,b.width,b.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(b),bt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,bt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,C)}else{let ht=b.textures;for(let it=0;it<ht.length;it++){let bt=ht[it],vt=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),Q=S(bt.internalFormat,vt,st,bt.normalized,bt.colorSpace);nt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(b),Q,b.width,b.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(b),Q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Q,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function rt(C,b,F){let ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(b.depthTexture);it.__renderTarget=b;let bt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!it.__webglTexture||bt.width!==b.width||bt.height!==b.height)&&(bt.width=b.width,bt.height=b.height,b.depthTexture.needsUpdate=!0),ht?mt(b.depthTexture,0):lt(b.depthTexture,0);let vt=it.__webglTexture,st=Mt(b),Q=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+F:s.TEXTURE_2D,Et=b.depthTexture.format===fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===li)nt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,Q,vt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Et,Q,vt,0);else if(b.depthTexture.format===fi)nt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,Q,vt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Et,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(C){let b=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=ht}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let ht=0;ht<6;ht++)rt(b.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?rt(b.__webglFramebuffer[0],C,0):rt(b.__webglFramebuffer,C,0);else if(F){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=s.createRenderbuffer(),$(b.__webglDepthbuffer[ht],C,!1);else{let it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=b.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,bt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),$(b.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,bt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function G(C,b,F){let ht=n.get(C);b!==void 0&&W(ht.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Pt(C)}function H(C){let b=C.texture,F=n.get(C),ht=n.get(b);C.addEventListener("dispose",B),D(C);let it=C.textures,bt=C.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=b.version,o.memory.textures++),bt){F.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps.length>0){F.__webglFramebuffer[st]=[];for(let Q=0;Q<b.mipmaps.length;Q++)F.__webglFramebuffer[st][Q]=s.createFramebuffer()}else F.__webglFramebuffer[st]=s.createFramebuffer()}else{if(b.mipmaps.length>0){F.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)F.__webglFramebuffer[st]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(vt)for(let st=0,Q=it.length;st<Q;st++){let Et=n.get(it[st]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&nt(C)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let st=0;st<it.length;st++){let Q=it[st];F.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[st]);let Et=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),ut=S(Q.internalFormat,Et,U,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),j=Mt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,ut,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,F.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),$(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(bt){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)W(F.__webglFramebuffer[st][Q],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Q);else W(F.__webglFramebuffer[st],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);v(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let st=0,Q=it.length;st<Q;st++){let Et=it[st],U=n.get(Et),ut=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,U.__webglTexture),Wt(ut,Et),W(F.__webglFramebuffer,C,Et,s.COLOR_ATTACHMENT0+st,ut,0),v(Et)&&M(ut)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,ht.__webglTexture),Wt(st,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)W(F.__webglFramebuffer[Q],C,b,s.COLOR_ATTACHMENT0,st,Q);else W(F.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,st,0);v(b)?M(st):b.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Pt(C)}function T(C){let b=C.textures;for(let F=0,ht=b.length;F<ht;F++){let it=b[F];if(v(it)&&it.mipmapsAutoUpdate===!0){let bt=E(C),vt=n.get(it).__webglTexture;e.bindTexture(bt,vt),M(bt),e.unbindTexture()}}}let ft=[];function Z(C){if(C.samples>0){if(nt(C)===!1){let b=C.textures,F=C.width,ht=C.height,it=s.COLOR_BUFFER_BIT,bt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(C),st=b.length>1;if(st)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let U=n.get(b[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,F,ht,0,0,F,ht,it,s.NEAREST),l===!0&&(ft.length=0,ft.push(s.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ft.push(bt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let U=n.get(b[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Mt(C){return Math.min(i.maxSamples,C.samples)}function nt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Nt(C){let b=o.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function Rt(C,b){let F=C.colorSpace,ht=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==ar&&F!==di&&(me.getTransfer(F)===ve?(ht!==vn||it!==un)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",F)),b}function gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=at,this.getTextureUnits=dt,this.setTextureUnits=Ut,this.setTexture2D=lt,this.setTexture2DArray=pt,this.setTexture3D=yt,this.setTextureCube=mt,this.rebindTextures=G,this.setupRenderTarget=H,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=nt,this.dispose=Y}function p_(s,t){function e(n,i=di){let r,o=me.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===Ia)return s.UNSIGNED_SHORT_4_4_4_4;if(n===La)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return s.BYTE;if(n===sh)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===Pa)return s.INT;if(n===zn)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===kn)return s.HALF_FLOAT;if(n===ah)return s.ALPHA;if(n===lh)return s.RGB;if(n===vn)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===fi)return s.DEPTH_STENCIL;if(n===Da)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===Ua)return s.RG_INTEGER;if(n===Fa)return s.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Va||n===Wa||n===Xa||n===$r||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ga)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Zr||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Xn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Lh,g={},y=e.getContextAttributes(),v=null,M=null,E=[],S=[],_=new Ct,w=null,D=null,P=new an;P.viewport=new Ce;let N=new an;N.viewport=new Ce;let B=[P,N],O=new Sa,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let lt=E[z];return lt===void 0&&(lt=new Ss,E[z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(z){let lt=E[z];return lt===void 0&&(lt=new Ss,E[z]=lt),lt.getGripSpace()},this.getHand=function(z){let lt=E[z];return lt===void 0&&(lt=new Ss,E[z]=lt),lt.getHandSpace()};function J(z){let lt=S.indexOf(z.inputSource);if(lt===-1)return;let pt=E[lt];pt!==void 0&&(pt.update(z.inputSource,z.frame,c||o),pt.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",xt);for(let z=0;z<E.length;z++){let lt=S[z];lt!==null&&(S[z]=null,E[z].disconnect(lt))}L=null,Y=null,m.reset();for(let z in g)delete g[z];if(t.setRenderTarget(v),u=null,h=null,d=null,i=null,M=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){let z=D.camera;z.fov=D.fov,z.zoom=D.zoom,z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",q),i.addEventListener("inputsourceschange",xt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,yt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?fi:li,yt=y.stencil?Zi:zn);let St={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(St),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new mn(h.textureWidth,h.textureHeight,{format:vn,type:un,depthTexture:new hi(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new mn(u.framebufferWidth,u.framebufferHeight,{format:vn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),_t.setContext(i),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function xt(z){for(let lt=0;lt<z.removed.length;lt++){let pt=z.removed[lt],yt=S.indexOf(pt);yt>=0&&(S[yt]=null,E[yt].disconnect(pt))}for(let lt=0;lt<z.added.length;lt++){let pt=z.added[lt],yt=S.indexOf(pt);if(yt===-1){for(let St=0;St<E.length;St++)if(St>=S.length){S.push(pt),yt=St;break}else if(S[St]===null){S[St]=pt,yt=St;break}if(yt===-1)break}let mt=E[yt];mt&&mt.connect(pt)}}function tt(z,lt){lt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(lt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let lt=z.near,pt=z.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),O.near=N.near=P.near=lt,O.far=N.far=P.far=pt,(L!==O.near||Y!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,Y=O.far),O.layers.mask=z.layers.mask|6,P.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let yt=z.parent,mt=O.cameras;tt(O,yt);for(let St=0;St<mt.length;St++)tt(mt[St],yt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&z.isPerspectiveCamera&&(D={camera:z,fov:z.fov,zoom:z.zoom}),at(z,O,yt)};function at(z,lt,pt){pt===null?z.matrix.copy(lt.matrixWorld):(z.matrix.copy(pt.matrixWorld),z.matrix.invert(),z.matrix.multiply(lt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(lt.projectionMatrix),z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Jo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(z){return g[z]};let dt=null;function Ut(z,lt){if(f=lt.getViewerPose(c||o),p=lt,f!==null){let pt=f.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let yt=!1;pt.length!==O.cameras.length&&(O.cameras.length=0,yt=!0);for(let Ft=0;Ft<pt.length;Ft++){let Wt=pt[Ft],Xt=null;if(u!==null)Xt=u.getViewport(Wt);else{let wt=d.getViewSubImage(h,Wt);Xt=wt.viewport,Ft===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let ct=B[Ft];ct===void 0&&(ct=new an,ct.layers.enable(Ft),ct.viewport=new Ce,B[Ft]=ct),ct.matrix.fromArray(Wt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Wt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ft===0&&(O.matrix.copy(ct.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),yt===!0&&O.cameras.push(ct)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ft=d.getDepthInformation(pt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,i.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<pt.length;Ft++){let Wt=pt[Ft].camera;if(Wt){let Xt=g[Wt];Xt||(Xt=new vr,g[Wt]=Xt);let ct=d.getCameraImage(Wt);Xt.sourceTexture=ct}}}}for(let pt=0;pt<E.length;pt++){let yt=S[pt],mt=E[pt];yt!==null&&mt!==void 0&&mt.update(yt,lt,c||o)}dt&&dt(z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let _t=new td;_t.setAnimationLoop(Ut),this.setAnimationLoop=function(z){dt=z},this.dispose=function(){}}},x_=new le,hd=new se;hd.set(-1,0,0,0,1,0,0,0,1);function y_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,mh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function __(s,t,e,n){let i={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,v){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=s.createBuffer(),M=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,E),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(y){let v=i[y.id],M=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,_=M.length;S<_;S++){let w=M[S];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)f(w[D],S,D,E);else f(w,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,M,E){if(h(y,v,M,E)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){let P=_[D],N=x(P,!0);d(P,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function d(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function h(y,v,M,E){let S=y.value,_=v+"_"+M;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);let w=E[_],D=!1;for(let P=0;P<S.length;P++)u(S[P],w,P)===!0&&(D=!0);return D}return u(S,E,_)}function u(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let E=v[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,E=16;for(let _=0,w=v.length;_<w;_++){let D=Array.isArray(v[_])?v[_]:[v[_]];for(let P=0,N=D.length;P<N;P++){let B=D[P],O=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(v[_])||Array.isArray(B.value),Y=M;for(let q=0,xt=O.length;q<xt;q++){let tt=O[q],at=x(tt,L),dt=M%E,Ut=dt%at.boundary,_t=dt+Ut;M+=Ut,_t!==0&&E-_t<at.storage&&(M+=E-_t),q===0&&(Y=M),M+=at.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((M-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}let S=M%E;return S>0&&(M+=E-S),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function v_(){return Zn===null&&(Zn=new ki(M_,16,16,Ai,kn),Zn.name="DFG_LUT",Zn.minFilter=ln,Zn.magFilter=ln,Zn.wrapS=Rn,Zn.wrapT=Rn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var xl=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=u,m=new Set([Fa,Ua,Na]),g=new Set([un,zn,Us,Zi,Ia,La]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,S=null,_=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,B=null,O=null,L=null,Y=null;this._outputColorSpace=He;let J=0,q=0,xt=null,tt=-1,at=null,dt=new Ce,Ut=new Ce,_t=null,z=new Dt(0),lt=0,pt=e.width,yt=e.height,mt=1,St=null,Gt=null,Ft=new Ce(0,0,pt,yt),Wt=new Ce(0,0,pt,yt),Xt=!1,ct=new Ei,wt=new ea,I=!1,V=!1,W=new le,$=new A,rt=new Ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function H(){return xt===null?mt:1}let T=n;function ft(R,k){return e.getContext(R,k)}let Z,Mt,nt,Nt,Rt,gt,C,b,F,ht,it,bt,vt,st,Q,Et,U,ut,j,At,Tt,Lt,Vt;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),T===null){let k="webgl2";if(T=ft(k,R),T===null)throw ft(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ee("WebGLRenderer: "+R.message),R}function ie(){Z=new Lx(T),Z.init(),Tt=new p_(T,Z),Mt=new vx(T,Z,t,Tt),nt=new f_(T,Z),Mt.reversedDepthBuffer&&h&&nt.buffers.depth.setReversed(!0),O=T.createFramebuffer(),L=T.createFramebuffer(),Y=T.createFramebuffer(),Nt=new Ux(T),Rt=new jy,gt=new d_(T,Z,nt,Rt,Mt,Tt,Nt),C=new Ix(P),b=new Hm(T),Lt=new _x(T,b),F=new Dx(T,b,Nt,Lt),ht=new Hx(T,F,b,Lt,Nt),ut=new Fx(T,Mt,gt),Q=new Ex(Rt),it=new Ky(P,C,Z,Mt,Lt,Q),bt=new y_(P,Rt),vt=new t_,st=new o_(Z),U=new yx(P,C,nt,ht,p,l),Et=new u_(P,ht,Mt),Vt=new __(T,Nt,Mt,nt),j=new Mx(T,Z,Nt),At=new Nx(T,Z,Nt),Nt.programs=it.programs,P.capabilities=Mt,P.extensions=Z,P.properties=Rt,P.renderLists=vt,P.shadowMap=Et,P.state=nt,P.info=Nt}x!==un&&(D=new Bx(x,e.width,e.height,a,i,r));let It=new Dh(P,T);this.xr=It,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R!==void 0&&(mt=R,this.setSize(pt,yt,!1))},this.getSize=function(R){return R.set(pt,yt)},this.setSize=function(R,k,ot=!0){if(It.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=R,yt=k,e.width=Math.floor(R*mt),e.height=Math.floor(k*mt),ot===!0&&(e.style.width=R+"px",e.style.height=k+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(pt*mt,yt*mt).floor()},this.setDrawingBufferSize=function(R,k,ot){pt=R,yt=k,mt=ot,e.width=Math.floor(R*ot),e.height=Math.floor(k*ot),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===un){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(dt)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,k,ot,K){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,k,ot,K),nt.viewport(dt.copy(Ft).multiplyScalar(H()).round())},this.getScissor=function(R){return R.copy(Wt)},this.setScissor=function(R,k,ot,K){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,k,ot,K),nt.scissor(Ut.copy(Wt).multiplyScalar(H()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(R){nt.setScissorTest(Xt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,ot=!0){let K=0;if(R){let et=!1;if(xt!==null){let Ot=xt.texture.format;et=m.has(Ot)}if(et){let Ot=xt.texture.type,qt=g.has(Ot),Ht=U.getClearColor(),kt=U.getClearAlpha(),Jt=Ht.r,re=Ht.g,de=Ht.b;qt?(y[0]=Jt,y[1]=re,y[2]=de,y[3]=kt,T.clearBufferuiv(T.COLOR,0,y)):(v[0]=Jt,v[1]=re,v[2]=de,v[3]=kt,T.clearBufferiv(T.COLOR,0,v))}else K|=T.COLOR_BUFFER_BIT}k&&(K|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(K|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&T.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),U.dispose(),vt.dispose(),st.dispose(),gt.dispose(),Rt.dispose(),C.dispose(),ht.dispose(),F.dispose(),Lt.dispose(),Vt.dispose(),it.dispose(),It.dispose(),It.removeEventListener("sessionstart",Yh),It.removeEventListener("sessionend",$h),Di.stop()};function Kt(R){R.preventDefault(),hr("WebGLRenderer: Context Lost."),N=!0}function oe(){hr("WebGLRenderer: Context Restored."),N=!1;let R=Nt.autoReset,k=Et.enabled,ot=Et.autoUpdate,K=Et.needsUpdate,et=Et.type;ie(),Nt.autoReset=R,Et.enabled=k,Et.autoUpdate=ot,Et.needsUpdate=K,Et.type=et}function Bt(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let k=R.target;k.removeEventListener("dispose",ce),Pe(k)}function Pe(R){fn(R),Rt.remove(R)}function fn(R){let k=Rt.get(R).programs;k!==void 0&&(k.forEach(function(ot){it.releaseProgram(ot)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,ot,K,et,Ot){k===null&&(k=Pt);let qt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Ht=wp(R,k,ot,K,et);nt.setMaterial(K,qt);let kt=ot.index,Jt=1;if(K.wireframe===!0){if(kt=F.getWireframeAttribute(ot),kt===void 0)return;Jt=2}let re=ot.drawRange,de=ot.attributes.position,Yt=re.start*Jt,pe=(re.start+re.count)*Jt;Ot!==null&&(Yt=Math.max(Yt,Ot.start*Jt),pe=Math.min(pe,(Ot.start+Ot.count)*Jt)),kt!==null?(Yt=Math.max(Yt,0),pe=Math.min(pe,kt.count)):de!=null&&(Yt=Math.max(Yt,0),pe=Math.min(pe,de.count));let Ue=pe-Yt;if(Ue<0||Ue===1/0)return;Lt.setup(et,K,Ht,ot,kt);let Re,Se=j;if(kt!==null&&(Re=b.get(kt),Se=At,Se.setIndex(Re)),et.isMesh)K.wireframe===!0?(nt.setLineWidth(K.wireframeLinewidth*H()),Se.setMode(T.LINES)):Se.setMode(T.TRIANGLES);else if(et.isLine){let je=K.linewidth;je===void 0&&(je=1),nt.setLineWidth(je*H()),et.isLineSegments?Se.setMode(T.LINES):et.isLineLoop?Se.setMode(T.LINE_LOOP):Se.setMode(T.LINE_STRIP)}else et.isPoints?Se.setMode(T.POINTS):et.isSprite&&Se.setMode(T.TRIANGLES);if(et.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))Se.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let je=et._multiDrawStarts,$t=et._multiDrawCounts,rn=et._multiDrawCount,Me=kt?b.get(kt).bytesPerElement:1,Ni=Rt.get(K).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Ni.setValue(T,"_gl_DrawID",Qe),Se.render(je[Qe]/Me,$t[Qe])}else if(et.isInstancedMesh)Se.renderInstances(Yt,Ue,et.count);else if(ot.isInstancedBufferGeometry){let je=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,$t=Math.min(ot.instanceCount,je);Se.renderInstances(Yt,Ue,$t)}else Se.render(Yt,Ue)};function Ws(R,k,ot,K){B!==null&&R.isNodeMaterial&&B.setObject(K,R),I===!0&&Q.setState(R,ot,!1),R.transparent===!0&&R.side===Ee&&R.forceSinglePass===!1?(R.side=ke,R.needsUpdate=!0,Xs(R,k,K),R.side=Ri,R.needsUpdate=!0,Xs(R,k,K),R.side=Ee):Xs(R,k,K)}this.compile=function(R,k,ot=null){ot===null&&(ot=R),B!==null&&B.renderStart(R,k,ot),S=st.get(ot),S.init(k),w.push(S),ot.traverseVisible(function(et){et.isLight&&et.layers.test(k.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),R!==ot&&R.traverseVisible(function(et){et.isLight&&et.layers.test(k.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),V=this.localClippingEnabled,I=Q.init(this.clippingPlanes,V),I===!0&&Q.setGlobalState(this.clippingPlanes,k),B!==null&&Et.render(S.state.shadowsArray,ot,k);let K=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ot=et.material;if(Ot)if(Array.isArray(Ot))for(let qt=0;qt<Ot.length;qt++){let Ht=Ot[qt];Ws(Ht,ot,k,et),K.add(Ht)}else Ws(Ot,ot,k,et),K.add(Ot)}),S=w.pop(),B!==null&&B.renderEnd(),K},this.compileAsync=function(R,k,ot=null){let K=this.compile(R,k,ot);return new Promise(et=>{function Ot(){if(K.forEach(function(qt){let kt=Rt.get(qt).currentProgram;(kt===void 0||kt.isReady())&&K.delete(qt)}),K.size===0){et(R);return}setTimeout(Ot,10)}Z.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let ts=null;function ao(R){ts&&ts(R)}function Yh(){Di.stop()}function $h(){Di.start()}let Di=new td;Di.setAnimationLoop(ao),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ts=R,It.setAnimationLoop(R),R===null?Di.stop():Di.start()},It.addEventListener("sessionstart",Yh),It.addEventListener("sessionend",$h),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(R,k);let ot=It.enabled===!0&&It.isPresenting===!0,K=D!==null&&(xt===null||ot)&&D.begin(P,xt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(k),k=It.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,k,xt),S=st.get(R,w.length),S.init(k),S.state.textureUnits=gt.getTextureUnits(),w.push(S),W.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?wt.setFromArrayCamera(k):ct.setFromProjectionMatrix(W,An,k.reversedDepth),V=this.localClippingEnabled,I=Q.init(this.clippingPlanes,V),E=vt.get(R,_.length),E.init(),_.push(E),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let qt=P.xr.getDepthSensingMesh();qt!==null&&sc(qt,k,-1/0,P.sortObjects)}sc(R,k,0,P.sortObjects),E.finish(),B!==null&&B.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(St,Gt),G=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,G&&U.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),I===!0&&Q.beginShadows();let et=S.state.shadowsArray;if(Et.render(et,R,k),I===!0&&Q.endShadows(),(K&&D.hasRenderPass())===!1){let qt=E.opaque,Ht=E.transmissive;if(S.setupLights(),k.isArrayCamera){let kt=k.cameras;if(Ht.length>0)for(let Jt=0,re=kt.length;Jt<re;Jt++){let de=kt[Jt];Jh(qt,Ht,R,de)}G&&U.render(R);for(let Jt=0,re=kt.length;Jt<re;Jt++){let de=kt[Jt];Zh(E,R,de,de.viewport)}}else Ht.length>0&&Jh(qt,Ht,R,k),G&&U.render(R),Zh(E,R,k)}xt!==null&&q===0&&(gt.updateMultisampleRenderTarget(xt),gt.updateRenderTargetMipmap(xt)),K&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,k),Lt.resetDefaultState(),tt=-1,at=null,w.pop(),w.length>0?(S=w[w.length-1],gt.setTextureUnits(S.state.textureUnits),I===!0&&Q.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,B!==null&&B.renderEnd()};function sc(R,k,ot,K){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let qt=k.isArrayCamera?wt:ct;if(!R.frustumCulled||R.intersectsFrustum(qt)){K&&rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);let Ht=ht.update(R),kt=R.material;kt.visible&&E.push(R,Ht,kt,ot,rt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let qt=k.isArrayCamera?wt:ct;if(!R.frustumCulled||R.intersectsFrustum(qt)){let Ht=ht.update(R),kt=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),rt.copy(R.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),rt.copy(Ht.boundingSphere.center)),rt.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(kt)){let Jt=Ht.groups;for(let re=0,de=Jt.length;re<de;re++){let Yt=Jt[re],pe=kt[Yt.materialIndex];pe&&pe.visible&&E.push(R,Ht,pe,ot,rt.z,Yt,k)}}else kt.visible&&E.push(R,Ht,kt,ot,rt.z,null,k)}}}let Ot=R.children;for(let qt=0,Ht=Ot.length;qt<Ht;qt++)sc(Ot[qt],k,ot,K)}function Zh(R,k,ot,K){let{opaque:et,transmissive:Ot,transparent:qt}=R;S.setupLightsView(ot),I===!0&&Q.setGlobalState(P.clippingPlanes,ot),K&&nt.viewport(dt.copy(K)),et.length>0&&lo(et,k,ot),Ot.length>0&&lo(Ot,k,ot),qt.length>0&&lo(qt,k,ot),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Jh(R,k,ot,K){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let Yt=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new mn(1,1,{generateMipmaps:!0,type:Yt?kn:un,minFilter:ui,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Ot=S.state.transmissionRenderTarget[K.id],qt=K.viewport||dt;Ot.setSize(qt.z*P.transmissionResolutionScale,qt.w*P.transmissionResolutionScale);let Ht=P.getRenderTarget(),kt=P.getActiveCubeFace(),Jt=P.getActiveMipmapLevel();P.setRenderTarget(Ot),P.getClearColor(z),lt=P.getClearAlpha(),lt<1&&P.setClearColor(16777215,.5),P.clear(),G&&U.render(ot);let re=P.toneMapping;P.toneMapping=$n;let de=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),I===!0&&Q.setGlobalState(P.clippingPlanes,K),lo(R,ot,K),gt.updateMultisampleRenderTarget(Ot),gt.updateRenderTargetMipmap(Ot),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let pe=0,Ue=k.length;pe<Ue;pe++){let Re=k[pe],{object:Se,geometry:je,material:$t,group:rn}=Re;if($t.side===Ee&&Se.layers.test(K.layers)){let Me=$t.side;$t.side=ke,$t.needsUpdate=!0,Kh(Se,ot,K,je,$t,rn),$t.side=Me,$t.needsUpdate=!0,Yt=!0}}Yt===!0&&(gt.updateMultisampleRenderTarget(Ot),gt.updateRenderTargetMipmap(Ot))}P.setRenderTarget(Ht,kt,Jt),P.setClearColor(z,lt),de!==void 0&&(K.viewport=de),P.toneMapping=re}function lo(R,k,ot){let K=k.isScene===!0?k.overrideMaterial:null;for(let et=0,Ot=R.length;et<Ot;et++){let qt=R[et],{object:Ht,geometry:kt,group:Jt}=qt,re=qt.material;re.allowOverride===!0&&K!==null&&(re=K),Ht.layers.test(ot.layers)&&Kh(Ht,k,ot,kt,re,Jt)}}function Kh(R,k,ot,K,et,Ot){B!==null&&et.isNodeMaterial&&B.setObject(R,et),R.onBeforeRender(P,k,ot,K,et,Ot),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(P,k,ot,K,R,Ot),et.transparent===!0&&et.side===Ee&&et.forceSinglePass===!1?(et.side=ke,et.needsUpdate=!0,P.renderBufferDirect(ot,k,K,et,R,Ot),et.side=Ri,et.needsUpdate=!0,P.renderBufferDirect(ot,k,K,et,R,Ot),et.side=Ee):P.renderBufferDirect(ot,k,K,et,R,Ot),R.onAfterRender(P,k,ot,K,et,Ot)}function jh(R){let k=0;for(let ot of R)ot.texture!==null&&k++;return k}function Xs(R,k,ot){k.isScene!==!0&&(k=Pt);let K=Rt.get(R),et=S.state.lights,Ot=S.state.shadowsArray,qt=et.state.version,Ht=it.getParameters(R,et.state,Ot,k,ot,S.state.lightProbeGridArray),kt=it.getProgramCacheKey(Ht),Jt=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let re=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=C.get(R.envMap||K.environment,re),K.envMapRotation=K.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",ce),Jt=new Map,K.programs=Jt,K.programVariants=new Map);let de=Jt.get(kt);if(de!==void 0){if(K.currentProgram===de&&K.lightsStateVersion===qt)return tu(R,Ht),de}else Ht.uniforms=it.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ot,Ht),R.onBeforeCompile(Ht,P),de=it.acquireProgram(Ht,kt),Jt.set(kt,de),K.uniforms=Ht.uniforms;let Yt=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Yt.clippingPlanes=Q.uniform),tu(R,Ht),K.needsLights=Rp(R),K.lightsStateVersion=qt,K.needsLights&&(Yt.ambientLightColor.value=et.state.ambient,Yt.lightProbe.value=et.state.probe,Yt.sunLights.value=et.state.sun,Yt.sunLightShadows.value=et.state.sunShadow,Yt.directionalLights.value=et.state.directional,Yt.directionalLightShadows.value=et.state.directionalShadow,Yt.spotLights.value=et.state.spot,Yt.spotLightShadows.value=et.state.spotShadow,Yt.rectAreaLights.value=et.state.rectArea,Yt.ltc_1.value=et.state.rectAreaLTC1,Yt.ltc_2.value=et.state.rectAreaLTC2,Yt.pointLights.value=et.state.point,Yt.pointLightShadows.value=et.state.pointShadow,Yt.hemisphereLights.value=et.state.hemi,Yt.sunShadowMatrix.value=et.state.sunShadowMatrix,Yt.sunShadowCascade.value=et.state.sunShadowCascade,Yt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Yt.spotLightMatrix.value=et.state.spotLightMatrix,Yt.spotLightMap.value=et.state.spotLightMap,Yt.pointShadowMatrix.value=et.state.pointShadowMatrix),K.numLightProbeGrids=jh(S.state.lightProbeGridArray),K.currentProgram=de,K.uniformsList=null,de}function Sp(R,k,ot,K,et){let Ot=Rt.get(R),qt=Ot.currentProgram.id+","+K+","+et,Ht=Ot.programVariants.get(qt);return Ht===void 0?(Ht=Xs(R,k,ot),Ot.programVariants.set(qt,Ht)):(Ot.currentProgram=Ht,Ot.uniformsList=null,Ot.outputColorSpace=K,Ot.toneMapping=et),Ht}function Qh(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Hs.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function tu(R,k){let ot=Rt.get(R);ot.outputColorSpace=k.outputColorSpace,ot.batching=k.batching,ot.batchingColor=k.batchingColor,ot.instancing=k.instancing,ot.instancingColor=k.instancingColor,ot.instancingMorph=k.instancingMorph,ot.skinning=k.skinning,ot.morphTargets=k.morphTargets,ot.morphNormals=k.morphNormals,ot.morphColors=k.morphColors,ot.morphTargetsCount=k.morphTargetsCount,ot.numClippingPlanes=k.numClippingPlanes,ot.numIntersection=k.numClipIntersection,ot.vertexAlphas=k.vertexAlphas,ot.vertexTangents=k.vertexTangents,ot.toneMapping=k.toneMapping}function wp(R,k,ot,K,et){k.isScene!==!0&&(k=Pt),gt.resetTextureUnits();let Ot=k.fog,qt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Ht=xt===null?P.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:me.workingColorSpace,kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Jt=C.get(K.envMap||qt,kt),re=K.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,de=!!ot.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Yt=!!ot.morphAttributes.position,pe=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color,Re=$n;K.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Re=P.toneMapping);let Se=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,je=Se!==void 0?Se.length:0,$t=Rt.get(K),rn=S.state.lights;if(I===!0&&(V===!0||R!==at)){let Ie=R===at&&K.id===tt;Q.setState(K,R,Ie)}let Me=!1,Ni=!1;K.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==rn.state.version||et.isBatchedMesh&&$t.batching===!1||!et.isBatchedMesh&&$t.batching===!0||et.isBatchedMesh&&$t.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&$t.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&$t.instancing===!1||!et.isInstancedMesh&&$t.instancing===!0||et.isSkinnedMesh&&$t.skinning===!1||!et.isSkinnedMesh&&$t.skinning===!0||et.isInstancedMesh&&$t.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&$t.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&$t.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&$t.instancingMorph===!1&&et.morphTexture!==null||$t.envMap!==Jt||K.fog===!0&&$t.fog!==Ot||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Q.numPlanes||$t.numIntersection!==Q.numIntersection)||$t.vertexAlphas!==re||$t.vertexTangents!==de||$t.morphTargets!==Yt||$t.morphNormals!==pe||$t.morphColors!==Ue||$t.morphTargetsCount!==je||$t.numLightProbeGrids!==jh(S.state.lightProbeGridArray)?Me=!0:($t.outputColorSpace!==Ht||$t.toneMapping!==Re)&&(Ni=!0):(Me=!0,$t.__version=K.version);let Qe=$t.currentProgram;(Me===!0||Ni===!0)&&(Qe=Ni===!0?Sp(K,k,et,Ht,Re):Xs(K,k,et),B&&K.isNodeMaterial&&B.onUpdateProgram(K,Qe,$t));let co=!1,mi=!1,Ui=!1,ye=Qe.getUniforms(),Ze=$t.uniforms;if(nt.useProgram(Qe.program)&&(co=!0,mi=!0,Ui=!0),K.id!==tt&&(tt=K.id,mi=!0),co||at!==R){nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(T,"projectionMatrix",R.projectionMatrix),ye.setValue(T,"viewMatrix",R.matrixWorldInverse);let qe=ye.map.cameraPosition;qe!==void 0&&qe.setValue(T,$.setFromMatrixPosition(R.matrixWorld)),Mt.logarithmicDepthBuffer&&ye.setValue(T,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ye.setValue(T,"isOrthographic",R.isOrthographicCamera===!0),at!==R&&(at=R,mi=!0,Ui=!0)}if($t.needsLights&&(rn.state.sunShadowMap.length>0&&ye.setValue(T,"sunShadowMap",rn.state.sunShadowMap,gt),rn.state.directionalShadowMap.length>0&&ye.setValue(T,"directionalShadowMap",rn.state.directionalShadowMap,gt),rn.state.spotShadowMap.length>0&&ye.setValue(T,"spotShadowMap",rn.state.spotShadowMap,gt),rn.state.pointShadowMap.length>0&&ye.setValue(T,"pointShadowMap",rn.state.pointShadowMap,gt)),et.isSkinnedMesh){ye.setOptional(T,et,"bindMatrix"),ye.setOptional(T,et,"bindMatrixInverse");let Ie=et.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ye.setValue(T,"boneTexture",Ie.boneTexture,gt))}et.isBatchedMesh&&(ye.setOptional(T,et,"batchingTexture"),ye.setValue(T,"batchingTexture",et._matricesTexture,gt),ye.setOptional(T,et,"batchingIdTexture"),ye.setValue(T,"batchingIdTexture",et._indirectTexture,gt),ye.setOptional(T,et,"batchingColorTexture"),et._colorsTexture!==null&&ye.setValue(T,"batchingColorTexture",et._colorsTexture,gt));let Nn=ot.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ut.update(et,ot,Qe),(mi||$t.receiveShadow!==et.receiveShadow)&&($t.receiveShadow=et.receiveShadow,ye.setValue(T,"receiveShadow",et.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(Ze.envMapIntensity.value=k.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=v_()),mi){if(ye.setValue(T,"toneMappingExposure",P.toneMappingExposure),$t.needsLights&&Tp(Ze,Ui),Ot&&K.fog===!0&&bt.refreshFogUniforms(Ze,Ot),bt.refreshMaterialUniforms(Ze,K,mt,yt,S.state.transmissionRenderTarget[R.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Ie=M,qe=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(Ie.textures[qe]=Qn.texture,Ie.min[qe]=Qn.boundingBox.min,Ie.max[qe]=Qn.boundingBox.max,Ie.resolution[qe]=Qn.resolution,qe++);for(let Qn in Ie)Ie[Qn].length=qe;Ze.probesSH.value=Ie.textures,Ze.probesMin.value=Ie.min,Ze.probesMax.value=Ie.max,Ze.probesResolution.value=Ie.resolution}Hs.upload(T,Qh($t),Ze,gt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hs.upload(T,Qh($t),Ze,gt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ye.setValue(T,"center",et.center),ye.setValue(T,"modelViewMatrix",et.modelViewMatrix),ye.setValue(T,"normalMatrix",et.normalMatrix),ye.setValue(T,"modelMatrix",et.matrixWorld),K.uniformsGroups!==void 0){let Ie=K.uniformsGroups;for(let qe=0,Qn=Ie.length;qe<Qn;qe++){let nu=Ie[qe];Vt.update(nu,Qe),Vt.bind(nu,Qe)}}return Qe}function Tp(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Rp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return xt},this.setRenderTargetTextures=function(R,k,ot){let K=Rt.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Rt.get(R.texture).__webglTexture=k,Rt.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ot,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let ot=Rt.get(R);ot.__webglFramebuffer=k,ot.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,ot=0){xt=R,J=k,q=ot;let K=null,et=!1,Ot=!1;if(R){let Ht=Rt.get(R);if(Ht.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(T.FRAMEBUFFER,Ht.__webglFramebuffer),dt.copy(R.viewport),Ut.copy(R.scissor),_t=R.scissorTest,nt.viewport(dt),nt.scissor(Ut),nt.setScissorTest(_t),tt=-1;return}else if(Ht.__webglFramebuffer===void 0)gt.setupRenderTarget(R);else if(Ht.__hasExternalTextures)gt.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let re=R.depthTexture;if(Ht.__boundDepthTexture!==re){if(re!==null&&Rt.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ot=!0);let Jt=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?K=Jt[k][ot]:K=Jt[k],et=!0):R.samples>0&&gt.useMultisampledRTT(R)===!1?K=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?K=Jt[ot]:K=Jt,dt.copy(R.viewport),Ut.copy(R.scissor),_t=R.scissorTest}else dt.copy(Ft).multiplyScalar(mt).floor(),Ut.copy(Wt).multiplyScalar(mt).floor(),_t=Xt;if(ot!==0&&(K=O),nt.bindFramebuffer(T.FRAMEBUFFER,K)&&nt.drawBuffers(R,K),nt.viewport(dt),nt.scissor(Ut),nt.setScissorTest(_t),et){let Ht=Rt.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ht.__webglTexture,ot)}else if(Ot){let Ht=k;for(let kt=0;kt<R.textures.length;kt++){let Jt=Rt.get(R.textures[kt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+kt,Jt.__webglTexture,ot,Ht)}}else if(R!==null&&ot!==0){let Ht=Rt.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ht.__webglTexture,ot)}tt=-1};function eu(R){let k=Rt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Mt.textureFormatReadable(R.format),k.__typeReadable=Mt.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,ot,K,et,Ot,qt,Ht=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qt!==void 0&&(kt=kt[qt],Array.isArray(kt)&&(kt=kt[0])),kt){nt.bindFramebuffer(T.FRAMEBUFFER,kt);try{let Jt=R.textures[Ht],re=Jt.format,de=Jt.type;R.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ht);let Yt=eu(Jt);if(Yt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-K&&ot>=0&&ot<=R.height-et&&T.readPixels(k,ot,K,et,Tt.convert(re),Tt.convert(de),Ot)}finally{let Jt=xt!==null?Rt.get(xt).__webglFramebuffer:null;nt.bindFramebuffer(T.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,k,ot,K,et,Ot,qt,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qt!==void 0&&(kt=kt[qt],Array.isArray(kt)&&(kt=kt[0])),kt)if(k>=0&&k<=R.width-K&&ot>=0&&ot<=R.height-et){nt.bindFramebuffer(T.FRAMEBUFFER,kt);let Jt=R.textures[Ht],re=Jt.format,de=Jt.type;R.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ht);let Yt=eu(Jt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,pe),T.bufferData(T.PIXEL_PACK_BUFFER,Ot.byteLength,T.STREAM_READ),T.readPixels(k,ot,K,et,Tt.convert(re),Tt.convert(de),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let Ue=xt!==null?Rt.get(xt).__webglFramebuffer:null;nt.bindFramebuffer(T.FRAMEBUFFER,Ue);let Re=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await _f(T,Re,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,pe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ot),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(pe),T.deleteSync(Re),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,ot=0){let K=Math.pow(2,-ot),et=Math.floor(R.image.width*K),Ot=Math.floor(R.image.height*K),qt=k!==null?k.x:0,Ht=k!==null?k.y:0;gt.setTexture2D(R,0),T.copyTexSubImage2D(T.TEXTURE_2D,ot,0,0,qt,Ht,et,Ot),nt.unbindTexture()},this.copyTextureToTexture=function(R,k,ot=null,K=null,et=0,Ot=0){let qt,Ht,kt,Jt,re,de,Yt,pe,Ue,Re=R.isCompressedTexture?R.mipmaps[Ot]:R.image;if(ot!==null)qt=ot.max.x-ot.min.x,Ht=ot.max.y-ot.min.y,kt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,re=ot.min.y,de=ot.isBox3?ot.min.z:0;else{let ye=Math.pow(2,-et);qt=Math.floor(Re.width*ye),Ht=Math.floor(Re.height*ye),R.isDataArrayTexture?kt=Re.depth:R.isData3DTexture?kt=Math.floor(Re.depth*ye):kt=1,Jt=0,re=0,de=0}K!==null?(Yt=K.x,pe=K.y,Ue=K.z):(Yt=0,pe=0,Ue=0);let Se=Tt.convert(k.format),je=Tt.convert(k.type),$t;k.isData3DTexture?(gt.setTexture3D(k,0),$t=T.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(gt.setTexture2DArray(k,0),$t=T.TEXTURE_2D_ARRAY):(gt.setTexture2D(k,0),$t=T.TEXTURE_2D),nt.activeTexture(T.TEXTURE0),nt.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,k.flipY),nt.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),nt.pixelStorei(T.UNPACK_ALIGNMENT,k.unpackAlignment);let rn=nt.getParameter(T.UNPACK_ROW_LENGTH),Me=nt.getParameter(T.UNPACK_IMAGE_HEIGHT),Ni=nt.getParameter(T.UNPACK_SKIP_PIXELS),Qe=nt.getParameter(T.UNPACK_SKIP_ROWS),co=nt.getParameter(T.UNPACK_SKIP_IMAGES);nt.pixelStorei(T.UNPACK_ROW_LENGTH,Re.width),nt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Re.height),nt.pixelStorei(T.UNPACK_SKIP_PIXELS,Jt),nt.pixelStorei(T.UNPACK_SKIP_ROWS,re),nt.pixelStorei(T.UNPACK_SKIP_IMAGES,de);let mi=R.isDataArrayTexture||R.isData3DTexture,Ui=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let ye=Rt.get(R),Ze=Rt.get(k),Nn=Rt.get(ye.__renderTarget),Ie=Rt.get(Ze.__renderTarget);nt.bindFramebuffer(T.READ_FRAMEBUFFER,Nn.__webglFramebuffer),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let qe=0;qe<kt;qe++)mi&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.get(R).__webglTexture,et,de+qe),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,Ot,Ue+qe)),T.blitFramebuffer(Jt,re,Jt+qt,re+Ht,Yt,pe,Yt+qt,pe+Ht,T.DEPTH_BUFFER_BIT,T.NEAREST);nt.bindFramebuffer(T.READ_FRAMEBUFFER,null),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Rt.has(R)){let ye=Rt.get(R),Ze=Rt.get(k);nt.bindFramebuffer(T.READ_FRAMEBUFFER,L),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Y);for(let Nn=0;Nn<kt;Nn++)mi?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.__webglTexture,et,de+Nn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ye.__webglTexture,et),Ui?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ze.__webglTexture,Ot,Ue+Nn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ze.__webglTexture,Ot),et!==0?T.blitFramebuffer(Jt,re,Jt+qt,re+Ht,Yt,pe,Yt+qt,pe+Ht,T.COLOR_BUFFER_BIT,T.NEAREST):Ui?T.copyTexSubImage3D($t,Ot,Yt,pe,Ue+Nn,Jt,re,qt,Ht):T.copyTexSubImage2D($t,Ot,Yt,pe,Jt,re,qt,Ht);nt.bindFramebuffer(T.READ_FRAMEBUFFER,null),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ui?R.isDataTexture||R.isData3DTexture?T.texSubImage3D($t,Ot,Yt,pe,Ue,qt,Ht,kt,Se,je,Re.data):k.isCompressedArrayTexture?T.compressedTexSubImage3D($t,Ot,Yt,pe,Ue,qt,Ht,kt,Se,Re.data):T.texSubImage3D($t,Ot,Yt,pe,Ue,qt,Ht,kt,Se,je,Re):R.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Ot,Yt,pe,qt,Ht,Se,je,Re.data):R.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Ot,Yt,pe,Re.width,Re.height,Se,Re.data):T.texSubImage2D(T.TEXTURE_2D,Ot,Yt,pe,qt,Ht,Se,je,Re);nt.pixelStorei(T.UNPACK_ROW_LENGTH,rn),nt.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Me),nt.pixelStorei(T.UNPACK_SKIP_PIXELS,Ni),nt.pixelStorei(T.UNPACK_SKIP_ROWS,Qe),nt.pixelStorei(T.UNPACK_SKIP_IMAGES,co),Ot===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&T.generateMipmap($t),nt.unbindTexture()},this.initRenderTarget=function(R){Rt.get(R).__webglFramebuffer===void 0&&gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?gt.setTextureCube(R,0):R.isData3DTexture?gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?gt.setTexture2DArray(R,0):gt.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){J=0,q=0,xt=null,nt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var E_=[{id:"fire",label:"\u2694\uFE0F",r:34,b:120,s:96,hold:!0},{id:"jump",label:"\u2912",r:150,b:40,s:76,hold:!0},{id:"aim",label:"\u{1F3AF}",r:150,b:140,s:64,hold:!0},{id:"weapon",label:"\u21C4",r:40,b:238,s:60},{id:"interact",label:"\u{1F388}",r:112,b:238,s:56},{id:"stone",label:"\u{1FAA8}",r:236,b:46,s:56},{id:"curveL",label:"\u21B6",r:236,b:116,s:52,hold:!0},{id:"curveR",label:"\u21B7",r:236,b:176,s:52,hold:!0},{id:"down",label:"\u2913",r:40,b:30,s:60,hold:!0}],Ml=class{constructor(){if(this.enabled="ontouchstart"in window||navigator.maxTouchPoints>0,this.held={},this.pressed=new Set,this.move={x:0,y:0},this.lookDX=0,this.lookDY=0,this.used=!1,!this.enabled)return;let t=document.createElement("div");t.id="touch",t.innerHTML=`
      <div class="tzone"></div>
      <div class="stick"><div class="knob"></div></div>
      <button class="tbtn tpause" data-id="pause">\u23F8</button>
      ${E_.map(i=>`<button class="tbtn" data-id="${i.id}" style="right:${i.r}px;bottom:${i.b}px;width:${i.s}px;height:${i.s}px;font-size:${Math.round(i.s*.42)}px">${i.label}</button>`).join("")}`,document.body.appendChild(t),this.root=t,this.stickEl=t.querySelector(".stick"),this.knob=t.querySelector(".knob");for(let i of t.querySelectorAll(".tbtn")){let r=i.dataset.id,o=l=>{l.preventDefault(),l.stopPropagation(),this.used=!0,this.held[r]=!0,this.pressed.add(r),i.classList.add("on");try{i.setPointerCapture(l.pointerId)}catch{}},a=l=>{l.preventDefault(),this.held[r]=!1,i.classList.remove("on")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("lostpointercapture",a)}let e=t.querySelector(".tzone");this.stickId=null,this.lookId=null,e.addEventListener("pointerdown",i=>{i.preventDefault(),this.used=!0,i.clientX<window.innerWidth*.45&&this.stickId===null?(this.stickId=i.pointerId,this.sx=i.clientX,this.sy=i.clientY,this.stickEl.style.left=`${i.clientX}px`,this.stickEl.style.top=`${i.clientY}px`,this.stickEl.classList.add("on"),this.knob.style.transform="translate(-50%,-50%)"):this.lookId===null&&(this.lookId=i.pointerId,this.lx=i.clientX,this.ly=i.clientY);try{e.setPointerCapture(i.pointerId)}catch{}}),e.addEventListener("pointermove",i=>{if(i.pointerId===this.stickId){let r=i.clientX-this.sx,o=i.clientY-this.sy,a=60,l=Math.hypot(r,o);l>a&&(r*=a/l,o*=a/l),this.move.x=r/a,this.move.y=-o/a,this.knob.style.transform=`translate(calc(-50% + ${r}px), calc(-50% + ${o}px))`}else i.pointerId===this.lookId&&(this.lookDX+=i.clientX-this.lx,this.lookDY+=i.clientY-this.ly,this.lx=i.clientX,this.ly=i.clientY)});let n=i=>{i.pointerId===this.stickId?(this.stickId=null,this.move.x=0,this.move.y=0,this.stickEl.classList.remove("on")):i.pointerId===this.lookId&&(this.lookId=null)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),this.setVisible(!1)}setVisible(t){this.root&&t!==this.visible&&(this.visible=t,this.root.style.display=t?"block":"none",t||(this.held={},this.move.x=0,this.move.y=0,this.stickId=null,this.lookId=null))}setContext({weapon:t,balloon:e}){if(!this.root)return;let n=`${t}|${e}`;if(n===this._ctx)return;this._ctx=n;let i=(l,c)=>{let f=this.root.querySelector(`[data-id="${l}"]`);f&&(f.style.display=c?"flex":"none")};i("stone",t==="sling"),i("curveL",!1),i("curveR",!1),i("aim",t!=="sword"&&t!=="cannon");let o=this.root.querySelector('[data-id="aim"]');o&&(o.textContent=t==="scythe"?"\u{1F680}":"\u{1F3AF}"),i("down",!!e);let a=this.root.querySelector('[data-id="fire"]');a.textContent=t==="hsniper"?"\u{1F52D}":t==="rpg"?"\u{1F9E8}":t==="giga"?"\u{1F531}":t==="fart"?"\u{1F4A8}":t==="ear"?"\u2734\uFE0F":t==="scythe"?"\u{1F319}":t==="blitz"?"\u{1F329}\uFE0F":t==="pistols"?"\u{1F4A0}":t==="cannon"?"\u{1F4A5}":t==="sword"?"\u2694\uFE0F":t==="sling"?"\u{1FA83}":t==="sniper"?"\u{1F3AF}":"\u26A1"}apply(t){if(!this.enabled||!this.visible)return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!1;let e=this.held,n=this.pressed;Math.abs(this.move.x)+Math.abs(this.move.y)>.05&&(t.moveX=this.move.x,t.moveY=this.move.y,Math.hypot(this.move.x,this.move.y)>.92&&(t.sprint=!0)),t.mouseLookX+=this.lookDX*.0042,t.mouseLookY+=this.lookDY*.0042,t.fire=t.fire||!!e.fire||n.has("fire"),t.aim=t.aim||!!e.aim||n.has("aim"),t.jump=t.jump||n.has("jump"),t.jumpHeld=t.jumpHeld||!!e.jump,t.ascend=t.ascend||!!e.jump,t.descend=t.descend||!!e.down,t.curveLeft=t.curveLeft||!!e.curveL,t.curveRight=t.curveRight||!!e.curveR,t.interact=t.interact||n.has("interact"),t.weaponSwitch=t.weaponSwitch||n.has("weapon"),t.stoneCycle=t.stoneCycle||n.has("stone"),t.pause=t.pause||n.has("pause");let i=n.size>0||this.lookDX||this.lookDY||this.move.x||this.move.y;return this.pressed.clear(),this.lookDX=0,this.lookDY=0,!!i}};var Nh=.18;function ud(s,t){let e=Math.hypot(s,t);if(e<Nh)return[0,0];let n=Math.min(1,(e-Nh)/(1-Nh))/e;return[s*n,t*n]}var vl=class{constructor(t){this.canvas=t,this.keys=new Set,this.keysPressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=new Set,this.mouseWheel=0,this.pointerLocked=!1,this.prevPad=[],this.padConnected=!1,this.padName="",this.state=this.blank(),this.lastDevice="keyboard",this.mouseSensitivity=.0025,this.touch=new Ml,window.addEventListener("keydown",e=>{this.keys.has(e.code)||this.keysPressed.add(e.code),this.keys.add(e.code),this.lastDevice="keyboard",["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons.clear()}),t.addEventListener("mousedown",e=>{this.mouseButtons.add(e.button),this.lastDevice="keyboard"}),window.addEventListener("mouseup",e=>this.mouseButtons.delete(e.button)),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.pointerLocked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("wheel",e=>{this.mouseWheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t})}requestPointerLock(){if(!this.pointerLocked&&this.canvas.requestPointerLock)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}releasePointerLock(){document.pointerLockElement&&document.exitPointerLock()}blank(){return{moveX:0,moveY:0,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,jump:!1,jumpHeld:!1,fire:!1,aim:!1,curveLeft:!1,curveRight:!1,curveReset:!1,curveWheel:0,interact:!1,sprint:!1,pause:!1,ascend:!1,descend:!1,menuUp:!1,menuDown:!1,menuLeft:!1,menuRight:!1,confirm:!1,back:!1,toggleMusic:!1,anyKey:!1,weaponSwitch:!1,weapon1:!1,weapon2:!1,weapon3:!1,weapon4:!1,weapon5:!1,weapon6:!1,weapon7:!1,weapon8:!1,weapon9:!1,weapon0:!1,weaponHS:!1,weaponRPG:!1,stoneCycle:!1,wheel:!1,wheelX:0,wheelY:0}}getPad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}rumble(t=.5,e=.5,n=120){let i=this.getPad();if(!(!i||!i.vibrationActuator))try{i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:t,weakMagnitude:e})}catch{}}update(){let t=this.blank(),e=this.keys,n=this.keysPressed;t.moveX=(e.has("KeyD")?1:0)-(e.has("KeyA")?1:0),t.moveY=(e.has("KeyW")?1:0)-(e.has("KeyS")?1:0),t.lookX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0),t.lookY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0),t.jump=n.has("Space"),t.jumpHeld=e.has("Space"),t.fire=this.mouseButtons.has(0)||e.has("KeyJ"),t.aim=this.mouseButtons.has(2)||e.has("KeyK"),t.curveLeft=e.has("KeyQ"),t.curveRight=e.has("KeyE"),t.curveReset=n.has("KeyR"),t.curveWheel=this.mouseWheel,t.interact=n.has("KeyF"),t.sprint=e.has("ShiftLeft")||e.has("ShiftRight"),t.pause=n.has("Escape")||n.has("KeyP"),t.ascend=e.has("Space"),t.descend=e.has("KeyC")||e.has("ControlLeft"),t.menuUp=n.has("ArrowUp")||n.has("KeyW"),t.menuDown=n.has("ArrowDown")||n.has("KeyS"),t.menuLeft=n.has("ArrowLeft")||n.has("KeyA"),t.menuRight=n.has("ArrowRight")||n.has("KeyD"),t.confirm=n.has("Enter")||n.has("Space"),t.back=n.has("Escape")||n.has("Backspace"),t.toggleMusic=n.has("KeyM"),t.weaponSwitch=n.has("Tab")||this.pointerLocked&&this.mouseWheel!==0,t.weapon1=n.has("Digit1"),t.weapon2=n.has("Digit2"),t.weapon3=n.has("Digit3"),t.weapon4=n.has("Digit4"),t.weapon5=n.has("Digit5"),t.weapon6=n.has("Digit6"),t.weapon7=n.has("Digit7"),t.weapon8=n.has("Digit8"),t.weapon9=n.has("Digit9"),t.weapon0=n.has("Digit0"),t.weaponHS=n.has("Minus")||n.has("KeyZ"),t.weaponRPG=n.has("Equal")||n.has("KeyX"),t.wheel=e.has("KeyV"),t.wheelX=(e.has("ArrowRight")?1:0)-(e.has("ArrowLeft")?1:0)+this.mouseDX*.05,t.wheelY=(e.has("ArrowDown")?1:0)-(e.has("ArrowUp")?1:0)+this.mouseDY*.05,t.anyKey=n.size>0,t.mouseLookX=this.mouseDX*this.mouseSensitivity,t.mouseLookY=this.mouseDY*this.mouseSensitivity,this.touch.apply(t)&&(this.lastDevice="touch",document.body.classList.add("touchmode"));let i=this.getPad();if(this.padConnected=!!i,i){this.padName=i.id;let r=E=>!!(i.buttons[E]&&(i.buttons[E].pressed||i.buttons[E].value>.5)),o=this.prevPad,a=E=>r(E)&&!o[E],[l,c]=ud(i.axes[0]||0,i.axes[1]||0),[f,d]=ud(i.axes[2]||0,i.axes[3]||0),h=!1;for(let E=0;E<i.buttons.length;E++)a(E)&&(h=!0);(h||Math.abs(l)+Math.abs(c)+Math.abs(f)+Math.abs(d)>.3)&&(this.lastDevice="gamepad"),Math.abs(l)>Math.abs(t.moveX)&&(t.moveX=l),Math.abs(c)>Math.abs(t.moveY)&&(t.moveY=-c);let u=E=>Math.sign(E)*Math.pow(Math.abs(E),1.6);Math.abs(f)>0&&(t.lookX=u(f)),Math.abs(d)>0&&(t.lookY=u(d)),t.jump=t.jump||a(0),t.jumpHeld=t.jumpHeld||r(0),t.ascend=t.ascend||r(0),t.descend=t.descend||r(1),t.fire=t.fire||r(7),t.aim=t.aim||r(6),t.curveLeft=t.curveLeft||r(4)||r(14),t.curveRight=t.curveRight||r(5)||r(15),t.curveReset=t.curveReset||a(11),t.wheel=t.wheel||r(13),r(13)&&(t.wheelX=i.axes[2]||0,t.wheelY=i.axes[3]||0),t.interact=t.interact||a(3),t.sprint=t.sprint||r(10)||r(2),t.pause=t.pause||a(9),t.toggleMusic=t.toggleMusic||a(8),t.weaponSwitch=t.weaponSwitch||a(12);let p=performance.now(),x=i.axes[1]||0,m=i.axes[0]||0;this._stickT||(this._stickT=0);let g=a(12),y=a(13),v=a(14),M=a(15);Math.abs(x)>.6||Math.abs(m)>.6?p>this._stickT&&(x<-.6?g=!0:x>.6?y=!0:m<-.6?v=!0:m>.6&&(M=!0),this._stickT=p+220):this._stickT=0,t.menuUp=t.menuUp||g,t.menuDown=t.menuDown||y,t.menuLeft=t.menuLeft||v,t.menuRight=t.menuRight||M,t.confirm=t.confirm||a(0),t.back=t.back||a(1),t.anyKey=t.anyKey||h,this.prevPad=i.buttons.map((E,S)=>r(S))}else this.prevPad=[];return this.keysPressed.clear(),this.mouseDX=0,this.mouseDY=0,this.mouseWheel=0,this.state=t,t}};var El=class{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.musicOn=!0,this.musicTimer=null,this.stretchOsc=null,this.blower=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicOn?.22:0,this.musicGain.connect(this.master);let e=this.ctx.sampleRate*1.5;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.startMusic()}get t(){return this.ctx?this.ctx.currentTime:0}tone(t,e,n="sine",i=.3,r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,a),r&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(this.sfx),l.start(a),l.stop(a+e+.02)}noiseBurst(t,e=.3,n=2e3,i="bandpass",r=null,o=0){if(!this.ctx)return;let a=this.t+o,l=this.ctx.createBufferSource();l.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(n,a),r&&c.frequency.exponentialRampToValueAtTime(r,a+t),c.Q.value=1.2;let f=this.ctx.createGain();f.gain.setValueAtTime(e,a),f.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(f),f.connect(this.sfx),l.start(a,Math.random()*.5),l.stop(a+t+.02)}att(t){return Math.max(.05,Math.min(1,18/(t+6)))}zap(t){if(this.ctx)if(t==="ear")this.tone(900,.09,"sawtooth",.16,2400),this.noiseBurst(.06,.12,6e3);else if(t==="blitz")this.tone(1400,.16,"sawtooth",.22,120),this.tone(2600,.08,"square",.08,400),this.noiseBurst(.12,.18,5e3);else{let e=this.t;if(this._zapT&&e-this._zapT<.028)return;this._zapT=e,this.tone(2200+Math.random()*600,.045,"square",.07,900)}}fart(t=0){if(!this.ctx)return;let e=this.att(t),n=this.t,i=.3+Math.random()*.35,r=this.ctx.createOscillator();r.type="sawtooth";let o=65+Math.random()*55;r.frequency.setValueAtTime(o*1.5,n),r.frequency.exponentialRampToValueAtTime(o*.7,n+i);let a=this.ctx.createOscillator();a.frequency.value=16+Math.random()*16;let l=this.ctx.createGain();l.gain.value=o*.4,a.connect(l),l.connect(r.frequency);let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=650,c.Q.value=5;let f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.5*e,n+.02),f.gain.setValueAtTime(.45*e,n+i*.7),f.gain.exponentialRampToValueAtTime(1e-4,n+i),r.connect(c),c.connect(f),f.connect(this.sfx),r.start(n),a.start(n),r.stop(n+i+.05),a.stop(n+i+.05),this.noiseBurst(i*.8,.1*e,320,"lowpass")}boom(t=0){let e=this.att(t);this.noiseBurst(.9,.6*e,260,"lowpass",60),this.tone(90,.6,"sine",.5*e,30),this.noiseBurst(.25,.25*e,3e3,"bandpass",800)}rocket(){this.noiseBurst(.35,.25,900,"bandpass",2500),this.tone(300,.25,"sawtooth",.08,700)}sniperShot(){this.tone(1800,.12,"square",.12,300),this.noiseBurst(.25,.35,2500,"bandpass",600)}giga(){this.ctx&&(this._gigaT&&this.t-this._gigaT<.05||(this._gigaT=this.t,this.tone(3200+Math.random()*800,.06,"square",.05,2600),this.tone(110,.07,"sawtooth",.08,90)))}shoot(t){this.tone(180+t*200,.18,"triangle",.35,60),this.noiseBurst(.08,.2,3e3)}jump(){this.tone(300,.18,"sine",.25,620)}boing(){this.tone(160,.45,"sine",.4,900),this.tone(240,.3,"triangle",.15,1200,.05)}land(){this.noiseBurst(.06,.12,400,"lowpass")}squeak(t=0){let e=this.att(t);this.tone(900+Math.random()*300,.12,"square",.12*e,1500),this.tone(700,.15,"sine",.2*e,400,.05)}hiss(t=0){this.noiseBurst(.5,.12*this.att(t),6e3,"highpass")}pop(t=0){let e=this.att(t);this.noiseBurst(.18,.7*e,1200,"lowpass",200),this.tone(120,.25,"sine",.6*e,40),[784,988,1175,1568].forEach((n,i)=>this.tone(n,.18,"triangle",.12*e,null,.06+i*.05))}thud(t=0){this.noiseBurst(.07,.2*this.att(t),700,"lowpass")}splash(t=0){this.noiseBurst(.35,.3*this.att(t),1500,"bandpass",400)}hurt(){this.tone(500,.25,"square",.12,250),this.noiseBurst(.3,.15,5e3,"highpass")}enemyShoot(t){this.tone(260,.14,"triangle",.18*this.att(t),120)}pickup(){[523,659,784,1047].forEach((t,e)=>this.tone(t,.15,"triangle",.2,null,e*.06))}win(){[523,659,784,1047,784,1047,1319].forEach((t,e)=>this.tone(t,.25,"triangle",.25,null,e*.12))}lose(){this.noiseBurst(1.2,.3,4e3,"bandpass",300),this.tone(400,1.2,"sawtooth",.08,80)}click(){this.tone(660,.05,"square",.08)}burner(){this.noiseBurst(.4,.25,500,"lowpass",900)}stretch(t){if(this.ctx){if(t<=0){this.stretchOsc&&(this.stretchG.gain.setTargetAtTime(0,this.t,.02),this.stretchOsc.stop(this.t+.1),this.stretchOsc=null);return}if(!this.stretchOsc){this.stretchOsc=this.ctx.createOscillator(),this.stretchOsc.type="sawtooth",this.stretchG=this.ctx.createGain(),this.stretchG.gain.value=0;let e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=900,this.stretchOsc.connect(e),e.connect(this.stretchG),this.stretchG.connect(this.sfx),this.stretchOsc.start()}this.stretchOsc.frequency.setTargetAtTime(70+t*160,this.t,.03),this.stretchG.gain.setTargetAtTime(.03+t*.04,this.t,.03)}}blowerSound(t,e=1){if(this.ctx){if(!this.blower){let n=this.ctx.createBufferSource();n.buffer=this.noise,n.loop=!0;let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=900,i.Q.value=.6;let r=this.ctx.createGain();r.gain.value=0,n.connect(i),i.connect(r),r.connect(this.sfx),n.start(),this.blower={src:n,f:i,g:r}}this.blower.g.gain.setTargetAtTime(t?.12*e:0,this.t,.1),this.blower.f.frequency.setTargetAtTime(600+e*900,this.t,.1)}}setMusic(t){this.musicOn=t,this.musicGain&&this.musicGain.gain.setTargetAtTime(t?.22:0,this.t,.2)}startMusic(){if(!this.ctx)return;let e=60/128/2,n=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],i=[72,74,76,79,76,74,72,-1,71,72,74,79,74,71,67,-1,69,71,72,76,72,71,69,-1,65,67,69,72,74,72,69,67,76,76,79,76,74,72,74,-1,74,74,79,74,71,67,71,-1,72,72,76,72,69,72,76,81,77,76,74,72,69,67,65,-1],r=f=>440*Math.pow(2,(f-69)/12),o=this.ctx.currentTime+.1,a=0,l=(f,d,h,u,p)=>{let x=this.ctx.createOscillator(),m=this.ctx.createGain();x.type=u,x.frequency.value=f,m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(p,d+.015),m.gain.exponentialRampToValueAtTime(1e-4,d+h),x.connect(m),m.connect(this.musicGain),x.start(d),x.stop(d+h+.05)},c=()=>{for(;o<this.ctx.currentTime+.3;){let f=Math.floor(a/8)%4,d=n[f],h=a%8;(h===0||h===4)&&l(r(d[0]-24),o,e*1.8,"triangle",.5),h%2===1&&d.forEach(x=>l(r(x),o,e*.6,"square",.04));let u=a%64;if(Math.floor(a/64)%3!==2&&i[u]>0&&l(r(i[u]),o,e*.9,"triangle",.22),h%2===0){let x=this.ctx.createBufferSource();x.buffer=this.noise;let m=this.ctx.createBiquadFilter();m.type="highpass",m.frequency.value=7e3;let g=this.ctx.createGain();g.gain.setValueAtTime(.08,o),g.gain.exponentialRampToValueAtTime(1e-4,o+.04),x.connect(m),m.connect(g),g.connect(this.musicGain),x.start(o,Math.random()),x.stop(o+.05)}o+=e,a++}};this.musicTimer=setInterval(c,100)}};var En=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.color=[1,1,1]}setColor(t){if(t instanceof Dt)this.color=[t.r,t.g,t.b];else if(Array.isArray(t))this.color=t;else{let e=new Dt(t);this.color=[e.r,e.g,e.b]}return this}tri(t,e,n,i,r,o,a=!1){a&&([e,n]=[n,e],[r,o]=[o,r]);let l=e[0]-t[0],c=e[1]-t[1],f=e[2]-t[2],d=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],p=c*u-f*h,x=f*d-l*u,m=l*h-c*d,g=Math.hypot(p,x,m)||1;p/=g,x/=g,m/=g;for(let[y,v]of[[t,i],[e,r],[n,o]])this.p.push(y[0],y[1],y[2]),this.n.push(p,x,m),this.uv.push(v[0],v[1]),this.c.push(this.color[0],this.color[1],this.color[2])}quad(t,e,n,i,r=[0,0],o=[1,0],a=[1,1],l=[0,1],c=!1){this.tri(t,e,n,r,o,a,c),this.tri(t,n,i,r,a,l,c)}box(t,e,n,i,r,o,a={}){let l=a.su||1,c=a.sv||l,f=a.vOff||0,d=a.suz||l,h=a.ux0??0,u=a.uz0??0,p=a.faces||"nsewtb",x=(e-f)/c,m=(r-f)/c,g=(t-h)/l,y=(i-h)/l,v=(n-u)/d,M=(o-u)/d;p.includes("s")&&this.quad([t,e,o],[i,e,o],[i,r,o],[t,r,o],[g,x],[y,x],[y,m],[g,m]),p.includes("n")&&this.quad([i,e,n],[t,e,n],[t,r,n],[i,r,n],[-y,x],[-g,x],[-g,m],[-y,m]),p.includes("e")&&this.quad([i,e,o],[i,e,n],[i,r,n],[i,r,o],[-M,x],[-v,x],[-v,m],[-M,m]),p.includes("w")&&this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],[v,x],[M,x],[M,m],[v,m]),p.includes("t")&&this.quad([t,r,o],[i,r,o],[i,r,n],[t,r,n],[g,-M],[y,-M],[y,-v],[g,-v]),p.includes("b")&&this.quad([t,e,n],[i,e,n],[i,e,o],[t,e,o],[g,v],[y,v],[y,M],[g,M])}gableRoof(t,e,n,i,r,o,a="z",l=.6,c=2){if(a==="z"){let g=(e+i)/2,y=(i-e)/2,v=r+y*o,M=r-l*o,E=Math.hypot(y+l,v-M)/c,S=t-l,_=n+l;return this.quad([S,M,i+l],[_,M,i+l],[_,v,g],[S,v,g],[S/c,0],[_/c,0],[_/c,E],[S/c,E]),this.quad([_,M,e-l],[S,M,e-l],[S,v,g],[_,v,g],[-_/c,0],[-S/c,0],[-S/c,E],[-_/c,E]),this.quad([S,M,i+l],[S,r,i],[_,r,i],[_,M,i+l],[0,0],[0,.2],[1,.2],[1,0]),this.quad([_,M,e-l],[_,r,e],[S,r,e],[S,M,e-l],[0,0],[0,.2],[1,.2],[1,0]),v}let f=(t+n)/2,d=(n-t)/2,h=r+d*o,u=r-l*o,p=Math.hypot(d+l,h-u)/c,x=e-l,m=i+l;return this.quad([n+l,u,m],[n+l,u,x],[f,h,x],[f,h,m],[-m/c,0],[-x/c,0],[-x/c,p],[-m/c,p]),this.quad([t-l,u,x],[t-l,u,m],[f,h,m],[f,h,x],[x/c,0],[m/c,0],[m/c,p],[x/c,p]),this.quad([n+l,u,x],[n,r,x],[n,r,m],[n+l,u,m],[0,0],[0,.2],[1,.2],[1,0]),this.quad([t-l,u,m],[t,r,m],[t,r,x],[t-l,u,x],[0,0],[0,.2],[1,.2],[1,0]),h}gableEnds(t,e,n,i,r,o,a="z",l=3.4,c=3.1,f=0){if(a==="z"){let d=(e+i)/2,h=r+(i-e)/2*o,u=p=>(p-f)/c;this.tri([n,r,i],[n,r,e],[n,h,d],[-i/l,u(r)],[-e/l,u(r)],[-d/l,u(h)]),this.tri([t,r,e],[t,r,i],[t,h,d],[e/l,u(r)],[i/l,u(r)],[d/l,u(h)])}else{let d=(t+n)/2,h=r+(n-t)/2*o,u=p=>(p-f)/c;this.tri([t,r,i],[n,r,i],[d,h,i],[t/l,u(r)],[n/l,u(r)],[d/l,u(h)]),this.tri([n,r,e],[t,r,e],[d,h,e],[-n/l,u(r)],[-t/l,u(r)],[-d/l,u(h)])}}archFill(t,e,n,i,r,o,a,l,c="x",f=10){let d=[];for(let p=0;p<=f;p++){let x=p/f;d.push([t+(e-t)*x,i+o*Math.sin(Math.PI*x)])}let h=(p,x,m)=>c==="x"?[p,x,n+m]:[n+m,x,p],u=c==="z";for(let p=0;p<f;p++){let[x,m]=d[p],[g,y]=d[p+1];this.quad(h(x,m,0),h(g,y,0),h(g,r,0),h(x,r,0),[0,0],[1,0],[1,1],[0,1],l>0?!u:u),this.quad(h(x,m,l*a),h(g,y,l*a),h(g,r,l*a),h(x,r,l*a),[0,0],[1,0],[1,1],[0,1],l>0?u:!u),this.quad(h(x,m,0),h(x,m,l*a),h(g,y,l*a),h(g,y,0),[0,0],[0,1],[1,1],[1,0],l>0?u:!u)}}build(){let t=new _e;return t.setAttribute("position",new jt(this.p,3)),t.setAttribute("normal",new jt(this.n,3)),t.setAttribute("uv",new jt(this.uv,2)),t.setAttribute("color",new jt(this.c,3)),t.computeBoundingSphere(),t}};var xe=class{constructor(t,e,n,i,r,o,a={}){this.minX=t,this.minY=e,this.minZ=n,this.maxX=i,this.maxY=r,this.maxZ=o,this.roof=a.roof||null,this.tag=a.tag||null,this.data=a.data||null}topAt(t,e){if(!this.roof)return this.maxY;let n=this.roof,i=n.axis==="z"?Math.abs(e-n.center):Math.abs(t-n.center);return Math.min(this.maxY,n.eave+Math.max(0,n.half-i)*n.slope)}containsXZ(t,e,n=0){return t>=this.minX-n&&t<=this.maxX+n&&e>=this.minZ-n&&e<=this.maxZ+n}},Kn=class extends xe{constructor(t,e,n,i={}){let r=1/0,o=1/0,a=-1/0,l=-1/0;for(let c=0;c<t.length;c+=2)r=Math.min(r,t[c]),a=Math.max(a,t[c]),o=Math.min(o,t[c+1]),l=Math.max(l,t[c+1]);super(r,e,o,a,n,l,i),this.poly=t}containsXZ(t,e,n=0){if(t<this.minX-n||t>this.maxX+n||e<this.minZ-n||e>this.maxZ+n)return!1;let i=this.poly,r=i.length,o=!1;for(let a=0,l=r-2;a<r;l=a,a+=2){let c=i[a],f=i[a+1],d=i[l],h=i[l+1];f>e!=h>e&&t<(d-c)*(e-f)/(h-f)+c&&(o=!o)}return o}closest(t,e){let n=this.poly,i=n.length,r=n[0],o=n[1],a=1/0;for(let l=0,c=i-2;l<i;c=l,l+=2){let f=n[c],d=n[c+1],h=n[l],u=n[l+1],p=h-f,x=u-d,m=p*p+x*x||1e-9,g=Math.max(0,Math.min(1,((t-f)*p+(e-d)*x)/m)),y=f+p*g,v=d+x*g,M=(t-y)*(t-y)+(e-v)*(e-v);M<a&&(a=M,r=y,o=v)}return[r,o]}},bl=class{constructor(t){this.terrain=t,this.colliders=[],this.grid=new Map,this._stamp=0}add(t){this.colliders.push(t),t._stamp=0;let e=Math.floor(t.minX/16),n=Math.floor(t.maxX/16),i=Math.floor(t.minZ/16),r=Math.floor(t.maxZ/16);for(let o=e;o<=n;o++)for(let a=i;a<=r;a++){let l=o*100003+a,c=this.grid.get(l);c||(c=[],this.grid.set(l,c)),c.push(t)}return t}remove(t){let e=this.colliders.indexOf(t);e>=0&&this.colliders.splice(e,1);for(let n of this.grid.values()){let i=n.indexOf(t);i>=0&&n.splice(i,1)}}query(t,e,n,i=[]){i.length=0;let r=++this._stamp,o=Math.floor((t-n)/16),a=Math.floor((t+n)/16),l=Math.floor((e-n)/16),c=Math.floor((e+n)/16);for(let f=o;f<=a;f++)for(let d=l;d<=c;d++){let h=this.grid.get(f*100003+d);if(h)for(let u of h)u._stamp!==r&&(u._stamp=r,i.push(u))}return i}groundAt(t,e,n,i=.5){let r=this.terrain(t,e),o=null,a=this.query(t,e,0,this._q1||(this._q1=[]));for(let l of a){if(!l.containsXZ(t,e))continue;let c=l.topAt(t,e);c<=n+i&&c>r&&(r=c,o=l)}return{h:r,collider:o}}resolveCylinder(t,e,n,i,r=.5){let o=!1,a=this.query(t.x,t.z,e+1,this._q2||(this._q2=[]));for(let l=0;l<2;l++)for(let c of a){if(c.tag==="nocollide")continue;if(c.poly){this.resolvePoly(c,t,e,n,i,r)&&(o=!0);continue}let f=Math.max(c.minX,Math.min(t.x,c.maxX)),d=Math.max(c.minZ,Math.min(t.z,c.maxZ)),h=t.x-f,u=t.z-d,p=h*h+u*u;if(p>=e*e)continue;let x=p<1e-9,m=c.topAt(x?t.x:f,x?t.z:d),g=t.y,y=t.y+n;if(!(g>=m-r)&&!(y<=c.minY)){if(i&&i.y>0&&c.minY>g+.2&&y-c.minY<.6&&x){t.y=c.minY-n,i.y=0,o=!0;continue}if(x){let v=t.x-c.minX+e,M=c.maxX-t.x+e,E=t.z-c.minZ+e,S=c.maxZ-t.z+e,_=Math.min(v,M,E,S);_===v?t.x-=v:_===M?t.x+=M:_===E?t.z-=E:t.z+=S}else{let v=Math.sqrt(p),M=e-v;if(h/=v,u/=v,t.x+=h*M,t.z+=u*M,i){let E=i.x*h+i.z*u;E<0&&(i.x-=E*h,i.z-=E*u)}}}}return o}resolvePoly(t,e,n,i,r,o){if(e.x<t.minX-n||e.x>t.maxX+n||e.z<t.minZ-n||e.z>t.maxZ+n)return!1;let a=e.y,l=e.y+i;if(a>=t.maxY-o||l<=t.minY)return!1;let c=t.containsXZ(e.x,e.z),[f,d]=t.closest(e.x,e.z),h=e.x-f,u=e.z-d,p=Math.hypot(h,u);if(!c&&p>=n)return!1;if(r&&r.y>0&&c&&t.minY>a+.2&&l-t.minY<.6)return e.y=t.minY-i,r.y=0,!0;if(p<1e-6)return!1;h/=p,u/=p,c&&(h=-h,u=-u);let x=c?p+n:n-p;if(e.x+=h*x,e.z+=u*x,r){let m=r.x*h+r.z*u;m<0&&(r.x-=m*h,r.z-=m*u)}return!1}pointBlocked(t,e,n){if(e<this.terrain(t,n))return"terrain";let i=this.query(t,n,0,this._q3||(this._q3=[]));for(let r of i)if(r.tag!=="nocollide"&&r.containsXZ(t,n)&&e>=r.minY&&e<=r.topAt(t,n))return r;return null}segmentFree(t,e,n,i,r,o,a=16){for(let l=1;l<=a;l++){let c=l/a;if(this.pointBlocked(t+(i-t)*c,e+(r-e)*c,n+(o-n)*c))return(l-1)/a}return 1}};function bn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Sn(s,t=!0){let e=new Yn(s);return t&&(e.wrapS=e.wrapT=ai),e.colorSpace=He,e.anisotropy=8,e}function Gn(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Bs(s,t,e,n,i,r,o=2){for(let a=0;a<n;a++)s.fillStyle=i[Math.floor(r()*i.length)],s.fillRect(r()*t,r()*e,1+r()*o,1+r()*o)}function fd(){let[s,t]=bn(128,128),e=Gn(7);t.fillStyle="#d9d2b6",t.fillRect(0,0,128,128),Bs(t,128,128,900,["#cfc7a8","#e2dcc3","#c9c19f","#d4ccae"],e),t.strokeStyle="rgba(120,110,80,0.25)",t.lineWidth=1;for(let i=0;i<128;i+=16)t.beginPath(),t.moveTo(0,i+.5),t.lineTo(128,i+.5),t.stroke();for(let i=0;i<128;i+=16){let r=i/16%2?0:20;for(let o=r;o<128;o+=40)t.beginPath(),t.moveTo(o+.5,i),t.lineTo(o+.5,i+16),t.stroke()}t.fillStyle="#c4b998",t.fillRect(38,22,52,76),t.fillStyle="#4f8a4a",t.fillRect(22,26,15,68),t.fillRect(91,26,15,68),t.fillStyle="rgba(0,0,0,0.18)";for(let i=30;i<92;i+=6)t.fillRect(24,i,11,2),t.fillRect(93,i,11,2);let n=t.createLinearGradient(0,26,0,94);n.addColorStop(0,"#9cc6e0"),n.addColorStop(1,"#4d6f8c"),t.fillStyle=n,t.fillRect(43,27,42,66),t.fillStyle="#f4f1e6",t.fillRect(62,27,4,66),t.fillRect(43,52,42,4),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(46,30,8,18),t.fillStyle="#7a4a2a",t.fillRect(36,96,56,9);for(let i=0;i<26;i++)t.fillStyle=e()<.65?"#e5303a":e()<.5?"#ff6f91":"#3f8f3a",t.beginPath(),t.arc(38+e()*52,92+e()*6,2.5+e()*2.5,0,Math.PI*2),t.fill();return t.fillStyle="#c8bf9f",t.fillRect(0,120,128,8),Sn(s)}function dd(){let[s,t]=bn(128,128),e=Gn(11);t.fillStyle="#cfc6a6",t.fillRect(0,0,128,128),Bs(t,128,128,500,["#c2b997","#d8d0b2"],e),t.fillStyle="#5a3c26",t.fillRect(8,30,70,70),t.fillStyle="#ffe9a8",t.fillRect(12,34,62,60);let n=["#e94f37","#3f88c5","#f6ae2d","#44bba4","#ff6f91","#8e5bd6"];for(let i=0;i<14;i++)t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(14+e()*52,60+e()*26,6+e()*6,6+e()*6);return t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(16,38,10,30),t.fillStyle="#6b3f22",t.fillRect(86,26,34,102),t.fillStyle="#8a5530",t.fillRect(90,32,26,40),t.fillRect(90,78,26,44),t.fillStyle="#e8c15a",t.beginPath(),t.arc(112,80,2.5,0,Math.PI*2),t.fill(),t.fillStyle=n[2],t.fillRect(10,8,66,16),t.fillStyle="#5a3c26",t.font="bold 11px sans-serif",t.fillText("LADE",28,20),Sn(s)}function pd(){let[s,t]=bn(128,128),e=Gn(3);t.fillStyle="#a8432e",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=12){let i=n/12%2?0:8;for(let r=-8+i;r<128;r+=16){let o=Math.floor(e()*40);t.fillStyle=`rgb(${150+o},${55+o*.6},${38+o*.3})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+15,n),t.lineTo(r+15,n+9),t.quadraticCurveTo(r+8,n+14,r+1,n+9),t.closePath(),t.fill(),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(r+1,n+10,14,2)}}return Sn(s)}function md(){let[s,t]=bn(256,256),e=Gn(5);t.fillStyle="#8d8676",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16){let i=n/16%2?0:9;for(let r=-9+i;r<256;r+=18){let o=Math.floor(e()*45);t.fillStyle=`rgb(${150+o},${143+o},${128+o})`,t.beginPath(),t.ellipse(r+9,n+8,7.6+e(),6.6+e(),e()*.4,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.12)",t.beginPath(),t.ellipse(r+7,n+6,3.5,2.5,0,0,Math.PI*2),t.fill()}}return Sn(s)}function gd(){let[s,t]=bn(256,256),e=Gn(9);return t.fillStyle="#ffffff",t.fillRect(0,0,256,256),Bs(t,256,256,6e3,["#e8f0e0","#f6fbef","#dfe8d4","#ffffff","#eef4e6"],e,3),Sn(s)}function Sl(){let[s,t]=bn(64,64),e=Gn(13);t.fillStyle="#9a6a3c",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=8)t.fillStyle=`rgba(60,35,15,${.25+e()*.2})`,t.fillRect(0,n,64,1);return Bs(t,64,64,200,["#8a5c30","#ad7a48"],e,3),Sn(s)}function xd(s){let[t,e]=bn(256,128),n=12;for(let r=0;r<n;r++)e.fillStyle=s[r%s.length],e.fillRect(r*256/n,0,256/n+1,128);e.fillStyle="rgba(255,255,255,0.85)",e.fillRect(0,60,256,8),e.fillStyle="#ffffff";for(let r=0;r<6;r++){let o=20+r*43,a=36;e.beginPath();for(let l=0;l<10;l++){let c=l/10*Math.PI*2-Math.PI/2,f=l%2?4:9;e.lineTo(o+Math.cos(c)*f,a+Math.sin(c)*f)}e.fill()}let i=Sn(t);return i.wrapT=Rn,i}function yd(){let[s,t]=bn(256,128),e=Gn(21);for(let n=0;n<40;n++){let i=40+e()*176,r=50+e()*40,o=18+e()*30,a=t.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill()}return Sn(s,!1)}function _d(){let[s,t]=bn(128,128);t.fillStyle="#1f3c7a",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#f2c94c",t.lineWidth=6,t.beginPath(),t.arc(64,64,56,0,Math.PI*2),t.stroke(),t.fillStyle="#f2c94c";for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.fillRect(64+Math.cos(n)*46-3,64+Math.sin(n)*46-3,6,6)}return t.strokeStyle="#f2c94c",t.lineWidth=5,t.beginPath(),t.moveTo(64,64),t.lineTo(64,26),t.stroke(),t.beginPath(),t.moveTo(64,64),t.lineTo(90,70),t.stroke(),Sn(s,!1)}function Md(){let[s,t]=bn(128,128),e=Gn(21);t.fillStyle="#f4efe2",t.fillRect(0,0,128,128),Bs(t,128,128,500,["#ece5d4","#f8f4ea","#e6dfcc"],e,3),t.fillStyle="#6b4a33",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.save(),t.translate(8,8),t.rotate(.62),t.fillRect(0,-3,70,6),t.restore(),t.save(),t.translate(120,8),t.rotate(Math.PI-.62),t.fillRect(0,-3,70,6),t.restore(),t.fillStyle="#7a5537",t.fillRect(44,40,40,46);let n=t.createLinearGradient(0,44,0,82);n.addColorStop(0,"#bfe0ee"),n.addColorStop(1,"#5d86a3"),t.fillStyle=n,t.fillRect(48,44,32,38),t.fillStyle="#7a5537",t.fillRect(62,44,4,38),t.fillRect(48,61,32,4),t.fillStyle="#6b4a33",t.fillRect(40,86,48,5);for(let i=0;i<9;i++)t.fillStyle=["#ff7a8a","#ffd166","#ffffff"][i%3],t.beginPath(),t.arc(44+i*5,84,2.6,0,6.3),t.fill();return Sn(s)}function vd(){let[s,t]=bn(128,128),e=Gn(33);t.fillStyle="#9d9a93",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=21){let i=n/21%2?0:18;for(let r=-18+i;r<128;r+=36){let o=Math.floor(e()*40);t.fillStyle=`rgb(${190+o},${188+o},${180+o})`,t.fillRect(r+2,n+2,32,17),t.fillStyle="rgba(255,255,255,0.25)",t.fillRect(r+2,n+2,32,3)}}return Sn(s)}function Ed(){let[s,t]=bn(128,128),e=Gn(44);t.fillStyle="#b9b9b9",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=10){let i=n/10%2?0:7;for(let r=-7+i;r<128;r+=14){let o=Math.floor(e()*35);t.fillStyle=`rgb(${215+o*.5},${215+o*.5},${215+o*.5})`,t.beginPath(),t.moveTo(r+1,n),t.lineTo(r+13,n),t.lineTo(r+13,n+8),t.quadraticCurveTo(r+7,n+12,r+1,n+8),t.closePath(),t.fill()}}return Sn(s)}function bd(){let[s,t]=bn(128,128),e=Gn(55);return t.fillStyle="#ffffff",t.fillRect(0,0,128,128),Bs(t,128,128,1400,["#efe6d6","#e2d6c0","#f7f1e6","#d9cbb2"],e,4),Sn(s)}var be=2,wd=8,wl=class{constructor(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,o=h=>{for(let u=0;u<h.length;u+=2)e=Math.min(e,h[u]),i=Math.max(i,h[u]),n=Math.min(n,h[u+1]),r=Math.max(r,h[u+1])};for(let h of t.buildings)o(h[3]);for(let h of t.water)o(h);this.x0=Math.floor(e-60),this.z0=Math.floor(n-60),this.nx=Math.ceil((i-e+120)/be),this.nz=Math.ceil((r-n+120)/be);let a=this.nx*this.nz;this.water=new Uint8Array(a);for(let h of t.water)this.fill(h,this.water,1);let l=new Float32Array(a).fill(0),c=1e9;for(let h=0;h<a;h++)l[h]=this.water[h]?c:0;let f=this.nx,d=this.nz;for(let h=0;h<d;h++)for(let u=0;u<f;u++){let p=h*f+u;if(!l[p])continue;let x=l[p];u>0&&(x=Math.min(x,l[p-1]+1)),h>0&&(x=Math.min(x,l[p-f]+1)),u>0&&h>0&&(x=Math.min(x,l[p-f-1]+1.414)),u<f-1&&h>0&&(x=Math.min(x,l[p-f+1]+1.414)),l[p]=x}for(let h=d-1;h>=0;h--)for(let u=f-1;u>=0;u--){let p=h*f+u;if(!l[p])continue;let x=l[p];u<f-1&&(x=Math.min(x,l[p+1]+1)),h<d-1&&(x=Math.min(x,l[p+f]+1)),u<f-1&&h<d-1&&(x=Math.min(x,l[p+f+1]+1.414)),u>0&&h<d-1&&(x=Math.min(x,l[p+f-1]+1.414)),l[p]=x}this.h=new Float32Array(a);for(let h=0;h<a;h++){if(!this.water[h])continue;let u=l[h]*be;this.h[h]=u<wd?-(u/wd)*9:-9}this.green=new Uint8Array(a);for(let h of t.green)this.fill(h,this.green,1);if(this.terrain=t.terrain||null,this.terrain){for(let h=0;h<d;h++)for(let u=0;u<f;u++){let p=h*f+u,x=this.terrain(this.x0+(u+.5)*be,this.z0+(h+.5)*be);this.h[p]=this.water[p]?Math.min(x,this.h[p]):x}this.village=new Uint8Array(a);for(let h of t.village||[])this.fill(h,this.village,1)}}fill(t,e,n){let i=this.nx,r=this.nz,o=t.length/2;for(let a=0;a<r;a++){let l=this.z0+(a+.5)*be,c=[];for(let f=0,d=o-1;f<o;d=f++){let h=t[f*2+1],u=t[d*2+1];if(h>l!=u>l){let p=t[f*2],x=t[d*2];c.push(p+(l-h)/(u-h)*(x-p))}}c.sort((f,d)=>f-d);for(let f=0;f+1<c.length;f+=2){let d=Math.max(0,Math.ceil((c[f]-this.x0)/be-.5)),h=Math.min(i-1,Math.floor((c[f+1]-this.x0)/be-.5));for(let u=d;u<=h;u++)e[a*i+u]=n}}}cell(t,e){let n=Math.floor((t-this.x0)/be),i=Math.floor((e-this.z0)/be);return n<0||i<0||n>=this.nx||i>=this.nz?-1:i*this.nx+n}height(t,e){let n=(t-this.x0)/be-.5,i=(e-this.z0)/be-.5,r=Math.floor(n),o=Math.floor(i);if(r<0||o<0||r>=this.nx-1||o>=this.nz-1)return this.edgeHeight(t,e);let a=n-r,l=i-o,c=o*this.nx+r,f=this.h;return(f[c]*(1-a)+f[c+1]*a)*(1-l)+(f[c+this.nx]*(1-a)+f[c+this.nx+1]*a)*l}edgeHeight(t,e){if(this.terrain)return this.terrain(t,e);let n=Math.max(this.x0-t,t-(this.x0+this.nx*be),0),i=Math.max(this.z0-e,e-(this.z0+this.nz*be),0),r=Math.max(n,i);return r*.6+Math.sin(t*.03)*Math.min(r,6)}isWater(t,e){let n=this.cell(t,e);return n>=0&&this.water[n]===1}isVillage(t,e){let n=this.cell(t,e);return!!this.village&&n>=0&&this.village[n]===1}isGreen(t,e){let n=this.cell(t,e);return n>=0&&this.green[n]===1}};function Ad(){return[-1.7,-1]}function Tl(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Td=["#f3ead2","#efe0c0","#e9d3b0","#f2e6dc","#e6d8c3","#dfe6d6","#f0dccc","#e8c9a8","#d9c7b0","#f5efe4","#d8b99a","#c9d6dc"],Rd=["#b5533c","#a8472f","#c0613f","#9c4a36","#b85c43"],b_=[[/rathaus/i,"#c23b2a"],[/münster|muenster/i,"#b0604f"],[/spalentor|st\. alban-tor|st\.johanns-tor/i,"#c9a27a"]],to=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2};function Rl(s,t){let e=0,n=0,i=s.length/2;for(let r=0;r<s.length;r+=2)e+=s[r],n+=s[r+1];if(e/=i,n/=i,t.containsXZ(e,n))return[e,n];for(let r=0;r<s.length;r+=2){let o=(r+2)%s.length,a=(s[r]+s[o])/2,l=(s[r+1]+s[o+1])/2,c=a+(e-a)*.15,f=l+(n-l)*.15;if(t.containsXZ(c,f))return[c,f]}return null}function Cd(s,t,e){let n=s.scene,i=s.collision,r=s.b,o=Tl(4051),a=new Dt;{let _t=e.nx*be+1200,z=e.nz*be+1200,lt=e.x0+e.nx*be/2,pt=e.z0+e.nz*be/2,yt=Math.round(_t/4),mt=Math.round(z/4),St=new Be(_t,z,yt,mt);St.rotateX(-Math.PI/2),St.translate(lt,0,pt);let Gt=St.attributes.position,Ft=St.attributes.uv,Wt=[],Xt=new Dt("#bdb5a3"),ct=new Dt("#7cc456"),wt=new Dt("#b9ab86"),I=new Dt("#6f8463"),V=new Dt("#86b95a");for(let $=0;$<Gt.count;$++){let rt=Gt.getX($),Pt=Gt.getZ($),G=e.height(rt,Pt);Gt.setY($,G),Ft.setXY($,rt/6,Pt/6),e.cell(rt,Pt)<0?a.copy(V):G<-.2?a.copy(wt).lerp(I,Math.min(1,-G/9)):e.isGreen(rt,Pt)?a.copy(ct):a.copy(Xt),Wt.push(a.r,a.g,a.b)}St.setAttribute("color",new jt(Wt,3)),St.computeVertexNormals();let W=new X(St,new ue({vertexColors:!0,map:s.tex.cobble}));W.receiveShadow=!0,n.add(W),s.groundSize=[_t,z,lt,pt]}let l=new ue({color:"#8d8a86",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=new ue({map:s.tex.cobble,color:"#e5ddcb",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=new ue({color:"#55504b",polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),d=(_t,z,lt,pt)=>{let yt=[],mt=[],St=[];for(let Gt=0;Gt+3<_t.length;Gt+=2){let Ft=_t[Gt],Wt=_t[Gt+1],Xt=_t[Gt+2],ct=_t[Gt+3],wt=Xt-Ft,I=ct-Wt,V=Math.hypot(wt,I)||1,W=-I/V*z/2,$=wt/V*z/2,rt=yt.length/3,Pt=wt/V*z*.3,G=I/V*z*.3;yt.push(Ft-Pt+W,lt,Wt-G+$,Ft-Pt-W,lt,Wt-G-$,Xt+Pt-W,lt,ct+G-$,Xt+Pt+W,lt,ct+G+$);for(let H=0;H<4;H++)mt.push(yt[(rt+H)*3]/pt,yt[(rt+H)*3+2]/pt);St.push(rt,rt+2,rt+1,rt,rt+3,rt+2)}return{P:yt,U:mt,I:St}},h=(_t,z)=>{let lt=[],pt=[],yt=[];for(let Gt of _t){let Ft=lt.length/3;lt.push(...Gt.P),pt.push(...Gt.U);for(let Wt of Gt.I)yt.push(Wt+Ft)}if(!lt.length)return;let mt=new _e;mt.setAttribute("position",new jt(lt,3)),mt.setAttribute("uv",new jt(pt,2)),mt.setIndex(yt),mt.computeVertexNormals();let St=new X(mt,z);St.receiveShadow=!0,n.add(St)},u=[],p=[],x=[],m=[];for(let _t of t.roads){let[z,lt,,pt]=_t;if(lt){m.push(_t);continue}z>=7?u.push(d(pt,z,.03,8)):p.push(d(pt,z,.035,6))}for(let _t of t.tram)x.push(d(_t,1.6,.05,4));h(u,l),h(p,c),h(x,f);let g=r.stone;for(let[_t,,,z]of m){let lt=Math.max(_t,6)+1;for(let pt=0;pt+3<z.length;pt+=2){let yt=z[pt],mt=z[pt+1],St=z[pt+2],Gt=z[pt+3],Ft=St-yt,Wt=Gt-mt,Xt=Math.hypot(Ft,Wt)||1,ct=-Wt/Xt*lt/2,wt=Ft/Xt*lt/2,I=Ft/Xt*1.2,V=Wt/Xt*1.2,W=[yt-I+ct,mt-V+wt,yt-I-ct,mt-V-wt,St+I-ct,Gt+V-wt,St+I+ct,Gt+V+wt],$=to(W)<0?[W[6],W[7],W[4],W[5],W[2],W[3],W[0],W[1]]:W;g.setColor("#b8b0a2");let rt=.06,Pt=-1.1;g.quad([$[0],rt,$[1]],[$[2],rt,$[3]],[$[4],rt,$[5]],[$[6],rt,$[7]]),g.quad([$[0],rt,$[1]],[$[6],rt,$[7]],[$[4],rt,$[5]],[$[2],rt,$[3]]),g.setColor("#9e9486");for(let H=0;H<4;H++){let T=[$[H*2],$[H*2+1]],ft=[$[(H+1)%4*2],$[(H+1)%4*2+1]];g.quad([ft[0],Pt,ft[1]],[T[0],Pt,T[1]],[T[0],rt,T[1]],[ft[0],rt,ft[1]])}i.add(new Kn($,Pt,rt,{tag:"bridge"})),g.setColor("#7d746a");for(let H of[1,-1]){let T=yt+ct*H,ft=mt+wt*H,Z=St+ct*H,Mt=Gt+wt*H;g.quad([T,rt,ft],[Z,rt,Mt],[Z,1,Mt],[T,1,ft]),g.quad([Z,rt,Mt],[T,rt,ft],[T,1,ft],[Z,1,Mt])}let G=Math.max(1,Math.floor(Xt/30));for(let H=1;H<=G;H++){let T=H/(G+1),ft=yt+Ft*T,Z=mt+Wt*T;e.height(ft,Z)>-5||(g.setColor("#a39886"),g.box(ft-2.2,-10,Z-2.2,ft+2.2,Pt,Z+2.2,{faces:"nsew"}))}for(let H=.2;H<1;H+=.35)s.spots.bridge.push(new A(yt+Ft*H,rt,mt+Wt*H))}}let y=r.facade,v=r.roof,M=[];for(let _t of t.buildings){let[z,lt,pt,yt,mt]=_t;if(yt.length<6)continue;let St=Td[Math.floor(o()*Td.length)];if(mt)for(let[I,V]of b_)I.test(mt)&&(St=V);pt===1&&!mt&&(St="#c9b39a");let Gt=z>26;y.setColor(St);let Ft=0;for(let I=0,V=yt.length-2;I<yt.length;V=I,I+=2){let W=yt[V],$=yt[V+1],rt=yt[I],Pt=yt[I+1],G=Math.hypot(rt-W,Pt-$),H=Ft/3.4,T=(Ft+G)/3.4;y.quad([rt,lt,Pt],[W,lt,$],[W,z,$],[rt,z,Pt],[T,lt/3.1],[H,lt/3.1],[H,z/3.1],[T,z/3.1]),Ft+=G}let Wt=[];for(let I=0;I<yt.length;I+=2)Wt.push(new Ct(yt[I],yt[I+1]));let Xt;try{Xt=Bn.triangulateShape(Wt,[])}catch{Xt=[]}v.setColor(Gt||pt===2?"#9a9a96":Rd[Math.floor(o()*Rd.length)]);for(let[I,V,W]of Xt){let $=[yt[I*2],z,yt[I*2+1]],rt=[yt[V*2],z,yt[V*2+1]],Pt=[yt[W*2],z,yt[W*2+1]],G=(rt[2]-$[2])*(Pt[0]-$[0])-(rt[0]-$[0])*(Pt[2]-$[2]);v.tri($,rt,Pt,[$[0]/4,$[2]/4],[rt[0]/4,rt[2]/4],[Pt[0]/4,Pt[2]/4],G<0)}let ct=i.add(new Kn(yt,lt,z,{tag:"house"})),wt=Math.abs(to(yt));if(wt>40){let I=Rl(yt,ct);if(I){let V=new A(I[0],z,I[1]);z>=32?s.spots.tower.push(V):z>5&&(s.spots.roof.push(V),M.push([V,wt]))}}if(mt&&/münster|muenster/i.test(mt)&&pt===1){let I=0;for(let $=0;$<yt.length;$+=2)yt[$]<yt[I]&&(I=$);let V=yt[I]+7,W=yt[I+1];for(let $ of[-8.5,8.5]){y.setColor("#b0604f"),y.box(V-3.5,0,W+$-3.5,V+3.5,52,W+$+3.5,{su:3.4,sv:3.1,faces:"nsew"}),v.setColor("#8a4a3c");let rt=[V,66,W+$],Pt=[[V-3.5,W+$-3.5],[V+3.5,W+$-3.5],[V+3.5,W+$+3.5],[V-3.5,W+$+3.5]];for(let G=0;G<4;G++){let H=Pt[G],T=Pt[(G+1)%4];v.tri([T[0],52,T[1]],[H[0],52,H[1]],rt,[0,0],[1,0],[.5,1])}i.add(new xe(V-3.5,0,W+$-3.5,V+3.5,52,W+$+3.5,{tag:"house"})),s.spots.tower.push(new A(V,52,W+$))}}}let E=(_t,z)=>{if(e.isWater(_t,z)||e.cell(_t,z)<0)return!1;let lt=i.query(_t,z,1.5,[]);for(let pt of lt)if(pt.tag!=="bridge"&&pt.containsXZ(_t,z,1.2))return!1;return!0};for(let[_t,z,,lt,pt]of t.roads)if(!(z||_t<3))for(let yt=0;yt+3<lt.length;yt+=2){let mt=lt[yt],St=lt[yt+1],Gt=lt[yt+2],Ft=lt[yt+3],Wt=Math.hypot(Gt-mt,Ft-St);for(let Xt=4;Xt<Wt;Xt+=11){let ct=mt+(Gt-mt)*Xt/Wt,wt=St+(Ft-St)*Xt/Wt;if(!E(ct,wt))continue;let I=new A(ct,0,wt);_t>=8&&/platz/i.test(pt||"")&&s.spots.square.push(I),s.spots.street.push(I)}}for(let _t of s.spots.street)for(let[z,lt]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(_t.x+z,_t.z+lt)){s.spots.bank.push(_t);break}s.spots.arcade=s.spots.street.filter((_t,z)=>z%3===0);let S=r.stone;for(let[_t,z]of t.fountains)E(_t,z)&&(S.setColor("#9fb3a6"),S.box(_t-1.6,0,z-1.6,_t+1.6,.8,z+1.6,{faces:"nsewt"}),S.setColor("#7c8f84"),S.box(_t-.25,.8,z-.25,_t+.25,2.4,z+.25,{faces:"nsewt"}),i.add(new xe(_t-1.6,0,z-1.6,_t+1.6,.8,z+1.6,{tag:"fountain"})));let _=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],w=new Zt(1.4,1.4,.15,24),D=new Zt(1.5,1.2,.5,24,1,!0),P=new ue({color:"#2b2d42",side:Ee}),N=[],B=s.spots.street;for(let _t=0;_t<B.length&&N.length<160;_t+=7){let z=B[_t];if(N.some(St=>St.distanceTo(z)<45)||!M.some(([St])=>Math.hypot(St.x-z.x,St.z-z.z)<22&&St.y<26))continue;let lt=new ae,pt=new X(w,new ue({color:_[N.length%_.length]}));pt.position.y=.55;let yt=new X(D,P);yt.position.y=.25,lt.add(pt,yt),lt.position.set(z.x,0,z.z),lt.traverse(St=>{St.castShadow=!0,St.receiveShadow=!0}),n.add(lt);let mt=i.add(new xe(z.x-1.4,0,z.z-1.4,z.x+1.4,.6,z.z+1.4,{tag:"trampoline",data:{mesh:pt}}));s.trampolines.push(mt),N.push(z)}let O=[];for(let _t=0;_t<9e3&&O.length<900;_t++){let z=e.x0+o()*e.nx*be,lt=e.z0+o()*e.nz*be;!e.isGreen(z,lt)||!E(z,lt)||O.push([z,lt,.8+o()*.7])}for(let _t of s.spots.bank)o()<.25&&O.length<1200&&O.push([_t.x+(o()-.5)*3,_t.z+(o()-.5)*3,.9+o()*.5]);let L=new Zt(.25,.4,3,6);L.translate(0,1.5,0);let Y=new _n(2.6,1);Y.translate(0,4.6,0);let J=new Je(L,new ue({color:"#7a5434"}),O.length),q=new Je(Y,new ue({color:"#ffffff",flatShading:!0}),O.length),xt=new le,tt=new ze,at=new A,dt=new A,Ut=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"];O.forEach(([_t,z,lt],pt)=>{dt.set(_t,-.1,z),at.set(lt,lt,lt),tt.setFromAxisAngle(new A(0,1,0),o()*6.28),xt.compose(dt,tt,at),J.setMatrixAt(pt,xt),q.setMatrixAt(pt,xt),q.setColorAt(pt,a.set(Ut[pt%Ut.length])),i.add(new xe(_t-.4*lt,-1,z-.4*lt,_t+.4*lt,3*lt,z+.4*lt))}),J.castShadow=q.castShadow=!0,n.add(J,q)}var S_=(()=>{let s=new Uint8Array([105,105,105,255,185,185,185,255,255,255,255,255]),t=new ki(s,3,1,vn);return t.minFilter=t.magFilter=Oe,t.generateMipmaps=!1,t.needsUpdate=!0,t})();function We(s={}){return new Nr({gradientMap:S_,...s})}var Pd=new WeakMap;function Id(s){if(!s||s.isMeshToonMaterial||s.userData.noToon||!(s.isMeshLambertMaterial||s.isMeshStandardMaterial||s.isMeshPhongMaterial))return s;let t=Pd.get(s);return t||(t=We({color:s.color,map:s.map||null,vertexColors:s.vertexColors,side:s.side,transparent:s.transparent,opacity:s.opacity,depthWrite:s.depthWrite,emissive:s.emissive||new Dt(0),emissiveIntensity:s.emissiveIntensity??1,polygonOffset:s.polygonOffset,polygonOffsetFactor:s.polygonOffsetFactor,polygonOffsetUnits:s.polygonOffsetUnits}),t.color=s.color,s.emissive&&(t.emissive=s.emissive),Pd.set(s,t),t)}function Ld(s){s.traverse(t=>{!t.isMesh||t.userData.outline||(Array.isArray(t.material)?t.material=t.material.map(Id):t.material=Id(t.material))})}var Uh=new we({color:"#1d1a2b",side:ke});Uh.userData.noToon=!0;Uh.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.028;")};function eo(s){if(s.userData.outlined)return;s.userData.outlined=!0;let t=[];s.traverse(e=>{e.isMesh&&!e.userData.outline&&!e.isInstancedMesh&&e.geometry.attributes.normal&&!(e.material&&e.material.transparent)&&t.push(e)});for(let e of t){let n=new X(e.geometry,Uh);n.userData.outline=!0,n.castShadow=!1,n.raycast=()=>{},e.add(n)}}var Al=["#c8553d","#3f72b5","#5d8a3a","#8b5a3c","#b8433a","#d08a2e","#6b4f9e"];function Nd(s,t,e){let n=s.scene,i=s.collision,r=Tl(t.seed^1540483477),o=(G,H)=>e.height(G,H),a=new Dt,l={timber:Md(),stone:vd(),shingle:Ed(),dirt:bd(),grass:s.tex.grass,cobble:s.tex.cobble};{let G=e.nx*be+900,H=e.nz*be+900,T=e.x0+e.nx*be/2,ft=e.z0+e.nz*be/2,Z=new Be(G,H,Math.round(G/4),Math.round(H/4));Z.rotateX(-Math.PI/2),Z.translate(T,0,ft);let Mt=Z.attributes.position,nt=Z.attributes.uv,Nt=[],Rt=new Dt("#7fc24f"),gt=new Dt("#a9d45a"),C=new Dt("#4f9a3e"),b=new Dt("#c9b98c"),F=new Dt("#a49c8c"),ht=new Dt("#e0d19a"),it=new Dt("#6d8f86"),bt=new Dt("#c6d66a");for(let st=0;st<Mt.count;st++){let Q=Mt.getX(st),Et=Mt.getZ(st),U=o(Q,Et);Mt.setY(st,U),nt.setXY(st,Q/7,Et/7);let ut=Math.hypot(o(Q+2,Et)-o(Q-2,Et),o(Q,Et+2)-o(Q,Et-2))/4,j=.5+.5*Math.sin(Q*.045+Math.sin(Et*.03)*2)*Math.cos(Et*.05);U<-.4?a.copy(ht).lerp(it,Math.min(1,-U/7)):e.isVillage(Q,Et)?a.copy(b).lerp(Rt,.25):e.isGreen(Q,Et)?a.copy(C):a.copy(Rt).lerp(gt,j*.7),U>14&&a.lerp(bt,Math.min(1,(U-14)/20)*.5),ut>.55&&a.lerp(F,Math.min(1,(ut-.55)*2.5)),Nt.push(a.r,a.g,a.b)}Z.setAttribute("color",new jt(Nt,3)),Z.computeVertexNormals();let vt=new X(Z,We({vertexColors:!0,map:l.grass}));vt.receiveShadow=!0,n.add(vt),s.groundSize=[G,H,T,ft]}let c=(G,H,T,ft,Z)=>{for(let Mt=0;Mt+3<G.length;Mt+=2){let nt=G[Mt],Nt=G[Mt+1],Rt=G[Mt+2],gt=G[Mt+3],C=Rt-nt,b=gt-Nt,F=Math.hypot(C,b)||1,ht=-b/F*H/2,it=C/F*H/2,bt=C/F*H*.25,vt=b/F*H*.25,st=Math.max(1,Math.ceil(F/3));for(let Q=0;Q<st;Q++){let Et=Q/st,U=(Q+1)/st,ut=nt+C*Et-(Q===0?bt:0),j=Nt+b*Et-(Q===0?vt:0),At=nt+C*U+(Q===st-1?bt:0),Tt=Nt+b*U+(Q===st-1?vt:0),Lt=[[ut+ht,j+it],[ut-ht,j-it],[At-ht,Tt-it],[At+ht,Tt+it]],Vt=Z.P.length/3;for(let[ie,It]of Lt)Z.P.push(ie,o(ie,It)+T,It),Z.U.push(ie/ft,It/ft);Z.I.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2)}}},f=(G,H)=>{if(!G.P.length)return;let T=new _e;T.setAttribute("position",new jt(G.P,3)),T.setAttribute("uv",new jt(G.U,2)),T.setIndex(G.I),T.computeVertexNormals();let ft=new X(T,H);ft.receiveShadow=!0,n.add(ft)},d={P:[],U:[],I:[]},h={P:[],U:[],I:[]},u=[];for(let G of t.roads){let[H,T,,ft,Z]=G;if(T){u.push(G);continue}/platz|hof/i.test(Z||"")?c(ft,H,.08,5,h):c(ft,H,.07,6,d)}let p={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};f(d,We({map:l.dirt,color:"#c9a46e",...p})),f(h,We({map:l.cobble,color:"#e4dccb",...p}));let x={timber:new En,stone:new En,roof:new En,wood:new En},m={timber:We({map:l.timber,vertexColors:!0}),stone:We({map:l.stone,vertexColors:!0}),roof:We({map:l.shingle,vertexColors:!0,side:Ee}),wood:We({map:s.tex.wood,vertexColors:!0})},g=(G,H,T,ft,Z,Mt)=>{let nt=0;for(let Nt=0,Rt=H.length-2;Nt<H.length;Rt=Nt,Nt+=2){let gt=H[Rt],C=H[Rt+1],b=H[Nt],F=H[Nt+1],ht=Math.hypot(b-gt,F-C);G.quad([b,T,F],[gt,T,C],[gt,ft,C],[b,ft,F],[(nt+ht)/Z,T/Mt],[nt/Z,T/Mt],[nt/Z,ft/Mt],[(nt+ht)/Z,ft/Mt]),nt+=ht}},y=(G,H,T,ft=4)=>{let Z=[];for(let nt=0;nt<H.length;nt+=2)Z.push(new Ct(H[nt],H[nt+1]));let Mt;try{Mt=Bn.triangulateShape(Z,[])}catch{Mt=[]}for(let[nt,Nt,Rt]of Mt){let gt=[H[nt*2],T,H[nt*2+1]],C=[H[Nt*2],T,H[Nt*2+1]],b=[H[Rt*2],T,H[Rt*2+1]],F=(C[2]-gt[2])*(b[0]-gt[0])-(C[0]-gt[0])*(b[2]-gt[2]);G.tri(gt,C,b,[gt[0]/ft,gt[2]/ft],[C[0]/ft,C[2]/ft],[b[0]/ft,b[2]/ft],F<0)}},v=(G,H)=>{for(let T=0,ft=G.length-2;T<G.length;ft=T,T+=2){let Z=G[ft],Mt=G[ft+1],nt=G[T],Nt=G[T+1],Rt=Math.hypot(nt-Z,Nt-Mt),gt=Math.max(1,Math.floor(Rt/2.2));for(let C=0;C<gt;C+=2){let b=C/gt,F=Math.min(1,(C+1)/gt),ht=Z+(nt-Z)*b,it=Mt+(Nt-Mt)*b,bt=Z+(nt-Z)*F,vt=Mt+(Nt-Mt)*F;x.stone.box(Math.min(ht,bt)-.35,H,Math.min(it,vt)-.35,Math.max(ht,bt)+.35,H+1.1,Math.max(it,vt)+.35,{su:3,faces:"nsewt"})}}},M=G=>{let H=1/0,T=-1/0;for(let ft=0;ft<G.length;ft+=2){let Z=o(G[ft],G[ft+1]);H=Math.min(H,Z),T=Math.max(T,Z)}return[H,T]},E=[];for(let G of t.buildings){let[H,T,ft,Z]=G;if(ft===5){let[Mt,nt]=M(Z),Nt=Mt-.6,Rt=nt+H;x.timber.setColor(["#ffffff","#fff6e8","#f3f7ff","#fff0f0"][Math.floor(r()*4)]),g(x.timber,Z,Nt,Rt,3,3),x.stone.setColor("#cfc8b8"),g(x.stone,Z,Nt,nt+.7,3,3);let gt=[[Z[0],Z[1]],[Z[2],Z[3]],[Z[4],Z[5]],[Z[6],Z[7]]],C=Math.hypot(gt[1][0]-gt[0][0],gt[1][1]-gt[0][1]),b=Math.hypot(gt[2][0]-gt[1][0],gt[2][1]-gt[1][1]),[F,ht,it,bt]=C>=b?[0,1,2,3]:[1,2,3,0],vt=Math.min(C,b),st=vt*.6,Q=.6,Et=(ce,Pe,fn)=>{let Ws=ce[0]-Pe,ts=ce[1]-fn,ao=Math.hypot(Ws,ts)||1;return[ce[0]+Ws/ao*Q,ce[1]+ts/ao*Q]},U=(gt[0][0]+gt[2][0])/2,ut=(gt[0][1]+gt[2][1])/2,j=gt.map(ce=>Et(ce,U,ut)),At=[(j[F][0]+j[bt][0])/2,(j[F][1]+j[bt][1])/2],Tt=[(j[ht][0]+j[it][0])/2,(j[ht][1]+j[it][1])/2],Lt=Rt+st;x.roof.setColor(Al[Math.floor(r()*Al.length)]);let Vt=Math.max(C,b);x.roof.quad([j[F][0],Rt,j[F][1]],[j[ht][0],Rt,j[ht][1]],[Tt[0],Lt,Tt[1]],[At[0],Lt,At[1]],[0,0],[Vt/3,0],[Vt/3,vt/3],[0,vt/3]),x.roof.quad([j[it][0],Rt,j[it][1]],[j[bt][0],Rt,j[bt][1]],[At[0],Lt,At[1]],[Tt[0],Lt,Tt[1]],[0,0],[Vt/3,0],[Vt/3,vt/3],[0,vt/3]),x.timber.setColor("#fff6e8");let ie=[(gt[F][0]+gt[bt][0])/2,(gt[F][1]+gt[bt][1])/2],It=[(gt[ht][0]+gt[it][0])/2,(gt[ht][1]+gt[it][1])/2];if(x.timber.tri([gt[bt][0],Rt,gt[bt][1]],[gt[F][0],Rt,gt[F][1]],[ie[0],Lt-.3,ie[1]],[0,0],[vt/3,0],[vt/6,st/3]),x.timber.tri([gt[ht][0],Rt,gt[ht][1]],[gt[it][0],Rt,gt[it][1]],[It[0],Lt-.3,It[1]],[0,0],[vt/3,0],[vt/6,st/3]),r()<.5){let ce=.3+r()*.4,Pe=At[0]+(Tt[0]-At[0])*ce,fn=At[1]+(Tt[1]-At[1])*ce;x.stone.setColor("#b9b1a2"),x.stone.box(Pe-.45,Rt+st*.4,fn-.45,Pe+.45,Lt+1.2,fn+.45,{su:3,faces:"nsewt"})}let Kt=Rt+st*.5,oe=i.add(new Kn(Z,Nt,Kt,{tag:"house"})),Bt=Rl(Z,oe);if(Bt){let ce=new A(Bt[0],Kt,Bt[1]);s.spots.roof.push(ce),E.push(ce)}}else{let Mt=T,nt=H;if(ft===1){let[b,F]=M(Z);Mt=b-.6,nt=F+H}let Nt=ft===1||ft===7;x.stone.setColor(Nt?"#e8e2d4":["#d9d3c4","#cfd6c0","#e0d8c8"][Math.floor(r()*3)]),g(x.stone,Z,Mt,nt,3,3),x.stone.setColor("#c9c2b2"),y(x.stone,Z,nt,3);let Rt=Math.max(Math.hypot(Z[2]-Z[0],Z[3]-Z[1]),Math.hypot(Z[4]-Z[2],Z[5]-Z[3])),gt=ft===6&&nt-Mt>9;(Nt||gt)&&(x.stone.setColor("#ddd6c6"),v(Z,nt));let C=i.add(new Kn(Z,Mt,nt,{tag:"house"}));if(Nt){s.spots.tower.push(new A((Z[0]+Z[4])/2,nt,(Z[1]+Z[5])/2));let b=(Z[0]+Z[4])/2,F=(Z[1]+Z[5])/2;x.wood.setColor("#5a4030"),x.wood.box(b-.08,nt,F-.08,b+.08,nt+5,F+.08,{faces:"nsew"}),x.roof.setColor(Al[Math.floor(r()*Al.length)]),x.roof.tri([b,nt+5,F],[b,nt+3.8,F],[b+2.4,nt+4.4,F],[0,0],[0,1],[1,.5])}else if(gt&&Rt>8){let b=Rl(Z,C);b&&s.spots.roof.push(new A(b[0],nt,b[1]))}}}for(let[G,,,H]of u){let T=Math.max(G,6),ft=H[0],Z=H[1],Mt=H[2],nt=H[3],Nt=Mt-ft,Rt=nt-Z,gt=Math.hypot(Nt,Rt)||1,C=-Rt/gt*T/2,b=Nt/gt*T/2,F=Nt/gt*3,ht=Rt/gt*3,it=Math.max(o(ft,Z),o(Mt,nt),0)+.15,bt=it-1.4,vt=[ft-F+C,Z-ht+b,ft-F-C,Z-ht-b,Mt+F-C,nt+ht-b,Mt+F+C,nt+ht+b],st=to(vt)<0?[vt[6],vt[7],vt[4],vt[5],vt[2],vt[3],vt[0],vt[1]]:vt;x.stone.setColor("#d8d0bf"),y(x.stone,st,it,3),g(x.stone,st,bt,it,3,3),i.add(new Kn(st,bt,it,{tag:"bridge"}));for(let Q of[1,-1]){let Et=ft-F+C*Q,U=Z-ht+b*Q,ut=Mt+F+C*Q,j=nt+ht+b*Q,At=-C*Q/(T/2)*.5,Tt=-b*Q/(T/2)*.5,Lt=to([Et,U,ut,j,ut+At,j+Tt,Et+At,U+Tt])<0?[Et+At,U+Tt,ut+At,j+Tt,ut,j,Et,U]:[Et,U,ut,j,ut+At,j+Tt,Et+At,U+Tt];x.stone.setColor("#cbc3b2"),g(x.stone,Lt,it,it+1.1,3,3),y(x.stone,Lt,it+1.1,3),i.add(new Kn(Lt,it,it+1.1,{tag:"house"}))}for(let Q of[.33,.66]){let Et=ft+Nt*Q,U=Z+Rt*Q;x.stone.setColor("#bdb5a4"),x.stone.box(Et-2,-10,U-2,Et+2,bt,U+2,{su:3,faces:"nsew"})}for(let Q=.2;Q<1;Q+=.3)s.spots.bridge.push(new A(ft+Nt*Q,it,Z+Rt*Q))}let S=(G,H)=>{if(e.isWater(G,H))return!1;let T=i.query(G,H,1.5,[]);for(let ft of T)if(ft.tag!=="bridge"&&ft.containsXZ(G,H,1.2))return!1;return!0};for(let[G,H,,T,ft]of t.roads)if(!(H||G<3))for(let Z=0;Z+3<T.length;Z+=2){let Mt=T[Z],nt=T[Z+1],Nt=T[Z+2],Rt=T[Z+3],gt=Math.hypot(Nt-Mt,Rt-nt);for(let C=2;C<gt;C+=11){let b=Mt+(Nt-Mt)*C/gt,F=nt+(Rt-nt)*C/gt;if(!S(b,F))continue;let ht=new A(b,o(b,F),F);/platz|hof/i.test(ft||"")&&s.spots.square.push(ht),s.spots.street.push(ht)}}for(let G of s.spots.street)for(let[H,T]of[[18,0],[-18,0],[0,18],[0,-18]])if(e.isWater(G.x+H,G.z+T)){s.spots.bank.push(G);break}s.spots.arcade=s.spots.street.filter((G,H)=>H%3===0);for(let[G,H]of t.fountains){let T=o(G,H);x.stone.setColor("#d6cfbf"),x.stone.box(G-1.8,T-.3,H-1.8,G+1.8,T+.8,H+1.8,{su:3,faces:"nsewt"}),x.stone.box(G-.3,T+.8,H-.3,G+.3,T+2.6,H+.3,{su:3,faces:"nsewt"}),i.add(new xe(G-1.8,T-.3,H-1.8,G+1.8,T+.8,H+1.8,{tag:"fountain"}));let ft=new X(new Pn(1.5,20),We({color:"#6fd3ea"}));ft.rotation.x=-Math.PI/2,ft.position.set(G,T+.82,H),n.add(ft)}for(let G of Object.keys(x)){let H=new X(x[G].build(),m[G]);H.castShadow=H.receiveShadow=!0,n.add(H)}let _=new ge(1.7,20,10,0,Math.PI*2,0,Math.PI/2);_.scale(1,.55,1);let w=new Zt(.55,.75,.9,12);w.translate(0,-.1,0);let D=new ge(.22,8,6),P=We({color:"#f4ecd8"}),N=We({color:"#ffffff"}),B=["#e8443a","#ff8a3d","#c04cd8","#3f8fe8","#ffcf3a"],O=(G,H)=>{let T=o(G,H),ft=new ae,Z=new X(_,We({color:B[s.trampolines.length%B.length]}));Z.position.y=.55;for(let Nt=0;Nt<6;Nt++){let Rt=Nt*1.05+r(),gt=.6+r()*.7,C=new X(D,N);C.position.set(Math.cos(Rt)*gt,.9*Math.sqrt(Math.max(0,1-(gt/1.7)**2))-.1,Math.sin(Rt)*gt),C.scale.y=.4,Z.add(C)}let Mt=new X(w,P);ft.add(Mt,Z),ft.position.set(G,T,H),ft.traverse(Nt=>{Nt.castShadow=!0}),n.add(ft);let nt=i.add(new xe(G-1.5,T,H-1.5,G+1.5,T+.6,H+1.5,{tag:"trampoline",data:{mesh:Z}}));s.trampolines.push(nt)},L=[],Y=G=>L.every(H=>H.distanceTo(G)>35);for(let G of s.spots.street){if(s.trampolines.length>=70)break;if(!Y(G)||!(E.some(Mt=>Math.hypot(Mt.x-G.x,Mt.z-G.z)<18)||s.spots.tower.some(Mt=>Math.hypot(Mt.x-G.x,Mt.z-G.z)<16)))continue;let T=r()*6.28,ft=G.x+Math.cos(T)*3.5,Z=G.z+Math.sin(T)*3.5;S(ft,Z)&&(O(ft,Z),L.push(G))}for(let G=0;G<400&&s.trampolines.length<110;G++){let H=(r()-.5)*760,T=(r()-.5)*520,ft=new A(H,o(H,T),T);!Y(ft)||!S(H,T)||e.isVillage(H,T)||(O(H,T),L.push(ft))}let J=[],q=[],xt=[],tt=new Uint8Array(e.nx*e.nz);for(let[G,,,H]of t.roads){let T=G/2+1.5;for(let ft=0;ft+3<H.length;ft+=2){let Z=H[ft],Mt=H[ft+1],nt=H[ft+2],Nt=H[ft+3],Rt=Math.hypot(nt-Z,Nt-Mt),gt=Math.ceil(Rt/1.5);for(let C=0;C<=gt;C++){let b=Z+(nt-Z)*C/gt,F=Mt+(Nt-Mt)*C/gt;for(let ht=-T;ht<=T;ht+=be)for(let it=-T;it<=T;it+=be){let bt=e.cell(b+it,F+ht);bt>=0&&(tt[bt]=1)}}}}let at=(G,H)=>{let T=e.cell(G,H);return T>=0&&tt[T]===1};for(let G=0;G<3e4&&J.length+q.length<2600;G++){let H=e.x0+r()*e.nx*be,T=e.z0+r()*e.nz*be;if(!e.isGreen(H,T)&&r()>.05||e.isVillage(H,T)||o(H,T)<-.3||!S(H,T)||at(H,T))continue;let Z=.8+r()*.8;(o(H,T)>10||r()<.35?q:J).push([H,T,Z])}for(let G=0;G<4e3&&xt.length<260;G++){let H=(r()-.5)*800,T=(r()-.5)*560;e.isVillage(H,T)||o(H,T)<-.3||!S(H,T)||at(H,T)||xt.push([H,T,.6+r()*2.2])}let dt=new le,Ut=new ze,_t=new A,z=new A,lt=new A(0,1,0),pt=(G,H,T,ft,Z)=>{let Mt=new Je(G,H,T.length);T.forEach((nt,Nt)=>{ft(nt),dt.compose(z,Ut,_t),Mt.setMatrixAt(Nt,dt),Z&&Mt.setColorAt(Nt,a.set(Z(Nt)))}),Mt.castShadow=!0,Mt.receiveShadow=!0,n.add(Mt)},yt=new Zt(.28,.45,3.4,7);yt.translate(0,1.7,0);let mt=new _n(2.4,1),St=mt.clone();St.translate(0,4.6,0);let Gt=mt.clone();Gt.scale(.75,.75,.75),Gt.translate(1.5,3.9,.6);let Ft=mt.clone();Ft.scale(.7,.7,.7),Ft.translate(-1.3,4.1,-.8);let Wt=Dd([St,Gt,Ft]),Xt=["#5fb444","#73c74b","#4ea83c","#8ccf4f","#69b84a"],ct=([G,H,T])=>{z.set(G,o(G,H)-.2,H),_t.set(T,T,T),Ut.setFromAxisAngle(lt,r()*6.28)};pt(yt,We({color:"#7a5434"}),J,ct),pt(Wt,We({color:"#ffffff"}),J,ct,G=>Xt[G%Xt.length]);let wt=new Zt(.22,.35,2,6);wt.translate(0,1,0);let I=new Ke(2.4,3.6,8);I.translate(0,3.2,0);let V=new Ke(1.9,3,8);V.translate(0,5,0);let W=new Ke(1.3,2.6,8);W.translate(0,6.6,0);let $=Dd([I,V,W]),rt=([G,H,T])=>{z.set(G,o(G,H)-.2,H),_t.set(T,T*(1+r()*.3),T),Ut.setFromAxisAngle(lt,r()*6.28)};pt(wt,We({color:"#6a4a30"}),q,rt),pt($,We({color:"#ffffff"}),q,rt,G=>["#2f7d4a","#3a8a50","#2a6f45"][G%3]);for(let[G,H,T]of[...J,...q])i.add(new xe(G-.4*T,o(G,H)-1,H-.4*T,G+.4*T,o(G,H)+3*T,H+.4*T));let Pt=new Er(1,0);pt(Pt,We({color:"#ffffff"}),xt,([G,H,T])=>{z.set(G,o(G,H)-T*.25,H),_t.set(T*(1+r()*.5),T*(.6+r()*.4),T),Ut.setFromEuler(new nn(r(),r()*6,r()))},G=>["#b9b4a8","#a8a397","#c4c0b4"][G%3]);for(let[G,H,T]of xt)T>1.2&&i.add(new xe(G-T*.8,o(G,H)-1,H-T*.8,G+T*.8,o(G,H)+T*.55,H+T*.8,{tag:"rock"}));s.grassField=w_(n,e,(G,H)=>!at(G,H))}function Dd(s){let t=[],e=[],n=[];for(let r of s){let o=r.index?r.toNonIndexed():r,a=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let l=0;l<o.attributes.position.count;l++)n.push(a+l)}let i=new _e;return i.setAttribute("position",new jt(t,3)),i.setAttribute("normal",new jt(e,3)),i.setIndex(n),i}function w_(s,t,e){let o=new Ke(.09,.75,3);o.translate(0,.37,0);let a=We({color:"#ffffff"}),l=new Je(o,a,7e3);l.frustumCulled=!1;let c=Tl(99),f=[],d=new Dt;for(let v=0;v<7e3;v++)f.push([c()*68,c()*68,.35+c()*.5,c()*6.28,(c()-.5)*.5]),l.setColorAt(v,d.set(["#8fd45a","#a6dc62","#76c24c","#b9e070"][v%4]));s.add(l);let h=new le,u=new ze,p=new A,x=new A,m=new nn,g=1/0,y=1/0;return{update(v,M){if(!(Math.hypot(v.x-g,v.z-y)<1.5&&Math.floor(M*4)===this._t)){this._t=Math.floor(M*4),g=v.x,y=v.z;for(let E=0;E<7e3;E++){let[S,_,w,D,P]=f[E],N=v.x+((S-v.x)%68+68*1.5)%68-68/2,B=v.z+((_-v.z)%68+68*1.5)%68-68/2,O=t.height(N,B),L=w;(O<-.3||t.isVillage(N,B)||!e(N,B))&&(L=.001);let Y=Math.sin(M*1.8+N*.3+B*.2)*.12;m.set(P+Y,D,Y*.6),u.setFromEuler(m),x.set(N,O-.05,B),p.set(L,L,L),h.compose(x,u,p),l.setMatrixAt(E,h)}l.instanceMatrix.needsUpdate=!0}}}}var Dn=null,Xe=-6.5,pi=245,so=95,Ud=420,T_=300;function io(s,t){return s<=pi?Math.min(Math.abs(t+so),Math.abs(t-so)):Math.abs(Math.hypot(s-pi,t)-so)}function no(s,t){return s<=pi?Math.abs(t)<so:Math.hypot(s-pi,t)<so}function R_(s){return s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)}function jn(s,t){if(Dn)return Dn.height(s,t);let e=io(s,t),n;e<12?n=-9:e<17?n=-9+(e-12)/5*3:e<26?n=-6+R_((e-17)/9)*6:n=0;let i=Math.max(Math.abs(s)-385,Math.abs(t)-255,0);return i>0&&(n=Math.max(n,0)+i*.7+Math.sin(s*.05)*Math.min(i,4)),n}function Ll(s,t){if(Dn&&Dn.terrain)return[2,0];if(Dn)return Ad(s,t);if(s<=pi)return t>0?[2,0]:[-2,0];let e=s-pi,n=t,i=Math.hypot(e,n)||1;return[-n/i*2*-1,e/i*2*-1]}function Fd(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Cl=["#ffffff","#f3ead2","#efe0c0","#e8eed8","#f6e3d3","#e9dcc6","#f2f0e2","#eadfb8"],Pl=["#ffffff","#f0d8d0","#e6c4b4","#ffe8de","#d8b8a8"],Pi=["#ff5964","#ffe74c","#38618c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6"],Il=class{constructor(t,e=null){this.scene=t,Dn=e?new wl(e):null,this.map=Dn,this.collision=new bl(jn),this.spots={street:[],arcade:[],roof:[],bridge:[],bank:[],square:[],tower:[]},this.trampolines=[],this.animated=[],this.r=Fd(1291),this.tex={facade:fd(),shop:dd(),roof:pd(),cobble:md(),grass:gd(),wood:Sl()},this.mat={facade:new ue({map:this.tex.facade,vertexColors:!0}),shop:new ue({map:this.tex.shop,vertexColors:!0}),roof:new ue({map:this.tex.roof,vertexColors:!0}),stone:new ue({vertexColors:!0,side:Ee})},this.b={facade:new En,shop:new En,roof:new En,stone:new En},this.fantasy=!!(e&&e.style==="fantasy"),this.buildSky(),Dn?(this.buildWater(),this.fantasy?Nd(this,e,Dn):Cd(this,e,Dn)):(this.buildTerrain(),this.buildTown(),this.buildTowers(),this.buildMuenster(),this.buildBridges(),this.buildFountainsAndProps(),this.buildOuterHouses(),this.buildTrees()),this.finishMeshes()}buildSky(){let t=this.scene,e=this.fantasy;t.background=new Dt(e?"#9fd4fa":"#8fd0ff"),t.fog=e?new ws("#d3ecf8",170,950):new ws("#bfe3ff",260,1100);let n=new ge(2e3,32,16),i=new In({side:ke,depthWrite:!1,fog:!1,uniforms:{top:{value:new Dt(e?"#3d8ee8":"#2f8cff")},bottom:{value:new Dt(e?"#eef8ff":"#d9f0ff")}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0); }"});this.sky=new X(n,i),this.sky.renderOrder=-10,t.add(this.sky);let r=e?new Ps("#eef7ff","#8fb06a",1.5):new Ps("#dff1ff","#9a8f6a",1.25);t.add(r);let o=new Br(e?"#fff0d4":"#fff4dc",e?2.2:2.4);o.position.set(-120,220,140),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let a=o.shadow.camera;a.left=-90,a.right=90,a.top=90,a.bottom=-90,a.near=10,a.far=600,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,t.add(o),t.add(o.target),this.sun=o,this.sunOffset=o.position.clone();let l=new X(new Pn(60,32),new we({color:"#fff7c2",fog:!1}));l.position.copy(this.sunOffset).normalize().multiplyScalar(1800),l.lookAt(0,0,0),t.add(l);let c=new En,f=Fd(77),d=90,h=0;for(let x=0;x<d;x++){let m=-.25*Math.PI+x/d*1.5*Math.PI,g=-.25*Math.PI+(x+1)/d*1.5*Math.PI,y=x===0?80+f()*120:h,v=70+f()*170+(Math.sin(x*.4)+1)*60;h=v;let M=1500,E=[Math.sin(m)*M,-20,Math.cos(m)*M],S=[Math.sin(g)*M,-20,Math.cos(g)*M],_=[E[0],y,E[2]],w=[S[0],v,S[2]];c.setColor(e?"#8d9cd0":"#7c93b8"),c.quad(E,S,[S[0],Math.min(y,v)*.55,S[2]],[E[0],Math.min(y,v)*.55,E[2]]),c.setColor("#f4f8ff"),c.quad([E[0],Math.min(y,v)*.55,E[2]],[S[0],Math.min(y,v)*.55,S[2]],w,_)}let u=new X(c.build(),new we({vertexColors:!0,fog:!1,side:Ee}));t.add(u);let p=yd();this.clouds=[];for(let x=0;x<28;x++){let m=new zi(new vi({map:p,transparent:!0,depthWrite:!1,fog:!1,opacity:.95})),g=120+this.r()*160;m.scale.set(g,g*.5,1),m.position.set((this.r()-.5)*2400,220+this.r()*160,(this.r()-.5)*2400),t.add(m),this.clouds.push(m)}}buildTerrain(){let t=Ud*2+200,e=T_*2+200,n=new Be(t,e,260,190);n.rotateX(-Math.PI/2);let i=n.attributes.position,r=[],o=new Dt("#7cc456"),a=new Dt("#a4d65e"),l=new Dt("#c9b98a"),c=new Dt("#bdb49c"),f=new Dt("#7b8f6a"),d=new Dt;for(let D=0;D<i.count;D++){let P=i.getX(D),N=i.getZ(D),B=jn(P,N);i.setY(D,B);let O=io(P,N);O<17?d.copy(f).lerp(l,Math.max(0,(O-12)/5)):O<26?d.copy(l).lerp(o,(O-17)/9):no(P,N)?d.copy(c):d.copy(o).lerp(a,.5+.5*Math.sin(P*.03)*Math.cos(N*.04)),r.push(d.r,d.g,d.b)}n.setAttribute("color",new jt(r,3)),n.computeVertexNormals();let h=n.attributes.uv;for(let D=0;D<h.count;D++)h.setXY(D,i.getX(D)/12,i.getZ(D)/12);let u=new X(n,new ue({vertexColors:!0,map:this.tex.grass}));u.receiveShadow=!0,this.scene.add(u);let p=this.tex.cobble,x=new ue({map:p,color:"#e8e2d2",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=pi+Ud+100,g=new Be(m,138,1,1);g.rotateX(-Math.PI/2),g.translate(pi-m/2,.02,0);let y=new Pn(69,48,-Math.PI/2,Math.PI);y.rotateX(-Math.PI/2),y.translate(pi,.02,0);for(let D of[g,y]){let P=D.attributes.position,N=D.attributes.uv;for(let O=0;O<P.count;O++)N.setXY(O,P.getX(O)/6,P.getZ(O)/6);let B=new X(D,x);B.receiveShadow=!0,this.scene.add(B)}let v=document.createElement("canvas");v.width=v.height=128;let M=v.getContext("2d");M.fillStyle="#ffffff",M.fillRect(0,0,128,128);for(let D=0;D<60;D++){M.strokeStyle=`rgba(160,230,240,${.3+Math.random()*.4})`,M.lineWidth=1+Math.random()*2;let P=Math.random()*128,N=Math.random()*128;M.beginPath(),M.moveTo(N,P),M.quadraticCurveTo(N+10,P-3,N+22,P),M.stroke()}let E=new Yn(v);E.wrapS=E.wrapT=ai,E.colorSpace=He,this.waterTex=E;let S=new Be(t,e);S.rotateX(-Math.PI/2);let _=S.attributes.uv;for(let D=0;D<_.count;D++)_.setXY(D,_.getX(D)*t/14,_.getY(D)*e/14);let w=new X(S,new Xi({color:"#3cc3c9",map:E,transparent:!0,opacity:.88,shininess:90,specular:"#ffffff"}));w.material.userData.noToon=!0,this.fantasy&&(w.material.color.set("#4cc6dc"),w.material.opacity=.82),w.position.y=Xe,this.scene.add(w)}buildWater(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);for(let l=0;l<60;l++){e.strokeStyle=`rgba(160,220,230,${.3+Math.random()*.4})`,e.lineWidth=1+Math.random()*2;let c=Math.random()*128,f=Math.random()*128;e.beginPath(),e.moveTo(f,c),e.quadraticCurveTo(f+10,c-3,f+22,c),e.stroke()}let n=new Yn(t);n.wrapS=n.wrapT=ai,n.colorSpace=He,this.waterTex=n;let i=6e3,r=new Be(i,i);r.rotateX(-Math.PI/2);let o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*i/14,o.getY(l)*i/14);let a=new X(r,new Xi({color:"#3fa7b5",map:n,transparent:!0,opacity:.9,shininess:90,specular:"#ffffff"}));a.material.userData.noToon=!0,this.fantasy&&(a.material.color.set("#4cc6dc"),a.material.opacity=.82),a.position.y=Xe,this.scene.add(a)}buildTown(){let t=[{front:9,dir:1,depth:11.5},{front:-9,dir:-1,depth:11.5},{front:32,dir:-1,depth:11.5},{front:-32,dir:1,depth:11.5},{front:44,dir:1,depth:16},{front:-44,dir:-1,depth:16}];this.alleys=[-200,-110,-30,40,110,175,235];let e=-255,n=300,i=this.r;for(let r of t){let o=e;for(;o<n;){let a=7+Math.floor(i()*7),l=this.alleys.find(f=>f+3>o&&f-3<o+a);if(l!==void 0)if(o<l-3-2.5)a=l-3-o;else{o=l+3;continue}if(r.front===44&&o+a>40&&o<142){o=142;continue}let c=Math.min(o+a,n);this.townHouse(o,c,r),o=c}}for(let r=-240;r<290;r+=9)if(this.onPlateau(r,0)){this.spots.street.push(new A(r,0,(i()-.5)*10));for(let o of[38,-38])this.onPlateau(r,o)&&this.spots.street.push(new A(r,0,o+(i()-.5)*6))}for(let r of this.alleys)for(let o=-60;o<=60;o+=10)this.onPlateau(r,o)&&this.spots.street.push(new A(r,0,o))}onPlateau(t,e,n=0){for(let[i,r]of[[0,0],[n,n],[-n,n],[n,-n],[-n,-n]])if(jn(t+i,e+r)<-.01||!no(t+i,e+r))return!1;return!0}townHouse(t,e,n){let i=this.r,{front:r,dir:o,depth:a}=n,l=r+o*a,c=Math.min(r,l),f=Math.max(r,l);if(!this.onPlateau(t,c)||!this.onPlateau(e,c)||!this.onPlateau(t,f)||!this.onPlateau(e,f))return;let d=3.6,h=3.5,u=i()<.15?2:i()<.6?3:4,p=3.1,x=d+u*p,m=.85+i()*.2,g=new Dt(Cl[Math.floor(i()*Cl.length)]),y=e-t,v=y/Math.max(1,Math.round(y/3.4)),M=a/Math.max(1,Math.round(a/3.4)),E=this.b;E.facade.setColor(g),E.facade.box(t,d,c,e,x,f,{su:v,suz:M,sv:p,vOff:d,ux0:t,uz0:c,faces:"nsew"});let S=o>0?r:r-h,_=o>0?r+h:r;E.stone.setColor(g.clone().multiplyScalar(.92)),E.stone.box(t,d-.05,S,e,d,_,{faces:"b"});let w=o>0?r+h:c,D=o>0?f:r-h;E.shop.setColor(g),E.shop.box(t,0,w,e,d,D,{su:y,sv:d,ux0:t,uz0:w,suz:D-w,faces:o>0?"n":"s"}),E.facade.setColor(g),E.facade.box(t,0,w,e,d,D,{su:v,suz:M,sv:p,vOff:0,ux0:t,uz0:c,faces:(o>0?"s":"n")+"ew"}),E.stone.setColor(g.clone().multiplyScalar(.95)),E.stone.box(t,0,S,t+.01,d,_,{faces:"e"}),E.stone.box(e-.01,0,S,e,d,_,{faces:"w"});let P=Math.max(1,Math.round(y/5.5)),N=.9,B=g.clone().multiplyScalar(.88),O=o>0?r:r-N,L=o>0?r+N:r;for(let q=0;q<=P;q++){let xt=t+y*q/P,tt=Math.max(t,xt-N/2),at=Math.min(e,xt+N/2);if(E.stone.setColor(B),E.stone.box(tt,0,O,at,d,L,{faces:"nsewt"}),this.collision.add(new xe(tt,0,O,at,d,L)),q<P){let dt=at,Ut=t+y*(q+1)/P-N/2;E.stone.setColor(B),E.stone.archFill(dt,Math.min(Ut,e),r,2.5,d,.85,N,o,"x"),this.spots.arcade.push(new A((dt+Ut)/2,0,r+o*(h*.55)))}}E.stone.setColor(B),E.stone.box(t,d+0,r-(o>0?.25:-0),e,d+.35,r+(o>0?0:.25),{faces:o>0?"nt":"st"});let Y=new Dt(Pl[Math.floor(i()*Pl.length)]);E.roof.setColor(Y);let J=E.roof.gableRoof(t,c,e,f,x,m,"z",.7);if(E.facade.setColor(g),E.facade.gableEnds(t,c,e,f,x,m,"z",M,p,d),i()<.6){let q=t+1+i()*(y-3),xt=(c+f)/2+(i()-.5)*a*.4,tt=x+(a/2-Math.abs(xt-(c+f)/2))*m;E.stone.setColor("#b5a58a"),E.stone.box(q,tt-1,xt-.5,q+1,tt+1.6,xt+.5,{faces:"nsewt"})}if(y>8&&i()<.7){let q=t+y/2-1.3,xt=t+y/2+1.3,tt=r+o*1.2,at=x+1.2*m,dt=Math.min(tt,tt+o*2.2),Ut=Math.max(tt,tt+o*2.2);E.facade.setColor(g),E.facade.box(q,at-.3,dt,xt,at+2.2,Ut,{su:2.6,sv:2.8,vOff:at-.45,ux0:q,faces:o>0?"new":"sew"}),E.roof.setColor(Y),E.roof.gableRoof(q,dt,xt,Ut,at+2.2,.7,"x",.25)}this.collision.add(new xe(t,d,c,e,J,f,{roof:{axis:"z",center:(c+f)/2,half:a/2,eave:x,slope:m},tag:"house"})),this.collision.add(new xe(t,0,w,e,d,D,{tag:"house"})),this.spots.roof.push(new A((t+e)/2,J,(c+f)/2))}buildTowers(){let t=(e,n,i,r,o)=>{let a=e-6,l=e+6,c=-10,f=10,d=7,h=3.5,u=n,p=this.b.stone;p.setColor(i),p.box(a,0,c,l,d+.01,-h,{faces:"nsewt"}),p.box(a,0,h,l,d+.01,f,{faces:"nsewt"}),p.archFill(-h,h,a,d-1.6,d,1.4,12,1,"z"),p.box(a,d,c,l,u*.45,f,{faces:"nsewb"}),p.setColor(r),p.box(a,u*.45,c,l,u,f,{faces:"nsewt"}),this.collision.add(new xe(a,0,c,l,d,-h,{tag:"tower"})),this.collision.add(new xe(a,0,h,l,d,f,{tag:"tower"})),this.collision.add(new xe(a,d,c,l,u,f,{tag:"tower"}));let x=this.b.roof;x.setColor("#d9a090");let m=6.5;p.setColor(i);for(let[E,S]of[[a,c],[l-1,c],[a,f-1],[l-1,f-1]])p.box(E,u,S,E+1,u+m,S+1,{faces:"nsew"}),this.collision.add(new xe(E,u,S,E+1,u+m,S+1));p.box(a,u+m,c,l,u+m+.6,f,{faces:"nsewb"}),p.box(a,u,c,a+.3,u+1.1,f,{faces:"nsewt"}),p.box(l-.3,u,c,l,u+1.1,f,{faces:"nsewt"}),p.box(a,u,c,l,u+1.1,c+.3,{faces:"nsewt"}),p.box(a,u,f-.3,l,u+1.1,f,{faces:"nsewt"}),this.collision.add(new xe(a,u+m,c,l,u+m+.6,f)),u+=m+.6;let g=[e,u+14,0],y=[[a-.5,u,c-.5],[l+.5,u,c-.5],[l+.5,u,f+.5],[a-.5,u,f+.5]];for(let E=0;E<4;E++)x.tri(y[(E+1)%4],y[E],g,[0,0],[6,0],[3,7]);this.spots.tower.push(new A(e,u-m-.6,0));let v=new X(new Pn(3,32),new ue({map:_d()}));for(let E of[-1,1]){let S=v.clone();S.position.set(e+E*6.05,(u-m)*.7,0),S.rotation.y=E*Math.PI/2,this.scene.add(S)}let M=new X(new ge(.8,16,12),new Qt({color:"#ffd23f",metalness:.7,roughness:.3}));M.position.set(e,u+14.5,0),this.scene.add(M)};t(-60,34,"#d8cfae","#d96c3f","Zytglogge"),t(-150,30,"#d8cfae","#e8d7a8","K\xE4figturm")}buildMuenster(){let t=this.b.stone,e=new Dt("#c9c4a2"),n=78,i=138,r=46,o=64,a=20;this.b.facade.setColor(e),t.setColor(e),t.box(n,0,r,i,a,o,{faces:"nsewt"});for(let m=n+4;m<i;m+=7)t.box(m,0,r-1.5,m+1.4,a-4,r,{faces:"nsewt"}),t.box(m,0,o,m+1.4,a-4,o+1.5,{faces:"nsewt"});let l=["#4361ee","#f72585","#ffd60a","#4cc9f0"];for(let m=n+6.5;m<i-2;m+=7)t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,r-.02,5,14,3,.01,-1,"x",6),t.setColor(l[Math.floor(this.r()*l.length)]),t.archFill(m-1.5,m+1.5,o+.02,5,14,3,.01,1,"x",6);this.b.roof.setColor("#9aa7a0");let c=this.b.roof.gableRoof(n,r,i,o,a,1.1,"z",.5);t.setColor(e),t.gableEnds(n,r,i,o,a,1.1,"z"),this.collision.add(new xe(n,0,r,i,c,o,{roof:{axis:"z",center:(r+o)/2,half:(o-r)/2,eave:a,slope:1.1},tag:"house"})),this.spots.roof.push(new A(108,c,55));let f=63,d=78,h=47.5,u=62.5;t.setColor(e),t.box(f,0,h,d,48,u,{faces:"nsewt"}),t.setColor("#5a4632"),t.archFill(h+4,u-4,f-.02,.01,9,8,.01,-1,"z",8),this.collision.add(new xe(f,0,h,d,48,u,{tag:"tower"}));let p=new X(new Zt(5.5,6.5,18,8),new ue({color:e}));p.position.set((f+d)/2,57,(h+u)/2),p.castShadow=!0,this.scene.add(p);let x=new X(new Ke(5.5,32,8),new ue({color:"#b9b394"}));x.position.set((f+d)/2,82,(h+u)/2),x.castShadow=!0,this.scene.add(x),this.collision.add(new xe(f+2,48,h+2,d-2,66,u-2,{tag:"tower"})),this.spots.tower.push(new A(f+1.5,48,h+1.5)),this.spots.tower.push(new A(d-1.5,48,u-1.5));for(let m=44;m<60;m+=5)for(let g=48;g<64;g+=5)this.spots.square.push(new A(m,0,g));for(let m=80;m<140;m+=8)this.spots.square.push(new A(m,0,67))}bridge(t,e,n,i,r){let o=this.b.stone,a=new Dt("#cbbf9c"),l=r/2,c=(u,p,x,m,g,y,v="nsewtb")=>{t==="z"?o.box(i+x,p,u,i+y,g,m,{faces:v}):o.box(u,p,i+x,m,g,i+y,{faces:v})},f=(u,p,x,m,g,y,v)=>{t==="z"?this.collision.add(new xe(i+x,p,u,i+y,g,m,v)):this.collision.add(new xe(u,p,i+x,m,g,i+y,v))};o.setColor(a),c(e,-1.6,-l,n,.05,l),f(e,-1.6,-l,n,.05,l,{tag:"bridge"}),o.setColor("#bcb08c"),c(e,.05,-l,n,1.1,-l+.4,"nsewt"),c(e,.05,l-.4,n,1.1,l,"nsewt"),f(e,0,-l,n,1.1,-l+.4),f(e,0,l-.4,n,1.1,l);let d=n-e,h=Math.max(2,Math.round(d/16));o.setColor(a.clone().multiplyScalar(.9));for(let u=1;u<h;u++){let p=e+d*u/h,x=t==="z"?jn(i,p):jn(p,i);x>-.5||(c(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3,"nsewt"),f(p-1.5,x-1,-l+.3,p+1.5,-1.6,l-.3))}for(let u=0;u<h;u++){let p=e+d*u/h+1.5,x=e+d*(u+1)/h-1.5,m=(p+x)/2,g=Math.max(t==="z"?jn(i,m):jn(m,i),-9);if(!(g>-1))for(let y of[-l+.3,l-.3])o.archFill(p,x,i+y,g+2,-1.6,Math.max(1,-g-5),.01,1,t==="z"?"z":"x",12)}for(let u=e+4;u<n;u+=14)for(let p of[-l+.2,l-.2]){let x=t==="z"?[i+p,0,u]:[u,0,i+p];o.setColor("#2f4858"),o.box(x[0]-.12,1.1,x[2]-.12,x[0]+.12,4.2,x[2]+.12,{faces:"nsew"}),o.setColor("#ffe58f"),o.box(x[0]-.35,4.2,x[2]-.35,x[0]+.35,4.9,x[2]+.35)}for(let u=e+6;u<n-4;u+=10)this.spots.bridge.push(t==="z"?new A(i+(this.r()-.5)*4,.05,u):new A(u,.05,i+(this.r()-.5)*4))}buildBridges(){this.bridge("z",-126,-64,-110,11),this.bridge("z",64,126,-30,12),this.bridge("x",302,372,0,10),this.bridge("z",-126,-64,175,8);for(let t=-300;t<240;t+=14)for(let e of[-110,110,-80,80]){let n=jn(t,e);n>-6&&n<-2&&this.spots.bank.push(new A(t,n,e))}for(let t=-300;t<240;t+=12)for(let e of[-140,140])this.spots.bank.push(new A(t,0,e))}buildFountainsAndProps(){let t=this.b.stone;[-215,-125,-95,5,72,150,215].forEach((a,l)=>{let c=l%2?4:-4,f=new X(new Zt(2.4,2.6,.9,8),new ue({color:"#cfc5a3"}));f.position.set(a,.45,c),f.castShadow=f.receiveShadow=!0,this.scene.add(f);let d=new X(new Zt(2.1,2.1,.05,8),new Xi({color:"#5fd3e0",shininess:80}));d.position.set(a,.8,c),this.scene.add(d),t.setColor("#3f7f5f"),t.box(a-.35,.9,c-.35,a+.35,5,c+.35,{faces:"nsew"});let h=new ae,u=Pi[l%Pi.length],p=Pi[(l+3)%Pi.length],x=new X(new Zt(.45,.6,1.6,10),new ue({color:u}));x.position.y=.8;let m=new X(new ge(.4,14,10),new ue({color:"#ffd9b3"}));m.position.y=1.9;let g=new X(new Ke(.45,.8,10),new ue({color:p}));g.position.y=2.5;let y=new X(new ne(.05,.6,.9),new ue({color:p}));y.position.set(.6,2.2,.4),h.add(x,m,g,y),h.position.set(a,5,c),h.traverse(v=>{v.castShadow=!0}),this.scene.add(h),this.collision.add(new xe(a-2.3,0,c-2.3,a+2.3,.9,c+2.3,{tag:"fountain"})),this.collision.add(new xe(a-.5,.9,c-.5,a+.5,7.5,c+.5))});let n=[[-230,6],[-180,-6],[-135,7],[-80,-6],[-15,6],[25,-6],[55,5],[95,-6],[130,6],[190,-6],[255,5],[-200,38],[-110,-38],[-30,38],[40,-38],[110,38],[175,-38],[-175,-36],[70,36],[-200,0],[110,0]],i=new Zt(1.4,1.4,.15,24),r=new Zt(1.5,1.2,.5,24,1,!0);n.forEach(([a,l],c)=>{let f=new ae,d=new X(i,new ue({color:Pi[c%Pi.length]}));d.position.y=.55;let h=new X(r,new ue({color:"#2b2d42",side:Ee}));h.position.y=.25,f.add(d,h),f.position.set(a,0,l),f.traverse(p=>{p.castShadow=!0,p.receiveShadow=!0}),this.scene.add(f);let u=this.collision.add(new xe(a-1.4,0,l-1.4,a+1.4,.6,l+1.4,{tag:"trampoline",data:{mesh:d}}));this.trampolines.push(u)}),[[-230,-10],[-235,18],[46,50],[54,58],[-245,-5]].forEach(([a,l],c)=>{t.setColor("#8b5e34"),t.box(a-1.6,0,l-1,a+1.6,1,l+1,{faces:"nsewt"});for(let[f,d]of[[-1.5,-.9],[1.4,-.9],[-1.5,.8],[1.4,.8]])t.box(a+f,1,l+d,a+f+.1,2.4,l+d+.1,{faces:"nsew"});t.setColor(Pi[c%Pi.length]),t.box(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2),this.collision.add(new xe(a-1.6,0,l-1,a+1.6,1,l+1)),this.collision.add(new xe(a-1.8,2.4,l-1.2,a+1.8,2.6,l+1.2))});for(let a=-240;a<270;a+=30)for(let l of[8.5,-8.5]){if(!this.onPlateau(a,l))continue;t.setColor("#5b4636"),t.box(a-.08,9,l-.08+(l>0?-2.2:0),a+.08,9.16,l+.08+(l>0?0:2.2),{faces:"nsewtb"});let c=l>0?l-2.2:l+2.2;t.setColor("#e63946"),t.quad([a,9,c],[a,9,c+(l>0?1.1:-1.1)],[a,6.6,c+(l>0?1.1:-1.1)],[a,6.6,c]),t.setColor("#ffd166"),t.quad([a+.01,9,c+(l>0?.55:-.55)],[a+.01,9,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?1.1:-1.1)],[a+.01,6.6,c+(l>0?.55:-.55)])}}buildOuterHouses(){let t=this.r,e=0,n=0;for(this.outerHouses=[];e<55&&n<2e3;){n++;let i=(t()-.5)*2*370,r=(t()<.5?-1:1)*(130+t()*110),o=t()<.3?375+t()*5:i,a=10+t()*10,l=9+t()*6,c=o-a/2,f=r-l/2,d=o+a/2,h=r+l/2,u=!0;for(let[E,S]of[[c,f],[d,f],[c,h],[d,h]])(Math.abs(jn(E,S))>.01||no(E,S)||io(E,S)<30)&&(u=!1);for(let[E,S]of[[-110,-130],[-30,130],[175,-130],[380,0]])Math.hypot(o-E,r-S)<26&&(u=!1);for(let E of this.outerHouses)Math.abs(E[0]-o)<(a+E[2])/2+6&&Math.abs(E[1]-r)<(l+E[3])/2+6&&(u=!1);if(!u)continue;this.outerHouses.push([o,r,a,l]),e++;let x=(2+Math.floor(t()*2))*3.1,m=.8,g=new Dt(Cl[Math.floor(t()*Cl.length)]),y=a/Math.max(1,Math.round(a/3.4)),v=l/Math.max(1,Math.round(l/3.4));this.b.facade.setColor(g),this.b.facade.box(c,0,f,d,x,h,{su:y,suz:v,sv:3.1,ux0:c,uz0:f,faces:"nsew"}),this.b.roof.setColor(Pl[Math.floor(t()*Pl.length)]);let M=this.b.roof.gableRoof(c,f,d,h,x,m,"z",.6);this.b.facade.gableEnds(c,f,d,h,x,m,"z",v,3.1,0),this.collision.add(new xe(c,0,f,d,M,h,{roof:{axis:"z",center:r,half:l/2,eave:x,slope:m},tag:"house"})),this.spots.roof.push(new A(o,M,r))}}buildTrees(){let t=this.r,e=[],n=0;for(;e.length<420&&n<6e3;){n++;let p=(t()-.5)*2*410,x=(t()-.5)*2*290,m=jn(p,x),g=io(p,x);if(g<17||no(p,x)&&g>25&&!(p<-262)||p<-262&&Math.abs(x)<60&&no(p,x)&&t()<.6)continue;let y=!0;for(let v of this.outerHouses)Math.abs(v[0]-p)<v[2]/2+3&&Math.abs(v[1]-x)<v[3]/2+3&&(y=!1);for(let[v,M,E,S]of[[-110,-95,8,40],[-30,95,8,40],[337,0,40,8],[175,-95,6,40]])Math.abs(p-v)<E&&Math.abs(x-M)<S&&(y=!1);y&&e.push([p,m,x,.8+t()*.7])}let i=new Zt(.25,.4,3,6);i.translate(0,1.5,0);let r=new _n(2.6,1);r.translate(0,4.6,0);let o=new Je(i,new ue({color:"#7a5434"}),e.length),a=new Je(r,new ue({color:"#ffffff",flatShading:!0}),e.length),l=new le,c=new ze,f=new A,d=new A,h=["#5fb544","#77c94b","#4fa63b","#8fd14f","#3e9a4a"],u=new Dt;e.forEach(([p,x,m,g],y)=>{d.set(p,x-.2,m),f.set(g,g,g),c.setFromAxisAngle(new A(0,1,0),t()*6.28),l.compose(d,c,f),o.setMatrixAt(y,l),a.setMatrixAt(y,l),a.setColorAt(y,u.set(h[y%h.length])),this.collision.add(new xe(p-.4*g,x-1,m-.4*g,p+.4*g,x+3*g,m+.4*g))}),o.castShadow=a.castShadow=!0,a.receiveShadow=!0,this.scene.add(o,a)}finishMeshes(){for(let t of Object.keys(this.b)){let e=new X(this.b[t].build(),this.mat[t]);e.castShadow=!0,e.receiveShadow=!0,this.scene.add(e)}this.b=null}update(t,e,n){this.waterTex.offset.x=n*.05%1,this.waterTex.offset.y=Math.sin(n*.3)*.02;for(let i of this.clouds)i.position.x+=t*4,i.position.x>1300&&(i.position.x=-1300);this.sun.position.copy(e).add(this.sunOffset),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grassField&&this.grassField.update(e,n)}isInWater(t,e,n){return Dn?e<Xe+.1&&Dn.isWater(t,n):e<Xe+.1&&io(t,n)<17}};function A_(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Hd=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function C_(s){let t=(n,i)=>{let r=Math.sin(n*127.1+i*311.7+s*.001)*43758.5453;return r-Math.floor(r)},e=(n,i)=>{let r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=a*a*(3-2*a),f=l*l*(3-2*l),d=t(r,o),h=t(r+1,o),u=t(r,o+1),p=t(r+1,o+1);return(d*(1-c)+h*c)*(1-f)+(u*(1-c)+p*c)*f};return(n,i)=>{let r=0,o=.5,a=1;for(let l=0;l<4;l++)r+=e(n*a,i*a)*o,a*=2.03,o*=.5;return r/.9375}}var P_=s=>{let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2},Fh=s=>{if(P_(s)>=0)return s;let t=[];for(let e=s.length-2;e>=0;e-=2)t.push(s[e],s[e+1]);return t},ji=(s,t,e,n,i=0)=>{let r=Math.cos(i),o=Math.sin(i),a=[];for(let[l,c]of[[-e,-n],[e,-n],[e,n],[-e,n]])a.push(+(s+l*r-c*o).toFixed(2),+(t+l*o+c*r).toFixed(2));return Fh(a)},I_=(s,t,e,n,i,r)=>{let o=i-e,a=r-n,l=o*o+a*a||1,c=Math.max(0,Math.min(1,((s-e)*o+(t-n)*a)/l));return Math.hypot(s-e-o*c,t-n-a*c)},Od={x:390,z:270};function Bd(s){let t=A_(s),e=C_(s%1e5),n=Od.x,i=Od.z,r=(t()-.5)*140,o=30+t()*40,a=.006+t()*.004,l=t()*6.28,c=10+t()*15,f=.017+t()*.01,d=t()*6.28,h=22,u=I=>r+o*Math.sin(I*a+l)+c*Math.sin(I*f+d),p=(I,V)=>{let W=o*a*Math.cos(I*a+l)+c*f*Math.cos(I*f+d);return Math.abs(V-u(I))/Math.sqrt(1+W*W)},x=(I,V)=>Math.max(0,e(I/170+11,V/170+7)*46-16),m=[];for(let I=0;I<800&&m.length<6;I++){let V=(t()-.5)*2*(n-90),W=(t()-.5)*2*(i-80);p(V,W)<h+70||m.some($=>Math.hypot($.x-V,$.z-W)<185)||m.push({x:V,z:W,R:55+t()*25,h:Math.min(6,x(V,W))})}let g=null,y=-1;for(let I=0;I<600;I++){let V=(t()-.5)*2*(n-70),W=(t()-.5)*2*(i-70);if(p(V,W)<h+80||m.some(rt=>Math.hypot(rt.x-V,rt.z-W)<rt.R+90))continue;let $=x(V,W);$>y&&(y=$,g={x:V,z:W,h:Math.min(18,$)})}g||(g={x:n-120,z:-i+110,h:6});let v=[...m.map(I=>({x:I.x,z:I.z,R:I.R+10,h:I.h})),{x:g.x,z:g.z,R:52,h:g.h}],M=(I,V)=>{let W=x(I,V);W*=Hd(h+4,h+70,p(I,V));for(let rt of v){let Pt=Math.hypot(I-rt.x,V-rt.z);Pt<rt.R+45&&(W=rt.h+(W-rt.h)*Hd(rt.R,rt.R+45,Pt))}let $=Math.max(Math.abs(I)-n,Math.abs(V)-i,0);return W+$*.9},E=[],S=[],_=[],w=[],D=[],P=[],N=[],B=(I,V,W)=>P.every(([$,rt,Pt])=>Math.hypot($-I,rt-V)>Pt+W)&&N.every(([$,rt,Pt,G,H])=>I_(I,V,$,rt,Pt,G)>W*.75+H/2+.6),O=(I,V,W)=>{S.push([V,0,0,I.map($=>+$.toFixed(2)),W]);for(let $=0;$+3<I.length;$+=2)N.push([I[$],I[$+1],I[$+2],I[$+3],V])},L=(I,V,W,$,rt)=>{let Pt=Math.hypot($,rt)/2;if(!B(I,V,Pt)||p(I,V)<h+12)return!1;P.push([I,V,Pt]);let G=5+t()*3.5+(t()<.2?3:0);return E.push([G,0,5,ji(I,V,$/2,rt/2,W)]),!0};m.forEach((I,V)=>{O([I.x-13,I.z,I.x+13,I.z],10,"Dorfplatz"),O([I.x,I.z-13,I.x,I.z+13],10,"Dorfplatz"),O([I.x-13,I.z-13*.6,I.x+13,I.z-13*.6],8,"Dorfplatz"),O([I.x-13,I.z+13*.6,I.x+13,I.z+13*.6],8,"Dorfplatz"),w.push([+(I.x+5).toFixed(1),+(I.z+5).toFixed(1)]),P.push([I.x,I.z,14]);let $=4+Math.floor(t()*3),rt=t()*6.28;I.lanes=[];for(let T=0;T<$;T++){let ft=rt+T/$*6.28+(t()-.5)*.4,Z=[];for(let Mt=13;Mt<=I.R+8;Mt+=12)Z.push(I.x+Math.cos(ft)*Mt+(t()-.5)*2,I.z+Math.sin(ft)*Mt+(t()-.5)*2);O(Z,5,"Gasse"),I.lanes.push([ft,Z])}let Pt=[],G=I.R*.62;for(let T=0;T<=18;T++){let ft=T/18*6.28;Pt.push(I.x+Math.cos(ft)*G,I.z+Math.sin(ft)*G)}O(Pt,4.5,"Ringgasse");for(let[T,ft]of I.lanes)for(let Z=21;Z<I.R;Z+=11+t()*4)for(let Mt of[1,-1]){let nt=7+t()*4,Nt=6.5+t()*3.5,Rt=2.5+1.2+Nt/2,gt=I.x+Math.cos(T)*Z-Math.sin(T)*Rt*Mt,C=I.z+Math.sin(T)*Z+Math.cos(T)*Rt*Mt;L(gt,C,T,nt,Nt)}for(let T=0;T<26;T++){let ft=T/26*6.28,Z=T%2?1:-1,Mt=7+t()*3,nt=6.5+t()*3,Nt=2.25+1.2+nt/2;L(I.x+Math.cos(ft)*(G+Nt*Z),I.z+Math.sin(ft)*(G+Nt*Z),ft+Math.PI/2,Mt,nt)}for(let T=0;T<30;T++){let ft=t()*6.28,Z=I.R*(.8+t()*.3),Mt=I.x+Math.cos(ft)*Z,nt=I.z+Math.sin(ft)*Z;if(B(Mt,nt,5)){P.push([Mt,nt,5]),E.push([17+t()*8,0,1,ji(Mt,nt,3.2,3.2,ft)]),I.tower=[Mt,nt];break}}let H=[];for(let T=0;T<16;T++){let ft=T/16*6.28;H.push(I.x+Math.cos(ft)*(I.R+6),I.z+Math.sin(ft)*(I.R+6))}D.push(Fh(H.map(T=>+T.toFixed(1)))),I.name=V});{let{x:I,z:V}=g,W=34,$=1.6,rt=(Pt,G,H,T)=>E.push([g.h+11,g.h-2,6,ji(Pt,G,H,T)]);rt(I,V-W,W,$),rt(I-W,V,$,W),rt(I+W,V,$,W),rt(I-W/2-3,V+W,W/2-3,$),rt(I+W/2+3,V+W,W/2-3,$);for(let[Pt,G]of[[-1,-1],[1,-1],[-1,1],[1,1]])E.push([g.h+19,g.h-2,7,ji(I+Pt*W,V+G*W,4.5,4.5)]);E.push([g.h+26,g.h-2,7,ji(I,V-8,9,9)]),O([I-22,V+14,I+22,V+14],9,"Burghof"),O([I,V+6,I,V+W+30],6,"Burgweg"),P.push([I,V,W+6])}let Y=[...m.map(I=>[I.x,I.z,I.R]),[g.x,g.z+34+30,0]],J=[],q=[0];for(;q.length<Y.length;){let I=1/0,V=null;for(let W of q)for(let $=0;$<Y.length;$++){if(q.includes($))continue;let rt=Math.hypot(Y[W][0]-Y[$][0],Y[W][1]-Y[$][1]);rt<I&&(I=rt,V=[W,$])}J.push(V),q.push(V[1])}Y.length>3&&J.push([0,Y.length-2]);let xt=[],tt=(I,V,W,$,rt,Pt)=>{let G=Math.hypot(W-I,$-V),H=Math.max(2,Math.round(G/4)),T=-($-V)/G,ft=(W-I)/G,Z=(t()-.5)*G*.18,Mt=t()*6.28,nt=[];for(let b=0;b<=H;b++){let F=b/H,ht=Math.sin(F*Math.PI)*Z+Math.sin(F*9+Mt)*3*Math.sin(F*Math.PI);nt.push([I+(W-I)*F+T*ht,V+($-V)*F+ft*ht])}let Nt=[],Rt=!1,gt=null,C=()=>{if(Nt.length>=2){let b=[];for(let F=0;F<Nt.length;F+=2)b.push(...Nt[F]);(Nt.length-1)%2&&b.push(...Nt[Nt.length-1]),O(b,rt,Pt)}Nt=[]};for(let b of nt){let F=p(b[0],b[1])<h+3;if(F&&!Rt&&(C(),Rt=!0),!F&&Rt&&(Rt=!1,gt)){let ht=[gt[0],gt[1],b[0],b[1]];S.push([7,1,1,ht.map(it=>+it.toFixed(2)),"Alte Br\xFCcke"]),xt.push(ht)}F||(Nt.push(b),gt=b)}C()};for(let[I,V]of J){let[W,$,rt]=Y[I],[Pt,G,H]=Y[V],T=Math.hypot(Pt-W,G-$),ft=(Pt-W)/T,Z=(G-$)/T;tt(W+ft*rt*.9,$+Z*rt*.9,Pt-ft*H*.9,G-Z*H*.9,5,"Pfad")}if(!xt.length){let I=(t()-.5)*160;tt(I,u(I)-110,I+20,u(I+20)+110,6,"Pfad")}for(let I of[1,-1]){let V=[];for(let $=-n+10;$<=n-10;$+=8)V.push($,u($)+I*(h+9));let W=[];for(let $=0;$<V.length;$+=2)B(V[$],V[$+1],1)?W.push(V[$],V[$+1]):(W.length>=4&&O(W,4,"Uferweg"),W=[]);W.length>=4&&O(W,4,"Uferweg")}let at=[];for(let I=0;I<400&&at.length<12;I++){let V=(t()-.5)*2*(n-40),W=(t()-.5)*2*(i-40);if(p(V,W)<h+20||!B(V,W,14))continue;let $=M(V,W),rt=t()*3.14;for(let Pt=0;Pt<3+Math.floor(t()*4);Pt++){let G=V+(t()-.5)*18,H=W+(t()-.5)*18;t()<.55?E.push([$+3+t()*7,$-2,6,ji(G,H,1.1,1.1,rt)]):E.push([$+2+t()*3.5,$-2,6,ji(G,H,4+t()*3,.8,rt+(t()<.5?0:1.57))])}P.push([V,W,14]),at.push([V,W])}let dt=[];for(let I=0;I<300&&dt.length<14;I++){let V=(t()-.5)*2*n,W=(t()-.5)*2*i,$=28+t()*45;if(p(V,W)<h+10||m.some(Pt=>Math.hypot(Pt.x-V,Pt.z-W)<Pt.R+$)||Math.hypot(g.x-V,g.z-W)<60+$)continue;let rt=[];for(let Pt=0;Pt<14;Pt++){let G=Pt/14*6.28,H=$*(.7+t()*.4);rt.push(+(V+Math.cos(G)*H).toFixed(1),+(W+Math.sin(G)*H).toFixed(1))}_.push(Fh(rt)),dt.push([V,W,$])}let Ut=[],_t=[];for(let I=-560;I<=560;I+=8)Ut.push(I,+(u(I)-h).toFixed(2)),_t.push(I,+(u(I)+h).toFixed(2));let z=[[...Ut,...(()=>{let I=[];for(let V=_t.length-2;V>=0;V-=2)I.push(_t[V],_t[V+1]);return I})()]],lt=[...m].sort((I,V)=>Math.hypot(I.x,I.z)-Math.hypot(V.x,V.z)),pt=I=>lt[I%lt.length],yt=(I,V,W)=>{let $=Math.hypot(I,V)||1;return[I-I/$*W,V-V/$*W]},mt=(I,V,W=230,$=100)=>({start:yt(I,V,$),region:{c:[I,V],r:W},boss:[I,V]}),St=xt[Math.floor(xt.length/2)]||[0,u(0)-30,0,u(0)+30],Gt=[(St[0]+St[2])/2,(St[1]+St[3])/2],Ft=Math.abs(Gt[0])>150?-Gt[0]*.6:Gt[0]>0?Gt[0]-200:Gt[0]+200,Wt=at.length?at[Math.floor(t()*at.length)]:[0,0],Xt=dt.length?dt.reduce((I,V)=>V[2]>I[2]?V:I):[0,0],ct=pt(2).tower||[pt(2).x,pt(2).z],wt=[mt(pt(0).x,pt(0).z),{...mt(Gt[0],Gt[1],240,90),start:(()=>{let I=St[0]-St[2],V=St[1]-St[3],W=Math.hypot(I,V)||1;return[Gt[0]+I/W*75,Gt[1]+V/W*75]})()},mt(pt(1).x,pt(1).z,220),mt(ct[0],ct[1],230),mt(Ft,u(Ft)+h+9,300),mt(Wt[0],Wt[1],260,110),mt(Xt[0],Xt[1],260,110),mt(g.x,g.z+20,300,140)];return{style:"fantasy",seed:s,buildings:E,roads:S,water:z,green:_,village:D,tram:[],fountains:w,names:{},credit:"",terrain:M,riverDist:p,riverZ:u,riverHW:h,castle:g,villages:m,anchors:wt}}var Dl=["#ff5964","#ffe74c","#35a7ff","#6bf178","#ff9f1c","#c77dff","#ff70a6","#ffffff"],Nl=class{constructor(t){this.max=2500;let e=new Be(.22,.14);this.mesh=new Je(e,new ue({side:Ee}),this.max),this.mesh.instanceMatrix.setUsage(Fs),this.mesh.frustumCulled=!1,t.add(this.mesh),this.p=[];let n=new Dt;for(let i=0;i<this.max;i++)this.p.push({alive:!1,pos:new A,vel:new A,rot:new nn,spin:new A,life:0,kind:0,scale:1,grow:0}),this.mesh.setColorAt(i,n.set(Dl[i%Dl.length]));this.next=0,this.puffMax=400,this.puffMesh=new Je(new _n(.5,1),new ue({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1}),this.puffMax),this.puffMesh.instanceMatrix.setUsage(Fs),this.puffMesh.frustumCulled=!1,t.add(this.puffMesh),this.puffs=[];for(let i=0;i<this.puffMax;i++)this.puffs.push({alive:!1,pos:new A,vel:new A,life:0,max:1,size:1,grav:0}),this.puffMesh.setColorAt(i,n.set("#ffffff"));this.nextPuff=0,this._m=new le,this._q=new ze,this._s=new A,this._zero=new le().makeScale(0,0,0);for(let i=0;i<this.max;i++)this.mesh.setMatrixAt(i,this._zero);for(let i=0;i<this.puffMax;i++)this.puffMesh.setMatrixAt(i,this._zero)}confetti(t,e=80,n=9,i=null){let r=new Dt;for(let o=0;o<e;o++){let a=this.next;this.next=(this.next+1)%this.max;let l=this.p[a];l.alive=!0,l.pos.copy(t);let c=Math.random()*Math.PI*2,f=Math.random()*.9+.1;l.vel.set(Math.cos(c)*n*f,n*(.5+Math.random()*.9),Math.sin(c)*n*f),l.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),l.spin.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),l.life=3+Math.random()*2,l.scale=1+Math.random()*.8,i?this.mesh.setColorAt(a,r.set(i[o%i.length])):this.mesh.setColorAt(a,r.set(Dl[Math.random()*Dl.length|0]))}this.mesh.instanceColor.needsUpdate=!0}puff(t,e,n=1,i=.6,r="#ffffff",o=0){let a=this.nextPuff;this.nextPuff=(this.nextPuff+1)%this.puffMax;let l=this.puffs[a];l.alive=!0,l.pos.copy(t),l.vel.copy(e),l.life=i,l.max=i,l.size=n,l.grav=o,this.puffMesh.setColorAt(a,new Dt(r)),this.puffMesh.instanceColor.needsUpdate=!0}dust(t,e=6,n="#e8e0cc"){for(let i=0;i<e;i++)this.puff(t,new A((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3),.4+Math.random()*.4,.5,n)}splash(t){for(let e=0;e<14;e++)this.puff(t,new A((Math.random()-.5)*4,4+Math.random()*5,(Math.random()-.5)*4),.25+Math.random()*.3,.9,"#bff3ff",14)}update(t,e){let n=this._m,i=this._q,r=this._s;for(let o=0;o<this.max;o++){let a=this.p[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.mesh.setMatrixAt(o,this._zero);continue}a.vel.y-=9*t,a.vel.multiplyScalar(1-2.2*t),a.vel.x+=Math.sin(a.life*7+o)*3*t,a.pos.addScaledVector(a.vel,t);let l=e(a.pos.x,a.pos.z,a.pos.y);a.pos.y<l+.02&&(a.pos.y=l+.02,a.vel.set(0,0,0),a.spin.multiplyScalar(.8)),a.rot.x+=a.spin.x*t,a.rot.y+=a.spin.y*t,a.rot.z+=a.spin.z*t,i.setFromEuler(a.rot);let c=a.scale*Math.min(1,a.life*2);r.set(c,c,c),n.compose(a.pos,i,r),this.mesh.setMatrixAt(o,n)}this.mesh.instanceMatrix.needsUpdate=!0,i.identity();for(let o=0;o<this.puffMax;o++){let a=this.puffs[o];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.puffMesh.setMatrixAt(o,this._zero);continue}a.vel.y-=a.grav*t,a.vel.multiplyScalar(1-1.5*t),a.pos.addScaledVector(a.vel,t);let l=a.life/a.max,c=a.size*(.4+(1-l)*1.2)*Math.min(1,l*3);r.set(c,c,c),n.compose(a.pos,i,r),this.puffMesh.setMatrixAt(o,n)}this.puffMesh.instanceMatrix.needsUpdate=!0}};var Ne={kiesel:{name:"Kiesel",icon:"\u{1FAA8}",color:"#b5b5b5",trail:null,desc:"unbegrenzt"},eis:{name:"Eisstein",icon:"\u{1F9CA}",color:"#9be7ff",trail:"#d8f6ff",desc:"friert 2 s ein"},klebe:{name:"Klebestein",icon:"\u{1F36F}",color:"#f2a33a",trail:"#ffd08a",desc:"halb so schnell"},magnet:{name:"Magnetstein",icon:"\u{1F9F2}",color:"#e63946",trail:"#ff9aa2",desc:"zielsuchend"}},Ii=["kiesel","eis","klebe","magnet"],zd=2,kd=1,Gd=6,Vd=28,Wd=5;var L_=4.5,zs=14,D_=18;function Xd(s,t,e,n,i=zs){let r=t.x,o=t.z,a=Math.hypot(r,o);if(e!==0&&a>.01){let l=e*D_;t.x+=-o/a*l*n,t.z+=r/a*l*n;let c=Math.hypot(t.x,t.z);t.x*=a/c,t.z*=a/c}t.y-=i*n,s.addScaledVector(t,n)}var Ul=class{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.list=[],this.stoneGeo=new ge(.11,8,6),this.stoneMat=new Qt({color:"#b5b5b5",roughness:.8}),this.foamGeo=new ge(.26,12,8),this.foamMats=["#ff70a6","#ff9f1c","#c77dff","#70d6ff"].map(r=>new Qt({color:r,roughness:.6})),this.trailGeo=new _e,this.kindMats={};for(let r of Object.keys(Ne))this.kindMats[r]=new Qt({color:Ne[r].color,roughness:r==="eis"?.1:.7,emissive:r==="kiesel"?"#000000":Ne[r].color,emissiveIntensity:.35});this.energyGeo=new xn(.06,.7,2,6),this.energyGeo.rotateX(Math.PI/2),this.energyMats={blitz:new we({color:"#bff8ff"}),pistolR:new we({color:"#ff7be3"}),pistolL:new we({color:"#7ff0ff"}),hyper:new we({color:"#ffd84a"})},this.homing=null,this.assist=null}spawn(t,e,n,i=0,r=zs){let o=t==="player",a=new X(o?this.stoneGeo:this.foamGeo,o?this.stoneMat:this.foamMats[Math.random()*this.foamMats.length|0]);a.castShadow=!0,a.position.copy(e),this.scene.add(a);let l={owner:t,pos:e.clone(),vel:n.clone(),curve:i,grav:r,mesh:a,life:6,start:e.clone(),dead:!1,trailT:0,damage:1};return this.list.push(l),l}setEnergy(t,e,n){t.mesh.geometry=this.energyGeo,t.mesh.material=this.energyMats[e],t.mesh.castShadow=!1,t.energy=!0,t.bounces=n,t.life=1.4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setRocket(t){this.rocketGeo||(this.rocketGeo=new xn(.09,.45,3,8),this.rocketGeo.rotateX(Math.PI/2),this.rocketMat=new we({color:"#ff7bf2"})),t.mesh.geometry=this.rocketGeo,t.mesh.material=this.rocketMat,t.mesh.castShadow=!1,t.rocket=!0,t.trailColor="#d9d4cc",t.life=4,t.mesh.lookAt(t.pos.clone().add(t.vel))}setFart(t){this.fartGeo||(this.fartGeo=new ge(.32,10,8),this.fartMat=new ue({color:"#9bd65a",emissive:"#4f7a1e",emissiveIntensity:.4,transparent:!0,opacity:.85})),t.mesh.geometry=this.fartGeo,t.mesh.material=this.fartMat,t.mesh.castShadow=!1,t.fart=!0,t.trailColor="#b5e07a"}setStone(t,e){t.stone=e,t.mesh.material=this.kindMats[e],e!=="kiesel"&&(t.mesh.scale.setScalar(1.4),t.trailColor=Ne[e].trail)}update(t,e){let i=t/4;for(let r of this.list){if(r.dead)continue;r.life-=t;let o=r.stone==="magnet"&&this.homing,a=!o&&r.owner==="player"&&this.assist;if(o||a){let l=o?this.homing(r):this.assist(r);if(l){let c=r.vel.length(),f=r.vel.clone().normalize(),d=l.clone().sub(r.pos).normalize(),h=f.angleTo(d),u=(o?Wd:L_)*t;if(h>1e-4){let p=Math.min(1,u/h);f.lerp(d,p).normalize(),r.vel.copy(f.multiplyScalar(c))}}}for(let l=0;l<4&&!r.dead;l++){let c=r.pos.x,f=r.pos.y,d=r.pos.z;if(Xd(r.pos,r.vel,r.curve,i,r.grav),e(r)){r.dead=!0;break}let h=this.world.collision,u=h.pointBlocked(r.pos.x,r.pos.y,r.pos.z);if(u&&r.bounces>0&&u.tag!=="trampoline"){let p=h.pointBlocked(r.pos.x,f,d),x=h.pointBlocked(c,r.pos.y,d),m=h.pointBlocked(c,f,r.pos.z);p&&(r.vel.x=-r.vel.x),x&&(r.vel.y=-r.vel.y),m&&(r.vel.z=-r.vel.z),!p&&!x&&!m&&r.vel.multiplyScalar(-1),r.pos.set(c,f,d),r.bounces--,r.mesh.lookAt(r.pos.clone().add(r.vel)),Math.random()<.5&&this.particles.puff(r.pos,new A(0,.5,0),.12,.25,"#bff8ff");continue}if(u){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.dust(r.pos,5),r.owner==="player"&&this.audio.thud(0),u.tag==="trampoline"&&u.data&&(u.data.mesh.userData.wobble=1);break}if(r.pos.y<Xe&&this.world.isInWater(r.pos.x,r.pos.y,r.pos.z)){r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r),this.particles.splash(new A(r.pos.x,Xe,r.pos.z));break}}if(r.life<=0&&!r.dead&&(r.dead=!0,r.rocket&&this.onRocket&&this.onRocket(r)),r.mesh.position.copy(r.pos),!r.energy&&r.owner==="player"&&(r.curve!==0||r.sniper||r.trailColor)&&(r.trailT-=t,r.trailT<=0)){r.trailT=r.sniper?.008:.03;let l=r.sniper?"#ffffff":r.trailColor||(r.curve>0?"#ffd166":"#8ecae6");this.particles.puff(r.pos,new A(0,.3,0),r.sniper?.08:r.fart?.35:r.rocket?.3:.12,r.sniper?.25:r.fart?.7:r.rocket?.8:.35,l)}}for(let r=this.list.length-1;r>=0;r--)this.list[r].dead&&(this.scene.remove(this.list[r].mesh),this.list.splice(r,1))}clear(){for(let t of this.list)this.scene.remove(t.mesh);this.list.length=0}},Fl=class{constructor(t){this.n=70,this.dots=new Je(new ge(.07,6,4),new we({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!0}),this.n),this.dots.frustumCulled=!1,this.dots.instanceMatrix.setUsage(Fs);let e=new Dt;for(let n=0;n<this.n;n++)this.dots.setColorAt(n,e.set("#ffffff"));t.add(this.dots),this.ring=new X(new Wi(.55,.8,32),new we({color:"#ffe74c",transparent:!0,opacity:.9,side:Ee,depthTest:!1})),this.ring.renderOrder=5,t.add(this.ring),this.visible=!1,this.m=new le,this.zero=new le().makeScale(0,0,0),this.hitEnemy=null,this.setVisible(!1)}setVisible(t){this.visible=t,this.dots.visible=t,this.ring.visible=t}update(t,e,n,i,r,o,a=zs){let l=t.clone(),c=e.clone(),f=1/60,d=0,h=0,u=null;this.hitEnemy=null;let p=new Dt,x=1/4;for(h=0;h<300;h++){for(let y=0;y<4;y++)Xd(l,c,n,f*x,a);let m=r(l);if(m){u=l.clone(),this.hitEnemy=m;break}if(i.collision.pointBlocked(l.x,l.y,l.z)||l.y<Xe&&i.isInWater(l.x,l.y,l.z)){u=l.clone();break}if(h%3===0&&d<this.n){let v=((h/3-o*8)%4+4)%4<1?1.5:1;this.m.makeScale(v,v,v).setPosition(l),this.dots.setMatrixAt(d,this.m),this.dots.setColorAt(d,p.set(n===0?"#ffffff":n>0?"#ffd166":"#8ecae6")),d++}}for(let m=d;m<this.n;m++)this.dots.setMatrixAt(m,this.zero);if(this.dots.instanceMatrix.needsUpdate=!0,this.dots.instanceColor&&(this.dots.instanceColor.needsUpdate=!0),u){this.ring.visible=this.visible,this.ring.position.copy(u);let m=i.collision.groundAt(u.x,u.z,u.y+.3,.5).h;Math.abs(m-u.y)<.5?(this.ring.position.y=m+.08,this.ring.rotation.set(-Math.PI/2,0,0)):this.ring.lookAt(t),this.ring.material.color.set(this.hitEnemy?"#ff3d3d":"#ffe74c");let g=this.hitEnemy?1.3+Math.sin(o*12)*.2:1;this.ring.scale.set(g,g,g)}else this.ring.visible=!1;return u}};function ks(s){return new Qt({color:s,roughness:.32,metalness:0})}function De(s,t=.75,e={}){return new Qt({color:s,roughness:t,...e})}function ro(s,t,e){let n=new ae;return n.position.set(s,t,e),n}function qd(){let s=new ae,t=new ae;s.add(t);let e=De("#f1c27d",.6),n=De("#1f5fbf",.85),i=De("#ffcd00",.6),r=De("#6b5a45"),o=De("#4a3020",.7),a=De("#f0cf6a",.75),l=De("#5a3a22",.6),c=De("#e0b84a",.3,{metalness:.7}),f=De("#123f8c",.9,{side:Ee}),d=pt=>{let yt=ro(pt,.9,0),mt=new X(new xn(.11,.42,4,8),r);mt.position.y=-.33;let St=new X(new Zt(.13,.14,.36,10),o);St.position.y=-.7;let Gt=new X(new ge(.13,10,8),o);Gt.scale.set(1,.6,1.4),Gt.position.set(0,-.84,.08);let Ft=new X(new Te(.14,.035,6,14),o);return Ft.rotation.x=Math.PI/2,Ft.position.y=-.52,yt.add(mt,St,Gt,Ft),yt},h=d(-.14),u=d(.14),p=new X(new Zt(.28,.34,.66,16),n);p.position.y=1.28;let x=new X(new Zt(.35,.46,.34,16,1,!0),n);x.position.y=.86;let m=new X(new Te(.46,.025,6,24),i);m.rotation.x=Math.PI/2,m.position.y=.69;let g=new X(new Te(.2,.05,8,18),i);g.rotation.x=Math.PI/2,g.position.y=1.6;let y=new X(new Zt(.355,.355,.09,16),l);y.position.y=1;let v=new X(new ne(.12,.1,.04),c);v.position.set(0,1,.35);let M=new X(new ne(.16,.18,.12),l);M.position.set(-.3,.9,.18),M.rotation.y=-.5;let E=new X(new ne(.07,.8,.02),l);E.position.set(0,1.3,.3),E.rotation.z=.7;let S=pt=>{let yt=ro(pt,1.52,0),mt=new X(new xn(.09,.3,4,8),n);mt.position.y=-.2;let St=new X(new xn(.075,.26,4,8),e);St.position.y=-.48;let Gt=new X(new ge(.09,10,8),l);return Gt.position.y=-.66,yt.add(mt,St,Gt),yt},_=S(-.38),w=S(.38),D=new X(new ge(.27,20,16),e);D.position.y=1.88,D.scale.set(1,1.05,1);let P=new X(new ge(.29,18,12,0,Math.PI*2,0,Math.PI*.52),a);P.position.set(0,1.9,-.02),P.rotation.x=-.25;let N=new X(new ge(.27,14,10),a);N.scale.set(1,1,.7),N.position.set(0,1.84,-.1);let B=new Ke(.07,.22,6),O=[];for(let pt=-2;pt<=2;pt++){let yt=new X(B,a);yt.position.set(pt*.08,2.08,.2),yt.rotation.set(1.9,0,pt*.25),O.push(yt)}let L=new we({color:"#2a1d14"}),Y=new X(new ge(.035,8,6),L),J=Y.clone();Y.position.set(-.095,1.9,.245),J.position.set(.095,1.9,.245);let q=new ne(.09,.02,.02),xt=new X(q,a),tt=new X(q,a);xt.position.set(-.095,1.96,.245),tt.position.set(.095,1.96,.245);let at=new X(new ge(.035,8,6),e);at.position.set(0,1.85,.27);let dt=new X(new Te(.05,.012,4,10,Math.PI),L);dt.position.set(0,1.79,.245),dt.rotation.z=Math.PI;let Ut=new Be(.5,.85,2,6);Ut.translate(0,-.42,0);let _t=new X(Ut,f),z=ro(0,1.62,-.3);z.add(_t),z.rotation.x=.12;let lt=new X(new ge(.16,10,8),l);return lt.position.set(.25,.95,-.3),t.add(h,u,p,x,m,g,y,v,M,E,_,w,D,P,N,...O,Y,J,xt,tt,at,dt,z,lt),s.traverse(pt=>{pt.isMesh&&(pt.castShadow=!0)}),s.userData={inner:t,legL:h,legR:u,armL:_,armR:w,cape:z,flashMats:[n,e]},s}function Hl(s={}){let t=new ae,e=new ae;t.add(e);let n=De(s.skin||"#e9b48f",.6),i=De(s.cloth||"#5d6b3f",.85),r=De(s.pants||"#3d4530",.85),o=De("#2b2420",.7),a=De(s.helmet||"#56603a",.55),l=De("#3a2c1e",.7),c=L=>{let Y=ro(L,.62,0),J=new X(new xn(.1,.34,4,8),r);J.position.y=-.26;let q=new X(new ne(.2,.16,.3),o);return q.position.set(0,-.56,.05),Y.add(J,q),Y},f=c(-.13),d=c(.13),h=new X(new Zt(.25,.27,.62,12),i);h.position.y=.95;let u=new X(new Zt(.275,.275,.08,12),l);u.position.y=.68;let p=L=>{let Y=ro(L,1.2,0),J=new X(new xn(.075,.36,4,8),i);J.position.y=-.24;let q=new X(new ge(.08,8,6),De("#3a3a32",.8));return q.position.y=-.48,Y.add(J,q),Y},x=p(-.36),m=p(.36);x.rotation.z=-.35,m.rotation.z=.35;let g=new X(new Zt(.08,.09,.12,8),n);g.position.y=1.31;let y=new X(new ge(.21,16,12),n);y.scale.set(1,1.08,1),y.position.y=1.5;let v=new we({color:"#1d1d1d"}),M=new X(new ge(.03,8,6),v),E=M.clone();M.position.set(-.075,1.53,.19),E.position.set(.075,1.53,.19);let S=new X(new ne(.2,.025,.02),De("#3a2a1e"));S.position.set(0,1.585,.2);let _=new ae,w=new X(new ge(.25,16,10,0,Math.PI*2,0,Math.PI/2),a),D=new X(new Zt(.3,.3,.035,18),a);if(_.add(w,D),_.position.y=1.6,s.plume){let L=new X(new Ke(.07,.35,8),De(s.plume,.6));L.position.y=.38,_.add(L)}let P=new ae,N=new X(new Zt(.035,.035,.3,8),De("#2f2f2f",.8)),B=new X(new xn(.08,.45,4,10),De(s.foam||"#ff7b3a",.7));B.position.y=-.36,P.add(N,B),P.position.set(0,-.56,.12),P.rotation.x=1.25,m.add(P),e.add(f,d,h,u,x,m,g,y,M,E,S,_);let O=(s.chambers||[]).map(L=>{let Y=new Qt({color:L.color||"#c9b26b",roughness:.3}),J=new X(new ge(L.r*.92,20,14),Y);J.position.set(L.pos[0],L.pos[1]+.15,L.pos[2]),J.scale.set(1,.95,.85);let q=new X(new Te(L.r*.9,L.r*.08,6,24),De("#2b2b2b",.5));return q.rotation.x=Math.PI/2,J.add(q),e.add(J),{mesh:J,mat:Y,local:new A(L.pos[0],L.pos[1]+.15,L.pos[2]),r:L.r,hp:L.hp||1,maxHp:L.hp||1,alive:!0,wobble:0}});return t.traverse(L=>{L.isMesh&&(L.castShadow=!0)}),t.userData={inner:e,legL:f,legR:d,armL:x,armR:m,hat:_,chambers:O,flashMats:O.map(L=>L.mat)},t}function Yd(s="#ffbe0b"){let t=new ae,e=new X(new Te(1.6,.45,12,32),ks(s));e.rotation.x=Math.PI/2,e.scale.set(1.5,1,1),e.position.y=.45;let n=new X(new Zt(1.7,1.7,.1,24),ks("#333333"));n.scale.set(1.5,1,1),n.position.y=.15;let i=new X(new Te(1.6,.47,6,32,Math.PI*2),ks("#ffffff"));return i.rotation.x=Math.PI/2,i.scale.set(1.5,1,.15),i.position.y=.45,t.add(e,n,i),t.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),t}function $d(){let s=new ae,t=new X(new ge(4,28,18),ks("#c77dff"));t.scale.set(2.4,1,1),t.position.y=6;let e=new X(new Te(4.02,.25,8,40),ks("#ffe74c"));e.rotation.y=Math.PI/2,e.position.y=6;let n=ks("#ff70a6");for(let[r,o]of[[0,0],[0,Math.PI/2]]){let a=new X(new ne(2.5,3.2,.3),n);a.position.set(-9,6,0),a.rotation.x=o,s.add(a)}let i=new X(new ne(3.2,.9,2),De("#8b5e34"));i.position.y=.45,s.add(t,e,i);for(let r of[-1.4,1.4])for(let o of[-.9,.9]){let a=new _e().setFromPoints([new A(r,.9,o),new A(r*1.5,2.5,o*1.5)]);s.add(new Gi(a,new bi({color:"#333"})))}return s.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),s.userData={hull:t},s}function Zd(s,t=1){return new Qt({color:s,emissive:s,emissiveIntensity:t,roughness:.3})}function Ol(){let s=new ae,t=new Qt({color:"#8a5a2b",roughness:.8}),e=new Qt({color:"#8fd14f",roughness:.4}),n=new Qt({color:"#c9a227",metalness:.7,roughness:.3}),i=new X(new Zt(.08,.11,.6,12,1,!0),t);i.rotation.x=Math.PI/2,i.position.z=.3,i.material.side=Ee;let r=new X(new Te(.1,.025,6,14),n);r.position.z=.6;let o=new X(new ge(.17,14,10),e);o.scale.set(1,.85,1.2),o.position.z=-.08;let a=new X(new Te(.11,.02,6,14),n);a.position.z=.03;let l=new X(new ne(.06,.16,.08),t);return l.position.set(0,-.14,.12),l.rotation.x=-.3,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function Bl(){let s=new ae,t=new Qt({color:"#ffd54a",metalness:.8,roughness:.25,emissive:"#7a5600",emissiveIntensity:.4}),e=new Qt({color:"#ffffff",emissive:"#7df9ff",emissiveIntensity:2.2}),n=new X(new ne(.1,.13,.36),t);n.position.z=.1;let i=new X(new Zt(.04,.05,.3,10),t);i.rotation.x=Math.PI/2,i.position.set(0,.02,.38);let r=new X(new Zt(.03,.03,.32,8),e);r.rotation.x=Math.PI/2,r.position.set(0,.075,.12);let o=["#ff4d6d","#ffd23f","#4cd964","#3ec5ff","#b06bff"].map((l,c)=>{let f=new X(new Te(.06,.012,6,14),new Qt({color:l,emissive:l,emissiveIntensity:1.5}));return f.position.set(0,.02,.27+c*.05),f}),a=new X(new ne(.07,.18,.09),t);return a.position.set(0,-.12,-.02),a.rotation.x=-.25,s.add(n,i,r,...o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function Jd(){return{shell:new Qt({color:"#1c1f2b",metalness:.6,roughness:.3}),gold:new Qt({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),glow:new Qt({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8})}}function zl(){let s=new ae,{shell:t,gold:e,glow:n}=Jd(),i=new X(new ne(.1,.15,.7),t);i.position.z=.1;let r=new X(new Zt(.03,.04,1.4,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.02,1.1);let o=new X(new ne(.1,.07,.16),e);o.position.set(0,.02,1.82);let a=new X(new Zt(.065,.065,.55,14),t);a.rotation.x=Math.PI/2,a.position.set(0,.17,.12);let l=new X(new Pn(.062,16),n);l.position.set(0,.17,.4);let c=[-.12,.36].map(m=>{let g=new X(new Te(.07,.014,6,16),e);return g.position.set(0,.17,m),g}),f=[-.055,.055].map(m=>{let g=new X(new ne(.012,.02,.65),n);return g.position.set(m,0,.1),g}),d=[.7,1,1.3].map(m=>{let g=new X(new Te(.045,.012,6,14),e);return g.position.set(0,.02,m),g}),h=new X(new ne(.09,.16,.36),t);h.position.set(0,-.02,-.4);let u=new X(new ne(.1,.18,.04),e);u.position.set(0,-.02,-.6);let p=new X(new ne(.07,.17,.09),t);p.position.set(0,-.14,-.05),p.rotation.x=-.25;let x=[-1,1].map(m=>{let g=new X(new Zt(.012,.012,.3,5),t);return g.position.set(m*.06,-.13,.62),g.rotation.z=m*.35,g});return s.add(i,r,o,a,l,...c,...f,...d,h,u,p,...x),s.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),s}function kl(){let s=new ae,{shell:t,gold:e,glow:n}=Jd(),i=new X(new Zt(.1,.1,1.2,14),t);i.rotation.x=Math.PI/2,i.position.z=.25;let r=new X(new Zt(.13,.1,.16,14),e);r.rotation.x=Math.PI/2,r.position.z=.88;let o=new X(new Te(.115,.02,6,18),n);o.position.z=.96;let a=new X(new Ke(.08,.28,12),n);a.rotation.x=Math.PI/2,a.position.z=1.08;let l=new X(new Zt(.1,.14,.14,14),e);l.rotation.x=Math.PI/2,l.position.z=-.38;let c=[0,.3,.6].map(h=>{let u=new X(new Te(.105,.015,6,18),n);return u.position.z=h,u}),f=new X(new ne(.05,.1,.16),t);f.position.set(.11,.1,.35);let d=new X(new ne(.07,.17,.09),t);return d.position.set(0,-.17,.05),d.rotation.x=-.25,s.add(i,r,o,a,l,...c,f,d),s.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),s}function Gl(){let s=new ae,t=new Qt({color:"#1c1f2b",metalness:.6,roughness:.3}),e=new Qt({color:"#ffcf4a",emissive:"#ffb000",emissiveIntensity:1.4}),n=new Qt({color:"#ff7bf2",emissive:"#ff2fd8",emissiveIntensity:1.8}),i=new X(new ne(.11,.16,.62),t);i.position.z=.12;let r=new X(new Zt(.035,.045,1,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.02,.9);let o=new X(new Zt(.06,.05,.12,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.02,1.42);let a=[.55,.75,.95].map(x=>{let m=new X(new Te(.055,.014,6,16),n);return m.position.set(0,.02,x),m}),l=new X(new Zt(.05,.05,.42,12),t);l.rotation.x=Math.PI/2,l.position.set(0,.15,.12);let c=new X(new Pn(.048,14),n);c.position.set(0,.15,.335);let f=new X(new ne(.012,.02,.55),e);f.position.set(-.058,0,.12);let d=f.clone();d.position.x=.058;let h=new X(new ne(.09,.14,.3),t);h.position.set(0,-.03,-.32);let u=new X(new ne(.07,.17,.09),t);u.position.set(0,-.14,-.02),u.rotation.x=-.25;let p=new X(new ne(.06,.16,.1),n);return p.position.set(0,-.13,.2),s.add(i,r,o,...a,l,c,f,d,h,u,p),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Vl(){let s=new ae,t=new Qt({color:"#e9eef5",metalness:.4,roughness:.25}),e=new Qt({color:"#202833",metalness:.6,roughness:.35}),n=Zd("#3ee8ff",1.4),i=new X(new ne(.16,.2,.75),t);i.position.z=.15;let r=new X(new ne(.1,.06,.6),e);r.position.set(0,.13,.15);let o=new X(new Zt(.05,.065,.5,12),e);o.rotation.x=Math.PI/2,o.position.z=.75;let a=new X(new Te(.085,.022,8,18),n);a.position.z=.62;let l=a.clone();l.position.z=.78;let c=a.clone();c.position.z=.94;let f=new X(new ne(.012,.05,.6),n);f.position.set(-.085,0,.15);let d=f.clone();d.position.x=.085;let h=new X(new Zt(.06,.06,.2,12),n);h.position.set(0,-.15,.05);let u=new X(new ne(.08,.2,.1),e);u.position.set(0,-.14,-.12),u.rotation.x=-.3;let p=new X(new ne(.12,.16,.3),t);return p.position.set(0,-.03,-.35),s.add(i,r,o,a,l,c,f,d,h,u,p),s.userData.muzzle=new A(0,0,1.02),s.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),s}function Gs(s="#ff4fd8"){let t=new ae,e=new Qt({color:"#f2f4f8",metalness:.4,roughness:.25}),n=new Qt({color:"#232a35",metalness:.6,roughness:.35}),i=Zd(s,1.5),r=new X(new ne(.1,.13,.36),e);r.position.z=.1;let o=new X(new Zt(.035,.045,.12,10),i);o.rotation.x=Math.PI/2,o.position.z=.32;let a=new X(new Te(.06,.015,8,16),i);a.position.z=.22;let l=new X(new ne(.012,.05,.28),i);l.position.set(0,.085,.1);let c=new X(new ne(.07,.16,.09),n);return c.position.set(0,-.11,-.02),c.rotation.x=-.25,t.add(r,o,a,l,c),t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}function Wl(){let s=new ae,t=new Qt({color:"#2b2f3a",metalness:.5,roughness:.4}),e=new Qt({color:"#c9a227",metalness:.8,roughness:.3}),n=new Qt({color:"#c7b6ff",emissive:"#8b5cff",emissiveIntensity:1.6,metalness:.3,roughness:.2}),i=new X(new Zt(.03,.035,1.7,8),t);i.rotation.x=Math.PI/2,i.position.z=.55;let r=new X(new ge(.05,10,8),e);r.position.z=-.3;let o=new X(new Zt(.05,.05,.1,10),e);o.rotation.x=Math.PI/2,o.position.z=1.38;let a=new X(new Te(.42,.045,6,20,Math.PI*.62),n);return a.scale.set(1,1,.35),a.rotation.set(0,Math.PI/2,0),a.position.set(0,-.42,1.38),s.add(i,r,o,a),s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s}function Xl(){let s=new ae,t=new Qt({color:"#dfe6ee",metalness:.85,roughness:.25}),e=new Qt({color:"#c9a227",metalness:.7,roughness:.35}),n=new Qt({color:"#2f6f9f",roughness:.8}),i=new X(new Zt(.035,.035,.2,8),n);i.rotation.x=Math.PI/2;let r=new X(new ge(.05,10,8),e);r.position.z=-.12;let o=new X(new ne(.3,.05,.05),e);o.position.z=.11;let a=new X(new ne(.07,.018,.85),t);a.position.z=.56;let l=new X(new Ke(.05,.14,4),t);return l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/4,l.scale.set(1,1,.26),l.position.z=1.05,s.add(i,r,o,a,l),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),s}function ql(){let s=new ae,t=new Qt({color:"#8a5a2b",roughness:.8}),e=new X(new Zt(.035,.04,.28,8),t);e.position.y=-.14;let n=new X(new Zt(.03,.035,.24,8),t);n.position.set(-.07,.09,0),n.rotation.z=.5;let i=n.clone();i.position.x=.07,i.rotation.z=-.5,s.add(e,n,i);let r=new A(-.13,.19,0),o=new A(.13,.19,0),a=new _e().setFromPoints([r,new A(0,.19,0),o]),l=new Gi(a,new bi({color:"#ff3d7f",linewidth:2}));s.add(l);let c=new X(new ge(.06,8,6),new Qt({color:"#5b3a1e"}));c.position.set(0,.19,0),s.add(c);let f=new X(new ge(.07,8,6),new Qt({color:"#9c9c9c",roughness:.9}));return c.add(f),s.userData={band:l,bandGeo:a,pouch:c,tipL:r,tipR:o,stone:f},s.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),s}function Kd(s,t){let e=s.userData,n=-.05-t*.55;e.pouch.position.set(0,.19-t*.05,n);let i=e.bandGeo.attributes.position.array;i[3]=0,i[4]=.19-t*.05,i[5]=n,e.bandGeo.attributes.position.needsUpdate=!0,e.stone.visible=t>.02}function jd(s){let t=new ae,e=[];for(let M=0;M<=24;M++){let E=M/24,S=E*Math.PI,_=Math.max(Math.sin(S)*6.2*(.7+.3*E),E<.35?1:.01),w=-Math.cos(S)*7.5;e.push(new Ct(_,w))}let n=new Lr(e,32),i=new X(n,new Qt({map:xd(s),roughness:.55,side:Ee}));i.position.y=13.5,t.add(i);let r=new Qt({map:Sl(),roughness:.9}),o=new X(new ne(2.4,1.2,2.4),r);o.position.y=.6,t.add(o);let a=new X(new Te(1.7,.1,6,4),new Qt({color:"#6b4423"}));a.rotation.x=Math.PI/2,a.rotation.z=Math.PI/4,a.position.y=1.2,t.add(a);let l=new bi({color:"#4a3b2a"});for(let[M,E]of[[-1.15,-1.15],[1.15,-1.15],[1.15,1.15],[-1.15,1.15]]){let S=new _e().setFromPoints([new A(M,1.2,E),new A(M*1.8,6.4,E*1.8)]);t.add(new Gi(S,l))}let c=new X(new Zt(.35,.35,.5,12),new Qt({color:"#9aa0a6",metalness:.7,roughness:.3}));c.position.y=4.2,t.add(c);let f=new X(new Ke(.4,1.6,10),new we({color:"#ffb703",transparent:!0,opacity:.85}));f.position.y=5.2,f.visible=!1,t.add(f);let d=N_(1.3);d.position.set(0,1,-1.6),t.add(d);let h=d.userData.fan,u=new Qt({color:"#4a5560",metalness:.8,roughness:.35}),p=new ae;p.position.set(0,1.45,1.35);let x=new X(new Zt(.28,.34,.3,14),u),m=new ae;m.position.y=.25;let g=new X(new Zt(.13,.17,1.6,14),u);g.rotation.x=Math.PI/2,g.position.z=.7;let y=new X(new Te(.16,.05,8,16),new Qt({color:"#ffd23f",metalness:.6,roughness:.4}));y.position.z=1.5;let v=new X(new ge(.24,12,10),u);return m.add(g,y,v),p.add(x,m),t.add(p),t.traverse(M=>{M.isMesh&&(M.castShadow=!0)}),t.userData={env:i,flame:f,blower:d,fan:h,cannon:p,cannonPitch:m,muzzleLocal:new A(0,0,1.6),nozzleLocal:new A(0,1,-5.2)},t}function Qd(){let s=new As;s.moveTo(0,-.35),s.bezierCurveTo(-.1,-.2,-.45,-.05,-.4,.18),s.bezierCurveTo(-.35,.4,-.08,.4,0,.22),s.bezierCurveTo(.08,.4,.35,.4,.4,.18),s.bezierCurveTo(.45,-.05,.1,-.2,0,-.35);let t=new Ir(s,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3});t.center();let e=new X(t,new Qt({color:"#ff2e63",roughness:.3,emissive:"#5a0010"}));e.castShadow=!0;let n=new ae;return n.add(e),e.position.y=1,e.scale.setScalar(1.3),n}function N_(s=1){let t=new ae,e=new Qt({color:"#d7261e",roughness:.45}),n=new Qt({color:"#1e1e1e",roughness:.5}),i=new Qt({color:"#3a3a3a",roughness:.6}),r=new X(new ne(.5,.55,.9),e),o=new X(new Zt(.33,.33,.52,20),e);o.rotation.z=Math.PI/2,o.position.set(0,-.08,.15);let a=new X(new Zt(.2,.2,.54,16),i);a.rotation.z=Math.PI/2,a.position.copy(o.position);let l=new X(new Te(.28,.06,8,16,Math.PI*1.1),e);l.rotation.y=Math.PI/2,l.position.set(0,.25,.35);let c=new X(new Zt(.07,.07,.36,10),n);c.rotation.x=Math.PI/2,c.position.set(0,.52,.38);let f=new X(new ne(.42,.18,.5),n);f.position.set(0,-.36,.42);let d=new X(new Zt(.1,.15,2.2,16),n);d.rotation.x=Math.PI/2,d.position.z=-1.5;let h=new X(new Zt(.17,.17,.12,16),n);h.rotation.x=Math.PI/2,h.position.z=-.45;let u=new X(new Te(.11,.03,6,16),n);u.position.z=-2.6;let p=new X(new ne(.56,.3,.05),new Qt({color:"#555"}));return p.rotation.y=Math.PI/2,p.position.copy(o.position),t.add(r,o,a,l,c,f,d,h,u,p),t.scale.setScalar(s),t.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),t.userData={fan:p,nozzle:new A(0,0,-2.7)},t}var U_=30,F_=10.5,H_=9.5,O_=48,B_=64,$l=.3,z_=.45,k_=2.2,tp=.55,Yl=class{constructor(t,e,n,i){this.world=e,this.audio=n,this.particles=i,this.model=qd(),t.add(this.model),this.sling=ql(),this.model.userData.armR.add(this.sling),this.sling.position.set(0,-.72,.06),this.sword=Xl(),this.model.userData.armR.add(this.sword),this.sword.position.set(0,-.72,.08),this.sword.rotation.x=.52,this.weapon="sword",this.rifle=Vl(),this.rifle.position.set(0,-.7,.02),this.rifle.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rifle),this.hyper=Gl(),this.hyper.position.set(0,-.7,.02),this.hyper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hyper),this.fartGun=Ol(),this.fartGun.position.set(0,-.7,.04),this.fartGun.rotation.x=Math.PI/2,this.model.userData.armR.add(this.fartGun),this.hsniper=zl(),this.hsniper.position.set(0,-.7,.02),this.hsniper.rotation.x=Math.PI/2,this.model.userData.armR.add(this.hsniper),this.rpg=kl(),this.rpg.position.set(0,-.7,.02),this.rpg.rotation.x=Math.PI/2,this.model.userData.armR.add(this.rpg),this.giga=Bl(),this.giga.position.set(0,-.7,.04),this.giga.rotation.x=Math.PI/2,this.model.userData.armR.add(this.giga),this.pistolR=Gs("#ff4fd8"),this.pistolL=Gs("#3ee8ff");for(let[r,o]of[[this.pistolR,"armR"],[this.pistolL,"armL"]])r.position.set(0,-.7,.04),r.rotation.x=Math.PI/2,this.model.userData[o].add(r);this.scythe=Wl(),this.model.userData.armR.add(this.scythe),this.scythe.position.set(0,-.72,.06),this.scythe.rotation.x=.4,this.dashT=0,this.fireT=0,this.swingT=0,this.maxHearts=6,this.pos=new A,this.vel=new A,this.reset(new A,0)}reset(t,e){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.grounded=!1,this.jumps=0,this.hearts=this.maxHearts,this.hurtT=0,this.regenT=0,this.swimming=!1,this.dashT=0,this.balloon=null,this.animT=0,this.dizzy=0,this.squash=0,this.model.visible=!0,this.model.rotation.set(0,e,0),this.model.userData.inner.scale.set(1,1,1)}get alive(){return this.hearts>0}center(t=new A){return t.set(this.pos.x,this.pos.y+1.2,this.pos.z)}handPos(t=new A){return this.sling.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.sling.matrixWorld).add(new A(0,.2,0))}hit(t=1){return this.hurtT>0||this.hearts<=0?!1:(this.hearts=Math.max(0,this.hearts-t),this.hurtT=1,this.squash=1,!0)}dash(t,e,n,i){this.vel.set(t,Math.max(this.vel.y,e),n),this.dashT=i,this.grounded=!1,this.jumps=1,this.squash=.5}heal(t=1){this.hearts=Math.min(this.maxHearts,this.hearts+t)}update(t,e,n,i,r){let o=this.model.userData;if(this.hurtT>0&&(this.hurtT-=t),this.hearts<=0){this.dizzy+=t;let S=this.dizzy;this.model.rotation.y+=t*Math.max(0,10-S*6),this.model.rotation.x=Math.min(Math.PI/2,Math.max(0,S-1.2)*3),Math.random()<.3&&this.particles.puff(new A(this.pos.x+Math.sin(S*8)*.5,this.pos.y+2.3,this.pos.z+Math.cos(S*8)*.5),new A(0,.5,0),.12,.5,"#ffe74c"),this.model.position.copy(this.pos);return}if(this.balloon){this.grounded=!0,this.vel.set(0,0,0),this.animatePose(t,0,i,r,n);return}let a=-Math.sin(n),l=-Math.cos(n),c=Math.cos(n),f=-Math.sin(n),d=c*e.moveX+a*e.moveY,h=f*e.moveX+l*e.moveY,u=Math.hypot(d,h);u>1&&(d/=u,h/=u);let p=e.sprint?14:9;(i||r>0)&&(p=6.5),this.swimming&&(p=4.5);let x=this.grounded||this.swimming?45:14,m=d*p,g=h*p;if(this.dashT>0)this.dashT-=t,Math.random()<.6&&this.particles.puff(this.pos.clone().add(new A(0,1,0)),new A(0,.2,0),.3,.35,"#b7a3ff");else{let S=Math.hypot(this.vel.x,this.vel.z)>p+1?x*.45:x;this.vel.x+=Math.max(-S*t,Math.min(S*t,m-this.vel.x)),this.vel.z+=Math.max(-S*t,Math.min(S*t,g-this.vel.z))}e.jump&&(this.grounded||this.swimming?(this.vel.y=this.swimming?8:F_,this.grounded=!1,this.jumps=1,this.audio.jump()):this.jumps<2&&(this.vel.y=H_,this.jumps=2,this.audio.jump(),this.particles.dust(this.pos,6,"#ffffff"))),this.swimming||(this.vel.y-=U_*t);let y=this.vel.y;this.pos.addScaledVector(this.vel,t),this.pos.x=Math.max(-415,Math.min(415,this.pos.x)),this.pos.z=Math.max(-295,Math.min(295,this.pos.z)),this.world.collision.resolveCylinder(this.pos,z_,k_,this.vel,tp);let v=this.grounded,M=this.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y,tp),E=v?.6:.02;if(this.vel.y<=0&&this.pos.y<=M.h+E?(this.pos.y=M.h,M.collider&&M.collider.tag==="trampoline"?(this.vel.y=e.jumpHeld?B_:O_,this.grounded=!1,this.jumps=1,this.audio.boing(),M.collider.data.mesh.userData.wobble=1,this.squash=.8):(!v&&y<-8&&(this.audio.land(),this.particles.dust(this.pos,5),this.squash=Math.min(1,-y/30)),this.vel.y=0,this.grounded=!0,this.jumps=0)):this.pos.y>M.h+E&&(this.grounded=!1),this.swimming=!1,this.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)){let S=Xe-.9;if(this.pos.y<S+.3){!this.wasSwimming&&this.vel.y<-4&&(this.particles.splash(new A(this.pos.x,Xe,this.pos.z)),this.audio.splash(0)),this.swimming=!0,this.pos.y+=(S+Math.sin(this.animT*3)*.08-this.pos.y)*Math.min(1,t*6),this.vel.y<0&&(this.vel.y*=.8);let[_,w]=Ll(this.pos.x,this.pos.z);this.pos.x+=_*t,this.pos.z+=w*t,this.grounded=!1,this.jumps=0}}this.wasSwimming=this.swimming,i||r>0?this.yaw=Vn(this.yaw,n+Math.PI,Math.min(1,t*18)):u>.1&&(this.yaw=Vn(this.yaw,Math.atan2(d,h),Math.min(1,t*12))),this.animatePose(t,Math.hypot(this.vel.x,this.vel.z),i,r,n)}animatePose(t,e,n,i,r){let o=this.model.userData;this.animT+=t*(2+e*1.6);let a=this.grounded&&!this.balloon?Math.sin(this.animT)*Math.min(1,e/6)*.9:0;o.legL.rotation.x=a,o.legR.rotation.x=-a,o.armL.rotation.x=-a*.6,!this.grounded&&!this.swimming&&!this.balloon&&(o.legL.rotation.x=-.5,o.legR.rotation.x=.3);let l=this.weapon==="blitz"||this.weapon==="pistols"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper"||this.weapon==="rpg";if(this.sword.visible=this.weapon==="sword",this.scythe.visible=this.weapon==="scythe",this.sling.visible=this.weapon!=="sword"&&this.weapon!=="scythe"&&!l,this.rifle.visible=this.weapon==="blitz",this.hyper.visible=this.weapon==="ear",this.fartGun.visible=this.weapon==="fart",this.giga.visible=this.weapon==="giga",this.hsniper.visible=this.weapon==="hsniper",this.rpg.visible=this.weapon==="rpg",this.pistolR.visible=this.pistolL.visible=this.weapon==="pistols",this.fireT=Math.max(0,this.fireT-t),this.swingT>0){this.swingT=Math.max(0,this.swingT-t);let h=1-this.swingT/$l,u=h<.25?h/.25:1-(h-.25)/.75*.4;o.armR.rotation.set(-2.7+(h<.25?0:(h-.25)/.75)*2.3-(h<.25?(1-u)*.3:0),0,.25-h*.4)}else this.weapon==="sword"||this.weapon==="scythe"?(o.armR.rotation.set(a*.6-.35,0,.12),o.armL.rotation.z=-.12):l&&(n||this.fireT>0)?(o.armR.rotation.set(-Math.PI/2+.05,0,.05),this.weapon==="pistols"?o.armL.rotation.set(-Math.PI/2+.05,0,-.05):o.armL.rotation.set(-Math.PI/2+.3,0,-.45)):n||i>0?(o.armR.rotation.set(-Math.PI/2+.1,0,.1),o.armL.rotation.set(-Math.PI/2+.2,0,-.2)):(o.armR.rotation.set(a*.6,0,.12),o.armL.rotation.z=-.12);Kd(this.sling,i),this.squash=Math.max(0,this.squash-t*4);let c=Math.sin(this.squash*Math.PI)*.18;o.inner.scale.set(1+c,1-c,1+c);let f=this.hurtT>0&&Math.floor(this.hurtT*14)%2===0;for(let h of o.flashMats)h.emissive.setRGB(f?.5:0,f?.4:0,f?.1:0);let d=Math.hypot(this.vel.x,this.vel.z);o.cape.rotation.x=.12+Math.min(.9,d*.08+(this.grounded?0:.4))+Math.sin(this.animT*1.3)*.05,this.model.position.copy(this.pos),this.model.rotation.set(0,this.yaw,0)}};function Vn(s,t,e){let n=((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*e}var G_=.55,V_=1.4,Vs=["#c9b26b","#d98c3a","#b84a3a","#8a9a5b","#d9c48a","#a3763d","#9b5d8a","#c2563d"],ep=["#56603a","#6b5d3f","#4a5560","#5e4b3a","#3f4a3a"],np=["#5d6b3f","#7a6a48","#55606b","#6b5440","#4b5a48"],Hh={kleinwichtel:{scale:.6,speed:5.2,range:0,cd:[9,9],shots:1,heartMul:.5,stars:1},wichtel:{scale:1,speed:3.2,range:42,cd:[2.2,3.6],shots:1,heartMul:1,stars:1},flitzer:{scale:.8,speed:6.5,range:36,cd:[1.6,2.6],shots:1,heartMul:.7,stars:1},dicker:{scale:1.35,speed:2,range:46,cd:[3,4.2],shots:3,heartMul:1.8,stars:2},spaeher:{scale:.9,speed:3.6,range:70,cd:[1.8,2.8],shots:1,heartMul:.8,stars:2},boss:{scale:2.3,speed:2.6,range:90,cd:[1.1,1.9],shots:5,heartMul:2,stars:10}};function W_(){let s=document.createElement("canvas");s.width=256,s.height=64;let t=new Yn(s);t.colorSpace=He;let e=new zi(new vi({map:t,transparent:!0,depthTest:!1}));return e.renderOrder=10,e.scale.set(2.4,.6,1),e.userData={c:s,tex:t,last:-1},e}function X_(s,t,e){let n=s.userData,i=t*1e3+e;if(n.last===i)return;n.last=i;let r=n.c.getContext("2d");r.clearRect(0,0,256,64);let o=(a,l,c,f)=>{r.beginPath(),r.moveTo(a,l+c*.3),r.bezierCurveTo(a,l,a-c*.5,l,a-c*.5,l+c*.3),r.bezierCurveTo(a-c*.5,l+c*.6,a,l+c*.8,a,l+c),r.bezierCurveTo(a,l+c*.8,a+c*.5,l+c*.6,a+c*.5,l+c*.3),r.bezierCurveTo(a+c*.5,l,a,l,a,l+c*.3),r.fillStyle=f,r.fill(),r.lineWidth=3,r.strokeStyle="#ffffff",r.stroke()};if(e<=8){let l=e*30;for(let c=0;c<e;c++){let f=128-l/2+c*30+13;o(f,14,26,c<Math.ceil(t)?c<Math.floor(t)?"#ff2e63":"#ff9eb5":"rgba(60,60,60,0.5)")}}else{o(80,10,40,"#ff2e63"),r.font="bold 40px sans-serif",r.fillStyle="#ffffff",r.strokeStyle="#000",r.lineWidth=6;let a=`${Math.ceil(t)}/${e}`;r.strokeText(a,108,46),r.fillText(a,108,46)}n.tex.needsUpdate=!0}var Zl=class{constructor(t,e,n,i={}){this.game=t,this.type=e,this.cfg=Hh[e],this.isBoss=e==="boss";let r=t.scaling;this.damage=r.enemyDamage*(this.isBoss?1.5:e==="dicker"?1.25:e==="kleinwichtel"?.5:1),this.accuracy=r.accuracy;let o=Math.random,a=Math.max(1,Math.round(r.enemyHearts*this.cfg.heartMul)),l;if(this.isBoss){let c=i.chambers||3;l=[{pos:[0,.85,.15],r:.62},{pos:[0,1.05,-.5],r:.5},{pos:[-.62,1.2,0],r:.36},{pos:[.62,1.2,0],r:.36},{pos:[0,2.25,0],r:.33},{pos:[0,.45,-.45],r:.35}].slice(0,c).map((d,h)=>({...d,color:Vs[h*3%Vs.length],hp:a}))}else l=[{pos:[0,.82,0],r:.6,hp:a,color:Vs[o()*Vs.length|0]}];this.root=Hl({chambers:l,helmet:this.isBoss?"#b8962e":ep[o()*ep.length|0],cloth:this.isBoss?"#6b1f2a":np[o()*np.length|0],plume:this.isBoss?"#e63946":null}),this.scale=this.cfg.scale*(i.scale||1),this.root.scale.setScalar(this.scale),this.u=this.root.userData,this.chambers=this.u.chambers,this.maxHearts=this.chambers.reduce((c,f)=>c+f.maxHp,0),t.scene.add(this.root),this.ice=new X(new ne(1.6,2.5,1.6),new Qt({color:"#bdf0ff",transparent:!0,opacity:.45,roughness:.05,metalness:.1})),this.ice.position.y=1.15,this.ice.visible=!1,this.root.add(this.ice),this.frozenT=0,this.slowT=0,this.hp=W_(),t.scene.add(this.hp),this.isBoss&&(this.hp.visible=!1),this.pos=n.clone(),this.home=n.clone(),this.vel=new A,this.yaw=o()*Math.PI*2,this.mode=i.mode||"walk",this.cooldown=1.5+o()*2,this.state="idle",this.t=o()*10,this.flinch=0,this.fleeT=0,this.removed=!1,this.strafe=o()<.5?1:-1,this.minionT=8,this.opts=i,this.mode==="boat"?(this.vehicle=Yd(Vs[o()*Vs.length|0]),t.scene.add(this.vehicle),this.riverS=i.riverS??0,this.riverDir=1):this.mode==="fly"&&(this.vehicle=$d(),t.scene.add(this.vehicle),this.flyCenter=n.clone(),this.flyR=i.flyR||45,this.flyH=i.flyH||38,this.flyA=0)}get alive(){return this.state!=="flee"&&this.state!=="gone"}get hearts(){return this.chambers.reduce((t,e)=>t+Math.max(0,e.hp),0)}chamberWorld(t,e){return t.mesh.getWorldPosition(e)}testHit(t,e=.7){if(!this.alive||t.distanceToSquared(this.pos)>64*this.scale*this.scale)return null;let n=this._tmp||(this._tmp=new A),i=this.root.worldToLocal(n.copy(t)),r=()=>{let f=null,d=1/0,h=new A;for(let u of this.chambers){if(!u.alive)continue;let p=this.chamberWorld(u,h).distanceToSquared(t);p<d&&(d=p,f=u)}return f},o=e/this.scale,a=i.x,l=i.y-1.32,c=i.z;if(a*a+l*l+c*c<(.3+o)*(.3+o)){let f=r();return f?{chamber:f,zone:"head"}:null}if(i.y>-.1&&i.y<.42&&Math.hypot(i.x,i.z)<.32+o){let f=r();return f?{chamber:f,zone:"legs"}:null}for(let f of this.chambers){if(!f.alive)continue;this.chamberWorld(f,n);let d=f.r*this.scale*f.mesh.scale.x+e;if(n.distanceToSquared(t)<d*d)return{chamber:f,zone:"body"}}return null}applyHit(t,e,n){let i=this.game;t.hp-=e,t.wobble=1,this.flinch=.35,this.state="fight";let r=this.chamberWorld(t,new A),o=r.distanceTo(i.player.pos);if(t.hp<=0)t.alive=!1,t.mesh.visible=!1,i.particles.confetti(r,this.isBoss?140:90,this.isBoss?12:9,[t.mat.color.getStyle(),"#ffffff","#ffe74c","#ff70a6","#35a7ff"]),i.audio.pop(o),i.input.rumble(.4,.8,140),this.chambers.some(a=>a.alive)||this.defeat(n);else{i.audio.squeak(o),i.audio.hiss(o);for(let a=0;a<6;a++)i.particles.puff(r,new A((Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3),.2,.5)}if(n){let a=n.clone().setY(0).normalize().multiplyScalar(this.isBoss?1:4);this.vel.x+=a.x,this.vel.z+=a.z}}defeat(){this.state="flee",this.fleeT=this.isBoss?3:2.2,this.hp.visible=!1,this.game.onEnemyDefeated(this)}update(t){let e=this.game,n=e.player;if(this.t+=t,this.state==="gone")return;for(let d of this.chambers){if(!d.alive)continue;let h=.55+.45*Math.max(0,d.hp)/d.maxHp;d.wobble=Math.max(0,d.wobble-t*3);let u=Math.sin(d.wobble*20)*d.wobble*.15;d.mesh.scale.set(h*(1+u),h*.92*(1-u),h*(1+u))}let i=new A().subVectors(n.pos,this.pos),r=i.length(),o=Math.hypot(i.x,i.z);if(this.state==="flee"){this.fleeT-=t;let d=Math.atan2(-i.x,-i.z);if(this.yaw=Vn(this.yaw,d,t*8),this.mode==="walk"||this.mode==="static"){this.pos.x+=Math.sin(this.yaw)*7*t,this.pos.z+=Math.cos(this.yaw)*7*t,e.world.collision.resolveCylinder(this.pos,.5*this.scale,1.6*this.scale,null,.5);let h=e.world.collision.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6);h.h<this.pos.y-.1?this.pos.y=Math.max(h.h,this.pos.y-9*t):this.pos.y=h.h}else this.mode==="fly"&&(this.pos.y+=t*6,this.vehicle.position.copy(this.pos).add(new A(0,-.2,0)),this.vehicle.userData.hull.scale.y=Math.max(.2,this.vehicle.userData.hull.scale.y-t*.3));if(this.u.armL.rotation.z=-2.6+Math.sin(this.t*25)*.3,this.u.armR.rotation.z=2.6-Math.sin(this.t*25)*.3,this.animateLegs(t,7),this.fleeT<=0){for(let h=0;h<18;h++)e.particles.puff(this.pos.clone().add(new A(0,1,0)),new A((Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6),.6,.8);this.remove();return}this.sync();return}if(this.frozenT>0){this.frozenT-=t,this.ice.visible=!0,this.sync();return}if(this.ice.visible=!1,this.blindT>0){if(this.blindT-=t,!this.stars){this.stars=new ae;let h=new we({color:"#fff35c"});for(let u=0;u<4;u++){let p=new X(new Dr(.11,0),h);p.position.set(Math.cos(u*Math.PI/2)*.42,0,Math.sin(u*Math.PI/2)*.42),this.stars.add(p)}this.stars.position.y=1.85,this.root.add(this.stars)}this.stars.visible=!0,this.stars.rotation.y+=t*7,this.windT=0;let d=this.state;this.state="idle",this.mode==="walk"&&this.walk(t*1.6,i,o),this.state=d,this.yaw+=Math.sin(this.t*9)*t*3,this.u.armL.rotation.z=-1.2+Math.sin(this.t*12)*.4,this.u.armR.rotation.z=1.2-Math.sin(this.t*12)*.4,this.sync();return}this.stars&&this.stars.visible&&(this.stars.visible=!1,this.u.armL.rotation.z=-.5,this.u.armR.rotation.z=.5);let a=1;this.slowT>0&&(this.slowT-=t,a=.5,Math.random()<.15&&e.particles.puff(this.pos.clone().add(new A((Math.random()-.5)*.8*this.scale,.2,(Math.random()-.5)*.8*this.scale)),new A(0,-.5,0),.18,.6,"#f2a33a"));let l=t*a,c=this.isBoss?110:60;r<c&&n.alive&&(this.state="fight"),this.mode==="walk"?this.walk(l,i,o):this.mode==="static"?this.state==="fight"?this.yaw=Vn(this.yaw,Math.atan2(i.x,i.z),l*5):this.yaw+=l*.3:this.mode==="boat"?this.boat(l,i):this.mode==="fly"&&this.fly(l,i),this.flinch>0&&(this.flinch-=t);let f=this.mode==="walk";if(f&&this.state==="fight"&&n.alive){this.meleeCd=(this.meleeCd||0)-l;let d=this.meleeReach(),h=Math.abs(n.pos.y-this.pos.y);if(this.windT>0){if(this.windT-=l,this.u.armR.rotation.x=-2.8,this.windT<=0){if(this.throwT=1,this.meleeCd=V_/e.scaling.fireRate,o<d+.4&&h<1.8*this.scale){e.hurtPlayer(this.damage,n.center());let u=new A(i.x,0,i.z).normalize().multiplyScalar(7);n.vel.x+=u.x,n.vel.z+=u.z,n.vel.y+=4}e.audio.squeak(r)}}else this.meleeCd<=0&&o<d&&h<1.8*this.scale&&this.flinch<=0&&(this.windT=G_)}if(this.state==="fight"&&n.alive&&!f&&(this.cooldown-=l*(this.flinch>0?.3:1),this.cooldown<=0&&r<this.cfg.range*(e.scaling.rangeMul||1)&&(this.tryShoot(r)?this.cooldown=this.cfg.cd[0]+Math.random()*(this.cfg.cd[1]-this.cfg.cd[0]):this.cooldown=.5,this.cooldown/=e.scaling.fireRate),this.isBoss&&this.opts.minions&&(this.minionT-=t,this.minionT<=0&&(this.minionT=14,e.enemies.filter(d=>d.alive&&!d.isBoss).length<6))))for(let d=0;d<2;d++){let h=this.pos.clone().add(new A((Math.random()-.5)*8,0,(Math.random()-.5)*8));this.mode!=="walk"&&h.copy(e.world.spots.street[Math.random()*e.world.spots.street.length|0]),h.y=e.world.collision.groundAt(h.x,h.z,h.y+3,3).h,e.spawnEnemy("flitzer",h)}this.throwT=Math.max(0,(this.throwT||0)-t*3),this.windT>0||(this.u.armR.rotation.x=-this.throwT*2.5),this.sync()}meleeReach(){return 1.3+.55*this.scale}animateLegs(t,e){let n=Math.sin(this.t*(4+e*1.5))*Math.min(1,e/3)*.8;this.u.legL.rotation.x=n,this.u.legR.rotation.x=-n}walk(t,e,n){let i=this.game,r=0,o=0,a=this.cfg.speed*(i.scaling.speedMul||1);if(this.state==="fight"){let h=e.x/(n||1),u=e.z/(n||1),p=this.meleeReach()*.8,x=0;n>p?x=1:n<p*.5&&(x=-.5),Math.sin(this.t*.4)>.9&&(this.strafe*=-1);let m=n>6?this.strafe*.35:0;r=h*x+-u*m,o=u*x+h*m,this.yaw=Vn(this.yaw,Math.atan2(e.x,e.z),t*6);let g=this.home.x-this.pos.x,y=this.home.z-this.pos.z;Math.hypot(g,y)>(this.isBoss?40:30)&&(r=g,o=y)}else{let h=Math.sin(this.t*.3+this.home.x)*Math.PI;r=Math.cos(h)*.3,o=Math.sin(h)*.3;let u=this.home.x-this.pos.x,p=this.home.z-this.pos.z;Math.hypot(u,p)>6&&(r=u*.1,o=p*.1),Math.hypot(r,o)>.05&&(this.yaw=Vn(this.yaw,Math.atan2(r,o),t*3))}let l=Math.hypot(r,o);l>1&&(r/=l,o/=l);let c=this.state==="fight"?a:a*.4;this.vel.x+=(r*c-this.vel.x)*Math.min(1,t*5),this.vel.z+=(o*c-this.vel.z)*Math.min(1,t*5),this.vel.y-=30*t,this.pos.addScaledVector(this.vel,t);let f=i.world.collision;f.resolveCylinder(this.pos,.55*this.scale,1.7*this.scale,this.vel,.5);let d=f.groundAt(this.pos.x,this.pos.z,this.pos.y,.55);if(this.pos.y<=d.h+.3&&this.vel.y<=0&&(this.pos.y=d.h,this.vel.y=0),i.world.isInWater(this.pos.x,this.pos.y+.5,this.pos.z)&&this.pos.y<Xe){this.pos.y=Xe-.4+Math.sin(this.t*2)*.1,this.vel.y=0;let[h,u]=Ll(this.pos.x,this.pos.z);this.pos.x+=h*t,this.pos.z+=u*t,this.home.copy(this.pos)}this.animateLegs(t,Math.hypot(this.vel.x,this.vel.z))}boat(t,e){let n=this.opts;this.riverS+=t*5*this.riverDir,this.riverS>(n.sMax??120)&&(this.riverDir=-1),this.riverS<(n.sMin??-120)&&(this.riverDir=1);let i=n.side??95,r=Math.sin(this.t*.5)*5;this.pos.set(this.riverS,Xe+.4,i+r),this.vehicle.position.set(this.pos.x,Xe-.1+Math.sin(this.t*2)*.1,this.pos.z),this.vehicle.rotation.y=this.riverDir>0?Math.PI/2:-Math.PI/2,this.vehicle.rotation.z=Math.sin(this.t*1.7)*.05,this.yaw=Vn(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}fly(t,e){this.flyA+=t*(this.isBoss?.12:.18);let n=this.flyCenter;this.pos.set(n.x+Math.cos(this.flyA)*this.flyR,this.flyH+Math.sin(this.t*.7)*4,n.z+Math.sin(this.flyA)*this.flyR*.7),this.vehicle.position.set(this.pos.x,this.pos.y-.2,this.pos.z),this.vehicle.rotation.y=-this.flyA,this.yaw=Vn(this.yaw,Math.atan2(e.x,e.z),t*5),this.u.legL.rotation.x=this.u.legR.rotation.x=0}tryShoot(t){let e=this.game,n=e.world.collision,i=this.pos.clone().add(new A(0,1.3*this.scale+.6,0)),r=e.player.center(),o=Math.min(1.2,t/25);r.addScaledVector(e.player.vel.clone().setY(0),o*.6);let a=(.6+t*.045)*this.accuracy,l=[Math.max(.5,t/20),Math.max(1,t/11),Math.max(1.6,t/7)];for(let c of l){let f=r.clone().add(new A((Math.random()-.5)*a,(Math.random()-.5)*a*.5,(Math.random()-.5)*a)),d=new A().subVectors(f,i).divideScalar(c);d.y+=.5*zs*c;let h=!0;for(let p=1;p<10;p++){let x=c*p/10,m=i.x+d.x*x,g=i.y+d.y*x-.5*zs*x*x,y=i.z+d.z*x;if(n.pointBlocked(m,g,y)){h=!1;break}}if(!h)continue;let u=this.cfg.shots;for(let p=0;p<u;p++){let x=d.clone();if(u>1){let g=(p-(u-1)/2)*.09,y=Math.cos(g),v=Math.sin(g);x.set(d.x*y-d.z*v,d.y,d.x*v+d.z*y)}let m=e.projectiles.spawn("enemy",i,x,0);m.damage=this.damage}return e.audio.enemyShoot(t),this.throwT=1,!0}return!1}sync(){this.root.position.copy(this.pos),this.mode==="boat"&&(this.root.position.y=this.vehicle.position.y+.15),this.mode==="fly"&&(this.root.position.y=this.vehicle.position.y+.1),this.root.rotation.y=this.yaw;let t=this.flinch>0?Math.sin(this.flinch*30)*.1:0;this.u.inner.rotation.z=t,this.u.inner.position.y=Math.abs(Math.sin(this.t*3))*.05,this.hp.position.set(this.pos.x,this.root.position.y+(this.isBoss?3.2:2.3)*this.scale,this.pos.z),X_(this.hp,this.hearts,this.maxHearts),this.root.updateMatrixWorld(!0)}remove(){if(this.removed)return;this.removed=!0,this.state="gone";let t=this.game.scene;t.remove(this.root),t.remove(this.hp),this.vehicle&&t.remove(this.vehicle)}};var ip=[["#ff5964","#ffe74c","#35a7ff","#6bf178"],["#ff9f1c","#ffffff","#c77dff","#2ec4b6"],["#e63946","#ffd166","#ffffff","#06d6a0"]],Jl=class{constructor(t,e,n,i=0){this.game=t,this.model=jd(ip[i%ip.length]),t.scene.add(this.model);let r=t.world.collision.groundAt(e,n,200,300).h;this.pos=new A(e,r,n),this.vel=new A,this.yaw=0,this.battery=1,this.occupied=!1,this.t=Math.random()*10,this.burnT=0,this.ring=new X(new Wi(2.4,2.9,40),new we({color:"#ffe74c",transparent:!0,opacity:.8,side:Ee})),this.ring.rotation.x=-Math.PI/2,t.scene.add(this.ring)}aimCannon(t){let e=this.model.userData,n=Math.atan2(t.x,t.z);e.cannon.rotation.y=n-this.model.rotation.y,e.cannonPitch.rotation.x=-Math.asin(Math.max(-.95,Math.min(.95,t.y)))}muzzleWorld(){let t=this.model.userData;return t.cannonPitch.updateWorldMatrix(!0,!1),t.muzzleLocal.clone().applyMatrix4(t.cannonPitch.matrixWorld)}update(t,e,n){let i=this.game,r=i.world.collision;this.t+=t;let o=this.model.userData,a=!1,l=!1;if(this.occupied){let x=-Math.sin(n),m=-Math.cos(n),g=Math.cos(n),y=-Math.sin(n),v=g*e.moveX+x*e.moveY,M=y*e.moveX+m*e.moveY,E=Math.hypot(v,M);if(E>1&&(v/=E,M/=E),E>.1&&this.battery>0){a=!0,this.vel.x+=v*13*t,this.vel.z+=M*13*t;let _=Math.atan2(v,M)-this.yaw;_=Math.atan2(Math.sin(_),Math.cos(_)),this.yaw+=_*Math.min(1,t*3),this.battery=Math.max(0,this.battery-t/90*E)}e.ascend&&this.battery>0?(l=!0,this.vel.y=Math.min(7,this.vel.y+10*t),this.battery=Math.max(0,this.battery-t/160)):e.descend?this.vel.y=Math.max(-7,this.vel.y-10*t):this.vel.y+=((this.battery>0?-.4:-1.8)-this.vel.y)*Math.min(1,t*1.5)}else this.vel.x*=1-t*1.5,this.vel.z*=1-t*1.5,this.vel.y+=(-2-this.vel.y)*Math.min(1,t*2);let c=1-t*.6;this.vel.x*=c,this.vel.z*=c;let f=Math.hypot(this.vel.x,this.vel.z);f>15&&(this.vel.x*=15/f,this.vel.z*=15/f),this.pos.addScaledVector(this.vel,t),this.pos.y>130&&(this.pos.y=130,this.vel.y=Math.min(0,this.vel.y)),this.pos.x=Math.max(-400,Math.min(400,this.pos.x)),this.pos.z=Math.max(-280,Math.min(280,this.pos.z));let d=new A(this.pos.x,this.pos.y+6,this.pos.z);r.resolveCylinder(d,5.5,14,this.vel,0),this.pos.x=d.x,this.pos.z=d.z,r.resolveCylinder(this.pos,1.5,1.3,this.vel,.6);let u=r.groundAt(this.pos.x,this.pos.z,this.pos.y+.5,.6).h;i.world.isInWater(this.pos.x,Xe-.5,this.pos.z)&&(u=Math.max(u,Xe)),this.grounded=!1,this.pos.y<=u&&(this.pos.y=u,this.vel.y<0&&(this.vel.y=0),this.vel.x*=1-t*3,this.vel.z*=1-t*3,this.grounded=!0),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw;let p=this.grounded?0:Math.sin(this.t*.9)*.03;if(this.model.rotation.z=p-(a?.04:0),o.env.rotation.y+=t*.05,o.flame.visible=l&&Math.random()<.9,o.flame.scale.setScalar(.8+Math.random()*.5),o.fan.rotation.x+=t*(a?60:2),this.burnT-=t,l&&this.burnT<=0&&(i.audio.burner(),this.burnT=.35),this.occupied&&i.audio.blowerSound(a,1),a&&Math.random()<.7){let x=o.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld),m=new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).multiplyScalar(10);i.particles.puff(x,m.add(new A((Math.random()-.5)*2,(Math.random()-.5)*2,0)),.35,.5,"#f1faee"),Math.random()<.15&&i.particles.confetti(x,1,4,["#7cb518","#f6aa1c","#bc3908"])}this.ring.visible=!this.occupied,this.ring.position.set(this.pos.x,this.pos.y+.05,this.pos.z),this.ring.material.opacity=.5+Math.sin(this.t*4)*.3,this.model.updateMatrixWorld(!0)}seat(t){return t.set(this.pos.x,this.pos.y+.25,this.pos.z)}remove(){this.game.scene.remove(this.model),this.game.scene.remove(this.ring)}};var sp=2.6,rp=["Lina","Bruno","Mara","Jonas","Elif"],op={sword:.45,scythe:.45},q_={hsniper:1.1,rpg:1.5,fart:.45,giga:.15,sling:.4,sniper:1.2,ar:.14,blitz:.3,pistols:.05,ear:.1},Y_={hsniper:110,rpg:70,fart:55,giga:90,sling:60,sniper:90,ar:40,blitz:55,pistols:40,ear:90},Kl=class{constructor(t,e,n){this.game=t,this.i=n,this.name=rp[n%rp.length],this.root=Hl({cloth:"#2f5fbf",pants:"#24395f",helmet:"#e8edf3",foam:"#5fd1ff",skin:["#e9b48f","#c98d68","#f1c9a5","#8d5b3e","#e0a982"][n%5]}),this.u=this.root.userData;let i=new X(new Be(.28,.16),new ue({color:"#4cd964",side:Ee}));i.position.set(.12,.42,0),this.u.hat.add(i);let r=new X(new Zt(.012,.012,.4,5),new ue({color:"#333"}));r.position.set(0,.25,0),this.u.hat.add(r),this.u.armR.children.forEach(a=>{a.isGroup&&(a.visible=!1)});let o=(a,l="armR",c=Math.PI/2)=>(a.position.set(0,-.52,.04),a.rotation.x=c,this.u[l].add(a),a);this.w={sword:o(Xl(),"armR",.52),scythe:o(Wl(),"armR",.4),sling:o(ql(),"armR",0),blitz:o(Vl()),ear:o(Gl()),pistolR:o(Gs("#ff4fd8")),pistolL:o(Gs("#3ee8ff"),"armL"),fart:o(Ol()),giga:o(Bl()),hsniper:o(zl()),rpg:o(kl())},this.pos=e.clone(),this.vel=new A,this.yaw=0,this.cd=Math.random()*.5,this.swing=0,this.aimT=0,this.t=Math.random()*10,t.scene.add(this.root)}remove(){this.game.scene.remove(this.root)}showWeapon(t){let e=this.w;e.sword.visible=t==="sword",e.scythe.visible=t==="scythe",e.sling.visible=t==="sling"||t==="sniper"||t==="ar",e.blitz.visible=t==="blitz",e.ear.visible=t==="ear",e.pistolR.visible=e.pistolL.visible=t==="pistols",e.fart.visible=t==="fart",e.giga.visible=t==="giga",e.hsniper.visible=t==="hsniper",e.rpg.visible=t==="rpg"}update(t){let e=this.game,n=e.player,i=e.world.collision,r=e.weapon||"sword",o=!!op[r],a=o?24:Y_[r]||50;this.showWeapon(r),this.t+=t,this.cd-=t,this.aimT-=t;let l=null,c=a;for(let O of e.enemies){if(!O.alive||O.state==="flee")continue;let L=Math.hypot(O.pos.x-this.pos.x,O.pos.z-this.pos.z);L<c&&Math.hypot(O.pos.x-n.pos.x,O.pos.z-n.pos.z)<60&&(c=L,l=O)}let f=new A(this.pos.x,this.pos.y+1.45,this.pos.z),d=null,h=!1;if(l&&!o){let O=l.chambers.find(L=>L.alive);O&&(d=l.chamberWorld(O,new A),h=i.segmentFree(f.x,f.y,f.z,d.x,d.y,d.z,24)>.97)}let u,p,x;if(l&&(o||!h||c>a*.7))u=l.pos.x,p=l.pos.z,x=8.5;else if(l&&!o)u=this.pos.x,p=this.pos.z,x=0;else{let O=this.i%2?1:-1,L=n.yaw+O*(1.35+Math.floor(this.i/2)*.4),Y=3.5+Math.floor(this.i/2)*1.8;u=n.pos.x+Math.sin(L)*Y,p=n.pos.z+Math.cos(L)*Y,x=Math.hypot(u-this.pos.x,p-this.pos.z)>12?14:9}(Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)>70||Math.abs(n.pos.y-this.pos.y)>25)&&(this.pos.set(n.pos.x+Math.sin(this.i*1.7)*3,n.pos.y+.5,n.pos.z+Math.cos(this.i*1.7)*3),this.vel.set(0,0,0),e.particles.puff(this.pos.clone().add(new A(0,1,0)),new A(0,1,0),.6,.5,"#ffffff"));let m=u-this.pos.x,g=p-this.pos.z,y=Math.hypot(m,g);if(x>0&&y>3?(this.prog=(this.prog||0)+t,(this.lastDist===void 0||y<this.lastDist-.6)&&(this.lastDist=y,this.prog=0,this.stuck=0),this.prog>.8&&!(this.detour>0)&&(this.detour=.8,this.side=Math.random()<.5?1:-1,this.stuck=(this.stuck||0)+1,this.prog=0),this.stuck>=4&&l&&(this.pos.set(l.pos.x-m/y*2,l.pos.y+.3,l.pos.z-g/y*2),this.vel.set(0,0,0),this.stuck=0,this.lastDist=void 0,e.particles.puff(this.pos.clone().add(new A(0,1,0)),new A(0,1,0),.6,.5,"#ffffff"))):(this.lastDist=void 0,this.prog=0,this.stuck=0),this.detour>0){this.detour-=t;let O=m;m=-g*this.side+m*.3,g=O*this.side+g*.3}let v=l&&o?sp*.8+.5*l.scale:.8,M=0,E=0;if(x>0&&y>v){let O=Math.hypot(m,g)||1;M=m/O*x,E=g/O*x}this.vel.x+=(M-this.vel.x)*Math.min(1,t*8),this.vel.z+=(E-this.vel.z)*Math.min(1,t*8),this.vel.y-=30*t,this.pos.addScaledVector(this.vel,t),i.resolveCylinder(this.pos,.4,2,this.vel,.6);let S=i.groundAt(this.pos.x,this.pos.z,this.pos.y,.6);this.pos.y<=S.h+.05?(this.pos.y=S.h,this.vel.y=0,this.grounded=!0):this.grounded=!1,this.grounded&&x>0&&y>v+1&&Math.hypot(this.vel.x,this.vel.z)<x*.3&&(this.vel.y=9),this.pos.y<-6&&(this.pos.y=-6);let _=l?l.pos.x-this.pos.x:0,w=l?l.pos.z-this.pos.z:0,D=l?Math.atan2(_,w):Math.hypot(this.vel.x,this.vel.z)>.5?Math.atan2(this.vel.x,this.vel.z):this.yaw;if(this.yaw=Vn(this.yaw,D,Math.min(1,t*10)),l&&this.cd<=0){if(o&&Math.hypot(_,w)<sp+.55*l.scale)this.cd=op[r],this.swing=.3,e.meleeHit(l);else if(!o&&h&&d){this.cd=q_[r]||.3,this.aimT=.5;let O=new A(Math.sin(this.yaw),0,Math.cos(this.yaw)),L=f.clone().addScaledVector(O,.6);e.allyShoot(r,L,d)}}let P=this.u,N=Math.hypot(this.vel.x,this.vel.z),B=Math.sin(this.t*(4+N))*Math.min(1,N/5)*.8;if(P.legL.rotation.x=B,P.legR.rotation.x=-B,this.swing>0){this.swing-=t;let O=1-this.swing/.3;P.armR.rotation.set(-2.6+O*3.2,0,.2),P.armL.rotation.set(-B*.6,0,-.35)}else!o&&this.aimT>0?(P.armR.rotation.set(-Math.PI/2+.05,0,.05),P.armL.rotation.set(-Math.PI/2+(r==="pistols"?.05:.3),0,r==="pistols"?-.05:-.45)):(P.armR.rotation.set(B*.6,0,.35),P.armL.rotation.set(-B*.6,0,-.35));this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}};var jl=class{constructor(t,e){this.cam=t,this.col=e,this.yaw=0,this.pitch=-.15,this.forward=new A(0,0,-1),this.dist=6,this.shoulder=.9,this.fov=65,this.pivot=new A,this.shake=0}update(t,e,n,i,r=1){let o=(i==="scope"?.55:i==="aim"?1.5:2.8)*r;this.yaw-=n.lookX*o*t,this.pitch-=n.lookY*o*.75*t;let a=i==="scope"?.25:i==="aim"?.6:1;this.yaw-=n.mouseLookX*a,this.pitch-=n.mouseLookY*a,this.pitch=Math.max(-1.25,Math.min(1.1,this.pitch));let l=6.2,c=.75,f=1.75,d=65;i==="aim"&&(l=3.2,c=1,d=55),i==="scope"&&(l=.4,c=.25,d=16,f=1.8),i==="balloon"&&(l=17,c=0,f=4,d=68);let h=Math.min(1,t*9);this.dist+=(l-this.dist)*h,this.shoulder+=(c-this.shoulder)*h,this.fov+=(d-this.fov)*Math.min(1,t*12),this.pivot.set(e.x,e.y+f,e.z);let u=Math.cos(this.pitch),p=Math.sin(this.pitch),x=new A(-Math.sin(this.yaw)*u,p,-Math.cos(this.yaw)*u),m=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw)),g=this.pivot.clone().addScaledVector(m,this.shoulder),y=g.clone().addScaledVector(x,-this.dist),v=this.col.segmentFree(g.x,g.y,g.z,y.x,y.y,y.z,14),M=Math.max(.3,this.dist*v-.25),E=g.clone().addScaledVector(x,-M),S=this.col.terrain(E.x,E.z);E.y<S+.4&&(E.y=S+.4),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),E.x+=(Math.random()-.5)*this.shake*.4,E.y+=(Math.random()-.5)*this.shake*.4),this.cam.position.copy(E),this.cam.lookAt(E.clone().add(x)),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix()),this.forward=x}};var ap=["","I","II","III","IV","V","VI","VII"],Oh=[{name:"Dorfplatz",boss:"Dorfvogt Ruedi",intro:"Die Soldaten haben das gr\xF6sste Dorf besetzt. Lass ihre Gummi-R\xFCstungen platzen!",spots:["street","street","square"]},{name:"Alte Br\xFCcke",boss:"Br\xFCckenwart B\xE4nz",intro:"Auf der alten Steinbr\xFCcke wird es eng. F\xE4llst du in den Fluss \u2013 schwimmen geht!",spots:["bridge","bank","street"],bridge:!0},{name:"\xDCber den D\xE4chern",boss:"Dachdecker Dario",intro:"Sp\xE4her auf den D\xE4chern! Spring auf die Sprungpilze, um nach oben zu kommen.",spots:["roof","roof","street"],forceSpaeher:3},{name:"Wachturm",boss:"Turmw\xE4chter Toni",intro:"Rund um den alten Wachturm hat sich eine Soldaten-Armee verschanzt.",spots:["street","roof","street"]},{name:"Flussufer",boss:"Kapit\xE4nin K\xE4thi",intro:"Am Flussufer wimmelt es von Soldaten. Schnapp dir den Ballon mit Bordgesch\xFCtz!",spots:["bank","street","bridge"],balloon:!0},{name:"Ruinenfeld",boss:"Steinriese Max",intro:"Zwischen den alten Ruinen lauert der Steinriese mit seinen Soldaten.",spots:["street","street","roof"]},{name:"Waldlichtung",boss:"Pilzk\xF6nigin Fritzi",intro:"Tief im Wald tanzen die Soldaten um die Sprungpilze. Der Ballon hilft!",spots:["street","street","roof"],balloon:!0},{name:"Festung",boss:"Gummik\xF6nig Kuno",intro:"Das grosse Finale in der Festung auf dem H\xFCgel. Der K\xF6nig ruft st\xE4ndig Verst\xE4rkung!",spots:["street","square","roof"],minions:!0,bonusChambers:1}],Qi=null;function lp(s){Qi=s}function Bh(s){let t=s<=50?s:50+10*Math.log2(s/50);return{enemyHearts:1+(t-1)/3,enemyDamage:Math.min(3,.5*(1+Math.floor((t-1)/5))),accuracy:Math.max(.7,2-t*.026),fireRate:1+t*.008,speedMul:Math.min(1.5,1+t*.006),rangeMul:1+t*.004}}function oo(s){let t=(s-1)%Oh.length,e=Math.floor((s-1)/Oh.length)+1,n=Oh[t],i=Math.min(40,10+Math.floor(s*.5)),r=["wichtel"];s>=3&&r.push("flitzer"),s>=4&&r.push("spaeher"),s>=6&&r.push("dicker");let o=Math.min(6,3+Math.floor(Math.min(e-1,10)/2)+(n.bonusChambers||0)+(t===3||t===5?1:0)),a=!!n.balloon||s%3===0;return{L:s,theme:t,round:e,name:`${n.name}${e>1?" "+(e<ap.length?ap[e]:e):""}`,bossName:n.boss+(e>1?` (${e}. Runde)`:""),intro:n.intro,start:Qi?Qi[t].start:[0,0],region:Qi?Qi[t].region:{c:[0,0],r:300},spots:n.spots,count:i,small:Math.min(25,6+Math.floor(s*.4)),types:r,forceSpaeher:n.forceSpaeher||0,boss:{near:Qi?Qi[t].boss:[0,0],bridge:!!n.bridge,minions:!!n.minions,chambers:o},balloon:a,hearts:Math.min(8,2+Math.floor(s/10)),seed:s*7919}}var cp="finalnight-save-v1";function hp(){let s={unlocked:1,stars:0,sniper:!1,ar:!1,blitz:!1,pistols:!1,scythe:!1,ear:!1,allies:0,giga:!1,fart:!1,hsniper:!1,rpg:!1,ammo:0,stones:{eis:0,klebe:0,magnet:0},extraHearts:0,stonePower:0,sniperPower:0,best:{},music:!0,totalStars:0};try{let t=JSON.parse(localStorage.getItem(cp)||"{}");return{...s,...t,stones:{...s.stones,...t.stones||{}}}}catch{return s}}function up(s){try{localStorage.setItem(cp,JSON.stringify(s))}catch{}}var Ql=[{id:"sniper",name:"Sniper-Schleuder",icon:"\u{1F3AF}",desc:"Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad \u2191 / Taste 3.",cost:()=>1e3,owned:s=>s.sniper,can:s=>!s.sniper,buy:s=>{s.sniper=!0,s.ammo+=100}},{id:"ar",name:"AR \u2013 Schnellfeuer-Schleuder",icon:"\u26A1",desc:"Automatisch, 8 Schuss/s: 1 Sekunde draufhalten l\xE4sst die R\xFCstung jedes Soldaten platzen. Inkl. 100 Schuss. D-Pad \u2191 / Taste 4.",cost:()=>1e3,owned:s=>s.ar,can:s=>!s.ar,buy:s=>{s.ar=!0,s.ammo+=100}},{id:"blitz",name:"Blitzkanone",icon:"\u{1F329}\uFE0F",desc:"Energiegewehr: 2 Treffer pro Soldat (Boss 10). Blitze prallen von W\xE4nden ab und blenden Gegner 3 s. Braucht keine Munition. Taste 5.",cost:()=>4e3,owned:s=>s.blitz,can:s=>!s.blitz,buy:s=>{s.blitz=!0}},{id:"pistols",name:"Energie-Pistolen",icon:"\u{1F4A0}",desc:"Zwei Pistolen, 100 Schuss pro Sekunde: 2 Treffer pro Soldat (Boss 10). Sch\xFCsse prallen ab und blenden. Braucht keine Munition. Taste 6.",cost:()=>7e3,owned:s=>s.pistols,can:s=>!s.pistols,buy:s=>{s.pistols=!0}},{id:"scythe",name:"Boost-Sense",icon:"\u{1F319}",desc:"Nahkampf wie das Schwert (5 Hiebe, Boss 10), etwas mehr Reichweite. Zielen-Taste = Boost: schleudert dich in Blickrichtung (nach oben schauen = h\xF6her), trifft Gegner im Vorbeiflug. Taste 7.",cost:()=>3e3,owned:s=>s.scythe,can:s=>!s.scythe,buy:s=>{s.scythe=!0}},{id:"ammo",name:"Munition \xD71000",icon:"\u{1F4E6}",desc:"1000 Schuss f\xFCr Sniper und AR (gemeinsamer Vorrat). Die Steinschleuder braucht keine Munition.",cost:()=>200,level:s=>`Vorrat ${s.ammo}`,can:s=>s.sniper||s.ar,buy:s=>{s.ammo+=1e3}},{id:"eis",name:"Eissteine \xD720",icon:"\u{1F9CA}",desc:"Friert getroffene Soldaten 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.",cost:()=>40,level:s=>`Vorrat ${s.stones.eis}`,can:()=>!0,buy:s=>{s.stones.eis+=20}},{id:"klebe",name:"Klebesteine \xD720",icon:"\u{1F36F}",desc:"Harz klebt: Soldaten laufen und werfen 6 s lang nur halb so schnell.",cost:()=>30,level:s=>`Vorrat ${s.stones.klebe}`,can:()=>!0,buy:s=>{s.stones.klebe+=20}},{id:"magnet",name:"Magnetsteine \xD720",icon:"\u{1F9F2}",desc:"Lenken im Flug ins n\xE4chste Ziel ein \u2013 praktisch gegen Flitzer.",cost:()=>50,level:s=>`Vorrat ${s.stones.magnet}`,can:()=>!0,buy:s=>{s.stones.magnet+=20}},{id:"heart",name:"Herzcontainer",icon:"\u2764\uFE0F",desc:"+1 maximales Herz (max. 20 Herzen).",cost:s=>15*(s.extraHearts+1),level:s=>`${6+s.extraHearts}/20`,can:s=>s.extraHearts<14,buy:s=>{s.extraHearts++}},{id:"stone",name:"Level-2-Steine",icon:"\u{1FAA8}",desc:"Soldaten platzen nach 1 statt 2 Sch\xFCssen, Bosse nach 5 statt 10 (gilt auch f\xFCr Eis-, Klebe-, Magnetsteine).",cost:()=>100,owned:s=>s.stonePower>0,can:s=>s.stonePower===0,buy:s=>{s.stonePower=1}},,{id:"fart",name:"Furzkanone",icon:"\u{1F4A8}",desc:"Wie die Steinschleuder (2 Schuss pro Soldat, Boss 10, Zielfernrohr, Dauerfeuer), aber sie schiesst gr\xFCne Furzwolken \u2013 mit Sound. Taste 0.",cost:()=>500,owned:s=>s.fart,can:s=>!s.fart,buy:s=>{s.fart=!0}},{id:"hsniper",name:"Hyper-Sniper",icon:"\u{1F52D}",desc:"Sniper im Hyper-Skin: jeder Treffer = 1 Schuss pro Soldat (Boss 3). Riesiges Zielfernrohr, extrem schnelle Kugel, keine Munition. Taste \u2212 oder Z.",cost:()=>5e3,owned:s=>s.hsniper,can:s=>!s.hsniper,buy:s=>{s.hsniper=!0}},{id:"rpg",name:"Hyper-RPG",icon:"\u{1F9E8}",desc:"Raketenwerfer im Hyper-Skin: die Rakete explodiert und l\xE4sst alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Raketen. Keine Munition. Taste = oder X.",cost:()=>8e3,owned:s=>s.rpg,can:s=>!s.rpg,buy:s=>{s.rpg=!0}},{id:"ally",name:"Verb\xFCndeten anheuern",icon:"\u{1FA96}",desc:"Ein Soldat k\xE4mpft an deiner Seite: l\xE4uft mit dir mit und greift Gegner in der N\xE4he an. Bis zu 5 Verb\xFCndete. Jeder weitere kostet mehr.",cost:s=>[1e3,2e3,3e3,4e3,5e3][Math.min(4,s.allies)],level:s=>`${s.allies}/5`,can:s=>s.allies<5,buy:s=>{s.allies+=1}},{id:"ear",name:"Energie-AR \u201EHypersniper\u201C",icon:"\u2734\uFE0F",desc:"Das st\xE4rkste Gewehr: Energie-Dauerfeuer (12/s), jeder Treffer schaltet einen Soldaten aus (1 Schuss), Bosse 5 Sch\xFCsse. Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 8.",cost:()=>1e4,owned:s=>s.ear,can:s=>!s.ear,buy:s=>{s.ear=!0}},{id:"giga",name:"Giga-Pistole",icon:"\u{1F531}",desc:"Unendlich viele Schuss pro Sekunde: ein Dauerstrahl, der alles im Fadenkreuz sofort trifft. Jeder Soldat: 1 Schuss. Boss: 2 Sekunden draufhalten. Taste 9.",cost:()=>4e4,owned:s=>s.giga,can:s=>!s.giga,buy:s=>{s.giga=!0}}];function tc(s){return 1+.5*s.stonePower}var fp=50;var dp=s=>{let t=document.createElement("div");return t.innerHTML=s.trim(),t.firstChild},Li=class{constructor(t,e,n=1){this.items=t,this.onSelect=e,this.cols=n,this.i=0,t.forEach((i,r)=>{i.addEventListener("mouseenter",()=>{this.i=r,this.render()}),i.addEventListener("click",()=>{this.i=r,this.render(),this.onSelect(r)})}),this.render()}render(){this.items.forEach((e,n)=>e.classList.toggle("sel",n===this.i));let t=this.items[this.i];t&&t.scrollIntoView&&t.scrollIntoView({block:"nearest"})}handle(t){let e=this.items.length,n=!1;return t.menuDown&&(this.i=Math.min(e-1,this.i+this.cols),n=!0),t.menuUp&&(this.i=Math.max(0,this.i-this.cols),n=!0),this.cols>1&&t.menuRight&&(this.i=Math.min(e-1,this.i+1),n=!0),this.cols>1&&t.menuLeft&&(this.i=Math.max(0,this.i-1),n=!0),n?(this.render(),"move"):t.confirm?(this.onSelect(this.i),"select"):null}},ec=class{constructor(t){this.game=t,this.root=document.getElementById("ui"),this.screens={},this.nav=null,this.toastT=0,this.bannerT=0,this.buildHud()}screen(t,e){this.screens[t]&&this.screens[t].remove();let n=dp(`<div class="screen ${e.cls}">${e.body}</div>`);return this.root.appendChild(n),this.screens[t]=n,n}hideAll(){for(let t in this.screens)this.screens[t].classList.remove("show");this.nav=null}show(t){this.hideAll(),this.screens[t]&&this.screens[t].classList.add("show")}handleNav(t){if(!this.nav)return null;let e=this.nav.handle(t);return e&&this.game.audio.click(),e}title(){this.screen("title",{cls:"title",body:`
      <div class="logo">FINALNIGHT</div>
      <div class="subtitle">Ein Steinschleuder-Abenteuer in der Altstadt</div>
      <div class="press">Dr\xFCcke <b>A</b> / <b>Enter</b> / Klick</div>
      <div class="hint" id="padinfo"></div>
      <div class="hint" style="font-size:12px;opacity:.7">Jeder Start = neue Zufallswelt</div>`}),this.show("title"),this.screens.title.addEventListener("click",()=>this.game.onTitleConfirm())}mainMenu(){let t=this.game.save,e=[["play",`Spielen \u2013 Level ${Math.min(t.unlocked,1e4)}`],["levels","Levelauswahl"],["shop","Shop"],["controls","Steuerung"],["music",`Musik: ${t.music?"an":"aus"}`],["fullscreen","Vollbild"]];window.finalnightDesktop&&e.push(["quit","Beenden"]);let n=this.screen("menu",{cls:"menu",body:`<h1>FINALNIGHT</h1>
      <div class="stars" style="font-size:22px;margin-bottom:14px">\u2B50 ${t.stars} Final Stars</div>
      ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}
      <div class="hint">A = Ausw\xE4hlen \xB7 B = Zur\xFCck</div>`});this.show("menu"),this.nav=new Li([...n.querySelectorAll(".btn")],i=>this.game.menuAction(e[i][0]))}levelSelect(t=null){let e=this.game.save,n=50,i=Math.ceil(1e4/n);t===null&&(t=Math.floor((Math.min(e.unlocked,1e4)-1)/n)),t=Math.max(0,Math.min(i-1,t));let r=t*n+1,o=Math.min(1e4,r+n-1),a=`<div class="lv pg" data-pg="${t-1}">\u25C0<small>zur\xFCck</small></div>`;for(let h=r;h<=o;h++){let u=h>e.unlocked,p=e.best[h]!==void 0;a+=`<div class="lv ${u?"locked":""} ${p?"done":""}">${u?"\u{1F512}":h}<small>${u?"":oo(h).name.split(" ")[0]}</small></div>`}a+=`<div class="lv pg" data-pg="${t+1}">\u25B6<small>weiter</small></div>`;let l=this.screen("levels",{cls:"menu",body:`<h1>Levelauswahl</h1><div class="hint">Level ${r}\u2013${o} von ${1e4} \xB7 Seite ${t+1}/${i}</div><div class="grid">${a}</div><div class="hint" id="lvinfo"></div><div class="hint">B = Zur\xFCck</div>`});this.show("levels");let c=l.querySelector("#lvinfo"),f=[...l.querySelectorAll(".lv")];this.nav=new Li(f,h=>{let u=f[h].dataset.pg;if(u!==void 0){this.levelSelect(+u);return}let p=r+h-1;p<=e.unlocked&&this.game.startLevel(p)},10);let d=this.nav.render.bind(this.nav);this.nav.render=()=>{d();let h=f[this.nav.i];if(h.dataset.pg!==void 0){c.innerHTML=h.dataset.pg<t?"Vorherige 50 Level":"N\xE4chste 50 Level";return}let u=r+this.nav.i-1,p=oo(u);c.innerHTML=u<=e.unlocked?`<b>Level ${u}: ${p.name}</b> \u2013 Boss: ${p.bossName}${e.best[u]!==void 0?` \xB7 Bestzeit ${zh(e.best[u])}`:""}`:"Noch gesperrt"},this.nav.i=Math.max(1,Math.min(n,Math.min(e.unlocked,1e4)-r+1)),this.nav.render()}shop(t){let e=this.game.save,n=this.screen("shop",{cls:"menu",body:`<h1>Shop</h1><div class="stars" style="font-size:24px;margin-bottom:10px">\u2B50 ${e.stars} Final Stars</div>
      ${Ql.map(r=>{let o=r.owned&&r.owned(e),a=r.can(e),l=o?"gekauft \u2714":a?`\u2B50 ${r.cost(e)}`:"\u2014";return`<div class="shopitem ${a?"":"dis"}"><div class="ic">${r.icon}</div><div><div class="nm">${r.name} ${r.level?`<small>(${r.level(e)})</small>`:""}</div><div class="ds">${r.desc}</div></div><div class="pr">${l}</div></div>`}).join("")}
      <div class="btn">Zur\xFCck</div>
      <div class="hint" id="shopmsg">Final Stars bekommst du f\xFCr geplatzte Gegner, Bosse und geschaffte Levels.</div>`});this.show("shop");let i=[...n.querySelectorAll(".shopitem, .btn")];this.nav=new Li(i,r=>{if(r>=Ql.length){t();return}let o=Ql[r],a=n.querySelector("#shopmsg");if(!o.can(e)){a.textContent="Nicht verf\xFCgbar.";return}let l=o.cost(e);if(e.stars<l){a.textContent=`Dir fehlen noch ${l-e.stars} Final Stars.`;return}e.stars-=l,o.buy(e),this.game.persist(),this.game.audio.pickup();let c=this.nav.i;this.shop(t),this.nav.i=c,this.nav.render(),this.screens.shop.querySelector("#shopmsg").textContent=`${o.name} gekauft!`})}controls(){let t=this.screen("controls",{cls:"menu",body:`<h1>Steuerung</h1>
      <div class="controls">
        <b>Aktion</b><b>Xbox-Controller</b><b>Tastatur / Maus</b>
        <span>Laufen</span><span>Linker Stick</span><span>W A S D</span>
        <span>Kamera</span><span>Rechter Stick</span><span>Maus / Pfeiltasten</span>
        <span>Springen / Doppelsprung</span><span>A</span><span>Leertaste</span>
        <span>Rennen</span><span>Linker Stick dr\xFCcken / X</span><span>Shift</span>
        <span>Schwert: Hieb (5 \xB7 Boss 10)</span><span>RT</span><span>Linke Maustaste</span>
        <span>Schleuder: Schuss (gerade)</span><span>RT</span><span>Linke Maustaste</span>
        <span>Zielfernrohr (Schleuder / Sniper) \xB7 Sense-Boost</span><span>LT</span><span>Rechte Maustaste</span>
        <span>Waffe wechseln</span><span>D-Pad \u2191</span><span>1 Schwert \xB7 2 Schleuder \xB7 3 Sniper \xB7 4 AR \xB7 5 Blitz \xB7 6 Pistolen \xB7 7 Sense \xB7 8 Energie-AR \xB7 9 Giga \xB7 0 Furz \xB7 \u2212 Hyper-Sniper \xB7 = RPG \xB7 Tab \xB7 Mausrad</span>
        <span>Steinrad (Steinsorte)</span><span>D-Pad \u2193 halten + rechter Stick</span><span>V halten + Pfeile/Maus</span>
        <span>Ballon ein-/aussteigen</span><span>Y</span><span>F</span>
        <span>Ballon: Bordgesch\xFCtz</span><span>RT halten</span><span>Linke Maustaste</span>
        <span>Ballon steigen / sinken</span><span>A / B</span><span>Leertaste / C</span>
        <span>Pause</span><span>Men\xFC-Taste</span><span>Esc / P</span>
        <span>Musik an/aus</span><span>View-Taste</span><span>M</span>
      </div>
      <div class="hint">Trampoline schleudern dich auf die D\xE4cher \u2013 A halten f\xFCr extra H\xF6he!</div>
      <div class="btn" style="margin-top:16px">Zur\xFCck</div>`});this.show("controls"),this.nav=new Li([...t.querySelectorAll(".btn")],()=>this.game.toMenu())}pause(){let t=[["resume","Weiter"],["restart","Level neu starten"],["controls","Steuerung"],["menu","Hauptmen\xFC"]],e=this.screen("pause",{cls:"menu",body:`<h1>Pause</h1>${t.map(([,n])=>`<div class="btn">${n}</div>`).join("")}`});this.show("pause"),this.nav=new Li([...e.querySelectorAll(".btn")],n=>this.game.pauseAction(t[n][0]))}result(t){let e=t.won?[["next",t.L>=1e4?"Zum Hauptmen\xFC":`Weiter zu Level ${t.L+1}`],["shop","Shop"],["retry","Nochmal"],["menu","Hauptmen\xFC"]]:[["retry","Nochmal versuchen"],["shop","Shop"],["menu","Hauptmen\xFC"]],n=this.screen("result",{cls:"menu",body:t.won?`<h1>${t.L>=1e4?"FINALNIGHT GESCHAFFT!":"Level geschafft!"}</h1>
        <h2>${t.bossName} ist geplatzt! \u{1F389}</h2>
        <div style="font-size:20px;line-height:1.6;margin-bottom:14px;text-align:center">
          Zeit: <b>${zh(t.time)}</b>${t.newBest?' <span class="stars">Neue Bestzeit!</span>':""}<br>
          Gegner geplatzt: <b>${t.popped}</b><br>
          ${t.lines.map(i=>`${i[0]}: <span class="stars">+${i[1]} \u2B50</span>`).join("<br>")}<br>
          <b>Total: <span class="stars">+${t.stars} \u2B50</span></b> (jetzt ${this.game.save.stars})
        </div>${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`:`<h1>Schwindlig!</h1><h2>Dir sind die Herzen ausgegangen.</h2>
        <div style="font-size:19px;margin-bottom:14px">Gesammelte Sterne bleiben dir: <span class="stars">+${t.stars} \u2B50</span>. Tipp: Im Shop gibt es mehr Herzen.</div>
        ${e.map(([,i])=>`<div class="btn">${i}</div>`).join("")}`});this.show("result"),this.nav=new Li([...n.querySelectorAll(".btn")],i=>this.game.resultAction(e[i][0]))}buildHud(){this.hud=dp(`<div id="hud">
      <div class="hurt"></div>
      <div class="scope"><div class="dot"></div></div>
      <div class="bossmark"><div class="barrow">\u27A4</div><div class="blabel"></div></div>
      <div class="hearts"></div>
      <div class="topright"><div class="lvname"></div><div class="stars starcount"></div><div class="enemies"></div><div class="time"></div></div>
      <div class="bossbar"><div class="bname"></div><div class="bar"><div class="fill"></div></div></div>
      <div class="cross"></div>
      <div class="aimbox">
        <div class="gauge"><div>Nachladen</div><div class="bar"><div class="fill tfill"></div></div></div>
        <div class="weapon"></div>
        <div class="gauge"><div class="clabel">Kurve</div><div class="bar"><div class="cfill"></div><div class="mid"></div></div></div>
      </div>
      <div class="battery"><div>\u{1F388} Laubbl\xE4ser-Akku</div><div class="bar"><div class="fill"></div></div></div>
      <div class="wheel">${Ii.map((e,n)=>`<div class="seg s${n}" data-k="${e}"><div class="ic">${Ne[e].icon}</div><div class="nm">${Ne[e].name}</div><div class="ct"></div></div>`).join("")}<div class="hub">Steinrad</div></div>
      <div class="prompt"></div>
      <div class="toast"></div>
      <div class="banner"><div class="t1"></div><div class="t2"></div><div class="t3"></div></div>
      <div class="mini"></div>
    </div>`),this.root.appendChild(this.hud);let t=e=>this.hud.querySelector(e);this.h={hearts:t(".hearts"),lv:t(".lvname"),stars:t(".starcount"),enemies:t(".enemies"),time:t(".time"),boss:t(".bossbar"),bname:t(".bname"),bfill:t(".bossbar .fill"),tfill:t(".tfill"),cfill:t(".cfill"),clabel:t(".clabel"),weapon:t(".weapon"),battery:t(".battery"),bat:t(".battery .fill"),prompt:t(".prompt"),toast:t(".toast"),banner:t(".banner"),b1:t(".banner .t1"),b2:t(".banner .t2"),b3:t(".banner .t3"),scope:t(".scope"),bmark:t(".bossmark"),barrow:t(".bossmark .barrow"),blabel:t(".bossmark .blabel"),hurt:t(".hurt"),cross:t(".cross"),mini:t(".mini"),aim:t(".aimbox"),wheel:t(".wheel"),segs:[...this.hud.querySelectorAll(".wheel .seg")]},this._lastHearts=""}showHud(t){this.hud.classList.toggle("show",t)}toast(t,e=1.6){this.h.toast.textContent=t,this.h.toast.style.opacity=1,this.toastT=e}banner(t,e,n,i=5){this.h.b1.textContent=t,this.h.b2.textContent=e,this.h.b3.textContent=n,this.h.banner.style.opacity=1,this.bannerT=i}hurtFlash(){this.h.hurt.style.opacity=1,setTimeout(()=>{this.h.hurt.style.opacity=0},160)}updateHud(t,e){let n=this.h,i=`${e.hearts}/${e.maxHearts}`;if(i!==this._lastHearts){this._lastHearts=i;let a="";for(let l=0;l<e.maxHearts;l++){let c=e.hearts-l;a+=c>=1?'<span class="h">\u2764\uFE0F</span>':c>=.5?'<span class="h">\u{1F494}</span>':'<span class="h e">\u{1F90D}</span>',l%10===9&&(a+="<br>")}n.hearts.innerHTML=a}n.lv.textContent=e.levelName,n.stars.textContent=`\u2B50 ${e.stars}`,n.enemies.textContent=`Soldaten: ${e.enemiesLeft}`,n.time.textContent=zh(e.time),n.boss.style.display=e.boss?"block":"none",e.boss&&(n.bname.textContent=`\u{1F451} ${e.boss.name}`,n.bfill.style.width=`${100*e.boss.hearts/e.boss.max}%`),n.tfill.style.width=`${e.tension*100}%`;let r=e.curve;if(n.cfill.style.left=r<0?`${50+r*50}%`:"50%",n.cfill.style.width=`${Math.abs(r)*50}%`,n.cfill.style.background=r<0?"#8ecae6":"#ffd166",n.clabel.textContent=r===0?"Kurve: gerade":`Kurve: ${r<0?"\u25C0 links":"rechts \u25B6"} ${Math.round(Math.abs(r)*100)}%`,n.weapon.textContent=(e.weapon==="hsniper"?"\u{1F52D} Hyper-Sniper (1 Schuss \xB7 Boss 3)":e.weapon==="rpg"?"\u{1F9E8} Hyper-RPG (Explosion 7 m \xB7 Boss 4)":e.weapon==="giga"?"\u{1F531} Giga-Pistole (\u221E Schuss/s \xB7 1 Schuss \xB7 Boss 2 s)":e.weapon==="fart"?"\u{1F4A8} Furzkanone (2 Schuss \xB7 Boss 10)":e.weapon==="ear"?"\u2734\uFE0F Energie-AR (1 Schuss \xB7 Boss 5 \xB7 Zielfernrohr)":e.weapon==="scythe"?"\u{1F319} Boost-Sense (5 Hiebe \xB7 Boss 10 \xB7 Zielen = Boost)":e.weapon==="blitz"?"\u{1F329}\uFE0F Blitzkanone (2 Treffer \xB7 Boss 10 \xB7 prallt ab \xB7 blendet)":e.weapon==="pistols"?"\u{1F4A0} Energie-Pistolen (100/s \xB7 2 Treffer \xB7 Boss 10)":e.weapon==="cannon"?"\u{1F4A5} Bordgesch\xFCtz (1 Schuss \xB7 Boss 10)":e.weapon==="sword"?"\u{1F5E1}\uFE0F Schwert (5 Hiebe \xB7 Boss 10)":e.weapon==="sniper"?"\u{1F3AF} Sniper (Kopf 1 \xB7 Bauch 2 \xB7 Bein 5)":e.weapon==="ar"?"\u26A1 AR (1 s draufhalten)":`\u{1FA83} Schleuder (Zielfernrohr \xB7 ${e.dmg>1?1:2} Schuss)`)+(e.ammo!==null?` \xB7 \u{1F4E6} ${e.ammo}`:"")+(e.weapon==="sling"?` \xB7 ${Ne[e.stone].icon} ${Ne[e.stone].name}${e.stoneCount!==null?" \xD7"+e.stoneCount:""}`:""),n.cfill.parentElement.parentElement.style.display="none",n.wheel.style.display=e.wheel?"block":"none",e.wheel)for(let a of n.segs){let l=a.dataset.k;a.classList.toggle("sel",l===e.wheel),a.classList.toggle("empty",l!=="kiesel"&&e.stones[l]<=0),a.querySelector(".ct").textContent=l==="kiesel"?"\u221E":`\xD7${e.stones[l]}`}n.scope.style.display=e.scope?"block":"none";let o=e.bossMark;o&&!e.scope?(n.bmark.style.display="flex",n.bmark.style.left=`${o.x*100}%`,n.bmark.style.top=`${o.y*100}%`,n.barrow.style.display=o.inside?"none":"block",n.barrow.style.transform=`rotate(${o.ang}rad)`,n.blabel.textContent=`\u{1F451} Boss ${o.dist} m`):n.bmark.style.display="none",n.cross.style.display=e.scope?"none":"block",n.aim.style.display=e.scope?"none":"flex",n.battery.style.display=e.battery!==null?"block":"none",e.battery!==null&&(n.bat.style.width=`${e.battery*100}%`),e.prompt?(n.prompt.style.display="block",n.prompt.textContent=e.prompt):n.prompt.style.display="none",n.mini.textContent=e.device==="touch"?"":e.device==="gamepad"?"\u{1F3AE} Controller":"\u2328\uFE0F Tastatur/Maus \u2013 Klick ins Bild f\xFCr Maussteuerung",this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(n.toast.style.opacity=0)),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&(n.banner.style.opacity=0))}};function zh(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${t}:${String(e).padStart(2,"0")}`}var pp=140,$_=2.5,mp=1.1,Z_={head:1,body:.5,legs:.2},J_=8,K_=.4,j_=2.6,gp={normal:[2,1],boss:[10,5]},nc=110,kh=.3,Gh=Math.cos(7*Math.PI/180),xp=150,Q_=95,tM=.3,eM=10,nM=Math.cos(8*Math.PI/180),iM=.25,sM=.01,Vh={blitz:150,pistols:120},yp={normal:2,boss:10},rM=3,oM=1.5,Wh={normal:5,boss:10,small:2},aM=.9,lM=300,cM=3,hM=1,uM=70,_p=7,fM=4,dM=2,pM=Math.cos(5*Math.PI/180),Mp=80,mM=.085,vp=220,gM=5,Ep=3.3,xM=.9,bp=34,yM=.35,ic=60,_M=9,MM=.125,Xh=.03;function vM(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var qh=class{constructor(){let t=document.getElementById("game");this.renderer=new xl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ta,this.scene=new dr,this.camera=new an(65,window.innerWidth/window.innerHeight,.1,4e3),window.addEventListener("resize",()=>{this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}),this.save=hp(),this.input=new vl(t),this.audio=new El,this.audio.musicOn=this.save.music;let e=new URLSearchParams(location.search).get("seed");this.worldSeed=e?+e>>>0:Math.random()*1e9>>>0;let n=Bd(this.worldSeed);lp(n.anchors),this.world=new Il(this.scene,n),this.particles=new Nl(this.scene),this.projectiles=new Ul(this.scene,this.world,this.particles,this.audio),this.projectiles.onRocket=i=>this.explodeRocket(i),this.preview=new Fl(this.scene),this.projectiles.homing=i=>this.magnetTarget(i),this.projectiles.assist=i=>this.magnetTarget(i,26,.45),this.stone="kiesel",this.wheelOpen=!1,this.wheelSel="kiesel",this.player=new Yl(this.scene,this.world,this.audio,this.particles),this.player.model.visible=!1,this.cam=new jl(this.camera,this.world.collision),this.ui=new ec(this),this.scaling=Bh(1),this.enemies=[],this.balloons=[],this.pickups=[],this.state="title",this.weapon="sword",this.tension=0,this.curve=0,this.fireHeld=!1,this.sniperCd=0,this.time=0,this.clock=new zr,t.addEventListener("click",()=>{this.audio.init(),this.state==="playing"&&this.input.lastDevice!=="touch"&&this.input.requestPointerLock()}),document.getElementById("loading").remove(),this.ui.title(),this.loop()}persist(){up(this.save)}onTitleConfirm(){this.state==="title"&&(this.audio.init(),this.audio.setMusic(this.save.music),this.toMenu())}toMenu(){this.state="menu",this.clearLevel(),this.ui.showHud(!1),this.input.releasePointerLock(),this.ui.mainMenu(),this.menuBack=null}menuAction(t){t==="play"?this.startLevel(Math.min(this.save.unlocked,1e4)):t==="levels"?(this.ui.levelSelect(),this.menuBack=()=>this.toMenu()):t==="shop"?(this.ui.shop(()=>this.toMenu()),this.menuBack=()=>this.toMenu()):t==="controls"?(this.ui.controls(),this.menuBack=()=>this.toMenu()):t==="music"?(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.mainMenu(),this.ui.nav.i=4,this.ui.nav.render()):t==="fullscreen"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):t==="quit"&&window.finalnightDesktop&&window.finalnightDesktop.quit()}pauseAction(t){t==="resume"?this.resume():t==="restart"?this.startLevel(this.level.L):t==="controls"?(this.ui.controls(),this.ui.nav.onSelect=()=>this.ui.pause(),this.menuBack=()=>this.ui.pause()):t==="menu"&&this.toMenu()}resultAction(t){let e=this.level.L;if(t==="next")e>=1e4?this.toMenu():this.startLevel(e+1);else if(t==="retry")this.startLevel(e);else if(t==="menu")this.toMenu();else if(t==="shop"){let n=()=>{this.ui.result(this.lastResult),this.menuBack=null};this.ui.shop(n),this.menuBack=n}}pause(){this.ammoDirty&&(this.persist(),this.ammoDirty=!1),this.state="paused",this.audio.stretch(0),this.audio.blowerSound(!1),this.input.releasePointerLock(),this.ui.pause(),this.menuBack=()=>this.resume()}resume(){this.state="playing",this.ui.hideAll(),this.menuBack=null}clearLevel(){for(let t of this.enemies)t.remove();for(let t of this.allies||[])t.remove();this.allies=[];for(let t of this.balloons)t.remove();for(let t of this.pickups)this.scene.remove(t.mesh);this.enemies=[],this.balloons=[],this.pickups=[],this.projectiles.clear(),this.preview.setVisible(!1),this.boss=null,this.player.model.visible=!1,this.audio.stretch(0),this.audio.blowerSound(!1)}startLevel(t){this.clearLevel(),this.audio.init();let e=oo(t);this.level=e,this.scaling=Bh(t);let n=vM(e.seed),i=this.world,r=(y,v,M=i.spots.street)=>{let E=null,S=1/0;for(let _ of M){let w=(_.x-y)**2+(_.z-v)**2;w<S&&(S=w,E=_)}return E?E.clone():new A(y,0,v)},o=r(e.start[0],e.start[1]);o.y=i.collision.groundAt(o.x,o.z,5,6).h;let a=e.region.c,l=Math.atan2(-(a[0]-o.x),-(a[1]-o.z)),c=l,f=-1/0;for(let y=0;y<24;y++){let v=l+y/24*Math.PI*2,M=-Math.sin(v),E=-Math.cos(v),_=i.collision.segmentFree(o.x,o.y+1.6,o.z,o.x+M*40,o.y+1.6,o.z+E*40,20)*40+Math.cos(v-l)*8;_>f&&(f=_,c=v)}this.player.maxHearts=6+this.save.extraHearts,this.player.reset(o,c+Math.PI),this.player.model.visible=!0,this.cam.yaw=c,this.cam.pitch=-.12,this.tension=0,this.curve=0,this.weapon="sword",this.sniperCd=0,this.swordCd=0,this.levelTime=0,this.levelStars=0,this.popped=0,this.damageTaken=!1,this.winT=0,this.loseT=0;for(let y=0;y<Math.min(5,this.save.allies||0);y++)this.allies.push(new Kl(this,o.clone().add(new A(Math.sin(y*2.1)*3,.3,Math.cos(y*2.1)*3)),y));let d=y=>Math.hypot(y.x-a[0],y.z-a[1])<=e.region.r,h=[],u=y=>{let v=(i.spots[y]||[]).filter(E=>d(E)&&E.distanceTo(o)>30&&h.every(S=>S.distanceTo(E)>7));if(!v.length)return null;let M=v[n()*v.length|0].clone();return h.push(M),M};for(let y=0;y<e.count;y++){let v=y<e.forceSpaeher?"spaeher":e.types[n()*e.types.length|0],M=e.spots[y%e.spots.length];v==="spaeher"&&(M=n()<.8?"roof":"tower");let E=u(M)||u("street");if(!E)continue;this.spawnEnemy(v,E,{mode:"walk"})}for(let y=0;y<e.small;y++){let v=u("street")||u("arcade");if(!v)break;this.spawnEnemy("kleinwichtel",v,{mode:"walk"})}let p=e.boss,x=r(p.near[0],p.near[1],p.bridge&&i.spots.bridge.length?i.spots.bridge:i.spots.street),m={mode:"walk",chambers:p.chambers,minions:!!p.minions};if(x.y=i.collision.groundAt(x.x,x.z,x.y+2,3).h,this.boss=this.spawnEnemy("boss",x,m),e.balloon){let y=i.spots.street.filter(M=>{let E=M.distanceTo(o);return E>12&&E<60}),v=y.length?y[0]:o.clone().add(new A(8,0,0));this.balloons.push(new Jl(this,v.x,v.z,t))}for(let y=0;y<e.hearts;y++){let v=u("street");if(!v)break;let M=Qd();M.position.copy(v),this.scene.add(M),this.pickups.push({mesh:M,pos:v})}let g=2+Math.floor(t/8);for(let y=0;y<g;y++){let v=u(y%2?"roof":"arcade")||u("street");if(!v)break;let M=["eis","klebe","magnet"][n()*3|0],E=new ae,S=new Qt({color:Ne[M].color,emissive:Ne[M].color,emissiveIntensity:.4,roughness:.4});for(let _=0;_<6;_++){let w=new X(new _n(.22,0),S);w.position.set((Math.random()-.5)*.6,.2+(_>3?.25:0),(Math.random()-.5)*.6),w.castShadow=!0,E.add(w)}E.position.copy(v),this.scene.add(E),this.pickups.push({mesh:E,pos:v,stone:M,amount:5})}this.stone="kiesel",this.wheelOpen=!1,this.state="playing",this.ui.hideAll(),this.ui.showHud(!0),this.ui.banner(`Level ${t} / ${1e4}`,e.name,`${e.intro}  Boss: ${e.bossName}`,6),this.menuBack=null}spawnEnemy(t,e,n={}){let i=new Zl(this,t,e,n);return this.enemies.push(i),i}onEnemyDefeated(t){this.popped++;let e=this.level.L,n=t.isBoss?Hh.boss.stars+Math.floor(e/5)*2:t.cfg.stars+Math.floor(e/10);if(this.levelStars+=n,this.save.stars+=n,this.save.totalStars+=n,this.persist(),t.isBoss){this.ui.toast(`${this.level.bossName.split(" (")[0]} ist geplatzt! +${n} \u2B50`,3),this.particles.confetti(t.pos.clone().add(new A(0,3,0)),400,16),this.audio.win(),this.winT=3.2,this.input.rumble(1,1,500);for(let i of this.enemies)i!==t&&i.alive&&i.defeat()}else this.ui.toast(`PLOPP! +${n} \u2B50`,1.2)}finishLevel(t){this.ammoDirty&&(this.persist(),this.ammoDirty=!1);let e=this.level.L,n=[["Gegner & Boss",this.levelStars]],i=0,r=!1;if(t){let o=fp;n.push(["Level geschafft",o]),i+=o,this.damageTaken||(n.push(["Ohne einen Treffer",5]),i+=5),this.save.unlocked=Math.max(this.save.unlocked,Math.min(1e4,e+1)),(this.save.best[e]===void 0||this.levelTime<this.save.best[e])&&(this.save.best[e]=this.levelTime,r=!0),this.save.stars+=i,this.save.totalStars+=i,this.persist()}this.state="result",this.audio.stretch(0),this.audio.blowerSound(!1),this.preview.setVisible(!1),this.ui.showHud(!1),this.input.releasePointerLock(),this.lastResult={won:t,L:e,time:this.levelTime,popped:this.popped,stars:this.levelStars+i,lines:n,newBest:r,bossName:this.level.bossName},this.ui.result(this.lastResult)}updatePlaying(t,e){let n=this.player;if(e.wheel&&n.alive&&this.weapon==="sling"){this.wheelOpen||(this.wheelOpen=!0,this.wheelSel=this.stone,this.wheelVec={x:0,y:0},this.audio.click()),this.wheelVec.x=this.wheelVec.x*.7+e.wheelX,this.wheelVec.y=this.wheelVec.y*.7+e.wheelY;let h=this.wheelVec.x,u=this.wheelVec.y;if(Math.hypot(h,u)>.5){let p=Math.atan2(h,-u),x=(Math.round(p/(Math.PI/2))%4+4)%4,m=Ii[x];m!==this.wheelSel&&(this.wheelSel=m,this.audio.click())}t*=.25,e={...e,lookX:0,lookY:0,mouseLookX:0,mouseLookY:0,fire:this.fireHeld,jump:!1}}else if(this.wheelOpen){this.wheelOpen=!1;let h=this.wheelSel;h==="kiesel"||this.save.stones[h]>0?(this.stone=h,this.ui.toast(`${Ne[h].icon} ${Ne[h].name}`,1)):this.ui.toast(`Keine ${Ne[h].name}e \u2013 Shop oder Steinhaufen suchen`,1.6)}if(this.levelTime+=t,e.stoneCycle&&this.weapon==="sling"){let h=Ii.indexOf(this.stone);for(let u=0;u<Ii.length;u++){h=(h+1)%Ii.length;let p=Ii[h];if(p==="kiesel"||this.save.stones[p]>0){this.stone=p;break}}this.ui.toast(`${Ne[this.stone].icon} ${Ne[this.stone].name}`,1),this.audio.click()}if(e.pause){this.pause();return}if(e.toggleMusic&&(this.save.music=!this.save.music,this.audio.setMusic(this.save.music),this.persist(),this.ui.toast(`Musik ${this.save.music?"an":"aus"}`)),e.weaponSwitch||e.weapon1||e.weapon2||e.weapon3||e.weapon4||e.weapon5||e.weapon6||e.weapon7||e.weapon8||e.weapon9||e.weapon0||e.weaponHS||e.weaponRPG){let h=["sword","sling"];this.save.sniper&&h.push("sniper"),this.save.ar&&h.push("ar"),this.save.blitz&&h.push("blitz"),this.save.pistols&&h.push("pistols"),this.save.scythe&&h.push("scythe"),this.save.ear&&h.push("ear"),this.save.giga&&h.push("giga"),this.save.fart&&h.push("fart"),this.save.hsniper&&h.push("hsniper"),this.save.rpg&&h.push("rpg");let u=this.weapon;e.weapon1?u="sword":e.weapon2?u="sling":e.weapon3?u="sniper":e.weapon4?u="ar":e.weapon5?u="blitz":e.weapon6?u="pistols":e.weapon7?u="scythe":e.weapon8?u="ear":e.weapon9?u="giga":e.weapon0?u="fart":e.weaponHS?u="hsniper":e.weaponRPG?u="rpg":u=h[(h.indexOf(this.weapon)+1)%h.length],h.includes(u)?u!==this.weapon&&(this.weapon=u,this.tension=0,this.ui.toast({sniper:"\u{1F3AF} Sniper-Schleuder",ar:"\u26A1 AR \u2013 Schnellfeuer",sword:"\u{1F5E1}\uFE0F Schwert",sling:"\u{1FA83} Steinschleuder",blitz:"\u{1F329}\uFE0F Blitzkanone",pistols:"\u{1F4A0} Energie-Pistolen",scythe:"\u{1F319} Boost-Sense",ear:"\u2734\uFE0F Energie-AR (Hypersniper)",giga:"\u{1F531} Giga-Pistole",fart:"\u{1F4A8} Furzkanone",hsniper:"\u{1F52D} Hyper-Sniper",rpg:"\u{1F9E8} Hyper-RPG"}[u],1),this.audio.click()):this.ui.toast({ar:"AR im Shop kaufen (1000 \u2B50)",sniper:"Sniper im Shop kaufen (1000 \u2B50)",blitz:"Blitzkanone im Shop kaufen (4000 \u2B50)",pistols:"Energie-Pistolen im Shop kaufen (7000 \u2B50)",scythe:"Boost-Sense im Shop kaufen (3000 \u2B50)",ear:"Energie-AR im Shop kaufen (10000 \u2B50)",giga:"Giga-Pistole im Shop kaufen (40000 \u2B50)",fart:"Furzkanone im Shop kaufen (500 \u2B50)",hsniper:"Hyper-Sniper im Shop kaufen (5000 \u2B50)",rpg:"Hyper-RPG im Shop kaufen (8000 \u2B50)"}[u],1.5)}let i=n.alive&&this.winT<=0,r=i&&e.aim&&this.weapon!=="scythe",o=r&&(this.weapon==="sniper"||this.weapon==="sling"||this.weapon==="ear"||this.weapon==="fart"||this.weapon==="giga"||this.weapon==="hsniper");if(this.tension&&(this.tension=0,this.audio.stretch(0)),this.slingCd=(this.slingCd||0)-t,i&&!n.balloon&&(this.weapon==="sling"||this.weapon==="fart")&&e.fire&&this.slingCd<=0&&this.shootSling(o,this.weapon==="fart"),this.gigaBeam&&(this.gigaBeam.visible=!1),i&&!n.balloon&&this.weapon==="giga"&&e.fire&&this.fireGiga(t),this.hyperCd=(this.hyperCd||0)-t,i&&!n.balloon&&(this.weapon==="hsniper"||this.weapon==="rpg")&&e.fire&&this.hyperCd<=0&&this.shootHyper(this.weapon),this.sniperCd-=t,i&&!n.balloon&&this.weapon==="sniper"&&e.fire&&!this.fireHeld&&this.sniperCd<=0&&this.useAmmo()&&this.shootSniper(o),this.arCd=(this.arCd||0)-t,i&&!n.balloon&&this.weapon==="ar"&&e.fire&&this.arCd<=0&&(this.arCd=MM,this.useAmmo()&&this.shootAR()),this.cannonCd=(this.cannonCd||0)-t,i&&n.balloon&&(n.balloon.aimCannon(this.cam.forward),e.fire&&this.cannonCd<=0&&this.shootCannon()),this.energyCd=(this.energyCd||0)-t,i&&!n.balloon&&(this.weapon==="blitz"||this.weapon==="pistols")&&e.fire){let h=this.weapon==="blitz"?iM:sM,u=0;for(;this.energyCd<=0&&u<12;)this.shootEnergy(this.weapon),this.energyCd+=h,u++;this.energyCd<0&&(this.energyCd=0)}if(this.earCd=(this.earCd||0)-t,i&&!n.balloon&&this.weapon==="ear"&&e.fire){let h=0;for(;this.earCd<=0&&h<3;)this.shootEnergy("ear"),this.earCd+=mM,h++;this.earCd<0&&(this.earCd=0)}this.swordCd=(this.swordCd||0)-t,i&&this.weapon==="sword"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(),i&&this.weapon==="scythe"&&e.fire&&!this.fireHeld&&this.swordCd<=0&&!n.balloon&&this.swingSword(Ep),this.dashCd=(this.dashCd||0)-t,i&&this.weapon==="scythe"&&e.aim&&!this.aimHeld&&this.dashCd<=0&&!n.balloon&&!n.swimming&&this.scytheDash(),n.dashT>0&&this.dashHits(),this.aimHeld=e.aim,this.fireHeld=e.fire;let a=null;if(i&&n.balloon){if(a=null,e.interact){let h=n.balloon;h.occupied=!1,n.balloon=null;let u=new A(Math.cos(h.yaw),0,-Math.sin(h.yaw)).multiplyScalar(2.2);n.pos.copy(h.pos).add(u),n.pos.y+=1.2,n.vel.copy(h.vel),n.grounded=!1,this.audio.blowerSound(!1),this.ui.toast("Ausgestiegen",1)}}else if(i){let h=this.balloons.find(u=>!u.occupied&&Math.hypot(u.pos.x-n.pos.x,u.pos.z-n.pos.z)<4.2&&Math.abs(u.pos.y-n.pos.y)<3);h&&(a=`${this.input.lastDevice==="gamepad"?"Y":this.input.lastDevice==="touch"?"\u{1F388}":"F"}: In den Heissluftballon steigen`,e.interact&&(h.occupied=!0,n.balloon=h,this.audio.pickup(),this.ui.toast("\u{1F388} Laubbl\xE4ser an! A = steigen, B = sinken, RT = Bordgesch\xFCtz",3)))}let l=n.balloon?o?"scope":"balloon":o?"scope":r||this.tension>0?"aim":"normal",c=n.balloon?e:null;for(let h of this.balloons)h.update(t,h===n.balloon?c:null,this.cam.yaw);n.balloon&&n.balloon.seat(n.pos),n.weapon=this.weapon,this.input.touch.setContext({weapon:n.balloon?"cannon":this.weapon,balloon:!!n.balloon}),n.update(t,i?e:{...e,moveX:0,moveY:0,jump:!1},this.cam.yaw,r&&!o,this.tension),n.model.visible=l!=="scope",this.cam.update(t,n.pos,e,l,1);let f=i&&!o&&!["sword","scythe","ear","giga","fart","hsniper","rpg"].includes(this.weapon)&&(r||this.tension>0);if(this.preview.setVisible(f),f){let{origin:h,vel:u,curve:p,grav:x}=this.launchParams(this.weapon==="sling"?this.tension:1);this.preview.update(h,u,p,this.world,m=>this.enemies.find(g=>g.testHit(m,.05)),this.time,x)}this.projectiles.update(t,h=>{if(h.owner==="player"){for(let p of this.enemies){let x=p.testHit(h.pos);if(x){let m=x.chamber,g=h.pos.distanceTo(h.start),y;if(h.weapon==="sniper")y=m.maxHp*Z_[x.zone]+1e-4,h.ally||(x.zone==="head"?this.ui.toast("KOPFTREFFER! \u{1F3AF}",1.2):g>55&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1));else{if(h.weapon==="rpg")return this.explodeRocket(h),!0;if(h.weapon==="hsniper"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),S=_=>Math.round(_*cM/M);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4,!h.ally&&g>55&&this.ui.toast(`Hyper-Treffer! ${Math.round(g)} m`,1)}else if(h.weapon==="ear"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),S=_=>Math.round(_*gM/M);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="blitz"||h.weapon==="pistols"){let v=yp.normal;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),S=_=>Math.round(_*yp.boss/M);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4,p.blindT=p.isBoss?oM:rM}else if(h.weapon==="cannon"){let v=1;if(p.isBoss){let M=p.chambers.length,E=p.chambers.indexOf(m),S=_=>Math.round(_*eM/M);v=Math.max(1,S(E+1)-S(E))}y=m.maxHp/v+1e-4}else if(h.weapon==="ar")y=m.maxHp/J_+1e-4;else{let v=this.save.stonePower>0?1:0,M=gp.normal[v];if(p.isBoss){let E=p.chambers.length,S=p.chambers.indexOf(m),_=gp.boss[v],w=D=>Math.round(D*_/E);M=Math.max(1,w(S+1)-w(S))}y=m.maxHp/M+1e-4,h.curve!==0&&Math.abs(h.curve)>.2?this.ui.toast("Kurvenschuss!",1):g>55&&!h.ally&&this.ui.toast(`Weitschuss! ${Math.round(g)} m`,1)}}if(p.applyHit(m,y,h.vel),h.fart)for(let v=0;v<10;v++)this.particles.puff(h.pos,new A((Math.random()-.5)*3,.5+Math.random(),(Math.random()-.5)*3),.5,1,"#a7d86a");return p.alive&&h.stone==="eis"&&(p.frozenT=p.isBoss?kd:zd,this.ui.toast("Eingefroren! \u{1F9CA}",1),this.particles.puff(h.pos,new A(0,1,0),.6,.6,"#d8f6ff")),p.alive&&h.stone==="klebe"&&(p.slowT=Gd,this.ui.toast("Klebt! \u{1F36F}",1)),!0}}return!1}let u=n.center(this._pc||(this._pc=new A));return n.balloon&&(u.y=n.balloon.pos.y+1.4),n.alive&&h.pos.distanceToSquared(u)<.7?(this.hurtPlayer(h.damage,h.pos),!0):!1});for(let h of this.enemies)h.update(t);if(n.alive)for(let h of this.allies)h.update(t);this.enemies=this.enemies.filter(h=>!h.removed);for(let h of this.pickups)if(!h.taken){if(h.mesh.rotation.y+=t*2,h.mesh.position.y=h.pos.y+Math.sin(this.time*3+h.pos.x)*.15,h.stone){n.alive&&h.pos.distanceTo(n.pos)<1.8&&(h.taken=!0,this.scene.remove(h.mesh),this.save.stones[h.stone]+=h.amount,this.persist(),this.audio.pickup(),this.ui.toast(`+${h.amount} ${Ne[h.stone].icon} ${Ne[h.stone].name}e`,1.5));continue}n.alive&&h.pos.distanceTo(n.pos)<1.8&&n.hearts<n.maxHearts&&(h.taken=!0,this.scene.remove(h.mesh),n.heal(1),this.audio.pickup(),this.ui.toast("+1 \u2764\uFE0F",1))}if(this.winT>0&&(this.winT-=t,this.winT<=0)){this.finishLevel(!0);return}if(this.loseT>0&&(this.loseT-=t,this.loseT<=0)){this.finishLevel(!1);return}let d=this.boss&&this.boss.alive;this.ui.updateHud(t,{hearts:n.hearts,maxHearts:n.maxHearts,levelName:`Level ${this.level.L}: ${this.level.name}`,stars:this.save.stars,enemiesLeft:this.enemies.filter(h=>h.alive&&!h.isBoss).length,time:this.levelTime,boss:d?{name:this.level.bossName,hearts:this.boss.hearts,max:this.boss.maxHearts}:null,tension:this.weapon==="sling"?Math.max(0,1-(this.slingCd||0)/kh):this.weapon==="sniper"?Math.max(0,1-this.sniperCd/mp):0,curve:this.curve,ammo:n.balloon||["sling","sword","blitz","pistols","scythe","ear","giga","fart","hsniper","rpg"].includes(this.weapon)?null:this.save.ammo,stone:this.stone,stoneCount:this.stone==="kiesel"?null:this.save.stones[this.stone],stones:this.save.stones,wheel:this.wheelOpen?this.wheelSel:null,weapon:n.balloon?"cannon":this.weapon,dmg:this.save.stonePower>0?2:1,bossMark:this.bossMarker(),scope:o,battery:n.balloon?n.balloon.battery:null,prompt:a,device:this.input.lastDevice})}bossMarker(){let t=this.boss;if(!t||!t.alive)return null;let e=t.pos.clone();e.y+=3.2*t.scale;let n=Math.round(e.distanceTo(this.player.pos));e.project(this.camera);let i=e.x,r=e.y,o=e.z>1;o&&(i=-i,r=-r);let a=!o&&Math.abs(i)<.92&&Math.abs(r)<.88,l=0;if(!a){let c=Math.max(Math.abs(i)/.92,Math.abs(r)/.85,1e-6);o&&c<1,i/=c,r/=c,l=Math.atan2(-r,i)}return{x:(i+1)/2,y:(1-r)/2,dist:n,inside:a,ang:l}}launchParams(t){let e=this.player,n=this.cam.forward.clone();if(this.weapon==="ar")return{origin:e.balloon?e.balloon.pos.clone().add(new A(0,2,0)):e.handPos(),vel:n.multiplyScalar(ic),curve:0,grav:_M};if(this.weapon==="sniper"){let r=this.cam.cam.position.clone().addScaledVector(n,1);return this.cam.fov<30||r.copy(e.handPos()),{origin:r,vel:n.multiplyScalar(pp),curve:0,grav:$_}}return{origin:this.cam.cam.position.clone().addScaledVector(n,1),vel:n.multiplyScalar(nc),curve:0,grav:0}}shootSling(t,e=!1){let{origin:i,vel:r,grav:o}=this.launchParams(1),a=r.clone().normalize(),l=null,c=Gh,f=new A;for(let h of this.enemies)if(h.alive)for(let u of h.chambers){if(!u.alive)continue;h.chamberWorld(u,f);let p=f.clone().sub(i),x=p.length();if(x>xp)continue;let m=p.divideScalar(x).dot(a);m>c&&(c=m,l=f.clone())}if(l&&r.copy(l.sub(i).normalize().multiplyScalar(nc)),e){r.normalize().multiplyScalar(Mp);let h=this.projectiles.spawn("player",i,r,0,0);h.damage=tc(this.save),h.weapon="fart",this.projectiles.setFart(h),this.slingCd=kh,this.audio.fart(0),this.particles.puff(i,r.clone().multiplyScalar(.02),.5,.6,"#b5e07a"),this.input.rumble(.3,.3,120);return}let d=this.projectiles.spawn("player",i,r,0,o);d.damage=tc(this.save),this.slingCd=kh,this.stone!=="kiesel"&&(this.save.stones[this.stone]>0&&(this.save.stones[this.stone]--,this.ammoDirty=!0,this.projectiles.setStone(d,this.stone)),this.save.stones[this.stone]<=0&&(this.ui.toast(`${Ne[this.stone].name}e leer \u2013 zur\xFCck zum Kiesel`,1.4),this.stone="kiesel")),this.audio.shoot(1),this.input.rumble(.2,.5,90),this.cam.shake=.15}swingSword(t=j_){let e=this.player;this.swordCd=K_,e.swingT=$l,this.audio.shoot(.35);let n=null,i=1/0;for(let r of this.enemies){if(!r.alive||r.state==="flee")continue;let o=r.pos.x-e.pos.x,a=r.pos.z-e.pos.z,l=Math.hypot(o,a)-.55*r.scale,c=e.pos.y+1-(r.pos.y+1.1*r.scale);l>t||Math.abs(c)>1.6*r.scale+.8||l<i&&(i=l,n=r)}n&&(e.yaw=Math.atan2(n.pos.x-e.pos.x,n.pos.z-e.pos.z),this.meleeHit(n),this.input.rumble(.6,.6,120),this.cam.shake=.25)}meleeHit(t){let e=this.player,n=new A(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize().multiplyScalar(8),i=t.chambers.find(o=>o.alive);if(!i)return;let r=t.type==="kleinwichtel"?Wh.small:Wh.normal;if(t.isBoss){let o=t.chambers.length,a=t.chambers.indexOf(i),l=c=>Math.round(c*Wh.boss/o);r=Math.max(1,l(a+1)-l(a))}t.applyHit(i,i.maxHp/r+1e-4,n)}scytheDash(){let t=this.player,e=this.cam.forward,n=Math.hypot(e.x,e.z)||1,i=Math.max(7,Math.min(24,7+e.y*30));t.dash(e.x/n*bp,i,e.z/n*bp,yM),this.dashCd=xM,this.dashHit=new Set,t.swingT=$l,this.audio.zap("blitz"),this.particles.puff(t.pos.clone().add(new A(0,1,0)),new A(-e.x,.3,-e.z),.5,.4,"#b7a3ff"),this.input.rumble(.4,.7,120),this.cam.shake=Math.max(this.cam.shake,.15)}dashHits(){let t=this.player;for(let e of this.enemies){if(!e.alive||this.dashHit.has(e))continue;let n=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z)-.55*e.scale,i=t.pos.y+1-(e.pos.y+1.1*e.scale);n>Ep||Math.abs(i)>1.6*e.scale+1.2||(this.dashHit.add(e),this.meleeHit(e),this.audio.shoot(.35))}}shootCannon(){let t=this.player.balloon;this.cannonCd=tM;let e=t.muzzleWorld(),i=this.cam.cam.position.clone().addScaledVector(this.cam.forward,90).sub(e).normalize(),r=null,o=nM,a=new A;for(let c of this.enemies)if(c.alive)for(let f of c.chambers){if(!f.alive)continue;c.chamberWorld(f,a);let d=a.clone().sub(e),h=d.length();if(h>200)continue;let u=d.divideScalar(h).dot(i);u>o&&(o=u,r=a.clone())}r&&i.copy(r.sub(e).normalize());let l=this.projectiles.spawn("player",e,i.multiplyScalar(Q_),0,0);l.weapon="cannon",l.mesh.scale.setScalar(2.2),this.audio.shoot(1),this.audio.tone(70,.25,"sine",.35,35),this.particles.puff(e,i.clone().normalize().multiplyScalar(3),.5,.4,"#ffffff"),this.input.rumble(.5,.5,90),this.cam.shake=Math.max(this.cam.shake,.18)}shootEnergy(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=n.clone(),o=null,a=Gh,l=new A;for(let f of this.enemies)if(f.alive)for(let d of f.chambers){if(!d.alive)continue;f.chamberWorld(d,l);let h=l.clone().sub(i),u=h.length();if(u>xp)continue;let p=h.divideScalar(u).dot(r);p>a&&(a=p,o=l.clone())}if(o&&(r=o.sub(i).normalize()),t==="ear"){let f=this.projectiles.spawn("player",i,r.multiplyScalar(vp),0,0);f.weapon="ear",this.projectiles.setEnergy(f,"hyper",0),e.fireT=.4,this.audio.zap("ear"),this.input.rumble(.15,.4,40),this.cam.shake=Math.max(this.cam.shake,.05);return}t==="pistols"&&(r.x+=(Math.random()-.5)*.012,r.y+=(Math.random()-.5)*.012,r.z+=(Math.random()-.5)*.012,r.normalize());let c=this.projectiles.spawn("player",i,r.multiplyScalar(Vh[t]),0,0);c.weapon=t,this.pistolSide=!this.pistolSide,this.projectiles.setEnergy(c,t==="blitz"?"blitz":this.pistolSide?"pistolR":"pistolL",3),e.fireT=.4,this.audio.zap(t),t==="blitz"?(this.input.rumble(.3,.6,70),this.cam.shake=Math.max(this.cam.shake,.1)):this.input.rumble(.05,.25,20)}shootHyper(t){let e=this.player,n=this.cam.forward,i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=n.clone(),o=null,a=Gh,l=new A;for(let c of this.enemies)if(c.alive)for(let f of c.chambers){if(!f.alive)continue;c.chamberWorld(f,l);let d=l.clone().sub(i),h=d.length();if(h>250)continue;let u=d.divideScalar(h).dot(r);u>a&&(a=u,o=l.clone())}o&&(r=o.sub(i).normalize()),this.spawnHyper(t,i,r),this.hyperCd=t==="rpg"?hM:aM,e.fireT=.5,this.input.rumble(.5,.9,140),this.cam.shake=Math.max(this.cam.shake,t==="rpg"?.3:.2)}spawnHyper(t,e,n,i=!1){if(t==="rpg"){let r=this.projectiles.spawn("player",e,n.clone().multiplyScalar(uM),0,0);r.weapon="rpg",r.ally=i,this.projectiles.setRocket(r),(!i||Math.random()<.5)&&this.audio.rocket()}else{let r=this.projectiles.spawn("player",e,n.clone().multiplyScalar(lM),0,0);r.weapon="hsniper",r.ally=i,r.sniper=!0,this.projectiles.setEnergy(r,"hyper",0),(!i||Math.random()<.5)&&this.audio.sniperShot()}}explodeRocket(t){if(t.exploded)return;t.exploded=!0;let e=t.pos.clone();for(let i of this.enemies){if(!i.alive)continue;let r=Math.hypot(i.pos.x-e.x,i.pos.z-e.z),o=Math.abs(i.pos.y+i.scale-e.y);if(r>_p+.5*i.scale||o>_p)continue;let a=new A(i.pos.x-e.x,0,i.pos.z-e.z).normalize().multiplyScalar(10);if(!i.isBoss){for(let c of i.chambers)c.alive&&i.alive&&i.applyHit(c,c.maxHp+1,a);continue}let l=i.chambers.reduce((c,f)=>c+f.maxHp,0)/fM+1e-4;for(let c of i.chambers){if(!c.alive||l<=0)continue;let f=Math.min(l,c.hp+1e-4);l-=f,i.applyHit(c,f,a)}}for(let i=0;i<26;i++)this.particles.puff(e,new A((Math.random()-.5)*14,Math.random()*9,(Math.random()-.5)*14),.6+Math.random()*.7,.8,["#ffcf4a","#ff7bf2","#ff8c2b","#ffffff","#9a958c"][i%5]);this.particles.confetti(e,60,10,["#ffcf4a","#ff7bf2","#ffffff"]);let n=e.distanceTo(this.player.pos);this.audio.boom(n),this.cam.shake=Math.max(this.cam.shake,Math.max(.1,.6-n*.01)),this.input.rumble(.8,1,250)}gigaTarget(t,e,n=250){let i=null,r=1/0,o=new A,a=this.world.collision;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,o);let f=o.clone().sub(t),d=f.length(),h=f.dot(e);d>n||d>=r||h<=0||Math.sqrt(Math.max(0,d*d-h*h))>c.r*l.scale+.5&&h/d<pM||a.segmentFree(t.x,t.y,t.z,o.x,o.y,o.z,30)<.97||(r=d,i={e:l,c,w:o.clone()})}return i}gigaHit(t,e,n){let{e:i,c:r}=t;if(!i.isBoss){i.applyHit(r,r.maxHp+1,n);return}if(i.gigaAcc=(i.gigaAcc||0)+e,i.gigaAcc<.1)return;let o=i.chambers.reduce((a,l)=>a+l.maxHp,0);i.applyHit(r,o/dM*i.gigaAcc+1e-4,n),i.gigaAcc=0}fireGiga(t){let e=this.player,n=this.cam.forward.clone(),i=this.cam.cam.position.clone().addScaledVector(n,1.2),r=this.gigaTarget(i,n),o;if(r)this.gigaHit(r,t,n.clone().multiplyScalar(6)),o=r.w;else{let f=this.world.collision.segmentFree(i.x,i.y,i.z,i.x+n.x*250,i.y+n.y*250,i.z+n.z*250,60);o=i.clone().addScaledVector(n,250*f)}if(!this.gigaBeam){let f=new Zt(.05,.05,1,6,1,!0);f.translate(0,.5,0),f.rotateX(Math.PI/2),this.gigaBeam=new X(f,new we({color:"#bff8ff",transparent:!0,opacity:.85})),this.gigaBeam.material.userData.noToon=!0,this.scene.add(this.gigaBeam)}e.giga.updateWorldMatrix(!0,!1);let a=new A(0,.02,.55).applyMatrix4(e.giga.matrixWorld),l=this.gigaBeam;l.visible=!0,l.position.copy(a),l.lookAt(o);let c=.6+Math.random()*.8;l.scale.set(c,c,a.distanceTo(o)),l.material.color.setHSL(this.time*2%1,1,.75),Math.random()<.4&&this.particles.puff(o,new A(0,.5,0),.2,.3,"#ffffff"),e.fireT=.4,this.audio.giga(),this.input.rumble(.1,.3,30)}allyShoot(t,e,n){if(t==="hsniper"||t==="rpg"){this.spawnHyper(t,e,n.clone().sub(e).normalize(),!0);return}if(t==="giga"){let l=this.gigaTarget(e,n.clone().sub(e).normalize(),120);if(l){this.gigaHit(l,.15,null);for(let c=0;c<3;c++)this.particles.puff(l.w,new A(0,1,0),.2,.3,"#bff8ff")}return}let i={fart:Mp,sling:nc,sniper:pp,ar:110,blitz:Vh.blitz,pistols:Vh.pistols,ear:vp}[t]||nc,r=n.clone().sub(e).normalize(),o=t==="sniper"||t==="ear"?.004:.015;r.x+=(Math.random()-.5)*o,r.y+=(Math.random()-.5)*o,r.z+=(Math.random()-.5)*o,r.normalize();let a=this.projectiles.spawn("player",e,r.multiplyScalar(i),0,0);a.weapon=t,a.ally=!0,t==="sniper"&&(a.sniper=!0),(t==="sling"||t==="fart")&&(a.damage=tc(this.save)),t==="fart"&&(this.projectiles.setFart(a),Math.random()<.4&&this.audio.fart(8)),(t==="blitz"||t==="pistols")&&this.projectiles.setEnergy(a,t==="blitz"?"blitz":Math.random()<.5?"pistolR":"pistolL",3),t==="ear"&&this.projectiles.setEnergy(a,"hyper",0),t!=="pistols"&&Math.random()<.5&&this.audio.zap(t==="ear"?"ear":"pistols")}hurtPlayer(t,e){let n=this.player;return!n.alive||!n.hit(t)?!1:(this.damageTaken=!0,this.audio.hurt(),this.ui.hurtFlash(),this.input.rumble(.8,.4,200),this.cam.shake=.6,this.particles.puff(e,new A(0,2,0),.6,.5,"#ffc2d1"),n.alive||(this.loseT=3,this.audio.lose(),this.preview.setVisible(!1)),!0)}magnetTarget(t,e=Vd,n=.35){let i=null,r=e*e,o=t.vel.clone().normalize(),a=new A;for(let l of this.enemies)if(l.alive)for(let c of l.chambers){if(!c.alive)continue;l.chamberWorld(c,a);let f=a.distanceToSquared(t.pos);f<r&&a.clone().sub(t.pos).normalize().dot(o)>n&&(r=f,i=a.clone())}return i}useAmmo(){return this.save.ammo>0?(this.save.ammo--,this.ammoDirty=!0,!0):((!this.noAmmoT||this.time>this.noAmmoT)&&(this.ui.toast("Keine Munition! Shop: 1000 Schuss = 200 \u2B50",1.5),this.audio.click(),this.noAmmoT=this.time+1.5),!1)}shootAR(){let{origin:t,vel:e,grav:n}=this.launchParams(1);e.x+=(Math.random()-.5)*Xh*ic,e.y+=(Math.random()-.5)*Xh*ic,e.z+=(Math.random()-.5)*Xh*ic;let i=this.projectiles.spawn("player",t,e,0,n);i.weapon="ar",this.audio.shoot(.4),this.input.rumble(.15,.3,50),this.cam.shake=Math.max(this.cam.shake,.08)}shootSniper(t){let{origin:e,vel:n,grav:i}=this.launchParams(1),r=this.projectiles.spawn("player",e,n,0,i);r.weapon="sniper",r.sniper=!0,this.sniperCd=mp,this.audio.shoot(1),this.audio.tone(90,.3,"sine",.4,40),this.input.rumble(.6,.6,140),this.cam.shake=t?.1:.3}updateAttract(t){let e=this.time*.05,n=new A(-20,0,0);this.camera.position.set(n.x+Math.cos(e)*150,70,n.z+Math.sin(e)*120),this.camera.lookAt(n.x,10,n.z),this.camera.fov!==60&&(this.camera.fov=60,this.camera.updateProjectionMatrix())}loop(){requestAnimationFrame(()=>this.loop());let t=Math.min(.05,this.clock.getDelta());this.time+=t,this.input.touch.setVisible(this.state==="playing");let e=this.input.update();if(this.state==="title"){let i=document.getElementById("padinfo");i&&(i.textContent=this.input.padConnected?`\u{1F3AE} Controller verbunden: ${this.input.padName.slice(0,40)}`:"Kein Controller erkannt \u2013 Xbox-Controller per USB/Bluetooth verbinden und eine Taste dr\xFCcken."),(e.confirm||this.input.padConnected&&e.anyKey)&&this.onTitleConfirm(),this.updateAttract(t)}else this.state==="playing"?this.updatePlaying(t,e):(this.state!=="paused"&&this.updateAttract(t),!this.ui.handleNav(e)&&e.back&&this.menuBack?this.menuBack():this.state==="paused"&&e.pause&&this.resume());let n=this.state==="playing"||this.state==="paused"?this.player.pos:new A(-20,0,0);if(this.world.update(t,n,this.time),this.state!=="paused"){this.particles.update(t,(i,r,o)=>this.world.collision.groundAt(i,r,o,.2).h);for(let i of this.world.trampolines){let r=i.data.mesh,o=r.userData.wobble||0;o>0&&(r.userData.wobble=Math.max(0,o-t*2.5),r.scale.y=1-Math.sin(o*25)*o*3,r.position.y=.55-Math.sin(o*25)*o*.25)}}if(this.toonT=(this.toonT||0)-1,this.toonT<=0){this.toonT=20,Ld(this.scene),eo(this.player.model);for(let i of this.enemies)i.root&&eo(i.root);for(let i of this.allies||[])eo(i.root);for(let i of this.balloons)i.group&&eo(i.group)}this.renderer.render(this.scene,this.camera)}};window.addEventListener("load",()=>{setTimeout(()=>{try{window.game=new qh}catch(s){let t=document.getElementById("loading");throw t&&(t.textContent="Fehler beim Start: "+s.message),s}},30)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
